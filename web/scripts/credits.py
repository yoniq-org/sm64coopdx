"""Provide the adapted database, attribution and dependency notices offline."""
import zipfile

from layout import DIST, GEO, OUT, WEB
from package import INPUTS

with zipfile.ZipFile(OUT/'geography.zip','w',compression=zipfile.ZIP_DEFLATED,compresslevel=5) as bundle:
    for directory,names,prefix in [(GEO,INPUTS,''),(OUT,['campus.json','cars.json','land.bin'],'compiled/')]:
        for name in names:
            file=directory/name
            if file.is_symlink() or not file.is_file():
                raise ValueError(f'Unexpected geographic file {name}')
            info=zipfile.ZipInfo(prefix+name,date_time=(2026,1,1,0,0,0))
            info.external_attr=0o100644 << 16
            bundle.writestr(info,file.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=5)

with (DIST/'notices.txt').open('w') as out:
    out.write((GEO/'README.md').read_text())
    for package in ('three','earcut','@fontsource-variable/inter','@fontsource/barlow-condensed'):
        out.write('\n\n'+package+'\n\n')
        out.write((WEB/'node_modules'/package/'LICENSE').read_text())
