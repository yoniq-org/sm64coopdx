"""Decode GT Simulator's openly licensed campus database.

See geo/README.md for geographic sources and the database license.
"""
import array
import gzip
import hashlib
import json
import struct
import sys
import urllib.request

from layout import GEO, OUT, WORK

FILES = {
    'world': '31fc07fc3cdf94ea58f53f3b13cb24e2ed14adc38108053a2742a3895da9875b',
    'terrain': 'a8b95f5907bc8b1d92405daaa3842753d55e10d23f388d660d92405e7c7825b1'
}


def get_data(name):
    digest = FILES[name]
    filename = f'{name}-{digest[:8]}.v2.bin.gz'
    cache = WORK / filename
    data = cache.read_bytes() if cache.is_file() else b''
    if hashlib.sha256(data).hexdigest() != digest:
        WORK.mkdir(exist_ok=True)
        url = 'https://ramblin-ten.vercel.app/data/' + filename
        with urllib.request.urlopen(url, timeout=60) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != digest:
            raise ValueError(f'Wrong version of {name}')
        cache.write_bytes(data)
    return gzip.decompress(data)


def unpack(data):
    # Three planes, little endian, with signed deltas encoded in the low bit.
    assert len(data)%3 == 0
    n = len(data)//3
    for i in range(n):
        value = (data[2*n+i]<<16) + (data[n+i]<<8) + data[i]
        yield (value>>1) ^ -(value&1)


def decode():
    raw = get_data('world')
    n, = struct.unpack_from('<I', raw)
    world = json.loads(raw[4:4+n])
    values = unpack(raw[4+n:])
    x = z = 0

    def line(count):
        nonlocal x, z
        assert count%2 == 0
        points = []
        for _ in range(count//2):
            x += next(values)
            z += next(values)
            points.append([x,z])
        return points

    for key, field in [('buildings','r'),('roads','p'),('areas','r'),('barriers','p')]:
        for feature in world[key]:
            feature['xy'] = line(feature.pop(field))
            if 'hl' in feature:
                feature['holes'] = [line(m) for m in feature.pop('hl')]
    world['trees'] = line(world['trees'])
    world['campus'] = [line(m) for m in world['campus']]
    assert next(values,None) is None
    grid = world['terrain']
    h = array.array('h')
    prev = [0]*grid['nx']
    values = unpack(get_data('terrain'))
    for _ in range(grid['nz']):
        v = 0
        for i in range(grid['nx']):
            v += next(values)
            prev[i] += v
            h.append(prev[i])
    assert next(values,None) is None
    if sys.byteorder == 'big':
        h.byteswap()
    return world,h.tobytes()


def encode(value):
    return json.dumps(value,ensure_ascii=False,separators=(',',':')).encode()


def gz(path, data):
    path.parent.mkdir(exist_ok=True, parents=True)
    with path.open('wb') as raw, gzip.GzipFile(filename='',mode='wb',fileobj=raw,mtime=0) as f:
        f.write(data)


def load():
    world = json.loads(gzip.decompress((GEO/'campus.json.gz').read_bytes()))
    return world,gzip.decompress((GEO/'heights.i16.gz').read_bytes())


if __name__ == '__main__':
    world,heights = decode()
    for k in ('buildings','roads','areas','trees','barriers','campus','pois','props','stops','busstops'):
        print(k,len(world[k]))
    gz(GEO/'campus.json.gz', encode(world))
    gz(GEO/'heights.i16.gz', heights)
