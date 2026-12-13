"""Read the verified US cartridge directly from the checkout's rom/ directory."""
from array import array
import hashlib
import re
import stat

from layout import PORT

SIZE = 8 * 1024 * 1024


def expected_hashes():
    # The engine is compiled with VERSION_US. Only accept an active US entry
    # in the PC port's table, even if other regions have SHA-1 files.
    sha1 = (PORT / 'sm64.us.sha1').read_text().split()
    checker = (PORT / 'src/pc/rom_checker.cpp').read_text()
    checker = re.sub(r'//[^\n]*|/\*.*?\*/', '', checker, flags=re.S)
    table = re.search(r'\bsVanillaMD5\[\]\s*=\s*\{(.*?)\};', checker, re.S)
    md5 = re.search(r'\{\s*"us"\s*,\s*"([0-9a-fA-F]{32})"\s*\}', table[1]) if table else None
    if not sha1 or not md5 or not re.fullmatch('[0-9a-fA-F]{40}', sha1[0]):
        raise SystemExit('Could not verify the port’s US hashes in sm64.us.sha1 and src/pc/rom_checker.cpp.')
    return sha1[0].lower(), md5[1].lower()


def big_endian(data):
    """Normalize v64 and n64 byte order in memory. Never write a converted dump."""
    kind = {b'\x37\x80\x40\x12': 'H', b'\x40\x12\x37\x80': 'I'}.get(data[:4])
    if kind:
        words = array(kind, data)
        words.byteswap()
        return words.tobytes()
    return data


def cartridge():
    sha1, md5 = expected_hashes()
    directory = PORT / 'rom'
    if not directory.is_symlink() and directory.is_dir():
        for path in sorted(directory.iterdir()):
            try:
                info = path.lstat()
                if not stat.S_ISREG(info.st_mode) or info.st_size != SIZE:
                    continue
                data = big_endian(path.read_bytes())
            except OSError:
                continue
            if (hashlib.sha1(data, usedforsecurity=False).hexdigest() == sha1 and
                    hashlib.md5(data, usedforsecurity=False).hexdigest() == md5):
                return data
    raise SystemExit(
        'No verified US ROM in rom/. Place an unmodified 8 MiB US Super Mario 64 dump '
        'directly in the repository’s rom/ directory as a regular file. Any filename works.\n'
        f'Expected SHA-1 {sha1} and MD5 {md5} after byte-order conversion.')


if __name__ == '__main__':
    cartridge()
    print('Verified US ROM in rom/ against the port’s SHA-1 and MD5.')
