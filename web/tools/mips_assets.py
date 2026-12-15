"""Read MIPS's model and animations from the verified US ROM."""
import json
import struct

from n64_mesh import actor_meshes, animated_parts, animation_frames, decompress_mio0


def prepare(rom, output):
    output.mkdir(parents=True, exist_ok=True)
    segment = decompress_mio0(rom, 0x1d8310)  # group15
    bones, lists, _ = animated_parts(rom, 0x1e5038)  # mips_geo
    meshes, textures = actor_meshes({6: segment}, lists, output)
    clips = {}
    for index, name in [(0, 'idle'), (1, 'run'), (2, 'fall'), (4, 'held')]:
        address = struct.unpack_from('>I', segment, 0x15724 + index * 4)[0] & 0xffffff
        clips[name] = animation_frames(segment, address, len(bones))
    data = {'bones': bones, 'meshes': meshes, 'textures': textures, 'clips': clips}
    (output / 'actor.json').write_text(json.dumps(data, separators=(',', ':')))
