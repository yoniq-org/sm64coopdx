"""Prepare deterministic HTTP variants outside the server's document root."""
from concurrent.futures import ThreadPoolExecutor
import gzip
import os

from layout import CACHE, DIST


def write(path):
    packed=CACHE/(str(path.relative_to(DIST))+'.gz')
    if packed.exists() and packed.stat().st_mtime_ns>=path.stat().st_mtime_ns:return
    packed.parent.mkdir(exist_ok=True,parents=True)
    temp=packed.with_suffix('.tmp')
    temp.write_bytes(gzip.compress(path.read_bytes(),compresslevel=5,mtime=0))
    temp.replace(packed)


with ThreadPoolExecutor(min(os.cpu_count() or 1,10)) as pool:
    list(pool.map(write,(p for p in DIST.rglob('*') if p.is_file() and p.suffix in
        {'.bin','.json','.wasm','.js','.mjs','.css','.html','.svg','.txt'})))
