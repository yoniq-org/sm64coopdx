"""Extract the spawn actors from the verified US ROM into the private site build."""
import json
import re
import struct
from pathlib import Path

from n64_mesh import DisplayLists, decompress_mio0, rgba16_png

ROOT = Path(__file__).resolve().parents[2]


def koopa_skeleton(layout):
    geo = (ROOT / 'actors/koopa/geo.inc.c').read_text().split(f'{layout}[] = {{', 1)[1].split('};', 1)[0]
    bones = []
    parents = [-1]
    node = -1
    for line in geo.splitlines():
        if 'GEO_OPEN_NODE' in line:
            parents.append(node)
        elif 'GEO_CLOSE_NODE' in line:
            parents.pop()
        else:
            node = parents[-1]
            part = re.search(r'GEO_ANIMATED_PART\(\w+, (-?\d+), (-?\d+), (-?\d+), (\w+)\)', line)
            if part:
                mesh = part[4].split('_')[-1]
                if mesh == '06007B20':  # Second display list of the eye switch shares the head joint.
                    bones[-1]['blink'] = mesh
                    continue
                node = len(bones)
                bones.append({'parent': parents[-1], 'offset': list(map(int, part.groups()[:3])),
                              'mesh': None if mesh == 'NULL' else mesh})
    return bones


def koopa_frames(segment, address, bone_count):
    _, _, _, _, count, joints, values, indices, _ = struct.unpack_from('>6hIII', segment, address)
    if joints != bone_count:
        raise ValueError('Koopa animation does not match its scene graph')
    channels = list(struct.iter_unpack('>HH', segment[indices & 0xffffff:
                                                      (indices & 0xffffff) + (joints + 1) * 12]))
    return [[struct.unpack_from('>h', segment, (values & 0xffffff) + 2 * (start + min(frame, size - 1)))[0]
             for size, start in channels] for frame in range(count)]


def prepare(rom, output):
    output.mkdir(parents=True, exist_ok=True)
    # Original segment starts and display lists used by the US actor geo layouts.
    segments = {number: decompress_mio0(rom, base) for number, base in
                {3: 0x201410, 4: 0x114750, 6: 0x1c4230, 8: 0x1f2200}.items()}
    lists = {'box': [0x08019318], 'cannonBase': [0x080057f8], 'cannonBarrel': [0x08006660],
             'cap': [0x03022f48, 0x030230b0], 'wing': [0x0401ca00], 'shell': [0x08028b78]}
    bones = koopa_skeleton('koopa_with_shell_geo')
    for bone, bare in zip(bones, koopa_skeleton('koopa_without_shell_geo'), strict=True):
        if bare['mesh'] != bone['mesh']:
            bone['bare'] = bare['mesh']
        for key in ('mesh', 'bare', 'blink'):
            if bone.get(key):
                lists[bone[key]] = [int(bone[key], 16)]
    meshes, textures = {}, {}
    for name, addresses in lists.items():
        meshes[name] = []
        for address in addresses:
            number = address >> 24
            reader = DisplayLists(segments[number])
            parts = reader.read(address & 0xffffff, materials=True)
            for part in parts:
                offset = part['texture']
                if offset is not None:
                    file = f'{number:02x}{offset:06x}.png'
                    if file not in textures:
                        tile = reader.tiles[offset]
                        rgba16_png(output / file, segments[number], offset, *tile[:2])
                        textures[file] = tile
                    part['texture'] = file
            meshes[name].extend(parts)
    clips = {name: koopa_frames(segments[6], address, len(bones)) for name, address in
             {'idle': 0xf3ec, 'walk': 0x10258, 'run': 0xd804}.items()}
    (output / 'actors.json').write_text(json.dumps(
        {'meshes': meshes, 'textures': textures, 'bones': bones, 'clips': clips}, separators=(',', ':')))
