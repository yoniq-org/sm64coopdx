"""Read the Fast3D geometry and RGBA16 textures used by the web actors."""
import struct
import zlib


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


def rgba16_png(path, segment, address, width, height):
    rgba = bytearray()
    for (value,) in struct.iter_unpack('>H', segment[address:address + width * height * 2]):
        rgba.extend([((value >> shift) & 31) * 255 // 31 for shift in (11, 6, 1)] + [(value & 1) * 255])
    png(path, width, height, rgba)


class DisplayLists:
    def __init__(self, segment, lighting=True):
        self.segment = segment
        self.color = (255, 255, 255)
        self.textured = False
        self.texture = None
        self.width = self.height = 32
        self.lighting = lighting
        self.decal = False
        self.clamp_s = self.clamp_t = False
        self.verts = [None] * 16
        self.tiles = {}

    def read(self, address, materials=False):
        groups = {}
        self._draw(address, groups, materials)
        parts = []
        for (color, texture, unlit, decal), vertices in groups.items():
            part = {'rgb': color, 'texture': texture, 'vertices': vertices}
            if materials:
                part.update(unlit=unlit, decal=decal)
            parts.append(part)
        return parts

    def _draw(self, address, groups, materials):
        while True:
            w0, w1 = struct.unpack_from('>II', self.segment, address)
            address += 8
            op, arg = w0 >> 24, w1 & 0xffffff
            if op == 0xb8:  # G_ENDDL
                return
            if op == 0x06:  # G_DL or G_BRANCH_DL
                self._draw(arg, groups, materials)
                if (w0 >> 16) & 255:
                    return
            elif op == 0x03 and (w0 >> 16) & 255 == 0x86:
                self.color = tuple(self.segment[arg:arg + 3])
            elif op == 0xbb:
                self.textured = bool(w0 & 255)
            elif op == 0xfd:
                self.texture = arg
            elif op == 0xf2:  # Render tile dimensions, in 10.2 fixed point.
                self.width = (((w1 >> 12) & 0xfff) - ((w0 >> 12) & 0xfff)) // 4 + 1
                self.height = ((w1 & 0xfff) - (w0 & 0xfff)) // 4 + 1
            elif op == 0xf5 and not (w1 >> 24 & 7):
                self.clamp_s, self.clamp_t = bool(w1 & (2 << 8)), bool(w1 & (2 << 18))
            elif op in (0xb6, 0xb7) and w1 & 0x20000:
                self.lighting = op == 0xb7
            elif op == 0xfc:
                self.decal = (w0, w1) == (0xfc147e28, 0x44fe7b3d)
            elif op == 0x04:
                first = (w0 >> 16) & 15
                for j in range((w0 & 65535) // 16):
                    vertex = struct.unpack_from('>3hH2h3bB', self.segment, arg + 16 * j)
                    self.verts[first + j] = [*vertex[:3], *vertex[4:9]]
            elif op == 0xbf:
                tex = self.texture if self.textured else None
                if tex is not None:
                    self.tiles[tex] = (self.width, self.height, self.clamp_s, self.clamp_t)
                key = (self.color, tex, materials and not self.lighting, materials and self.decal)
                vertices = groups.setdefault(key, [])
                for shift in (16, 8, 0):
                    vertices.extend(self.verts[((w1 >> shift) & 255) // 10])


def actor_meshes(segments, lists, output, lighting=True):
    meshes, textures = {}, {}
    for name, addresses in lists.items():
        meshes[name] = []
        for address in addresses:
            number = address >> 24
            reader = DisplayLists(segments[number], lighting)
            parts = reader.read(address & 0xffffff, materials=True)
            for part in parts:
                offset = part['texture']
                if offset is None:
                    continue
                file = f'{number:02x}{offset:06x}.png'
                if file not in textures:
                    tile = reader.tiles[offset]
                    rgba16_png(output / file, segments[number], offset, *tile[:2])
                    textures[file] = tile
                part['texture'] = file
            meshes[name].extend(parts)
    return meshes, textures


def animated_parts(rom, pos):
    """Read the joint hierarchy of an actor GEO with a single animated branch."""
    bones, parents, lists, alpha = [], [-1], {}, set()
    joint = -1
    while rom[pos] != 0x01:  # GEO_END
        op = rom[pos]
        if op == 0x04:
            parents.append(joint)
        elif op == 0x05:
            parents.pop()
            joint = parents[-1] if parents else -1
        elif op == 0x13:  # GEO_ANIMATED_PART
            x, y, z, address = struct.unpack_from('>3hI', rom, pos + 2)
            name = f'{address:08x}' if address else None
            if name:
                lists[name] = [address]
                if rom[pos + 1] == 4:  # LAYER_ALPHA
                    alpha.add(name)
            joint = len(bones)
            bones.append({'parent': parents[-1], 'offset': [x, y, z], 'mesh': name})
        elif op not in (0x16, 0x1d):  # GEO_SHADOW, GEO_SCALE
            raise ValueError(f'Unexpected actor GEO command {op:#x} at {pos:#x}')
        pos += {0x13: 12, 0x16: 8, 0x1d: 8}.get(op, 4)
    return bones, lists, alpha


def animation_frames(segment, address, bone_count):
    _, _, _, _, count, joints, values, indices, _ = struct.unpack_from('>6hIII', segment, address)
    if joints != bone_count:
        raise ValueError('Animation does not match its scene graph')
    indices &= 0xffffff
    values &= 0xffffff
    channels = list(struct.iter_unpack('>HH', segment[indices:indices + (joints + 1) * 12]))
    return [[struct.unpack_from('>h', segment, values + 2 * (start + min(frame, size - 1)))[0]
             for size, start in channels] for frame in range(count)]
