"""Populate CoopDX's animation table and audio banks from the verified US cartridge."""
import re
import struct
import subprocess
import sys
import zlib

from layout import BUILD, PORT
from rom import cartridge

SOUND = PORT / 'sound'


def animations(rom):
    generated = subprocess.check_output([sys.executable, 'tools/mario_anims_converter.py'],
                                        cwd=PORT, text=True)
    struct_code, loads = generated.split('ROM_ASSET_LOAD_MARIO_ANIM(', 1)
    arrays = {}
    for row in loads.split('ROM_ASSET_LOAD_MARIO_ANIM('):
        name, _, addr, _, offset, size = row.split(')')[0].split(',')
        base = int(addr, 0) + int(offset, 0)
        count = int(size) // 2
        values = struct.unpack_from(f'>{count}h', rom, base)
        arrays[name] = '{' + ','.join(map(str, values)) + '},'
    # The converter emits the declarations and the matching arrays in identical order.
    keys = re.findall(r'^[us]16 (\w+)\[\d+\];', struct_code, re.M)
    if len(keys) != len(arrays) or struct_code.count('\n{0},\n') == 0:
        raise ValueError('Unknown animation layout')
    it = iter(keys)
    result, n = re.subn(r'^\{0\},$', lambda _: arrays[next(it)], struct_code, flags=re.M)
    if n != len(keys):
        raise ValueError('Incomplete animation table')
    return result


def wasm_bank(buf, instruments):
    """Pack pointer-sized fields as wasm32. Keep the original relative offsets.

    The tracked banks were serialized by assemble_sound.py for a 64-bit host.
    Read from an immutable copy since duplicate instrument/sample offsets occur.
    """
    raw = bytes(buf)

    def uint(at):
        return struct.unpack_from('<I', raw, at)[0]

    def narrow(at, words):
        # Each field occupies a separate 8-byte slot. This includes the low
        # 32-bit float tuning bits of an AudioBankSound and its sample pointer.
        for k in range(words):
            buf[at+4*k:at+4*k+4] = raw[at+8*k:at+8*k+4]

    for i in range(struct.unpack_from('<H', raw, 2)[0]):
        pos, size = struct.unpack_from('<QQ', raw, 8 + i*16)
        struct.pack_into('<II', buf, 4 + i*8, pos, size)
        if not instruments:
            continue
        n_inst, n_drum = struct.unpack_from('<II', raw, pos)
        start = pos+16
        narrow(start, n_inst+1)
        for k in range(1, n_inst+1):
            ptr = uint(start + k*8)
            if ptr:
                inst = start + ptr
                narrow(inst, 8)
                for note in (16, 32, 48):
                    sample = uint(inst + note)
                    if sample:
                        narrow(start+sample, 5)
        if n_drum:
            drums = start + uint(start)
            narrow(drums, n_drum)
            for k in range(n_drum):
                drum = start + uint(drums + k*8)
                narrow(drum, 4)
                sample = uint(drum+8)
                if sample:
                    narrow(start+sample, 5)
    return buf


def bank(rom, source, length=None, patches=None):
    buf = bytearray(zlib.decompress((SOUND / source).read_bytes()))
    if length:
        buf.extend(bytes(length - len(buf)))
    if patches:
        table = (SOUND / f'{patches}_offsets.h').read_text()
        offsets = {k: int(v, 0) for k, v in re.findall(r'#define (\w+) (0x[\da-fA-F]+)', table)}
        manifest = (SOUND / f'{patches}_assets.c').read_text()
        for row in re.findall(r'ROM_ASSET_LOAD_\w+\(([^)]+)\);', manifest):
            _, dest, addr, _, offset, size = row.split(',')
            key = dest.split('[')[1].split(']')[0]
            if patches == 'sequences' and not key.startswith(('SEQUENCE_us_01_', 'SEQUENCE_us_03_', 'SEQUENCE_us_0E_')):
                continue
            pos = offsets[key]
            base = int(addr, 0) + int(offset, 0)
            if pos + int(size) > len(buf):
                raise ValueError('Audio bank overflow')
            buf[pos:pos+int(size)] = rom[base:base+int(size)]
    return buf if source == "bank_sets_compressed" else wasm_bank(buf, source.endswith(".ctl"))


def build(rom):
    BUILD.mkdir(exist_ok=True)
    with (BUILD / 'rom.c').open('w') as f:
        f.write(animations(rom))
        for name, data in [
            ('gSoundDataADSR', bank(rom, 'sound_data_compressed.ctl')),
            ('gSoundDataRaw', bank(rom, 'sound_data_compressed.tbl', 0x5b8200, 'samples')),
            ('gMusicData', bank(rom, 'sequences_compressed.bin', 0x1ca00, 'sequences')),
            ('gBankSetsData', bank(rom, 'bank_sets_compressed')),
        ]:
            (BUILD / f'{name}.bin').write_bytes(data)
            f.write(f'\n_Alignas(16) unsigned char {name}[] = {{\n#embed "{name}.bin"\n}};\n')


if __name__ == '__main__':
    build(cartridge())
