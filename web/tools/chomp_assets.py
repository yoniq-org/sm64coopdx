"""Read the chained Chomp, its metallic links and its wooden post from the verified US ROM."""
import json
import math
import struct

from n64_mesh import actor_meshes, animated_parts, animation_frames, decompress_mio0


def prepare(rom, output):
    output.mkdir(parents=True, exist_ok=True)
    segment = decompress_mio0(rom, 0x1c4230)  # group14
    geo = 0x1d7c90
    bones, lists, alpha = animated_parts(rom, geo + 0x5ec)  # chain_chomp_geo
    for name, offset in [('post', 0xc4), ('link', 0x5e0)]:
        lists[name] = [struct.unpack_from('>I', rom, geo + offset)[0]]
    alpha.add('link')

    meshes, textures = actor_meshes({6: segment}, lists, output)
    for name, parts in meshes.items():
        for part in parts:
            if part['unlit']:
                part['vertexColors'] = True  # The unlit jaws have baked vertex shading.
            if name in alpha:
                part['cutout'] = True

    # bhvWoodenPost uses the octagonal collision mesh, including its walkable top.
    command, count = struct.unpack_from('>HH', segment, 0x2490)
    if command != 0x40:
        raise ValueError('Invalid post collision mesh')
    vertices = list(struct.iter_unpack('>3h', segment[0x2494:0x2494 + count * 6]))
    top = max(y for _, y, _ in vertices)
    ring = sorted(((x, z) for x, y, z in vertices if y == top), key=lambda p: math.atan2(p[1], p[0]))
    collision = {'ring': ring, 'top': top, 'bottom': min(y for _, y, _ in vertices)}
    anim = struct.unpack_from('>I', segment, 0x25178)[0] & 0xffffff
    data = {'bones': bones, 'frames': animation_frames(segment, anim, len(bones)),
            'meshes': meshes, 'textures': textures, 'postCollision': collision}
    (output / 'actor.json').write_text(json.dumps(data, separators=(',', ':')))
