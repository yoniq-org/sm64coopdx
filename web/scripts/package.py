"""Package only mod sources and the licensed geographic inputs."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from layout import PORT, WEB

PROJECT = ['.gitignore','README.md','Makefile','build.sh','requirements.txt',
           'package.json','package-lock.json','tsconfig.json',
           'engine/campus.c','engine/partition.c','engine/platform.c','engine/SDL2/SDL.h']
INPUTS = ['README.md','campus.json.gz','fixtures.json.gz','heights.i16.gz','survey.json.gz']
PATTERNS = ['model/*.ts','scripts/*.mjs','scripts/*.py',
            'scripts/requirements-refresh.txt','src/*.ts','src/style.css','src/index.html',
            'src/icon.svg','tests/*.py','tests/*.mjs','tests/*.ts']


def sources():
    # Keep the ROM directory in an extracted source tree. Never glob inside it.
    paths=[PORT/'rom/.gitignore']+[WEB/file for file in PROJECT]+[WEB/'geo'/file for file in INPUTS]
    for pattern in PATTERNS:
        paths.extend(p for p in WEB.glob(pattern) if not p.name.startswith('.'))
    for path in sorted(set(paths)):
        if not path.is_file() or path.resolve()!=path:
            raise ValueError(f'Unexpected or missing source file {path.name}')
        yield path


def make():
    out=WEB/'out'/'gt-campus-mod.zip'
    out.parent.mkdir(exist_ok=True)
    # A partial run must leave the previous archive intact. All non-geographic
    # inputs should be UTF-8 source, even when a file has a familiar suffix.
    with TemporaryDirectory(dir=out.parent) as folder:
        temp=Path(folder)/out.name
        with ZipFile(temp,'w',compression=ZIP_DEFLATED) as z:
            for src in sources():
                name=src.relative_to(PORT).as_posix()
                data=src.read_bytes()
                if src.suffix!='.gz' and '\x00' in data.decode('utf-8'):
                    raise ValueError(f'Unexpected binary source {name}')
                entry=ZipInfo(name,date_time=(2026,1,1,0,0,0))
                entry.external_attr=(0o100755 if src.name=='build.sh' else 0o100644)<<16
                entry.compress_type=ZIP_DEFLATED
                z.writestr(entry,data)
        temp.replace(out)
    print(out.relative_to(WEB),'contains the web sources, geographic inputs and rom/.gitignore.')


if __name__=='__main__':
    make()
