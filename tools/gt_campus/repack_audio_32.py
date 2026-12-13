#!/usr/bin/env python3
"""Repack sm64coopdx sound banks from 64-bit pointers to 32-bit pointers.

The shipped ctl/tbl/sequences blobs are assembled with --bitwidth 64. A
wasm32 build overlays those bytes onto 32-bit structs in patch_audio_bank
and walks off the end of the bank. Sample bytes and sequence bodies stay
where they are: ROM loads overwrite them at the offsets in
sound/samples_offsets.h and sound/sequences_offsets.h. Only pointer words
change width.

Pass the decompressed files. The rewrite is idempotent.
"""

import os
import struct
import sys

CTL = 1
TBL = 2
SEQ = 3


def align(val, n):
    return (val + n - 1) & ~(n - 1)


def header_kind(data):
    if len(data) < 16:
        raise SystemExit("audio file is shorter than a header")
    magic, count = struct.unpack_from("<HH", data, 0)
    if magic not in (CTL, TBL, SEQ) or not (1 <= count <= 512):
        raise SystemExit("bad audio magic %s count %s" % (magic, count))
    pad = struct.unpack_from("<I", data, 4)[0]
    if pad == 0:
        off = struct.unpack_from("<Q", data, 8)[0]
        h64 = align(8 + count * 16, 16)
        if h64 <= off < 0x1000000:
            return "64", magic, count
    off32 = struct.unpack_from("<I", data, 4)[0]
    h32 = align(4 + count * 8, 16)
    if h32 <= off32 < 0x1000000:
        return "32", magic, count
    raise SystemExit("unrecognized audio header magic=%s count=%s" % (magic, count))


def read_entries(data, kind, count):
    entries = []
    if kind == "64":
        base, step, fmt = 8, 16, "<QI"
    else:
        base, step, fmt = 4, 8, "<II"
    for i in range(count):
        off, length = struct.unpack_from(fmt, data, base + i * step)
        if off >> 32:
            raise SystemExit("entry %d offset does not fit in 32 bits" % i)
        entries.append((off, length))
    return entries


def rewrite_header(data):
    """Rewrite an ALSeqFile directory in place. Body bytes stay put."""
    kind, magic, count = header_kind(data)
    if kind == "32":
        return data, False
    entries = read_entries(data, "64", count)
    h32 = align(4 + count * 8, 16)
    # Sequence 0 (and every tbl/ctl body) starts at the first offset.
    # The 32-bit directory is shorter, so it must end before that byte.
    first = min(off for off, length in entries if off)
    if h32 > first:
        raise SystemExit("32-bit header (%d) would overwrite data at %d" % (h32, first))
    for off, length in entries:
        if off and off < h32:
            raise SystemExit("entry offset %#x falls inside the new header" % off)
        if length >> 32:
            raise SystemExit("length does not fit in 32 bits")
    out = bytearray(data)
    out[:h32] = b"\0" * h32
    struct.pack_into("<HH", out, 0, magic, count)
    for i, (off, length) in enumerate(entries):
        struct.pack_into("<II", out, 4 + i * 8, off, length)
    return bytes(out), True


class RangeSet:
    def __init__(self):
        self.spans = []

    def add(self, start, end, what):
        if start < 0 or end < start:
            raise SystemExit("bad span %s %#x-%#x" % (what, start, end))
        for s, e, w in self.spans:
            if start < e and s < end:
                raise SystemExit("overlap %s %#x-%#x with %s %#x-%#x" % (what, start, end, w, s, e))
        self.spans.append((start, end, what))

    def contains(self, pos):
        for s, e, w in self.spans:
            if s <= pos < e:
                return w
        return None


def parse_ctl(data, kind):
    word = 8 if kind == "64" else 4
    _, magic, count = header_kind(data)
    if magic != CTL:
        raise SystemExit("not a ctl file")
    entries = read_entries(data, kind, count)
    banks = []
    for bi, (off, length) in enumerate(entries):
        if off + length > len(data):
            raise SystemExit("bank %d extends past end of ctl" % bi)
        banks.append(parse_bank(data[off : off + length], word, bi))
    return banks


def uword(buf, off, word):
    if word == 8:
        return struct.unpack_from("<Q", buf, off)[0]
    return struct.unpack_from("<I", buf, off)[0]


def parse_bank(bank, word, bi):
    if len(bank) < 16 or len(bank) % 16:
        raise SystemExit("bank %d length %#x is not 16-aligned" % (bi, len(bank)))
    ni, nd, shared, date = struct.unpack_from("<IIII", bank, 0)
    body = bank[16:]
    if ni > 256 or nd > 256:
        raise SystemExit("bank %d has implausible counts ni=%d nd=%d" % (bi, ni, nd))
    ranges = RangeSet()
    table_end = (1 + ni) * word
    ranges.add(0, table_end, "table")
    drums_off = uword(body, 0, word)
    inst_offs = [uword(body, word + i * word, word) for i in range(ni)]

    samples = {}
    books = {}
    loops = {}
    insts = {}
    drums = {}
    envs = set()

    def need(off, size, what):
        if off + size > len(body):
            raise SystemExit("bank %d %s at %#x extends past body" % (bi, what, off))
        ranges.add(off, off + size, what)

    def parse_sample(off):
        if off in samples:
            return
        # unused/loaded word, pad to pointer, sampleAddr, loop, book, sampleSize
        if word == 8:
            size = 36
            addr = uword(body, off + 8, 8)
            loop = uword(body, off + 16, 8)
            book = uword(body, off + 24, 8)
            sample_size = struct.unpack_from("<I", body, off + 32)[0]
            if body[off : off + 8] != b"\0" * 8:
                raise SystemExit("bank %d sample %#x unused word is not zero" % (bi, off))
        else:
            size = 20
            addr = uword(body, off + 4, 4)
            loop = uword(body, off + 8, 4)
            book = uword(body, off + 12, 4)
            sample_size = struct.unpack_from("<I", body, off + 16)[0]
            if body[off : off + 4] != b"\0" * 4:
                raise SystemExit("bank %d sample %#x unused word is not zero" % (bi, off))
        if addr >> 32:
            raise SystemExit("bank %d sample address does not fit in 32 bits" % bi)
        need(off, size, "sample")
        samples[off] = (addr, sample_size, loop, book)
        parse_book(book)
        parse_loop(loop)

    def parse_book(off):
        if off in books:
            return
        order, npred = struct.unpack_from("<ii", body, off)
        if not (0 <= order <= 16 and 0 <= npred <= 512):
            raise SystemExit("bank %d book %#x order=%s npred=%s" % (bi, off, order, npred))
        ncoef = 8 * order * npred
        raw = body[off + 8 : off + 8 + ncoef * 2]
        if len(raw) != ncoef * 2:
            raise SystemExit("bank %d book %#x truncated" % (bi, off))
        table = struct.unpack("<" + "h" * ncoef, raw) if ncoef else ()
        need(off, 8 + ncoef * 2, "book")
        books[off] = (order, npred, table)

    def parse_loop(off):
        if off in loops:
            return
        start, end, count, pad = struct.unpack_from("<IIiI", body, off)
        state = ()
        size = 16
        if count != 0:
            state = struct.unpack_from("<16h", body, off + 16)
            size = 48
        if pad != 0:
            raise SystemExit("bank %d loop %#x pad is %#x" % (bi, off, pad))
        need(off, size, "loop")
        loops[off] = (start, end, count, state)

    def parse_sound(off):
        sample = uword(body, off, word)
        if word == 8:
            tuning = body[off + 8 : off + 12]
            if body[off + 12 : off + 16] != b"\0" * 4:
                raise SystemExit("bank %d sound %#x pad is not zero" % (bi, off))
        else:
            tuning = body[off + 4 : off + 8]
        if sample:
            parse_sample(sample)
        return sample, tuning

    def parse_inst(off):
        if off in insts:
            return
        head = body[off : off + 4]
        if word == 8:
            if body[off + 4 : off + 8] != b"\0" * 4:
                raise SystemExit("bank %d inst %#x pad is not zero" % (bi, off))
            env = uword(body, off + 8, 8)
            sounds = [parse_sound(off + 16 + k * 16) for k in range(3)]
            size = 64
        else:
            env = uword(body, off + 4, 4)
            sounds = [parse_sound(off + 8 + k * 8) for k in range(3)]
            size = 32
        need(off, size, "inst")
        if env:
            envs.add(env)
        insts[off] = (head, env, sounds)

    def parse_drum(off):
        if off in drums:
            return
        head = body[off : off + 4]
        if word == 8:
            if body[off + 4 : off + 8] != b"\0" * 4:
                raise SystemExit("bank %d drum %#x head pad is not zero" % (bi, off))
            sample, tuning = parse_sound(off + 8)
            if body[off + 20 : off + 24] != b"\0" * 4:
                raise SystemExit("bank %d drum %#x sound pad is not zero" % (bi, off))
            env = uword(body, off + 24, 8)
            size = 32
        else:
            sample = uword(body, off + 4, 4)
            tuning = body[off + 8 : off + 12]
            env = uword(body, off + 12, 4)
            if sample:
                parse_sample(sample)
            size = 16
        need(off, size, "drum")
        if env:
            envs.add(env)
        drums[off] = (head, sample, tuning, env)

    for off in inst_offs:
        if off:
            parse_inst(off)
    drum_list = []
    if nd:
        if not drums_off:
            raise SystemExit("bank %d has %d drums but a null drum list" % (bi, nd))
        need(drums_off, nd * word, "drumlist")
        for i in range(nd):
            dp = uword(body, drums_off + i * word, word)
            drum_list.append(dp)
            if dp:
                parse_drum(dp)
    elif drums_off:
        raise SystemExit("bank %d has a drum list but numDrums is 0" % bi)

    if word == 8:
        for soff, (_addr, _sz, loop, book) in samples.items():
            if align(soff + 36, 16) != book:
                raise SystemExit("bank %d sample %#x book is not packed after it" % (bi, soff))
            order, npred, table = books[book]
            book_end = book + 8 + 2 * len(table)
            if align(book_end, 16) != loop:
                raise SystemExit("bank %d book %#x loop is not packed after it" % (bi, book))

    env_bytes = {}
    # Envelope starts are boundaries too, or a shared pad gap would swallow
    # the next envelope into this one.
    starts = sorted(set([s for s, e, w in ranges.spans] + list(envs)))
    starts.append(len(body))
    for env in sorted(envs):
        hit = ranges.contains(env)
        if hit:
            raise SystemExit("bank %d envelope %#x lands inside %s" % (bi, env, hit))
        nxt = next(s for s in starts if s > env)
        raw = body[env:nxt]
        if len(raw) < 4 or len(raw) % 2:
            raise SystemExit("bank %d envelope %#x has length %d" % (bi, env, len(raw)))
        env_bytes[env] = bytes(raw)

    return {
        "ni": ni,
        "nd": nd,
        "shared": shared,
        "date": date,
        "inst_offs": inst_offs,
        "insts": insts,
        "drum_list": drum_list,
        "drums": drums,
        "samples": samples,
        "books": books,
        "loops": loops,
        "env_bytes": env_bytes,
    }


def commands_of(raw):
    pairs = []
    i = 0
    while i + 4 <= len(raw):
        delay, arg = struct.unpack_from(">hh", raw, i)
        pairs.append((delay, arg))
        i += 4
        if delay in (0, -1, -3):
            break
    if not pairs or pairs[-1][0] not in (0, -1, -2, -3):
        raise SystemExit("envelope has no terminator: %s raw=%s" % (pairs[:12], raw[:64].hex()))
    # Unused envelopes are serialized between referenced ones. The reader stops
    # at the first disable/hang/restart, so bytes after that are not played.
    return tuple(pairs)


class Out:
    def __init__(self):
        self.b = bytearray()

    def add(self, data):
        self.b += data

    def reserve(self, n):
        off = len(self.b)
        self.b += b"\0" * n
        return off

    def patch(self, off, data):
        self.b[off : off + len(data)] = data

    def align(self, n):
        while len(self.b) % n:
            self.b.append(0)

    def size(self):
        return len(self.b)


def emit_bank(bank):
    out = Out()
    drum_slot = out.reserve(4)
    inst_slots = [out.reserve(4) for _ in bank["inst_offs"]]
    out.align(16)

    sample_at = {}
    for off in sample_order(bank):
        addr, sample_size, loop, book = bank["samples"][off]
        sample_at[off] = out.size()
        out.add(struct.pack("<I", 0))
        out.add(struct.pack("<I", addr))
        loop_slot = out.reserve(4)
        book_slot = out.reserve(4)
        out.add(struct.pack("<I", sample_size))
        out.align(16)
        order, npred, table = bank["books"][book]
        out.patch(book_slot, struct.pack("<I", out.size()))
        out.add(struct.pack("<ii", order, npred))
        if table:
            out.add(struct.pack("<" + "h" * len(table), *table))
        out.align(16)
        start, end, count, state = bank["loops"][loop]
        out.patch(loop_slot, struct.pack("<I", out.size()))
        out.add(struct.pack("<IIiI", start, end, count, 0))
        if count != 0:
            out.add(struct.pack("<16h", *state))
        out.align(16)

    env_at = {}
    for off in env_order(bank):
        env_at[off] = out.size()
        out.add(bank["env_bytes"][off])
        out.align(16)

    inst_at = {}
    for off in bank["inst_offs"]:
        if not off or off in inst_at:
            continue
        head, env, sounds = bank["insts"][off]
        inst_at[off] = out.size()
        out.add(head)
        out.add(struct.pack("<I", env_at[env] if env else 0))
        for sample, tuning in sounds:
            out.add(struct.pack("<I", sample_at[sample] if sample else 0))
            out.add(tuning)
    out.align(16)

    drum_at = {}
    for off in bank["drum_list"]:
        if not off or off in drum_at:
            continue
        head, sample, tuning, env = bank["drums"][off]
        drum_at[off] = out.size()
        out.add(head)
        out.add(struct.pack("<I", sample_at[sample] if sample else 0))
        out.add(tuning)
        out.add(struct.pack("<I", env_at[env] if env else 0))
    out.align(16)

    if bank["nd"]:
        out.patch(drum_slot, struct.pack("<I", out.size()))
        for off in bank["drum_list"]:
            out.add(struct.pack("<I", drum_at[off] if off else 0))
        out.align(16)
    else:
        out.patch(drum_slot, struct.pack("<I", 0))

    for slot, off in zip(inst_slots, bank["inst_offs"]):
        out.patch(slot, struct.pack("<I", inst_at[off] if off else 0))

    out.align(16)
    prefix = struct.pack("<IIII", bank["ni"], bank["nd"], bank["shared"], bank["date"])
    blob = prefix + bytes(out.b)
    if len(blob) % 16:
        raise SystemExit("emitted bank is not 16-aligned")
    return blob


def sample_order(bank):
    seen = []
    have = set()

    def add(off):
        if off and off not in have:
            have.add(off)
            seen.append(off)

    for ioff in bank["inst_offs"]:
        if not ioff:
            continue
        for sample, _tuning in bank["insts"][ioff][2]:
            add(sample)
    for doff in bank["drum_list"]:
        if doff:
            add(bank["drums"][doff][1])
    return seen


def env_order(bank):
    seen = []
    have = set()

    def add(off):
        if off and off not in have:
            have.add(off)
            seen.append(off)

    for ioff in bank["inst_offs"]:
        if ioff:
            add(bank["insts"][ioff][1])
    for doff in bank["drum_list"]:
        if doff:
            add(bank["drums"][doff][3])
    return seen


def emit_ctl(banks):
    chunks = [emit_bank(b) for b in banks]
    h32 = align(4 + len(chunks) * 8, 16)
    out = bytearray(h32)
    struct.pack_into("<HH", out, 0, CTL, len(chunks))
    pos = h32
    for i, chunk in enumerate(chunks):
        struct.pack_into("<II", out, 4 + i * 8, pos, len(chunk))
        pos += len(chunk)
    for chunk in chunks:
        out += chunk
    out.append(0)
    while len(out) % 64:
        out.append(0)
    return bytes(out)


def fingerprint(bank):
    """Logical contents, independent of pointer width and padding."""
    sample_ids = {off: i for i, off in enumerate(sample_order(bank))}
    env_ids = {}
    for off in env_order(bank):
        env_ids[off] = commands_of(bank["env_bytes"][off])

    def sound(sample, tuning):
        return (sample_ids[sample] if sample else None, bytes(tuning))

    insts = []
    for off in bank["inst_offs"]:
        if not off:
            insts.append(None)
            continue
        head, env, sounds = bank["insts"][off]
        insts.append((bytes(head), env_ids.get(env), tuple(sound(s, t) for s, t in sounds)))
    drums = []
    for off in bank["drum_list"]:
        if not off:
            drums.append(None)
            continue
        head, sample, tuning, env = bank["drums"][off]
        drums.append((bytes(head), sound(sample, tuning), env_ids.get(env)))
    samples = []
    for off in sample_order(bank):
        addr, sample_size, loop, book = bank["samples"][off]
        order, npred, table = bank["books"][book]
        start, end, count, state = bank["loops"][loop]
        samples.append((addr, sample_size, order, npred, table, start, end, count, state))
    return (bank["ni"], bank["nd"], bank["shared"], bank["date"], tuple(insts), tuple(drums), tuple(samples))


def convert_ctl(data):
    kind, magic, count = header_kind(data)
    if kind == "32":
        return data, False
    src = parse_ctl(data, "64")
    for bank in src:
        for raw in bank["env_bytes"].values():
            commands_of(raw)
    out = emit_ctl(src)
    dst = parse_ctl(out, "32")
    if len(src) != len(dst):
        raise SystemExit("ctl bank count changed")
    for i, (a, b) in enumerate(zip(src, dst)):
        if fingerprint(a) != fingerprint(b):
            raise SystemExit("bank %d did not round-trip" % i)
    return out, True


def convert_file(path, check_only):
    data = open(path, "rb").read()
    kind, magic, _count = header_kind(data)
    if magic == CTL:
        out, changed = convert_ctl(data)
        note = "ctl"
    elif magic in (TBL, SEQ):
        out, changed = rewrite_header(data)
        note = "tbl" if magic == TBL else "seq"
        if changed:
            # Body past the original first offset must be byte-identical.
            _k, _m, count = header_kind(data)
            first = min(off for off, length in read_entries(data, "64", count) if off)
            if out[first:] != data[first:]:
                raise SystemExit("%s body changed" % path)
            if len(out) != len(data):
                raise SystemExit("%s length changed" % path)
    else:
        raise SystemExit("unexpected magic")
    action = "unchanged" if not changed else ("checked" if check_only else "rewrote")
    print("%s %s %s (%d -> %d)" % (action, note, path, len(data), len(out)))
    if changed and not check_only:
        tmp = path + ".tmp"
        with open(tmp, "wb") as f:
            f.write(out)
        os.replace(tmp, path)


def main():
    args = sys.argv[1:]
    check_only = False
    if args and args[0] == "--check":
        check_only = True
        args = args[1:]
    if not args:
        raise SystemExit("usage: repack_audio_32.py [--check] file...")
    for path in args:
        convert_file(path, check_only)


if __name__ == "__main__":
    main()
