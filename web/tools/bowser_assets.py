"""Read Bowser in the Sky's opaque rig and locomotion clips from the verified US ROM."""
import json
import struct

from n64_mesh import actor_meshes, animation_frames, decompress_mio0


def bowser_skeleton(rom):
    # Opaque branch bowser_geo_0000D8 in the US group12 GEO segment.
    pos = 0x1b9070 + 0xd8
    bones, parents, lists = [], [-1], {}
    node = -1
    eye_cases = 0
    while rom[pos] != 0x03:  # GEO_RETURN
        op = rom[pos]
        if op == 0x04:  # GEO_OPEN_NODE
            parents.append(node)
        elif op == 0x05:
            parents.pop()
            node = parents[-1]
        elif op == 0x0e:  # All eye cases use the same animated joint.
            eye_cases = struct.unpack_from('>H', rom, pos + 2)[0]
            node = parents[-1]
        elif op == 0x13:
            x, y, z, address = struct.unpack_from('>3hI', rom, pos + 2)
            mesh = f'{address:08x}' if address else None
            if mesh:
                lists[mesh] = [address]
            if eye_cases:
                if node == parents[-1]:
                    node = len(bones)
                    bones.append({'parent': parents[-1], 'offset': [x, y, z], 'eyes': []})
                bones[node]['eyes'].append(mesh)
                eye_cases -= 1
            else:
                node = len(bones)
                bones.append({'parent': parents[-1], 'offset': [x, y, z], 'mesh': mesh})
        elif op == 0x16:  # Shadow container above the root joint.
            node = -1
        elif op != 0x18:  # GEO_ASM updates an object anchor, without adding a joint.
            raise ValueError(f'Unexpected Bowser GEO command {op:#x} at {pos:#x}')
        pos += 12 if op == 0x13 else 8 if op in (0x0e, 0x16, 0x18) else 4
    return bones, lists


def prepare(rom, output):
    output.mkdir(parents=True, exist_ok=True)
    segment = decompress_mio0(rom, 0x188440)
    bones, lists = bowser_skeleton(rom)
    # geo_bits_bowser_coloring clears G_LIGHTING. The normal bytes become unsigned vertex RGB.
    meshes, textures = actor_meshes({6: segment}, lists, output, lighting=False)
    table = 0x577e0  # US group12 animation pointer table
    clips = {}
    for index in (12, 13, 18, 19, 20, 21):
        address = struct.unpack_from('>I', segment, table + index * 4)[0] & 0xffffff
        clips[index] = animation_frames(segment, address, len(bones))
    (output / 'actor.json').write_text(json.dumps(
        {'bones': bones, 'meshes': meshes, 'textures': textures, 'clips': clips}, separators=(',', ':')))
