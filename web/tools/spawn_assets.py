"""Extract the spawn actors from the verified US ROM into the private site build."""
import json
import re
from pathlib import Path

from n64_mesh import DisplayLists, actor_meshes, animation_frames, decompress_mio0, rgba16_png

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


def cannon_shaft(rom, output, textures):
    # Select the shaft beside the first cannon from Bob-omb Battlefield's terrain list.
    stage = DisplayLists(decompress_mio0(rom, 0x3fc2b0))
    stage.textured = True
    part, = stage.read(0x8c28, materials=True)
    data = part['vertices']
    vertices = [data[i:i + 8] for i in range(0, len(data), 8)]
    triangles = [vertices[i:i + 3] for i in range(0, len(vertices), 3)
                 if all(abs(v[0] + 5694) < 150 and abs(v[2] - 5600) < 150 for v in vertices[i:i + 3])]
    if len(triangles) != 10:
        raise ValueError('Expected four walls and a floor in the BoB cannon shaft')
    points = [v for tri in triangles for v in tri]
    cx, cz = [(min(v[i] for v in points) + max(v[i] for v in points)) / 2 for i in (0, 2)]
    rim = max(v[1] for v in points)
    part['vertices'] = []
    for tri in triangles:
        for v in tri:
            v[0] -= cx
            v[1] -= rim
            v[2] -= cz
        # More samples along the lip let the original wall and its UVs follow the campus slope.
        if sum(v[1] == 0 for v in tri) == 2:
            bottom = next(i for i, v in enumerate(tri) if v[1] != 0)
            a, b = tri[(bottom + 1) % 3], tri[(bottom + 2) % 3]
            edge = [[lo + (hi - lo) * i / 16 for lo, hi in zip(a, b)] for i in range(17)]
            for left, right in zip(edge, edge[1:]):
                part['vertices'].extend(tri[bottom] + left + right)
        else:
            part['vertices'].extend(value for vertex in tri for value in vertex)
    offset = part['texture']
    file = f'09{offset:06x}.png'
    tile = stage.tiles[offset]
    rgba16_png(output / file, decompress_mio0(rom, 0x32d070), offset, *tile[:2])
    textures[file] = tile
    part['texture'] = file
    return [part]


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
    meshes, textures = actor_meshes(segments, lists, output)
    meshes['cannonShaft'] = cannon_shaft(rom, output, textures)
    clips = {name: animation_frames(segments[6], address, len(bones)) for name, address in
             {'idle': 0xf3ec, 'walk': 0x10258, 'run': 0xd804}.items()}
    (output / 'actors.json').write_text(json.dumps(
        {'meshes': meshes, 'textures': textures, 'bones': bones, 'clips': clips}, separators=(',', ':')))
