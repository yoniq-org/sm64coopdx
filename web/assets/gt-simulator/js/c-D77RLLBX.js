import{o as rn,p as cn,pa as un,qa as W1,r as fn}from"./c-KX4LYW6S.js";import{b as Se}from"./c-JPQCGHAY.js";var xn={};Se(xn,{build:()=>Gs,meta:()=>Fs});var Fs={key:"stamps_field",name:"Roe Stamps Field",osmIds:[],anchor:[-589,-238],facts:["Lit multi-sport synthetic turf with a running loop","Also called SAC Field, after the old Student Athletic Center","New turf in 2025-26 over an existing stormwater detention vault"]},hn=93.8*Math.PI/180,dn=-589,mn=-238,$e=10.85,we=-101,me=100.7,ye=-41.7,be=42,Ws=0,a1=1,Oe=2,bn=3,pn=4,G1=[[-72,43.6,-1],[-24,43.6,-1],[22,43.6,-1],[72,43.6,-1],[22,-45.7,1],[71,-45.7,1]];async function Gs(w){let{THREE:j}=w,T=un(dn,mn,hn),v=(R,e0)=>{let b0=T(R,e0);return w.heightAt(b0[0],b0[1])},s=(R,e0)=>Math.max($e,v(R,e0)+.15),c=R=>{let e0=w.look.lin(R);return[e0.r,e0.g,e0.b]},q={turf:c("#3B7434"),conc:c("#A29E95"),galv:c("#9DA2A5"),black:c("#1E1F20"),fab:c("#1D2622"),lamp:c("#5B5F63")},p=W1(),P=p.quad,d=[],o=[];for(let R=0;R<=50;R++)d.push(we+(me-we)*R/50);for(let R=0;R<=21;R++)o.push(ye+(be-ye)*R/21);let a=o.map(R=>d.map(e0=>s(e0,R)));p.surface(o.map((R,e0)=>d.map((b0,w0)=>[b0,a[e0][w0],R])),[0,1,0],q.turf,Ws,0);let f=(R,e0,b0)=>{for(let w0=0;w0<R.length-1;w0++){let[P0,A0,p0]=R[w0],[S0,L0,V0]=R[w0+1],B0=Math.min(v(P0,A0),v(S0,L0))-.4;Math.min(p0,V0)-B0<.45||P([[P0,B0,A0],[S0,B0,L0],[S0,V0,L0],[P0,p0,A0]],q.conc,a1,[[P0+A0,B0],[S0+L0,B0],[S0+L0,V0],[P0+A0,p0]],0,[e0,0,b0])}};f(d.map((R,e0)=>[R,ye,a[0][e0]]),0,-1),f(d.map((R,e0)=>[R,be,a[21][e0]]),0,1),f(o.map((R,e0)=>[we,R,a[e0][0]]),-1,0),f(o.map((R,e0)=>[me,R,a[e0][50]]),1,0);let n=[],m=(R,e0,b0,w0,P0,A0)=>{let p0=v(R+P0*3,b0+A0*3),S0=Math.ceil(($e-p0)/.25-.01)-1;for(let L0=1;L0<=S0;L0++){let V0=$e-($e-p0)*L0/(S0+1),B0=[R+P0*(L0-1)*.8,b0+A0*(L0-1)*.8],O0=[e0+P0*L0*.8,w0+A0*L0*.8],Z0=[Math.min(B0[0],O0[0]),Math.max(B0[0],O0[0]),Math.min(B0[1],O0[1]),Math.max(B0[1],O0[1]),V0];p.box(Z0[0],Z0[1],p0-.5,V0,Z0[2],Z0[3],q.conc,a1,q.conc,a1),n.push(Z0)}};m(me,me,-15.2,-12.2,1,0),m(-91.3,-88.3,be,be,0,1);let k=W1(),y=3,x=.15,M=[{a:[me-x,be-x],b:[me-x,ye+x],gaps:[[-15.2,-12.2]],screen:!0},{a:[me-x,ye+x],b:[we+x,ye+x],gaps:[],screen:!0},{a:[we+x,ye+x],b:[we+x,be-x],gaps:[],screen:!1},{a:[we+x,be-x],b:[me-x,be-x],gaps:[[-91.3,-88.3],[76.3,79.3]],screen:!1}],I=[];for(let R of M){let e0=R.b[0]-R.a[0],b0=R.b[1]-R.a[1],w0=Math.hypot(e0,b0),P0=e0/w0,A0=b0/w0,p0=Math.abs(e0)>Math.abs(b0),S0=R.gaps.map(([Z0,bt])=>{let pt=p0?(Z0-R.a[0])/P0:(Z0-R.a[1])/A0,E0=p0?(bt-R.a[0])/P0:(bt-R.a[1])/A0;return[Math.min(pt,E0),Math.max(pt,E0)]}).sort((Z0,bt)=>Z0[0]-bt[0]),L0=[],V0=0;for(let[Z0,bt]of S0)L0.push([V0,Z0]),V0=bt;L0.push([V0,w0]);let B0=[-A0,P0],O0=[R.a[0]+e0/2,R.a[1]+b0/2];B0[0]*O0[0]+B0[1]*O0[1]<0&&(B0[0]=-B0[0],B0[1]=-B0[1]);for(let[Z0,bt]of L0){let pt=Math.max(1,Math.round((bt-Z0)/3)),E0=null;for(let $0=0;$0<=pt;$0++){let tt=Z0+(bt-Z0)*$0/pt,I0=R.a[0]+P0*tt,n0=R.a[1]+A0*tt,h0=s(I0,n0);p.beam([I0,h0-.2,n0],[I0,h0+y,n0],$0===0||$0===pt?.05:.035,q.black,Oe),E0&&(p.beam([E0[0],E0[2]+y-.03,E0[1]],[I0,h0+y-.03,n0],.03,q.black,Oe),p.beam([E0[0],E0[2]+.12,E0[1]],[I0,h0+.12,n0],.02,q.black,Oe),k.quad([[E0[0],E0[2]+.05,E0[1]],[I0,h0+.05,n0],[I0,h0+y-.05,n0],[E0[0],E0[2]+y-.05,E0[1]]],q.black,0,[[E0[3],0],[tt,0],[tt,y],[E0[3],y]],0,[B0[0],0,B0[1]]),R.screen&&(P([[E0[0]+B0[0]*.04,E0[2]+.15,E0[1]+B0[1]*.04],[I0+B0[0]*.04,h0+.15,n0+B0[1]*.04],[I0+B0[0]*.04,h0+1.95,n0+B0[1]*.04],[E0[0]+B0[0]*.04,E0[2]+1.95,E0[1]+B0[1]*.04]],q.fab,bn,[[E0[3],0],[tt,0],[tt,1.8],[E0[3],1.8]],0,[B0[0],0,B0[1]]),P([[I0-B0[0]*.04,h0+.15,n0-B0[1]*.04],[E0[0]-B0[0]*.04,E0[2]+.15,E0[1]-B0[1]*.04],[E0[0]-B0[0]*.04,E0[2]+1.95,E0[1]-B0[1]*.04],[I0-B0[0]*.04,h0+1.95,n0-B0[1]*.04]],q.fab,bn,[[tt,0],[E0[3],0],[E0[3],1.8],[tt,1.8]],0,[-B0[0],0,-B0[1]]))),E0=[I0,n0,h0,tt]}I.push([R.a[0]+P0*Z0,R.a[1]+A0*Z0,R.a[0]+P0*bt,R.a[1]+A0*bt])}}for(let[R,e0,b0]of G1){let w0=v(R,e0),P0=w0+22.5;p.cyl(R,e0,w0-.4,w0+.6,.55,.55,8,q.conc,a1),p.cyl(R,e0,w0+.6,P0,.3,.16,8,q.galv,Oe);let A0=e0+b0*.35;p.beam([R-2.1,P0+.1,A0],[R+2.1,P0+.1,A0],.07,q.galv,Oe),p.beam([R-2.1,P0+1.3,A0],[R+2.1,P0+1.3,A0],.07,q.galv,Oe),p.beam([R,P0-.2,e0],[R,P0+1.5,A0],.09,q.galv,Oe),p.box(R-2.2,R+2.2,P0-.15,P0+1.75,Math.min(A0,A0-b0*.12),Math.max(A0,A0-b0*.12),q.galv,Oe,q.galv,Oe);for(let p0=0;p0<4;p0++)for(let S0=0;S0<2;S0++){let L0=R-1.5+p0,V0=P0+.1+S0*1.2,B0=A0+b0*.2;p.box(L0-.32,L0+.32,V0-.1,V0+.45,Math.min(B0,B0+b0*.5),Math.max(B0,B0+b0*.5),q.lamp,pn,q.lamp,pn)}}let L=new j.Group,z=(R,e0)=>(R.position.set(dn,0,mn),R.rotation.y=Math.PI/2-hn,R.updateMatrix(),R.matrixAutoUpdate=!1,R.name=e0,L.add(R),R),H=z(new j.Mesh(p.build(j),Ts(w)),"stamps_field"),F=z(new j.Mesh(k.build(j),Ks(w,j)),"stamps_field:fence");F.renderOrder=2,w.castShadow(H);let V=w.collide,l0=R=>{let e0=new Float32Array(R.length);for(let b0=0;b0<R.length;b0+=2){let w0=T(R[b0],R[b0+1]);e0[b0]=w0[0],e0[b0+1]=w0[1]}return e0};V.addPolygon(l0([we,ye,me,ye,me,be,we,be]),{top:$e,bottom:$e-6,id:"stamps_field:turf"});for(let[R,e0,b0,w0,P0]of n)V.addPolygon(l0([R,b0,e0,b0,e0,w0,R,w0]),{top:P0,bottom:P0-3,id:"stamps_field:steps"});for(let[R,e0,b0,w0]of I){let P0=b0-R,A0=w0-e0,p0=Math.hypot(P0,A0);if(p0<.2)continue;let S0=-A0/p0*.12,L0=P0/p0*.12;V.addPolygon(l0([R+S0,e0+L0,b0+S0,w0+L0,b0-S0,w0-L0,R-S0,e0-L0]),{top:$e+3.5,bottom:$e-8,id:"stamps_field:fence",walkable:!1})}for(let[R,e0]of G1){let b0=T(R,e0);V.addCircle(b0[0],b0[1],.6,{top:v(R,e0)+22,bottom:v(R,e0)-2,id:"stamps_field:mast",walkable:!1},8)}w.treeless.push(l0([we-2.5,ye-2.5,me+2.5,ye-2.5,me+2.5,be+2.5,we-2.5,be+2.5]));for(let[R,e0]of G1)w.treeless.push(l0([R-2.5,e0-2.5,R+2.5,e0-2.5,R+2.5,e0+2.5,R-2.5,e0+2.5]));return L}var vn=`
float sfThin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float sfIn(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float sfRect(vec2 p, vec2 a, vec2 b) { vec2 c = 0.5 * (a + b), h = 0.5 * (b - a); vec2 q = abs(p - c) - h; return abs(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)); }
float sfSeg(vec2 p, vec2 a, vec2 b) { vec2 ab = b - a; float h = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0); return length(p - a - ab * h); }`;function Ts(w){let j=w.look.linV;return w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:`
varying vec4 vK;
uniform vec3 uLane, uWhite, uBlue, uYellow, uLamp;
${vn}`,fragmentMain:`
{
  float k = vK.x;
  vec2 p = vK.yz;
  float aa = max(max(fwidth(p.x), fwidth(p.y)), 1e-3);
  if (k < 0.5) {
    // turf: mowing stripes and grain fade out with distance; the running lane around it is a darker turf
    float near = 1.0 - smoothstep(0.4, 2.0, aa);
    float lane = 1.0 - sfIn(p.x, -93.0, 93.2, aa) * sfIn(p.y, -37.2, 38.4, aa);
    vec3 c = vColor * (1.0 + 0.03 * near * (mod(floor((p.x + 100.0) / 6.0), 2.0) * 2.0 - 1.0)) * (0.94 + 0.1 * vnoise(p * 0.11));
    c = mix(c, uLane * (0.94 + 0.08 * vnoise(p * 0.3)), lane);
    float hw = 0.06, w = 0.0, b = 0.0, y = 0.0;
    // soccer (white), east half: touchlines, halfway line, centre circle, penalty and goal areas, arcs
    w = max(w, sfThin(sfRect(p, vec2(-21.0, -35.0), vec2(89.0, 29.0)), hw, aa));
    w = max(w, sfThin(sfSeg(p, vec2(34.0, -35.0), vec2(34.0, 29.0)), hw, aa));
    w = max(w, sfThin(abs(length(p - vec2(34.0, -3.0)) - 9.15), hw, aa));
    w = max(w, sfThin(length(p - vec2(34.0, -3.0)), 0.15, aa));
    w = max(w, sfThin(sfRect(p, vec2(-21.0, -23.16), vec2(-4.5, 17.16)), hw, aa));
    w = max(w, sfThin(sfRect(p, vec2(72.5, -23.16), vec2(89.0, 17.16)), hw, aa));
    w = max(w, sfThin(sfRect(p, vec2(-21.0, -12.16), vec2(-15.5, 6.16)), hw, aa));
    w = max(w, sfThin(sfRect(p, vec2(83.5, -12.16), vec2(89.0, 6.16)), hw, aa));
    w = max(w, sfThin(abs(length(p - vec2(-10.0, -3.0)) - 9.15), hw, aa) * step(-4.5, p.x));
    w = max(w, sfThin(abs(length(p - vec2(78.0, -3.0)) - 9.15), hw, aa) * step(p.x, 72.5));
    // lane edge (white)
    w = max(w, sfThin(sfRect(p, vec2(-93.0, -37.2), vec2(93.2, 38.4)), 0.05, aa));
    // full-field boundary and midline (blue), lacrosse creases on the west half (yellow)
    b = max(sfThin(sfRect(p, vec2(-91.0, -36.0), vec2(91.0, 36.5)), hw, aa), sfThin(sfSeg(p, vec2(0.0, -36.0), vec2(0.0, 36.5)), hw, aa));
    y = max(sfThin(abs(length(p - vec2(-73.0, -3.0)) - 2.74), hw, aa), sfThin(abs(length(p - vec2(-45.0, -3.0)) - 2.74), hw, aa));
    float fade = 1.0 - smoothstep(0.25, 1.2, aa);
    c = mix(c, uBlue, b * fade * 0.85);
    c = mix(c, uYellow, y * fade * 0.9);
    c = mix(c, uWhite, w * mix(0.35, 0.95, fade));
    albedo = c;
    // floodlit at night
    float pool = sfIn(p.x, -100.0, 100.0, 6.0) * sfIn(p.y, -41.0, 41.5, 6.0);
    emissive += (albedo * 0.75 + vec3(0.012, 0.014, 0.012)) * uNight * pool * (0.82 + 0.18 * vnoise(p * 0.04));
  } else if (k < 1.5) {
    albedo = vColor * (0.9 + 0.12 * vnoise(vWorld.xz * 0.5 + vWorld.y)) * (1.0 - 0.08 * sfThin(abs(fract(vWorld.y / 1.2) - 0.5) * 1.2, 0.02, fwidth(vWorld.y) + 1e-3));
  } else if (k < 2.5) {
    albedo = vColor;
  } else if (k < 3.5) {
    // windscreen fabric: seams every 3 m, slight sheen variation
    albedo = vColor * (0.92 + 0.12 * vnoise(p * vec2(0.6, 2.0))) * (1.0 - 0.25 * sfThin(abs(fract(p.x / 3.0) - 0.5) * 3.0, 0.03, aa));
  } else {
    // floodlight: dark housing by day, bright warm lens by night
    albedo = vColor;
    emissive += uLamp * uNight * (0.6 + 2.4 * step(0.5, -n.y + 0.9));
  }
}`,uniforms:{uLane:{value:j("#31652E")},uWhite:{value:j("#E9E9E2")},uBlue:{value:j("#2F62B8")},uYellow:{value:j("#E3C23C")},uLamp:{value:j("#FFE9C2")}}})}function Ks(w,j){return w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:`varying vec4 vK;
${vn}`,fragmentMain:`
{
  vec2 p = vK.yz;
  float aa = max(max(fwidth(p.x), fwidth(p.y)), 1e-4);
  float d1 = abs(fract((p.x + p.y) / 0.071) - 0.5) * 0.071, d2 = abs(fract((p.x - p.y) / 0.071) - 0.5) * 0.071;
  float wire = max(sfThin(d1, 0.003, aa), sfThin(d2, 0.003, aa));
  float far = smoothstep(0.02, 0.09, aa);
  alpha = mix(wire, 0.22, far) * sfIn(p.y, 0.0, 3.0, aa);
  if (alpha < 0.02) discard;
  albedo = vColor;
}`,side:j.DoubleSide,transparent:!0,depthWrite:!1})}var Sn={};Se(Sn,{build:()=>Hs,meta:()=>Ls});var Ls={key:"klaus",name:"Klaus Advanced Computing Building",osmIds:["w42706123","w42105298"],anchor:[112,-270],facts:["Opened 2006 \xB7 Perkins+Will \xB7 LEED Gold","A 180 m curved facade under a white steel visor","Labs for the College of Computing and ECE","Binary Bridge: its glass spells KLAUS in 0s and 1s"]},dt=0,Io=1,T1=2,Ns=3,gn=4,Rs=5,ua=6,Xe=7,wn=8,yn=9,n1=10,Ze=11,Mn=12,Is=13,s1=14,l1=15,u1=15.3,Ba=-255.9,xo=Math.PI/180,ka=128.2,so=124.75,Ht=124.4,Aa=123.55,Ee=124.95,Ut=108.2,to=133.6,Vt=36.7*xo,$t=117.1*xo,Dn=64,K1=($t-Vt)/Dn,kn=4.5/Ht,_a=-.2,se=-.3,Yo=2,Po=3.25,Ca=12.9,le=12.6,ha=13.2,Zt=13.75,Qe=12,Wo=8.6,Fe=14.8,i1=17.4,uo=7.2,qs=[4.625,6,7.375,8.75,10.125,11.5],Je=-259.55,$o=-247.35,An=-258.8,Cn=-248.1,za=-253.45,ba=-257.65,Ye=-249.25,da=-256.6,ma=-250.3,Xt=140.15,r1=[62.8,-267.9],zn=[-2.8,-268.7],te=(w,j)=>[u1+w*Math.sin(j),Ba-w*Math.cos(j)],Ue=(w,j)=>Math.acos((Ba-w)/j),Bn=(w,j)=>u1+Math.sqrt(j*j-(w-Ba)*(w-Ba)),c1=(w,j=1)=>[Math.sin(w)*j,0,-Math.cos(w)*j],f1=(w,j)=>Math.max(1,Math.round(Math.abs(j-w)/K1)),oo=(w,j,T)=>{let v=f1(j,T),s=[];for(let c=0;c<=v;c++)s.push(te(w,j+(T-j)*c/v));return s},vo=w=>new Float32Array(w.flat());async function Hs(w){let{THREE:j}=w,T=w.heightAt,v=w.world.buildings.find(D=>D.id==="w42706123"),s=Math.min(v?v.y0:-4.3,T(156,za))-1.6,c=s-2,q=D=>w.look.lin(D),p={brick:q("#8E4F42"),glass:q("#6E8FA5"),white:q("#E6E6E2"),steel:q("#E8E8E4"),under:q("#CFD2D3"),cream:q("#E2DFD6"),band:q("#E4E6E6"),ledge:q("#D3CDBF"),roof:q("#BDBCB6"),panel:q("#8F9498"),soffit:q("#9A8F84"),tower:q("#8C9194"),bed:q("#6B5040"),stone:q("#9E9A90"),cap:q("#C2BFB6"),step:q("#CEC8BB"),riser:q("#8F8A80"),concrete:q("#C9C4B8"),plaza:q("#DDD3C4"),deck:q("#BCB8AE"),canopy:q("#D8D7D2"),binary:q("#9DBDB8"),guard:q("#A9ADB0"),louvred:q("#E3DFD3"),mech:q("#C4C5C2"),black:q("#1F2123"),silver:q("#B8BCBF"),lampGlass:q("#E9DFC4"),louver:q("#A9B0B5"),door:q("#3B3F42")},P=_s(),d=(D,X)=>typeof D=="function"?D(X):D;function o(D,X,r0,g0,D0,_0,q0,lt=1){let ct=f1(X,r0),Dt=[q0[0],q0[1]||0,q0[2]||0,D];for(let zt=0;zt<ct;zt++){let _t=X+(r0-X)*zt/ct,It=X+(r0-X)*(zt+1)/ct,[Jt,de]=te(D,_t),[T0,G0]=te(D,It),H0=c1(_t,lt),nt=c1(It,lt);P.quadN([[Jt,d(g0,_t),de],[T0,d(g0,It),G0],[T0,d(D0,It),G0],[Jt,d(D0,_t),de]],[H0,nt,nt,H0],_0,Dt)}}function a(D,X,r0,g0,D0,_0,q0,lt,ct){let Dt=f1(D0,_0),zt=[ct[0],ct[1]||0,ct[2]||0,0];for(let _t=0;_t<Dt;_t++){let It=D0+(_0-D0)*_t/Dt,Jt=D0+(_0-D0)*(_t+1)/Dt,[de,T0]=te(D,It),[G0,H0]=te(D,Jt),[nt,Bt]=te(r0,It),[Mt,vt]=te(r0,Jt),Et=d(X,It),Wt=d(X,Jt),Ot=d(g0,It),no=d(g0,Jt),Fo=r0-D,_e=(Ot+no-Et-Wt)/2,qa=Math.hypot(Fo,_e),Ha=-_e/qa*q0,en=Fo/qa*q0,an=c1(It,Ha),nn=c1(Jt,Ha),sn=[an[0],en,an[2]],ln=[nn[0],en,nn[2]];P.quadN([[de,Et,T0],[G0,Wt,H0],[Mt,no,vt],[nt,Ot,Bt]],[sn,ln,ln,sn],lt,zt)}}function f(D,X,r0,g0,D0,_0,q0,lt){let[ct,Dt]=te(X,D),[zt,_t]=te(r0,D);P.poly([[ct,g0,Dt],[zt,g0,_t],[zt,D0,_t],[ct,D0,Dt]],[Math.cos(D)*_0,0,Math.sin(D)*_0],q0,[lt[0],lt[1]||0,lt[2]||0,0])}function n(D,X,r0,g0,D0,_0){let q0=D.length,lt=Pn(D)>0;for(let ct=0;ct<q0;ct++){if(X[ct])continue;let Dt=D[ct],zt=D[(ct+1)%q0];lt?P.wall(Dt[0],Dt[1],zt[0],zt[1],r0,g0,D0,_0):P.wall(zt[0],zt[1],Dt[0],Dt[1],r0,g0,D0,_0)}}function m(D,X,r0,g0,D0,_0,q0){let lt=Pn(D)>0,ct=lt?D:[...D].reverse(),Dt=lt?X:D.map((It,Jt)=>X[(D.length*2-2-Jt)%D.length]),zt=Us(vo(ct),.3),_t=ct.length;for(let It=0;It<_t;It++){if(Dt[It])continue;let Jt=(It+1)%_t,de=zt[It*2],T0=zt[It*2+1],G0=zt[Jt*2],H0=zt[Jt*2+1];P.wall(G0,H0,de,T0,r0,g0,D0,_0),P.poly([[ct[It][0],g0,ct[It][1]],[ct[Jt][0],g0,ct[Jt][1]],[G0,g0,H0],[de,g0,T0]],[0,1,0],q0,[dt])}}let k=Vt+kn,y=$t-kn,x=D=>Ue(Je,D),M=D=>Ue($o,D);for(let[D,X]of[[Vt,x(so)],[M(so),$t]])o(so,D,X,s,se,p.brick,[Io,1]);for(let[D,X]of[[k,x(Aa)],[M(Aa),y]])o(Aa,D,X,se,Yo,p.glass,[Ns]),a(Aa,se,so,se,D,X,1,p.ledge,[dt]);for(let[D,X]of[[k,x(Ee)],[M(Ee),y]])a(Aa,Yo,Ee,Yo,D,X,-1,p.white,[dt,.25]);let I=(D,X)=>{let r0=Math.max(1,Math.round((X-D)*Ht/6.2)),g0=[];for(let D0=1;D0<r0;D0++)g0.push(D+(X-D)*D0/r0);return g0};for(let D of[...I(k,x(Ht)),...I(M(Ht),y)]){let[X,r0]=te(Ht+.12,D);P.box(X,r0,Math.sin(D),-Math.cos(D),.32,.45,se-.02,Yo+.02,p.cream,[dt],!1)}o(Ee,Vt,$t,Yo,Po,p.band,[Rs]),a(Ht,Po,Ee,Po,Vt,$t,1,p.white,[dt]),f(Vt,so-.05,Ee,Yo,Po,-1,p.white,[dt]),f($t,so-.05,Ee,Yo,Po,1,p.white,[dt]),o(Ht,k,y,Po,Ca,p.glass,[T1]),o(Ht,k,y,Ca,Zt,p.white,[dt]);for(let[D,X,r0]of[[Vt,k,1],[y,$t,-1]]){o(so,D,X,se-.01,Zt,p.brick,[Io]);let g0=r0>0?X:D;f(g0,Aa-.02,so,se,Yo,r0,p.brick,[Io]),f(g0,Ht-.02,so,Po,Zt,r0,p.brick,[Io])}for(let D of qs)a(Ht+.03,D,Ht+.8,D-.45,k,y,1,p.steel,[dt]),a(Ht+.03,D-.06,Ht+.8,D-.51,k,y,-1,p.louver,[dt]);let L=ka-.25,z=Zt-.15;a(Ht,Zt,L,Zt,Vt,$t,1,p.steel,[gn,1]),a(Ht,z,L,z,Vt,$t,-1,p.steel,[gn,0]),o(ka,Vt,$t,Zt-.5,Zt+.1,p.steel,[dt]),o(L,Vt,$t,Zt-.5,Zt+.1,p.steel,[dt],-1),a(L,Zt-.5,ka,Zt-.5,Vt,$t,-1,p.under,[dt]),a(L,Zt+.1,ka,Zt+.1,Vt,$t,1,p.steel,[dt]);for(let[D,X]of[[Vt,-1],[$t,1]])f(D,Ht,ka,Zt-.5,Zt+.1,X,p.steel,[dt]);for(let D=0;D<=Dn;D++){let X=Vt+D*K1,r0=Math.cos(X),g0=Math.sin(X),D0=.07,_0=(q0,lt,ct)=>{let[Dt,zt]=te(q0,X);return[Dt+r0*D0*ct,lt,zt+g0*D0*ct]};for(let q0 of[-1,1])P.poly([_0(Ht,Ca+.05,q0),_0(L,Zt-.45,q0),_0(L,z,q0),_0(Ht,z,q0)],[r0*q0,0,g0*q0],p.steel,[dt]);P.poly([_0(Ht,Ca+.05,-1),_0(L,Zt-.45,-1),_0(L,Zt-.45,1),_0(Ht,Ca+.05,1)],[0,-1,0],p.under,[dt])}a(Ut,le,Ht,le,Vt,$t,1,p.roof,[ua]),o(Ht-.3,Vt,$t,le,Zt,p.white,[dt],-1),a(Ht-.3,Zt,Ht,Zt,Vt,$t,1,p.white,[dt]),o(Ut+.3,Vt,$t,le,ha,p.brick,[Io],1),a(Ut,ha,Ut+.3,ha,Vt,$t,1,p.white,[dt]);let H=Math.atan2(103.9-u1,Ba+317.9),F=Ue(An,Ut),V=Ue(Cn,Ut);o(Ut,Vt,H,s,ha,p.brick,[Io,2],-1),o(Ut,H,F,Qe-.3,ha,p.brick,[Io],-1),o(Ut,F,V,Po,8.3,p.glass,[Xe,1,99],-1),o(Ut,F,V,8.3,9.1,p.brick,[Io],-1),o(Ut,F,V,9.1,ha,p.glass,[T1,1],-1);let l0=[[F,Ue(za-2.3,Ut)],[Ue(za+2.3,Ut),V]];for(let[D,X]of l0)for(let r0 of[-1,1])o(Ut-.05,D,X,_a-.05,Po,p.glass,[Xe,1,99],r0);o(Ut,V,$t,Wo-.3,ha,p.glass,[T1,1],-1),f(Vt,Ut,so,s,Zt,-1,p.brick,[Io]),f($t,Ut,so,s,Zt,1,p.brick,[Io]);let R=(D,X)=>[Bn(D,X),D];for(let[D,X,r0]of[[Je,1,An],[$o,-1,Cn]]){let g0=R(D,so),D0=R(D,Ut),_0=R(r0,Ut);P.poly([[g0[0],s,D],[D0[0],s,D],[D0[0],Po,D],[g0[0],Po,D]],[0,0,X],p.panel,[Ze,1.2,.9]),P.poly([[D0[0],s,D],[_0[0],s,r0],[_0[0],Po,r0],[D0[0],Po,D]],[1,0,0],p.panel,[Ze,1.2,.9])}let e0=Ht-.4,b0=(D,X,r0)=>P.hpoly([...oo(D,x(D),M(D)),...oo(X,M(X),x(X))].flat(),r0,!1,p.soffit,[dt,.45]);b0(Ut,e0,Po),b0(e0,Ee,Yo),o(e0,x(e0),M(e0),Yo,Po,p.soffit,[dt,.45],-1);let P0=[["#8A3A82",4],["#4466C8",4],["#22A85A",2],["#F0D51E",5],["#F28A26",5],["#E53946",1],["#E3A3B6",2],["#E8E6E3",4],["#74AEE0",2],["#1C1B1D",6],["#6A4520",1]].flatMap(([D,X])=>Array(X).fill(q(D))),A0=P0.length,p0=21,S0=29,L0=.37,V0=1.95,B0=1.2,O0=139.1,Z0=[];Z0[p0]=140.3;for(let D=p0-1;D>=1;D--)Z0[D]=Z0[D+1]+(D===9?V0:L0);Z0[p0+1]=O0;for(let D=p0+2;D<=A0;D++)Z0[D]=Z0[D-1]-(D===S0+1?B0:L0);let bt=Z0[A0]-L0,pt=T(Z0[1],za)+.08,E0=(_a-pt)/A0,$0=D=>pt+E0*D,tt=[(bt+Xt)/2,(Je+.02+da)/2,(Xt-bt)/2,(da-Je-.02)/2];P.box(tt[0],tt[1],1,0,tt[2],tt[3],s,Po+.01,p.tower,[Ze,.9,1.5],!1);{let D=T(Xt+.6,-258.8)+.05,X=Xt+.02;P.poly([[X,D-.2,-259.3],[X,D-.2,-258.3],[X,D+2.2,-258.3],[X,D+2.2,-259.3]],[1,0,0],p.door,[dt])}let I0=[tt[0],(ma+$o)/2,tt[2],($o-ma)/2,_a+.6];P.box(I0[0],I0[1],1,0,I0[2],I0[3],s,I0[4],p.tower,[Ze,1.15,.5]),P.poly([[Xt+.01,s,Ye+.35],[Xt+.01,s,$o],[Xt+.01,se,$o],[Xt+.01,se,Ye+.35]],[1,0,0],p.brick,[Io]);{let D=Bn($o,so)-.02;P.poly([[D,s,$o],[Xt+.01,s,$o],[Xt+.01,se,$o],[D,se,$o]],[0,0,1],p.brick,[Io])}let n0=[[Je-.45,Ht-.1,se],[za,Ht,s],[$o+.45,Ht-.1,se]].map(([D,X,r0])=>[...te(X,Ue(D,X)),r0]);for(let[D,X,r0]of n0)P.cyl(D,X,.39,r0,Yo+.02,12,p.steel,[dt]);let h0=[],C0=(D,X,r0,g0,D0,_0,q0)=>{P.poly([[D,D0,r0],[X,D0,r0],[X,D0,g0],[D,D0,g0]],[0,1,0],_0,q0),h0.push([D,X,r0,g0,D0])};for(let D=1;D<=A0;D++){let X=D>p0,r0=X?da:ba,g0=X?ma:Ye,D0=Z0[D],_0=$0(D),q0=D===1?pt-.4:$0(D-1);P.poly([[D0,q0,r0],[D0,q0,g0],[D0,_0,g0],[D0,_0,r0]],[1,0,0],P0[D-1],[l1]),D===p0?(C0(Xt,D0,ba,Ye,_0,P0[D-1],[l1]),C0(O0,Xt,da,ma,_0,P0[D-1],[l1])):C0(D===A0?bt:Z0[D+1],D0,r0,g0,_0,P0[D-1],[l1])}C0(123,bt,Je,$o,_a,p.step,[dt]);let d0=Z0[1]+.3,z0=($0(p0)-$0(1))/(Z0[1]-Z0[p0]),K0=D=>$0(1)+.9+(Z0[1]-D)*z0,Y0=[[Z0[1]+.25,$0(1)-.25*E0/L0],[Z0[9],$0(9)],[Z0[10]+L0,$0(9)],[Z0[p0],$0(p0)],[Xt+.05,$0(p0)]],rt=D=>{for(let X=0;X<Y0.length-1;X++){let[r0,g0]=Y0[X],[D0,_0]=Y0[X+1];if(D<=r0&&D>=D0)return g0+(_0-g0)*(r0-D)/(r0-D0)}return $0(p0)},U0=(D,X)=>{for(let r0=0;r0<D.length-1;r0++)P.rod([D[r0][0],D[r0][1]+.86,X],[D[r0+1][0],D[r0+1][1]+.86,X],.025,4,p.silver,[dt])},t0=[];for(let[D,X,r0]of[[ba-.35,ba,1],[Ye+.35,Ye,-1]]){let g0=K0(Xt),D0=K0(d0),_0=(D+X)/2;for(let[q0,lt]of[[D,-r0],[X,r0]])P.poly([[Xt,s,q0],[d0,s,q0],[d0,D0,q0],[Xt,g0,q0]],[0,0,lt],p.concrete,[dt]);P.poly([[Xt,g0,D],[d0,D0,D],[d0,D0,X],[Xt,g0,X]],[0,1,0],p.concrete,[dt]),P.poly([[d0,s,D],[d0,s,X],[d0,D0,X],[d0,D0,D]],[1,0,0],p.concrete,[dt]),U0(Y0,X+.07*r0);for(let q0=0;q0<7;q0++){let lt=d0-.15-(d0-Xt-.45)*q0/6;P.box(lt,_0,1,0,.03,.03,K0(lt)-.02,K0(lt)+1.05,p.silver,[dt])}for(let q0 of[.12,1.05])P.rod([d0-.1,K0(d0-.1)+q0,_0],[Xt+.02,K0(Xt+.02)+q0,_0],.025,4,p.silver,[dt]);for(let q0=141.9;q0<d0-.4;q0+=1.8){let lt=rt(q0)+.45,ct=X+.015*r0;P.poly([[q0-.12,lt-.06,ct],[q0+.12,lt-.06,ct],[q0+.12,lt+.06,ct],[q0-.12,lt+.06,ct]],[0,0,r0],p.silver,[dt,1.6])}for(let[q0,lt]of[[Xt,143.5],[143.5,147],[147,d0]])t0.push([q0,lt,Math.min(D,X),Math.max(D,X),K0(q0)+1.05])}let K=[[Xt-.05,$0(p0)],[O0+L0,$0(p0)],[Z0[S0],$0(S0)],[Z0[S0+1]+L0,$0(S0)],[Z0[A0],$0(A0)],[Z0[A0]-.4,$0(A0)]];for(let D of[da+.07,ma-.07])U0(K,D);let h=(D,X,r0,g0)=>{for(let D0=0;D0<D.length-1;D0++){let[_0,q0]=D[D0],[lt,ct]=D[D0+1];P.poly([[_0,q0-.3,X],[lt,ct-.3,X],[lt,Math.min(ct+1.05,g0),X],[_0,Math.min(q0+1.05,g0),X]],[0,0,r0],p.concrete,[dt])}};h(K,da+.012,1,9),h(K,ma-.012,-1,I0[4]-.01);for(let[D,X]of[[ba-.35,da],[ma,Ye+.35]]){let r0=Xt+.012,g0=$0(p0);P.poly([[r0,g0-.3,D],[r0,g0-.3,X],[r0,g0+1.05,X],[r0,g0+1.05,D]],[1,0,0],p.concrete,[dt])}let g=[[105.3,-258.1],[105,-263.8],[80.3,-264.3],[80.3,-273.55],[66.8,-273.5],[66.9,-281.1],[63.1,-287.8],[64.8,-288.8],[62.6,-292.5],[67.3,-295],[66.7,-296.2]],G=oo(Ut,H,F),W=[...g,...G],O=W.map((D,X)=>X===2||X===3||X>=g.length&&X<W.length-1);n(W,O,s,Qe+.6,p.brick,[Io,2]),m(W,O,Qe,Qe+.6,p.brick,[Io],p.white),P.hpoly(W.flat(),Qe,!0,p.roof,[ua]);let B=oo(Ut,V,$t),C=[[99.1,-249],...B,[96.8,-213.7],[100.3,-221.1],[98.6,-221.8],[102.1,-232.2],[98.7,-232.3]],A=C.map((D,X)=>X>=1&&X<B.length);n(C,A,s,Wo+.7,p.brick,[Io,3]),m(C,A,Wo,Wo+.7,p.brick,[Io],p.white),P.hpoly(C.flat(),Wo,!0,p.roof,[ua]);let S=[[118.5,-202.7],[116.7,-199.1],[113.1,-200.9],[115.1,-205.3]];n(S,[!1,!1,!1,!0],s,Wo+.7,p.brick,[Io]),P.hpoly(S.flat(),Wo+.7,!0,p.roof,[ua]);for(let D=-236;D<-215.5;D+=4.2){let X=D,r0=D+4.2,g0=Wo+1.5;P.poly([[106,Wo,r0],[117,Wo,r0],[117,g0,X],[106,g0,X]],[0,1,.3],p.roof,[ua]),P.poly([[106,Wo,X],[117,Wo,X],[117,g0,X],[106,g0,X]],[0,0,-1],p.glass,[Xe,1,g0+1]),P.poly([[106,Wo,X],[106,Wo,r0],[106,g0,X]],[-1,0,0],p.white,[dt]),P.poly([[117,Wo,X],[117,Wo,r0],[117,g0,X]],[1,0,0],p.white,[dt])}let t=[[62.7,-262.6],[71.2,-262.6],[71.15,-258.7],[80.2,-258.7],[80.3,-264.3],[80.3,-273.55],[62.9,-273.6]];n(t,[!1,!1,!1,!1,!0,!0,!1],s,Fe,p.glass,[Xe,0,Fe]),P.wall(80.3,-264.3,80.3,-273.55,Qe-.3,Fe,p.glass,[Xe,0,Fe]),P.wall(80.3,-273.55,66.8,-273.5,Qe-.3,Fe,p.glass,[Xe,0,Fe]),P.wall(66.8,-273.5,62.9,-273.6,s,Fe,p.glass,[Xe,0,Fe]),P.hpoly(t.flat(),Fe,!0,p.roof,[ua]);let e=[];for(let D of[72.3,74.55,76.8,79.05])for(let X of[-.17,.17])e.push([D+X,-258.505,.05,.175,i1]);for(let[D,X]of[[-259.9,i1-.5],[-261.9,i1-1],[-263.9,i1-1.5]])for(let r0 of[-.17,.17])e.push([80.495,D+r0,.175,.05,X]);for(let[D,X,r0,g0,D0]of e)P.box(D,X,1,0,r0,g0,_a-.2,D0,p.steel,[dt]);let r=(D,X,r0,g0,D0,_0,q0)=>{o(g0,D,X,le-.1,D0,_0,q0),o(r0,D,X,le-.1,D0,_0,q0,-1),f(D,r0,g0,le-.1,D0,-1,_0,q0),f(X,r0,g0,le-.1,D0,1,_0,q0),a(r0,D0,g0,D0,D,X,1,p.roof,[ua])};r(85.5*xo,90.5*xo,110.5,119.5,15.4,p.glass,[Xe,1,15.1]),r(90.5*xo,96*xo,110.5,119.5,15.4,p.louvred,[Ze,3.1,.3]),r(103*xo,113.5*xo,110,121,14.6,p.mech,[Ze,2.4,.6]);let i=zn[0]-r1[0],u=zn[1]-r1[1],l=Math.hypot(i,u),b=i/l,E=u/l,Y=E,a0=-b,u0=(D,X)=>[r1[0]+b*D+Y*X,r1[1]+E*D+a0*X],$=(D,X,r0,g0,D0,_0,q0,lt)=>{let ct=u0(D,r0),Dt=u0(X,r0);P.poly([[ct[0],g0,ct[1]],[Dt[0],g0,Dt[1]],[Dt[0],D0,Dt[1]],[ct[0],D0,ct[1]]],[Y*_0,0,a0*_0],q0,lt)},U=(D,X,r0,g0,D0,_0,q0,lt)=>P.poly([u0(D,r0),u0(X,r0),u0(X,g0),u0(D,g0)].map(ct=>[ct[0],D0,ct[1]]),[0,_0,0],q0,lt),_=(D,X,r0,g0,D0,_0,q0,lt,ct=!0)=>{let[Dt,zt]=u0(D,X);P.box(Dt,zt,b,E,r0,g0,D0,_0,q0,lt,ct,ct)},Q=-1.8,v0=1.8,x0=uo-.55,f0=uo+3.4,m0=-2.25,R0=3.4;U(-.1,l,Q,v0,uo,1,p.deck,[dt]),U(-.1,l,Q-.05,v0+.05,x0,-1,p.under,[dt]),$(-.1,l,v0+.05,x0,uo+.02,1,p.steel,[dt]),$(-.1,l,Q-.05,x0,uo+.02,-1,p.steel,[dt]);{let D=u0(l,Q-.05),X=u0(l,v0+.05);P.poly([[D[0],x0,D[1]],[X[0],x0,X[1]],[X[0],uo,X[1]],[D[0],uo,D[1]]],[b,0,E],p.steel,[dt])}$(-.1,l,Q,uo,f0,1,p.binary,[wn]),$(-.1,l,Q-.04,uo,f0,-1,p.binary,[wn]),$(-.1,l,v0,uo,uo+1.2,1,p.guard,[Ze,1.64,9]),$(-.1,l,v0-.04,uo,uo+1.2,-1,p.guard,[Ze,1.64,9]),_(l/2,v0-.02,l/2,.05,uo+1.2,uo+1.28,p.steel,[dt]),U(-.2,l+.2,m0,R0,f0+.08,1,p.canopy,[yn]),U(-.2,l+.2,m0,R0,f0,-1,p.canopy,[yn]),$(-.2,l+.2,R0,f0-.14,f0+.12,1,p.steel,[dt]),$(-.2,l+.2,m0,f0-.14,f0+.12,-1,p.steel,[dt]);{let D=u0(l+.2,m0),X=u0(l+.2,R0);P.poly([[D[0],f0-.14,D[1]],[X[0],f0-.14,X[1]],[X[0],f0+.12,X[1]],[D[0],f0+.12,D[1]]],[b,0,E],p.steel,[dt])}let J0=[6.8,19.9,33,46.1],it=[.5,l-.4];for(let D of J0)it.push(D-1.25,D+1.25);for(let D=0;D<J0.length-1;D++)it.push((J0[D]+J0[D+1])/2);it.push((J0[J0.length-1]+l)/2);for(let D of it){for(let g0 of[Q-.12,v0+.12])_(D,g0,.1,.1,x0,f0,p.steel,[dt],!1);let[X,r0]=u0(D,(m0+R0)/2);P.box(X,r0,Y,a0,(R0-m0)/2,.08,f0-.3,f0,p.steel,[dt],!1,!0)}let j0=[];for(let D of J0)for(let X of[Q-.12,v0+.12]){let r0=u0(D-1.25,X),g0=u0(D+1.25,X),D0=T(r0[0],r0[1]),_0=T(g0[0],g0[1]);_(D-1.25,X,.18,.18,D0-.3,x0,p.steel,[dt],!1),_(D+1.25,X,.18,.18,_0-.3,x0,p.steel,[dt],!1);let q0=Math.max(D0,_0),lt=q0+.38*(x0-q0);for(let[ct,Dt]of[[lt,x0-.1],[q0+.3,lt-.09]])P.rod([r0[0],ct,r0[1]],[g0[0],Dt,g0[1]],.05,4,p.steel,[dt]),P.rod([g0[0],ct,g0[1]],[r0[0],Dt,r0[1]],.05,4,p.steel,[dt]),_(D,X,.25,.03,(ct+Dt)/2-.25,(ct+Dt)/2+.25,p.steel,[dt]);_(D,X,1.25,.07,lt-.09,lt+.09,p.steel,[dt]),j0.push(r0,g0)}let wt=[];for(let D=1;D<10;D++){let X=l+(D-1)*.45,r0=X+.45,g0=uo-.16*D,D0=u0((X+r0)/2,0);if(g0<T(D0[0],D0[1])+.04)break;U(X,r0,Q,v0,g0,1,p.deck,[dt]);let _0=u0(X,Q),q0=u0(X,v0);P.poly([[_0[0],g0,_0[1]],[q0[0],g0,q0[1]],[q0[0],g0+.16,q0[1]],[_0[0],g0+.16,_0[1]]],[b,0,E],p.riser,[dt]);for(let[lt,ct]of[[Q,-1],[v0,1]])$(X,r0,lt,g0-1.2,g0,ct,p.concrete,[dt]);wt.push([X,r0,g0])}let Ct=[0,1,0],yt=w.terrain,at=(D,X,r0,g0,D0,_0,q0)=>{let lt=D.length,ct=[];for(let Dt of X)for(let zt of D){let[_t,It]=r0(zt,Dt);ct.push(P.vtx([_t,T(_t,It)+_0,It],Ct,g0,D0))}for(let Dt=0;Dt<X.length-1;Dt++)for(let zt=0;zt<lt-1;zt++){if(q0){let[T0,G0]=r0((D[zt]+D[zt+1])/2,(X[Dt]+X[Dt+1])/2);if(q0(T0,G0))continue}let _t=ct[Dt*lt+zt],It=_t+1,Jt=_t+lt,de=Jt+1;P.tri(_t,Jt,It,Ct),P.tri(It,Jt,de,Ct)}},st=(D,X,r0,g0)=>{let D0=[D];for(let _0=r0+(Math.floor((D-r0)/g0)+1)*g0;_0<X-.05;_0+=g0)D0.push(_0);return D0.push(X),D0},mt=(D,X,r0)=>Array.from({length:r0+1},(g0,D0)=>D+(X-D)*D0/r0),Yt=(D,X)=>te(D,X),Qt=[[52,62.6,-272,-250.7,2],[62.6,71.1,-262.5,-250.7,0],[71.1,80.2,-258.6,-250.7,0],[80.2,99,-256.5,-250.7,0],[99,123.3,-258.7,-248.2,0]];for(let[D,X,r0,g0,D0]of Qt)at(st(D,X,yt.x0,yt.dx/2),st(r0,g0,yt.z0,yt.dx/2),(_0,q0)=>[_0,q0],p.plaza,[n1,D0],.08);let Rt=82.5*xo,Tt=99.5*xo,ro=104*xo;at(mt(to,156.2,14),mt(Rt,Tt,26),Yt,p.plaza,[n1,1],.08),at(mt(to,151.2,12),mt(Tt,ro,7),Yt,p.plaza,[n1,1],.08);let Bo=D=>Ue(D,to),co=(D,X)=>T(...te(D,X)),J=-259.45;at(mt(so+.02,to,5),mt(Bo(J),Bo(ba-.35),2),Yt,p.plaza,[n1,1],.08);let c0=[[Vt+.01,57.5*xo],[66.5*xo,Bo(J)],[Bo(Ye+.35),114*xo]];for(let[D,X]of c0){at(mt(so+.02,to-.35,4),mt(D,X,f1(D,X)),Yt,p.bed,[Is],.1);let r0=g0=>co(to,g0)+.55;o(to,D,X,g0=>co(to+.6,g0)-.4,r0,p.stone,[s1]),o(to-.4,D,X,g0=>co(to-.4,g0),r0,p.stone,[s1],-1),a(to-.42,r0,to+.03,r0,D,X,1,p.cap,[dt]),f(D,to-.4,to,co(to,D)-.4,r0(D),-1,p.stone,[s1]),f(X,to-.4,to,co(to,X)-.4,r0(X),1,p.stone,[s1])}let N=[];for(let[D,X]of[[157.6,-262.3],[157.6,-244.6],[166,-264.6],[166,-242.4]]){let r0=T(D,X);P.cyl(D,X,.07,r0-.3,r0+3.4,6,p.black,[dt]),P.box(D,X,1,0,.17,.17,r0+3.4,r0+3.92,p.lampGlass,[Mn],!1),P.box(D,X,1,0,.24,.24,r0+3.92,r0+4.02,p.black,[dt],!0,!0),P.cone(D,X,r0+4.02,r0+4.32,.24,4,p.black),N.push([D,X,r0+4.3])}for(let[D,X]of[[60,-249.6],[74.6,-249.6],[89.2,-249.6],[74.6,-233]]){let r0=T(D,X);P.cyl(D,X,.07,r0-.3,r0+3.75,6,p.silver,[dt]),P.cyl(D,X,.15,r0+3.45,r0+3.78,8,p.lampGlass,[Mn]),P.cone(D,X,r0+3.76,r0+4.12,.5,10,p.silver),N.push([D,X,r0+4.1])}let Z=[60.4,64.3].map(D=>[D*xo*so,co(so+1,D*xo)+3.6]),o0=Ys(j),s0=Ue(za,Ee),i0=6.75/Ee,k0=w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",vertexWorld:"if (abs(aK.x - 10.0) < 0.5 || abs(aK.x - 13.0) < 0.5) wp.xyz = mix(wp.xyz, uCamPos, 0.0035);",fragmentPars:js,fragmentMain:Vs,uniforms:{uAtlas:{value:o0},uSign:{value:new j.Vector4(s0-i0,s0+i0,Yo+.05,Po-.05)},uGlassLo:{value:w.look.linV("#405A70")},uGlassMid:{value:w.look.linV("#6E95AB")},uGlassHi:{value:w.look.linV("#A6CDD3")},uGar:{value:new j.Vector4(...Z[0],...Z[1])},uWhite:{value:w.look.linV("#E6E6E2")},uMortar:{value:w.look.linV("#C9C2B6")},uInk:{value:w.look.linV("#202326")},uBinLo:{value:w.look.linV("#557378")},uBinHi:{value:w.look.linV("#A6CBC5")},uPaveBrick:{value:w.look.linV("#A8604C")}}}),y0=new j.Mesh(P.build(j),k0);y0.matrixAutoUpdate=!1,y0.name="klaus";let N0=new j.Group;N0.add(y0),w.castShadow(N0);let F0=w.collide,W0=x(Ut),X0=M(Ut),ot=x(so),Q0=M(so);F0.addPolygon(vo([...oo(Ut,Vt,W0),...oo(so,ot,Vt)]),{top:le,bottom:c,id:"klaus:arc"}),F0.addPolygon(vo([...oo(Ut,X0,$t),...oo(so,$t,Q0)]),{top:le,bottom:c,id:"klaus:arc"}),F0.addPolygon(vo([...oo(Ut,W0,X0),...oo(e0,M(e0),x(e0))]),{top:le,bottom:Po,id:"klaus:arc"}),F0.addPolygon(vo([...oo(e0,x(e0),M(e0)),...oo(so,Q0,ot)]),{top:le,bottom:Yo,id:"klaus:arc"}),F0.addPolygon(vo([...oo(so,Vt,$t),...oo(ka,$t,Vt)]),{top:Zt+.1,bottom:Ca,id:"klaus:visor"}),F0.addPolygon(vo(W),{top:Qe,bottom:c,id:"klaus:fan"}),F0.addPolygon(vo(C),{top:Wo,bottom:c,id:"klaus:wing"}),F0.addPolygon(vo(S),{top:Wo+.7,bottom:c,id:"klaus:wing"}),F0.addPolygon(vo(t),{top:Fe,bottom:c,id:"klaus:atrium"});for(let[D,X,r0,g0,D0]of e)F0.addBox(D,X,r0,g0,0,{top:D0,bottom:c,id:"klaus:fin",walkable:!1});for(let[D,X]of l0)F0.addPolygon(vo([...oo(Ut-.2,D,X),...oo(Ut+.1,X,D)]),{top:Yo,bottom:c,id:"klaus:arc",walkable:!1});F0.addBox(I0[0],I0[1],I0[2],I0[3],0,{top:I0[4],bottom:c,id:"klaus:stair",walkable:!1}),F0.addBox(tt[0],tt[1],tt[2],tt[3],0,{top:Yo,bottom:c,id:"klaus:arc",walkable:!1});for(let[D,X]of c0){let r0=Math.max(1,Math.round((X-D)/(K1*3)));for(let g0=0;g0<r0;g0++){let D0=D+(X-D)*g0/r0,_0=D+(X-D)*(g0+1)/r0,q0=Math.max(co(to,D0),co(to,_0))+.55;F0.addPolygon(vo([...oo(to-.4,D0,_0),...oo(to,_0,D0)]),{top:q0,bottom:c,id:"klaus:garden",walkable:!1})}}for(let[D,X]of n0)F0.addCircle(D,X,.39,{top:Yo,bottom:c,id:"klaus:col",walkable:!1},10);for(let[D,X,r0,g0,D0]of h0)F0.addPolygon(vo([[D,r0],[X,r0],[X,g0],[D,g0]]),{top:D0,bottom:c,id:"klaus:stair"});for(let[D,X,r0,g0,D0]of t0)F0.addPolygon(vo([[D,r0],[X,r0],[X,g0],[D,g0]]),{top:D0,bottom:c,id:"klaus:stair",walkable:!1});for(let[D,X,r0,g0,D0]of[[85.5,96,110.5,119.5,15.4],[103,113.5,110,121,14.6]])F0.addPolygon(vo([...oo(r0,D*xo,X*xo),...oo(g0,X*xo,D*xo)]),{top:D0,bottom:le-.5,id:"klaus:roof"});let ht=(D,X,r0,g0)=>vo([u0(D,r0),u0(X,r0),u0(X,g0),u0(D,g0)]);F0.addPolygon(ht(-.5,l,Q-.05,v0+.05),{top:uo,bottom:x0,id:"klaus:bridge"}),F0.addPolygon(ht(-.5,l,Q-.3,Q),{top:f0,bottom:uo-.1,id:"klaus:bridge",walkable:!1}),F0.addPolygon(ht(-.5,l,v0,v0+.25),{top:uo+1.28,bottom:uo-.1,id:"klaus:bridge",walkable:!1}),F0.addPolygon(ht(-.2,l+.2,m0,R0),{top:f0+.08,bottom:f0-.3,id:"klaus:bridge"});for(let[D,X,r0]of wt)F0.addPolygon(ht(D,X,Q,v0),{top:r0,bottom:r0-1.2,id:"klaus:bridge"});for(let[D,X]of j0)F0.addBox(D,X,.2,.2,0,{top:x0,bottom:c,id:"klaus:bridge",walkable:!1});for(let[D,X,r0]of N)F0.addCircle(D,X,.12,{top:r0,bottom:c,id:"klaus:lamp",walkable:!1},6);return w.treeless.push(ht(-1,l+3.5,m0-.8,R0+.8),vo([[139.5,Je-.6],[156.5,Je-.6],[156.5,$o+.6],[139.5,$o+.6]]),vo([...oo(to,Rt,Tt),...oo(156.2,Tt,Rt)]),vo([...oo(to,Tt,ro),...oo(151.2,ro,Tt)]),...Qt.map(([D,X,r0,g0])=>vo([[D,r0],[X,r0],[X,g0],[D,g0]]))),N0}function _s(){let w=[],j=[],T=[],v=[],s=[],c=0,q=(d,o,a,f)=>(w.push(d[0],d[1],d[2]),j.push(o[0],o[1],o[2]),T.push(a.r,a.g,a.b),v.push(f[0],f[1]||0,f[2]||0,f[3]||0),c++),p=(d,o,a,f)=>{let n=w[d*3],m=w[d*3+1],k=w[d*3+2],y=w[o*3]-n,x=w[o*3+1]-m,M=w[o*3+2]-k,I=w[a*3]-n,L=w[a*3+1]-m,z=w[a*3+2]-k;(x*z-M*L)*f[0]+(M*I-y*z)*f[1]+(y*L-x*I)*f[2]<0?s.push(d,a,o):s.push(d,o,a)},P={vtx:q,tri:p,poly(d,o,a,f){let n=0,m=0,k=0;for(let I=0;I<d.length;I++){let L=d[I],z=d[(I+1)%d.length];n+=(L[1]-z[1])*(L[2]+z[2]),m+=(L[2]-z[2])*(L[0]+z[0]),k+=(L[0]-z[0])*(L[1]+z[1])}let y=Math.hypot(n,m,k)||1,x=[n/y,m/y,k/y];x[0]*o[0]+x[1]*o[1]+x[2]*o[2]<0&&(x=[-x[0],-x[1],-x[2]]);let M=c;for(let I of d)q(I,x,a,f);for(let I=1;I<d.length-1;I++)p(M,M+I,M+I+1,x)},quadN(d,o,a,f){let n=c;for(let k=0;k<4;k++)q(d[k],o[k],a,f);let m=[o[0][0]+o[2][0],o[0][1]+o[2][1],o[0][2]+o[2][2]];p(n,n+1,n+2,m),p(n,n+2,n+3,m)},wall(d,o,a,f,n,m,k,y){let x=a-d,M=f-o,I=Math.hypot(x,M)||1;P.poly([[d,n,o],[a,n,f],[a,m,f],[d,m,o]],[M/I,0,-x/I],k,y)},hpoly(d,o,a,f,n){let m=[];for(let x=0;x<d.length;x+=2)m.push([d[x],d[x+1]]);let k=[0,a?1:-1,0],y=c;for(let x of m)q([x[0],o,x[1]],k,f,n);for(let[x,M,I]of Os(m))p(y+x,y+M,y+I,k)},box(d,o,a,f,n,m,k,y,x,M,I=!0,L=!1){let z=[[-n,-m],[n,-m],[n,m],[-n,m]].map(([H,F])=>[d+a*H-f*F,o+f*H+a*F]);for(let H=0;H<4;H++){let F=z[H],V=z[(H+1)%4];P.poly([[F[0],k,F[1]],[V[0],k,V[1]],[V[0],y,V[1]],[F[0],y,F[1]]],[(F[0]+V[0])/2-d,0,(F[1]+V[1])/2-o],x,M)}I&&P.poly(z.map(H=>[H[0],y,H[1]]),[0,1,0],x,M),L&&P.poly(z.map(H=>[H[0],k,H[1]]),[0,-1,0],x,M)},cyl(d,o,a,f,n,m,k,y){for(let x=0;x<m;x++){let M=x/m*Math.PI*2,I=(x+1)/m*Math.PI*2,L=[Math.cos(M),0,Math.sin(M)],z=[Math.cos(I),0,Math.sin(I)];P.quadN([[d+L[0]*a,f,o+L[2]*a],[d+z[0]*a,f,o+z[2]*a],[d+z[0]*a,n,o+z[2]*a],[d+L[0]*a,n,o+L[2]*a]],[L,z,z,L],k,y)}},cone(d,o,a,f,n,m,k){let y=[];for(let x=0;x<m;x++){let M=x/m*Math.PI*2+Math.PI/m;y.push([d+Math.cos(M)*n,a,o+Math.sin(M)*n])}for(let x=0;x<m;x++)P.poly([y[x],y[(x+1)%m],[d,f,o]],[0,1,0],k,[dt]);P.poly(y,[0,-1,0],k,[dt])},rod(d,o,a,f,n,m){let k=[o[0]-d[0],o[1]-d[1],o[2]-d[2]],y=Math.hypot(...k),x=k.map(z=>z/y),M=[x[2],0,-x[0]],I=Math.hypot(...M)||1;M=I<.001?[1,0,0]:M.map(z=>z/I);let L=[x[1]*M[2]-x[2]*M[1],x[2]*M[0]-x[0]*M[2],x[0]*M[1]-x[1]*M[0]];for(let z=0;z<f;z++){let H=z/f*Math.PI*2,F=(z+1)/f*Math.PI*2,V=w0=>[M[0]*Math.cos(w0)+L[0]*Math.sin(w0),M[1]*Math.cos(w0)+L[1]*Math.sin(w0),M[2]*Math.cos(w0)+L[2]*Math.sin(w0)],l0=V(H),R=V(F),e0=V((H+F)/2),b0=(w0,P0)=>[w0[0]+P0[0]*a,w0[1]+P0[1]*a,w0[2]+P0[2]*a];P.poly([b0(d,l0),b0(d,R),b0(o,R),b0(o,l0)],e0,n,m)}},build(d){let o=new d.BufferGeometry;return o.setAttribute("position",new d.Float32BufferAttribute(w,3)),o.setAttribute("normal",new d.Float32BufferAttribute(j,3)),o.setAttribute("color",new d.Float32BufferAttribute(T,3)),o.setAttribute("aK",new d.Float32BufferAttribute(v,4)),o.setIndex(c>65535?new d.Uint32BufferAttribute(s,1):new d.Uint16BufferAttribute(s,1)),o.computeBoundingSphere(),o},get tris(){return s.length/3}};return P}function Os(w){let j=w.length,T=[...Array(j).keys()],v=[],s=0;for(let d=0;d<j;d++){let o=(d+1)%j;s+=w[d][0]*w[o][1]-w[o][0]*w[d][1]}let c=s>0?1:-1,q=(d,o,a)=>((w[o][0]-w[d][0])*(w[a][1]-w[d][1])-(w[o][1]-w[d][1])*(w[a][0]-w[d][0]))*c,p=(d,o,a,f)=>q(o,a,d)>=0&&q(a,f,d)>=0&&q(f,o,d)>=0,P=0;for(;T.length>3&&P++<4e3;){let d=!1;for(let o=0;o<T.length;o++){let a=T[(o+T.length-1)%T.length],f=T[o],n=T[(o+1)%T.length];if(!(q(a,f,n)<=1e-9)&&!T.some(m=>m!==a&&m!==f&&m!==n&&p(m,a,f,n))){v.push([a,f,n]),T.splice(o,1),d=!0;break}}if(!d)break}return T.length===3&&v.push([T[0],T[1],T[2]]),v}function Pn(w){let j=0;for(let T=0;T<w.length;T++){let v=(T+1)%w.length;j+=w[T][0]*w[v][1]-w[v][0]*w[T][1]}return j*.5}function Us(w,j){let T=w.length/2,v=new Float32Array(T*2);for(let s=0;s<T;s++){let c=(s+T-1)%T,q=(s+1)%T,p=w[s*2],P=w[s*2+1],d=p-w[c*2],o=P-w[c*2+1],a=w[q*2]-p,f=w[q*2+1]-P,n=Math.hypot(d,o)||1,m=Math.hypot(a,f)||1;d/=n,o/=n,a/=m,f/=m;let k=-o-f,y=d+a,x=Math.hypot(k,y);x<1e-6?(k=-o,y=d):(k/=x,y/=x);let M=Math.max(k*-o+y*d,.34);v[s*2]=p+k*j/M,v[s*2+1]=P+y*j/M}return v}function Ys(w){let T=document.createElement("canvas");T.width=2048,T.height=512;let v=T.getContext("2d");v.fillStyle="#000",v.fillRect(0,0,2048,512),v.fillStyle="#f00",v.textAlign="center",v.textBaseline="middle",v.font='600 124px "Helvetica Neue", Helvetica, Arial, sans-serif';let s="KLAUS ADVANCED COMPUTING BUILDING";v.setTransform(Math.min(1,1715/v.measureText(s).width),0,0,1,2048/2,132),v.fillText(s,0,0),v.setTransform(1,0,0,1,0,0);let c=[..."KLAUS"].map(o=>o.charCodeAt(0).toString(2).padStart(8,"0")).join("");v.font='700 25px Menlo, Consolas, "Courier New", monospace',v.textAlign="center";let q=2048/80,p=256/8,P=12345;for(let o=0;o<8;o++){let a=256+p*(o+.5);for(let f=0;f<80;f++){let n=q*(f+.5);P=P*16807%2147483647,P%23===0&&(v.fillStyle="#00f",v.fillRect(n-q*.45,a-p*.42,q*.9,p*.84)),v.globalCompositeOperation="lighter",v.fillStyle="#0f0",v.fillText(c[(f+o*11)%c.length],n,a+1),v.globalCompositeOperation="source-over"}}let d=new w.CanvasTexture(T);return d.colorSpace=w.NoColorSpace,d.wrapS=w.RepeatWrapping,d.anisotropy=4,d.minFilter=w.LinearMipmapLinearFilter,d}var js=`
varying vec4 vK;
uniform sampler2D uAtlas;
uniform vec4 uSign;
uniform vec3 uGlassLo, uGlassMid, uGlassHi, uWhite, uMortar, uInk, uBinLo, uBinHi, uPaveBrick;
uniform vec4 uGar;
const vec2 ARC_C = vec2(${u1}, ${Ba});
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
`,Vs=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
vec2 dC = P.xz - ARC_C;
float th = atan(dC.x, -dC.y);
float rr = length(dC);
vec2 tg = normalize(vec2(n.z, -n.x) + vec2(1e-5, 0.0));   // u runs to the viewer's right
float u = vK.w > 0.5 ? th * vK.w : dot(P.xz, tg);
float au = max(fwidth(u), 1e-4), ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
float glow = 0.0;
vec3 glowC = vec3(1.0, 0.82, 0.58);
if (kind < 0.5) {
  // ---------------- plain: white steel, cream columns, concrete; vK.y = night light (lit soffits)
  albedo = base * (0.95 + 0.08 * vnoise(P.xz * 0.6 + P.y * 0.45));
  glow = vK.y;
  glowC = vec3(1.0, 0.86, 0.66);
} else if (kind < 1.5) {
  // ---------------- brick: light mortar, per-brick tint, faded to the average when courses are sub-pixel
  float c = P.y / 0.0677, row = floor(c);
  float bu = u / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.35 / max(fwidth(c), 1e-4) - 0.25, 0.0, 1.0);
  vec3 br = base * mix(0.86, 1.05, smoothstep(-7.0, 12.0, P.y)) * (0.92 + 0.14 * vnoise(vec2(u * 0.3, P.y * 0.35)));
  vec3 brD = br * (0.86 + 0.26 * hash2(vec2(floor(bu), row)));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.005, ay), thin(gridD(bu, 1.0) * 0.203, 0.005, au));
  brD = mix(brD, uMortar, joint * 0.85);
  albedo = mix(mix(br, uMortar, 0.05), brD, fineB);
  float mode = floor(vK.y + 0.5);
  float win = 0.0, frame = 0.0, wy = 0.0;
  vec2 cell = vec2(0.0);
  if (mode == 1.0) {
    // east base storey: tall, narrow, white-framed slot windows on an irregular rhythm (C1-C4)
    float bi = floor(u / 7.4);
    float px = u - (bi + 0.5) * 7.4 + (hash2(vec2(bi, 4.0)) - 0.5) * 3.0;
    float on = step(0.3, hash2(vec2(bi, 9.0)));
    win = on * inside(abs(px), -1.0, 0.3, au) * inside(P.y, -5.7, -0.95, ay);
    frame = on * inside(abs(px), -1.0, 0.42, au) * inside(P.y, -5.82, -0.83, ay) - win;
    wy = (P.y + 5.7) / 4.75;
    cell = vec2(bi, 1.0);
    float gar = max(inside(u, uGar.x - 3.0, uGar.x + 3.0, au) * step(P.y, uGar.y), inside(u, uGar.z - 3.0, uGar.z + 3.0, au) * step(P.y, uGar.w));
    win *= 1.0 - gar; frame *= 1.0 - gar;
    albedo = mix(albedo, uInk * 0.4, gar);
  } else if (mode >= 2.0) {
    // courtyard faces: punched windows on 4.1 m floors, cast-stone floor bands (mode 3: the low wing, sparser)
    float fh = 4.1, fl = floor((P.y + 0.2) / fh), fy = P.y + 0.2 - fl * fh;
    float bi = floor(u / 3.2), px = u - (bi + 0.5) * 3.2;
    float nf = mode == 3.0 ? 1.0 : 2.0, ww = mode == 3.0 ? 0.45 : 0.75;
    float on = step(mode == 3.0 ? 0.6 : 0.12, hash2(vec2(bi, fl + 17.0))) * step(-0.5, fl) * step(fl, nf);
    win = on * inside(abs(px), -1.0, ww, au) * inside(fy, 1.0, 3.1, ay);
    frame = on * inside(abs(px), -1.0, ww + 0.08, au) * inside(fy, 0.92, 3.18, ay) - win;
    wy = (fy - 1.0) / 2.1;
    cell = vec2(bi, fl);
    albedo = mix(albedo, uWhite * 0.86, inside(fy, -0.05, 0.3, ay) * step(0.5, fl) * step(fl, nf + 1.0));
  }
  vec3 g = mix(uGlassLo * 0.65, uGlassMid * 0.8, clamp(wy, 0.0, 1.0)) * (0.85 + 0.25 * hash2(cell + 3.0)) + uHorizon * 0.04;
  albedo = mix(albedo, uWhite, clamp(frame, 0.0, 1.0));
  albedo = mix(albedo, g, win);
  glow = win * step(hash2b(cell * 1.37 + 11.0), 0.55) * (0.45 + 0.4 * hash2(cell + 23.0));
} else if (kind < 2.5) {
  // ---------------- curtain wall: 1.55 m mullions, a louver line every 1.375 m unit, light frit band under each
  // blade, an opaque slab band at L3 and the fascia zone; floor-by-floor light at night
  float fy = P.y - ${Po.toFixed(3)}, unit = 1.375, ui = floor(fy / unit), uy = fy / unit - ui;
  float mul = thin(gridD(u, 1.55), 0.045, au), tr = thin(gridD(fy, unit), 0.05, ay);
  // painted louver at mid-unit with its shadow below; vision glass under it, light frit above (C1, C4)
  float lv = thin(abs(uy - 0.5) * unit, 0.03, ay), lvS = inside((0.5 - uy) * unit, 0.03, 0.17, ay);
  vec2 cell = vec2(floor(u / 1.55), ui);
  float h = hash2(cell + 5.0);
  vec3 vis = mix(uGlassLo * 0.62, uGlassMid * 0.7, 0.1 + 0.55 * uy) * (0.88 + 0.2 * h) + uHorizon * 0.03;
  vec3 frit = uGlassHi * (0.94 + 0.08 * h);
  float isF = smoothstep(0.66, 0.72, uy);
  vec3 gl = mix(vis, frit, isF) * (1.0 - 0.3 * lvS);
  mul = max(mul, lv);
  float slab = max(inside(P.y, 7.62, 8.38, ay), inside(P.y, 12.85, 99.0, ay));
  gl = mix(gl, uGlassHi * 0.9, slab);
  shadeK *= 1.0 - 0.22 * smoothstep(0.72, 1.0, uy);
  float fineC = smoothstep(1.2, 3.5, min(1.55 / au, unit / ay));
  albedo = mix(gl, uWhite * 0.9, max(mul, tr));
  albedo = mix(mix(mix(vis, frit, 0.32), uWhite, 0.1), albedo, fineC);
  vec2 bay = vec2(floor(u / 3.1), step(7.9, P.y));
  float lit = step(hash2b(bay * 1.37 + 11.0 + vK.y * 5.0), 0.72);
  glow = lit * (1.0 - slab) * (1.0 - max(mul, tr) * fineC) * mix(0.36, 0.1, isF) * (0.4 + 0.6 * hash2(bay + 23.0));
  glowC = vec3(1.0, 0.86, 0.66);
} else if (kind < 3.5) {
  // ---------------- L1: gridded glass in white frames behind the colonnade
  float mul = thin(gridD(u, 1.55), 0.06, au), tr = thin(gridD(P.y + 0.3, 0.77), 0.05, ay);
  vec3 g = mix(uGlassLo * 0.72, uGlassMid * 0.85, smoothstep(-0.3, 2.0, P.y)) * (0.88 + 0.22 * hash2(vec2(floor(u / 1.55), 5.0))) + uHorizon * 0.05;
  albedo = mix(g, uWhite, max(mul, tr));
  glow = (1.0 - max(mul, tr)) * step(hash2b(vec2(floor(u / 6.2), 2.0) * 1.37 + 7.0), 0.8) * 0.8;
  glowC = vec3(1.0, 0.85, 0.62);
} else if (kind < 4.5) {
  // ---------------- visor grille: slats along the arc; from below the sky shows through the gaps
  float ar = max(fwidth(rr), 1e-4);
  float slat = max(thin(gridD(rr - ${Ht.toFixed(2)}, 0.34), 0.075, ar), thin(gridD(th * 126.0, 0.92), 0.03, max(fwidth(th * 126.0), 1e-4)));
  float sh = mix(0.48, slat, smoothstep(0.8, 2.5, 0.34 / ar));
  if (vK.y < 0.5) {
    albedo = base * sh;
    emissive += mix(uHorizon, uSkyMid, 0.6) * (1.0 - sh) * 0.9;
    glow = 0.25 * (1.0 - smoothstep(${Ht.toFixed(2)}, ${(Ht+1.6).toFixed(2)}, rr));
  } else {
    albedo = mix(base * 0.3, base, sh);
  }
} else if (kind < 5.5) {
  // ---------------- the white band; KLAUS ADVANCED COMPUTING BUILDING in dark capitals over the portal
  albedo = base * (0.96 + 0.05 * vnoise(vec2(u * 0.5, P.y)));
  albedo *= 1.0 - 0.12 * thin(gridD(u, 3.1), 0.012, au);
  float s = (uSign.y - th) / (uSign.y - uSign.x), t = (P.y - uSign.z) / (uSign.w - uSign.z);
  if (s > 0.0 && s < 1.0 && t > 0.0 && t < 1.0) albedo = mix(albedo, uInk, texture(uAtlas, vec2(s, 0.5 + 0.5 * t)).r);
  glow = 0.12;
  glowC = vec3(1.0, 0.9, 0.76);
} else if (kind < 6.5) {
  // ---------------- roof membrane
  albedo = base * (0.88 + 0.16 * fbm3(P.xz * 0.13));
  albedo *= 1.0 - 0.06 * thin(gridD(P.x, 1.83), 0.03, max(fwidth(P.x), 1e-4));
} else if (kind < 7.5) {
  // ---------------- gridded glass: atrium (vK.y 0: pale, bright at night) or link / penthouse (1); white coping at vK.z
  float mul = thin(gridD(u, 1.5), 0.065, au), tr = thin(gridD(P.y + 0.2, 1.62), 0.06, ay);
  vec2 cell = vec2(floor(u / 1.5), floor((P.y + 0.2) / 1.62));
  float fy = fract((P.y + 0.2) / 1.62), h = hash2(cell + 7.0);
  vec3 g = vK.y < 0.5
    ? mix(uGlassMid, uGlassHi, 0.25 + 0.45 * fy) * (0.86 + 0.2 * h) + uHorizon * 0.06
    : mix(uGlassLo, uGlassMid, 0.3 + 0.4 * fy) * (0.86 + 0.2 * h) + uHorizon * 0.05;
  float cope = inside(P.y, vK.z - 0.4, vK.z + 1.0, ay);
  // the atrium's west bay carries white light shelves at every transom, shadowed below (N3)
  float fyr = fract((P.y + 0.2) / 1.62) * 1.62, sh = vK.y < 0.5 ? step(P.x, 71.0) : 0.0;
  tr = max(tr, sh * thin(min(fyr, 1.62 - fyr), 0.08, ay));
  g *= 1.0 - 0.35 * sh * inside(1.62 - fyr, 0.08, 0.42, ay);
  albedo = mix(mix(g, uWhite, max(mul, tr)), uWhite, cope);
  glow = (1.0 - max(mul, tr)) * (1.0 - cope) * (vK.y < 0.5 ? 0.9 : 0.55) * (0.8 + 0.2 * hash2(cell + 9.0));
  glowC = vec3(1.0, 0.88, 0.7);
} else if (kind < 8.5) {
  // ---------------- binary glass: pale aqua panes with white 0/1 frit (KLAUS in ASCII), washed by spotlights at night
  float vy = P.y - ${uo.toFixed(2)};
  float mul = thin(gridD(u, 1.64), 0.04, au), tr = thin(gridD(vy, 1.03), 0.035, ay);
  float f = fract(vy / 1.03);
  vec4 tx = texture(uAtlas, vec2(u / 5.6, f * 0.5));
  float d = tx.g * (0.3 + 0.7 * smoothstep(0.05, 0.75, f));   // the frit thins toward the bottom of each pane (H1)
  vec3 gl = mix(uBinLo, uBinHi, 0.35 + 0.45 * f) + uHorizon * 0.05;
  albedo = mix(gl, vec3(0.05, 0.08, 0.16), tx.b * 0.8);
  albedo = mix(albedo, vec3(0.86, 0.9, 0.88), d * 0.85);
  albedo = mix(albedo, uWhite * 0.85, max(mul, tr));
  emissive += mix(uHorizon, uSkyMid, 0.4) * 0.15 * (1.0 - max(mul, tr));
  glow = (0.2 + 0.6 * d) * (1.0 - max(mul, tr));
  glowC = vec3(0.78, 0.96, 1.0);
} else if (kind < 9.5) {
  // ---------------- translucent canopy panels on a light grid; sky light through them from below
  vec2 q = P.xz;
  float fr = max(thin(gridD(q.x, 1.64), 0.04, max(fwidth(q.x), 1e-4)), thin(gridD(q.y, 1.12), 0.04, max(fwidth(q.y), 1e-4)));
  albedo = base * (0.94 + 0.06 * vnoise(q * 0.7));
  albedo = mix(albedo, uWhite, fr * 0.6);
  if (n.y < 0.0) { emissive += mix(uHorizon, uSkyMid, 0.5) * 0.28 * (1.0 - fr); glow = 0.3 * (1.0 - fr); }
} else if (kind < 10.5) {
  // ---------------- plaza concrete with red-brick bands (vK.y 0: across x, 1: concentric with the arc)
  vec2 q = P.xz;
  float bq = vK.y > 0.5 ? rr : q.x, ab = max(fwidth(bq), 1e-4);
  float bands = max(inside(gridD(bq - 0.6, 5.6), -1.0, 0.62, ab), inside(gridD(bq - 3.4, 5.6), -1.0, 0.2, ab));
  if (vK.y > 1.5) {
    float ox = mod(floor(q.y / 4.2), 2.0) * 3.3;
    bands = inside(gridD(q.x + ox, 6.6), -1.0, 2.4, max(fwidth(q.x), 1e-4)) * inside(gridD(q.y - 2.1, 4.2), -1.0, 0.65, max(fwidth(q.y), 1e-4));
  }
  float j = max(thin(gridD(q.x, 1.5), 0.012, max(fwidth(q.x), 1e-4)), thin(gridD(q.y, 1.5), 0.012, max(fwidth(q.y), 1e-4)));
  vec3 conc = base * (0.92 + 0.1 * fbm3(q * 0.35)) * (1.0 - 0.16 * j);
  vec3 brk = uPaveBrick * (0.9 + 0.16 * vnoise(q * 3.0));
  albedo = mix(conc, brk, bands);
} else if (kind < 11.5) {
  // ---------------- metal / stone panels: joints every vK.y m across, vK.z m up (louvered at 0.3)
  float sp = max(vK.y, 0.3), sv = max(vK.z, 0.1);
  float jv = thin(gridD(u, sp), 0.02, au), jh = thin(gridD(P.y, sv), sv < 0.5 ? 0.03 : 0.02, ay);
  albedo = base * (0.94 + 0.08 * hash2(vec2(floor(u / sp), floor(P.y / sv)) + 9.0));
  albedo *= 1.0 - 0.25 * max(jv, jh);
} else if (kind < 12.5) {
  // ---------------- lamp glass
  albedo = base;
  glow = 1.8;
  glowC = vec3(1.0, 0.76, 0.46);
} else if (kind < 13.5) {
  // ---------------- rain-garden beds: mulch, clumps of shrubs and grasses, a few purple flowers (C1, C2, C4)
  vec2 q = P.xz;
  float s = smoothstep(0.4, 0.6, fbm3(q * 0.8 + 7.0));
  vec3 mulch = base * (0.75 + 0.45 * vnoise(q * 3.1));
  vec3 shrub = mix(vec3(0.05, 0.11, 0.035), vec3(0.13, 0.21, 0.06), fbm3(q * 1.7));
  albedo = mix(mulch, shrub, s);
  albedo = mix(albedo, vec3(0.3, 0.21, 0.5), smoothstep(0.68, 0.76, vnoise(q * 1.3 + 3.0)) * s * 0.8);
  shadeK *= 0.85 + 0.25 * s;
} else if (kind < 14.5) {
  // ---------------- fieldstone: irregular grey stones in rough courses
  float row = floor(P.y / 0.21), su = u / 0.42 + hash2(vec2(row, 3.0)) * 3.0;
  vec3 st = base * (0.76 + 0.42 * hash2(vec2(floor(su), row) + 11.0));
  float j = max(thin(gridD(P.y, 0.21), 0.014, ay), thin(gridD(su, 1.0) * 0.42, 0.014, au));
  albedo = mix(st, base * 0.5, j);
} else {
  // ---------------- painted stair: flat paint, faint scuffs. At night the paint shows by the real lights only: pools
  // from the louvered step lights in both cheek walls, and in the portal the lit soffit.
  albedo = base * (0.93 + 0.1 * vnoise(P.xz * 2.1 + P.y * 2.7));
  float dW = max(min(P.z - (${ba}), ${Ye} - P.z), 0.0);
  float fx = gridD(P.x - 141.9, 1.8);
  float pool = 0.1 + 0.8 * exp(-dW / 1.3) * (0.55 + 0.45 * exp(-fx * fx / 0.7));
  pool = mix(0.42, pool, smoothstep(${(Xt-.3).toFixed(2)}, ${(Xt+.8).toFixed(2)}, P.x)) * (0.55 + 0.45 * max(n.y, 0.0));
  emissive += albedo * pool * 0.6 * uNight;
}
emissive += glowC * glow * uNight;
`;var Wn={};Se(Wn,{build:()=>el,meta:()=>$s});var $s={key:"ece",name:"Van Leer (ECE)",osmIds:["w42706132","w42706131"],anchor:[12,-126],facts:["Completed 1961 for Electrical Engineering","Precast concrete screen-block south face","Brick drum: 1961 auditorium, the Hive makerspace since 2018","Roof antennas of W4AQL, the GT amateur radio club"]},et=0,L1=1,Oa=2,Xs=3,pa=4,Zs=5,Qs=6,Js=7,h1=8,En=9,ho=-11.8,qt=46.3,go=-174.15,ft=-118.35,jo=2.6,Pa=4.15,Da=[[-5.75,-2.75],[15.75,18.75],[37.25,40.25]],N1=[6.5,28],Me=5,wo=-9.3,mo=.3,je=-103.1,tl={x:-4.76,z:-93.21,r:12.5},ol=[[80,112,0],[160,230,0],[245,259,0],[277,318,0],[127,176,1]];async function el(w){let{THREE:j}=w,T=w.world.buildings.find(A=>A.id==="w42706132"),v=Math.round(w.heightAt(44.5,-146)*20)/20,s=Math.min(T?T.y0:v,v)-1.5,c=v+Pa,q=v+4*Pa,p=q+.3,P=v+3.2,d=v+9,o=A=>w.look.lin(A),a={screen:o("#DDD6C8"),pre:o("#E2DCCF"),soffit:o("#BDB6A8"),brick:o("#8C5A4C"),dbrick:o("#95604B"),gblock:o("#8C9894"),glass:o("#3E4F5C"),ring:o("#BDB9B0"),ringDark:o("#9E9A91"),coping:o("#CFCBC2"),rust:o("#B0452F"),steelD:o("#2E3134"),roof:o("#CFCDC6"),dome:o("#C4C1B8"),conc:o("#BDB8AE"),dish:o("#E8EAEA"),dishB:o("#D3D5D4"),mast:o("#8E9398"),canopy:o("#E6E6E2"),box:o("#C9C6BE"),pent:o("#B9B6AE"),hut:o("#D9D7D0"),conn:o("#3E4F5C"),sky:o("#2E2A2A"),gravel:o("#A39E94"),paving:o("#C9C5BC")},f=al(),n=(A,S=0,t=0,e=0)=>[A,S,t,e];f.wall(qt-jo,ft-jo,mo,ft-jo,s,P,a.gblock,n(Zs)),f.wall(qt-jo,go,qt-jo,ft-jo,s,P,a.glass,n(pa,1.6,9,0)),f.wall(mo,ft-jo,mo,ft,s,P,a.pre,n(et)),f.hrect(mo,qt+.18,ft-jo,ft+.18,P,!1,a.soffit,n(et)),f.hrect(qt-jo,qt+.18,go,ft-jo,P,!1,a.soffit,n(et)),f.box(mo,qt+.18,P,c+.25,ft,ft+.18,a.pre,n(et),"est"),f.box(qt,qt+.18,P,c+.25,go,ft,a.pre,n(et),"ent");let m=[...Da.flat(),...N1].filter(A=>A>mo+.5).map(A=>[A,ft-.3]);m.push([qt-.3,ft-.3],[qt-.3,go+.3]);for(let A=ft-Me;A>go+2;A-=6.35)m.push([qt-.3,A]);for(let[A,S]of m)f.box(A-.3,A+.3,s,P,S-.3,S+.3,a.pre,n(et),"nsew");f.wall(wo,ft,ho,ft,s,c,a.pre,n(et));let k=[ho,...N1,...Da.flat(),qt].sort((A,S)=>A-S);for(let A=0;A+1<k.length;A++){let S=k[A],t=k[A+1],e=Da.find(r=>r[0]===S);f.wall(t,ft,S,ft,c,p,e?a.pre:a.screen,e?n(Xs,S,t):n(L1))}for(let A of N1)f.box(A-.25,A+.25,c,p,ft,ft+.15,a.pre,n(et),"sewt");for(let A of Da.flat())f.box(A-.3,A+.3,c,p,ft,ft+.15,a.pre,n(et),"sewt");f.box(qt-.65,qt+.15,c,p,ft-.65,ft+.15,a.pre,n(et),"nsewt"),f.box(ho-.15,ho+.65,s,p,ft-.65,ft+.15,a.pre,n(et),"nsewt"),f.box(qt,qt+.15,c,p,ft-Me-.25,ft-Me+.25,a.pre,n(et),"enst"),f.box(ho-.15,ho,s,p,ft-Me-.25,ft-Me+.25,a.pre,n(et),"wnst");for(let[A,S]of Da)for(let t=1;t<=3;t++){let e=v+t*Pa,r=S<mo?Math.max(e+.33,d+.02):e+.33;if(!(r>e+3)){f.box(A-.15,S+.15,e+3.35,e+3.72,ft,ft+1,a.pre,n(et),"sewtb"),r===e+.33&&f.box(A+.3,S-.3,e+.33,e+.48,ft,ft+.55,a.pre,n(et),"sewtb");for(let i of[A,S])f.box(i-.1,i+.1,r,e+3.35,ft,ft+.6,a.pre,n(et),"sew")}}f.wall(qt,ft-Me,qt,ft,c,p,a.screen,n(L1)),f.wall(qt,go,qt,ft-Me,c,p,a.brick,n(Oa,4.62,ft-Me)),f.wall(ho,go,qt-jo,go,s,p,a.brick,n(Oa,4.62,ho)),f.wall(qt-jo,go,qt,go,P,p,a.brick,n(Oa,4.62,ho)),f.wall(ho,ft,ho,ft-Me,s,p,a.screen,n(L1)),f.wall(ho,ft-Me,ho,go,s,p,a.brick,n(Oa,9.24,ft-Me));let y=ho+.3,x=qt-.3,M=go+.3,I=ft-.3;f.hrect(y,x,M,I,q,!0,a.roof,n(h1)),f.box(y,x,q,p,M,I,a.conc,n(et),"NSEW"),f.hrect(ho,qt,go,M,p,!0,a.pre,n(et)),f.hrect(ho,qt,I,ft,p,!0,a.pre,n(et)),f.hrect(ho,y,M,I,p,!0,a.pre,n(et)),f.hrect(x,qt,M,I,p,!0,a.pre,n(et));let L=q+3.2,z=L+1.8,H=q+3,F=[[6.5,28,-171.7,-161,z],[-2.7,37.5,-171.7,-152.7,L],[18.5,36.5,-139,-131.5,H]],V=(A,S)=>{for(let[t,e,r,i,u]of F)if(A>t&&A<e&&S>r&&S<i)return u;return q};f.box(-2.7,37.5,q,L,-171.7,-152.7,a.brick,n(Oa,0,0,1),"nsew"),f.hrect(-2.7,37.5,-171.7,-152.7,L,!0,a.roof,n(h1)),f.box(6.5,28,L,z,-171.7,-161,a.pent,n(et),"nsewt"),f.box(18.5,36.5,q,H,-139,-131.5,a.pent,n(et),"nsewt"),f.box(-11,-5.4,q,q+2.4,-130,-125.6,a.hut,n(et),"nsewt"),f.box(-10.9,-5.5,q+2.4,q+2.9,-129.9,-125.7,a.steelD,n(et),"nsew");{let A=250*Math.PI/180,S=55*Math.PI/180,t=[Math.sin(A)*Math.cos(S),Math.sin(S),-Math.cos(A)*Math.cos(S)],e=16,r=-129,i=3.2,u=1.2,l=i*i/(4*u),b=[e,q+5.6,r],E=a0=>[b[0]+t[0]*a0,b[1]+t[1]*a0,b[2]+t[2]*a0];f.box(e-1.1,e+1.1,q,q+1.2,r-1.1,r+1.1,a.box,n(et),"nsewt"),f.beam([e,q+1.2,r],E(-.7),.7,4,a.mast,n(et)),f.beam(E(-.75),E(.05),1.1,8,a.dishB,n(et)),f.dish(b,t,i,u,20,4,a.dish,a.dishB,n(et));let Y=E(l);for(let a0 of f.rimPoints(b,t,i,u,3))f.beam(a0,Y,.07,4,a.dishB,n(et));f.beam(E(l-.35),E(l+.1),.4,4,a.dishB,n(et))}let l0=[8,-157],R=q+30.5;f.beam([l0[0],L,l0[1]],[l0[0],R,l0[1]],.22,3,a.mast,n(et)),Fn(f,l0[0],R-.5,l0[1],4.5,5,1.4,[45,135],a.mast);for(let A of[0,120,240]){let S=A*Math.PI/180,t=l0[0]+Math.sin(S)*14,e=l0[1]-Math.cos(S)*14;for(let r of[q+12,q+24])f.beam([l0[0],r,l0[1]],[t,V(t,e),e],.03,3,a.mast,n(et))}f.beam([18,q,-145],[18,q+15,-145],.22,4,a.mast,n(et)),Fn(f,18,q+14.7,-145,6,6,1.6,[30,120],a.mast);{let t=[42,44.8],e=[-134-1.4,-134+1.4],r=q+6.8,i=[r,r-.6,r-.3,r-.9],u=0;for(let l of t)for(let b of e)f.beam([l,q,b],[l,i[u++],b],.22,4,a.mast,n(et));for(let[l,b,E]of[[t[0],e[0],q+8.3],[t[1],e[0],q+7.8],[t[0],e[1],q+7.2],[t[1],e[1],q+6.6]])f.beam([l,r-1,b],[l,E,b],.45,6,a.mast,n(et));for(let l of[q+3.2,r-1])f.beam([t[0],l,e[0]],[t[1],l,e[0]],.12,4,a.mast,n(et)),f.beam([t[0],l,e[1]],[t[1],l,e[1]],.12,4,a.mast,n(et)),f.beam([t[0],l,e[0]],[t[0],l,e[1]],.12,4,a.mast,n(et)),f.beam([t[1],l,e[0]],[t[1],l,e[1]],.12,4,a.mast,n(et));f.beam([t[0],q+3.2,e[1]],[t[1],r-1,e[1]],.1,4,a.mast,n(et)),f.beam([t[1],q+3.2,e[1]],[t[0],r-1,e[1]],.1,4,a.mast,n(et)),f.beam([t[1],q+3.2,e[0]],[t[1],r-1,e[1]],.1,4,a.mast,n(et)),f.beam([t[1],q+3.2,e[1]],[t[1],r-1,e[0]],.1,4,a.mast,n(et)),f.beam([43.4,r-1,-134],[43.4,q+9.6,-134],.16,4,a.mast,n(et)),f.beam([43.4,q+9.3,-134-3.5],[43.4,q+9.3,-134+3.5],.07,4,a.mast,n(et));for(let l of[-134-3.2,-134,-134+3.2])f.beam([43.4-3.3,q+9,l],[43.4+3.3,q+9,l],.04,4,a.mast,n(et))}f.box(42,43.6,q,q+1.2,-171.3,-169.7,a.box,n(et),"nsewt"),f.beam([42.8,q+1.2,-170.5],[42.8,q+7,-170.5],.1,4,a.mast,n(et));let e0=v+7.2,b0=v+8;f.wall(mo-1,ft,mo-1,je,s,P,a.glass,n(pa,1.6,9,0)),f.hrect(mo-1,mo,ft,je,P,!1,a.soffit,n(et)),f.wall(mo,ft,mo,je,P,c,a.pre,n(et)),f.wall(mo,ft,mo,je,c,d,a.conn,n(En,2.4,e0-v,b0-v)),f.wall(wo,je,wo,ft,s,c,a.glass,n(pa,1.6,9,0)),f.wall(wo,je,wo,ft,c,d,a.conn,n(En,2.4,e0-v,b0-v)),f.hrect(wo,mo,ft,je,d,!0,a.roof,n(h1));let w0=w.heightAt(wo-1.5,-111.6),P0=Math.min(Math.max(w0+2.8,v+3.4),e0-.2);f.wall(wo-.03,-108.6,wo-.03,-114.6,w0-.3,P0-.35,a.glass,n(pa,1.5,9,2)),f.box(wo-3.2,wo,P0-.3,P0,-116.6,-106.6,a.canopy,n(et),"wnstb");for(let A of[-116.3,-106.9])f.box(wo-3.1,wo-2.94,s,P0-.3,A-.08,A+.08,a.canopy,n(et),"nsew");let{x:A0,z:p0,r:S0}=tl,L0=v+3.7,V0=v+4.9,B0=v+11.3,O0=v+11.7,Z0=v+10.9,bt=Math.PI*2,pt=48,E0=bt*(S0-1.3)/Math.round(bt*(S0-1.3)/1.7);f.cyl(A0,p0,S0-1.3,0,bt,s,L0,pt,a.glass,n(pa,E0,9,1)),f.ann(A0,p0,S0-1.3,S0+.25,0,bt,L0,pt,!1,a.ringDark,n(et)),f.cyl(A0,p0,S0+.25,0,bt,L0,V0,pt,a.ring,n(et)),f.ann(A0,p0,S0,S0+.25,0,bt,V0,pt,!0,a.ring,n(et)),f.cyl(A0,p0,S0,0,bt,V0,B0,pt,a.dbrick,n(Js)),f.cyl(A0,p0,S0+.15,0,bt,B0,O0,pt,a.coping,n(et)),f.ann(A0,p0,S0,S0+.15,0,bt,B0,pt,!1,a.ringDark,n(et)),f.ann(A0,p0,S0-.35,S0+.15,0,bt,O0,pt,!0,a.coping,n(et)),f.cyl(A0,p0,S0-.35,0,bt,Z0,O0,pt,a.conc,n(et),!0),f.dome(A0,p0,S0-.35,Z0,v+12.6,pt,4,a.dome,n(h1));let $0=bt*S0/Math.round(bt*S0/.45);for(let[A,S,t]of ol){let e=(A-90)*Math.PI/180,r=(S-90)*Math.PI/180,i=t?v+7.6:v+4.95,u=t?v+10.55:v+7.45,l=Math.max(2,Math.ceil((S-A)/5));f.cyl(A0,p0,S0+.16,e,r,i,u,l,a.rust,n(Qs,$0,i-v,u-v)),f.ann(A0,p0,S0,S0+.22,e,r,u,l,!0,a.steelD,n(et)),f.ann(A0,p0,S0,S0+.22,e,r,i,l,!1,a.steelD,n(et)),f.radial(A0,p0,e,S0,S0+.22,i,u,-1,a.steelD,n(et)),f.radial(A0,p0,r,S0,S0+.22,i,u,1,a.steelD,n(et))}let tt=S0+3.3,I0=S0+3.7,n0=v+4,h0=[220,238],C0=v+6.8,d0=(A,S,t,e,r)=>{let i=(A-90)*Math.PI/180,u=(S-90)*Math.PI/180;f.cyl(A0,p0,I0,i,u,t,e,r,a.conc,n(et)),f.cyl(A0,p0,tt,i,u,t,e,r,a.conc,n(et),!0),f.ann(A0,p0,tt,I0,i,u,e,r,!0,a.conc,n(et)),f.radial(A0,p0,i,tt,I0,t,e,-1,a.conc,n(et)),f.radial(A0,p0,u,tt,I0,t,e,1,a.conc,n(et))};d0(205,238,s,n0,8),d0(h0[0],h0[1],n0,C0,3);let z0=A=>[A[0],A[1],A[1],A[0]].map((S,t)=>{let e=S*Math.PI/180,r=t>=2?I0+.1:tt;return[A0+Math.sin(e)*r,p0-Math.cos(e)*r]}),K0=[[205,216],[216,227],[227,238]].map(z0),Y0=z0(h0),rt=w.heightAt(8,-177.4),U0=Math.max(v+2*Pa,rt+3),t0=U0+4;f.box(-5.3,21.67,U0,t0,-180.7,go,a.sky,n(et),"newtb"),f.wall(-5.33,go-.3,-5.33,-180.4,U0+1.1,t0-.55,a.glass,n(pa,2,.8,2)),f.wall(21.73,-180.4,21.73,go-.3,U0+1.1,t0-.55,a.glass,n(pa,2,.8,2));let K=(A,S,t,e,r)=>{for(let i=A;i<S;i+=2)for(let u=t;u<e;u+=2){let l=Math.min(i+2,S),b=Math.min(u+2,e);f.poly([[i,u],[l,u],[l,b],[i,b]].map(([E,Y])=>[E,w.heightAt(E,Y)+.08,Y]),[0,1,0],r,n(et))}};K(13,57,-111,-101,a.gravel),K(.5,13,-118,-86,a.paving);let h=w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:nl,fragmentMain:sl,uniforms:{uY0:{value:v},uFF:{value:Pa},uDrum:{value:new j.Vector3(A0,p0,S0)},uCream:{value:w.look.linV("#DDD6C8")},uHole:{value:w.look.linV("#363531")},uMortar:{value:w.look.linV("#C9C2B4")},uGlassLo:{value:w.look.linV("#222C33")},uGlassHi:{value:w.look.linV("#6C808C")},uFrameW:{value:w.look.linV("#E4E2DC")},uFrameD:{value:w.look.linV("#2A2D30")},uSteel:{value:w.look.linV("#2E3134")}}}),g=new j.Mesh(f.build(j),h);g.matrixAutoUpdate=!1,g.name="ece";let G=new j.Group;G.add(g),w.castShadow(G);let W=w.collide,O=s-1,B=A=>new Float32Array(A),C=(A,S,t,e)=>B([A,t,S,t,S,e,A,e]);W.addPolygon(C(ho-.15,qt+.18,go,ft+.18),{top:p,bottom:P,id:"ece:upper"}),W.addPolygon(B([ho,ft,mo,ft,mo,ft-jo,qt-jo,ft-jo,qt-jo,go,ho,go]),{top:p,bottom:O,id:"ece:core"});for(let[A,S]of m)W.addBox(A,S,.3,.3,0,{top:P,bottom:O,id:"ece:col",walkable:!1});for(let[A,S]of Da)W.addPolygon(C(A-.1,S+.1,ft,ft+1),{top:v+3*Pa+3.72,bottom:Math.max(c+.33,S<mo?d:0),id:"ece:stack"});W.addPolygon(C(wo,mo,ft,je),{top:d,bottom:P,id:"ece:connector"}),W.addPolygon(C(wo,mo-1,ft,je),{top:d,bottom:O,id:"ece:connector"}),W.addPolygon(C(wo-3.2,wo,-116.6,-106.6),{top:P0,bottom:P0-.3,id:"ece:canopy"});for(let A of[-116.3,-106.9])W.addBox(wo-3.02,A,.08,.08,0,{top:P0-.3,bottom:O,id:"ece:post",walkable:!1});W.addCircle(A0,p0,S0+.25,{top:O0,bottom:L0,id:"ece:drum"},32),W.addCircle(A0,p0,S0-1.3,{top:O0,bottom:O,id:"ece:drum"},32);for(let A of K0)W.addPolygon(B(A.flat()),{top:n0,bottom:O,id:"ece:wing"});W.addPolygon(B(Y0.flat()),{top:C0,bottom:O,id:"ece:wing"});for(let[A,S,t,e,r]of F)W.addPolygon(C(A,S,t,e),{top:r,bottom:q-.5,id:"ece:roof"});return W.addPolygon(C(-11,-5.4,-130,-125.6),{top:q+2.9,bottom:q-.5,id:"ece:roof",walkable:!1}),W.addPolygon(C(42,43.6,-171.3,-169.7),{top:q+1.2,bottom:q-.5,id:"ece:roof"}),W.addCircle(16,-129,1.6,{top:q+5.2,bottom:q-.5,id:"ece:dish",walkable:!1},8),W.addCircle(14.6,-129.5,3.3,{top:q+8.5,bottom:q+4.6,id:"ece:dish",walkable:!1},10),W.addPolygon(C(-5.3,21.7,-180.7,go),{top:t0,bottom:U0,id:"ece:skywalk"}),W.addBox(43.4,-134,1.55,1.55,0,{top:q+9.6,bottom:q-.5,id:"ece:frame",walkable:!1}),W.addCircle(l0[0],l0[1],.4,{top:R,bottom:L-.5,id:"ece:mast",walkable:!1},6),W.addCircle(18,-145,.2,{top:q+15,bottom:q-.5,id:"ece:mast",walkable:!1},6),W.addCircle(42.8,-170.5,.15,{top:q+7,bottom:q-.5,id:"ece:mast",walkable:!1},6),w.treeless.push(C(ho-.5,qt+.6,ft,ft+1.4),C(wo-3.8,wo,-117.2,-106),...K0.map(A=>B(A.flat())),C(13,57,-111,-101),C(.5,13,-118,-86)),G}function Fn(w,j,T,v,s,c,q,p,P){for(let d of p){let o=d*Math.PI/180,a=Math.sin(o),f=-Math.cos(o);w.beam([j-a*s/2,T,v-f*s/2],[j+a*s/2,T,v+f*s/2],.08,4,P,[et,0,0,0]);for(let n=0;n<c;n++){let m=-s/2+.2+(s-.4)*n/(c-1),k=j+a*m,y=v+f*m,x=q*(n===0?.6:.5);w.beam([k+f*x,T,y-a*x],[k-f*x,T,y+a*x],.06,4,P,[et,0,0,0])}}}function al(){let w=[],j=[],T=[],v=[],s=[],c=0,q=(n,m,k,y,x,M,I,L)=>(w.push(n,m,k),j.push(y,x,M),T.push(I.r,I.g,I.b),v.push(L[0],L[1],L[2],L[3]),c++),p=(n,m,k,y,x,M)=>{let I=w[n*3],L=w[n*3+1],z=w[n*3+2],H=w[m*3]-I,F=w[m*3+1]-L,V=w[m*3+2]-z,l0=w[k*3]-I,R=w[k*3+1]-L,e0=w[k*3+2]-z;(F*e0-V*R)*y+(V*l0-H*e0)*x+(H*R-F*l0)*M<0?s.push(n,k,m):s.push(n,m,k)},P=n=>{let m=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/m,n[1]/m,n[2]/m]},d=(n,m)=>[n[1]*m[2]-n[2]*m[1],n[2]*m[0]-n[0]*m[2],n[0]*m[1]-n[1]*m[0]],o=n=>{let m=P(d(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0]));return[m,d(n,m)]};function a(n,m,k,y,x){let M=c,I=n[0].length;n.forEach((z,H)=>z.forEach((F,V)=>{let l0=m[H][V];q(F[0],F[1],F[2],l0[0],l0[1],l0[2],k,y)}));let L=x?I:I-1;for(let z=0;z+1<n.length;z++)for(let H=0;H<L;H++){let F=M+z*I+H,V=M+z*I+(H+1)%I,l0=M+(z+1)*I+H,R=M+(z+1)*I+(H+1)%I,e0=m[z][H];p(F,V,R,e0[0],e0[1],e0[2]),p(F,R,l0,e0[0],e0[1],e0[2])}}let f={poly(n,m,k,y){let x=0,M=0,I=0;for(let H=0;H<n.length;H++){let F=n[H],V=n[(H+1)%n.length];x+=(F[1]-V[1])*(F[2]+V[2]),M+=(F[2]-V[2])*(F[0]+V[0]),I+=(F[0]-V[0])*(F[1]+V[1])}let L=P([x,M,I]);L[0]*m[0]+L[1]*m[1]+L[2]*m[2]<0&&(L=[-L[0],-L[1],-L[2]]);let z=c;for(let H of n)q(H[0],H[1],H[2],L[0],L[1],L[2],k,y);for(let H=1;H<n.length-1;H++)p(z,z+H,z+H+1,L[0],L[1],L[2])},wall(n,m,k,y,x,M,I,L){f.poly([[n,x,m],[k,x,y],[k,M,y],[n,M,m]],[y-m,0,n-k],I,L)},hrect(n,m,k,y,x,M,I,L){f.poly([[n,x,k],[m,x,k],[m,x,y],[n,x,y]],[0,M?1:-1,0],I,L)},box(n,m,k,y,x,M,I,L,z="nsewtb"){z.includes("n")&&f.wall(n,x,m,x,k,y,I,L),z.includes("s")&&f.wall(m,M,n,M,k,y,I,L),z.includes("e")&&f.wall(m,x,m,M,k,y,I,L),z.includes("w")&&f.wall(n,M,n,x,k,y,I,L),z.includes("N")&&f.wall(m,x,n,x,k,y,I,L),z.includes("S")&&f.wall(n,M,m,M,k,y,I,L),z.includes("E")&&f.wall(m,M,m,x,k,y,I,L),z.includes("W")&&f.wall(n,x,n,M,k,y,I,L),z.includes("t")&&f.hrect(n,m,x,M,y,!0,I,L),z.includes("b")&&f.hrect(n,m,x,M,k,!1,I,L)},prismXZ(n,m,k,y,x){let M=n.length,I=0;for(let L=0;L<M;L++){let z=n[L],H=n[(L+1)%M];I+=z[0]*H[1]-H[0]*z[1]}for(let L=0;L<M;L++){let z=n[L],H=n[(L+1)%M];I>0?f.wall(z[0],z[1],H[0],H[1],m,k,y,x):f.wall(H[0],H[1],z[0],z[1],m,k,y,x)}f.poly(n.map(([L,z])=>[L,k,z]),[0,1,0],y,x)},cyl(n,m,k,y,x,M,I,L,z,H,F=!1){let V=x-y>=Math.PI*2-1e-6,l0=V?L:L+1,R=F?-1:1,e0=w0=>Array.from({length:l0},(P0,A0)=>{let p0=y+(x-y)*A0/L;return[n+Math.cos(p0)*k,w0,m+Math.sin(p0)*k]}),b0=Array.from({length:l0},(w0,P0)=>{let A0=y+(x-y)*P0/L;return[R*Math.cos(A0),0,R*Math.sin(A0)]});a([e0(M),e0(I)],[b0,b0],z,H,V)},ann(n,m,k,y,x,M,I,L,z,H,F){let V=M-x>=Math.PI*2-1e-6,l0=V?L:L+1,R=z?1:-1,e0=w0=>Array.from({length:l0},(P0,A0)=>{let p0=x+(M-x)*A0/L;return[n+Math.cos(p0)*w0,I,m+Math.sin(p0)*w0]}),b0=Array.from({length:l0},()=>[0,R,0]);a([e0(k),e0(y)],[b0,b0],H,F,V)},radial(n,m,k,y,x,M,I,L,z,H){let F=Math.cos(k),V=Math.sin(k);f.poly([[n+F*y,M,m+V*y],[n+F*x,M,m+V*x],[n+F*x,I,m+V*x],[n+F*y,I,m+V*y]],[-V*L,0,F*L],z,H)},dome(n,m,k,y,x,M,I,L,z){let H=x-y,F=(k*k+H*H)/(2*H),V=x-F,l0=Math.asin(Math.min(1,k/F)),R=[],e0=[];for(let b0=0;b0<=I;b0++){let w0=l0*(1-b0/I),P0=[],A0=[];for(let p0=0;p0<M;p0++){let S0=p0/M*Math.PI*2,L0=[Math.sin(w0)*Math.cos(S0),Math.cos(w0),Math.sin(w0)*Math.sin(S0)];P0.push([n+L0[0]*F,V+L0[1]*F,m+L0[2]*F]),A0.push(L0)}R.push(P0),e0.push(A0)}a(R,e0,L,z,!0)},dish(n,m,k,y,x,M,I,L,z){let H=k*k/(4*y),[F,V]=o(m),l0=[],R=[],e0=[];for(let b0=0;b0<=M;b0++){let w0=Math.max(.05,k*b0/M),P0=w0*w0/(4*H),A0=[],p0=[],S0=[];for(let L0=0;L0<x;L0++){let V0=L0/x*Math.PI*2,B0=[F[0]*Math.cos(V0)+V[0]*Math.sin(V0),F[1]*Math.cos(V0)+V[1]*Math.sin(V0),F[2]*Math.cos(V0)+V[2]*Math.sin(V0)];A0.push([n[0]+m[0]*P0+B0[0]*w0,n[1]+m[1]*P0+B0[1]*w0,n[2]+m[2]*P0+B0[2]*w0]);let O0=P([m[0]-B0[0]*w0/(2*H),m[1]-B0[1]*w0/(2*H),m[2]-B0[2]*w0/(2*H)]);p0.push(O0),S0.push([-O0[0],-O0[1],-O0[2]])}l0.push(A0),R.push(p0),e0.push(S0)}a(l0,R,I,z,!0),a(l0,e0,L,z,!0)},rimPoints(n,m,k,y,x){let M=k*k/(4*y),[I,L]=o(m),z=k*k/(4*M),H=[];for(let F=0;F<x;F++){let V=F/x*Math.PI*2+.5;H.push([0,1,2].map(l0=>n[l0]+m[l0]*z+(I[l0]*Math.cos(V)+L[l0]*Math.sin(V))*k))}return H},beam(n,m,k,y,x,M){let I=P([m[0]-n[0],m[1]-n[1],m[2]-n[2]]),[L,z]=o(I),H=k/2/Math.cos(Math.PI/y),F=Array.from({length:y},(V,l0)=>{let R=(l0+.5)/y*Math.PI*2;return[0,1,2].map(e0=>(L[e0]*Math.cos(R)+z[e0]*Math.sin(R))*H)});for(let V=0;V<y;V++){let l0=F[V],R=F[(V+1)%y];f.poly([[n[0]+l0[0],n[1]+l0[1],n[2]+l0[2]],[n[0]+R[0],n[1]+R[1],n[2]+R[2]],[m[0]+R[0],m[1]+R[1],m[2]+R[2]],[m[0]+l0[0],m[1]+l0[1],m[2]+l0[2]]],[l0[0]+R[0],l0[1]+R[1],l0[2]+R[2]],x,M)}},build(n){let m=new n.BufferGeometry;return m.setAttribute("position",new n.Float32BufferAttribute(w,3)),m.setAttribute("normal",new n.Float32BufferAttribute(j,3)),m.setAttribute("color",new n.Float32BufferAttribute(T,3)),m.setAttribute("aK",new n.Float32BufferAttribute(v,4)),m.setIndex(c>65535?new n.Uint32BufferAttribute(s,1):new n.Uint16BufferAttribute(s,1)),m.computeBoundingSphere(),m}};return f}var nl=`
varying vec4 vK;
uniform float uY0, uFF;
uniform vec3 uDrum, uCream, uHole, uMortar, uGlassLo, uGlassHi, uFrameW, uFrameD, uSteel;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
vec3 glassTone(float t, float h) { return mix(uGlassLo, uGlassHi, 0.15 + 0.5 * t * t) * (0.85 + 0.3 * h) + uHorizon * 0.05; }
// Brick: 67.7 mm courses, 203 mm bricks, running bond; the average colour once courses are sub-pixel.
vec3 brickC(vec3 base, float u, float v, float au, float av) {
  float c = v / 0.0677, row = floor(c);
  float bu = u / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(av / 0.0677, 1e-4) - 0.2, 0.0, 1.0);
  vec3 br = base * (0.92 + 0.12 * vnoise(vec2(u, v) * 0.35));
  vec3 brD = br * (0.86 + 0.24 * hash2(vec2(floor(bu), row)));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.006, av), thin(gridD(bu, 1.0) * 0.203, 0.006, au));
  return mix(mix(br, uMortar, 0.06), mix(brD, uMortar, joint), fineB);
}
// Floor lines (half-height hw) at L3 and L4: the slab edge sits back in shadow behind the screen, a lit lip under
// it (C7, C8 close-ups read them as dark grey lines); the weathered coping at the parapet top.
vec3 floorBands(vec3 c, float v, float av, float hw) {
  float k = floor(v / uFF + 0.5), dk = v - k * uFF, on = step(1.5, k) * step(k, 3.5);
  c = mix(c, uCream * 0.5, inside(dk, -hw, hw, av) * on);
  c = mix(c, uCream * 0.95, thin(abs(dk + hw + 0.02), 0.02, av) * on);
  return mix(c, uCream * 0.62, inside(v, 4.0 * uFF + 0.14, 99.0, av));
}
`,sl=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
vec2 dq = P.xz - uDrum.xy;
float ang = atan(dq.y, dq.x);
float cu = ang * uDrum.z;
float acu = max(min(fwidth(cu), fwidth(atan(-dq.y, -dq.x) * uDrum.z)), 1e-4);   // seam-free derivative
bool curved = (kind > 5.5 && kind < 7.5) || (kind > 3.5 && kind < 4.5 && abs(vK.w - 1.0) < 0.5);
float uf = abs(n.x) > abs(n.z) ? P.z : P.x;
float u = curved ? cu : uf;
float au = curved ? acu : max(fwidth(uf), 1e-4);
float v = P.y - uY0;
float av = max(fwidth(v), 1e-4);
float fi = floor(v / uFF), fy = v - fi * uFF;
vec3 base = vColor;
float glow = 0.0;
vec3 glowC = vec3(1.0, 0.74, 0.46);
if (kind < 0.5) {
  // ---------------- plain: precast, concrete, steel, the dish
  albedo = base * (0.95 + 0.08 * vnoise(P.xz * 0.7 + P.y * 0.5));
} else if (kind < 1.5) {
  // ---------------- breeze-block screen (C7, C8 close-ups): openings ~0.36 x 0.38 m on a 0.43 m, 9-per-floor
  // module with thin ribs; two opposite corners of each opening are swept round, so the ribs read as pinwheels. The
  // blocks are ~0.1 m deep: seen obliquely their inner faces fill part of each opening. Windows behind.
  vec2 msz = vec2(0.43, uFF / 9.0), hs = vec2(0.18, 0.19);
  vec2 q = vec2(u, v) / msz;
  vec2 f = (fract(q) - 0.5) * msz;
  float aq = max(au, av);
  vec3 vd = normalize(uCamPos - P);
  vec3 tg = abs(n.x) > abs(n.z) ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  vec2 sh = 0.1 * vec2(dot(vd, tg), vd.y) / max(dot(vd, n), 0.2);   // the back edge's shift across the opening
  vec2 g = f - sh;
  float r0 = f.x * f.y < 0.0 ? 0.13 : 0.03, r1 = g.x * g.y < 0.0 ? 0.13 : 0.03;
  vec2 d0 = abs(f) - hs + r0, d1 = abs(g) - hs + r1;
  float sdF = length(max(d0, 0.0)) + min(max(d0.x, d0.y), 0.0) - r0;
  float sdB = length(max(d1, 0.0)) + min(max(d1.x, d1.y), 0.0) - r1;
  float fine = 1.0 - smoothstep(0.05, 0.1, aq);
  // Seen obliquely the columns blur before the rows: fade each axis to its own mean so rows survive as stripes.
  float fx = 1.0 - smoothstep(0.1, 0.21, au), fyy = 1.0 - smoothstep(0.08, 0.16, av);
  vec2 avg = 2.0 * hs / msz, ovl = max(1.0 - abs(sh) / (2.0 * hs), 0.0);
  float ix = inside(abs(f.x), -1.0, hs.x, au), iy = inside(abs(f.y), -1.0, hs.y, av);
  float oF = mix(avg.x, ix, fx) * mix(avg.y, iy, fyy);
  float oB = mix(avg.x * ovl.x, ix * inside(abs(g.x), -1.0, hs.x, au), fx) * mix(avg.y * ovl.y, iy * inside(abs(g.y), -1.0, hs.y, av), fyy);
  float inF = 1.0 - smoothstep(-aq, aq, sdF);
  float open = mix(oF * 0.95, inF, fine), thru = min(mix(oB * 0.95, inF * (1.0 - smoothstep(-aq, aq, sdB)), fine), open);
  vec3 cream = base * (0.93 + 0.1 * vnoise(q * 0.37));
  float wz = inside(fy, 0.9, 3.45, av) * step(0.5, fi);
  vec3 dark = mix(uHole, uGlassLo * 0.8 + uHorizon * 0.04, 0.5 * wz);
  float wy = abs(sh.y) / (abs(sh.x) + abs(sh.y) + 1e-3);
  vec3 face = cream * mix(0.28, sh.y > 0.0 ? 0.62 : 0.3, wy);     // block sides inside the holes; sills lit, heads shaded
  albedo = cream * (1.0 - open) + face * (open - thru) + dark * thru;
  float lit = step(hash2b(vec2(floor(u / 3.1), fi) * 1.37 + 11.0), 0.42) * step(fi, 3.5);
  glow = wz * lit * thru * 0.6;
  albedo = floorBands(albedo, v, av, 0.09);
} else if (kind < 2.5) {
  // ---------------- brick with tall slit windows on floors 2-4 (vK.y spacing, 0 = none; vK.z phase; vK.w 1 = no bands)
  albedo = brickC(base * mix(0.84, 1.08, smoothstep(0.0, 17.0, v)), u, v, au, av);
  if (vK.y > 0.5) {
    // slits staggered by half a bay on alternate floors (C8)
    float s = vK.y, ph = u - vK.z + 0.5 * s * mod(fi, 2.0), px = mod(ph, s) - 0.5 * s;
    float rowOk = step(0.5, fi) * step(fi, 3.5);
    // thin() keeps sub-pixel slits as faint coverage-weighted lines, as they read in C8.
    float fineS = smoothstep(1.2, 3.0, 0.34 / au);
    float frame = thin(abs(px), 0.12, au) * inside(fy, 0.49, 3.91, av) * rowOk;
    float win = thin(abs(px), 0.07, au) * inside(fy, 0.55, 3.85, av) * rowOk;
    vec2 cell = vec2(floor(ph / s), fi);
    vec3 g = mix(glassTone(clamp((fy - 0.55) / 3.3, 0.0, 1.0), hash2(cell + 3.0)), uFrameW * 0.8, 0.5 * (1.0 - fineS));
    albedo = mix(albedo, uFrameW, frame);
    albedo = mix(albedo, g, win);
    float lit = step(hash2b(cell * 1.37 + 11.0), 0.5) * (0.55 + 0.35 * hash2(cell + 23.0));
    glow = win * lit + 0.02 * rowOk;
  }
  if (vK.w < 0.5) {                                              // brick floor lines: thin dark joints (C8)
    float k = floor(v / uFF + 0.5), on = step(1.5, k) * step(k, 3.5);
    albedo = mix(albedo, uSteel * 1.6, thin(abs(v - k * uFF), 0.05, av) * on);
    albedo = mix(albedo, uCream * 0.85, inside(v, 4.0 * uFF + 0.14, 99.0, av));
  }
} else if (kind < 3.5) {
  // ---------------- window-box bay: precast with one framed window per floor between x vK.y and vK.z (C8)
  albedo = base * (0.94 + 0.08 * vnoise(vec2(u, v) * 0.6));
  float rowOk = step(0.5, fi) * step(fi, 3.5);
  float px = u - 0.5 * (vK.y + vK.z), hw = 0.5 * (vK.z - vK.y) - 0.34;
  float win = inside(abs(px), -1.0, hw, au) * inside(fy, 0.55, 3.27, av) * rowOk;
  float frame = inside(abs(px), -1.0, hw + 0.04, au) * inside(fy, 0.51, 3.31, av) * rowOk - win;
  float mull = max(thin(abs(px), 0.035, au), max(thin(abs(fy - 1.45), 0.03, av), thin(abs(fy - 2.4), 0.03, av))) * win;
  vec2 cell = vec2(floor(vK.y), fi);
  vec3 g = glassTone(clamp((fy - 0.55) / 2.7, 0.0, 1.0), hash2(cell + 3.0));
  albedo = mix(albedo, uFrameW, clamp(frame, 0.0, 1.0));
  albedo = mix(albedo, mix(g, uFrameW, mull), win);
  glow = win * (1.0 - mull) * step(hash2b(cell * 1.37 + 5.0), 0.62) * 0.75;
  albedo = floorBands(albedo, v, av, 0.09);
} else if (kind < 4.5) {
  // ---------------- glazing: mullions every vK.y, transoms every vK.z; vK.w 0 plain, 1 drum base, 2 doors
  float st = floor(vK.w + 0.5);
  float ms = max(vK.y, 0.3), ts = max(vK.z, 0.3);
  float mul = thin(gridD(u, ms), st == 1.0 ? 0.07 : 0.045, au);
  float tr = thin(gridD(v, ts), 0.05, av);
  float fy2 = fract(v / ts);
  vec2 cell = vec2(floor(u / ms), floor(v / ts));
  vec3 g = glassTone(fy2, hash2(cell + 5.0));
  float solid = st == 1.0 ? step(hash2(cell + 41.0), 0.45) : 0.0;    // charcoal panels between the drum's windows
  g = mix(g, vec3(0.06, 0.065, 0.07), solid);
  vec3 fr = st == 1.0 ? uFrameD : st == 2.0 ? uFrameD * 1.5 : uFrameW * 0.8;
  albedo = mix(g, fr, max(mul, tr));
  float lit = st == 2.0 ? 1.0 : step(hash2b(cell * 1.37 + 11.0), 0.7);
  glow = (1.0 - max(mul, tr)) * (1.0 - solid) * lit * (0.5 + 0.3 * hash2(cell + 23.0));
} else if (kind < 5.5) {
  // ---------------- glass-block wall: 200 mm clear wavy blocks with scattered 2 x 2 colour groups (N6)
  vec2 q = vec2(u, v) / 0.2;
  vec2 cell = floor(q), f = fract(q);
  float aq = max(au, av) / 0.2;
  float fine = 1.0 - smoothstep(0.25, 0.5, aq);
  float h = hash2(floor(q / 2.0) + vec2(17.0, 3.0));
  vec3 acc = h < 0.035 ? vec3(0.75, 0.15, 0.03) : h < 0.06 ? vec3(0.78, 0.52, 0.06) : h < 0.085 ? vec3(0.06, 0.38, 0.38) : h < 0.1 ? vec3(0.5, 0.06, 0.05) : vec3(-1.0);
  float isAcc = step(0.0, acc.x);
  vec3 clear = base * (0.58 + 0.3 * hash2(cell + 9.0)) * (0.9 + 0.2 * vnoise(q * 1.3));
  vec3 cc = mix(clear, acc, isAcc);
  float mort = max(thin(min(f.x, 1.0 - f.x), 0.06, aq), thin(min(f.y, 1.0 - f.y), 0.06, aq));
  cc = mix(cc, uMortar * 0.55, mort);
  albedo = mix(base * 0.68 + vec3(0.62, 0.3, 0.1) * 0.08, cc, fine);
  shadeK *= 0.85;
  glow = 0.42;
  glowC = mix(vec3(1.0, 0.8, 0.55), acc * 1.4, isAcc * fine);
  // dark glazed door bays between the glass-block panels (C8)
  float bay = floor(u / 3.2), dg = step(hash2(vec2(bay, 41.0)), 0.4) * step(v, 3.0);
  albedo = mix(albedo, glassTone(clamp(v / 3.0, 0.0, 1.0), hash2(vec2(bay, 5.0))), dg);
  glowC = mix(glowC, vec3(1.0, 0.8, 0.55), dg);
} else if (kind < 6.5) {
  // ---------------- drum fin band: rust fins every vK.y over glass, band from vK.z to vK.w (B2, C7)
  float s = vK.y;
  float pd = gridD(u, s);
  float side = 1.0 - abs(dot(normalize(uCamPos - P), n));
  float fw = s * (0.3 + 0.45 * side);                            // fins overlap when seen obliquely
  float fin = 1.0 - smoothstep(fw - au, fw + au, pd);
  float fineF = smoothstep(1.2, 3.0, s / au);
  float cover = clamp(2.0 * fw / s, 0.0, 1.0);
  vec3 rust = base * (0.86 + 0.2 * hash2(vec2(floor(u / s + 0.5), 7.0))) * (0.9 + 0.1 * smoothstep(0.0, fw, pd));
  vec3 behind = base * 0.3 + uGlassLo * 0.3;
  float fr = 1.0 - inside(v, vK.z + 0.12, vK.w - 0.12, av);
  albedo = mix(mix(behind, base * 0.93, cover), mix(behind, rust, fin), fineF);
  albedo = mix(albedo, uSteel, fr);
  float gl = mix(1.0 - cover, 1.0 - fin, fineF);
  glow = (1.0 - fr) * (gl * 0.95 + (1.0 - gl) * 0.22);
  glowC = vec3(1.0, 0.6, 0.3);
} else if (kind < 7.5) {
  // ---------------- drum brick with dark steel joint strips every 24 degrees (B2)
  albedo = brickC(base * mix(0.9, 1.06, smoothstep(4.0, 12.0, v)), u, v, au, av);
  albedo = mix(albedo, uSteel, thin(gridD(ang + 0.05, 6.2831853 / 15.0) * uDrum.z, 0.06, au));
} else if (kind < 8.5) {
  // ---------------- roof membrane and the drum's dome
  albedo = base * (0.86 + 0.18 * fbm3(P.xz * 0.13));
  albedo *= 1.0 - 0.06 * thin(gridD(P.x, 1.83), 0.03, max(fwidth(P.x), 1e-4));
} else {
  // ---------------- connector upper floor: vision glass, cream clerestory from vK.z, dark band from vK.w (C7, C12)
  float mul = thin(gridD(u, vK.y), 0.06, au);
  float cl = inside(v, vK.z, vK.w, av), dk = inside(v, vK.w, 99.0, av);
  vec2 cell = vec2(floor(u / vK.y), 0.0);
  vec3 g = glassTone(clamp((v - uFF) / (vK.z - uFF), 0.0, 1.0), hash2(cell + 5.0));
  g = mix(g, uCream * 0.9, cl);
  albedo = mix(g, uFrameW * 0.9, mul * (1.0 - dk));
  albedo = mix(albedo, uSteel * 1.25, dk);
  albedo = mix(albedo, uCream, thin(abs(v - vK.z), 0.05, av) * (1.0 - dk));
  float lit = step(hash2b(cell * 1.37 + 3.0), 0.75);
  glow = (1.0 - mul) * (1.0 - dk) * lit * mix(0.7, 0.35, cl);
}
emissive += glowC * glow * uNight;
`;var Hn={};Se(Hn,{build:()=>dl,meta:()=>ll});var ll={key:"bobby_dodd",name:"Bobby Dodd Stadium",osmIds:["w42706712","w245699027","w42706714"],anchor:[414,239],facts:["Opened 1913: the oldest on-campus stadium in major college football","Capacity 51,913; record crowd 60,316 against Georgia in 1973","The field sits about 9 m below North Avenue","Named for coach Bobby Dodd in 1988; the field was Grant Field until it became Hyundai Field in 2023"]},M0=0,Gt=1,oe=2,il=3,rl=4,ut=5,cl=6,Gn=7,fl=8,Tn=9,d1=10,lo=11,Ua=12,ul=13,Ya=14,Kn=15,fo=[0,1,0],m1=[0,-1,0],Sa=[[0,0],[0,0],[1,0],[1,0]],yo=-4.72,pe=413.95,We=238.85,Ln=448,Nn=180,Rn=297.6,Mo=158,hl=114.8,ta=436.8,Ge=15.4,ee='"Helvetica Neue", Helvetica, Arial, sans-serif',b1='Rockwell, "Roboto Slab", "Clarendon", Georgia, serif',In='"Times New Roman", Times, Georgia, serif',va=w=>w>=134.7?369.6+(w-173)*(38.1/38.3):w>=124.6?331.5+(134.7-w)*(10.3/10.1):341.8+(124.6-w)*(26/10.7);async function dl(w){let{THREE:j}=w,T=w.heightAt,v=h=>w.look.lin(h),s={alu:v("#C9CCCC"),gold:v("#BFA96B"),conc:v("#B8B6AF"),concL:v("#CDCBC4"),concD:v("#9C9B95"),fwall:v("#966657"),brick:v("#A0533A"),brickD:v("#8E4632"),stone:v("#D2CFC3"),stoneL:v("#E4E1D8"),white:v("#E4E6E6"),whiteW:v("#ECECE8"),navy:v("#2F3D55"),under:v("#C9CBCB"),cream:v("#D4C9AE"),glass:v("#2A3340"),frame:v("#1C1F24"),fbrick:v("#82443A"),fstone:v("#D9CDB4"),fframe:v("#2B2E30"),soffit:v("#C08A55"),post:v("#D9B83A"),block:v("#C9C2B0"),dark:v("#24272B"),roof:v("#B9B9B4"),cap:v("#3A3F47"),bronze:v("#4A4036"),signNavy:v("#0E2747"),lamp:v("#F2D9A8"),precast:v("#D6D6D0"),alley:v("#8D8C87"),gateBr:v("#4B3A2C"),gateHdr:v("#5A4332"),leaf:v("#2E3033"),iron:v("#1F2022"),signGold:v("#D9C48E")},c=vl(),q=[],p=(h,g,G,W,O=!0)=>q.push([h,{top:g,bottom:G,id:"bobby_dodd:"+W,walkable:O}]),P=(h,g,G,W)=>[h,g,G,g,G,W,h,W],d=(h,g,G,W,O=1.5)=>{let B=1/0,C=-1/0,A=Math.max(1,Math.ceil(Math.abs(G-h)/O)),S=Math.max(1,Math.ceil(Math.abs(W-g)/O));for(let t=0;t<=A;t++)for(let e=0;e<=S;e++){let r=T(h+(G-h)*t/A,g+(W-g)*e/S);r<B&&(B=r),r>C&&(C=r)}return{lo:B,hi:C}},o=(h,g,G,W)=>d(h,g,G,W).lo-.8,a=(h,g,G,W,O,B,C,A,S,t=!0,e=0,r=0,i=0)=>{c.box(h,g,G,W,O,B,C,A,C,A===Gt||A===lo?ut:A,e,r,i),S&&p(P(h,O,g,B),W,G-1,S,t)},f=377.8;for(;f<392;f+=.25){let h=-1/0;for(let g=183;g<=295;g+=2)h=Math.max(h,T(f+.3,g));if(h<=yo+.45)break}function n(h,g,G,W,O){let B=[0,h],C=[W];for(let A=1;A<=G;A++)B.push(h+A*g),C.push(W+(O-W)*A/G);return{S:B,Y:C}}function m(h,g,G,W,O,B,C,A,S=.3){let{S:t}=n(g,G,W,O,B),e=O;for(let r=0;r<W;r++){let i=-1/0;for(let l=C;l<=A+.01;l+=1.5)for(let b of[t[r],(t[r]+t[r+1])/2,t[r+1]]){let E=h(b,l);i=Math.max(i,T(E[0],E[1]))}let u=r/W;e=Math.max(e,(i+S-B*u)/(1-u))}return e}function k(h){let{S:g,Y:G,at:W,axis:O}=h,B=G.length,C=h.id,A=typeof h.u0=="function"?h.u0:()=>h.u0,S=typeof h.u1=="function"?h.u1:()=>h.u1,t=h.sgn<0?1:-1,e=O===1?[t,0,0]:[0,0,t],r=[-e[0],0,-e[2]],i=O===1?[0,0,1]:[1,0,0],u=[-i[0],0,-i[2]],l=($,U,_)=>{let Q=W($,U);return[Q[0],_,Q[1]]},b=($,U)=>$===-1/0?A(U):$===1/0?S(U):$,E=[s.alu,s.gold,s.conc],Y=h.capC||s.conc,a0=$=>{let U=(h.zones||[[-1/0,1/0,0]]).map(([_,Q,v0])=>[_,Q,$===0?2:v0]);for(let _ of h.pits||[]){if($<_.k0||$>=_.k1)continue;let Q=_.u-_.w/2,v0=_.u+_.w/2,x0=[];for(let[f0,m0,R0]of U){if(m0<=Q||f0>=v0){x0.push([f0,m0,R0]);continue}f0<Q&&x0.push([f0,Q,R0]),m0>v0&&x0.push([v0,m0,R0])}U=x0}return U},u0=1;for(let $=1;$<B;$++){let U=G[$]-G[$-1],_=g[$+1]-g[$];for(;u0<6&&Math.ceil(.4/(_/u0))*(U/u0)>.3;)u0++}for(let $=0;$<B;$++){let U=g[$],_=g[$+1],Q=G[$],v0=$?G[$-1]:h.yFront??Q,x0=$?Q-G[$-1]:0,f0=$<B-1?G[$+1]-Q:0;for(let[R0,J0,it]of a0($)){let j0=b(R0,U),wt=b(J0,U),Ct=b(R0,_),yt=b(J0,_);if(!(wt-j0<.05&&yt-Ct<.05)){c.poly([l(U,j0,Q),l(U,wt,Q),l(_,yt,Q),l(_,Ct,Q)],fo,E[it],il,it,O,h.aisle,Sa),Q-v0>.01&&c.poly([l(U,j0,v0),l(U,wt,v0),l(U,wt,Q),l(U,j0,Q)],e,E[it],rl,it,O,h.aisle,Sa);for(let at=0;at<u0;at++){let st=U+(_-U)*at/u0,mt=U+(_-U)*(at+1)/u0,Yt=(at-(u0-1)/2)/u0,Qt=Q+Yt*(Yt<0?x0:f0);p([...W(st,b(R0,st)),...W(st,b(J0,st)),...W(mt,b(J0,mt)),...W(mt,b(R0,mt))],Qt,h.colBot?h.colBot(st,Qt):yo-2,C)}}}let m0=h.capBot;if(h.caps?.[0]&&c.poly([l(U,A(U),m0(U)),l(_,A(_),m0(_)),l(_,A(_),Q),l(U,A(U),Q)],u,Y,ut,1.2,3),h.caps?.[1]&&c.poly([l(U,S(U),m0(U)),l(_,S(_),m0(_)),l(_,S(_),Q),l(U,S(U),Q)],i,Y,ut,1.2,3),h.under){let R0=h.under;c.poly([l(U,A(U),R0(U)),l(U,S(U),R0(U)),l(_,S(_),R0(_)),l(_,A(_),R0(_))],m1,h.underC||s.under,cl,O===0?0:1,g[2]-g[1],h.phase)}}if(h.back){let $=g[B],U=A($),_=S($),Q=h.back,v0=Q.top,x0=G[B-1];if(c.poly([l($,U,Q.y0),l($,_,Q.y0),l($,_,v0),l($,U,v0)],r,Q.c,Q.k,Q.a||0,Q.b||0,Q.d||0,Sa),v0>x0+.05){let f0=$-.25;c.poly([l(f0,U,x0),l(f0,_,x0),l(f0,_,v0),l(f0,U,v0)],e,Q.pc||s.whiteW,M0),c.poly([l(f0,U,v0),l(f0,_,v0),l($,_,v0),l($,U,v0)],fo,Q.pc||s.whiteW,M0),p([...W(f0,U),...W(f0,_),...W($,_),...W($,U)],v0,x0-.5,C+"rim",!1)}}for(let $ of h.pits||[]){let U=$.u-$.w/2,_=$.u+$.w/2,Q=G[$.k0-1],v0=g[$.k0],x0=g[$.k1];c.poly([l(v0,U,Q),l(v0,_,Q),l(x0,_,Q),l(x0,U,Q)],fo,s.concL,ut,.6,1.2),p([...W(v0,U),...W(v0,_),...W(x0,_),...W(x0,U)],Q,yo-2,C+"pit");for(let R0=$.k0;R0<$.k1;R0++){let J0=G[R0]+.25;c.poly([l(g[R0],U,Q),l(g[R0+1],U,Q),l(g[R0+1],U,J0),l(g[R0],U,J0)],i,s.whiteW,M0),c.poly([l(g[R0],_,Q),l(g[R0+1],_,Q),l(g[R0+1],_,J0),l(g[R0],_,J0)],u,s.whiteW,M0),c.poly([l(g[R0],U-.2,J0),l(g[R0+1],U-.2,J0),l(g[R0+1],U,J0),l(g[R0],U,J0)],fo,s.whiteW,M0),c.poly([l(g[R0],_,J0),l(g[R0+1],_,J0),l(g[R0+1],_+.2,J0),l(g[R0],_+.2,J0)],fo,s.whiteW,M0)}let f0=G[$.k1-1],m0=Math.min(Q+2.3,f0-.25);c.poly([l(x0,U,m0),l(x0,_,m0),l(x0,_,f0),l(x0,U,f0)],e,s.whiteW,M0),c.poly([l(x0,U,Q),l(x0,_,Q),l(x0,_,m0),l(x0,U,m0)],e,s.dark,M0)}for(let $ of h.boxes||[]){let U=g[$.k0],_=g[$.k1],Q=G[$.k1-1]+1.1,v0=G[$.k0]-.35,x0=$.u-$.w/2,f0=$.u+$.w/2,m0=Math.min(G[$.k0]+2.15,Q-.3);c.poly([l(U,x0,G[$.k0]),l(U,f0,G[$.k0]),l(U,f0,Q),l(U,x0,Q)],e,s.whiteW,M0),c.poly([l(U-.03,x0+.3,G[$.k0]),l(U-.03,f0-.3,G[$.k0]),l(U-.03,f0-.3,m0),l(U-.03,x0+.3,m0)],e,s.dark,M0),c.poly([l(_,x0,v0),l(_,f0,v0),l(_,f0,Q),l(_,x0,Q)],r,s.whiteW,M0),c.poly([l(U,x0,v0),l(_,x0,v0),l(_,x0,Q),l(U,x0,Q)],u,s.white,M0),c.poly([l(U,f0,v0),l(_,f0,v0),l(_,f0,Q),l(U,f0,Q)],i,s.white,M0),c.poly([l(U,x0,Q),l(U,f0,Q),l(_,f0,Q),l(_,x0,Q)],fo,s.whiteW,M0),p([...W(U,x0),...W(U,f0),...W(_,f0),...W(_,x0)],Q,v0-.5,C+"vom",!1)}}function y(h,g){let{at:G,Y:W}=h,O=W[0],B=O+.9,C=yo-.8,A=h.sgn<0?1:-1,S=h.axis===1?[A,0,0]:[0,0,A],t=[-S[0],0,-S[2]],e=h.axis===1?[0,0,1]:[1,0,0],r=[-e[0],0,-e[2]],i=(l,b,E)=>{let Y=G(l,b);return[Y[0],E,Y[1]]},u=[[h.u0,h.u1]];for(let l of g){let b=[];for(let[E,Y]of u){if(Y<=l-.9||E>=l+.9){b.push([E,Y]);continue}E<l-.9&&b.push([E,l-.9]),Y>l+.9&&b.push([l+.9,Y])}u=b}for(let[l,b]of u)c.poly([i(0,l,C),i(0,b,C),i(0,b,B),i(0,l,B)],S,s.fwall,Gt,0,0,0,Sa),c.poly([i(0,l,B),i(0,b,B),i(.25,b,B),i(.25,l,B)],fo,s.concD,M0),c.poly([i(.25,l,O),i(.25,b,O),i(.25,b,B),i(.25,l,B)],t,s.conc,ut,3,3),c.poly([i(0,l,O),i(.25,l,O),i(.25,l,B),i(0,l,B)],r,s.conc,M0),c.poly([i(0,b,O),i(.25,b,O),i(.25,b,B),i(0,b,B)],e,s.conc,M0),p([...G(0,l),...G(0,b),...G(.25,b),...G(.25,l)],B,O-.5,h.id+"wall",!1);for(let l of g){let b=l-.9,E=l+.9;c.poly([i(0,b,C),i(0,E,C),i(0,E,O),i(0,b,O)],S,s.fwall,Gt,0,0,0,Sa);let Y=G(-.65,b-3),a0=G(-.65,E),u0=Math.max(yo,d(Y[0],Y[1],a0[0],a0[1],.5).hi),$=Math.max(2,Math.ceil((O-u0)/.27)),U=(O-u0)/$,_=-1.3,Q=0,v0=yo-.1;for(let x0=1;x0<$;x0++){let f0=u0+x0*U,m0=x0<$-1?b-($-1-x0)*.45:b,R0=x0<$-1?m0+.45:E;c.poly([i(_,m0,f0),i(_,R0,f0),i(Q,R0,f0),i(Q,m0,f0)],fo,s.concL,ut,.4,3),c.poly([i(_,m0,yo-.1),i(_,R0,yo-.1),i(_,R0,f0),i(_,m0,f0)],S,s.conc,M0),c.poly([i(_,m0,v0),i(Q,m0,v0),i(Q,m0,f0),i(_,m0,f0)],r,s.conc,M0),p([...G(_,m0),...G(_,R0),...G(Q,R0),...G(Q,m0)],f0,yo-1,h.id+"stair"),v0=f0}c.poly([i(_,E,yo-.1),i(Q,E,yo-.1),i(Q,E,v0),i(_,E,v0)],e,s.conc,M0)}}let x=(h,g,G)=>{let W=h(0,G),O=h(g,G);return d(W[0],W[1],O[0],O[1]).lo-.8},M={axis:1,sgn:-1,at:(h,g)=>[f-h,g],u0:176,u1:301.5,aisle:10.8,id:"west"};{let h=Math.max(30,Math.round((f-1.4-353.2)/.77)),g=(f-1.4-353.2)/h,G=m(M.at,1.4,g,h,-3.9,12.4,M.u0,M.u1);Object.assign(M,n(1.4,g,h,G,12.4));let W=Math.round(h*.33);M.zones=[[-1/0,1/0,1]],M.pits=[192,214,236,258,280].map(C=>({u:C,w:2.6,k0:W,k1:W+7})),M.caps=[!0,!0];let O=x(M.at,M.S[h+1],M.u0),B=x(M.at,M.S[h+1],M.u1);M.capBot=()=>Math.min(O,B),k(M),y(M,[212.5,265.2])}let I=o(323,172,354,309);a(351,353.2,I,12.4,173,308,s.conc,ut,"westAisle");{let G=(W,O,B,C,A,S=0,t=0,e=0)=>c.wall(W,174,W,305,O,B,C,A,S,t,e);G(351.5,12.4,13.1,s.white,d1),G(351.5,13.1,17.1,s.glass,oe,1.55,4,0),G(351.5,17.1,17.6,s.whiteW,M0),c.hrect(351,351.5,174,305,17.6,!0,s.whiteW,M0),G(351,17.6,18.3,s.white,d1),G(351,18.3,22.3,s.glass,oe,1.55,4,3),G(351,22.3,25.6,s.whiteW,lo),c.hrect(350.75,351,174,305,25.6,!0,s.whiteW,M0),c.wall(350.75,305,350.75,174,24.6,25.6,s.whiteW,M0),c.wall(351,174,351.5,174,12.4,17.6,s.whiteW,M0),c.wall(351.5,305,351,305,12.4,17.6,s.whiteW,M0),p(P(350.75,174,351,305),25.6,24,"westRail",!1)}let L={axis:1,sgn:-1,at:(h,g)=>[351-h,g],u0:173,u1:308,aisle:12,id:"westUpper"};{Object.assign(L,n(1.2,.775,32,24.6,40)),L.boxes=[190,212,234,256,278,296].map(h=>({u:h,w:3,k0:9,k1:13})),L.caps=[!0,!0],L.capBot=()=>I,L.capC=s.precast,L.back={y0:I,top:41.1,c:s.precast,k:ut,a:3,b:9},k(L);for(let h=176;h<=306;h+=9)c.box(323.9,325,I,40.6,h-.35,h+.35,s.whiteW,M0,null);for(let h of[24.2,32.4])c.box(324.6,325,h,h+.6,173,308,s.whiteW,M0,null)}let z={axis:0,sgn:-1,at:(h,g)=>[g,Nn-h],u0:383.5,u1:440.3,aisle:10.8,id:"north"};{let h=m(z.at,1.2,.7,25,-3.9,7.2,z.u0,z.u1);Object.assign(z,n(1.2,.7,25,h,7.2)),z.pits=[398.5,429.5].map(G=>({u:G,w:2.6,k0:8,k1:14})),z.caps=[!0,!0];let g=Math.min(x(z.at,18.7,z.u0),x(z.at,18.7,z.u1));z.capBot=()=>g,k(z),y(z,[400.6,427.4])}let H=124,F=Nn-18.7;{let h=[va(F),F,440.3,F,440.3,H,va(H),H,341.8,124.6,331.5,134.7],g=o(330,123,441,162);c.hpoly(h,7.2,s.concL,ut),p(h,7.2,g-1,"northBlock");let G=h.length/2;for(let O=0;O<G;O++){let B=(O+1)%G,C=h[O*2],A=h[O*2+1],S=h[B*2],t=h[B*2+1];A===H&&t===H||c.wall(S,t,C,A,g,7.2,s.precast,ut,3.6,2.4)}let W=va(H);c.wall(W,H,384,H,g,7.2,s.precast,ut,3.6,2.4),c.wall(384,H,404,H,g,7.2,s.glass,oe,1.5,3.6,2),c.wall(404,H,440.3,H,g,7.2,s.precast,ut,3.6,2.4),c.box(385.5,402.5,4.2,6.2,H-.25,H,s.signNavy,M0,s.signNavy,M0),c.sign([402.3,H-.27],[385.7,H-.27],4.3,6.1,ve("football"),s.signNavy,0,.7,0),c.box(352,436,6.6,7.2,120,H,s.navy,M0,s.concL,ut),c.hrect(352,436,120,H,6.6,!1,s.navy,M0),c.wall(352,120,436,120,7.2,8.3,s.navy,Ua),p(P(352,120,436,H),7.2,6.8,"northBalcony"),p(P(352,119.9,436,120.1),8.3,7.2,"northRail",!1)}let V=.853,l0=49,R=11,e0=h=>R+(37-R)*Math.max(0,h-1.4)/(V*l0),b0=h=>e0(h)-1.2,w0={axis:0,sgn:-1,at:(h,g)=>[g,Mo-h],u0:h=>va(Mo-h),u1:ta,aisle:12,id:"northUpper"};{Object.assign(w0,n(1.4,V,l0,R,37)),w0.boxes=[366,388,410,430].map(g=>({u:g,w:3,k0:6,k1:10})),w0.caps=[!0,!0],w0.capBot=g=>b0(g)-.8,w0.capC=s.white,w0.under=b0,w0.phase=Mo-1.4,w0.colBot=g=>b0(g)-.2,w0.back={y0:b0(43.2)-.4,top:38.1,c:s.navy,k:M0,pc:s.navy},w0.underC=s.cream,k(w0);let h=va(Mo);c.wall(ta,Mo,h,Mo,9.8,12,s.whiteW,lo),c.wall(ta,Mo,h,Mo,9.4,9.8,s.white,d1),c.hrect(h,ta,Mo-.25,Mo,12,!0,s.whiteW,M0),c.wall(h,Mo-.25,ta,Mo-.25,R,12,s.whiteW,M0),c.hrect(h,ta,Mo-1.4,Mo+.02,9.4,!1,s.cream,M0),p(P(h,Mo-.25,ta,Mo),12,10.5,"northParapet",!1)}{let h=[];for(let g=346;g<=435;g+=11){let G=null,W=null;for(let A=hl;A<=Mo;A+=.25)va(A)<=g-.6&&(G===null&&(G=A),W=A);if(G===null)continue;h.push({x:g,zA:G,zB:W});let O=A=>e0(Mo-A)-1.2-.6;c.beam([g,O(W),W],[g,O(G),G],.7,1.4,s.navy,M0);let B=121,C=[g,T(g,B)-.4,B];G<117.5&&c.beam(C,[g,O(116.5)-.6,116.5],.9,.9,s.navy,M0),G<133&&W>135&&c.beam(C,[g,O(134)-.6,134],.9,.9,s.navy,M0),(G<117.5||G<133&&W>135)&&p(P(g-.5,B-.5,g+.5,B+.5),T(g,B)+3.5,T(g,B)-1,"northSteel",!1),W>151&&c.beam([g,7.2,150],[g,O(150)-.6,150],.7,.7,s.navy,M0)}for(let g=0;g+1<h.length;g++){let G=h[g],W=h[g+1],O=Math.max(G.zA,W.zA,118),B=Math.min(G.zB,W.zB,146);if(B-O<6)continue;let C=A=>e0(Mo-A)-1.2-1.15;c.beam([G.x,C(O),O],[W.x,C(B),B],.35,.35,s.navy,M0),c.beam([G.x,C(B),B],[W.x,C(O),O],.35,.35,s.navy,M0)}for(let g of[118,126,134,142,150]){let G=e0(Mo-g)-1.2-.75;c.beam([va(g)+.6,G,g],[ta-.4,G,g],.45,.9,s.navy,M0)}}for(let h of[356.5,420.5]){let W=o(h,115.5,h+7.5,123.6);c.box(h,h+7.5,W,20,115.5,123.6,s.brick,Gt,null),c.box(h-.1,h+7.6,20,24.4,115.5-.1,123.6+.1,s.cap,ut,s.cap,M0,.16,7.6),p(P(h,115.5,h+7.5,123.6),24.4,W-1,"northTower")}{let h=(N,Z,o0,s0)=>d(N,Z,o0,s0,.3).lo-.3,g=(N,Z,o0,s0)=>d(N,Z,o0,s0,.3).hi,G=(N,Z,o0,s0,i0,k0)=>{let y0=Math.hypot(o0-N,s0-Z),N0=(s0-Z)/y0*.025,F0=-(o0-N)/y0*.025,W0=(X0,ot,Q0,ht)=>[X0+N0*Q0,ht,ot+F0*Q0];c.poly([W0(N,Z,1,i0),W0(o0,s0,1,i0),W0(o0,s0,1,k0),W0(N,Z,1,k0)],[N0,0,F0],s.leaf,Kn,y0,k0-i0,0,[[0,0],[1,0],[1,1],[0,1]]),c.poly([W0(o0,s0,-1,i0),W0(N,Z,-1,i0),W0(N,Z,-1,k0),W0(o0,s0,-1,k0)],[-N0,0,-F0],s.leaf,Kn,y0,k0-i0,0,[[1,0],[0,0],[0,1],[1,1]]),c.poly([W0(N,Z,1,k0),W0(o0,s0,1,k0),W0(o0,s0,-1,k0),W0(N,Z,-1,k0)],fo,s.leaf,M0),c.poly([W0(N,Z,1,i0),W0(o0,s0,1,i0),W0(o0,s0,-1,i0),W0(N,Z,-1,i0)],m1,s.leaf,M0),c.poly([W0(o0,s0,1,i0),W0(o0,s0,-1,i0),W0(o0,s0,-1,k0),W0(o0,s0,1,k0)],[o0-N,0,s0-Z],s.leaf,M0)},W=(N,Z,o0,s0,i0,k0=!1)=>{let y0=s0+2.95,N0=s0+3.55,F0=Z[0],W0=o0[1];for(let[D0,_0]of[Z,o0])c.box(N-.15,N+.15,h(N-.15,D0,N+.15,_0),y0,D0,_0,s.gateBr,M0,null),p(P(N-.15,D0,N+.15,_0),N0,s0-1,"gatePost",!1);c.box(N-.2,N+.2,y0,N0,F0,W0,s.gateBr,M0,s.gateBr,M0),c.hrect(N-.2,N+.2,F0,W0,y0,!1,s.gateBr,M0),p(P(N-.2,F0,N+.2,W0),N0,y0,"gateHeader",!1),c.sign([N-.23,F0+.15],[N-.23,W0-.15],y0+.08,N0-.08,ve("hdr"+i0),s.gateHdr,1,.3,0);for(let D0 of[N-.12,N+.06])c.box(D0,D0+.06,y0-.05,y0,Z[1]+.2,o0[0]-.2,s.gateBr,M0,null),c.hrect(D0,D0+.06,Z[1]+.2,o0[0]-.2,y0-.05,!1,s.lamp,Ya);let X0=W0-F0;[["gate","n"+i0],["no","reentry"],["gate","n"+i0]].forEach(([D0,_0],q0)=>{let lt=F0+X0*(.2+.3*q0),ct=N0;c.box(N-.02,N+.02,ct,ct+.62,lt-.3,lt+.3,s.signGold,M0,s.signGold,M0);let Dt=N-.04,zt=D0==="no";c.sign([Dt,lt-.26],[Dt,lt+.26],ct+(zt?.4:.44),ct+(zt?.55:.57),ve(D0),s.signGold,2,0,0),c.sign([Dt,lt-(zt?.28:.2)],[Dt,lt+(zt?.28:.2)],ct+(zt?.2:.08),ct+(zt?.33:.41),ve(_0),s.signGold,2,0,0)});let ot=o0[0]-Z[1],Q0=Math.max(1,Math.round(ot/2)),ht=ot/(2*Q0),D=s0+.04,X=s0+2.45,r0=k0?0:Q0,g0=k0?2*Q0:Q0;for(let D0=0;D0<r0;D0++){let _0=Z[1]+.025+D0*.05;G(N+.15,_0,N+.15+ht,_0,D,X)}for(let D0=0;D0<g0;D0++){let _0=o0[0]-.025-D0*.05;G(N+.15,_0,N+.15+ht,_0,D,X)}r0&&p(P(N+.15,Z[1],N+.15+ht,Z[1]+.05*r0),X,s0-1,"gateLeaf",!1),p(P(N+.15,o0[0]-.05*g0,N+.15+ht,o0[0]),X,s0-1,"gateLeaf",!1)},B=151.88976377952756,C=[160.3,160.6],A=[166.7,167],S=g(348.6-.15,C[1],348.6+.15,A[0])+.04,t=348.6+2.3,e=A[0];c.box(348.6-.15,t,h(348.6-.15,C[1],t,e),S,C[1],e,s.conc,ut,s.concL,ut,.4,1.5),p(P(348.6-.15,C[1],t,e),S,S-2,"gate5Landing");let r=(N,Z)=>{for(let o0=0;o0+1<N.length;o0++){let[s0,i0]=N[o0],[k0,y0]=N[o0+1];for(let N0 of[.5,1])c.beam([s0,i0+N0,Z],[k0,y0+N0,Z],.05,.05,s.iron,M0);p(P(s0,Z-.04,k0,Z+.04),Math.max(i0,y0)+1.03,Math.min(i0,y0)-.5,"gate5Rail",!1)}N.forEach(([o0,s0],i0)=>{(i0%3===0||i0===N.length-1)&&c.beam([o0,s0,Z],[o0,s0+1.03,Z],.05,.05,s.iron,M0)})},i=N=>173+(N-369.6)*38.3/38.1,u=348.6+1.3,l=[[u,S],[t,S]],b=[[]];S-T(t,C[1]-.1)>.4&&b[0].push([u,S],[t,S]);let E=C[1];for(let N=1,Z=t;N<=40;N++){let o0=S-N*.2,s0=Z+(N===15?1.4:.32),i0=Math.max(E,i(s0)+.3);for(;i0<e-1.2&&d(Z,i0,s0,i0,.1).hi>o0-.03;)i0+=.1;let k0=d(Z,i0,s0,e,.25);if(k0.lo>=o0-.15)break;c.box(Z,s0,k0.lo-.3,o0,i0,e,s.conc,ut,s.concL,ut,.4,1.5),p(P(Z,i0,s0,e),o0,k0.lo-.3,"gate5Step");let y0=Math.min(E,i0-.25),N0=d(Z,y0,s0,i0,.1);if(N0.hi>o0-.3){let X0=Math.max(o0+.6,N0.hi+.15);c.box(Z,s0,N0.lo-.3,X0,y0,i0,s.conc,ut,s.precast,ut,.4,1.5),p(P(Z,y0,s0,i0),X0,N0.lo-.3,"gate5Cheek",!1)}E=i0;let F0=s0-Z>.5?[[Z+.32,o0],[s0,o0]]:[[s0,o0]],W0=b[b.length-1];N0.hi<=o0-.3&&o0-N0.lo>.4?W0.push(...F0):W0.length&&b.push([]),l.push(...F0),Z=s0}r(l,e-.05);for(let N of b)N.length>2&&r(N,C[1]+.05);for(let N=1,Z=348.6-.15;N<=10&&Z-.44>344.95;N++,Z-=.44){let o0=S+N*.21,s0=d(Z-.44,C[1],Z,e,.3);if(s0.lo>=o0-.05)break;c.box(Z-.44,Z,s0.lo-.3,o0,C[1],e,s.conc,ut,s.concL,ut,.4,1.5),p(P(Z-.44,C[1],Z,e),o0,s0.lo-.3,"gate5Approach")}W(348.6,C,A,S,5);let Y=[[B-.3,B+.3],[155.9,156.5],[159.7,160.3],[167,167.6],[169.7,170.3],[172.45,173.1]],a0=[[0,1],[1,2],[3,4],[4,5]],u0=a0.map(([N,Z])=>{let o0=Y[N][1],s0=Y[Z][0],i0=g(348.6-.15,o0,348.6+.15,s0)+.35;c.box(348.6-.15,348.6+.15,h(348.6-.15,o0,348.6+.15,s0),i0,o0,s0,s.brick,Gt,null),c.box(348.6-.18,348.6+.18,i0,i0+.06,o0,s0,s.stone,lo,s.stone,lo);for(let y0 of[i0+.2,i0+1.82])c.box(348.6-.025,348.6+.025,y0,y0+.06,o0,s0,s.iron,M0,s.iron,M0);let k0=Math.round((s0-o0)/.15);for(let y0=1;y0<k0;y0++){let N0=o0+(s0-o0)*y0/k0;c.box(348.6-.018,348.6+.018,i0+.06,i0+1.96,N0-.018,N0+.018,s.iron,M0,s.iron,M0)}return p(P(348.6-.18,o0,348.6+.18,s0),i0+1.96,i0-2,"gateFence",!1),i0+1.96});Y.forEach(([N,Z],o0)=>{let s0=Math.max(...a0.map(([i0,k0],y0)=>i0===o0||k0===o0?u0[y0]:-1/0),S+2.2)+.3;c.box(348.6-.3,348.6+.3,h(348.6-.3,N,348.6+.3,Z),s0,N,Z,s.brick,Gt,null),c.box(348.6-.36,348.6+.36,s0,s0+.14,N-.06,Z+.06,s.stone,lo,s.stone,lo),p(P(348.6-.36,N-.06,348.6+.36,Z+.06),s0+.14,s0-4,"gatePier",!1)});let $=338.1,U=338.4,_=341.2,Q=341.6,v0=344.4,x0=344.7,f0=173,m0=169.4,R0=155.5,J0=1.15,it=1.07,j0=($+x0)/2,wt=j0-U,Ct=j0-$,yt=g(U,m0,_,f0)+.06,at=yt+J0,st=yt+2*J0,mt=o(337,151,346,173),Yt=N=>yt+J0*(m0-N)/(m0-R0),Qt=N=>at+J0*(N-R0)/(m0-R0),Rt=s.precast,Tt=s.concL;c.poly([[U,yt,m0],[_,yt,m0],[_,at,R0],[U,at,R0]],fo,Tt,ut,1.2,1.4),c.hrect(U,_,m0,f0,yt,!0,Tt,ut,1.2,1.4),c.poly([[Q,at,R0],[v0,at,R0],[v0,st,m0],[Q,st,m0]],fo,Tt,ut,1.2,1.4),c.hrect(Q,v0,m0,f0,st,!0,Tt,ut,1.2,1.4);let ro=8,Bo=(N,Z)=>{let o0=Math.PI+Z/ro*Math.PI;return[j0+Math.cos(o0)*N,R0+Math.sin(o0)*N]},co=[];for(let N=0;N<=ro;N++){let[Z,o0]=Bo(wt,N);co.push([Z,at,o0])}c.poly(co,fo,Tt,ut,1.2,1.4);let J=(N,Z,o0,s0,i0,k0,y0)=>{let N0=y0<0?N:Z,F0=y0<0?Z:N;c.poly([[N0,mt,o0],[N0,mt,s0],[N0,i0(s0),s0],[N0,i0(o0),o0]],[y0,0,0],Rt,ut,1.2,2.4),c.poly([[F0,k0(o0),o0],[F0,k0(s0),s0],[F0,i0(s0),s0],[F0,i0(o0),o0]],[-y0,0,0],Rt,ut,1.2,2.4),c.poly([[N,i0(o0),o0],[Z,i0(o0),o0],[Z,i0(s0),s0],[N,i0(s0),s0]],fo,s.whiteW,M0);for(let W0=o0;W0<s0-.01;W0+=1){let X0=Math.min(s0,W0+1);p(P(N,W0,Z,X0),Math.max(i0(W0),i0(X0)),mt,"rampWall",!1)}};J($,U,R0,m0,N=>Yt(N)+it,Yt,-1),J(v0,x0,R0,m0,N=>Qt(N)+it,Qt,1),J(v0,x0,m0,f0+.05,()=>st+it,()=>st,1);let c0=N=>(N<=m0?Qt(N):st)+it;for(let[N,Z,o0]of[[R0,m0,Yt],[m0,f0+.05,()=>yt]]){c.poly([[_,o0(N),N],[_,o0(Z),Z],[_,c0(Z),Z],[_,c0(N),N]],[-1,0,0],Rt,ut,1.2,2.4),c.poly([[Q,c0(N)-it,N],[Q,c0(Z)-it,Z],[Q,c0(Z),Z],[Q,c0(N),N]],[1,0,0],Rt,ut,1.2,2.4),c.poly([[_,c0(N),N],[Q,c0(N),N],[Q,c0(Z),Z],[_,c0(Z),Z]],fo,s.whiteW,M0);for(let s0=N;s0<Z-.01;s0+=1)p(P(_,s0,Q,Math.min(Z,s0+1)),c0(Math.min(Z,s0+1)),mt,"rampWall",!1)}c.poly([[_,at,R0],[Q,at,R0],[Q,at+it,R0],[_,at+it,R0]],[0,0,-1],Rt,ut,1.2,2.4);for(let N=0;N<ro;N++){let[Z,o0]=Bo(Ct,N),[s0,i0]=Bo(Ct,N+1),[k0,y0]=Bo(wt,N),[N0,F0]=Bo(wt,N+1),W0=Math.PI+(N+.5)/ro*Math.PI,X0=[Math.cos(W0),0,Math.sin(W0)],ot=[-X0[0],0,-X0[2]];c.poly([[Z,mt,o0],[s0,mt,i0],[s0,at+it,i0],[Z,at+it,o0]],X0,Rt,ut,1.2,2.4),c.poly([[k0,at,y0],[N0,at,F0],[N0,at+it,F0],[k0,at+it,y0]],ot,Rt,ut,1.2,2.4),c.poly([[Z,at+it,o0],[s0,at+it,i0],[N0,at+it,F0],[k0,at+it,y0]],fo,s.whiteW,M0),p([Z,o0,s0,i0,N0,F0,k0,y0],at+it,mt,"rampWall",!1)}c.poly([[U,mt,f0],[U,mt,m0],[U,yt,m0],[U,yt,f0]],[-1,0,0],Rt,ut,1.2,2.4);for(let N=R0;N<m0-.01;N+=1){let Z=Math.min(m0,N+1);p(P(U,N,_,Z),Yt((N+Z)/2),mt,"ramp"),p(P(Q,N,v0,Z),Qt((N+Z)/2),mt,"ramp")}p(P(U,m0,_,f0),yt,mt,"ramp"),p(P(Q,m0,v0,f0),st,mt,"ramp"),p(co.flatMap(N=>[N[0],N[2]]),at,mt,"ramp"),c.poly([[341.95,st,f0-.03],[344.05,st,f0-.03],[344.05,st+2.4,f0-.03],[341.95,st+2.4,f0-.03]],[0,0,-1],s.dark,M0),c.box(341.83,341.95,st,st+2.52,f0-.1,f0,s.gateBr,M0,null),c.box(344.05,344.17,st,st+2.52,f0-.1,f0,s.gateBr,M0,null),c.box(341.83,344.17,st+2.4,st+2.52,f0-.1,f0,s.gateBr,M0,s.gateBr,M0),c.box(342.6,343.4,st+2.62,st+2.72,f0-.12,f0,s.gateBr,M0,null),c.hrect(342.6,343.4,f0-.12,f0,st+2.62,!1,s.lamp,Ya);{let Z=m0+.3,o0=f0-.45,s0=yt-(U-333)/20;c.poly([[333,s0,Z],[333,s0,o0],[U,yt,o0],[U,yt,Z]],fo,Tt,ut,1.2,1.4),c.poly([[333,mt,Z],[U,mt,Z],[U,yt,Z],[333,s0,Z]],[0,0,-1],Rt,ut,1.2,2.4),c.poly([[333,mt,o0],[U,mt,o0],[U,yt,o0],[333,s0,o0]],[0,0,1],Rt,ut,1.2,2.4);for(let i0=333;i0<U-.01;i0+=.5){let k0=Math.min(U,i0+.5);p(P(i0,Z,k0,o0),s0+(k0-333)/20,mt,"gate4Apron")}}W(($+U)/2,[m0,m0+.3],[f0-.45,f0+.05],yt,4,!0)}let P0={axis:1,sgn:1,at:(h,g)=>[Ln+h,g],u0:181,u1:301.6,aisle:10.8,id:"east"};{let h=m(P0.at,1,.7,23,-3.9,5.7,P0.u0,P0.u1);Object.assign(P0,n(1,.7,23,h,5.7)),P0.zones=[[-1/0,We-32,0],[We-32,We+32,1],[We+32,1/0,0]],P0.pits=[We-24,We,We+24].map(G=>({u:G,w:2.4,k0:1,k1:8})),P0.caps=[!0,!0];let g=Math.min(x(P0.at,17.1,P0.u0),x(P0.at,17.1,P0.u1));P0.capBot=()=>g,k(P0),y(P0,[212.5,265.2])}let A0=o(464,168,489,303);{a(465.1,466.1,A0,5.7,181,301.6,s.conc,ut,"eastAisle");let G=(O,B,C,A,S,t=0,e=0,r=0)=>c.wall(O,301.6,O,181,B,C,A,S,t,e,r);G(466.1,5.7,6.1,s.whiteW,M0),G(466.1,6.1,9.9,s.glass,oe,1.6,1.9,3),G(466.1,9.9,10.3,s.whiteW,M0),G(466.1,10.3,11.8,s.signNavy,ul),G(466.1,11.8,13.2,s.whiteW,lo),c.wall(466.35,181,466.35,301.6,8.5,11.4,s.concD,ut,3,3),c.hrect(466.1,466.35,181,301.6,13.2,!0,s.whiteW,M0),c.wall(466.35,181,466.35,301.6,12.2,13.2,s.whiteW,M0),p(P(466.1,181,466.35,301.6),13.2,12,"eastParapet",!1);let W=169.2;c.box(466.5,484.2,A0,8.5,W,301.6,s.brick,Gt,s.concL,ut),c.hrect(484.2,484.6,W,301.6,8.5,!0,s.concL,ut),c.wall(484.2,W,484.6,W,A0,8.5,s.brick,Gt),c.wall(484.6,301.6,484.2,301.6,A0,8.5,s.brick,Gt),c.wall(466.1,181,466.1,W,A0,11.2,s.brick,Gt),p(P(466.1,W,484.6,301.6),8.5,A0-1,"eastConcourse"),c.box(484.6,488.2,8.1,8.5,W,301.6,s.whiteW,M0,s.concL,ut),c.hrect(484.6,488.2,W,301.6,8.1,!1,s.white,M0),c.wall(488.2,W,488.2,301.6,8.5,11.3,s.white,Ua),c.wall(488,301.6,488,W,8.5,11.3,s.white,Ua),c.box(484.6,488.3,11.3,11.45,W,301.6,s.whiteW,M0,s.whiteW,M0);for(let O=W+.2;O<301.6;O+=3)c.box(487.95,488.25,8.5,11.3,O,O+.15,s.whiteW,M0,null);p(P(484.6,W,488.2,301.6),8.5,8.1,"eastWalkway"),p(P(488,W,488.3,301.6),11.3,8.5,"eastCage",!1)}let p0={axis:1,sgn:1,at:(h,g)=>[466.1+h,g],u0:169.2,u1:301.6,aisle:12,id:"eastUpper"};{Object.assign(p0,n(.9,.607,29,12.2,23));let h=g=>12.2+10.8*Math.max(0,g-.9)/(.607*29)-1;p0.boxes=[180,202,224,246,268,290].map(g=>({u:g,w:3,k0:10,k1:14})),p0.caps=[!0,!0],p0.capBot=h,p0.capC=s.white,p0.under=h,p0.phase=466.1+.9,p0.colBot=g=>h(g)-.2,p0.back={y0:h(18.5),top:24.1,c:s.whiteW,k:M0},k(p0);for(let g=172;g<=300;g+=8)c.beam([466.4,h(.3)-.35,g],[484.4,h(18.3)-.35,g],.35,.7,s.whiteW,M0),c.beam([476,8.5,g],[476,h(9.9)-.6,g],.4,.4,s.whiteW,M0),c.beam([484,8.5,g],[484,h(17.9)-.6,g],.4,.4,s.whiteW,M0),c.beam([476,9.2,g],[484,h(17.9)-1.4,g],.25,.25,s.whiteW,M0),p(P(475.7,g-.25,476.3,g+.25),h(9.9),8.4,"eastSteel",!1)}{let G=7.355555555555558,W=[];for(let O=0;O<18;O++){let B=169.2+(O+.5)*G,C=T(487,B);O%6!==2&&W.push({t0:B-169.2-1.25,t1:B-169.2+1.25,y0:Math.max(C+1,A0+1),y1:7.2})}pl(c,[484.6,169.2],[484.6,301.6],[1,0],A0,8.1,W,{wc:s.brick,wk:Gt,depth:.35,rc:s.concL,rk:M0,gc:s.glass,ga:1.25,gb:2.2,gd:3});for(let O=0;O<=18;O++){let B=169.2+O*G;c.box(484.6,485,A0,8.1,B-.32,B+.32,s.whiteW,M0,null)}c.box(484.6,485.05,7.5,8.1,169.2,301.6,s.whiteW,M0,null)}{let C=o(476,300,485,341),A=l=>5.2+(8.5-5.2)*(340-l)/(340-303.5);c.poly([[477.5,5.2,340],[483.5,5.2,340],[483.5,8.5,303.5],[477.5,8.5,303.5]],fo,s.concL,ut,1.5,3),c.box(477.5,483.5,C,8.5,301.6,303.5,s.block,Gt,s.concL,ut,2);for(let[l,b]of[[477.5,-1],[483.5,1]]){let E=l+b*.3;c.poly([[E,C,340],[E,C,303.5],[E,8.5+1.1,303.5],[E,5.2+1.1,340]],[b,0,0],s.block,Gt,2),c.poly([[l,5.2+1.1,340],[l,8.5+1.1,303.5],[E,8.5+1.1,303.5],[E,5.2+1.1,340]],fo,s.stone,M0),c.poly([[l,5.2,340],[l,8.5,303.5],[l,8.5+1.1,303.5],[l,5.2+1.1,340]],[-b,0,0],s.block,M0);for(let Y=303.5;Y<340;Y+=1)p(P(Math.min(l,E),Y,Math.max(l,E),Y+1),A(Y)+1.1,C,"rampWall",!1)}c.wall(483.5+.3,340,477.5-.3,340,C,5.2,s.block,Gt,2);for(let l=303.5;l<340;l+=1)p(P(477.5,l,483.5,l+1),A(l),C-1,"ramp");p(P(477.5,301.6,483.5,303.5),8.5,C-1,"ramp");let S=307.5,t=1.6,e=T(484.2,S),r=e+3,i=483.5+.32,u=[[i,e,S+t],[i,e,S-t]];for(let l=0;l<=10;l++){let b=l/10*Math.PI;u.push([i,r+Math.sin(b)*t,S-Math.cos(b)*t])}c.poly([[i,e,S-t],[i,e,S+t],[i,r,S+t],[i,r,S-t]],[1,0,0],s.dark,M0);for(let l=0;l<10;l++){let b=l/10*Math.PI,E=(l+1)/10*Math.PI,Y=t,a0=t+.45,u0=(U,_)=>[i+.01,r+Math.sin(U)*_,S-Math.cos(U)*_];c.poly([u0(b,Y),u0(E,Y),u0(E,a0),u0(b,a0)],[1,0,0],s.dark,M0);let $=(U,_,Q)=>[i+Q,r+Math.sin(U)*_,S-Math.cos(U)*_];c.poly([$(b,a0,.2),$(E,a0,.2),$(E,a0+.4,.2),$(b,a0+.4,.2)],[1,0,0],s.stone,M0),c.poly([$(b,a0,0),$(E,a0,0),$(E,a0,.2),$(b,a0,.2)],[0,-1,0],s.stone,M0)}c.box(i,i+.2,e,r,S-t-.85,S-t-.45,s.stone,M0,null),c.box(i,i+.2,e,r,S+t+.45,S+t+.85,s.stone,M0,null),c.poly([[i+.005,e,S-t-.45],[i+.005,e,S-t],[i+.005,r,S-t],[i+.005,r,S-t-.45]],[1,0,0],s.dark,M0),c.poly([[i+.005,e,S+t],[i+.005,e,S+t+.45],[i+.005,r,S+t+.45],[i+.005,r,S+t]],[1,0,0],s.dark,M0)}let S0={axis:0,sgn:1,at:(h,g)=>[g,Rn+h],u0:382.8,u1:Ln,aisle:9.6,id:"south"};{let h=m(S0.at,1,.7,23,-3.9,5.2,S0.u0,S0.u1);Object.assign(S0,n(1,.7,23,h,5.2)),S0.caps=[!0,!0];let g=Math.min(x(S0.at,17.1,S0.u0),x(S0.at,17.1,S0.u1));S0.capBot=()=>g,S0.capC=s.concD,k(S0),y(S0,[401,427]);let G=o(378,314,453,319);a(379.8,452,G,5.2,Rn+17.1,318.45,s.conc,ut,"southConcourse"),c.box(379.8,452,5.2,6.25,318.3,318.45,s.white,Ua,null)}{let h=o(371,318,461,346),g=388,G=340.8,W=20.5,O=[379.8,318.45,g,318.45,g,G,385.4,340.1,371.3,334.3],B=[g,318.45,452,318.45,460.3,334.8,445.5,340.7,439.8,342.1,432.1,343.9,417.7,345,405.7,344.5,393.2,342.2,g,G],C=($,U,_,Q,v0=0,x0=0,f0=0)=>c.wall(g,318.45,452,318.45,$,U,_,Q,v0,x0,f0);C(h,5.2,s.conc,ut,3,3),C(5.2,8.2,s.whiteW,lo),C(8.2,9,s.white,d1),C(9,9.4,s.whiteW,lo),C(9.4,12,s.glass,oe,1.5,2.6,3),C(12,13,s.whiteW,lo),C(13,15,s.glass,oe,1.5,2,3),C(15,Ge,s.whiteW,lo),c.sign([431,318.41],[397,318.41],6.15,7.25,ve("git"),s.whiteW,1,.3,.55),c.wall(379.8,318.45,g,318.45,h,11,s.precast,ut,3.6,2.4),c.wall(379.8,318.45,g,318.45,11,W,s.brick,Gt),c.box(379.8,g,10.75,11,317.2,318.45,s.concL,M0,s.concL,M0),c.wall(379.8,317.2,g,317.2,11,12.05,s.navy,Ua),c.wall(g,318.45,g,G,Ge,W,s.brick,Gt);let A=[[452,318.45],[460.3,334.8],[445.5,340.7],[439.8,342.1],[432.1,343.9],[421.4,344.72],[417.7,345],[410.6,344.7],[405.7,344.5],[393.2,342.2],[g,G]];for(let $=0;$+1<A.length;$++){let[U,_]=A[$],[Q,v0]=A[$+1];U===421.4||U===417.7?(c.wall(U,_,Q,v0,h,5,s.brick,Gt,1),c.wall(U,_,Q,v0,7.9,Ge,s.brick,Gt,1)):c.wall(U,_,Q,v0,h,Ge,s.brick,Gt,1)}for(let[$,U,_,Q]of[[g,G,385.4,340.1],[385.4,340.1,371.3,334.3]])c.wall($,U,_,Q,h,W,s.brick,Gt);c.wall(371.3,334.3,379.8,318.45,h,11,s.precast,ut,3.6,2.4),c.wall(371.3,334.3,379.8,318.45,11,W,s.brick,Gt),c.hpoly(O,W,s.roof,ut),c.hpoly(B,Ge-.02,s.roof,ut),p(B,Ge,h-1,"wardlaw"),p(O,W,h-1,"wardlaw"),c.box(412,420,Ge-.5,17.2,336.5,344.2,s.brick,Gt,s.roof,ut),c.box(411.9,420.1,17.2,17.45,336.4,344.3,s.stoneL,M0,s.stoneL,M0),p(P(412,336.5,420,344.2),17.45,Ge-1,"wardlawBox"),c.sign([414.25,345.05],[417.75,345.05],10.03,10.78,ve("tech"),s.brick,3,0,0);let S=Math.max(2.5,d(404,350,428,356).hi+.05),t=342.5;c.wall(421.4,t,410.6,t,5,7.9,s.glass,oe,1.35,2.9,2),c.wall(410.6,t,410.6,344.7,5,7.9,s.brick,Gt),c.wall(421.4,344.72,421.4,t,5,7.9,s.brick,Gt),c.hrect(410.6,421.4,t,344.75,7.9,!1,s.concD,M0),c.box(409.6,422.4,7.9,8.55,344.55,345.15,s.stoneL,M0,s.stoneL,M0),c.hrect(409.6,422.4,344.55,345.15,7.9,!1,s.concD,M0),c.sign([410.2,345.17],[421.8,345.17],8,8.45,ve("wardlaw"),s.stoneL,2,0,0),c.hrect(409,423,t,346.4,5,!0,s.concL,ut,.4,3),p(P(409,344.6,423,346.4),5,S-1,"wardlawLanding");let e=12,r=(5-S)/e,i=.33,u=409,l=423;for(let $=0;$<e-1;$++){let U=5-($+1)*r,_=346.4+$*i,Q=_+i;c.hrect(u,l,_,Q,U,!0,s.concL,ut,.33,3),c.wall(l,_,u,_,U,U+r,s.conc,M0);for(let v0=0,x0=e*r/(3*(e-1)+1);v0<3;v0++)p(P(u,_+v0*i/3,l,_+(v0+1)*i/3),5-(3*$+v0+1)*x0,S-1,"wardlawStep")}let b=346.4+(e-1)*i;c.wall(l,b,u,b,S-.3,S+r,s.conc,M0);let E=o(404,349,428,356),Y=346.6,a0=5-(Y-346.4)*(5-S)/(b-346.4)+.9;for(let[$,U,_,Q]of[[407.2,409,408.4,409],[423,424.8,423,423.6]]){c.box($,U,E,6,344.7,Y,s.brick,Gt,null),c.poly([[$,6,Y],[U,6,Y],[U,7,344.7],[$,7,344.7]],[0,1,1],s.stone,M0);for(let[v0,x0]of[[$,-1],[U,1]])c.poly([[v0,6,Y],[v0,7,344.7],[v0,6,344.7]],[x0,0,0],s.stone,M0);p(P($,344.7,U,Y),7,E-1,"wardlawCheek",!1);for(let[v0,x0]of[[_,-1],[Q,1]])c.poly([[v0,E,Y],[v0,E,b],[v0,S+.9,b],[v0,a0,Y]],[x0,0,0],s.concL,ut,3,3);c.poly([[_,a0,Y],[Q,a0,Y],[Q,S+.9,b],[_,S+.9,b]],[0,1,.5],s.stone,M0),c.poly([[_,E,b],[Q,E,b],[Q,S+.9,b],[_,S+.9,b]],[0,0,1],s.concL,M0),p(P(_,Y,Q,b),a0,E-1,"wardlawCheek",!1)}c.box(404.5,427.5,E,S,b,362,s.conc,ut,s.conc,ut,.6,1.5),p(P(404.5,b,427.5,362),S,E-1,"wardlawApron");for(let $ of[405.8,426.2]){let U=b+.6;c.cyl($,U,.1,S,S+3.9,8,s.bronze,M0),c.box($-.28,$+.28,S+3.9,S+4.7,U-.28,U+.28,s.lamp,Ya,null),c.box($-.36,$+.36,S+4.7,S+4.85,U-.36,U+.36,s.bronze,M0,s.bronze,M0),p(P($-.15,U-.15,$+.15,U+.15),S+4.8,S-1,"lantern",!1)}let u0=318;c.box(404.85,423.15,12,27.6,u0,320.5,s.frame,M0,s.frame,M0),c.sign([423.15,u0-.02],[404.85,u0-.02],12.05,13,ve("champs"),s.frame,0,.6,0),c.vquad([422.85,u0-.04],[405.15,u0-.04],13.1,25.2,s.frame,Gn,0,17.7,12.1,[[0,0],[1,0],[1,1],[0,1]]),c.sign([423.15,u0-.02],[404.85,u0-.02],25.3,27.5,ve("header"),s.signNavy,1,.7,.1),c.box(408.5,419.5,27.6,30.2,318.6,319.8,s.signNavy,M0,s.frame,M0),c.sign([419.4,318.58],[408.6,318.58],27.75,30.05,ve("tech"),s.signNavy,1,.8,.12);for(let[$,U,_]of[[423.15,449,"welcome"],[388.3,404.85,"grant"]]){c.box($,U,Ge,22.4,318.2,320,s.frame,M0,s.frame,M0);let Q=U-$-.6;c.sign([($+U+Q)/2,318.18],[($+U-Q)/2,318.18],15.6,17.4,ve(_),s.whiteW,2,0,.4),c.vquad([U-.2,318.17],[$+.2,318.17],17.6,22.2,s.frame,Gn,1,U-$-.4,4.6,[[0,0],[1,0],[1,1],[0,1]])}p(P(388.3,318,449,320.5),27.6,Ge-.5,"board",!1)}{let h=o(436,104,488,166),g=(W,O)=>T(W,O);{let C=6.285714285714286,A=[];for(let S=0;S<7;S++){let t=(S+.5)*C;A.push({t0:t-1.3,t1:t+1.3,y0:g(486,121+t)+.9,y1:6.8}),A.push({t0:t-1.3,t1:t+1.3,y0:8.6,y1:14.6})}Ea(c,[484,121],[484,165],[1,0],h,15.9,A,{wc:s.fbrick,wk:Gt,depth:.4,rc:s.fstone,rk:M0,gc:s.glass,ga:1.3,gb:3,gd:2,sur:.3,sc:s.fstone}),c.box(443.6,484.4,15.9,16.8,121-.4,165+.4,s.fstone,lo,s.roof,ut),c.wall(444,165,444,121,h,15.9,s.fbrick,Gt),c.wall(484,165,444,165,h,11.4,s.fbrick,Gt),c.wall(484,165,444,165,11.4,15.4,s.glass,oe,1.8,4,1),c.wall(484,165,444,165,15.4,15.9,s.fstone,lo),c.wall(444,121,484,121,12.4,15.9,s.fbrick,Gt),p(P(443.6,121,484.4,165),16.8,h-1,"fanning"),c.box(483.6,484.4,16.8,20.2,154,165,s.fbrick,Gt,s.fstone,lo),p(P(483.6,154,484.4,165),20.2,16.8,"fanningBay");for(let S=1;S<7;S++)for(let t of[5.6,13.2]){let e=121+S*C;c.box(484,484.25,t,t+.35,e-.12,e+.12,s.lamp,Ya,null)}}{let t=[];for(let i=0;i<4;i++){let u=(i+.5)*5.25;t.push({t0:u-1.2,t1:u+1.2,y0:g(444+u,104)+.8,y1:10.6})}Ea(c,[444,106],[465,106],[0,-1],h,11.6,t,{wc:s.fbrick,wk:Gt,depth:.4,rc:s.fstone,rk:M0,gc:s.glass,ga:1.2,gb:2.6,gd:2,sur:.28,sc:s.fstone}),c.box(444-.3,465,11.6,12.4,106-.3,121,s.fstone,lo,s.roof,ut),p(P(444,106,465,121),12.4,h-1,"fanningWing");for(let i=1;i<4;i++)c.box(444+i*5.25-.12,444+i*5.25+.12,6,6.35,106-.25,106,s.lamp,Ya,null);let e=437.5,r=107.5;c.wall(e,r,444,r,h,12.4,s.glass,oe,1.2,4.2,2),c.wall(e,121,e,r,h,12.4,s.glass,oe,1.2,4.2,2),c.hrect(e,444,r,121,12.4,!0,s.roof,ut),c.box(e-.4,444,12.4,12.9,r-.4,121,s.fstone,lo,s.roof,ut);for(let i=e+.6;i<444;i+=1.2)c.box(i-.05,i+.05,h,12.4,r-.45,r,s.fframe,M0,null);p(P(e,r,444,121),12.9,h-1,"fanningLobby")}{let S=[],t=[];for(let E=0;E<4;E++){let Y=(E+.5)*4.875;S.push({t0:Y-1.3,t1:Y+1.3,y0:g(465+Y,103.5)+.8,y1:10.4})}for(let E=0;E<3;E++){let Y=(E+.5)*5.166666666666667;t.push({t0:Y-1.3,t1:Y+1.3,y0:g(486.5,105.5+Y)+.8,y1:10.4})}let e={wc:s.fbrick,wk:Gt,depth:.45,rc:s.fstone,rk:M0,gc:s.glass,ga:1.3,gb:2.9,gd:2,sur:.3,sc:s.fstone};Ea(c,[465,105.5],[484.5,105.5],[0,-1],h,11.6,S,e),Ea(c,[484.5,105.5],[484.5,121],[1,0],h,11.6,t,e),c.box(465,484.5+.3,11.6,12.4,105.5-.3,121,s.fstone,lo,s.roof,ut),p(P(465,105.5,484.5,121),12.4,h-1,"fanningCorner");let r=21.2,i=467,u=482.8,l=107,b=117.5;c.wall(i,l,u,l,12.4,r,s.glass,oe,1.05,4.4,1),c.wall(u,l,u,b,12.4,r,s.glass,oe,1.05,4.4,1),c.wall(i,b,i,l,12.4,r,s.glass,oe,1.05,4.4,1),c.sign([481.8,l-.05],[468,l-.05],19.4,20.95,ve("gt"),s.glass,0,.9,0),p(P(i,l,u,b),r,12,"fanningLantern"),c.box(474.5,483.5,12.4,r,b,131,s.fbrick,Gt,null),c.wall(484,b,484,121,12.4,r,s.fbrick,Gt),Ea(c,[484,121],[484,131],[1,0],16.8,r,[{t0:2.05,t1:4.45,y0:17.4,y1:20.4}],e),c.wall(483.5,b,484,b,12.4,r,s.fbrick,Gt),c.wall(484,131,483.5,131,16.8,r,s.fbrick,Gt),p(P(474.5,b,484,131),r,12,"fanningTower"),c.box(466,474.5,h,r,b,127,s.fbrick,Gt,null),p(P(466,b,474.5,127),r,h-1,"fanningCore"),c.box(462.5,487,r,22.1,103,131.5,s.stoneL,lo,s.roof,ut),c.hrect(462.5,487,103,131.5,r,!1,s.soffit,M0),p(P(462.5,103,487,131.5),22.1,r-.3,"fanningRoof")}let G=(W,O)=>{let B=[];for(let C=W;C<O-.1;C+=3.2)B.push([C,Math.min(C+.4,O),1],[C+.4,Math.min(C+3.2,O),0]);return B.filter(C=>C[1]>C[0]+.05)};for(let[W,O,B]of G(456,484.5))for(let[C,A,S]of G(87,106)){let t=[T(W,C),T(O,C),T(O,A),T(W,A)],e=.06;c.poly([[W,t[0]+e,C],[O,t[1]+e,C],[O,t[2]+e,A],[W,t[3]+e,A]],fo,B||S?s.brickD:s.concL,B||S?M0:ut,100,100)}}let L0=(h,g,G,W,O,B,C)=>{let A=-W,S=G,t=4.6,e=.6,r=(l,b,E)=>[h+A*l-G*b,E,g+S*l-W*b],i=s.whiteW;for(let l of[-t,t])for(let b of[0,e])c.beam(r(l,b,O),r(l,b,B),.24,.24,i,M0);let u=(O+B)/2;for(let l of[O+.2,u,B])for(let b of[0,e])c.beam(r(-t,b,l),r(t,b,l),.18,.18,i,M0);for(let l of[0,e])for(let[b,E]of[[O+.2,u],[u,B]])c.beam(r(-t,l,b),r(t,l,E),.12,.12,i,M0),c.beam(r(t,l,b),r(-t,l,E),.12,.12,i,M0);V0(h,g,G,W,5,B,C,.5)},V0=(h,g,G,W,O,B,C,A)=>{let S=-W,t=G,e=(b,E,Y)=>[h+S*b+G*E,Y,g+t*b+W*E],r=0,i=A,u=-.6,l=[e(-O,r,B),e(O,r,B),e(O,i,C),e(-O,i,C)];c.poly(l,[G,-.3,W],s.white,Tn,0,0,0,[[0,0],[1,0],[1,1],[0,1]]),c.poly([e(-O,u,B),e(O,u,B),e(O,u,C),e(-O,u,C)],[-G,0,-W],s.alu,Tn,1,0,0,[[0,0],[1,0],[1,1],[0,1]]),c.poly([e(-O,u,C),e(O,u,C),e(O,i,C),e(-O,i,C)],fo,s.alley,M0),c.poly([e(-O,u,B),e(O,u,B),e(O,r,B),e(-O,r,B)],m1,s.alley,M0),c.poly([e(-O,u,B),e(-O,r,B),e(-O,i,C),e(-O,u,C)],[-S,0,-t],s.alley,M0),c.poly([e(O,u,B),e(O,r,B),e(O,i,C),e(O,u,C)],[S,0,t],s.alley,M0)};for(let h of[205,239,273])L0(325.8,h,1,0,40,45,48.6),p(P(323.6,h-5.2,326.2,h+5.2),48.6,40,"frame",!1),L0(484,h,-1,0,23,28,31.4),p(P(483.6,h-5.2,486.2,h+5.2),31.4,23,"frame",!1);for(let[h,g,G]of[[351,160,42.5],[369,319,42.5],[465,310,29]]){let W=T(h,g)-.3,O=pe-h,B=We-g,C=Math.hypot(O,B),A=O/C,S=B/C;c.cylT(h,g,.55,.32,W,G,10,s.concL,M0),c.beam([h-S*3.4,G-.2,g+A*3.4],[h+S*3.4,G-.2,g-A*3.4],.3,.3,s.white,M0),V0(h+A*.4,g+S*.4,A,S,3.3,G,G+4.2,.9),p(P(h-.6,g-.6,h+.6,g+.6),G,W-1,"pole",!1)}for(let h of[-1,1]){let g=We+h*54.864,G=g+h*1.8,W=yo+3.05;c.cyl(pe,G,.16,yo-.2,W-.24,8,s.post,M0,!0),c.beam([pe,W-.37,G+h*.1],[pe,W,g],.2,.2,s.post,M0),c.beam([pe-2.82,W,g],[pe+2.82,W,g],.14,.14,s.post,M0);for(let O of[pe-2.82,pe+2.82])c.cyl(O,g,.065,W,W+9.14,6,s.post,M0,!0);c.cyl(pe,G,.32,yo-.2,yo+1.9,8,s.signNavy,M0,!0),p(P(pe-.35,G-.35,pe+.35,G+.35),yo+3,yo-1,"goalpost",!1)}let B0=w.terrain,O0=B0.dx,Z0=Math.round((385-B0.x0)/O0),bt=Math.round((450-B0.x0)/O0),pt=Math.round((180-B0.z0)/O0),E0=Math.round((300-B0.z0)/O0),$0=bt-Z0+1,tt=E0-pt+1,I0=new Float32Array($0*tt*3),n0=new Float32Array($0*tt*3),h0=[];for(let h=0;h<tt;h++)for(let g=0;g<$0;g++){let G=Z0+g,W=pt+h,O=(h*$0+g)*3;I0[O]=B0.x0+G*O0,I0[O+1]=Math.max(yo,B0.H[W*B0.nx+G]+.07),I0[O+2]=B0.z0+W*O0,n0[O+1]=1}for(let h=0;h<tt-1;h++)for(let g=0;g<$0-1;g++){let G=h*$0+g,W=G+1,O=G+$0,B=O+1;h0.push(G,O,W,W,O,B)}let C0=new j.BufferGeometry;C0.setAttribute("position",new j.BufferAttribute(I0,3)),C0.setAttribute("normal",new j.BufferAttribute(n0,3)),C0.setIndex(h0),C0.computeBoundingSphere(),p(P(385,180,450,300),yo,yo-3,"field");let d0=w.renderer?.capabilities?.getMaxAnisotropy?.()||4,z0=bl(j,Math.min(8,d0)),K0=w.look.litMaterial({fragmentPars:yl,fragmentMain:Ml,uniforms:{uField:{value:z0},uFC:{value:new j.Vector2(pe,We)},uTurf:{value:w.look.linV("#3B6331")},uTurfB:{value:w.look.linV("#416B36")},uLine:{value:w.look.linV("#E8E8E4")},uGoldF:{value:w.look.linV("#B3A369")},uNavyF:{value:w.look.linV("#1B2A4A")}}}),Y0=new j.Mesh(C0,K0);if(Y0.name="bobby_dodd_field",Y0.matrixAutoUpdate=!1,!xa.tex){let h=new j.CanvasTexture(xa.cv);h.colorSpace=j.NoColorSpace,h.format=j.RedFormat,h.anisotropy=Math.min(8,d0),h.minFilter=j.LinearMipmapLinearFilter,xa.tex=h}let rt=w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; attribute vec2 aT; varying vec4 vK; varying vec2 vUv;",vertexMain:"vK = aK; vUv = aT;",fragmentPars:gl,fragmentMain:wl,uniforms:{uAtlas:{value:xa.tex},uConc:{value:w.look.linV("#B9B7B0")},uMortar:{value:w.look.linV("#C9C1B3")},uStone:{value:w.look.linV("#D2CFC3")},uBronze:{value:w.look.linV("#3E3830")},uGlassLo:{value:w.look.linV("#1F2833")},uGlassHi:{value:w.look.linV("#5E7080")},uFrame:{value:w.look.linV("#2B2E30")},uWhite:{value:w.look.linV("#ECEBE6")},uGold:{value:w.look.linV("#B3A369")},uDark:{value:w.look.linV("#2A2D31")},uPewter:{value:w.look.linV("#3C3F44")},uNavy:{value:w.look.linV("#0E2747")},uLed:{value:w.look.linV("#1E5BD8")},uBand:{value:w.look.linV("#7D7064")}}}),U0=new j.Mesh(c.build(j),rt);U0.name="bobby_dodd",U0.matrixAutoUpdate=!1;let t0=new j.Group;t0.add(U0,Y0),w.castShadow(U0),t0.userData.tris=c.tris+h0.length/3;for(let[h,g]of q)w.collide.addPolygon(new Float32Array(h),g);let K=h=>new Float32Array(h);return w.treeless.push(K(P(384,178,451,302)),K(P(321,170,388,311)),K([331,134,342,123,366,112,441,112,441,182,383,182,370,175]),K(P(446,166,490,304)),K(P(376,296,474,320)),K([379.8,318.45,452,318.45,460.3,334.8,445.5,340.7,432.1,343.9,417.7,345,405.7,344.5,393.2,342.2,371.3,334.3]),K(P(396,343,436,363)),K(P(435,101,489,167)),K(P(455,86,485,106)),K(P(474,300,488,347)),K(P(332.5,150.5,362,173))),t0}var xa=null;function ve(w){return xa||(xa=ml([{key:"header",text:"GEORGIA TECH   YELLOW JACKETS",aspect:18.3/2.2,font:ee,weight:800},{key:"champs",text:"1917     1928     NATIONAL CHAMPIONS     1952     1990",aspect:18.3/.95,font:ee,weight:700},{key:"welcome",text:"WELCOME TO BOBBY DODD STADIUM",aspect:25.25/1.8,font:ee,weight:700},{key:"grant",text:"AT HYUNDAI FIELD",aspect:15.95/1.8,font:ee,weight:700},{key:"git",text:"GEORGIA INSTITUTE OF TECHNOLOGY",aspect:34/1.1,font:ee,weight:600},{key:"football",text:"GEORGIA TECH FOOTBALL",aspect:16.6/1.8,font:ee,weight:800},{key:"wardlaw",text:"WILLIAM C. WARDLAW JR. CENTER",aspect:11.6/.45,font:'Georgia, "Times New Roman", serif',weight:400},{key:"gt",text:"GEORGIA TECH",aspect:14.3/1.6,font:ee,weight:700},{key:"tech",text:"TECH",aspect:2.7/.58,font:b1,weight:700,fill:1.3},{key:"hdr4",text:"GATE 4",aspect:3.35/.44,font:In,weight:700},{key:"hdr5",text:"GATE 5",aspect:6.4/.44,font:In,weight:700},{key:"gate",text:"GATE",aspect:.52/.13,font:ee,weight:800},{key:"n4",text:"4",aspect:.4/.33,font:ee,weight:800,fill:1.2},{key:"n5",text:"5",aspect:.4/.33,font:ee,weight:800,fill:1.2},{key:"no",text:"NO",aspect:.52/.15,font:ee,weight:800},{key:"reentry",text:"RE-ENTRY",aspect:.56/.13,font:ee,weight:800}])),xa.uv[w]}function ml(w){let s=0,c=w.map(o=>{let a=Math.min(2048,Math.round(o.aspect*128)),f=Math.round(a/o.aspect),n={...o,rw:a,rh:f,y0:s};return s+=f+8,n}),q=s,p=document.createElement("canvas");p.width=2048,p.height=q;let P=p.getContext("2d");P.fillStyle="#000",P.fillRect(0,0,2048,q),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle";let d={};for(let o of c){let a=Math.round(o.rh*.74*(o.fill||1));P.font=`${o.weight} ${a}px ${o.font}`;let f=P.measureText(o.text).width,n=Math.min(1,o.rw*.94/f);P.setTransform(n,0,0,1,2048/2,o.y0+o.rh/2+a*.05),P.fillText(o.text,0,0),P.setTransform(1,0,0,1,0,0),d[o.key]=[(2048-o.rw)/2/2048,1-(o.y0+o.rh)/q,(2048+o.rw)/2/2048,1-o.y0/q]}return{cv:p,uv:d,tex:null}}function bl(w,j){let s=18.285714285714285,c=2048/120,q=document.createElement("canvas");q.width=1024,q.height=2048;let p=q.getContext("2d");p.fillStyle="#000",p.fillRect(0,0,1024,2048),p.globalCompositeOperation="lighter";let P=(a,f)=>[(a+28)*s,(f+60)*c];p.fillStyle="#0000ff";for(let a of[-54.864,45.72]){let[f,n]=P(-24.384,a);p.fillRect(f,n,48.768*s,9.144*c)}let d=(a,f,n,m,k,y,x,M,I,L)=>{p.font=`700 100px ${x}`;let z=k/72,H=p.measureText(a).width,F=y/(H*z),[V,l0]=P(f,n),R=z*F;m==="N"?p.setTransform(s*R,0,0,c*z,V,l0):m==="S"?p.setTransform(-s*R,0,0,-c*z,V,l0):m==="E"?p.setTransform(0,c*R,-s*z,0,V,l0):p.setTransform(0,-c*R,s*z,0,V,l0),p.textAlign="center",p.textBaseline="middle",p.lineJoin="round",I&&(p.strokeStyle=I,p.lineWidth=L/z,p.strokeText(a,0,4)),M&&(p.fillStyle=M,p.fillText(a,0,4)),p.setTransform(1,0,0,1,0,0)};d("GEORGIA TECH",0,-50.29,"N",4.6,41.5,b1,"#00ff00","#ff0000",.42),d("GEORGIA TECH",0,50.29,"S",4.6,41.5,b1,"#00ff00","#ff0000",.42),d("TECH",0,0,"E",3,9,b1,"#00ff00","#ff0000",.3);for(let a=10;a<=90;a+=10){let f=-45.72+a*.9144,n=String(a<=50?a:100-a);for(let m of[-1,1]){let k=m*17.069,y=m<0?"E":"W",x=m<0?.78:-.78;if(d(n[0],k,f-x,y,1.83,1.22,ee,"#ff0000",null,0),d(n[1],k,f+x,y,1.83,1.22,ee,"#ff0000",null,0),a!==50){let M=a<50?-1:1,I=f+M*2.05,L=m*(24.384-7.6),[z,H]=P(L,I+M*.46),[F,V]=P(L-.23,I-M*.46),[l0,R]=P(L+.23,I-M*.46);p.fillStyle="#ff0000",p.beginPath(),p.moveTo(z,H),p.lineTo(F,V),p.lineTo(l0,R),p.closePath(),p.fill()}}}let o=new w.CanvasTexture(q);return o.colorSpace=w.NoColorSpace,o.anisotropy=j,o.minFilter=w.LinearMipmapLinearFilter,o.userData.fine=!0,o}function Ea(w,j,T,v,s,c,q,p){let P=Math.hypot(T[0]-j[0],T[1]-j[1]),d=(T[0]-j[0])/P,o=(T[1]-j[1])/P,a=(y,x,M=0)=>[j[0]+d*y+v[0]*M,x,j[1]+o*y+v[1]*M],f=[v[0],0,v[1]],n=(y,x,M,I,L,z,H,F=0,V=0,l0=0)=>{x-y>.01&&I-M>.01&&w.poly([a(y,M,L),a(x,M,L),a(x,I,L),a(y,I,L)],f,z,H,F,V,l0)},m=[];for(let y of q){let x=m.find(M=>Math.abs(M.t0-y.t0)<.01);x||m.push(x={t0:y.t0,t1:y.t1,ws:[]}),x.ws.push(y)}m.sort((y,x)=>y.t0-x.t0);let k=0;for(let y of m){n(k,y.t0,s,c,0,p.wc,p.wk),y.ws.sort((M,I)=>M.y0-I.y0);let x=s;for(let M of y.ws){n(y.t0,y.t1,x,M.y0,0,p.wc,p.wk);let I=-p.depth;if(w.poly([a(M.t0,M.y0,0),a(M.t0,M.y0,I),a(M.t0,M.y1,I),a(M.t0,M.y1,0)],[d,0,o],p.rc,p.rk),w.poly([a(M.t1,M.y0,0),a(M.t1,M.y0,I),a(M.t1,M.y1,I),a(M.t1,M.y1,0)],[-d,0,-o],p.rc,p.rk),w.poly([a(M.t0,M.y1,0),a(M.t1,M.y1,0),a(M.t1,M.y1,I),a(M.t0,M.y1,I)],m1,p.rc,p.rk),w.poly([a(M.t0,M.y0,0),a(M.t1,M.y0,0),a(M.t1,M.y0,I),a(M.t0,M.y0,I)],fo,p.rc,p.rk),n(M.t0,M.t1,M.y0,M.y1,I,p.gc,oe,p.ga,p.gb,p.gd),p.sur){let L=p.sur,z=.05;n(M.t0-L,M.t1+L,M.y1,M.y1+L*1.3,z,p.sc,lo),n(M.t0-L,M.t1+L,M.y0-L,M.y0,z,p.sc,lo),n(M.t0-L,M.t0,M.y0,M.y1,z,p.sc,lo),n(M.t1,M.t1+L,M.y0,M.y1,z,p.sc,lo)}x=M.y1}n(y.t0,y.t1,x,c,0,p.wc,p.wk),k=y.t1}n(k,P,s,c,0,p.wc,p.wk)}var pl=Ea;function vl(){let w=[],j=[],T=[],v=[],s=[],c=[],q=0,p=[0,0],P=(o,a,f,n,m)=>(w.push(o[0],o[1],o[2]),j.push(a[0],a[1],a[2]),T.push(f.r,f.g,f.b),v.push(n[0],n[1],n[2],n[3]),s.push(m[0],m[1]),q++),d={poly(o,a,f,n,m=0,k=0,y=0,x=null){let M=0,I=0,L=0;for(let R=0;R<o.length;R++){let e0=o[R],b0=o[(R+1)%o.length];M+=(e0[1]-b0[1])*(e0[2]+b0[2]),I+=(e0[2]-b0[2])*(e0[0]+b0[0]),L+=(e0[0]-b0[0])*(e0[1]+b0[1])}let z=Math.hypot(M,I,L);if(z<1e-9)return;M/=z,I/=z,L/=z;let H=M*a[0]+I*a[1]+L*a[2]<0;H&&(M=-M,I=-I,L=-L);let F=[n,m,k,y],V=[M,I,L],l0=q;for(let R=0;R<o.length;R++)P(o[R],V,f,F,x?x[R]:p);for(let R=1;R<o.length-1;R++)H?c.push(l0,l0+R+1,l0+R):c.push(l0,l0+R,l0+R+1)},wall(o,a,f,n,m,k,y,x,M=0,I=0,L=0){let z=f-o,H=n-a,F=Math.hypot(z,H)||1;return d.poly([[o,m,a],[f,m,n],[f,k,n],[o,k,a]],[H/F,0,-z/F],y,x,M,I,L,Sa),d},vquad(o,a,f,n,m,k,y,x,M,I){let L=a[0]-o[0],z=a[1]-o[1],H=Math.hypot(L,z)||1;d.poly([[o[0],f,o[1]],[a[0],f,a[1]],[a[0],n,a[1]],[o[0],n,o[1]]],[-z/H,0,L/H],m,k,y,x,M,I)},sign(o,a,f,n,m,k,y,x,M){d.vquad(o,a,f,n,k,fl,y,x,M,[[m[0],m[1]],[m[2],m[1]],[m[2],m[3]],[m[0],m[3]]])},hrect(o,a,f,n,m,k,y,x,M=0,I=0,L=0){d.poly([[o,m,f],[a,m,f],[a,m,n],[o,m,n]],[0,k?1:-1,0],y,x,M,I,L)},hpoly(o,a,f,n){let m=[];for(let M=0;M<o.length;M+=2)m.push({x:o[M],y:o[M+1]});let k=xl(m),y=q,x=[n,0,0,0];for(let M of m)P([M.x,a,M.y],[0,1,0],f,x,p);for(let[M,I,L]of k){let z=m[M].x,H=m[M].y;(m[I].x-z)*(m[L].y-H)-(m[I].y-H)*(m[L].x-z)<0?c.push(y+M,y+I,y+L):c.push(y+M,y+L,y+I)}},box(o,a,f,n,m,k,y,x,M,I=0,L=0,z=0,H=0){d.wall(o,k,o,m,f,n,y,x,L,z,H),d.wall(a,m,a,k,f,n,y,x,L,z,H),d.wall(o,m,a,m,f,n,y,x,L,z,H),d.wall(a,k,o,k,f,n,y,x,L,z,H),M&&d.hrect(o,a,m,k,n,!0,M,I)},cyl(o,a,f,n,m,k,y,x,M=!1){d.cylT(o,a,f,f,n,m,k,y,x,M)},cylT(o,a,f,n,m,k,y,x,M,I=!1){for(let L=0;L<y;L++){let z=L/y*Math.PI*2,H=(L+1)/y*Math.PI*2,F=(z+H)/2;d.poly([[o+Math.cos(z)*f,m,a+Math.sin(z)*f],[o+Math.cos(H)*f,m,a+Math.sin(H)*f],[o+Math.cos(H)*n,k,a+Math.sin(H)*n],[o+Math.cos(z)*n,k,a+Math.sin(z)*n]],[Math.cos(F),0,Math.sin(F)],x,M)}if(I){let L=[];for(let z=0;z<y;z++){let H=z/y*Math.PI*2;L.push([o+Math.cos(H)*n,k,a+Math.sin(H)*n])}d.poly(L,fo,x,M)}},beam(o,a,f,n,m,k){let y=a[0]-o[0],x=a[1]-o[1],M=a[2]-o[2],I=Math.hypot(y,x,M)||1,L=[y/I,x/I,M/I],z=[L[2],0,-L[0]],H=Math.hypot(z[0],z[2]);H<1e-4&&(z=[1,0,0],H=1),z=[z[0]/H,0,z[2]/H];let F=[z[1]*L[2]-z[2]*L[1],z[2]*L[0]-z[0]*L[2],z[0]*L[1]-z[1]*L[0]],V=f/2,l0=n/2,R=(b0,w0,P0)=>[b0[0]+z[0]*w0+F[0]*P0,b0[1]+z[1]*w0+F[1]*P0,b0[2]+z[2]*w0+F[2]*P0],e0=[[V,-l0,V,l0,z],[-V,l0,-V,-l0,[-z[0],-z[1],-z[2]]],[V,l0,-V,l0,F],[-V,-l0,V,-l0,[-F[0],-F[1],-F[2]]]];for(let[b0,w0,P0,A0,p0]of e0)d.poly([R(o,b0,w0),R(a,b0,w0),R(a,P0,A0),R(o,P0,A0)],p0,m,k)},build(o){let a=new o.BufferGeometry;return a.setAttribute("position",new o.Float32BufferAttribute(w,3)),a.setAttribute("normal",new o.Float32BufferAttribute(j,3)),a.setAttribute("color",new o.Float32BufferAttribute(T,3)),a.setAttribute("aK",new o.Float32BufferAttribute(v,4)),a.setAttribute("aT",new o.Float32BufferAttribute(s,2)),a.setIndex(q>65535?new o.Uint32BufferAttribute(c,1):new o.Uint16BufferAttribute(c,1)),a.computeBoundingSphere(),a},get tris(){return c.length/3}};return d}function xl(w){let j=w.length,T=[...Array(j).keys()],v=[],s=0;for(let d=0;d<j;d++){let o=(d+1)%j;s+=w[d].x*w[o].y-w[o].x*w[d].y}let c=s>0?1:-1,q=(d,o,a)=>((w[o].x-w[d].x)*(w[a].y-w[d].y)-(w[o].y-w[d].y)*(w[a].x-w[d].x))*c,p=(d,o,a,f)=>q(o,a,d)>=0&&q(a,f,d)>=0&&q(f,o,d)>=0,P=0;for(;T.length>3&&P++<1e3;){let d=!1;for(let o=0;o<T.length;o++){let a=T[(o+T.length-1)%T.length],f=T[o],n=T[(o+1)%T.length];if(!(q(a,f,n)<=1e-9)&&!T.some(m=>m!==a&&m!==f&&m!==n&&p(m,a,f,n))){v.push([a,f,n]),T.splice(o,1),d=!0;break}}if(!d)break}return T.length===3&&v.push([T[0],T[1],T[2]]),v}var qn=`
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
`,gl=`
varying vec4 vK;
varying vec2 vUv;
uniform sampler2D uAtlas;
uniform vec3 uConc, uMortar, uStone, uBronze, uGlassLo, uGlassHi, uFrame, uWhite, uGold, uDark, uPewter, uNavy, uLed, uBand;
${qn}
`,wl=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float u = abs(n.x) > abs(n.z) ? P.z : P.x;
float au = max(fwidth(u), 1e-4), ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
float glow = 0.0;                          // night light share on this pixel
vec3 glowC = vec3(1.0, 0.62, 0.34);        // warm interiors
float flood = 0.0;                         // the stadium lights on the stands at night
if (kind < 0.5) {
  // ---------------- paint, steel, precast trims
  albedo = base * (0.94 + 0.1 * vnoise(P.xz * 0.7 + P.y * 0.5));
  flood = 0.05;
} else if (kind < 1.5) {
  // ---------------- brick: light mortar, per-brick tint, faded to the average when courses are sub-pixel
  float c = P.y / 0.0677, row = floor(c);
  float bu = u / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  float mode = floor(vK.y + 0.5);
  vec3 bb = base;
  if (mode == 2.0) {
    // banded block (south-east ramp): grey-beige block with dark red brick bands
    bb = mix(base, uBand, step(1.0, mod(P.y + 40.0, 1.6)));
    c = P.y / 0.2; row = floor(c); bu = u / 0.4 + 0.5 * mod(row, 2.0);
    fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  }
  vec3 br = bb * (0.93 + 0.12 * vnoise(vec2(u, P.y) * 0.35));
  vec3 brD = br * (0.87 + 0.22 * hash2(vec2(floor(bu), row)));
  float cs = mode == 2.0 ? 0.2 : 0.0677, bs = mode == 2.0 ? 0.4 : 0.203;
  float joint = max(thin(gridD(c, 1.0) * cs, 0.006, ay), thin(gridD(bu, 1.0) * bs, 0.006, au));
  brD = mix(brD, uMortar, joint);
  albedo = mix(mix(br, uMortar, 0.06), brD, fineB);
  if (mode == 1.0) {
    // Wardlaw's North Avenue front (D16, D17): cast-stone bands, 2x2 windows, the stone field around the brick
    // arrow over the entrance, a brick panel under the arrow for the TECH letters, white tiles
    float band = max(max(inside(P.y, 4.75, 5.2, ay), inside(P.y, 7.9, 8.55, ay)), max(max(inside(P.y, 10.0, 10.5, ay), inside(P.y, 12.6, 13.1, ay)), inside(P.y, 14.45, 15.6, ay)));
    float du = u - 416.0, adu = abs(du);
    float panel = inside(adu, -1.0, 1.8, au) * inside(P.y, 9.9, 10.9, ay);
    float fieldS = inside(P.y, 10.0, 14.45, ay) * inside(adu, -1.0, 3.3, au);
    float tri = step(adu, (14.45 - P.y) * 0.36) * step(10.9, P.y);
    float stone = max(band, fieldS) * (1.0 - tri) * (1.0 - panel);
    albedo = mix(albedo, uStone * (0.95 + 0.08 * vnoise(P.xz * 0.5 + P.y)), stone);
    float px = (fract((adu - 4.4) / 6.4 + 0.5) - 0.5) * 6.4;
    float far = step(3.4, adu);
    float wv = inside(P.y, 10.75, 12.45, ay) * inside(abs(px), -1.0, 1.05, au) * far;
    float wf = inside(P.y, 10.65, 12.55, ay) * inside(abs(px), -1.0, 1.16, au) * far;
    float bars = max(thin(abs(px), 0.04, au), thin(abs(P.y - 11.6), 0.04, ay));
    vec3 g = mix(uGlassLo, uGlassHi, 0.2 + 0.35 * clamp((P.y - 10.75) / 1.7, 0.0, 1.0)) + uHorizon * 0.05;
    albedo = mix(albedo, uBronze, clamp(wf - wv + wv * bars, 0.0, 1.0));
    albedo = mix(albedo, g, wv * (1.0 - bars));
    glow = wv * (1.0 - bars) * step(hash2(vec2(floor((adu - 4.4) / 6.4 + 0.5), sign(du) + 4.0)), 0.6) * 0.4;
    float tq = inside(P.y, 8.9, 9.4, ay) * thin(gridD(du, 1.3), 0.2, au) * inside(adu, -1.0, 4.2, au);
    albedo = mix(albedo, uStone * 1.05, tq);
  }
  flood = 0.04;
} else if (kind < 2.5) {
  // ---------------- glass: mullions every vK.y, transoms every vK.z; style vK.w (0 club and suites, 1 Fanning
  // lantern, 2 storefront and lobby, 3 white-framed)
  float st = floor(vK.w + 0.5);
  float ms = max(vK.y, 0.3), ts = max(vK.z, 0.3);
  float mul = thin(gridD(u, ms), st == 1.0 ? 0.05 : 0.04, au);
  float tr = thin(gridD(P.y, ts), 0.045, ay);
  vec2 cell = vec2(floor(u / ms), floor(P.y / ts));
  float h = hash2(cell + 5.0);
  float fy = fract(P.y / ts);
  vec3 g = mix(uGlassLo, uGlassHi, 0.12 + 0.45 * fy * fy) * (0.85 + 0.25 * h) + uHorizon * 0.07;
  vec3 fr = st == 1.0 || st == 3.0 ? uWhite * 0.8 : uFrame;
  if (st == 1.0) g = mix(g, vec3(0.3, 0.24, 0.17), 0.3);
  albedo = mix(g, fr, max(mul, tr));
  float lit = step(hash2b(cell * 1.37 + 11.0), st == 1.0 ? 0.97 : 0.88);
  glow = (1.0 - max(mul, tr)) * (0.25 + 0.75 * lit) * (st == 1.0 ? 0.6 : 0.24 + 0.08 * hash2(cell + 23.0));
} else if (kind < 4.5) {
  // ---------------- seating: treads (3) and risers (4). vK.y style (0 aluminium benches, 1 chairbacks, 2 walkway),
  // vK.z row axis (0 x, 1 z), vK.w aisle spacing; vUv.x runs front to back (treads) or bottom to top (risers)
  float sty = floor(vK.y + 0.5);
  float ua = vK.z > 0.5 ? P.z : P.x;
  float sp = max(vK.w, 1.0), aw = max(fwidth(ua), 1e-4);
  float ad = abs(fract(ua / sp) - 0.5) * sp;
  float aisle = sty > 1.5 ? 0.0 : 1.0 - smoothstep(0.6 - aw, 0.6 + aw, ad);
  float t = vUv.x, at = max(fwidth(t), 1e-3);
  vec3 conc = uConc * (0.9 + 0.14 * vnoise(P.xz * 1.1 + P.y * 0.7));
  vec3 seatC = base * (0.93 + 0.1 * hash2(vec2(floor(ua / 3.0), floor(P.y * 2.4))));
  float has = (1.0 - aisle) * step(sty, 1.5);
  if (kind < 3.5) {
    float seat = smoothstep(0.5 - at, 0.5 + at, t) * has;
    albedo = mix(conc, seatC, seat);
    albedo *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.12, t));
    albedo = mix(albedo, vec3(0.5, 0.42, 0.1), aisle * (1.0 - smoothstep(0.05 - at, 0.05 + at, t)));
  } else {
    float plank = sty > 0.5 ? smoothstep(0.1 - at, 0.1 + at, t) * (1.0 - 0.75 * thin(gridD(ua, 0.5), 0.035, aw)) : smoothstep(0.62 - at, 0.62 + at, t);
    albedo = mix(conc * 0.76, seatC * (sty > 0.5 ? 0.95 : 1.06), plank * has);
    albedo *= 1.0 - 0.3 * aisle * thin(abs(t - 0.5), 0.05, at);
  }
  flood = 0.3;
} else if (kind < 5.5) {
  // ---------------- concrete and precast: joints every vK.y (horizontal) and vK.z (vertical)
  float hs = max(vK.y, 0.1), vs = max(vK.z, 0.3);
  albedo = base * (0.9 + 0.12 * vnoise(P.xz * 0.9 + P.y * 0.6));
  albedo *= 1.0 - 0.16 * thin(gridD(P.y, hs), 0.02, ay) - 0.12 * thin(gridD(u, vs), 0.02, au);
  flood = 0.08;
} else if (kind < 6.5) {
  // ---------------- stepped precast underside of a deck (vK.y axis, vK.z row depth, vK.w first row) with downlights
  float cz = vK.y > 0.5 ? P.x : P.z, cu = vK.y > 0.5 ? P.z : P.x;
  float rq = (cz - vK.w) / max(vK.z, 0.3), f = fract(rq), ac = max(fwidth(rq), 1e-4);
  albedo = base * (0.8 + 0.2 * smoothstep(0.0, 0.3, f)) * (1.0 - 0.3 * thin(min(f, 1.0 - f), 0.04, ac)) * (0.95 + 0.08 * vnoise(P.xz * 0.4));
  float dl = step(mod(floor(rq), 3.0), 0.5) * (1.0 - smoothstep(0.1, 0.2, length(vec2(gridD(cu, 6.4), (f - 0.5) * vK.z))));
  glow = dl * 2.4; glowC = vec3(1.0, 0.8, 0.55);
} else if (kind < 7.5) {
  // ---------------- LED screen (vK.y 0) and wing panels (1): a generic navy and gold pattern, no marks.
  // vK.z, vK.w: panel size in metres
  vec2 q = vUv * vec2(vK.z, vK.w);
  vec3 c;
  if (vK.y < 0.5) {
    vec2 cell = floor(q / vec2(0.9, 0.78));
    float hc = hash2(cell + 13.0);
    float br = 0.5 + 0.5 * cos(6.2832 * (hc + uTime * 0.17));
    float sweep = smoothstep(0.55, 0.62, fract((q.x * 0.55 + q.y * 0.9) / 7.0 - uTime * 0.05));
    float edge = clamp(thin(gridD(q.x, 0.9), 0.05, max(fwidth(q.x), 1e-4)) + thin(gridD(q.y, 0.78), 0.05, max(fwidth(q.y), 1e-4)), 0.0, 1.0);
    c = mix(uNavy * (0.8 + 0.6 * br), uGold * (0.8 + 0.3 * br), sweep);
    c *= 1.0 - 0.35 * edge;
    float fr = 1.0 - inside(vUv.x, 0.025, 0.975, max(fwidth(vUv.x), 1e-4)) * inside(vUv.y, 0.035, 0.965, max(fwidth(vUv.y), 1e-4));
    c = mix(c, uGold, fr * 0.85);
  } else {
    float ch = abs(fract(q.y / 2.2 + abs(q.x - vK.z * 0.5) / 4.4 - uTime * 0.03) - 0.5);
    c = mix(uNavy * 1.2, uGold, smoothstep(0.3, 0.34, ch) * 0.85);
  }
  albedo = c * 0.3;
  emissive += c * (0.5 + 0.5 * uNight);
} else if (kind < 8.5) {
  // ---------------- text panels from the atlas: vK.y colour (0 white, 1 gold, 2 dark, 3 pewter), vK.z letter glow,
  // vK.w background glow (night)
  float m = texture2D(uAtlas, vUv).r;
  float ci = floor(vK.y + 0.5);
  vec3 tc = ci < 0.5 ? uWhite : ci < 1.5 ? uGold : ci < 2.5 ? uDark : uPewter;
  vec3 bgc = base * (0.95 + 0.06 * vnoise(P.xz + P.y));
  albedo = mix(bgc, tc, m);
  emissive += (tc * m * vK.z * (0.35 + 0.65 * uNight) + bgc * (1.0 - m) * vK.w * uNight) * 0.9;
  flood = 0.04;
} else if (kind < 9.5) {
  // ---------------- LED flood banks: rows of round heads, warm white when lit at night
  vec2 g2 = vec2(gridD(vUv.x * 8.0, 0.62), gridD(vUv.y * 4.0, 0.62));
  float head = 1.0 - smoothstep(0.2, 0.27, length(g2));
  albedo = mix(base * 0.45, vec3(0.6, 0.64, 0.66), head);
  glow = head * 2.4 * step(vK.y, 0.5); glowC = vec3(1.0, 0.88, 0.66);
  if (vK.y > 0.5) albedo = mix(base * 0.55, base, head);
} else if (kind < 10.5) {
  // ---------------- blue LED ribbon with a slow crawl of light dashes
  float dash = step(0.55, hash2(vec2(floor((u - uTime * 1.2) / 0.45), 3.0))) * inside(vUv.x, 0.3, 0.7, max(fwidth(vUv.x), 1e-4));
  vec3 c = mix(uLed, vec3(0.8, 0.84, 0.9), dash * 0.6);
  albedo = c * 0.3;
  emissive += c * (0.45 + 0.55 * uNight);
} else if (kind < 11.5) {
  // ---------------- cast stone and white precast with joints
  albedo = base * (0.93 + 0.1 * vnoise(P.xz * 0.8 + P.y * 0.7)) * (1.0 - 0.12 * max(thin(gridD(P.y, 0.61), 0.012, ay), thin(gridD(u, 1.22), 0.012, au)));
  flood = 0.06;
} else if (kind < 12.5) {
  // ---------------- railing and mesh panels (vUv.x bottom to top): top and bottom rails, pickets, posts
  float rl = 1.0 - inside(vUv.x, 0.07, 0.93, max(fwidth(vUv.x), 1e-4));
  float pk = thin(gridD(u, 0.14), 0.016, au), pst = thin(gridD(u, 2.4), 0.05, au);
  albedo = base * mix(0.42, 1.0, max(clamp(rl + pk + pst, 0.0, 1.0), 0.3));
  flood = 0.08;
} else if (kind < 13.5) {
  // ---------------- Ring of Honor fascia: white with gold name plates (letter-like strokes, not real words)
  float pu = (fract(u / 7.2) - 0.5) * 7.2;
  float av = max(fwidth(vUv.x), 1e-4);
  float plate = inside(abs(pu), -1.0, 2.6, au) * inside(vUv.x, 0.25, 0.75, av);
  float lt = step(0.22, hash2(vec2(floor(u / 0.3), floor(u / 7.2) + 5.0))) * inside(fract(u / 0.3), 0.12, 0.82, au / 0.3);
  albedo = mix(base * (0.95 + 0.05 * vnoise(P.xz)), uGold * 0.9, plate * lt);
  emissive += uGold * plate * lt * 0.3 * uNight;
  flood = 0.1;
} else if (kind < 14.5) {
  // ---------------- lamps and sconces
  albedo = base;
  glow = 1.6; glowC = vec3(1.0, 0.7, 0.4);
} else {
  // ---------------- expanded-metal gate leaves: a frame, a middle rail and a diamond mesh (vUv 0..1 across and up,
  // vK.y and vK.z the leaf's width and height in metres); the mesh fades to its average when sub-pixel
  vec2 q = vUv * vec2(vK.y, vK.z);
  vec2 aq = max(fwidth(q), vec2(1e-4));
  float fr = 1.0 - inside(q.x, 0.06, vK.y - 0.06, aq.x) * inside(q.y, 0.06, vK.z - 0.06, aq.y);
  float mid = thin(abs(q.y - vK.z * 0.46), 0.035, aq.y);
  vec2 d = vec2(q.x / 0.1 + q.y / 0.05, q.x / 0.1 - q.y / 0.05);
  float ad = max(fwidth(d.x), 1e-4);
  float strand = max(thin(gridD(d.x, 1.0), 0.16, ad), thin(gridD(d.y, 1.0), 0.16, ad));
  strand = mix(0.55, strand, clamp(0.35 / ad - 0.5, 0.0, 1.0));
  albedo = mix(mix(base, uConc * 0.55, 0.6), base * 0.8, strand);   // the gaps show the light paving behind
  albedo = mix(albedo, base, max(fr, mid));
  flood = 0.05;
}
emissive += glowC * glow * uNight + albedo * flood * uNight;
`,yl=`
uniform sampler2D uField;
uniform vec2 uFC;
uniform vec3 uTurf, uTurfB, uLine, uGoldF, uNavyF;
${qn}
`,Ml=`
vec2 f = vWorld.xz - uFC;
float ax = max(fwidth(f.x), 1e-4), az = max(fwidth(f.y), 1e-4);
vec3 tx = texture2D(uField, vec2((f.x + 28.0) / 56.0, 1.0 - (f.y + 60.0) / 120.0)).rgb;
float fop = inside(f.x, -24.384, 24.384, ax) * inside(f.y, -54.864, 54.864, az);
float bord = inside(f.x, -26.213, 26.213, ax) * inside(f.y, -56.693, 56.693, az) * (1.0 - fop);
float play = inside(abs(f.y), -1.0, 45.72, az);
float stripe = mod(floor((f.y + 45.72) / 4.572), 2.0) * play * fop;
vec3 turf = mix(uTurf, uTurfB, stripe) * (0.93 + 0.1 * vnoise(vWorld.xz * 0.8));
float across = inside(f.x, -24.384, 24.384, ax);
float goal = thin(abs(abs(f.y) - 45.72), 0.1, az) * across;
float yl = thin(gridD(f.y + 45.72, 4.572), 0.05, az) * inside(abs(f.y), -1.0, 45.8, az) * across;
float yd = thin(gridD(f.y + 45.72, 0.9144), 0.05, az) * inside(abs(f.y), -1.0, 45.3, az);
float hs = yd * (inside(abs(f.x), 5.79, 6.4, ax) + inside(abs(f.x), 23.67, 24.28, ax));
float pat = thin(abs(abs(f.y) - 42.977), 0.05, az) * inside(abs(f.x), -1.0, 0.305, ax);
float wht = clamp(bord + goal + yl + hs + pat + tx.r, 0.0, 1.0);
vec3 c = mix(turf, uNavyF * (0.95 + 0.07 * vnoise(vWorld.xz * 0.6)), tx.b);
c = mix(c, uLine * (0.96 + 0.04 * vnoise(vWorld.xz * 3.0)), wht);
c = mix(c, uGoldF, tx.g);
albedo = c;
emissive += c * mix(1.0, 0.45, max(wht, tx.g)) * uNight;
`;var $n={};Se($n,{build:()=>Tl,meta:()=>kl});var kl={key:"tech_square",name:"Tech Square",osmIds:["r3321072","r3321073","w179047236","w42706834","w42706863","r3321074"],anchor:[760,-215],facts:["Opened in 2003, when Georgia Tech crossed the Downtown Connector into Midtown","Glass corner lanterns mark 5th & Spring","The hotel has 8 floors and 252 rooms","Barnes & Noble here is the Georgia Tech bookstore"]},Te=1,Al=2,p1=3,Cl=4,Ke=5,_n=6,xt=7,zl=8,_1=[5.6,5.6,5.6,5.6,5,5.6],Bl=[6.4,6.4,6.4,6.4,5.6,6.4],Pl=[3.4,4.1,3.8,3.75,3.8,3.75],O1=[23.4,14.6,17.8,17.65,13.2,17.65],Pt=[30.6,18,22,22.4,18,22.4],jn=[3,4.2,3.4,3.6,3.6,4.8],Dl=[.55,.78,.5,.5,.48,.8],Sl=[0,0,1,1,0,0],El=[0,1,1,1,1,1],R1="#A0644F",On="#9C6148",Fa="#9C6148",Le="#945F43",Un="#956A52",v1="#D4B57C",oa="#D2CBC6",x1="#1F2B45",g1="#214A33",Fl="#2D3B4C",Wl=[755,-147,705.4,-147,705.8,-185,735.7,-184.5,736,-207.9,705.9,-208.4,706.1,-228.6,765,-227.2,765.1,-225.7,775.2,-225.7,774.2,-174.8,755.5,-175.5],I1=[706.1,-228.6,765,-227.2,765.1,-225.7,775.2,-225.7,775.11,-221.2,774.2,-174.8,755.5,-175.5,755.9,-207.6,736,-207.92,705.9,-208.4],q1=[705.4,-147,705.8,-185,735.7,-184.5,736,-207.9,755.9,-207.6,755.5,-175.5,755,-147],w1=[670,-141.3,670,-142.3,674.3,-142.2,672.8,-153,666.1,-153,666.1,-161.3,663.3,-161.3,663.87,-216,664,-228.88,676,-228.61,699.1,-228.1,698.8,-209.2,696.4,-209.2,695.8,-188.6,706,-188.4,705.3,-140.7],Gl=[664,-228.88,676,-228.61,676,-216,664,-216],ga=[662.6,-230.3,676.8,-229.5,676.8,-215.4,662.6,-215.4],ja=[835.7,-166.7,833.7,-166.8,833.6,-163.8,831.1,-162.3,831.6,-161.4,827.3,-159.2,824.4,-159.3,820.9,-157.5,821,-161.2,817.8,-161.2,817.7,-154.2,806.9,-154.4,806.9,-153.6,802.3,-153.6,803.5,-218.2,805.3,-218.1,805.4,-224.2,814,-224.1,814,-225.3,833.8,-224.9,833.6,-216.7,836.5,-217.2,836.4,-212.4,835.5,-212.4,835.5,-210.6,836.4,-210.6,836.19,-197.5],Va=[878.2,-210.6,878.3,-206.8,880.9,-206.9,880.8,-209.3,881.7,-209.4,883,-173,912.3,-170.3,911.8,-143.5,807,-145.4,807.5,-151.2,806.4,-151.3,806.4,-152.8,802.3,-152.8,802.3,-153.6,806.9,-153.6,806.9,-154.4,817.7,-154.2,817.8,-161.2,821,-161.2,820.9,-157.5,824.4,-159.3,827.3,-159.2,831.6,-161.4,831.1,-162.3,833.6,-163.8,833.7,-166.8,837.4,-166.6,837.4,-168,870.6,-167.4,872,-197.6,840.9,-196.6,840.9,-198.2,841.4,-198.3,840,-217.1,840.6,-217.2,840.4,-220.6,841.3,-220.7,841.1,-224.8,879.4,-224.1,879.2,-210.7],H1=[759.3,-125.2,759.4,-126.7,770.2,-126.6,770.3,-129.3,773.8,-129.1,772.5,-94.9,773.1,-89.7,772.6,-63.8,769.9,-63.8,769.8,-61.1,758.2,-61.4,758.3,-62.6,753.3,-63.2,754.8,-125.4],y1=[685.5,-141.1,705.3,-140.7,705.4,-147,752.1,-146.9,752,-140.6,755.1,-140.4,753.3,-62.5,746.3,-62.6,746.3,-61.4,698.3,-62.2,691.5,-62.4,691.5,-63.6,684.5,-63.9],gt=(w,j,T,v)=>[w,T,j,T,j,v,w,v],U1=(w,j,T,v)=>[w,j,T,v].map(s=>s.toFixed(1)).join(),Yn=w=>{let j=new Set,T=w.length/2;for(let v=0;v<T;v++){let s=(v+1)%T;j.add(U1(w[v*2],w[v*2+1],w[s*2],w[s*2+1]))}return j};async function Tl(w){let{THREE:j,look:T}=w,v=w.heightAt,s=w.terrain,c=J=>new Float32Array(J),q=J=>s.ringStats(c(J)),p=0,P=0,d=0,o=J=>p+J,a=J=>{let c0=q(J);p=c0.median,P=c0.min-1.5},f=()=>d=(d+.618034)%1,n={p:[],n:[],c:[],a:[],q:[],g:[],i:[],nv:0},m=[255,255,255],k=xt,y=[0,0,0,0],x=(J,c0,N=[0,0,0,0])=>{k=J,m=[1,3,5].map(Z=>parseInt(c0.slice(Z,Z+2),16)),y=N.map(Z=>Math.round(Math.max(0,Math.min(1,Z))*255))};function M(J,c0,N,Z,o0,s0,i0,k0,y0){return n.p.push(J,c0,N),n.n.push(Z,o0,s0),n.c.push(m[0],m[1],m[2]),n.a.push(i0,k0,y0,k),n.q.push(y[0],y[1],y[2],y[3]),n.g.push(v(J,N)-p),n.nv++}function I(J,c0,N,Z,o0,s0){let i0=n.p,k0=i0[J*3],y0=i0[J*3+1],N0=i0[J*3+2],F0=i0[c0*3]-k0,W0=i0[c0*3+1]-y0,X0=i0[c0*3+2]-N0,ot=i0[N*3]-k0,Q0=i0[N*3+1]-y0,ht=i0[N*3+2]-N0;(W0*ht-X0*Q0)*Z+(X0*ot-F0*ht)*o0+(F0*Q0-W0*ot)*s0<0?n.i.push(J,N,c0):n.i.push(J,c0,N)}function L(J,c0){let N=0,Z=0,o0=0;for(let k0=0;k0<4;k0++){let y0=J[k0],N0=J[(k0+1)%4];N+=(y0[1]-N0[1])*(y0[2]+N0[2]),Z+=(y0[2]-N0[2])*(y0[0]+N0[0]),o0+=(y0[0]-N0[0])*(y0[1]+N0[1])}let s0=Math.hypot(N,Z,o0)||1;N/=s0,Z/=s0,o0/=s0,N*c0[0]+Z*c0[1]+o0*c0[2]<0&&(N=-N,Z=-Z,o0=-o0);let i0=J.map(k0=>M(k0[0],k0[1],k0[2],N,Z,o0,k0[0]+k0[2],k0[1]-p,0));I(i0[0],i0[1],i0[2],N,Z,o0),I(i0[0],i0[2],i0[3],N,Z,o0)}function z(J,c0,N,Z,o0,s0,i0,k0,y0=0,N0=0){let F0=N-J,W0=Z-c0,X0=Math.hypot(F0,W0);if(X0<.01)return;let ot=W0/X0,Q0=-F0/X0,ht=N0||X0,D=M(J,o0,c0,ot,0,Q0,y0,o0-p,ht),X=M(N,s0,Z,ot,0,Q0,y0+X0,s0-p,ht),r0=M(N,k0,Z,ot,0,Q0,y0+X0,k0-p,ht),g0=M(J,i0,c0,ot,0,Q0,y0,i0-p,ht);I(D,X,r0,ot,0,Q0),I(D,r0,g0,ot,0,Q0)}function H(J,c0,N,Z,o0,s0){let i0=Math.hypot(N-J,Z-c0),k0=Math.max(1,Math.ceil(i0/6));for(let y0=0;y0<k0;y0++){let N0=y0/k0,F0=(y0+1)/k0;z(J+(N-J)*N0,c0+(Z-c0)*N0,J+(N-J)*F0,c0+(Z-c0)*F0,o0,o0,s0,s0,i0*N0,i0)}}function F(J,c0,N){let Z=[];for(let s0=0;s0<J.length;s0+=2)Z.push(new j.Vector2(J[s0],J[s0+1]));let o0=n.nv;for(let s0 of Z){let i0=c0(s0.x,s0.y);M(s0.x,i0,s0.y,N[0],N[1],N[2],s0.x,i0-p,0)}for(let s0 of j.ShapeUtils.triangulateShape(Z,[]))I(o0+s0[0],o0+s0[1],o0+s0[2],N[0],N[1],N[2])}let V=(J,c0,N=!0)=>F(J,()=>c0,[0,N?1:-1,0]);function l0(J,c0,N=!0){let Z=[];for(let o0=0;o0<J.length;o0+=2)Z.push(new j.Vector2(J[o0],J[o0+1]));for(let o0 of j.ShapeUtils.triangulateShape(Z,[])){let s0=o0.map(X0=>[Z[X0].x,c0(Z[X0].x,Z[X0].y),Z[X0].y]),i0=[1,2].map(X0=>[0,1,2].map(ot=>s0[X0][ot]-s0[0][ot])),k0=i0[0][1]*i0[1][2]-i0[0][2]*i0[1][1],y0=i0[0][2]*i0[1][0]-i0[0][0]*i0[1][2],N0=i0[0][0]*i0[1][1]-i0[0][1]*i0[1][0],F0=Math.hypot(k0,y0,N0)*(y0<0===N?-1:1)||1;k0/=F0,y0/=F0,N0/=F0;let W0=s0.map(X0=>M(X0[0],X0[1],X0[2],k0,y0,N0,X0[0],X0[1]-p,0));I(W0[0],W0[1],W0[2],k0,y0,N0)}}function R(J,c0,N,Z,o0,s0,i0,k0,y0=!0){let N0=Z,F0=-N,W0=(ot,Q0,ht)=>[J+N*ot+N0*Q0,ht,c0+Z*ot+F0*Q0],X0=[[-o0,-s0],[o0,-s0],[o0,s0],[-o0,s0]];for(let ot=0;ot<4;ot++){let Q0=X0[ot],ht=X0[(ot+1)%4],D=(Q0[0]+ht[0])/2,X=(Q0[1]+ht[1])/2;L([W0(Q0[0],Q0[1],i0),W0(ht[0],ht[1],i0),W0(ht[0],ht[1],k0),W0(Q0[0],Q0[1],k0)],[N*D+N0*X,0,Z*D+F0*X])}L(X0.map(([ot,Q0])=>W0(ot,Q0,k0)),[0,1,0]),y0&&L(X0.map(([ot,Q0])=>W0(ot,Q0,i0)),[0,-1,0])}function e0(J,c0,N,Z,o0,s0=8){for(let i0=0;i0<s0;i0++){let k0=i0/s0*Math.PI*2,y0=(i0+1)/s0*Math.PI*2,N0=(k0+y0)/2;L([[J+Math.cos(k0)*N,Z,c0+Math.sin(k0)*N],[J+Math.cos(y0)*N,Z,c0+Math.sin(y0)*N],[J+Math.cos(y0)*N,o0,c0+Math.sin(y0)*N],[J+Math.cos(k0)*N,o0,c0+Math.sin(k0)*N]],[Math.cos(N0),0,Math.sin(N0)])}}function b0(J,c0,N,Z,o0,s0,i0){let k0=Math.hypot(N-J,Z-c0),y0=(N-J)/k0,N0=(Z-c0)/k0,F0=N0*i0,W0=-y0*i0,X0=[[J+F0,c0+W0,o0],[N+F0,Z+W0,s0],[N-F0,Z-W0,s0],[J-F0,c0-W0,o0]];for(let ot=0;ot<4;ot++){let Q0=X0[ot],ht=X0[(ot+1)%4],D=v(Q0[0],Q0[1]),X=v(ht[0],ht[1]);z(Q0[0],Q0[1],ht[0],ht[1],D-.3,X-.3,D+Q0[2],X+ht[2])}L(X0.map(ot=>[ot[0],v(ot[0],ot[1])+ot[2],ot[1]]),[0,1,0])}function w0(J,c0,N,Z,o0,s0){let i0=(F0,W0,X0)=>{let ot=[F0];for(let Q0=Math.floor((F0-X0)/s.dx)+1;X0+Q0*s.dx<W0-.05;Q0++)X0+Q0*s.dx>F0+.05&&ot.push(X0+Q0*s.dx);return ot.push(W0),ot},k0=i0(J,c0,s.x0),y0=i0(N,Z,s.z0);x(_n,s0);let N0=n.nv;for(let F0 of y0)for(let W0 of k0)M(W0,v(W0,F0)+o0,F0,0,1,0,W0,0,0);for(let F0=0;F0<y0.length-1;F0++)for(let W0=0;W0<k0.length-1;W0++){let X0=N0+F0*k0.length+W0,ot=X0+1,Q0=X0+k0.length,ht=Q0+1;I(X0,Q0,ot,0,1,0),I(ot,Q0,ht,0,1,0)}}function P0(J,c0,N,Z,o0,s0){let i0=Math.hypot(N-J,Z-c0),k0=(N-J)/i0,y0=(Z-c0)/i0,N0=y0,F0=-k0,W0=Math.max(1,Math.round(i0/jn[o0])),X0=i0/W0,ot=o(_1[o0]-.5),Q0=o(_1[o0]-1.3),ht=1.5;if(X0<2.5)return;x(zl,s0);let D=(X,r0,g0)=>[J+k0*X+N0*r0,g0,c0+y0*X+F0*r0];for(let X=0;X<W0;X++){if(X%5===4)continue;let r0=X*X0+.45,g0=(X+1)*X0-.45;L([D(r0,.05,ot),D(g0,.05,ot),D(g0,ht,Q0),D(r0,ht,Q0)],[N0,1,F0]),L([D(r0,.05,ot-.12),D(g0,.05,ot-.12),D(g0,ht,Q0-.12),D(r0,ht,Q0-.12)],[-N0,-1,-F0]),L([D(r0,ht,Q0),D(g0,ht,Q0),D(g0,ht,Q0-.32),D(r0,ht,Q0-.32)],[N0,0,F0]);for(let[D0,_0]of[[r0,-1],[g0,1]]){let q0=[D(D0,.05,ot),D(D0,ht,Q0),D(D0,ht,Q0-.32)].map(lt=>M(lt[0],lt[1],lt[2],k0*_0,0,y0*_0,0,0,0));I(q0[0],q0[1],q0[2],k0*_0,0,y0*_0)}}}function A0(J,c0,N,Z,o0,s0,i0=2.2){let k0=Math.hypot(N-J,Z-c0),y0=(N-J)/k0,N0=(Z-c0)/k0,F0=N0,W0=-y0,X0=Math.max(1,Math.round(k0/3.6));x(xt,"#E8E8E3");for(let ot=0;ot<=X0;ot++){let Q0=.3+(k0-.6)*ot/X0,ht=J+y0*Q0,D=c0+N0*Q0;R(ht+F0*.3,D+W0*.3,y0,N0,.1,.1,o(o0),o(s0),!1),R(ht+F0*(i0-1)/2,D+W0*(i0-1)/2,F0,W0,(i0+1)/2,.08,o(s0-.38),o(s0))}for(let ot of[i0-.1,i0*.72,i0*.44,i0*.16])R(J+y0*k0/2+F0*ot,c0+N0*k0/2+W0*ot,y0,N0,k0/2,.07,o(s0-.3),o(s0-.12))}function p0(J,c0,N){let Z=J.length/2;for(let o0=0;o0<Z;o0++){let s0=(o0+1)%Z,i0=J[o0*2],k0=J[o0*2+1],y0=J[s0*2],N0=J[s0*2+1],F0=Math.hypot(y0-i0,N0-k0);if(F0<.05)continue;let W0=N((N0-k0)/F0,-(y0-i0)/F0,(i0+y0)/2,(k0+N0)/2,F0,i0,k0,y0,N0);W0&&(x(W0.k,W0.hex,W0.q),H(i0,k0,y0,N0,W0.y0??P,W0.y1??c0),W0.awn&&F0>4&&P0(i0,k0,y0,N0,W0.b,W0.awn),W0.perg&&F0>4&&A0(i0,k0,y0,N0,W0.perg[0],W0.perg[1]))}}let S0=(J,c0,N,Z={})=>({k:Te,b:J,hex:N,q:[J/255,f(),c0,N===v1?1:0],...Z}),L0=(J,c0)=>()=>({k:xt,hex:J,q:[0,0,0,0],y0:c0}),V0=(J,c0,N,Z)=>{p0(J,N,L0(Z,c0)),V(J,N)},B0=(J,c0,N,Z)=>x(Al,J,[c0/4,f(),Z,N/8]),O0=(J,c0,N)=>x(p1,oa,[J,f(),c0/50,N/8]);function Z0(J,c0,N,Z,o0){let s0=[[J,N],[c0,N],[c0,Z],[J,Z]];x(xt,"#E4E3DF"),L(s0.map(([i0,k0])=>[i0,o0(i0,k0)+.1,k0]),[0,1,0]),L(s0.map(([i0,k0])=>[i0,o0(i0,k0)-.6,k0]),[0,-1,0]);for(let i0=0;i0<4;i0++){let[k0,y0]=s0[i0],[N0,F0]=s0[(i0+1)%4];z(k0,y0,N0,F0,o0(k0,y0)-.6,o0(N0,F0)-.6,o0(k0,y0)+.1,o0(N0,F0)+.1)}}let bt=w.collide,pt=J=>`tech_square:${J}`,E0=(J,c0,N,Z,o0=!0)=>bt.addPolygon(c(J),{top:c0,bottom:N,id:pt(Z),walkable:o0}),$0=(J,c0,N,Z,o0,s0)=>bt.addCircle(J,c0,N,{top:Z,bottom:o0,id:pt(s0),walkable:!1},8),tt=J=>J.forEach(([c0,N],Z)=>{V0(c0,o(I0-.3),o(I0+N),"#A9A9A4"),E0(c0,o(I0+N),o(I0-1),`${n0}-roofbox${Z}`)}),I0=0,n0="";a(Wl);let h0=p,C0=P;p0(I1,o(Pt[0]),(J,c0,N,Z,o0)=>N>765.5&&Z<-221.1?null:o0<2?S0(0,1,oa):c0<-.9||J>.9?S0(0,1,R1,{awn:x1,perg:[O1[0],Pt[0]+2.4]}):N>736&&N<756&&Z>-208?S0(0,0,R1,{y0:o(17.6)}):S0(0,c0>.9&&N>756?1:0,R1)),x(Te,oa,[0,f(),1,0]),H(775.2,-221.2,775.11,-221.2,P,o(Pt[0])),x(Ke,"#8E8C86",[0,f(),0,0]),V(I1,o(Pt[0]-.05));let d0=765.1,z0=775.2,K0=-225.7,Y0=-221.2,rt=-222.7,U0=J=>o(34.5+5*(J-d0)/(z0-d0));x(Te,oa,[0,f(),1,0]),H(d0,K0,z0,K0,P,o(6.5)),H(z0,K0,z0,Y0,P,o(6.5)),B0("#4A5860",1.45,3.4,0),z(d0,K0,z0,K0,o(6.5),o(6.5),U0(d0),U0(z0)),z(d0,Y0,d0,K0,o(Pt[0]),o(Pt[0]),U0(d0),U0(d0)),z(z0,rt,z0,Y0,o(6.5),o(6.5),U0(z0),U0(z0)),z(z0,K0,z0,rt,o(34),o(34),U0(z0),U0(z0)),O0(1,33,3.4),z(z0,K0,z0,rt,o(6.5),o(6.5),o(34),o(34)),z(z0,Y0,d0,Y0,o(Pt[0]),o(Pt[0]),U0(z0),U0(d0)),Z0(d0-.05,z0+.05,K0-.05,Y0+.05,J=>U0(J));let t0=K0-1.1,K=6.5,h=7.5;x(xt,"#E9E7E1"),V(gt(d0+.2,z0-.2,t0,K0),o(h)),x(xt,"#DAD6CC",[.3,0,0,0]),V(gt(d0+.2,z0-.2,t0,K0),o(K),!1),x(xt,"#EEECE6",[.28,0,0,0]),z(d0+.2,t0,z0-.2,t0,o(K),o(K),o(h),o(h)),z(d0+.2,K0,d0+.2,t0,o(K),o(K),o(h),o(h)),z(z0-.2,t0,z0-.2,K0,o(K),o(K),o(h),o(h)),x(xt,"#C9A227",[.15,0,0,0]),z(d0+.2,t0-.12,z0-.2,t0-.12,o(K+.14),o(K+.14),o(K+.26),o(K+.26)),x(xt,"#9FB2B8",[.1,0,0,0]),R(770.15,K0-1,1,0,2.6,1,o(4),o(4.15)),x(xt,x1),R(775.6,-200,1,0,.9,.15,o(9),o(16)),x(xt,"#B3A369",[.1,0,0,0]),R(776.58,-200,1,0,.08,.17,o(9),o(16)),I0=Pt[0],n0="hotel",tt([[gt(718,732,-222,-214),2.6],[gt(757,764,-200,-186),3.2]]),p0(q1,o(Pt[1]),(J,c0,N,Z)=>J<-.9&&N<707||Z<-190&&N>745?null:c0>.9?S0(1,0,On,{y0:o(14.5)}):S0(1,J>.9?1:0,On)),x(Ke,"#8E8C86",[0,f(),0,0]),V(q1,o(Pt[1]-.05)),I0=Pt[1],tt([[gt(712,728,-175,-158),1.8]]);let g=v(762,-160);x(xt,"#E6E5E0",[.12,0,0,0]),R(758.2,-161.5,0,1,11,2.7,g+4.5,g+4.9),x(xt,"#E6E5E0");for(let J of[-171,-164.5,-158,-152])e0(760.5,J,.16,v(760.5,J)-.3,g+4.5),$0(760.5,J,.2,g+4.5,g-2,`fcanopy${J}`);w0(755.6,777,-175.4,-141,.09,"#9A6250");let G=v(768,-151),W=G+5.9,O=3.2,B=6,C=(B*B+O*O)/(2*O),A=Math.asin(B/C),S=[];for(let J=0;J<=8;J++){let c0=-A+2*A*J/8;S.push([768+C*Math.sin(c0),W+O-C*(1-Math.cos(c0)),Math.sin(c0),Math.cos(c0)])}let t=-165.5,e=-136.5;for(let J=0;J<8;J++){let[c0,N,Z,o0]=S[J],[s0,i0,k0,y0]=S[J+1],N0=(Z+k0)/2,F0=(o0+y0)/2;x(xt,"#EDEDE8"),L([[c0,N,t],[s0,i0,t],[s0,i0,e],[c0,N,e]],[N0,F0,0]),x(xt,"#D9D9D3",[.3,0,0,0]),L([[c0,N-.1,t],[s0,i0-.1,t],[s0,i0-.1,e],[c0,N-.1,e]],[-N0,-F0,0]),x(xt,"#E6E6E1");for(let W0=0;W0<=8;W0++){let X0=t+.3+(e-t-.6)*W0/8,ot=[c0,N-.1],Q0=[s0,i0-.1],ht=[c0-Z*.5,N-.1-o0*.5],D=[s0-k0*.5,i0-.1-y0*.5];for(let X of[-.08,.08])L([[ot[0],ot[1],X0+X],[Q0[0],Q0[1],X0+X],[D[0],D[1],X0+X],[ht[0],ht[1],X0+X]],[0,0,X]);L([[ht[0],ht[1],X0-.08],[D[0],D[1],X0-.08],[D[0],D[1],X0+.08],[ht[0],ht[1],X0+.08]],[-N0,-F0,0])}}x(xt,"#E6E6E1");for(let J=0;J<=8;J++){let c0=t+.3+(e-t-.6)*J/8;R(768,c0,1,0,6,.07,W-.55,W-.4);for(let[N,Z]of[[764.6,2.1],[771.4,2.1],[768,2.9]])R(N,c0,1,0,.06,.06,W-.45,W+Z)}for(let J of[762,774]){R(J,(t+e)/2,0,1,(e-t)/2,.22,W-.6,W+.02);for(let c0 of[-162.5,-151,-139.5])e0(J,c0,.38,v(J,c0)-.3,W-.55,10),$0(J,c0,.42,W,v(J,c0)-2,`canopy${J}${c0}`)}O0(1,24,3.4),p0(gt(743,755.8,-151,-141.2),o(24.5),(J,c0,N,Z)=>c0>.9?null:{k:p1,hex:oa,q:[J>.9?0:1,f(),.48,.42],y0:o(14)}),B0("#4A5860",1.2,3.4,.5),z(755.85,-151,755.85,-149,o(5),o(5),o(24.2),o(24.2)),x(Ke,"#8E8C86",[0,f(),0,0]),V(gt(743,755.8,-151,-141.2),o(24.5)),E0(gt(743,755.8,-151,-141.2),o(24.5),o(12),"core"),x(xt,"#D8D8D4");for(let J of[-174,-172.2,-170.4])e0(776.2,J,.07,v(776.2,J)-.2,v(776.2,J)+12,6),$0(776.2,J,.1,v(776.2,J)+12,v(776.2,J)-2,`flag${J}`);E0(I1,o(Pt[0]),C0-2,"hotel"),E0(gt(d0,z0,K0,Y0),U0(d0),o(Pt[0]-.5),"hotel-lantern",!1),E0(q1,o(Pt[1]),C0-2,"conference"),a(w1);let r=P;p0(w1,o(Pt[2]),(J,c0,N,Z)=>Z<-222&&N<676?S0(2,c0<-.9?1:0,Fa,{y1:o(6)}):c0<-.9?S0(2,1,Fa,{awn:Fl}):J>.9&&Z<-205?S0(2,1,Fa):J>.9&&N>704?S0(2,0,Fa,{y0:o(17.5)}):S0(2,0,Fa)),x(Ke,"#8E8C86",[0,f(),0,0]),V(w1,o(Pt[2]-.05)),I0=Pt[2],n0="glc",tt([[gt(678,692,-200,-186),2.4],[gt(668,680,-175,-165),2]]);let i=J=>o(22.6+5*(676-J)/12);B0("#76805A",1.5,3.8,1);for(let[J,c0,N,Z,o0]of[[664,-228.88,670,-228.745,6.2],[670,-228.745,676,-228.61,9.9],[664,-216,664,-228.88,6.2]])z(J,c0,N,Z,o(o0),o(o0),i(J),i(N));x(Te,Fa,[2/255,f(),0,0]),z(670,-228.745,676,-228.61,o(6),o(6),o(9.9),o(9.9),6,12);for(let[J,c0,N,Z]of[[676,-228.61,676,-216],[676,-216,664,-216]])z(J,c0,N,Z,o(21.9),o(21.9),i(J),i(N));x(xt,"#ECEBE6");for(let[J,c0,N,Z]of[[664,-228.88,670.3,-228.74],[664,-216,664,-228.88]]){let o0=Math.hypot(N-J,Z-c0),s0=(N-J)/o0,i0=(Z-c0)/o0;R((J+N)/2+i0*.3,(c0+Z)/2-s0*.3,s0,i0,o0/2+.35,.36,o(5.4),o(6.5))}let u=5/12,l=Math.hypot(u,1);x(xt,"#E6E6E1");let b=J=>i(J)+.4+1.6*Math.max(0,Math.min(1,(670-J)/7.4))**1.5;l0(ga,b),x(xt,"#5E5850"),F(ga,J=>i(J)-.5,[-u/l,-1/l,0]),x(xt,"#E6E6E1");for(let J=0,c0=ga.length/2;J<c0;J++){let N=(J+1)%c0,Z=ga[J*2],o0=ga[J*2+1],s0=ga[N*2],i0=ga[N*2+1];z(Z,o0,s0,i0,i(Z)-.5,i(s0)-.5,b(Z),b(s0))}B0("#56646C",1.4,3.8,.5),z(663.55,-194,663.6,-204,o(6.4),o(6.4),o(21.2),o(21.2)),E0(w1,o(Pt[2]),r-2,"glc"),E0(Gl,i(664),o(Pt[2]-.5),"glc-sail",!1),w0(650,663.8,-229.4,-222.6,.12,"#9C6550");{let o0=gt(698.9,706.1,-222.5,-217);p=v(702.5,-219.75)-.5;let s0=(i0,k0)=>{z(698.9,-222.5,706.1,-222.5,o(i0),o(i0),o(k0),o(k0)),z(706.1,-217,698.9,-217,o(i0),o(i0),o(k0),o(k0))};x(xt,"#7B8494"),s0(5.5,6.4),s0(9.9,10.5),B0("#4E5E66",1.5,3.5,.5),s0(6.4,9.9),x(xt,"#8A9099",[.25,0,0,0]),V(o0,o(5.5),!1),x(Ke,"#8E8C86",[0,f(),0,0]),V(o0,o(10.5)),x(xt,"#9FB2B8",[.1,0,0,0]),R(702.5,-222.5-1.25,1,0,2.9,1.25,o(4.4),o(4.48)),x(xt,"#B9BDC2");for(let i0 of[700,702.5,705])R(i0,-222.5-1.15,0,1,1.15,.05,o(4.48),o(4.62));E0(o0,o(10.5),o(5.5),"glc-bridge")}{let J=q(ja),c0=q(Va);p=(J.median+c0.median)/2,P=Math.min(J.min,c0.min)-1.5}let E=p,Y=P,a0=Yn(Va),u0=Yn(ja),$=[O1[3],Pt[3]+2];p0(ja,o(Pt[3]),(J,c0,N,Z,o0,s0,i0,k0,y0)=>a0.has(U1(k0,y0,s0,i0))||N>805&&N<813.9&&Z<-218?null:J<-.9?S0(3,1,Le,{awn:g1,perg:$}):c0<-.9&&Z<-224.5?S0(3,1,Le,{awn:g1,perg:$}):N>835&&Z>-197.6?S0(3,1,v1):S0(3,Z<-196?1:0,Le)),p0(Va,o(Pt[3]),(J,c0,N,Z,o0,s0,i0,k0,y0)=>u0.has(U1(k0,y0,s0,i0))||N>881&&N<884&&J>.9||N>870&&N<872.5&&Z>-198&&Z<-167&&J<-.9?null:c0<-.9&&Z<-224?S0(3,1,Le,{awn:g1,perg:$}):J>.9&&Z<-205?S0(3,1,Le,{perg:$}):N>872&&Z>-174?S0(5,0,Le,{perg:J>.9?$:null}):N>836&&N<872&&Z>-198&&Z<-166?S0(3,1,v1):N<808&&J<-.9?S0(3,1,Le,{awn:g1}):S0(3,Z<-196?1:0,Le)),x(Ke,"#8E8C86",[0,f(),0,0]),V(ja,o(Pt[3]-.05)),V(Va,o(Pt[3]-.05)),I0=Pt[3],n0="scheller",tt([[gt(812,826,-200,-186),2.2],[gt(850,864,-160,-150),2.6],[gt(888,900,-165,-152),2.2]]),x(Te,Le,[3/255,f(),0,0]),H(833.8,-224.95,841.1,-224.85,o(6.2),o(Pt[3])),x(Te,v1,[3/255,f(),0,1]),H(841.1,-198.2,833.8,-198.2,o(6.2),o(Pt[3])),x(xt,"#D9D4C8",[.3,0,0,0]),V(gt(833.8,841.1,-224.9,-198.2),o(6.2),!1),x(Ke,"#8E8C86",[0,f(),0,0]),V(gt(833.8,841.1,-224.9,-198.2),o(Pt[3]-.05)),A0(833.8,-224.95,841.1,-224.85,$[0],$[1]);let U=805.35,_=814,Q=-224.2,v0=-218.1,x0=-219.7,f0=J=>o(27+3.5*(_-J)/(_-U));x(Te,oa,[3/255,f(),1,0]),H(U,v0,U,Q,P,o(6.4)),H(U,Q,_,Q,P,o(6.4)),O0(1,10.1,3.75),z(U,Q,_,Q,o(6.4),o(6.4),o(10.1),o(10.1)),x(xt,"#ECEBE6"),R((U+_)/2,Q-.3,1,0,(_-U)/2+.3,.32,o(9.85),o(10.25)),B0("#4C5A62",1.45,3.75,0),z(U,Q,_,Q,o(10.1),o(10.1),f0(U),f0(_)),z(U,v0,U,x0,o(6.4),o(6.4),f0(U),f0(U)),z(_,Q,_,v0,o(Pt[3]),o(Pt[3]),f0(_),f0(_)),z(U,x0,U,Q,o(25.4),o(25.4),f0(U),f0(U)),O0(1,29,3.75),z(U,x0,U,Q,o(6.4),o(6.4),o(25.4),o(25.4)),z(_,v0,U,v0,o(Pt[3]),o(Pt[3]),f0(_),f0(U)),Z0(U-.05,_+.05,Q-.05,v0+.05,J=>f0(J));let m0=23;B0("#1F3945",1.6,3.4,.5),z(881.7,-209.4,883,-173,o(6),o(6),o(m0),o(m0)),x(Te,Le,[5/255,f(),0,0]),H(881.7,-209.4,882.21,-195,P,o(6)),x(Te,"#D8D8D2",[5/255,f(),1,0]),H(882.21,-195,883,-173,P,o(6));let R0=[872,-209.4,881.7,-209.4,883,-173,870.75,-173];p0(R0,o(m0),J=>J>.9?null:{k:xt,hex:"#E4E4E0",q:[0,0,0,0],y0:o(Pt[3]-.1)}),x(Ke,"#8E8C86",[0,f(),0,0]),V(R0,o(m0-.05)),x(Te,"#D8D8D2",[5/255,f(),1,0]),H(870.6,-167.4,872,-197.6,P,o(5.8)),x(xt,"#E4E4E0"),H(870.6,-167.4,872,-197.6,o(5.8),o(6.8)),H(870.6,-167.4,872,-197.6,o(Pt[3]-1.3),o(Pt[3])),B0("#1F3945",1.6,3.75,.5),z(870.6,-167.4,872,-197.6,o(6.8),o(6.8),o(Pt[3]-1.3),o(Pt[3]-1.3));{let J=.0356946732564525,c0=36.4/36.42;x(xt,"#DCE2E8",[.08,0,0,0]),R(882.35+c0*1.5,-191.2-J*1.5,J,c0,19.6,2.1,o(m0),o(m0+.7)),x(xt,"#E9ECEE");for(let N=0;N<6;N++){let Z=-15+N*6,o0=882.35+J*Z+c0*3,s0=-191.2+c0*Z-J*3;e0(o0,s0,.2,v(o0,s0)-.3,o(5.7)),$0(o0,s0,.25,o(5.7),v(o0,s0)-2,`atrium-col${N}`)}x(xt,"#E9ECEE",[.05,0,0,0]),R(882.35+c0*1.6,-191.2-J*1.6,J,c0,18.2,1.75,o(5.6),o(6.4))}w0(835.6,872,-197.7,-167.4,.12,"#9C6550"),w0(833.7,841.4,-224.9,-197.7,.12,"#9C6550"),w0(883.2,891.5,-211,-171,.12,"#BDB6A8");let J0=Math.max(v(864.2,-194.5),v(870.5,-194.5),v(864.2,-170),v(870.5,-170)),it=J0+.85,j0=Math.min(v(864.2,-194.5),v(864.2,-170),v(860.4,-182))-.4,wt=v(860.4,-182)+.12,Ct=Math.ceil((it-wt)/.17)-1,yt=(it-wt)/(Ct+1);x(xt,"#BDB6A8"),p0(gt(864.2,870.5,-194.5,-170),it,()=>({k:xt,hex:"#BDB6A8",q:[0,0,0,0],y0:j0})),x(_n,"#A77060"),V(gt(864.2,870.5,-194.5,-170),it),x(xt,"#C4BDAF");for(let J=1;J<=Ct;J++)R(864.425-.45*J,-182,0,1,4,.225,j0,it-yt*J);for(let[J,c0]of[[888.6,-201],[889.2,-192.5],[888.4,-185],[889.4,-177.5]]){let N=v(J,c0)+.12;x(xt,"#CFCFCB"),e0(J,c0,.04,N,N+2.5,6),x(xt,"#EFEEEA",[.05,0,0,0]);for(let Z=0;Z<8;Z++){let o0=Z/8*Math.PI*2,s0=(Z+1)/8*Math.PI*2,i0=W0=>[J+Math.cos(W0)*1.4,N+2.2,c0+Math.sin(W0)*1.4],k0=[J,N+2.75,c0],y0=(o0+s0)/2,N0=[k0,i0(o0),i0(s0)].map(W0=>M(W0[0],W0[1],W0[2],Math.cos(y0)*.4,1,Math.sin(y0)*.4,0,0,0));I(N0[0],N0[1],N0[2],0,1,0);let F0=[[J,N+2.65,c0],i0(o0),i0(s0)].map(W0=>M(W0[0],W0[1]-.02,W0[2],0,-1,0,0,0,0));I(F0[0],F0[1],F0[2],0,-1,0)}$0(J,c0,.06,N+2.2,N-1,`umbrella${J}`)}E0(gt(864.2,870.5,-194.5,-170),it,J0-2,"terrace");let at=new j.IcosahedronGeometry(1,1),st=at.attributes.position.array;[[843.5,-191],[843.5,-174],[856,-191.5],[856.5,-173.5]].forEach(([J,c0],N)=>{let Z=v(J,c0);x(xt,"#BDB6A8"),R(J,c0,1,0,.9,.9,Z-.3,Z+.5),x(xt,"#5A4B40"),e0(J,c0,.12,Z+.5,Z+3.4,6),x(xt,["#4F7A33","#5E8236","#4C6A35","#567A38"][N]);for(let[o0,s0,i0,k0]of[[0,4.6,0,1.8],[.6,5.6,-.4,1.3],[-.5,5.1,.6,1.2]])for(let y0=0;y0<st.length;y0+=9){let N0=(st[y0]+st[y0+3]+st[y0+6])/3,F0=(st[y0+1]+st[y0+4]+st[y0+7])/3,W0=(st[y0+2]+st[y0+5]+st[y0+8])/3,X0=Math.hypot(N0,F0,W0),ot=[0,3,6].map(Q0=>M(J+o0+st[y0+Q0]*k0,Z+s0+st[y0+Q0+1]*k0*.85,c0+i0+st[y0+Q0+2]*k0,N0/X0,F0/X0,W0/X0,0,0,0));I(ot[0],ot[1],ot[2],N0,F0,W0)}E0(gt(J-.9,J+.9,c0-.9,c0+.9),Z+.5,Z-1,`planter${N}`,!1),$0(J,c0,.2,Z+3.4,Z,`tree${N}`)}),at.dispose();for(let J=1;J<=Ct;J++)E0(gt(864.2-.45*J,864.65-.45*J,-186,-178),it-yt*J,j0-2,`step${J}`);E0(ja,o(Pt[3]),Y-2,"bn"),E0(Va,o(Pt[3]),Y-2,"scheller"),E0(gt(833.8,841.1,-224.9,-198.2),o(Pt[3]),o(6),"bridge"),E0(gt(U,_,Q,v0),f0(_),o(Pt[3]-.5),"bn-lantern",!1),a(H1);let mt=P;p0(H1,o(Pt[4]),(J,c0,N)=>J<-.9&&N<755?S0(4,0,Un,{y0:o(13.9)}):S0(4,1,Un));let Yt=gt(753.3,775.3,-130.6,-59.6);x(xt,"#E4E2DC"),V(Yt,o(18.45)),V(Yt,o(Pt[4]),!1),p0(Yt,o(18.45),L0("#E4E2DC",o(Pt[4]))),B0("#1A2433",1.4,3.8,.5),z(773.9,-69,773.9,-62.8,o(5.6),o(5.6),o(17.2),o(17.2)),z(773.9,-62.8,769.9,-62.8,o(5.6),o(5.6),o(17.2),o(17.2)),z(772.7,-69,773.9,-69,o(5.6),o(5.6),o(17.2),o(17.2)),x(xt,"#ECEBE6");for(let[J,c0]of[[5.15,5.6],[9.1,9.8],[12.9,13.6],[17.2,17.65]])V(gt(769.7,774.1,-69.2,-62.6),o(c0)),V(gt(769.7,774.1,-69.2,-62.6),o(J),!1),p0(gt(769.7,774.1,-69.2,-62.6),o(c0),(N,Z)=>N<-.9?null:{k:xt,hex:"#ECEBE6",q:[0,0,0,0],y0:o(J)});R(773.95,-62.85,0,1,.14,.14,o(5.6),o(17.2)),I0=18.45,n0="edb",tt([[gt(758,768,-110,-95),2]]),E0(H1,o(18.45),mt-2,"edb"),a(y1);let Qt=P;p0(y1,o(15.7),(J,c0,N,Z)=>Z<-140&&N<752?null:{k:Cl,hex:"#BDBBB3",q:[0,f(),0,0]}),x(Ke,"#8F8D88",[0,f(),1,0]),V(y1,o(15.7)),O0(0,0,3.4),p0(gt(686,692,-140.5,-134.5),o(19.2),()=>({k:p1,hex:oa,q:[0,f(),0,.42],y0:o(15.5)})),p0(gt(746.5,752.5,-69,-63),o(19.2),()=>({k:p1,hex:oa,q:[0,f(),0,.42],y0:o(15.5)})),x(Ke,"#8E8C86"),V(gt(686,692,-140.5,-134.5),o(19.2)),V(gt(746.5,752.5,-69,-63),o(19.2)),E0(y1,o(15.7),Qt-2,"deck"),E0(gt(686,692,-140.5,-134.5),o(19.2),o(15),"deck-stair0"),E0(gt(746.5,752.5,-69,-63),o(19.2),o(15),"deck-stair1");for(let[J,c0,N,Z]of Vn){let o0=v(J,c0),s0=i0=>[J+N*i0,c0+Z*i0];x(xt,"#E0A526"),R(...s0(.75),N,Z,.1,.1,o0-.3,o0+5),x(xt,"#F1E6C8"),R(J,c0,N,Z,.65,.06,o0+2.4,o0+2.75),x(xt,"#E8A92A"),R(J,c0,N,Z,.65,.06,o0+2.75,o0+5),x(xt,"#D9DCDD");for(let i0 of[2.75,4.05])R(...s0(.92),N,Z,.07,.02,o0+i0,o0+i0+.12);x(xt,"#2B3A5C"),R(...s0(1.34),N,Z,.35,.035,o0+2.52,o0+4.35),$0(...s0(.75),.12,o0+5,o0-1,`pylon${J}`),E0(gt(J-.65*N-.1*Z,J+1.69*N+.1*Z,c0-.65*Z-.1*N,c0+1.69*Z+.1*N),o0+5,o0+2.3,`pylon${J}-panel`,!1)}x(xt,"#B6B5B2",[.04,0,0,0]),b0(902.5,-227.5,914.5,-227.5,.6,1.4,.22),b0(914.5,-227.5,914.5,-219.5,1.4,.6,.22);let Rt=v(908.5,-227.7);E0(gt(902.5,914.72,-227.72,-227.28),Rt+1.4,Rt-1,"sign-5th",!1),E0(gt(914.28,914.72,-227.5,-219.5),Rt+1.4,Rt-1,"sign-wp",!1);let Tt=new j.BufferGeometry;Tt.setAttribute("position",new j.Float32BufferAttribute(n.p,3)),Tt.setAttribute("normal",new j.Float32BufferAttribute(n.n,3)),Tt.setAttribute("color",new j.BufferAttribute(new Uint8Array(n.c),3,!0)),Tt.setAttribute("aW",new j.Float32BufferAttribute(n.a,4)),Tt.setAttribute("aP",new j.BufferAttribute(new Uint8Array(n.q),4,!0)),Tt.setAttribute("aG",new j.Float32BufferAttribute(n.g,1)),Tt.setIndex(n.nv>65535?new j.Uint32BufferAttribute(n.i,1):new j.Uint16BufferAttribute(n.i,1)),Tt.computeBoundingSphere();let ro=new j.Mesh(Tt,Kl(T));ro.matrixAutoUpdate=!1,ro.name="tech_square:body";let Bo=Nl(j,T,[[[["GEORGIA TECH  ",x1],["Hotel and Conference Center",x1]],[770.15,h0+7.05,t0-.12],[-1,0,0],[0,1,0],[0,0,-1],.48,9.2,0,0],[[["BARNES & NOBLE","#2E2C2A"]],[809.7,E+7.3,Q-.12],[-1,0,0],[0,1,0],[0,0,-1],.8,8,.75,1],[[["@ Georgia Tech","#2E2C2A"]],[809.7,E+6.68,Q-.12],[-1,0,0],[0,1,0],[0,0,-1],.45,4.2,.6,1],[[["800 Spring Street NW","#3A3A3C"]],[z0+.12,h0+6,-224.2],[0,0,-1],[0,1,0],[1,0,0],.3,2.8,0,0],[[["GEORGIA TECH HOTEL","#F1EEE6"]],[775.6,h0+12.5,-200.27],[0,1,0],[1,0,0],[0,0,-1],.75,6.4,.7,.3],[[["GEORGIA TECH HOTEL","#F1EEE6"]],[775.6,h0+12.5,-199.73],[0,1,0],[-1,0,0],[0,0,1],.75,6.4,.7,.3],[[["Tech","#34383E"],["nology","#ECE9E1"]],[913.9,Rt+.95,-227.75],[-1,0,0],[0,1,0],[0,0,-1],.36,6,.2,1,1],[[["Square","#34383E"]],[913.9,Rt+.55,-227.75],[-1,0,0],[0,1,0],[0,0,-1],.36,6,.2,1,1],...Ll(v)]),co=new j.Group;co.name="landmark:tech_square",co.add(ro,Bo),w.castShadow(ro);for(let J of[gt(755.6,777.6,-175.4,-135),gt(835.6,872.2,-197.9,-167.2),gt(833.7,841.4,-224.9,-197.7),gt(901,916,-229.5,-218),gt(883,891.5,-211.5,-170.5),gt(764.6,775.6,-227.2,-225.6),gt(645,677,-232,-228.5),gt(760,777,-238.5,-227.2),gt(799,814.5,-238.5,-224.2),gt(653.2,654.8,-233.8,-231.4),gt(777,779.4,-110.8,-109.2),gt(650,664,-229.4,-222.6)])w.treeless.push(c(J));return co}function Kl(w){let j=v=>({value:w.linV(v)}),T=v=>`float[${v.length}](${v.map(s=>s.toFixed(3)).join(", ")})`;return w.litMaterial({vertexColors:!0,uniforms:{uCream:j("#D9CFBA"),uPanel:j("#D3CDC0"),uGlass:j("#2F3A44"),uMull:j("#2B2D30"),uFascia:j("#3B3B3D"),uGran:j("#6C6761"),uFin:j("#E2E3E0"),uSlab:j("#B8B5AE")},vertexPars:`
attribute vec4 aW; attribute vec4 aP; attribute float aG;
varying vec4 vW; varying vec4 vP; varying float vG;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP; vG = aG;`,fragmentPars:`
varying vec4 vW; varying vec4 vP; varying float vG;
uniform vec3 uCream, uPanel, uGlass, uMull, uFascia, uGran, uFin, uSlab;
const float SFA[6] = ${T(_1)};
const float F0A[6] = ${T(Bl)};
const float FHA[6] = ${T(Pl)};
const float TPA[6] = ${T(O1)};
const float HBA[6] = ${T(Pt)};
const float BAYA[6] = ${T(jn)};
const float WWA[6] = ${T(Dl)};
const float BNDA[6] = ${T(Sl)};
const float RIBA[6] = ${T(El)};
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// What glass mirrors: street and buildings when the reflected ray points down, a muted sky when it points up.
vec3 skyRefl(vec3 R, vec3 nn, float tilt) {
  vec3 rf = reflect(R, nn);
  float y = rf.y + tilt;
  vec3 s = mix(uHorizon, uSkyMid, clamp(y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.09, 0.095, 0.1) + uHorizon * 0.18, s, smoothstep(-0.02, 0.22, y));
  return mix(s, vec3(luma(s)), 0.35);
}
// A room of height hs and depth dd behind the pane (interior mapping). lamp: how much lit ceiling is seen.
vec3 room(float u, float fy, float hs, float dd, vec3 R, vec3 T, float rN, float seed, out float lamp) {
  float s = R.y / rN, a = dot(R, T) / rN;
  float tc = s > 0.0 ? (hs - fy) / s : fy / max(-s, 1e-4);
  lamp = 0.0;
  if (tc < dd) {
    float x = u + tc * a, z = tc;
    if (s > 0.0) {
      float lgt = thin(abs(fract(x / 2.4) - 0.5), 0.12, 0.05) * thin(abs(fract(z / 2.4) - 0.5), 0.12, 0.05);
      lamp = 0.4 + 0.6 * lgt;
      return mix(vec3(0.24, 0.23, 0.21), vec3(0.95, 0.88, 0.74), lgt);
    }
    return vec3(0.13, 0.1, 0.085) * (0.85 + 0.3 * hash2(floor(vec2(x, z) * 0.8) + seed));
  }
  float x = u + dd * a, y = fy + s * dd;
  float k = hash2(vec2(floor(x / 1.8), seed + 5.0));
  vec3 w = vec3(0.22, 0.19, 0.16) * (0.7 + 0.6 * k);
  w = mix(w, vec3(0.1, 0.09, 0.08), step(y, 1.9) * step(0.55, k));
  lamp = 0.25;
  return w;
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, L = max(vW.z, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
vec3 T = vec3(-n0.z, 0.0, n0.x);
float rN = max(-dot(R, n0), 0.04);
float rT = dot(R, T);
float fres = 0.2 + 0.55 * pow(1.0 - rN, 3.0);
float seed = vP.y * 255.0;
vec3 wc = vec3(1.0, 0.62, 0.32);
float glow = 0.0, lamp = 0.25;

if (kind == 1) {
  // ---- the 2003 brick family: storefronts, cast-stone band, brick floors with punched windows, light top floor
  int b = int(vP.x * 255.0 + 0.5);
  float SF = SFA[b], F0 = F0A[b], FH = FHA[b], TP = TPA[b], HB = HBA[b];
  float nb = max(1.0, floor(L / BAYA[b] + 0.5)), bw = L / nb;
  float bi = floor(u / bw), fx = u - (bi + 0.5) * bw;
  vec3 brick = vColor * (0.88 + 0.2 * vnoise(vec2(u * 0.37, v * 0.29) + seed));
  float bk = clamp(0.05 / max(au, av) - 0.5, 0.0, 1.0);
  vec2 bc = vec2(u / 0.4 + 0.5 * floor(v / 0.2), v / 0.2);
  brick *= mix(1.0, 0.9 + 0.2 * hash2(floor(bc) + seed), bk);
  brick *= 1.0 - 0.12 * thin((0.5 - abs(fract(bc.y) - 0.5)) * 0.2, 0.006, av);
  if (vP.w > 0.5) {   // smooth yellow panels round the courtyard
    brick = vColor * (0.95 + 0.06 * vnoise(vec2(u, v) * 0.3 + seed));
    brick *= 1.0 - 0.1 * max(thin((0.5 - abs(fract(v / 1.25) - 0.5)) * 1.25, 0.012, av), thin((0.5 - abs(fract(u / 2.4) - 0.5)) * 2.4, 0.012, au));
  }
  vec3 cream = uCream * (0.94 + 0.08 * vnoise(vec2(u, v) * 0.8 + seed));
  vec3 c = brick, avgC = brick, gl = vec3(0.0);
  float win = 0.0, avgW = 0.0, share = 0.42, cellH = FH, farG = 0.0, nearG = 0.0;
  vec2 cell = vec2(bi + seed * 7.0, 0.0);
  bool shop = false;
  if (v < F0 && vP.z > 0.5) {
    // storefront bays between brick piers: granite base following the sidewalk, lit rooms, a dark sign band
    float sb = max(vG + (b == 4 ? 0.75 : 0.3), SF - 7.0), st = SF - (b == 4 ? 0.9 : 0.55), gw = 0.5 * bw - (b == 4 ? 0.62 : 0.32);
    float zone = inside(v, sb, st, av);
    win = inside(abs(fx), -1.0, gw, au) * zone;
    float np = max(1.0, floor(2.0 * gw / 1.6 + 0.5)), pw = 2.0 * gw / np;
    float mul = max(thin((0.5 - abs(fract((fx + gw) / pw) - 0.5)) * pw, 0.04, au), thin(abs(v - sb - 2.9), 0.035, av) * step(3.6, st - sb));
    vec3 rm = room(fx + gw, v - sb, max(st - sb, 2.5), 7.0, R, T, rN, bi + seed, lamp);
    gl = mix(mix(rm * vec3(1.0, 0.93, 0.85), skyRefl(R, n0, 0.0) * 0.7, fres * 0.75), uMull, mul);
    c = mix(brick, uFascia, inside(v, st, SF, av));
    c = mix(c, uGran * (0.9 + 0.15 * vnoise(vec2(u, v) * 1.5)), 1.0 - step(sb, v));
    c = mix(c, cream, inside(v, SF, F0 + 0.02, av));
    shop = true; cellH = max(st - sb, 2.0);
    avgC = mix(c, vec3(0.1, 0.1, 0.11), 0.6 * zone);
    nearG = win * (1.0 - mul) * (0.45 + 0.55 * lamp);
    farG = 0.55 * zone;
  } else if (v < F0) {
    float ww = 0.5 * WWA[b] * bw;
    win = inside(abs(fx), -1.0, ww, au) * inside(v, max(1.0, vG + 0.9), SF - 0.9, av);
    c = mix(brick, uGran * 0.95, 1.0 - step(vG + 0.45, v));
    c = mix(c, cream, inside(v, SF, F0 + 0.02, av));
    cell.y = 1.0;
    avgW = 2.0 * ww / bw * 0.55;
  } else if (v < TP) {
    float fi = floor((v - F0) / FH), fy = v - F0 - fi * FH;
    float ww = 0.5 * WWA[b] * bw, sill = b == 5 ? 0.45 : 0.85, head = FH - (b == 5 ? 0.4 : 0.7);
    win = inside(abs(fx), -1.0, ww, au) * inside(fy, sill, head, av);
    if (b == 5) { float p5 = 2.0 * ww / 3.0; win *= 1.0 - thin((0.5 - abs(fract((fx + ww) / p5) - 0.5)) * p5, 0.05, au); }
    float tr = inside(abs(fx), -1.0, ww + 0.12, au) * max(inside(fy, sill - 0.16, sill, av), inside(fy, head, head + 0.26, av));
    float fl = thin(min(fy, FH - fy), 0.09, av);
    float bands = BNDA[b] * max(thin(abs(fy - sill + 0.08), 0.07, av), thin(abs(fy - head - 0.13), 0.07, av));
    c = mix(brick, cream, clamp(max(max(tr, fl), bands), 0.0, 1.0));
    if (b == 5) c = mix(c, uPanel * 0.9, inside(abs(fx), -1.0, ww + 0.05, au));   // light spandrels in the glazed bays
    cell.y = fi + 2.0;
    avgW = 2.0 * ww / bw * (head - sill) / FH;
    avgC = mix(brick, cream, 0.12 + 0.12 * BNDA[b]);
  } else {
    // light top floors: cream panels with one ribbon window, or punched windows on each floor
    float ty = v - TP, th = HB - TP;
    c = vP.w > 0.5 ? brick : uPanel * (0.95 + 0.06 * vnoise(vec2(u, v) * 0.6 + seed));
    c *= 1.0 - 0.1 * thin((0.5 - abs(fract(u / 1.5) - 0.5)) * 1.5, 0.01, au);
    if (RIBA[b] > 0.5 && vP.w < 0.5) {
      float rw = 0.5 * bw - 0.3, rt = min(th - 0.9, 3.0);
      win = inside(abs(fx), -1.0, rw, au) * inside(ty, 0.8, rt, av);
      float np = max(1.0, floor(2.0 * rw / 1.25 + 0.5)), pw = 2.0 * rw / np;
      win *= 1.0 - thin((0.5 - abs(fract((fx + rw) / pw) - 0.5)) * pw, 0.035, au);
      cell.y = 40.0; cellH = th;
      avgW = 2.0 * rw / bw * (rt - 0.8) / th;
    } else {
      float fi = floor(ty / FH), fy = ty - fi * FH, ww = 0.5 * WWA[b] * bw;
      win = inside(abs(fx), -1.0, ww, au) * inside(fy, 0.8, FH - 0.6, av) * step(ty, th - 0.9);
      cell.y = 40.0 + fi;
      avgW = 2.0 * ww / bw * (FH - 1.4) / FH;
    }
    share = 0.35; avgC = vP.w > 0.5 ? brick : uPanel;
  }
  // coping and its shadow line
  c = mix(c, uCream * 1.04, inside(v, HB - 0.4, 1e4, av));
  c *= 1.0 - 0.3 * inside(v, HB - 0.55, HB - 0.4, av);
  if (!shop) {
    float hc = hash2(cell);
    gl = mix(uGlass * (0.78 + 0.3 * hc), skyRefl(R, n0, (hash2(cell + 3.0) - 0.5) * 0.3) * 0.72, fres);
    gl *= 1.0 - 0.3 * smoothstep(0.75, 1.0, fract(v / FH));
    nearG = win * step(hash2b(cell * 1.37 + 11.0), share) * (0.3 + 0.45 * hash2(cell + 23.0));
    farG = share * 0.3 * avgW;
  }
  albedo = mix(c, gl, win);
  float fine = smoothstep(1.6, 4.5, min(bw / au, cellH / av));
  albedo = mix(mix(avgC, uGlass * 0.9, avgW), albedo, fine);
  glow = mix(farG, nearG, fine);
  wc = mix(vec3(1.0, 0.55, 0.25), vec3(1.0, 0.78, 0.5), hash2(cell + 7.0));
  shadeK *= mix(0.78, 1.0, smoothstep(vG - 0.5, vG + 2.5, v));
} else if (kind == 2) {
  // ---- lantern, sail and atrium glass: white fins in front (parallax), floor slabs and lit rooms behind
  float pw0 = max(vP.x * 4.0, 0.5), FHg = max(vP.w * 8.0, 2.5), tint = vP.z;
  float nb = max(1.0, floor(L / pw0 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  if (tint < 0.25 || tint > 0.75) {
    // lanterns and the GLC sail: glass on thin mullions, a sunshade blade at every floor (bright edge, its underside seen
    // from below), slab edges and lit rooms behind
    float fl = floor((v - 6.4) / FHg), fy = v - 6.4 - fl * FHg;
    float mul = thin(min(fu, pw - fu), 0.03, au);
    float under = inside(fy, FHg - min(0.6 * max(R.y, 0.0) / rN, 1.2), FHg + 1.0, av);
    float edge = inside(fy, -0.01, 0.09, av);
    float hv = hash2(vec2(ci, fl) + seed);
    vec3 rm = room(fu, fy, FHg, 7.0, R, T, rN, ci + fl * 13.0 + seed, lamp);
    vec3 refl = skyRefl(R, n0, (hv - 0.5) * 0.3);
    vec3 g = mix(vColor * (0.8 + 0.3 * hv) + rm * 0.22, refl * mix(vec3(0.86, 0.95, 1.0), vec3(0.78, 0.88, 0.64), step(0.75, tint)), mix(0.35 + 0.5 * fres, 0.22 + 0.4 * fres, step(0.75, tint)));
    g = mix(g, uSlab * 0.55, inside(fy, 0.09, 0.7, av) * 0.6);
    g = mix(g, uFin * 0.82, mul);
    g = mix(g, uFin * 0.6, under);
    g = mix(g, uFin, edge);
    float fine = smoothstep(1.4, 3.5, min(pw / au, FHg / av));
    albedo = mix(mix(vColor * 0.9 + refl * mix(0.45, 0.3, step(0.75, tint)), uFin * 0.8, 0.12), g, fine);
    glow = 0.5 * mix(0.8, (1.0 - mul) * (1.0 - under) * (0.6 + 0.4 * lamp), fine);
    wc = tint > 0.75 ? vec3(0.95, 0.84, 0.66) : vec3(1.0, 0.78, 0.52);
  } else {
    // curtain wall: white mullions and transoms on the pane grid, a spandrel band at each floor
    float fl = floor((v - 6.4) / FHg), fy = v - 6.4 - fl * FHg;
    float mul = max(thin(min(fu, pw - fu), 0.025, au), max(thin(min(fy, FHg - fy), 0.08, av), thin(abs(fy - FHg * 0.62), 0.04, av)));
    float spand = inside(fy, -0.1, 0.75, av);
    float hv = hash2(vec2(ci, fl) + seed);
    vec3 rm = room(fu, fy, FHg, 9.0, R, T, rN, ci + fl * 13.0 + seed, lamp);
    vec3 refl = skyRefl(R, n0, (hv - 0.5) * 0.25) * vec3(0.84, 0.95, 0.95);
    vec3 g = mix(vColor * (0.85 + 0.25 * hv) + rm * 0.18, refl, 0.05 + 0.25 * fres);
    g = mix(g, vColor * 0.55 + refl * 0.25, spand * 0.7);
    g = mix(g, uFin * 0.9, mul);
    float fine = smoothstep(1.4, 3.5, min(pw / au, FHg / av));
    albedo = mix(vColor * 0.85 + refl * 0.15 + uFin * 0.06, g, fine);
    glow = mix(0.5, (1.0 - mul) * (1.0 - spand) * (0.55 + 0.45 * lamp), fine) * 0.75;
    wc = vec3(1.0, 0.85, 0.62);
  }
} else if (kind == 3) {
  // ---- precast panels, optionally with narrow vertical windows
  float FHp = max(vP.w * 8.0, 2.5);
  vec3 c = vColor * (0.94 + 0.08 * vnoise(vec2(u, v) * 0.5 + seed));
  float jv = thin((0.5 - abs(fract(u / 1.5) - 0.5)) * 1.5, 0.01, au);
  float jh = thin((0.5 - abs(fract((v - 6.4) / (FHp * 0.5)) - 0.5)) * FHp * 0.5, 0.01, av);
  c *= 1.0 - 0.12 * max(jv, jh);
  if (vP.x > 0.5) {
    float nb = max(1.0, floor(L / 3.0 + 0.5)), bw = L / nb;
    float bi = floor(u / bw), fx = u - (bi + 0.5) * bw;
    float fi = floor((v - 6.4) / FHp), fy = v - 6.4 - fi * FHp;
    float zone = inside(v, 8.0, vP.z * 50.0, av);
    float win = inside(abs(fx), -1.0, 0.3, au) * inside(fy, 0.7, FHp - 0.5, av) * zone;
    vec2 cell = vec2(bi + seed, fi);
    vec3 gl = mix(uGlass * (0.8 + 0.3 * hash2(cell)), skyRefl(R, n0, 0.0) * 0.7, fres);
    float fine = smoothstep(1.6, 4.5, min(bw / au, FHp / av));
    c = mix(mix(c, uGlass, 0.1 * zone), mix(c, gl, win), fine);
    glow = mix(0.06 * zone, win * step(hash2b(cell * 1.37 + 5.0), 0.5) * 0.6, fine);
  }
  albedo = c;
} else if (kind == 4) {
  // ---- parking deck: precast spandrels, dark open floors, louvres in some bays, columns at each bay
  float nb = max(1.0, floor(L / 8.6 + 0.5)), bw = L / nb;
  float bi = floor(u / bw), fx = u - (bi + 0.5) * bw;
  float lv = floor(v / 3.1), fy = v - lv * 3.1;
  float open = inside(fy, 1.15, 3.0, av) * inside(abs(fx), -1.0, 0.5 * bw - 0.35, au) * inside(v, 0.0, 14.5, av);
  float louv = step(0.2, hash2(vec2(bi, lv) + seed)) * (0.6 + 0.4 * thin(0.5 - abs(fract(fy / 0.28) - 0.5), 0.12, av / 0.28));
  vec3 conc = vColor * (0.92 + 0.1 * vnoise(vec2(u * 0.3, v * 0.5) + seed));
  vec3 dark = vec3(0.035, 0.037, 0.04) + vColor * 0.06 * smoothstep(3.0, 1.15, fy);
  vec3 c = mix(conc, mix(dark, conc * 0.75, louv * 0.7), open);
  float fine = smoothstep(1.6, 4.5, min(bw / au, 3.1 / av));
  albedo = mix(mix(conc, dark, 0.4), c, fine);
  glow = open * (1.0 - louv * 0.6) * mix(0.5, 0.6 + 0.4 * hash2(vec2(bi, lv)), fine) * 0.22;
  wc = vec3(1.0, 0.85, 0.6);
} else if (kind == 5) {
  // ---- roofs; the deck top gets its stall lines
  vec2 p = vWorld.xz;
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.11 + seed));
  if (vP.z > 0.5) {
    float ax = max(fwidth(p.x), 1e-4);
    float stall = step(3.2, abs(fract(p.y / 16.5) - 0.5) * 16.5);
    albedo = mix(albedo, vec3(0.78, 0.77, 0.72), thin((0.5 - abs(fract(p.x / 2.7) - 0.5)) * 2.7, 0.05, ax) * stall);
  }
} else if (kind == 6) {
  // ---- red brick pavers (running bond)
  vec2 p = vWorld.xz;
  vec2 q = vec2(p.x / 0.2 + 0.5 * floor(p.y / 0.1), p.y / 0.1);
  float ax = max(fwidth(q.x), 1e-4), az = max(fwidth(q.y), 1e-4);
  float bk = clamp(0.6 / max(ax, az) - 0.5, 0.0, 1.0);
  float j = max(thin(0.5 - abs(fract(q.x) - 0.5), 0.04, ax), thin(0.5 - abs(fract(q.y) - 0.5), 0.06, az));
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.3)) * mix(1.0, 0.88 + 0.24 * hash2(floor(q)), bk) * (1.0 - 0.3 * j);
} else if (kind == 7) {
  // ---- painted steel, stone, stainless; vP.x makes it a light (sign bands, canopy undersides)
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
  emissive += mix(vColor, vec3(1.0, 0.8, 0.55), 0.6) * vP.x * 1.3 * uNight;
} else {
  // ---- awning fabric, warm light from the shops on its underside
  albedo = vColor * (0.9 + 0.1 * vnoise(vWorld.xz * 1.5 + vWorld.y * 2.0));
  if (n0.y < -0.2) emissive += vec3(1.0, 0.68, 0.4) * 0.12 * uNight;
}
emissive += wc * glow * uNight;
`})}var Vn=[[768,-230.8,0,1],[800.2,-228,1,0],[684,-231,0,1],[778.2,-110,1,0]];function Ll(w){let j=[],T="#1F2D4E",v=[["Technology Square",.36,4.62],["Georgia Tech Hotel",.27,4.15],["and Conference Center",.27,3.9],["Parking",.27,3.4]];for(let[s,c,q,p]of Vn){let P=w(s,c);for(let d of[1,-1]){let o=p*d,a=-q*d,f=[a,0,-o],n=.08;for(let[y,x,M]of v)j.push([[[y,T]],[s+o*n,P+M,c+a*n],f,[0,1,0],[o,0,a],x,1.2,0,0]);let m=s+q*1.34+o*.06,k=c+p*1.34+a*.06;for(let[y,x]of[["Technology Square",4.1],["Georgia Tech Hotel",3.75],["Management",3.4],["Global Learning Center",3.05]])j.push([[[y,"#F4F1E8"]],[m,P+x,k],f,[0,1,0],[o,0,a],.14,.6,0,0])}}return j}function Nl(w,j,T){let v=document.createElement("canvas");v.width=2048,v.height=2048;let s=v.getContext("2d");s.textBaseline="middle",s.font='600 84px "Helvetica Neue", Helvetica, Arial, sans-serif';let c=[],q=[],p=[],P=[],d=[],o=new Map;T.forEach(([k,y,x,M,I,L,z,H,F,V])=>{let l0=JSON.stringify(k);if(!o.has(l0)){let B0=o.size,O0=16;for(let[Z0,bt]of k)s.fillStyle=bt,s.fillText(Z0,O0,B0*128+64),O0+=s.measureText(Z0).width;o.set(l0,[B0,O0])}let[R,e0]=o.get(l0),b0=(e0+16)/128,w0=L,P0=w0*b0;P0>z&&(P0=z,w0=P0/b0);let A0=V?y.map((B0,O0)=>B0+x[O0]*P0/2):y,p0=Math.min(1,(e0+16)/2048),S0=1-(R+1)*128/2048,L0=1-R*128/2048,V0=c.length/3;for(let[B0,O0,Z0,bt]of[[-1,-1,0,S0],[1,-1,p0,S0],[1,1,p0,L0],[-1,1,0,L0]])c.push(A0[0]+x[0]*B0*P0/2+M[0]*O0*w0/2,A0[1]+x[1]*B0*P0/2+M[1]*O0*w0/2,A0[2]+x[2]*B0*P0/2+M[2]*O0*w0/2),q.push(I[0],I[1],I[2]),p.push(Z0,bt),P.push(H,F);d.push(V0,V0+1,V0+2,V0,V0+2,V0+3)});let a=new w.CanvasTexture(v);a.anisotropy=4;let f=new w.BufferGeometry;f.setAttribute("position",new w.Float32BufferAttribute(c,3)),f.setAttribute("normal",new w.Float32BufferAttribute(q,3)),f.setAttribute("aUv",new w.Float32BufferAttribute(p,2)),f.setAttribute("aGl",new w.Float32BufferAttribute(P,2)),f.setIndex(d),f.computeBoundingSphere();let n=j.litMaterial({uniforms:{uSign:{value:a}},vertexPars:"attribute vec2 aUv; attribute vec2 aGl; varying vec2 vSignUv; varying vec2 vGl;",vertexMain:"vSignUv = aUv; vGl = aGl;",fragmentPars:"uniform sampler2D uSign; varying vec2 vSignUv; varying vec2 vGl;",fragmentMain:`
vec4 tx = texture(uSign, vSignUv);
if (tx.a < 0.5) discard;
albedo = pow(tx.rgb, vec3(2.2));
emissive += mix(albedo, vec3(1.0, 0.84, 0.6), vGl.y) * vGl.x * uNight;`}),m=new w.Mesh(f,n);return m.matrixAutoUpdate=!1,m.name="tech_square:letters",m.userData.size=3.5,m}var ls={};Se(ls,{build:()=>Jl,meta:()=>Rl});var Rl={key:"tsrb_centergy",name:"TSRB and Centergy One",osmIds:["w42706824","w42706826","w792229254","w792229255"],anchor:[714,-298],facts:["TSRB (2003): GVU Center and the School of Interactive Computing","Centergy One: 520,000 sq ft, ATDC is the major tenant","White parasol roofs float over the tower's brick piers","ULI Atlanta Development of the Year 2004"]},Il=["w42706824","w42706826","w792229254","w792229255"],Xn=0,Zn=1,ql=2,Hl=3,_l=4,Vo=5,ea=6,Ne=7,Ol=8,Qn=10,M1=11,z1=["#6C4939","#86503E","#925C4C"],Ul="#DAD4CB",Q1="#F0F2F1",$a="#A0A2A6",Yl="#B9BDBF",Re=5,Xo=17.9,eo=19.3,Ve=24,k1=24.4,A1=22.6,C1=27,Y1=28.2,ke=7.8,wa=3.78,sa=ke+11*wa,qo=51,aa=55.4,Jn=52.9,Do=ke+10*wa+.6,Wa=19.4,ae=20.4,Kt=(w,j,T,v)=>[w,T,j,T,j,v,w,v],na=[687,-341.4,687.2,-295.4,693.3,-295.4,693.3,-287.2,697.8,-287.2,697.8,-258.7,687.7,-258.7,687.7,-259.2,650.7,-259.2,650.7,-313,640.8,-313,640.8,-341.3],jl=[687,-341.4,687.2,-295.4,693.3,-295.4,693.3,-287.2,693,-287.2,693,-258.7,687.7,-258.7,687.7,-259.2,650.7,-259.2,650.7,-313,640.8,-313,640.8,-341.3],j1=Kt(687.7,695.3,-271,-260.6),V1=[680,-285.5,692.3,-285.5,693.8,-285.1,694.9,-284,695.3,-282.5,695.3,-271,680,-271],$1=Kt(666,680,-285.5,-269),ts=[705.9,-340.9,733,-340.9,733,-303,723.4,-303,723.4,-304,716.2,-304,716.2,-303,705.9,-303],os=Kt(706.7,732,-339.9,-304),X1=Kt(733,779.4,-340.6,-302.7),Z1=Kt(741.1,778.9,-302.7,-257.9),Vl=[697.9,-253.4,741,-252.8,741,-295.3,738.6,-295.4,738.7,-292,725.3,-291.9,724.6,-302.8,723.4,-303.2,723.4,-304.1,716.2,-304.1,716.2,-303.2,711.4,-303.2,711.4,-296.6,698.1,-296.4,697.9,-303.3,693,-303.3,693,-258.9,697.9,-258.9],es=[698.2,-257,715,-257.4,715,-261.2,713.3,-261.2,713.3,-264.4,715,-264.4,715,-265.7,713.3,-265.7,713.3,-268.9,715,-268.9,715,-270.3,713.3,-270.3,713.3,-273.5,715,-273.5,715,-274.9,713.3,-274.9,713.3,-278.1,715,-278.1,715,-279.4,713.3,-279.4,713.3,-282.6,715,-282.6,715,-286,699.2,-286,699.4,-276.7,701.7,-276.7,701.7,-261.9,698.2,-261.8],as=[728.2,-257.1,735.9,-257.5,735.9,-270.6,727.1,-270.5],ns=[735.9,-284.4,735.7,-277.3,726.1,-277.5,725.5,-286.5,738.3,-286.8,738.6,-284.4],$l=[741,-302.6,741,-295.3,738.6,-295.4,738.7,-292,725.3,-291.9,724.6,-302.8],Xl=[711.4,-303,711.4,-296.6,698.1,-296.4,697.8,-307.2,706,-306.8,706,-303],Zl=[[710.6,-260.2],[710.4,-265.6],[710.2,-271],[710,-276.4],[709.6,-281.8],[705,-268.5],[705.2,-281],[731.4,-260.6],[731.6,-267.2],[730.6,-282],[729.6,-297.3],[736.4,-298.6],[702.4,-299.6],[708.4,-299.2]],Ql=w=>721.2+(w+252.5)*.05339,ss=[-259,-266.5,-274,-281.5,-295.5,-300.8].map(w=>[Ql(w)+4.5,w]);async function Jl(w){let{THREE:j,look:T}=w,v=w.heightAt,s=t0=>new Float32Array(t0),c=(t0,K)=>{let h=w.world.buildings.find(g=>g.id===Il[t0]);return h?h.ring:s(K)},q=w.terrain.ringStats(c(0,na)),p=[c(1,ts),c(2,X1),c(3,Z1)].map(t0=>w.terrain.ringStats(t0)),P=v(689,-257.5),d=v(725,-301.5),o=q.min-1.2,a=Math.min(...p.map(t0=>t0.min))-1.2,f=t0=>P+t0,n=t0=>d+t0,m={p:[],n:[],c:[],a:[],q:[],i:[],nv:0},k=[255,255,255],y=Ne,x=[0,0,0,0],M=P,I=(t0,K,h=[0,0,0,0])=>{y=t0,k=[1,3,5].map(g=>parseInt(K.slice(g,g+2),16)),x=h.map(g=>Math.round(Math.max(0,Math.min(1,g))*255))};function L(t0,K,h,g,G,W,O,B,C){return m.p.push(t0,K,h),m.n.push(g,G,W),m.c.push(k[0],k[1],k[2]),m.a.push(O,B,C,y),m.q.push(x[0],x[1],x[2],x[3]),m.nv++}function z(t0,K,h,g,G,W){let O=m.p,B=O[t0*3],C=O[t0*3+1],A=O[t0*3+2],S=O[K*3]-B,t=O[K*3+1]-C,e=O[K*3+2]-A,r=O[h*3]-B,i=O[h*3+1]-C,u=O[h*3+2]-A;(t*u-e*i)*g+(e*r-S*u)*G+(S*i-t*r)*W<0?m.i.push(t0,h,K):m.i.push(t0,K,h)}function H(t0,K,h=0){let g=0,G=0,W=0;for(let C=0;C<4;C++){let A=t0[C],S=t0[(C+1)%4];g+=(A[1]-S[1])*(A[2]+S[2]),G+=(A[2]-S[2])*(A[0]+S[0]),W+=(A[0]-S[0])*(A[1]+S[1])}let O=Math.hypot(g,G,W)||1;g/=O,G/=O,W/=O,g*K[0]+G*K[1]+W*K[2]<0&&(g=-g,G=-G,W=-W);let B=t0.map(C=>L(C[0],C[1],C[2],g,G,W,C[0]+C[2],C[1]-M,h));z(B[0],B[1],B[2],g,G,W),z(B[0],B[2],B[3],g,G,W)}function F(t0,K,h,g,G,W){let O=h-t0,B=g-K,C=Math.hypot(O,B);if(C<.01)return;let A=B/C,S=-O/C,t=L(t0,G,K,A,0,S,0,G-M,C),e=L(h,G,g,A,0,S,C,G-M,C),r=L(h,W,g,A,0,S,C,W-M,C),i=L(t0,W,K,A,0,S,0,W-M,C);z(t,e,r,A,0,S),z(t,r,i,A,0,S)}function V(t0,K,h,g=null){let G=t0.length/2;for(let W=0;W<G;W++){let O=(W+1)%G;g&&g(W),F(t0[W*2],t0[W*2+1],t0[O*2],t0[O*2+1],K,h)}}function l0(t0,K,h=!0){let g=[];for(let O=0;O<t0.length;O+=2)g.push(new j.Vector2(t0[O],t0[O+1]));let G=h?1:-1,W=m.nv;for(let O of g)L(O.x,K,O.y,0,G,0,O.x,K-M,0);for(let O of j.ShapeUtils.triangulateShape(g,[]))z(W+O[0],W+O[1],W+O[2],0,G,0)}function R(t0,K,h,g=!0){V(t0,K,h),g&&l0(t0,h,!0)}function e0(t0,K){let h=t0.length/2,g=[];for(let G=0;G<h;G++){let W=(G+h-1)%h,O=(G+1)%h,B=t0[G*2]-t0[W*2],C=t0[G*2+1]-t0[W*2+1],A=t0[O*2]-t0[G*2],S=t0[O*2+1]-t0[G*2+1],t=Math.hypot(B,C)||1,e=Math.hypot(A,S)||1,r=-C/t,i=B/t,u=-S/e,l=A/e,b=K/(1+r*u+i*l);g.push(t0[G*2]+(r+u)*b,t0[G*2+1]+(i+l)*b)}return g}function b0(t0,K,h,g,G,W,O=6,B=!1){for(let C=0;C<O;C++){let A=C/O*Math.PI*2,S=(C+1)/O*Math.PI*2,t=(A+S)/2;H([[t0+Math.cos(A)*h,G,K+Math.sin(A)*h],[t0+Math.cos(S)*h,G,K+Math.sin(S)*h],[t0+Math.cos(S)*g,W,K+Math.sin(S)*g],[t0+Math.cos(A)*g,W,K+Math.sin(A)*g]],[Math.cos(t),0,Math.sin(t)])}if(B){let C=L(t0,W,K,0,1,0,t0,W-M,0);for(let A=0;A<O;A++){let S=A/O*Math.PI*2,t=(A+1)/O*Math.PI*2;z(C,L(t0+Math.cos(S)*g,W,K+Math.sin(S)*g,0,1,0,t0,W-M,0),L(t0+Math.cos(t)*g,W,K+Math.sin(t)*g,0,1,0,t0,W-M,0),0,1,0)}}}function w0(t0,K,h,g,G,W,O,B,C,A){let S=Kt(t0,K,h,g),t=.42;I(Vo,"#DFE8E5"),V(S,G,G+t),l0(S,G+t,!0),I(Vo,"#B3BDBF",[1,0,0,0]),l0(S,G,!1);let e=W<0?t0:K,r=G-B,i=Math.abs(O-e);H([[e,G,h],[e,G,g],[O,r,g],[O,r,h]],[W*B,-i,0]),I(Vo,"#DFE8E5"),H([[e-W*.1,G+.08,h],[e-W*.1,G+.08,g],[O-W*.1,r+.08,g],[O-W*.1,r+.08,h]],[-W*B,i,0]);for(let u of[h,g])H([[e,G,u],[O,r,u],[O-W*.1,r+.08,u],[e-W*.1,G+.08,u]],[0,0,u===h?-1:1]);for(let[u,l]of C)R(Kt(u-.14,u+.14,l-.14,l+.14),A,G,!1)}M=P;let P0=(t0,K)=>I(Xn,z1[1],[t0,K,0,0]),A0=(t0,K)=>I(Zn,"#3E554F",[0,t0,0,K/32]);A0(.11,eo),F(687,-341.4,687,-332,o,f(eo)),P0(0,.21),F(687,-332,687.2,-295.4,o,f(eo)),P0(0,.27),F(687.2,-295.4,693.3,-295.4,o,f(eo)),A0(.33,eo),F(693.3,-295.4,693.3,-287.2,o,f(eo)),P0(0,.3),F(693.3,-287.2,693,-287.2,o,f(Re)),A0(.39,eo),F(693.3,-287.2,697.8,-287.2,f(Re),f(eo)),A0(.45,eo),F(697.8,-287.2,697.8,-258.7,f(Re),f(eo)),A0(.52,eo),F(696.2,-258.7,687.7,-258.7,f(Re),f(eo)),I(Qn,"#2E3B45",[0,.31,0,0]),F(693,-258.7,687.7,-258.7,o,f(Re)),I(Qn,"#2E3B45",[0,.47,0,0]),F(693,-287.2,693,-258.7,o,f(Re)),P0(1,.57),F(687.7,-259.2,650.7,-259.2,o,f(Xo)),I(M1,"#8D949B",[0,.61,Ve/32,0]),F(687.7,-259.2,650.7,-259.2,f(Xo),f(Ve)),I(Zn,"#3E554F",[1,.71,0,Ve/32]),F(650.7,-259.2,650.7,-267.8,o,f(Ve)),I(Vo,"#E8ECEC"),R(Kt(649.1,650.68,-267.4,-259.6),f(3.6),f(3.9)),l0(Kt(649.1,650.68,-267.4,-259.6),f(3.6),!1),P0(0,.76),F(650.7,-267.8,650.7,-289,o,f(eo)),A0(.79,eo),F(650.7,-289,650.7,-296,o,f(eo)),I(Xn,"#C2C6C7",[0,.8,1,0]),F(650.7,-296,650.7,-313,o,f(eo)),F(650.7,-313,640.8,-313,o,f(eo)),P0(0,.86),F(640.8,-313,640.8,-341.3,o,f(eo)),P0(0,.92),F(640.8,-341.3,687,-341.4,o,f(eo)),I(M1,"#8D949B",[0,.19,Ve/32,0]),F(650.7,-267.8,687.7,-267.8,f(Xo),f(Ve)),F(687.7,-267.8,687.7,-259.2,f(Xo),f(Ve)),I(ea,"#B5B2AA",[0,.2,0,0]),l0(Kt(650.7,687.7,-267.8,-259.2),f(Ve-.25));let p0=e0(na,.3);I(ea,"#B5B2AA",[0,.5,0,0]),l0(p0,f(Xo+.3));let S0=[];for(let t0=p0.length-2;t0>=0;t0-=2)S0.push(p0[t0],p0[t0+1]);I(Ne,"#B9B3AA"),V(S0,f(Xo+.3),f(eo)),I(Ne,"#E2DDD4");for(let t0=0;t0<na.length/2;t0++){let K=(t0+1)%(na.length/2);H([[na[t0*2],f(eo),na[t0*2+1]],[na[K*2],f(eo),na[K*2+1]],[p0[K*2],f(eo),p0[K*2+1]],[p0[t0*2],f(eo),p0[t0*2+1]]],[0,1,0])}I(Vo,"#F2EDE4"),R(Kt(696.2,698,-260.3,-258.5),o,f(22.8),!1),R(Kt(687.4,689,-260,-258.5),o,f(22.8),!1),R(Kt(687.4,698,-260.6,-258.5),f(22.8),f(k1)),l0(Kt(687.4,698,-260.6,-258.5),f(22.8),!1),I(M1,"#C2C6C7",[0,.35,A1/32,0]),V(j1,f(Xo),f(A1)),I(ea,"#B5B2AA",[0,.6,0,0]),l0(j1,f(A1)),I(Vo,"#F2EDE4");for(let t0 of[-268.2,-277.7,-286.7])R(Kt(696.95,697.8,t0-.45,t0+.45),o,f(Re),!1);I(Vo,$a),l0([693,-287.2,697.8,-287.2,697.8,-260.3,696.2,-260.3,696.2,-258.7,693,-258.7],f(Re),!1),I(Ne,"#2F3336");for(let[t0,K]of[[651.6,659.6],[661,669.6],[670.4,678.8],[679.6,687]]){let h=f(4.2),g=f(3.8),G=-259.2,W=-257.6;H([[t0,h,G],[K,h,G],[K,g,W],[t0,g,W]],[0,1,.25]),H([[t0,h-.12,G],[K,h-.12,G],[K,g-.12,W],[t0,g-.12,W]],[0,-1,-.25]),H([[t0,g-.12,W],[K,g-.12,W],[K,g,W],[t0,g,W]],[0,0,1])}V(V1,f(Xo),f(Y1),t0=>A0([.13,.2,.27,.34,.41,.59,.83][t0],28.8)),I(ea,"#B5B2AA",[0,.7,0,0]),l0(V1,f(Y1-.3)),I(M1,"#C2C6C7",[1,.44,C1/32,0]),V($1,f(Xo),f(C1)),I(ea,"#B5B2AA",[0,.8,0,0]),l0($1,f(C1));let L0=d+3.6,V0=693.4,B0=697.5,O0=-330,Z0=-287.25;I(Vo,Q1),H([[V0,L0+.24,O0],[B0,L0+.06,O0],[B0,L0+.06,Z0],[V0,L0+.24,Z0]],[.05,1,0]),H([[B0,L0-.12,O0],[B0,L0+.06,O0],[B0,L0+.06,Z0],[B0,L0-.12,Z0]],[1,0,0]),H([[V0,L0,O0],[V0,L0+.24,O0],[V0,L0+.24,Z0],[V0,L0,Z0]],[-1,0,0]),H([[V0,L0,O0],[B0,L0-.12,O0],[B0,L0+.06,O0],[V0,L0+.24,O0]],[0,0,-1]),I(Vo,$a,[.5,0,0,0]),H([[V0,L0,O0],[B0,L0-.12,O0],[B0,L0-.12,Z0],[V0,L0,Z0]],[0,-1,0]);let bt=[];for(let t0 of[-289.6,-296.9,-304.2,-311.5,-318.8,-326.1,-329.5])for(let K of[693.75,697.15])bt.push([K,t0]);I(Vo,Q1);for(let[t0,K]of bt)b0(t0,K,.1,.1,v(t0,K)-.3,L0-.05,6);M=d;let pt=(t0,K)=>I(ql,"#B38A73",[t0,K,0,0]),E0=(t0,K,h)=>I(Hl,t0>.75?"#1B4C57":t0>.25?"#1F5045":"#1E6263",[t0,K,h/64,0]);pt(.66,.12),F(733,-303,723.4,-303,a,n(qo)),pt(0,.18),F(723.4,-303,723.4,-304,a,n(qo)),E0(0,.24,aa),F(723.4,-304,716.2,-304,a,n(sa)),pt(0,.29),F(716.2,-304,716.2,-303,a,n(qo)),pt(.66,.35),F(716.2,-303,705.9,-303,a,n(qo)),pt(.66,.41),F(705.9,-303,705.9,-313.6,a,n(qo)),pt(0,.47),F(705.9,-313.6,706.7,-313.6,a,n(qo)),E0(0,.53,aa),F(706.7,-313.6,706.7,-330.3,a,n(sa)),pt(0,.58),F(706.7,-330.3,705.9,-330.3,a,n(qo)),pt(.66,.64),F(705.9,-330.3,705.9,-340.9,a,n(qo)),pt(.66,.69),F(705.9,-340.9,716.2,-340.9,a,n(qo)),pt(0,.73),F(716.2,-340.9,716.2,-339.9,a,n(qo)),E0(0,.79,aa),F(716.2,-339.9,723.4,-339.9,a,n(sa)),pt(0,.84),F(723.4,-339.9,723.4,-340.9,a,n(qo)),pt(.66,.9),F(723.4,-340.9,733,-340.9,a,n(qo)),pt(.66,.95),F(733,-340.9,733,-330.3,n(Do-3),n(qo)),E0(0,.07,aa),F(733,-330.3,733,-313.6,n(Do-3),n(sa)),pt(.66,.03),F(733,-313.6,733,-303,n(Do-3),n(qo)),I(Vo,"#E6E1D6");for(let t0 of[Kt(705.9,706.7,-313.6,-303),Kt(705.9,706.7,-340.9,-330.3),Kt(732,733,-340.9,-303),Kt(706.7,716.2,-340.9,-339.9),Kt(723.4,732,-340.9,-339.9),Kt(706.7,716.2,-304,-303),Kt(723.4,732,-304,-303)])l0(t0,n(qo));V(os,n(sa),n(aa),t0=>E0(0,[.15,.43,.67,.91][t0],aa-.8)),I(ea,"#9A9893",[0,.4,0,0]),l0(os,n(aa-.35)),I(Vo,"#E6E9E8"),R(Kt(713.8,725.8,-304,-300.2),n(ke-.8),n(ke-.45)),I(Vo,$a),l0(Kt(713.8,725.8,-304,-300.2),n(ke-.8),!1);for(let[t0,K,h,g]of[[-318,-301.2,-303.4,-313.2],[-342.7,-325.9,-340.5,-330.7]])w0(702.5,716.2,t0,K,n(Jn),-1,705.9,5.4,[[706.3,h],[715.8,h],[706.3,g],[715.8,g]],n(qo)),w0(723.4,735.6,t0,K,n(Jn),1,733,5.4,[[723.8,h],[732.6,h],[723.8,g],[732.6,g]],n(qo));E0(1,.21,Do-.6),F(779.4,-302.7,741.1,-302.7,n(ae-.8),n(Do)),E0(1,.29,Do-.6),F(741.1,-302.7,733,-302.7,a,n(Do)),E0(1,.37,Do-.6),F(779.4,-340.6,779.4,-302.7,a,n(Do)),E0(1,.45,Do-.6),F(733,-340.6,779.4,-340.6,a,n(Do)),E0(1,.21,Do-.6),F(779.4,-302.7,778.9,-302.7,a,n(ae-.8)),pt(0,.95),F(733,-340.9,733,-340.6,a,n(Do-3)),I(ea,"#8F8E88",[0,.7,0,0]),l0(X1,n(Do-.4)),I(Ne,"#B9B6AE"),R(Kt(746,768,-334,-316),n(Do-.4),n(Do+3.6)),I(Ne,"#8A5E4A"),R(Kt(735.8,737.8,-306.6,-304.6),n(Do-.4),n(Do+3.8));let $0=t0=>I(_l,"#A88465",[1,t0,0,0]);$0(.17),F(778.9,-257.9,748.6,-257.9,a,n(ae)),E0(.5,.23,Wa),F(748.6,-257.9,741.1,-257.9,a,n(ae)),E0(.5,.31,Wa),F(741.1,-257.9,741.1,-265.4,a,n(ae)),$0(.39),F(741.1,-265.4,741.1,-302.7,a,n(ae)),$0(.47),F(778.9,-302.7,778.9,-257.9,a,n(ae)),I(ea,"#A9A69E",[0,.2,0,0]),l0(Z1,n(ae-.35)),I(Vo,"#E6E1D6");for(let[t0,K,h,g,G,W]of[[748.6,-257.9,779.35,-257.9,0,1],[778.9,-257.45,778.9,-302.7,1,0],[741.1,-265.4,741.1,-302.7,-1,0]]){let O=G*.45,B=W*.45,C=n(ae-.3),A=n(ae+.05);H([[t0,A,K],[h,A,g],[h+O,A,g+B],[t0+O,A,K+B]],[0,1,0]),H([[t0+O,C,K+B],[h+O,C,g+B],[h+O,A,g+B],[t0+O,A,K+B]],[G,0,W]),H([[t0,C,K],[h,C,g],[h+O,C,g+B],[t0+O,C,K+B]],[0,-1,0])}I(Vo,"#DADDDC"),R(Kt(739.9,749.8,-266.6,-256.7),n(ae+.05),n(ae+.45)),I(Vo,$a),l0(Kt(739.9,749.8,-266.6,-256.7),n(ae+.05),!1),I(Ne,"#214A33");let tt=(t0,K,h,g,G,W)=>{let O=Math.hypot(h-t0,g-K),B=(h-t0)/O,C=(g-K)/O,A=C,S=-B,t=O/W,e=G*t+.25,r=(G+1)*t-.25,i=n(3.6),u=n(2.95),l=1.3,b=(E,Y,a0)=>[t0+B*E+A*Y,a0,K+C*E+S*Y];H([b(e,0,i),b(r,0,i),b(r,l,u),b(e,l,u)],[A*.4,1,S*.4]),H([b(e,l,u-.3),b(r,l,u-.3),b(r,l,u),b(e,l,u)],[A,0,S]),H([b(e,0,i-.06),b(r,0,i-.06),b(r,l,u-.3),b(e,l,u-.3)],[-A*.4,-1,-S*.4]);for(let E of[e,r])H([b(E,0,i),b(E,l,u),b(E,l,u-.3),b(E,0,i-.06)],[B*(E===e?-1:1),0,C*(E===e?-1:1)])};for(let t0=0;t0<12;t0++)t0!==7&&tt(741.1,-265.4,741.1,-302.7,t0,12);for(let t0=3;t0<10;t0++)tt(778.9,-257.9,748.6,-257.9,t0,10);{let t0=B=>{let C=[];for(let A=0;A<B.length;A+=2)C.push(new j.Vector2(B[A],B[A+1]));return C},K=t0(Vl),h=[es,as,ns].map(t0),g=K.concat(...h);I(Ol,"#A79C90");let G=B=>L(B[0],v(B[0],B[1])+.09,B[1],0,1,0,B[0],B[1],0),W=(B,C)=>Math.hypot(B[0]-C[0],B[1]-C[1]),O=(B,C,A)=>{let S=W(B,C),t=W(C,A),e=W(A,B),r=Math.max(S,t,e);if(r<=2.8){z(G(B),G(C),G(A),0,1,0);return}if(r!==S){r===t?O(C,A,B):O(A,B,C);return}let i=[(B[0]+C[0])/2,(B[1]+C[1])/2];O(B,i,A),O(i,C,A)};for(let B of j.ShapeUtils.triangulateShape(K,h))O(...B.map(C=>[g[C].x,g[C].y]))}I(Ne,"#8F8A82");for(let t0 of[es,as,ns,$l,Xl]){let K=0,h=[];for(let g=0;g<t0.length;g+=2){let G=(g+2)%t0.length;K+=t0[g]*t0[G+1]-t0[G]*t0[g+1],h.push([t0[g],t0[g+1]])}K<0&&h.reverse();for(let g=0;g<h.length;g++){let[G,W]=h[g],[O,B]=h[(g+1)%h.length],C=Math.hypot(O-G,B-W);if(C<.05)continue;let A=(B-W)/C,S=-(O-G)/C,t=Math.ceil(C/2.5);for(let e=0;e<t;e++){let r=G+(O-G)*(e/t),i=W+(B-W)*(e/t),u=G+(O-G)*((e+1)/t),l=W+(B-W)*((e+1)/t),b=v(r,i),E=v(u,l),Y=.16;H([[r,b+.2,i],[u,E+.2,l],[u-A*Y,E+.2,l-S*Y],[r-A*Y,b+.2,i-S*Y]],[0,1,0]),H([[r,b-.1,i],[u,E-.1,l],[u,E+.2,l],[r,b+.2,i]],[A,0,S]),H([[r-A*Y,b-.1,i-S*Y],[u-A*Y,E-.1,l-S*Y],[u-A*Y,E+.2,l-S*Y],[r-A*Y,b+.2,i-S*Y]],[-A,0,-S])}}}let I0=(t0,K,h)=>{let g=Math.sin(t0*12.9898+K*78.233+h*37.719)*43758.5453;return g-Math.floor(g)},n0=Zl.flatMap(([t0,K])=>[t0,K,0,(.86+.26*I0(t0,K,3))*(K<-290?.6:.85)]),h0=w.anchors.landmarkTrees;w.anchors.landmarkTrees=h0?Float32Array.from([...h0,...n0]):new Float32Array(n0);let C0=new j.IcosahedronGeometry(1,0),d0=C0.attributes.position.array;for(let[t0,K]of ss){let h=v(t0,K);I(Ne,"#1E1F20"),b0(t0,K,.16,.11,h-.1,h+.6,6),b0(t0,K,.065,.055,h+.6,h+3.95,6),b0(t0,K,.06,.13,h+3.95,h+4.05,6),b0(t0,K,.13,.02,h+4.45,h+4.62,6),I(Ne,"#EFE8D6",[1,0,0,0]);for(let g=0;g<d0.length;g+=9){let G=[0,3,6].map(W=>L(t0+d0[g+W]*.24,h+4.25+d0[g+W+1]*.24,K+d0[g+W+2]*.24,d0[g+W],d0[g+W+1],d0[g+W+2],0,0,0));z(G[0],G[1],G[2],d0[g]+d0[g+3]+d0[g+6],d0[g+1]+d0[g+4]+d0[g+7],d0[g+2]+d0[g+5]+d0[g+8])}}C0.dispose();let z0=new j.BufferGeometry;z0.setAttribute("position",new j.Float32BufferAttribute(m.p,3)),z0.setAttribute("normal",new j.Float32BufferAttribute(m.n,3)),z0.setAttribute("color",new j.BufferAttribute(new Uint8Array(m.c),3,!0)),z0.setAttribute("aW",new j.Float32BufferAttribute(m.a,4)),z0.setAttribute("aP",new j.BufferAttribute(new Uint8Array(m.q),4,!0)),z0.setIndex(m.nv>65535?new j.Uint32BufferAttribute(m.i,1):new j.Uint16BufferAttribute(m.i,1)),z0.computeBoundingSphere();let K0=new j.Mesh(z0,t2(T));K0.matrixAutoUpdate=!1,K0.name="tsrb_centergy:body";let Y0=new j.Group;Y0.name="landmark:tsrb_centergy",Y0.add(K0),w.castShadow(K0);let rt=w.collide,U0=t0=>`tsrb_centergy:${t0}`;return rt.addPolygon(s(jl),{top:f(Xo+.3),bottom:o-2,id:U0("tsrb")}),rt.addPolygon(s([693,-287.2,697.8,-287.2,697.8,-260.3,696.2,-260.3,696.2,-258.7,693,-258.7]),{top:f(Xo+.3),bottom:f(Re-.35),id:U0("tsrb-wing")}),rt.addPolygon(s(Kt(650.7,687.7,-267.8,-259.2)),{top:f(Ve-.25),bottom:f(Xo-.4),id:U0("tsrb-top")}),rt.addPolygon(s(V1),{top:f(Y1-.3),bottom:f(Xo-.4),id:U0("tsrb-penthouse")}),rt.addPolygon(s($1),{top:f(C1),bottom:f(Xo-.4),id:U0("tsrb-plant")}),rt.addPolygon(s(j1),{top:f(A1),bottom:f(Xo-.4),id:U0("tsrb-top-floor")}),rt.addPolygon(s(Kt(696.2,698,-260.3,-258.5)),{top:f(k1),bottom:o-2,id:U0("tsrb-pier")}),rt.addPolygon(s(Kt(687.4,689,-260,-258.5)),{top:f(k1),bottom:o-2,id:U0("tsrb-pier-w")}),rt.addPolygon(s(Kt(687.4,698,-260.6,-258.5)),{top:f(k1),bottom:f(22.6),id:U0("tsrb-lintel")}),[-268.2,-277.7,-286.7].forEach((t0,K)=>rt.addPolygon(s(Kt(696.95,697.8,t0-.45,t0+.45)),{top:f(Re),bottom:o-2,id:U0(`tsrb-column${K}`),walkable:!1})),rt.addPolygon(s(Kt(V0,B0,O0,Z0)),{top:L0+.24,bottom:L0-.15,id:U0("walkway-roof")}),bt.forEach(([t0,K],h)=>rt.addCircle(t0,K,.12,{top:L0,bottom:v(t0,K)-1,id:U0(`walkway-post${h}`),walkable:!1},6)),rt.addPolygon(s(ts),{top:n(aa-.35),bottom:a-2,id:U0("tower")}),rt.addPolygon(s(Kt(713.8,725.8,-303,-300.2)),{top:n(ke-.45),bottom:n(ke-.9),id:U0("tower-canopy")}),rt.addPolygon(s(X1),{top:n(Do-.4),bottom:a-2,id:U0("slab")}),rt.addPolygon(s(Z1),{top:n(ae-.35),bottom:a-2,id:U0("wing")}),ss.forEach(([t0,K],h)=>rt.addCircle(t0,K,.15,{top:v(t0,K)+4.6,bottom:v(t0,K)-1,id:U0(`lamp${h}`),walkable:!1},6)),w.treeless.push(s([697.9,-253.4,741,-252.8,741,-302.6,705.6,-303.3,693,-303.3,693,-258.9,697.9,-258.9])),w.treeless.push(s(Kt(692.6,698.4,-331,-287.2))),Y0}function t2(w){let j=v=>({value:w.linV(v)}),T=v=>v.toFixed(2);return w.litMaterial({vertexColors:!0,uniforms:{uTB0:j(z1[0]),uTB1:j(z1[1]),uTB2:j(z1[2]),uStone:j(Ul),uWhite:j(Q1),uSoffit:j($a),uAlu:j(Yl),uBand:j("#E6E1D6"),uPaveR:j("#8E6A58")},vertexPars:`
attribute vec4 aW; attribute vec4 aP;
varying vec4 vW; varying vec4 vP;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP;`,vertexWorld:"if (aW.w > 7.5 && aW.w < 8.5) wp.xyz = mix(wp.xyz, uCamPos, 0.0007);",fragmentPars:`
varying vec4 vW; varying vec4 vP;
uniform vec3 uTB0, uTB1, uTB2, uStone, uWhite, uSoffit, uAlu, uBand, uPaveR;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// What glass mirrors: the street when the reflected ray points down or level, the muted sky when it points up.
vec3 skyRefl(vec3 R, vec3 nn, float tilt) {
  vec3 rf = reflect(R, nn);
  float y = rf.y + tilt;
  vec3 s = mix(uHorizon, uSkyMid, clamp(y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.09, 0.095, 0.1) + uHorizon * 0.18, s, smoothstep(-0.02, 0.22, y));
  return mix(s, vec3(luma(s)), 0.35);
}
// What is seen through shop glass: a room of height hs and depth dd behind the pane (interior mapping).
vec3 room(float u, float fy, float hs, float dd, vec3 R, vec3 T, float rN, float seed, out float lamp) {
  float s = R.y / rN, a = dot(R, T) / rN;
  float tc = s > 0.0 ? (hs - fy) / s : fy / max(-s, 1e-4);
  lamp = 0.0;
  if (tc < dd) {
    float x = u + tc * a, z = tc;
    if (s > 0.0) {
      float lgt = thin(abs(fract(x / 2.4) - 0.5), 0.12, 0.05) * thin(abs(fract(z / 2.4) - 0.5), 0.12, 0.05);
      lamp = 0.4 + 0.6 * lgt;
      return mix(vec3(0.24, 0.23, 0.21), vec3(0.95, 0.88, 0.74), lgt);
    }
    return vec3(0.12, 0.1, 0.09) * (0.85 + 0.3 * hash2(floor(vec2(x, z) * 0.8) + seed));
  }
  float x = u + dd * a, y = fy + s * dd;
  float k = hash2(vec2(floor(x / 1.8), seed + 5.0));
  vec3 w = vec3(0.2, 0.18, 0.16) * (0.7 + 0.6 * k);
  w = mix(w, vec3(0.1, 0.09, 0.08), step(y, 1.9) * step(0.55, k));
  lamp = 0.25;
  return w;
}
// Running-bond modular brick (0.2 x 0.067 m): each brick a shade between dk and lt round the main colour c, mortar
// joints; averaged to c where the courses get smaller than a couple of pixels.
vec3 brickC(vec3 dk, vec3 c, vec3 lt, float u, float v, float au, float av, float seed) {
  float row = floor(v / 0.0667);
  float uu = u + 0.1 * mod(row, 2.0);
  vec2 cell = vec2(floor(uu / 0.2), row) + seed;
  float t = 0.5 * (hash2(cell) + hash2b(cell));
  vec3 b = t < 0.5 ? mix(dk, c, t * 2.0) : mix(c, lt, t * 2.0 - 1.0);
  float j = max(thin(abs(fract(v / 0.0667 + 0.5) - 0.5) * 0.0667, 0.005, av), thin(abs(fract(uu / 0.2 + 0.5) - 0.5) * 0.2, 0.005, au));
  b = mix(b, c * 0.5 + vec3(0.07, 0.065, 0.06), j * 0.7);
  b = mix(c, b, smoothstep(1.0, 2.6, 0.0667 / av));
  return b * (0.93 + 0.14 * vnoise(vec2(u * 0.21, v * 0.37) + seed));
}
// Office window glass: a dark interior tint with the sky and the street in reflection.
vec3 winGlass(vec3 tint, vec3 R, vec3 nn, float h, float fres) {
  return mix(tint * (0.6 + 0.5 * h), skyRefl(R, nn, (h - 0.5) * 0.3) * 0.85, fres);
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, L = max(vW.z, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
vec3 T = vec3(-n0.z, 0.0, n0.x);                 // along the wall, the way u grows
float rN = max(-dot(R, n0), 0.04);
float fres = 0.2 + 0.55 * pow(1.0 - rN, 3.0);
vec3 wc = vec3(1.0, 0.7, 0.42);                  // warm interior light
float glow = 0.0;
bool wallAO = true;

if (kind == 0) {
  // ---- TSRB brick: shop floor (5 m) and three office floors (4.3 m), parapet. Paired windows with cast-stone sills
  // under a darker soldier course; on 5th St (vP.x) the shop floor is glass between brick piers under a soldier band.
  float nb = max(1.0, floor(L / 3.45 + 0.5)), bw = L / nb;
  float bi = floor(u / bw), bx = u - (bi + 0.5) * bw;
  float shops = step(0.5, vP.x), gf = 1.0 - step(5.0, v);
  float fl = gf > 0.5 ? -1.0 : floor((v - 5.0) / 4.3);
  float fy = gf > 0.5 ? v : (v - 5.0) - fl * 4.3;
  float wy0 = gf > 0.5 ? 1.2 : 0.95, wy1 = gf > 0.5 ? 3.9 : 3.35;
  float rows = step(v, 17.9) * (1.0 - shops * gf);
  float win = inside(abs(bx), -1.0, 0.82, au) * inside(fy, wy0, wy1, av) * rows;
  float sill = inside(abs(bx), -1.0, 0.98, au) * inside(fy, wy0 - 0.24, wy0 + 0.01, av) * rows;
  float lint = inside(abs(bx), -1.0, 0.98, au) * inside(fy, wy1 - 0.01, wy1 + 0.24, av) * rows;
  vec3 c = brickC(uTB0, vColor, uTB2, u, v, au, av, vP.y * 50.0);
  if (vP.z > 0.5) {   // light grey metal panels instead of brick (the NW part of the Williams St face)
    float jp = max(thin(abs(fract(u / 1.15 + 0.5) - 0.5) * 1.15, 0.012, au), thin(abs(fract(v / 1.075 + 0.5) - 0.5) * 1.075, 0.012, av));
    c = vColor * (0.94 + 0.08 * hash2(vec2(floor(u / 1.15), floor(v / 1.075)) + 4.0)) * (1.0 - 0.22 * jp);
  }
  float h = hash2(vec2(bi + floor(vP.y * 97.0), fl + 11.0));
  vec3 gl = winGlass(vec3(0.07, 0.085, 0.085), R, n0, h, fres);
  gl = mix(gl, uAlu * 0.5, max(thin(abs(bx), 0.04, au), thin(abs(fy - wy1 + 0.55), 0.03, av)));
  vec3 pat = mix(c, c * 0.8, lint);
  pat = mix(pat, uStone, sill);
  pat = mix(pat, gl, win);
  float sf = shops * gf * inside(abs(bx), -1.0, 0.5 * bw - 0.45, au) * inside(v, 0.25, 3.85, av);
  float lamp = 0.0;
  vec3 rm = room(bx + 0.5 * bw, v - 0.25, 3.6, 7.0, R, T, rN, bi + vP.y * 13.0, lamp);
  vec3 sg = mix(rm * 0.6, skyRefl(R, n0, 0.0) * 0.7, fres);
  sg = mix(sg, vec3(0.05, 0.05, 0.055), max(thin(abs(fract(bx / 1.55 + 0.5) - 0.5) * 1.55, 0.04, au), thin(abs(v - 3.05), 0.04, av)));
  pat = mix(pat, sg, sf);
  pat = mix(pat, c * 0.76, shops * inside(v, 4.35, 5.0, av));
  float fine = smoothstep(1.6, 4.5, min(bw / au, 4.3 / av));
  float share = rows * 0.26 + shops * gf * 0.6;
  vec3 glA = mix(vec3(0.08), skyRefl(R, n0, 0.0) * 0.8, fres);
  albedo = mix(mix(vColor * 0.97, glA, share), pat, fine);
  albedo = mix(albedo, uStone, inside(v, 17.55, 17.9, av));       // cast-stone band at the top of the brick
  albedo = mix(albedo, uStone * 1.04, inside(v, 18.95, 40.0, av)); // coping
  albedo = mix(albedo, uStone * 0.62, 1.0 - step(0.5, v));          // granite base course
  float lit = step(hash2b(vec2(floor(bi * 0.5) + floor(vP.y * 61.0), fl + 3.0)), 0.4);
  glow = mix(share * 0.3, win * lit * (0.5 + 0.5 * h) + sf * (0.2 + 0.8 * lamp * lamp), fine);
} else if (kind == 1) {
  // ---- TSRB green curtain wall: light grey column covers on a ~9.3 m grid, grey mullions every sixth of a bay, a
  // light grey band at each floor over a row of opaque spandrel glass, a transom, shop glass at street level, a top band.
  float nM = max(1.0, floor(L / 9.3 + 0.5)), pM = L / nM, pw = pM / 6.0;
  float mi = floor(u / pw), fu = u - mi * pw;
  float gf = 1.0 - step(5.0, v);
  float F0 = v < 17.9 ? 5.0 : 17.9, FH = 4.3;
  float fl = gf > 0.5 ? -1.0 : floor((v - F0) / FH);
  float fy = gf > 0.5 ? v : (v - F0) - fl * FH;
  float cm = mod(u, pM);
  float colm = thin(min(cm, pM - cm), 0.22, au);
  float spd = inside(fy, -0.05, 0.42, av) * (1.0 - gf);
  float sgl = inside(fy, 0.42, 1.25, av) * (1.0 - gf);
  float mul = max(thin(min(fu, pw - fu), 0.05, au), max(thin(abs(fy - 1.25), 0.04, av), thin(abs(fy - 3.65), 0.035, av)) * (1.0 - gf));
  float band = inside(v, vP.w * 32.0 - 1.1, 99.0, av);
  float h = hash2(vec2(mi + floor(vP.y * 131.0), fl + 5.0));
  vec3 lg = uAlu * 0.95;
  vec3 rt = vec3(0.42, 0.6, 0.52);
  vec3 gl = mix(vColor * (0.55 + 0.35 * h) * (0.85 + 0.25 * clamp(fy / FH, 0.0, 1.0)), skyRefl(R, n0, (h - 0.5) * 0.3) * rt, fres);
  gl = mix(gl, vColor * 0.5 + skyRefl(R, n0, 0.0) * rt * 0.12, sgl);
  float lamp = 0.0;
  if (gf > 0.5) { vec3 rm = room(u, v, 4.6, 8.0, R, T, rN, mi, lamp); gl = mix(rm * 0.65, skyRefl(R, n0, 0.0) * 0.75, fres); }
  float wht = max(max(spd, colm), band);
  vec3 pat = mix(gl, uAlu * (vP.x > 0.5 ? 1.05 : 0.62), mul);   // vP.x 1: the Williams St corner bay's silver grid
  pat = mix(pat, lg, wht);
  float glassM = (1.0 - wht) * (1.0 - mul) * (1.0 - sgl);
  float fine = smoothstep(1.6, 4.5, min(pw / au, FH / av));
  vec3 glA = mix(vColor * 0.62, skyRefl(R, n0, 0.0) * rt, fres);
  albedo = mix(mix(glA, lg, 0.2 + 0.8 * band), pat, fine);
  float lit = step(hash2b(vec2(floor(mi / 3.0) + floor(vP.y * 89.0), fl + 7.0)), gf > 0.5 ? 0.85 : 0.45);
  glow = mix(0.07, glassM * (gf > 0.5 ? 0.15 + 0.85 * lamp * lamp : lit * (0.45 + 0.4 * h)), fine) * (1.0 - band);
} else if (kind == 2) {
  // ---- Centergy tan brick piers: a cast-stone band at each floor line, one wide four-pane window per floor (vP.x of
  // the pier width) in a light frame, down to the paving (only the slot holds the glazed lobby), a darker brick band
  // at the top.
  vec3 c = brickC(vColor * 0.76, vColor, vColor * 1.17, u, v, au, av, vP.y * 40.0);
  float fl = floor((v - ${T(ke)}) / ${T(wa)}), fy = (v - ${T(ke)}) - fl * ${T(wa)};
  float office = step(0.6, v) * step(v, ${T(sa)});
  float ww = vP.x * L * 0.5, cx = u - 0.5 * L;
  float win = inside(abs(cx), -1.0, ww, au) * inside(fy, 0.85, 3.15, av) * office;
  float inner = inside(abs(cx), -1.0, ww - 0.13, au) * inside(fy, 0.98, 3.02, av);
  float pq = max(2.0 * ww / 4.0, 0.1);
  float mul = win * max(1.0 - inner, thin(abs(fract((cx + ww) / pq + 0.5) - 0.5) * pq, 0.045, au));
  float band = inside(fy, 0.0, 0.5, av) * step(0.6, v) * step(v, ${T(sa+.5)});
  float h = hash2(vec2(floor(vP.y * 71.0), fl + 3.0));
  vec3 gl = mix(vec3(0.03, 0.1, 0.11) * (0.7 + 0.6 * h), skyRefl(R, n0, (h - 0.5) * 0.3) * vec3(0.75, 0.95, 0.95), fres);
  vec3 pat = mix(c, uBand, band);
  pat = mix(pat, mix(gl, uWhite * 0.8, mul), win);
  float topB = inside(v, ${T(sa)}, 80.0, av);
  pat = mix(pat, c * 0.72, topB);
  float fine = smoothstep(1.6, 4.5, min(max(2.0 * ww, 1.0) / au, ${T(wa)} / av));
  float share = office * vP.x * 0.52;
  vec3 far = mix(mix(vColor, uBand, 0.11 * office), gl * 0.9 + uWhite * 0.1, share);
  far = mix(far, vColor * 0.72, topB);
  albedo = mix(far, pat, fine);
  albedo = mix(albedo, uStone * 0.62, 1.0 - step(0.3, v));
  float lit = step(hash2b(vec2(floor(vP.y * 37.0), fl + 1.0)), 0.5);
  glow = mix(share * 0.25, win * (1.0 - mul) * lit * (0.5 + 0.4 * h), fine);
} else if (kind == 3) {
  // ---- Centergy glass. vP.x: 0 slot and top floor (teal, floors from the lobby top), 0.5 low-wing corner (3.6 m
  // floors), 1 slab (blue-teal, light spandrel bands, a stronger mullion every third pane; its floor lines meet the
  // tower's bands). vP.z: where the top band starts.
  float pal = vP.x;
  bool slab = pal > 0.75, wing = pal > 0.25 && pal < 0.75;
  float F0 = pal < 0.25 ? ${T(ke)} : (slab ? ${T(ke-wa)} : 5.0), FH = wing ? 3.6 : ${T(wa)};
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float mi = floor(u / pw), fu = u - mi * pw;
  float gf = 1.0 - step(F0, v);
  float fl = gf > 0.5 ? -1.0 : floor((v - F0) / FH);
  float fy = gf > 0.5 ? v : (v - F0) - fl * FH;
  float sb = slab ? 1.45 : 0.45;
  float spd = inside(fy, -0.03, sb, av) * (1.0 - gf);
  float mul = max(thin(min(fu, pw - fu), 0.035, au), thin(abs(fy - sb - 0.62 * (FH - sb)), 0.03, av) * (1.0 - gf));
  float m3 = slab ? thin(min(mod(u, 3.0 * pw), 3.0 * pw - mod(u, 3.0 * pw)), 0.09, au) : 0.0;
  float h = hash2(vec2(mi + floor(vP.y * 113.0), fl + 9.0));
  float cloud = 0.9 + 0.2 * fbm3(vec2(u, v) * 0.05 + vP.y * 20.0);
  vec3 rt = slab ? vec3(0.42, 0.8, 0.95) : vec3(0.5, 0.85, 0.72);
  float gr = slab ? 0.12 + 0.35 * pow(1.0 - rN, 2.0) : 0.22 + 0.45 * pow(1.0 - rN, 2.0);
  vec3 refl = skyRefl(R, n0, (h - 0.5) * (slab ? 0.08 : 0.3)) * cloud * rt;
  vec3 gl = mix(vColor * (slab ? 0.9 + 0.1 * h : 0.78 + 0.25 * h) * (0.85 + 0.3 * clamp((fy - sb) / (FH - sb), 0.0, 1.0)), refl, gr);
  vec3 spc = slab ? mix(vColor * 2.2 + vec3(0.06), refl * 0.7, 0.35) : uBand * 0.75;
  float lamp = 0.0;
  if (gf > 0.5) { vec3 rm = room(u, v - 0.2, F0 - 0.6, 10.0, R, T, rN, mi, lamp); gl = mix(rm * 0.7, skyRefl(R, n0, 0.0) * 0.75, fres); }
  float fln = slab ? inside(fy, -0.03, 0.3, av) * (1.0 - gf) : 0.0;   // the slab's light floor line
  vec3 pat = mix(gl, spc, spd);
  pat = mix(pat, uAlu * 0.55, max(mul, m3));
  pat = mix(pat, uAlu * 0.95, fln);
  float tb = inside(v, vP.z * 64.0, 99.0, av);
  vec3 tbc = slab ? uAlu * 0.9 : uBand * 0.78;
  pat = mix(pat, tbc, tb);
  float fine = smoothstep(1.6, 4.5, min(pw / au, FH / av));
  vec3 far = mix(mix(vColor * 0.85, skyRefl(R, n0, 0.0) * cloud * rt, gr), spc, (sb / FH) * (1.0 - gf));
  if (slab) far = mix(far, uAlu * 0.95, (0.33 / FH) * (1.0 - gf));
  albedo = mix(mix(far, tbc, tb), pat, fine) * (slab ? 0.8 : wing ? 1.3 : 1.0) * (1.0 + 0.2 * max(dot(n0, uSunDir), 0.0));
  if (v < -0.3) {
    // plinth where the ground falls away to 6th St: concrete with dark service openings
    float od = inside(fract(u / 9.0), 0.25, 0.75, au / 9.0) * inside(v, -4.6, -1.0, av);
    albedo = mix(vec3(0.33, 0.32, 0.3) * (0.9 + 0.2 * vnoise(vec2(u, v) * 0.7)), vec3(0.04), od);
  } else {
    n = vec3(0.0, -1.0, 0.0);   // mirror glass: lit by what it reflects, not by the sun
  }
  float lit = step(hash2b(vec2(floor(mi / 2.0) + floor(vP.y * 61.0), fl + 1.0)), 0.42);
  float hw = hash2(vec2(mi, fl) + 13.0);
  wc = mix(vec3(1.0, 0.72, 0.44), vec3(0.75, 0.8, 0.88), step(0.7, hw));
  glow = mix(0.2 * (1.0 - sb / FH), (1.0 - spd) * (1.0 - mul) * (gf > 0.5 ? 0.2 + 0.8 * lamp * lamp : lit * (0.4 + 0.4 * hw)), fine) * (1.0 - tb) * step(-0.3, v);
} else if (kind == 4) {
  // ---- Centergy low wing: tan brick, continuous cream sill and head bands, one window per ~3 m bay, shop fronts
  // under the awnings, a thick cream cornice.
  float nb = max(1.0, floor(L / 3.0 + 0.5)), bw = L / nb;
  float bi = floor(u / bw), bx = u - (bi + 0.5) * bw;
  float up = step(5.0, v) * step(v, ${T(Wa-.4)});
  float fl = floor((v - 5.0) / 3.6), fy = (v - 5.0) - fl * 3.6;
  vec3 c = brickC(vColor * 0.78, vColor, vColor * 1.22, u, v, au, av, vP.y * 30.0);
  float win = inside(abs(bx), -1.0, 0.7, au) * inside(fy, 0.8, 2.8, av) * up;
  float mul = max(thin(abs(bx), 0.035, au), thin(abs(fy - 2.1), 0.03, av)) * win;
  float bands = max(inside(fy, 0.55, 0.8, av), inside(fy, 2.95, 3.1, av)) * up;
  float h = hash2(vec2(bi + floor(vP.y * 83.0), fl + 2.0));
  vec3 gl = winGlass(vec3(0.05, 0.09, 0.08), R, n0, h, fres);
  vec3 pat = mix(c, uBand, bands);
  pat = mix(pat, mix(gl, uWhite * 0.78, mul), win);
  float shopZ = step(0.5, vP.x) * (1.0 - step(5.0, v));
  float shop = shopZ * inside(abs(bx), -1.0, 0.5 * bw - 0.3, au) * inside(v, 0.2, 3.45, av);
  float lamp = 0.0;
  vec3 rm = room(bx + 0.5 * bw, v - 0.2, 3.6, 7.0, R, T, rN, bi + vP.y * 7.0, lamp);
  vec3 sg = mix(rm * 0.65, skyRefl(R, n0, 0.0) * 0.7, fres);
  sg = mix(sg, vec3(0.06), max(thin(abs(bx), 0.04, au), thin(abs(v - 2.7), 0.04, av)));
  pat = mix(pat, sg, shop);
  pat = mix(pat, uBand, inside(v, 4.55, 5.0, av));
  float fine = smoothstep(1.6, 4.5, min(bw / au, 3.6 / av));
  float share = up * 0.25 + shopZ * 0.6;
  vec3 far = mix(mix(vColor, uBand, 0.12 * up), vec3(0.08) + skyRefl(R, n0, 0.0) * fres * 0.6, share);
  albedo = mix(far, pat, fine);
  albedo = mix(albedo, uBand * 0.95, inside(v, ${T(Wa-.25)}, 30.0, av));   // cornice
  albedo = mix(albedo, albedo * 0.55, inside(v, ${T(Wa-.4)}, ${T(Wa-.25)}, av));
  albedo = mix(albedo, uStone * 0.62, 1.0 - step(0.3, v));
  float lit = step(hash2b(vec2(floor(bi * 0.5) + floor(vP.y * 53.0), fl + 5.0)), 0.4);
  glow = mix(share * 0.3, win * (1.0 - mul) * lit * (0.5 + 0.4 * h) + shop * (0.2 + 0.8 * lamp * lamp), fine);
} else if (kind == 5) {
  // ---- white steel and stone; vP.x: a lattice of slats on the underside, the sky between them where it is 1 (the
  // parasols' open louvres), the shaded roof where it is 0.5 (walkway)
  albedo = vColor * (0.95 + 0.07 * vnoise(vWorld.xz * 0.4 + vWorld.y * 0.3));
  if (vP.x > 0.25) {
    vec2 p = vWorld.xz;
    float ax = max(fwidth(p.x), 1e-4), az = max(fwidth(p.y), 1e-4);
    float s = max(thin(abs(fract(p.x / 0.9 + 0.5) - 0.5) * 0.9, 0.1, ax), thin(abs(fract(p.y / 0.9 + 0.5) - 0.5) * 0.9, 0.1, az));
    vec3 gap = vP.x > 0.75 ? mix(uHorizon, uSkyMid, 0.55) * 1.3 : uSoffit * 0.42;
    albedo = mix(mix(gap, albedo, 0.42), mix(gap, albedo, s), smoothstep(1.5, 4.0, 0.9 / max(ax, az)));
    shadeK *= 1.0 + 0.12 * max(-n0.y, 0.0);
  }
} else if (kind == 6) {
  // ---- roofs: membrane
  albedo = vColor * (0.84 + 0.24 * fbm3(vWorld.xz * 0.13 + vP.y * 40.0));
} else if (kind == 8) {
  // ---- plaza pavers (u, v = world x, z before the camera lean): buff 0.6 x 0.3 m running bond; the axis from 5th St
  // to the tower door in red pavers, with buff edge strips and buff bands across it every 7 m.
  float d = abs(u - (721.2 + (v + 252.5) * 0.05339));
  float axis = 1.0 - smoothstep(4.75 - au, 4.75 + au, d);
  float edge = inside(d, 4.15, 4.75, au);
  float crossB = inside(mod(v + 300.0, 7.0), 0.0, 1.1, av);
  float red = axis * (1.0 - edge) * (1.0 - crossB);
  float row = floor(v / 0.3);
  float bu = u + 0.3 * mod(row, 2.0);
  float hb = hash2(vec2(floor(bu / 0.6), row) + 3.0);
  float jb = max(thin(abs(fract(v / 0.3 + 0.5) - 0.5) * 0.3, 0.006, av), thin(abs(fract(bu / 0.6 + 0.5) - 0.5) * 0.6, 0.006, au));
  vec3 buff = vColor * (0.88 + 0.22 * hb) * (1.0 - 0.3 * jb);
  float rr = floor(u / 0.1);
  float rv = v + 0.1 * mod(rr, 2.0);
  float hr = hash2(vec2(rr, floor(rv / 0.2)) + 7.0);
  float jr = max(thin(abs(fract(u / 0.1 + 0.5) - 0.5) * 0.1, 0.004, au), thin(abs(fract(rv / 0.2 + 0.5) - 0.5) * 0.2, 0.004, av));
  vec3 redc = uPaveR * (0.82 + 0.3 * hr) * (1.0 - 0.3 * jr);
  buff = mix(vColor * 0.98, buff, smoothstep(1.2, 3.0, 0.3 / max(au, av)));
  redc = mix(uPaveR * 0.97, redc, smoothstep(1.2, 3.0, 0.1 / max(au, av)));
  albedo = mix(buff, redc, red) * (0.9 + 0.18 * fbm3(vec2(u, v) * 0.21));
  wallAO = false;
} else if (kind == 10) {
  // ---- shop glass: mullions every 1.5 m and a transom over a lit room
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float mul = max(thin(min(fu, pw - fu), 0.05, au), thin(abs(v - 3.1), 0.05, av));
  float lamp = 0.0;
  vec3 rm = room(u, max(v, 0.05), 4.6, 8.0, R, T, rN, floor(vP.y * 9.0), lamp);
  vec3 c = mix(rm * vec3(0.85, 0.95, 0.9), skyRefl(R, n0, 0.0) * 0.75, fres * 0.6);
  c = mix(c, uAlu * 0.45, mul);
  albedo = mix(vec3(0.12, 0.13, 0.125), c, smoothstep(1.6, 4.5, pw / au));
  n = vec3(0.0, -1.0, 0.0);
  glow = (1.0 - mul) * step(0.0, v) * (0.15 + 0.85 * lamp * lamp);
} else if (kind == 11) {
  // ---- TSRB grey panel top floor: ribbon windows (none where vP.x is set), then the panel screen; coping at vP.z
  float nb = max(1.0, floor(L / 1.72 + 0.5)), pw = L / nb;
  float mi = floor(u / pw), fu = u - mi * pw;
  float fy = v - 17.9;
  float win = inside(fy, 0.75, 3.15, av) * (1.0 - step(0.5, vP.x));
  float mul = thin(min(fu, pw - fu), 0.05, au);
  float jt = max(thin(min(fu, pw - fu), 0.015, au), thin(abs(fract(fy / 1.05 + 0.5) - 0.5) * 1.05, 0.012, av));
  vec3 pan = vColor * (0.92 + 0.12 * hash2(vec2(mi, floor(fy / 1.05)) + vP.y * 9.0)) * (1.0 - 0.25 * jt);
  float h = hash2(vec2(mi + floor(vP.y * 53.0), 7.0));
  vec3 gl = mix(winGlass(vec3(0.06, 0.075, 0.08), R, n0, h, fres), uAlu * 0.55, mul);
  float fine = smoothstep(1.6, 4.5, pw / au);
  albedo = mix(mix(vColor * 0.95, vec3(0.1) + skyRefl(R, n0, 0.0) * fres * 0.5, win * 0.9), mix(pan, gl, win), fine);
  albedo = mix(albedo, uStone, inside(v, vP.z * 32.0 - 0.25, 99.0, av));
  float lit = step(hash2b(vec2(floor(mi / 3.0) + floor(vP.y * 41.0), 2.0)), 0.45);
  glow = mix(win * 0.2, win * (1.0 - mul) * lit * (0.5 + 0.4 * h), fine);
} else {
  // ---- plain paint, metal and bark; vP.x lights it (lamp globes, warm like the campus lamps)
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
  if (vP.x > 0.01) { albedo *= 1.0 - 0.5 * uNight; emissive += vec3(1.0, 0.74, 0.42) * 2.4 * vP.x * uNight; }
}
if (wallAO && abs(n0.y) < 0.5) shadeK *= mix(0.74, 1.0, smoothstep(-0.6, 2.4, v));
emissive += wc * glow * uNight;
`})}var cs={};Se(cs,{build:()=>n2,meta:()=>o2});var o2={key:"taco_bell",name:"Taco Bell (Midtown)",osmIds:[],anchor:[763,-619],facts:["Atlanta's first Taco Bell Cantina when it opened in 2016","Ground floor of University House, a 19-storey student tower","Open past midnight, about 380 m up Spring St from 5th St","Campus lost its Student Center Taco Bell in May 2018: students played taps"]},la=0,P1=1,is=2,Xa=3,rs=4,e2=5,Za=14,Ga=22.35,ie=23.45,Ie=22.9,Qa=29.25,bo=33,Ae=3.1,a2=1.55,J1=.3,tn=[[23.5,5.4],[24.3,4.5],[25.1,3.6],[25.9,2.7],[26.7,1.8]];var B1=3.6;async function n2(w){let{THREE:j,look:T}=w,v=w.heightAt,s=w.world.buildings.find(B=>B.id==="w609565488");if(!s)return null;let c=(B,C)=>{let A=[B,C],S=1;for(let t=0;t<s.ring.length;t+=2){let e=Math.hypot(s.ring[t]-B,s.ring[t+1]-C);e<S&&(S=e,A=[s.ring[t],s.ring[t+1]])}return A},q=c(758.4,-638.1),p=c(760.5,-624.4),P=c(759.2,-611.7),d=Math.hypot(q[0]-708.2,q[1]+635.2),a=[[q[0]+(708.2-q[0])/d*4,q[1]+(-635.2-q[1])/d*4],q,p,P],f=[];for(let B=0,C=0;B<3;B++){let[A,S]=a[B],[t,e]=a[B+1],r=Math.hypot(t-A,e-S);f.push({ax:A,az:S,tx:(t-A)/r,tz:(e-S)/r,nx:(e-S)/r,nz:-(t-A)/r,len:r,u0:C}),C+=r}let n=f[2].u0,m=B=>B<f[1].u0?f[0]:B<f[2].u0?f[1]:f[2];function k(B,C){for(let t=1;t<3;t++)if(Math.abs(B-f[t].u0)<1e-4){let e=f[t-1],r=f[t],i=C/(1+e.nx*r.nx+e.nz*r.nz);return[r.ax+(e.nx+r.nx)*i,r.az+(e.nz+r.nz)*i]}let A=m(B),S=B-A.u0;return[A.ax+A.tx*S+A.nx*C,A.az+A.tz*S+A.nz*C]}function y(B,C,A=1e9){let S=[B,...f.slice(1).map(e=>e.u0).filter(e=>e>B+.001&&e<C-.001),C],t=[B];for(let e=0;e+1<S.length;e++){let r=Math.max(1,Math.ceil((S[e+1]-S[e])/A));for(let i=1;i<=r;i++)t.push(S[e]+(S[e+1]-S[e])*i/r)}return t}let x=v(...k(Ga,2.6))+.3,M=Math.min(5.5,Math.max(2.7,(s.h-(s.roofH||0))/(s.levels||19))),I=s.pad+2*M+.3,L=1/0;for(let B of y(0,Qa,2))L=Math.min(L,v(...k(B,0)));let z=Math.min(L,x)-.5,H=w.world.roads.find(B=>B.id==="w234013260"),F=B=>{if(!H)return 6.5;let C=H.pts[0],A=H.pts[1],S=H.pts[2]-C,t=H.pts[3]-A,e=Math.hypot(S,t),r=l=>((l[0]-C)*-t+(l[1]-A)*S)/e,i=r(k(B,0)),u=i-r(k(B,1));return Math.max(3,(i-H.width/2-.35)/u)},V={p:[],n:[],c:[],k:[],i:[],nv:0},l0=[0,0,0],R=la,e0=0,b0=(B,C)=>{R=B,l0=[1,3,5].map(A=>parseInt(C.slice(A,A+2),16))};function w0(B,C,A,S,t,e,r,i,u=e0){return V.p.push(B,C,A),V.n.push(S,t,e),V.c.push(l0[0],l0[1],l0[2]),V.k.push(R,r,i,u),V.nv++}function P0(B,C,A,S){let t=$=>[V.p[B[$]*3],V.p[B[$]*3+1],V.p[B[$]*3+2]],e=t(0),r=t(1),i=t(2),u=r[0]-e[0],l=r[1]-e[1],b=r[2]-e[2],E=i[0]-e[0],Y=i[1]-e[1],a0=i[2]-e[2];(l*a0-b*Y)*C+(b*E-u*a0)*A+(u*Y-l*E)*S<0?V.i.push(B[0],B[2],B[1],B[0],B[3],B[2]):V.i.push(B[0],B[1],B[2],B[0],B[2],B[3])}function A0(B,C,A,S,t){let e=y(B,C);for(let r=0;r+1<e.length;r++){let i=e[r],u=e[r+1],l=m((i+u)/2),b=k(i,A),E=k(u,A);P0([w0(b[0],S,b[1],l.nx,0,l.nz,i,S-x),w0(E[0],S,E[1],l.nx,0,l.nz,u,S-x),w0(E[0],t,E[1],l.nx,0,l.nz,u,t-x),w0(b[0],t,b[1],l.nx,0,l.nz,i,t-x)],l.nx,0,l.nz)}}function p0(B,C,A,S,t,e=1,r=0,i=0){let u=y(B,C);for(let l=0;l+1<u.length;l++){let b=[[u[l],A,r],[u[l+1],A,r],[u[l+1],S,i],[u[l],S,i]].map(([E,Y,a0])=>{let u0=k(E,Y);return w0(u0[0],t,u0[1],0,e,0,E,Y,a0)});P0(b,0,e,0)}}function S0(B,C,A,S){let t=y(B,C,2.5);for(let e=0;e+1<t.length;e++){let r=t[e],i=t[e+1],u=m((r+i)/2),l=k(r,A),b=k(i,A),E=Math.min(v(l[0],l[1]),S)-.3,Y=Math.min(v(b[0],b[1]),S)-.3;P0([w0(l[0],E,l[1],u.nx,0,u.nz,r,E-x),w0(b[0],Y,b[1],u.nx,0,u.nz,i,Y-x),w0(b[0],S,b[1],u.nx,0,u.nz,i,S-x),w0(l[0],S,l[1],u.nx,0,u.nz,r,S-x)],u.nx,0,u.nz)}}function L0(B,C,A,S,t,e){let r=m(B+e*.001),i=k(B,C),u=k(B,A),l=r.tx*e,b=r.tz*e,E=S===null?v(i[0],i[1])-.3:S,Y=S===null?v(u[0],u[1])-.3:S;P0([w0(i[0],E,i[1],l,0,b,C,E-x),w0(u[0],Y,u[1],l,0,b,A,Y-x),w0(u[0],t,u[1],l,0,b,A,t-x),w0(i[0],t,i[1],l,0,b,C,t-x)],l,0,b)}function V0(B,C,A,S,t,e){let r=[];for(let i=0;i<e;i++){let u=(i+.5)/e*Math.PI*2;r.push([B+Math.cos(u)*A,C+Math.sin(u)*A,Math.cos(u),Math.sin(u)])}for(let i=0;i<e;i++){let u=r[i],l=r[(i+1)%e],b=(u[2]+l[2])/2,E=(u[3]+l[3])/2;P0([w0(u[0],S,u[1],b,0,E,0,0),w0(l[0],S,l[1],b,0,E,0,0),w0(l[0],t,l[1],b,0,E,0,0),w0(u[0],t,u[1],b,0,E,0,0)],b,0,E)}for(let i=1;i+1<e;i+=2){let u=[0,i,i+1,Math.min(i+2,e-1)].map(l=>w0(r[l][0],t,r[l][1],0,1,0,0,0));P0(u,0,1,0)}}b0(is,"#2F3A44"),A0(0,Qa,.06,z,x+Ae),b0(Xa,"#C6C9CB"),A0(0,Ie,.06,x+Ae,I),b0(Xa,"#34353A"),A0(Ie,Qa,.06,x+Ae,x+4.75),b0(Xa,"#393A37"),A0(Za,Ie,.09,x+Ae,x+4.45);let B0=s2(j),O0=ie+.45,Z0=Math.min(1.1*B0.aspect,O0-n-.1),bt=O0-Z0,pt=Z0/B0.aspect,E0=x+3.25,$0=E0+pt;{let B=m((bt+O0)/2),C=(t,e)=>k(t,e);b0(rs,"#393A37");let A=C(O0,.2),S=C(bt,.2);P0([w0(A[0],E0,A[1],B.nx,0,B.nz,0,0),w0(S[0],E0,S[1],B.nx,0,B.nz,1,0),w0(S[0],$0,S[1],B.nx,0,B.nz,1,1),w0(A[0],$0,A[1],B.nx,0,B.nz,0,1)],B.nx,0,B.nz),b0(la,"#393A37"),p0(bt,O0,.06,.2,$0,1),p0(bt,O0,.06,.2,E0,-1),L0(bt,.06,.2,E0,$0,-1),L0(O0,.06,.2,E0,$0,1)}b0(la,"#C9CCCE");let tt=4.4,I0=Za-.3,n0=x+Ae+.02,h0=n0+.32;p0(tt,I0,.06,1.7,h0,1),p0(tt,I0,.06,1.7,n0,-1),A0(tt,I0,1.7,n0,h0),L0(tt,.06,1.7,n0,h0,-1),L0(I0,.06,1.7,n0,h0,1);let C0=4.2,d0=x+4.75;b0(e2,"#2E2F35"),p0(Ie,bo,.06,C0,d0,-1),b0(Xa,"#40444C"),e0=I-x,A0(Ie,bo,C0,d0,I),L0(Ie,.06,C0,d0,I,-1),L0(bo,B1,C0,d0,I,1),e0=0,b0(la,"#55565A"),p0(Ie,bo,.06,C0,I,1);let z0=8;b0(P1,"#A9A9A6"),p0(z0,ie,.06,2.6,x,1,1,.75),p0(ie,bo,.06,6,x,1,1,.5),S0(z0,ie,2.6,x),S0(ie,bo,6,x),L0(ie,2.6,6,null,x,-1),L0(bo,B1,6,null,x,1),L0(z0,.06,2.6,null,x,-1),b0(P1,"#B5B4AC"),tn.forEach(([B,C],A)=>{let S=x+A*J1,t=S+J1,e=tn[A+1];e?(p0(B,bo,e[1],C,t,1,.9,.7),p0(B,e[0],.06,e[1],t,1,1,.9)):p0(B,bo,.06,C,t,1,1,.9),A0(B,bo,C,S,t),L0(B,.06,C,S,t,-1),C>B1&&L0(bo,B1,C,S,t,1)}),b0(P1,"#A3A3A3");let K0=y(4,bo,2.6),Y0=K0.map(B=>{let C=F(B);return[.06,2.4,4.8,(4.8+C)/2,C].map(S=>{let t=k(B,S);return w0(t[0],v(t[0],t[1])+.07,t[1],0,1,0,B,S,Math.max(0,1-S/6))})});for(let B=0;B+1<Y0.length;B++)for(let C=0;C+1<5;C++)P0([Y0[B][C],Y0[B+1][C],Y0[B+1][C+1],Y0[B][C+1]],0,1,0);let rt=[[19,5.3],[21.4,5.5]].map(([B,C])=>{let A=k(B,C);return[A[0],A[1],v(A[0],A[1])+.07]});for(let[B,C,A]of rt){b0(la,"#4A4D52"),V0(B,C,.05,A,A+.72,4),V0(B,C,.24,A,A+.04,6),b0(la,"#9A9EA2"),V0(B,C,.4,A+.72,A+.76,8),b0(la,"#7C8085");for(let S=0;S<3;S++){let t=S/3*Math.PI*2+.5;V0(B+Math.cos(t)*.72,C+Math.sin(t)*.72,.17,A,A+.46,6)}}let U0=new j.BufferGeometry;U0.setAttribute("position",new j.Float32BufferAttribute(V.p,3)),U0.setAttribute("normal",new j.Float32BufferAttribute(V.n,3)),U0.setAttribute("color",new j.BufferAttribute(new Uint8Array(V.c),3,!0)),U0.setAttribute("aK",new j.Float32BufferAttribute(V.k,4)),U0.setIndex(V.nv>65535?new j.Uint32BufferAttribute(V.i,1):new j.Uint16BufferAttribute(V.i,1)),U0.computeBoundingSphere();let t0=new j.Mesh(U0,l2(T,B0.tex,n));t0.matrixAutoUpdate=!1,t0.name="taco_bell:storefront";let K=new j.Group;K.name="landmark:taco_bell",K.add(t0),w.castShadow(t0);let h=w.collide,g=B=>new Float32Array(B.flat()),G=(B,C,A)=>y(B,C).map(S=>k(S,A));h.addPolygon(g([...G(z0,bo,0),k(bo,6),k(ie,6),...G(z0,ie,2.6).reverse()]),{top:x,bottom:x-3,id:"taco_bell:landing"}),tn.forEach(([B,C],A)=>h.addPolygon(g([k(B,0),k(bo,0),k(bo,C),k(B,C)]),{top:x+(A+1)*J1,bottom:x-3,id:`taco_bell:step${A+1}`})),h.addPolygon(g([k(Ie,0),k(bo,0),k(bo,C0),k(Ie,C0)]),{top:I,bottom:d0,id:"taco_bell:overhang"}),rt.forEach(([B,C,A],S)=>h.addCircle(B,C,.92,{top:A+.76,bottom:A-.5,id:`taco_bell:table${S+1}`},8));let W=k((Ga+ie)/2,.9);w.anchors.tacoBell={pos:new j.Vector3(W[0],x,W[1]),name:"Taco Bell"};let O=y(4,bo+1.8,2.6);return w.treeless.push(g([...G(4,bo+1.8,0),...O.reverse().map(B=>k(B,F(Math.min(B,bo))+1.8))])),K}function s2(w){let j=document.createElement("canvas"),T=j.getContext("2d"),v='700 232px "Helvetica Neue", Helvetica, Arial, sans-serif',s="TACO BELL";T.font=v;let c=Math.ceil(T.measureText(s).width+64);j.width=c,j.height=256,T.fillStyle="#000",T.fillRect(0,0,c,256),T.font=v,T.textAlign="center",T.textBaseline="middle",T.globalCompositeOperation="lighter",T.filter="blur(6px)",T.fillStyle="#0000ff",T.fillText(s,c/2-8,140),T.filter="none",T.fillStyle="#00ff00";for(let p=1;p<=12;p++)T.fillText(s,c/2-p*.5,130+p);T.fillStyle="#ff0000",T.fillText(s,c/2,130);let q=new w.CanvasTexture(j);return q.anisotropy=4,{tex:q,aspect:c/256}}function l2(w,j,T){let v=q=>({value:w.linV(q)}),s=q=>q.toFixed(3),c=["#E3892F","#EAC54A","#C8453B","#C93A8E","#6E3D8F","#5AA05E"].map(q=>w.linV(q));return w.litMaterial({vertexColors:!0,uniforms:{uSign:{value:j},uFrame:v("#A9ADB0"),uDark:v("#2E2F34"),uLed:v("#D5A1CF"),uFace:v("#F2F5F0"),uEdge:v("#A9ADA6"),uRed:v("#C9343C"),uWhite:v("#ECE8E2")},vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vColor = pow(vColor, vec3(2.2)); vK = aK;",fragmentPars:`
uniform sampler2D uSign;
uniform vec3 uFrame, uDark, uLed, uFace, uEdge, uRed, uWhite;
varying vec4 vK;
const vec3 DECOR[6] = vec3[6](${c.map(q=>`vec3(${s(q.x)}, ${s(q.y)}, ${s(q.z)})`).join(", ")});
const vec3 WARM = vec3(1.0, 0.66, 0.38);
const vec3 MAG = vec3(0.78, 0.2, 0.86);
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }`,fragmentMain:`
int kd = int(vK.x + 0.5);
float a = vK.y, b = vK.z;
vec3 sg = texture(uSign, vec2(a, b)).rgb;            // read in uniform control flow; only the sign uses it
float aa = max(fwidth(a), 1e-4), ab = max(fwidth(b), 1e-4);
vec3 base = vColor;
if (kd == ${la}) {
  albedo = base * (0.93 + 0.12 * vnoise(vWorld.xz * 0.9 + vWorld.y * 0.7));
} else if (kd == ${P1}) {
  // concrete: 1.5 m joints on the treads, a darker foot on the risers, warm spill from the shop at night
  float j = n.y > 0.5 ? max(thin(abs(fract(a / 1.5 + 0.5) - 0.5) * 1.5, 0.012, aa), thin(abs(fract(b / 1.5 + 0.5) - 0.5) * 1.5, 0.012, ab)) : 0.0;
  albedo = base * (0.9 + 0.16 * fbm3(vWorld.xz * 0.6 + vWorld.y)) * (1.0 - 0.2 * j);
  emissive += base * WARM * 0.3 * vK.w * uNight;
} else if (kd == ${is}) {
  // storefront: a = u along the frontage, b = height above the floor
  float u = a, v = b;
  float z0 = 0.0, bw = 2.0, zone = 0.0;
  if (u >= ${s(Za)}) { zone = 1.0; z0 = ${s(Za)}; bw = ${s((T-Za)/2)}; }
  if (u >= ${s(T)}) { zone = 2.0; z0 = ${s(T)}; bw = ${s((Ga-T)/3)}; }
  if (u >= ${s(Ga)}) { zone = 3.0; z0 = ${s(Ga)}; bw = ${s(ie-Ga)}; }
  if (u >= ${s(ie)}) { zone = 4.0; z0 = ${s(ie)}; bw = ${s((Qa-ie)/3)}; }
  float tb = step(1.5, zone);                                   // the Taco Bell bays
  float sill = zone > 3.5 ? ${s(a2)} : 0.0, head = ${s(Ae)};
  float fx = (fract((u - z0) / bw) - 0.5) * bw;
  float bay = floor((u - z0) / bw) + zone * 7.0;
  float inFrame = inside(v, sill - 0.04, head + 0.02, ab);
  float mull = thin(bw * 0.5 - abs(fx), zone > 2.5 && zone < 3.5 ? 0.07 : 0.035, aa);
  float rails = max(inside(v, sill - 0.04, sill + 0.08, ab), inside(v, head - 0.12, head + 0.02, ab));
  float trans = zone > 2.5 && zone < 3.5 ? inside(v, 2.26, 2.36, ab) : thin(abs(v - 2.42), 0.03, ab);
  float bar = zone > 2.5 && zone < 3.5 ? inside(v, 0.98, 1.04, ab) * inside(abs(fx), -1.0, 0.36, aa) : 0.0;
  float frame = clamp(max(max(mull, rails), max(trans, bar)), 0.0, 1.0) * inFrame;
  float glass = inside(v, sill, head, ab) * (1.0 - frame);
  // glass: dark tint, brighter with height (sky in it); the lit interior shows through
  float wy = clamp((v - sill) / max(head - sill, 0.1), 0.0, 1.0);
  vec3 g = base * (0.8 + 0.5 * wy) + uHorizon * (0.05 + 0.14 * wy);
  float slat = hash2(vec2(floor(u / 0.34), 17.0));
  vec3 deco = DECOR[int(slat * 5.99)];
  float decoM = tb * inside(v, 1.75, 2.95, ab) * step(0.25, fract(u / 0.34));
  vec3 inner = mix(WARM * 0.35, deco, decoM);
  g = mix(g, inner * 0.55, 0.22 + 0.2 * decoM);
  // next door: a red window graphic with white rays (a generic comic burst, no text)
  if (zone > 0.5 && zone < 1.5) {
    vec2 q = vec2(fx, v - 1.35);
    float ray = step(0.5, fract(atan(q.y, q.x) * 2.546 + 0.25));
    vec3 burst = mix(uRed, uWhite, ray * smoothstep(0.35, 0.45, length(q)) * 0.85);
    burst = mix(burst, uWhite, 1.0 - smoothstep(0.3, 0.34, length(q)));
    g = mix(g, burst, inside(v, 0.15, 2.36, ab) * inside(abs(fx), -1.0, bw * 0.5 - 0.06, aa));
  }
  albedo = mix(uDark * (0.95 + 0.08 * vnoise(vec2(u * 0.5, v * 2.0))), g, glass);
  albedo = mix(albedo, uFrame, frame);
  // magenta LED strip along the Taco Bell head
  float led = tb * inside(v, head - 0.19, head - 0.13, ab);
  albedo = mix(albedo, uLed, led);
  // night (and a little by day): warm interior, the decor, pendant lamps, the LED
  float lit = tb > 0.5 ? 1.0 : step(0.3, hash2(vec2(bay, 5.0)));
  vec3 night = WARM * (0.42 + 0.22 * hash2(vec2(bay, 9.0))) + deco * decoM * 0.55;
  vec2 lc = vec2((fract(u / 1.2) - 0.5) * 1.2, v - 2.62);
  night += WARM * tb * 1.2 * (1.0 - smoothstep(0.05, 0.12, length(lc)));
  emissive += night * glass * lit * (0.06 + 0.94 * uNight);
  emissive += MAG * led * (0.45 + 1.2 * uNight);
} else if (kd == ${Xa}) {
  // panel fascia: long horizontal panels, 2.4 m x 0.6 m, 4 cm joints (they read to ~60 m); the LED's magenta wash
  // just above the head at night
  float ju = thin(abs(fract(a / 2.4 + 0.5) - 0.5) * 2.4, 0.02, aa);
  float jv = thin(abs(fract((b - ${s(Ae)}) / 0.6 + 0.5) - 0.5) * 0.6, 0.02, ab);
  albedo = base * (0.94 + 0.08 * vnoise(vec2(a, b) * 0.6)) * (1.0 - 0.3 * max(ju, jv));
  albedo *= mix(0.92, 1.04, smoothstep(${s(Ae)}, ${s(Ae+4)}, b));
  if (vK.w > 0.0) albedo = mix(albedo, base * 1.7, inside(b, vK.w - 0.2, vK.w + 1.0, ab));   // coping
  emissive += MAG * 0.22 * exp(-max(b - ${s(Ae)}, 0.0) * 2.2) * step(${s(T)}, a) * step(b, ${s(Ae+2)}) * uNight;
} else if (kd == ${rs}) {
  // dark grey band; letters: white faces, light grey returns, a soft shadow; the faces glow white at night
  vec3 c = mix(base, base * 0.4, sg.b * (1.0 - sg.g));
  c = mix(c, uEdge, sg.g);
  c = mix(c, uFace, sg.r);
  albedo = c;
  emissive += vec3(1.0, 0.97, 0.93) * 0.95 * sg.r * uNight;
} else {
  // soffit: round downlights every 2.1 m x 1.5 m
  vec2 cc = vec2((fract((a - ${s(Ie+.9)}) / 2.1) - 0.5) * 2.1, (fract((b - 0.8) / 1.5) - 0.5) * 1.5);
  float r = length(cc);
  float disc = (1.0 - smoothstep(0.09, 0.09 + 1.5 * max(aa, ab), r)) * step(b, 4.2);
  albedo = base * (0.95 + 0.06 * vnoise(vWorld.xz * 0.8));
  albedo = mix(albedo, vec3(0.5), disc);
  emissive += vec3(1.0, 0.82, 0.56) * (disc * 1.2 + 0.1 * exp(-r * 3.0) * step(b, 4.2)) * uNight;
  // the LED's purple glow under the dark soffit, fading out ~2 m from the Taco Bell glass (the night beacon)
  emissive += MAG * 0.3 * exp(-b * 0.8) * step(a, ${s(Qa)}) * uNight;
}
`})}var ys={};Se(ys,{build:()=>m2,meta:()=>i2});var i2={key:"frat_row",name:"Frat Row (Greek Sector)",osmIds:["w42706799","w42706611","w42706636","w42706669","w42706815","w42725945","r302113","w42726152","w42726143","w42706786","w42830320","w42706609","w42830080","w42706784","w42725913","w42706780","w977375254","w42830212","w42706814"],anchor:[360,-150],keepNames:!0,facts:["Greek houses for Tech's 55 fraternity and sorority chapters","Alpha Tau Omega, chartered 18 Sep 1888, was the first fraternity at Tech","Chi Phi's 1929 house is on the National Register of Historic Places","Sigma Chi's round brick rotunda marks the corner of 4th and Techwood"]},r2=0,ps=1,c2=2,vs=3,qe=4,xs=5,fs=0,gs=1,Ce=Math.PI*2,St=(w,j=0,T=0,v=0,s=0,c=0,q=0,p=0)=>w+4*j+32*T+256*v+512*s+1024*c+4096*q+16384*p,us=(w,j,T)=>Math.min(T,Math.max(j,w)),hs="\u0391\u0392\u0393\u0394\u0395\u0396\u0398\u039A\u039B\u039C\u039D\u039E\u03A0\u03A3\u03A4\u03A5\u03A6\u03A7\u03A8\u03A9",f2="ACDEGHIKLMPST",u2=[["w42830020","\u0394\u03A4\u0394"],["w42725899","\u0394\u03A5",0],["w42725860","\u039A\u0391"],["w42706787","\u039B\u03A7\u0391"],["w42706665","\u03A6\u0394\u0398"],["w42706781","\u03A6\u039A\u03A3"],["w42706610","\u03A6\u039A\u0398"],["w60980695","\u03A6\u03A3\u039A"],["w42726125","\u03A8\u03A5"],["w42706662","\u03A3\u039D"],["w42726021","\u03A4\u039A\u0395",180],["w42726049","\u0398\u03A7"],["w42726048","\u0396\u0392\u03A4"],["w42706816","\u0391\u03A7\u03A9",null,1],["w42706808","\u0391\u0394\u03A0",null,1],["w42725969","\u0391\u0393\u0394",null,1],["w951519945","\u0391\u03A6",null,1],["w42726110","\u0391\u039E\u0394",null,1],["w42725968","\u0396\u03A4\u0391",180,1],["w42725972","\u0391\u03A3\u03A6",180]],h2=[[495,-101,494,-131,[[6,-1],[14,1],[23,-1]]],[494,-131,487,-198,[[12,1],[30,-1],[46,1]]],[495,73,496,-37,[[30,-1],[46,1]]],[341,-140,341,-201,[[20,-1],[38,1]]],[313,-10,294,-81,[[18,-1],[40,-1]]],[391,-45,391,-14,[[10,1],[22,1]]]],d2={w245700194:3,w310449474:3,w9243347:3,w179233468:2,w240798123:2},ds=["#8E1F24","#2F3F5C","#C9C8C3","#1F2124","#6B6E72","#E3E1DB","#3E5B3A","#7B6A55","#1D3557","#A8A9AD"],ms=["#7A2E2A","#4C5A6B","#5E4B3A","#3F5A45","#8A7A5C"],Go=[[473.5,-54.3],[487.9,-44.9],[487.2,7.2],[451,6.7],[451.7,-30.2]];async function m2(w){let{THREE:j}=w,T=w.look,v=t=>T.lin(t),s=w.collide,c=w.heightAt,q=new Map;for(let t of w.world.buildings)q.set(t.id,t);let p=bs(!1),P=bs(!0),d=b2(j),o={trim:v("#ECEAE3"),cast:v("#D8CCAE"),stone2:v("#C9C4B8"),granite:v("#A9A59C"),conc:v("#BDBAB2"),brickD:v("#8E4A3A"),brickR:v("#9A4636"),iron:v("#1B1C1E"),dark:v("#1E2022"),navy:v("#1F2A44"),gold:v("#C9A24A"),goldL:v("#D9B862"),oak:v("#A9733F"),lamp:v("#F2E2B8"),hedge:v("#40552F"),pole:v("#C9CCCF"),fence:v("#2E4A3A"),clay:v("#9A5B3C"),deck:v("#8C7A66")},a=(t=.04,e=0,r=0)=>[r2,t,e,r],f=t=>[c2,t,0,0],n=t=>[ps,0,0,t],m=(t=0)=>[xs,0,0,t],k=[vs,0,0,0],y=(t,e)=>{try{e()}catch(r){w.report(`frat_row ${t}`,r)}};function x(t,e,r,i,u,l){let b=i,E=-r;return{ox:t,oz:e,nx:r,nz:i,tx:b,tz:E,Y:u,yb:l,yaw:Math.atan2(r,i),x:(Y,a0)=>t+b*Y+r*a0,z:(Y,a0)=>e+E*Y+i*a0,p:(Y,a0,u0)=>[t+b*Y+r*u0,u+a0,e+E*Y+i*u0],v:(Y,a0,u0)=>[b*Y+r*u0,a0,E*Y+i*u0],g:(Y,a0)=>c(t+b*Y+r*a0,e+E*Y+i*a0)-u}}let M=x(0,0,0,1,0,0);function I(t,e,r,i,u){let l=t.tx*i+t.nx*u,b=t.tz*i+t.nz*u,E=Math.hypot(l,b);return x(t.x(e,r),t.z(e,r),l/E,b/E,t.Y,t.yb)}function L(t,e,r){let i=q.get(t);if(!i)return null;let u=i.ring,l=u.length/2,b=(e%l+l)%l,E=(b+1)%l,Y=u[2*b],a0=u[2*b+1],u0=u[2*E],$=u[2*E+1],U=Math.hypot(u0-Y,$-a0),_=($-a0)/U,Q=(Y-u0)/U,v0=(Y+u0)/2,x0=(a0+$)/2,f0=w.terrain.ringStats(u),m0=x(v0,x0,_,Q,Math.max(c(v0+_,x0+Q)+r,f0.median+.25),f0.min-.8);return m0.b=i,m0.id=t,m0.lo=m0.yb-m0.Y,m0}let z=(t,e,r,i,u,l)=>p.face(e.map(b=>t.p(b[0],b[1],b[2])),t.v(r[0],r[1],r[2]),i,u,l),H=(t,e,r,i,u,l,b)=>P.face(e.map(E=>t.p(E[0],E[1],E[2])),t.v(r[0],r[1],r[2]),i,u,l,b);function F(t,e,r,i,u,l,b,E,Y,a0=null,u0=!0,$=!1){e>r&&([e,r]=[r,e]),l>b&&([l,b]=[b,l]),z(t,[[e,i,l],[e,i,b],[e,u,b],[e,u,l]],[-1,0,0],E,Y,a0),z(t,[[r,i,l],[r,i,b],[r,u,b],[r,u,l]],[1,0,0],E,Y,a0),z(t,[[e,i,l],[r,i,l],[r,u,l],[e,u,l]],[0,0,-1],E,Y,a0),z(t,[[e,i,b],[r,i,b],[r,u,b],[e,u,b]],[0,0,1],E,Y,a0),u0&&z(t,[[e,u,l],[r,u,l],[r,u,b],[e,u,b]],[0,1,0],E,Y,a0),$&&z(t,[[e,i,l],[r,i,l],[r,i,b],[e,i,b]],[0,-1,0],E,Y,a0)}function V(t,e,r,i,u,l,b,E,Y,a0=15,u0=t.lo){a0&1&&z(t,[[e,u0,u],[r,u0,u],[r,l,u],[e,l,u]],[0,0,1],b,E,Y),a0&2&&z(t,[[e,u0,i],[r,u0,i],[r,l,i],[e,l,i]],[0,0,-1],b,E,Y),a0&4&&z(t,[[e,u0,i],[e,u0,u],[e,l,u],[e,l,i]],[-1,0,0],b,E,Y),a0&8&&z(t,[[r,u0,i],[r,u0,u],[r,l,u],[r,l,i]],[1,0,0],b,E,Y)}let l0=(t,e,r,i,u,l,b,E,Y)=>z(t,[[e,u,i],[r,u,i],[r,l,i],[e,l,i]],[0,0,1],b,E,Y);function R(t,e,r,i,u,l,b,E,Y,a0,u0,$,U,_,Q,v0=o.trim){let x0=E?(yt,at,st)=>[yt,at,st]:(yt,at,st)=>[st,at,yt],[f0,m0,R0,J0]=E?[e,r,i,u]:[i,u,e,r],it=(f0+m0)/2,j0=(b-l)/((m0-f0)/2),wt=l-Y*j0,Ct=Y*.8;for(let yt of[-1,1]){let at=yt<0?f0-Y:m0+Y;z(t,[x0(at,wt,R0-Ct),x0(at,wt,J0+Ct),x0(it,b,J0+Ct),x0(it,b,R0-Ct)],x0(yt,1,0),a0,u0),z(t,[x0(at,wt-.22,R0-Ct),x0(at,wt-.22,J0+Ct),x0(at,wt,J0+Ct),x0(at,wt,R0-Ct)],x0(yt,0,0),v0,a(.02))}for(let[yt,at,st]of[[1,R0,-1],[2,J0,1]]){if(!($&yt))continue;z(t,[x0(f0,l,at),x0(m0,l,at),x0(it,b,at)],x0(0,0,st),U,_,Q);let mt=at+st*Ct;for(let Yt of[f0-Y,m0+Y])z(t,[x0(Yt,wt-.26,mt),x0(Yt,wt,mt),x0(it,b,mt),x0(it,b-.26,mt)],x0(0,0,st),v0,a(.02))}}function e0(t,e,r,i,u,l,b,E,Y,a0,u0){let $=e-E,U=r+E,_=i-E,Q=u+E,v0=r-e>=u-i,x0=Math.min(r-e,u-i)/2,f0=(b-l)/x0,m0=l-E*f0,R0=x0+E,J0=(e+r)/2,it=(i+u)/2;if(v0){let wt=[$+R0,b,it],Ct=[U-R0,b,it];z(t,[[$,m0,Q],[U,m0,Q],Ct,wt],[0,1,1],Y,a0),z(t,[[$,m0,_],[U,m0,_],Ct,wt],[0,1,-1],Y,a0),z(t,[[$,m0,_],[$,m0,Q],wt],[-1,1,0],Y,a0),z(t,[[U,m0,_],[U,m0,Q],Ct],[1,1,0],Y,a0)}else{let wt=[J0,b,_+R0],Ct=[J0,b,Q-R0];z(t,[[$,m0,_],[$,m0,Q],Ct,wt],[-1,1,0],Y,a0),z(t,[[U,m0,_],[U,m0,Q],Ct,wt],[1,1,0],Y,a0),z(t,[[$,m0,_],[U,m0,_],wt],[0,1,-1],Y,a0),z(t,[[$,m0,Q],[U,m0,Q],Ct],[0,1,1],Y,a0)}let j0=m0-.22;z(t,[[$,j0,Q],[U,j0,Q],[U,m0,Q],[$,m0,Q]],[0,0,1],o.trim,a(.02)),z(t,[[$,j0,_],[U,j0,_],[U,m0,_],[$,m0,_]],[0,0,-1],o.trim,a(.02)),z(t,[[$,j0,_],[$,j0,Q],[$,m0,Q],[$,m0,_]],[-1,0,0],o.trim,a(.02)),z(t,[[U,j0,_],[U,j0,Q],[U,m0,Q],[U,m0,_]],[1,0,0],o.trim,a(.02)),u0&&(z(t,[[e,j0,u],[r,j0,u],[U,j0,Q],[$,j0,Q]],[0,-1,0],u0,a(.02)),z(t,[[e,j0,i],[r,j0,i],[U,j0,_],[$,j0,_]],[0,-1,0],u0,a(.02)),z(t,[[e,j0,i],[e,j0,u],[$,j0,Q],[$,j0,_]],[0,-1,0],u0,a(.02)),z(t,[[r,j0,i],[r,j0,u],[U,j0,Q],[U,j0,_]],[0,-1,0],u0,a(.02)))}function b0(t,e,r,i,u,l,b,E,Y=.4,a0=.15){let u0=e-a0,$=r+a0,U=i-a0,_=u+a0;z(t,[[u0,l,U],[$,l,U],[$,l,_],[u0,l,_]],[0,1,0],b,f(3)),F(t,u0,$,l-Y,l+.06,U,_,E,a(.02),null,!1,!0)}function w0(t,e,r,i,u,l,b,E,Y){let a0=i/2,u0=l+a0*.9,$=a(.03);z(t,[[e-a0,u,r],[e+a0,u,r],[e+a0,l,r],[e,u0,r],[e-a0,l,r]],[0,0,1],Y,$);for(let U of[-1,1])z(t,[[e+U*a0,u,r],[e+U*a0,l,r],[e+U*a0,l,r-3],[e+U*a0,u,r-3]],[U,0,0],Y,$);for(let U of[-1,1])z(t,[[e+U*(a0+.15),l-.14,r+.2],[e,u0+.03,r+.2],[e,u0+.03,r-3],[e+U*(a0+.15),l-.14,r-3]],[U,1,0],b,E);p0(t,e,r+.03,u+.22,l-.12,a0-.22,!1,o.trim,(a0-.22)*2/3)}function P0(t,e,r,i,u,l){F(t,e-.45,e+.45,i,u,r-.6,r+.6,l,n(St(0)),[t.Y,3,0,1],!1),F(t,e-.55,e+.55,u,u+.22,r-.7,r+.7,o.cast,a(.03),null,!0,!0)}let A0=(t,e,r,i,u,l)=>{let b=[[t-e,r,u],[t+e,r,u]];if(l){let E=i-e;for(let Y=0;Y<=8;Y++){let a0=Y/8*Math.PI;b.push([t+e*Math.cos(a0),E+e*Math.sin(a0),u])}}else b.push([t+e,i,u],[t-e,i,u]);return b},p0=(t,e,r,i,u,l,b,E,Y=0,a0=.5)=>z(t,A0(e,l,i,u,r,b),[0,0,1],E,k,[Y,0,t.Y+i,a0]);function S0(t,e,r,i,u,l,b,E=null,Y=u,a0=12){let u0=[];for(let $=0;$<a0;$++){let U=$/a0*Ce;u0.push([e+u*Math.cos(U),r+Y*Math.sin(U),i])}z(t,u0,[0,0,1],l,b,E)}function L0(t,e,r,i,u,l=u){S0(t,e,r,i,u+.12,o.trim,a(.02),null,l+.12),S0(t,e,r,i+.02,u,o.trim,k,[u*.7,0,t.Y+r-l,.4],l)}function V0(t,e,r,i,u,l,b={}){let E=i/2,Y=u+(b.fan?E+.08:0);if(b.sur){let a0=b.sw??.24;z(t,A0(e,E+a0,-.05,Y+a0,r+.04,b.arch||b.fan),[0,0,1],b.sur,b.stone?m(0):a(.03))}if(z(t,A0(e,E,0,u,r+.08,b.arch),[0,0,1],l,a(.05)),b.fan&&p0(t,e,r+.07,u+.06,u+.06+E,E,!0,o.trim,0,.8),b.lamp!==!1)for(let a0 of[-1,1])F(t,e+a0*(E+.5)-.1,e+a0*(E+.5)+.1,u-.75,u-.35,r+.05,r+.24,o.lamp,a(0,0,1.6))}function B0(t,e,r,i,u,l,b,E=!1){F(t,e-i*1.3,e+i*1.3,u,u+.28,r-i*1.3,r+i*1.3,b,a(.03)),E?F(t,e-i,e+i,u+.28,l-.3,r-i,r+i,b,a(.03),null,!1):O0(t,e,r,i,u+.28,l-.3,10,b,a(.03)),F(t,e-i*1.4,e+i*1.4,l-.3,l,r-i*1.4,r+i*1.4,b,a(.03),null,!1,!0),s.addCircle(t.x(e,r),t.z(e,r),i+.04,{top:t.Y+l,bottom:t.Y+u-1,id:"frat_row:column",walkable:!1},8)}function O0(t,e,r,i,u,l,b,E,Y,a0=null,u0=!1,$=0,U=Ce){let _=Q=>[e+Math.cos(Q)*i,r+Math.sin(Q)*i];for(let Q=0;Q<b;Q++){let v0=$+(U-$)*Q/b,x0=$+(U-$)*(Q+1)/b,f0=(v0+x0)/2,m0=_(v0),R0=_(x0);z(t,[[m0[0],u,m0[1]],[R0[0],u,R0[1]],[R0[0],l,R0[1]],[m0[0],l,m0[1]]],[Math.cos(f0),0,Math.sin(f0)],E,Y,a0)}if(u0){let Q=[];for(let v0=0;v0<=b&&!(v0===b&&U-$>=Ce-1e-6);v0++){let x0=_($+(U-$)*v0/b);Q.push([x0[0],l,x0[1]])}z(t,Q,[0,1,0],E,Y,a0)}}function Z0(t,e,r,i,u,l,b,E,Y,a0=0){for(let u0=0;u0<b;u0++){let $=a0+u0/b*Ce,U=a0+(u0+1)/b*Ce,_=($+U)/2;z(t,[[e+Math.cos($)*i,u,r+Math.sin($)*i],[e+Math.cos(U)*i,u,r+Math.sin(U)*i],[e,l,r]],[Math.cos(_),.6,Math.sin(_)],E,Y)}}function bt(t,e,r,i,u,l,b,E){for(let Y=0;Y<b;Y++){let a0=Y/b*Ce,u0=(Y+1)/b*Ce,$=(U,_)=>[e+Math.cos(U)*_,l,r+Math.sin(U)*_];z(t,[$(a0,i),$(u0,i),$(u0,u),$(a0,u)],[0,-1,0],E,a(.02))}}function pt(t,e,r,i,u){let l=t.p(e[0],e[1],e[2]),b=t.p(r[0],r[1],r[2]),E=b[0]-l[0],Y=b[2]-l[2],a0=Math.hypot(E,Y)||1,u0=-Y/a0*(i/2),$=E/a0*(i/2),U=i/2,_=(Q,v0,x0)=>[Q[0]+u0*v0,Q[1]+U*x0,Q[2]+$*v0];p.face([_(l,-1,1),_(l,1,1),_(b,1,1),_(b,-1,1)],[0,1,0],u,a(.02)),p.face([_(l,-1,-1),_(l,1,-1),_(b,1,-1),_(b,-1,-1)],[0,-1,0],u,a(.02)),p.face([_(l,1,-1),_(l,1,1),_(b,1,1),_(b,1,-1)],[u0,0,$],u,a(.02)),p.face([_(l,-1,-1),_(l,-1,1),_(b,-1,1),_(b,-1,-1)],[-u0,0,-$],u,a(.02))}let E0=(t,e,r,i,u,l,b,E,Y=0,a0=.13)=>H(t,[[e,l,r],[i,l,u],[i,b,u],[e,b,r]],[u-r,0,e-i],E,[gs,0,0,Y],[t.Y+l,t.Y+b,a0,0]);function $0(t,e,r,i,u,l,b,E,Y=!0){s.addBox(t.x((e+r)/2,(i+u)/2),t.z((e+r)/2,(i+u)/2),Math.abs(r-e)/2,Math.abs(u-i)/2,t.yaw,{top:t.Y+l,bottom:t.Y+b,id:"frat_row:"+E,walkable:Y})}function tt(t,e,r,i){let u=[];for(let[Y,a0]of e)u.push(t.x(Y,a0),t.z(Y,a0));let l=u.length/2,b=0;for(let Y=0;Y<l;Y++){let a0=(Y+1)%l;b+=u[2*Y]*u[2*a0+1]-u[2*a0]*u[2*Y+1]}let E=[];for(let Y=0;Y<l;Y++){let a0=b<0?l-1-Y:Y;E.push(u[2*a0],u[2*a0+1])}s.addPolygon(new Float32Array(E),{top:t.Y+r,bottom:t.yb-2,id:"frat_row:"+i})}function I0(t,e,r=[]){let i=t.b.ring,u=[];for(let l=0;l<i.length/2;l++)r.includes(l)||u.push(i[2*l],i[2*l+1]);s.addPolygon(new Float32Array(u),{top:t.Y+e,bottom:t.yb-2,id:"frat_row:"+t.id})}let n0=(t,e,r,i,u)=>w.treeless.push(new Float32Array([t.x(e,i),t.z(e,i),t.x(r,i),t.z(r,i),t.x(r,u),t.z(r,u),t.x(e,u),t.z(e,u)]));function h0(t,e,r,i,u,l,b,E,Y=!1){let $=Math.abs(i)*.3/2+Math.abs(u)*l/2,U=Math.abs(u)*.3/2+Math.abs(i)*l/2,_=null;for(let Q=1;Q<40;Q++){let v0=(Q-.5)*.3,x0=e+i*v0,f0=r+u*v0,m0=b-Q*.17;if(m0<t.g(x0,f0)+.05)break;let R0=[t.g(x0-$,f0-U),t.g(x0+$,f0+U),t.g(x0-$,f0+U),t.g(x0+$,f0-U)];F(t,x0-$,x0+$,Math.min(...R0)-.4,m0,f0-U,f0+U,E,a(-.04)),m0>=Math.max(...R0)+.07&&$0(t,x0-$,x0+$,f0-U,f0+U,m0,m0-3,"steps"),_=[x0+i*.3/2,m0,f0+u*.3/2]}if(Y&&_)for(let Q of[-1,1]){let v0=Math.abs(u)*Q*(l/2-.06),x0=Math.abs(i)*Q*(l/2-.06);pt(t,[e+v0,b+.92,r+x0],[_[0]+v0,_[1]+.92,_[2]+x0],.05,o.iron);for(let f0 of[[e+v0,b,r+x0],[_[0]+v0,_[1],_[2]+x0]])F(t,f0[0]-.03,f0[0]+.03,f0[1],f0[1]+.94,f0[2]-.03,f0[2]+.03,o.iron,a(.02),null,!1)}return _}function C0(t,e,r,i,u,l,b,E,Y,a0,u0,$="wall"){let U=Math.hypot(i-e,u-r),_=Math.max(1,Math.ceil(U/3)),Q=Math.abs(u-r)<1e-6;for(let v0=0;v0<_;v0++){let x0=e+(i-e)*v0/_,f0=e+(i-e)*(v0+1)/_,m0=r+(u-r)*v0/_,R0=r+(u-r)*(v0+1)/_,J0=t.g(x0,m0),it=t.g(f0,R0),j0=Math.max(J0,it)+l,wt=Math.min(J0,it)-.4,Ct=Q?0:b/2,yt=Q?b/2:0,at=Math.min(x0,f0)-Ct,st=Math.max(x0,f0)+Ct,mt=Math.min(m0,R0)-yt,Yt=Math.max(m0,R0)+yt;F(t,at,st,wt,j0,mt,Yt,E,Y);let Qt=j0;a0&&(F(t,at-(Q?0:.05),st+(Q?0:.05),j0,j0+.1,mt-(Q?.05:0),Yt+(Q?.05:0),a0,a(.03)),Qt+=.1),u0&&E0(t,x0,m0,f0,R0,Qt,Qt+.7,u0,3,.12),$0(t,at,st,mt,Yt,Qt,wt-2,$)}}let d0=(t,e,r,i,u,l,b)=>C0(t,e,r,i,u,l,b,o.hedge,a(.35),null,null,"hedge");function z0(t,e,r,i,u,l){let b=Math.hypot(i-e,u-r),E=Math.max(1,Math.ceil(b/7.2));for(let Y=0;Y<E;Y++){let a0=e+(i-e)*Y/E,u0=e+(i-e)*(Y+1)/E,$=r+(u-r)*Y/E,U=r+(u-r)*(Y+1)/E,_=t.g(a0,$),Q=t.g(u0,U);E0(t,a0,$,u0,U,Math.min(_,Q)-.05,Math.max(_,Q)+l,o.iron,2,2.4)}}function K0(t,e,r,i=3.6){let u=t.g(e,r);F(t,e-.16,e+.16,u-.3,u+.35,r-.16,r+.16,o.iron,a(.03)),F(t,e-.06,e+.06,u+.35,u+i,r-.06,r+.06,o.iron,a(.03),null,!1),F(t,e-.2,e+.2,u+i,u+i+.06,r-.2,r+.2,o.iron,a(.03),null,!0,!0),F(t,e-.15,e+.15,u+i+.06,u+i+.56,r-.15,r+.15,o.lamp,a(0,0,2),null,!1),Z0(t,e,r,.28,u+i+.56,u+i+.82,4,o.iron,a(.03),Math.PI/4),s.addCircle(t.x(e,r),t.z(e,r),.18,{top:t.Y+u+i,bottom:t.Y+u-1,id:"frat_row:lamp",walkable:!1},6)}function Y0(t,e,r,i,u,l){p.face([t.p(e,i,r),t.p(e+l,i,r),t.p(e+l,u,r),t.p(e,u,r)],t.v(0,0,1),o.trim,[qe,0,0,0],null,null,[[qe,0,0,0],[qe,1,0,0],[qe,1,1,0],[qe,0,1,0]])}function rt(t,e,r,i,u,l){p.face([t.p(e-u/2,i-l,r),t.p(e+u/2,i-l,r),t.p(e+u/2,i,r),t.p(e-u/2,i,r)],t.v(0,0,1),o.trim,[qe,0,0,0],null,null,[[qe,1,1,0],[qe,1,0,0],[qe,0,0,0],[qe,0,1,0]])}function U0(t,e,r,i){let u=t.g(e,r),l=u+i;O0(t,e,r,.06,u-.2,l,6,o.pole,a(.02)),F(t,e-.09,e+.09,l,l+.16,r-.09,r+.09,o.gold,a(.02)),Y0(t,e+.07,r,l-1.15,l-.12,1.85),s.addCircle(t.x(e,r),t.z(e,r),.1,{top:t.Y+l,bottom:t.Y+u-1,id:"frat_row:flagpole",walkable:!1},6)}function t0(t,e,r,i,u){F(t,e-.95,e+.95,i,i+.44,r,r+.85,u,a(.12)),F(t,e-.95,e+.95,i+.44,i+.88,r,r+.24,u,a(.12));for(let l of[-1,1])F(t,e+l*.95-.12,e+l*.95+.12,i+.44,i+.64,r,r+.85,u,a(.12))}function K(t,e,r,i,u){F(t,e-.24,e+.24,i,i+.36,r+.06,r+.5,u,a(.04)),F(t,e-.28,e+.28,i+.36,i+.46,r,r+.56,u,a(.04)),F(t,e-.28,e+.28,i+.46,i+1.06,r,r+.07,u,a(.04))}function h(t,e,r,i){let u=v("#7C6248");F(t,e-.9,e+.9,i+.7,i+.77,r-.38,r+.38,u,a(.1),null,!0,!0),F(t,e-.7,e+.7,i,i+.7,r-.05,r+.05,u,a(.1),null,!1);for(let l of[-1,1])F(t,e-.9,e+.9,i+.4,i+.46,r+l*.66-.13,r+l*.66+.13,u,a(.1),null,!0,!0)}let g=(t,e,r)=>{let i=0;return[...t].forEach((u,l)=>{let b=d.map.get((r?"n":"s")+u)||d.map.get("s"+u);i+=(b?b.adv:.45)*e+(l?.12*e:0)}),i};function G(t,e,r,i,u,l,b,E={}){let Y=E.sans?"n":"s",a0=E.track??.12,u0=E.depth??.04,$=E.glow??.12,U=[...e].map(m0=>m0===" "?null:d.map.get(Y+m0)||d.map.get("s"+m0)||null),_=m0=>(m0?m0.adv:.45)*l,Q=0;U.forEach((m0,R0)=>{Q+=_(m0)+(R0?a0*l:0)});let v0=l*1.3,x0=b.clone().multiplyScalar(.35),f0=r-Q/2;U.forEach((m0,R0)=>{let J0=r,it=i;if(E.vertical?it=i+((U.length-1)/2-R0)*v0:(J0=f0+_(m0)/2,f0+=_(m0)+a0*l),!m0)return;let j0=m0.k*l/2,wt=m0.i%8,Ct=Math.floor(m0.i/8),yt=[[wt/8,1-(Ct+1)/8],[(wt+1)/8,1-(Ct+1)/8],[(wt+1)/8,1-Ct/8],[wt/8,1-Ct/8]];if(u0>.015){let at=.03*l,st=-.04*l,mt=u+u0*.4;H(t,[[J0-j0+at,it-j0+st,mt],[J0+j0+at,it-j0+st,mt],[J0+j0+at,it+j0+st,mt],[J0-j0+at,it+j0+st,mt]],[0,0,1],x0,[fs,0,0,0],null,yt)}H(t,[[J0-j0,it-j0,u+u0],[J0+j0,it-j0,u+u0],[J0+j0,it+j0,u+u0],[J0-j0,it+j0,u+u0]],[0,0,1],b,[fs,$,0,0],null,yt)})}y("chi phi",()=>{let t=L("w42706669",4,1.2);if(!t)return;let e=v("#9A4838"),r=v("#5F6468"),i=n(St(0,0,0,0,1,2)),u=[t.Y,3.15,2,2.9],l=f(1);V(t,-9.9,9.9,-9,0,6.3,e,i,u),R(t,-9.9,9.9,-9,0,6.3,11.3,0,.35,r,l,3,e,i,u),V(t,9.9,14.3,-7.7,-1.1,4.2,e,n(St(0,0,0,1,1,1)),[t.Y,3.4,1,2.2],11),e0(t,9.9,14.3,-7.7,-1.1,4.2,6.2,.3,r,l),V(t,-6,10.1,-13.3,-9,6,e,i,u,14),e0(t,-6,10.1,-13.3,-9,6,7.8,.3,r,l),V(t,-8.5,3.3,-21.9,-13.3,6,e,i,u,14),R(t,-8.5,3.3,-21.9,-12.6,6,9.6,1,.3,r,l,1,e,i,u),V(t,-5.4,-.2,-.4,.5,6.3,e,i,u,13),R(t,-5.4,-.2,-4.6,.5,6.3,10.3,1,.25,r,l,2,e,i,u),p0(t,-2.8,.53,6.75,8.75,.11,!1,o.cast),G(t,"\u03A7",-3.75,7.55,.5,.8,o.gold),G(t,"\u03A6",-1.85,7.55,.5,.8,o.gold),V0(t,-2.8,.5,1.15,2.55,o.oak,{arch:!0,sur:o.cast,sw:.32});for(let b of[-7.2,2.7,6])w0(t,b,-.8,1.7,7.15,8.45,r,l,o.trim);P0(t,-9.1,-4.5,6,12.6,e),P0(t,7.9,-4.5,6,12.6,e),F(t,-4.4,-1.2,t.g(-2.8,1.4)-.5,0,.5,2.2,o.conc,a(-.05)),$0(t,-4.4,-1.2,.5,2.2,0,-3,"chiphi"),h0(t,-2.8,2.2,0,1,2,0,o.conc,!0),C0(t,-11.5,12.4,-4.1,12.4,.6,.45,o.granite,m(1)),C0(t,-1.5,12.4,11.5,12.4,.6,.45,o.granite,m(1)),d0(t,-11,11.4,-4.6,11.4,.9,.9),d0(t,-1,11.4,11,11.4,.9,.9),I0(t,6.3),$0(t,-5.4,-.2,-.4,.5,6.3,t.lo-2,"chiphi"),n0(t,-10,10,0,13)}),y("ato",()=>{let t=L("w42706611",1,.6);if(!t)return;let e=v("#8E4A3B"),r=v("#6B6862"),i=n(St(0,1,0,0,1,1)),u=[t.Y,3.1,2,2.6],l=f(1);V(t,-10.5,10.5,-12.7,0,6,e,i,u,11),R(t,-10.5,10.5,-12.7,0,6,12.3,0,.35,r,l,2,e,i,u),V(t,-17,-10.5,-11.1,4.9,6,e,i,u),R(t,-17,-10.5,-11.1,4.9,6,11.6,1,.35,r,l,3,e,i,u),V(t,-9.6,-6.4,-.2,.4,6,e,i,u,13),R(t,-9.6,-6.4,-5,.4,6,9.5,1,.25,r,l,2,e,i,u),V(t,-3.5,1.5,-.2,.4,6,e,i,u,13),R(t,-3.5,1.5,-6,.4,6,10.6,1,.3,r,l,2,e,i,u),V(t,4.6,10.5,-.5,.7,6,e,i,u,13),R(t,4.6,10.5,-6.3,.7,6,11.7,1,.35,r,l,2,e,i,u),p0(t,-13.75,4.93,7,8.9,.42,!0,o.cast,.28),p0(t,7.55,.73,7,9.2,.48,!0,o.cast,.32),G(t,"\u0391\u03A4\u03A9",-1,7.5,.43,.72,v("#2A2522"));for(let Y of[-5,3.05])w0(t,Y,-1.1,1.3,7.05,8.2,r,l,e);V0(t,-5,0,1.2,2.6,o.oak,{arch:!0,sur:o.cast,sw:.38}),h0(t,-5,0,0,1,1.8,0,o.conc);let b=v("#2F4A3A"),E=a(.03);for(let[Y,a0]of[[10.8,-8.8],[13.6,-8.8],[10.8,-3.2],[13.6,-3.2]])F(t,Y-.07,Y+.07,t.g(Y,a0)-.3,9.9,a0-.07,a0+.07,b,E);for(let Y of[3.1,6.2,9.3])F(t,10.7,13.7,Y-.12,Y,-8.9,-3.1,b,E,null,!0,!0),E0(t,13.7,-8.9,13.7,-3.1,Y,Y+1,b,0,.12),E0(t,10.7,-3.1,13.7,-3.1,Y,Y+1,b,0,.12),E0(t,10.7,-8.9,13.7,-8.9,Y,Y+1,b,0,.12),pt(t,[12.2,Y-3,-8.5],[12.2,Y,-3.5],.3,b);$0(t,10.6,13.8,-9,-3,9.9,-3,"ato",!1),U0(t,-7.6,5.5,8.5),d0(t,4.8,1.7,10.4,1.7,1.1,1),z0(t,-20,28.6,-6.6,28.6,.75),z0(t,-3.4,28.6,14,28.6,.75),I0(t,6),n0(t,-17,14,0,6)}),y("beta",()=>{let t=L("w42706636",2,1);if(!t)return;let e=v("#9A4B3B"),r=v("#6A6D70"),i=n(St(0,0,1,0,1,1)),u=[t.Y,3.2,2,2.7],l=f(0);V(t,-6.8,6.8,-14.5,-3,7,e,i,u,3),R(t,-6.8,6.8,-14.5,-3,7,12.4,0,.3,r,l,3,e,i,u);for(let b of[-1,1]){let E=b<0?-11.5:6.8,Y=b<0?-6.8:11.5;V(t,E,Y,-14.5,0,6.6,e,i,[t.Y,3.2,2,2.2]),R(t,E,Y,-14.5,0,6.6,9.4,1,.3,r,l,3,e,i,u),p0(t,b*9.15,.03,7,8.55,.42,!0,o.trim)}V(t,11.5,18.9,-13,-2.1,6,e,i,u,11),e0(t,11.5,18.9,-13,-2.1,6,8.4,.3,r,l),V(t,-18.6,-11.5,-18.3,-2.3,6,e,i,u,7),e0(t,-18.6,-11.5,-18.3,-2.3,6,8.6,.3,r,l),F(t,-6.8,6.8,t.g(0,0)-.5,0,-3,.3,o.brickD,a(.05)),$0(t,-6.8,6.8,-3,.3,0,-3,"beta");for(let b of[-2.3,2.3])B0(t,b,-.4,.38,0,6.2,o.trim,!0);for(let b of[-6.45,6.45])B0(t,b,-.4,.2,0,6.2,o.trim);F(t,-6.8,6.8,6.2,7,-3,.2,o.trim,a(.02),null,!1,!0),F(t,-7.05,7.05,7,7.35,-3,.5,o.trim,a(.02),null,!0,!0);for(let[b,E]of[[-3.4,"\u0392"],[0,"\u0398"],[3.4,"\u03A0"]])w0(t,b,-3.4,1.6,7.3,9.3,r,l,o.trim),G(t,E,b,9.6,-3.4,.4,v("#2C3140"),{depth:.03});V0(t,0,-3,1.3,2.6,v("#2E3B4E"),{fan:!0,sur:o.trim}),G(t,"\u0392\u0398\u03A0",0,3.75,-2.98,.6,o.trim),h0(t,0,.3,0,1,3.4,0,o.brickD,!0),t0(t,-4.3,-2.6,0,v("#A3262A")),U0(t,8.5,9,8.5),C0(t,-18,12.6,-2,12.6,.7,.5,o.granite,m(1)),C0(t,2,12.6,18,12.6,.7,.5,o.granite,m(1)),tt(t,[[18.9,-2.1],[11.5,-2.1],[11.5,0],[6.8,0],[6.8,-3],[-6.8,-3],[-6.8,0],[-11.5,0],[-11.5,-2.3],[-18.6,-2.3],[-18.4,-18.3],[-11.2,-18.2],[-11.2,-19.9],[-8.8,-20],[-8.2,-14.7],[-3,-14.7],[-3,-13.5],[3.5,-13.6],[3.5,-14.5],[10.6,-14.5],[10.7,-12.8],[18.9,-13]],7,"beta"),n0(t,-12,12,-3,12)}),y("pike",()=>{let t=L("w42830320",14,.9);if(!t)return;let e=v("#A04F3C"),r=v("#3D4045"),i=n(St(0,0,0,0,1,1)),u=[t.Y,3.4,2,2.8],l=f(0);V(t,-9.2,9.2,-25.5,-3.6,7,e,i,u,3),V(t,-14.1,-9.2,-25.5,-4.6,7,e,i,u),V(t,9.2,14.2,-25.5,-4.6,7,e,i,u),e0(t,-14.1,14.2,-25.5,-3.6,7,10,.45,r,l),l0(t,-1.55,1.55,-3.57,t.lo,3.4,o.trim,n(St(1,0,0,0,0,1)),[t.Y,3.4,0,3.1]),l0(t,-1.55,1.55,-3.57,3.4,6.2,o.trim,n(St(1,0,0,0,0,1)),[t.Y,3.4,2,3.1]);for(let[b,E]of[[-5.1,-1.55],[1.55,5.1]])l0(t,b,E,-3.57,t.lo,3.4,e,n(St(0)),[t.Y,3.4,0,3.1]),l0(t,b,E,-3.57,3.4,6.2,e,i,[t.Y,3.4,2,3.1]);V0(t,0,-3.57,1.1,2.5,v("#2B2D30"),{fan:!0,sur:o.trim,sw:.18});for(let b of[-3.33,3.33])p0(t,b,-3.54,0,2.6,.5,!1,o.trim,.33,.6),p0(t,b,-3.54,2.75,3.15,.5,!1,o.trim,.33,.6);for(let b of[-5.95,5.95])L0(t,b,1.9,-3.57,.34);F(t,-5.6,5.6,t.g(0,0)-.5,0,-3.6,.45,o.brickR,a(.05)),$0(t,-5.6,5.6,-3.6,.45,0,-3,"pike");for(let b of[-4.55,-1.55,1.55,4.55])B0(t,b,-.4,.36,0,6.2,o.trim);F(t,-5.35,5.35,6.2,7.2,-3.6,.05,o.trim,a(.02),null,!1,!0),R(t,-5.35,5.35,-6,.05,7.2,9.2,1,.3,r,l,2,o.trim,a(.02),null),L0(t,0,8.05,.08,.36),G(t,"\u03A0\u039A\u0391",0,6.7,.07,.62,o.navy),h0(t,0,.45,0,1,4.6,0,o.brickR,!0);for(let b of[-3,3])K(t,b,-2.2,0,o.trim);I0(t,7,[14,15]),n0(t,-6,6,-3.6,8)}),y("pi kapp",()=>{let t=L("w42706609",24,1.4);if(!t)return;let e=v("#E6DFD2"),r=v("#3B3E44"),i=n(St(1,0,0,1,1,1,1)),u=[t.Y,3.6,2,2.8],l=f(0);V(t,-8.8,8.8,-15.5,-2.8,7.6,e,i,u,3),V(t,-12.2,-8.8,-15.5,-3.5,7.6,e,i,u,7),V(t,8.8,12.2,-15.5,-3.5,7.6,e,i,u,11),e0(t,-12.2,12.2,-15.5,-2.8,7.6,10.7,.5,r,l),V(t,-14.8,-12.2,-15.6,-7.4,6.4,e,i,u,7),e0(t,-14.8,-12.2,-15.6,-7.4,6.4,7.5,.3,r,l),V(t,12.2,14.8,-15.4,-7.4,6.4,e,i,u,11),e0(t,12.2,14.8,-15.4,-7.4,6.4,7.5,.3,r,l),V(t,-11.4,-4.3,-26.3,-15.5,6.4,e,i,u,14),e0(t,-11.4,-4.3,-26.3,-15.5,6.4,8.6,.3,r,l),F(t,-4.4,4.4,t.g(0,0)-.5,0,-2.8,.3,o.stone2,m(0)),F(t,-2,2,t.g(0,1)-.5,0,.3,1.9,o.stone2,m(0)),$0(t,-4.4,4.4,-2.8,.3,0,-3,"pikapp"),$0(t,-2,2,.3,1.9,0,-3,"pikapp");for(let b of[-3.7,-1.25,1.25,3.7])B0(t,b,-.4,.34,0,6.4,o.trim);F(t,-4.45,4.45,6.4,7.4,-2.8,.05,o.trim,a(.02),null,!1,!0),R(t,-4.45,4.45,-5,.05,7.4,9.1,1,.3,r,l,2,o.trim,a(.02),null),L0(t,0,8,.07,.5,.3),G(t,"\u03A0\u039A\u03A6",0,6.9,.07,.58,o.navy),V0(t,0,-2.8,1.3,2.8,v("#3A2A22"),{fan:!0,sur:o.trim}),h0(t,2,1.1,1,0,1.5,0,o.stone2,!0),h0(t,-2,1.1,-1,0,1.5,0,o.stone2,!0),E0(t,-2,1.88,2,1.88,0,.95,o.iron,3,.12),K0(t,0,7),I0(t,7.6,[24,25]),n0(t,-7,7,-2.8,8)}),y("phi mu",()=>{let t=L("w42830212",2,.7);if(!t)return;let e=v("#A2533F"),r=v("#3E4146"),i=n(St(0,0,5,0,1,1)),u=[t.Y,3.25,3,2.7],l=f(0);V(t,-5.3,5.3,-13.1,0,9.9,e,i,u,13),l0(t,5.3,9,-1.1,t.lo,9.9,e,i,[t.Y,3.25,1,2.7]),l0(t,9,12.4,-1.1,t.lo,9.9,e,i,u),V(t,-5.3,12.4,-13.1,-1.1,9.9,e,i,u,2),V(t,12.4,23.2,-28,.1,9.9,e,i,u),e0(t,-5.3,23.2,-13.1,.1,9.9,12.9,.45,r,l,o.trim),e0(t,12.4,23.2,-28,-13.1,9.9,12.6,.45,r,l,o.trim),V(t,-7.2,-5.3,-4.4,-1.6,3.3,e,i,[t.Y,3.25,1,2],7),b0(t,-7.2,-5.3,-4.4,-1.6,3.3,r,o.trim,.3,.1),F(t,0,9,t.g(4.5,1)-.5,0,-1.1,3,o.conc,a(-.05)),$0(t,0,9,-1.1,3,0,-3,"phimu");for(let b of[.5,3.2,5.8,8.5])B0(t,b,2.6,.32,0,6.4,o.trim);F(t,0,9,6.4,7.2,-1.1,3,o.trim,a(.02),null,!0,!0),E0(t,.05,2.95,8.95,2.95,7.2,8.15,o.iron,3,.11),E0(t,.05,-1,.05,2.95,7.2,8.15,o.iron,3,.11),E0(t,8.95,-1,8.95,2.95,7.2,8.15,o.iron,3,.11),G(t,"\u03A6\u039C",4.5,6.8,3,.55,o.navy),V0(t,4.35,0,1.3,2.6,v("#2B2D30"),{fan:!0,sur:o.trim,sw:.18,lamp:!1}),L0(t,7.15,4.9,-1.07,.45),h0(t,4.5,3,0,1,3.6,0,o.conc);for(let b of[2.3,6.7]){let E=t.g(b,3.7);F(t,b-.25,b+.25,E,E+.95,3.3,4.2,v("#CFCBC2"),a(.06))}K0(t,1.2,5.5),I0(t,9.9),n0(t,-1,10,0,7)}),y("sigep",()=>{let t=L("w42725913",6,.9);if(!t)return;let e=v("#B5563E"),r=v("#4A4D52"),i=n(St(0,0,0,0,1,1)),u=[t.Y,3.2,2,2.6],l=f(0);V(t,-13.5,-3.2,-22.1,0,6.4,e,i,u,14),l0(t,-13.5,-3.2,0,t.lo,3.2,e,i,u),l0(t,-13.5,-11,0,3.2,6.4,e,i,u),l0(t,-11,-7,0,3.2,6.4,e,i,[t.Y,3.2,1,2.6]),l0(t,-7,-3.2,0,3.2,6.4,e,i,u),e0(t,-13.5,-3.2,-22.1,0,6.4,9.8,.4,r,l),G(t,"\u03A3\u03A6\u0395",-9,4.75,.03,1.1,o.trim),V0(t,-9,0,1.1,2.4,v("#C0303A"),{sur:o.trim,fan:!0}),w0(t,-8.35,-1.5,1.8,7.35,8.5,r,l,o.trim),V(t,-3.2,13.5,-19.7,-3.2,3.4,e,i,[t.Y,3.4,1,2.6],11),e0(t,-3.2,13.5,-19.7,0,3.4,7.5,.4,r,l),F(t,-3.2,13.5,t.g(5,0)-.5,0,-3.2,.3,e,a(.05)),$0(t,-3.2,13.5,-3.2,.3,0,-3,"sigep");let b=[-2.8,.6,4,7.4,10.8,13.1];for(let E of b)F(t,E-.3,E+.3,0,1,-.65,-.05,e,a(.05)),F(t,E-.17,E+.17,1,3.4,-.52,-.18,o.trim,a(.02),null,!1),s.addCircle(t.x(E,-.35),t.z(E,-.35),.32,{top:t.Y+3.4,bottom:t.Y-1,id:"frat_row:column",walkable:!1},6);for(let E=0;E<b.length-1;E++)E!==1&&E!==3&&E0(t,b[E]+.3,-.35,b[E+1]-.3,-.35,0,.95,o.trim,0,.14);for(let E of[2.3,9.1])h0(t,E,.3,0,1,1.9,0,e,!0);z(t,[[5.1,1.5,-.3],[6.3,1.5,-.3],[6.3,3.2,-.3],[5.1,3.2,-.3]],[0,0,1],v("#7A2340"),a(.05)),C0(t,-13.5,9.5,1.4,9.5,.55,.35,e,a(.05),o.cast),C0(t,3.2,9.5,8.2,9.5,.55,.35,e,a(.05),o.cast),C0(t,10,9.5,13.5,9.5,.55,.35,e,a(.05),o.cast),tt(t,[[-13.5,0],[-13.4,-22.1],[-3.2,-22.05],[-3.2,0]],6.4,"sigep"),tt(t,[[-3.2,-22.05],[-1.8,-22],[-1.8,-19.7],[10.8,-19.7],[10.8,-11.1],[13.5,-11],[13.5,-3.2],[-3.2,-3.2]],3.4,"sigep"),n0(t,-13.5,13.5,0,9)}),y("kappa sigma",()=>{let t=L("w42726152",0,.9);if(!t)return;let e=v("#9C5040"),r=v("#4E5257"),i=n(St(0,1,0,0,1,1,1)),u=[t.Y,3.3,3,2.7],l=f(0);V(t,-19.7,19.7,-16,0,10.2,e,i,u),R(t,-19.7,19.7,-16,0,10.2,16,0,.4,r,l,3,e,i,u),V(t,1.4,19.7,-19.5,-16,10.2,e,i,u,14),b0(t,1.4,19.7,-19.5,-16,10.2,r,o.trim,.3,.1),V(t,19.7,22.6,-14.4,-5.1,6.6,e,i,u,11),e0(t,19.7,22.6,-14.4,-5.1,6.6,8,.3,r,l);for(let[E,Y]of[[13.5,19.7],[-19.7,-13.5]]){V(t,E,Y,-.3,.45,10.2,e,i,u,13),R(t,E,Y,-8,.45,10.2,14.8,1,.35,r,l,2,e,i,u);let a0=(E+Y)/2;F(t,a0-1,a0+1,6.6,6.8,.45,1.25,o.trim,a(.02),null,!0,!0),E0(t,a0-1,1.25,a0+1,1.25,6.8,7.75,o.trim,0,.13)}S0(t,16.6,12.3,.48,.75,o.cast,a(.04)),G(t,"\u039A\u03A3",-11,8.15,.03,.95,v("#2A2A2E")),F(t,3,11,t.g(7,2)-.5,3.7,0,2.5,o.cast,m(0));for(let E of[4.35,7,9.65])z(t,A0(E,.95,0,2.95,2.52,!0),[0,0,1],v("#3B3631"),a(.03));E0(t,3,2.46,11,2.46,3.7,4.7,o.iron,3,.12),E0(t,3.02,0,3.02,2.46,3.7,4.7,o.iron,3,.12),E0(t,10.98,0,10.98,2.46,3.7,4.7,o.iron,3,.12),$0(t,3,11,0,2.5,3.7,t.lo-2,"kappasig"),h0(t,7,2.5,0,1,4.6,0,o.stone2,!0);let b=t.g(1.2,6.8);F(t,-.4,2.8,b-.4,b+1,6.6,7,e,a(.05)),l0(t,-.1,2.5,7.02,b+.3,b+.85,o.cast,m(0),null),G(t,"KAPPA SIGMA",1.2,b+.575,7.03,.2,v("#2A2A2E"),{depth:.01,track:.1}),$0(t,-.4,2.8,6.6,7,b+1,b-2,"kappasig"),Z0(t,-1.5,7.5,.65,t.g(-1.5,7.5)-.1,t.g(-1.5,7.5)+.7,6,v("#E4E0D6"),a(.08)),K0(t,-3,6),U0(t,-8,8,9),I0(t,10.2),n0(t,-10,12,0,9)}),y("fiji",()=>{let t=L("w42726143",7,.6);if(!t)return;let e=v("#A2533E"),r=v("#D3BE9E"),i=v("#6E6A66"),u=f(0),l=[t.Y,3.6,2,2.8],b=[t.Y,3.3,2,2.8],E=n(St(0,0,0,0,1,1)),Y=n(St(1,0,0,0,0,1));V(t,-14.3,4.6,-26.7,0,3.6,e,E,l),V(t,-14.3,4.6,-26.7,0,7.4,r,Y,l,15,3.6),V(t,4.6,14.4,-27.2,0,3.3,e,E,b,11),V(t,4.6,14.4,-27.2,0,6.6,r,Y,b,11,3.3),F(t,-14.4,4.7,3.45,3.75,-26.8,.1,o.cast,a(.02),null,!1,!0),F(t,4.5,14.5,3.15,3.45,-27.3,.1,o.cast,a(.02),null,!1,!0),e0(t,-14.3,4.6,-26.7,0,7.4,11.6,1,i,u,o.trim),e0(t,4.6,14.4,-27.2,0,6.6,9.6,.6,i,u,o.trim);for(let u0 of[-4.5,-1.1])B0(t,u0,3.65,.26,0,7,o.trim);F(t,-4.85,-.75,3.1,3.75,0,4,o.trim,a(.02),null,!0,!0),G(t,"\u03A6\u0393\u0394",-2.8,3.42,4,.45,v("#2A2A2E")),E0(t,-4.85,3.98,-.75,3.98,3.75,4.7,o.trim,0,.13),E0(t,-4.83,0,-4.83,3.98,3.75,4.7,o.trim,0,.13),E0(t,-.77,0,-.77,3.98,3.75,4.7,o.trim,0,.13),F(t,-4.95,-.65,7,7.7,0,4.1,o.trim,a(.02),null,!0,!0),V0(t,-2.8,0,1.4,2.6,v("#2B2D30"),{fan:!0,sur:o.trim}),F(t,-4.95,-.65,t.g(-2.8,2)-.5,0,0,4.1,o.conc,a(-.05)),$0(t,-4.95,-.65,0,4.1,0,-3,"fiji"),h0(t,-2.8,4.1,0,1,1.8,0,o.conc);let a0=v("#E6DCC8");O0(t,3.2,-.5,2.6,t.lo,10.2,14,a0,n(St(1,0,0,0,0,0,2)),[t.Y,3.6,2,1.15]),O0(t,3.2,-.5,2.63,8.6,9.8,14,o.trim,k,[.6,0,t.Y+8.6,.6]);for(let u0 of[1,3,5]){let $=(u0+.5)/14*Ce,U=2.6*Math.cos(Math.PI/14),_=I(t,3.2+U*Math.cos($),-.5+U*Math.sin($),Math.cos($),Math.sin($));for(let Q=0;Q<2;Q++)p0(_,0,.03,.9+Q*3.6,2.8+Q*3.6,.38,!1,o.trim,.25)}O0(t,3.2,-.5,2.85,10.2,10.5,14,o.trim,a(.02),null,!0),Z0(t,3.2,-.5,2.9,10.5,11.5,14,i,u),s.addCircle(t.x(3.2,-.5),t.z(3.2,-.5),2.6,{top:t.Y+10.2,bottom:t.yb-2,id:"frat_row:fiji"},12),F(t,5.8,14.3,t.g(10,2)-.5,0,0,3.5,e,a(.05)),E0(t,5.8,3.48,14.3,3.48,0,1,o.iron,3,.12),$0(t,5.8,14.3,0,3.5,0,-3,"fiji"),C0(t,-14.3,15,-12.6,15,.9,.5,o.granite,m(0)),C0(t,-10.8,15,14.3,15,.9,.5,o.granite,m(0)),K0(t,-8,13.6),I0(t,7.4),n0(t,-14.3,14.3,0,14.5)}),y("delta chi",()=>{let t=L("w42725945",1,1);if(!t)return;let e=v("#A3513E"),r=v("#4B5157"),i=n(St(0,0,0,0,1,1)),u=[t.Y,3.2,2,2.7],l=f(0);V(t,-6.6,6.6,-18.8,0,6.5,e,i,u,3),R(t,-6.6,6.6,-18.8,0,6.5,11.5,0,.35,r,l,0,e,i,u),V(t,6.6,13.5,-30.4,1.5,6.5,e,i,u),R(t,6.6,13.5,-30.4,1.5,6.5,11.5,1,.35,r,l,3,e,i,u),V(t,-13.4,-6.6,-20.3,1.3,6.5,e,i,u),R(t,-13.4,-6.6,-20.3,1.3,6.5,11.3,1,.35,r,l,3,e,i,u),G(t,"\u0394\u03A7",10.05,9.25,1.5,.85,o.trim);for(let[b,E,Y,a0]of[[6.6,13.3,1.5,13.2],[-13.2,-6.6,1.3,-13.1]]){let u0=Y+3.4;F(t,b,E,t.g((b+E)/2,u0)-.5,0,Y,u0,e,a(.05));for(let $ of[b+.3,E-.3])F(t,$-.3,$+.3,0,3.2,u0-.6,u0,e,a(.05),null,!1);F(t,b-.1,E+.1,3.2,3.55,Y,u0+.1,o.trim,a(.02),null,!0,!0),E0(t,b+.6,u0-.3,E-.6,u0-.3,0,.95,o.trim,1),E0(t,a0,Y,a0,u0-.6,0,.95,o.trim,1),$0(t,b,E,Y,u0,0,-3,"deltachi"),F(t,(b+E)/2-.5,(b+E)/2+.5,2.95,3.05,(Y+u0)/2-.08,(Y+u0)/2+.08,o.dark,a(.02))}F(t,-2.5,2.5,t.g(0,1.3)-.5,0,0,2.7,o.brickD,a(.05)),$0(t,-2.5,2.5,0,2.7,0,-3,"deltachi");for(let b of[-1.9,-.65,.65,1.9])B0(t,b,2.3,.27,0,5.8,o.trim);F(t,-2.4,2.4,5.8,6.6,0,2.65,o.trim,a(.02),null,!1,!0),R(t,-2.4,2.4,-1,2.65,6.6,7.9,1,.2,r,l,2,o.trim,a(.02),null),G(t,"DELTA CHI",0,6.2,2.65,.3,o.navy,{depth:.02,track:.1}),V0(t,0,0,1.2,2.6,v("#2B2D30"),{fan:!0,sur:o.trim}),h0(t,0,2.7,0,1,2.6,0,o.brickD,!0),I0(t,6.5),n0(t,-13.5,13.5,0,6)}),y("sae",()=>{let t=L("w42830080",0,.7);if(!t)return;let e=v("#F1EFEA"),r=v("#8C4A3E"),i=v("#4A4D52"),u=[t.Y,3.3,2,2.6],l=f(0);V(t,-5.3,5.3,-24.3,-2.6,6.8,e,n(St(1,0,0,0,0,1)),u),R(t,-5.35,5.35,-24.3,.35,6.8,10,1,.3,i,l,3,e,a(.02),null),F(t,-5.35,5.35,6.62,6.74,.35,.47,e,a(.04),null,!0,!0);let b=n(St(0,0,2,0,1,1));V(t,-11.3,-5.3,-14,-3.3,6,r,b,u,7),e0(t,-11.3,-5.3,-14,-3.3,6,8.2,.35,i,l),V(t,5.3,10.8,-13.5,-1.7,6,r,b,u,11),e0(t,5.3,10.8,-13.5,-1.7,6,8.2,.35,i,l),F(t,-5.6,5.6,t.g(0,0)-.5,0,-2.6,.6,o.brickD,a(.05)),$0(t,-5.6,5.6,-2.6,.6,0,-3,"sae");for(let E of[-4.65,-1.55,1.55,4.65])B0(t,E,-.35,.33,0,5.9,e);F(t,-5.35,5.35,5.9,6.8,-2.6,.35,e,a(.02),null,!1,!0),G(t,"\u03A3\u0391\u0395",0,6.33,.35,.52,o.navy),V0(t,0,-2.6,1.3,2.7,v("#2B2D30"),{fan:!0,sur:e}),F(t,-.03,.03,4.9,5.9,-1.3,-1.24,o.iron,a(.02)),F(t,-.2,.2,4.3,4.9,-1.47,-1.07,o.lamp,a(0,0,1.8)),rt(t,-3.1,-.3,5.75,.95,1.55),z(t,[[2.65,4.1,-.3],[3.55,4.1,-.3],[3.55,5.75,-.3],[2.65,5.75,-.3]],[0,0,1],v("#4B2A6B"),a(.05));for(let E of[-3.6,3.6])K(t,E,-2,0,e);h0(t,0,.6,0,1,3.4,0,o.brickD,!0),z0(t,-12,12.5,-1.3,12.5,.7),z0(t,1.3,12.5,12,12.5,.7),tt(t,[[5.3,-2.6],[-5.3,-2.6],[-5.3,-3.2],[-11.3,-3.3],[-10.8,-14],[-6.1,-13.8],[-5.6,-24.5],[6.4,-24],[5.9,-13.6],[10.8,-13.4],[10.2,-1.6],[5.3,-1.8]],6.8,"sae"),n0(t,-6,6,-2.6,11)}),y("pkt",()=>{let t=L("w42706786",5,.8);if(!t)return;let e=v("#BF907A"),r=v("#6C6670"),i=n(St(0,1,0,0,1,1,1)),u=[t.Y,3.3,2,2.6],l=f(1);V(t,-10.6,10.6,-10,0,6.6,e,i,u,13),R(t,-10.6,10.6,-10,0,6.6,14.2,0,.35,r,l,3,e,i,u),V(t,-12,5,-30,-10,6.6,e,i,u,14),R(t,-12,5,-30,-8.5,6.6,12.6,1,.35,r,l,1,e,i,u),V(t,5,9,-19.5,-10,6.6,e,i,u,10),e0(t,5,9,-19.5,-10,6.6,8.2,.3,r,l),V(t,-4,2,-.3,.45,6.6,e,i,u,13),R(t,-4,2,-6,.45,6.6,13.3,1,.12,r,l,2,e,i,u,o.cast);for(let b of[-8.5,6.5])w0(t,b,-.8,1.6,7.8,9.15,r,l,o.trim);F(t,-6.25,-4.75,t.lo,15.4,0,.9,e,n(St(0)),[t.Y,3,0,1],!1),F(t,-6.4,-4.6,15.4,16,-.1,1.05,v("#B0703F"),a(.06),null,!0,!0),F(t,-2.75,.75,0,1,.45,1.45,o.cast,m(0),null,!1,!0),l0(t,-2.75,.75,1.45,1,6.4,o.trim,k,[.7,2.7,t.Y+1,.5]);for(let b of[-2.75,.75])z(t,[[b,1,.45],[b,1,1.45],[b,6.4,1.45],[b,6.4,.45]],[b<-1?-1:1,0,0],o.trim,k,[.5,2.7,t.Y+1,.5]);F(t,-2.9,.9,6.4,6.75,.4,1.6,o.cast,a(.03),null,!0,!0),F(t,4.5,10.6,t.lo,3.6,0,2.5,e,n(St(0)),[t.Y,3,0,1]),z(t,A0(7.55,1.15,0,2.95,2.52,!0),[0,0,1],o.cast,a(.03)),z(t,A0(7.55,.8,0,2.6,2.54,!0),[0,0,1],v("#3B3631"),a(.03)),l0(t,6.25,8.85,2.52,3,3.45,o.cast,m(0),null),G(t,"\u03A6\u039A\u03A4",7.55,3.22,2.53,.36,v("#4A4038"),{depth:.015,glow:0}),F(t,4.5,10.6,3.6,4.5,2.2,2.5,e,a(.05)),F(t,4.45,10.65,4.5,4.62,2.15,2.55,o.cast,a(.03),null,!0,!0),$0(t,4.5,10.6,0,2.5,3.6,t.lo-2,"pkt"),h0(t,7.55,2.5,0,1,2.2,0,o.granite,!0),C0(t,-11,7.5,6.3,7.5,1,.6,o.granite,m(1)),C0(t,8.8,7.5,12,7.5,1,.6,o.granite,m(1)),I0(t,6.6),n0(t,-11,11,0,9)}),y("aepi",()=>{let t=L("w42706799",4,.3);if(!t)return;let e=v("#E2CE9C"),r=v("#4A3E34"),i=v("#7E8184"),u=n(St(0,2,0,0,0,1)),l=[t.Y,3.4,3,2.5];V(t,-8.9,8.9,-20.2,0,10.5,e,u,l,7),b0(t,-8.9,8.9,-20.2,0,10.5,i,r,.9,.35),V(t,8.9,20.2,-17.5,-3.6,10.5,e,u,l,11),b0(t,8.9,20.2,-17.5,-3.6,10.5,i,r,.9,.35),z(t,[[-8.93,3.4,-17.5],[-8.93,3.4,-5],[-8.93,10.1,-5],[-8.93,10.1,-17.5]],[-1,0,0],v("#CDB58C"),n(St(1,2,0,0,0,1)),l);let b=[1.3,3.4,t.Y,.55],E=o.dark;z(t,[[-9.2,.15,.3],[-4.5,.15,.3],[-4.5,12.4,.3],[-9.2,12.4,.3]],[0,0,1],E,k,b),z(t,[[-9.2,.15,-4.5],[-9.2,.15,.3],[-9.2,12.4,.3],[-9.2,12.4,-4.5]],[-1,0,0],E,k,b),z(t,[[-4.5,.15,0],[-4.5,.15,.3],[-4.5,12.4,.3],[-4.5,12.4,0]],[1,0,0],E,a(.02)),z(t,[[-9.2,10.5,-4.5],[-8.9,10.5,-4.5],[-8.9,12.4,-4.5],[-9.2,12.4,-4.5]],[0,0,-1],E,a(.02)),z(t,[[-8.9,10.5,-4.5],[-8.9,10.5,0],[-8.9,12.4,0],[-8.9,12.4,-4.5]],[1,0,0],E,a(.02)),F(t,-9.35,-4.35,12.4,12.7,-4.65,.45,E,a(.02),null,!0,!0);for(let Y of[3.4,6.8,10.2])F(t,-9.6,-4.3,Y-.1,Y+.02,.3,1,E,a(.02),null,!0,!0),F(t,-9.9,-9.2,Y-.1,Y+.02,-4.5,1,E,a(.02),null,!0,!0);F(t,-3.5,-2.3,t.lo,10.3,0,.45,e,n(St(0)),[t.Y,3.4,0,1]),G(t,"\u0391\u0395\u03A0",-2.9,6.3,.45,1.05,o.trim,{sans:!0,vertical:!0}),F(t,3.4,7.6,3.2,3.4,0,1.3,o.conc,a(-.05),null,!0,!0),E0(t,3.4,1.28,7.6,1.28,3.4,4.4,o.iron,3,.11),h0(t,-6.85,.3,0,1,2.4,.15,o.conc),I0(t,10.5),n0(t,-9.5,9,0,4)}),y("theta",()=>{let t=L("w977375254",8,.5);if(!t)return;let e=v("#A98A6E"),r=v("#4A4D52"),i=n(St(0,1,4,0,1,1)),u=[t.Y,3.3,3,2.7],l=f(0),b=v("#2B2B2B");V(t,-5,9.4,-34.7,-3,10.2,e,i,u,15),V(t,-5,3.4,-3,0,10.2,e,i,u,13),e0(t,-5,9.4,-34.7,-3,10.2,16,.85,r,l,v("#E8E2D6")),e0(t,-5,3.4,-9,0,10.2,13.8,.85,r,l,v("#E8E2D6")),V(t,9.4,13.4,-30.5,-19.4,10.2,e,i,u,11),e0(t,9.4,13.4,-30.5,-19.4,10.2,12,.6,r,l);let E=n(St(0)),Y=[t.Y,3.3,0,1],a0=v("#3A2E28");F(t,9.4,13.3,t.lo,3.8,-19.4,.3,e,E,Y),F(t,3.4,9.4,t.lo,3.8,-3,.3,e,E,Y);let u0=I(t,13.3,-8,1,0);for(let U of[-17.4,-14.2,-11,-7.8,-4.6,-1.4])z(u0,A0(-8-U,1,0,2.9,.03,!0),[0,0,1],a0,a(.03));for(let U of[5.1,8.1,11.3])z(t,A0(U,1,0,2.9,.33,!0),[0,0,1],a0,a(.03));E0(t,3.4,.27,13.3,.27,3.8,4.8,o.iron,3,.12),E0(t,13.27,-19.4,13.27,.3,3.8,4.8,o.iron,3,.12),$0(t,9.4,13.3,-19.4,.3,3.8,t.lo-2,"theta"),$0(t,3.4,9.4,-3,.3,3.8,t.lo-2,"theta");let $=[.9,3.3,t.Y,.5];z(t,[[-5.6,.1,.35],[-3,.1,.35],[-3,10.4,.35],[-5.6,10.4,.35]],[0,0,1],b,k,$),z(t,[[-5.6,.1,-2.4],[-5.6,.1,.35],[-5.6,10.4,.35],[-5.6,10.4,-2.4]],[-1,0,0],b,k,$),z(t,[[-5.6,.1,-2.4],[-5,.1,-2.4],[-5,10.4,-2.4],[-5.6,10.4,-2.4]],[0,0,-1],b,a(.02)),F(t,-5.75,-2.85,10.4,10.7,-2.5,.5,b,a(.02),null,!0,!0),F(t,-4.75,-3.85,1.4,9.7,.35,.45,b,a(.02)),G(t,"\u039A\u0391\u0398",-4.3,6.2,.45,.72,o.trim,{sans:!0,vertical:!0}),F(t,-2.6,2.6,3,3.12,0,1.3,v("#4A4440"),a(.02),null,!0,!0),V0(t,0,0,1.6,2.6,v("#2B2D30"),{}),h0(t,0,0,0,1,2.6,0,o.conc,!0),K0(t,2.6,5),I0(t,10.2),n0(t,-6,14,0,6)}),y("chi psi",()=>{let t=L("w42706815",6,.5);if(!t)return;let e=v("#A04A3A"),r=v("#3C3F45"),i=n(St(0,0,0,0,1,1,2)),u=[t.Y,3.2,2,2.7],l=f(0);V(t,-9.6,22.8,-12.6,0,6.4,e,i,u),R(t,-9.6,22.8,-12.6,0,6.4,10.2,0,.35,r,l,3,e,i,u),V(t,5.3,15.2,-6,1.5,6.4,e,i,u,13),R(t,5.3,15.2,-6.3,1.5,6.4,10.2,1,.35,r,l,2,e,i,u),L0(t,10.25,8,1.53,.5),G(t,"\u03A7",8.85,8,1.5,.85,o.trim),G(t,"\u03A8",11.65,8,1.5,.85,o.trim),l0(t,7.9,12.6,1.53,3.4,6,o.trim,a(.02),null),p0(t,8.7,1.56,3.95,5.45,.55,!1,o.trim,.37),p0(t,10.25,1.56,3.95,5.45,.7,!1,o.trim,.47),p0(t,11.8,1.56,3.95,5.45,.55,!1,o.trim,.37),O0(t,10.25,1.5,2.62,t.lo,0,7,e,n(St(0)),[t.Y,3,0,1],!1,0,Math.PI),O0(t,10.25,1.5,2.6,0,2.5,7,o.trim,k,[.62,0,t.Y,.6],!1,0,Math.PI),O0(t,10.25,1.5,2.62,0,.55,7,o.trim,a(.02),null,!1,0,Math.PI),O0(t,10.25,1.5,2.62,1.85,2,7,o.trim,a(.02),null,!1,0,Math.PI),O0(t,10.25,1.5,2.66,2.5,3.7,7,o.trim,a(.02),null,!0,0,Math.PI);for(let b of[1,5]){let E=(b+.5)/7*Math.PI,Y=2.6*Math.cos(Math.PI/14)+.045;z(I(t,10.25+Y*Math.cos(E),1.5+Y*Math.sin(E),Math.cos(E),Math.sin(E)),[[-.42,.02,0],[.42,.02,0],[.42,1.85,0],[-.42,1.85,0]],[0,0,1],o.dark,a(.03))}s.addCircle(t.x(10.25,1.5),t.z(10.25,1.5),2.7,{top:t.Y+3.7,bottom:t.yb-2,id:"frat_row:chipsi"},8),F(t,15.2,18.3,t.lo,3.6,0,1.1,o.cast,m(0)),V0(t,16.75,1.1,1.1,2.4,o.oak,{arch:!0}),$0(t,15.2,18.3,0,1.1,3.6,t.lo-2,"chipsi");for(let b of[-5.5,-1])h(t,b,4,t.g(b,4));I0(t,6.4),n0(t,-9.6,19,0,8)}),y("delta sig",()=>{let t=L("r302113",3,.5);if(!t)return;let e=v("#EDE3C8"),r=v("#7A3A2E"),i=v("#8A4E3E"),u=t.lo;V(t,-11.3,11.3,-22.6,0,6.6,e,n(St(1,4,0,0,0,3)),[t.Y+3.3,3.3,1,2.3],15,3.3);let l=n(St(0,4,0,0,0,1)),b=[t.Y,3.3,1,2.6];V(t,-11.3,11.3,-22.6,-1.2,3.3,i,l,b,2),z(t,[[-11.3,u,-22.6],[-11.3,u,0],[-11.3,3.3,0],[-11.3,3.3,-22.6]],[-1,0,0],e,n(St(1,4,0,0,0,1)),b),l0(t,-11.3,-5.2,0,u,3.3,e,n(St(1,4,0,0,0,1)),b),z(t,[[-5.2,u,-1.2],[-5.2,u,0],[-5.2,3.3,0],[-5.2,3.3,-1.2]],[1,0,0],i,a(.05)),z(t,[[11.3,u,-22.6],[11.3,u,-6.5],[11.3,3.3,-6.5],[11.3,3.3,-22.6]],[1,0,0],i,l,b),l0(t,-5.2,3,-1.2,u,3.3,i,l,b),l0(t,3,11.3,-6.5,u,3.3,v("#4A3A33"),a(.05),null),z(t,[[3,u,-6.5],[3,u,-1.2],[3,3.3,-1.2],[3,3.3,-6.5]],[1,0,0],i,a(.05)),z(t,[[-5.2,3.3,-1.2],[11.3,3.3,-1.2],[11.3,3.3,0],[-5.2,3.3,0]],[0,-1,0],o.trim,a(.02)),z(t,[[3,3.3,-6.5],[11.3,3.3,-6.5],[11.3,3.3,-1.2],[3,3.3,-1.2]],[0,-1,0],o.trim,a(.02));for(let E of[-4.9,-.2,3.3,7.3,11])F(t,E-.28,E+.28,u,3.3,-.55,0,r,a(.05),null,!1);b0(t,-11.3,11.3,-22.6,0,6.6,v("#7E8184"),o.trim,.35,.12),G(t,"\u0394\u03A3\u03A6",-2.2,4.15,0,.9,v("#B08A55"),{depth:.04}),V0(t,-2.2,-1.2,1.7,2.5,v("#5A2E24"),{});for(let E of[-3.45,-.95])p0(t,E,-1.17,.1,2.5,.25,!1,v("#5B3A2A"),0,.7);h0(t,-2.2,0,0,1,2,0,o.conc),U0(t,-9,7.5,8),C0(t,-11.3,10,-3.4,10,.45,.4,v("#4E4034"),a(.1)),C0(t,-1,10,11.3,10,.45,.4,v("#4E4034"),a(.1)),I0(t,6.6),n0(t,-11.3,11.3,0,9)}),y("adchi",()=>{let t=L("w42706814",4,.6);if(!t)return;let e=v("#CACACE"),r=v("#3A3E48"),i=n(St(2,0,3,0,0,0)),u=[t.Y,3,1,2.6],l=f(0),b=v("#B5262E");V(t,-4.8,4.9,-17.8,-1.8,3.2,e,i,u),R(t,-4.8,4.9,-17.8,-1.8,3.2,7,0,.3,r,l,3,e,i,u),F(t,-4.86,4.96,t.lo,0,-17.86,-1.74,v("#8A4A3A"),a(.05),null,!1);for(let[E,Y]of[[-4.8,-1],[4.9,1]]){let a0=I(t,E,-9.8,Y,0);for(let u0 of[-2.2,2.2])p0(a0,u0,.03,3.8,5.1,.4,!1,o.trim,.27)}F(t,1.6,2.4,5,8.2,-8.8,-7.6,o.trim,a(.03)),F(t,-4.8,4.9,t.g(0,-.8)-.5,0,-1.8,.25,v("#8A4A3A"),a(.05),null,!1),z(t,[[-4.8,0,-1.8],[4.9,0,-1.8],[4.9,0,.25],[-4.8,0,.25]],[0,1,0],o.deck,a(.06)),$0(t,-4.8,4.9,-1.8,.25,0,-3,"adchi"),E0(t,-4.8,.2,-1.45,.2,0,.9,o.trim,0,.12),E0(t,1.45,.2,4.9,.2,0,.9,o.trim,0,.12),E0(t,-4.78,-1.8,-4.78,.2,0,.9,o.trim,0,.12),E0(t,4.88,-1.8,4.88,.2,0,.9,o.trim,0,.12);for(let E of[-1.15,1.15])B0(t,E,0,.13,0,2.8,o.trim,!0);R(t,-1.4,1.4,-1.8,.3,2.8,3.95,1,.15,r,l,2,o.trim,a(.02),null),G(t,"\u0391\u0394\u03A7",0,3.2,.3,.36,b,{depth:.02}),V0(t,0,-1.8,1,2.2,b,{});for(let E of[-3.4,-2.5,2.7])K(t,E,-1.3,0,o.trim);h0(t,0,.25,0,1,1.6,0,v("#9A9790")),$0(t,-4.8,4.9,-17.8,-1.8,3.2,t.lo-2,"adchi"),n0(t,-5,5,-1.8,5)}),y("theta xi",()=>{let t=L("w42706780",2,.9);if(!t)return;let e=v("#8A4A3A"),r=v("#E6DDC6"),i=v("#4A4D52"),u=n(St(0,0,0,0,1,1)),l=[t.Y,3.1,2,2.6],b=f(0),E=n(St(3,4,0,0,0,1));V(t,-19.6,-8.7,-29.9,-.7,6,e,u,l),R(t,-19.6,-8.7,-29.9,-.7,6,11.4,1,.35,i,b,3,r,E,l),V(t,-16,-8.7,-4,1.9,3.1,e,u,l,13),V(t,-16,-8.7,-4,1.9,6,r,E,l,13,3.1),F(t,-16.1,-8.6,2.95,3.2,-4,2.05,v("#3A2B22"),a(.03),null,!1,!0),R(t,-16,-8.7,-6,1.9,6,10.9,1,.45,i,b,2,r,E,l),V(t,-3.9,3.9,-20.8,0,6,e,u,l),R(t,-3.9,3.9,-20.8,0,6,10.2,1,.35,i,b,3,r,E,l),V(t,-7.5,-3.9,-27,-3,4.6,e,u,[t.Y,3.1,1,2.4]),R(t,-7.5,-3.9,-27,-3,4.6,6.6,1,.3,i,b,3,e,u,l),V0(t,-5.7,-3,1.2,2.6,o.oak,{arch:!0,sur:o.cast,sw:.4,stone:!0}),h0(t,-5.7,-3,0,1,1.8,0,o.conc),G(t,"\u0398\u039E",0,7.5,0,.85,v("#3A2B22")),F(t,3.9,7.5,t.g(5.7,-4)-.5,0,-8,0,o.conc,a(-.05));for(let Y of[-7.6,-.4])B0(t,7.15,Y,.16,0,2.9,o.trim,!0);e0(t,3.9,7.5,-8,0,2.9,4.2,.3,i,b),$0(t,3.9,7.5,-8,0,0,-3,"thetaxi"),C0(t,-19.6,12.6,-6.6,12.6,.7,.4,e,a(.05),o.cast,o.iron),C0(t,-4.8,12.6,7.5,12.6,.7,.4,e,a(.05),o.cast,o.iron),I0(t,6),n0(t,-20,8,0,12)}),y("sigma chi",()=>{let t=L("w42706784",15,.6);if(!t)return;let e=v("#B06A50"),r=v("#A8ADB0"),i=n(St(0,0,0,0,1,1)),u=[t.Y,3.4,3,2.7],l=f(2),b=t.lo;V(t,-11.15,11.1,-16.5,0,10.4,e,i,u),e0(t,-11.15,11.1,-16.5,0,10.4,13.4,.5,r,l,o.trim),V(t,11.1,12.9,-16.7,-6.5,10.4,e,n(St(0)),[t.Y,3.4,0,1],11),F(t,11,13.2,10.2,10.85,-16.9,-6.3,o.trim,a(.02),null,!0,!0);let E=I(t,12.9,-11.6,1,0);for(let _ of[-3.2,0,3.2])for(let Q=0;Q<3;Q++)l0(E,_-1.25,_+1.25,.03,Q*3.4+.15,Q*3.4+2.9,v("#5E4E44"),a(.04),null),p0(E,_,.05,Q*3.4+.2,Q*3.4+2.5,.55,!1,o.trim,.37,.5),Q>0&&E0(E,_-1.25,.1,_+1.25,.1,Q*3.4+.15,Q*3.4+1.1,o.trim,0,.13);let Y=5,a0=-22;O0(t,Y,a0,4.9,b,6.9,16,e,n(St(0,0,0,0,0,1)),[t.Y,3.4,2,2.6]),O0(t,Y,a0,6.3,6.9,10.6,16,e,n(St(0,0,0,0,1,1)),[t.Y,3.4,3,2.3]),O0(t,Y,a0,6.45,6.5,7.15,16,o.trim,a(.02)),bt(t,Y,a0,4.9,6.45,6.5,16,o.trim),O0(t,Y,a0,6.7,10.55,10.95,16,o.trim,a(.02)),bt(t,Y,a0,6.3,6.7,10.55,16,o.trim),Z0(t,Y,a0,6.95,10.95,15,10,r,l);for(let _=0;_<10;_++){let Q=_/10*Ce;pt(t,[Y+6.95*Math.cos(Q),10.98,a0+6.95*Math.sin(Q)],[Y,15.02,a0],.12,o.trim)}for(let _=0;_<8;_++){let Q=(194+157*_/7)*Math.PI/180;B0(t,Y+5.85*Math.cos(Q),a0+5.85*Math.sin(Q),.36,0,6.5,o.trim)}let u0=I(t,Y,a0-4.9,0,-1);V0(u0,0,0,1.15,2.5,v("#2B2D30"),{sur:o.trim}),L0(u0,0,4.6,.02,.5);let $=300*Math.PI/180,U=I(t,Y+6.3*Math.cos($),a0+6.3*Math.sin($),Math.cos($),Math.sin($));G(U,"\u03A3\u03A7",0,8.3,.02,.75,v("#2A2A2E"));for(let _ of[250,262,290]){let Q=_*Math.PI/180,v0=I(t,Y+7.6*Math.cos(Q),a0+7.6*Math.sin(Q),Math.cos(Q),Math.sin(Q));K(v0,0,-.3,v0.g(0,0),v("#9A7B55"))}I0(t,10.4)});let W=w.buildings&&w.buildings.frontOf;u2.forEach(([t,e,r,i],u)=>y("house "+t,()=>{let l=q.get(t);if(!l)return;let b=W?W(t):null;if(b){let E=x(b.x,b.z,b.nx,b.nz,0,0),Y=b.width/2,a0=b.y+.7,u0=(Y+.2)*.42,$=l.pad+.65;if(u0>=1.25?G(E,e,0,a0+.38*u0,3.3,us(.36*u0,.4,1),o.navy,{depth:.03}):G(E,e,0,b.y+.35,3.3,.48,o.navy,{depth:.03}),F(E,-.12,.12,$+2.3,$+2.62,.02,.2,o.lamp,a(0,0,1.6)),i)for(let v0 of[-.4,.4])K(E,-Y*.55+v0,.45,$,o.trim);else t0(E,-Y*.5,.3,$,v(ms[u%ms.length]));let U=Y>4.6?6:4,_=.27,Q=(2*Y-2*_-.3)/(U-1);u%2===0&&Q-2*_>1.05&&rt(E,-Y+_+.15+Q*(U-1.5),2.83,b.y-.05,.85,Math.min(1.45,b.y-$-.6))}if(r!=null){let E=Math.sin(r*Math.PI/180),Y=-Math.cos(r*Math.PI/180),a0=l.ring,u0=a0.length/2,$=-1,U=0;for(let _=0;_<u0;_++){let Q=(_+1)%u0,v0=a0[2*Q]-a0[2*_],x0=a0[2*Q+1]-a0[2*_+1],f0=Math.hypot(v0,x0);if(f0<4)continue;let m0=(x0*E-v0*Y)/f0;m0>.8&&m0*Math.min(f0,20)>U&&(U=m0*Math.min(f0,20),$=_)}if($>=0){let _=($+1)%u0,Q=a0[2*$],v0=a0[2*$+1],x0=a0[2*_],f0=a0[2*_+1],m0=Math.hypot(x0-Q,f0-v0),R0=x((Q+x0)/2,(v0+f0)/2,(f0-v0)/m0,(Q-x0)/m0,0,0),J0=l.pad+Math.min(Math.max(.5*l.h,2.3),4.4),it=.7,j0=g(e,it)+.6;F(R0,-j0/2,j0/2,J0-.55,J0+.55,0,.07,o.navy,a(.02),null,!0,!0),G(R0,e,0,J0,.07,it,o.goldL,{depth:.02,glow:.25})}}})),y("cars",()=>{let t=0,e=w.world.roads.filter(i=>!i.tunnel&&/^(residential|tertiary|secondary|primary|unclassified)$/.test(i.kind)),r=(i,u)=>{let l=null,b=1/0;for(let E of e)for(let Y=E.pts,a0=0;a0+3<Y.length;a0+=2){let u0=Y[a0],$=Y[a0+1],U=Y[a0+2]-u0,_=Y[a0+3]-$,Q=Math.hypot(U,_)||1,v0=us(((i-u0)*U+(u-$)*_)/(Q*Q),0,1),x0=Math.hypot(i-u0-v0*U,u-$-v0*_);x0<b&&(b=x0,l=[E,u0+v0*U,$+v0*_,U/Q,_/Q])}return b<4?l:null};for(let[i,u,l,b,E]of h2){let Y=Math.hypot(l-i,b-u),a0=(l-i)/Y,u0=(b-u)/Y;for(let[$,U]of E){let _=r(i+a0*$,u+u0*$);if(!_)continue;let[Q,v0,x0,f0,m0]=_,R0=(Q.park??d2[Q.id])||0,J0=Math.sign(f0*a0+m0*u0)*U;if(R0&(J0>0?2:1)||(J0=-J0),!(R0&(J0>0?2:1)))continue;let it=Q.width/2-1.15,j0=v0-m0*J0*it,wt=x0+f0*J0*it,Ct=J0>0?f0:-f0,yt=J0>0?m0:-m0,at=x(j0,wt,-yt,Ct,c(j0,wt),0),st=rn[fn((t*.37+.1)%1)],mt=cn(st),Yt=v(ds[t++%ds.length]),Qt=(Rt,Tt)=>[-Rt[Tt*3+2],Rt[Tt*3+1],Rt[Tt*3]];for(let Rt=0;Rt<mt.body;Rt+=3){let[Tt,ro,Bo]=mt.I.slice(Rt,Rt+3),co=mt.K[Tt*4]>.5;z(at,[Qt(mt.P,Tt),Qt(mt.P,ro),Qt(mt.P,Bo)],Qt(mt.N,Tt),co?Yt:{r:mt.C[Tt*3],g:mt.C[Tt*3+1],b:mt.C[Tt*3+2]},a(co?.03:.02))}s.addBox(j0,wt,st.L/2,st.W/2,at.yaw,{top:at.Y+st.H,bottom:at.Y-.5,id:"frat_row:car"})}}}),y("bcm",()=>{let t=(T0,G0)=>{let H0=Math.hypot(T0,G0);return[T0/H0,G0/H0]},e=(T0,G0,H0)=>[H0,T0[1]+(H0-T0[0])/G0[0]*G0[1]],r=(T0,G0,H0,nt)=>{let Bt=((H0[0]-T0[0])*nt[1]-(H0[1]-T0[1])*nt[0])/(G0[0]*nt[1]-G0[1]*nt[0]);return[T0[0]+G0[0]*Bt,T0[1]+G0[1]*Bt]},i=(T0,G0,H0)=>[T0[0]+G0[0]*H0,T0[1]+G0[1]*H0],u=(T0,G0,H0)=>{let nt=0,Bt=0;for(let Mt=0;Mt<T0.length;Mt++){let vt=T0[Mt],Et=T0[(Mt+1)%T0.length],Wt=(Et[0]-vt[0])*(H0-vt[1])-(Et[1]-vt[1])*(G0-vt[0]);Wt>0?nt++:Wt<0&&Bt++}return!nt||!Bt},l=t(Go[1][0]-Go[0][0],Go[1][1]-Go[0][1]),b=[l[1],-l[0]],E=t(Go[0][0]-Go[4][0],Go[0][1]-Go[4][1]),Y=[E[1],-E[0]],a0=484.8,u0=464.6,$=3.2,U=-38.4,_=i(Go[0],b,-3.2),Q=i(Go[4],Y,-2.5),v0=i(Go[0],b,-2.2),x0=r(_,l,Q,E),f0=[[a0,$],e(_,l,a0),x0,e(Q,E,u0),[u0,$]],m0=e(v0,l,a0+1),R0=i(m0,l,-9.5),J0=[[a0+1,U],m0,R0,i(R0,b,-7),[478,U]],it=i(R0,b,-1),j0=c(a0+1.5,-20)+.15,wt=w.terrain.ringStats(new Float32Array(Go.flat())).min-.8,Ct=wt-j0,yt=[474,-22],at=v("#9C4A36"),st=v("#C9C5BB"),mt=v("#A9A8A2"),Yt=v("#3E4147"),Qt=v("#AEADA7"),Rt=v("#C8C7C1"),Tt=v("#B4B3AD"),ro=v("#2C2E32"),Bo=v("#D2CBBD"),co=v("#34363B"),J=v("#6B9A45"),c0=v("#C3BDAF"),N=v("#9A978F"),Z=n(St(0)),o0=[j0,4,0,3],s0=n(St(0,2,0,0,0,1)),i0=n(St(1,0,0,0,0,1,0,1)),k0=n(St(1)),y0=3.4,N0=(T0,G0)=>{let H0=G0[0]-T0[0],nt=G0[1]-T0[1],Bt=Math.hypot(H0,nt),Mt=(T0[0]+G0[0])/2,vt=(T0[1]+G0[1])/2,Et=nt/Bt,Wt=-H0/Bt;Et*(yt[0]-Mt)+Wt*(yt[1]-vt)>0&&(Et=-Et,Wt=-Wt);let Ot=x(Mt,vt,Et,Wt,j0,wt);return Ot.L=Bt,Ot};function F0(T0,G0,H0,nt,Bt,Mt=!1,vt=!1){if(l0(T0,G0,H0,0,Ct,4,at,nt?Z:s0,nt?o0:Mt?[j0-3.15,3.15,2,y0]:[j0,4,1,y0]),vt){let Et=H0-G0,Wt=Math.max(1,Math.floor((Et-.6)/y0)),Ot=.5*(Et-Wt*y0),no=v("#2F3237");for(let Fo=G0+.3;Fo<H0-.1;Fo+=.6){let _e=Math.min(Wt-1,Math.max(0,Math.floor((Fo-G0-Ot)/y0)));Math.abs(Fo-(G0+Ot+(_e+.5)*y0))<.75||F(T0,Fo-.03,Fo+.03,13.5,16.95,0,.04,no,a(.03),null,!1)}}l0(T0,G0,H0,0,4,13.45,Bt,i0,[j0+4,3.15,3,y0]),l0(T0,G0,H0,0,13.45,17,Yt,i0,[j0+13.45,3.15,1,y0]),F(T0,G0,H0,3.78,4.12,0,.32,Bo,a(.03),null,!0,!0);for(let Et of[7.15,10.3])F(T0,G0,H0,Et-.035,Et+.035,0,.03,N,a(.02),null,!0,!0);nt&&W0(T0,G0,H0,nt)}function W0(T0,G0,H0,nt){let Mt=(H0-G0-(nt+1)*.8)/nt;for(let vt=0;vt<=nt;vt++){let Et=G0+vt*(.8+Mt);F(T0,Et,Et+.8,Ct,3.82,0,.22,at,Z,o0,!1)}for(let vt=0;vt<nt;vt++){let Et=G0+.8+vt*(.8+Mt);z(T0,[[Et,Ct,.03],[Et+Mt,Ct,.03],[Et+Mt,3.72,.03],[Et,3.72,.03]],[0,0,1],ro,a(.02)),p0(T0,Et+Mt/2,.05,.1,2.75,Mt/2-.08,!1,ro,1.3,.7),p0(T0,Et+Mt/2,.05,2.85,3.62,Mt/2-.08,!1,ro,1.3,.7)}}function X0(T0,G0,H0,nt){let vt=H0+1.045;z(T0,[[G0-2.2/2-.1,H0-.1,.03],[G0+2.2/2+.1,H0-.1,.03],[G0+2.2/2+.1,H0+1.9+.1,.03],[G0-2.2/2-.1,H0+1.9+.1,.03]],[0,0,1],ro,a(.02)),p0(T0,G0,.05,H0,vt-.04,2.2/2,!1,ro,2.2/2,.5),p0(T0,G0,.05,vt+.04,H0+1.9,2.2/2,!1,ro,2.2/2,.5),nt&&(F(T0,G0-2.2/2-.25,G0+2.2/2+.25,H0+1.9+.1,H0+1.9+.36,0,.09,Bo,a(.03),null,!0,!0),F(T0,G0-2.2/2-.15,G0+2.2/2+.15,H0-.26,H0-.1,0,.12,Bo,a(.03),null,!0,!1))}function ot(T0,G0,H0,nt,Bt){let Mt=T0.length,vt=[];for(let Wt=0;Wt<Mt;Wt++){let Ot=T0[Wt],no=T0[(Wt+1)%Mt],Fo=N0(Ot,no);vt.push([[Ot[0]+Fo.nx*nt,Ot[1]+Fo.nz*nt],t(no[0]-Ot[0],no[1]-Ot[1]),[Fo.nx,Fo.nz]])}let Et=vt.map((Wt,Ot)=>{let no=vt[(Ot+Mt-1)%Mt];return r(no[0],no[1],Wt[0],Wt[1])});z(M,Et.map(Wt=>[Wt[0],j0+H0,Wt[1]]),[0,1,0],Tt,Bt),z(M,Et.map(Wt=>[Wt[0],j0+G0,Wt[1]]),[0,-1,0],Rt,a(.02));for(let Wt=0;Wt<Mt;Wt++){let Ot=Et[Wt],no=Et[(Wt+1)%Mt];z(M,[[Ot[0],j0+G0,Ot[1]],[no[0],j0+G0,no[1]],[no[0],j0+H0,no[1]],[Ot[0],j0+H0,Ot[1]]],[vt[Wt][2][0],0,vt[Wt][2][1]],Rt,a(.02))}}let Q0=N0([a0,$],[a0,U]);F0(Q0,-Q0.L/2,Q0.L/2,7,st,!1,!0);for(let T0 of[1,5]){let G0=-Q0.L/2+.8+(T0+.5)*((Q0.L-6.4)/7+.8)-.4;F(Q0,G0-1.5,G0+1.5,3.4,3.58,0,1.3,co,a(.03),null,!0,!0),F(Q0,G0-.15,G0+.15,3.34,3.4,.55,.75,o.lamp,a(0,0,1.6))}let ht=N0(it,x0);F0(ht,-ht.L/2,ht.L/2,1,mt,!1,!0),ot([it,x0,i(x0,b,-4),i(it,b,-4)],17.4,18.1,.8,f(3));for(let[T0,G0,H0]of[[x0,f0[3],0],[f0[3],f0[4],1],[f0[4],f0[0],1]]){let nt=N0(T0,G0);F0(nt,-nt.L/2,nt.L/2,0,st,!!H0,!H0)}ot(f0,17,17.5,.55,f(3));for(let T0=0;T0<J0.length;T0++){let G0=N0(J0[T0],J0[(T0+1)%J0.length]),H0=-G0.L/2,nt=G0.L/2,Bt=T0===3;if(Bt||(l0(G0,H0,nt,0,Ct,13.45,at,Z,o0),F(G0,H0,nt,13.32,13.58,0,.12,Bo,a(.03),null,!0,!0)),l0(G0,H0,nt,0,Bt?16.9:13.45,18.2,Qt,k0,[j0,3.15,0,3]),l0(G0,H0,nt,0,18.2,18.7,Yt,k0,[j0,3.15,0,3]),T0>1)continue;let Mt=T0===0?[0]:[-2.35,2.35];for(let vt=H0+1.2;vt<nt-.2;vt+=1.2)Mt.every(Et=>Math.abs(vt-Et)>1.25)&&F(G0,vt-.02,vt+.02,13.6,18.15,0,.02,N,a(.02),null,!1);F(G0,H0,nt,16.43,16.47,0,.02,N,a(.02),null,!1);for(let vt=0;vt<4;vt++)for(let Et of Mt)X0(G0,Et,4+vt*3.15+.75,vt<3);W0(G0,H0,nt,T0===0?1:3),F(G0,H0-(T0?1.6:0),nt,3.72,3.98,0,1.6,co,a(.03),null,!0,!0);for(let vt of Mt)F(G0,vt-.15,vt+.15,3.66,3.72,.75,.95,o.lamp,a(0,0,1.6))}ot(J0,18.7,19.5,1,f(3));let D=Go.map((T0,G0)=>{let H0=Go[(G0+1)%Go.length],nt=t(H0[0]-T0[0],H0[1]-T0[1]),Bt=[0,0,.8,.8,.8][G0];return[[T0[0]+nt[1]*Bt,T0[1]-nt[0]*Bt],nt]}),X=D.map((T0,G0)=>{let H0=D[(G0+D.length-1)%D.length];return r(H0[0],H0[1],T0[0],T0[1])});function r0(T0,G0){for(let H0=0;H0<G0.length&&T0.length;H0++){let nt=G0[H0],Bt=G0[(H0+1)%G0.length],Mt=Bt[0]-nt[0],vt=Bt[1]-nt[1],Et=[],Wt=Ot=>Mt*(Ot[1]-nt[1])-vt*(Ot[0]-nt[0]);for(let Ot=0;Ot<T0.length;Ot++){let no=T0[Ot],Fo=T0[(Ot+1)%T0.length],_e=Wt(no),qa=Wt(Fo);if(_e>=0&&Et.push(no),_e>=0!=qa>=0){let Ha=_e/(_e-qa);Et.push([no[0]+(Fo[0]-no[0])*Ha,no[1]+(Fo[1]-no[1])*Ha])}}T0=Et}return T0}let g0=(T0,G0,H0,nt)=>[[T0,G0],[H0,G0],[H0,nt],[T0,nt]],D0=i(Go[0],b,-3.6),_0=[[i(Go[0],l,-5),i(Go[0],l,25),i(D0,l,25),i(D0,l,-5)],g0(450,-24,u0,1),g0(a0,-7.5,488,-4.3),g0(a0,-30.9,488,-27.7)],q0=w.terrain,lt=q0.dx/2,ct=q0.x0+Math.floor((448-q0.x0)/q0.dx)*q0.dx,Dt=q0.z0+Math.floor((-57-q0.z0)/q0.dx)*q0.dx;for(let T0=ct;T0<490;T0+=lt)for(let G0=Dt;G0<10;G0+=lt)for(let H0 of[[[T0,G0],[T0+lt,G0],[T0,G0+lt]],[[T0+lt,G0],[T0+lt,G0+lt],[T0,G0+lt]]]){if(H0.every(Bt=>u(f0,Bt[0],Bt[1])||u(J0,Bt[0],Bt[1])))continue;let nt=r0(H0,X);if(!(nt.length<3)){z(M,nt.map(Bt=>[Bt[0],c(Bt[0],Bt[1])+.02,Bt[1]]),[0,1,0],J,a(.12));for(let Bt of _0){let Mt=r0(nt,Bt);Mt.length>=3&&z(M,Mt.map(vt=>[vt[0],c(vt[0],vt[1])+.09,vt[1]]),[0,1,0],c0,a(.04))}}}let zt=457.5,_t=-11.5,It=c(zt,_t);O0(M,zt,_t,.95,It-.2,It+.45,10,o.granite,m(0),null,!0),z(M,Array.from({length:10},(T0,G0)=>[zt+.7*Math.cos(G0/10*Ce),It+.47,_t+.7*Math.sin(G0/10*Ce)]),[0,1,0],o.dark,a(.1)),s.addCircle(zt,_t,.95,{top:It+.45,bottom:It-1,id:"bcm:firepit",walkable:!0},10);for(let T0 of[-1,1]){let G0=c(zt,_t+T0*2.6);F(M,zt-1.2,zt+1.2,G0-.2,G0+.45,_t+T0*2.6-.25,_t+T0*2.6+.25,v("#7C6248"),a(.1))}for(let[T0,G0]of[[-37,-31.5],[-27,-8.5],[-3.5,2.5]]){let H0=c(a0+1,(T0+G0)/2);F(M,a0+.7,a0+1.4,H0-.3,H0+.5,T0,G0,o.hedge,a(.35))}let Jt=T0=>{let G0=0;for(let H0=0;H0<T0.length;H0++){let nt=T0[H0],Bt=T0[(H0+1)%T0.length];G0+=nt[0]*Bt[1]-Bt[0]*nt[1]}return new Float32Array((G0<0?[...T0].reverse():T0).flat())};s.addPolygon(Jt(f0),{top:j0+17.5,bottom:wt-2,id:"bcm:bar"}),s.addPolygon(Jt(J0),{top:j0+19.5,bottom:wt-2,id:"bcm:tower"});let de=(T0,G0)=>{let H0=Jt(T0),nt=H0.length/2,Bt=[];for(let Mt=0;Mt<nt;Mt++){let vt=(Mt+1)%nt,Et=t(H0[2*vt]-H0[2*Mt],H0[2*vt+1]-H0[2*Mt+1]);Bt.push([[H0[2*Mt]+Et[1]*G0,H0[2*Mt+1]-Et[0]*G0],Et])}return new Float32Array(Bt.flatMap((Mt,vt)=>r(Bt[(vt+nt-1)%nt][0],Bt[(vt+nt-1)%nt][1],Mt[0],Mt[1])))};w.treeless.push(de(f0,2),de(J0,2),..._0.map(Jt))});let O=T.litMaterial({vertexColors:!0,side:j.DoubleSide,vertexPars:"attribute vec4 aK; attribute vec4 aW; varying vec4 vK; varying vec4 vW;",vertexMain:"vK = aK; vW = aW;",fragmentPars:p2,fragmentMain:v2,uniforms:{uMortar:{value:T.linV("#C9C0B0")},uStoneC:{value:T.linV("#D8CCAE")},uGlassC:{value:T.linV("#3E4F5C")},uTimb:{value:T.linV("#3A2B22")},uWarm:{value:new j.Vector3(1,.72,.42)},uF0:{value:T.linV("#EEEDE7")},uF1:{value:T.linV("#D8CCAE")},uF2:{value:T.linV("#1E2022")},uF3:{value:T.linV("#3E4A36")},uF4:{value:T.linV("#5B3A2A")},uF5:{value:T.linV("#4A4440")},uS1:{value:T.linV("#4F6E86")},uS2:{value:T.linV("#23262A")},uS3:{value:T.linV("#B5262E")},uS4:{value:T.linV("#3E4A36")},uS5:{value:T.linV("#2E3236")},uFRed:{value:T.linV("#B22234")},uFWhite:{value:T.linV("#EDEBE6")},uFBlue:{value:T.linV("#3C3B6E")}}}),B=T.litMaterial({vertexColors:!0,side:j.DoubleSide,vertexPars:"attribute vec4 aK; attribute vec4 aW; attribute vec2 aT; varying vec4 vK; varying vec4 vW; varying vec2 vT;",vertexMain:"vK = aK; vW = aW; vT = aT;",fragmentPars:x2,fragmentMain:g2,uniforms:{uAtlas:{value:d.tex}}}),C=new j.Group;C.name="frat_row";let A=new j.Mesh(p.build(j),O);A.name="frat_row",A.matrixAutoUpdate=!1,C.add(A);let S=new j.Mesh(P.build(j),B);return S.name="frat_row:cut",S.matrixAutoUpdate=!1,C.add(S),w.castShadow(A,T.depthMaterial({side:j.DoubleSide})),C}function b2(w){let v=document.createElement("canvas");v.width=v.height=1024;let s=v.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,1024,1024),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="alphabetic";let c=new Map,q={s:'700 92px "Times New Roman", Times, Georgia, serif',n:'700 92px "Helvetica Neue", Helvetica, Arial, sans-serif'},p=0;for(let[d,o]of[["s",hs+f2],["n",hs]]){s.font=q[d];let a=s.measureText("H").actualBoundingBoxAscent||66;for(let f of o){if(p>=64)break;s.fillText(f,p%8*128+128/2,Math.floor(p/8)*128+128/2+a/2),c.set(d+f,{i:p,adv:s.measureText(f).width/a,k:128/a}),p++}}let P=new w.CanvasTexture(v);return P.format=w.RedFormat,P.anisotropy=4,{map:c,tex:P}}function bs(w){let j=[],T=[],v=[],s=[],c=[],q=[],p=[],P=0,d=o=>w?o===gs:o===ps||o===vs||o===xs;return{face(o,a,f,n,m,k,y){let x=0,M=0,I=0;for(let R=0;R<o.length;R++){let e0=o[R],b0=o[(R+1)%o.length];x+=(e0[1]-b0[1])*(e0[2]+b0[2]),M+=(e0[2]-b0[2])*(e0[0]+b0[0]),I+=(e0[0]-b0[0])*(e0[1]+b0[1])}let L=Math.hypot(x,M,I);if(L<1e-9)return;let z=x*a[0]+M*a[1]+I*a[2]<0,H=(z?-1:1)/L;x*=H,M*=H,I*=H;let F=null,V=0;if(!y&&d(n[0])){let R=I,e0=-x,b0=Math.hypot(R,e0);b0<.3?(R=1,e0=0):(R/=b0,e0/=b0),F=o.map(P0=>P0[0]*R+P0[2]*e0);let w0=Math.min(...F);F=F.map(P0=>P0-w0),V=Math.max(...F)}let l0=P;for(let R=0;R<o.length;R++){let e0=o[R];j.push(e0[0],e0[1],e0[2]),T.push(x,M,I),v.push(f.r,f.g,f.b),y?s.push(y[R][0],y[R][1],y[R][2],y[R][3]):F?s.push(n[0],F[R],V,n[3]):s.push(n[0],n[1],n[2],n[3]),m?c.push(m[0],m[1],m[2],m[3]):c.push(0,0,0,0),w&&q.push(k?k[R][0]:0,k?k[R][1]:0),P++}for(let R=1;R<o.length-1;R++)z?p.push(l0,l0+R+1,l0+R):p.push(l0,l0+R,l0+R+1)},build(o){let a=new o.BufferGeometry;return a.setAttribute("position",new o.Float32BufferAttribute(j,3)),a.setAttribute("normal",new o.Float32BufferAttribute(T,3)),a.setAttribute("color",new o.Float32BufferAttribute(v,3)),a.setAttribute("aK",new o.Float32BufferAttribute(s,4)),a.setAttribute("aW",new o.Float32BufferAttribute(c,4)),w&&a.setAttribute("aT",new o.Float32BufferAttribute(q,2)),a.setIndex(P>65535?new o.Uint32BufferAttribute(p,1):new o.Uint16BufferAttribute(p,1)),a.computeBoundingSphere(),a}}}var ws=`
varying vec4 vK;
varying vec4 vW;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
`,p2=`${ws}
uniform vec3 uMortar, uStoneC, uGlassC, uTimb, uWarm;
uniform vec3 uF0, uF1, uF2, uF3, uF4, uF5, uS1, uS2, uS3, uS4, uS5, uFRed, uFWhite, uFBlue;
float winD(float x, float y, float hw, float y0, float y1, float arch) {
  if (arch > 0.5) return max(length(vec2(x, max(y - (y1 - hw), 0.0))) - hw, y0 - y);
  return max(abs(x) - hw, max(y0 - y, y - y1));
}
vec3 brick(vec2 q, vec3 base, float au, float ay) {
  float c = q.y / 0.0677, row = floor(c);
  float bu = q.x / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  vec3 br = base * (0.92 + 0.14 * vnoise(q * 0.35));
  vec3 brD = br * (0.82 + 0.34 * hash2(vec2(floor(bu), row)));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.006, ay), thin(gridD(bu, 1.0) * 0.203, 0.006, au));
  return mix(mix(br, uMortar, 0.07), mix(brD, uMortar, joint), fineB);
}
vec3 palF(float i) { return i < 0.5 ? uF0 : i < 1.5 ? uF1 : i < 2.5 ? uF2 : i < 3.5 ? uF3 : i < 4.5 ? uF4 : uF5; }
vec3 palS(float i) { return i < 1.5 ? uS1 : i < 2.5 ? uS2 : i < 3.5 ? uS3 : i < 4.5 ? uS4 : uS5; }
`,v2=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
if (kind < 0.5) {
  float m = vK.y >= 0.0 ? vnoise(P.xz * 3.1 + P.y * 2.3) : hash2(floor(P.xz * 24.0 + P.y * 11.0));
  albedo = base * (1.0 + abs(vK.y) * (2.0 * m - 1.0));
  if (vK.w > 0.0) {
    float own = clamp(vK.z, 0.0, 1.0);
    albedo *= 1.0 - 0.5 * uNight * (1.0 - own);
    emissive += mix(uWarm, base, own) * vK.w * uNight;
  }
} else if (kind < 1.5) {
  // ---------------- walls: brick / render / siding / half-timber, plinth, string courses, painted windows
  float u = vK.y, L = vK.z, s = floor(vK.w + 0.5);
  float mt = mod(s, 4.0), fr = mod(floor(s / 4.0), 8.0), sh = mod(floor(s / 32.0), 8.0);
  float ar = mod(floor(s / 256.0), 2.0), li = mod(floor(s / 512.0), 2.0), wc = mod(floor(s / 1024.0), 4.0), bd = mod(floor(s / 4096.0), 4.0), md = floor(s / 16384.0);
  float y = P.y - vW.x, fh = max(vW.y, 1.0), nf = vW.z, bay = max(vW.w, 0.8);
  float au = max(fwidth(u), 1e-4);
  vec2 q = vec2(u, P.y);
  if (mt < 0.5) albedo = brick(q, base, au, ay);
  else if (mt < 1.5) albedo = base * (0.95 + 0.1 * fbm3(q * 1.3));
  else if (mt < 2.5) albedo = base * (0.96 + 0.06 * vnoise(q * 2.0)) * (1.0 - 0.28 * thin(gridD(P.y, 0.2), 0.014, ay));
  else {
    float cu = floor(u / 0.9), fu = fract(u / 0.9), fv = fract(y / 1.4);
    float tb = max(thin(gridD(u, 0.9), 0.07, au), thin(gridD(y, 1.4), 0.08, ay));
    tb = max(tb, thin(abs(fu - fv) * 0.9, 0.06, au) * step(mod(cu, 3.0), 0.5));
    albedo = mix(base * (0.95 + 0.08 * vnoise(q * 1.7)), uTimb, tb);
  }
  float pl = 1.0 - inside(y, 0.0, 1e5, ay);
  vec3 plc = mt < 0.5 ? albedo * 0.8 : mix(base * 0.78, uStoneC * 0.8, 0.5) * (1.0 - 0.3 * thin(gridD(y, 0.45), 0.02, ay));
  albedo = mix(albedo, plc, pl);
  if (bd > 0.5) {
    vec3 bc = bd < 1.5 ? uStoneC : uF0;
    float fy = y - fh * floor(y / fh + 0.5);
    float band = inside(fy, -0.16, 0.1, ay) * step(0.5, y) * step(y, nf * fh + 0.3);
    band = max(band, inside(y, -0.12, 0.14, ay));
    albedo = mix(albedo, bc, band);
  }
  float fl = floor(y / fh);
  if (fl >= 0.0 && fl < nf && L > 1.2) {
    float yy = y - fl * fh;
    float nb = max(1.0, floor((L - 0.6) / bay));
    float off = 0.5 * (L - nb * bay);
    float cell = floor((u - off) / bay);
    float x = u - off - (cell + 0.5) * bay;
    float ok = step(0.0, cell) * step(cell, nb - 1.0);
    float hw = wc < 0.5 ? 0.42 : 0.58;
    float y0 = min(0.88, fh * 0.3), y1 = fh - 0.5;
    if (wc > 1.5 && wc < 2.5) { x = abs(x) - 0.44; hw = 0.38; }
    if (wc > 2.5) { hw = 0.5 * bay - 0.07; y0 = fh * 0.6; y1 = fh - 0.3; }
    float arch = ar * (1.0 - step(0.5, fl));
    if (ok > 0.5) {
      float d = winD(x, yy, hw, y0, y1, arch);
      float top = y1 - arch * hw;
      float frameM = clamp(0.5 - d / au, 0.0, 1.0);
      float glassM = clamp(0.5 - (d + 0.075) / au, 0.0, 1.0);
      if (md > 0.5) {
        glassM *= 1.0 - thin(abs(x), 0.03, au);
        glassM *= 1.0 - thin(abs(yy - 0.5 * (y0 + top)), 0.035, ay);
      } else if (wc < 2.5) {
        glassM *= 1.0 - 0.85 * thin(gridD(x + hw, 2.0 * hw / 3.0), 0.018, au);
        glassM *= 1.0 - 0.85 * thin(gridD(yy - y0, (top - y0) / 4.0), 0.018, ay);
        glassM *= 1.0 - thin(abs(yy - 0.5 * (y0 + top)), 0.035, ay);
      } else glassM *= 1.0 - thin(gridD(x + hw, 1.2), 0.03, au);
      float sill = (1.0 - md) * inside(yy, y0 - 0.12, y0, ay) * inside(abs(x), -1.0, hw + 0.1, au);
      float lint = li * (1.0 - arch) * inside(yy, y1, y1 + 0.26, ay) * inside(abs(x), -1.0, hw + 0.16, au);
      float key = li * (1.0 - arch) * inside(yy, y1 - 0.04, y1 + 0.32, ay) * inside(abs(x), -1.0, 0.11 + (yy - y1) * 0.2, au);
      albedo = mix(albedo, uStoneC, max(sill, lint));
      albedo = mix(albedo, uStoneC * 1.04, key);
      if (arch > 0.5) albedo = mix(albedo, uStoneC * 0.96, li * step(top, yy) * inside(d, 0.0, 0.2, au));
      if (sh > 0.5) {
        float xs = abs(x) - hw - 0.08;
        float shM = inside(xs, 0.0, hw * 0.8, au) * inside(yy, y0, y1 - arch * hw, ay);
        albedo = mix(albedo, palS(sh) * (1.0 - 0.25 * thin(gridD(yy, 0.09), 0.012, ay)), shM);
      }
      vec2 id = vec2(cell + floor(L * 13.7), fl + 17.0 * floor(n.x * 3.0 + n.z * 7.0 + vW.x * 0.37 + 40.0));
      vec3 g = uGlassC * (0.78 + 0.35 * clamp((yy - y0) / max(y1 - y0, 0.1), 0.0, 1.0)) * (0.85 + 0.3 * hash2(id + 3.0)) + uHorizon * 0.06;
      albedo = mix(albedo, palF(fr), frameM);
      albedo = mix(albedo, g, glassM);
      emissive += uWarm * (0.45 + 0.4 * hash2(id + 23.0)) * step(hash2b(id), 0.5) * glassM * uNight;
    }
  }
} else if (kind < 2.5) {
  // ---------------- roofs: shingle / variegated slate courses by height, standing seams down the slope, flat
  float st = floor(vK.y + 0.5);
  float hl = length(n.xz);
  vec2 dh = n.xz / max(hl, 1e-3);
  float u = P.x * dh.y - P.z * dh.x;
  if (st > 2.5 || hl < 0.12) albedo = base * (0.88 + 0.22 * fbm3(P.xz * 0.6));
  else if (st > 1.5) {
    float au = max(fwidth(u), 1e-4);
    albedo = base * (0.94 + 0.08 * vnoise(P.xz * 0.7)) * (1.0 - 0.32 * thin(gridD(u, 0.45), 0.025, au));
  } else {
    float cs = st > 0.5 ? 0.17 : 0.2, tw = st > 0.5 ? 0.3 : 0.34;
    float cc = P.y / cs, r = floor(cc);
    float uu = u / tw + 0.5 * mod(r, 2.0);
    float fineR = clamp(0.25 / max(fwidth(cc), 1e-4) - 0.2, 0.0, 1.0);
    vec2 tid = vec2(floor(uu), r);
    vec3 tile = base * (0.8 + 0.34 * hash2(tid));
    if (st > 0.5) tile *= mix(vec3(1.0), vec3(0.9, 0.86, 1.08), step(0.62, hash2b(tid)));
    tile *= 1.0 - 0.32 * thin(gridD(cc, 1.0) * cs, 0.012, ay);
    albedo = mix(base * (0.93 + 0.12 * vnoise(P.xz * 0.5)), tile, fineR);
  }
} else if (kind < 3.5) {
  // ---------------- glass: frame bars, mullions, spandrels, warm lit panes at night
  float u = vK.y, L = vK.z;
  float au = max(fwidth(u), 1e-4);
  float ms = vW.x, fh = vW.y, yy = P.y - vW.z;
  float bar = thin(min(u, L - u), 0.07, au);
  if (ms > 0.0) bar = max(bar, thin(gridD(u, ms), 0.035, au));
  float spd = 0.0, fi = 0.0;
  if (fh > 0.0) { bar = max(bar, thin(gridD(yy, fh), 0.05, ay)); spd = inside(mod(yy, fh), -1.0, 0.5, ay) * step(0.6, yy); fi = floor(yy / fh); }
  vec2 id = vec2(floor(u / max(ms, 0.6)), fi) + floor(L * 7.0 + vW.z);
  float gv = fh > 0.0 ? fract(yy / fh) : clamp(yy / 3.0, 0.0, 1.0);
  vec3 g = uGlassC * (0.72 + 0.32 * hash2(id)) * (0.9 + 0.2 * gv) + uHorizon * 0.1 * (0.6 + 0.4 * abs(n.y));
  albedo = mix(g, base * 0.6, spd);
  albedo = mix(albedo, base, bar);
  emissive += uWarm * (0.45 + 0.3 * hash2(id + 9.0)) * step(hash2b(id + 5.0), vW.w) * (1.0 - bar) * (1.0 - spd) * uNight;
} else if (kind < 4.5) {
  // ---------------- US flag
  float fu = vK.y, fv = vK.z;
  vec3 fc = mod(floor(fv * 13.0), 2.0) < 0.5 ? uFRed : uFWhite;
  if (fu < 0.4 && fv > 6.0 / 13.0) {
    vec2 qq = vec2(fu / 0.4 * 6.0, (fv - 6.0 / 13.0) / (7.0 / 13.0) * 5.0);
    fc = mix(uFBlue, uFWhite, 0.85 * (1.0 - step(0.25, length(fract(qq) - 0.5))));
  }
  albedo = fc * (0.86 + 0.22 * vnoise(vec2(fu * 4.0 - uTime * 0.6, fv * 2.0)));
} else {
  // ---------------- stone: ashlar courses or rubble
  float u = vK.y, st = floor(vK.w + 0.5);
  float au = max(fwidth(u), 1e-4);
  float ch = st > 0.5 ? 0.3 : 0.45, cw = st > 0.5 ? 0.5 : 0.9;
  float r = floor(P.y / ch);
  float cu = u / cw + 0.5 * mod(r, 2.0) + (st > 0.5 ? 0.37 * hash2(vec2(r, 7.0)) : 0.0);
  vec2 cid = vec2(floor(cu), r);
  vec3 sc = base * (0.84 + 0.3 * hash2(cid));
  if (st > 0.5) sc *= 0.82 + 0.36 * hash2b(cid);
  float joint = max(thin(gridD(P.y, ch), 0.014, ay), thin(gridD(cu, 1.0) * cw, 0.014, au));
  albedo = mix(sc, sc * 0.62, joint);
}
`,x2=`${ws}
varying vec2 vT;
uniform sampler2D uAtlas;
`,g2=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float ay = max(fwidth(P.y), 1e-4);
if (kind < 0.5) {
  if (texture(uAtlas, vT).r < 0.5) discard;
  emissive += vColor * vK.y * uNight;
} else {
  float u = vK.y, pat = floor(vK.w + 0.5), yb = vW.x, yt = vW.y, sp = max(vW.z, 0.05);
  float au = max(fwidth(u), 1e-4);
  float m = max(inside(P.y, yt - 0.06, yt + 1.0, ay), inside(P.y, yb - 1.0, yb + 0.05, ay));
  if (pat < 0.5) m = max(m, thin(gridD(u, sp), 0.024, au));
  else if (pat < 1.5) {
    float qy = P.y - yb;
    m = max(m, max(thin(gridD(u + qy, 0.7), 0.028, au), thin(gridD(u - qy, 0.7), 0.028, au)));
    m = max(m, thin(gridD(u, 2.1), 0.06, au));
  } else if (pat < 2.5) {
    float f = fract(u / sp);
    m = thin(gridD(u, sp), 0.045, au);
    m = max(m, thin(abs(P.y - (yt - 0.1 - 0.64 * f * (1.0 - f))), 0.014, ay));
  } else {
    m = max(m, thin(gridD(u, sp), 0.014, au));
    m = max(m, inside(P.y, yt - 0.2, yt - 0.16, ay));
  }
  if (m < 0.5) discard;
}
`;var Bs={};Se(Bs,{build:()=>P2,meta:()=>w2});var w2={key:"nav",name:"North Avenue Dining Hall",osmIds:["r4041026","w241193246","w241193239","w241193243","w924968752"],anchor:[552,394],facts:["Opened 2011, the first hall Tech Dining designed and built itself","LEED Gold, with a sedum green roof","Sits under the 1996 Olympic Village apartments","Students call it Nav"]},ya=0,y2=1,De=2,M2=3,ze=4,So=5,k2=6,ia=7,Ms=8,E1=9,A2=10,Nt=527.6,fe=390.6,ca=541.9,Ta=389.2,Eo=550.5,ue=387.2,Zo=393,po=566.5,xe=387.8,io=581.2,Be=395.4,He=592.7,re=399.3,on=534.6,ra=409.6,jt=517.5,kt=523.3,C2=[[388.75,391.8],[392,395.35]],Pe=395.6,ce=411.5,he=386.65,D1=[[525,388.5],[541.9,388.6],[541.9,387.35],[550.5,387.5],[550.5,399],[537,399],[537,413.65],[525.5,411.1]],z2=[[7,0],[0,1],[1,2],[2,3],[6,7]],ks=[[525,388.5],[541.9,388.6],[541.9,387.35],[550.5,387.5],[550.5,Zo],[566.5,Zo],[566.5,387.8],[581.2,387.8],[581.2,399],[537,399],[537,413.65],[525.5,411.1]],Ja=[[517.5,395.6],[517.5,399],[514,399],[514,403],[511,403],[511,412.6]],B2=[508.7,396.2,5.3],As=[407.2,409.4],S1=.12;async function P2(w){let{THREE:j}=w,T=w.heightAt,v=(n0,h0,C0,d0)=>{let z0=-1e9;for(let K0=n0;K0<h0+.2;K0+=.25)for(let Y0=C0;Y0<d0+.2;Y0+=.25)z0=Math.max(z0,T(Math.min(K0,h0),Math.min(Y0,d0)));return z0},s=(n0,h0,C0,d0)=>{let z0=1e9;for(let K0=n0;K0<h0+.2;K0+=.5)for(let Y0=C0;Y0<d0+.2;Y0+=.5)z0=Math.min(z0,T(Math.min(K0,h0),Math.min(Y0,d0)));return z0},c=Math.min(9,Math.max(8.55,v(kt,Nt,388.6,Pe)+S1)),q=Math.max(9.78,v(kt,Nt,400.4,ce)+S1),p=c+4,P=c+5.9,d=P+1.3,o=d-.4,a=d+2,f=d-1.3,n=4.5,m=n0=>w.look.lin(n0),k={glass:m("#557276"),glassTeal:m("#4C7C7B"),lid:m("#E8E8E4"),soffit:m("#D6D5CF"),coping:m("#F0F0EC"),membrane:m("#CFCFCA"),brick:m("#985744"),conc:m("#CFCFCB"),paver:m("#A85C47"),rail:m("#B5B9BC"),navy:m("#003057"),pole:m("#2B2E31"),plant:m("#6F7B3E"),shrub:m("#4E6B34"),mulch:m("#5A4636"),rock:m("#C9BBA2"),sedum:m("#9AA644"),door:m("#2E3336"),dorm:m("#94523D")},y=F2(j),x=(n0,h0,C0)=>[y2,n0,h0,C0];y.wall(Nt,ra,Nt,fe,n,P,k.glass,x(c,P,0)),y.wall(Nt,fe,ca,fe,n,P,k.glass,x(c,P,0)),y.wall(ca,fe,ca,Ta,n,P,k.glass,x(c,P,0)),y.wall(ca,Ta,Eo,Ta,n,P,k.glass,x(c,P,0)),y.wall(on,ra,Nt,ra,n,P,k.glass,x(c,P,0));let M=v(Eo,po,he,ue+.1)+.1;y.wall(Eo,Zo,Eo,ue,n,a-.5,k.glassTeal,x(M,a-.5,1)),y.wall(Eo,ue,po,ue,n,a-.5,k.glassTeal,x(M,a-.5,1)),y.wall(po,ue,po,Zo,n,a-.5,k.glassTeal,x(M,a-.5,1)),y.wall(po,Zo,Eo,Zo,o-.1,a-.5,k.glassTeal,x(o,a-.5,1));let I=v(po,io,he,xe+.1)+.1;y.wall(po,xe,io,xe,n,d-.5,k.glass,x(I,d-.5,1)),y.wall(io,xe,io,re,n,d-.5,k.glass,x(I,d-.5,1));let L=v(io,He,Be-.6,Be)+.08;y.wall(io,Be,He,Be,n,f-.3,k.glassTeal,x(L,f-.3,0)),y.wall(He,Be,He,re,n,f-.3,k.glassTeal,x(L,f-.3,0));for(let[n0,h0]of z2){let[C0,d0]=D1[n0],[z0,K0]=D1[h0];y.wall(C0,d0,z0,K0,P,d,k.lid,[De])}y.hpoly(D1,P,!1,k.soffit,[De]),S2(y,ks,o,d,k);let z=w.world.buildings.find(n0=>n0.id==="r4041025");for(let n0=0,h0=z?z.ring:[],C0=h0.length/2;n0<C0;n0++){let d0=h0[n0*2],z0=h0[n0*2+1],K0=h0[(n0+1)%C0*2],Y0=h0[(n0+1)%C0*2+1];if(!E2((d0+K0)/2,(z0+Y0)/2,ks))continue;let rt=Math.hypot(K0-d0,Y0-z0)||1,U0=(Y0-z0)/rt*.05,t0=(d0-K0)/rt*.05;y.wall(d0+U0,z0+t0,K0+U0,Y0+t0,o-.05,o+.2,k.membrane,[ya]),y.wall(d0+U0,z0+t0,K0+U0,Y0+t0,o+.2,o+.7,k.dorm,[ya])}y.wall(Eo,Zo,Eo,ue,a-.5,a,k.lid,[De]),y.wall(Eo,ue,po,ue,a-.5,a,k.lid,[De]),y.wall(po,ue,po,Zo,a-.5,a,k.lid,[De]),y.wall(po,Zo,Eo,Zo,a-.5,a,k.lid,[De]),y.hrect(Eo,po,ue,Zo,a,!0,k.membrane,[ya]),y.wall(po,xe,io,xe,d-.5,d,k.lid,[De]),y.wall(io,xe,io,re,d-.5,d,k.lid,[De]),y.wall(io,Be,He,Be,f-.3,f,k.lid,[De]),y.wall(He,Be,He,re,f-.3,f,k.lid,[De]),y.hrect(io,He,Be,re,f,!0,k.membrane,[ya]);let H=C2.map(([n0,h0])=>{let C0=v(jt-.4,jt,n0,h0),d0=Math.max(8,Math.round((c-C0)/.168)),z0=(c-C0)/d0,K0=(kt-jt)/(d0-1),Y0=[],rt=C0;for(let U0=0;U0<d0-1;U0++){let t0=jt+U0*K0,K=Math.min(c-.06*(d0-1-U0),Math.max(C0+(U0+1)*z0,v(t0,t0+K0,n0,h0)+S1,rt+.06));Y0.push(K),rt=K}return{z0:n0,z1:h0,yF:C0,td:K0,ys:Y0,yB:s(jt-.4,jt+.5,n0,h0)-.3}});for(let n0 of H)n0.ys.forEach((h0,C0)=>{let d0=jt+C0*n0.td;y.hrect(d0,d0+n0.td,n0.z0,n0.z1,h0,!0,k.conc,[So]),y.wall(d0,n0.z1,d0,n0.z0,C0?n0.ys[C0-1]:n0.yB,h0,k.conc,[So,1,h0])}),y.wall(kt,n0.z1,kt,n0.z0,n0.ys[n0.ys.length-1],c,k.conc,[So,1,c]);let F=[];for(let n0 of H)for(let h0=0;h0<4;h0++){let C0=n0.z0+h0*(n0.z1-n0.z0)/4,d0=C0+(n0.z1-n0.z0)/4;for(let z0=n0.ys[0],K0=jt;K0>jt-2&&z0-s(K0-.4,K0,C0,d0)>.4;)z0=Math.max(z0-.17,v(K0-.4,K0,C0,d0)+.1),K0-=.4,F.push([K0,C0,d0,z0]),y.hrect(K0,K0+.4,C0,d0,z0,!0,k.conc,[So]),y.wall(K0,d0,K0,C0,n0.yB,z0,k.conc,[So,1,z0]),y.wall(K0,C0,K0+.4,C0,n0.yB,z0,k.conc,[So]),y.wall(K0+.4,d0,K0,d0,n0.yB,z0,k.conc,[So])}let V=(n0,h0)=>{let C0=(h0-jt)/(kt-jt),d0=n0.ys[0]+(c-n0.ys[0])*C0,z0=Math.min(n0.ys.length-1,Math.max(0,Math.floor((h0-jt)/n0.td)));return Math.max(d0,n0.ys[z0])+.12},l0=[[388.5,388.75,[H[0]]],[391.8,392,H],[395.35,395.6,[H[1]]]],R=6;for(let[n0,h0,C0]of l0){let d0=Y0=>Math.max(...C0.map(rt=>V(rt,Y0))),z0=Math.min(...C0.map(Y0=>Y0.yB));for(let Y0=0;Y0<R;Y0++){let rt=jt+(kt-jt)*Y0/R,U0=jt+(kt-jt)*(Y0+1)/R,t0=d0(rt),K=d0(U0);y.wall(rt,n0,U0,n0,z0,t0,k.conc,[So],z0,K),y.wall(U0,h0,rt,h0,z0,K,k.conc,[So],z0,t0),y.poly([[rt,t0,n0],[U0,K,n0],[U0,K,h0],[rt,t0,h0]],[0,1,0],k.conc,[So])}y.wall(jt,h0,jt,n0,z0,d0(jt),k.conc,[So]),y.wall(kt,n0,kt,h0,c-.5,d0(kt),k.conc,[So]);let K0=(n0+h0)/2;for(let Y0=jt+.18;Y0<kt;Y0+=1.4)y.box(Y0-.025,Y0+.025,d0(Y0)-.05,d0(Y0)+.92,K0-.025,K0+.025,k.rail,[ia],!1);for(let Y0 of[.92,.48])y.beam([jt+.1,d0(jt+.1)+Y0,K0],[kt,d0(kt)+Y0,K0],.045,k.rail,[ia])}let e0=D2(v);y.hrect(kt,Nt,388.6,Pe,c,!0,k.conc,[So]),y.wall(kt,388.6,Nt,388.6,e0.at(kt)-.3,c,k.brick,[ze,c]),y.wall(Nt,388.6,Nt,fe,e0.at(Nt)-.3,c,k.brick,[ze,c]);let b0=Math.max(4,Math.round((q-c)/.17)),w0=(q-c)/b0,P0=.8,A0=[],p0=c;for(let n0=1;n0<=b0;n0++){let h0=Pe+(n0-1)*P0,C0=n0===b0?ce:h0+P0,d0=Math.min(q,Math.max(c+n0*w0,v(kt,Nt,h0,Math.min(C0,h0+P0))+S1,p0+.05));A0.push([h0,C0,d0]),y.hrect(kt,Nt,h0,C0,d0,!0,k.conc,[So]),y.wall(kt,h0,Nt,h0,p0,d0,k.conc,[So,1,d0]),y.wall(kt,C0,kt,h0,Math.min(T(kt,h0),T(kt,C0))-.4,d0,k.brick,[ze,d0]),p0=d0}y.hrect(Nt,536.6,ra,ce,q,!0,k.conc,[So]),y.wall(536.6,ce,kt,ce,Math.min(T(kt,ce),T(536.6,ce))-.4,q,k.brick,[ze,q]),y.wall(kt,Pe,kt,395.35,H[1].yB,c,k.brick,[ze,c]);{let n0=kt+.12,h0=z0=>{for(let[K0,Y0,rt]of A0)if(z0<Y0)return rt;return q};for(let z0=Pe+.15;z0<ce;z0+=1.3)y.box(n0-.025,n0+.025,h0(z0)-.02,h0(z0)+1,z0-.025,z0+.025,k.rail,[ia],!1);let C0=A0[A0.length-1][0];for(let z0 of[1,.5])y.beam([n0,c+z0,Pe],[n0,q+z0,C0+.4],.045,k.rail,[ia]),y.beam([n0,q+z0,C0+.4],[n0,q+z0,ce],.045,k.rail,[ia]);let d0=388.72;for(let z0=kt+.3;z0<Nt;z0+=1.3)y.box(z0-.025,z0+.025,c,c+1,d0-.025,d0+.025,k.rail,[ia],!1);for(let z0 of[1,.5])y.beam([kt,c+z0,d0],[Nt-.12,c+z0,d0],.045,k.rail,[ia]),y.beam([Nt-.12,c+z0,d0],[Nt-.12,c+z0,fe],.045,k.rail,[ia])}for(let n0 of e0.segs){let h0=[];for(let C0=n0.x0;C0<n0.x1-.1;C0+=2.2)h0.push(C0);h0.push(n0.x1);for(let C0=0;C0+1<h0.length;C0++){let d0=h0[C0],z0=h0[C0+1],K0=e0.at(d0),Y0=e0.at(z0);y.wall(d0,he,z0,he,T(d0,he-.3)-.45,K0,k.brick,[ze,K0],T(z0,he-.3)-.45,Y0),y.poly([[d0,K0,he],[z0,Y0,he],[z0,Y0,n0.z1],[d0,K0,n0.z1]],[0,1,0],k.plant,[E1])}}y.wall(521,388.5,521,he,T(521,387.5)-.45,e0.at(521),k.brick,[ze,e0.at(521)]),y.wall(io,he,io,xe,T(io,387)-.45,e0.at(io),k.brick,[ze,e0.at(io)]);let S0=[m("#8E9A55"),m("#A3A86A")],L0=0;for(let n0=522;n0<=580;n0+=1.6)for(let h0 of[387.4,388.6]){let C0=e0.segs.find(d0=>n0>=d0.x0&&n0<=d0.x1);!C0||h0>C0.z1-.4||y.blob(n0+(Ma(n0,h0)-.5)*.5,e0.at(n0),h0,.4,.6+.25*Ma(h0,n0),.4,S0[L0%2],[E1],L0++)}for(let[n0,h0,C0,d0]of[[497.6,jt,386.7,399],[497.6,514,399,403],[jt,521,386.7,388.5]])y.terrain(w,n0,h0,C0,d0,.07,k.paver,[k2]);Cs(y,w,502,510.8,387.4,389.6,k,!0,1.6);for(let[n0,h0,C0,d0]of[[jt,kt,Pe,399],[514,kt,399,403],[511,kt,403,412.6],[497.6,511,403,412.6]])Cs(y,w,n0,h0,C0,d0,k,!1,2.3);let V0=[];for(let n0=0;n0+1<Ja.length;n0++){let[h0,C0]=Ja[n0],[d0,z0]=Ja[n0+1],K0=Math.hypot(d0-h0,z0-C0),Y0=(d0-h0)/K0,rt=(z0-C0)/K0,U0=rt*.35,t0=-Y0*.35,K=n0?-.35:0,h=K0+(n0+2<Ja.length?.35:0),g=Math.ceil((h-K)/2),G=B=>[h0+Y0*B,C0+rt*B],W=B=>{let[C,A]=G(B);return Math.max(T(C,A),T(C+U0*3.4,A+t0*3.4))+.6+.02*n0},O=0;for(let B=0;B<g;B++){let C=K+(h-K)*B/g,A=K+(h-K)*(B+1)/g,[S,t]=G(C),[e,r]=G(A),i=W(C),u=W(A);y.wall(e,r,S,t,T(e,r)-.3,u,k.brick,[ze],T(S,t)-.3,i),y.wall(S+U0,t+t0,e+U0,r+t0,T(S,t)-.3,i,k.brick,[ze],T(e,r)-.3,u),y.poly([[S,i,t],[e,u,r],[e+U0,u,r+t0],[S+U0,i,t+t0]],[0,1,0],k.conc,[So]),O=Math.max(O,i,u)}n0+2===Ja.length&&y.wall(d0,z0,d0+U0,z0+t0,T(d0,z0)-.3,W(K0),k.brick,[ze]),V0.push([[h0+Y0*K,C0+rt*K],[h0+Y0*h,C0+rt*h],[h0+Y0*h+U0,C0+rt*h+t0],[h0+Y0*K+U0,C0+rt*K+t0],O])}let B0=[515.2,517.2,398.25,398.7],O0=T(516.2,398.5)+.45;y.box(B0[0],B0[1],s(...B0)-.1,O0,B0[2],B0[3],k.conc,[So]);let Z0=[[517.1,396.7,1]];for(let[n0,h0,C0]of Z0){let d0=T(n0,h0);y.cyl(n0,h0,.065,d0-.3,d0+5.6,8,k.pole,[ya],!0);let z0=h0+C0*.12,K0=h0+C0*.78,Y0=d0+3,rt=d0+4.9;y.wall(n0+.01*C0,z0,n0+.01*C0,K0,Y0,rt,k.navy,[Ms,Y0,rt-Y0]),y.wall(n0-.01*C0,K0,n0-.01*C0,z0,Y0,rt,k.navy,[Ms,Y0,rt-Y0]);for(let U0 of[Y0+.04,rt-.04])y.beam([n0,U0,h0],[n0,U0,K0+C0*.04],.035,k.pole,[ya])}let bt=w.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:W2,fragmentMain:G2,uniforms:{uGlassLo:{value:w.look.linV("#22312F")},uGlassHi:{value:w.look.linV("#7F9BA0")},uMull:{value:w.look.linV("#C8CCCD")},uWarm:{value:w.look.linV("#FFC680")},uCeil:{value:w.look.linV("#FFD58A")},uBlue:{value:w.look.linV("#3E8EF0")},uTeal:{value:w.look.linV("#3FD0C0")},uSofL:{value:w.look.linV("#FFE6C2")},uSedY:{value:w.look.linV("#A3B046")},uSedG:{value:w.look.linV("#7E9A3C")},uSedR:{value:w.look.linV("#8A5A3C")},uSoil:{value:w.look.linV("#54473D")},uMortar:{value:w.look.linV("#D0C4B0")},uGrey:{value:w.look.linV("#BDBBB2")},uGold:{value:w.look.linV("#B3A369")},uConc:{value:w.look.linV("#CFCFCB")},uDoorC:{value:w.look.linV("#2E3336")},uCircle:{value:new j.Vector3(...B2)},uDoor:{value:new j.Vector4(As[0],As[1],q,q+2.6)},uTr:{value:p}}}),pt=new j.Mesh(y.build(),bt);pt.matrixAutoUpdate=!1,pt.name="nav";let E0=new j.Group;E0.add(pt),w.castShadow(E0);let $0=w.collide,tt=n-1,I0=(n0,h0)=>$0.addPolygon(new Float32Array(n0.flat()),h0);I0([[Nt,fe],[ca,fe],[ca,Ta],[Eo,Ta],[Eo,re],[on,re],[on,ra],[Nt,ra]],{top:o,bottom:tt,id:"nav:pavilion"}),I0(D1,{top:o,bottom:P,id:"nav:lid"}),I0([[Eo,ue],[po,ue],[po,Zo],[Eo,Zo]],{top:a,bottom:tt,id:"nav:box"}),I0([[Eo,Zo],[po,Zo],[po,re],[Eo,re]],{top:o,bottom:tt,id:"nav:box"}),I0([[po,xe],[io,xe],[io,re],[po,re]],{top:o,bottom:tt,id:"nav:box"}),I0([[io,Be],[He,Be],[He,re],[io,re]],{top:f,bottom:tt,id:"nav:box"});for(let n0 of H)n0.ys.forEach((h0,C0)=>{let d0=jt+C0*n0.td;I0([[d0,n0.z0],[d0+n0.td,n0.z0],[d0+n0.td,n0.z1],[d0,n0.z1]],{top:h0,bottom:tt,id:"nav:stairs"})});for(let[n0,h0,C0,d0]of F)I0([[n0,h0],[n0+.4,h0],[n0+.4,C0],[n0,C0]],{top:d0,bottom:tt,id:"nav:stairs"});for(let[n0,h0]of[[388.5,388.75],[391.8,392],[395.35,395.6]])I0([[jt,n0],[kt,n0],[kt,h0],[jt,h0]],{top:c+.15,bottom:tt,id:"nav:cheek",walkable:!1});I0([[kt,388.6],[Nt,388.6],[Nt,Pe],[kt,Pe]],{top:c,bottom:tt,id:"nav:landing"});for(let[n0,h0,C0]of A0)I0([[kt,n0],[Nt,n0],[Nt,h0],[kt,h0]],{top:C0,bottom:tt,id:"nav:walk"});I0([[Nt,ra],[536.6,ra],[536.6,ce],[Nt,ce]],{top:q,bottom:tt,id:"nav:walk"}),I0([[kt,Pe],[kt+.17,Pe],[kt+.17,ce],[kt,ce]],{top:q+1.1,bottom:c-.3,id:"nav:rail",walkable:!1}),I0([[kt,388.6],[Nt,388.6],[Nt,388.8],[kt,388.8]],{top:c+1.1,bottom:c-.3,id:"nav:rail",walkable:!1}),I0([[Nt-.17,388.6],[Nt,388.6],[Nt,fe],[Nt-.17,fe]],{top:c+1.1,bottom:c-.3,id:"nav:rail",walkable:!1});for(let n0 of e0.segs)I0([[n0.x0,he],[n0.x1,he],[n0.x1,n0.z1],[n0.x0,n0.z1]],{top:(e0.at(n0.x0)+e0.at(n0.x1))/2,bottom:tt,id:"nav:planter"});for(let[n0,h0,C0,d0,z0]of V0)I0([n0,h0,C0,d0],{top:z0,bottom:tt,id:"nav:seat",walkable:!1});I0([[B0[0],B0[2]],[B0[1],B0[2]],[B0[1],B0[3]],[B0[0],B0[3]]],{top:O0,bottom:tt,id:"nav:bench",walkable:!1});for(let[n0,h0]of Z0)$0.addCircle(n0,h0,.12,{top:T(n0,h0)+5.6,bottom:tt,id:"nav:pole",walkable:!1},6);return w.treeless.push(new Float32Array([497.4,386.6,528,386.6,528,412.7,497.4,412.7])),w.treeless.push(new Float32Array([521,386.6,io,386.6,io,fe,521,fe])),w.anchors.nav={pos:new j.Vector3(514,T(514,395),395),name:"Nav"},E0}function D2(w){let j=[{x0:521,x1:kt,z1:388.5},{x0:kt,x1:Nt,z1:388.6},{x0:Nt,x1:ca,z1:fe},{x0:ca,x1:Eo,z1:Ta},{x0:Eo,x1:po,z1:ue},{x0:po,x1:io,z1:xe}],T=c=>{for(let q of j)if(c<=q.x1+1e-6)return q.z1;return xe},v=new Map;return{segs:j,at:c=>{let q=Math.round(c*100);return v.has(q)||v.set(q,w(c-1.1,c+1.1,he,Math.max(T(c-1.1),T(c+1.1)))+.1),v.get(q)}}}function S2(w,j,T,v,s){let c=j,q=zs(j,.5),p=zs(j,1.3),P=j.length;for(let d=0;d<P;d++){let o=(d+1)%P;w.wall(q[o][0],q[o][1],q[d][0],q[d][1],T-.05,v,s.lid,[De]),w.poly([[c[d][0],v,c[d][1]],[c[o][0],v,c[o][1]],[q[o][0],v,q[o][1]],[q[d][0],v,q[d][1]]],[0,1,0],s.coping,[ya]),w.poly([[q[d][0],T,q[d][1]],[q[o][0],T,q[o][1]],[p[o][0],T,p[o][1]],[p[d][0],T,p[d][1]]],[0,1,0],s.rock,[A2])}w.hpoly(p,T,!0,s.sedum,[M2])}function Cs(w,j,T,v,s,c,q,p,P){let d=j.heightAt;w.terrain(j,T,v,s,c,p?.2:.12,p?q.mulch:q.plant,[E1]);let o=(n,m,k,y)=>w.wall(n,m,k,y,d(n,m)-.1,d(n,m)+.2,q.conc,[So],d(k,y)-.1,d(k,y)+.2);p&&(o(T,s,v,s),o(v,s,v,c),o(v,c,T,c),o(T,c,T,s));let a=Math.max(1,Math.round((v-T)/P)),f=Math.max(1,Math.round((c-s)/P));for(let n=0;n<a;n++)for(let m=0;m<f;m++){let k=T+(n+.5)*(v-T)/a+(Ma(n,m)-.5)*.4,y=s+(m+.5)*(c-s)/f+(Ma(m,n+7)-.5)*.4,x=.45+.25*Ma(n+3,m);w.blob(k,d(k,y)+.15,y,x,.35+.3*Ma(n,m+5),x,q.shrub,[E1],n*31+m)}}function zs(w,j){let T=w.length,v=[],s=0;for(let q=0;q<T;q++){let p=(q+1)%T;s+=w[q][0]*w[p][1]-w[p][0]*w[q][1]}let c=s>0?1:-1;for(let q=0;q<T;q++){let p=w[(q+T-1)%T],P=w[q],d=w[(q+1)%T],o=P[0]-p[0],a=P[1]-p[1],f=d[0]-P[0],n=d[1]-P[1],m=Math.hypot(o,a)||1,k=Math.hypot(f,n)||1;o/=m,a/=m,f/=k,n/=k;let y=-a*c,x=o*c,M=-n*c,I=f*c,L=y+M,z=x+I,H=Math.hypot(L,z)||1;L/=H,z/=H;let F=Math.max(L*y+z*x,.35);v.push([P[0]+L*j/F,P[1]+z*j/F])}return v}function E2(w,j,T){let v=!1;for(let s=0,c=T.length-1;s<T.length;c=s++)T[s][1]>j!=T[c][1]>j&&w<(T[c][0]-T[s][0])*(j-T[s][1])/(T[c][1]-T[s][1])+T[s][0]&&(v=!v);return v}function Ma(w,j){let T=Math.imul(Math.round(w*97)|0,668265261)^Math.imul(Math.round(j*131)|0,374761393);return T=Math.imul(T^T>>>15,2246822507),T=Math.imul(T^T>>>13,3266489909),((T^T>>>16)>>>0)/4294967296}function F2(w){let j=[],T=[],v=[],s=[],c=[],q=0,p=(a,f,n,m,k,y,x,M)=>(j.push(a,f,n),T.push(m,k,y),v.push(x.r,x.g,x.b),s.push(M[0],M[1]||0,M[2]||0,M[3]||0),q++),P=(a,f,n,m,k,y)=>{let x=j[a*3],M=j[a*3+1],I=j[a*3+2],L=j[f*3]-x,z=j[f*3+1]-M,H=j[f*3+2]-I,F=j[n*3]-x,V=j[n*3+1]-M,l0=j[n*3+2]-I;(z*l0-H*V)*m+(H*F-L*l0)*k+(L*V-z*F)*y<0?c.push(a,n,f):c.push(a,f,n)},d=new w.Vector3,o={poly(a,f,n,m){let k=0,y=0,x=0;for(let L=0;L<a.length;L++){let z=a[L],H=a[(L+1)%a.length];k+=(z[1]-H[1])*(z[2]+H[2]),y+=(z[2]-H[2])*(z[0]+H[0]),x+=(z[0]-H[0])*(z[1]+H[1])}let M=Math.hypot(k,y,x)||1;k/=M,y/=M,x/=M,k*f[0]+y*f[1]+x*f[2]<0&&(k=-k,y=-y,x=-x);let I=q;for(let L of a)p(L[0],L[1],L[2],k,y,x,n,m);for(let L=1;L<a.length-1;L++)P(I,I+L,I+L+1,k,y,x)},wall(a,f,n,m,k,y,x,M,I=k,L=y){let z=n-a,H=m-f,F=Math.hypot(z,H)||1;o.poly([[a,k,f],[n,I,m],[n,L,m],[a,y,f]],[H/F,0,-z/F],x,M)},hrect(a,f,n,m,k,y,x,M){o.poly([[a,k,n],[f,k,n],[f,k,m],[a,k,m]],[0,y?1:-1,0],x,M)},box(a,f,n,m,k,y,x,M,I=!0){o.wall(a,y,a,k,n,m,x,M),o.wall(f,k,f,y,n,m,x,M),o.wall(a,k,f,k,n,m,x,M),o.wall(f,y,a,y,n,m,x,M),I&&o.hrect(a,f,k,y,m,!0,x,M)},hpoly(a,f,n,m,k){let y=a.map(([L,z])=>new w.Vector2(L,z)),x=w.ShapeUtils.triangulateShape(y,[]),M=q,I=n?1:-1;for(let L of y)p(L.x,f,L.y,0,I,0,m,k);for(let L of x)P(M+L[0],M+L[1],M+L[2],0,I,0)},beam(a,f,n,m,k){let y=new w.Vector3(f[0]-a[0],f[1]-a[1],f[2]-a[2]).normalize(),x=new w.Vector3().crossVectors(y,new w.Vector3(0,1,0)).normalize().multiplyScalar(n/2),M=new w.Vector3().crossVectors(x,y).normalize().multiplyScalar(n/2),I=(L,z,H)=>[L[0]+x.x*z+M.x*H,L[1]+x.y*z+M.y*H,L[2]+x.z*z+M.z*H];for(let[L,z,H,F]of[[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1],[-1,1,1,1]]){let V=[x.x*(L+H)+M.x*(z+F),x.y*(L+H)+M.y*(z+F),x.z*(L+H)+M.z*(z+F)];o.poly([I(a,L,z),I(a,H,F),I(f,H,F),I(f,L,z)],V,m,k)}},cyl(a,f,n,m,k,y,x,M,I=!1){for(let L=0;L<y;L++){let z=L/y*Math.PI*2,H=(L+1)/y*Math.PI*2,F=(z+H)/2;o.poly([[a+Math.cos(z)*n,m,f+Math.sin(z)*n],[a+Math.cos(H)*n,m,f+Math.sin(H)*n],[a+Math.cos(H)*n,k,f+Math.sin(H)*n],[a+Math.cos(z)*n,k,f+Math.sin(z)*n]],[Math.cos(F),0,Math.sin(F)],x,M)}I&&o.poly(Array.from({length:y},(L,z)=>[a+Math.cos(z/y*Math.PI*2)*n,k,f+Math.sin(z/y*Math.PI*2)*n]),[0,1,0],x,M)},blob(a,f,n,m,k,y,x,M,I){let H=q;for(let F=0;F<=3;F++)for(let V=0;V<7;V++){let l0=Math.PI*.55*F/3,R=(V+F%2*.5)/7*Math.PI*2,e0=F===0?1:.85+.3*Ma(I+F,V),b0=[Math.sin(l0)*Math.cos(R),Math.cos(l0),Math.sin(l0)*Math.sin(R)];p(a+b0[0]*m*e0,f+b0[1]*k*e0,n+b0[2]*y*e0,b0[0],b0[1],b0[2],x,M)}for(let F=0;F<3;F++)for(let V=0;V<7;V++){let l0=H+F*7+V,R=H+(F+1)*7+V,e0=H+F*7+(V+1)%7,b0=H+(F+1)*7+(V+1)%7;c.push(l0,e0,R,e0,b0,R)}},terrain(a,f,n,m,k,y,x,M){let I=(V,l0)=>{let R=[V];for(let e0=Math.floor(V/2.5+1)*2.5;e0<l0-.05;e0+=2.5)e0>V+.05&&R.push(e0);return R.push(l0),R},L=I(f,n),z=I(m,k),H=L.length,F=[];for(let V of z)for(let l0 of L)a.terrain.normalAt(l0,V,d),F.push(p(l0,a.heightAt(l0,V)+y,V,d.x,d.y,d.z,x,M));for(let V=0;V+1<z.length;V++)for(let l0=0;l0+1<H;l0++){let R=F[V*H+l0],e0=F[V*H+l0+1],b0=F[(V+1)*H+l0],w0=F[(V+1)*H+l0+1];P(R,b0,e0,0,1,0),P(e0,b0,w0,0,1,0)}},build(){let a=new w.BufferGeometry;return a.setAttribute("position",new w.Float32BufferAttribute(j,3)),a.setAttribute("normal",new w.Float32BufferAttribute(T,3)),a.setAttribute("color",new w.Float32BufferAttribute(v,3)),a.setAttribute("aK",new w.Float32BufferAttribute(s,4)),a.setIndex(q>65535?new w.Uint32BufferAttribute(c,1):new w.Uint16BufferAttribute(c,1)),a.computeBoundingSphere(),a}};return o}var W2=`
varying vec4 vK;
uniform vec3 uGlassLo, uGlassHi, uMull, uWarm, uCeil, uBlue, uTeal, uSofL, uSedY, uSedG, uSedR, uSoil, uMortar, uGrey, uGold, uConc, uDoorC;
uniform vec3 uCircle;
uniform vec4 uDoor;
uniform float uTr;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs((fract(x / p + 0.5) - 0.5) * p), hw, aa); }
`,G2=`
float kd = floor(vK.x + 0.5);
vec3 W = vWorld;
float wu = abs(n.z) > abs(n.x) ? W.x : W.z;          // along a vertical wall
if (kd < 0.5) {
  // ---- plain paint / metal / membrane
  albedo = vColor * (0.95 + 0.08 * vnoise(W.xz * 0.7 + W.y * 0.5));
} else if (kd < 1.5) {
  // ---- curtain wall: two tiers (tall lower panes, transom, clerestory), silver mullions, fins on the boxes
  float base = vK.y, top = vK.z, fin = vK.w;
  float v = W.y - base, Ht = top - base, tr = uTr - base;
  float au = max(fwidth(wu), 1e-4), av = max(fwidth(W.y), 1e-4);
  float up = step(tr, v);
  float bay = mix(1.5, 0.52, fin * up);
  float mull = lines(wu, bay, mix(0.035, 0.045, fin * up), au);
  float rails = max(thin(abs(v - tr), 0.07, av), thin(abs(v - 0.95), 0.025, av) * (1.0 - up));
  rails = max(rails, 1.0 - smoothstep(0.05, 0.11, v));
  rails = max(rails, smoothstep(Ht - 0.12, Ht - 0.05, v));
  float t = up > 0.5 ? (v - tr) / max(Ht - tr, 0.5) : v / max(tr, 0.5);
  vec2 cell = vec2(floor(wu / bay), up + floor(base * 3.0));
  float hc = hash2(cell + 17.0);
  float lo = 1.0 - up;   // the lower tier mirrors the dark street trees (hg_nav_udc), the clerestory the sky
  vec3 g = mix(uGlassLo, vColor, smoothstep(0.0, 0.75, t) * mix(1.0, 0.3, lo));
  g = mix(g, uGlassHi, smoothstep(0.5, 1.0, t) * mix(0.5, 0.1, lo));
  g = g * (0.86 + 0.26 * hc) * mix(1.0, 0.75, lo) + uHorizon * mix(0.05, 0.012, lo);
  // white round columns just inside the glass, every 6 m (faint by day, silhouettes at night)
  float colm = (1.0 - up) * (1.0 - fin) * thin(abs((fract((wu - 1.2) / 6.0 + 0.5) - 0.5) * 6.0), 0.22, au);
  g = mix(g, g * 1.45 + vec3(0.025), colm * 0.45);
  // fins: the glass between them reads lighter (the lit room behind), fins white
  g = mix(g, g * 1.25 + uHorizon * 0.04, fin * up * 0.6);
  albedo = mix(g, uMull, max(mull, rails));
  // small wall lights on the transom (ju_06), every 4.5 m on the main pavilion
  float lamp = (1.0 - fin) * inside(v, tr - 0.24, tr - 0.07, av) * thin(abs((fract((wu + 0.7) / 4.5 + 0.5) - 0.5) * 4.5), 0.16, au);
  albedo = mix(albedo, vec3(0.75), lamp);
  // the door at the top of the west walk
  float door = step(n.x, -0.5) * inside(W.z, uDoor.x, uDoor.y, au) * inside(W.y, uDoor.z - 0.3, uDoor.w, av);
  float dframe = door * max(max(thin(abs(W.z - uDoor.x), 0.07, au), thin(abs(W.z - uDoor.y), 0.07, au)),
    max(thin(abs(W.z - 0.5 * (uDoor.x + uDoor.y)), 0.05, au), thin(abs(W.y - uDoor.w), 0.08, av)));
  albedo = mix(albedo, mix(uGlassLo * 0.8, uDoorC, dframe), door);
  shadeK *= mix(0.78, 1.0, smoothstep(0.0, 1.4, v));
  // night: a dim warm room with tables and people low down, the lit ceiling in the clerestory, the blue-teal
  // backlit wall in a few bays under the lid, white columns as silhouettes
  float pane = (1.0 - mull) * (1.0 - rails) * (1.0 - dframe);
  float furn = (1.0 - up) * (1.0 - smoothstep(0.16, 0.38, t)) * smoothstep(0.35, 0.7, vnoise(vec2(wu * 1.6, W.y * 2.5) + cell * 3.1));
  vec3 warm = uWarm * (0.2 + 0.2 * hc + 0.35 * smoothstep(0.6, 1.0, t)) * (1.0 - 0.6 * furn);
  warm = mix(warm, uCeil * (0.55 + 0.25 * hc), up * smoothstep(0.0, 0.6, t));
  float band = (1.0 - up) * inside(v, 0.5, 2.6, av) * step(0.5, -n.z) * inside(W.x, 531.0, 540.0, au);
  warm = mix(warm, mix(uBlue, uTeal, smoothstep(532.0, 539.0, W.x)) * 0.6, band * 0.7);
  warm *= 1.0 - 0.6 * colm;
  emissive += (warm * pane + uMull * 0.3 * (1.0 - pane) * (1.0 - door) + vec3(1.0, 0.86, 0.62) * lamp * 1.1) * uNight;
} else if (kd < 2.5) {
  // ---- white lid: fascia with panel joints, soffit with downlights (lit at night)
  albedo = vColor;
  if (n.y < -0.5) {
    vec2 q = (fract(W.xz / 2.4 + 0.5) - 0.5) * 2.4;
    float aa = max(fwidth(W.x), 1e-4);
    float spot = inside(length(q), -1.0, 0.12, aa);
    albedo = mix(albedo, vec3(0.8), spot * 0.3);
    emissive += uSofL * (0.3 + 1.3 * spot) * uNight;
  } else if (n.y < 0.5) {
    albedo *= 1.0 - 0.1 * lines(wu, 1.52, 0.01, max(fwidth(wu), 1e-4));
    emissive += vec3(0.15, 0.17, 0.21) * uNight;
  }
} else if (kd < 3.5) {
  // ---- sedum trays: dark soil with yellow-green rosettes, a few rust-red trays, dark tray joints (ju_05)
  vec2 p = W.xz / 0.6;
  vec2 ti = floor(p), tf = fract(p);
  float aa = max(fwidth(p.x), 1e-4), ar = max(fwidth(W.x / 0.22), 1e-4);
  float gap = max(thin(min(tf.x, 1.0 - tf.x), 0.025, aa), thin(min(tf.y, 1.0 - tf.y), 0.025, aa));
  float h = hash2(ti + 5.0);
  vec3 sed = mix(uSedG, uSedY, smoothstep(0.2, 0.8, h));
  sed = mix(sed, uSedR, step(0.93, hash2b(ti)) * 0.7);
  vec2 rc = W.xz / 0.22, ri = floor(rc);
  float rr = 0.24 + 0.2 * hash2(ri + 3.0);
  float ros = 1.0 - smoothstep(rr - 0.07, rr + 0.03, length(fract(rc) - 0.5 - (vec2(hash2(ri), hash2b(ri)) - 0.5) * 0.45));
  ros = mix(ros * step(0.15, hash2(ri + 9.0)), 0.33, smoothstep(0.15, 0.6, ar));
  sed = mix(sed, uSedY, hash2b(ri + 2.0) * 0.5 * (1.0 - smoothstep(0.15, 0.6, ar)));
  vec3 near = mix(mix(uSoil, sed, ros), uSoil * 0.5, gap);
  albedo = mix(mix(uSoil, sed, 0.36), near, smoothstep(0.6, 0.15, aa));
} else if (kd < 4.5) {
  // ---- red brick, running bond, cream mortar; concrete coping at the top (vK.y = top y)
  float u = abs(n.y) > 0.5 ? W.x : wu;
  float row = W.y / 0.0762, ri = floor(row);
  float bu = u / 0.2032 + 0.5 * mod(ri, 2.0);
  float au = max(fwidth(bu), 1e-4), av = max(fwidth(row), 1e-4);
  float mort = max(thin(abs(fract(row + 0.5) - 0.5), 0.07, av), thin(abs(fract(bu + 0.5) - 0.5), 0.035, au));
  vec3 bc = vColor * (0.84 + 0.28 * hash2(vec2(floor(bu), ri)));
  albedo = mix(vColor * 0.98, mix(bc, uMortar, mort * 0.8), smoothstep(0.5, 0.15, max(av, au)));
  albedo = mix(albedo, uConc * 0.92, step(0.5, vK.y) * step(vK.y - 0.1, W.y));
  albedo *= 0.9 + 0.1 * smoothstep(0.0, 2.0, W.y - vK.y + 2.0);
} else if (kd < 5.5) {
  // ---- light concrete: stairs, cheeks, curbs. Stair risers (vK.y = 1, vK.z = nosing y) darker, with the nosing's
  // shadow line along the top, so every step reads in full sun (g_nav_udc)
  float nose = step(0.5, vK.y) * inside(W.y, vK.z - 0.045, vK.z + 1.0, max(fwidth(W.y), 1e-4));
  albedo = vColor * (0.93 + 0.1 * vnoise(W.xz * 1.3 + W.y * 2.0)) * (abs(n.y) > 0.5 ? 1.0 : (vK.y > 0.5 ? 0.7 - 0.35 * nose : 0.9));
} else if (kd < 6.5) {
  // ---- corner plaza: red brick pavers, the grey paver circle with a darker border
  vec2 p = W.xz;
  float d = length(p - uCircle.xy);
  float ad = max(fwidth(d), 1e-4);
  float inC = inside(d, -1.0, uCircle.z, ad);
  float border = inC * inside(d, uCircle.z - 0.32, uCircle.z + 1.0, ad);
  vec2 b = vec2(p.x / 0.2, p.y / 0.1);
  b.x += 0.5 * mod(floor(b.y), 2.0);
  vec2 bi = floor(b), bf = fract(b), ab = max(fwidth(b), vec2(1e-4));
  float joint = max(thin(min(bf.x, 1.0 - bf.x), 0.05, ab.x), thin(min(bf.y, 1.0 - bf.y), 0.07, ab.y));
  float fine = smoothstep(0.45, 0.12, max(ab.x, ab.y));
  vec3 brick = mix(vColor * (0.84 + 0.3 * hash2(bi)), uMortar * 0.75, joint * 0.7);
  vec3 grey = mix(uGrey * (0.9 + 0.16 * hash2(bi + 50.0)), uMortar * 0.7, joint * 0.5);
  grey = mix(grey, uGrey * 0.72, border);
  albedo = mix(mix(vColor, uGrey * mix(0.95, 0.72, border), inC), mix(brick, grey, inC), fine);
  albedo *= 0.94 + 0.1 * vnoise(p * 0.35);
} else if (kd < 7.5) {
  // ---- brushed stainless
  albedo = vColor * (0.82 + 0.28 * max(n.y, 0.0) + 0.08 * vnoise(W.xz * 3.0 + W.y));
} else if (kd < 8.5) {
  // ---- navy banner with Tech Gold rules (vK.y = bottom y, vK.z = height)
  float t = (W.y - vK.y) / max(vK.z, 0.1);
  float av = max(fwidth(t), 1e-4);
  float rule = max(inside(t, 0.06, 0.1, av), inside(t, 0.9, 0.94, av));
  albedo = mix(vColor * (0.92 + 0.12 * vnoise(W.zy * 2.0)), uGold, rule);
} else if (kd < 9.5) {
  // ---- planting: grasses and shrubs over mulch, a few dry tips
  float g = vnoise(W.xz * 2.7 + W.y * 1.9);
  albedo = vColor * (0.62 + 0.6 * g);
  albedo = mix(albedo, albedo * vec3(1.3, 1.18, 0.7), smoothstep(0.62, 0.9, vnoise(W.xz * 5.1 + 3.0)) * 0.5);
} else {
  // ---- river rock border
  float aa = max(fwidth(W.x / 0.09), 1e-4);
  albedo = vColor * mix(1.0, 0.72 + 0.48 * hash2(floor(W.xz / 0.09)), smoothstep(0.5, 0.15, aa));
}
`;var Es={};Se(Es,{build:()=>H2,meta:()=>T2});var T2={key:"brittain",name:"Brittain Dining Hall",osmIds:["w42706747"],anchor:[551,245],facts:["Opened 1928; designed by Bush-Brown and Gailey","The great south window (1932) was a student design by Julian Hoke Harris","Ten carved stone heads of great thinkers line the west arcade","Reopened in August 2026 after a two-year renovation"]},ne=0,K2=1,L2=2,N2=3,R2=4,I2=5,Ft=[L2,0,0,0],Ps=[N2,0,0,0],Ra=[ne,.03,0,0],At=546,ao=543.6,ge=544.05,To=557.5,Ho=222,Ko=267.6,Qo=551.75,Lt=541.1,Lo=547.3,ko=242,Ao=248,Co=245,q2=544.2,Ds=4.67,Ss=5,t1=.75,Ia=.6,La=.62,e1=2.55,F1=.9,Na=3.7,_o=4.1,Jo=4.95,Uo=8.75,No=11.25,o1=16.1,Oo=10,zo=19.4,fa=20.5;async function H2(w){let{THREE:j}=w,T=w.world.buildings.find(K=>K.id==="w42706747");if(!T)return null;let v=w.heightAt,s=K=>w.look.lin(K),c=w.collide,q=K=>"brittain:"+K,p=v(537.3,Co),P=T.y0-1.2,d=K=>p+K,o=Ia;for(let K=Ao;K<=Ko;K+=.5)for(let h of[ao,544.8,At])o=Math.max(o,v(h,K)+.04-p);let a=K=>K<0?Ia:o,f=K=>d(Math.max(e1,Math.min(e1+F1-.08,a(K)+1.78))),n={brick:s("#9C5C48"),stone:s("#D5CAB2"),slate:s("#888D94"),lead:s("#55585B"),dark:s("#1E1E1E"),lamp:s("#EFE8D6"),ceil:s("#CDBFA6"),head:s("#CFC6B4"),pave:s("#C8C2B4"),tread:s("#C9C2B3"),navy:s(w.look.GT.navy),plant:s("#8A8D8F"),door:s("#2B2622")},m=Y2(),k=(K,h=0,g=0)=>[K2,h,g,K],y=K=>[0,1,2,3].map(h=>Co+K*(Ss+Ds*h)).sort((h,g)=>h-g);for(let K of[-1,1]){let h=K<0?Ho:Ao,g=K<0?ko:Ko,G=k(1),W=At+.22,O=(C,A,S,t,e=At)=>m.face([[e,S,C],[e,S,A],[e,t,A],[e,t,C]],[-1,0,0],n.brick,G);O(h,g,P,d(Jo)),O(h,g,d(Uo),d(No));let B=h;for(let C of y(K)){O(B,C-1,d(Jo),d(Uo)),B=C+1,O(C-1,C+1,d(Jo),d(Uo),W),m.face([[At,d(Jo),C-1],[At,d(Jo),C+1],[W,d(Jo),C+1],[W,d(Jo),C-1]],[0,1,0],n.stone,Ft),m.face([[At,d(Uo),C-1],[At,d(Uo),C+1],[W,d(Uo),C+1],[W,d(Uo),C-1]],[0,-1,0],n.stone,Ft);for(let A of[-1,1])m.face([[At,d(Jo),C+A],[At,d(Uo),C+A],[W,d(Uo),C+A],[W,d(Jo),C+A]],[0,0,-A],n.stone,Ft)}O(B,g,d(Jo),d(Uo)),m.box(At-.25,At,d(No-.32),d(No),h,g,n.stone,Ft,!0,!0);for(let C=0;C<3;C++){let A=Co+K*(Ss+Ds*(C+.5));m.box(At-.22,At+.25,d(No-1.7),d(No+.5),A-.45,A+.45,n.stone,Ft,!1);let S=d(No+.5),t=d(No+.95);for(let e of[At-.22,At+.25])m.face([[e,S,A-.45],[e,S,A+.45],[e,t,A]],[e-At,0,0],n.stone,Ft);for(let e of[-1,1])m.face([[At-.22,S,A+.45*e],[At+.25,S,A+.45*e],[At+.25,t,A],[At-.22,t,A]],[0,1,e],n.stone,Ft)}}m.face([[To,P,Ho],[To,P,Ko],[To,d(No),Ko],[To,d(No),Ho]],[1,0,0],n.brick,k(0)),m.box(To,To+.25,d(No-.32),d(No),Ho,Ko,n.stone,Ft,!0,!0),m.face([[At-.3,d(No),Ho],[At-.3,d(No),Ko],[Qo,d(o1),Ko],[Qo,d(o1),Ho]],[-1,1.1,0],n.slate,Ps),m.face([[To+.3,d(No),Ho],[To+.3,d(No),Ko],[Qo,d(o1),Ko],[Qo,d(o1),Ho]],[1,1.1,0],n.slate,Ps);let x=No+.7,M=o1+.42,I=K=>d(x+(Math.min(K,2*Qo-K)-At)/(Qo-At)*(M-x));for(let[K,h]of[[Ho,-1],[Ko,1]]){let g=(A,S)=>[A,S,K],G=h>0,W=G?[{c:Qo,hw:3.2,ys:d(9.75),rise:4.6}]:[-1,1].map(A=>({c:Qo+1.25*A,hw:.95,ys:d(10.6),rise:1.6})),O=k(G?4:5,Qo);Ka(m,n,g,[0,0,h],[0,0,-h],[1,0,0],At,To,P,d(G?3.75:4.75),I,W,[Qo],n.brick,O,.3,O);let B=K+.12*h,C=K-.45*h;for(let[A,S]of[[At-.12,Qo],[To+.12,Qo]]){let t=I(Math.min(Math.max(A,At),To)),e=I(S);m.face([[A,t+.18,B],[S,e+.18,B],[S,e+.18,C],[A,t+.18,C]],[0,1,0],n.stone,Ft),m.face([[A,t-.06,B],[S,e-.06,B],[S,e+.18,B],[A,t+.18,B]],[0,0,h],n.stone,Ft),m.face([[A,t-.06,C],[S,e-.06,C],[S,e+.18,C],[A,t+.18,C]],[0,0,-h],n.stone,Ft)}for(let A of[At,To]){let S=A===At?At-.15:To-.6,t=A===At?At+.6:To+.15;m.box(S,t,d(No-.55),d(x+.3),Math.min(B,C),Math.max(B,C),n.stone,Ft,!0,!0)}m.box(Qo-.24,Qo+.24,d(M),d(M+.75),Math.min(B,C),Math.max(B,C),n.stone,Ft,!1),m.cone(Qo,(B+C)/2,.42,d(M+.75),d(M+1.35),4,n.stone,Ft,Math.PI/4)}let L=k(7),z=[];for(let K of[-1,1]){let h=K<0?Ho:Ao,g=K<0?ko:Ko,G=[];for(let S of y(K))for(let t of[-.8,.8])G.push({c:S+t,hw:La,ys:d(e1),rise:F1});z.push([h,g,G]),Ka(m,n,(S,t)=>[ao,t,S],[-1,0,0],[1,0,0],[0,0,1],h,g,P,d(a(K)),()=>d(_o),G,[],n.brick,L,ge-ao,null),Ka(m,n,(S,t)=>[ge,t,S],[1,0,0],[-1,0,0],[0,0,1],h,g,d(a(K)),d(a(K)),()=>d(_o),G,[],n.brick,L,0,null),m.face([[ao,d(a(K)),h],[At,d(a(K)),h],[At,d(a(K)),g],[ao,d(a(K)),g]],[0,1,0],n.tread,Ft);let W=K<0?Ho+.45:h,O=K<0?g:Ko-.45;m.face([[ge,d(Na),W],[At,d(Na),W],[At,d(Na),O],[ge,d(Na),O]],[0,-1,0],n.ceil,[ne,.04,0,.22]),m.face([[ao,d(_o),h],[At,d(_o),h],[At,d(_o),g],[ao,d(_o),g]],[0,1,0],n.lead,[ne,.05,0,0]);let B=K<0?Ho-.1:h,C=K<0?g:Ko+.1;m.box(ao-.1,ge+.1,d(_o-.2),d(_o+.08),B,C,n.stone,Ft,!0,!0),m.box(543.2,ao+.05,d(-.5),d(a(K)-.3),B,C,n.tread,Ft),c.addBox((543.2+ge)/2,(B+C)/2,(ge-543.2)/2,(C-B)/2,0,{top:d(a(K)-.3),bottom:d(-2),id:q("sill")}),a(K)>Ia+.3&&(m.box(542.8,543.2,d(-.5),d(a(K)-.72),B,C,n.tread,Ft),c.addBox(543,(B+C)/2,.2,(C-B)/2,0,{top:d(a(K)-.72),bottom:d(-2),id:q("sill")}));let A=[h,...G.flatMap(S=>[S.c-S.hw,S.c+S.hw]),g];for(let S=0;S<A.length;S+=2){let t=A[S],e=A[S+1];if(e-t<.6)continue;let r=(t+e)/2;m.box(ao-.22,ao,d(2),d(2.52),r-.19,r+.19,n.head,[ne,.14,0,0],!0,!0),m.box(ao-.3,ao,d(2.52),d(2.62),r-.25,r+.25,n.stone,Ft,!0,!0)}}for(let[K,h]of[[Ho,-1],[Ko,1]]){let g=[{c:544.8,hw:La,ys:d(e1),rise:F1}],G=k(8,544.8);Ka(m,n,(W,O)=>[W,O,K],[0,0,h],[0,0,-h],[1,0,0],ao,At,P,d(a(h)),()=>d(_o),g,[],n.brick,G,.45,null),Ka(m,n,(W,O)=>[W,O,K-.45*h],[0,0,-h],[0,0,h],[1,0,0],ge,At,d(a(h)),d(a(h)),()=>d(_o),g,[],n.brick,G,0,null),m.box(ao-.1,At,d(_o-.2),d(_o+.08),Math.min(K+.1*h,K-.5*h),Math.max(K+.1*h,K-.5*h),n.stone,Ft,!0,!0),O2(m,c,n,544.8,K,0,h,1.1,d(a(h)),v(544.8,K+1.4*h)+.02,1.2)}let H=k(3,q2);m.face([[Lt,P,ko],[Lt,P,Ao],[Lt,d(zo),Ao],[Lt,d(zo),ko]],[-1,0,0],n.brick,k(2,Co)),m.face([[Lo,P,ko],[Lo,P,Ao],[Lo,d(zo),Ao],[Lo,d(zo),ko]],[1,0,0],n.brick,k(3,Co)),m.face([[Lt,P,ko],[Lo,P,ko],[Lo,d(zo),ko],[Lt,d(zo),ko]],[0,0,-1],n.brick,H),m.face([[Lt,P,Ao],[Lo,P,Ao],[Lo,d(zo),Ao],[Lt,d(zo),Ao]],[0,0,1],n.brick,H);let F=[];for(let K of[Lt,Lo])for(let h of[ko,Ao]){let g=K===Lt?1:-1,G=h===ko?1:-1,W=Math.min(K-.12*g,K+.63*g),O=Math.max(K-.12*g,K+.63*g),B=Math.min(h-.12*G,h+.63*G),C=Math.max(h-.12*G,h+.63*G);F.push([W,O,B,C]),m.box(W,O,P,d(zo),B,C,n.brick,k(3),!1),m.box(W,O,d(zo+.3),d(fa+.35),B,C,n.brick,k(3),!1),m.box(W-.06,O+.06,d(fa+.35),d(fa+.5),B-.06,C+.06,n.stone,Ft,!1,!0),m.cone((W+O)/2,(B+C)/2,.62,d(fa+.5),d(fa+.72),4,n.stone,Ft,Math.PI/4)}m.box(Lt-.25,Lo+.25,d(10.75),d(10.97),ko-.25,Ao+.25,n.stone,Ft,!0,!0),m.box(Lt-.2,Lo+.2,d(4.08),d(4.45),ko-.2,Ao+.2,n.stone,Ft,!0,!0),m.box(Lt-.3,Lo+.3,d(zo),d(zo+.3),ko-.3,Ao+.3,n.stone,Ft,!0,!0),m.face([[Lt,d(zo+.31),ko],[Lo,d(zo+.31),ko],[Lo,d(zo+.31),Ao],[Lt,d(zo+.31),Ao]],[0,1,0],n.lead,[ne,.05,0,0]);for(let[K,h]of[[-1,0],[1,0],[0,-1],[0,1]]){let g=h!==0,G=K+h,W=K<0?Lt:K>0?Lo:h<0?ko:Ao,O=(g?Lt:ko)+.63,B=(g?Lo:Ao)-.63,C=Math.min(W+.12*G,W-.18*G),A=Math.max(W+.12*G,W-.18*G),S=(r,i,u,l)=>g?m.box(r,i,u,l,C,A,n.stone,Ft,!0,!0):m.box(C,A,u,l,r,i,n.stone,Ft,!0,!0);S(O,B,d(zo+.3),d(zo+.48)),S(O,B,d(fa-.2),d(fa));let t=.28,e=(B-O-9*t)/8;for(let r=0;r<9;r++)S(O+r*(t+e),O+r*(t+e)+t,d(zo+.48),d(fa-.2))}let V=Lt-.55,l0=[Lt,243.45],R=[V,244],e0=[V,246],b0=[Lt,246.55],w0=d(5.65),P0=d(10.2);for(let[K,h,g,G,W]of[[l0,R,[-1,0,-1],.78,1],[R,e0,[-1,0,0],2,3],[e0,b0,[-1,0,1],.78,1]])m.face([[K[0],w0,K[1]],[h[0],w0,h[1]],[h[0],P0,h[1]],[K[0],P0,K[1]]],g,n.stone,[R2,0,G,W],[0,G,G,0]);let A0=[[Lt,243.37],[V-.08,243.92],[V-.08,246.08],[Lt,246.63]];for(let K=0;K<3;K++){let h=A0[K],g=A0[K+1];m.face([[h[0],P0,h[1]],[g[0],P0,g[1]],[g[0],d(10.55),g[1]],[h[0],d(10.55),h[1]]],[h[1]-g[1],0,g[0]-h[0]],n.stone,Ft)}m.face(A0.map(([K,h])=>[K,d(10.55),h]),[0,1,0],n.stone,Ft),m.face(A0.map(([K,h])=>[K,P0,h]),[0,-1,0],n.stone,Ft);let p0=d(4.65);m.face([[R[0],w0,R[1]],[e0[0],w0,e0[1]],[Lt,p0,245.7],[Lt,p0,244.3]],[-1,-1,0],n.stone,Ft),m.face([[l0[0],w0,l0[1]],[R[0],w0,R[1]],[Lt,p0,244.3]],[-1,-1,-1],n.stone,Ft),m.face([[e0[0],w0,e0[1]],[b0[0],w0,b0[1]],[Lt,p0,245.7]],[-1,-1,1],n.stone,Ft);let S0=Lt-.12,L0=d(4.4),V0=1.6;Ka(m,n,(K,h)=>[S0,h,K],[-1,0,0],[1,0,0],[0,0,1],Co-V0,Co+V0,d(t1),d(t1),()=>L0,[{c:Co,hw:1.05,ys:d(2.5),rise:1.2}],[],n.stone,Ft,.12,null);for(let K of[-1,1])m.face([[S0,d(t1),Co+V0*K],[Lt,d(t1),Co+V0*K],[Lt,L0,Co+V0*K],[S0,L0,Co+V0*K]],[0,0,K],n.stone,Ft);m.face([[S0,L0,Co-V0],[Lt,L0,Co-V0],[Lt,L0,Co+V0],[S0,L0,Co+V0]],[0,1,0],n.stone,Ft);for(let K of[-1,1]){let h=Co+2.3*K,g=Lt-.3,G=d(2.7);m.box(Lt-.32,Lt,G+.5,G+.56,h-.03,h+.03,n.dark,Ra),m.box(g-.12,g+.12,G,G+.42,h-.12,h+.12,n.lamp,[ne,0,0,1.8],!0,!0),m.cone(g,h,.2,G+.42,G+.62,4,n.dark,Ra,Math.PI/4)}let B0=242.55,O0=247.45,Z0=[[540.4,541.1,t1],[539.675,540.4,.6],[538.95,539.675,.45],[538.225,538.95,.3],[537.5,538.225,.15]];for(let[K,h,g]of Z0)m.box(K,h,d(-.5),d(g),B0,O0,n.tread,Ft),c.addBox((K+h)/2,Co,(h-K)/2,(O0-B0)/2,0,{top:d(g),bottom:d(g)-2,id:q("steps")});for(let[K,h]of[[B0-.45,B0],[O0,O0+.45]])for(let[g,G,W]of[[537.3,539,.5],[539,541.1,1.1]])m.box(g,G,d(-.5),d(W),K,h,n.stone,Ft),c.addBox((g+G)/2,(K+h)/2,(G-g)/2,(h-K)/2,0,{top:d(W),bottom:d(-2),id:q("cheek"),walkable:!1});let bt=533.4,pt=245,E0=5,$0=24,tt=[0,1.25,2.5,3.75,E0],I0=(K,h)=>{let g=h/$0*Math.PI*2,G=bt+Math.cos(g)*K,W=pt+Math.sin(g)*K;return[G,v(G,W)+.08,W]},n0=[I2,E0,bt,pt];for(let K=0;K<tt.length-1;K++)for(let h=0;h<$0;h++){if(K===0){m.face([I0(0,0),I0(tt[1],h),I0(tt[1],h+1)],[0,1,0],n.pave,n0);continue}m.face([I0(tt[K],h),I0(tt[K+1],h),I0(tt[K+1],h+1)],[0,1,0],n.pave,n0),m.face([I0(tt[K],h),I0(tt[K+1],h+1),I0(tt[K],h+1)],[0,1,0],n.pave,n0)}for(let K of[233.4,256.6]){let g=v(540.8,K);U2(m,540.8,g,K,n,3.6),c.addCircle(540.8,K,.2,{top:g+4.3,bottom:g-1,id:q("lamp"),walkable:!1},8)}let h0=[];for(let K=0;K<T.ring.length;K+=2)h0.push([T.ring[K],T.ring[K+1]]);let C0=0;for(let K=0;K<h0.length;K++){let h=h0[K],g=h0[(K+1)%h0.length];C0+=h[0]*g[1]-g[0]*h[1]}C0<0&&h0.reverse();let d0=k(6,0,Oo);for(let K=0;K<h0.length;K++){let h=h0[K],g=h0[(K+1)%h0.length];if((h[0]+g[0])/2<To+.5)continue;let G=Math.hypot(g[0]-h[0],g[1]-h[1])||1,W=(g[1]-h[1])/G,O=(h[0]-g[0])/G;m.face([[h[0],P,h[1]],[g[0],P,g[1]],[g[0],d(Oo+.4),g[1]],[h[0],d(Oo+.4),h[1]]],[W,0,O],n.brick,d0);let B=(C,A,S)=>[C[0]+W*A,S,C[1]+O*A];m.face([B(h,.1,d(Oo+.55)),B(g,.1,d(Oo+.55)),B(g,-.35,d(Oo+.55)),B(h,-.35,d(Oo+.55))],[0,1,0],n.stone,Ft),m.face([B(h,.1,d(Oo+.36)),B(g,.1,d(Oo+.36)),B(g,.1,d(Oo+.55)),B(h,.1,d(Oo+.55))],[W,0,O],n.stone,Ft)}let z0=h0.filter(([K,h])=>K>To-.1&&h>Ho+.5&&h<Ko-.5);m.flat(z0,d(Oo),1,n.lead,[ne,.06,0,0],j),m.box(562.5,568.5,d(Oo),d(Oo+1.7),226,232.5,n.plant,[ne,.05,0,0]),m.box(560.5,565.5,d(Oo),d(Oo+1.2),244,250,n.plant,[ne,.05,0,0]);{let g=v(573.2,253.8);m.face([[572.4-.03,g,253.8-.65],[572.4-.03,g,253.8+.65],[572.4-.03,g+2.4,253.8+.65],[572.4-.03,g+2.4,253.8-.65]].map(([A,S,t])=>[A+.06,S,t]),[1,0,0],n.door,[ne,0,0,.5]);let G=g+3.05,W=g+2.6,O=572.4+1.25,B=253.8-1.5,C=253.8+1.5;m.face([[572.4,G,B],[572.4,G,C],[O,W,C],[O,W,B]],[.4,1,0],n.navy,[ne,.04,0,0]),m.face([[O,W,B],[O,W,C],[O,W-.32,C],[O,W-.32,B]],[1,0,0],n.navy,[ne,.04,0,0]);for(let A of[B,C])m.face([[572.4,G,A],[O,W,A],[O,W-.32,A]],[0,0,A-253.8],n.navy,[ne,.04,0,0])}let K0=K=>({value:w.look.linV(K)}),Y0=w.look.litMaterial({vertexColors:!0,side:j.DoubleSide,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:j2,fragmentMain:V2,uniforms:{uY0:{value:p},uMortar:K0("#D6C8B2"),uHeader:K0("#6B4A42"),uStone:K0("#D5CAB2"),uGlass:K0("#3A434B"),uFrame:K0("#E9E6DC"),uDoor:K0("#2B2622"),uScreen:K0("#2C2F33"),uSlateP:K0("#857A88"),uSlateG:K0("#7D867F"),uSB:K0("#1F3FA8"),uSR:K0("#B3202A"),uSE:K0("#1E7A3C"),uSG:K0("#E0A52A"),uSP:K0("#5B2E86"),uClear:K0("#E8E8E0")}}),rt=new j.Group,U0=new j.Mesh(m.build(j),Y0);U0.matrixAutoUpdate=!1,U0.name="brittain",rt.add(U0),w.castShadow(rt),c.addPolygon(new Float32Array([At,Ho,To,Ho,To,Ko,At,Ko]),{top:d(No),bottom:P-2,id:q("hall")}),c.addBox((Lt+Lo)/2,Co,(Lo-Lt)/2+.12,(Ao-ko)/2+.12,0,{top:d(zo+.3),bottom:P-2,id:q("tower")}),c.addPolygon(new Float32Array(z0.flat()),{top:d(Oo),bottom:P-2,id:q("wing")});for(let[K,[h,g,G]]of z.entries()){let W=(h+g)/2,O=(g-h)/2;c.addBox((ao+At)/2,W,(At-ao)/2,O,0,{top:d(a(K?1:-1)),bottom:P-2,id:q("arcade_floor")}),c.addBox((ao+ge)/2,W,(ge-ao)/2,O,0,{top:d(_o),bottom:f(K?1:-1),id:q("arcade")}),c.addBox((ao+At)/2,W,(At-ao)/2,O,0,{top:d(_o),bottom:d(Na),id:q("arcade_roof")});let B=[h,...G.flatMap(C=>[C.c-C.hw,C.c+C.hw]),g];for(let C=0;C<B.length;C+=2)c.addBox((ao+ge)/2,(B[C]+B[C+1])/2,(ge-ao)/2,(B[C+1]-B[C])/2,0,{top:d(_o),bottom:P-2,id:q("arcade")})}for(let[K,h]of[[Ho,-1],[Ko,1]]){let g=K-.225*h;for(let[G,W]of[[ao,544.8-La],[544.8+La,At]])c.addBox((G+W)/2,g,(W-G)/2,.225,0,{top:d(_o),bottom:P-2,id:q("arcade")});c.addBox(544.8,g,La,.225,0,{top:d(_o),bottom:f(h),id:q("arcade")})}let t0=[];for(let K=0;K<16;K++){let h=K/16*Math.PI*2;t0.push(bt+Math.cos(h)*(E0+.4),pt+Math.sin(h)*(E0+.4))}return w.treeless.push(new Float32Array([540.2,220.2,546.3,220.2,546.3,269.4,540.2,269.4]),new Float32Array([536.8,242.3,541.3,242.3,541.3,247.7,536.8,247.7]),new Float32Array(t0),new Float32Array([512.5,223,526,226.5,534.5,238,529,241,520,233.5,511.5,230.5])),w.anchors.brittain={pos:new j.Vector3(540,d(.6),Co),name:"Brittain"},rt}function _2(w,j,T,v,s){let c=(v*v-j*j)/(2*j),q=j+c,p=Math.atan2(v,-c),P=[];for(let d=0;d<=s;d++){let o=Math.PI+(p-Math.PI)*d/s;P.push([w+c+q*Math.cos(o),T+q*Math.sin(o)])}for(let d=s-1;d>=0;d--)P.push([2*w-P[d][0],P[d][1]]);return P[s][0]=w,P}function Ka(w,j,T,v,s,c,q,p,P,d,o,a,f,n,m,k,y){let x=a.map(H=>_2(H.c,H.hw,H.ys,H.rise,6)),M=[...new Set([q,p,...f,...x.flatMap(H=>H.map(F=>F[0]))])].filter(H=>H>=q-1e-6&&H<=p+1e-6).sort((H,F)=>H-F),I=(H,F)=>{let V=H[0];for(let l0 of H)Math.abs(l0[0]-F)<Math.abs(V[0]-F)&&(V=l0);return V[1]};d-P>.001&&w.face([T(q,P),T(p,P),T(p,d),T(q,d)],v,n,m);for(let H=0;H<M.length-1;H++){let F=M[H],V=M[H+1];if(V-F<1e-4)continue;let l0=(F+V)/2,R=a.findIndex(w0=>Math.abs(l0-w0.c)<w0.hw),e0=R<0?d:I(x[R],F),b0=R<0?d:I(x[R],V);w.face([T(F,e0),T(V,b0),T(V,o(V)),T(F,o(F))],v,n,m)}if(k<=0)return;let L=H=>[H[0]+s[0]*k,H[1]+s[1]*k,H[2]+s[2]*k],z=(H,F)=>[c[0]*H,F,c[2]*H];a.forEach((H,F)=>{let V=x[F];for(let[l0,R]of[[H.c-H.hw,1],[H.c+H.hw,-1]]){let e0=T(l0,d),b0=T(l0,H.ys);w.face([e0,b0,L(b0),L(e0)],z(R,0),j.stone,Ft)}for(let l0=0;l0<V.length-1;l0++){let R=T(V[l0][0],V[l0][1]),e0=T(V[l0+1][0],V[l0+1][1]);w.face([R,e0,L(e0),L(R)],z(H.c-(V[l0][0]+V[l0+1][0])/2,H.ys-(V[l0][1]+V[l0+1][1])/2),j.stone,Ft)}y&&w.face([T(H.c-H.hw,d),...V.map(([l0,R])=>T(l0,R)),T(H.c+H.hw,d)].map(L),v,n,y)})}function O2(w,j,T,v,s,c,q,p,P,d,o){let a=Math.max(2,Math.round((P-d)/.17)),f=(P-d)/a,n=o/(a-1),m=Math.abs(c)*n/2+Math.abs(q)*p/2,k=Math.abs(q)*n/2+Math.abs(c)*p/2;for(let y=1;y<a;y++){let x=P-y*f,M=v+c*(y-.5)*n,I=s+q*(y-.5)*n;w.box(M-m,M+m,d-.6,x,I-k,I+k,T.tread,Ft),j.addBox(M,I,m,k,0,{top:x,bottom:x-2,id:"brittain:steps"})}}function U2(w,j,T,v,s,c){w.box(j-.15,j+.15,T-.2,T+.3,v-.15,v+.15,s.dark,Ra),w.cyl(j,v,.055,T+.3,T+c,6,s.dark,Ra),w.box(j-.18,j+.18,T+c-.04,T+c+.03,v-.18,v+.18,s.dark,Ra,!0,!0),w.box(j-.13,j+.13,T+c+.03,T+c+.48,v-.13,v+.13,s.lamp,[ne,0,0,2.2],!1),w.cone(j,v,.24,T+c+.48,T+c+.74,4,s.dark,Ra,Math.PI/4)}function Y2(){let w=[],j=[],T=[],v=[],s=[],c=0,q={face(p,P,d,o,a){let f=0,n=0,m=0;for(let M=0;M<p.length;M++){let I=p[M],L=p[(M+1)%p.length];f+=(I[1]-L[1])*(I[2]+L[2]),n+=(I[2]-L[2])*(I[0]+L[0]),m+=(I[0]-L[0])*(I[1]+L[1])}let k=f*P[0]+n*P[1]+m*P[2]<0,y=(k?-1:1)/(Math.hypot(f,n,m)||1),x=c;for(let M=0;M<p.length;M++){let I=p[M];w.push(I[0],I[1],I[2]),j.push(f*y,n*y,m*y),T.push(d.r,d.g,d.b),v.push(o[0],a?a[M]:o[1],o[2],o[3]),c++}for(let M=1;M<p.length-1;M++)k?s.push(x,x+M+1,x+M):s.push(x,x+M,x+M+1)},box(p,P,d,o,a,f,n,m,k=!0,y=!1){q.face([[p,d,a],[p,d,f],[p,o,f],[p,o,a]],[-1,0,0],n,m),q.face([[P,d,a],[P,d,f],[P,o,f],[P,o,a]],[1,0,0],n,m),q.face([[p,d,a],[P,d,a],[P,o,a],[p,o,a]],[0,0,-1],n,m),q.face([[p,d,f],[P,d,f],[P,o,f],[p,o,f]],[0,0,1],n,m),k&&q.face([[p,o,a],[P,o,a],[P,o,f],[p,o,f]],[0,1,0],n,m),y&&q.face([[p,d,a],[P,d,a],[P,d,f],[p,d,f]],[0,-1,0],n,m)},cyl(p,P,d,o,a,f,n,m){for(let k=0;k<f;k++){let y=k/f*Math.PI*2,x=(k+1)/f*Math.PI*2,M=[p+Math.cos(y)*d,P+Math.sin(y)*d],I=[p+Math.cos(x)*d,P+Math.sin(x)*d];q.face([[M[0],o,M[1]],[I[0],o,I[1]],[I[0],a,I[1]],[M[0],a,M[1]]],[(M[0]+I[0])/2-p,0,(M[1]+I[1])/2-P],n,m)}},cone(p,P,d,o,a,f,n,m,k=0){for(let y=0;y<f;y++){let x=k+y/f*Math.PI*2,M=k+(y+1)/f*Math.PI*2,I=(x+M)/2;q.face([[p+Math.cos(x)*d,o,P+Math.sin(x)*d],[p+Math.cos(M)*d,o,P+Math.sin(M)*d],[p,a,P]],[Math.cos(I),d/(a-o),Math.sin(I)],n,m)}},flat(p,P,d,o,a,f){let n=f.ShapeUtils.triangulateShape(p.map(([m,k])=>new f.Vector2(m,k)),[]);for(let m of n)q.face(m.map(k=>[p[k][0],P,p[k][1]]),[0,d,0],o,a)},build(p){let P=new p.BufferGeometry;return P.setAttribute("position",new p.Float32BufferAttribute(w,3)),P.setAttribute("normal",new p.Float32BufferAttribute(j,3)),P.setAttribute("color",new p.Float32BufferAttribute(T,3)),P.setAttribute("aK",new p.Float32BufferAttribute(v,4)),P.setIndex(c>65535?new p.Uint32BufferAttribute(s,1):new p.Uint16BufferAttribute(s,1)),P.computeBoundingSphere(),P}};return q}var j2=`
varying vec4 vK;
uniform float uY0;
uniform vec3 uMortar, uHeader, uStone, uGlass, uFrame, uDoor, uScreen, uSlateP, uSlateG;
uniform vec3 uSB, uSR, uSE, uSG, uSP, uClear;
const vec3 WARM = vec3(1.0, 0.72, 0.42);
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
float cover(float d, float aa) { return clamp(0.5 - d / aa, 0.0, 1.0); }
// Pointed two-centred arch opening: signed distance (negative inside). x from the centre line, half span hw,
// springing ys, rise r; straight jambs below the springing.
float archD(float x, float y, float hw, float ys, float r) {
  float c = (r * r - hw * hw) / (2.0 * hw);
  return y < ys ? abs(x) - hw : length(vec2(abs(x) + c, y - ys)) - (hw + c);
}
float boxD(float x, float y, float hw, float y0, float y1) { return max(abs(x) - hw, max(y0 - y, y - y1)); }
// Red brick in running bond, about one dark flashed header in three; fades to its average with distance.
vec3 brick(vec2 q, vec3 base, float au, float ay) {
  float c = q.y / 0.0677, row = floor(c);
  float bu = q.x / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  vec3 br = base * (0.9 + 0.16 * vnoise(q * 0.35));
  float hb = hash2(vec2(floor(bu), row));
  vec3 brD = mix(br * (0.84 + 0.3 * fract(hb * 13.1)), uHeader * (0.85 + 0.3 * fract(hb * 7.3)), step(0.68, hb));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.006, ay), thin(gridD(bu, 1.0) * 0.203, 0.006, au));
  brD = mix(brD, mix(br, uMortar, 0.3), step(0.62, hb) * step(hb, 0.66));
  return mix(mix(mix(br, uHeader, 0.32), uMortar, 0.2), mix(brD, uMortar, joint), fineB);
}
// Tower upper stages on a face centred at x = 0: string course, paired small windows (lit at night), quatrefoil
// panels and twin louvred lancets with stone surrounds and tracery heads.
void towerUpper(float x, float y, float au, float ay, vec3 stn, inout vec3 albedo, inout vec3 emissive) {
  float aa = max(au, ay), lx = abs(x) - 0.8;
  albedo = mix(albedo, stn, inside(y, 10.72, 11.0, ay));
  float dl = max(archD(lx, y, 0.35, 17.65, 0.8), 13.4 - y), inL = cover(dl, aa);
  albedo = mix(albedo, stn, cover(dl - 0.26, aa) * (1.0 - inL));
  float tr = max(thin(abs(y - 17.25), 0.05, ay), thin(abs(length(vec2(lx, y - 17.85)) - 0.2), 0.04, aa));
  vec3 scr = uScreen * (0.8 + 0.35 * thin(gridD(y, 0.18), 0.03, ay));
  albedo = mix(albedo, mix(scr, stn, tr), inL);
  vec2 qp = vec2(lx, y - 12.8);
  float qm = cover(boxD(lx, y, 0.34, 12.46, 13.14), aa);
  float qf = min(min(length(qp - vec2(0.1, 0.0)), length(qp + vec2(0.1, 0.0))), min(length(qp - vec2(0.0, 0.1)), length(qp + vec2(0.0, 0.1)))) - 0.1;
  albedo = mix(albedo, mix(stn, stn * 0.4, cover(qf, aa)), qm);
  float sd = boxD(lx, y, 0.28, 11.1, 12.2), sm = cover(sd, aa);
  albedo = mix(albedo, stn, cover(sd - 0.12, aa) * (1.0 - sm));
  float bar = max(thin(abs(lx), 0.025, au), thin(abs(y - 11.65), 0.025, ay));
  albedo = mix(albedo, mix(uGlass + uHorizon * 0.05, uFrame, bar), sm);
  emissive += WARM * 0.5 * sm * (1.0 - bar) * uNight;
}
`,Ro=w=>w.toFixed(3),V2=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float y = P.y - uY0;
float ay = max(fwidth(P.y), 1e-4);
float u = abs(n.x) > abs(n.z) ? P.z : P.x;
float au = max(fwidth(u), 1e-4);
float aa = max(au, ay);
vec3 base = vColor;
vec3 stn = uStone * (0.92 + 0.13 * vnoise(vec2(u, P.y) * 2.3));
if (kind < 0.5) {
  float m = vK.y >= 0.0 ? vnoise(P.xz * 3.1 + P.y * 2.3) : hash2(floor(P.xz * 24.0 + P.y * 11.0));
  albedo = base * (1.0 + abs(vK.y) * (2.0 * m - 1.0));
  if (vK.w > 0.0) {
    albedo *= 1.0 - 0.5 * uNight * (1.0 - vK.z);
    emissive += mix(WARM, base, vK.z) * vK.w * uNight;
  }
} else if (kind < 1.5) {
  float lay = floor(vK.w + 0.5);
  albedo = brick(vec2(u, P.y), base, au, ay);
  if (lay == 1.0) {
    // ---------------- hall west front: three-light windows with tracery heads; the arcade's back wall below
    float dz = abs(u - 245.0) - 5.0;
    float bi = clamp(floor(dz / 4.67 + 0.5), 0.0, 3.0), x = dz - bi * 4.67;
    if (y < ${Ro(Na+.15)}) {
      albedo *= 0.62;
      float dd = max(archD(abs(x) - 0.8, y, 0.42, 2.2, 0.5), 0.6 - y), dm = cover(dd, aa);
      albedo = mix(albedo, stn * 0.6, cover(dd - 0.12, aa) * (1.0 - dm));
      float gl = dm * inside(y, 1.0, 2.5, ay) * inside(abs(abs(x) - 0.8), -1.0, 0.3, au);
      albedo = mix(albedo, mix(uDoor, uGlass * 0.8, gl), dm);
      emissive += WARM * 0.45 * gl * uNight;
    } else {
      float d = boxD(x, y, 1.0, ${Ro(Jo)}, ${Ro(Uo)}), m = cover(d, aa);
      albedo = mix(albedo, stn, cover(d - 0.17, aa) * (1.0 - m));
      float lx = mod(x + 1.0, 0.66667) - 0.33333;
      float tr = max(thin(abs(abs(x) - 0.33333), 0.05, au), thin(abs(y - ${Ro(Uo-.75)}), 0.05, ay));
      tr = max(tr, step(${Ro(Uo-.75)}, y) * (1.0 - cover(archD(lx, y, 0.26, ${Ro(Uo-.5)}, 0.42), aa)));
      float sash = max(thin(gridD(lx + 0.33333, 0.22222), 0.018, au), thin(gridD(y - ${Ro(Jo)}, 0.32), 0.018, ay)) * step(y, ${Ro(Uo-.75)});
      vec3 g = uGlass * (0.85 + 0.3 * clamp((y - ${Ro(Jo)}) / ${Ro(Uo-Jo)}, 0.0, 1.0)) + uHorizon * 0.06;
      g = mix(g, uFrame, sash * 0.85);
      albedo = mix(albedo, mix(g, stn, tr), m);
      float glow = m * (1.0 - tr) * (1.0 - 0.7 * sash);
      emissive += WARM * (0.4 + 0.3 * smoothstep(${Ro(Jo+1)}, ${Ro(Uo)}, y)) * glow * uNight;
    }
  } else if (lay == 2.0 || lay == 3.0) {
    // ---------------- tower: stone base course; the west face carries the entrance, carved panel and jamb stones
    float x = u - vK.y, ax = abs(x);
    albedo = mix(albedo, stn, 1.0 - inside(y, 0.95, 1e5, ay));
    if (lay == 2.0) {
      float dd = max(archD(x, y, 1.05, 2.5, 1.2), 0.75 - y), dm = cover(dd, aa);
      albedo = mix(albedo, stn, cover(dd - 0.3, aa) * (1.0 - dm));
      float leaf = max(thin(abs(x), 0.05, au), thin(abs(y - 2.5), 0.05, ay));
      float pane = clamp(inside(ax, 0.16, 1.0, au) * inside(y, 1.05, 2.35, ay) + step(2.55, y), 0.0, 1.0) * (1.0 - leaf);
      albedo = mix(albedo, mix(uDoor, uGlass * 0.8 + uHorizon * 0.04, pane), dm);
      emissive += WARM * 0.65 * pane * dm * uNight;
    }
    towerUpper(x, y, au, ay, stn, albedo, emissive);
  } else if (lay == 4.0) {
    // ---------------- the great south window: seven lancets of figures in deep colour under a clear tracery head
    float x = u - vK.y;
    float d = max(archD(x, y, 3.2, 9.75, 4.6), 3.75 - y), m = cover(d, aa);
    albedo = mix(albedo, stn, cover(d - 0.32, aa) * (1.0 - m));
    albedo = mix(albedo, stn, thin(abs(d - 0.62), 0.07, aa) * step(9.3, y));
    if (m > 0.0) {
      float lw = 6.4 / 7.0, xs = x + 3.2;
      float li = clamp(floor(xs / lw), 0.0, 6.0), lx = xs - (li + 0.5) * lw;
      float lys = (li > 1.5 && li < 4.5) ? 10.75 : 9.35;
      float lm = cover(max(archD(lx, y, 0.5 * lw - 0.07, lys, 0.75), 3.85 - y), aa);
      float headZ = step(lys, y) * (1.0 - lm);
      float ring = min(min(abs(length(vec2(x, y - 12.55)) - 0.95), abs(length(vec2(abs(x) - 1.75, y - 11.7)) - 0.62)), abs(length(vec2(abs(x) - 0.95, y - 13.3)) - 0.35));
      float web = clamp((1.0 - lm) * (1.0 - headZ) + headZ * thin(ring, 0.06, aa), 0.0, 1.0);
      float lead = max(thin(gridD(lx + 0.3, 0.3), 0.012, au), thin(gridD(y, 0.34), 0.012, ay));
      float hs = hash2(vec2(li * 3.0 + floor((lx + 0.5) / 0.3), floor(y / 0.34)));
      float k = mod(li * 2.0 + floor(y / 2.6), 4.0);
      vec3 robe = k < 0.5 ? uSR : k < 1.5 ? uSE : k < 2.5 ? uSP : uSG;
      float fig = inside(abs(lx), -1.0, 0.16 + 0.05 * step(6.6, y), au) * max(inside(y, 6.6, lys - 0.3, ay), inside(y, 4.05, 5.5, ay));
      float headC = max(cover(length(vec2(lx, y - (lys - 0.5))) - 0.13, aa), cover(length(vec2(lx, y - 5.68)) - 0.1, aa));
      vec3 sg = mix(uSB * (0.75 + 0.5 * hs), robe * (0.8 + 0.4 * hs), fig);
      sg = mix(sg, mix(uSG, uSR, step(0.5, fract(li * 0.5))), inside(y, 5.85, 6.45, ay) * 0.85);
      sg = mix(sg, uSG * 0.9, headC);
      sg *= 1.0 - 0.8 * lead;
      vec3 clr = uClear * (0.9 + 0.1 * hs) * (1.0 - 0.6 * lead);
      vec3 gl = mix(sg, clr * 0.6, headZ);
      float glassM = 1.0 - web;
      albedo = mix(albedo, mix(stn, gl * 0.14 + uGlass * 0.6 + uHorizon * 0.05, glassM), m);
      emissive += mix(sg * 1.35, clr * vec3(1.0, 0.86, 0.62) * 0.75, headZ) * glassM * m * uNight;
    }
  } else if (lay == 5.0) {
    // ---------------- north gable: a twin lancet of clear glass
    float x = u - vK.y, lx = abs(x) - 1.25;
    float d = max(archD(lx, y, 0.95, 10.6, 1.6), 4.75 - y), m = cover(d, aa);
    albedo = mix(albedo, stn, cover(d - 0.22, aa) * (1.0 - m));
    albedo = mix(albedo, stn, thin(abs(d - 0.45), 0.06, aa) * step(10.2, y));
    float bars = max(thin(abs(lx), 0.05, au), thin(gridD(y - 4.75, 1.6), 0.05, ay));
    float lead = max(thin(gridD(lx, 0.24), 0.01, au), thin(gridD(y, 0.3), 0.01, ay));
    vec3 g = uGlass * (0.85 + 0.25 * hash2(vec2(floor(lx / 0.24), floor(y / 0.3)))) + uHorizon * 0.06;
    albedo = mix(albedo, mix(g * (1.0 - 0.3 * lead), stn, bars), m);
    emissive += WARM * 0.5 * (1.0 - bars) * m * uNight;
  } else if (lay == 6.0) {
    // ---------------- kitchen and Rec wing: tall white-framed multi-pane windows under the parapet
    float top = vK.z;
    float cell = floor(u / 3.4), x = u - (cell + 0.5) * 3.4;
    float d = boxD(x, y, 0.78, top - 4.6, top - 1.2), m = cover(d, aa);
    albedo = mix(albedo, stn, inside(abs(x), -1.0, 0.9, au) * inside(y, top - 4.78, top - 4.6, ay));
    albedo = mix(albedo, stn, inside(y, top + 0.2, 1e5, ay));
    float fr = 1.0 - cover(d + 0.07, aa);
    float sash = max(thin(gridD(x + 0.78, 0.39), 0.02, au), thin(gridD(y - top, 0.425), 0.02, ay));
    float lit = step(hash2b(vec2(cell, floor(n.x * 3.0 + n.z * 7.0) + 11.0)), 0.6);
    vec3 g = uGlass * (0.85 + 0.2 * hash2(vec2(cell, 3.0))) + uHorizon * 0.05;
    albedo = mix(albedo, mix(g, uFrame, max(fr, sash)), m);
    emissive += WARM * 0.5 * lit * m * (1.0 - max(fr, sash)) * uNight;
  } else if (lay >= 7.0) {
    // ---------------- arcade: stone jambs and voussoirs round the pointed arches, a stone plinth
    float x = u - vK.y;
    if (lay < 7.5) { float dz = abs(u - 245.0) - 5.0; float bi = clamp(floor(dz / 4.67 + 0.5), 0.0, 3.0); x = abs(dz - bi * 4.67) - 0.8; }
    float d = archD(x, y, ${Ro(La)}, ${Ro(e1)}, ${Ro(F1)});
    albedo = mix(albedo, stn, cover(d - 0.2, aa) * step(${Ro(Ia)}, y));
    albedo = mix(albedo, stn, inside(y, ${Ro(Ia-.14)}, ${Ro(Ia+.02)}, ay));
    if (dot(n, vec3(1.0, 0.0, 0.0)) > 0.5 || (lay > 7.5 && abs(P.z - 244.8) < 22.5)) albedo *= 0.65;
  }
} else if (kind < 2.5) {
  // ---------------- limestone: ashlar courses on walls, flags on treads and floors
  vec2 q = abs(n.y) > 0.7 ? P.xz : vec2(u, P.y);
  float cr = q.y / 0.42, r = floor(cr);
  float su = q.x / 0.84 + 0.5 * mod(r, 2.0);
  float fineS = clamp(0.3 / max(fwidth(cr), 1e-4) - 0.2, 0.0, 1.0);
  vec3 st = base * (0.92 + 0.12 * hash2(vec2(floor(su), r)));
  float j = max(thin(gridD(cr, 1.0) * 0.42, 0.005, max(fwidth(q.y), 1e-4)), thin(gridD(su, 1.0) * 0.84, 0.005, max(fwidth(q.x), 1e-4)));
  albedo = mix(base * (0.96 + 0.08 * vnoise(q * 1.3)), mix(st, st * 0.8, j), fineS);
} else if (kind < 3.5) {
  // ---------------- variegated slate: 0.16 m courses of staggered 0.3 m slates, purple and green-grey strays
  float cr = P.y / 0.16, r = floor(cr);
  float su = u / 0.3 + 0.5 * mod(r, 2.0);
  float h = hash2(vec2(floor(su), r)), h2 = hash2(vec2(floor(su) + 17.0, r + 5.0));
  vec3 sl = base * (0.8 + 0.34 * h);
  sl = mix(sl, uSlateP * (0.85 + 0.3 * h2), step(0.78, h2));
  sl = mix(sl, uSlateG * (0.85 + 0.3 * h), step(0.9, h) * (1.0 - step(0.78, h2)));
  float fineR = clamp(0.25 / max(fwidth(cr), 1e-4) - 0.2, 0.0, 1.0);
  sl *= 1.0 - 0.3 * thin(gridD(cr, 1.0) * 0.16, 0.012, ay) - 0.15 * thin(gridD(su, 1.0) * 0.3, 0.01, au);
  vec3 avg = mix(base, mix(uSlateP, uSlateG, 0.4), 0.18) * (0.9 + 0.2 * vnoise(vec2(u, P.y) * 0.8));
  albedo = mix(avg, sl, fineR);
} else if (kind < 4.5) {
  // ---------------- oriel lights: stone mullions and transom, leaded panes, warm at night
  float uu = vK.y, W = vK.z, lw = W / vK.w, aU = max(fwidth(uu), 1e-4);
  float st = max(thin(gridD(uu, lw), 0.1, aU), 1.0 - inside(y, 6.5, 9.55, ay));
  st = max(st, thin(abs(y - 8.3), 0.08, ay));
  float lead = max(thin(gridD(uu, lw / 3.0), 0.01, aU), thin(gridD(y, 0.26), 0.01, ay));
  vec3 g = uGlass * (0.8 + 0.3 * hash2(vec2(floor(uu / lw) + W, floor(y / 2.0)))) + uHorizon * 0.07;
  g = mix(g, uDoor, lead * 0.5);
  albedo = mix(g, stn, st);
  float sunk = max(inside(y, 5.85, 6.3, ay), inside(y, 9.75, 10.05, ay)) * (1.0 - thin(gridD(uu, lw), 0.07, aU));
  albedo *= 1.0 - 0.22 * sunk;
  emissive += WARM * 0.55 * (1.0 - st) * (1.0 - 0.6 * lead) * uNight;
} else {
  // ---------------- concrete forecourt slabs inside a granite kerb ring
  vec2 q = P.xz;
  float rr = length(q - vK.zw);
  float j = max(thin(gridD(q.x, 1.2), 0.012, max(fwidth(q.x), 1e-4)), thin(gridD(q.y, 1.2), 0.012, max(fwidth(q.y), 1e-4)));
  albedo = base * (0.94 + 0.1 * vnoise(q * 0.9) + 0.05 * hash2(floor(q / 1.2))) * (1.0 - 0.25 * j);
  albedo = mix(albedo, uStone * 0.78, inside(rr, vK.y - 0.25, 1e5, 0.03));
}
`;export{Hn as bobby_dodd,Es as brittain,Wn as ece,ys as frat_row,Sn as klaus,Bs as nav,xn as stamps_field,cs as taco_bell,$n as tech_square,ls as tsrb_centergy};
