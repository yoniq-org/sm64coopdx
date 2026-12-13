"""Prepare only the US Mario actor, animation and sound ranges needed by the level."""

from pathlib import Path
import hashlib
import re
import struct

root = Path(__file__).resolve().parents[2]


def find_verified_rom():
    directory = root / "rom"
    expected_sha1 = (root / "sm64.us.sha1").read_text().split()[0]
    # The browser port uses the US bank offsets. Read the active US MD5 entry
    # from the same table as the desktop ROM checker.
    checker = (root / "src/pc/rom_checker.cpp").read_text()
    match = re.search(
        r'^\s*\{\s*"us"\s*,\s*"([0-9a-fA-F]{32})"\s*}', checker, re.MULTILINE
    )
    if not match:
        raise SystemExit("Could not find an active US ROM entry in src/pc/rom_checker.cpp.")
    expected_md5 = match[1].lower()
    if directory.is_dir():
        for candidate in sorted(directory.iterdir()):
            if not candidate.is_file() or candidate.stat().st_size != 0x800000:
                continue
            data = candidate.read_bytes()
            if (
                hashlib.sha1(data).hexdigest() == expected_sha1
                and hashlib.md5(data).hexdigest() == expected_md5
            ):
                print(f"Verified {candidate.relative_to(root)}")
                return data
    raise SystemExit(
        f"Place your original big-endian US Super Mario 64 ROM in {directory}. "
        f"Expected SHA-1 {expected_sha1} and MD5 {expected_md5}. Any filename is accepted."
    )


rom = find_verified_rom()
anim = 0x4EC000
(count,) = struct.unpack_from(">I", rom, anim)
entries = struct.iter_unpack(">II", rom[anim + 8 : anim + 8 + count * 8])
ranges = [(anim, anim + max(o + s for o, s in entries)), (0x114750, 0x114750 + 78432)]
for name in ["samples_assets.c", "sequences_assets.c"]:
    for line in (root / "sound" / name).read_text().splitlines():
        m = re.search(r", (0x[0-9a-fA-F]+), (\d+), 0x00000000, \d+\);", line)
        if m:
            offset, length = int(m[1], 16), int(m[2])
            ranges.append((offset, offset + length))
merged = []
for a, b in sorted(ranges):
    if merged and a <= merged[-1][1] + 16:
        merged[-1][1] = max(b, merged[-1][1])
    else:
        merged.append([a, b])
out = root / "web/build/public/mario.pack"
out.parent.mkdir(parents=True, exist_ok=True)
temporary = out.with_suffix(".tmp")
with temporary.open("wb") as f:
    for a, b in merged:
        f.write(struct.pack("<II", a, b - a))
        f.write(rom[a:b])
temporary.replace(out)
print(f"{out.name}: {len(merged)} slices, {out.stat().st_size:,} bytes")
