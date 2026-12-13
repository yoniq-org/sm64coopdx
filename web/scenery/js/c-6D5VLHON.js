import{Ga as pn,oa as ve,qa as So}from"./c-KX4LYW6S.js";import{b as Vt}from"./c-JPQCGHAY.js";var Ae={};Vt(Ae,{build:()=>yn,meta:()=>vn});var vn={key:"academy_of_medicine",name:"Academy of Medicine",osmIds:["w42725820"],anchor:[984,-410],facts:["Built 1941 for Atlanta's physicians; Shutze, architect","Six Tuscan columns, a caduceus in the pediment","Rotunda chandelier from Gone with the Wind","Given to Georgia Tech in 2008; now an events venue"]},bn=-85.675*Math.PI/180,be=983.61,xe=-409.44,Ct=0,xn=1,gn=2,wn=3,ge=4,zo=5,$t=6,we=7,ye=[-5.75,-3.45,-1.15,1.15,3.45,5.75],Jt=-15,wt=6.6,ct=-15.6,Xt=-12.1,_t=3.6,fo=-10,yo=-2.8;async function yn(m){let{THREE:g}=m,r=A=>{let D=m.look.lin(A);return[D.r,D.g,D.b]},L={st:r("#E4DAC2"),trim:r("#EEE8D8"),base:r("#D3C8AE"),white:r("#F1EEE6"),floor:r("#D7D0C0"),flat:r("#8F8E88"),w:[1,1,1],iron:r("#26282A"),hedge:r("#3E5A2C"),shrub:r("#47652F"),brick:r("#9C5B45")},W=-bn,a0=Math.cos(W),t0=Math.sin(W),d0=(A,D)=>[be+A*a0+D*t0,xe-A*t0+D*a0],E=(A,D)=>{let[F,e0]=d0(A,D);return m.heightAt(F,e0)},l=(A,D)=>{let F=1/0,e0=Math.max(1,Math.ceil(Math.hypot(D[0]-A[0],D[1]-A[1])));for(let f0=0;f0<=e0;f0++)F=Math.min(F,E(A[0]+(D[0]-A[0])*f0/e0,A[1]+(D[1]-A[1])*f0/e0));return F-.3},p=E(0,-18.6),s0=-1/0;for(let A=-20;A<=20;A+=2)for(let D=-15;D<=19;D+=2)s0=Math.max(s0,E(A,D));let _=Math.max(5,Math.round(1.45/.18)),G=Math.max(p+_*.18,s0+.5),Q=(G-p)/_,o0=G+5.55,A0=G+12,x=So(),c0=(A,D,F,e0,f0=0,u0)=>x.quad(A,D,F,e0,f0,u0),l0=(A,D)=>{let[F,e0,f0]=[A[0],A[1],A[3]],u0=[e0[0]-F[0],e0[1]-F[1],e0[2]-F[2]],g0=[f0[0]-F[0],f0[1]-F[1],f0[2]-F[2]],N0=[u0[1]*g0[2]-u0[2]*g0[1],u0[2]*g0[0]-u0[0]*g0[2],u0[0]*g0[1]-u0[1]*g0[0]],K=Math.hypot(N0[0],N0[1],N0[2])*Math.sign(N0[1]);c0(A,L.w,gn,D,0,N0.map(n0=>n0/K))},b0=A=>{let D=0;for(let F=0;F<A.length;F++){let e0=A[F],f0=A[(F+1)%A.length];D+=e0[0]*f0[1]-f0[0]*e0[1]}return D>0?A:A.slice().reverse()},i0=(A,D)=>{let F=Math.hypot(D[0]-A[0],D[1]-A[1]);return{a:A,b:D,l:F,ux:(D[0]-A[0])/F,uz:(D[1]-A[1])/F,nx:(D[1]-A[1])/F,nz:-(D[0]-A[0])/F}},C0=(A,D,F)=>[A.a[0]+A.ux*D+A.nx*F,A.a[1]+A.uz*D+A.nz*F],D0=(A,D,F,e0,f0,u0,g0,N0=0)=>{let[K,n0]=C0(A,D,N0),[r0,p0]=C0(A,F,N0);c0([[K,e0,n0],[r0,e0,p0],[r0,f0,p0],[K,f0,n0]],g0,u0,[[D,e0],[F,e0],[F,f0],[D,f0]],0,[A.nx,0,A.nz])},y0=(A,D,F,e0=.18)=>{D0(A,-e0,A.l+e0,D,F,Ct,L.trim,e0);let[f0,u0]=C0(A,-e0,0),[g0,N0]=C0(A,A.l+e0,0),[K,n0]=C0(A,A.l+e0,e0),[r0,p0]=C0(A,-e0,e0);c0([[f0,D,u0],[g0,D,N0],[K,D,n0],[r0,D,p0]],L.trim,Ct,null,0,[0,-1,0]),c0([[f0,F,u0],[g0,F,N0],[K,F,n0],[r0,F,p0]],L.trim,Ct,null,0,[0,1,0])},x0=(A,D=o0,F=!0)=>{D0(A,0,A.l,l(A.a,A.b),G+.2,we,L.base),D0(A,0,A.l,G+.2,D,Ct,L.st),F&&y0(A,D-.35,D)},S0=(A,D,F)=>{A=b0(A);let e0=A.map((f0,u0)=>i0(f0,A[(u0+1)%A.length]));for(let f0 of e0)x0(f0,D,F);return e0},L0=(A,D,F,e0,f0,u0=0,g0=.03)=>{let N0=(D[0]-A.a[0])*A.ux+(D[1]-A.a[1])*A.uz,K=f0-e0+F/2,[n0,r0]=C0(A,N0-F/2,g0),[p0,q0]=C0(A,N0+F/2,g0);c0([[n0,e0,r0],[p0,e0,q0],[p0,e0+K,q0],[n0,e0+K,r0]],[F,f0-e0,0],xn,[[0,0],[F,0],[F,K],[0,K]],u0,[A.nx,0,A.nz])},X0=(A,D)=>A.reduce((F,e0)=>{let f0=(D[0]-e0.a[0])*e0.ux+(D[1]-e0.a[1])*e0.uz,u0=Math.abs((D[0]-e0.a[0])*e0.nx+(D[1]-e0.a[1])*e0.nz);return f0>0&&f0<e0.l&&u0<(F?F.d:.3)?{f:e0,d:u0}:F},null).f,Z0=[[-20,-14.8],[-10.7,-14.8],[-10.7,-12.1],[10.7,-12.1],[10.7,-14.8],[20,-14.8],[20,4.5],[-20,4.5]],O0=S0(Z0,o0,!0),tt=G+1,B0=G+3.5;for(let A of[-1,1]){L0(X0(O0,[8.6*A,-12.1]),[8.6*A,-12.1],1.3,tt,B0),L0(X0(O0,[2.3*A,-12.1]),[2.3*A,-12.1],1.3,G+.9,G+3.1);let D=X0(O0,[15.35*A,-14.8]);L0(D,[15.35*A,-14.8],3,G+.25,G+3.3,2),L0(D,[15.35*A,-14.8],1.3,tt,G+3.1,0,.06);let F=X0(O0,[20*A,-5]);for(let f0 of[-10,-5.15,-.3])L0(F,[20*A,f0],1.3,tt,B0);let e0=X0(O0,[13*A,4.5]);for(let f0 of[10.2,16])L0(e0,[f0*A,4.5],1.3,tt,B0)}L0(X0(O0,[0,-12.1]),[0,-12.1],1.7,G,G+2.9,1);let H0=(A,D,F,e0)=>{let g0=-e0,N0=F,K=[[A-g0*.35,D-N0*.35],[A+g0*.35,D+N0*.35],[A+g0*.35+F*.12,D+N0*.35+e0*.12],[A-g0*.35+F*.12,D-N0*.35+e0*.12]],n0=b0(K);for(let r0=0;r0<4;r0++){let p0=i0(n0[r0],n0[(r0+1)%4]);D0(p0,0,p0.l,G+.2,o0-.35,Ct,L.trim)}};for(let A of[-1,1])H0(11.1*A,-14.8,0,-1),H0(19.6*A,-14.8,0,-1),H0(20*A,-14.4,A,0),H0(20*A,4.1,A,0),H0(19.6*A,4.5,0,1);let I0=[[7,4.5]];for(let A=0;A<=12;A++){let D=A/12*Math.PI;I0.push([7*Math.cos(D),9.8+5.9*Math.sin(D)])}I0.push([-7,4.5]);let Z=S0(I0,o0,!0);for(let A of Z){let D=(A.a[0]+A.b[0])/2,F=(A.a[1]+A.b[1])/2;Math.abs(A.a[1]-4.5)<.01&&Math.abs(A.b[1]-4.5)<.01||Math.abs(Math.abs(D)-7)<.01&&L0(A,[D,7.2],1.3,tt,B0)}for(let A of[2,4,9,11]){let D=Z[A];L0(D,[(D.a[0]+D.b[0])/2,(D.a[1]+D.b[1])/2],1.2,tt,B0)}x.hpoly(new Float32Array(b0(I0).flat()),o0-.25,L.flat,$t),S0([[-3.2,14.6],[3.2,14.6],[3.2,19.2],[-3.2,19.2]],G+4,!0),x.hpoly(new Float32Array([-3.2,14.6,3.2,14.6,3.2,19.2,-3.2,19.2]),G+4,L.flat,$t);let z0=(A,D,F,e0,f0,u0)=>{let g0=D-A>=e0-F,N0=(g0?e0-F:D-A)/2,K=f0+u0,n0=Math.hypot(N0,u0);if(g0){let r0=(F+e0)/2,p0=A+N0,q0=D-N0;l0([[A,f0,F],[D,f0,F],[q0,K,r0],[p0,K,r0]],[[A,0],[D,0],[q0,n0],[p0,n0]]),l0([[D,f0,e0],[A,f0,e0],[p0,K,r0],[q0,K,r0]],[[D,0],[A,0],[p0,n0],[q0,n0]]),l0([[A,f0,e0],[A,f0,F],[p0,K,r0],[p0,K,r0]],[[e0,0],[F,0],[r0,n0],[r0,n0]]),l0([[D,f0,F],[D,f0,e0],[q0,K,r0],[q0,K,r0]],[[F,0],[e0,0],[r0,n0],[r0,n0]])}else{let r0=(A+D)/2,p0=F+N0,q0=e0-N0;l0([[D,f0,F],[D,f0,e0],[r0,K,q0],[r0,K,p0]],[[F,0],[e0,0],[q0,n0],[p0,n0]]),l0([[A,f0,e0],[A,f0,F],[r0,K,p0],[r0,K,q0]],[[e0,0],[F,0],[p0,n0],[q0,n0]]),l0([[A,f0,F],[D,f0,F],[r0,K,p0],[r0,K,p0]],[[A,0],[D,0],[r0,n0],[r0,n0]]),l0([[D,f0,e0],[A,f0,e0],[r0,K,q0],[r0,K,q0]],[[D,0],[A,0],[r0,n0],[r0,n0]])}};z0(-11.5,11.5,-12.35,4.75,o0,1.3),z0(-20.25,-10.45,-15.05,4.75,o0,1.5),z0(10.45,20.25,-15.05,4.75,o0,1.5);{let A=b0([[-_t,fo],[_t,fo],[_t,yo],[-_t,yo]]),D=A.map((F,e0)=>i0(F,A[(e0+1)%4]));for(let F of D)D0(F,0,F.l,o0-.5,A0-.4,Ct,L.st),y0(F,A0-.4,A0+.05,.22);for(let F of D)L0(F,[(F.a[0]+F.b[0])/2,(F.a[1]+F.b[1])/2],3.8,G+9.3,G+9.3,3);x.hpoly(new Float32Array([-_t-.2,fo-.2,_t+.2,fo-.2,_t+.2,yo+.2,-_t-.2,yo+.2]),A0+.05,L.base,Ct)}{let A=[[-wt,ct],[wt,ct],[wt,Xt],[-wt,Xt]];for(let f0 of b0(A).map((u0,g0,N0)=>i0(u0,N0[(g0+1)%4])))D0(f0,0,f0.l,l(f0.a,f0.b),G,we,L.base);x.hpoly(new Float32Array(A.flat()),G,L.floor,$t);for(let f0=1;f0<_+.5;f0++){let u0=G-f0*Q,g0=ct-f0*.32,N0=ct-(f0-1)*.32;x.box(-3.4,3.4,Math.min(u0-.3,p-.3),u0,g0,N0,L.floor,$t,L.floor,$t)}for(let f0 of[-3.2,-1,1,3.2]){let u0=ct-_*.32+.15;x.beam([f0,p+.95,u0],[f0,G+.95,ct+.2],.03,L.iron,$t),x.beam([f0,p,u0],[f0,p+.95,u0],.025,L.iron,$t),x.beam([f0,G,ct+.2],[f0,G+.95,ct+.2],.025,L.iron,$t)}for(let f0 of ye)x.box(f0-.46,f0+.46,G,G+.25,Jt-.46,Jt+.46,L.white,Ct,L.white,Ct),x.cyl(f0,Jt,G+.25,G+.42,.45,.39,12,L.white,Ct),x.cyl(f0,Jt,G+.42,G+4.1,.38,.32,12,L.white,Ct),x.cyl(f0,Jt,G+4.1,G+4.32,.32,.45,12,L.white,Ct),x.box(f0-.48,f0+.48,G+4.32,G+4.55,Jt-.48,Jt+.48,L.white,Ct,null);x.box(-wt,wt,G+4.55,o0-.3,ct,Xt,L.trim,Ct,null),c0([[-wt,G+4.55,ct],[wt,G+4.55,ct],[wt,G+4.55,Xt],[-wt,G+4.55,Xt]],L.trim,Ct,null,0,[0,-1,0]),c0([[-wt,G+4.9,ct-.02],[wt,G+4.9,ct-.02],[wt,G+5.27,ct-.02],[-wt,G+5.27,ct-.02]],L.w,ge,[[1,.5],[0,.5],[0,1],[1,1]],0,[0,0,-1]),y0(i0([-wt,ct],[wt,ct]),o0-.3,o0);let D=2,F=fo,e0=.25;c0([[-wt+.2,o0,ct+.05],[wt-.2,o0,ct+.05],[0,o0+D-.15,ct+.05],[0,o0+D-.15,ct+.05]],L.w,ge,[[1,0],[0,0],[.5,.5*(D-.15)/D],[.5,.5*(D-.15)/D]],0,[0,0,-1]);for(let f0 of[-1,1]){let u0=[f0*(wt+e0),o0-.05],g0=[f0*(wt-.2),o0],N0=[0,o0+D+.2],K=[0,o0+D-.15];c0([[u0[0],u0[1],ct-.2],[0,N0[1],ct-.2],[0,K[1],ct-.2],[g0[0],g0[1],ct-.2]],L.trim,Ct,null,0,[0,0,-1]),l0([[u0[0],u0[1],ct-.2],[0,N0[1],ct-.2],[0,N0[1],F],[u0[0],u0[1],F]],[[0,0],[0,Math.hypot(wt+e0,D+.25)],[ct-F,Math.hypot(wt+e0,D+.25)],[ct-F,0]]),c0([[u0[0],u0[1]-.25,ct-.2],[u0[0],u0[1],ct-.2],[u0[0],u0[1],Xt],[u0[0],u0[1]-.25,Xt]],L.trim,Ct,null,0,[f0,0,0])}c0([[-wt,o0-.05,F],[wt,o0-.05,F],[0,o0+D+.2,F],[0,o0+D+.2,F]],L.st,Ct,null,0,[0,0,1])}let h0=-18.6,U=-43.2;{let A=[];for(let u0=U;u0<=ct-_*.32+.01;u0+=1.5)A.push([-1.8,1.8].map(g0=>[g0,E(g0,u0)+.05,u0]));let D=ct-_*.32;A.push([-1.8,1.8].map(u0=>[u0,E(u0,D)+.05,D])),x.surface(A,[0,1,0],L.brick,wn);let F=(u0,g0,N0,K,n0)=>{let r0=Math.min(E(u0,N0),E(g0,K),E(u0,K),E(g0,N0))-.2;x.box(u0,g0,r0,r0+.2+n0,N0,K,L.hedge,zo,L.hedge,zo)};for(let u0 of[-1,1]){F(u0>0?7:-19.8,u0>0?19.8:-7,-16.4,-15.3,1),F(u0>0?2.3:-3.3,u0>0?3.3:-2.3,-42.6,-31,.9);let K=5*u0,n0=E(K,-16.8);x.cyl(K,-16.8,n0-.1,n0+.9,.75,.8,8,L.shrub,zo),x.cone(K,-16.8,n0+.9,n0+1.6,.8,8,L.shrub,zo)}let e0=U+.3,f0=E(0,e0);for(let u0 of[-1.85,1.85])x.beam([u0,f0-.1,e0],[u0,f0+1.9,e0],.07,L.iron,$t);for(let u0 of[.15,1.45])x.beam([-1.85,f0+u0,e0],[1.85,f0+u0,e0],.025,L.iron,$t);for(let u0=-1.7;u0<=1.71;u0+=.14)x.beam([u0,f0+.1,e0],[u0,f0+1.62+.12*Math.cos(u0/1.85*Math.PI),e0],.012,L.iron,$t)}let T0=new g.Mesh(x.build(g),An(m,g));T0.name="academy_of_medicine",T0.position.set(be,0,xe),T0.rotation.y=W,T0.updateMatrix(),T0.matrixAutoUpdate=!1;let W0=new g.Group;W0.add(T0),m.castShadow(T0);let k0=m.collide,F0=A=>new Float32Array(b0(A).flatMap(([D,F])=>d0(D,F))),K0=(A,D,F,e0)=>[[A,F],[D,F],[D,e0],[A,e0]],E0=p-3;k0.addPolygon(F0(Z0),{top:o0,bottom:E0,id:"academy_of_medicine:main"}),k0.addPolygon(F0(I0),{top:o0,bottom:E0,id:"academy_of_medicine:auditorium"}),k0.addPolygon(F0(K0(-3.2,3.2,14.6,19.2)),{top:G+4,bottom:E0,id:"academy_of_medicine:service"}),k0.addPolygon(F0(K0(-_t-.2,_t+.2,fo-.2,yo+.2)),{top:A0+.05,bottom:o0-.5,id:"academy_of_medicine:tower"}),k0.addPolygon(F0(K0(-wt,wt,ct,Xt)),{top:G,bottom:E0,id:"academy_of_medicine:porch"}),k0.addPolygon(F0(K0(-wt-.25,wt+.25,ct-.2,Xt)),{top:o0+.6,bottom:G+4.55,id:"academy_of_medicine:pediment"});for(let A=1;A<_+.5;A++)k0.addPolygon(F0(K0(-3.4,3.4,ct-A*.32,ct-(A-1)*.32)),{top:G-A*Q,bottom:E0,id:`academy_of_medicine:step${A}`});ye.forEach((A,D)=>{let[F,e0]=d0(A,Jt);k0.addCircle(F,e0,.42,{top:G+4.55,bottom:G-.5,id:`academy_of_medicine:col${D}`,walkable:!1})});for(let A of[-1,1]){let D=E(13*A,-16);k0.addPolygon(F0(A>0?K0(7,19.8,-16.4,-15.3):K0(-19.8,-7,-16.4,-15.3)),{top:D+1,bottom:D-1,id:`academy_of_medicine:hedge${A}`});let F=E(2.8*A,-37);k0.addPolygon(F0(A>0?K0(2.3,3.3,-42.6,-31):K0(-3.3,-2.3,-42.6,-31)),{top:F+.9,bottom:F-1,id:`academy_of_medicine:walkhedge${A}`})}{let A=U+.3,D=E(0,A);k0.addPolygon(F0(K0(-1.85,1.85,A-.05,A+.05)),{top:D+1.9,bottom:D-.5,id:"academy_of_medicine:gate",walkable:!1})}return m.treeless.push(F0(K0(-21.5,21.5,-19.5,20.5)),F0(K0(-3.6,3.6,U-.5,h0))),W0}function An(m,g){let r=m.look.linV;return m.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:`
varying vec4 vK;
uniform sampler2D uSign;
uniform vec3 uSt, uTrim, uGlass, uSky, uCu, uCuD, uMortar, uLetter, uDoor, uWarm;
float l1(float d, float w, float aa) { return 1.0 - smoothstep(w, w + aa, d); }`,fragmentMain:`
{
  float k = vK.x, s = vK.y, t = vK.z, q = vK.w;
  float aa = max(max(fwidth(s), fwidth(t)), 1e-4);
  float fine = 1.0 - smoothstep(0.03, 0.15, aa);
  if (k < 0.5) {
    // smooth stucco, faint trowel mottling
    albedo = vColor * (0.95 + 0.08 * vnoise(vec2(s * 0.45, t * 0.6)));
  } else if (k < 1.5) {
    // compass-headed opening: q 0 window, 1 door, 2 recessed niche, 3 lunette
    float w = vColor.x, hs = vColor.y, R = 0.5 * w, cx = s - R, dy = t - hs;
    float r = length(vec2(cx, max(dy, 0.0)));
    float edge = dy > 0.0 ? R - r : min(R - abs(cx), t);
    if (edge < 0.0) discard;
    if (q > 1.5 && q < 2.5) {
      float sh = smoothstep(-1.0, 1.0, dy);
      albedo = uSt * mix(0.8, 0.6, sh) * mix(1.0, 1.12, l1(edge, 0.07, aa));
    } else {
      float lun = step(2.5, q);
      float fr = mix(0.09, 0.32, lun);
      vec3 g = uGlass * (0.8 + 0.35 * smoothstep(0.0, hs + R, t)) + uSky * 0.07;
      float mun;
      if (dy < 0.0) {
        float pw = w / 3.0, rows = max(1.0, floor(hs / 0.55 + 0.5)), ph = hs / rows;
        mun = max(l1(min(fract(s / pw), 1.0 - fract(s / pw)) * pw, 0.025, aa), l1(min(fract(t / ph), 1.0 - fract(t / ph)) * ph, 0.025, aa));
      } else {
        float sec = atan(dy, cx) / 3.14159 * mix(5.0, 9.0, lun);
        mun = l1(min(fract(sec), 1.0 - fract(sec)) * r * 3.14159 / mix(5.0, 9.0, lun), 0.025, aa);
        mun = max(mun, max(l1(abs(r - R * 0.33), 0.03, aa), l1(abs(dy), 0.03, aa)));
      }
      float frame = l1(edge, fr, aa);
      // coffers in the lunette's arch band
      float coff = lun * frame * step(0.06, edge) * step(edge, fr - 0.04) * step(0.25, fract(atan(dy, cx) / 3.14159 * 9.0));
      vec3 c = mix(g, uTrim, max(mun * fine, frame));
      c *= 1.0 - 0.18 * coff;
      float glass = (1.0 - max(mun, frame));
      if (q > 0.5 && q < 1.5 && dy < 0.0) {
        // door: two panelled leaves
        float lx = abs(cx), pm = l1(min(lx, min(abs(lx - 0.14), abs(lx - R + 0.14))), 0.02, aa);
        pm = max(pm, l1(min(min(abs(t - 0.3), abs(t - 1.4)), min(abs(t - 1.6), abs(t - hs + 0.2))), 0.02, aa));
        c = mix(uDoor, uDoor * 0.82, pm * fine);
        c = mix(c, uTrim, frame);
        glass = 0.0;
      }
      albedo = c;
      float lit = step(hash2(floor(vWorld.xz * 0.5) + floor(t)), 0.7);
      emissive += uWarm * 0.7 * glass * mix(0.3, 1.0, lit) * uNight;
    }
  } else if (k < 2.5) {
    // green patinated copper, standing seams every 0.5 m along the eave, streaked downhill
    float seam = l1(min(fract(s / 0.5), 1.0 - fract(s / 0.5)) * 0.5, 0.025, aa);
    vec3 c = mix(uCu, uCuD, 0.55 * vnoise(vec2(s * 1.3, t * 0.25)) + 0.25 * vnoise(vec2(s * 0.2, t * 0.6)));
    albedo = mix(c, uCu * 1.15, seam * fine);
  } else if (k < 3.5) {
    // brick paving, running bond across the walk (s = x across, t = z along)
    float row = floor(t / 0.1), bs = s / 0.2 + 0.5 * mod(row, 2.0);
    vec3 c = vColor * (0.82 + 0.3 * hash2(vec2(floor(bs), row)));
    float j = max(l1((0.5 - abs(fract(t / 0.1) - 0.5)) * 0.1, 0.006, aa), l1((0.5 - abs(fract(bs) - 0.5)) * 0.2, 0.006, aa));
    albedo = mix(vColor, mix(c, uMortar, j), fine);
  } else if (k < 4.5) {
    // carved inscription (r) and caduceus relief (g fill, b outline) on cast stone
    vec3 m = texture(uSign, vec2(s, t)).rgb;
    albedo = mix(uTrim * (1.0 + 0.08 * m.g) * (1.0 - 0.45 * m.b), uLetter, m.r);
  } else if (k < 5.5) {
    // clipped boxwood
    vec3 p = vWorld * 2.3;
    albedo = vColor * (0.7 + 0.55 * vnoise(p.xz + p.y * 0.7) * vnoise(p.zy * 1.7 + 3.0));
  } else if (k < 6.5) {
    albedo = vColor;
  } else {
    // rusticated base: 0.45 m courses, blocks 1.2 m
    float row = floor(t / 0.45), bs = s / 1.2 + 0.5 * mod(row, 2.0);
    float j = max(l1((0.5 - abs(fract(t / 0.45) - 0.5)) * 0.45, 0.012, aa), l1((0.5 - abs(fract(bs) - 0.5)) * 1.2, 0.012, aa));
    albedo = vColor * (0.95 + 0.07 * vnoise(vec2(s, t))) * (1.0 - 0.22 * j * fine);
  }
}`,uniforms:{uSign:{value:Pn(g)},uSt:{value:r("#E4DAC2")},uTrim:{value:r("#EEE8D8")},uGlass:{value:r("#3A4650")},uSky:{value:r("#9DB2C0")},uCu:{value:r("#8FAE98")},uCuD:{value:r("#6F8C7A")},uMortar:{value:r("#B9AE9A")},uLetter:{value:r("#5C5648")},uDoor:{value:r("#D9D5CA")},uWarm:{value:r("#FFC27A")}}})}function Pn(m){let g=document.createElement("canvas");g.width=1024,g.height=256;let r=g.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,1024,256),r.save(),r.translate(512,64),r.scale(1,128/.37/77.6),r.fillStyle="#F00",r.font='bold 24px Georgia, "Times New Roman", serif',r.textAlign="center",r.textBaseline="middle";let L="ACADEMY  OF  MEDICINE",W=28;for(let l=0;l<L.length;l++)r.fillText(L[l],(l-(L.length-1)/2)*W,0);r.restore(),r.save(),r.translate(512,256),r.scale(80,-64),r.save(),r.scale(.78,.78);let a0="#0F0",t0="#00F",d0=l=>{r.beginPath(),r.moveTo(.05*l,1.35),r.bezierCurveTo(.5*l,1.75,1.1*l,1.7,1.45*l,1.55),r.bezierCurveTo(1.1*l,1.45,.9*l,1.35,1.2*l,1.28),r.bezierCurveTo(.8*l,1.2,.6*l,1.15,.9*l,1.08),r.bezierCurveTo(.5*l,1.05,.2*l,1.1,.05*l,1.2),r.closePath(),r.fillStyle=a0,r.fill(),r.lineWidth=.03,r.strokeStyle=t0,r.stroke()};d0(-1),d0(1),r.fillStyle=a0,r.fillRect(-.05,.25,.1,1.35),r.lineWidth=.03,r.strokeStyle=t0,r.strokeRect(-.05,.25,.1,1.35),r.beginPath(),r.arc(0,1.68,.09,0,Math.PI*2),r.fill(),r.stroke();for(let l of[-1,1]){r.beginPath();for(let p=0;p<=40;p++){let s0=.35+p/40*.85,_=l*.22*Math.sin(p/40*Math.PI*3);p?r.lineTo(_,s0):r.moveTo(_,s0)}r.lineWidth=.07,r.strokeStyle=t0,r.stroke(),r.lineWidth=.04,r.strokeStyle=a0,r.stroke()}r.restore();for(let l of[-1,1])for(let p=0;p<6;p++)r.beginPath(),r.ellipse(l*(1.7+p*.32),.45-p*.03,.16,.07,l*.4,0,Math.PI*2),r.fillStyle=a0,r.fill(),r.lineWidth=.02,r.strokeStyle=t0,r.stroke();r.restore();let E=new m.CanvasTexture(g);return E.anisotropy=4,E}var Ee={};Vt(Ee,{build:()=>In,meta:()=>Mn,update:()=>Wn});var Mn={key:"biltmore",name:"The Biltmore",osmIds:["w886034013"],anchor:[957,-251],facts:["Opened 1924 as a grand hotel; Schultze & Weaver, architects","Its roof towers held the WSB radio antenna from 1925","The red BILTMORE letters were restored and relit in 1999","Owned by Georgia Tech since 2016; now an innovation hub"]},kn=0,Cn=1,Zt=2,Pe=3,uo=4,Bn=5,En=6,Sn=["w42792956","w886034004","w42792949","w886034006","w886034012","w886034007"],Lo=.0809,Io=-.9967,ho=-.9967,mo=-.0809,zn=4.55,Dn=1.6,Nn=[[963.3,-303],[956.2,-207.5]],Ut=31,Zo=3.4,Qo=.55,Ce=2.9,Do=2*Ce,Ln=9*Ce,No=30,Me=.35,to=null;async function In(m){let{THREE:g,look:r}=m,L=I0=>{let Z=r.lin(I0);return[Z.r,Z.g,Z.b]},W=new Map(m.world.buildings.map(I0=>[I0.id,I0])),a0=Sn.map(I0=>W.get(I0)).filter(Boolean);if(!a0.length)return null;let t0=a0[0].pad,d0=So(),E=L("#7E4A3A"),l=L("#7A4C3E"),p=L("#D6CBB3"),s0=L("#8D9295"),_=L("#9C978C"),G=L("#2E3236"),Q=L("#C23B45"),o0=(I0,Z,z0)=>{let h0=!1;for(let U=0,T0=I0.length-2;U<I0.length;T0=U,U+=2)I0[U+1]>z0!=I0[T0+1]>z0&&Z<(I0[T0]-I0[U])*(z0-I0[U+1])/(I0[T0+1]-I0[U+1])+I0[U]&&(h0=!h0);return h0},A0=(I0,Z,z0)=>{let h0=-1/0;for(let U of a0)U!==I0&&U.pad+U.h>h0&&o0(U.ring,Z,z0)&&(h0=U.pad+U.h);return h0};for(let I0 of a0){let Z=I0.ring,z0=Z.length/2,h0=I0.pad+I0.h,U=I0.h>30,T0=U?E:l,W0=U?.9:.35,k0=U?.6:.3,F0=[];for(let E0=0;E0<z0;E0++){let A=(E0+1)%z0,D=Z[A*2]-Z[E0*2],F=Z[A*2+1]-Z[E0*2+1],e0=Math.hypot(D,F)||1;F0.push([F/e0,-D/e0])}let K0=[];for(let E0=0;E0<z0;E0++){let A=F0[(E0+z0-1)%z0],D=F0[E0],F=1+A[0]*D[0]+A[1]*D[1],e0=(A[0]+D[0])/Math.max(F,.2),f0=(A[1]+D[1])/Math.max(F,.2),u0=Math.hypot(e0,f0);u0>2.5&&(e0*=2.5/u0,f0*=2.5/u0),K0.push([e0*W0,f0*W0])}for(let E0=0;E0<z0;E0++){let A=(E0+1)%z0,D=Z[E0*2],F=Z[E0*2+1],e0=Z[A*2],f0=Z[A*2+1],u0=Math.hypot(e0-D,f0-F),[g0,N0]=F0[E0];if(u0<.05)continue;let K=Math.max(1,Math.ceil(u0/4));for(let n0=0;n0<K;n0++){let r0=n0/K,p0=(n0+1)/K,q0=D+(e0-D)*r0,Y0=F+(f0-F)*r0,v=D+(e0-D)*p0,w=F+(f0-F)*p0,Y=A0(I0,(q0+v)/2+g0*.35,(Y0+w)/2+N0*.35);if(Y>=h0-.01)continue;let J=Math.max(Math.min(m.heightAt(q0,Y0),m.heightAt(v,w))-.6,Y),V=u0*r0,w0=u0*p0,M0=h0+k0;d0.quad([[q0,J,Y0],[v,J,w],[v,M0,w],[q0,M0,Y0]],T0,kn,[[V,J-h0],[w0,J-h0],[w0,M0-h0],[V,M0-h0]],u0,[g0,0,N0]),d0.quad([[v,h0,w],[q0,h0,Y0],[q0,M0,Y0],[v,M0,w]],p,Zt,null,0,[-g0,0,-N0]);let m0=q0+K0[E0][0]+(K0[A][0]-K0[E0][0])*r0,t=Y0+K0[E0][1]+(K0[A][1]-K0[E0][1])*r0,n=v+K0[E0][0]+(K0[A][0]-K0[E0][0])*p0,s=w+K0[E0][1]+(K0[A][1]-K0[E0][1])*p0,u=h0-(U?1:.45),b=h0-(U?.25:.1);d0.quad([[q0,u,Y0],[v,u,w],[n,u,s],[m0,u,t]],p,Zt,null,0,[0,-1,0]),d0.quad([[m0,u,t],[n,u,s],[n,b,s],[m0,b,t]],p,Zt,null,0,[g0,0,N0]),d0.quad([[m0,b,t],[n,b,s],[v,M0,w],[q0,M0,Y0]],p,Zt,null,0,ke([g0*(M0-b),W0,N0*(M0-b)]))}}d0.hpoly(Z,h0,U?s0:_,Cn)}let x=(I0,Z,z0,h0)=>[I0+Lo*z0+ho*h0,Z+Io*z0+mo*h0],c0=(I0,Z,z0,h0,U,T0,W0,k0,F0,K0,E0=!0,A=K0)=>{let D=[x(I0,Z,z0,U),x(I0,Z,h0,U),x(I0,Z,h0,T0),x(I0,Z,z0,T0)],F=[[-Lo,-Io],[-ho,-mo],[Lo,Io],[ho,mo]];[[3,0],[0,1],[1,2],[2,3]].forEach(([e0,f0],u0)=>{let g0=D[e0],N0=D[f0],K=Math.hypot(N0[0]-g0[0],N0[1]-g0[1]);d0.quad([[g0[0],W0,g0[1]],[N0[0],W0,N0[1]],[N0[0],k0,N0[1]],[g0[0],k0,g0[1]]],F0,u0===3?A:K0,[[0,W0],[K,W0],[K,k0],[0,k0]],k0,[F[u0][0],0,F[u0][1]])}),E0&&d0.quad(D.map(e0=>[e0[0],k0,e0[1]]),F0,K0,null,0,[0,1,0])},l0=939.1+9.8*(256-191.9)/120.8,b0=-256,i0=12.4,C0=3.8,D0=Math.min(m.heightAt(...x(l0,b0,-i0,C0)),m.heightAt(...x(l0,b0,i0,C0))),y0=D0+4.6,x0=D0+12.6,S0=D0+13.8,L0=D0+14.9;c0(l0,b0,-i0,i0,-.2,C0,D0-.6,y0,p,Zt,!0,En),c0(l0,b0,-4,4,C0,C0+2,D0+3.5,D0+3.75,L("#2A2C2E"),Zt);for(let I0=-10;I0<=10;I0+=4)for(let Z of[-.45,.45]){let[z0,h0]=x(l0,b0,I0+Z,C0-.75);d0.cyl(z0,h0,y0,x0,.38,.33,10,p,Zt)}c0(l0,b0,-i0,i0,-.2,C0,x0,S0,p,Zt);{let I0=[x(l0,b0,-i0,-.2),x(l0,b0,-i0,C0),x(l0,b0,i0,C0),x(l0,b0,i0,-.2)];d0.quad(I0.map(Z=>[Z[0],x0,Z[1]]),p,Zt,null,0,[0,-1,0])}for(let[I0,Z,z0,h0]of[[-i0,i0,C0-.3,C0],[-i0,-i0+.3,0,C0],[i0-.3,i0,0,C0]])c0(l0,b0,I0,Z,z0,h0,S0,L0,p,Bn);m.treeless.push(new Float32Array([...x(l0,b0,-i0-1,-.5),...x(l0,b0,i0+1,-.5),...x(l0,b0,i0+1,C0+2.3),...x(l0,b0,-i0-1,C0+2.3)]));let X0=I0=>Zo+(Qo-Zo)*I0/Ut,Z0=[];for(let[I0,Z]of Nn){let z0=A0(null,I0,Z),h0=(g0,N0,K)=>{let[n0,r0]=x(I0,Z,g0,N0);return[n0,z0+K,r0]},U=(g0,N0)=>{let K=X0(g0),n0=[[1,1],[-1,1],[-1,-1],[1,-1]][N0];return h0(n0[0]*K,n0[1]*K,g0)},T0=10;for(let g0=0;g0<4;g0++)d0.beam(U(-.3,g0),U(Ut,g0),.17,G,uo);for(let g0=0;g0<=T0;g0++){let N0=Ut*g0/T0;for(let n0=0;n0<4;n0++)d0.beam(U(N0,n0),U(N0,(n0+1)%4),.07,G,uo);if(g0===T0)break;let K=Ut*(g0+1)/T0;for(let n0=0;n0<4;n0++)d0.beam(U(N0,n0),U(K,(n0+1)%4),.05,G,uo),d0.beam(U(N0,(n0+1)%4),U(K,n0),.05,G,uo)}{let[g0,,N0]=h0(0,0,0);d0.cone(g0,N0,z0+Ut,z0+Ut+1.6,Qo*1.42,4,G,uo),d0.cyl(g0,N0,z0+Ut+1.2,z0+Ut+4.5,.11,.06,6,G,uo)}let W0=No-Ln,k0=X0(W0)+Me,F0=X0(No)+Me,K0=h0(Do/2,k0,W0),E0=h0(-Do/2,k0,W0),A=h0(-Do/2,F0,No),D=h0(Do/2,F0,No),F=ke([ho,(Zo-Qo)/Ut,mo]),e0=[[0,0],[1,0],[1,1],[0,1]];d0.quad([K0,E0,A,D],Q,Pe,e0,0,F);let f0=g0=>[g0[0]-ho*.06,g0[1],g0[2]-mo*.06];d0.quad([f0(K0),f0(E0),f0(A),f0(D)],Q,Pe,e0,1,[-F[0],-F[1],-F[2]]);let u0=g0=>[g0[0]+F[0]*.12,g0[1]+F[1]*.12,g0[2]+F[2]*.12];Z0.push([u0(K0),u0(E0),u0(A),u0(D)]),m.collide.addBox(I0,Z,2.6,2.6,Math.atan2(mo,-ho),{top:z0+Ut,bottom:z0,id:"biltmore:tower"+Z.toFixed(0),walkable:!1})}for(let I0 of a0)m.collide.addPolygon(I0.ring,{top:I0.pad+I0.h,bottom:I0.y0-3,id:"biltmore:"+I0.id});{let I0=[x(l0,b0,-i0,0),x(l0,b0,i0,0),x(l0,b0,i0,C0),x(l0,b0,-i0,C0)];m.collide.addPolygon(Rn(I0),{top:S0,bottom:D0-3,id:"biltmore:portico"})}let O0=Tn(g),tt=d0.build(g),B0=new g.Mesh(tt,$n(r,O0,t0));B0.name="biltmore:body",B0.matrixAutoUpdate=!1;let H0=new g.Group;H0.name="landmark:biltmore",H0.add(B0),m.castShadow(B0,r.depthMaterial({...Be,uniforms:{uText:{value:O0}},fragmentPars:"varying vec4 vK; uniform sampler2D uText;",depthMain:"if (int(vK.x + 0.5) == 3 && texture2D(uText, vK.yz).r < 0.4) discard;"}));{let I0=[],Z=[],z0=[];for(let U of Z0){let T0=I0.length/3;U.forEach(W0=>I0.push(...W0)),Z.push(0,0,1,0,1,1,0,1),z0.push(T0,T0+1,T0+2,T0,T0+2,T0+3)}let h0=new g.BufferGeometry;h0.setAttribute("position",new g.Float32BufferAttribute(I0,3)),h0.setAttribute("uv",new g.Float32BufferAttribute(Z,2)),h0.setIndex(z0),h0.computeBoundingSphere(),to=new g.Mesh(h0,r.unlitMaterial({uniforms:{uText:{value:O0},uNeon:{value:r.linV("#FF1A0A")}},vertexPars:"varying vec2 vUv;",vertexMain:"vUv = uv;",fragmentPars:"varying vec2 vUv; uniform sampler2D uText; uniform vec3 uNeon;",fragmentMain:"vec4 t = texture2D(uText, vUv); albedo = vec3(0.0); emissive = uNeon * (t.r * 0.33 + t.g * 0.48 + t.b * 0.21) * uNight;",fog:!1,transparent:!0,depthWrite:!1,blending:g.AdditiveBlending})),to.name="biltmore:glow",to.matrixAutoUpdate=!1,to.renderOrder=2,to.visible=m.U.uNight.value>.02,H0.add(to)}return H0}function Wn(m,g){to&&(to.visible=g.U.uNight.value>.02)}function ke(m){let g=Math.hypot(m[0],m[1],m[2])||1;return[m[0]/g,m[1]/g,m[2]/g]}function Rn(m){let g=0;for(let r=0;r<m.length;r++){let L=(r+1)%m.length;g+=m[r][0]*m[L][1]-m[L][0]*m[r][1]}return new Float32Array((g>=0?m:[...m].reverse()).flat())}function Tn(m){let g=document.createElement("canvas");g.width=256,g.height=1152;let r=g.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,g.width,g.height),r.globalCompositeOperation="lighter";let L=(a0,t0,d0)=>{r.filter=t0?`blur(${t0}px)`:"none",r.fillStyle=a0,r.strokeStyle=a0,r.lineWidth=d0,r.lineJoin="round",r.font="bold 124px Arial, Helvetica, sans-serif",r.textAlign="center",r.textBaseline="middle",[..."BILTMORE"].forEach((E,l)=>{let p=64+l*128+70;r.fillText(E,128,p),r.strokeText(E,128,p)})};L("#f00",0,7),L("#0f0",9,10),L("#00f",26,14),r.filter="none";let W=new m.CanvasTexture(g);return W.anisotropy=4,W}var Be={vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;"};function $n(m,g,r){let L=W=>({value:m.linV(W)});return m.litMaterial({vertexColors:!0,...Be,uniforms:{uText:{value:g},uPad:{value:r},uStone:L("#D6CBB3"),uSash:L("#ECEAE2"),uGlass:L("#2C3640"),uWarm:L("#FFC47A"),uNeon:L("#FF1A0A"),uSteel:L("#2E3236"),uDark:L("#2A2420")},fragmentPars:`
varying vec4 vK;
uniform sampler2D uText; uniform float uPad;
uniform vec3 uStone, uSash, uGlass, uWarm, uNeon, uSteel, uDark;
float box1(float x, float a, float b, float aa) { return smoothstep(a - aa, a + aa, x) * (1.0 - smoothstep(b - aa, b + aa, x)); }
const float FH = ${zn.toFixed(2)}, CORN = ${Dn.toFixed(2)}, BAY = 3.3;`,fragmentMain:`
int kind = int(vK.x + 0.5);
if (kind == 0) {
  // brick wall. vK.y = metres along the edge, vK.z = height relative to the roof line, vK.w = edge length
  float s = vK.y, t = vK.z, len = vK.w, yb = vWorld.y - uPad;
  float as = max(fwidth(s), 1e-3), at = max(fwidth(t), 1e-3);
  float far = smoothstep(0.03, 0.12, as);             // fades fine detail with distance
  vec3 brick = vColor * (0.84 + 0.22 * fbm3(vec2(s, vWorld.y) * 0.3)) * (0.95 + 0.1 * vnoise(vec2(s * 3.0, vWorld.y * 9.0)));
  vec3 stone = uStone * (0.92 + 0.1 * fbm3(vec2(s, vWorld.y) * 0.8));
  float dC = min(s, len - s);
  // smooth limestone strips about 1 m wide up each corner, with fine joints; none on short jogs under 3 m
  float st = (1.0 - smoothstep(1.0 - as, 1.0 + as, dC)) * step(3.0, len);
  st *= 1.0 - (1.0 - far) * 0.25 * (1.0 - smoothstep(0.0, 0.08, abs(fract(vWorld.y / 0.55) - 0.5) - 0.45));
  // base storey, string courses over it and under the top floor, frieze and cornice
  float ft = -t - CORN, row = floor(ft / FH), cf = fract(ft / FH);
  float base = 1.0 - smoothstep(FH - 0.4 - at, FH - 0.4 + at, yb);
  st = max(st, base);
  st = max(st, box1(yb, FH - 0.4, FH + 0.15, at));
  st = max(st, box1(ft, FH - 0.25, FH + 0.1, at));
  st = max(st, step(-CORN, t));
  vec3 wall = mix(brick, stone, st);
  if (base > 0.5) wall *= 0.97 + 0.06 * step(0.5, fract(vWorld.y / 0.6));   // rusticated courses
  // dentils under the cornice
  wall = mix(wall, wall * 0.62, box1(t, -CORN, -CORN + 0.3, at) * step(0.5, fract(s / 0.3)) * (1.0 - far));
  // windows: a regular bay grid centred on each edge
  float sc = s - len * 0.5, cu = fract(sc / BAY + 0.5), cell = floor(sc / BAY + 0.5);
  float wx = box1(cu, 0.31, 0.69, as / BAY), r = clamp((cu - 0.5) / 0.19, -1.0, 1.0);
  float okC = step(1.9, dC) * step(0.0, ft);
  float win = 0.0, wv = 0.0, w0 = 0.0, w1 = 1.0;
  float ap = 1.0 - sqrt(max(0.0, 1.0 - r * r));
  if (base > 0.5) {
    // tall round-headed ground-floor windows in the limestone base
    w0 = FH - 1.0 - 0.7 * ap; w1 = -1.6;
    win = wx * box1(yb, w1, FH - 1.0 - 0.7 * ap, at) * step(yb, FH - 1.0 - 0.7 * ap);
    wv = (w0 - yb) / (w0 - w1);
  } else if (ft < FH * 1.0 && row < 0.5) {
    // the top floor: round-arched windows with a cream surround and keystone
    float top = 0.12 + (0.62 / FH) * ap;
    win = wx * box1(cf, top, 0.78, at / FH);
    wv = (cf - top) / (0.78 - top);
    float sur = box1(cu, 0.27, 0.73, as / BAY) * box1(cf, top - 0.05, 0.82, at / FH) * (1.0 - win);
    sur = max(sur, box1(cu, 0.47, 0.53, as / BAY) * box1(cf, 0.03, 0.14, at / FH));
    wall = mix(wall, stone, sur * okC);
  } else {
    win = wx * box1(cf, 0.22, 0.78, at / FH);
    wv = (cf - 0.22) / 0.56;
    float rb = floor(yb / FH);
    if (rb > 0.5 && rb < 2.5) {
      // stone surrounds on the second and third floors; triangular pediments over the second
      float sur = box1(cu, 0.27, 0.73, as / BAY) * box1(cf, 0.18, 0.82, at / FH) * (1.0 - win);
      float dx = abs(cu - 0.5) * BAY, dy = (0.2 - cf) * FH;
      float ped = rb < 1.5 ? step(0.0, dy) * step(dy, 0.75 * (1.0 - dx / 1.05)) : 0.0;
      wall = mix(wall, stone, max(sur, ped) * okC);
    }
  }
  win *= okC;
  if (win > 0.0) {
    float wu = (cu - 0.31) / 0.38;
    // white sash frame, a meeting rail and glazing bars (six over six), faded out with distance
    float fr = 1.0 - box1(wu, 0.08, 0.92, as / BAY * 3.0) * box1(wv, 0.06, 0.94, at / FH * 2.0);
    float bars = max(1.0 - smoothstep(0.0, 0.05, abs(fract(wu * 3.0 + 0.5) - 0.5)), 1.0 - smoothstep(0.0, 0.04, abs(fract(wv * 4.0 + 0.5) - 0.5)));
    fr = max(fr, bars * (1.0 - far));
    vec3 R = reflect(normalize(vWorld - uCamPos), n);
    vec3 gl = mix(uGlass, mix(uHorizon, uSkyMid, clamp(R.y * 1.5 + 0.3, 0.0, 1.0)), 0.16);
    wall = mix(wall, mix(gl, uSash, max(fr, far * 0.22)), win);
    float lit = step(0.58, hash2(vec2(cell + floor(len * 3.0), row + 11.0)));
    emissive += uWarm * 0.34 * win * lit * (1.0 - fr) * uNight;
  }
  albedo = wall;
} else if (kind == 1) {
  // grey standing-seam metal (seams across the building axis)
  float a = dot(vWorld.xz, vec2(${Lo}, ${Io}));
  float aa = max(fwidth(a), 1e-3);
  float seam = 1.0 - smoothstep(0.0, 0.05 + aa, abs(fract(a / 0.55) - 0.5) - 0.44);
  albedo = vColor * (0.92 + 0.08 * fbm3(vWorld.xz * 0.15)) * (1.0 - 0.12 * seam * (1.0 - smoothstep(0.05, 0.2, aa)));
} else if (kind == 2) {
  albedo = vColor * (0.92 + 0.1 * fbm3(vWorld.xz * 0.7 + vWorld.y * 0.9));
} else if (kind == 3) {
  // the BILTMORE letters: cut out of the quad, red by day, neon at night (the backs glow dimmer)
  vec4 tx = texture2D(uText, vK.yz, -1.0);
  if (tx.r < 0.4) discard;
  albedo = vColor;
  emissive += uNeon * (vK.w > 0.5 ? 0.35 : 1.0) * uNight;
} else if (kind == 4) {
  albedo = uSteel;
} else if (kind == 5) {
  // balustrade: top rail, bottom plinth and balusters with dark gaps between
  float rel = vK.w - vWorld.y, s = vK.y;
  float as = max(fwidth(s), 1e-3);
  float gap = box1(rel, 0.22, 0.88, 0.02) * box1(fract(s / 0.32), 0.62, 0.95, as / 0.32);
  albedo = mix(vColor, uDark, gap * (1.0 - smoothstep(0.05, 0.2, as)) * 0.85);
} else if (kind == 6) {
  // the portico's ground storey, west face: square windows and, in the middle, a pair of glazed doors.
  // vK.y = metres along the face (north to south), vK.w = top of the storey; h = height above the street.
  float s = vK.y, h = 4.6 - (vK.w - vWorld.y), as = max(fwidth(s), 1e-3), ah = max(fwidth(h), 1e-3);
  float sc = s - 12.4;                                               // 0 at the middle (PA = 12.4)
  vec3 wall = vColor * (0.92 + 0.1 * fbm3(vec2(s, vWorld.y) * 0.8));
  wall *= 0.97 + 0.06 * step(0.5, fract(vWorld.y / 0.6));            // rusticated courses like the main base
  float cu = fract(sc / 3.1 + 0.5), cell = abs(floor(sc / 3.1 + 0.5));
  float win = box1(cu, 0.3, 0.7, as / 3.1) * box1(h, 1.3, 3.0, ah) * step(0.5, cell) * step(cell, 3.5);
  float door = box1(abs(sc), 0.08, 1.7, as) * box1(h, 0.0, 3.1, ah);
  float glaze = max(win, door);
  // white frames: an outer border and, on the doors, a middle stile and a transom bar
  float fr = max(1.0 - box1(cu, 0.33, 0.67, as / 3.1) * box1(h, 1.4, 2.9, ah), 0.0) * win;
  fr = max(fr, door * max(1.0 - box1(abs(sc), 0.16, 1.62, as) * box1(h, 0.08, 3.02, ah), 1.0 - smoothstep(0.0, 0.06 + ah, abs(h - 2.45))));
  vec3 R = reflect(normalize(vWorld - uCamPos), n);
  vec3 gl = mix(uGlass, mix(uHorizon, uSkyMid, clamp(R.y * 1.5 + 0.3, 0.0, 1.0)), 0.16);
  albedo = mix(wall, mix(gl, uSash, fr), glaze);
  emissive += uWarm * 0.3 * glaze * (1.0 - fr) * uNight;
} else {
  albedo = vColor;
}
`})}var De={};Vt(De,{build:()=>Un,meta:()=>Kn});var Kn={key:"skiles",name:"Skiles Classroom Building",osmIds:["r302115"],anchor:[100,116],facts:["Accepted November 1959; architect Thomas Bradbury","Named in 1964 for math professor and dean W. V. Skiles","Home of the School of Mathematics and LMC","The courtyard ginkgo turns gold every fall"]},R0={PLAIN:0,BRICK:1,RIB:2,WIN:3,WAFFLE:4,PAVE:5,LAWN:6,ROOF:7,TERR:8,SIGN:9,STORE:10,LEAF:11},ze=Math.atan2(.8,84),Wo=Math.cos(ze),Ro=Math.sin(ze),Gn=57.9,Fn=88.5,yt=84.05,Q0=55.7,pt=15.3,U0=57.8,nt=15.05,gt=40.7,ot=65,zt=13.3,xt=41,G0=7.1,oe=3.7,_0=m=>G0+m*oe,vt=G0+4*oe,dt=vt+.55,Bt=_0(1)-.22,et=(m,g,r,L)=>[m,r,g,r,g,L,m,L],po="#B4704F",oo="#BF8164",Wt="#8F5440",Rt="#E8E6E0",qn="#C9C8C3",On="#A9A7A1",_n="#D0D0CC",Se="#E2E1DC",Jo="#1E2124",te="#B9B4A8";async function Un(m){let{THREE:g,look:r}=m,L=(m.quality?.detail??1)>=.7,W=(v,w)=>Gn+v*Wo-w*Ro,a0=(v,w)=>Fn+v*Ro+w*Wo,t0=(v,w)=>m.heightAt(W(v,w),a0(v,w)),d0=v=>{let w=new Float32Array(v.length);for(let Y=0;Y<v.length;Y+=2)w[Y]=W(v[Y],v[Y+1]),w[Y+1]=a0(v[Y],v[Y+1]);return w},E=(v,w,Y,J,V)=>{let w0=V===Math.max?-1/0:1/0;for(let M0=v;M0<=w+1e-6;M0+=Math.max(.5,(w-v)/12))for(let m0=Y;m0<=J+1e-6;m0+=Math.max(.5,(J-Y)/12))w0=V(w0,t0(M0,m0));return w0},l=E(-2,yt+2,-2,Q0+2,Math.min)-1.5,p=7,s0=()=>(p=p*16807%2147483647)/2147483647,_={p:[],n:[],c:[],a:[],q:[],i:[],nv:0},G=[255,255,255],Q=R0.PLAIN,o0=0,A0=[0,0,0,0],x=(v,w,Y=0,J=[0,0,0,0])=>{Q=v,o0=Y,G=[1,3,5].map(V=>parseInt(w.slice(V,V+2),16)),A0=J.map(V=>Math.round(Math.max(0,Math.min(1,V))*255))};function c0(v,w,Y,J,V,w0,M0,m0){return _.p.push(W(v,Y),w,a0(v,Y)),_.n.push(J*Wo-w0*Ro,V,J*Ro+w0*Wo),_.c.push(G[0],G[1],G[2]),_.a.push(M0,m0,o0,Q),_.q.push(A0[0],A0[1],A0[2],A0[3]),_.nv++}function l0(v,w,Y){let J=_.p,V=_.n,w0=J[v*3],M0=J[v*3+1],m0=J[v*3+2],t=J[w*3]-w0,n=J[w*3+1]-M0,s=J[w*3+2]-m0,u=J[Y*3]-w0,b=J[Y*3+1]-M0,k=J[Y*3+2]-m0;(n*k-s*b)*V[v*3]+(s*u-t*k)*V[v*3+1]+(t*b-n*u)*V[v*3+2]<0?_.i.push(v,Y,w):_.i.push(v,w,Y)}function b0(v,w,Y){let J=0,V=0,w0=0;for(let t=0;t<4;t++){let n=v[t],s=v[(t+1)%4];J+=(n[1]-s[1])*(n[2]+s[2]),V+=(n[2]-s[2])*(n[0]+s[0]),w0+=(n[0]-s[0])*(n[1]+s[1])}let M0=Math.hypot(J,V,w0)||1;J/=M0,V/=M0,w0/=M0,J*w[0]+V*w[1]+w0*w[2]<0&&(J=-J,V=-V,w0=-w0);let m0=v.map((t,n)=>c0(t[0],t[1],t[2],J,V,w0,Y?Y[n][0]:t[0]+t[2],Y?Y[n][1]:t[1]-G0));l0(m0[0],m0[1],m0[2]),l0(m0[0],m0[2],m0[3])}function i0(v,w,Y,J,V,w0,M0=0){let m0=Y-v,t=J-w,n=Math.hypot(m0,t);if(n<.01||w0<=V)return;let s=t/n,u=-m0/n,b=c0(v,V,w,s,0,u,M0,V-G0),k=c0(Y,V,J,s,0,u,M0+n,V-G0),e=c0(Y,w0,J,s,0,u,M0+n,w0-G0),y=c0(v,w0,w,s,0,u,M0,w0-G0);l0(b,k,e),l0(b,e,y)}function C0(v,w,Y=!0,J=[]){let V=n=>{let s=[];for(let u=0;u<n.length;u+=2)s.push(new g.Vector2(n[u],n[u+1]));return s},w0=V(v),M0=J.map(V),m0=Y?1:-1,t=_.nv;for(let n of[w0,...M0].flat())c0(n.x,w,n.y,0,m0,0,n.x,n.y);for(let n of g.ShapeUtils.triangulateShape(w0,M0))l0(t+n[0],t+n[1],t+n[2])}let D0=(v,w,Y,J,V,w0=!0)=>C0(et(v,w,Y,J),V,w0);function y0(v,w,Y,J,V,w0,M0="NESWT"){M0.includes("N")&&i0(v,Y,w,Y,V,w0),M0.includes("E")&&i0(w,Y,w,J,V,w0),M0.includes("S")&&i0(w,J,v,J,V,w0),M0.includes("W")&&i0(v,J,v,Y,V,w0),M0.includes("T")&&D0(v,w,Y,J,w0,!0),M0.includes("B")&&D0(v,w,Y,J,V,!1)}function x0(v,w,Y,J,V,w0,M0=!1){let m0=[];for(let t=0;t<w0;t++){let n=t/w0*Math.PI*2;m0.push(v+Math.cos(n)*Y,w+Math.sin(n)*Y)}for(let t=0;t<w0;t++){let n=(t+1)%w0;i0(m0[t*2],m0[t*2+1],m0[n*2],m0[n*2+1],J,V)}M0&&C0(m0,V,!0)}function S0(v,w,Y,J,V,w0=.05){let M0=Math.max(1,Math.ceil((w-v)/2.5)),m0=Math.max(1,Math.ceil((J-Y)/2.5)),t=_.nv;for(let n=0;n<=m0;n++)for(let s=0;s<=M0;s++){let u=v+(w-v)*s/M0,b=Y+(J-Y)*n/m0;c0(u,Math.max(V,t0(u,b)+w0),b,0,1,0,u,b)}for(let n=0;n<m0;n++)for(let s=0;s<M0;s++){let u=t+n*(M0+1)+s,b=u+1,k=u+M0+1,e=k+1;l0(u,k,b),l0(b,k,e)}}let L0=(v,w)=>{let Y=w[0]-v[0],J=w[1]-v[1],V=Math.hypot(Y,J),w0=Y/V,M0=J/V,m0=M0,t=-w0;return{len:V,es:w0,et:M0,ns:m0,nt:t,P:(n,s,u)=>[v[0]+w0*n-m0*u,s,v[1]+M0*n-t*u]}};function X0(v,w,Y,J,V={}){let w0=L0(v,w),{len:M0,P:m0}=w0,t=[w0.ns,0,w0.nt],n=V.hex||po,s=V.ww||1.2,u=V.wh||1.75,b=V.sill??.95,k=.3,e=[],y=0,C=0,c=-1,z=-1;if(V.P){let d=V.shift!==!1,H=d?V.n*2:V.n;y=d?V.P/2:V.P;let R=(H-1)*y+s,O=(M0-R)/2;C=O+s/2,c=O-.35,z=O+R+.35;for(let a of V.floors)for(let i=0;i<H;i++){if(d&&(i+a)%2)continue;let B=C+i*y,I=_0(a)+b;V.skip&&V.skip(B,a)||I<Y||I+u>J||e.push({u0:B-s/2,u1:B+s/2,y0:I,y1:I+u})}}let P=[...new Set([Y,J,...e.flatMap(d=>[d.y0,d.y1])])].sort((d,H)=>d-H);for(let d=0;d+1<P.length;d++){let H=P[d],R=P[d+1],O=e.filter(I=>I.y0<=H+1e-6&&I.y1>=R-1e-6),a=[...new Set([0,M0,...y?[c,z]:[],...O.flatMap(I=>[I.u0,I.u1])])].filter(I=>I>=0&&I<=M0).sort((I,o)=>I-o),i=null,B=()=>{i&&(x(R0.BRICK,n,i.z),b0([m0(i.u0,H,0),m0(i.u1,H,0),m0(i.u1,R,0),m0(i.u0,R,0)],t,[[i.u0-C,H-G0],[i.u1-C,H-G0],[i.u1-C,R-G0],[i.u0-C,R-G0]]),i=null)};for(let I=0;I+1<a.length;I++){let o=(a[I]+a[I+1])/2;if(O.some(h=>o>h.u0&&o<h.u1)){B();continue}let f=y&&o>c&&o<z?y:0;i&&i.z===f?i.u1=a[I+1]:(B(),i={u0:a[I],u1:a[I+1],z:f})}B()}for(let d of e)x(R0.WIN,"#FFFFFF",0,[s0(),s0(),0,0]),b0([m0(d.u0,d.y0,k),m0(d.u1,d.y0,k),m0(d.u1,d.y1,k),m0(d.u0,d.y1,k)],t,[[0,0],[s,0],[s,u],[0,u]]),x(R0.PLAIN,"#93583F"),b0([m0(d.u0,d.y0,0),m0(d.u0,d.y0,k),m0(d.u0,d.y1,k),m0(d.u0,d.y1,0)],[w0.es,0,w0.et]),b0([m0(d.u1,d.y0,0),m0(d.u1,d.y0,k),m0(d.u1,d.y1,k),m0(d.u1,d.y1,0)],[-w0.es,0,-w0.et]),x(R0.PLAIN,"#4A4642"),b0([m0(d.u0,d.y1,0),m0(d.u1,d.y1,0),m0(d.u1,d.y1,k),m0(d.u0,d.y1,k)],[0,-1,0]),x(R0.PLAIN,"#D2CDC2"),b0([m0(d.u0,d.y0,-.05),m0(d.u1,d.y0,-.05),m0(d.u1,d.y0,k),m0(d.u0,d.y0,k)],[0,1,0]),b0([m0(d.u0-.08,d.y0-.09,-.05),m0(d.u1+.08,d.y0-.09,-.05),m0(d.u1+.08,d.y0,-.05),m0(d.u0-.08,d.y0,-.05)],t)}function Z0(v,w,Y,J){let V=L0(v,w);x(R0.RIB,"#FFFFFF"),b0([V.P(0,Y,0),V.P(V.len,Y,0),V.P(V.len,J,0),V.P(0,J,0)],[V.ns,0,V.nt],[[0,Y-G0],[V.len,Y-G0],[V.len,J-G0],[0,J-G0]])}function O0(v,w,Y,J,V,w0,M0=On,m0=!1){let t=L0(v,w),{P:n,len:s}=t,u=-Y;if(x(R0.PLAIN,qn),b0([n(0,J,0),n(s,J,0),n(s,J,u),n(0,J,u)],[0,1,0]),x(R0.PLAIN,M0),b0([n(0,J-V,u),n(s,J-V,u),n(s,J,u),n(0,J,u)],[t.ns,0,t.nt]),x(R0.PLAIN,_n),b0([n(0,J-w0,0),n(s,J-w0,0),n(s,J-V,u),n(0,J-V,u)],[0,-1,0]),m0)for(let[b,k]of[[0,-1],[s,1]]){let e=[n(b,J-w0,0),n(b,J-V,u),n(b,J,u),n(b,J,0)];b0(e,[t.es*k,0,t.et*k])}}let tt=(v,w,Y)=>Y.forEach(J=>O0(v,w,1.07,J,.08,.22)),B0=(v,w,Y)=>O0(v,w,Y,dt,.55,.55,Se);function H0(v,w,Y,J=Jo){let V=Math.hypot(w[0]-v[0],w[1]-v[1]),w0=(w[0]-v[0])/V,M0=(w[1]-v[1])/V,m0=M0*.025,t=-w0*.025;x(R0.PLAIN,J);for(let s of[1,.5]){let u=v[0],b=v[1],k=w[0],e=w[1];b0([[u-m0,Y+s+.05,b-t],[k-m0,Y+s+.05,e-t],[k+m0,Y+s+.05,e+t],[u+m0,Y+s+.05,b+t]],[0,1,0]),b0([[u+m0,Y+s,b+t],[k+m0,Y+s,e+t],[k+m0,Y+s+.05,e+t],[u+m0,Y+s+.05,b+t]],[M0,0,-w0]),b0([[u-m0,Y+s,b-t],[k-m0,Y+s,e-t],[k-m0,Y+s+.05,e-t],[u-m0,Y+s+.05,b-t]],[-M0,0,w0])}if(U(et(Math.min(v[0],w[0])-.06,Math.max(v[0],w[0])+.06,Math.min(v[1],w[1])-.06,Math.max(v[1],w[1])+.06),Y+1.05,Y+.05,`rail${v[0].toFixed(1)}_${v[1].toFixed(1)}_${Y.toFixed(1)}`,!1),!L)return;let n=Math.max(1,Math.round(V/2.4));for(let s=0;s<=n;s++){let u=v[0]+w0*(V*s)/n,b=v[1]+M0*(V*s)/n;y0(u-.025,u+.025,b-.025,b+.025,Y,Y+1.05,"NESW")}}let I0=(v,w,Y)=>H0(v,w,Y,"#8E9296");function Z(v,w,Y){x(R0.PLAIN,Jo),x0(v,w,.1,Y,Y+.5,6),x0(v,w,.06,Y+.5,Y+3.4,6),x(R0.PLAIN,"#D9CFBD",0,[1,0,0,0]),x0(v,w,.19,Y+3.4,Y+3.85,6),x(R0.PLAIN,Jo),x0(v,w,.25,Y+3.85,Y+3.97,6,!0)}let z0=m.collide,h0=v=>`skiles:${v}`,U=(v,w,Y,J,V=!0)=>z0.addPolygon(d0(v),{top:w,bottom:Y,id:h0(J),walkable:V}),T0=(v,w,Y,J,V,w0)=>z0.addCircle(W(v,w),a0(v,w),Y,{top:J,bottom:V,id:h0(w0),walkable:!1},8);Z0([0,0],[U0,0],Bt,vt),tt([0,0],[U0,0],[_0(1),_0(2),_0(3)]),x(R0.BRICK,po),i0(0,0,pt,0,l,Bt),i0(xt,0,U0,0,l,Bt),x(R0.PLAIN,"#6E6C68");{let v=L0([xt,0],[U0,0]).P;b0([v(9,G0+1,-.03),v(10.6,G0+1,-.03),v(10.6,G0+1.8,-.03),v(9,G0+1.8,-.03)],[0,0,-1])}x(R0.PLAIN,te),i0(U0,Q0,0,Q0,l,G0-.2),Z0([U0,Q0],[0,Q0],G0-.2,vt),tt([U0,Q0],[0,Q0],[_0(1),_0(2),_0(3)]),x(R0.PLAIN,te),i0(0,Q0,0,0,l,G0),x(R0.STORE,"#FFFFFF"),i0(0,Q0,0,0,G0,Bt),X0([0,Q0],[0,0],Bt,vt,{P:3.45,n:12,floors:[1,2,3]}),X0([U0,nt],[pt,nt],Bt,vt,{P:3.45,n:12,floors:[1,2,3],hex:oo}),X0([pt,gt],[U0,gt],l+1,vt,{P:3.45,n:12,floors:[0,1,2,3],hex:oo,skip:(v,w)=>w===0&&pt+v>xt-1.5}),x(R0.BRICK,oo),i0(U0,0,U0,nt,_0(1),vt),i0(U0,gt,U0,Q0,_0(1),vt),x(R0.BRICK,po);for(let[v,w]of[[0,.6],[U0-.6,U0],[ot,ot+.6],[yt-.6,yt]])y0(v,w,-1.12,0,l,dt+.03,"NEWT"),y0(v,w,Q0,Q0+1.12,v<U0?l:_0(1)-.6,dt+.03,"SEWT");x(R0.WAFFLE,"#E6E1D3",0,[1,0,0,0]),D0(pt,xt,0,nt,Bt,!1),x(R0.BRICK,oo),i0(pt,0,pt,nt,l+1,Bt),i0(xt,nt,xt,0,l+1,Bt),i0(U0,nt,xt,nt,l+1,Bt),x(R0.PLAIN,Rt);let W0=[];for(let v of[21.48,28.64,35.8])for(let w of[1.6,8,nt-.35])W0.push([v,w,G0,Bt]);for(let v of[15.7,27.9,34.3,40.3])W0.push([pt-.3,v,G0,vt]);for(let v of[15.5,21.9,28.3,34.7,40.3])W0.push([U0+.3,v,_0(1),vt]);W0.forEach(([v,w,Y,J],V)=>{x0(v,w,.2,Y,J,10),T0(v,w,.2,J,Y-.5,`col${V}`)}),x(R0.STORE,"#FFFFFF"),i0(zt,nt,zt,gt,G0,_0(1)-.3),x(R0.BRICK,oo),i0(pt,nt,zt,nt,G0,vt),i0(zt,gt,pt,gt,G0,vt),X0([zt,nt],[zt,gt],_0(1)-.3,vt,{P:3.2,n:8,floors:[1,2,3],shift:!1,hex:oo,wh:2.1,sill:.4});for(let v of[1,2,3]){let w=_0(v);x(R0.TERR,"#D9D4CA"),D0(zt,pt,nt,gt,w),x(R0.WAFFLE,Rt),D0(zt,pt,nt,gt,w-.3,!1),x(R0.PLAIN,Rt),i0(pt,nt,pt,gt,w-.3,w),H0([pt-.1,nt],[pt-.1,20.6],w),H0([pt-.1,23],[pt-.1,gt],w),U(et(zt,pt,nt,gt),w,w-.3,`porch${v}`)}x(R0.WAFFLE,Rt),D0(zt,pt,nt,gt,vt,!1),x(R0.BRICK,oo),y0(pt,16.6,20.75,22.85,G0,vt,"NS"),y0(16.6,19.7,20.2,23.6,G0,vt+1,"NESW"),x(R0.PLAIN,"#D8CCB4"),i0(17.15,20.17,19.15,20.17,G0+.4,vt+.6),i0(19.73,20.75,19.73,23.05,G0+.4,vt+.6),i0(19.15,23.63,17.15,23.63,G0+.4,vt+.6),x(R0.PLAIN,Rt),y0(16.5,19.8,20.1,23.7,vt+1,vt+1.4,"NESWTB");for(let v of[1,2,3])y0(16.55,19.75,20.15,23.65,_0(v)-.25,_0(v)+.05,"NESW");U(et(pt,19.7,20.2,23.6),vt+1.4,l,"tower"),x(R0.BRICK,po),i0(U0,0,ot,0,l,_0(1)),i0(ot,Q0,U0,Q0,l,_0(1)),x(R0.TERR,"#D9D4CA"),D0(U0,ot,nt,gt,_0(1)),S0(U0,ot,0,nt,_0(1),.05),S0(U0,ot,gt,Q0,_0(1),.05),x(R0.BRICK,oo),i0(ot,Q0,ot,0,_0(1),vt);let k0=[[6,9],[46.5,49.5]];for(let v of[2,3]){let w=_0(v);x(R0.TERR,"#D9D4CA"),D0(U0,61,0,Q0,w),x(R0.WAFFLE,Rt),D0(U0,61,0,Q0,w-.3,!1),x(R0.PLAIN,Rt),i0(U0,gt,U0,nt,w-.3,w),i0(61,0,61,Q0,w-.3,w),i0(U0,0,61,0,w-.3,w),i0(61,Q0,U0,Q0,w-.3,w);for(let[J,V]of k0)x(R0.TERR,"#D9D4CA"),D0(61,ot,J,V,w),x(R0.WAFFLE,Rt),D0(61,ot,J,V,w-.3,!1),x(R0.PLAIN,Rt),i0(61,J,ot,J,w-.3,w),i0(ot,V,61,V,w-.3,w),H0([61,J+.05],[ot,J+.05],w),H0([61,V-.05],[ot,V-.05],w),U(et(61,ot,J,V),w,w-.3,`bridge${v}${J}`);H0([U0+.1,nt],[U0+.1,gt],w);let Y=v===2?[22.5,24]:[30,31.5];for(let[J,V]of[[0,k0[0][0]],[k0[0][1],k0[1][0]],[k0[1][1],Q0]].flatMap(([w0,M0])=>w0<Y[0]&&M0>Y[1]?[[w0,Y[0]],[Y[1],M0]]:[[w0,M0]]))H0([60.9,J],[60.9,V],w);H0([U0,.05],[61,.05],w),H0([U0,Q0-.05],[61,Q0-.05],w),U(et(U0,61,0,Q0),w,w-.3,`gallery${v}`)}for(let[v,w,Y,J,V]of[[1,61.1,62.9,30,24],[2,63.1,64.9,24,30]]){let M0=oe/21,m0=Math.sign(V-J),t=Math.abs(V-J)/21;for(let b=0;b<20;b++){let k=_0(v)+M0*(b+1),e=J+m0*t*b,y=e+m0*t,C=Math.min(e,y),c=Math.max(e,y);x(R0.TERR,"#A9A49A"),y0(w,Y,C,c,k-M0,k,m0<0?"S":"N"),x(R0.TERR,"#D3CEC4"),y0(w,Y,C,c,k-M0,k,"TB"),U(et(w,Y,C,c),k,k-.25,`sp${v}-${b}`)}x(R0.PLAIN,"#5A5D60");for(let b of[w-.02,Y+.02])b0([[b,_0(v)-.25,J],[b,_0(v+1)-.25,V],[b,_0(v+1),V],[b,_0(v),J]],[b<Y?-1:1,0,0]);let n=_0(v+1),s=m0<0?V-1.5:V,u=m0<0?V:V+1.5;x(R0.TERR,"#D9D4CA"),D0(61,ot,s,u,n),x(R0.WAFFLE,Rt),D0(61,ot,s,u,n-.3,!1),x(R0.PLAIN,Rt),i0(61,s,ot,s,n-.3,n),i0(ot,u,61,u,n-.3,n),U(et(61,ot,s,u),n,n-.3,`splanding${v}`),m0<0?H0([61,s+.05],[ot,s+.05],n):(H0([61,s+.05],[w-.1,s+.05],n),H0([ot,u-.05],[61,u-.05],n))}x(R0.WAFFLE,Rt),D0(U0,ot,0,Q0,vt,!1),x(R0.PLAIN,"#3A3D40"),y0(U0-.06,U0+.02,25,30.5,_0(2)-.78,_0(2)-.3,"NSB"),x(R0.SIGN,"#FFFFFF"),b0([[U0-.07,_0(2)-.75,25.05],[U0-.07,_0(2)-.75,30.45],[U0-.07,_0(2)-.33,30.45],[U0-.07,_0(2)-.33,25.05]],[-1,0,0],[[.3,.891],[1,.891],[1,1],[.3,1]]);let F0=Math.max(Bt,E(ot,yt,-1.2,0,Math.max)+.15),K0=Math.max(Bt,E(ot,yt,Q0,Q0+1.2,Math.max)+.15);if(x(R0.PLAIN,te),i0(ot,0,yt,0,l,F0),i0(yt,0,yt,Q0,l,Bt),i0(yt,Q0,ot,Q0,l,K0),Z0([ot,0],[yt,0],F0,vt),tt([ot,0],[yt,0],[_0(1),_0(2),_0(3)].filter(v=>v>F0)),Z0([yt,Q0],[ot,Q0],K0,vt),tt([yt,Q0],[ot,Q0],[_0(1),_0(2),_0(3)].filter(v=>v>K0)),X0([yt,0],[yt,Q0],Bt,vt,{P:2.9,n:12,floors:[1,2,3]}),x(R0.ROOF,"#9C9389"),C0(et(0,yt,0,Q0),dt,!0,[[pt,nt,pt,gt,U0,gt,U0,nt]]),B0([0,0],[yt,0],1.07),B0([yt,Q0],[0,Q0],1.07),B0([0,Q0],[0,0],.25),B0([yt,0],[yt,Q0],.25),B0([U0,nt],[pt,nt],.2),B0([pt,gt],[U0,gt],.2),x(R0.PLAIN,Se),i0(pt,nt,pt,gt,vt,dt),i0(U0,gt,U0,nt,vt,dt),x(R0.BRICK,po),y0(70,78.5,24.85,30.85,dt+2,dt+4,"NESWB"),x(R0.ROOF,"#8C857C"),D0(70,78.5,24.85,30.85,dt+4),x(R0.PLAIN,"#3E3E3C"),y0(70.5,78,25.35,30.35,dt-.05,dt+2,"NESW"),x(R0.BRICK,po),y0(67.6,69.95,26.6,29.1,dt-.05,dt+2.6,"NESWT"),x(R0.PLAIN,"#4A4642"),i0(67.57,28.4,67.57,27.3,dt,dt+2.1),U(et(70,78.5,24.85,30.85),dt+4,dt-.2,"penthouse"),U(et(67.6,69.95,26.6,29.1),dt+2.6,dt-.2,"roof-hut"),L){for(let[v,w]of[[7,6],[30,7],[50,48],[8,45],[76,8],[78,47]])x(R0.PLAIN,"#B5B3AE"),x0(v,w,.3,dt,dt+.55,8),x(R0.PLAIN,"#C8C6C0"),x0(v,w,.5,dt+.55,dt+.8,8,!0);x(R0.PLAIN,"#C9C7C1"),y0(36,37.8,5,6.2,dt,dt+1.1),y0(74,75.8,40,41.2,dt,dt+1.1)}x(R0.PAVE,"#8F8B83"),S0(zt,xt,nt,gt,G0+.02,.06),x(R0.TERR,"#D9D4CA"),S0(pt,xt,0,nt,G0+.02,.06),U(et(pt,xt,0,nt),G0+.02,G0-4,"breezeway"),U(et(zt,xt,nt,gt),G0+.02,G0-4,"court");let E0=46,A=G0+1.8;x(R0.BRICK,Wt),i0(xt,35.1,xt,nt,l+1,A+.3),i0(E0,35.1,E0,nt,A-.5,_0(1)),x(R0.PLAIN,"#C9C3B8"),D0(xt,xt+.3,nt,35.1,A+.3),x(R0.BRICK,Wt),i0(xt+.3,nt,xt+.3,35.1,A,A+.3),x(R0.LAWN,"#5E8A3E"),D0(xt+.3,E0,nt,35.1,A),x(R0.LEAF,"#3F5A2E");for(let[v,w]of[[16,21.5],[23,27],[28.5,34.4]])y0(xt+.8,E0-.4,v,w,A,A+1.1);y0(E0+.1,E0+1,nt+.6,34.4,_0(1),_0(1)+.9),x(R0.LAWN,"#6B9A45"),D0(E0+1,U0-2.5,nt,34.9,_0(1)),x(R0.PAVE,"#BEB8AC"),D0(E0,U0,34.9,gt,_0(1)),D0(U0-2.5,U0,nt,34.9,_0(1)),D0(E0,E0+1,nt,34.9,_0(1)),U(et(xt,E0,nt,35.1),A,l,"bed"),U(et(xt,xt+.3,nt,35.1),A+.3,l,"bed-wall"),U(et(E0,ot,nt,gt),_0(1),l,"terrace"),U(et(U0,ot,0,Q0),_0(1),l,"spine-floor"),U(et(E0+.1,E0+1,nt+.6,34.4),_0(1)+.9,_0(1),"hedge");{let V=t=>Math.max(G0+.02,E(t-.3,t,35.4,40.4,Math.max)+.06),w0=_0(1),M0=E0,m0=0;for(;w0-.175>V(M0)+.04&&m0<30;){w0-=.175;let t=M0,n=M0-.3;x(R0.TERR,"#A9A49A"),y0(n,t,35.4,40.4,G0-.5,w0,"W"),x(R0.TERR,"#D3CEC4"),y0(n,t,35.4,40.4,G0-.5,w0,"T"),U(et(n,t,35.4,40.4),w0,G0-1,`cstair${m0}`),x(R0.BRICK,Wt),y0(n,t,35.4-.3,35.4,G0-.5,w0+.6,"NWT"),M0=n,m0++}x(R0.BRICK,Wt),y0(E0,E0+.05,35.4-.3,40.4,_0(1),_0(1)+.6,"NT"),x(R0.TERR,"#A9A49A"),i0(E0,gt,E0,35.4-.3,G0-.5,_0(1)),U(et(M0,E0,35.4-.3,35.4),_0(1)+.6,G0-1,"cstair-cheek",!1)}x(R0.PLAIN,"#B7B1A6");for(let[v,w]of[[27.5,29],[31,38.8]])y0(v-.9,v+.9,w-.25,w+.25,G0,G0+.45),U(et(v-.9,v+.9,w-.25,w+.25),G0+.45,G0-.5,`bench${v}`);let D=-10.2,F=-7.8,e0=[2.7,15.3],f0=(v,w,Y)=>{let J=[],V=v;for(let[w0,M0]of[...Y].sort((m0,t)=>m0[0]-t[0]))w0>V&&J.push([V,Math.min(w0,w)]),V=Math.max(V,M0);return w>V&&J.push([V,w]),J.filter(([w0,M0])=>M0-w0>.05)},u0=[[15.6,18.6],[37.8,40.8]].map(([v,w])=>{let Y=E(v,w,D-.6,D,Math.min),J=Math.max(2,Math.round((G0+.02-Y)/.16));return{g0:v,g1:w,n:J,rise:(G0+.02-Y)/J,top:D+(J-1)*.3}}),g0=u0.map(v=>[v.g0-.3,v.g1+.3]),N0=(v,w,Y)=>{x(R0.PAVE,"#C4BEB2"),S0(v,w,Y,0,G0+.02,.06),U(et(v,w,Y,0),G0+.02,G0-4,`plaza${v.toFixed(1)}`)};for(let[v,w]of f0(0,xt,g0))N0(v,w,F);u0.forEach((v,w)=>N0(g0[w][0],Math.min(g0[w][1],xt),v.top)),x(R0.BRICK,Wt),i0(0,F,e0[1],F,l+2,G0+.02),i0(0,0,0,F,l+2,G0+.02),i0(xt,D,xt,0,l+2,G0+.02);for(let[v,w]of f0(0,xt,[e0,...g0])){let Y=E(v,w,D-.3,F,Math.min)-.3;x(R0.BRICK,Wt),y0(v,w,D,D+.3,Y,G0+.45,"NEWT"),i0(w,F,v,F,G0,G0+.4),x(R0.LEAF,"#4A6634"),y0(v+.05,w-.05,D+.35,F-.05,G0+.2,G0+.85,"NESWT"),U(et(v,w,D,F),G0+.85,Y-1,`nplanter${v.toFixed(1)}`)}for(let[v,w]of f0(0,xt,g0))I0([v,F+.1],[w,F+.1],G0+.02);for(let{g0:v,g1:w,n:Y,rise:J,top:V}of u0){for(let M0=0;M0<Y-1;M0++){let m0=V-M0*.3,t=m0-.3,n=G0+.02-J*(M0+1),s=E(v,w,t,m0,Math.min)-.3;x(R0.TERR,"#C9C4BA"),y0(v,w,t,m0,s,n,"NT"),U(et(v,w,t,m0),n,s-1,`nstair${v}-${M0}`)}let w0=E(v-.3,w+.3,D,V,Math.min)-.3;x(R0.BRICK,Wt),y0(v-.3,v,D,V,w0,G0+.45,"NEWT"),y0(w,w+.3,D,V,w0,G0+.45,"NEWT"),U(et(v-.3,v,D,V),G0+.45,w0-1,`ncheek${v}`,!1),U(et(w,w+.3,D,V),G0+.45,w0-1,`ncheek${w}`,!1),m.treeless.push(d0(et(v-.5,w+.5,D-1.5,V)))}if(L){x(R0.PLAIN,"#6B6E71");for(let v=0;v<6;v++){let w=3+v*1;y0(w-.03,w+.03,-6.6,-6.55,G0,G0+.85,"NESW"),y0(w-.03,w+.03,-5.85,-5.8,G0,G0+.85,"NESW"),y0(w-.03,w+.03,-6.6,-5.8,G0+.85,G0+.9,"NESWT")}U(et(2.9,8.1,-6.6,-5.8),G0+.9,G0,"bikes",!1)}x(R0.BRICK,Wt),y0(23.5,31.5,-4.3,-2.6,G0,G0+.6,"NESW"),x(R0.LEAF,"#4A6634"),y0(23.7,31.3,-4.1,-2.8,G0+.6,G0+1.1),U(et(23.5,31.5,-4.3,-2.6),G0+.6,G0-1,"planter");for(let[v,w,Y]of[[20.5,-4,G0+.02],[33,-4,G0+.02],[63,-4.4,Math.max(_0(1),t0(63,-4.4)+.05)]])Z(v,w,Y),T0(v,w,.12,Y+4,Y-1,`lamp${v}`);x(R0.PAVE,"#C4BEB2"),S0(U0,ot,-5,0,_0(1),.05),S0(U0,ot,Q0,Q0+3,_0(1),.05),x(R0.BRICK,Wt),i0(U0,-5,ot,-5,l+2,_0(1)),i0(U0,0,U0,-5,l+2,_0(1)),i0(ot,-5,ot,0,l+2,_0(1)),i0(U0,Q0+3,U0,Q0,l+2,_0(1)),i0(ot,Q0,ot,Q0+3,l+2,_0(1)),i0(ot,Q0+3,U0,Q0+3,l+2,_0(1)),U(et(U0,ot,-5,0),_0(1),l,"landing-n"),U(et(U0,ot,Q0,Q0+3),_0(1),l,"landing-s"),m.treeless.push(d0(et(U0-.5,ot+.5,Q0,Q0+4)));{let V=(_0(1)-9.2)/12,w0=.3,M0=-5-11*w0;for(let s=1;s<12;s++){let u=-5-(s-1)*w0,b=u-w0,k=_0(1)-V*s;x(R0.TERR,"#A7A39C"),y0(59.4,63.4,b,u,9.2-.3,k,"NT"),U(et(59.4,63.4,b,u),k,9.2-1,`nsp-${s}`)}x(R0.BRICK,Wt);for(let[s,u]of[[59.4-.3,59.4],[63.4,63.4+.3]]){let b=_0(1)+.45,k=9.2+V+.45,e=9.2-.3;b0([[s,b,-5],[u,b,-5],[u,k,M0],[s,k,M0]],[0,1,0]);for(let y of[s,u])b0([[y,e,-5],[y,e,M0],[y,k,M0],[y,b,-5]],[y===s?-1:1,0,0]);b0([[s,e,M0],[u,e,M0],[u,k,M0],[s,k,M0]],[0,0,-1]);for(let y=1;y<12;y++)U(et(s,u,-5-y*w0,-5-(y-1)*w0),_0(1)+.45-V*(y-1),e-1,`nspc${s}-${y}`,!1)}I0([U0+.05,-.2],[U0+.05,-4.95],_0(1)),I0([U0+.05,-4.95],[59.4-.35,-4.95],_0(1)),I0([63.4+.35,-4.95],[ot-.05,-4.95],_0(1)),I0([ot-.05,-4.95],[ot-.05,-.2],_0(1));let m0=(s,u,b,k,e,y)=>{let C=Math.ceil((e?u-s:k-b)/1),c=[];for(let z=0;z<=C;z++){let P=(e?s:b)+(e?u-s:k-b)*z/C;c.push(e?E(P,P,b,k,Math.max)+.05:E(s,u,P,P,Math.max)+.05)}for(let z=0;z<C;z++){let P=(e?s:b)+(e?u-s:k-b)*z/C,d=(e?s:b)+(e?u-s:k-b)*(z+1)/C,H=c[z],R=c[z+1],O=(I,o,f)=>e?[I,f,o]:[o,f,I],a=e?k:s,i=e?b:u;x(R0.BRICK,Wt),b0([O(P,a,l+2),O(d,a,l+2),O(d,a,R),O(P,a,H)],e?[0,0,1]:[-1,0,0]),x(R0.PLAIN,"#C9C3B8"),b0([O(P,a,H),O(d,a,R),O(d,a+(e?-.35:.35),R),O(P,a+(e?-.35:.35),H)],[0,1,0]),x(R0.LAWN,"#5E8A3E"),b0([O(P,a+(e?-.35:.35),H),O(d,a+(e?-.35:.35),R),O(d,i,R),O(P,i,H)],[0,1,0]);let B=e?et(P,d,b,k):et(s,u,P,d);U(B,Math.max(H,R),l,`${y}${z}`);{let I=Math.min(H,R),o=a+(e?-1.2:.4),f=a+(e?-.4:1.2);x(R0.LEAF,"#4A6634"),e?y0(P,d,o,f,I,I+.9,"NSTEW"):y0(o,f,P,d,I,I+.9,"EWTNS"),U(e?et(P,d,o,f):et(o,f,P,d),I+.9,I,`${y}h${z}`,!1)}}e&&(x(R0.BRICK,Wt),b0([[s,l+2,b],[s,l+2,k],[s,c[0],k],[s,c[0],b]],[-1,0,0])),m.treeless.push(d0(et(s,u,b,k)))},t=-14.1;m0(ot,yt,t,-9,!0,"nbank"),m0(yt,92.1,t,1,!1,"ebank"),m.treeless.push(d0(et(55,92.1,t,0)))}U(et(0,zt,0,Q0),dt,l,"west"),U(et(zt,pt,0,nt),dt,l,"nw"),U(et(zt,U0,gt,Q0),dt,l,"south"),U(et(pt,U0,0,nt),dt,Bt,"north"),U(et(xt,U0,0,nt),Bt,l,"room"),U(et(ot,yt,0,Q0),dt,l,"east"),U(et(U0,ot,0,Q0),dt,vt,"spine-roof"),U(et(ot-.05,ot,0,Q0),vt,_0(1),"spine-wall",!1);for(let[v,w]of[[0,.6],[U0-.6,U0],[ot,ot+.6],[yt-.6,yt]])U(et(v,w,-1.12,0),dt,l,`fin-n${v}`,!1),U(et(v,w,Q0,Q0+1.12),dt,l,`fin-s${v}`,!1);let K=new g.BufferGeometry;K.setAttribute("position",new g.Float32BufferAttribute(_.p,3)),K.setAttribute("normal",new g.Float32BufferAttribute(_.n,3)),K.setAttribute("color",new g.BufferAttribute(new Uint8Array(_.c),3,!0)),K.setAttribute("aW",new g.Float32BufferAttribute(_.a,4)),K.setAttribute("aP",new g.BufferAttribute(new Uint8Array(_.q),4,!0)),K.setIndex(_.nv>65535?new g.Uint32BufferAttribute(_.i,1):new g.Uint16BufferAttribute(_.i,1)),K.computeBoundingSphere();let n0=new g.Mesh(K,Yn(g,r));n0.matrixAutoUpdate=!1,n0.name="skiles:body",m.castShadow(n0);let r0=new g.Group;r0.name="landmark:skiles",r0.add(n0);let p0=[[54,18.6,0,.8],[28.5,20,0,.7],[22,28,1,1],[35.5,36.5,1,.95],[51.5,31.5,2,.8],[-4,-4,2,.9],[45.5,-3,2,.9]],q0=[];for(let[v,w,Y,J]of p0)q0.push(W(v,w),a0(v,w),Y,J);let Y0=m.anchors.landmarkTrees;return m.anchors.landmarkTrees=Y0?Float32Array.from([...Y0,...q0]):new Float32Array(q0),m.treeless.push(d0(et(-1.5,yt+1.5,-1.5,Q0+1.5)),d0(et(-.5,xt+.5,D-.5,0)),d0(et(U0-.5,ot+.5,-5.5,0))),r0}function Hn(m){let g=document.createElement("canvas");g.width=1024,g.height=512;let r=g.getContext("2d"),L=(a0,t0)=>`${a0} ${t0}px "Helvetica Neue", Helvetica, Arial, sans-serif`;r.textBaseline="middle",r.fillStyle="#3A3D40",r.fillRect(300,0,724,56),r.fillStyle="#F2F2F0",r.font=L(500,30),r.fillText("School of Literature, Media, and Communication",316,29,700);let W=new m.CanvasTexture(g);return W.anisotropy=4,W}function Yn(m,g){let r=L=>({value:g.linV(L)});return g.litMaterial({vertexColors:!0,uniforms:{uSign:{value:Hn(m)},uMortar:r("#D6CFC3"),uTile:r("#DCDCD6"),uGlass:r("#3B5C7E"),uAlu:r("#B8BCBF"),uBand:r("#5E4237"),uBlind:r("#E4E1D8"),uSlab:r("#A9A7A1"),uWhite:r("#E8E6E0")},vertexPars:`
attribute vec4 aW; attribute vec4 aP;
varying vec4 vW; varying vec4 vP;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP;`,fragmentPars:`
varying vec4 vW; varying vec4 vP;
uniform sampler2D uSign;
uniform vec3 uMortar, uTile, uGlass, uAlu, uBand, uBlind, uSlab, uWhite;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, Z = vW.z;
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 R = normalize(vWorld - uCamPos);
float rN = max(-dot(R, n), 0.04);
float fres = 0.2 + 0.6 * pow(1.0 - rN, 4.0);
vec3 refl = mix(uHorizon, uSkyMid, clamp(reflect(R, n).y * 1.6 + 0.15, 0.0, 1.0));
vec3 wc = vec3(1.0, 0.86, 0.66);   // interior light, warm white
float glow = 0.0;

if (kind == 1) {
  // ---- brick: running bond; inside each window column stack bond, framed by recessed half-brick strips (Z = column spacing)
  vec3 c = vColor * (0.92 + 0.14 * fbm3(vec2(u * 0.3, v * 0.2) + vWorld.xz * 0.05));
  float d = Z > 0.0 ? abs(fract(u / Z + 0.5) - 0.5) * Z : 9.0;
  float stack = step(d, 0.6);
  float cy = v / 0.0677, row = floor(cy);
  float cx = u / 0.2032 + 0.5 * mod(row, 2.0) * (1.0 - stack);
  vec3 bc = c * (0.84 + 0.3 * hash2(vec2(floor(cx), row)));
  float mort = max(thin(abs(fract(cy + 0.5) - 0.5) * 0.0677, 0.005, av), thin(abs(fract(cx + 0.5) - 0.5) * 0.2032, 0.005, au));
  bc = mix(bc, uMortar, mort * 0.75);
  c = mix(mix(c, uMortar, 0.1), bc, smoothstep(0.6, 2.0, 0.0677 / av));
  float strip = Z > 0.0 ? inside(d, 0.6, 0.7, au) : 0.0;
  c *= 1.0 - 0.4 * strip;
  albedo = c;
} else if (kind == 2) {
  // ---- ribbon facade: per floor a glazed-tile spandrel (with a louvre grille per 7.16 m bay), then the aluminium
  // ribbon window (mullions every 1.43 m, hopper strip at the bottom), then the sunshade slab (modelled)
  float fv = mod(v, 3.7), fl = floor(v / 3.7);
  float spd = 1.0 - step(1.08, fv);
  float hid = step(3.45, fv);
  vec3 tile = uTile * (0.94 + 0.08 * hash2(floor(vec2(u / 0.3, v / 0.13)) + 9.0));
  tile = mix(tile, uTile * 0.74, max(lines(u, 0.3, 0.006, au), lines(v, 0.13, 0.006, av)) * 0.6);
  float lv = inside(fv, 0.35, 0.6, av) * inside(abs(fract(u / 7.16) - 0.5) * 7.16, -1.0, 0.4, au);
  tile = mix(tile, vec3(0.16) * (1.0 + 0.8 * lines(fv, 0.06, 0.012, av)), lv);
  tile *= 1.0 - 0.25 * smoothstep(0.5, 0.0, fv);   // weathering under the slab drip
  float ci = floor(u / 1.43);
  vec3 gl = uGlass * (0.82 + 0.3 * hash2(vec2(ci, fl) + 5.0));
  gl = mix(gl, refl * 0.8, fres * 0.75);
  float mul = max(lines(u, 1.43, 0.035, au), max(thin(abs(fv - 1.58), 0.03, av), thin(abs(fv - 1.11), 0.035, av)));
  float on = step(0.45, hash2(vec2(floor(u / 2.86), fl) + 11.0));   // about 55% of rooms (two mullion bays each) lit
  gl *= mix(1.0, 0.75, (1.0 - on) * uNight);
  gl = mix(gl, uAlu, mul);
  vec3 c = mix(gl, tile, spd);
  albedo = mix(c, uSlab * 0.55, hid);
  wc = vec3(1.0, 0.92, 0.8);
  glow = (1.0 - spd) * (1.0 - hid) * (1.0 - mul) * (0.2 + 0.35 * smoothstep(2.2, 3.4, fv)) * (0.85 + 0.3 * hash2(vec2(floor(u / 7.16), fl) + 3.0)) * mix(0.06, 1.0, on);
} else if (kind == 3) {
  // ---- aluminium double-hung sash in a punched opening (u, v in the opening, 1.2 x 1.75 m); blinds, lit at random
  float fr = max(max(thin(min(u, 1.2 - u), 0.05, au), thin(min(v, 1.75 - v), 0.06, av)), thin(abs(v - 0.9), 0.035, av));
  float bl = step(1.75 - (0.25 + 0.9 * vP.y), v) * step(0.35, vP.y);
  vec3 inner = mix(vec3(0.05, 0.055, 0.06), uBlind * 0.8, bl);
  vec3 gl = mix(inner, refl * 0.7, fres * 0.55);
  albedo = mix(gl, uAlu, fr);
  float lit = step(vP.x, 0.32);
  glow = lit * (1.0 - fr) * (0.55 + 0.35 * bl);
} else if (kind == 4) {
  // ---- white waffle slab (or a flat soffit): 0.6 m coffers, round downlights on a 3.58 m grid that glow at night
  vec2 p = vWorld.xz;
  float aa = max(fwidth(p.x), 1e-4);
  float rib = max(step(0.5, vP.x), max(lines(p.x, 0.6, 0.06, aa), lines(p.y, 0.6, 0.06, aa)));   // x > 0.5: flat soffit
  vec3 c = vColor * mix(0.74, 1.0, rib);
  vec2 q = abs(fract(p / 3.58 + 0.5) - 0.5) * 3.58;
  float lp = 1.0 - smoothstep(0.13, 0.19, length(q));
  albedo = mix(c, vec3(0.95, 0.92, 0.82), lp);
  emissive += vec3(1.0, 0.85, 0.62) * lp * 2.2 * uNight;
  wc = vec3(1.0, 0.85, 0.62);
  glow = 0.05 * (1.0 - lp);   // the lit ceiling around the lamps
} else if (kind == 5) {
  // ---- paving: concrete squares framed by dark red brick bands on a 3.58 m grid (u, v = local s, t)
  vec2 p = vec2(u, v), q = abs(fract(p / 3.58 + 0.5) - 0.5) * 3.58;
  float aa = max(au, av);
  float bd = max(inside(q.x, -1.0, 0.15, aa), inside(q.y, -1.0, 0.15, aa));
  vec3 c = vColor * (0.88 + 0.14 * hash2(floor(p / 3.58) + 40.0)) * (0.86 + 0.18 * fbm3(p * 0.25));
  vec3 br = uBand * (0.85 + 0.3 * hash2(floor(p / vec2(0.2, 0.1)) + 77.0));
  albedo = mix(c, br, bd);
} else if (kind == 6) {
  // ---- lawn
  vec2 p = vWorld.xz;
  albedo = vColor * (0.78 + 0.35 * fbm3(p * 0.35)) * (0.9 + 0.15 * vnoise(p * 3.0));
} else if (kind == 7) {
  // ---- gravel-surfaced roof
  vec2 p = vWorld.xz;
  albedo = vColor * (0.9 + 0.16 * vnoise(p * 9.0)) * (0.85 + 0.22 * fbm3(p * 0.12));
} else if (kind == 8) {
  // ---- terrazzo and concrete floors, treads: speckles and joints every 1.8 m
  vec2 p = vWorld.xz;
  float aa = max(fwidth(p.x), 1e-4);
  albedo = vColor * (0.93 + 0.1 * hash2(floor(p * 24.0))) * (1.0 - 0.12 * max(lines(p.x, 1.8, 0.01, aa), lines(p.y, 1.8, 0.01, aa)));
} else if (kind == 9) {
  // ---- sign lettering from the canvas
  albedo = pow(texture(uSign, vec2(u, v)).rgb, vec3(2.2));
} else if (kind == 10) {
  // ---- storefront glazing between white pilotis: mullions every 1.5 m, a transom, lit at night
  float d = abs(fract(u / 7.16 + 0.5) - 0.5) * 7.16;
  float colm = inside(d, -1.0, 0.22, au);
  float mul = max(lines(u, 1.5, 0.03, au), thin(abs(v - 2.4), 0.04, av));
  vec3 gl = mix(vec3(0.07, 0.08, 0.085), refl * 0.7, fres * 0.6);
  albedo = mix(mix(gl, uAlu * 0.7, mul), uWhite, colm);
  glow = (1.0 - mul) * (1.0 - colm) * 0.5;
} else if (kind == 11) {
  // ---- clipped hedge and shrubs
  vec2 p = vWorld.xz + vWorld.y;
  albedo = vColor * (0.65 + 0.55 * fbm3(p * 1.7)) * (0.85 + 0.2 * vnoise(p * 6.0));
  shadeK *= 0.85;
} else {
  // ---- painted metal, stone and concrete; x lights it (lanterns)
  albedo = vColor * (0.94 + 0.1 * vnoise(vWorld.xz * 0.7 + vWorld.y * 0.5));
  emissive += vec3(1.0, 0.74, 0.42) * vP.x * 1.6 * uNight;
}
emissive += wc * glow * uNight;
`})}var $e={};Vt($e,{build:()=>Xn,meta:()=>jn});var jn={key:"dm_smith",name:"D. M. Smith Building",osmIds:["w42830677"],anchor:[202,112],facts:["Opened in 1923 as the Carnegie Physics Building","Georgia Tech's first Collegiate Gothic building: brick over a concrete frame","A $26M renovation kept the exterior and reopened it in January 2026"]},Ao=0,Dt=1,Ne=2,Le=3,Qt=4,Ie=5,vo=6,Vn=7,We=8,Re=Math.PI/180,ut=186.7,j0=188.2,bt=98,Nt=126,rt=94.9,st=129.3,mt=217.6,Tt=215.05,ft=8.2,Kt=ft/2,Te=42,ee=Math.tan(Te*Re);async function Xn(m){let{THREE:g}=m,r=m.look,L=t=>r.lin(t),W=m.heightAt,a0=m.collide,t0=t=>"dm_smith:"+t,d0=m.quality&&m.quality.detail||1,E=Zn(),l={brick:L("#8A4E3C"),brick2:L("#83493A"),stone:L("#CFC7B6"),slate:L("#5F6368"),dark:L("#2C2926"),wood:L("#3B2A1E"),conc:L("#B9B4A8"),block:L("#9E9C96"),mulch:L("#4A3426"),memb:L("#8F8E88"),lamp:L("#F3E6C4"),hvac:L("#A3A6A6"),glass:L("#2E3B45")},p=[];for(let t=bt;t<=Nt;t+=1)p.push(W(ut-.6,t));p.sort((t,n)=>t-n);let s0=p[p.length>>1],_=s0+.35,G=s0+1.6,Q=s0+13.6,o0=s0+8.7,A0=s0+9.6,x=s0+9.9,c0={B:[s0+.35,s0+1.45],b:[s0-.3,s0+1.3],1:[s0+2.4,s0+4.5],2:[s0+6.3,s0+8.4],3:[s0+10.2,s0+12.3]},l0=Q+Kt*ee;function b0(t,n){let s=t-ut,u=n-rt,b=st-n,k=-1/0;return s<=ft+1e-6&&(k=Math.max(k,Math.min(s,ft-s,u,b))),u<=ft+1e-6&&(k=Math.max(k,Math.min(u,ft-u,s))),b<=ft+1e-6&&(k=Math.max(k,Math.min(b,ft-b,s))),Q+ee*Math.max(0,k)}let i0=9231,C0=()=>(i0=i0*16807%2147483647,i0/2147483647);function D0(t,n,s,u,b,k,e){return{ox:t,oz:n,tx:s,tz:u,nx:b,nz:k,L:e,P:(y,C,c)=>[t+s*y+b*c,C,n+u*y+k*c],n:[b,0,k],t:[s,0,u],sub(y,C){return D0(t+s*y,n+u*y,s,u,b,k,C-y)}}}let y0=(t,n,s,u)=>D0(t,n,0,1,u,0,s-n),x0=(t,n,s,u)=>D0(n,t,1,0,0,u,s-n),S0=t=>[-t[0],-t[1],-t[2]],L0=[0,1,0],X0=[0,-1,0];function Z0(t,n=1.5){let s=1/0;for(let u=0;u<=t.L+1e-6;u+=.5)for(let b of[.2,n]){let k=t.P(Math.min(u,t.L),0,b);s=Math.min(s,W(k[0],k[2]))}return s-.6}function O0(t,n,s,u){let b=-1/0;for(let k=n;k<=s+1e-6;k+=.3){let e=t.P(Math.min(k,s),0,u);b=Math.max(b,W(e[0],e[2]))}return b}function tt(t,n,s,u,b){let k=1/0;for(let e=n;e<=s+1e-6;e+=.4)for(let y=u;y<=b+1e-6;y+=.4){let C=t.P(Math.min(e,s),0,Math.min(y,b));k=Math.min(k,W(C[0],C[2]))}return k}function B0(t,n,s,u,b,k,e,y,C,c=""){let z=(P,d)=>E.face(P,d,y,C);c.includes("front")||z([t.P(n,k,b),t.P(s,k,b),t.P(s,e,b),t.P(n,e,b)],t.n),c.includes("back")||z([t.P(n,k,u),t.P(s,k,u),t.P(s,e,u),t.P(n,e,u)],S0(t.n)),c.includes("left")||z([t.P(n,k,u),t.P(n,k,b),t.P(n,e,b),t.P(n,e,u)],S0(t.t)),c.includes("right")||z([t.P(s,k,u),t.P(s,k,b),t.P(s,e,b),t.P(s,e,u)],t.t),c.includes("top")||z([t.P(n,e,u),t.P(s,e,u),t.P(s,e,b),t.P(n,e,b)],L0),c.includes("bot")||z([t.P(n,k,u),t.P(s,k,u),t.P(s,k,b),t.P(n,k,b)],X0)}function H0(t,n,s,u,b=.24,k=.35,e=.6){if(d0<.6)return;B0(t,n-b/2,n+b/2,s-b/2,s+b/2,u-.05,u+k,l.stone,[Dt,0,0,0],"bot");let y=t.P(n,u+k+e,s),C=b/2-.02,c=u+k,z=[t.P(n-C,c,s-C),t.P(n+C,c,s-C),t.P(n+C,c,s+C),t.P(n-C,c,s+C)];for(let P=0;P<4;P++){let d=z[P],H=z[(P+1)%4],R=[(d[0]+H[0])/2-y[0],0,(d[2]+H[2])/2-y[2]];E.face([d,H,y],[R[0],.3,R[2]],l.stone,[Dt,0,0,0])}}function I0(t,n,s,u=.32,b=.42){if(d0<.6)return;let k=8,e=[],y=[];for(let C=0;C<k;C++){let c=C/k*Math.PI*2;e.push(t.P(n+Math.cos(c)*u,s+Math.sin(c)*b,.08)),y.push(t.P(n+Math.cos(c)*u,s+Math.sin(c)*b,-.02))}E.face(e,t.n,l.stone,[Dt,0,0,0]);for(let C=0;C<k;C++){let c=(C+1)%k,z=(C+.5)/k*Math.PI*2;E.face([y[C],y[c],e[c],e[C]],[t.tx*Math.cos(z),Math.sin(z),t.tz*Math.cos(z)],l.stone,[Dt,0,0,0])}}function Z(t,n,s,u,b={}){let k=t.L,e=b.kind??Ao,y=b.col||l.brick,C=b.q||0,c=b.qt??Q+.5,z=[0,k],P=[n,s];for(let a of u)z.push(a.a0,a.a1),P.push(a.y0,a.y1),a.s&&(z.push(a.a0-a.s,a.a1+a.s),P.push(a.y0-a.sb,a.y1+a.s));let d=(a,i,B)=>{let I=a.filter(o=>o>=i-1e-6&&o<=B+1e-6).map(o=>Math.min(B,Math.max(i,o))).sort((o,f)=>o-f);return I.filter((o,f)=>f===0||o-I[f-1]>1e-4)},H=d(z,0,k),R=d(P,n,s),O=(a,i)=>{for(let B of u)if(a>B.a0&&a<B.a1&&i>B.y0&&i<B.y1)return-1;for(let B of u)if(B.s&&a>B.a0-B.s&&a<B.a1+B.s&&i>B.y0-B.sb&&i<B.y1+B.s)return 1;return 0};for(let a=0;a<R.length-1;a++){let i=R[a],B=R[a+1],I=(i+B)/2,o=0;for(;o<H.length-1;){let f=O((H[o]+H[o+1])/2,I),h=o+1;for(;h<H.length-1&&O((H[h]+H[h+1])/2,I)===f;)h++;if(f>=0){let M=H[o],T=H[h],N=f?[Dt,0,0,0]:[e,0,0,0],q=f?l.stone:y;E.face([t.P(M,i,0),t.P(T,i,0),t.P(T,B,0),t.P(M,B,0)],t.n,q,N,[[M,k,C,c],[T,k,C,c],[T,k,C,c],[M,k,C,c]])}o=h}}for(let a of u)z0(t,a)}function z0(t,n){let{a0:s,a1:u,y0:b,y1:k}=n,e=n.dp??.22,y=u-s,C=k-b;if(n.hole)return;let c=[Dt,0,0,0];E.face([t.P(s,b,0),t.P(s,b,-e),t.P(s,k,-e),t.P(s,k,0)],t.t,l.stone,c),E.face([t.P(u,b,0),t.P(u,b,-e),t.P(u,k,-e),t.P(u,k,0)],S0(t.t),l.stone,c),E.face([t.P(s,k,0),t.P(u,k,0),t.P(u,k,-e),t.P(s,k,-e)],X0,l.stone,c),E.face([t.P(s,b,0),t.P(u,b,0),t.P(u,b,-e),t.P(s,b,-e)],L0,l.stone,c);let z=n.glass||{},P=n.door?[Ie,0,0,0]:[Le,z.leaves||2,z.lites||35,z.lit||0];E.face([t.P(s,b,-e),t.P(u,b,-e),t.P(u,k,-e),t.P(s,k,-e)],t.n,n.door?l.wood:l.glass,P,[[0,y,0,C],[y,y,0,C],[y,y,C,C],[0,y,C,C]]),n.sill&&d0>.5&&B0(t,s-.1,u+.1,-.02,.07,b-.1,b,l.stone,c,"back")}function h0(t,n,s){let u=[];for(let[b,k,e=1.7,y=2]of s)for(let C of k){let c=C==="B"?Math.min(e,1.6):e,z=b-n-c/2,P=z+c,[d,H]=c0[C];if((C==="B"||C==="b")&&O0(t,z-.1,P+.1,.35)>d-.3)continue;let R=C0()<(C==="B"?.15:.55)?.45+.4*C0():0;u.push({a0:z,a1:P,y0:d,y1:H,s:.18,sb:.16,dp:C==="B"?.16:.22,sill:C!=="B",glass:{leaves:y,lites:C==="B"?33:y===1?25:35,lit:R}})}return u}function U(t,n,s,u,b,k,e=[],y={}){let C=h0(t,n,k).concat(e);for(let[c,z,P]of b){let d=c-n,H=z-n,R=t.sub(d,H),O=C.filter(a=>(a.a0+a.a1)/2>d&&(a.a0+a.a1)/2<H).map(a=>({...a,a0:a.a0-d,a1:a.a1-d}));Z(R,s,u,O,{...y,q:P})}}function T0(t,n,s,u,b){let k=[];for(let c=0;c<=t.L+1e-6;c+=.25)k.push([Math.min(c,t.L),s(Math.min(c,t.L))]);let e=1/0;for(let c of k)e=Math.min(e,c[1]);Z(t,n,e,u,{q:b,qt:e+2});let y=[t.P(0,e,0),t.P(t.L,e,0)],C=[[0,t.L,b,e+2],[t.L,t.L,b,e+2]];for(let c=k.length-1;c>=0;c--)y.push(t.P(k[c][0],k[c][1],0)),C.push([k[c][0],t.L,b,e+2]);k.some(c=>c[1]>e+.001)&&E.face(y,t.n,l.brick,[Ao,0,0,0],C)}function W0(t){let n=[Dt,0,0,0],s=.05,u=[];for(let k=0;k<t.L-.2;k+=1)u.push(k===0?-s:k);u.push(t.L+s);let b=u.map(k=>{let e=t.P(k,0,s);return W(e[0],e[2])});for(let k=0;k<u.length-1;k++){let e=u[k],y=u[k+1],C=b[k],c=b[k+1];E.face([t.P(e,C-.4,s),t.P(y,c-.4,s),t.P(y,c+.28,s),t.P(e,C+.28,s)],t.n,l.stone,n),E.face([t.P(e,C+.28,0),t.P(y,c+.28,0),t.P(y,c+.28,s),t.P(e,C+.28,s)],L0,l.stone,n)}}function k0(t,n,s,u,b,k,e=Kt,y=!0){let C=(s-n)/2,c=(n+s)/2,z=Math.tan(u*Re),P=Q+C*z,d=.32,H=.22,R=B=>[B-n,s-n,b,Q+d+.4];if(E.face([t.P(n,Q,0),t.P(s,Q,0),t.P(s,Q+d,0),t.P(c,P+d,0),t.P(n,Q+d,0)],t.n,l.brick,[Ao,0,0,0],[R(n),R(s),R(s),R(c),R(n)]),k){for(let B of[n,s])E.face([t.P(B,Q,0),t.P(c,P,0),t.P(c,P,-e),t.P(B,Q,-e)],[t.t[0]*Math.sign(B-c),1.2,t.t[2]*Math.sign(B-c)],l.slate,[Ne,0,0,0]);E.face([t.P(n,Q,-e),t.P(s,Q,-e),t.P(c,P,-e)],S0(t.n),l.brick,[Ao,0,0,0],[R(n),R(s),R(c)])}let O=[Dt,0,0,0],a=.08,i=-.42;for(let B of[n-.08,s+.08]){let I=Q+d,o=Q+d+H,f=P+d+H;E.face([t.P(B,o,a),t.P(c,f,a),t.P(c,f,i),t.P(B,o,i)],[0,1,0],l.stone,O),E.face([t.P(B,I,a),t.P(c,P+d,a),t.P(c,f,a),t.P(B,o,a)],t.n,l.stone,O),E.face([t.P(B,Q-.05,i),t.P(c,P-.05,i),t.P(c,f,i),t.P(B,o,i)],S0(t.n),l.stone,O),E.face([t.P(B,I,0),t.P(c,P+d,0),t.P(c,P+d,a),t.P(B,I,a)],X0,l.stone,O)}for(let[B,I]of[[n-.16,n+.5],[s-.5,s+.16]])B0(t,B,I,-.48,.12,Q-.45,Q+d+.42,l.stone,O),H0(t,(B+I)/2,-.18,Q+d+.42);H0(t,c,-.17,P+d+H-.05,.28,.4,.7),y&&I0(t,c,Q+(P-Q)*.42,Math.min(.34,C*.16),Math.min(.45,C*.21))}function F0(t,n,s){let{wf:u,p:b,cant:k,y0:e,y1:y,ch:C,tiers:c,nf:z,ns:P=0}=s,d=k?u+2*b:u,H=[n-d/2,0],R=[n-u/2,b],O=[n+u/2,b],a=[n+d/2,0],i=(j,v0)=>{let X=v0[0]-j[0],P0=v0[1]-j[1],$0=Math.hypot(X,P0),V0=X/$0,J0=P0/$0,at=J0,it=-V0;at*((j[0]+v0[0])/2-n)+it*((j[1]+v0[1])/2-b*.4)<0&&(at=-at,it=-it);let Mt=t.P(j[0],0,j[1]);return D0(Mt[0],Mt[2],t.tx*V0+t.nx*J0,t.tz*V0+t.nz*J0,t.tx*at+t.nx*it,t.tz*at+t.nz*it,$0)},B=(j,v0)=>{let X=[],$0=(j.L-.16*(v0+1))/v0;if(v0<1||$0<.3)return X;for(let V0 of c)for(let J0=0;J0<v0;J0++){let at=.16+J0*($0+.16),it=C0()<.55?.5+.35*C0():0;X.push({a0:at,a1:at+$0,y0:c0[V0][0],y1:c0[V0][1],dp:.12,glass:{leaves:1,lites:34,lit:it}})}return X};[[H,R],[R,O],[O,a]].forEach(([j,v0],X)=>{let P0=i(j,v0);Z(P0,e,y,B(P0,X===1?z:k?P:0),{kind:Dt,col:l.stone})});let o=[Dt,0,0,0],f=.09,h=y+.24,M=[[H[0]-f,0],[R[0]-f,R[1]+f],[O[0]+f,O[1]+f],[a[0]+f,0]],T=[H,R,O,a];E.face(M.map(([j,v0])=>t.P(j,h,v0)),L0,l.stone,o);for(let j=0;j<3;j++){let v0=M[j],X=M[j+1],P0=T[j],$0=T[j+1],V0=i(P0,$0).n;E.face([t.P(v0[0],y,v0[1]),t.P(X[0],y,X[1]),t.P(X[0],h,X[1]),t.P(v0[0],h,v0[1])],V0,l.stone,o),E.face([t.P(P0[0],y,P0[1]),t.P($0[0],y,$0[1]),t.P(X[0],y,X[1]),t.P(v0[0],y,v0[1])],X0,l.stone,o)}let N=e-C,q=[n-u*.32,0],S=[n+u*.32,0],$=(j,v0)=>t.P(j[0],v0,j[1]);E.face([$(R,e),$(O,e),$(S,N),$(q,N)],[t.nx,-1,t.nz],l.stone,o),E.face([$(H,e),$(R,e),$(q,N)],[-t.tx+t.nx,-1,-t.tz+t.nz],l.stone,o),E.face([$(O,e),$(a,e),$(S,N)],[t.tx+t.nx,-1,t.tz+t.nz],l.stone,o)}function K0(t,n,s,u){let{w:b,p:k,aw:e,ah:y,cols:C,ped:c}=u,z=e/2,P=s+y-z,d=s+y+.45,H=.3,R=[Dt,0,0,0],O=10,a=[];for(let S=0;S<=O;S++){let $=Math.PI-S/O*Math.PI;a.push([n+Math.cos($)*z,P+Math.sin($)*z])}let i=[[n-b/2,s],[n-z,s],...a,[n+z,s],[n+b/2,s],[n+b/2,d],[n-b/2,d]],B=i.map(([S,$])=>new g.Vector2(S,$));for(let[S,$,j]of g.ShapeUtils.triangulateShape(B,[]))E.face([t.P(i[S][0],i[S][1],k),t.P(i[$][0],i[$][1],k),t.P(i[j][0],i[j][1],k)],t.n,l.stone,R);let I=[[n-z,s],...a,[n+z,s]];for(let S=0;S<I.length-1;S++){let[$,j]=I[S],[v0,X]=I[S+1],P0=(j+X)/2,$0=n-($+v0)/2,V0=P0>P?P-P0:0;E.face([t.P($,j,k),t.P(v0,X,k),t.P(v0,X,-H),t.P($,j,-H)],[t.tx*$0,V0,t.tz*$0],l.stone,R)}E.face([t.P(n-z,s,-H),t.P(n+z,s,-H),t.P(n+z,P,-H),t.P(n-z,P,-H)],t.n,l.wood,[Ie,0,0,0]);let o=a.map(([S,$])=>t.P(S,$,-H)),f=a.map(([S,$])=>[S-(n-z),e,$-P,z]);E.face(o,t.n,l.glass,[Le,1,42,.9],f),E.face([t.P(n-b/2,s,0),t.P(n-b/2,s,k),t.P(n-b/2,d,k),t.P(n-b/2,d,0)],S0(t.t),l.stone,R),E.face([t.P(n+b/2,s,0),t.P(n+b/2,s,k),t.P(n+b/2,d,k),t.P(n+b/2,d,0)],t.t,l.stone,R);let h=s+y-.02,M=k*.45;B0(t,n-.025,n+.025,M-.025,M+.025,h-.4,h,l.dark,[Qt,0,0,0],"bot"),B0(t,n-.15,n+.15,M-.15,M+.15,h-.85,h-.4,l.lamp,[We,0,0,0]);let T=C?.55:.3,N=C?k+.62:k+.12,q=b/2+.12;if(B0(t,n-q,n+q,0,N,d,d+T,l.stone,R,"back top"),c){let S=d+T,$=S+c;E.face([t.P(n-q,S,N),t.P(n+q,S,N),t.P(n,$,N)],t.n,l.stone,R),E.face([t.P(n-q,S,N),t.P(n,$,N),t.P(n,$,0),t.P(n-q,S,0)],[-t.tx,1.5,-t.tz],l.stone,R),E.face([t.P(n+q,S,N),t.P(n,$,N),t.P(n,$,0),t.P(n+q,S,0)],[t.tx,1.5,t.tz],l.stone,R),I0(D0(t.ox+t.nx*N,t.oz+t.nz*N,t.tx,t.tz,t.nx,t.nz,t.L),n,S+c*.42,.22,.28)}else E.face([t.P(n-q,d+T,0),t.P(n+q,d+T,0),t.P(n+q,d+T,N),t.P(n-q,d+T,N)],L0,l.stone,R);if(C)for(let S of[-1,1]){let $=n+S*(b/2-.36),j=k+.33,v0=.19,X=8;B0(t,$-.27,$+.27,j-.27,j+.27,s-.02,s+.28,l.stone,R,"bot"),B0(t,$-.27,$+.27,j-.27,j+.27,d-.24,d,l.stone,R,"top");for(let P0=0;P0<X;P0++){let $0=P0/X*Math.PI*2,V0=(P0+1)/X*Math.PI*2,J0=($0+V0)/2,at=(it,Mt)=>t.P($+Math.cos(it)*v0,Mt,j+Math.sin(it)*v0);E.face([at($0,s+.28),at(V0,s+.28),at(V0,d-.24),at($0,d-.24)],[t.tx*Math.cos(J0)+t.nx*Math.sin(J0),0,t.tz*Math.cos(J0)+t.nz*Math.sin(J0)],l.stone,R)}}return d+T+(c||0)}function E0(t,n,s,u,b,k,e,y,C,c){for(let i=0;i<4&&e;i++)e=Math.max(e,Math.ceil((k-A(t,n,b+e*y))/.18));let z=e?(k-A(t,n,b+e*y))/e:0,P=s/2,d=[k];for(let i=1;i<e;i++)d.push(k-i*z);let H=[u,b];for(let i=1;i<e;i++)H.push(b+i*y);let R=e?b+(e-1)*y+y:b,O=tt(t,n-P-(C?.35:0),n+P+(C?.35:0),u,R+.3)-.35,a=[vo,0,0,0];for(let i=0;i<d.length;i++){let B=H[i],I=i+1<H.length?H[i+1]:R,o=d[i],f=i+1<d.length?d[i+1]:O;if(E.face([t.P(n-P,o,B),t.P(n+P,o,B),t.P(n+P,o,I),t.P(n-P,o,I)],L0,l.conc,a),E.face([t.P(n-P,f,I),t.P(n+P,f,I),t.P(n+P,o,I),t.P(n-P,o,I)],t.n,l.conc,a),!C)for(let M of[-1,1])E.face([t.P(n+M*P,O,B),t.P(n+M*P,O,I),t.P(n+M*P,o,I),t.P(n+M*P,o,B)],[t.tx*M,0,t.tz*M],l.conc,a);let h=t.P(n,0,(B+I)/2);a0.addBox(h[0],h[2],Math.abs(t.tx)>.5?P:(I-B)/2,Math.abs(t.tx)>.5?(I-B)/2:P,0,{top:o,bottom:O,id:t0(c)})}if(C){let i=[Dt,0,0,0],B=k-e*z;for(let I of[-1,1]){let o=n+I*P,f=n+I*(P+.32),h=k+.85,M=B+.5;for(let[N,q]of[[o,[-t.tx*I,0,-t.tz*I]],[f,[t.tx*I,0,t.tz*I]]])E.face([t.P(N,O,u),t.P(N,O,R),t.P(N,M,R),t.P(N,h,b),t.P(N,h,u)],q,l.stone,i);E.face([t.P(o,h,u),t.P(f,h,u),t.P(f,h,b),t.P(o,h,b)],L0,l.stone,i),E.face([t.P(o,h,b),t.P(f,h,b),t.P(f,M,R),t.P(o,M,R)],[t.nx,3,t.nz],l.stone,i),E.face([t.P(o,O,R),t.P(f,O,R),t.P(f,M,R),t.P(o,M,R)],t.n,l.stone,i);let T=t.P((o+f)/2,0,(u+R)/2);a0.addBox(T[0],T[2],Math.abs(t.tx)>.5?.16:(R-u)/2,Math.abs(t.tx)>.5?(R-u)/2:.16,0,{top:h,bottom:O,id:t0(c)})}}return R}function A(t,n,s){let u=t.P(n,0,s+.2);return W(u[0],u[2])}function D(t,n,s,u,b){let k=A(t,n,s+u*b)+u*.165,e=O0(t,n-1,n+1,.3);return Math.max(k,e+.34)}let F=(t,n)=>{try{n()}catch(s){m.report(`dm_smith ${t}`,s)}},e0=113.6,f0={};F("west",()=>{let t=y0(ut,bt,Nt,-1),n=Z0(t),s=.32,u=.7,b=.6,k=1,e=D(t,e0-bt,u+b,k,s),y={a0:e0-bt-1,a1:e0-bt+1,y0:e,y1:e+3.3,hole:!0};U(t,bt,n,Q,[[bt,99.6,1],[99.6,106,3],[106,122,0],[122,Nt,3]],[[98.75,"123",.7,1],[102.8,"B1"],[107.6,"B123"],[110.4,"B123"],[e0,"23",1.4],[116.8,"B123"],[119.6,"B123"],[124,"B1",1.4]],[y]),W0(t),k0(t,99.6-bt,106-bt,48,3,!0),k0(t,122-bt,Nt-bt,57,3,!0),F0(t,102.8-bt,{wf:2.6,p:.8,cant:!0,y0:c0[2][0]-.45,y1:c0[3][1]+.45,ch:1,tiers:"23",nf:3,ns:1}),F0(t,124-bt,{wf:1.7,p:.5,cant:!0,y0:c0[2][0]-.5,y1:c0[3][1]+.45,ch:.8,tiers:"23",nf:3}),K0(t,e0-bt,e,{w:4,p:u,aw:2,ah:3.3,cols:!0,ped:.85}),f0.w=E0(t,e0-bt,4.2,-.3,u+b,e,k,s,!1,"wsteps");let C=t.P(e0-bt,0,u/2+.3);a0.addBox(C[0],C[2],u/2+.3,2.15,0,{top:e+5.3,bottom:e-1,id:t0("wportico")});for(let[c,z,P,d]of[[rt,bt,bt,-1],[Nt,st,Nt,1]]){let H=y0(j0,c,z,-1),R=Z0(H),O=(c+z)/2,a=h0(H,c,[[O,"B123",.75,1]]);T0(H,R,B=>b0(j0,c+B),a,d<0?1:2);let i=x0(P,ut,j0,d);T0(i,Z0(i),B=>b0(ut+B,P),[],1),W0(H),W0(i)}});let u0=201.1,g0=u0+2.1,N0=u0+10.5,K=null;F("south",()=>{let t=x0(st,j0,mt,1),n=Z0(t),s=.32,u=.7,b=1.4,k=4,e=D(t,u0-j0,u+b,k,s),y={a0:u0-j0-1,a1:u0-j0+1,y0:e,y1:e+3.3,hole:!0};U(t,j0,n,Q,[[j0,190.2,1],[190.2,193.8,3],[193.8,208.4,0],[208.4,215.2,3],[215.2,mt,2]],[[189.25,"B123",.7,1],[192,"B1",1.4],[195.3,"B123"],[198,"B123"],[u0,"23",1.4],[204.2,"123"],[206.9,"123"],[211.8,"1"],[216.35,"B123",.7,1]],[y]),W0(t),k0(t,190.2-j0,193.8-j0,57,3,!0),k0(t,208.4-j0,215.2-j0,46,3,!0),F0(t,192-j0,{wf:1.6,p:.5,cant:!0,y0:c0[2][0]-.5,y1:c0[3][1]+.45,ch:.8,tiers:"23",nf:3}),F0(t,211.8-j0,{wf:2.6,p:.8,cant:!0,y0:c0[2][0]-.45,y1:c0[3][1]+.45,ch:1,tiers:"23",nf:3,ns:1}),K0(t,u0-j0,e,{w:3.9,p:u,aw:2,ah:3.3,cols:!0,ped:.85}),f0.s=E0(t,u0-j0,4.2,-.3,u+b,e,k,s,!1,"ssteps");let C=t.P(u0-j0,0,u/2+.3);a0.addBox(C[0],C[2],2.05,u/2+.3,0,{top:e+5.3,bottom:e-1,id:t0("sportico")});let c=W(N0,st+1),z=Math.min(e-.05,c+.03);K=i=>e+(z-e)*Math.min(1,Math.max(0,(i-g0)/(N0-g0)));let P=tt(t,g0-j0,N0-j0,0,2.4)-.35,d=[vo,0,0,0],H=[Dt,0,0,0],R=(i,B,I,o,f,h,M,T,N,q)=>{if(E.face([t.P(i,f,I),t.P(B,h,I),t.P(B,h,o),t.P(i,f,o)],L0,M,T),N)for(let S of[I,o])E.face([t.P(i,P,S),t.P(B,P,S),t.P(B,h,S),t.P(i,f,S)],S===I?S0(t.n):t.n,M,T);q.includes(0)&&E.face([t.P(i,P,I),t.P(i,P,o),t.P(i,f,o),t.P(i,f,I)],S0(t.t),M,T),q.includes(1)&&E.face([t.P(B,P,I),t.P(B,P,o),t.P(B,h,o),t.P(B,h,I)],t.t,M,T)},O=g0-j0,a=N0-j0;R(O,a,.06,1.9,e,z,l.conc,d,!1,[1]),R(O,a,1.9,2.2,e+.5,z+.5,l.stone,H,!0,[0,1]);for(let i=g0;i<N0-1e-6;i+=1){let B=Math.min(N0,i+1),I=K(i);a0.addBox((i+B)/2,st+.98,(B-i)/2,.92,0,{top:I,bottom:P,id:t0("ramp")}),a0.addBox((i+B)/2,st+2.05,(B-i)/2,.15,0,{top:I+.5,bottom:P,id:t0("ramp")})}});let n0=195.6;F("north",()=>{let t=x0(rt,j0,mt,-1),n=Z0(t),s=.3,u=.25,b=1.2,k=1,e=D(t,n0-j0,u+b,k,s),y={a0:n0-j0-.8,a1:n0-j0+.8,y0:e,y1:e+3,hole:!0};U(t,j0,n,Q,[[j0,194.3,1],[194.3,mt,2]],[[191.25,"b12",1.4],[n0,"23",1.4],[197.4,"b123"],[200.3,"b123"],[203.4,"b123"],[206.6,"b123"],[210,"b12",1.4],[213.6,"b123"]],[y]),W0(t),k0(t,0,194.3-j0,50,1,!0),k0(t,208-j0,212-j0,55,0,!0,Kt,!1),B0(t,210-j0-.6,210-j0+.6,-.02,.06,Q+.88,Q+1.33,l.stone,[Dt,0,0,0],"back"),F0(t,191.25-j0,{wf:2.3,p:.45,cant:!1,y0:c0[3][0]-.45,y1:c0[3][1]+.4,ch:.6,tiers:"3",nf:3}),F0(t,210-j0,{wf:2,p:.45,cant:!1,y0:c0[3][0]-.45,y1:c0[3][1]+.4,ch:.6,tiers:"3",nf:2}),K0(t,n0-j0,e,{w:2.5,p:u,aw:1.6,ah:3,cols:!1,ped:.6}),f0.n=E0(t,n0-j0,1.9,-.3,u+b,e,k,s,!1,"nsteps");let C=t.P(n0-j0,0,.19);a0.addBox(C[0],C[2],1.37,.19,0,{top:e+4.1,bottom:e-1,id:t0("nhood")})}),F("east",()=>{for(let[b,k]of[[rt,rt+ft],[st-ft,st]]){let e=y0(mt,b,k,1),y=Z0(e,2.5),C=(b+k)/2;U(e,b,y,Q,[[b,k,3]],[[C,"B2"]]),W0(e),k0(e,0,ft,Te,3,!1),F0(e,C-b,{wf:2.4,p:.5,cant:!1,y0:c0[3][0]-.45,y1:c0[3][1]+.4,ch:.7,tiers:"3",nf:3})}let t=x0(rt+ft,Tt,mt,1),n=x0(st-ft,Tt,mt,-1);Z(t,Z0(t),Q,[],{q:2}),Z(n,Z0(n),Q,[],{q:2}),W0(t),W0(n);let s=y0(Tt,rt+ft,st-ft,1);U(s,rt+ft,Z0(s,2.5),A0,[[rt+ft,st-ft,0]],[[105.1,"B"],[109.5,"B1"],[113.2,"B1"],[116.9,"B1"],[119.9,"B1",.9,1]]),W0(s);let u=y0(Tt-.3,rt+ft,st-ft,-1);E.face([u.P(0,o0,0),u.P(u.L,o0,0),u.P(u.L,A0,0),u.P(0,A0,0)],u.n,l.brick,[Ao,0,0,0],[[0,u.L,0,0],[u.L,u.L,0,0],[u.L,u.L,0,0],[0,u.L,0,0]]),B0(s,0,s.L,-.36,.06,A0,A0+.14,l.stone,[Dt,0,0,0],"left right")}),F("court",()=>{let t=ut+ft,n=Tt-.3,s=rt+ft,u=st-ft;E.face([[t,o0,s],[n,o0,s],[n,o0,u],[t,o0,u]],L0,l.memb,[Vn,0,0,0]);let b=o0-.2;if(U(x0(s,t,Tt,1),t,b,Q,[[t,Tt,0]],[198.4,202,205.6,209.2,212.6].map(k=>[k,"3",1.4])),U(x0(u,t,Tt,-1),t,b,Q,[[t,Tt,0]],[198.4,202,205.6,209.2,212.6].map(k=>[k,"3",1.4])),U(y0(t,s,u,1),s,b,Q,[[s,u,0]],[105.6,109.6,113.6,117.6].map(k=>[k,"3",1.4])),d0>.5){let k=x0(110.6,204.5,208.5,-1);B0(k,0,4,0,2.5,o0,o0+1.7,l.hvac,[Qt,0,0,0],"bot"),B0(k,.4,1.6,.4,1.6,o0+1.7,o0+1.9,l.dark,[Qt,0,0,0],"bot")}}),F("roof",()=>{let t=[Ne,0,0,0],n=Kt,s=j0-ut,u=[[[[j0,rt],[mt,rt],[mt,rt+n],[ut+n,rt+n],[j0,rt+s]],[0,1,-1]],[[[ut+n,rt+n],[mt,rt+n],[mt,rt+ft],[ut+ft,rt+ft]],[0,1,1]],[[[j0,st],[mt,st],[mt,st-n],[ut+n,st-n],[j0,st-s]],[0,1,1]],[[[ut+n,st-n],[mt,st-n],[mt,st-ft],[ut+ft,st-ft]],[0,1,-1]],[[[ut+n,rt+n],[ut+ft,rt+ft],[ut+ft,st-ft],[ut+n,st-n]],[1,1,0]]];for(let[c,z]of u)E.face(c.map(([P,d])=>[P,b0(P,d),d]),z,l.slate,t);let b=[[ut,bt],[j0,bt],[j0,rt+s],[ut+n,rt+n],[ut+n,st-n],[j0,st-s],[j0,Nt],[ut,Nt]];for(let[c,z,P]of g.ShapeUtils.triangulateShape(b.map(([d,H])=>new g.Vector2(d,H)),[]))E.face([b[c],b[z],b[P]].map(([d,H])=>[d,b0(d,H),H]),[-1,1,0],l.slate,t);let k=[Qt,0,0,0],e=(c,z,P,d)=>{let H=P-c,R=d-z,O=Math.hypot(H,R),a=-R/O*.09,i=H/O*.09;E.face([[c-a,l0+.02,z-i],[P-a,l0+.02,d-i],[P,l0+.09,d],[c,l0+.09,z]],[-a,1,-i],l.slate,k),E.face([[c+a,l0+.02,z+i],[P+a,l0+.02,d+i],[P,l0+.09,d],[c,l0+.09,z]],[a,1,i],l.slate,k)};e(ut+n,rt+n,mt,rt+n),e(ut+n,st-n,mt,st-n),e(ut+n,rt+n,ut+n,st-n);let y=(c,z,P)=>B0(c,z,P,0,.16,Q-.2,Q-.02,l.dark,[Qt,0,0,0],"back");y(y0(ut,bt,Nt,-1),106-bt+.2,122-bt-.2),y(x0(st,j0,mt,1),193.8-j0+.2,208.4-j0-.2),y(x0(rt,j0,mt,-1),194.3-j0+.2,208-j0-.2),y(x0(rt,j0,mt,-1),212-j0+.2,mt-j0-.55);let C=(c,z,P)=>B0(c,z-.06,z+.06,0,.13,P??Z0(c.sub(z-.5,z+.5))+.3,Q-.2,l.dark,[Qt,0,0,0],"back bot");C(y0(ut,bt,Nt,-1),106.4-bt),C(y0(ut,bt,Nt,-1),121.25-bt),C(x0(st,j0,mt,1),196.65-j0),C(x0(st,j0,mt,1),208-j0,K?K(208):void 0),C(x0(rt,j0,mt,-1),207.72-j0),C(x0(rt,j0,mt,-1),212.4-j0)});let r0=[],p0=(t,n,s,u)=>new Float32Array([t,n,s,n,s,u,t,u]);if(F("site",()=>{for(let[n,s]of[[99.4,110.7],[116.4,124.4]]){let u=ut-3.1,b=ut-.9,k=x0(n,u,b,-1),e=tt(k,0,k.L,-(s-n),0),C=Math.max(O0(k,0,k.L,0),O0(k,0,k.L,-(s-n)))+.38;B0(x0(s,u,b,1),0,b-u,0,s-n,e-.3,C,l.block,[vo,1,0,0],"top bot"),E.face([[u+.15,C-.06,n+.15],[b-.15,C-.06,n+.15],[b-.15,C-.06,s-.15],[u+.15,C-.06,s-.15]],L0,l.mulch,[vo,0,0,0]);for(let[c,z,P,d]of[[u,b,n,n+.15],[u,b,s-.15,s],[u,u+.15,n,s],[b-.15,b,n,s]])E.face([[c,C,P],[z,C,P],[z,C,d],[c,C,d]],L0,l.block,[vo,1,0,0]);for(let[c,z,P]of[[[u+.15,n+.15],[b-.15,n+.15],[0,0,1]],[[u+.15,s-.15],[b-.15,s-.15],[0,0,-1]],[[u+.15,n+.15],[u+.15,s-.15],[1,0,0]],[[b-.15,n+.15],[b-.15,s-.15],[-1,0,0]]])E.face([[c[0],C-.06,c[1]],[z[0],C-.06,z[1]],[z[0],C,z[1]],[c[0],C,c[1]]],P,l.block,[vo,1,0,0]);a0.addBox((u+b)/2,(n+s)/2,(b-u)/2,(s-n)/2,0,{top:C,bottom:e-.3,id:t0("beds")}),r0.push(p0(u-.3,n-.3,b+.3,s+.3))}let t=[[183.3,101.5],[183.3,122.5],[197.4,132.1],[204.6,132.1]];if(d0>.5)for(let[n,s]of t){let u=W(n,s),b=x0(s,n,n,-1);B0(b,-.16,.16,-.16,.16,u-.3,u+.45,l.dark,[Qt,0,0,0],"bot"),B0(b,-.055,.055,-.055,.055,u+.45,u+3.5,l.dark,[Qt,0,0,0],"bot top"),B0(b,-.15,.15,-.15,.15,u+3.5,u+3.95,l.lamp,[We,0,0,0],"bot"),B0(b,-.11,.11,-.11,.11,u+3.95,u+4.08,l.dark,[Qt,0,0,0],"bot"),a0.addCircle(n,s,.18,{top:u+4.1,bottom:u-.3,id:t0("lamps")},6)}}),r0.push(p0(ut-(f0.w??2)-.5,e0-2.6,ut,e0+2.6)),r0.push(p0(u0-2.6,st,u0+2.6,st+(f0.s??4)+.5)),r0.push(p0(g0,st,N0+.4,st+2.6)),r0.push(p0(n0-1.6,rt-(f0.n??2)-.5,n0+1.6,rt)),m.treeless)for(let t of r0)m.treeless.push(t);let q0=[181,101.6,2,.8,181,119.6,2,.8,192,90.6,2,.8,209,90.6,2,.8],Y0=m.anchors.landmarkTrees;m.anchors.landmarkTrees=Y0?Float32Array.from([...Y0,...q0]):new Float32Array(q0);let v=t=>{let n=0;for(let s=0;s<t.length;s++){let[u,b]=t[s],[k,e]=t[(s+1)%t.length];n+=u*e-k*b}return new Float32Array((n<0?t.slice().reverse():t).flat())},w=[[j0,rt],[mt,rt],[mt,rt+ft],[Tt,rt+ft],[Tt,st-ft],[mt,st-ft],[mt,st],[j0,st],[j0,Nt],[ut,Nt],[ut,bt],[j0,bt]],Y=1/0;for(let[t,n]of w)Y=Math.min(Y,W(t,n));a0.addPolygon(v(w),{top:o0,bottom:Y-2,id:t0("body")});let J=Kt/4;for(let t=0;t<4;t++){let n=t*J,s=Math.max(j0,ut+n),u={top:Q+ee*(n+J/2),bottom:o0,id:t0("roof")};a0.addBox((s+mt)/2,rt+Kt,(mt-s)/2,Kt-n,0,u),a0.addBox((s+mt)/2,st-Kt,(mt-s)/2,Kt-n,0,u),a0.addBox(ut+Kt,(bt+Nt)/2,Kt-n,(Nt-bt)/2,0,u)}a0.addBox(Tt-.15,(rt+st)/2,.2,(st-rt-2*ft)/2,0,{top:A0+.14,bottom:o0,id:t0("parapet")});let V=t=>({value:r.linV(t)}),w0=r.litMaterial({vertexColors:!0,side:g.DoubleSide,vertexPars:"attribute vec4 aK; attribute vec4 aU; varying vec4 vK; varying vec4 vU;",vertexMain:"vK = aK; vU = aU;",fragmentPars:Qn,fragmentMain:Jn,uniforms:{uMortar:V("#B8B2A8"),uHeader:V("#5A3226"),uStone:V("#CFC7B6"),uGlass:V("#2E3B45"),uFrame:V("#2C2926"),uConcF:V("#A9A498"),uLv:{value:new g.Vector4(_,G,x,0)}}}),M0=new g.Group;M0.name="landmark:dm_smith";let m0=new g.Mesh(E.build(g),w0);return m0.name="dm_smith",m0.matrixAutoUpdate=!1,M0.add(m0),m.castShadow(m0),M0}function Zn(){let m=[],g=[],r=[],L=[],W=[],a0=[],t0=0,d0=[0,0,0,0];return{face(E,l,p,s0,_){let G=0,Q=0,o0=0;for(let l0=0;l0<E.length;l0++){let b0=E[l0],i0=E[(l0+1)%E.length];G+=(b0[1]-i0[1])*(b0[2]+i0[2]),Q+=(b0[2]-i0[2])*(b0[0]+i0[0]),o0+=(b0[0]-i0[0])*(b0[1]+i0[1])}let A0=G*l[0]+Q*l[1]+o0*l[2]<0,x=(A0?-1:1)/(Math.hypot(G,Q,o0)||1),c0=t0;for(let l0=0;l0<E.length;l0++){let b0=E[l0],i0=_?_[l0]:d0;m.push(b0[0],b0[1],b0[2]),g.push(G*x,Q*x,o0*x),r.push(p.r,p.g,p.b),L.push(s0[0],s0[1],s0[2],s0[3]),W.push(i0[0],i0[1],i0[2],i0[3]),t0++}for(let l0=1;l0<E.length-1;l0++)A0?a0.push(c0,c0+l0+1,c0+l0):a0.push(c0,c0+l0,c0+l0+1)},build(E){let l=new E.BufferGeometry;return l.setAttribute("position",new E.Float32BufferAttribute(m,3)),l.setAttribute("normal",new E.Float32BufferAttribute(g,3)),l.setAttribute("color",new E.Float32BufferAttribute(r,3)),l.setAttribute("aK",new E.Float32BufferAttribute(L,4)),l.setAttribute("aU",new E.Float32BufferAttribute(W,4)),l.setIndex(t0>65535?new E.Uint32BufferAttribute(a0,1):new E.Uint16BufferAttribute(a0,1)),l.computeBoundingSphere(),l}}}var Qn=`
varying vec4 vK;
varying vec4 vU;
uniform vec3 uMortar, uHeader, uStone, uGlass, uFrame, uConcF;
uniform vec4 uLv;   // basement sill, floor 1 (water table), belt course
const vec3 WARM = vec3(1.0, 0.72, 0.42);
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
// Flemish bond: each course alternates a stretcher and a darker header; fades to its average with distance.
vec3 brick(vec2 q, vec3 base, float au, float ay) {
  float c = q.y / 0.0677, row = floor(c);
  float x = q.x / 0.305 + 0.5 * mod(row, 2.0), cell = floor(x), f = fract(x);
  float hd = step(0.66, f);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  float h = hash2(vec2(cell * 2.0 + hd, row));
  vec3 br = base * (0.86 + 0.26 * h) * (0.94 + 0.12 * vnoise(q * 0.35));
  br = mix(br, uHeader * (0.85 + 0.3 * h), hd * 0.7);
  float jy = thin(gridD(c, 1.0) * 0.0677, 0.005, ay);
  float jx = max(thin(min(f, 1.0 - f) * 0.305, 0.005, au), thin(abs(f - 0.66) * 0.305, 0.005, au));
  vec3 avg = mix(mix(base, uHeader, 0.22), uMortar, 0.14);
  return mix(avg, mix(br, uMortar, max(jx, jy)), fineB);
}
`,Jn=`
float kind = floor(vK.x + 0.5);
float y = vWorld.y;
float ay = max(fwidth(y), 1e-4);
vec3 base = vColor;
// along-the-face coordinate for world-mapped patterns (stone joints, boards)
vec2 fq = abs(n.y) > 0.7 ? vWorld.xz : vec2(dot(vWorld.xz, vec2(-n.z, n.x)), y);
float fau = max(fwidth(fq.x), 1e-4), fav = max(fwidth(fq.y), 1e-4);
vec3 stn = uStone * (0.93 + 0.12 * vnoise(vec2(vWorld.x + vWorld.z, y) * 2.3));
float sRow = floor(fq.y / 0.35);
float sJoint = max(thin(gridD(fq.x + 0.45 * mod(sRow, 2.0), 0.9), 0.008, fau), thin(gridD(fq.y, 0.35), 0.008, fav));
vec3 stoneC = stn * (1.0 - 0.16 * sJoint);
if (kind < 0.5) {
  float u = vU.x, au = max(fwidth(u), 1e-4);
  albedo = brick(vec2(u, y), base, au, ay);
  // long-and-short quoins at the flagged ends of the wall
  float qc = floor((y - uLv.x) / 0.35);
  float qw = mod(qc, 2.0) < 0.5 ? 0.62 : 0.32;
  float q = 0.0;
  if (mod(vU.z, 2.0) > 0.5) q = max(q, inside(u, -1.0, qw, au));
  if (vU.z > 1.5) q = max(q, inside(u, vU.y - qw, vU.y + 1.0, au));
  q *= inside(y, -100.0, vU.w, ay);
  albedo = mix(albedo, stn * (1.0 - 0.2 * thin(gridD(y - uLv.x, 0.35), 0.01, ay)), q);
  // water table and belt course (the base course is geometry that follows the ground)
  albedo = mix(albedo, stoneC, inside(y, uLv.y - 0.15, uLv.y + 0.12, ay));
  albedo = mix(albedo, stoneC, inside(y, uLv.z, uLv.z + 0.22, ay));
} else if (kind == 1.0) {
  albedo = stoneC;
} else if (kind == 2.0) {
  float s = abs(n.x) > abs(n.z) ? vWorld.z : vWorld.x;
  float row = floor(y / 0.17), tile = floor(s / 0.33 + 0.5 * mod(row, 2.0));
  float h = hash2(vec2(tile, row));
  vec3 cs = base * (0.84 + 0.3 * h);
  float line = thin(gridD(y, 0.17), 0.012, ay);
  albedo = mix(cs, cs * 0.7, line);
} else if (kind == 3.0) {
  // window: bronze frame, leaves, 3 x 5 lites per leaf (from vK.z = cols * 10 + rows), warm at night if lit
  float s = vU.x, w = vU.y, v = vU.z, hh = vU.w;
  float as_ = max(fwidth(s), 1e-4), av = max(fwidth(v), 1e-4);
  float lv = max(vK.y, 1.0), lc = floor(vK.z / 10.0), lr = mod(vK.z, 10.0);
  float lw = w / lv, ls = mod(s, lw);
  float fr = 1.0 - inside(s, 0.07, w - 0.07, as_) * inside(v, 0.07, hh - 0.07, av);
  fr = max(fr, thin(gridD(s, lw), 0.045, as_) * step(1.5, lv));
  float mun = max(thin(gridD(ls, lw / lc), 0.014, as_), thin(gridD(v, hh / lr), 0.014, av));
  vec3 g = uGlass * (0.8 + 0.35 * hash2(vec2(floor(vWorld.x + vWorld.z), floor(y / 2.0)))) + uHorizon * (0.06 + 0.1 * clamp(v / hh, 0.0, 1.0));
  albedo = mix(g, uFrame, max(fr, mun * 0.85));
  emissive += WARM * vK.w * (1.0 - max(fr, mun * 0.7)) * uNight;
} else if (kind == 4.0) {
  albedo = base;
} else if (kind == 5.0) {
  albedo = base * (0.9 + 0.14 * step(0.5, fract(fq.x * 6.0)));
} else if (kind == 6.0) {
  albedo = base * (0.92 + 0.12 * vnoise(vWorld.xz * 1.7 + y));
  if (vK.y > 0.5) albedo *= 1.0 - 0.18 * max(thin(gridD(y, 0.2), 0.008, ay), thin(gridD(fq.x + 0.2 * mod(floor(y / 0.2), 2.0), 0.4), 0.008, fau));
} else if (kind == 7.0) {
  albedo = base * (0.95 + 0.08 * vnoise(vWorld.xz * 0.6));
} else {
  albedo = base;
  emissive += vec3(1.0, 0.8, 0.55) * 1.8 * uNight;
}
`;var _e={};Vt(_e,{build:()=>ua,meta:()=>ta});var ta={key:"ncr",name:"NCR Global Headquarters",osmIds:["w26795281","w886033995","w886033999","w886034005","w1453493453"],anchor:[706,-478],facts:["Built 2018 as NCR's global headquarters (Duda|Paine)","Two folded-glass towers, 20 and 14 floors","A sky garden on the 1,000-car garage joins them","LED lines trace the tower tops at night"]},Ke={w886033995:[703.2,-501.2,700.4,-495.3,689.4,-492.3,636,-493.1,637.2,-529.3,639.8,-530.9,703.3,-530.9],w886033999:[773.2,-457,778.8,-443.7,778.9,-419,708.7,-419.4,708.3,-457],w886034005:[703.3,-530.9,760.1,-530.9,761,-526.5,772.3,-522.3,774.1,-509.1,769.3,-507.1,765,-475.1,764.4,-461.9,767,-461.1,767.1,-457.3,640.2,-456.9,640.2,-492.8,689.4,-492.3,700.4,-495.3,703.2,-501.2],w1453493453:[778.9,-419,778.3,-400.6,759.3,-401,759.3,-392.8,703.8,-393.1,704.3,-414.7,699.5,-414.7,700.6,-457,708.3,-457,708.7,-419.4]},oa=[[707.5,-503],[704.5,-491.5],[689,-487.6],[637,-487.8],[633.2,-527],[637,-533.6],[700,-534.4]],ea=[95.4,94.8,94.2,93.2,95.8,96.6,97],na=[1,0,1,0,1,0,1],aa=[[775,-459.6],[781.4,-445],[776.6,-416.2],[705.6,-421],[709.2,-459.6]],sa=[57,56.7,56.3,55.9,56.6],la=[0,1,0,1,0],ra=0,ia=1,Ge=2,ca=3,ne=5,kt=7,fa=10,ae=11;var Fe=m=>{let g=0;for(let r=0;r<m.length;r++){let L=m[r],W=m[(r+1)%m.length];g+=L[0]*W[1]-W[0]*L[1]}return g/2},qe=m=>{let g=[];for(let r=0;r<m.length;r+=2)g.push([m[r],m[r+1]]);return g};function bo(m,g){let r=m.length;return m.map((L,W)=>{let a0=m[(W+r-1)%r],t0=m[(W+1)%r],d0=L[0]-a0[0],E=L[1]-a0[1],l=t0[0]-L[0],p=t0[1]-L[1],s0=Math.hypot(d0,E)||1,_=Math.hypot(l,p)||1,G=[E/s0,-d0/s0],Q=[p/_,-l/_],o0=G[0]+Q[0],A0=G[1]+Q[1],x=Math.hypot(o0,A0)||1;o0/=x,A0/=x;let c0=g/Math.max(.3,o0*G[0]+A0*G[1]);return[L[0]-o0*c0,L[1]-A0*c0]})}function Oe(m,g,r){let L=g[0]-m[0],W=g[1]-m[1],a0=Math.hypot(L,W);if(a0<.01)return[];let t0=L/a0,d0=W/a0,E=[];for(let[s0,_]of r){let G=Math.abs((s0[0]-m[0])*d0-(s0[1]-m[1])*t0),Q=Math.abs((_[0]-m[0])*d0-(_[1]-m[1])*t0);if(G>.8||Q>.8)continue;let o0=((s0[0]-m[0])*t0+(s0[1]-m[1])*d0)/a0,A0=((_[0]-m[0])*t0+(_[1]-m[1])*d0)/a0;o0>A0&&([o0,A0]=[A0,o0]),o0=Math.max(0,o0),A0=Math.min(1,A0),A0-o0>.001&&E.push([o0,A0])}E.sort((s0,_)=>s0[0]-_[0]);let l=[],p=0;for(let[s0,_]of E)s0>p+.05/a0&&l.push([p,s0]),p=Math.max(p,_);return p<1-.05/a0&&l.push([p,1]),l}async function ua(m){let{THREE:g,look:r}=m,L=a=>{let i=m.world.buildings.find(B=>B.id===a);return qe(i?Array.from(i.ring):Ke[a])},W=(a,i)=>{let B=L(a),I=qe(Ke[a]);return(B.length!==I.length||Math.hypot(B[0][0]-I[0][0],B[0][1]-I[0][1])>2||Fe(B)<0)&&(B=I),{r:B,t:i}},a0=a=>Fe(a)<0?a.slice().reverse():a,t0=a=>m.terrain.ringStats(new Float32Array(a.flat())),d0=W("w886033995",oa),E=W("w886033999",aa),l=ea,p=sa,s0=na,_=la,G=a0(L("w886034005")),Q=a0(L("w1453493453")),o0=t0(d0.r),A0=t0(E.r),x=t0(G),c0=t0(Q),l0=o0.median,b0=A0.median,i0=x.median,C0=c0.median,D0=Math.min(o0.min,A0.min,x.min,c0.min)-1.5,y0=i0+20.2,x0=C0+16.7,S0=1.1,L0={p:[],n:[],c:[],a:[],q:[],i:[],nv:0},X0=[255,255,255],Z0=kt,O0=[0,0,0,0],tt=0,B0=(a,i,B=[0,0,0,0])=>{Z0=a,X0=[1,3,5].map(I=>parseInt(i.slice(I,I+2),16)),O0=B.map(I=>Math.round(Math.max(0,Math.min(1,I))*255))};function H0(a,i,B,I,o,f,h,M,T){return L0.p.push(a,i,B),L0.n.push(I,o,f),L0.c.push(X0[0],X0[1],X0[2]),L0.a.push(h,M,T,Z0),L0.q.push(O0[0],O0[1],O0[2],O0[3]),L0.nv++}function I0(a,i,B,I,o,f){let h=L0.p,M=h[a*3],T=h[a*3+1],N=h[a*3+2],q=h[i*3]-M,S=h[i*3+1]-T,$=h[i*3+2]-N,j=h[B*3]-M,v0=h[B*3+1]-T,X=h[B*3+2]-N;(S*X-$*v0)*I+($*j-q*X)*o+(q*v0-S*j)*f<0?L0.i.push(a,B,i):L0.i.push(a,i,B)}function Z(a,i,B,I,o){let f=i[0]-a[0],h=i[1]-a[1],M=i[2]-a[2],T=B[0]-a[0],N=B[1]-a[1],q=B[2]-a[2],S=h*q-M*N,$=M*T-f*q,j=f*N-h*T,v0=Math.hypot(S,$,j)||1;S/=v0,$/=v0,j/=v0,S*I[0]+$*I[1]+j*I[2]<0&&(S=-S,$=-$,j=-j);let X=[a,i,B].map(P0=>H0(P0[0],P0[1],P0[2],S,$,j,P0[3],P0[4],o));return I0(X[0],X[1],X[2],S,$,j),[S,$,j]}function z0(a,i,B,I=0){let o=0,f=0,h=0;for(let N=0;N<4;N++){let q=a[N],S=a[(N+1)%4];o+=(q[1]-S[1])*(q[2]+S[2]),f+=(q[2]-S[2])*(q[0]+S[0]),h+=(q[0]-S[0])*(q[1]+S[1])}let M=Math.hypot(o,f,h)||1;o/=M,f/=M,h/=M,o*i[0]+f*i[1]+h*i[2]<0&&(o=-o,f=-f,h=-h);let T=a.map((N,q)=>H0(N[0],N[1],N[2],o,f,h,B?B[q][0]:N[0]+N[2],B?B[q][1]:N[1]-tt,I));I0(T[0],T[1],T[2],o,f,h),I0(T[0],T[2],T[3],o,f,h)}function h0(a,i,B,I,o=0,f=0){let h=i[0]-a[0],M=i[1]-a[1],T=Math.hypot(h,M);if(T<.01||I<=B)return;let N=M/T,q=-h/T,S=f||T,$=H0(a[0],B,a[1],N,0,q,o,B-tt,S),j=H0(i[0],B,i[1],N,0,q,o+T,B-tt,S),v0=H0(i[0],I,i[1],N,0,q,o+T,I-tt,S),X=H0(a[0],I,a[1],N,0,q,o,I-tt,S);I0($,j,v0,N,0,q),I0($,v0,X,N,0,q)}function U(a,i,B=!0){let I=a.map(h=>new g.Vector2(h[0],h[1])),o=B?1:-1,f=L0.nv;for(let h of I)H0(h.x,i,h.y,0,o,0,h.x,h.y,0);for(let h of g.ShapeUtils.triangulateShape(I,[]))I0(f+h[0],f+h[1],f+h[2],0,o,0)}let T0=(a,i,B,I)=>[[a,B],[i,B],[i,I],[a,I]];function W0(a,i,B,I=!0){for(let o=0;o<a.length;o++)h0(a[o],a[(o+1)%a.length],i,B);I&&U(a,B,!0)}function k0(a,i,B,I,o,f,h,M=!1){let T=[];for(let N=0;N<h;N++){let q=N/h*Math.PI*2,S=(N+1)/h*Math.PI*2,$=(q+S)/2;z0([[a+Math.cos(q)*o,B,i+Math.sin(q)*o],[a+Math.cos(S)*o,B,i+Math.sin(S)*o],[a+Math.cos(S)*f,I,i+Math.sin(S)*f],[a+Math.cos(q)*f,I,i+Math.sin(q)*f]],[Math.cos($),.2,Math.sin($)]),T.push([a+Math.cos(q)*f,i+Math.sin(q)*f])}M&&U(T.reverse().map(N=>N),I,!0)}let F0=[];function K0(a,i,B,I,o,f,h,M){let T=a.length,N=B.map(X=>o+X),q=o+h;tt=o;for(let X=0;X<T;X++){let P0=(X+1)%T,$0=a[X],V0=a[P0],J0=i[X],at=i[P0],it=f[X],Mt=f[P0],St=Math.hypot(V0[0]-$0[0],V0[1]-$0[1]),wo=Math.hypot(at[0]-J0[0],at[1]-J0[1]);B0(ra,"#2A4258",[M,(X*.173+M)%1,0,0]);let Ht=[(V0[1]-$0[1])/St,0,-(V0[0]-$0[0])/St];z0([[$0[0],D0,$0[1]],[V0[0],D0,V0[1]],[V0[0],Mt,V0[1]],[$0[0],it,$0[1]]],Ht,[[0,D0-o],[St,D0-o],[St,Mt-o],[0,it-o]],St);let Yt=[$0[0],it,$0[1],0,it-o],jt=[V0[0],Mt,V0[1],St,Mt-o],co=[J0[0],N[X],J0[1],0,N[X]-o],lo=[at[0],N[P0],at[1],wo,N[P0]-o];lo[3]=St,I[X]?(Z(Yt,jt,lo,Ht,St),Z(Yt,lo,co,Ht,St)):(Z(Yt,jt,co,Ht,St),Z(jt,lo,co,Ht,St))}let S=(X,P0)=>{let $0=Math.max(0,(P0-f[X])/(N[X]-f[X]));return[a[X][0]+(i[X][0]-a[X][0])*$0,a[X][1]+(i[X][1]-a[X][1])*$0]},$=a.map((X,P0)=>S(P0,q)),j=bo($,.35),v0=bo(i,.35);B0(ne,"#C9C8C2",[0,M,0,0]),U($,q),B0(kt,"#2B3138");for(let X=0;X<T;X++){let P0=(X+1)%T;z0([[j[P0][0],q,j[P0][1]],[j[X][0],q,j[X][1]],[v0[X][0],N[X],v0[X][1]],[v0[P0][0],N[P0],v0[P0][1]]],[-(i[P0][1]-i[X][1]),0,i[P0][0]-i[X][0]])}B0(kt,"#9EA6AD");for(let X=0;X<T;X++){let P0=(X+1)%T;z0([[i[X][0],N[X],i[X][1]],[i[P0][0],N[P0],i[P0][1]],[v0[P0][0],N[P0],v0[P0][1]],[v0[X][0],N[X],v0[X][1]]],[0,1,0]);let $0=i[P0][0]-i[X][0],V0=i[P0][1]-i[X][1],J0=Math.hypot($0,V0)||1;F0.push([[i[X][0],N[X],i[X][1]],[i[P0][0],N[P0],i[P0][1]],[V0/J0,-$0/J0]])}return{roofY:q,roofR:$,inR:j,tY:N,at:S}}let E0=[y0,y0,y0,l0+4.5,l0+4.5,l0+4.5,y0],A=[y0,b0+4.5,b0+4.5,x0,y0],D=K0(d0.r,d0.t,l,s0,l0,E0,90.6,.21),F=K0(E.r,E.t,p,_,b0,A,54.3,.63);tt=l0,B0(kt,"#B9BDBF"),W0(T0(652,690,-520,-504),D.roofY,D.roofY+2.6),W0(T0(660,676,-502,-497),D.roofY,D.roofY+1.8),tt=b0,W0(T0(726,762,-448,-428),F.roofY,F.roofY+1.6);let e0=a=>a.map((i,B)=>[i,a[(B+1)%a.length]]),f0=e0(d0.r),u0=e0(E.r),g0=bo(G,.3);tt=i0;let N0=[...f0,...u0],K=(a,i,B)=>[a[0]+(i[0]-a[0])*B,a[1]+(i[1]-a[1])*B],n0=0;for(let a=0;a<G.length;a++){let i=(a+1)%G.length,B=G[a],I=G[i],o=Math.hypot(I[0]-B[0],I[1]-B[1]),f=Math.max(B[0],I[0])<709||Math.abs(B[1]-I[1])<1&&B[1]>-460;for(let[h,M]of Oe(B,I,N0)){let T=K(B,I,h),N=K(B,I,M);B0(f?ia:Ge,f?"#E3E1DA":"#2E3A44",[.3+.1*a/G.length,0,0,0]),h0(T,N,D0,y0,n0+h*o,0),B0(kt,f?"#D9D7D0":"#30363C"),h0(T,N,y0,y0+S0,n0+h*o,0);let q=K(g0[a],g0[i],h),S=K(g0[a],g0[i],M);B0(kt,"#BDBBB4"),h0(S,q,y0,y0+S0),B0(kt,f?"#E6E4DE":"#5A6168"),z0([[T[0],y0+S0,T[1]],[N[0],y0+S0,N[1]],[S[0],y0+S0,S[1]],[q[0],y0+S0,q[1]]],[0,1,0])}n0+=o}B0(ne,"#B79E8E",[0,.4,1,0]),U(G,y0);let r0=[];{let a=i0+6.2,i=3,B=[[769.3,-507.1],[765,-475.1],[764.4,-461.9]],I=(S,$)=>{let j=$[0]-S[0],v0=$[1]-S[1],X=Math.hypot(j,v0);return[v0/X,-j/X]},o=I(B[0],B[1]),f=I(B[1],B[2]),h=o[0]+f[0],M=o[1]+f[1],T=Math.hypot(h,M);h/=T,M/=T;let N=i/(h*o[0]+M*o[1]),q=[[B[0][0]+o[0]*i,B[0][1]+o[1]*i],[B[1][0]+h*N,B[1][1]+M*N],[B[2][0]+f[0]*i,B[2][1]+f[1]*i]];for(let S=0;S<2;S++){let $=B[S],j=B[S+1],v0=q[S],X=q[S+1];B0(kt,"#A86B40"),z0([[$[0],a,$[1]],[j[0],a,j[1]],[X[0],a,X[1]],[v0[0],a,v0[1]]],[0,-1,0]),B0(kt,"#EDEDEA"),z0([[$[0],a+.6,$[1]],[j[0],a+.6,j[1]],[X[0],a+.6,X[1]],[v0[0],a+.6,v0[1]]],[0,1,0]),h0(v0,X,a,a+.6),r0.push([$,j,X,v0])}B0(kt,"#EDEDEA"),h0(B[0],q[0],a,a+.6),h0(q[2],B[2],a,a+.6)}let p0=y0,q0=new g.IcosahedronGeometry(1,1),Y0=q0.attributes.position.array,v=(a,i,B)=>{let I=Math.sin(a*12.9898+i*78.233+B*37.719)*43758.5453;return I-Math.floor(I)};function w(a,i,B,I,o=1){B0(kt,"#5A4B40"),k0(a,B,i-.3,i+3.6*o,.14*o,.09*o,6),B0(fa,["#4F7A33","#5E8236","#4C6A35"][I%3],[0,I*.137%1,0,0]);let f=[[0,5,0,1.6],[.9,4.4,.4,1.2],[-.8,4.6,-.6,1.25],[.1,4,.9,1.05]].map(h=>h.map(M=>M*o));for(let[h,M,T,N]of f){let q=S=>{let $=N*(.82+.36*v(Y0[S]+I,Y0[S+1]+h,Y0[S+2]+T));return[a+h+Y0[S]*$,i+M+Y0[S+1]*$*.85,B+T+Y0[S+2]*$]};for(let S=0;S<Y0.length;S+=9){let $=[q(S),q(S+3),q(S+6)],j=(Y0[S]+Y0[S+3]+Y0[S+6])/3,v0=(Y0[S+1]+Y0[S+4]+Y0[S+7])/3,X=(Y0[S+2]+Y0[S+5]+Y0[S+8])/3,P0=Math.hypot(j,v0+.25,X)||1,$0=$.map(V0=>H0(V0[0],V0[1],V0[2],j/P0,(v0+.25)/P0,X/P0,0,0,0));I0($0[0],$0[1],$0[2],j,v0,X)}}}function Y(a,i,B=.45){B0(kt,"#9C978C");for(let I=0;I<a.length;I++)h0(a[I],a[(I+1)%a.length],p0,p0+B);B0(ae,i,[0,.3,0,0]),U(a,p0+B)}let J=T0(646,700,-489,-461);Y(J,"#6E9A45");let V=[];for(let a of[-483.5,-467])for(let i of[652.5,664.5,676.5,688.5])V.push([i+(a>-470?2:0),a]);let w0=[];V.forEach(([a,i],B)=>{let I=T0(a-1.3,a+1.3,i-1.3,i+1.3);B0(kt,"#8E8A80");for(let o=0;o<4;o++)h0(I[o],I[(o+1)%4],p0+.4,p0+.95);B0(ae,"#4F6A30",[0,.7,0,0]),U(I,p0+.95),w0.push(I),w(a,p0+.95,i,B,1.25)}),B0(kt,"#9C7653");for(let a of[656,670,684])W0(T0(a-2,a+2,-459.9,-459.3),p0,p0+.45);let M0=[T0(712,740,-527.5,-525.5),T0(744,758,-527.5,-525.5),T0(706.5,708.5,-522,-500),T0(714,730,-505,-503)];for(let a of M0){B0(kt,"#A49C8F");for(let i=0;i<4;i++)h0(a[i],a[(i+1)%4],p0,p0+.7);B0(ae,"#4A6230",[0,.6,0,0]),U(a,p0+.7)}let m0=T0(714,758,-487,-466),t=5.4;tt=p0,B0(Ge,"#2E3A44",[.9,0,0,0]);for(let a=0;a<4;a++)h0(m0[a],m0[(a+1)%4],p0,p0+t);let n=T0(712.8,759.2,-488.2,-464.8);B0(kt,"#E9E9E6"),W0(n,p0+t,p0+t+.5),U(n,p0+t,!1),tt=C0;let s=bo(Q,.3),u=[...u0,...e0(G)];for(let a=0;a<Q.length;a++){let i=(a+1)%Q.length,B=Q[a],I=Q[i],o=Math.hypot(I[0]-B[0],I[1]-B[1]);for(let[f,h]of Oe(B,I,u)){let M=K(B,I,f),T=K(B,I,h);B0(ca,"#CFC9BC",[0,0,0,0]),h0(M,T,D0,x0+S0,f*o,0);let N=K(s[a],s[i],f),q=K(s[a],s[i],h);B0(kt,"#BEB8AB"),h0(q,N,x0,x0+S0),B0(kt,"#D6D0C3"),z0([[M[0],x0+S0,M[1]],[T[0],x0+S0,T[1]],[q[0],x0+S0,q[1]],[N[0],x0+S0,N[1]]],[0,1,0])}}B0(ne,"#3E4042",[0,.2,.5,0]),U(Q,x0);let b=T0(766,776,-413,-404);B0(kt,"#C4BEB1"),W0(b,x0,x0+4.2),q0.dispose();let k=new g.BufferGeometry;k.setAttribute("position",new g.Float32BufferAttribute(L0.p,3)),k.setAttribute("normal",new g.Float32BufferAttribute(L0.n,3)),k.setAttribute("color",new g.BufferAttribute(new Uint8Array(L0.c),3,!0)),k.setAttribute("aW",new g.Float32BufferAttribute(L0.a,4)),k.setAttribute("aP",new g.BufferAttribute(new Uint8Array(L0.q),4,!0)),k.setIndex(L0.nv>65535?new g.Uint32BufferAttribute(L0.i,1):new g.Uint16BufferAttribute(L0.i,1)),k.computeBoundingSphere();let e=new g.Mesh(k,ha(r));e.matrixAutoUpdate=!1,e.name="ncr:body";let y=[];function C(a,i,B,I,o,f,h,M){let T=a.length,N=B.map(S=>o+S),q=S=>{let $=0,j=-2;for(let v0=0;v0<T;v0++){let X=a[v0],P0=a[(v0+1)%T],$0=Math.hypot(P0[0]-X[0],P0[1]-X[1]),V0=(P0[1]-X[1])/$0*S[0]+-(P0[0]-X[0])/$0*S[1];V0>j&&$0>20&&(j=V0,$=v0)}return $};{let S=q(h),$=(S+1)%T,j=[a[S][0],f[S],a[S][1]],v0=[a[$][0],f[$],a[$][1]],X=[i[S][0],N[S],i[S][1]],P0=[i[$][0],N[$],i[$][1]],$0=I[S]?j:v0,V0=[P0[0]-$0[0],P0[1]-$0[1],P0[2]-$0[2]],J0=[X[0]-$0[0],X[1]-$0[1],X[2]-$0[2]],at=V0[1]*J0[2]-V0[2]*J0[1],it=V0[2]*J0[0]-V0[0]*J0[2],Mt=V0[0]*J0[1]-V0[1]*J0[0],St=Math.hypot(at,it,Mt);at/=St,it/=St,Mt/=St,at*h[0]+Mt*h[1]<0&&(at=-at,it=-it,Mt=-Mt);let wo=M(X,P0)?.26:.74,Ht=[X[0]+(P0[0]-X[0])*wo,X[1]+(P0[1]-X[1])*wo,X[2]+(P0[2]-X[2])*wo],Yt=Mt,jt=-at,co=Math.hypot(Yt,jt);Yt/=co,jt/=co;let lo=it*jt-0,me=Mt*Yt-at*jt,pe=0-it*Yt,jo=Math.hypot(lo,me,pe),It=[lo/jo,me/jo,pe/jo];It[1]<0&&(It[0]=-It[0],It[1]=-It[1],It[2]=-It[2]);let Vo=6.2,hn=Vo*2.75,Xo=2.2+Vo/2,mn=[Ht[0]-It[0]*Xo/It[1]+at*.25,Ht[1]-Xo+it*.25,Ht[2]-It[2]*Xo/It[1]+Mt*.25];y.push({c:mn,h:[Yt,0,jt],v:It,n:[at,it,Mt],W:hn,H:Vo})}}C(d0.r,d0.t,l,s0,l0,E0,[-1,0],(a,i)=>a[2]<i[2]),C(d0.r,d0.t,l,s0,l0,E0,[0,1],(a,i)=>a[0]<i[0]),C(E.r,E.t,p,_,b0,A,[0,-1],(a,i)=>a[0]>i[0]);let c=da(g,r,y),z=ve(m,F0,{color:"#F4F2EC",colorB:"#E040C8",cycle:1,out:.06,name:"ncr:led"}),P=new g.Group;P.name="landmark:ncr",P.add(e,c,z),m.castShadow(e);let d=m.collide,H=a=>new Float32Array(a.flat()),R=a=>`ncr:${a}`,O=(a,i,B,I,o)=>{for(let f=0;f<I;f++){let h=B+(i.roofY-B)*f/I,M=B+(i.roofY-B)*(f+1)/I;d.addPolygon(H(a.r.map((T,N)=>i.at(N,(h+M)/2))),{top:M,bottom:f?h:D0-1,id:R(`${o}${f}`)})}};return O(d0,D,l0,8,"north-tower"),O(E,F,b0,5,"south-tower"),d.addPolygon(H(d0.t),{holes:[H(bo(d0.t,.35))],top:Math.max(...D.tY),bottom:D.roofY-.2,id:R("north-parapet"),walkable:!1}),d.addPolygon(H(E.t),{holes:[H(bo(E.t,.35))],top:Math.max(...F.tY),bottom:F.roofY-.2,id:R("south-parapet"),walkable:!1}),d.addPolygon(H(G),{top:y0,bottom:D0-1,id:R("podium")}),d.addPolygon(H(G),{holes:[H(g0)],top:y0+S0,bottom:y0-.2,id:R("podium-parapet"),walkable:!1}),d.addPolygon(H(Q),{top:x0,bottom:D0-1,id:R("parking")}),d.addPolygon(H(Q),{holes:[H(s)],top:x0+S0,bottom:x0-.2,id:R("parking-parapet"),walkable:!1}),d.addPolygon(H(b),{top:x0+4.2,bottom:x0-.5,id:R("parking-core")}),d.addPolygon(H(n),{top:p0+t+.5,bottom:p0-.2,id:R("pavilion")}),d.addPolygon(H(J),{top:p0+.45,bottom:p0-.2,id:R("lawn")}),w0.forEach((a,i)=>d.addPolygon(H(a),{top:p0+.95,bottom:p0-.2,id:R(`bed${i}`)})),M0.forEach((a,i)=>d.addPolygon(H(a),{top:p0+.7,bottom:p0-.2,id:R(`planter${i}`)})),V.forEach(([a,i],B)=>d.addCircle(a,i,.25,{top:p0+5.5,bottom:p0,id:R(`tree${B}`),walkable:!1},8)),r0.forEach((a,i)=>d.addPolygon(H(a),{top:i0+6.8,bottom:i0+6.2,id:R(`canopy${i}`)})),m.treeless.push(H(a0(L("w26795281"))),H(Q)),r0.forEach(a=>m.treeless.push(H(a))),P}function da(m,g,r){let L=document.createElement("canvas");L.width=512,L.height=192;let W=L.getContext("2d");W.fillStyle="#fff",W.textAlign="center",W.textBaseline="middle",W.font='700 168px "Helvetica Neue", Helvetica, Arial, sans-serif',"letterSpacing"in W&&(W.letterSpacing="6px"),W.fillText("NCR",256,100);let a0=new m.CanvasTexture(L);a0.anisotropy=4;let t0=[],d0=[],E=[],l=[];for(let G of r){let Q=t0.length/3;for(let[x,c0]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])t0.push(G.c[0]+G.h[0]*x*G.W+G.v[0]*c0*G.H,G.c[1]+G.v[1]*c0*G.H,G.c[2]+G.h[2]*x*G.W+G.v[2]*c0*G.H),d0.push(...G.n),E.push(x+.5,c0+.5);let o0=[G.h[0],0,G.h[2]],A0=[o0[1]*G.v[2]-o0[2]*G.v[1],o0[2]*G.v[0]-o0[0]*G.v[2],o0[0]*G.v[1]-o0[1]*G.v[0]];A0[0]*G.n[0]+A0[1]*G.n[1]+A0[2]*G.n[2]>0?l.push(Q,Q+1,Q+2,Q,Q+2,Q+3):l.push(Q,Q+2,Q+1,Q,Q+3,Q+2)}let p=new m.BufferGeometry;p.setAttribute("position",new m.Float32BufferAttribute(t0,3)),p.setAttribute("normal",new m.Float32BufferAttribute(d0,3)),p.setAttribute("aUv",new m.Float32BufferAttribute(E,2)),p.setIndex(l),p.computeBoundingSphere();let s0=g.litMaterial({uniforms:{uSign:{value:a0}},vertexPars:"attribute vec2 aUv; varying vec2 vSignUv;",vertexMain:"vSignUv = aUv;",vertexWorld:"wp.xyz += normalize(uCamPos - wp.xyz) * min(distance(uCamPos, wp.xyz) * 0.0006, 2.0);",fragmentPars:"uniform sampler2D uSign; varying vec2 vSignUv;",fragmentMain:`
if (texture(uSign, vSignUv).a < 0.5) discard;
albedo = vec3(0.86, 0.87, 0.88);
emissive += vec3(0.95, 0.96, 1.0) * (0.04 + 1.5 * uNight);`}),_=new m.Mesh(p,s0);return _.matrixAutoUpdate=!1,_.name="ncr:signs",_}function ha(m){let g=r=>({value:m.linV(r)});return m.litMaterial({vertexColors:!0,uniforms:{uGlassB:g("#2B4A66"),uSpand:g("#16212C"),uMull:g("#3A4550"),uFin:g("#E6E4DE"),uPrecast:g("#CFC9BC")},vertexPars:`
attribute vec4 aW; attribute vec4 aP;
varying vec4 vW; varying vec4 vP;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP;`,fragmentPars:`
varying vec4 vW; varying vec4 vP;
uniform vec3 uGlassB, uSpand, uMull, uFin, uPrecast;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// What the glass mirrors: street and buildings when the reflected ray points down, a muted sky when it points up.
vec3 skyRefl(vec3 R, vec3 nn, float tilt) {
  vec3 rf = reflect(R, nn);
  float y = rf.y + tilt;
  vec3 s = mix(uHorizon, uSkyMid, clamp(y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.11, 0.12, 0.13) + uHorizon * 0.3, s, smoothstep(-0.02, 0.22, y));   // below: streets and buildings
  return mix(s, vec3(luma(s)), 0.25);
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, L = max(vW.z, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
float rN = max(-dot(R, n0), 0.04);
vec3 wc = vec3(1.0, 0.82, 0.6);
float glow = 0.0;
if (kind == 0) {
  // ---- folded tower glass: 1.5 m panels, 4.2 m floors with a dark slab band; blue reflective coating
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  const float FH = 4.2;
  float fl = floor(v / FH), fv = v - fl * FH;
  float h1 = hash2(vec2(ci + floor(vP.y * 97.0), fl + 31.0));
  float spand = inside(fv, -0.1, 0.8, av);
  vec3 base = mix(uGlassB * (0.85 + 0.3 * h1), uSpand, spand);
  float fres = 0.4 + 0.5 * pow(1.0 - rN, 2.0);
  vec3 rf = reflect(R, n0);
  vec3 sr = skyRefl(R, n0, (h1 - 0.5) * 0.06) * vec3(0.8, 0.9, 1.06);
  // clouds seen in the mirror: looked up along the reflected ray, so each folded plane shows a different patch of sky
  vec2 cp = rf.xz / max(rf.y, 0.12) * 0.9 + vWorld.xz * 0.002;
  float cl = smoothstep(0.48, 0.78, fbm3(cp)) * smoothstep(-0.05, 0.25, rf.y) * (1.0 - uNight);
  sr = mix(sr, vec3(0.86, 0.88, 0.9) * (0.6 + 0.4 * luma(uSkyMid) / max(luma(uSkyMid), 0.2)), cl * 0.55);
  sr *= 1.0 - 0.82 * uNight;   // the night sky in the glass is dark, the rooms behind it show
  vec3 c = mix(base, sr, fres * (1.0 - 0.35 * spand));
  float mul = max(thin(min(fu, pw - fu), 0.035, au), thin(abs(fv - 0.8), 0.04, av));
  c = mix(c, uMull * 0.7, mul);
  // panels and floors fade out separately, so floors still read on a face seen at a grazing angle
  float fineU = smoothstep(1.6, 4.5, pw / au), fineV = smoothstep(1.6, 4.5, FH / av);
  float fres0 = fres;
  vec3 avg = mix(uGlassB, sr, fres0) * (1.0 - 0.19) + uSpand * 0.19 * (1.0 - fres0 * 0.5) + uMull * 0.03;
  vec3 avgRow = mix(mix(uGlassB, sr, fres0), uSpand, spand);
  albedo = mix(mix(avg, avgRow, fineV), c, fineU) * 1.08;
  n = vec3(0.0, -1.0, 0.0);   // mirror glass: lit by what it reflects, not by the sun
  // sun glint on the tilted panes
  emissive += vec3(1.0, 0.94, 0.82) * pow(max(dot(rf, uSunDir), 0.0), 160.0) * 0.5 * (1.0 - uNight);
  // offices: short runs of a floor lit (about 3 panels), scattered; mostly warm-white rooms, some cool
  float run = floor(ci / 3.0);
  float lit = step(hash2b(vec2(run + floor(vP.y * 61.0), fl * 3.0 + 1.0)), 0.42);
  float hw = hash2(vec2(run, fl) + 13.0);
  wc = mix(vec3(1.0, 0.88, 0.7), vec3(0.92, 0.93, 0.95), step(0.6, hw));
  float clg = smoothstep(1.2, 3.9, fv);
  glow = mix(0.035 * (1.0 - spand * fineV), lit * (1.0 - spand) * (1.0 - mul) * (0.12 + 0.22 * clg) * (0.8 + 0.4 * hash2(vec2(ci, fl) + 3.0)), fineU);
  glow *= 1.3 - fres;   // rooms fade behind the mirror where the glass is seen at a grazing angle
  // at night the glass mirrors the deep blue sky (albedo hardly shows then, so it is added as light; DPA_NCR_03)
  emissive += uNight * fres * mix(uHorizon, uSkyMid, 0.4) * vec3(0.8, 1.0, 1.25) * (1.0 - 0.6 * spand * fineV);
} else if (kind == 1) {
  // ---- garage: white precast fins (1.2 m pitch) over the dark open levels; slab edges every 3.35 m
  float P = 1.2, fi = floor(u / P), fu = u - fi * P;
  float fin = inside(fu, 0.0, 0.66, au);
  float lv = v - 4.6, lf = floor(lv / 3.35), lfr = lv - lf * 3.35;
  float slab = inside(lfr, -0.05, 0.45, av) * step(0.0, lv);
  vec3 dark = vec3(0.07, 0.075, 0.08) * (0.8 + 0.5 * hash2(vec2(fi, lf) + 3.0));
  vec3 finC = uFin * (0.94 + 0.08 * hash2(vec2(fi, 7.0)));
  float shadeFin = 0.82 + 0.18 * smoothstep(0.0, 0.66, fu);   // fins read rounded: their edges a little darker
  albedo = mix(dark, finC * shadeFin, max(fin, slab * 0.9));
  // street level: a dark storefront band with a concrete base
  float st = 1.0 - step(4.6, v);
  albedo = mix(albedo, mix(vec3(0.07, 0.08, 0.085), vec3(0.42, 0.41, 0.39), 1.0 - step(0.6, v)), st);
  float fine = smoothstep(1.2, 3.0, P / au);
  albedo = mix(mix(uFin * 0.66 + dark * 0.34, albedo, st), albedo, fine);
  glow = (1.0 - fin) * (1.0 - slab) * (1.0 - st) * 0.22 * mix(0.34, 1.0, fine);
  wc = vec3(1.0, 0.86, 0.66);   // the garage reads warm at dusk (DPA_NCR_03)
} else if (kind == 2) {
  // ---- lobby / pavilion glass: tall clear panes, dark mullions, a lit interior behind
  float nb = max(1.0, floor(L / 1.6 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float FH = vP.x > 0.8 ? 5.4 : 5.05;
  float fl = floor(v / FH), fv = v - fl * FH;
  float slab = inside(fv, -0.1, 0.75, av) * step(0.5, v) * step(vP.x, 0.8);   // floor slab edges (not on the pavilion)
  float mul = max(max(thin(min(fu, pw - fu), 0.06, au), thin(min(fv, FH - fv), 0.07, av)), slab);
  float h1 = hash2(vec2(ci, fl) + 21.0);
  float fres = 0.22 + 0.5 * pow(1.0 - rN, 2.0);
  vec3 inside0 = vec3(0.16, 0.14, 0.12) * (0.7 + 0.6 * h1) * mix(1.0, 1.6, smoothstep(3.6, 4.8, fv));
  vec3 c = mix(inside0, skyRefl(R, n0, 0.0) * 0.8, fres);
  c = mix(c, vec3(0.05, 0.055, 0.06), mul);
  float fine = smoothstep(1.6, 4.5, pw / au);
  albedo = mix(vec3(0.09, 0.1, 0.11) + skyRefl(R, n0, 0.0) * fres * 0.6, c, fine);
  n = vec3(0.0, -1.0, 0.0);
  glow = (1.0 - mul) * (0.16 + 0.14 * h1 + 0.22 * smoothstep(3.4, 4.8, fv)) * (0.75 + 0.5 * hash2(vec2(floor(ci / 3.0), fl) + 8.0));
  wc = vec3(1.0, 0.84, 0.6);
} else if (kind == 3) {
  // ---- open parking deck: precast spandrel panels at every level, dark open bays between
  float lv = v, lf = floor(lv / 3.3), lfr = lv - lf * 3.3;
  float span = inside(lfr, 1.1, 2.35, av);
  float pier = thin(abs(fract(u / 9.0 + 0.5) - 0.5) * 9.0, 0.3, au);
  vec3 pre = uPrecast * (0.92 + 0.1 * vnoise(vec2(u * 0.4, v * 0.8)));
  vec3 bay = vec3(0.06, 0.062, 0.065) * (0.8 + 0.6 * hash2(vec2(floor(u / 2.6), lf) + 5.0));
  albedo = mix(bay, pre, max(span, pier));
  albedo = mix(albedo, pre * 0.85, 1.0 - step(1.1, v));
  float fine = smoothstep(1.2, 3.0, 2.35 / av);
  albedo = mix(pre * 0.6 + bay * 0.4, albedo, fine);
  glow = (1.0 - max(span, pier)) * step(1.1, v) * 0.3;
  wc = vec3(1.0, 0.9, 0.72);
} else if (kind == 5) {
  // ---- roofs: membrane; vP.z = 1 pavers (sky garden), vP.z = 0.5 deck asphalt with stall lines
  vec2 p = vWorld.xz;
  float ax = max(fwidth(p.x), 1e-4), az = max(fwidth(p.y), 1e-4);
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.11 + vP.y * 50.0));
  if (vP.z > 0.75) {
    float j = max(thin(abs(fract(p.x / 1.2 + 0.5) - 0.5) * 1.2, 0.015, ax), thin(abs(fract(p.y / 0.6 + 0.5) - 0.5) * 0.6, 0.012, az));
    albedo *= (1.0 - 0.14 * j) * (0.94 + 0.12 * hash2(floor(p / vec2(1.2, 0.6))));
  } else if (vP.z > 0.25) {
    float stall = thin(abs(fract(p.x / 2.7 + 0.5) - 0.5) * 2.7, 0.06, ax) * (1.0 - inside(fract((p.y + 393.0) / 26.0) * 26.0, 7.5, 18.5, az));
    albedo = mix(albedo, vec3(0.7, 0.7, 0.66), stall * 0.8);
  }
} else if (kind == 10) {
  // ---- tree crowns
  albedo = vColor * (0.72 + 0.4 * vnoise(vWorld.xz * 1.3 + vWorld.y * 0.9)) * (0.82 + 0.22 * n0.y);
  shadeK *= 0.82 + 0.18 * clamp(n0.y + 0.5, 0.0, 1.0);
} else if (kind == 11) {
  // ---- lawn and planted beds
  albedo = vColor * (0.78 + 0.35 * fbm3(vWorld.xz * 0.9 + vP.y * 20.0));
} else {
  // ---- plain metal, stone, timber; vP.x makes it a light
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
  emissive += vColor * vP.x * 1.4 * uNight;
}
emissive += wc * glow * uNight;
`})}var Ve={};Vt(Ve,{build:()=>va,meta:()=>ma});var ma={key:"publix_block",name:"Publix (Plaza Midtown)",osmIds:["w42792925","w42792926","w42792927","w42792928","w42792960"],anchor:[792,-652],facts:["Publix at The Plaza Midtown, 950 West Peachtree St","A 32,550 sq ft urban Publix under two condo towers (2006)","Shoppers park in the deck above the store"]},Pt=0,Po=1,$o=2,Fo=3,le=4,Ko=5,Go=6,Ue=7,He=8,Ye=9,je=10,eo=5,To=10.8,pa=12,se=5.6;async function va(m){let{THREE:g,look:r}=m,L=m.heightAt,W=m.world.byId.get("w791412997");if(!W)return null;let a0=e=>{let y=0;for(let C=0;C<e.length;C++){let c=e[C],z=e[(C+1)%e.length];y+=c[0]*z[1]-z[0]*c[1]}return y/2},t0=e=>a0(e)<0?e.reverse():e,d0=(e,y,C)=>{let c=!1;for(let z=0,P=e.length-1;z<e.length;P=z++){let[d,H]=e[z],[R,O]=e[P];H>C!=O>C&&y<(R-d)*(C-H)/(O-H)+d&&(c=!c)}return c},E=(e,y,C,c)=>{let z=[],P=d=>y*d[0]+C*d[1]-c;for(let d=0;d<e.length;d++){let H=e[d],R=e[(d+1)%e.length],O=P(H),a=P(R);if(O<=0&&z.push(H),O<0&&a>0||O>0&&a<0){let i=O/(O-a);z.push([H[0]+(R[0]-H[0])*i,H[1]+(R[1]-H[1])*i])}}return z},l=(e,y)=>e.map((C,c)=>{let z=e[(c+e.length-1)%e.length],P=e[(c+1)%e.length],d=Math.hypot(C[0]-z[0],C[1]-z[1]),H=Math.hypot(P[0]-C[0],P[1]-C[1]),R=[(C[1]-z[1])/d,-(C[0]-z[0])/d],O=[(P[1]-C[1])/H,-(P[0]-C[0])/H],a=y/(1+R[0]*O[0]+R[1]*O[1]);return[C[0]+(R[0]+O[0])*a,C[1]+(R[1]+O[1])*a]}),p=(e,y)=>{let C=Math.hypot(y[0]-e[0],y[1]-e[1]);return[(y[0]-e[0])/C,(y[1]-e[1])/C]},s0=(e,y,C)=>[e[0]+y[0]*C,e[1]+y[1]*C],_=[];for(let e=0;e<W.ring.length;e+=2)_.push([W.ring[e],W.ring[e+1]]);t0(_);let G=0;_.forEach((e,y)=>{Math.hypot(e[0]-786.3,e[1]+644.1)<Math.hypot(_[G][0]-786.3,_[G][1]+644.1)&&(G=y)});let Q=_[G],o0=_[(G+_.length-1)%_.length],A0=_[(G+1)%_.length],x=p(Q,o0),c0=p(Q,A0),l0=s0(Q,x,eo),b0=s0(Q,c0,eo),i0=[..._.slice(0,G),l0,b0,..._.slice(G+1)],C0=[c0[1],-c0[0]],D0=e=>-((e[0]-Q[0])*C0[0]+(e[1]-Q[1])*C0[1]),y0=L(...s0(s0(Q,x,eo/2),c0,eo/2))+.15,x0=y0+6.4,S0=x0+5.8,L0=S0+3.2,X0=y0+9.4,Z0=-(Q[0]*C0[0]+Q[1]*C0[1])+pa,O0=t0([s0(Q,x,To),l0,b0,s0(Q,c0,To),s0(s0(Q,x,To),c0,To)]),tt=t0(E(i0,-C0[0],-C0[1],Z0)),B0=t0(E(i0,C0[0],C0[1],-Z0)),H0=t0(E(E(E(i0,C0[0],C0[1],-Z0),-1,0,-838),0,1,-578)),I0=[{P:B0,top:S0,par:1.1,roof:Ko,wall:Po,col:"#D8D8D3"},{P:tt,top:x0,par:.6,roof:Pt,wall:Po,col:"#D8D8D3",rc:"#8F8E88"},{P:H0,top:L0,par:1.1,roof:Go,wall:Po,col:"#D8D8D3"},{P:O0,top:X0,par:0,roof:Pt,wall:le,col:"#8A4632",rc:"#8F8E88",pav:!0}],Z={w42792960:10.9,w42792926:10.9,w42792927:12.4,w42792928:9.2,w42792925:11.6},z0=[];for(let e of Object.keys(Z)){let y=m.world.byId.get(e);if(!y)continue;let C=[];for(let c=0;c<y.ring.length;c+=2)C.push([y.ring[c],y.ring[c+1]]);z0.push({P:t0(C),top:Z[e],par:0,roof:Pt,wall:je,col:"#8F908C",rc:"#7D7E7B",club:!0})}let h0={p:[],n:[],c:[],k:[],i:[],nv:0},U=[0,0,0],T0=Pt,W0=(e,y)=>{T0=e,U=[1,3,5].map(C=>parseInt(y.slice(C,C+2),16))},k0=(e,y,C,c,z,P,d,H,R)=>(h0.p.push(e,y,C),h0.n.push(c,z,P),h0.c.push(...U),h0.k.push(T0,d,H,R),h0.nv++);function F0(e,y,C,c){let z=f=>[h0.p[e[f]*3],h0.p[e[f]*3+1],h0.p[e[f]*3+2]],P=z(0),d=z(1),H=z(2),R=d[0]-P[0],O=d[1]-P[1],a=d[2]-P[2],i=H[0]-P[0],B=H[1]-P[1],I=H[2]-P[2];(O*I-a*B)*y+(a*i-R*I)*C+(R*B-O*i)*c<0?h0.i.push(e[0],e[2],e[1],e[0],e[3],e[2]):h0.i.push(e[0],e[1],e[2],e[0],e[2],e[3])}function K0(e,y,C=1){let c=e.map(P=>k0(P[0],y,P[1],0,C,0,P[0],P[1],y)),z=g.ShapeUtils.triangulateShape(e.map(P=>new g.Vector2(P[0],P[1])),[]);for(let[P,d,H]of z){let[R,,O]=[h0.p[c[P]*3],0,h0.p[c[P]*3+2]],[a,i]=[h0.p[c[d]*3],h0.p[c[d]*3+2]],[B,I]=[h0.p[c[H]*3],h0.p[c[H]*3+2]];(a-R)*(I-O)-(i-O)*(B-R)<0==C>0?h0.i.push(c[P],c[d],c[H]):h0.i.push(c[P],c[H],c[d])}}function E0(e,y,C,c,z,P,d,H,R,O){F0([k0(e[0],z,e[1],R,0,O,C,z,L(e[0],e[1])),k0(y[0],P,y[1],R,0,O,c,P,L(y[0],y[1])),k0(y[0],H,y[1],R,0,O,c,H,L(y[0],y[1])),k0(e[0],d,e[1],R,0,O,C,d,L(e[0],e[1]))],R,0,O)}function A(e,y,C,c,z,P,d){let H=Math.cos(C),R=Math.sin(C),O=[[-c,-z],[c,-z],[c,z],[-c,z]].map(([a,i])=>[e+a*H-i*R,y+a*R+i*H]);for(let a=0;a<4;a++){let i=O[a],B=O[(a+1)%4],I=p(i,B),o=[(i[0]+B[0])/2-e,(i[1]+B[1])/2-y],f=o[1]*I[0]-o[0]*I[1]>0?1:-1;E0(i,B,0,c*2,P,P,d,d,-I[1]*f,I[0]*f)}K0(O,d,1)}function D(e){let y=(c,z,P)=>{let d=-1/0;return e.forEach((H,R)=>{R!==P&&d0(H.P,c,z)&&(d=Math.max(d,H.top))}),d},C=(c,z,P)=>e.some((d,H)=>H!==P&&d0(d.P,c,z)&&(d.top>e[P].top||d.top===e[P].top&&H<P));e.forEach((c,z)=>{let P=c.P,d=c.par>0?l(P,-.3):null,H=0;for(let R=0;R<P.length;R++){let O=P[R],a=P[(R+1)%P.length],i=Math.hypot(a[0]-O[0],a[1]-O[1]);if(i<.01)continue;let B=[(a[0]-O[0])/i,(a[1]-O[1])/i],I=[B[1],-B[0]],o=[0,1];e.forEach((h,M)=>{if(M!==z)for(let T=0;T<h.P.length;T++){let N=h.P[T],q=h.P[(T+1)%h.P.length],S=((N[0]-O[0])*B[0]+(N[1]-O[1])*B[1])/i,$=(N[0]-O[0])*I[0]+(N[1]-O[1])*I[1];Math.abs($)<.08&&S>0&&S<1&&o.push(S);let j=q[0]-N[0],v0=q[1]-N[1],X=B[0]*v0-B[1]*j;if(Math.abs(X)<1e-9)continue;let P0=((N[0]-O[0])*v0-(N[1]-O[1])*j)/X/i,$0=((N[0]-O[0])*B[1]-(N[1]-O[1])*B[0])/X;P0>0&&P0<1&&$0>=0&&$0<=1&&o.push(P0)}}),o.sort((h,M)=>h-M);let f=c.kinds?c.kinds[R]:c.wall;for(let h=0;h+1<o.length;h++){let M=o[h],T=o[h+1];if((T-M)*i<.02)continue;let N=(M+T)/2,q=[O[0]+(a[0]-O[0])*N,O[1]+(a[1]-O[1])*N];if(C(q[0]-I[0]*.15,q[1]-I[1]*.15,z))continue;let S=y(q[0]+I[0]*.15,q[1]+I[1]*.15,z);if(S>=c.top)continue;let $=Math.max(1,Math.ceil((T-M)*i/4)),j=c.top+c.par;W0(f,c.col);for(let v0=0;v0<$;v0++){let X=M+(T-M)*v0/$,P0=M+(T-M)*(v0+1)/$,$0=[O[0]+(a[0]-O[0])*X,O[1]+(a[1]-O[1])*X],V0=[O[0]+(a[0]-O[0])*P0,O[1]+(a[1]-O[1])*P0],J0=Number.isFinite(S)?S-.05:L($0[0],$0[1])-.6,at=Number.isFinite(S)?S-.05:L(V0[0],V0[1])-.6,it=c.uFn?c.uFn(R,X*i,i):H+X*i,Mt=c.uFn?c.uFn(R,P0*i,i):H+P0*i;E0($0,V0,it,Mt,J0,at,j,j,I[0],I[1])}if(d){let v0=[d[R][0]+(d[(R+1)%P.length][0]-d[R][0])*M,d[R][1]+(d[(R+1)%P.length][1]-d[R][1])*M],X=[d[R][0]+(d[(R+1)%P.length][0]-d[R][0])*T,d[R][1]+(d[(R+1)%P.length][1]-d[R][1])*T],P0=[O[0]+(a[0]-O[0])*M,O[1]+(a[1]-O[1])*M],$0=[O[0]+(a[0]-O[0])*T,O[1]+(a[1]-O[1])*T];W0(f,c.col),E0(X,v0,H+T*i,H+M*i,c.top-.05,c.top-.05,j,j,-I[0],-I[1]),W0(Pt,"#C9C3B4"),F0([k0(P0[0],j,P0[1],0,1,0,0,0,0),k0($0[0],j,$0[1],0,1,0,0,0,0),k0(X[0],j,X[1],0,1,0,0,0,0),k0(v0[0],j,v0[1],0,1,0,0,0,0)],0,1,0)}}H+=i}W0(c.roof,c.rc||c.col),c.roof===Ko&&W0(Ko,"#A9A69E"),c.roof===Go&&W0(Go,"#C9C1B0"),K0(P,c.top,1)})}let F=Math.hypot(b0[0]-l0[0],b0[1]-l0[1]),e0=I0[3];e0.kinds=e0.P.map((e,y)=>{let C=e0.P[(y+1)%e0.P.length];return Math.hypot(e[0]-l0[0],e[1]-l0[1])<.01&&Math.hypot(C[0]-b0[0],C[1]-b0[1])<.01||Math.hypot(e[0]-b0[0],e[1]-b0[1])<.01&&Math.hypot(C[0]-l0[0],C[1]-l0[1])<.01?Fo:le}),e0.uFn=(e,y,C)=>{let c=e0.P[e],z=e0.P[(e+1)%e0.P.length];if(e0.kinds[e]===Fo)return Math.hypot(c[0]-b0[0],c[1]-b0[1])<.01?y:C-y;let P=Math.min(Math.hypot(c[0]-l0[0],c[1]-l0[1]),Math.hypot(c[0]-b0[0],c[1]-b0[1])),d=Math.min(Math.hypot(z[0]-l0[0],z[1]-l0[1]),Math.hypot(z[0]-b0[0],z[1]-b0[1]));return P<.01?y:d<.01?C-y:100+y};{let e=I0[0],y=-1,C=0;e.P.forEach((c,z)=>{let P=e.P[(z+1)%e.P.length],d=Math.hypot(P[0]-c[0],P[1]-c[1]),H=(c[1]+P[1])/2;H>-562&&H<-554&&d>20&&d>C&&(y=z,C=d)}),y>=0&&(e.kinds=e.P.map((c,z)=>z===y?$o:Po),e.uFn=(c,z,P)=>c===y?z-P/2:z+c*37)}D(I0),D(z0);{let e=e0.P,y=l(e,1),C=l(e,-3),c=X0,z=X0+.7,P=X0+2.2;W0(Pt,"#CFCBC2");for(let d=0;d<e.length;d++){let H=(d+1)%e.length,R=y[d],O=y[H],a=p(R,O),i=[a[1],-a[0]];E0(R,O,0,1,c,c,z,z,i[0],i[1]),F0([k0(e[d][0],c,e[d][1],0,-1,0,0,0,0),k0(e[H][0],c,e[H][1],0,-1,0,0,0,0),k0(O[0],c,O[1],0,-1,0,0,0,0),k0(R[0],c,R[1],0,-1,0,0,0,0)],0,-1,0);let B=C[d],I=C[H],o=[i[0]*(1.5/3.27),3/3.27,i[1]*(1.5/3.27)];W0(Pt,"#C4C0B7"),F0([k0(R[0],z,R[1],o[0],o[1],o[2],0,0,0),k0(O[0],z,O[1],o[0],o[1],o[2],0,0,0),k0(I[0],P,I[1],o[0],o[1],o[2],0,0,0),k0(B[0],P,B[1],o[0],o[1],o[2],0,0,0)],o[0],o[1],o[2]),W0(Pt,"#CFCBC2")}W0(Pt,"#B9B5AC"),K0(C,P,1)}{let e=p(l0,b0),y=[e[1],-e[0]],C=s0(l0,e,F/2),c=3.3,z=2.3,P=y0+3.85,d=y0+3.2,H=y0+2.9,R=s0(C,e,-c),O=s0(C,e,c),a=s0(s0(R,y,z),e,.6),i=s0(s0(O,y,z),e,-.6),B=s0(R,y,.02),I=s0(O,y,.02);W0(Ye,"#2E7E7C");let o=Math.hypot(z,P-d),f=[y[0]*(P-d)/o,z/o,y[1]*(P-d)/o];F0([k0(B[0],P,B[1],...f,0,0,0),k0(I[0],P,I[1],...f,c*2,0,0),k0(i[0],d,i[1],...f,c*2-.6,0,0),k0(a[0],d,a[1],...f,.6,0,0)],...f),F0([k0(a[0],H,a[1],y[0],0,y[1],.6,0,0),k0(i[0],H,i[1],y[0],0,y[1],c*2-.6,0,0),k0(i[0],d,i[1],y[0],0,y[1],c*2-.6,0,0),k0(a[0],d,a[1],y[0],0,y[1],.6,0,0)],y[0],0,y[1]);for(let[h,M,T]of[[B,a,-1],[I,i,1]]){let N=[e[0]*T,e[1]*T];F0([k0(h[0],H,h[1],N[0],0,N[1],0,0,0),k0(M[0],H,M[1],N[0],0,N[1],0,0,0),k0(M[0],d,M[1],N[0],0,N[1],0,0,0),k0(h[0],P,h[1],N[0],0,N[1],0,0,0)],N[0],0,N[1])}W0(Pt,"#2A5C5B"),F0([k0(B[0],H,B[1],0,-1,0,0,0,0),k0(I[0],H,I[1],0,-1,0,0,0,0),k0(i[0],H,i[1],0,-1,0,0,0,0),k0(a[0],H,a[1],0,-1,0,0,0,0)],0,-1,0)}{W0(Pt,"#9C5B45");let e=6,y=[],C=(z,P)=>{let d=Q,H=s0(Q,x,eo),R=s0(Q,c0,eo);return[d[0]+(H[0]-d[0])*(z/e)+(R[0]-d[0])*(P/e),d[1]+(H[1]-d[1])*(z/e)+(R[1]-d[1])*(P/e)]};for(let z=0;z<=e;z++){y.push([]);for(let P=0;P<=e-z;P++){let d=C(z,P);y[z].push(k0(d[0],L(d[0],d[1])+.07,d[1],0,1,0,d[0],d[1],0))}}let c=(z,P,d)=>{let H=o=>[h0.p[o*3],h0.p[o*3+2]],[R,O]=H(z),[a,i]=H(P),[B,I]=H(d);(a-R)*(I-O)-(i-O)*(B-R)<0?h0.i.push(z,P,d):h0.i.push(z,d,P)};for(let z=0;z<e;z++)for(let P=0;P<e-z;P++)c(y[z][P],y[z+1][P],y[z][P+1]),P+1<=e-z-1&&c(y[z+1][P],y[z+1][P+1],y[z][P+1])}let f0=m.world.areas.find(e=>e.id==="w1451201943");if(f0){let e=[];for(let y=0;y<f0.ring.length;y+=2)e.push([f0.ring[y],f0.ring[y+1]]);t0(e),W0(Pt,"#E2DDD0"),K0(l(e,.7),L0+.05,1),W0(Ue,"#4C9FB5"),K0(e,L0+.1,1)}let u0=[846,-587],g0=6.5,N0=4.2,K=24;{W0(He,"#3E4F5C");for(let y=0;y<K;y++){let C=y/K*Math.PI*2,c=(y+1)/K*Math.PI*2,z=(C+c)/2,P=[u0[0]+Math.cos(C)*g0,u0[1]+Math.sin(C)*g0],d=[u0[0]+Math.cos(c)*g0,u0[1]+Math.sin(c)*g0],H=C*g0,R=c*g0;F0([k0(P[0],L0-.05,P[1],Math.cos(C),0,Math.sin(C),H,L0-.05,0),k0(d[0],L0-.05,d[1],Math.cos(c),0,Math.sin(c),R,L0-.05,0),k0(d[0],L0+N0,d[1],Math.cos(c),0,Math.sin(c),R,L0+N0,0),k0(P[0],L0+N0,P[1],Math.cos(C),0,Math.sin(C),H,L0+N0,0)],Math.cos(z),0,Math.sin(z))}let e=[];for(let y=0;y<K;y++){let C=y/K*Math.PI*2;e.push([u0[0]+Math.cos(C)*g0,u0[1]+Math.sin(C)*g0])}t0(e),W0(Pt,"#7E8A70"),K0(e,L0+N0,1)}W0(Pt,"#8C8478");let n0=[[868,-590,1.57,2.4,.9],[842,-604,0,2.2,.9],[880,-620,1.4,3.2,.9]];for(let[e,y,C,c,z]of n0)d0(H0,e,y)&&(W0(Pt,"#8C8478"),A(e,y,C,c,z,L0-.05,L0+.55),W0(Pt,"#4F7A33"),A(e,y,C,c-.12,z-.12,L0+.55,L0+.9));let r0=[-x[0],-x[1]],p0=[-r0[1],r0[0]],q0=s0(s0(o0,p0,1.2),r0,1),Y0=(e,y)=>[q0[0]+p0[0]*e+r0[0]*y,q0[1]+p0[1]*e+r0[1]*y],v=["#1F2328","#C9CCCF","#7A8088","#E8E8E6","#33465E","#7E2A2A","#4A4E52","#B7B2A6"],w=Math.atan2(p0[1],p0[0]),Y=(e,y)=>d0(B0,e[0],e[1])&&!d0(l(H0,y),e[0],e[1])&&!d0(l(O0,y),e[0],e[1])&&d0(l(B0,-y),e[0],e[1]),J=0,V=7,w0=()=>(V=V*16807%2147483647)/2147483647;for(let e=0;e<7;e++)for(let y of[2.75,8.25])for(let C=0;C<40;C++){let c=Y0(e*18+y,C*2.7+1.35);if(!Y(c,3.2)||w0()>.42||J>=30)continue;let z=v[Math.floor(w0()*v.length)];W0(Pt,z),A(c[0],c[1],w,2.3,.9,S0-.02,S0+.85),W0(Pt,"#2B3036"),A(c[0],c[1],w,1.2,.8,S0+.85,S0+1.28),W0(Pt,z),A(c[0],c[1],w,1.05,.74,S0+1.28,S0+1.4),J++;let P=Math.cos(w),d=Math.sin(w),H=[[-2.3,-.9],[2.3,-.9],[2.3,.9],[-2.3,.9]].map(([R,O])=>[c[0]+R*P-O*d,c[1]+R*d+O*P]);m.collide.addPolygon(new Float32Array(t0(H).flat()),{top:S0+1.4,bottom:S0-.1,id:"publix_block:car"+J})}{let e=null;for(let y=0;y<40&&!e;y++){let C=Y0(12.5,y*2.7+1.35);Y(C,3)&&Math.hypot(C[0]-l0[0],C[1]-l0[1])>20&&(e=C)}if(e){let y=Math.atan2(r0[1],r0[0]);W0(Pt,"#A3A7AB");for(let C of[-.55,.55]){let c=s0(e,p0,C);A(c[0],c[1],y,2,.03,S0+.75,S0+.82);for(let z of[-1.95,1.95]){let P=s0(c,r0,z);A(P[0],P[1],y,.03,.03,S0-.02,S0+.82)}}W0(Pt,"#C14B3B");for(let C=0;C<4;C++){let c=s0(e,r0,-1.2+C*.45);A(c[0],c[1],y,.45,.28,S0-.02,S0+.95)}}}if(m.world.byId.get("w42792960")){let c=L(799.16,-526.5);W0(Pt,"#3D3F42");let z=[799.66-.08,-526.5-.95],P=[799.66-.08,-526.5+.95];E0(P,z,0,1,c-.3,c-.3,c+2.4,c+2.4,-1,0),E0([799.66,-526.5-.95],z,0,1,c-.3,c-.3,c+2.4,c+2.4,0,-1),E0(P,[799.66,-526.5+.95],0,1,c-.3,c-.3,c+2.4,c+2.4,0,1),F0([k0(z[0],c+2.4,z[1],0,1,0,0,0,0),k0(P[0],c+2.4,P[1],0,1,0,0,0,0),k0(799.66,c+2.4,-526.5+.95,0,1,0,0,0,0),k0(799.66,c+2.4,-526.5-.95,0,1,0,0,0,0)],0,1,0)}let M0=new g.BufferGeometry;M0.setAttribute("position",new g.Float32BufferAttribute(h0.p,3)),M0.setAttribute("normal",new g.Float32BufferAttribute(h0.n,3)),M0.setAttribute("color",new g.BufferAttribute(new Uint8Array(h0.c),3,!0)),M0.setAttribute("aK",new g.Float32BufferAttribute(h0.k,4)),M0.setIndex(h0.nv>65535?new g.Uint32BufferAttribute(h0.i,1):new g.Uint16BufferAttribute(h0.i,1)),M0.computeBoundingSphere();let m0=ba(g),t=new g.Mesh(M0,xa(r,m0,{FL:y0,Y1:x0,YG:S0,YD:L0,LF:F,NAX:r0,EAX:p0,O_STALL:q0}));t.matrixAutoUpdate=!1,t.name="publix_block";let n=new g.Group;n.name="landmark:publix_block",n.add(t),m.castShadow(t);let s=e=>new Float32Array(e.flat()),u=e=>Math.min(...e.map(y=>L(y[0],y[1])))-3,b=m.collide;b.addPolygon(s(B0),{top:S0,bottom:u(B0),id:"publix_block:deck"}),b.addPolygon(s(tt),{top:x0,bottom:u(tt),id:"publix_block:strip"}),b.addPolygon(s(H0),{top:L0,bottom:u(H0),id:"publix_block:amenity"}),b.addPolygon(s(l(O0,1)),{top:X0+.7,bottom:X0-.1,id:"publix_block:cap"}),b.addPolygon(s(l(O0,-3)),{top:X0+2.2,bottom:X0+.7,id:"publix_block:capTop"}),b.addPolygon(s(O0),{top:X0,bottom:u(O0),id:"publix_block:pavilion"}),b.addCircle(u0[0],u0[1],g0,{top:L0+N0,bottom:L0-.5,id:"publix_block:clubhouse"},16);for(let[e,y,C]of[[B0,S0,"pg"],[H0,L0,"pd"]]){let c=l(e,-.3);e.forEach((z,P)=>{let d=(P+1)%e.length;b.addPolygon(s([z,e[d],c[d],c[P]]),{top:y+1.1,bottom:y-.1,id:`publix_block:${C}${P}`})})}for(let e of z0)b.addPolygon(s(e.P),{top:e.top,bottom:u(e.P),id:"publix_block:club"});let k=s0(s0(Q,x,eo/2),c0,eo/2);return m.anchors.publix={pos:new g.Vector3(k[0],y0,k[1]),name:"Publix"},m.treeless.push(s(t0([Q,l0,b0])),s(i0)),n}function ba(m){let g=document.createElement("canvas"),r=g.getContext("2d");g.width=1024,g.height=448,r.fillStyle="#000",r.fillRect(0,0,1024,448),r.textAlign="center",r.textBaseline="alphabetic",r.globalCompositeOperation="lighter",r.font='700 330px "Helvetica Neue", Helvetica, Arial, sans-serif',r.fillStyle="#ff0000",r.fillText("Publix",512,300,1010),r.font='700 92px "Helvetica Neue", Helvetica, Arial, sans-serif',r.fillStyle="#00ff00",r.fillText("FOOD & PHARMACY",512,425,1e3);let L=new m.CanvasTexture(g);return L.anisotropy=4,L}function xa(m,g,r){let L=l=>({value:m.linV(l)}),W=l=>l.toFixed(3),a0=(r.LF-se)/2,t0=a0+se,d0=4.6,E=d0+se*448/1024;return m.litMaterial({vertexColors:!0,uniforms:{uSign:{value:g},uBrick:L("#8C4733"),uStone:L("#CDBFA3"),uFrame:L("#34373A"),uGlass:L("#3E4F5C"),uDeckIn:L("#2C2E30"),uLine:L("#E8E4D8"),uGreen:L("#6CBE45"),uRail:L("#8FA6AE"),uPlant:L("#4F7A33"),uPanel:L("#2C3640")},vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vColor = pow(vColor, vec3(2.2)); vK = aK;",fragmentPars:`
uniform sampler2D uSign;
uniform vec3 uBrick, uStone, uFrame, uGlass, uDeckIn, uLine, uGreen, uRail, uPlant, uPanel;
varying vec4 vK;
const vec3 WARM = vec3(1.0, 0.7, 0.42);
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// storefront glass with the lit shop behind it (v: height in the opening, 0..1)
vec3 shopGlass(float wy) { return uGlass * (0.8 + 0.5 * wy) + uHorizon * (0.05 + 0.14 * wy); }
vec3 brick(vec3 c, float y, float aa) {
  float course = thin(abs(fract(y / 0.2) - 0.5) * 0.2, 0.012, aa) * (1.0 - smoothstep(0.02, 0.05, aa));
  return c * (0.9 + 0.16 * vnoise(vWorld.xz * 1.7 + y * 2.3)) * (1.0 - 0.25 * course);
}`,fragmentMain:`
int kd = int(vK.x + 0.5);
float a = vK.y, b = vK.z, w = vK.w;
vec2 suv = vec2((a - ${W(a0)}) / ${W(t0-a0)}, (b - ${W(r.FL)} - ${W(d0)}) / ${W(E-d0)});
vec3 sg = texture(uSign, clamp(suv, 0.0, 1.0)).rgb;   // read in uniform control flow; only the corner face uses it
float aa = max(fwidth(a), 1e-4), ab = max(fwidth(b), 1e-4);
vec3 base = vColor;
float y = vWorld.y;
if (kd == ${Po} || kd == ${$o}) {
  float v = y - w;                                      // above the sidewalk under this spot
  if (y < ${W(r.Y1)}) {
    // retail: cast-stone base, 6 m bays of storefront between brick piers, cast-stone band under the deck
    float head = clamp(${W(r.Y1)} - 1.4 - w, 2.6, 4.4);
    float bw = 6.0, fx = (fract(a / bw) - 0.5) * bw, bay = floor(a / bw);
    float gate = kd == ${$o} ? inside(abs(a), -1.0, 3.6, aa) * inside(v, -1.0, 4.3, ab) : 0.0;
    // the 8th St (south) side is mostly blank precast: only about 1 bay in 5 has glass
    float south = step(0.7, n.z);
    float opening = inside(abs(fx), -1.0, bw * 0.5 - 0.55, aa) * step(mix(0.16, 0.8, south), hash2(vec2(bay, 3.0))) * (1.0 - gate);
    // where the street drops away (8th St side) the shop floor is taller: an upper row of glass under the band
    float top2 = ${W(r.Y1)} - 1.0 - w, has2 = step(head + 2.0, top2);
    float gl = (inside(v, 0.55, head, ab) + has2 * inside(v, head + 0.6, top2, ab)) * opening;
    float mull = thin(abs(fract(fx / 1.62 + 0.5) - 0.5) * 1.62, 0.04, aa) + inside(v, 2.55, 2.65, ab);
    float frame = clamp(mull, 0.0, 1.0) * gl + (inside(v, 0.5, 0.6, ab) + inside(v, head - 0.1, head, ab)) * opening;
    albedo = brick(uBrick, y, ab);
    albedo = mix(albedo, uStone * (0.95 + 0.08 * vnoise(vWorld.xz)), max(step(v, 0.5), inside(y, ${W(r.Y1)} - 0.75, ${W(r.Y1)} + 0.1, ab)));
    vec3 g = shopGlass(clamp((v - 0.55) / max(head - 0.55, 0.1), 0.0, 1.0));
    albedo = mix(albedo, g, gl);
    albedo = mix(albedo, uFrame, clamp(frame, 0.0, 1.0));
    float lit = step(0.25, hash2(vec2(bay, 11.0)));
    emissive += WARM * (0.24 + 0.16 * hash2(vec2(bay, 5.0))) * gl * (1.0 - clamp(frame, 0.0, 1.0)) * lit * (0.05 + 0.95 * uNight);
    // the deck's vehicle entrance in the 8th St recess: a dark opening with a steel header and the ramp lights
    albedo = mix(albedo, uDeckIn * (0.8 + 0.4 * smoothstep(0.0, 4.0, v)), gate);
    albedo = mix(albedo, uFrame, inside(abs(a), -1.0, 3.75, aa) * inside(v, 4.3, 4.55, ab) * (kd == ${$o} ? 1.0 : 0.0));
    emissive += vec3(1.0, 0.86, 0.66) * 0.12 * gate * step(3.4, v) * (0.2 + 0.8 * uNight);
    albedo = mix(albedo, base * (0.95 + 0.06 * vnoise(vWorld.xz)), south * (1.0 - gate) * (1.0 - gl));
    emissive *= 1.0 - 0.8 * south * (1.0 - gate);
  } else if (y < ${W(r.YG+1.2)}) {
    // parking: light grey precast, one open row (2.6-4.7 m above the retail roof), columns every 8 m; the parapet on top
    float lv = y - ${W(r.Y1)}, fz = mod(lv, 2.9), lvl = floor(lv / 2.9), fo = lv - 2.6;
    float fx = (fract(a / 8.0) - 0.5) * 8.0;
    float open = inside(lv, 2.6, 4.7, ab) * inside(abs(fx), 0.35, 9.0, aa);
    albedo = base * (0.93 + 0.1 * vnoise(vec2(a * 0.4, y * 0.8)));
    albedo *= 1.0 - 0.18 * thin(abs(fz - 1.05), 0.03, ab) * (1.0 - open);
    // inside the deck: dark, with car shapes and the ceiling lights
    float car = step(0.45, hash2(vec2(floor(a / 2.7), lvl))) * step(fo, 1.3);
    vec3 inner = mix(uDeckIn, uDeckIn * 1.6, car);
    albedo = mix(albedo, inner, open);
    albedo = mix(albedo, base * 1.08, inside(y, ${W(r.YG)} + 1.0, ${W(r.YG)} + 1.2, ab));
    emissive += vec3(1.0, 0.9, 0.74) * 0.16 * open * (1.0 - car) * smoothstep(1.5, 2.0, fo) * (0.1 + 0.9 * uNight);
  } else {
    // the amenity deck's edge: precast with reveals, then the glass railing
    albedo = base * (0.95 + 0.08 * vnoise(vec2(a * 0.3, y)));
    albedo *= 1.0 - 0.15 * thin(abs(fract(a / 3.0 + 0.5) - 0.5) * 3.0, 0.02, aa);
    float rail = step(${W(r.YD)}, y);
    float post = thin(abs(fract(a / 1.5 + 0.5) - 0.5) * 1.5, 0.03, aa) + inside(y, ${W(r.YD)} + 1.0, ${W(r.YD)} + 1.2, ab);
    albedo = mix(albedo, mix(uRail * 0.75 + uHorizon * 0.12, uFrame, clamp(post, 0.0, 1.0)), rail);
  }
} else if (kd == ${Fo} || kd == ${le}) {
  // the Publix pavilion: v above the shop floor; a across the corner face, or metres from it on the street faces
  float v = y - ${W(r.FL)};
  bool front = kd == ${Fo};
  float pierL = front ? min(a, ${W(r.LF)} - a) : 99.0;
  float sideGlass = front ? 1.0 : step(a, 5.2);
  albedo = brick(uBrick, y, ab);
  // shop level: glass doors and windows on the corner face; one display window round each corner
  float gS = front ? inside(pierL, 1.05, 99.0, aa) : inside(a, 0.6, 4.6, aa);
  float gl0 = gS * inside(v, 0.25, 2.75, ab);
  float fx0 = front ? a - ${W(r.LF/2)} : a;
  float m0 = thin(abs(fract(fx0 / (front ? 1.55 : 1.33) + 0.5) - 0.5) * (front ? 1.55 : 1.33), 0.045, aa) + inside(v, 2.45, 2.55, ab);
  float doors = front ? inside(abs(fx0), -1.0, 1.4, aa) * inside(v, 0.0, 2.45, ab) : 0.0;
  // clerestory: glass from just above the awning to 9 m
  float gS1 = front ? inside(pierL, 0.75, 99.0, aa) : sideGlass * inside(a, 0.4, 5.2, aa);
  float gl1 = gS1 * inside(v, 3.9, 9.0, ab);
  float pitch = front ? ${W((r.LF-1.5)/7)} : 1.6;
  float m1 = thin(abs(fract((front ? a - 0.75 : a - 0.4) / pitch + 0.5) - 0.5) * pitch, 0.05, aa) + inside(v, 6.0, 6.1, ab) + inside(v, 7.6, 7.7, ab);
  float gl = max(gl0, gl1);
  float frame = clamp(gl0 * m0 + gl1 * m1, 0.0, 1.0) * (1.0 - doors * 0.6);
  vec3 g = shopGlass(clamp((v - 0.25) / 9.0, 0.0, 1.0) * 0.6 + 0.4 * fract(v / 3.6));
  albedo = mix(albedo, g, gl);
  albedo = mix(albedo, uFrame, frame);
  // cream band under the cornice
  albedo = mix(albedo, uStone, inside(v, 9.0, 9.5, ab));
  albedo = mix(albedo, uStone, step(v, 0.25) * (1.0 - doors));
  // the lettering on the corner face (green, glowing at night)
  float letters = front ? clamp(sg.r + sg.g, 0.0, 1.0) * step(0.0, suv.x) * step(suv.x, 1.0) * step(0.0, suv.y) * step(suv.y, 1.0) : 0.0;
  albedo = mix(albedo, uGreen, letters);
  emissive += uGreen * 1.6 * letters * (0.15 + 0.85 * uNight);
  // the store at night: cool-white ceiling lights high up, a dimmer warm glow lower down, behind the mullions
  float inLit = mix(0.16, 0.34, smoothstep(2.0, 9.0, v)) * (0.85 + 0.3 * vnoise(vec2(a * 0.7, v * 0.5)));
  emissive += vec3(1.0, 0.9, 0.74) * inLit * gl * (1.0 - frame) * (1.0 - letters) * (0.06 + 0.94 * uNight);
  // inner faces (on the roof): plain light panel
  if (!front && a > 50.0) albedo = uStone * 0.95;
} else if (kd == ${Ko}) {
  // rooftop parking: concrete, stall lines, oil stains
  vec2 q = vWorld.xz - vec2(${W(r.O_STALL[0])}, ${W(r.O_STALL[1])});
  float e = dot(q, vec2(${W(r.EAX[0])}, ${W(r.EAX[1])})), nn = dot(q, vec2(${W(r.NAX[0])}, ${W(r.NAX[1])}));
  float m = mod(e, 18.0), aw = max(fwidth(e), 1e-4);
  float stall = step(m, 11.0);
  float ln = stall * thin(abs(fract(nn / 2.7 + 0.5) - 0.5) * 2.7, 0.06, aw);
  ln = max(ln, thin(abs(m - 5.5), 0.06, aw) * 0.6);
  albedo = base * (0.9 + 0.12 * fbm3(vWorld.xz * 0.35 + 1.0));
  albedo *= 1.0 - 0.2 * stall * smoothstep(0.55, 0.8, vnoise(vWorld.xz * 0.9)) * step(abs(m - 2.75), 1.2);
  albedo = mix(albedo, uLine, ln * 0.85);
} else if (kd == ${Go}) {
  // amenity deck: 1.2 m pavers and planting beds
  float jx = thin(abs(fract(vWorld.x / 1.2) - 0.5) * 1.2, 0.015, aa), jz = thin(abs(fract(vWorld.z / 1.2) - 0.5) * 1.2, 0.015, ab);
  albedo = base * (0.93 + 0.1 * vnoise(vWorld.xz * 0.7)) * (1.0 - 0.18 * max(jx, jz));
  float bed = smoothstep(0.56, 0.6, fbm3(vWorld.xz * 0.05 + 3.0));
  albedo = mix(albedo, uPlant * (0.75 + 0.45 * vnoise(vWorld.xz * 1.3)), bed);
} else if (kd == ${Ue}) {
  float r = fbm3(vWorld.xz * 0.8 + uTime * 0.3);
  albedo = base * (0.85 + 0.3 * r);
  emissive += vec3(0.2, 0.7, 0.9) * 0.35 * uNight;
} else if (kd == ${He}) {
  // round glazed clubhouse: mullions every 1.4 m, solid base and fascia
  float v = b - ${W(r.YD)};
  float gl = inside(v, 0.45, 3.6, ab);
  float mull = thin(abs(fract(a / 1.4 + 0.5) - 0.5) * 1.4, 0.04, aa) * gl;
  albedo = mix(uStone, shopGlass(v / 4.0), gl);
  albedo = mix(albedo, uFrame, mull);
  emissive += WARM * 0.45 * gl * (1.0 - mull) * (0.05 + 0.95 * uNight);
} else if (kd == ${Ye}) {
  float seam = thin(abs(fract(a / 0.45 + 0.5) - 0.5) * 0.45, 0.02, aa);
  albedo = base * (0.95 + 0.06 * vnoise(vWorld.xz * 2.0)) * (1.0 - 0.18 * seam);
} else if (kd == ${je}) {
  // plain grey stucco, two faint reveals near the top
  albedo = base * (0.93 + 0.1 * vnoise(vec2(a * 0.25, y * 0.6)) + 0.03 * vnoise(vWorld.xz * 3.0 + y));
} else {
  albedo = base * (0.94 + 0.1 * vnoise(vWorld.xz * 0.6 + vWorld.y * 0.4));
}
`})}var Xe={};Vt(Xe,{build:()=>wa,meta:()=>ga});var ga={key:"olympic_cauldron",name:"Anderson's Olympic Torch Tower",osmIds:["w234942615","w1344397467"],anchor:[702.3,107.6],facts:["Built privately by Taz Anderson for the 1996 Olympics","37.6 m (123 ft) tall; 156 steps to the bowl deck","Never approved by the Olympic organisers (ACOG)","Officially Centennial Tower; closed to visitors for years"]},Gt=702.3,Ft=107.6,lt={PLAIN:0,LAMP:1,FLAME:2,DRUM:3,STEEL:4,BLOCK:5,GLASS:6,RIB:7};async function wa(m){let{THREE:g,look:r}=m,L=[],W=new g.Vector3(0,1,0),a0=7.4,t0=[];for(let K=0;K<=a0+.01;K+=a0/3)for(let n0=0;n0<24;n0++)t0.push(m.heightAt(Gt+Math.cos(n0/24*Math.PI*2)*K,Ft+Math.sin(n0/24*Math.PI*2)*K));t0.sort((K,n0)=>K-n0);let d0=t0[t0.length>>1],E=t0[0]-d0-.5,l=(K,n0,r0)=>{if(K.deleteAttribute("uv"),!K.index)throw new Error("olympic_cauldron: unindexed part");let p0=K.attributes.position.count,q0=r.linV(n0),Y0=new Float32Array(p0*3),v=new Float32Array(p0).fill(r0);for(let w=0;w<p0;w++)Y0[w*3]=q0.x,Y0[w*3+1]=q0.y,Y0[w*3+2]=q0.z;return K.setAttribute("color",new g.BufferAttribute(Y0,3)),K.setAttribute("aK",new g.BufferAttribute(v,1)),L.push(K),K},p=(K,n0,r0,p0)=>K.translate(n0,r0,p0),s0=(K,n0,r0,p0)=>{let q0=[],Y0=[],v=[];for(let Y=0;Y+1<K.length;Y++){let[J,V]=K[Y],[w0,M0]=K[Y+1],m0=M0-V,t=J-w0,n=Math.hypot(m0,t)||1;m0/=n,t/=n;let s=q0.length/3;for(let u=0;u<=n0;u++){let b=u/n0*Math.PI*2,k=Math.cos(b),e=Math.sin(b);q0.push(J*k,V,J*e,w0*k,M0,w0*e),Y0.push(m0*k,t,m0*e,m0*k,t,m0*e)}for(let u=0;u<n0;u++){let b=s+u*2;v.push(b,b+1,b+3,b,b+3,b+2)}}let w=new g.BufferGeometry;return w.setAttribute("position",new g.Float32BufferAttribute(q0,3)),w.setAttribute("normal",new g.Float32BufferAttribute(Y0,3)),w.setIndex(v),l(w,r0,p0)},_=(K,n0,r0,p0,q0,Y0,v)=>s0([[K,p0],[K,r0],[n0,r0],[n0,p0],[K,p0]],q0,Y0,v),G=new g.Vector3,Q=new g.Vector3,o0=new g.Vector3,A0=new g.Quaternion,x=(K,n0,r0,p0,q0,Y0=r0)=>{G.set(...K),Q.set(...n0),o0.subVectors(Q,G);let v=o0.length();o0.normalize();let w=new g.BoxGeometry(r0,v+r0,Y0);return A0.setFromUnitVectors(W,o0),w.applyQuaternion(A0),l(p(w,(G.x+Q.x)/2,(G.y+Q.y)/2,(G.z+Q.z)/2),p0,q0)},c0=(K,n0,r0,p0,q0,Y0,v,w)=>l(p(new g.BoxGeometry(n0-K,p0-r0,Y0-q0),(K+n0)/2,(r0+p0)/2,(q0+Y0)/2),v,w),l0="#EDEBE4",b0="#F4F2EC",i0="#B89A88",C0="#D9D6CE",D0="#8D8A84",y0="#C29A3E",x0="#A7A49C",S0="#DAD7CE",L0="#F2F0EA",X0="#3A3632",Z0=4.88;s0([[0,E],[a0,E],[a0,Z0-.15],[a0-.3,Z0-.15],[a0-.3,Z0-.55],[0,Z0-.55]],48,i0,lt.BLOCK),_(a0-.34,a0+.06,Z0-.16,Z0,48,C0,lt.PLAIN),l(p(new g.CylinderGeometry(a0-.29,a0-.29,.1,48),0,Z0-.5,0),D0,lt.PLAIN);let O0=a0-.12;c0(O0-.1,a0+.06,0,2.5,-1.25,1.25,X0,lt.PLAIN),c0(O0,a0+.09,.08,2.4,-1.15,-.03,"#4D5A63",lt.GLASS),c0(O0,a0+.09,.08,2.4,.03,1.15,"#4D5A63",lt.GLASS);{let K=new g.BoxGeometry(1.78,.12,6.3);K.rotateZ(-.32),l(p(K,7.55,4.07,0),"#26355A",lt.PLAIN),c0(8.36,8.42,3.5,3.84,-3.15,3.15,"#26355A",lt.PLAIN);for(let n0 of[-1,1])x([Math.sqrt(a0*a0-2.6*2.6)-.05,3.2,n0*2.6],[8.25,3.74,n0*2.6],.05,X0,lt.PLAIN)}for(let K=0;K<4;K++){let n0=(K+.5)/4*Math.PI*2,r0=Math.cos(n0),p0=Math.sin(n0);c0(r0*(a0-.15)-.2,r0*(a0-.15)+.2,Z0,Z0+.32,p0*(a0-.15)-.2,p0*(a0-.15)+.2,X0,lt.PLAIN),c0(r0*(a0-.15)-.15,r0*(a0-.15)+.15,Z0+.32,Z0+.36,p0*(a0-.15)-.15,p0*(a0-.15)+.15,"#FFF2D6",lt.LAMP)}for(let K=0;K<8;K++){let n0=(K+.25)/8*Math.PI*2,r0=Math.cos(n0)*6.4,p0=Math.sin(n0)*6.4;l(p(new g.CylinderGeometry(.035,.05,6.2,6),r0,Z0-.45+3.1,p0),"#C9C9C4",lt.PLAIN),l(p(new g.SphereGeometry(.08,6,4),r0,Z0-.45+6.22,p0),y0,lt.PLAIN)}let tt=11;s0([[0,Z0-.5],[2.9,Z0-.5],[2.9,tt-.3],[3,tt-.3],[3,tt],[0,tt]],48,l0,lt.DRUM);let B0=[tt,14.33,17.67,21,24.8,27.5,29.7,31.9],H0=K=>K>=21?1.85:1.95-(K-tt)/(21-tt)*.1,I0=.26,Z=.14;for(let K of[-1,1])for(let n0 of[-1,1])x([K*H0(tt),tt-.3,n0*H0(tt)],[K*H0(21),21,n0*H0(21)],I0,l0,lt.STEEL),x([K*1.85,21,n0*1.85],[K*1.85,31.9,n0*1.85],I0,l0,lt.STEEL);for(let K=0;K<B0.length;K++){let n0=B0[K],r0=H0(n0);for(let[p0,q0,Y0,v]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])if(x([p0*r0,n0,q0*r0],[Y0*r0,n0,v*r0],.2,l0,lt.STEEL),K+1<B0.length){let w=B0[K+1],Y=H0(w);x([p0*r0,n0,q0*r0],[Y0*Y,w,v*Y],Z,l0,lt.STEEL),x([Y0*r0,n0,v*r0],[p0*Y,w,q0*Y],Z,l0,lt.STEEL)}}for(let K=0;K<5;K++){let n0=B0[K],r0=B0[K+1],p0=(n0+r0)/2;x([-1.3,n0+.08,-.5],[1.3,p0+.08,-.5],.15,S0,lt.STEEL,.9),x([1.3,p0+.08,.5],[-1.3,r0+.08,.5],.15,S0,lt.STEEL,.9),c0(1.25,H0(p0)+.1,p0,p0+.14,-1,1,S0,lt.STEEL),c0(-H0(r0)-.1,-1.25,r0,r0+.14,-1,1,S0,lt.STEEL)}c0(-H0(tt),-1.25,tt,tt+.14,-1,1,S0,lt.STEEL);let z0=2.82;s0([[1.95,20.3],[1.95,19.95],[2.1,19.6],[z0,20.3],[1.95,20.3]],48,l0,lt.STEEL),_(1.95,z0,20.3,21,48,b0,lt.STEEL),_(1.95,z0,23.6,24.8,48,b0,lt.STEEL),_(1.95,z0,26.4,27.5,48,b0,lt.STEEL);for(let[K,n0]of[[21,23.6],[24.8,26.4]]){for(let r0=0;r0<16;r0++){let p0=r0/16*Math.PI*2,q0=2.7;x([Math.cos(p0)*q0,K-.05,Math.sin(p0)*q0],[Math.cos(p0)*q0,n0+.05,Math.sin(p0)*q0],.12,l0,lt.STEEL)}l(new g.TorusGeometry(2.7,.05,5,48).rotateX(Math.PI/2).translate(0,K+1.05,0),l0,lt.STEEL)}let h0=3.45,U=4.7,T0=27.45,W0=31.45;_(2,h0+.06,T0-.15,T0+.1,64,x0,lt.PLAIN);for(let K=0;K<24;K++){let n0=(K+.5)/24*Math.PI*2,r0=h0-.12;l(p(new g.CylinderGeometry(.03,.03,1.1,5),Math.cos(n0)*r0,T0+.6,Math.sin(n0)*r0),l0,lt.STEEL)}l(new g.TorusGeometry(h0-.12,.04,4,48).rotateX(Math.PI/2).translate(0,T0+1.15,0),l0,lt.STEEL);for(let K=0;K<48;K++){let n0=K/48*Math.PI*2,r0=Math.cos(n0),p0=Math.sin(n0),q0=new g.BoxGeometry(.2,Math.hypot(U-h0,W0-T0)+.1,.1);q0.rotateZ(-Math.atan2(U-h0,W0-T0)).rotateY(-n0),l(p(q0,r0*(h0+U)/2,(T0+W0)/2,p0*(h0+U)/2),l0,lt.RIB)}l(new g.TorusGeometry(h0+.02,.09,6,64).rotateX(Math.PI/2).translate(0,T0+.08,0),l0,lt.STEEL),l(new g.TorusGeometry(h0+(U-h0)*.5,.07,6,64).rotateX(Math.PI/2).translate(0,(T0+W0)/2,0),l0,lt.RIB),_(U-.18,U+.12,W0-.2,W0+.15,64,b0,lt.STEEL);let k0=W0+.15;for(let K=0;K<32;K++){let n0=(K+.5)/32*Math.PI*2,r0=Math.cos(n0)*U,p0=Math.sin(n0)*U;l(p(new g.CylinderGeometry(.04,.05,.5,5),r0,k0+.23,p0),l0,lt.STEEL),l(p(new g.SphereGeometry(.17,8,6),r0,k0+.62,p0),L0,lt.LAMP)}l(new g.TorusGeometry(U,.035,4,64).rotateX(Math.PI/2).translate(0,k0+.36,0),l0,lt.STEEL),s0([[0,31.7],[2.85,31.7],[2.85,31.95],[1.9,32.25],[0,32.25]],48,x0,lt.PLAIN);let F0=[];F0.push(l(new g.SphereGeometry(1,16,8).scale(1.5,1.4,2.3).translate(0,33.1,0),y0,lt.FLAME));let K0=[[.1,-.3,5.45,1.35,.1,.9],[-.1,.9,4.6,1.25,-.1,1.1],[0,-1.4,4.2,1.1,0,.7],[0,1.75,3.2,.9,.1,1.2],[.6,.2,4,1,.4,.6],[-.6,-.2,4.3,1,-.4,.7],[.4,-1.9,2.8,.8,.2,.5]];for(let[K,n0,r0,p0,q0,Y0]of K0){let v=[];for(let J=0;J<=14;J++){let V=J/14;v.push(new g.Vector2(p0*Math.pow(Math.max(Math.sin(Math.PI*Math.pow(V,.75)),0),.9),V*r0))}let w=new g.LatheGeometry(v,12),Y=w.attributes.position;for(let J=0;J<Y.count;J++){let V=Y.getY(J)/r0,w0=V*V,M0=Math.sin(V*Math.PI*1.6)*.25;Y.setXYZ(J,Y.getX(J)*.65+q0*w0+K,Y.getY(J)+32.15,Y.getZ(J)+Y0*w0+M0+n0)}w.computeVertexNormals(),F0.push(l(w,y0,lt.FLAME))}let E0=new g.Box3,A=new g.Box3;for(let K of F0)K.computeBoundingBox(),E0.union(A.copy(K.boundingBox));let D=m.utils.mergeGeometries(L,!1);for(let K of L)K.dispose();D.computeBoundingSphere();let F=r.litMaterial({vertexColors:!0,vertexPars:"attribute float aK; varying float vK;",vertexMain:"vK = aK;",fragmentPars:"varying float vK; uniform vec3 uC;",fragmentMain:`
      int k = int(vK + 0.5);
      vec3 lp = vWorld - uC;
      float ang = atan(lp.z, lp.x);
      albedo = vColor;
      if (k == 1) {                                   // globe lamps and flood lenses
        emissive += vec3(1.0, 0.9, 0.72) * 2.4 * uNight;
      } else if (k == 2) {                            // gold sheet metal flame: hammered, bright rims, lit and flickering at night
        vec3 V = normalize(vWorld - uCamPos);
        float fr = pow(1.0 - abs(dot(V, n)), 2.0);
        albedo = vColor * (0.78 + 0.3 * vnoise(lp.xy * 2.3 + lp.z * 1.7)) * (0.85 + 0.45 * fr);
        float t = clamp((lp.y - 31.8) / 5.8, 0.0, 1.0);
        float fl = vnoise(vec2(lp.y * 1.3 - uTime * 2.6, ang * 1.5 + uTime * 0.7));
        vec3 hot = mix(vec3(1.0, 0.72, 0.28), vec3(1.0, 0.45, 0.12), t);
        emissive += hot * (0.5 + 0.4 * fl) * (1.1 - 0.4 * t) * uNight;
      } else if (k == 3) {                            // fluted drum: 72 flutes, floodlit from the parapet at night
        float f = abs(fract(ang * 72.0 / 6.28318) - 0.5) * 2.0;
        albedo *= 0.9 + 0.1 * smoothstep(0.2, 0.8, f);
        emissive += vColor * uNight * 0.4 * smoothstep(12.0, 5.0, lp.y) * step(2.85, length(lp.xz));
      } else if (k == 4 || k == 7) {                  // white steel: weathered streaks; floods fade up the lattice, flame glow in the bowl
        albedo *= 0.93 + 0.07 * vnoise(vec2(ang * 6.0, lp.y * 0.4));
        emissive += vColor * uNight * 0.22 * smoothstep(22.0, 11.0, lp.y);
        if (k == 7) emissive += vec3(1.0, 0.68, 0.32) * uNight * 0.3 * smoothstep(28.0, 31.5, lp.y);
      } else if (k == 5) {                            // split-face block: 20 cm courses, 40 cm units in running bond
        float rr = length(lp.xz);
        float c = floor(lp.y / 0.2);
        float u = ang * rr / 0.4 + 0.5 * mod(c, 2.0);
        vec2 cell = vec2(floor(u), c);
        albedo *= 0.86 + 0.2 * hash2(cell) + 0.08 * vnoise(lp.xy * 9.0 + lp.z * 7.0);
        float ay = max(fwidth(lp.y), 1e-4), au = max(fwidth(u), 1e-4);
        float joint = max(1.0 - smoothstep(0.0, ay * 1.5, min(fract(lp.y / 0.2), 1.0 - fract(lp.y / 0.2)) * 0.2 - 0.006),
                          1.0 - smoothstep(0.0, au * 1.5, min(fract(u), 1.0 - fract(u)) - 0.015));
        albedo = mix(albedo, vec3(0.42, 0.36, 0.31), joint * 0.6 * step(n.y, 0.5));
        float door = smoothstep(4.0, 1.0, length(vec2(lp.z, lp.y - 2.4))) * step(0.0, lp.x);
        emissive += vec3(1.0, 0.82, 0.55) * 0.25 * door * uNight;     // the awning light pool
      } else if (k == 6) {                            // storefront glass: sky sheen by day, warm lobby at night
        albedo = vColor * (0.9 + 0.2 * smoothstep(0.0, 2.4, lp.y - 0.0));
        emissive += vec3(1.0, 0.85, 0.6) * 0.55 * uNight;
      }`,uniforms:{uC:{value:new g.Vector3(Gt,d0,Ft)}}}),e0=new g.Mesh(D,F);e0.name="olympic_cauldron",e0.position.set(Gt,d0,Ft),e0.updateMatrix(),e0.matrixAutoUpdate=!1;let f0=new g.Group;f0.add(e0),m.castShadow(f0);let u0=m.collide,g0=(K,n0)=>{let r0=new Float32Array(n0*2);for(let p0=0;p0<n0;p0++){let q0=p0/n0*Math.PI*2;r0[p0*2]=Gt+Math.cos(q0)*K,r0[p0*2+1]=Ft+Math.sin(q0)*K}return r0};u0.addCircle(Gt,Ft,a0-.3,{top:d0+Z0-.45,bottom:d0+E,id:"olympic_cauldron:base"},24),u0.addPolygon(g0(a0+.06,24),{holes:[g0(a0-.34,24)],top:d0+Z0,bottom:d0+E,id:"olympic_cauldron:parapet"}),u0.addCircle(Gt,Ft,3,{top:d0+T0,bottom:d0+Z0-.5,id:"olympic_cauldron:tower",walkable:!1},12),u0.addCircle(Gt,Ft,h0+.05,{top:d0+T0+.1,bottom:d0+26.4,id:"olympic_cauldron:deck"},24),u0.addPolygon(g0(U+.15,32),{holes:[g0(h0-.15,32)],top:d0+k0+.85,bottom:d0+T0+.1,id:"olympic_cauldron:bowl",walkable:!1}),u0.addBox(Gt,Ft,1.98,1.98,0,{top:d0+31.7,bottom:d0+T0+.1,id:"olympic_cauldron:core",walkable:!1}),u0.addCircle(Gt,Ft,2.87,{top:d0+32.25,bottom:d0+31.7,id:"olympic_cauldron:dish"},20),u0.addBox(Gt+(E0.min.x+E0.max.x)/2,Ft+(E0.min.z+E0.max.z)/2,(E0.max.x-E0.min.x)/2,(E0.max.z-E0.min.z)/2,0,{top:d0+E0.max.y,bottom:d0+32.25,id:"olympic_cauldron:flame",walkable:!1});let N0=new Float32Array(32);for(let K=0;K<16;K++){let n0=K/16*Math.PI*2;N0[K*2]=Gt+Math.cos(n0)*(a0+.8),N0[K*2+1]=Ft+Math.sin(n0)*(a0+.8)}return m.treeless.push(N0),f0}var sn={};Vt(sn,{build:()=>La,meta:()=>ya});var ya={key:"aerospace",name:"Montgomery Knight Building",osmIds:["w42831079"],anchor:[119.5,303],facts:["Main building of the Guggenheim School of Aerospace Engineering","Built 1968 for the NASA-funded Space Science and Technology Center","Wind tunnel, structures lab and machine shop inside","Out front: Yellow Jacket Space Program liquid rockets"]},ko=[{id:"goldilox",name:"GoldiLOX",x:115.55,len:5.49,diam:.203,nose:.95,massKg:null,propellant:"kerolox",thrustN:4e3,burnS:null,apogeeM:1500,flew:"6 Jan 2023, Mojave Desert",plaque:["Subscale KeroLOX rocket, first flight","6 Jan 2023, Mojave Desert","5.5 m tall, 203 mm wide","YJ-1S engine: 900 lbf, LOX / kerosene","Apogee about 1.5 km (5,000 ft)"],fin:[.52,.2,.21,.26],finCol:"#8E9399",base:"#D6D8DA",layers:[[.2,.38,"#1A2238"],[.38,.47,"#EDEDEA"],[.47,.565,"#1A2238"],[.565,.665,"#EDEDEA"],[.665,1,"#1A2238"],[.827,1,"#3B3E44"],[.839,.846,"#EDEDEA"],[.853,.86,"#EDEDEA"]],labels:[["PROGRAM",1,.29,.13,"#E3D49A"],["SPACE",1,.425,.12,"#1A2238"],["JACKET",1,.5175,.12,"#D6E6F5"],["YELLOW",1,.615,.12,"#1A2238"],["YJSP",0,.78,.19,"#EDEDEA"]]},{id:"darcy2",name:"Darcy II",x:112.95,len:3.5,diam:.102,nose:.6,massKg:25.6,propellant:"n2o_ipa",thrustN:2e3,burnS:12,apogeeM:9200,flew:"16 Dec 2023, Mojave Desert",plaque:["Record flight 16 Dec 2023","3.5 m tall, 102 mm wide, 25.6 kg","450 lbf for 12 s: nitrous oxide / IPA","Apogee 9.2 km (30,187 ft): a collegiate","liquid-rocket record at the time"],fin:[.3,.1,.12,.15],finCol:"#8E9399",base:"#F2F2EE",layers:[[0,.12,"#151515"],[.829,1,"#A9ADB2"]],labels:[["DARCY II",0,.62,.075,"#151515"],["YJSP",1,.42,.07,"#151515"]]},{id:"vespula",name:"Vespula",x:110.35,len:7,diam:.254,nose:1.15,massKg:null,propellant:"kerolox",thrustN:11100,burnS:null,apogeeM:17250,flew:"11 Apr 2026",carbon:!0,plaque:["KeroLOX rocket, flew 11 Apr 2026","7.0 m tall, 254 mm wide","Prometheus engine: 2,500 lbf, LOX / kerosene","Apogee 17.25 km (56,590 ft ASL): a","collegiate liquid-rocket record at the time"],fin:[.62,.22,.28,.3],finCol:"#1C1D20",base:"#1E1F22",layers:[[.06,.1,"#9CA3AA"],[.37,.42,"#9CA3AA"],[.6,.64,"#9CA3AA"],[.826,.836,"#2FAE4A"],[.836,1,"#17181A"]],labels:[["YJSP",1,.72,.18,"#F2F2EE"]]},{id:"felicette",name:"Felicette",x:107.75,len:6.1,diam:.203,nose:1.3,massKg:177,propellant:"n2o_ipa",thrustN:8e3,burnS:23,apogeeM:14400,flew:"15 May 2026, Black Rock Desert",plaque:["Flew 15 May 2026, Black Rock Desert","6.1 m tall, 203 mm wide, 177 kg","1,800 lbf for 23 s: nitrous oxide / IPA","Apogee 14.4 km (47,366 ft)","above the playa (AGL)"],fin:[.6,.22,.25,.3],finCol:"#1C1C1E",base:"#F4F4F1",layers:[[.64,.75,"#E2B33C",.045],[0,.17,"#1C1C1E",.03],[.787,1,"#1C1C1E"]],labels:[["YJSP",0,.6,.17,"#1C1C1E"],["FELICETTE",0,.47,.15,"#1C1C1E"]]}],qt=262.75,Aa=0,Pa=1,Ma=2,ka=3,Ca=4,Ba=5,Ot=6,Ea=7,Sa=8,re=9,tn=10,go=11,ie=12,za=13,Da=14,qo=276,Lt=4.65,ce=14.5,At=15.2,no=12.6,xo=3.3,on=.9,en=.6,Na=Math.hypot(on,en);async function La(m){let{THREE:g}=m,r=Z=>{let z0=m.look.lin(Z);return[z0.r,z0.g,z0.b]},L=[1,1,1],W={conc:r("#B8B0A3"),cream:r("#DAD6CE"),fin:r("#C8C2B6"),roof:r("#8F8E88"),mech:r("#9EA2A3"),steel:r("#3A3C40"),rail:r("#E4E4E0"),lamp:r("#F4E3B8"),navy:r("#0F2740"),dark:r("#26282C"),yellow:r("#E2B21E")},a0=-1/0;for(let Z=0;Z<=12;Z++)for(let z0=0;z0<=3;z0++)a0=Math.max(a0,m.heightAt(117.85+.4*Z,263.6+.3*z0));let t0=a0+.1,d0=(Z,z0)=>m.heightAt(Z,z0)-t0,E=Z=>new Float32Array([Z[0],Z[2],Z[1],Z[2],Z[1],Z[3],Z[0],Z[3]]),l=m.terrain.ringStats(E([97,134,260,343])).min-t0-.6,p=fe(),s0=(Z=0)=>({k:Aa,c:L,q:Z}),_=Z=>({k:Ot,c:Z}),G={k:Ca,c:W.roof},Q=[111.9,127.7,267.15,274.5];p.box(Q,l,no,s0(),G,"s");for(let Z of[[111.8,127.8,267.05,267.4],[111.8,112.15,267.4,274.5],[127.45,127.8,267.4,274.5]])p.box(Z,no,no+.35,_(W.conc),_(W.conc),"",_(W.conc));p.box([114,116.6,269.2,271.6],no,no+1.3,{k:re,c:W.mech},_(W.mech)),p.box([118.3,121.7,267.11,267.15],4.4,11.6,{..._(W.cream),n:{k:Ea}},_(W.cream),"s"),p.box([117.85,122.65,264.5,267.15],l,3.55,{k:Ba,c:L,n:{q:1}},null,"s");for(let Z of[117.45,122.65])p.box([Z,Z+.4,264.35,264.75],l,3.55,_(W.cream));p.box([116.4,124.1,262.6,267.15],3.55,4.4,_(W.conc),_(W.conc),"s",_(W.conc)),p.box([118.2,122.3,263.3,263.5],3.5,3.55,{k:ie,c:W.lamp},null,"",{k:ie,c:W.lamp}),p.box([117.85,122.65,263.6,264.5],l,0,_(W.conc),_(W.conc),"s");let o0=[111.5,127.7,274.5,339.5];p.box(o0,l,4.3,{...s0(),s:{q:4}},null),p.box([111.4,127.8,274.5,339.6],4.3,Lt,_(W.conc),_(W.conc),"",_(W.conc)),p.box([112.5,126.7,275.2,338.8],Lt,At,{k:Ma,c:L},G,"ns"),p.box([111.5,127.7,274.5,275.2],Lt,At,{...s0(),n:{q:3}},null),p.box([111.5,127.7,338.8,339.5],Lt,At,s0(),null);for(let Z of[274.5,338.8])p.box([111.45,127.75,Z-.05,Z+.75],At,At+.25,_(W.conc),_(W.conc),"",_(W.conc));p.box([115.5,123.5,296,312],At,At+2.6,{k:re,c:W.mech},_(W.mech)),p.box([116.5,119,322,325],At,At+1.2,{k:re,c:W.mech},_(W.mech));let A0=[126.7,133.9,297.2,303.5],x=[126.7,130.4,331.1,342.6];p.box(A0,l,At-.05,s0(1),G,"w"),p.box(x,l,At-.05,s0(1),G);let c0=[97.05,111.5,302.9,313.8];p.box(c0,l,4.3,s0(2),null,"e"),p.box([96.95,111.4,302.8,313.9],4.3,Lt,_(W.conc),G,"e",_(W.conc));let l0=At-.3,b0=(Z,z0,h0)=>{let U=Z+z0*on,T0=h0+en,W0=h0+2,k0=(K0,E0,A,D,F,e0,f0,u0)=>z0<0?p.wall(K0,E0,A,D,F,e0,f0,u0):p.wall(A,D,K0,E0,F,e0,f0,u0);k0(U,T0,Z,h0,Lt,l0,L,Pa),k0(Z,W0,U,T0,Lt,l0,W.fin,ka),k0(U,T0,Z,h0,l0,At,W.steel,Ot),k0(Z,W0,U,T0,l0,At,W.steel,Ot);let F0=[p.v([Z,At,h0],[0,1,0],W.steel,Ot,0,0,0),p.v([U,At,T0],[0,1,0],W.steel,Ot,0,0,0),p.v([Z,At,W0],[0,1,0],W.steel,Ot,0,0,0)];p.tri(F0[0],F0[1],F0[2],[0,1,0])};for(let Z=0;Z<31;Z++)b0(112.5,-1,qo+2*Z);for(let Z=304;Z<=328;Z+=2)b0(126.7,1,Z);p.box([114.6,116.8,339.5,340.9],l,0,_(W.conc),_(W.conc),"n");let i0=[103,111.9,265,270.5],C0=m.terrain.ringStats(E(i0)).max-t0+3.3;p.box(i0,l,C0,s0(),null),p.box([102.9,111.9,264.8,270.6],C0,C0+.55,_(W.cream),_(W.cream),"",_(W.cream));for(let Z of[103,106.7,109.05,111.4])p.box([Z,Z+.5,264.85,265],l,C0,_(W.cream),null,"s");p.box([103.5,106.7,264.95,265],l,C0-.35,{k:Sa,c:L,q:1},_(W.steel),"s");{let Z=d0(105.1,264.9);p.box([104.85,105.35,264.93,264.95],Z+1.35,Z+1.7,_(W.yellow),_(W.yellow),"s",_(W.yellow))}let D0=8.7,y0=9.27;p.box([112.3,116.3,267.05,267.15],D0,y0,_(W.navy),_(W.navy),"s",_(W.navy)),Ze(p,[116.3,D0,267.03],[112.3,y0,267.03],[0,0,-1],Ta,.8);let x0=[];ko.forEach((Z,z0)=>{let h0=Z.diam/2,U=Z.x,T0=qt+Math.max(h0+.06,(h0+Z.fin[2])*Math.SQRT1_2+.06),W0=Z.len+.45,k0=[U-.75,U+.75,qt-.8,T0+.55],F0=m.terrain.ringStats(E(k0)),K0=F0.max-t0+.12;p.box(k0,F0.min-t0-.3,K0,_(W.conc),_(W.conc)),p.box([U-.25,U+.25,qt-.25,qt+.25],K0,K0+.04,_(W.steel),_(W.steel));let E0=K0+.04;Qe(p,Z,z0,U,E0,qt),Ia(p,U-.2,U+.2,T0,T0+.4,K0,K0+W0,W.rail),p.beam([U,K0,T0-.025],[U,K0+W0,T0-.025],.025,W.steel,Ot);let A={k:go,c:W.steel,q:z0};for(let F of[.3,.7])p.box([U-.02,U+.02,qt+h0-.01,T0-.045],E0+Z.len*F,E0+Z.len*F+.05,A,A,"",A);for(let F of[-.5,.5])p.box([U+F-.07,U+F+.07,qt-.6,qt-.46],K0,K0+.1,_(W.steel),{k:ie,c:W.lamp});let D=qt-.62;for(let F of[-.32,.32])p.box([U+F-.03,U+F+.03,D,D+.06],K0,K0+.6,_(W.steel));p.box([U-.42,U+.42,D-.02,D+.03],K0+.55,K0+.98,_(W.steel),_(W.steel),"",_(W.steel)),Ze(p,[U+.4,K0+.57,D-.04],[U-.4,K0+.945,D-.04],[0,0,-1],Ra(z0),.6),x0.push({R:Z,i:z0,y:t0+E0,padTop:t0+K0,lz:D,tz0:T0,pad:k0})});let S0=fe();{let k0=[];for(let F0=0;F0<=7;F0++)for(let K0=0;K0<=22;K0++){let E0=103+21.5*K0/22,A=260.5+(267.1-260.5)*F0/7,D=K0===0||K0===22||F0===0||F0===7;k0.push(S0.v([E0,d0(E0,A)+(D?.02:.06),A],[0,1,0],L,Da,E0,A,0))}for(let F0=0;F0<7;F0++)for(let K0=0;K0<22;K0++){let E0=F0*23+K0,A=E0+1,D=E0+22+1,F=D+1;S0.tri(k0[E0],k0[A],k0[F],[0,1,0]),S0.tri(k0[E0],k0[F],k0[D],[0,1,0])}}let L0=$a(g),X0={value:new g.Vector4(1,1,1,1)},Z0=Je(m,L0,X0,1),O0=new g.Group,tt=(Z,z0,h0)=>{let U=new g.Mesh(Z,z0);return U.position.y=t0,U.updateMatrix(),U.matrixAutoUpdate=!1,U.name=h0,O0.add(U),U};m.castShadow(tt(p.build(g),Z0,"aerospace"),m.look.depthMaterial({...an,uniforms:{uShown:X0}})),tt(S0.build(g),Z0,"aerospace:paving");let B0=m.collide,H0=t0-3;B0.addPolygon(E(Q),{top:t0+no,bottom:H0,id:"aerospace:north"}),B0.addPolygon(E(o0),{top:t0+At,bottom:H0,id:"aerospace:bar"}),B0.addPolygon(E([114,116.6,269.2,271.6]),{top:t0+no+1.3,bottom:t0+no,id:"aerospace:unit"}),B0.addPolygon(E([116.5,119,322,325]),{top:t0+At+1.2,bottom:t0+At,id:"aerospace:penthouse2"}),B0.addPolygon(E(A0),{top:t0+At,bottom:H0,id:"aerospace:esm_link"}),B0.addPolygon(E(x),{top:t0+At,bottom:H0,id:"aerospace:gug_link"}),B0.addPolygon(E(c0),{top:t0+Lt,bottom:H0,id:"aerospace:wing"}),B0.addPolygon(E([115.5,123.5,296,312]),{top:t0+At+2.6,bottom:t0+At,id:"aerospace:penthouse"}),B0.addPolygon(E([117.85,122.65,264.5,267.15]),{top:t0+3.55,bottom:H0,id:"aerospace:vestibule"}),B0.addBox(120.25,264.875,3.85,2.275,0,{top:t0+4.4,bottom:t0+3.55,id:"aerospace:canopy"});for(let Z of[117.65,122.85])B0.addBox(Z,264.55,.2,.2,0,{top:t0+3.55,bottom:H0,id:"aerospace:post",walkable:!1});B0.addPolygon(E([102.9,111.9,264.8,270.6]),{top:t0+C0+.55,bottom:H0,id:"aerospace:yard"}),B0.addPolygon(E([112.3,116.3,267.03,267.15]),{top:t0+y0,bottom:t0+D0,id:"aerospace:sign",walkable:!1});let I0=(Z,z0)=>{let h0=Z.R.diam/2,U=`aerospace:rocket_${Z.R.id}`,T0=z0?qt-(h0+Z.R.fin[2])*.75:Z.tz0,W0=Z.tz0+.42;B0.remove(U),B0.addBox(Z.R.x,(T0+W0)/2,z0?Math.max(.3,(h0+Z.R.fin[2])*.75):.22,(W0-T0)/2,0,{top:Z.y+Z.R.len+.4,bottom:Z.padTop-.2,id:U,walkable:!1})};for(let Z of x0)I0(Z,!0),B0.addPolygon(E(Z.pad),{top:Z.padTop,bottom:H0,id:`aerospace:pad_${Z.R.id}`}),B0.addBox(Z.R.x,Z.lz+.005,.42,.05,0,{top:Z.padTop+.98,bottom:Z.padTop-.2,id:`aerospace:plaque_${Z.R.id}`,walkable:!1});return m.treeless.push(new Float32Array([117.7,264.5,122.8,264.5,122.8,267.2,127.7,267.5,127.7,297.2,133.9,297.2,133.9,303.5,127.7,303.5,127.7,331.1,130.4,331.1,130.4,342.6,126.7,342.6,126.7,341,111.5,341,111.5,313.9,96.9,313.9,96.9,302.8,111.5,302.8,111.5,274.5,111.9,274.5,111.9,267.15,117.7,267.15]),E([102.3,124.6,260.4,270.7])),m.anchors.yjspRockets=x0.map(Z=>{let{R:z0,i:h0,y:U,lz:T0}=Z;return{id:z0.id,name:z0.name,x:z0.x,y:U,z:qt,yaw:0,length:z0.len,diameter:z0.diam,massKg:z0.massKg,propellant:z0.propellant,thrustN:z0.thrustN,burnS:z0.burnS,apogeeM:z0.apogeeM,flew:z0.flew,plaque:{x:z0.x,y:m.heightAt(z0.x,T0-.9),z:T0-.9},setShown(W0){X0.value.setComponent(h0,W0?1:0),I0(Z,W0)},model(){let W0=fe();Qe(W0,z0,h0,0,0,0);let k0=new g.Mesh(W0.build(g),Je(m,L0,{value:new g.Vector4(1,1,1,1)},0));return k0.name=`yjsp:${z0.id}`,k0}}}),O0}function fe(){let m=[],g=[],r=[],L=[],W=[],a0=0,t0=(l,p,s0,_,G,Q,o0)=>(m.push(l[0],l[1],l[2]),g.push(p[0],p[1],p[2]),r.push(s0[0],s0[1],s0[2]),L.push(_,G,Q,o0),a0++),d0=(l,p,s0,_)=>{let G=m[l*3],Q=m[l*3+1],o0=m[l*3+2],A0=m[p*3]-G,x=m[p*3+1]-Q,c0=m[p*3+2]-o0,l0=m[s0*3]-G,b0=m[s0*3+1]-Q,i0=m[s0*3+2]-o0;(x*i0-c0*b0)*_[0]+(c0*l0-A0*i0)*_[1]+(A0*b0-x*l0)*_[2]<0?W.push(l,s0,p):W.push(l,p,s0)},E={v:t0,tri:d0,quad(l,p,s0,_,G,Q=0){let o0=l.map((A0,x)=>t0(A0,p,s0,_,G[x][0],G[x][1],Q));d0(o0[0],o0[1],o0[2],p),d0(o0[0],o0[2],o0[3],p)},wall(l,p,s0,_,G,Q,o0,A0,x=0){let c0=Math.hypot(s0-l,_-p),l0=[(_-p)/c0,0,-(s0-l)/c0];E.quad([[l,G,p],[s0,G,_],[s0,Q,_],[l,Q,p]],l0,o0,A0,[[0,G],[c0,G],[c0,Q],[0,Q]],x)},box(l,p,s0,_,G=null,Q="",o0=null){let[A0,x,c0,l0]=l,b0=(C0,D0,y0,x0,S0)=>{if(Q.includes(C0))return;let L0={..._,..._[C0]||{}};E.wall(D0,y0,x0,S0,p,s0,L0.c,L0.k,L0.q||0)};b0("n",A0,c0,x,c0),b0("e",x,c0,x,l0),b0("s",x,l0,A0,l0),b0("w",A0,l0,A0,c0);let i0=(C0,D0,y0)=>E.quad([[A0,C0,c0],[x,C0,c0],[x,C0,l0],[A0,C0,l0]],[0,y0,0],D0.c,D0.k,[[A0,c0],[x,c0],[x,l0],[A0,l0]],D0.q||0);G&&i0(s0,G,1),o0&&i0(p,o0,-1)},beam(l,p,s0,_,G){let Q=ue([p[0]-l[0],p[1]-l[1],p[2]-l[2]]),o0=Math.abs(Q[1])>.9?[1,0,0]:[0,1,0],A0=ue([Q[1]*o0[2]-Q[2]*o0[1],Q[2]*o0[0]-Q[0]*o0[2],Q[0]*o0[1]-Q[1]*o0[0]]),x=[Q[1]*A0[2]-Q[2]*A0[1],Q[2]*A0[0]-Q[0]*A0[2],Q[0]*A0[1]-Q[1]*A0[0]],c0=(b0,i0,C0)=>[b0[0]+(A0[0]*i0+x[0]*C0)*s0,b0[1]+(A0[1]*i0+x[1]*C0)*s0,b0[2]+(A0[2]*i0+x[2]*C0)*s0],l0=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let b0=0;b0<4;b0++){let[i0,C0]=l0[b0],[D0,y0]=l0[(b0+1)%4],x0=ue([A0[0]*(i0+D0)+x[0]*(C0+y0),A0[1]*(i0+D0)+x[1]*(C0+y0),A0[2]*(i0+D0)+x[2]*(C0+y0)]);E.quad([c0(l,i0,C0),c0(l,D0,y0),c0(p,D0,y0),c0(p,i0,C0)],x0,_,G,[[0,0],[0,0],[0,0],[0,0]])}},build(l){let p=new l.BufferGeometry;return p.setAttribute("position",new l.Float32BufferAttribute(m,3)),p.setAttribute("normal",new l.Float32BufferAttribute(g,3)),p.setAttribute("color",new l.Float32BufferAttribute(r,3)),p.setAttribute("aK",new l.Float32BufferAttribute(L,4)),p.setIndex(a0>65535?new l.Uint32BufferAttribute(W,1):new l.Uint16BufferAttribute(W,1)),p.computeBoundingSphere(),p},get tris(){return W.length/3}};return E}function ue(m){let g=Math.hypot(m[0],m[1],m[2])||1;return[m[0]/g,m[1]/g,m[2]/g]}function Ze(m,g,r,L,W,a0){let[t0,d0,E,l]=W;m.quad([[g[0],g[1],g[2]],[r[0],g[1],r[2]],[r[0],r[1],r[2]],[g[0],r[1],g[2]]],L,[1,1,1],za,[[t0,d0],[E,d0],[E,l],[t0,l]],a0)}function Qe(m,g,r,L,W,a0){let t0=g.diam/2,d0=g.nose,E=18,l=[1,1,1],p=(t0*t0+d0*d0)/(2*t0),s0=[[0,t0,0],[g.len-d0,t0,0]];for(let C0=1;C0<=9;C0++){let D0=d0*(1-C0/9),y0=d0-D0,x0=Math.max(0,Math.sqrt(p*p-y0*y0)+t0-p);s0.push([g.len-D0,x0,y0/Math.sqrt(p*p-y0*y0)])}let _=s0.map(([C0,D0,y0])=>{let x0=[],S0=Math.hypot(1,y0);for(let L0=0;L0<=E;L0++){let X0=-Math.PI+2*Math.PI*L0/E,Z0=Math.sin(X0),O0=-Math.cos(X0);x0.push(m.v([L+Z0*D0,W+C0,a0+O0*D0],[Z0/S0,y0/S0,O0/S0],l,tn,X0,C0,r))}return x0});for(let C0=0;C0<_.length-1;C0++)for(let D0=0;D0<E;D0++){let y0=-Math.PI+2*Math.PI*(D0+.5)/E,x0=[Math.sin(y0),.2,-Math.cos(y0)],S0=_[C0],L0=_[C0+1];m.tri(S0[D0],S0[D0+1],L0[D0+1],x0),m.tri(S0[D0],L0[D0+1],L0[D0],x0)}let G=[.16,.16,.17],Q=m.v([L,W,a0],[0,-1,0],G,go,0,0,r),o0=[];for(let C0=0;C0<E;C0++){let D0=2*Math.PI*C0/E;o0.push(m.v([L+Math.sin(D0)*t0,W,a0-Math.cos(D0)*t0],[0,-1,0],G,go,0,0,r))}for(let C0=0;C0<E;C0++)m.tri(Q,o0[C0],o0[(C0+1)%E],[0,-1,0]);let[A0,x,c0,l0]=g.fin,b0=Math.max(.004,g.diam*.03),i0=Wa(g.finCol);for(let C0=0;C0<4;C0++){let D0=Math.PI/4+C0*Math.PI/2,y0=[Math.sin(D0),-Math.cos(D0)],x0=[Math.cos(D0),Math.sin(D0)],S0=(X0,Z0,O0)=>[L+y0[0]*X0+x0[0]*O0*b0,W+Z0,a0+y0[1]*X0+x0[1]*O0*b0],L0=[[t0-.01,.02],[t0-.01,A0],[t0+c0,A0-l0],[t0+c0,A0-l0-x]];for(let X0 of[1,-1])m.quad(L0.map(([Z0,O0])=>S0(Z0,O0,X0)),[x0[0]*X0,0,x0[1]*X0],i0,go,[[0,0],[0,0],[0,0],[0,0]],r);for(let X0=1;X0<4;X0++){let[Z0,O0]=L0[X0],[tt,B0]=L0[(X0+1)%4],H0=-(B0-O0),I0=tt-Z0,Z=Math.hypot(H0,I0);m.quad([S0(Z0,O0,1),S0(tt,B0,1),S0(tt,B0,-1),S0(Z0,O0,-1)],[y0[0]*H0/Z,I0/Z,y0[1]*H0/Z],i0,go,[[0,0],[0,0],[0,0],[0,0]],r)}}}function Ia(m,g,r,L,W,a0,t0,d0){let E=[[g,L],[r,L],[r,W],[g,W]];for(let[p,s0]of E)m.beam([p,a0,s0],[p,t0,s0],.022,d0,Ot);let l=Math.round((t0-a0)/.5);for(let p=1;p<=l;p++){let s0=a0+(t0-a0)*(p-1)/l,_=a0+(t0-a0)*p/l;for(let G=0;G<4;G++){let[Q,o0]=E[G],[A0,x]=E[(G+1)%4];m.beam([Q,_,o0],[A0,_,x],.012,d0,Ot),p%2?m.beam([Q,s0,o0],[A0,_,x],.009,d0,Ot):m.beam([A0,s0,x],[Q,_,o0],.009,d0,Ot)}}}function Wa(m){let g=parseInt(m.slice(1),16);return[g>>16,g>>8&255,g&255].map(r=>(r/=255,r<=.04045?r/12.92:((r+.055)/1.055)**2.4))}var Mo=1024,nn=(m,g,r,L)=>[m/Mo,1-L/Mo,r/Mo,1-g/Mo],Ra=m=>nn(256+m%2*384,480+Math.floor(m/2)*180,256+m%2*384+384,480+Math.floor(m/2)*180+180),Ta=nn(256,860,1024,970),Oo=new Map;function $a(m){let g=document.createElement("canvas");g.width=g.height=Mo;let r=g.getContext("2d"),L="Helvetica, Arial, sans-serif";r.textBaseline="middle",r.textAlign="center",r.fillStyle="#FFFFFF";let W=0;for(let d0 of ko)for(let[E,l]of d0.labels){let p=`${E}|${l}`;if(Oo.has(p)||l===0&&E.length>4)continue;r.font=`bold 60px ${L}`;let _=Math.ceil(r.measureText(E).width)+12,G=W*80;r.fillText(E,6+_/2,G+41),Oo.set(p,[6,G+14,6+_,G+66]),W++}let a0=0;for(let d0 of ko)for(let[E,l]of d0.labels){if(!(l===0&&E.length>4))continue;let p=a0*80,s0=58;r.font=`bold 54px ${L}`,[...E].forEach((_,G)=>{_!==" "&&r.fillText(_,p+40,484+s0*G+s0/2+2)}),Oo.set(`${E}|${l}`,[p+10,484,p+70,484+s0*E.length]),a0++}ko.forEach((d0,E)=>{let l=256+E%2*384,p=480+Math.floor(E/2)*180;r.fillStyle="#0F2740",r.fillRect(l,p,384,180),r.fillStyle="#B3A369",r.fillRect(l+6,p+6,372,2),r.fillRect(l+6,p+172,372,2),r.fillRect(l+16,p+54,160,3),r.textAlign="left",r.fillStyle="#FFFFFF",r.font=`bold 34px ${L}`,r.fillText(d0.name,l+16,p+32,352),r.font=`15px ${L}`,r.globalAlpha=.8,r.fillText("Yellow Jacket Space Program",l+190,p+34,180),r.globalAlpha=1,r.font=`17px ${L}`,d0.plaque.forEach((s0,_)=>r.fillText(s0,l+16,p+76+_*21,352))}),r.fillStyle="#0F2740",r.fillRect(256,860,768,110),r.fillStyle="#B3A369",r.fillRect(266,870,748,2),r.fillRect(266,958,748,2),r.textAlign="center",r.fillStyle="#FFFFFF",r.font=`bold 52px ${L}`,r.fillText("YELLOW JACKET SPACE PROGRAM",640,905,730),r.font=`20px ${L}`,r.fillStyle="#EAAA00",r.fillText("Student liquid rockets  \xB7  Georgia Tech Aerospace Engineering",640,940,730);let t0=new m.CanvasTexture(g);return t0.anisotropy=4,t0}var an={vertexPars:"attribute vec4 aK; varying vec4 vK; uniform vec4 uShown;",vertexMain:`vK = aK;
  if (aK.x > ${(tn-.5).toFixed(1)} && aK.x < ${(go+.5).toFixed(1)}) {
    float sh = aK.w < 0.5 ? uShown.x : aK.w < 1.5 ? uShown.y : aK.w < 2.5 ? uShown.z : uShown.w;
    transformed *= sh;
  }`};function Je(m,g,r,L){let W=m.look.linV,a0=E=>{let l=m.look.lin(E);return`vec3(${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)})`},t0=E=>E.toFixed(4),d0=ko.map((E,l)=>{let p=E.diam/2,s0=E.layers.map(([G,Q,o0,A0=0])=>`c = mix(c, ${a0(o0)}, band(h + ${t0(A0)} * sin(a), ${t0(G)}, ${t0(Q)}, ah));`).join(`
      `),_=E.labels.map(([G,Q,o0,A0,x])=>{let[c0,l0,b0,i0]=Oo.get(`${G}|${Q}`),C0=Q===1?A0*(b0-c0)/(i0-l0):A0*(i0-l0)/(b0-c0),D0=o0*E.len-C0/2,y0=o0*E.len+C0/2,x0=A0/2;return`{ vec2 lc = ${Q===1?`vec2((${t0(y0)} - t) / ${t0(y0-D0)}, (um + ${t0(x0)}) / ${t0(A0)})`:`vec2((${t0(x0)} - um) / ${t0(A0)}, (${t0(y0)} - t) / ${t0(y0-D0)})`};
        vec2 uv = vec2((${t0(c0)} + lc.x * ${t0(b0-c0)}) / 1024.0, 1.0 - (${t0(l0)} + lc.y * ${t0(i0-l0)}) / 1024.0);
        float m = texture(uAtlas, uv).a * step(0.0, lc.x) * step(lc.x, 1.0) * step(0.0, lc.y) * step(lc.y, 1.0);
        c = mix(c, ${a0(x)}, m); }`}).join(`
      `);return`${l?"else ":""}if (q < ${l}.5) {
      float h = t / ${t0(E.len)}, ah = max(fwidth(h), 1e-4), um = a * ${t0(p)};
      vec3 c = ${a0(E.base)};
      ${E.carbon?"c *= 0.9 + 0.16 * step(0.5, fract(floor(t / 0.012) * 0.5 + floor(a * "+t0(p)+" / 0.012) * 0.5)) * fine;":""}
      ${s0}
      ${_}
      albedo = c;
    }`}).join(`
    `);return m.look.litMaterial({vertexColors:!0,...an,fragmentPars:`
varying vec4 vK;
uniform sampler2D uAtlas;
uniform float uGlow;
uniform vec3 uBrick, uMortar, uConc, uGlass, uSky, uSpand, uWarm, uCream, uLouver, uPave, uDoor;
float bx1(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float line1(float d, float w, float aa) { return 1.0 - smoothstep(w, w + aa, d); }
float band(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
vec3 brickC(float s, float t, float as, float at) {
  float row = floor(t / 0.0677), bs = s / 0.2032 + 0.5 * mod(row, 2.0);
  vec3 c = uBrick * (0.84 + 0.26 * hash2(vec2(floor(bs), row)) + 0.06 * vnoise(vec2(s, t) * 0.7));
  float d = min(abs(fract(t / 0.0677 + 0.5) - 0.5) * 0.0677, abs(fract(bs + 0.5) - 0.5) * 0.2032);
  float j = line1(d, 0.005, max(as, at));
  float fineB = 1.0 - smoothstep(0.012, 0.04, max(as, at));
  return mix(mix(uBrick * 0.97, uMortar, 0.12), mix(c, uMortar, j), fineB);
}
// window glass with a light frame; returns the glass amount, colours c
float punched(inout vec3 c, float s, float t, vec2 r0, vec2 r1, float as, float at) {
  float fr = bx1(s, r0.x, r1.x, as) * bx1(t, r0.y, r1.y, at);
  float gl = bx1(s, r0.x + 0.06, r1.x - 0.06, as) * bx1(t, r0.y + 0.08, r1.y - 0.06, at);
  vec3 g = mix(uGlass, uSky, 0.12 + 0.3 * smoothstep(r0.y, r1.y, t));
  c = mix(mix(c, uCream, fr), g, gl);
  return gl;
}`,fragmentMain:`
{
  float k = vK.x, s = vK.y, t = vK.z, q = vK.w;
  float as = max(fwidth(s), 1e-4), at = max(fwidth(t), 1e-4);
  float fine = 1.0 - smoothstep(0.05, 0.3, max(as, at));
  if (k < 0.5) {
    // ----- orange-red brick; concrete plinth below the ground floor; windows / doors by q
    vec3 c = brickC(s, t, as, at);
    c = mix(c, uConc * (0.9 + 0.12 * vnoise(vec2(s, t) * 0.9)), 1.0 - bx1(t, 0.15, 999.0, at));
    float gl = 0.0; vec2 cell = vec2(0.0);
    if (q > 0.5 && q < 1.5) {
      float fl = floor((t - ${Lt.toFixed(2)}) / ${xo.toFixed(1)}), ft = t - ${Lt.toFixed(2)} - fl * ${xo.toFixed(1)};
      float ci = floor(s / 3.0), cs = s - ci * 3.0;
      gl = t > ${Lt.toFixed(2)} ? punched(c, cs, ft, vec2(0.9, 0.85), vec2(2.1, 2.8), as, at) * step(t, ${(ce-.2).toFixed(2)})
                 : punched(c, cs, t, vec2(0.9, 1.0), vec2(2.1, 3.4), as, at);
      cell = vec2(ci, fl);
    } else if (q < 2.5 && q > 1.5) {
      float ci = floor(s / 2.5);
      gl = punched(c, s - ci * 2.5, t, vec2(0.25, 2.7), vec2(2.25, 3.75), as, at);
      cell = vec2(ci, 7.0);
    } else if (q < 3.5 && q > 2.5) {
      gl = punched(c, s, t, vec2(5.4, 13.35), vec2(6.2, 14.15), as, at);
    } else if (q > 3.5) {
      float dr = bx1(s, 11.1, 12.9, as) * bx1(t, -0.1, 2.6, at);
      vec3 d = mix(uDoor, uGlass, bx1(abs(s - 12.0), 0.08, 0.8, as) * bx1(t, 0.1, 2.45, at));
      c = mix(c, d, dr);
      gl = dr * 0.6;
    }
    albedo = c;
    float lit = step(hash2b(cell + vec2(q * 13.0, 5.0)), 0.55);
    emissive += uWarm * 0.55 * gl * lit * uNight;
  } else if (k < 1.5) {
    // ----- glazed face of a sawtooth bay: one tall window per floor, dark spandrels at the slabs and up to the cap
    float fl = floor((t - ${Lt.toFixed(2)}) / ${xo.toFixed(1)}), ft = t - ${Lt.toFixed(2)} - fl * ${xo.toFixed(1)};
    float gl = bx1(s, 0.07, ${(Na-.07).toFixed(3)}, as) * bx1(ft, 0.6, 3.1, at) * step(t, ${(ce-.1).toFixed(2)});
    vec3 g = mix(uGlass, uSky, 0.12 + 0.3 * smoothstep(0.6, 3.1, ft) + 0.08 * vnoise(vec2(vWorld.z * 0.3, t * 0.2)));
    albedo = mix(uSpand, g, gl);
    float lit = step(hash2(vec2(floor((vWorld.z - ${qo.toFixed(1)}) / 2.0) + step(0.0, n.x) * 61.0, fl) + 3.0), 0.5);
    emissive += uWarm * 0.6 * gl * lit * uNight;
  } else if (k < 2.5) {
    // ----- window wall between the fins: dark glass slots and spandrels, bays locked to the fin grid
    float zz = vWorld.z, az = max(fwidth(zz), 1e-4);
    float bf = mod(zz - ${qo.toFixed(1)}, 2.0), bay = floor((zz - ${qo.toFixed(1)}) / 2.0);
    float fl = floor((t - ${Lt.toFixed(2)}) / ${xo.toFixed(1)}), ft = t - ${Lt.toFixed(2)} - fl * ${xo.toFixed(1)};
    float gl = bx1(bf, 0.3, 1.7, az) * bx1(ft, 0.7, 3.05, at) * step(t, ${(ce-.1).toFixed(2)});
    float mull = line1(abs(bf - 1.0), 0.025, az) * fine;
    vec3 g = mix(uGlass, uSky, 0.1 + 0.3 * smoothstep(0.7, 3.0, ft) + 0.1 * vnoise(vec2(zz * 0.3, t * 0.2)));
    albedo = mix(uSpand, g, gl * (1.0 - mull));
    float lit = step(hash2(vec2(bay + step(0.0, n.x) * 61.0, fl) + 3.0), 0.5);
    emissive += uWarm * 0.6 * gl * (1.0 - mull) * lit * uNight;
  } else if (k < 3.5) {
    // ----- precast fins: board-formed concrete
    albedo = vColor * (0.92 + 0.1 * vnoise(vec2(s * 3.0, t * 0.3)) - 0.04 * line1(abs(fract(t / 1.65) - 0.5) * 1.65 - 0.8, 0.0, at) * fine);
  } else if (k < 4.5) {
    // ----- roof membrane (s, t = world x, z)
    albedo = vColor * (0.9 + 0.12 * vnoise(vec2(s, t) * 0.4)) * (1.0 - 0.12 * step(0.8, vnoise(vec2(s, t) * 0.13)));
  } else if (k < 5.5) {
    // ----- entrance storefront: dark aluminium frame, transom, double doors on the front (q 1), lit lobby
    float fs = mod(s, 1.2);
    float mul = max(line1(min(fs, 1.2 - fs), 0.04, as), max(line1(abs(t - 2.45), 0.05, at), 1.0 - bx1(t, 0.05, 3.45, at)));
    if (q > 0.5) {
      float dr = bx1(abs(s - 2.4), -1.0, 0.9, as) * bx1(t, 0.0, 2.45, at);
      mul = mix(mul, max(line1(abs(abs(s - 2.4) - 0.9), 0.05, as), max(line1(abs(s - 2.4), 0.03, as), line1(abs(t - 1.05), 0.03, at))), dr);
    }
    vec3 g = mix(uGlass, uSky, 0.15 + 0.2 * smoothstep(0.5, 3.4, t));
    float lobby = bx1(t, 0.05, 2.4, at);
    g += uWarm * 0.05 * lobby;
    albedo = mix(g, uDoor, mul);
    emissive += uWarm * (0.35 + 0.35 * lobby) * (1.0 - mul) * uNight;
  } else if (k < 6.5) {
    albedo = vColor * (0.94 + 0.1 * vnoise(vWorld.xz * 0.7 + vWorld.y * 0.3));
  } else if (k < 7.5) {
    // ----- tall window strip over the canopy (stair hall): cream frame, two big windows, dark panel at the foot
    float frame = 1.0 - bx1(s, 0.22, 3.18, as) * bx1(t, 4.4, 11.38, at);
    frame = max(frame, max(bx1(t, 8.25, 8.6, at), bx1(t, 5.15, 5.3, at)));
    float panel = bx1(t, 4.4, 5.15, at);
    float mul = max(line1(abs(t - 6.8), 0.03, at), line1(abs(t - 9.95), 0.03, at)) * fine;
    vec3 g = mix(uGlass, uSky, 0.15 + 0.25 * smoothstep(5.3, 11.4, t));
    vec3 c = mix(mix(g, uDoor, mul), uSpand * 0.8, panel);
    albedo = mix(c, uCream, frame);
    emissive += uWarm * 0.6 * (1.0 - frame) * (1.0 - panel) * (1.0 - mul) * uNight;
  } else if (k < 8.5) {
    // ----- plant louver: horizontal blades
    float b = q > 0.5 ? fract(s / 0.14) : fract(t / 0.11);   // q 1: the yard gate's vertical slats
    albedo = uLouver * mix(0.95, 0.6 + 0.6 * smoothstep(0.2, 0.7, b), fine);
  } else if (k < 9.5) {
    // ----- rooftop plant: ribbed metal
    albedo = vColor * (0.9 + 0.1 * line1(abs(fract(s / 0.3) - 0.5) * 0.3, 0.03, as) * fine) * (0.95 + 0.06 * vnoise(vWorld.xz));
  } else if (k < 10.5) {
    // ----- rocket airframes: livery bands and plain lettering per rocket (q)
    float a = s;
    ${d0}
    emissive += albedo * uWarm * 0.55 * exp(-t * 0.3) * uNight * uGlow;   // uplit at night
  } else if (k < 11.5) {
    albedo = vColor;
    emissive += albedo * uWarm * 0.55 * exp(-t * 0.3) * uNight * uGlow;
  } else if (k < 12.5) {
    albedo = vColor;
    emissive += uWarm * (0.15 + 1.4 * uNight);
  } else if (k < 13.5) {
    // ----- printed plaques and signs
    albedo = pow(texture(uAtlas, vec2(s, t)).rgb, vec3(2.2));
    emissive += albedo * q * 0.5 * uNight;
  } else {
    // ----- forecourt paving: 1.5 m concrete pavers (world x, z)
    vec2 p = vWorld.xz;
    float ap = max(max(fwidth(p.x), fwidth(p.y)), 1e-3), fp = 1.0 - smoothstep(0.03, 0.15, ap);
    vec2 d = abs(fract(p / 1.5 + 0.5) - 0.5) * 1.5;
    float j = line1(min(d.x, d.y), 0.008, ap);
    albedo = uPave * (0.92 + 0.1 * vnoise(p * 1.3) + 0.04 * hash2(floor(p / 1.5) + 11.0)) * (1.0 - 0.22 * j * fp);
  }
}`,uniforms:{uAtlas:{value:g},uShown:r,uGlow:{value:L},uBrick:{value:W("#A65F45")},uMortar:{value:W("#B9B1A4")},uConc:{value:W("#B8B0A3")},uGlass:{value:W("#2F3A40")},uSky:{value:W("#7F97A8")},uSpand:{value:W("#45484D")},uWarm:{value:W("#FFC27A")},uCream:{value:W("#DAD6CE")},uLouver:{value:W("#2A2A30")},uPave:{value:W("#C8C2B4")},uDoor:{value:W("#2B2D31")}}})}var dn={};Vt(dn,{build:()=>Ha,meta:()=>Ka});var Ka={key:"coca_cola",name:"The Coca-Cola Company headquarters",osmIds:["w536717630","w536718218","w536718216","w536718217","w1450102600","w1450102601","w287373844"],anchor:[40,450],facts:["North Avenue Tower: 29 floors, 122.8 m, 1980 (FABRAP)","Granite skin with deeply recessed windows","Two glass pyramid skylights light the top floor","Global headquarters of The Coca-Cola Company"]},Ga={w536718218:[-35,539.4,-53.3,539.4,-53.4,529.7,-61.9,529.7,-61.9,511.7,-70.7,511.7,-70.8,438.1,-35.1,438.1],w536718216:[68.4,544,41.3,543.9,41.6,480.6,44.3,478,41.7,475.4,41.7,470,68.5,469.9,68.6,534.9,66.1,537.1,68.4,539.7],w536718217:[45.2,470,45.2,466.3,56.3,455.5,56,446.6,59.8,442.9,70.7,442.9,73,445.1,72.7,460.2,62.8,469.9],w1450102600:[-19.2,449.5,28.9,450,28.7,454.8,32.2,454.9,32,466.2,45.2,466.3,45.2,470,40.9,469.7,40.9,472.2,32.4,472.1,32.3,476.1,12.6,475.9,12.8,477.1,5.7,479.2,1.1,478.9,-5.6,476.3,-29.3,478.1,-29.1,473.8,-11.8,472.1,-11.9,471.2,-18.8,471.1],w1450102601:[74,448.5,94.2,448.7,94,469.5,73.8,469.3]},_o={pad:12.9,body:[[51.2,395.6],[89,395.6],[89,433.2],[79.3,442.9],[41.5,442.9],[41.5,405.3]],pierNW:[[41.5,395.6],[45.1,395.6],[48.15,398.65],[44.55,402.25],[41.5,399.2]],pierSE:[[89,442.9],[85.4,442.9],[82.35,439.85],[85.95,436.25],[89,439.3]]},ro=7,Co=117.3,Et=116.1,io=122.8,ao=122.6,Uo=3.05,Ho=12,Yo=.9,ht=0,de=1,ln=2,he=3,so=4,rn=5,cn=6,Fa=7,qa=8,Oa=9,fn=10,_a=m=>{let g=0;for(let r=0;r<m.length;r++){let L=m[r],W=m[(r+1)%m.length];g+=L[0]*W[1]-W[0]*L[1]}return g/2},Ua=m=>{let g=[];for(let r=0;r<m.length;r+=2)g.push([m[r],m[r+1]]);return g},un=m=>_a(m)<0?m.slice().reverse():m,Bo=(m,g,r)=>[m[0]+(g[0]-m[0])*r,m[1]+(g[1]-m[1])*r];function Eo(m,g){let r=m.length;return m.map((L,W)=>{let a0=m[(W+r-1)%r],t0=m[(W+1)%r],d0=L[0]-a0[0],E=L[1]-a0[1],l=t0[0]-L[0],p=t0[1]-L[1],s0=Math.hypot(d0,E)||1,_=Math.hypot(l,p)||1,G=[E/s0,-d0/s0],Q=[p/_,-l/_],o0=G[0]+Q[0],A0=G[1]+Q[1],x=Math.hypot(o0,A0)||1;o0/=x,A0/=x;let c0=g/Math.max(.3,o0*G[0]+A0*G[1]);return[L[0]-o0*c0,L[1]-A0*c0]})}async function Ha(m){let{THREE:g,look:r}=m,L=o=>{let f=m.world.buildings.find(h=>h.id===o);return un(Ua(f?Array.from(f.ring):Ga[o]))},W=o=>m.terrain.ringStats(new Float32Array(o.flat())),a0={p:[],n:[],c:[],w:[],q:[],i:[],nv:0},t0=[255,255,255],d0=ht,E=[0,0,0,0],l=0,p=(o,f,h=[0,0,0,0])=>{d0=o,t0=[1,3,5].map(M=>parseInt(f.slice(M,M+2),16)),E=h};function s0(o,f,h,M,T,N,q,S){return a0.p.push(o,f,h),a0.n.push(M,T,N),a0.c.push(t0[0],t0[1],t0[2]),a0.w.push(q,S,0,d0),a0.q.push(E[0],E[1],E[2],E[3]),a0.nv++}function _(o,f,h,M,T,N){let q=a0.p,S=q[o*3],$=q[o*3+1],j=q[o*3+2],v0=q[f*3]-S,X=q[f*3+1]-$,P0=q[f*3+2]-j,$0=q[h*3]-S,V0=q[h*3+1]-$,J0=q[h*3+2]-j;(X*J0-P0*V0)*M+(P0*$0-v0*J0)*T+(v0*V0-X*$0)*N<0?a0.i.push(o,h,f):a0.i.push(o,f,h)}function G(o,f,h,M){let T=f[0]-o[0],N=f[1]-o[1],q=f[2]-o[2],S=h[0]-o[0],$=h[1]-o[1],j=h[2]-o[2],v0=N*j-q*$,X=q*S-T*j,P0=T*$-N*S,$0=Math.hypot(v0,X,P0)||1;v0/=$0,X/=$0,P0/=$0,v0*M[0]+X*M[1]+P0*M[2]<0&&(v0=-v0,X=-X,P0=-P0);let V0=[o,f,h].map(J0=>s0(J0[0],J0[1],J0[2],v0,X,P0,J0[3]??J0[0]+J0[2],J0[4]??J0[1]-l));_(V0[0],V0[1],V0[2],v0,X,P0)}function Q(o,f,h){let M=0,T=0,N=0;for(let $=0;$<4;$++){let j=o[$],v0=o[($+1)%4];M+=(j[1]-v0[1])*(j[2]+v0[2]),T+=(j[2]-v0[2])*(j[0]+v0[0]),N+=(j[0]-v0[0])*(j[1]+v0[1])}let q=Math.hypot(M,T,N)||1;M/=q,T/=q,N/=q,M*f[0]+T*f[1]+N*f[2]<0&&(M=-M,T=-T,N=-N);let S=o.map(($,j)=>s0($[0],$[1],$[2],M,T,N,h?h[j][0]:$[0]+$[2],h?h[j][1]:$[1]-l));_(S[0],S[1],S[2],M,T,N),_(S[0],S[2],S[3],M,T,N)}function o0(o,f,h,M,T=0){let N=f[0]-o[0],q=f[1]-o[1],S=Math.hypot(N,q);if(S<.01||M<=h)return;let $=q/S,j=-N/S,v0=s0(o[0],h,o[1],$,0,j,T,h-l),X=s0(f[0],h,f[1],$,0,j,T+S,h-l),P0=s0(f[0],M,f[1],$,0,j,T+S,M-l),$0=s0(o[0],M,o[1],$,0,j,T,M-l);_(v0,X,P0,$,0,j),_(v0,P0,$0,$,0,j)}function A0(o,f,h=!0,M=[]){let T=$=>$.map(j=>new g.Vector2(j[0],j[1])),N=[o,...M].flat(),q=h?1:-1,S=a0.nv;for(let $ of N)s0($[0],f,$[1],0,q,0,$[0],$[1]);for(let $ of g.ShapeUtils.triangulateShape(T(o),M.map(T)))_(S+$[0],S+$[1],S+$[2],0,q,0)}let x=(o,f,h,M)=>[[o,h],[f,h],[f,M],[o,M]];function c0(o,f,h,M=!0){for(let T=0;T<o.length;T++)o0(o[T],o[(T+1)%o.length],f,h);M&&A0(o,h,!0)}function l0(o,f,h,M,T){let N=Eo(o,M),q=o.length;p(ht,T);for(let S=0;S<q;S++){let $=(S+1)%q;o0(N[$],N[S],f,h),Q([[o[S][0],h,o[S][1]],[o[$][0],h,o[$][1]],[N[$][0],h,N[$][1]],[N[S][0],h,N[S][1]]],[0,1,0])}return N}function b0(o,f,h,M,T=0){let q=(S,$)=>[o+S*Math.cos($),h,f+S*Math.sin($)];p(ht,"#26292C"),A0(Array.from({length:12},(S,$)=>{let j=q(M,$/12*2*Math.PI);return[j[0],j[2]]}),h),p(ht,"#A9ADB0"),h+=.12;for(let S=0;S<6;S++){let $=T+S*Math.PI/3;G(q(M*.12,$),q(M*.92,$-.16),q(M*.92,$+.16),[0,1,0])}}function i0(o,f,h,M,T,N){p(ht,N),c0(o,f,h,!1);let q=l0(o,M,h,T,N);p(ht,"#3A3D40"),A0(q,M)}let C0=[];function D0(o,f,h,M){o=un(o);let T=o.map($=>m.heightAt($[0],$[1])),N=o.reduce(($,j)=>[$[0]+j[0]/o.length,$[1]+j[1]/o.length],[0,0]),q=Math.max(...T,...[0,.35,.7].flatMap($=>o.map(j=>m.heightAt(Bo(N,j,$)[0],Bo(N,j,$)[1]))))+f;p(ht,h),c0(o,Math.min(...T)-.6,q,!1);let S=l0(o,q-.2,q,.35,h);p(ht,M),A0(S,q-.1),C0.push([o,q-.1,Math.min(...T)-1])}function y0(o,f,h,M,T,N){p(ht,N);for(let q=0;q<6;q++){let S=q*Math.PI/3,$=S+Math.PI/3,j=(X,P0,$0)=>[o+X*Math.cos(P0),$0,f+X*Math.sin(P0)],v0=[Math.cos(S+.5),.5,Math.sin(S+.5)];Q([j(M,S,h-.1),j(M,$,h-.1),j(M*.75,$,h+T*.7),j(M*.75,S,h+T*.7)],v0),G(j(M*.75,S,h+T*.7),j(M*.75,$,h+T*.7),[o,h+T,f],[v0[0],2,v0[2]])}}let x0=_o.pad,S0=_o.body,L0=_o.pierNW,X0=_o.pierSE,Z0=[S0,L0,X0,L("w536718218"),L("w536718216"),L("w536718217"),L("w1450102600"),L("w1450102601")],O0=Math.min(...Z0.map(o=>W(o).min))-1.5;l=x0;let tt="#CFCAC2",B0=Eo(S0,1.5);p(he,"#1E2328",[1.55,0,0,0]);for(let o=0;o<B0.length;o++)o0(B0[o],B0[(o+1)%B0.length],O0,x0+ro);p(ht,"#BDB8B0"),A0(S0,x0+ro,!1,[B0.slice().reverse()]);let H0=o=>Math.hypot(S0[(o+1)%6][0]-S0[o][0],S0[(o+1)%6][1]-S0[o][1]),I0={0:H0(0)-Yo-Ho*Uo,1:Yo,3:H0(3)-Yo-Ho*Uo,4:Yo};for(let o of[0,1,3,4])p(ln,tt,[I0[o],Ho,Uo,2.15]),o0(S0[o],S0[(o+1)%6],x0+ro,x0+Co);let Z=[[S0[2],X0[3]],[X0[2],S0[3]],[S0[5],L0[3]],[L0[2],S0[0]]];for(let[o,f]of Z){let h=Math.hypot(f[0]-o[0],f[1]-o[1]);p(ln,tt,[0,1,h,2.3]),o0(o,f,x0+ro,x0+Co)}let z0=l0(S0,x0+Et,x0+Co,.4,"#C4BFB6");p(so,"#CFCFCB"),A0(z0,x0+Et);for(let o of[L0,X0]){p(de,tt);for(let M of[0,1,3,4])o0(o[M],o[(M+1)%5],O0,x0+io);o0(o[2],o[3],O0,x0+ro),o0(o[2],o[3],x0+Co,x0+io),p(ht,"#C9C4BB"),A0(o,x0+io);let f=o.reduce((M,T)=>M+T[0],0)/5,h=o.reduce((M,T)=>M+T[1],0)/5;p(Fa,"#B0202A"),c0(x(f-.6,f+.6,h-.6,h+.6),x0+io,x0+io+1.5)}let h0=[Math.SQRT1_2,Math.SQRT1_2],U=[Math.SQRT1_2,-Math.SQRT1_2],T0=o=>{let f=(o-437.1)/2;return[41.5+f,395.6+f]},W0=T0(447.37),k0=T0(521.63),F0=2.8,K0=[[W0[0]+U[0]*F0,W0[1]+U[1]*F0],[k0[0]+U[0]*F0,k0[1]+U[1]*F0],[k0[0]-U[0]*F0,k0[1]-U[1]*F0],[W0[0]-U[0]*F0,W0[1]-U[1]*F0]],E0=(o,f,h)=>[[o,h],[f,h],[f,-h],[o,-h]].map(([M,T])=>[65.25+h0[0]*M+U[0]*T,419.25+h0[1]*M+U[1]*T]);p(ht,"#C8C3BA"),c0(E0(-26.2,-9.9,F0),x0+Et,x0+ao),p(ht,"#DEDCD6"),c0(E0(-.3,11,4),x0+Et,x0+ao),i0(E0(-9.9,-.3,4),x0+Et,x0+ao,x0+ao-3.4,.35,"#B9B4AA"),i0(E0(11,26.2,4),x0+Et,x0+ao,x0+ao-3.4,.35,"#B9B4AA");for(let[o,f]of[[-7.4,0],[-3,0],[13.6,0],[17.1,0],[20.6,0],[24,0]]){let h=E0(o,o,f)[0];b0(h[0],h[1],x0+ao-1.6,o<0?2:1.6,o)}let A=[65.25,419.25],D=[];p(rn,"#3E4A55");for(let o of[1,-1]){let f=[A[0]+U[0]*4.5*o,A[1]+U[1]*4.5*o],h=[f[0]-h0[0]*14.14,f[1]-h0[1]*14.14],M=[f[0]+h0[0]*14.14,f[1]+h0[1]*14.14],T=[f[0]+U[0]*14.14*o,f[1]+U[1]*14.14*o],N=[(h[0]+M[0]+T[0])/3,x0+Et+3.5,(h[1]+M[1]+T[1])/3],q=x0+Et,S=j=>[j[0],q,j[1],(j[0]+j[1])/2.4,(j[0]-j[1])/2.4],$=[N[0],N[1],N[2],(N[0]+N[2])/2.4,(N[0]-N[2])/2.4];for(let[j,v0]of[[h,M],[M,T],[T,h]]){let X=(j[0]+v0[0])/2-N[0],P0=(j[1]+v0[1])/2-N[2];G(S(j),S(v0),$,[X,3,P0])}D.push([h,M,T])}p(ht,"#B5B7B6");let F=[x(82,86.5,399,402),x(84.5,87.5,414,422),x(44,48.5,437,440),x(43,46,418,425),x(70,75,437.5,440)];for(let o of F)c0(o,x0+Et,x0+Et+2.2);let e0=[];for(let o of[0,1,3,4]){let f=S0[o],h=S0[(o+1)%6],M=H0(o),T=I0[o]+Ho*Uo/2,N=(T-6.5)/M,q=(T+6.5)/M,S=(h[1]-f[1])/M,$=-(h[0]-f[0])/M,j=Bo(f,h,N),v0=Bo(f,h,q),X=[j[0]+S*.15,j[1]+$*.15],P0=[v0[0]+S*.15,v0[1]+$*.15];p(cn,"#D2232F");let $0=x0+112.5,V0=x0+114.9;o0(X,P0,$0,V0),o0(j,X,$0,V0),o0(P0,v0,$0,V0),Q([[j[0],V0,j[1]],[v0[0],V0,v0[1]],[P0[0],V0,P0[1]],[X[0],V0,X[1]]],[0,1,0]),Q([[j[0],$0,j[1]],[v0[0],$0,v0[1]],[P0[0],$0,P0[1]],[X[0],$0,X[1]]],[0,-1,0]),e0.push([j,v0])}let f0=L("w536718218"),u0=W(f0).median,g0=u0+85;l=u0;for(let o=0;o<f0.length;o++){let f=f0[o],h=f0[(o+1)%f0.length],M=Math.hypot(h[0]-f[0],h[1]-f[1]);p(qa,"#2E4352",[M/Math.max(1,Math.round(M/(M>50?6.1:8.9))),85,0,0]),o0(f,h,O0,g0)}p(so,"#6E6A66"),A0(Eo(f0,.4),g0-.6),l0(f0,g0-.6,g0,.4,"#5E534E"),p(ht,"#9B9E9E"),c0(x(-55,-40,462,496),g0-.6,g0+6.6),i0(x(-55,-40,496,515),g0-.6,g0+6.6,g0+2.6,.5,"#9B9E9E"),p(ht,"#B9BCBC"),c0(x(-50.6,-43.4,497.6,513.4),g0+2.6,g0+4.4);for(let o=0;o<4;o++)b0(-47,499.8+o*3.8,g0+4.45,1.7,o);let N0=L("w287373844");if(N0){let o=W(N0).median,f=N0.length,h=Eo(N0,.9);l=o;for(let M=0;M<f;M++){let T=N0[M],N=N0[(M+1)%f],q=Math.hypot(N[0]-T[0],N[1]-T[1]),S=Math.max(1,Math.round(q/8.5));p(ht,"#26282A"),o0(h[M],h[(M+1)%f],o-3,o+18),p(ht,"#B5AFA3"),o0(T,N,o-3,o+1.1);for(let $=1;$<=6;$++)o0(T,N,o+$*3-.35,o+$*3+1.05);p(ht,"#A39D92");for(let $=0;$<=S;$++){let j=Math.min(Math.max($/S,.35/q),1-.35/q),v0=T[0]+(N[0]-T[0])*j,X=T[1]+(N[1]-T[1])*j,P0=(N[0]-T[0])/q*.35,$0=(N[1]-T[1])/q*.35,V0=[(N[1]-T[1])/q*.06,(T[0]-N[0])/q*.06];o0([v0-P0+V0[0],X-$0+V0[1]],[v0+P0+V0[0],X+$0+V0[1]],o-3,o+19.05)}}for(let M=1;M<=6;M++)p(ht,"#8F8A80"),A0(N0,o+M*3-.35,!1,[h]);l0(N0,o+18,o+19.05,.25,"#B5AFA3"),p(so,"#A5A29B"),A0(Eo(N0,.25),o+18)}let K=L("w536718216"),n0=W(K).median,r0=n0+47.6;l=n0,p(Oa,"#C9C4BA",[5.15,0,0,0]);for(let o=0;o<K.length;o++)o0(K[o],K[(o+1)%K.length],O0,r0);let p0=l0(K,r0-1,r0,.35,"#BEB9AF"),q0=x(48,59,497,509),Y0=r0-1;p(so,"#D2D1CC"),A0(p0,Y0,!0,[q0.slice().reverse()]),A0(q0,Y0-4),p(he,"#24303A",[1.8,0,0,0]);for(let o=0;o<4;o++)o0(q0[(o+1)%4],q0[o],Y0-4,Y0);p(ht,"#8F9293"),c0(x(46,59,482,486),Y0,Y0+1.6),c0(x(46,59,487,490.4),Y0,Y0+2.2);for(let o=0;o<10;o++)for(let f of[487.9,489.5])b0(47.1+o*1.22,f,Y0+2.25,.52,o);p(ht,"#B9B8B2"),c0(x(64.6,66.8,493,531.4),Y0,Y0+.35);for(let o=0;o<18;o++)b0(65.7,495+o*2.06,Y0+.42,.6,o);let v=L("w536718217"),w=W(v).median,Y=w+4.2;l=w,p(he,"#24303A",[1.6,3.3,0,0]);for(let o=0;o<v.length;o++)o0(v[o],v[(o+1)%v.length],O0,Y);p(so,"#B4B3AE"),A0(v,Y);let J=L("w1450102601"),V=17.5;l=V-4.4,p(de,"#CFC6B4");for(let o=0;o<J.length;o++)o0(J[o],J[(o+1)%J.length],O0,V);p(so,"#E2D3BC"),A0(J,V);let w0=L("w1450102600"),M0=W(w0).median,m0=M0+16.5;l=M0;let t=0;for(let o=0;o<w0.length;o++){let f=w0[o],h=w0[(o+1)%w0.length],M=Math.hypot(h[0]-f[0],h[1]-f[1]),T=M>40&&h[0]-f[0]>0&&Math.abs(h[1]-f[1])<2;p(fn,"#E2DDD6",[T?1:2,T?M/2:0,0,0]),o0(f,h,O0,m0,T?0:t),t+=M}let n=l0(w0,m0-.8,m0,.35,"#D6D0C8");p(so,"#8F8E88"),A0(n,m0-.8);let s=[[x(-17.6,-3.8,451.3,472),31.3],[x(14.2,28.4,451.3,475.6),31.9]];for(let[o,f]of s){p(fn,"#E2DDD6",[0,0,0,0]),c0(o,m0-.8,f,!1);let h=l0(o,f-.5,f,.5,"#D6D0C8");p(ht,"#7F776C"),A0(h,f-.5),p(ht,"#6A6359");for(let M=o[0][1]+1;M<o[2][1]-1;M+=1.3)c0(x(o[0][0]+.5,o[1][0]-.5,M,M+.4),f-.5,f-.3)}let u={x:5,z:464,rx:8,rz:9.5},b=o=>Array.from({length:24},(f,h)=>{let M=h/24*2*Math.PI;return[u.x+o*u.rx*Math.cos(M),u.z+o*u.rz*Math.sin(M)]});p(ht,"#E2DDD6"),c0(b(1.07),m0-.8,30.15,!0),p(rn,"#3E4A55");{let o=b(1),f=b(.5),h=[u.x,30.95,u.z,0,2];for(let M=0;M<24;M++){let T=(M+1)%24,N=[o[M][0],30.2,o[M][1],M,0],q=[o[T][0],30.2,o[T][1],M+1,0],S=[f[T][0],30.65,f[T][1],M+1,1],$=[f[M][0],30.65,f[M][1],M,1];G(N,q,S,[0,1,0]),G(N,S,$,[0,1,0]),G($,S,[h[0],h[1],h[2],M+.5,2],[0,1,0])}}{let o=w0.find((J0,at)=>{let it=w0[(at+1)%w0.length];return Math.hypot(it[0]-J0[0],it[1]-J0[1])>40&&it[0]>J0[0]&&Math.abs(it[1]-J0[1])<2})||[-19.2,449.5],f=w0[(w0.indexOf(o)+1)%w0.length]||[28.9,450],h=Math.hypot(f[0]-o[0],f[1]-o[1]),M=Bo(o,f,.5),T=(f[1]-o[1])/h,N=-(f[0]-o[0])/h,q=-N,S=T,$=M0+3.4,j=1.8,v0=14,X=.35;p(cn,"#C8202C");let P0=[];for(let J0=0;J0<v0;J0++){let at=J0/v0*Math.PI*2;P0.push([M[0]+q*Math.cos(at)*j,$+Math.sin(at)*j,M[1]+S*Math.cos(at)*j])}let $0=J0=>[J0[0]+T*X,J0[1],J0[2]+N*X],V0=$0([M[0],$,M[1]]);for(let J0=0;J0<v0;J0++){let at=P0[J0],it=P0[(J0+1)%v0];G(V0,$0(at),$0(it),[T,0,N]),Q([at,it,$0(it),$0(at)],[(at[0]+it[0])/2-M[0],(at[1]+it[1])/2-$,(at[2]+it[2])/2-M[1]])}}{let o=m.terrain,f=o.dx,h=(q,S)=>q>=41.5&&q<=89&&S>=395.6&&S<=442.9&&q+S>=446.8&&q+S<=522.2;p(so,"#9C9A96");let M=q=>Math.round((q-o.x0)/f),T=q=>Math.round((q-o.z0)/f),N=(q,S)=>{let $=o.x0+q*f,j=o.z0+S*f;return s0($,m.heightAt($,j)+.04,j,0,1,0,$,j)};for(let q=M(-25);q<M(95);q++)for(let S=T(380);S<T(450);S++){let $=o.x0+q*f,j=o.z0+S*f;if($>=-10&&$<20&&j>=410&&j<420||h($,j)&&h($+f,j)&&h($,j+f)&&h($+f,j+f))continue;let v0=N(q,S),X=N(q+1,S),P0=N(q,S+1),$0=N(q+1,S+1);_(v0,P0,X,0,1,0),_(X,P0,$0,0,1,0)}}let k="#DAD4C8",e="#4F6B37",y="#3F5A2F";D0([[-13.5,407],[-9,404.6],[-3,403],[3.5,402.4],[10,403],[16,404.6],[20.5,407],[20.5,423.4],[-13.5,423.4]],.45,k,"#5C4A3C");{let o=C0[0][1];for(let f=0;f<16;f++){let h=-12+f*2.06,M=408.6-3.6*(1-((h-3.5)/17)**2);y0(h,M+1.2,o,1,.9,f%4===3?"#6A3443":y)}p(ht,"#BDB5A6"),c0(x(0,8.5,415.6,423),o,o+.1),p(ht,k),c0(x(2.4,6.4,413.6,414.6),o,o+1.5)}p(de,k),l=13,c0(x(-17,-8,425.6,426.8),O0,16.6),c0(x(-8,0,425.5,427),O0,18.5),c0(x(9,17,425.5,427),O0,18.5),c0(x(17,26,425.6,426.8),O0,16.6),p(ht,k);for(let o of[-.9,9.1]){c0(x(o,o+.8,427,449.6),17.3,18.2),A0(x(o,o+.8,427,449.6),17.3,!1);for(let f of[430.4,440.6])c0(Array.from({length:8},(h,M)=>[o+.4+.3*Math.cos(M*Math.PI/4),f+.3*Math.sin(M*Math.PI/4)]),O0,17.3,!1)}p(ht,"#6B655C"),A0(x(-.1,9.1,427,449.6),17.9),p(ht,"#C9C3B6"),A0(x(-.1,9.1,427,449.6),17.5,!1),c0(x(-.1,9.1,427,427.3),17.5,17.9),[[[-27,490],[-25,484],[-20,481],[-14,480.6],[-9,482.6],[-7.6,487.6],[-10,493.6],[-15.6,496.8],[-19,500],[-24.6,498]],[[-26,519],[-23,512.4],[-15.4,511.4],[-11,515.6],[-9.8,523.6],[-13,530.4],[-18,532.6],[-25,528.4]],[[.4,490.4],[4,486.6],[10.6,485.8],[16.6,488.4],[19.6,493],[17.4,497.4],[12,494],[5,492.8]],[[19,505],[21.4,501],[26.6,500.6],[29,504.6],[26.4,510.4],[21,510]],[[24.6,517.6],[29.6,514],[33.6,517],[33,525],[27.6,527.6],[24,523]],[[2.4,537],[7,532.4],[13,533],[16,537.6],[10,541.6],[4,541.4]]].forEach((o,f)=>{D0(o,.45,"#E3D6BC",f===2?"#5F8A35":e);let h=C0[C0.length-1][1],M=o.reduce((N,q)=>N+q[0],0)/o.length,T=o.reduce((N,q)=>N+q[1],0)/o.length;o.forEach((N,q)=>{let $=M+(N[0]-M)*.72,j=T+(N[1]-T)*.72;y0($,j,h,.9+.25*(q%3),.8+.2*(q%2),[y,"#8D9440",y,"#6A3443"][(q+f)%4])})});{let h=m.heightAt(-6,506.6),M=Array.from({length:14},(N,q)=>[-6+2.1*Math.cos(q*Math.PI/7),506.6+2.1*Math.sin(q*Math.PI/7)]);p(ht,"#E3D6BC"),c0(M,h-.6,h+.45,!1);let T=l0(M,h+.2,h+.45,.35,"#E3D6BC");p(ht,"#45626A"),A0(T,h+.3),C0.push([M,h+.45,h-1]),y0(-6,506.6,h+.3,.6,.9,"#4A4642")}let c=[[72,531,18.4],[77.8,531,17.6],[79.2,536.4,18.8],[82.6,542.6,17.8],[90.6,549.4,18.6],[88.6,555,17.4],[80.4,550.4,19.2],[72.4,556.6,17.2],[75.4,544,19.4],[73,538,18.2]];for(let o of[!0,!1]){p(ht,o?"#F1EFEA":"#D5D2CB");for(let f of g.ShapeUtils.triangulateShape(c.map(h=>new g.Vector2(h[0],h[1])),[]))G(...f.map(h=>[c[h][0],c[h][2]-(o?0:.08),c[h][1]]),[0,o?1:-1,0])}let z=[0,1,3,4,5,7,8].map(o=>c[o]);p(ht,"#C9CCCC");for(let[o,f,h]of z)c0(x(o-.1,o+.1,f-.1,f+.1),O0,h,!1);let P=new g.BufferGeometry;P.setAttribute("position",new g.Float32BufferAttribute(a0.p,3)),P.setAttribute("normal",new g.Float32BufferAttribute(a0.n,3)),P.setAttribute("color",new g.BufferAttribute(new Uint8Array(a0.c),3,!0)),P.setAttribute("aW",new g.Float32BufferAttribute(a0.w,4)),P.setAttribute("aQ",new g.Float32BufferAttribute(a0.q,4)),P.setIndex(a0.nv>65535?new g.Uint32BufferAttribute(a0.i,1):new g.Uint16BufferAttribute(a0.i,1)),P.computeBoundingSphere();let d=new g.Mesh(P,Ya(r));d.matrixAutoUpdate=!1,d.name="coca_cola:body";let H=new g.Group;H.name="landmark:coca_cola",H.add(d),m.castShadow(d);let R=m.collide,O=o=>new Float32Array(o.flat()),a=o=>`coca_cola:${o}`;R.addPolygon(O(B0),{top:x0+ro,bottom:O0-1,id:a("tower-base")}),R.addPolygon(O(S0),{top:x0+Et,bottom:x0+ro,id:a("tower")}),R.addPolygon(O(S0),{holes:[O(z0.slice().reverse())],top:x0+Co,bottom:x0+Et-.2,id:a("tower-parapet"),walkable:!1}),R.addPolygon(O(L0),{top:x0+io,bottom:O0-1,id:a("pier-nw"),walkable:!1}),R.addPolygon(O(X0),{top:x0+io,bottom:O0-1,id:a("pier-se"),walkable:!1}),R.addPolygon(O(K0),{top:x0+ao,bottom:x0+Et-.2,id:a("spine")}),D.forEach((o,f)=>R.addPolygon(O(o),{top:x0+Et+3.5,bottom:x0+Et-.2,id:a(`skylight${f}`),walkable:!1})),F.forEach((o,f)=>R.addPolygon(O(o),{top:x0+Et+2.2,bottom:x0+Et-.2,id:a(`plant${f}`)})),N0&&R.addPolygon(O(N0),{top:W(N0).median+18,bottom:O0-1,id:a("deck")}),R.addPolygon(O(f0),{top:g0-.6,bottom:O0-1,id:a("usa")}),R.addPolygon(O(K),{holes:[O(q0.slice().reverse())],top:r0-1,bottom:O0-1,id:a("office")}),R.addPolygon(O(q0),{top:r0-5,bottom:O0-1,id:a("office-court")}),R.addPolygon(O(v),{top:Y,bottom:O0-1,id:a("link")}),R.addPolygon(O(J),{top:V,bottom:O0-1,id:a("pavilion")}),R.addPolygon(O(x(-55,-40,462,515)),{top:g0+6.6,bottom:g0-1,id:a("usa-ph")}),R.addPolygon(O(x(46,59,482,490.4)),{top:r0+1.2,bottom:r0-1.2,id:a("office-ph")}),R.addPolygon(O(K),{holes:[O(p0.slice().reverse())],top:r0,bottom:r0-1.2,id:a("office-parapet"),walkable:!1}),R.addPolygon(O(w0),{holes:[O(n.slice().reverse())],top:m0,bottom:m0-1,id:a("crb-parapet"),walkable:!1}),R.addPolygon(O(w0),{top:m0-.8,bottom:O0-1,id:a("crb")}),R.addPolygon(O(b(1.07)),{top:30.5,bottom:m0-1,id:a("rotunda")}),s.forEach(([o,f],h)=>R.addPolygon(O(o),{top:f-.4,bottom:m0-1,id:a(`crb-wing${h}`)})),C0.forEach(([o,f,h],M)=>R.addPolygon(O(o),{top:f,bottom:h,id:a(`bed${M}`),walkable:!1})),[[-17,-8,425.6,426.8,16.6],[-8,0,425.5,427,18.5],[9,17,425.5,427,18.5],[17,26,425.6,426.8,16.6]].forEach(([o,f,h,M,T],N)=>R.addPolygon(O(x(o,f,h,M)),{top:T,bottom:O0-1,id:a(`gate${N}`),walkable:!1})),R.addPolygon(O(x(-.9,9.9,427,449.6)),{top:18,bottom:17.3,id:a("way")});for(let o of[-.5,9.5])for(let f of[430.4,440.6])R.addCircle(o,f,.32,{top:17.3,bottom:O0-1,id:a(`way${o}${f}`),walkable:!1},8);z.forEach(([o,f,h],M)=>R.addCircle(o,f,.16,{top:h,bottom:O0-1,id:a(`mast${M}`),walkable:!1},6));let i=(o,f)=>{let h=Math.sin(o*12.9898+f*78.233)*43758.5453;return h-Math.floor(h)},B=[];for(let o=404;o<=446;o+=6)B.push(96+(i(o,1)-.5),o,1,.9+.2*i(o,2));for(let[o,f]of[[-10,411],[-5,410],[-9.6,416],[-4,416.6],[-9,421],[12,410],[17,411],[11.6,416.4],[17,417],[16.4,421.4]])B.push(o,f,2,.75+.15*i(o,f));for(let o of[-24,33])B.push(o,443,2,.8);for(let[o,f]of[[-20,490],[-17,522],[24,505.5],[29,520.6],[33,533],[-18,538]])B.push(o,f,0,1+.15*i(o,f));for(let o=-14;o<=34;o+=8)B.push(o+(i(o,5)-.5)*3,549+(i(o,6)-.5)*6,i(o,7)<.4?1:0,1.05);let I=m.anchors.landmarkTrees;m.anchors.landmarkTrees=I?Float32Array.from([...I,...B]):new Float32Array(B);for(let o of[S0,L0,X0,f0,K,v,J,w0])m.treeless.push(O(o));return m.treeless.push(O(x(-22,31,395,449)),O(x(-28,35,479,542))),m.treeless.push(O(x(-25,95,380,395)),O(x(-25,-20,395,450)),O(x(30,41.5,395,450))),H}function Ya(m){let g=r=>({value:m.linV(r)});return m.litMaterial({vertexColors:!0,uniforms:{uGlass:g("#2A2E33"),uFrame:g("#24262A"),uSilver:g("#9AA3A8"),uBronze:g("#5E534E"),uGranite:g("#4A4E52"),uRib:g("#E8E8E4")},vertexPars:"attribute vec4 aW; attribute vec4 aQ; varying vec4 vW; varying vec4 vQ;",vertexMain:"vColor = pow(vColor, vec3(2.2)); vW = aW; vQ = aQ;",fragmentPars:`
varying vec4 vW; varying vec4 vQ;
uniform vec3 uGlass, uFrame, uSilver, uBronze, uGranite, uRib;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float grid(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
// a muted sky above the horizon, streets and buildings below
vec3 skyRefl(vec3 R, vec3 nn) {
  vec3 rf = reflect(R, nn);
  vec3 s = mix(uHorizon, uSkyMid, clamp(rf.y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.1, 0.11, 0.12) + uHorizon * 0.25, s, smoothstep(-0.02, 0.2, rf.y));
  return mix(s, vec3(luma(s)), 0.3) * (1.0 - 0.85 * uNight);
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y;
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
float rN = max(-dot(R, n0), 0.04);
vec3 wc = vec3(1.0, 0.82, 0.58);
float glow = 0.0;
if (kind == 1 || kind == 2) {
  // ---- granite: floor joints in line with the window rows, a vertical joint every 1.8 m on blank stone
  vec3 st = vColor * (0.94 + 0.08 * vnoise(vec2(u * 0.6, v * 0.45) + vQ.x));
  float j = grid(v - 12.0, 3.96, 0.012, av);
  if (kind == 1) j = max(j, grid(u, 1.8, 0.01, au));
  albedo = st * (1.0 - 0.14 * j);
  if (kind == 2) {
    // ---- deep punched windows: each opening is traced as a 1 m deep box (jambs, head, sill, dark glass)
    float uA = vQ.x, nb = vQ.y, bw = vQ.z, ow = vQ.w;
    float uu = u - uA, bi = floor(uu / bw), fu = uu - bi * bw;
    float vv = v - 12.0, ri = floor(vv / 3.96), fv = vv - ri * 3.96;
    if (bi >= 0.0 && bi < nb && ri >= 0.0 && ri < 25.0) {
      float u0 = 0.5 * (bw - ow), u1 = u0 + ow;
      const float v0 = 0.7, v1 = 3.2, D = 1.0;
      float fine = smoothstep(1.2, 3.5, min(ow / au, (v1 - v0) / av));
      float seed = floor(n0.x * 3.0 + 3.5) * 7.0 + floor(n0.z * 3.0 + 3.5) * 29.0 + nb * 3.0;
      float on = step(hash2(vec2(bi + seed, ri * 3.0 + 11.0)), 0.12);
      float openA = ow * (v1 - v0) / (bw * 3.96);
      vec3 aD = albedo, nD = n0; float kD = 1.0, gD = 0.0;
      if (fu > u0 && fu < u1 && fv > v0 && fv < v1) {
        vec3 T = normalize(vec3(-n0.z, 0.0, n0.x));
        vec2 k = vec2(dot(R, T), R.y) / max(rN, 0.04);
        float sU = k.x > 1e-4 ? (u1 - fu) / k.x : (k.x < -1e-4 ? (u0 - fu) / k.x : 1e4);
        float sV = k.y > 1e-4 ? (v1 - fv) / k.y : (k.y < -1e-4 ? (v0 - fv) / k.y : 1e4);
        float s = min(min(sU, sV), D);
        vec2 h = vec2(fu, fv) + k * s;
        vec3 sn = n0;
        if (s >= D - 1e-3) {
          // the glass at the back: dark tint, a little sky, a dark frame
          float fres = 0.08 + 0.45 * pow(1.0 - rN, 3.0);
          aD = mix(uGlass, skyRefl(R, n0), fres);
          float fr = max(thin(min(h.x - u0, u1 - h.x), 0.06, au), thin(min(h.y - v0, v1 - h.y), 0.06, av));
          fr = max(fr, thin(abs(h.x - 0.5 * (u0 + u1)), 0.03, au));
          aD = mix(aD, uFrame, fr);
          gD = on * (1.0 - fr) * (0.35 + 0.25 * smoothstep(1.2, 2.3, h.y - v0));
        } else if (sU < sV) { sn = k.x > 0.0 ? -T : T; aD = albedo * 0.9; }
        else { sn = k.y > 0.0 ? vec3(0.0, -1.0, 0.0) : vec3(0.0, 1.0, 0.0); aD = albedo * (k.y > 0.0 ? 0.72 : 1.0); }
        // sun shadow inside the box: does the ray to the sun leave through the opening?
        vec3 Ls = vec3(dot(uSunDir, T), uSunDir.y, dot(uSunDir, n0));
        float sl = 0.0;
        if (Ls.z > 0.01) { vec2 ex = h + Ls.xy / Ls.z * s; sl = step(u0, ex.x) * step(ex.x, u1) * step(v0, ex.y) * step(ex.y, v1); }
        float nd = dot(sn, uSunDir);
        if (sl < 0.5 && nd > -0.15) sn = normalize(sn - uSunDir * (nd + 0.15));
        nD = sn; kD = 1.0 - 0.5 * s / D;
      }
      // far away the cells blend to their average: stone, shadowed jambs and dark glass
      vec3 avg = mix(albedo, mix(uGlass, albedo * 0.45, 0.35), openA * 0.85);
      albedo = mix(avg, aD, fine);
      n = normalize(mix(n0, nD, fine));
      shadeK = mix(1.0 - 0.1 * openA, kD, fine);
      glow = mix(0.12 * 0.4 * openA, gD, fine);
    }
  }
} else if (kind == 3) {
  // ---- glazing: tall panes on a vQ.x pitch, transom at 3.4 m; stone band from vQ.y up (if set)
  float pw = vQ.x, ci = floor(u / pw);
  float mul = max(grid(u, pw, 0.05, au), grid(v, 3.4, 0.06, av));
  float fres = 0.15 + 0.5 * pow(1.0 - rN, 2.0);
  float h1 = hash2(vec2(ci, floor(v / 3.4)) + 21.0);
  vec3 c = mix(vColor * (0.8 + 0.4 * h1), skyRefl(R, n0), fres);
  albedo = mix(c, vec3(0.05, 0.055, 0.06), mul);
  if (vQ.y > 0.5 && v > vQ.y) { albedo = vec3(0.6, 0.58, 0.54) * (1.0 - 0.12 * grid(v - vQ.y, 1.0, 0.01, av)); mul = 1.0; }
  glow = (1.0 - mul) * (0.25 + 0.2 * h1) * step(0.0, v);
} else if (kind == 4) {
  // ---- roofs: membrane seams and stains
  vec2 p = vWorld.xz;
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.13)) * (1.0 - 0.06 * grid(p.x + p.y, 1.8, 0.03, max(fwidth(p.x), 1e-4)));
} else if (kind == 5) {
  // ---- skylight glass with light ribs (pyramids: diagonal grid; dome: radial ribs and rings)
  float rib = max(grid(u, 1.0, 0.04, au), grid(v, 1.0, 0.05, av));
  float fres = 0.2 + 0.6 * pow(1.0 - rN, 2.0);
  albedo = mix(mix(vColor, skyRefl(R, n0), fres), uRib, rib);
  glow = (1.0 - rib) * 0.25;
  wc = vec3(1.0, 0.86, 0.66);
} else if (kind == 6) {
  // ---- plain red panel / disc, lit at night
  albedo = vColor;
  emissive += vColor * (0.03 + 1.1 * uNight);
} else if (kind == 7) {
  // ---- red aircraft light (slow pulse)
  albedo = vColor;
  emissive += vec3(1.0, 0.03, 0.02) * (0.3 + 4.0 * uNight * (0.6 + 0.4 * step(0.5, fract(uTime * 0.5))));
} else if (kind == 8) {
  // ---- USA Building curtain wall: blue-teal glass, silver transoms every 3.9 m, heavy silver verticals on a
  // vQ.x pitch with thin dark sub-mullions; a bronze attic band with louvres; a granite base two floors tall.
  float P = vQ.x, Hh = vQ.y;
  float fl = floor(v / 3.9), fv = v - fl * 3.9;
  float heavy = grid(u, P, 0.2, au), sub = grid(u, P / 4.0, 0.03, au), tr = grid(v, 3.9, 0.1, av);
  float fres = 0.3 + 0.5 * pow(1.0 - rN, 2.0);
  float h1 = hash2(vec2(floor(u / P), fl) + 5.0);
  vec3 g = mix(vColor * (0.85 + 0.3 * h1), skyRefl(R, n0) * vec3(0.85, 0.97, 1.05), fres);
  g = mix(g, g * 0.55, inside(fv, 0.0, 1.0, av));   // spandrel glass reads darker
  albedo = mix(mix(g, uFrame, sub * 0.8), uSilver, max(heavy, tr));
  glow = step(hash2b(vec2(floor(u / (P / 4.0)), fl)), 0.15) * (1.0 - max(heavy, tr)) * (1.0 - sub) * inside(fv, 1.0, 3.8, av) * 0.3;
  if (v > Hh - 5.0 && Hh > 30.0) {
    float lv = inside(fract(u / 2.0) * 2.0, 0.5, 1.5, au) * inside(v, Hh - 3.3, Hh - 2.3, av);
    albedo = mix(uBronze * (0.95 + 0.1 * vnoise(vec2(u, v) * 0.5)), vec3(0.04), lv);
    glow = 0.0;
  } else if (v < 7.8 && Hh > 30.0) {
    float pier = inside(abs(fract(u / P + 0.5) - 0.5) * P, -1.0, 0.9, au);
    albedo = mix(mix(vec3(0.03, 0.035, 0.04), skyRefl(R, n0), 0.25), uGranite, max(pier, 1.0 - step(0.6, v)));
    glow = (1.0 - pier) * 0.3;
  } else if (Hh < 30.0) {
    float pier = inside(abs(fract(u / P + 0.5) - 0.5) * P, -1.0, 1.2, au);
    albedo = mix(albedo, uGranite, max(pier, step(Hh - 2.0, v)));
  }
} else if (kind == 9) {
  // ---- office: light stone with continuous dark ribbon windows, two fifths of each vQ.x m high floor
  float fh = vQ.x, fl = floor(v / fh), fv = v - fl * fh;
  float rib = inside(fv, 0.27 * fh, 0.68 * fh, av) * step(1.0, fl) * step(fl, 8.0);
  float ground = inside(v, 0.0, 3.3, av);
  float mul = grid(u, 1.5, 0.03, au);
  float fres = 0.12 + 0.5 * pow(1.0 - rN, 2.0);
  vec3 g = mix(vec3(0.028, 0.04, 0.056), skyRefl(R, n0), fres);
  albedo = mix(vColor * (0.94 + 0.08 * vnoise(vec2(u, v) * 0.4)), mix(g, vec3(0.05), mul), max(rib, ground));
  glow = max(rib, ground) * (1.0 - mul) * step(hash2(vec2(floor(u / 6.0), fl) + 9.0), 0.2) * 0.3;
} else if (kind == 10) {
  // ---- reception: white marble with grey veining; on the north front the porte-cochere, the 4 x 4 picture
  // window in a 12 m stone frame and glazed lanterns at the outer upper corners
  float vein = smoothstep(0.58, 0.8, fbm3(vec2(u * 0.35 + v * 0.22, v * 0.5 - u * 0.1)));
  albedo = vColor * (0.95 + 0.06 * vnoise(vec2(u, v) * 0.8)) * (1.0 - 0.14 * vein);
  albedo *= 1.0 - 0.1 * grid(v, 1.2, 0.008, av);
  if (vQ.x > 0.5 && vQ.x < 1.5) {
    float du = abs(u - vQ.y);
    float porte = inside(du, -1.0, 7.5, au) * inside(v, -1.0, 5.2, av);
    float pic = inside(du, -1.0, 4.5, au) * inside(v, 7.2, 13.6, av);
    float lant = inside(du, 9.0, 15.0, au) * inside(v, 10.0, 14.4, av);
    float bars = max(grid(du + 4.5, 2.25, 0.07, au), grid(v - 7.2, 1.6, 0.07, av));
    float fres = 0.2 + 0.5 * pow(1.0 - rN, 2.0);
    vec3 g = mix(vec3(0.06, 0.07, 0.075), skyRefl(R, n0), fres);
    albedo = mix(albedo, vec3(0.05, 0.05, 0.05), porte);
    albedo = mix(albedo, mix(g, vec3(0.85, 0.85, 0.84), bars), pic);
    albedo = mix(albedo, mix(g, vec3(0.8), grid(du, 1.5, 0.05, au)), lant);
    glow = porte * 0.5 + pic * (1.0 - bars) * 0.6 + lant * 0.5;
  } else if (vQ.x > 1.5) {
    // the other sides: two glazed bands on the upper floors (balcony, patio and cafe glazing), 4 m panes
    float win = inside(fract(u / 6.0) * 6.0, 1.0, 5.0, au) * max(inside(v, 4.6, 7.4, av), inside(v, 9.4, 12.2, av));
    albedo = mix(albedo, mix(vec3(0.06, 0.07, 0.075), skyRefl(R, n0), 0.2 + 0.5 * pow(1.0 - rN, 2.0)), win);
    glow = win * 0.45;
  }
} else {
  // ---- plain stone, metal, membrane
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
}
emissive += wc * glow * uNight;
`})}export{Ae as academy_of_medicine,sn as aerospace,Ee as biltmore,dn as coca_cola,$e as dm_smith,_e as ncr,Xe as olympic_cauldron,Ve as publix_block,pn as russ_chandler,De as skiles};
