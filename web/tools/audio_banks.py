"""Repack the PC port's little-endian 64-bit sound metadata for wasm32.

Sample offsets must stay fixed because the ROM loader writes to the original
CoopDX offsets. Books, envelopes, loops and raw ADPCM payloads are byte stable.
"""

from pathlib import Path
import struct
import zlib

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "web/build/audio"
OUT.mkdir(parents=True, exist_ok=True)


def narrow_control_bank(source, output, start, size):
    instruments, drums = struct.unpack_from("<II", source, start)
    base = start + 16

    def read(fmt, at):
        if not 0 <= at < size - 16:
            raise ValueError("Audio bank pointer outside its allocation")
        return struct.unpack_from("<" + fmt, source, base + at)

    def write(fmt, at, *values):
        struct.pack_into("<" + fmt, output, base + at, *values)

    def sound(source_at, target_at):
        sample, tuning = read("Qf", source_at)
        write("If", target_at, sample, tuning)
        if sample:
            flags, wave, loop, book, length = read("I4xQQQI", sample)
            write("IIIII", sample, flags, wave, loop, book, length)

    (drum_table,) = read("Q", 0)
    write("I", 0, drum_table)
    for index in range(instruments):
        (instrument,) = read("Q", 8 + index * 8)
        write("I", 4 + index * 4, instrument)
        if instrument:
            (envelope,) = read("Q", instrument + 8)
            write("I", instrument + 4, envelope)
            for slot in range(3):
                sound(instrument + 16 + slot * 16, instrument + 8 + slot * 8)
    for index in range(drums):
        (drum,) = read("Q", drum_table + index * 8)
        write("I", drum_table + index * 4, drum)
        if drum:
            sound(drum + 8, drum + 4)
            (envelope,) = read("Q", drum + 24)
            write("I", drum + 12, envelope)


def convert(filename, controls=False):
    source = zlib.decompress((ROOT / "sound" / filename).read_bytes())
    output = bytearray(source)
    (count,) = struct.unpack_from("<H", source, 2)
    for i in range(count):
        offset, size = struct.unpack_from("<QI", source, 8 + 16 * i)
        struct.pack_into("<II", output, 4 + 8 * i, offset, size)
        if controls:
            narrow_control_bank(source, output, offset, size)
    return output


sections = [
    ("gSoundDataADSR", convert("sound_data_compressed.ctl", controls=True), 0),
    ("gSoundDataRaw", convert("sound_data_compressed.tbl"), 0x5B8200),
    ("gMusicData", convert("sequences_compressed.bin"), 0x1CA00),
    (
        "gBankSetsData",
        zlib.decompress((ROOT / "sound/bank_sets_compressed").read_bytes()),
        0,
    ),
]
with (OUT / "banks.s").open("w") as assembly:
    for symbol, data, capacity in sections:
        binary = OUT / (symbol + ".bin")
        binary.write_bytes(data)
        assembly.write(
            f'.section .data.{symbol},"",@\n.globl {symbol}\n.p2align 4\n{symbol}:\n'
        )
        assembly.write(f'.incbin "{binary.relative_to(ROOT)}"\n')
        if capacity > len(data):
            assembly.write(f".zero {capacity - len(data)}\n")
        assembly.write(f".size {symbol}, .-{symbol}\n")
