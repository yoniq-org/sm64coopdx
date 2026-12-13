"""Find an unmodified US ROM by content in the checkout's rom directory."""
import hashlib
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]


def find_rom(root=ROOT):
    # The web target uses VERSION_US, including its asset offsets. Read the
    # active US entry directly so commented-out regions cannot be selected.
    checker = (root / "src/pc/rom_checker.cpp").read_text()
    entry = re.search(r'^\s*\{\s*"us"\s*,\s*"([0-9a-fA-F]{32})"\s*\}', checker, re.M)
    if not entry:
        raise SystemExit("No active US ROM hash in src/pc/rom_checker.cpp")
    expected_md5 = entry.group(1).lower()
    expected_sha1 = (root / "sm64.us.sha1").read_text().split()[0].lower()

    directory = root / "rom"
    if directory.is_dir() and not directory.is_symlink():
        for path in sorted(directory.iterdir()):
            try:
                if path.is_symlink() or not path.is_file() or path.stat().st_size != 8 * 1024**2:
                    continue
                data = path.read_bytes()
            except OSError:
                continue
            if (hashlib.sha1(data).hexdigest() == expected_sha1 and
                    hashlib.md5(data, usedforsecurity=False).hexdigest() == expected_md5):
                return path, data
    raise SystemExit(
        "No matching US ROM in the repository's rom/ directory. Place your own "
        "unmodified, big-endian US ROM there (any filename).\n"
        f"Expected SHA-1 {expected_sha1} and MD5 {expected_md5}."
    )


if __name__ == "__main__":
    path, _ = find_rom()
    print(f"Verified {path.relative_to(ROOT)} against both port hashes")
