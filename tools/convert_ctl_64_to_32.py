#!/usr/bin/env python3
"""Convert 64-bit little-endian sound_data.ctl internal AudioBank structs to 32-bit little-endian
while keeping the outer ALSeqFile header in 64-bit format (matching ALSeqFile padding on wasm32)."""
import struct
import sys


def align16(n):
    return (n + 15) & ~15


def convert_bank(raw64):
    # First 16 bytes: (num_inst, num_drums, shared, date) as 4x u32
    num_inst, num_drums, shared, date = struct.unpack_from("<IIII", raw64, 0)
    b = raw64[16:]

    # Parse 64-bit AudioBank starting at b[0]
    drums_ptr64 = struct.unpack_from("<Q", b, 0)[0]
    inst_ptrs64 = [struct.unpack_from("<Q", b, 8 + i * 8)[0] for i in range(num_inst)]

    # Collect all referenced envelopes, samples, books, loops, instruments, drums
    samples64 = {}     # old_off -> dict
    envelopes64 = {}   # old_off -> bytes
    instruments = []   # (old_off, dict)
    drums = []         # (old_off, dict)

    def read_envelope(off):
        if off == 0 or off in envelopes64:
            return
        pos = off
        chunks = []
        while pos + 4 <= len(b):
            delay, arg = struct.unpack_from(">HH", b, pos)
            chunks.append(b[pos:pos + 4])
            pos += 4
            if delay in (0, 0xFFFF, 0xFFFE, 0xFFFD):
                break
        envelopes64[off] = b"".join(chunks)

    def read_sample(off):
        if off == 0 or off in samples64:
            return
        # 64-bit AudioBankSample:
        # 0: u32 unused/loaded + 4 pad
        # 8: u64 sampleAddr
        # 16: u64 loop
        # 24: u64 book
        # 32: u32 sampleSize
        hdr, sample_addr, loop_off, book_off, sample_size = struct.unpack_from("<IxxxxQQQI", b, off)
        # Book: i32 order, i32 npredictors, then 8*order*npredictors s16
        order, npred = struct.unpack_from("<ii", b, book_off)
        book_n = 8 * order * npred
        book_bytes = b[book_off:book_off + 8 + book_n * 2]
        # Loop: u32 start, u32 end, i32 count, u32 pad, then if count != 0 -> 16 s16
        l_start, l_end, l_count, l_pad = struct.unpack_from("<IIiI", b, loop_off)
        loop_bytes = b[loop_off:loop_off + 16 + (32 if l_count != 0 else 0)]
        samples64[off] = {
            "hdr": hdr,
            "sample_addr": sample_addr,
            "sample_size": sample_size,
            "book_bytes": book_bytes,
            "loop_bytes": loop_bytes,
        }

    def read_sound(off):
        # 64-bit AudioBankSound: u64 sample, f32 tuning, 4 pad
        s_off, tuning = struct.unpack_from("<Qfxxxx", b, off)
        read_sample(s_off)
        return (s_off, tuning)

    seen_inst = {}
    for p in inst_ptrs64:
        if p == 0 or p in seen_inst:
            continue
        # 64-bit Instrument:
        # 0: 4 bytes + 4 pad
        # 8: u64 envelope
        # 16: sound_lo (16B)
        # 32: sound (16B)
        # 48: sound_hi (16B)
        b0, b1, b2, b3, env_off = struct.unpack_from("<BBBBxxxxQ", b, p)
        read_envelope(env_off)
        s_lo = read_sound(p + 16)
        s_mid = read_sound(p + 32)
        s_hi = read_sound(p + 48)
        d = {"bytes": (b0, b1, b2, b3), "env": env_off, "lo": s_lo, "mid": s_mid, "hi": s_hi}
        seen_inst[p] = d
        instruments.append((p, d))

    drum_ptrs64 = []
    if drums_ptr64 != 0 and num_drums > 0:
        drum_ptrs64 = [struct.unpack_from("<Q", b, drums_ptr64 + i * 8)[0] for i in range(num_drums)]
        for dp in drum_ptrs64:
            if dp == 0:
                drums.append((0, None))
                continue
            # 64-bit Drum:
            # 0: 4 bytes + 4 pad
            # 8: sound (16B)
            # 24: u64 envelope
            r0, r1, r2, r3 = struct.unpack_from("<BBBB", b, dp)
            snd = read_sound(dp + 8)
            env_off = struct.unpack_from("<Q", b, dp + 24)[0]
            read_envelope(env_off)
            drums.append((dp, {"bytes": (r0, r1, r2, r3), "sound": snd, "env": env_off}))

    # Now re-serialize in 32-bit little-endian layout!
    out = bytearray()

    def pad16():
        rem = len(out) & 15
        if rem:
            out.extend(b"\0" * (16 - rem))

    # Reserve drum ptr + num_inst inst ptrs (4 bytes each!)
    out.extend(b"\0" * (4 * (1 + num_inst)))
    pad16()

    # Emit samples + books + loops
    sample_map = {}
    for old_off, s in samples64.items():
        s_pos = len(out)
        sample_map[old_off] = s_pos
        # 32-bit AudioBankSample: u32 hdr, u32 sampleAddr, u32 loop, u32 book, u32 sampleSize
        out.extend(struct.pack("<IIIII", s["hdr"], s["sample_addr"], 0, 0, s["sample_size"]))
        pad16()
        book_pos = len(out)
        out.extend(s["book_bytes"])
        pad16()
        loop_pos = len(out)
        out.extend(s["loop_bytes"])
        pad16()
        struct.pack_into("<II", out, s_pos + 8, loop_pos, book_pos)

    # Emit envelopes
    env_map = {}
    for old_off, eb in envelopes64.items():
        env_map[old_off] = len(out)
        out.extend(eb)
        pad16()

    def pack_sound32(snd):
        s_off, tuning = snd
        new_s = 0 if s_off == 0 else sample_map[s_off]
        return struct.pack("<If", new_s, tuning)

    # Emit instruments
    inst_map = {}
    for old_off, inst in instruments:
        inst_map[old_off] = len(out)
        b0, b1, b2, b3 = inst["bytes"]
        new_env = 0 if inst["env"] == 0 else env_map[inst["env"]]
        out.extend(struct.pack("<BBBBI", b0, b1, b2, b3, new_env))
        out.extend(pack_sound32(inst["lo"]))
        out.extend(pack_sound32(inst["mid"]))
        out.extend(pack_sound32(inst["hi"]))
    pad16()

    # Patch instrument pointers
    for i, p in enumerate(inst_ptrs64):
        struct.pack_into("<I", out, 4 + i * 4, 0 if p == 0 else inst_map[p])

    # Emit drums
    if drums_ptr64 != 0 and num_drums > 0:
        new_drum_ptrs = []
        for old_dp, d in drums:
            if d is None:
                new_drum_ptrs.append(0)
                continue
            new_drum_ptrs.append(len(out))
            r0, r1, r2, r3 = d["bytes"]
            new_env = 0 if d["env"] == 0 else env_map[d["env"]]
            out.extend(struct.pack("<BBBB", r0, r1, r2, r3))
            out.extend(pack_sound32(d["sound"]))
            out.extend(struct.pack("<I", new_env))
        pad16()
        drum_table_pos = len(out)
        for dp in new_drum_ptrs:
            out.extend(struct.pack("<I", dp))
        pad16()
        struct.pack_into("<I", out, 0, drum_table_pos)

    return raw64[:16] + bytes(out)


def main():
    inp, outp = sys.argv[1], sys.argv[2]
    data = open(inp, "rb").read()
    magic, count = struct.unpack_from("<HH", data, 0)
    entries = []
    for i in range(count):
        off, length = struct.unpack_from("<QIxxxx", data, 8 + i * 16)
        entries.append((off, length))

    # Deduplicate banks with same offset
    header_size = align16(8 + count * 16)
    payload = bytearray()
    converted_cache = {}
    new_entries = []
    for off, length in entries:
        if off not in converted_cache:
            bank32 = convert_bank(data[off:off + length])
            new_off = header_size + len(payload)
            payload.extend(bank32)
            rem = len(payload) & 15
            if rem:
                payload.extend(b"\0" * (16 - rem))
            converted_cache[off] = (new_off, len(bank32))
        new_entries.append(converted_cache[off])

    out = bytearray()
    out.extend(struct.pack("<HHxxxx", magic, count))
    for off, length in new_entries:
        out.extend(struct.pack("<QIxxxx", off, length))
    while len(out) < header_size:
        out.append(0)
    out.extend(payload)
    while len(out) & 63:
        out.append(0)

    open(outp, "wb").write(out)
    print(f"Converted {count} audio banks 64->32 bit: {len(data)} -> {len(out)} bytes")


if __name__ == "__main__":
    main()
