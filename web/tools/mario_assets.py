"""Build the display meshes and animation clips for the browser directly from the US ROM."""
import array
import json
import re
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def decompress_mio0(data, offset):
    magic, size, runs, raw = struct.unpack_from('>4sIII', data, offset)
    assert magic == b'MIO0'
    mask = 0
    cursor = offset + 16
    runs += offset
    raw += offset
    result = bytearray()
    while len(result) < size:
        if not mask:
            flags = data[cursor]
            cursor += 1
            mask = 128
        if flags & mask:
            result.append(data[raw])
            raw += 1
        else:
            high, low = data[runs:runs + 2]
            runs += 2
            dist = ((high & 15) << 8 | low) + 1
            for _ in range((high >> 4) + 3):
                result.append(result[-dist])
        mask >>= 1
    return result


def png(path, w, h, rgba):
    def chunk(kind, payload):
        return struct.pack('>I', len(payload)) + kind + payload + struct.pack('>I', zlib.crc32(kind + payload))
    scan = b''.join(b'\0' + rgba[y * w * 4:(y + 1) * w * 4] for y in range(h))
    path.write_bytes(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>2I5B', w, h, 8, 6, 0, 0, 0))
                     + chunk(b'IDAT', zlib.compress(scan, 9)) + chunk(b'IEND', b''))


def model(rom, output):
    source = (ROOT / 'actors/mario/model.inc.c').read_text()
    offsets = {name: int(addr, 16) & 0xffffff for addr, name in
               re.findall(r'// (0x04[0-9A-Fa-f]{6})[^\n]*\nconst Gfx (\w+)\[\]', source)}
    base = int(re.search(r'ROM_ASSET_LOAD_VTX\(\w+, (0x\w+)', source)[1], 16)
    segment = decompress_mio0(rom, base)
    # GEO_ANIMATED_PART traversal order in actors/mario/geo.inc.c, including
    # pivots with no display list. The N64 animation indices depend on these.
    bones = [
        (-1, (0, 0, 0), None), (0, (0, 0, 0), 'butt'), (1, (68, 0, 0), 'torso'),
        (2, (87, 0, 0), 'cap_on_eyes_front'),
        (2, (67, -10, 79), None), (4, (0, 0, 0), 'left_arm'), (5, (65, 0, 0), 'left_forearm_shared_dl'), (6, (60, 0, 0), 'left_hand_closed'),
        (2, (68, -10, -79), None), (8, (0, 0, 0), 'right_arm'), (9, (65, 0, 0), 'right_forearm_shared_dl'), (10, (60, 0, 0), 'right_hand_closed'),
        (1, (13, -8, 42), None), (12, (0, 0, 0), 'left_thigh'), (13, (89, 0, 0), 'left_leg_shared_dl'), (14, (67, 0, 0), 'left_foot'),
        (1, (13, -8, -42), None), (16, (0, 0, 0), 'right_thigh'), (17, (89, 0, 0), 'right_leg_shared_dl'), (18, (67, 0, 0), 'right_foot'),
    ]
    color = (255, 255, 255)
    texture = None
    textured = False
    verts = [None] * 16
    textures = set()

    def display(ptr, groups):
        nonlocal color, texture, textured
        while True:
            w0, w1 = struct.unpack_from('>II', segment, ptr)
            ptr += 8
            op, addr = w0 >> 24, w1 & 0xffffff
            if op == 0xb8:
                return
            if op == 0x06:
                display(addr, groups)
                if (w0 >> 16) & 255:
                    return
            elif op == 0x03 and (w0 >> 16) & 255 == 0x86:
                color = tuple(segment[addr:addr + 3])
            elif op == 0xbb:
                textured = bool(w0 & 255)
            elif op == 0xfd:
                texture = addr
            elif op == 0x04:
                first = (w0 >> 16) & 15
                for j in range((w0 & 65535) // 16):
                    v = struct.unpack_from('>3hH2h3bB', segment, addr + 16 * j)
                    verts[first + j] = [*v[:3], *v[4:9]]
            elif op == 0xbf:
                tex = texture if textured else None
                if tex is not None:
                    textures.add(tex)
                key = (color, tex)
                dest = groups.setdefault(key, [])
                for shift in (16, 8, 0):
                    dest.extend(verts[((w1 >> shift) & 255) // 10])

    def parts(name):
        groups = {}
        if name:
            display(offsets['mario_' + name], groups)
        return [{'rgb': rgb, 'texture': tex, 'vertices': vertices} for (rgb, tex), vertices in groups.items()]

    mesh = [{'parent': parent, 'offset': offset, 'parts': parts(name)} for parent, offset, name in bones]
    mesh[7]['open'] = parts('left_hand_open')
    mesh[11]['open'] = parts('right_hand_open')
    eyes = dict(re.findall(r'ROM_ASSET_LOAD_TEXTURE\(mario_texture_eyes_(\w+),[^,]+,[^,]+,[^,]+,\s*(0x\w+)', source))
    eye_frames = [int(eyes[key], 16) for key in ('front', 'half_closed', 'closed', 'right', 'left', 'up', 'down', 'dead')]
    textures.update(eye_frames)
    # Each face decal and overall button in the high-resolution Mario list is 32 x 32 RGBA5551.
    for addr in textures:
        rgba = bytearray()
        for (v,) in struct.iter_unpack('>H', segment[addr:addr + 2048]):
            rgba.extend([((v >> s) & 31) * 255 // 31 for s in (11, 6, 1)] + [(v & 1) * 255])
        png(output / f'{addr}.png', 32, 32, rgba)
    geo = (ROOT / 'src/game/mario_misc.c').read_text()
    def values(name):
        body = re.search(r'\b' + name + r'\[[^\]]+\]\s*=\s*\{([^}]+)\}', geo)[1]
        return [int(v) for v in re.findall(r'\d+', body)]
    result = {'bones': mesh, 'eyes': eye_frames, 'blink': values('gMarioBlinkAnimation'),
              'attackScale': values('gMarioAttackScaleAnimation')}
    (output / 'model.json').write_text(json.dumps(result, separators=(',', ':')))


def animations(rom, output):
    clips = {}
    blocks = {}
    for path in sorted((ROOT / 'assets/anims').glob('*.inc.c')):
        src = path.read_text()
        for name, base, _, offset, length in re.findall(r'ROM_ASSET_LOAD_ANIM\((\w+), ([^,]+), ([^,]+), ([^,]+), ([^)]+)\)', src):
            start = int(base, 0) + int(offset, 0)
            samples = array.array('H', rom[start:start + int(length, 0)])
            samples.byteswap()  # Big-endian ROM to little-endian wasm, independent of host.
            blocks[name] = samples.tobytes()
        for aid, body in re.findall(r'struct Animation anim_([0-9A-Fa-f]+)\[\] = \{(.*?)\};', src, re.S):
            vals = [v.strip() for v in body.split(',')]
            clips[int(aid, 16)] = ([int(v, 0) for v in vals[:5]], vals[6], vals[7])
    count = max(clips) + 1
    header = bytearray(4 + 28 * count)
    struct.pack_into('<I', header, 0, count)
    payload = bytearray()
    refs = {}
    for key, data in blocks.items():
        refs[key] = (len(header) + len(payload), len(data) // 2)
        payload.extend(data)
    for index, (flags, values, indices) in clips.items():
        struct.pack_into('<6h4I', header, 4 + index * 28, *flags, refs[indices][1] // 6 - 1, *refs[values], *refs[indices])
    (output / 'animations.bin').write_bytes(header + payload)


def prepare(rom, output):
    output.mkdir(parents=True, exist_ok=True)
    model(rom, output)
    animations(rom, output)
