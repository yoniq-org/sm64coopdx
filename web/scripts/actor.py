"""Read the port's high-detail display lists, vertices and decals.

The rendered mesh uses the same 20 animated parts and two additional cap wings.
The output is a single batched, rigidly skinned mesh, kept in the ignored build.
"""
import json
import re
import struct

from layout import OUT, PORT
from rom import cartridge

ACTOR = PORT / 'actors/mario/model.inc.c'
DECALS = ['overalls_button', 'logo', 'sideburn', 'mustache',
          'eyes_center', 'eyes_half_closed', 'eyes_closed', 'eyes_left_unused',
          'eyes_right_unused', 'eyes_up_unused', 'eyes_down_unused', 'eyes_dead', 'wing', 'wing_tip']


def mio0(rom, addr):
    magic, size, comp, raw = struct.unpack_from('>4sIII', rom, addr)
    if magic != b'MIO0':
        raise ValueError('Invalid MIO0 header')
    mask, ctrl = 0, addr+16
    result = bytearray()
    while len(result) < size:
        if not mask:
            flags = rom[ctrl]
            ctrl += 1
            mask = 128
        if mask & flags:
            result.append(rom[addr+raw])
            raw += 1
        else:
            token = struct.unpack_from('>H', rom, addr+comp)[0]
            comp += 2
            back = (token & 4095)+1
            for _ in range((token >> 12)+3):
                result.append(result[-back])
        mask >>= 1
    if len(result) != size:
        raise ValueError('Bad MIO0 span')
    return result


def pack_textures(rom, segment):
    assets = json.loads((PORT / 'assets.json').read_text())
    tex = bytearray()
    for name in DECALS:
        w,h,size,location = assets['actors/mario/mario_'+name+'.rgba16.png']
        addr,off = location['us']
        assert addr == 0x114750 and size == w*h*2
        for (p,) in struct.iter_unpack('>H', segment[off:off+size]):
            for shift in (11, 6, 1):
                v = (p >> shift) & 31
                tex.append((v << 3) | (v >> 2))
            tex.append(255 * (p & 1))
        tex.extend(bytes(32*(64-h)*4))
    return tex


def pack_actor(rom):
    text = re.sub(r'//[^\n]*', '', ACTOR.read_text())
    segment = mio0(rom, 0x114750)
    vtx = {}
    for match in re.finditer(r'ROM_ASSET_LOAD_VTX\(([^)]+)\)', text):
        name,addr,_,off,size = [v.strip() for v in match[1].split(',')]
        if int(addr,0) != 0x114750:
            raise ValueError('Unexpected vertex bank')
        off = int(off,0)
        vtx[name] = list(struct.iter_unpack('>hhh2xhhbbbB',segment[off:off+int(size)]))
    for name,body in re.findall(r'static const Vtx (mario_wings_\w+)\[\] = \{(.*?)\};', text, re.S):
        verts = []
        for row in body.splitlines():
            if '{{{' not in row:
                continue
            v = list(map(int,re.findall(r'-?\d+',row.split('0xff')[0])))
            verts.append(tuple(v[:3]+v[4:6]+[0,0,127,255]))
        vtx[name] = verts
    lists = dict(re.findall(r'const Gfx mario_(\w+)\[\] = \{(.*?)\};', text, re.S))
    rows = bytearray()
    # joint, color, texture and visibility switch per vertex
    def part(joint, name, paint, decal='', switch=0):
        source = lists[name]
        current = None
        tile = 1+DECALS.index(decal) if decal else 0
        for cmd,args in re.findall(r'gsSP(Vertex|1Triangle|2Triangles)\(([^)]+)\)', source):
            params = [p.strip() for p in args.split(',')]
            if cmd == 'Vertex':
                key,count,slot = params
                current = vtx[key]
                assert int(count) <= len(current) and int(slot)==0
                continue
            for i,param in enumerate(params):
                if i%4==3:
                    continue
                x,y,z,u,v,nx,ny,nz,_ = current[int(param)]
                rows.extend(struct.pack('<5h3b4B3x',x,y,z,u,v,nx,ny,nz,joint,paint,tile,switch))
    part(1,'butt_dl',0)
    part(2,'pants_overalls_shared_dl',0)
    part(2,'tshirt_shared_dl',1)
    part(2,'yellow_button_dl',0,'overalls_button')
    part(3,'face_part_cap_on_dl',2)
    part(3,'face_cap_dl',1)
    part(3,'face_back_hair_cap_on_dl',3)
    part(3,'m_logo_dl',1,'logo')
    part(3,'eyes_cap_on_dl',2,'eyes_center')
    part(3,'hair_sideburn_cap_on_dl',2,'sideburn')
    part(3,'mustache_cap_on_dl',2,'mustache')
    for i,side in enumerate(('left_', 'right_')):
        end = 'shared_dl' if not i else 'dl'
        j = 4*i
        part(j+5,side+'arm_shared_dl',1)
        part(j+6,side+'forearm_shared_dl',1)
        part(j+7,side+'hand_closed_'+end,4,'',1)
        part(j+7,side+'hand_open_'+end,4,'',2)
        part(j+13,side+'thigh_'+('shared_dl' if i else 'dl'),0)
        part(j+14,side+'leg_shared_dl',0)
        part(j+15,side+'foot_'+end,5)
        part(i+20,'wings_half_1_dl',4,'wing',3)
        part(i+20,'wings_half_2_dl',4,'wing_tip',3)
    textures = pack_textures(rom, segment)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'actor.bin').write_bytes(struct.pack('<II',len(rows)//20,len(DECALS))+rows+textures)
    print(f'Baked {len(rows)//60:,} triangles, {len(DECALS)} decals')

def pack_hud(rom):
    segment = mio0(rom, 0x108a40)
    hud = bytearray()
    # Numerals, multiplier, coin, portrait and star from bin/segment2.c.
    for index in [*range(10),33,34,35,36]:
        offset=index*512
        for (p,) in struct.iter_unpack('>H',segment[offset:offset+512]):
            for shift in (11,6,1):
                v=(p>>shift)&31
                hud.append((v<<3)|(v>>2))
            hud.append(255*(p&1))
    (OUT / 'hud.bin').write_bytes(hud)


if __name__ == '__main__':
    rom = cartridge()
    pack_actor(rom)
    pack_hud(rom)
