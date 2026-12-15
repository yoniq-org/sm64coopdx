"""Build the campus site from the repository's scenery and a verified local US ROM."""
import fcntl
import hashlib
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import audio_assets
import bowser_assets
import chomp_assets
import mario_assets
import mips_assets
import scenery
import spawn_assets

WEB = Path(__file__).resolve().parents[1]
ROOT = WEB.parent
BUILD = WEB / 'build'


def find_rom(directory):
    sha1 = (ROOT / 'sm64.us.sha1').read_text().split()[0]
    checker = (ROOT / 'src/pc/rom_checker.cpp').read_text()
    us = re.search(r'^\s*\{\s*"us"\s*,\s*"([0-9a-f]{32})"\s*\}', checker, re.MULTILINE)
    if not us:
        raise SystemExit('The desktop ROM checker in this checkout has no active US ROM entry.')
    md5 = us[1]
    if directory.is_dir() and not directory.is_symlink():
        for path in sorted(directory.iterdir()):
            if path.is_symlink() or not path.is_file() or path.stat().st_size != 8 * 1024 * 1024:
                continue
            data = path.read_bytes()
            if hashlib.sha1(data).hexdigest() == sha1 and hashlib.md5(data, usedforsecurity=False).hexdigest() == md5:
                return path, data
    raise SystemExit(f'Place your original big-endian US Super Mario 64 ROM in {directory}.\n'
                     f'Any filename works. Expected SHA-1 {sha1} and MD5 {md5}.')


def build():
    rom, data = find_rom(ROOT / 'rom')
    print(f'Verified {rom.relative_to(ROOT)}', flush=True)
    emcc = os.getenv('EMCC') or shutil.which('emcc')
    if not emcc:
        sdk = Path(os.getenv('EMSDK', Path.home() / 'emsdk'))
        emcc = sdk / 'upstream/emscripten/emcc'
    if not shutil.which(str(emcc)):
        raise SystemExit('Install Emscripten and add emcc to PATH, or set EMCC to its executable.')
    subprocess.run(['make', '-C', str(ROOT), '-f', 'web/engine/Makefile',
                    f'EMCC={emcc}', '-j', str(min(os.cpu_count() or 1, 12))], check=True)

    # Assemble and render privately so a failed rebuild leaves the current site playable.
    with tempfile.TemporaryDirectory(prefix='.campus-', dir=BUILD) as scratch:
        work = Path(scratch)
        site = work / 'public'
        shutil.copytree(WEB / 'public', site)
        shutil.copytree(WEB / 'src', site / 'src')
        generated = site / 'generated'
        print('Verifying and assembling the campus scenery', flush=True)
        scenery.prepare(generated / 'scenery')
        for name in ('mario.mjs', 'mario.wasm'):
            shutil.copy2(BUILD / 'engine' / name, generated / name)
        mario_assets.prepare(data, generated / 'mario')
        spawn_assets.prepare(data, generated / 'mario/objects')
        bowser_assets.prepare(data, generated / 'mario/bowser')
        chomp_assets.prepare(data, generated / 'mario/chomp')
        mips_assets.prepare(data, generated / 'mario/mips')
        audio_assets.prepare(rom, BUILD / 'tools/disassemble_sound.py', work / 'audio',
                             generated / 'mario/sound')
        subprocess.run(['node', 'tools/artwork.mjs', '--site', str(site)], cwd=WEB, check=True)

        destination = BUILD / 'public'
        previous = work / 'previous'
        if destination.exists():
            destination.rename(previous)
        try:
            site.rename(destination)
        except OSError:
            if previous.exists():
                previous.rename(destination)
            raise
    print('Built web/build/public', flush=True)


if __name__ == '__main__':
    BUILD.mkdir(parents=True, exist_ok=True)
    with (BUILD / '.build.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        build()
