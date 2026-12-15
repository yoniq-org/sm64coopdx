"""Build the display meshes and animation clips for the browser directly from the US ROM."""
import array
import json
import re
import struct
from pathlib import Path

from n64_mesh import DisplayLists, decompress_mio0, rgba16_png

ROOT = Path(__file__).resolve().parents[2]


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
    reader = DisplayLists(segment)
    textures = set()

    def parts(name):
        result = reader.read(offsets['mario_' + name]) if name else []
        textures.update(part['texture'] for part in result if part['texture'] is not None)
        return result

    mesh = [{'parent': parent, 'offset': offset, 'parts': parts(name)} for parent, offset, name in bones]
    mesh[7]['open'] = parts('left_hand_open')
    mesh[11]['open'] = parts('right_hand_open')
    mesh[11]['peace'] = parts('right_hand_peace')
    eyes = dict(re.findall(r'ROM_ASSET_LOAD_TEXTURE\(mario_texture_eyes_(\w+),[^,]+,[^,]+,[^,]+,\s*(0x\w+)', source))
    eye_frames = [int(eyes[key], 16) for key in ('front', 'half_closed', 'closed', 'right', 'left', 'up', 'down', 'dead')]
    textures.update(eye_frames)
    # Each face decal and overall button in the high-resolution Mario list is 32 x 32 RGBA5551.
    for addr in textures:
        rgba16_png(output / f'{addr}.png', segment, addr, 32, 32)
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
