"""Verify the checked-in GT Simulator files and adapt the scene entry for the game."""
import hashlib
import json
import re
from pathlib import Path

WEB = Path(__file__).resolve().parents[1]
LOCK = json.loads((Path(__file__).with_name('scenery.lock.json')).read_text())
TOWER_MODULE = 'js/c-THUIOWFS.js'


def materialize(name, digest, output):
    source = WEB / 'scenery' / name
    if not source.is_file():
        raise SystemExit(f'Missing GT Simulator file: web/scenery/{name}. Restore it from Git.')
    data = source.read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise SystemExit(f'SHA-256 mismatch for web/scenery/{name}. Check tools/scenery.lock.json.')
    target = output / name
    target.parent.mkdir(parents=True, exist_ok=True)
    if name == LOCK['entry']:
        # Use the deployment's own layer selector. The additional region loaders
        # share its ordinary renderer and still stream when Mario crosses town.
        params = 'new URLSearchParams("only=ground,buildings,landmarks,trees,highway,signals,wreck,team_vehicles&hour=15.5")'
        changes = {
            'new URLSearchParams(location.search)': params,
            '!h&&!ne.has("nodt")': '!ne.has("nodt")',
            '!h&&!ne.has("noor")': '!ne.has("noor")',
            'bt("./data/",': 'bt("/generated/scenery/data/",',
            # The host owns the controls, menus, and fixed-step Mario simulation.
            'u=vt(e)': 'u=window.campusSceneryInput',
            'H=await n.init(o)': 'H=await n.init(window.campusLayer(t,o))',
            'i=e.getContext("webgl2",': 'i=window.campusContext(e,',
            'Q=ne.get("q")': 'Q=window.campusGraphics(i,L)',
            'people:"on",traffic:"on",shadows:L.shadows==="off"?"simple":L.shadows':
                'people:"off",traffic:"off",shadows:L.shadows',
            # The simulator already buckets indexed geometry into visible cells.
            # On software WebGL, include landmark meshes and finer road cells.
            'function St(e){let i=e.getExtension("WEBGL_multi_draw")':
                'function St(e){if(window.campusSoftware){Qe=24;Yt=270;Xt=18}'
                'let i=e.getExtension("WEBGL_multi_draw")||window.campusMultiDraw(e)',
            'let z=x.geometry,B=z?.index?.array,A=z?.attributes.position':
                'let z=window.campusGeometry(x,Fe),B=z?.index?.array,A=z?.attributes.position',
            'A.isInterleavedBufferAttribute||z.drawRange.count':
                '(!window.campusSoftware&&A.isInterleavedBufferAttribute)||z.drawRange.count',
            'x.material.transparent||x.layers.mask!==1':
                '(window.campusSoftware?!(x.layers.mask&1):x.material.transparent||x.layers.mask!==1)',
            'L=A.array,re=A.itemSize': 'L=A.data?.array||A.array,re=A.data?.stride||A.itemSize',
            'for(let W=0,o=0;o<A.count*3': 'for(let W=A.offset||0,o=0;o<A.count*3',
            'ye.cut([o.layers.get("signals")':
                'ye.cut(window.campusSoftware?[...new Set([...oe,...["ground","buildings","trees","grass","props","highway"]'
                '.map(s=>o.layers.get(s))].filter(Boolean))]:[o.layers.get("signals")',
            'Q=Math.min(u,A.o.userData.reach??1/0)':
                'Q=window.campusSoftware?window.campusCellReach(A.o):Math.min(u,A.o.userData.reach??1/0)',
            '||A.thin[_]&&Math.hypot': '||(window.campusSoftware||A.thin[_])&&Math.hypot',
            'r=rt(o.quality,t,n,devicePixelRatio||1)': 'r=window.campusResolution(rt(o.quality,t,n,devicePixelRatio||1),t,n)',
            'He=Rt(l,d)':  'He=async()=>{}',
            'le.forEach((t,n)=>p.bake(': '!window.campusSoftware&&le.forEach((t,n)=>p.bake(',
            ')),p.bake([...oe': ')),!window.campusSoftware&&p.bake([...oe',
            'for(let{key:b,mod:Y}of Ce){try{':
                'for(let{key:b,mod:Y}of Ce){window.rbBoot.landmark(b,Ce.length);try{',
            'for(let b of d.children.slice(r))l.compile(b,c,d)': '',
            'requestAnimationFrame(G);let n=t-j':
                'requestAnimationFrame(G);if(window.campusSleep){j=t;return}let n=t-j',
            'u.showTouch(t==="play")': 'u.showTouch(false)',
        }
        script = data.decode()
        for old, new in changes.items():
            if script.count(old) != 1:
                raise ValueError(f'Unexpected scenery entry point near {old}')
            script = script.replace(old, new)
        data = script.encode()
    elif name == TOWER_MODULE:
        # Route only the lawn T's original faces into their own mesh. The sign
        # builder still supplies its vertices, colors, shading attributes and mount.
        script = data.decode()
        changes = {
            'B=qa(),f=[];for(let s=0;s<r.ring.length': 'B=qa(),lawnSign=qa(),f=[];for(let s=0;s<r.ring.length',
            'Va(B,"TECH"[w0],': 'Va(d===1&&w0===0?lawnSign:B,"TECH"[w0],',
            'x.add(D),v.castShadow(x);':
                'x.add(D);let lawnT=new g.Mesh(lawnSign.build(g),M);lawnT.name="tech_tower:lawn_T";'
                # Rebase around a float32 pivot so the GPU reconstructs the original world vertices exactly.
                'let pivot=lawnT.geometry.boundingSphere.center;'
                'lawnT.position.set(Math.fround(pivot.x),Math.fround(pivot.y),Math.fround(pivot.z));'
                'lawnT.geometry.translate(-lawnT.position.x,-lawnT.position.y,-lawnT.position.z);'
                'x.add(lawnT);v.castShadow(x);',
        }
        for old, new in changes.items():
            if script.count(old) != 1:
                raise ValueError(f'Tech Tower sign builder changed near {old}')
            script = script.replace(old, new)
        data = script.encode()
    target.write_bytes(data)


def prepare(output):
    for name, digest in LOCK['sha256'].items():
        materialize(name, digest, output)
    files = [{'name': path.split('/')[-1], 'bytes': (output / path).stat().st_size}
             for path in LOCK['sha256'] if re.match('data/(world-|terrain-)', path)]
    files.sort(key=lambda f: not f['name'].startswith('world-'))
    (output / 'data' / 'manifest.v2.json').write_text(json.dumps({'files': files}))
    # The browser caches upstream chunk filenames as immutable. Version the adapted
    # dependency first so its new URL also changes the version of the importing entry.
    tower = output / TOWER_MODULE
    tower_version = hashlib.sha256(tower.read_bytes()).hexdigest()[:16]
    entry = output / LOCK['entry']
    script = entry.read_text()
    tower_import = f'import("./{tower.name}")'
    if tower_import not in script:
        raise ValueError(f'Scenery entry no longer imports {tower.name}')
    entry_bytes = script.replace(tower_import, f'import("./{tower.name}?v={tower_version}")').encode()
    entry.write_bytes(entry_bytes)
    entry_version = hashlib.sha256(entry_bytes).hexdigest()[:16]
    (output / 'entry.mjs').write_text(f'import "./{LOCK["entry"]}?v={entry_version}";\n')
