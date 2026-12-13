"""Adapt the checked-in GT Simulator snapshot to the CoopDX browser level."""

import concurrent.futures
import hashlib
import json
from pathlib import Path
import re

WEB = Path(__file__).resolve().parents[1]
SNAPSHOT = WEB / "assets/gt-simulator"
MAIN = "main-VKHPN4XM.js"
SHA = "f95c9eb7399e948bd9a4000a2fffe11625a12b784acec00e7e90b538209e4460"
manifest = SNAPSHOT / "data/manifest.v2.json"
PACK = json.loads(manifest.read_text())
out = WEB / "build/public"
(out / "js").mkdir(parents=True, exist_ok=True)
(out / "data").mkdir(parents=True, exist_ok=True)


def replace(s, old, new):
    if s.count(old) != 1:
        raise ValueError(f"Unexpected scene interface: {old}")
    return s.replace(old, new)


def module(name):
    raw = (SNAPSHOT / "js" / name).read_bytes()
    s = raw.decode()
    if name == MAIN:
        if hashlib.sha256(raw).hexdigest() != SHA:
            raise ValueError("Unexpected reference build")
        # Select just the physical map and landmarks. Our page owns input, UI and avatar.
        s = replace(
            s,
            'let h=ne.get("only")?new Set(ne.get("only").split(",")):null',
            'let h=new Set(["ground","buildings","landmarks","trees","highway","signals","wreck","team_vehicles"])',
        )
        s = replace(s, 'D=ne.get("lm")?new Set(ne.get("lm").split(",")):null', "D=null")
        # Preserve the original polygon rings and ramp height function for the CoopDX mesh.
        s = replace(
            s,
            "function he(a,s={}){let g=",
            "const levelRings=[];function he(a,s={}){levelRings.push([a,...s.holes||[]]);let g=",
        )
        s = replace(
            s,
            "get walkable(){",
            "get rings(){return levelRings[this.pi]} height(x,z){return Ce(this.pi,x,z)} get ramp(){return A.get(this.pi)} get walkable(){",
        )
        # Driver hooks on this page replace the simulator's click-to-lock/pause controls.
        a = s.index('e.addEventListener("click",()=>{o.state==="play"?u.requestLock()')
        b = s.index("let w=new ae.Vector3", a)
        s = s[:a] + 'o.on("state",()=>{});' + s[b:]
        s = replace(
            s,
            "u=vt(e)",
            "u={state:{touch:false,enabled:false},move:{x:0,y:0},look:{dx:0,dy:0},held:()=>false,pressed:()=>false,update(){},endFrame(){},exitLock(){},showTouch(){},requestLock(){},showButton(){}}",
        )
        s = s.replace('people:"on",traffic:"on"', 'people:"off",traffic:"off"')
        # Shader programs are compiled lazily by WebGL as landmarks come into view.
        s = replace(s, "let He=Rt(l,d)", "let He=async()=>{}")
        s = replace(s, "for(let b of d.children.slice(r))l.compile(b,c,d)", "")
        s = replace(
            s,
            "requestAnimationFrame(G);let n=t-j;",
            "requestAnimationFrame(G);if(window.campusIdle){j=t;return}let n=t-j;",
        )
        # Keep the full map resident. Software WebGL uses a shorter view distance and
        # smaller framebuffer so input remains responsive on machines without a GPU.
        s = replace(
            s,
            'let S=!!i.getExtension("EXT_clip_control")',
            'const dbg=i.getExtension("WEBGL_debug_renderer_info");const software=!window.campusPhoto&&dbg&&/swiftshader|llvmpipe|software rasterizer/i.test(i.getParameter(dbg.UNMASKED_RENDERER_WEBGL));let S=!!i.getExtension("EXT_clip_control")',
        )
        s = replace(
            s,
            "Q&&(L.quality=Q);",
            'Q&&(L.quality=Q);if(software)Object.assign(L,{quality:"low",shadows:"off",trees:"full"});',
        )
        s = replace(
            s, 'shadows:L.shadows==="off"?"simple":L.shadows', "shadows:L.shadows"
        )
        s = replace(
            s,
            "r=rt(o.quality,t,n,devicePixelRatio||1);",
            "r=software?Math.min(1,Math.sqrt(230000/(t*n))):rt(o.quality,t,n,devicePixelRatio||1);",
        )
        s = replace(
            s,
            "let qe=_t();",
            "let qe=_t();if(software){c.far=680;c.updateProjectionMatrix();qe.scale.setScalar(.04)}",
        )
        s = replace(
            s,
            "function qe(V,J){for(let $ of He(V,J));}",
            "function qe(V,J){if(u)for(let $ of He(V,J));}",
        )
        s = replace(s, "o.least=.0025", "o.least=software?.009:.0025")

        s = replace(
            s,
            "new URLSearchParams(location.search)",
            'new URLSearchParams("play=1&hour=15.5")',
        )
    elif name == "c-NIAKAPGS.js":
        # Use the original parking transforms, shaders, meshes and collision.
        # The driving, collection and multiplayer registrations follow these hooks.
        hook = "function He(){let s=t.anchors.wreckHome"
        s = replace(s, hook, "He();rt(Jt.p,Jt.yaw);return {};" + hook)
        hook = "function qe(){let e=[...t.anchors.sccBays"
        s = replace(
            s,
            hook,
            "await ut();for(const car of he)ze(car,...car.bay);return {};" + hook,
        )
    (out / "js" / name).write_text(s)
    return set(re.findall(r'["\']\./([^/"\']+\.js)["\']', s))


seen, todo = set(), {MAIN}
while todo:
    seen.update(todo)
    with concurrent.futures.ThreadPoolExecutor(12) as pool:
        todo = set.union(set(), *pool.map(module, todo)) - seen
for file in PACK["files"]:
    data = (SNAPSHOT / "data" / file["name"]).read_bytes()
    if len(data) != file["bytes"] or not hashlib.sha256(data).hexdigest().startswith(
        file["name"].split("-")[1][:8]
    ):
        raise ValueError(file["name"])
    (out / "data" / file["name"]).write_bytes(data)
(out / "data/manifest.v2.json").write_bytes(manifest.read_bytes())
(out / "js/three-LICENSE.txt").write_bytes((SNAPSHOT / "three-LICENSE.txt").read_bytes())
print(f"Prepared {len(seen)} modules and the campus data pack.")
