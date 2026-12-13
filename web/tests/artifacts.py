"""Check the generated level, transport variants, notices and release boundaries."""
from pathlib import Path
import gzip
import json
import struct
import sys
import zipfile

import numpy as np

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from layout import CACHE, DIST, OUT as ASSETS, PORT, WEB
from package import sources
from stage import W,H,X0,X1,Z0,Z1,poly,read_geo

read=lambda name:json.loads((ASSETS/(name+'.json')).read_bytes())
guide=read('guide')
world=read('campus')
counts=guide['counts']
original=read_geo('campus.json.gz')
for key in ['buildings','areas','roads','barriers','pois','stops','busstops']:
    assert len(world[key])>=len(original[key]),key
    assert {p['id'] for p in original[key] if 'id' in p} <= {p['id'] for p in world[key] if 'id' in p}
assert len(world['buildings'])==counts['buildings']
assert len(world['roads'])==counts['ways']
assert len(world['areas'])==counts['areas']
assert len(world['canopy'])==counts['trees']
assert len(read('signs'))==counts['signs']<=384
# Floodlight records have an extra flag after the 3D position.
assert all(len(l)==3 or len(l)==4 and l[3]==1 for l in guide['lamps'])
lamps=np.array([l[:3] for l in guide['lamps']])
assert len(lamps)>800 and lamps.shape[1]==3 and np.isfinite(lamps).all()
assert (lamps[:,0]>=10*X0).all() and (lamps[:,0]<=10*X1).all()
assert (lamps[:,2]>=10*Z0).all() and (lamps[:,2]<=10*Z1).all()
assert (ASSETS/'walls.bin').stat().st_size==36*counts['collisions']
slides=guide['slides']
assert slides==sorted(set(slides)) and 0<=min(slides)<=max(slides)<counts['collisions']
assert (ASSETS/'trees.bin').stat().st_size==8*counts['trees']
assert (ASSETS/'shade.bin').stat().st_size==W*H//2
assert (ASSETS/'land.bin').stat().st_size==2*(W//5+1)*(H//5+1)
items=np.fromfile(ASSETS/'items.bin','<f4').reshape(-1,9)
assert len(items)==counts['instances'] and np.isfinite(items).all()
assert np.all(items[:,5:8]>0)
assert all(poly(p).is_valid for b in world['buildings'] for p in b.get('lower',[]))


def mesh(file):
    buf=file.read_bytes()
    start=0
    num=0
    while start<len(buf):
        x,z,n,k,idx,size=struct.unpack_from('<6i',buf,start)
        assert k%3==0 and size==24+n*28+k*4 and size+start<=len(buf),file.name
        vertices=np.frombuffer(buf,'<f4',count=5*n,offset=start+24)
        assert np.isfinite(vertices).all(),(file.name,x,z)
        indices=np.frombuffer(buf,'<u4',offset=start+24+28*n,count=k)
        assert not k or indices.max()<n,file.name
        num+=k//3
        start+=size
    assert start==len(buf)
    return num


total=mesh(ASSETS/'city.bin')
assert mesh(ASSETS/'props.bin')>0
for name in guide['near']:
    total+=mesh(ASSETS/'detail'/(name+'.bin'))
assert total==counts['triangles']
tiles=0
for i in range(X0//160,(X1-1)//160+1):
    for j in range(Z0//160,(Z1-1)//160+1):
        tile=ASSETS/'ground'/f'{i}_{j}.png'
        with tile.open('rb') as f:
            assert f.read(8)==b'\x89PNG\r\n\x1a\n',tile
        tiles+=1
assert tiles==((W+159)//160)*((H+159)//160)
print(f'{len(original["buildings"]):,} buildings and parts, {len(world["roads"]):,} ways, {tiles:,} map tiles and {total:,} static triangles checked.')
for file in DIST.rglob('*'):
    assert not file.is_symlink()
    assert file.suffix.lower() not in ('.z64','.n64','.v64','.rom','.aiff','.aif','.ctl','.tbl','.m64','.o')
    if not file.is_file():continue
    compressed=CACHE/(str(file.relative_to(DIST))+'.gz')
    if compressed.exists():assert gzip.decompress(compressed.read_bytes())==file.read_bytes(),file

with zipfile.ZipFile(ASSETS/'geography.zip') as geo:
    assert geo.testzip() is None
    assert 'Open Database License' in geo.read('README.md').decode()
    assert set(geo.namelist())=={'README.md','campus.json.gz','fixtures.json.gz','heights.i16.gz','survey.json.gz',
                                 'compiled/land.bin','compiled/campus.json','compiled/cars.json'}
    assert geo.read('compiled/campus.json')==(ASSETS/'campus.json').read_bytes()
for src in sources():
    if src.suffix=='.gz':
        assert src.parent.name=='geo'
    else:
        src.read_text(encoding='utf-8')
    assert src.is_relative_to(WEB) or src==PORT/'rom/.gitignore'
    assert all(p not in {'dist','build','.work','out','node_modules'} for p in src.relative_to(PORT).parts)
print('All packed variants, geography download and mod source inputs passed.')

# In a Git checkout, check every mapped extraction path as well as examples of
# private web and native products. The source archive also builds in a plain
# directory without a Git work tree.
if (PORT/'.git').exists():
    import subprocess
    extracted=[name for name in json.loads((PORT/'assets.json').read_bytes()) if not name.startswith('@')]
    private=extracted+[
        'rom/My game (US)', 'rom/backup/cartridge.bin','web/own.rom','example.n64','example.v64',
        'example.ROM','example.N64','example.V64','example.wasm','example.wasm.gz','example.WASM',
        'SM64.Z64','roms/backup.n64','baserom.us.z64','build/us_pc/sm64coopdx',
        'build_legacy/us_pc/game','backup/example.z64.zip','copies/music.m64','copies/mario.aiff',
        'sound/bank_sets_compressed','sound/sound_data_compressed.tbl','sound/sequences_compressed.bin',
        'copies/mario.rgba16.png','copies/a.ia8.png','copies/mario_geo.bin',
        'res/build/icon.png','tools/aifc_decode','tools/n64graphics','web/.work/tmp',
        'web/node_modules/a.js','web/build/rom.c','web/dist/coop.mjs','web/dist/coop.wasm',
        'web/dist/assets/actor.bin','web/engine/rom.c','web/src/mario.png','web/assets/hud.bin',
        'web/build/dist/assets/campus.json','web/build/dist/index.html','web/build/compressed/main.js.gz',
        'copies/gSoundDataRaw.bin','copies/gMusicData.bin','copies/hud.bin.gz','copies/actor.bin',
        'web/music.m64','web/backup.sav','web/out/gt-campus-mod.zip','web/game.wasm'
    ]
    publish=[str(s.relative_to(PORT)) for s in sources()]+[
        'web/geo/backup.gz','web/geo/world.bin.gz','web/geo/terrain.i16','web/assets/tech-tower.png',
        'web/assets/campus.glb','web/assets/land.bin','web/assets/mesh.data','web/src/atlas.svg',
        'web/gt-simulator/data/world.v2.bin.gz','web/gt-simulator/README.md',
        'web/assets/models/tower.obj','web/geo/atlanta.map','web/gt-simulator/green.obj'
    ]
    ignored=set(subprocess.run(['git','check-ignore','--no-index','-z','--stdin'],text=True,
            cwd=PORT,input='\0'.join(private+publish)+'\0',check=True,capture_output=True).stdout.split('\0'))
    assert not set(private)-ignored,sorted(set(private)-ignored)[:10]
    assert not set(publish)&ignored,sorted(set(publish)&ignored)[:10]
    # check-ignore validates the patterns. Also catch private files staged
    # before the patterns were added or via a forced git add.
    tracked=subprocess.check_output(['git','ls-files','--cached','--ignored','--exclude-per-directory=.gitignore',
                                     '--','rom','web'],text=True,cwd=PORT).splitlines()
    assert not tracked, f'Tracked private files in rom/ or web/ {tracked[:10]}'
    print(f'Git rules cover {len(extracted):,} PC-port extraction paths and local build outputs, and allow web and campus assets.')
