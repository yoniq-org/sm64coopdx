import{$ as Ao,Ha as yo,Ia as Co,La as ko,Y as Rt,Z as n0,_ as f0,ca as xe,ea as Aa,qa as Ae,sa as Mo,ta as ne}from"./c-KX4LYW6S.js";import{b as E0}from"./c-JPQCGHAY.js";var So={};E0(So,{build:()=>ya,meta:()=>Ma});var Ma={key:"fifth_street_bridge",name:"Fifth Street Bridge",osmIds:[],anchor:[603,-247],facts:["Opened December 2006: a 68 m wide plaza over the Connector","Lawns, a vine-covered trellis and planters up to 2.7 m tall","2007 PCI award for the best non-highway bridge","A two-way protected cycle track opened on it in August 2025"]},se=0,Ke=1,Z0=2,$e=3,Eo=4,Bo=5,Po=6;async function ya(b){let{THREE:W,look:h}=b,E=(b.ground?.decks||[]).find(s=>s.plaza);if(!E)return null;let g=E.plaza,ot=E.heightAt,S=s=>h.lin(s),pt=-g.dz,J=g.dx,tt=(s,d)=>[g.cx+g.dx*s+pt*d,g.cz+g.dz*s+J*d],A=s=>(s-g.cx)/g.dx,[O,rt]=[A(g.x0),A(g.x1)].sort((s,d)=>s-d),L=g.s0,dt=g.s1,st=(()=>{if(!g.cut)return()=>O;let s=($,T)=>[($-g.cx)*g.dx+(T-g.cz)*g.dz,($-g.cx)*pt+(T-g.cz)*J],[d,N]=s(g.cut[0],g.cut[1]),[P,G]=s(g.cut[2],g.cut[3]);return $=>Math.max(O,d+($-N)*(P-d)/(G-N||1))})(),v={precast:S("#BEC0BC"),precastDk:S("#A5A9A6"),seat:S("#C9C6BE"),white:S("#EDEFEA"),vine:S("#466B2A"),shrub:S("#4F6E2E"),iron:S("#1E1F20"),lamp:S("#FFE2B0"),blue:S("#2A66D6"),curb:S("#3A3B3D"),delin:S("#F2F2EE")},K=[],ct=[],Nt=[],kt=[],nt=(s,d,N,P,G)=>{let $=d[0]-s[0],T=d[1]-s[1],_=d[2]-s[2],q=N[0]-s[0],ft=N[1]-s[1],p=N[2]-s[2],C=T*p-_*ft,H=_*q-$*p,R=$*ft-T*q,V=Math.hypot(C,H,R)||1;C/=V,H/=V,R/=V;for(let t of[s,d,N])K.push(t[0],t[1],t[2]),ct.push(C,H,R),Nt.push(P.r,P.g,P.b),kt.push(G)},it=(s,d,N,P,G,$)=>{nt(s,d,N,G,$),nt(s,N,P,G,$)},l=(s,d)=>Array.isArray(s)?s[d]:s,vt=(s,d,N,P,G,$,T,_=se,q=_,ft=T,p=!1)=>{let C=[[l(s,0),N],[l(d,0),N],[l(d,1),P],[l(s,1),P]].map(([V,t])=>{let[e,n]=tt(V,t);return[e,n,ot(e,n)]}),H=C.map(([V,t,e])=>[V,e+G,t]),R=C.map(([V,t,e])=>[V,e+$,t]);for(let V=0;V<4;V++){let t=(V+3)%4;it(H[V],H[t],R[t],R[V],T,_)}it(R[0],R[3],R[2],R[1],ft,q),p&&it(H[0],H[1],H[2],H[3],T,_)},mt=(s,d,N,P,G=se)=>{let $=d[0]-s[0],T=d[1]-s[1],_=d[2]-s[2],q=Math.hypot($,T,_)||1,ft=[$/q,T/q,_/q],p=Math.abs(ft[1])>.9?[1,0,0]:[0,1,0],C=[ft[1]*p[2]-ft[2]*p[1],ft[2]*p[0]-ft[0]*p[2],ft[0]*p[1]-ft[1]*p[0]],H=Math.hypot(...C);C=C.map(t=>t/H*N/2);let R=[ft[1]*C[2]-ft[2]*C[1],ft[2]*C[0]-ft[0]*C[2],ft[0]*C[1]-ft[1]*C[0]],V=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([t,e])=>[C[0]*t+R[0]*e,C[1]*t+R[1]*e,C[2]*t+R[2]*e]);for(let t=0;t<4;t++){let e=V[t],n=V[(t+1)%4];it([s[0]+e[0],s[1]+e[1],s[2]+e[2]],[s[0]+n[0],s[1]+n[1],s[2]+n[2]],[d[0]+n[0],d[1]+n[1],d[2]+n[2]],[d[0]+e[0],d[1]+e[1],d[2]+e[2]],P,G)}},X=(s,d,N)=>{let[P,G]=tt(s,d);return[P,ot(P,G)+N,G]},gt=b.collide,Et=(s,d,N,P,G,$,T,_=!0)=>{let q=[[l(s,0),N],[l(s,1),P],[l(d,1),P],[l(d,0),N]].map(([C,H])=>tt(C,H)),ft=0;for(let C=0;C<4;C++){let H=q[C],R=q[(C+1)%4];ft+=H[0]*R[1]-R[0]*H[1]}ft<0&&q.reverse();let p=q.map(([C,H])=>ot(C,H));gt.addPolygon(new Float32Array(q.flat()),{top:Math.max(...p)+$,bottom:Math.min(...p)+G,id:`fifth_street_bridge:${T}`,walkable:_})},xt=6.5;for(let s=O;s<rt-.01;s+=xt){let d=Math.min(rt,s+xt);vt(s,d,L-.05,L+.45,-1.3,.6,v.precast,Ke,se,v.precast),Et(s,d,L-.05,L+.45,-1.3,.6,"planter")}let Q=[[dt-7,dt-5,.45],[dt-5,dt-2.5,1.2],[dt-2.5,dt+.05,2.4]];for(let[s,d,N]of Q){let P=st(s),G=st(d);for(let $=Math.max(P,G);$<rt-.01;$+=xt){let T=$===Math.max(P,G)?[P,G]:$,_=Math.min(rt,$+xt);vt(T,_,s,d,N===2.4?-1.3:-.05,N,N===2.4?v.precast:v.precastDk,Ke,Bo,v.shrub),Et(T,_,s,d,N===2.4?-1.3:-.05,N,"terrace")}}{let d=dt-7;vt([st(15.5),st(d)],[st(15.5)+.4,st(d)+.4],15.5,d,-.05,.45,v.seat),Et([st(15.5),st(d)],[st(15.5)+.4,st(d)+.4],15.5,d,-.05,.45,"seat")}{let s=dt-.15,d=2.4,N=1.1,P=st(s)+.3,G=rt-.3;for(let _=P;_<=G+.001;_+=(G-P)/Math.round((G-P)/2.4))mt(X(_,s,d),X(_,s,d+N),.07,v.iron);for(let _ of[.12,N-.06])mt(X(P,s,d+_),X(G,s,d+_),.04,v.iron);for(let _=P+.15;_<G;_+=.3){let q=X(_-.012,s,d+.05),ft=X(_+.012,s,d+.05),p=X(_+.012,s,d+N),C=X(_-.012,s,d+N);it(q,ft,p,C,v.iron,se),it(ft,q,C,p,v.iron,se)}Et(P-.3,rt,s-.1,s+.1,d,d+N,"fence",!1);let $=dt-2.35,T=st($)+.3;mt(X(T,$,d),X(T,$,d+N),.07,v.iron);for(let _ of[.12,N-.06])mt(X(T,$,d+_),X(P,s,d+_),.04,v.iron);for(let _=.12;_<1;_+=.12){let q=T+(P-T)*_,ft=$+(s-$)*_;mt(X(q,ft,d+.05),X(q,ft,d+N),.024,v.iron)}}{let P=Math.round((rt-O-4)/4.5),G=(rt-O-4)/P;for(let T=0;T<=P;T++){let _=O+2+G*T;for(let q of[-20.4,-15.2]){mt(X(_,q,0),X(_,q,3.9),.25,v.white);let[ft,p]=tt(_,q);gt.addCircle(ft,p,.2,{top:ot(ft,p)+3.9,bottom:ot(ft,p)-.5,id:"fifth_street_bridge:trellis",walkable:!1})}vt(_-.12,_+.12,-20.4-.9,-15.2+.9,3.9,3.9+.35,v.white)}for(let T of[-20.4,-15.2])vt(O+1.8,rt-1.8,T-.1,T+.1,3.9+.35,3.9+.55,v.white);for(let T=O+2;T<=rt-2;T+=.6)vt(T-.04,T+.04,-20.4-.6,-15.2+.6,3.9+.55,3.9+.65,v.white);let $=T=>(T%1+1)%1;for(let T=O+2,_=0;T<rt-2;T+=3,_++){let q=.05+.3*$(_*.618),ft=Math.min(rt-2,T+3-q),p=.4*$(_*.382);vt(T,ft,-20.4-.7-p,-15.2+.6+p,3.9+.66,3.9+1+p,v.vine,Z0,Z0,v.vine,!0);for(let[C,H]of[[-20.4,-1],[-15.2,1]]){let R=.5+1.3*$(_*.754+(H>0?.5:0));vt(T+.3,ft-.2,C+H*.1,C+H*.35,3.9-R,3.9+.66,v.vine,Z0,Z0,v.vine,!0)}}}for(let[s,d,N,P]of[[-21.6,-21.1,12,3],[15.6,16.2,15,4]])for(let G=Math.max(O+4,s>0?st(d)+1.5:-1/0);G+N<=rt-2;G+=N+P)vt(G,G+N,s,d,-.05,.45,v.seat),Et(G,G+N,s,d,-.05,.45,"seat");let f=[],o=(s,d,N)=>{let P=X(s,d,0),G=X(s,d,6);mt(P,X(s,d,.6),.32,v.iron),mt(P,G,.14,v.iron);let $=[];for(let ft=0;ft<=5;ft++){let p=Math.PI*ft/5;$.push(X(s,d+N*.55*(1-Math.cos(p)),6+.55*Math.sin(p)))}for(let ft=0;ft<5;ft++)mt($[ft],$[ft+1],.09,v.iron);let T=d+N*1.1;mt(X(s,T,6),X(s,T,5.75),.05,v.iron),vt(s-.16,s+.16,T-.16,T+.16,5.3,5.75,v.lamp,$e),f.push(tt(s,T));let[_,q]=tt(s,d);gt.addCircle(_,q,.2,{top:ot(_,q)+6,bottom:ot(_,q)-.5,id:"fifth_street_bridge:lamp",walkable:!1})};{let d=(rt-O-8)/4,N=Math.max(O+4,st(8)-2.5),P=(rt-4-N)/4;for(let G=0;G<=4;G++)o(O+4+d*G,-8,1),o(N+P*G,8,-1);for(let G=0;G<4;G++)for(let $ of[-13.9,14]){let T=O+4+d*(G+.5);mt(X(T,$,0),X(T,$,3.4),.12,v.iron),vt(T-.15,T+.15,$-.15,$+.15,3.4,3.85,v.lamp,$e);let[_,q]=tt(T,$);gt.addCircle(_,q,.15,{top:ot(_,q)+3.4,bottom:ot(_,q)-.5,id:"fifth_street_bridge:lamp",walkable:!1})}}{let s=(O+rt)/2+9,d=18.5;vt(s-.16,s+.16,d-.16,d+.16,0,2.6,v.iron),vt(s-.2,s+.2,d-.2,d+.2,2.6,3,v.blue,Eo);let[N,P]=tt(s,d);gt.addCircle(N,P,.25,{top:ot(N,P)+3,bottom:ot(N,P)-.5,id:"fifth_street_bridge:pole",walkable:!1})}{let d=O+13,N=rt-1;vt(d,N,-3.95-.18,-3.95+.18,.02,.16,v.curb);for(let P=d+1;P<N;P+=3)vt(P-.05,P+.05,-3.95-.05,-3.95+.05,.16,1.05,v.delin,Po)}let c=[];{let s=Math.round((rt-O-4)/4.5),d=(rt-O-4)/s;for(let N=0;N<s;N++)c.push(...tt(O+2+d*(N+.5),-22.6),1,.45)}for(let s=st(dt-1.3)+3;s<rt-3;s+=13)c.push(...tt(s,dt-1.3),1,.85);let r=b.anchors.landmarkTrees;b.anchors.landmarkTrees=r?Float32Array.from([...r,...c]):new Float32Array(c),b.treeless.push(new Float32Array([...tt(O,L),...tt(rt,L),...tt(rt,dt),...tt(O,dt)]));let k=new W.BufferGeometry;k.setAttribute("position",new W.Float32BufferAttribute(K,3)),k.setAttribute("normal",new W.Float32BufferAttribute(ct,3)),k.setAttribute("color",new W.Float32BufferAttribute(Nt,3)),k.setAttribute("aK",new W.Float32BufferAttribute(kt,1)),k.computeBoundingSphere();let Z=h.litMaterial({vertexColors:!0,vertexPars:"attribute float aK; varying float vK;",vertexMain:"vK = aK;",fragmentPars:"varying float vK; uniform vec3 uWarm; uniform vec3 uBlue; uniform vec3 uFlower;",fragmentMain:`
      int k = int(vK + 0.5);
      if (k == ${Ke}) {
        // horizontal ribs every 0.45 m on the walls (not the tops): a shadowed groove under each rib, a lit top edge
        float r = fract(vWorld.y / 0.45), side = step(0.3, 1.0 - abs(n.y));
        albedo = vColor * (1.0 - side * (0.3 * (1.0 - smoothstep(0.0, 0.18, r)) - 0.08 * smoothstep(0.8, 0.95, r)));
        albedo *= 0.94 + 0.08 * vnoise(vWorld.xz * 0.7 + vWorld.y);
      } else if (k == ${Z0} || k == ${Bo}) {
        float g = fbm3(vWorld.xz * 0.9 + vWorld.y * 0.7);
        albedo = vColor * (0.7 + 0.6 * g);
        if (k == ${Z0}) albedo = mix(albedo, uFlower, step(0.93, vnoise(vWorld.xz * 4.3 + vWorld.y * 3.7)) * 0.7);
        shadeK *= 0.85 + 0.15 * g;
      } else if (k == ${$e}) {
        emissive += uWarm * (0.04 + 2.6 * uNight);
      } else if (k == ${Eo}) {
        emissive += uBlue * (0.4 + 1.8 * uNight);
      } else if (k == ${Po}) {
        // white posts with two black bands
        float y = fract(vWorld.y * 1.25);
        albedo = mix(vColor, vec3(0.02), step(0.55, y) * step(y, 0.75));
      }`,uniforms:{uWarm:{value:h.linV("#FFC27A")},uBlue:{value:h.linV("#3D7BFF")},uFlower:{value:h.linV("#D9C23A")}}}),u=new W.Mesh(k,Z);u.name="fifth_street_bridge",u.matrixAutoUpdate=!1,b.castShadow(u);let F=new W.Group;return F.name="fifth_street_bridge",F.add(u),F.userData.stats={tris:K.length/9,trees:c.length/4,lamps:f.length},F}var Io={};E0(Io,{build:()=>Sa,meta:()=>Ca});var Ca={key:"peters_deck",name:"Peters Parking Deck",osmIds:["w42706659","w1279366457"],anchor:[350,-30],facts:["Rooftop courts: 4 tennis and 2 full basketball","Eight pickleball courts were lined in for the 2024 reopening","Yellow Jacket Roller Derby practises on the basketball slab","Gated faculty and staff parking, zone E52"]},le=.96126,re=-.27564,ie=.27564,ce=.96126,Me=350,ye=-30,Ht=-5.6,Ut=-2.6,ka=-6.5,Ea=-4.5,Ba=-3.6,Fo=-2,fe=.6,ue=-8.6,y0=[-18,17.5,-83.6,-7.3],B0=[-17.5,18.3,24,82],Ve=[[-7.1,-61.7],[7.1,-61.7],[-7.1,-25],[7.1,-25]],To=-43.6,Lo=[[0,37.1],[0,71.1]],Pa=10.685,s0=(b,W,h,E)=>[b,h,W,h,W,E,b,E],It={PLAIN:0,SPAN:1,DARK:2,PARK:3,SUR:4,TEN:5,BB:6,LAMP:7,PLANT:8};async function Sa(b){let{THREE:W,look:h}=b,E=(t,e)=>Me+t*le+e*ie,g=(t,e)=>ye+t*re+e*ce,ot=(t,e)=>b.heightAt(E(t,e),g(t,e)),S=t=>{let e=new Float32Array(t.length);for(let n=0;n<t.length;n+=2)e[n]=E(t[n],t[n+1]),e[n+1]=g(t[n],t[n+1]);return e},pt=b.collide,J=t=>`peters_deck:${t}`,tt=(t,e,n,i,w=!0)=>pt.addPolygon(S(t),{top:e,bottom:n,id:J(i),walkable:w}),A=()=>({p:[],n:[],c:[],w:[],i:[],nv:0}),O=A(),rt=A(),L=O,dt=[1,1,1],st=0,v=(t,e)=>{st=t;let n=h.lin(e);dt=[n.r,n.g,n.b]};function K(t,e,n,i,w,x,B,M,I=0){return L.p.push(E(t,n),e,g(t,n)),L.n.push(i*le+x*ie,w,i*re+x*ce),L.c.push(dt[0],dt[1],dt[2]),L.w.push(B,M,st,I),L.nv++}function ct(t,e,n){let i=L.p,w=L.n,x=i[t*3],B=i[t*3+1],M=i[t*3+2],I=i[e*3]-x,z=i[e*3+1]-B,D=i[e*3+2]-M,at=i[n*3]-x,ht=i[n*3+1]-B,lt=i[n*3+2]-M;(z*lt-D*ht)*w[t*3]+(D*at-I*lt)*w[t*3+1]+(I*ht-z*at)*w[t*3+2]<0?L.i.push(t,n,e):L.i.push(t,e,n)}function Nt(t,e,n,i,w,x,B,M,I=0,z=0,D=0){let at=n-t,ht=i-e,lt=Math.hypot(at,ht);if(lt<.01)return;let yt=ht/lt,Pt=-at/lt,St=K(t,w,e,yt,0,Pt,I,w-z,D),$t=K(n,x,i,yt,0,Pt,I+lt,x-z,D),Vt=K(n,M,i,yt,0,Pt,I+lt,M-z,D),Ot=K(t,B,e,yt,0,Pt,I,B-z,D);ct(St,$t,Vt),ct(St,Vt,Ot)}let kt=(t,e,n,i,w,x,B,M,I)=>Nt(t,e,n,i,w,w,x,x,B,M,I);function nt(t,e,n=!0,i=0,w=null){let x=[];for(let M=0;M<t.length;M+=2)x.push(new W.Vector2(t[M],t[M+1]));let B=L.nv;for(let M of x)K(M.x,e,M.y,0,n?1:-1,0,w?w(M.x,M.y)[0]:M.x,w?w(M.x,M.y)[1]:M.y,i);for(let M of W.ShapeUtils.triangulateShape(x,[]))ct(B+M[0],B+M[1],B+M[2])}function it(t,e,n,i,w,x,B="NESWT"){B.includes("N")&&kt(t,n,e,n,w,x),B.includes("E")&&kt(e,n,e,i,w,x),B.includes("S")&&kt(e,i,t,i,w,x),B.includes("W")&&kt(t,i,t,n,w,x),B.includes("T")&&nt(s0(t,e,n,i),x,!0),B.includes("B")&&nt(s0(t,e,n,i),w,!1)}let l=(t,e,n,i,w,x="NESWT")=>it(t-n,t+n,e-n,e+n,i,w,x);function vt(t,e,n){let i=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],w=Math.hypot(i[0],i[1],i[2]);i[0]/=w,i[1]/=w,i[2]/=w;let x=-i[2],B=i[0],M=Math.hypot(x,B);M<1e-4&&(x=1,B=0,M=1),x/=M,B/=M;let I=[-B*i[1],B*i[0]-x*i[2],x*i[1]];I[1]<0&&(I=I.map(at=>-at));let z=(at,ht,lt)=>[at[0]+x*ht*n*.5+I[0]*lt*n*.5,at[1]+I[1]*lt*n*.5,at[2]+B*ht*n*.5+I[2]*lt*n*.5],D=(at,ht)=>{let lt=at.map(yt=>K(yt[0],yt[1],yt[2],ht[0],ht[1],ht[2],0,0));ct(lt[0],lt[1],lt[2]),ct(lt[0],lt[2],lt[3])};D([z(t,-1,1),z(e,-1,1),z(e,1,1),z(t,1,1)],I),D([z(t,-1,-1),z(e,-1,-1),z(e,1,-1),z(t,1,-1)],I.map(at=>-at)),D([z(t,1,-1),z(e,1,-1),z(e,1,1),z(t,1,1)],[x,0,B]),D([z(t,-1,-1),z(e,-1,-1),z(e,-1,1),z(t,-1,1)],[-x,0,-B])}function mt(t,e){let n=t.length/2,i=[],w=x=>{let B=(x+1)%n,M=t[B*2]-t[x*2],I=t[B*2+1]-t[x*2+1],z=Math.hypot(M,I);return[-I/z,M/z]};for(let x=0;x<n;x++){let B=(x+n-1)%n,[M,I]=w(B),[z,D]=w(x),at=M*D-I*z;if(Math.abs(at)<1e-6){i.push(t[x*2]+z*e,t[x*2+1]+D*e);continue}i.push(t[x*2]+(e*D-I*e)/at,t[x*2+1]+(M*e-e*z)/at)}return i}function X(t,e){let n=[[0,t]];for(let[i,w]of e)n=n.flatMap(([x,B])=>w<=x||i>=B?[[x,B]]:[[x,Math.max(x,i)],[Math.min(B,w),B]].filter(([M,I])=>I-M>.05));return n}let gt=(t,e,n,i)=>[t[e*2]+(t[n*2]-t[e*2])*i,t[e*2+1]+(t[n*2+1]-t[e*2+1])*i];function Et(t,e){let n=t.length/2,i=mt(t,.3),w=mt(t,2.6),x=0;for(let B=0;B<n;B++){let M=(B+1)%n,I=Math.hypot(t[M*2]-t[B*2],t[M*2+1]-t[B*2+1]);for(let[St,$t]of X(I,e.gaps&&e.gaps[B]||[])){let[Vt,Ot]=gt(t,B,M,St/I),[Kt,i0]=gt(t,B,M,$t/I),[o0,A0]=gt(i,B,M,St/I),[h0,c0]=gt(i,B,M,$t/I);v(It.SPAN,e.band),kt(Vt,Ot,Kt,i0,e.bot,e.top,x+St,e.bot,e.top-e.bot),v(It.PLAIN,e.cope);let v0=[K(Vt,e.top,Ot,0,1,0,0,0),K(Kt,e.top,i0,0,1,0,0,0),K(h0,e.top,c0,0,1,0,0,0),K(o0,e.top,A0,0,1,0,0,0)];ct(v0[0],v0[1],v0[2]),ct(v0[0],v0[2],v0[3]),v(It.PLAIN,e.inner),kt(h0,c0,o0,A0,e.floor-.02,e.top),tt([Vt,Ot,Kt,i0,h0,c0,o0,A0],e.top,e.floor+.05,`${e.name}-par${B}-${St|0}`,!1)}for(let[St,$t]of e.gaps&&e.gaps[B]||[]){let[Vt,Ot]=gt(t,B,M,St/I),[Kt,i0]=gt(t,B,M,$t/I);v(It.SPAN,e.band),kt(Vt,Ot,Kt,i0,e.bot,e.floor,x+St,e.bot,e.top-e.bot)}let z=Math.max(1,Math.round(I/7.6)),D=(t[M*2]-t[B*2])/I,at=(t[M*2+1]-t[B*2+1])/I;v(It.PLAIN,e.colHex);for(let St=0;St<z;St++){let $t=(St+.5)/z,Vt=t[B*2]+D*I*$t-at*.55,Ot=t[B*2+1]+at*I*$t+D*.55,Kt=e.colBase?e.colBase(Vt,Ot):e.under;Kt>e.bot-.6||it(Vt-.3,Vt+.3,Ot-.3,Ot+.3,Kt,e.bot,"NESW")}v(It.DARK,"#2A2825");let ht=w[B*2],lt=w[B*2+1],yt=w[M*2],Pt=w[M*2+1];kt(ht,lt,yt,Pt,e.under-.6,e.bot,x,e.under,e.bot-e.under),x+=I}v(It.DARK,"#4A4741"),nt(t,e.bot,!1,-1),v(e.surfKind,e.surf),nt(i,e.floor,!0)}let xt=b.world.buildings.find(t=>t.id==="w42706659"),Q=xt?Array.from(xt.ring):[359.2,-127.9,381.8,-55,364.2,-49.8,376.1,-9.5,393,54.1,358.8,65.4,351.5,40.5,349.2,41.2,345.6,28.7,347.9,28.1,306.2,-113.2],f=[];for(let t=0;t<Q.length;t+=2){let e=Q[t],n=Q[t+1];Math.abs(e-349.2)<.6&&Math.abs(n-41.2)<.6||Math.abs(e-345.6)<.6&&Math.abs(n-28.7)<.6||f.push(e,n)}let o=[];for(let t=0;t<f.length;t+=2){let e=f[t]-Me,n=f[t+1]-ye;o.push(e*le+n*re,e*ie+n*ce)}let c=o.length/2,r=0;for(let t=0;t<c;t++){let e=(t+1)%c;o[t*2+1]>0&&o[e*2+1]<-80&&(r=t)}let k=Math.hypot(o[(r+1)%c*2]-o[r*2],o[(r+1)%c*2+1]-o[r*2+1]),Z=t=>(o[r*2+1]-t)/(o[r*2+1]-o[(r+1)%c*2+1])*k;Et(o,{name:"l2",bot:ka,floor:Ht,top:Ea,under:ue,band:"#AFA89C",cope:"#BDB7AC",inner:"#A9A398",colHex:"#9C968B",surf:"#C6C7BE",surfKind:It.PARK,colBase:(t,e)=>ot(t,e)-.3,gaps:{[r]:[[Z(-64),Z(-72)]]}}),v(It.PLAIN,"#6E6A64"),nt(o,ue,!0);for(let t=0;t<c;t++){let e=(t+1)%c;kt(o[t*2],o[t*2+1],o[e*2],o[e*2+1],ue-1.2,ue)}tt(o,Ht,ue-2,"deck");let u={3:[[y0[3]+11,y0[3]+14]]},F={1:[[68.6-B0[2],70.4-B0[2]]],3:[[B0[3]-62.5,B0[3]-59.5]]},s=(t,e,n)=>Et(s0(...t),{name:e,bot:Ba,floor:Ut,top:Fo,under:Ht,band:"#ACA599",cope:"#BBB5AA",inner:"#8E978C",colHex:"#9A9489",surf:"#8E978C",surfKind:It.SUR,gaps:n});s(y0,"ten",u),s(B0,"bb",F),tt(s0(...y0),Ut,Ht-.5,"ten"),tt(s0(...B0),Ut,Ht-.5,"bb");function d(t,e,n,i,w){v(w,"#8E978C");let x=Ut+.025,B=L.nv,M=[[-n,-i],[n,-i],[n,i],[-n,i]];for(let[I,z]of M)K(t+I,x,e+z,0,1,0,I,z);ct(B,B+1,B+2),ct(B,B+2,B+3)}for(let[t,e]of Ve)d(t,e,6.9,17.6,It.TEN);for(let[t,e]of Lo)d(t,e,15.6,8.4,It.BB);for(let[t,e]of Ve)v(It.PLAIN,"#2F6B3A"),l(t-6.4,e,.05,Ut,Ut+1.07),l(t+6.4,e,.05,Ut,Ut+1.07),L=rt,v(1,"#1E2226"),N(t-6.4,t,e,Ut+1.07,Ut+.914),N(t,t+6.4,e,Ut+.914,Ut+1.07),L=O;function N(t,e,n,i,w){let x=K(t,Ut+.03,n,0,0,-1,t,i-Ut-.03),B=K(e,Ut+.03,n,0,0,-1,e,w-Ut-.03),M=K(e,w,n,0,0,-1,e,0),I=K(t,i,n,0,0,-1,t,0);ct(x,B,M),ct(x,M,I)}for(let[t,e]of Ve)for(let n of[-1,1]){let i=e+n*Pa,w=Ut;v(It.PLAIN,"#1B1D20");for(let x of[-1,1])l(t+x*3.45,i,.035,w,w+.91,"NESWT"),vt([t+x*3.45,w+.04,i-.6],[t+x*3.45,w+.04,i+.6],.06);vt([t-3.45,w+.06,i],[t+3.45,w+.06,i],.04),L=rt,v(2,"#16181B"),N(t-3.42,t,i,w+.91,w+.86),N(t,t+3.42,i,w+.86,w+.91),L=O}for(let[t,e]of Lo)for(let n of[-1,1]){let i=Ut,w=t+n*15,x=t+n*12.8;v(It.PLAIN,"#2A2D31"),l(w,e,.09,i-.02,i+3.25),vt([w,i+3.2,e],[t+n*13.9,i+3.75,e],.12),vt([t+n*13.9,i+3.75,e],[x+n*.06,i+3.45,e],.12),v(It.PLAIN,"#DADBD6"),it(Math.min(x,x+n*.05),Math.max(x,x+n*.05),e-.9,e+.9,i+2.9,i+3.95,"NESWTB"),v(It.PLAIN,"#C9541F");let B=t+n*12.425,M=10;for(let I=0;I<M;I++){let z=I/M*Math.PI*2,D=(I+1)/M*Math.PI*2;vt([B+Math.cos(z)*.23,i+3.05,e+Math.sin(z)*.23],[B+Math.cos(D)*.23,i+3.05,e+Math.sin(D)*.23],.025)}}function P(t,e,n){let i=mt(s0(...t),.15),w=4;for(let x=0;x<w;x++){let B=(x+1)%w,M=Math.hypot(i[B*2]-i[x*2],i[B*2+1]-i[x*2+1]);for(let[I,z]of X(M,e[x]||[])){let[D,at]=gt(i,x,B,I/M),[ht,lt]=gt(i,x,B,z/M);G(D,at,ht,lt,Fo,`${n}${x}-${I|0}`)}}}function G(t,e,n,i,w,x){let B=Math.hypot(n-t,i-e),M=Math.max(1,Math.round(B/3));L=rt,v(0,"#202323"),kt(t,e,n,i,w,fe,0,w),L=O,v(It.PLAIN,"#232627");for(let D=0;D<=M;D++){let at=D/M;l(t+(n-t)*at,e+(i-e)*at,.045,w,fe+.03,"NESWT")}vt([t,fe-.02,e],[n,fe-.02,i],.05);let I=(n-t)/B,z=(i-e)/B;tt([t+z*.08,e-I*.08,n+z*.08,i-I*.08,n-z*.08,i+I*.08,t-z*.08,e+I*.08],fe,Ut-.3,`fence-${x}`,!1)}P(y0,u,"ten"),P(B0,F,"bb"),G(y0[0]+2.2,To,y0[1]-.15,To,Ut,"div");let $=["#D9DAD6","#2B2E33","#8A8F96","#5B6670","#7A1F24","#25385E","#B9BBB8","#3E4A3C","#9B8E7A","#C9CBC8","#1F2227"],T=12345,_=()=>(T=T*16807%2147483647,T/2147483647);function q(t,e,n,i,w,x=.68){let B=Math.floor((e-t)/2.7);v(It.PLAIN,"#E1E0D8");for(let M=0;M<=B;M++){let I=t+M*2.7;w?it(I-.06,I+.06,n+.3,i,Ht,Ht+.015,"T"):it(n+.3,i,I-.06,I+.06,Ht,Ht+.015,"T")}for(let M=0;M<B;M++){if(_()>x){_();continue}let I=t+M*2.7+1.35+(_()-.5)*.3,z=(n+i)/2+(_()-.5)*.4,D=$[Math.floor(_()*$.length)],[at,ht]=w?[I,z]:[z,I],lt=w?.9:2.25,yt=w?2.25:.9;v(It.PLAIN,"#1A1B1D"),it(at-lt+.15,at+lt-.15,ht-yt+.15,ht+yt-.15,Ht,Ht+.32,"NESW"),v(It.PLAIN,D),it(at-lt,at+lt,ht-yt,ht+yt,Ht+.3,Ht+.85);let Pt=w?.78:1.05,St=w?1.05:.78;v(It.PLAIN,"#3A434C"),it(at-Pt,at+Pt,ht-St,ht+St,Ht+.85,Ht+1.32,"NESW"),v(It.PLAIN,D),it(at-Pt,at+Pt,ht-St,ht+St,Ht+1.32,Ht+1.4)}}q(y0[0]+1,y0[1]-.5,-88.9,-83.8,!0),q(-88.8,-55,19.5,24.6,!1),q(-33,-17.5,19.5,24.6,!1),q(-88.5,-18,30.6,35.7,!1),q(-17.2,18,-7.1,-2,!0),q(-17.2,18,3.5,8.6,!0),q(-17.2,18,9.2,14.3,!0),q(-17.2,17,18.9,23.8,!0),q(-16.6,17,87.3,92.2,!0),v(It.PLANT,"#5E6B3A"),it(17.55,19.3,-52.6,-34.6,Ht,Ht+.45),v(It.PLAIN,"#A9A398"),it(19.3,19.45,-52.6,-34.6,Ht,Ht+.5,"NEST");for(let t of[-66.2,-69.9])v(It.PLAIN,"#3A3D40"),it(-17.2,-16.8,t-.2,t+.2,Ht,Ht+1.1),v(It.PLAIN,"#D8D6CF"),vt([-17,Ht+1,t],[-17,Ht+1,t+(t>-68?2.6:-2.6)],.07);for(let[t,e]of[[1.5,8.9],[27.6,-38],[27.6,-72],[0,87]])v(It.PLAIN,"#5C5F61"),l(t,e,.1,Ht,Ht+9),vt([t,Ht+8.9,e],[t,Ht+8.9,e-1.2],.1),v(It.LAMP,"#4A4D50"),it(t-.25,t+.25,e-1.75,e-.95,Ht+8.75,Ht+8.95,"NESWTB"),tt(s0(t-.15,t+.15,e-.15,e+.15),Ht+9,Ht-.1,`pole${t|0}_${e|0}`,!1);{let e=ot(.6,-93.3),n=ot(7,-93.3);v(It.PLAIN,"#E2B52A"),l(.6,-93.3,.08,e-.3,-6.3),l(7,-93.3,.08,n-.3,-6.3),vt([.5,-6.35,-93.3],[7.1,-6.35,-93.3],.17)}function ft(t,e,n,i,w,x,B){let M=Math.max(2,Math.ceil(Math.abs(e-t)/1.5)),I=Math.sign(e-t);v(It.PARK,"#BDBCB3");let z=[];for(let D=0;D<=M;D++)z.push(w+(x-w)*D/M);for(let D=0;D<M;D++){let at=t+(e-t)*D/M,ht=t+(e-t)*(D+1)/M,lt=Math.min(at,ht),yt=Math.max(at,ht),Pt=z[D],St=z[D+1],$t=I>0?Pt:St,Vt=I>0?St:Pt,Ot=[K(lt,$t,n,0,1,0,lt,n),K(yt,Vt,n,0,1,0,yt,n),K(yt,Vt,i,0,1,0,yt,i),K(lt,$t,i,0,1,0,lt,i)];ct(Ot[0],Ot[1],Ot[2]),ct(Ot[0],Ot[2],Ot[3]),v(It.PLAIN,"#ABA79E"),Nt(lt,n,yt,n,$t-.45,Vt-.45,$t,Vt),Nt(yt,i,lt,i,Vt-.45,$t-.45,Vt,$t),nt(s0(lt,yt,n,i),Math.min($t,Vt)-.45,!1),v(It.PARK,"#BDBCB3"),tt(s0(lt,yt,n,i),Math.max(Pt,St),Math.min(Pt,St)-1.2,`${B}${D}`)}v(It.PLAIN,"#2A2D30");for(let D of[n+.05,i-.05]){vt([t,w+1.05,D],[e,x+1.05,D],.05);for(let at=0;at<=M;at+=2){let ht=t+(e-t)*at/M,lt=w+(x-w)*at/M;l(ht,D,.03,lt,lt+1.05,"NESW")}tt([t,D-.06,e,D-.06,e,D+.06,t,D+.06],Math.max(w,x)+1.05,Math.min(w,x)-.3,`${B}-rail${D|0}`,!1)}v(It.PLAIN,"#A49E93");for(let D of[.35,.75]){let at=t+(e-t)*D,ht=w+(x-w)*D,lt=Math.min(ot(at,(n+i)/2),ht)-.3;ht-.45-lt>.3&&it(at-.25,at+.25,(n+i)/2-.6,(n+i)/2+.6,lt,ht-.45,"NESW")}b.treeless.push(S(s0(Math.min(t,e)-1,Math.max(t,e),n-1,i+1)))}ft(-32,y0[0],-14,-11,ot(-32,-12.5)+.05,Ut,"ramp"),ft(-31.2,B0[0],59.5,62.5,Math.max(ot(-31.2,61)+.05,Ut-.6),Ut,"bank");function p(t,e,n,i,w,x,B,M){let I=Math.max(2,Math.ceil((x-w)/.175));for(let z=0;z<I;z++){let D=z/I,at=(z+1)/I,ht=w+(x-w)*(z+1)/I,lt;if(B==="s"){let Pt=t+(e-t)*D,St=t+(e-t)*at;lt=[Math.min(Pt,St),Math.max(Pt,St),n,i]}else{let Pt=n+(i-n)*D,St=n+(i-n)*at;lt=[t,e,Math.min(Pt,St),Math.max(Pt,St)]}let yt=Math.min(ot((lt[0]+lt[1])/2,(lt[2]+lt[3])/2),ht)-.3;v(It.PLAIN,z%2?"#B4AEA3":"#BAB4A9"),it(lt[0],lt[1],lt[2],lt[3],yt,ht),tt(s0(...lt),ht,yt-.5,`${M}${z}`)}}{let t=ot(27,76.6),e=t+(Ut-t)*.5;p(27,20.6,75.7,77.5,t,e,"s","stA"),v(It.PLAIN,"#B4AEA3"),it(18.3,20.6,75.7,77.5,ot(19.5,76.6)-.3,e),tt(s0(18.3,20.6,75.7,77.5),e,e-3,"stL"),p(18.5,20.4,75.7,70.4,e,Ut,"t","stB"),v(It.PLAIN,"#B4AEA3"),it(18.3,20.4,68.6,70.4,ot(19.3,69.5)-.3,Ut),tt(s0(18.3,20.4,68.6,70.4),Ut,Ut-3,"stT"),v(It.PLAIN,"#2A2D30"),vt([27,t+.95,77.45],[20.6,e+.95,77.45],.05),vt([20.4,e+.95,75.7],[20.4,Ut+.95,70.4],.05),vt([20.4,Ut+.95,70.4],[20.4,Ut+.95,68.6],.05),tt(s0(20.35,20.5,68.6,75.6),Ut+1,t-.5,"st-rail",!1),b.treeless.push(S(s0(18,28,68,78.5)))}b.treeless.push(S(o));{let t=(M,I)=>{for(let z=0;z+3<M.length;z+=2){let D=M[z+1],at=M[z+3];if((I-D)*(I-at)<=0)return M[z]+(M[z+2]-M[z])*(I-D)/(at-D)}return NaN},e=[304.6,-72.3,322.7,-6,339.9,65.9],n=[306.2,-113.2,347.9,28.1,351.5,40.5,358.8,65.4],i=(M,I)=>{let z=Math.sin(M*12.9898+I*78.233)*43758.5453;return z-Math.floor(z)},w=[],x=(M,I)=>{let z=M-Me,D=I-ye,at=z*le+D*re,ht=z*ie+D*ce;return ht>-17&&ht<-8&&at<y0[0]+1||ht>56&&ht<66&&at<B0[0]+1};for(let M=-79;M<=63;M+=6){let I=t(e,M)+3.2,z=t(n,M)-2,D=z-I;if(!(D>3))continue;let at=D>16?[.12,.5,.88]:D>9?[.22,.78]:[.5];for(let ht of at){let lt=M+(i(M,ht)-.5)*2.5+(ht===.5&&at.length>1?3:0),yt=I+D*(ht+(i(ht,M)-.5)*.15);x(yt,lt)||w.push(yt,lt,i(yt,lt)<.12?3:0,.95+.2*i(lt,yt))}}for(let M=352;M<=398;M+=7){let I=65.4+-11.300000000000004*(M-358.8)/34.19999999999999,z=(Math.min(I,65.4)+74.5)/2+(i(M,7)-.5)*2;w.push(M+(i(7,M)-.5)*2.5,z,0,.95+.2*i(z,M))}let B=b.anchors.landmarkTrees;b.anchors.landmarkTrees=B?Float32Array.from([...B,...w]):new Float32Array(w)}{let t=(i,w)=>{let x=i-Me,B=w-ye;return[x*le+B*re,x*ie+B*ce]},e=[];for(let i of b.world.roads){if(i.tunnel||i.id==="w1279366457")continue;let w=i.pts;for(let x=0;x+3<w.length;x+=2)Math.max(w[x],w[x+2])>350&&Math.min(w[x+1],w[x+3])<90&&Math.max(w[x+1],w[x+3])>-150&&e.push([w[x],w[x+1],w[x+2],w[x+3],i.width/2])}let n=(i,w)=>{let x=1/0;for(let[B,M,I,z,D]of e){let at=I-B,ht=z-M,lt=Math.max(0,Math.min(1,((i-B)*at+(w-M)*ht)/(at*at+ht*ht||1)));x=Math.min(x,Math.hypot(i-B-at*lt,w-M-ht*lt)-D)}return x};v(It.PLAIN,"#6E5440");for(let[i,w,x,B]of[[359.2,-127.9,381.8,-55],[376.1,-9.5,393,54.1]]){let M=Math.hypot(x-i,B-w),I=(B-w)/M,z=-(x-i)/M,D=Math.ceil(M/3),at=[];for(let ht=0;ht<=D;ht++){let lt=i+(x-i)*ht/D,yt=w+(B-w)*ht/D,Pt=8;for(;Pt>0&&[Pt,Pt*.5,.3].some(St=>n(lt+I*St,yt+z*St)<.25);)Pt-=.25;at.push([lt,yt,Pt])}for(let ht=0;ht<D;ht++){let[lt,yt,Pt]=at[ht],[St,$t,Vt]=at[ht+1];if(Pt<.5||Vt<.5)continue;let Ot=[];for(let[Kt,i0,o0]of[[lt,yt,Pt],[St,$t,Vt]])for(let A0 of[0,.5,1]){let h0=Kt+I*o0*A0,c0=i0+z*o0*A0,[v0,ee]=t(h0,c0);Ot.push(K(v0,b.heightAt(h0,c0)+.05,ee,0,1,0,0,0))}for(let Kt=0;Kt<2;Kt++)ct(Ot[Kt],Ot[Kt+3],Ot[Kt+4]),ct(Ot[Kt],Ot[Kt+4],Ot[Kt+1])}}}let C=new W.Group;C.name="landmark:peters_deck";let H=t=>{let e=new W.BufferGeometry;return e.setAttribute("position",new W.Float32BufferAttribute(t.p,3)),e.setAttribute("normal",new W.Float32BufferAttribute(t.n,3)),e.setAttribute("color",new W.Float32BufferAttribute(t.c,3)),e.setAttribute("aW",new W.Float32BufferAttribute(t.w,4)),e.setIndex(t.i),e.computeBoundingSphere(),e},R=new W.Mesh(H(O),Fa(h));R.name="peters_deck:main";let V=new W.Mesh(H(rt),Ta(W,h));return V.name="peters_deck:nets",V.renderOrder=2,C.add(R,V),b.castShadow(R),C}var No=`
varying vec4 vW;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }`;function Fa(b){let W=h=>({value:b.linV(h)});return b.litMaterial({vertexColors:!0,uniforms:{uBlue:W("#3F6EA8"),uBlue2:W("#355F96"),uLine:W("#EDEDE7"),uYel:W("#E8C531"),uCool:W("#C9D6EA"),uOil:W("#8F8F88"),uLeaf:W("#3F5A2E")},vertexPars:"attribute vec4 aW; varying vec4 vW;",vertexMain:"vW = aW;",fragmentPars:`${No}
uniform vec3 uBlue, uBlue2, uLine, uYel, uCool, uOil, uLeaf;`,fragmentMain:`
int kind = int(vW.z + 0.5);
float u = vW.x, v = vW.y;
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4), aa = max(au, av);
vec2 p = vWorld.xz;
if (kind == 1) {
  // precast spandrel: panel joints every 9.1 m, two shallow reveals, soft weathering, grime at the bottom
  float H = vW.w;
  vec3 c = vColor * (0.93 + 0.1 * vnoise(vec2(u * 0.7, v * 0.12)) + 0.05 * fbm3(vec2(u * 0.08, v * 0.5)));
  c *= 1.0 - 0.32 * lines(u, 9.1, 0.012, au);
  float rv = max(thin(abs(v - H * 0.36), 0.018, av), thin(abs(v - H * 0.7), 0.018, av));
  c *= 1.0 - 0.28 * rv;
  c *= mix(0.82, 1.0, smoothstep(0.0, 0.5, v));
  albedo = c;
} else if (kind == 2) {
  // the open storeys: dark, a little bounce light near the floor; cool LED strips under the soffit at night
  if (vW.w < 0.0) {
    albedo = vColor * (0.85 + 0.15 * vnoise(p * 0.3));
    vec2 g = abs(fract(p / 7.5) - 0.5) * 7.5;
    float spot = 1.0 - smoothstep(0.25, 0.7, length(g));
    emissive += uCool * uNight * (0.01 + 0.5 * spot);
  } else {
    float H = max(vW.w, 0.5), f = clamp(v / H, 0.0, 1.0);
    albedo = vColor * mix(1.05, 0.45, f);
    float fx = lines(u, 7.6, 0.8, au) * smoothstep(H - 0.7, H - 0.1, v);
    emissive += uCool * uNight * (0.012 + 0.03 * smoothstep(0.2, 1.0, f) + 0.35 * fx);
  }
} else if (kind == 3) {
  // roof-parking concrete: pour joints, tyre and oil darkening
  vec3 c = vColor * (0.9 + 0.12 * fbm3(p * 0.15) + 0.04 * vnoise(p * 2.0));
  c *= 1.0 - 0.18 * max(lines(u, 9.1, 0.02, au), lines(v, 9.1, 0.02, av));
  c = mix(c, uOil, 0.25 * smoothstep(0.55, 0.75, fbm3(p * 0.35 + 7.0)));
  albedo = c;
} else if (kind == 4) {
  // grey-green acrylic run-off
  albedo = vColor * (0.93 + 0.08 * fbm3(p * 0.2) + 0.03 * vnoise(p * 3.0));
} else if (kind == 5) {
  // tennis court with the pickleball overlay (u across, v along; centre at 0)
  float U = abs(u), V = abs(v);
  float blue = inside(U, -1.0, 6.4, au) * inside(V, -1.0, 13.9, av);
  vec3 c = mix(vColor * (0.93 + 0.08 * fbm3(p * 0.2)), uBlue * (0.95 + 0.06 * fbm3(p * 0.3)), blue);
  float w = 0.0;
  w = max(w, thin(abs(U - 5.485), 0.04, au) * step(V, 11.93));
  w = max(w, thin(abs(U - 4.115), 0.04, au) * step(V, 11.93));
  w = max(w, thin(abs(V - 11.885), 0.05, av) * step(U, 5.53));
  w = max(w, thin(abs(V - 6.40), 0.04, av) * step(U, 4.15));
  w = max(w, thin(U, 0.04, au) * step(V, 6.42));
  w = max(w, thin(U, 0.04, au) * step(11.7, V) * step(V, 11.9));
  float pv = abs(V - 10.685), y = 0.0;
  y = max(y, thin(abs(U - 3.05), 0.03, au) * step(pv, 6.73));
  y = max(y, thin(abs(pv - 6.705), 0.03, av) * step(U, 3.08));
  y = max(y, thin(abs(pv - 2.13), 0.03, av) * step(U, 3.08));
  y = max(y, thin(U, 0.03, au) * step(2.13, pv) * step(pv, 6.72));
  c = mix(c, uLine, w);
  c = mix(c, uYel, y);
  albedo = c;
} else if (kind == 6) {
  // full basketball court (u along the court, v across)
  float U = abs(u), V = abs(v);
  float blue = inside(U, -1.0, 14.0, au) * inside(V, -1.0, 7.5, av);
  vec3 c = mix(vColor * (0.93 + 0.08 * fbm3(p * 0.2)), uBlue2 * (0.95 + 0.06 * fbm3(p * 0.3)), blue);
  float w = 0.0;
  w = max(w, thin(abs(U - 14.0), 0.045, au) * step(V, 7.55));
  w = max(w, thin(abs(V - 7.5), 0.045, av) * step(U, 14.05));
  w = max(w, thin(U, 0.04, au) * step(V, 7.5));
  w = max(w, thin(abs(length(vec2(u, v)) - 1.8), 0.04, aa));
  float bx = U - 12.425;
  w = max(w, thin(abs(length(vec2(bx, v)) - 6.75), 0.04, aa) * step(V, 6.6) * step(bx, 0.0));
  w = max(w, thin(abs(V - 6.6), 0.04, av) * step(11.0, U) * step(U, 14.0));
  w = max(w, thin(abs(V - 2.45), 0.04, av) * step(8.2, U) * step(U, 14.0));
  w = max(w, thin(abs(U - 8.2), 0.04, au) * step(V, 2.45));
  w = max(w, thin(abs(length(vec2(U - 8.2, v)) - 1.8), 0.04, aa) * step(U, 8.2));
  albedo = mix(c, uLine, w);
} else if (kind == 7) {
  // pole light head: the lens glows cool white at night
  albedo = vColor;
  emissive += uCool * uNight * 2.2 * step(n.y, -0.5);
} else if (kind == 8) {
  // planted strip: low shrubs on mulch
  float sh = smoothstep(0.42, 0.55, fbm3(p * 0.9));
  albedo = mix(vColor * 0.8, uLeaf * (0.7 + 0.5 * vnoise(p * 4.0)), sh);
} else {
  albedo = vColor * (0.95 + 0.08 * vnoise(p * 0.7 + vWorld.y * 0.5));
}
`})}function Ta(b,W){return W.litMaterial({vertexColors:!0,side:b.DoubleSide,transparent:!0,depthWrite:!1,uniforms:{uBand:{value:W.linV("#E4E4DE")}},vertexPars:"attribute vec4 aW; varying vec4 vW;",vertexMain:"vW = aW;",fragmentPars:`${No}
uniform vec3 uBand;`,fragmentMain:`
int kind = int(vW.z + 0.5);
float u = vW.x, v = vW.y;
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
albedo = vColor;
if (kind == 0) {
  // chain-link: 5 cm diamonds; far away it averages to a dark see-through screen
  float a = u + v, b = u - v, P = 0.07;
  float wire = max(lines(a, P, 0.004, au + av), lines(b, P, 0.004, au + av));
  float fine = smoothstep(0.6, 2.5, P / (au + av));
  alpha = mix(0.2, max(wire, 0.05), fine);
  float rail = thin(abs(v - 0.02), 0.03, av);
  alpha = max(alpha, rail);
} else {
  // nets: dark mesh, a white band along the top (v = depth below the top edge)
  float P = kind == 1 ? 0.045 : 0.04;
  float m = max(lines(u, P, 0.004, au), lines(v, P, 0.004, av));
  float fine = smoothstep(0.6, 2.5, P / max(au, av));
  alpha = mix(0.5, max(m, 0.12), fine);
  float band = 1.0 - smoothstep(0.065, 0.075, v);
  albedo = mix(albedo, uBand, band);
  alpha = max(alpha, band);
}
`})}var zo={};E0(zo,{build:()=>Ra,meta:()=>La});var La={key:"peterson_hall",name:"Peterson Residence Hall",osmIds:[],anchor:[-866.5,-597],facts:["Opened August 2026 for first-year students","About 860 beds in two eight-storey towers","Clad in grey metal panels and weathering steel","Home of Peterson Market, a 24/7 cashierless store"]},Ce=0,g0=1,e0=2,X0=3,Wo=4,K0=5,_t=6,Na=7,Ia=8,Ro=9,Wa=10,l0=27.5,$0=28.6,qe=4.5,a0=7.6,u0=5,W0=[-909.1,-866.4,-616,-602.4],R0=[-880.5,-835.3,-628.6,-616],qt=[-876,-830.9,-591.8,-579.5],D0=[-908.8,-864.9,-581.5,-568.9],Xt=[-876,-866.5,-602.4,-591.8],V0=[-916,-816,-651,-555];async function Ra(b){let{THREE:W}=b,h=f=>{let o=b.look.lin(f);return[o.r,o.g,o.b]},E={w:[1,1,1],roof:h("#C9C9C4"),mech:h("#B4B6B4"),steel:h("#3A3A38"),wood:h("#B9834F"),conc:h("#CDC6BC"),bronze:h("#3B3530"),tan:h("#C8B08A"),trunk:h("#5E4E3E"),bulb:h("#F4E3B8"),leaf:[h("#9AA24A"),h("#C9A83A"),h("#7E9A45"),h("#B9B04A")],brick:h("#B98A70")},g=f=>new Float32Array([f[0],f[2],f[1],f[2],f[1],f[3],f[0],f[3]]),ot=b.terrain.ringStats(g([-909,-831,-628,-569])).median,S=(f,o)=>b.heightAt(f,o)-ot,pt=f=>b.terrain.ringStats(g(f)).min-ot-.5,J=Ae(),tt=(f,o,c,r,k,Z,u,F=0,s=E.w)=>{let d=Math.hypot(c-f,r-o),N=(r-o)/d,P=-(c-f)/d;J.quad([[f,k,o],[c,k,r],[c,Z,r],[f,Z,o]],s,u,[[0,k],[d,k],[d,Z],[0,Z]],F,[N,0,P])},A=(f,o,c,r,k,Z=K0,u=0,F=0,s=0,d=0,N=E.w,P=E.roof)=>{let[G,$,T,_]=f;tt(G,T,$,T,o,c,r,u,N),tt($,_,G,_,o,c,r,F,N),tt(G,_,G,T,o,c,k,s,N),tt($,T,$,_,o,c,k,d,N),Z!==null&&J.quad([[G,c,T],[$,c,T],[$,c,_],[G,c,_]],Z===K0?P:N,Z,[[G,T],[$,T],[$,_],[G,_]],0,[0,1,0])};A(W0,pt(W0),l0,Ce,g0,K0,0,1,8.6,0),A(R0,pt(R0),l0,Ce,g0,K0,0,0,0,5),A(D0,pt(D0),l0,Ce,g0,K0,1,0,7.6,0),A(qt,a0,l0,Ce,g0,K0,0,0,0,5),J.quad([[qt[0],a0,qt[2]],[qt[0],a0,qt[3]],[qt[1],a0,qt[3]],[qt[1],a0,qt[2]]],E.wood,Na,[[qt[0],qt[2]],[qt[0],qt[3]],[qt[1],qt[3]],[qt[1],qt[2]]],0,[0,-1,0]);let O=[-840,qt[1]-1.5,qt[2]+1.2,qt[3]-1.2],rt=[-866,-840,-585,-580.6],L=[-876,-866,-585.5,-581.5];A(O,pt(qt),a0,g0,g0,null,0,0,0,0),A(rt,pt(qt),a0,X0,X0,null),A([-852,-840,-585.2,-584.8],pt(qt),a0,g0,g0,null),A(L,pt(qt),a0,g0,g0,null);for(let[f,o]of[[-869,-580],[-859,-580],[-850,-580],[-872,-591.3],[-862,-591.3],[-852,-591.3],[-834.5,-580],[-834.5,-591.3]]){let c=S(f,o)-.3;J.beam([f,c,o],[f-2.2,a0,o],.26,E.steel,_t),J.beam([f,c,o],[f+2.2,a0,o],.26,E.steel,_t)}let dt=(f,o,c,r,k)=>{let Z=T=>o>0?[f,f+T]:[f-T,f],[u,F]=Z(1.4),[s,d]=Z(.7),[N,P]=Z(1.4);A([u,F,Math.min(...c),Math.max(...c)],1,$0,e0,e0,e0),A([N,P,Math.min(...k),Math.max(...k)],1,$0,e0,e0,e0),A([u,F,Math.min(...r),Math.max(...r)],l0-1.1,$0,e0,e0,e0),A([s,d,Math.min(...r),Math.max(...r)],-1,l0-1.1,X0,X0,K0);for(let T of[c,k])A([u+(o>0?0:.4),F-(o>0?.4:0),Math.min(...T),Math.max(...T)],-1,1,g0,g0,null);let G=[...c,...k],$=o>0?[f-3,f+1.4]:[f-1.4,f+3];A([$[0],$[1],Math.min(...G),Math.max(...G)],l0-.2,$0,e0,e0,e0)};dt(W0[1],1,[-616,-612.5],[-612.5,-603.6],[-603.6,-602.4]),dt(D0[1],1,[-579.5,-576],[-576,-570.1],[-570.1,-568.9]),dt(R0[0],-1,[-619.5,-616],[-627.4,-619.5],[-628.6,-627.4]),dt(qt[0],-1,[-585,-581.5],[-590.6,-585],[-591.8,-590.6]);let st=(f,o,c,r)=>{let k=o>0?[f,f+.6]:[f-.6,f];A([k[0],k[1],c+1.3,c+4.3],r,$0,e0,e0,e0);let Z=o>0?[f-2.5,f+.6]:[f-.6,f+2.5];A([Z[0],Z[1],c,c+4.3],l0-.2,$0,e0,e0,e0);let u=f+o*.05,F=c,s=c+1.3;o>0?tt(u,F,u,s,r,l0-.6,X0):tt(u,s,u,F,r,l0-.6,X0)};st(W0[0],-1,W0[2],pt(W0)),st(D0[0],-1,D0[2],pt(D0)),st(R0[1],1,R0[2],pt(R0)),st(qt[1],1,qt[2],a0-.3);for(let[f,o,c,r]of[[-900,-893,-611,-607],[-882,-876,-610,-607.5],[-866,-858,-625,-621],[-850,-845,-624,-620],[-900,-892,-577,-573],[-884,-879,-576,-572.5],[-862,-855,-588,-584],[-846,-840,-587,-583.5]])A([f,o,c,r],l0-.1,l0+1.5,_t,_t,_t,0,0,0,0,E.mech);A(Xt,pt(Xt),u0,Wo,Wo,_t,0,0,0,0,E.w),J.quad([[Xt[0],u0+.03,Xt[2]],[Xt[1],u0+.03,Xt[2]],[Xt[1],u0+.03,Xt[3]],[Xt[0],u0+.03,Xt[3]]],E.conc,_t,null,0,[0,1,0]),A([Xt[1]-.05,Xt[1]+.12,Xt[2]-.05,Xt[3]+.05],u0-.9,u0+.1,_t,_t,_t,0,0,0,0,E.steel);for(let f of[Xt[0]+.2,Xt[1]-.2]){for(let o=Xt[2]+.6;o<=Xt[3]-.5;o+=1.9)J.beam([f,u0,o],[f,u0+1.15,o],.04,E.steel,_t);J.beam([f,u0+1.12,Xt[2]],[f,u0+1.12,Xt[3]],.03,E.steel,_t)}A([-864.9,-861.5,-569.5,-566.5],3.6,3.85,_t,_t,_t,0,0,0,0,E.steel);let v=[[-855,-601.6],[-855,-592.6],[-836,-601.6],[-836,-592.6],[-821,-597.1]],K=(f,o)=>[f,S(f,o)+6,o];for(let[f,o]of v)J.cyl(f,o,S(f,o)-.3,S(f,o)+6.1,.07,.06,6,E.steel,_t);let ct=[[[-866.5,u0+1.2,-600.5],K(-855,-592.6)],[[-866.5,u0+1.2,-593.5],K(-855,-601.6)],[K(-855,-601.6),K(-836,-592.6)],[K(-855,-592.6),K(-836,-601.6)],[K(-836,-601.6),K(-821,-597.1)],[K(-836,-592.6),K(-821,-597.1)],[K(-855,-601.6),K(-855,-592.6)],[K(-836,-601.6),K(-836,-592.6)]];for(let[f,o]of ct){let r=Math.hypot(o[0]-f[0],o[2]-f[2]),k=[];for(let u=0;u<=6;u++){let F=u/6;k.push([f[0]+(o[0]-f[0])*F,f[1]+(o[1]-f[1])*F-.004*r*r*F*(1-F),f[2]+(o[2]-f[2])*F])}for(let u=0;u<6;u++)J.beam(k[u],k[u+1],.012,E.steel,_t);let Z=Math.floor(r/1.4);for(let u=1;u<Z;u++){let F=u/Z,s=F*6,d=Math.min(5,Math.floor(s)),N=s-d,P=k[d],G=k[d+1],$=P[0]+(G[0]-P[0])*N,T=P[1]+(G[1]-P[1])*N-.12,_=P[2]+(G[2]-P[2])*N;J.box($-.06,$+.06,T-.08,T+.08,_-.06,_+.06,E.bulb,Ro,E.bulb,Ro)}}for(let[f,o,c,r]of[[-848,-601.2,-843.5,-601.2],[-850,-565.5,-845.5,-566.5],[-828,-569.5,-823.5,-570.5]]){let k=S(f,o),Z=S(c,r);J.cyl(f,o,k-.3,k+2.2,.06,.06,6,E.steel,_t),J.cyl(c,r,Z-.3,Z+2.2,.06,.06,6,E.steel,_t);let u=[];for(let F=0;F<=4;F++){let s=F/4;u.push([f+(c-f)*s,k+(Z-k)*s+1.5-.8*Math.sin(Math.PI*s),o+(r-o)*s])}for(let F=0;F<4;F++){let s=u[F],d=u[F+1];J.quad([[s[0],s[1],s[2]-.35],[d[0],d[1],d[2]-.35],[d[0],d[1],d[2]+.35],[s[0],s[1],s[2]+.35]],E.tan,_t,null,0,[0,1,0]),J.quad([[s[0],s[1]-.02,s[2]+.35],[d[0],d[1]-.02,d[2]+.35],[d[0],d[1]-.02,d[2]-.35],[s[0],s[1]-.02,s[2]-.35]],E.tan,_t,null,0,[0,-1,0])}}let Nt=[[-861,-600.5],[-845,-593.2],[-829,-600.5],[-818.5,-585],[-818.5,-612],[-818.5,-638],[-860,-557.5],[-835,-557.5],[-890,-557.5],[-912,-600],[-912,-630]];for(let[f,o]of Nt){let c=S(f,o);J.cyl(f,o,c-.3,c+4.2,.08,.06,6,E.bronze,_t),J.box(f-.2,f+.2,c+4.2,c+4.65,o-.2,o+.2,E.bronze,Wa,E.bronze,_t)}{let f=Math.min(S(-862,-575),S(-838,-575));A([-862,-838,-575.6,-574.6],f-.4,f+.55,_t,_t,_t,0,0,0,0,E.conc,E.conc),A([-860,-846,-575.7,-574.5],f+.55,f+.68,_t,_t,_t,0,0,0,0,E.brick,E.brick)}[[-850,-593.4],[-829,-601.4],[-828,-592.8],[-842,-601.4],[-832,-571],[-823,-612],[-823,-628],[-823,-644],[-862,-641],[-845,-641],[-896,-560],[-876,-560]].forEach(([f,o],c)=>{let r=S(f,o),k=4.8+c%3*.7,Z=.95+c%2*.3,u=E.leaf[c%4];J.cyl(f,o,r-.2,r+k*.55,.11,.08,5,E.trunk,_t),[[0,0],[.35,-.25],[-.3,.3]].forEach(([F,s],d)=>{let N=r+k*.45+d*.5,P=N+k*.28;J.cyl(f+F,o+s,N,P,Z*.55,Z*.85,7,u,_t),J.cone(f+F,o+s,N,N-k*.12,Z*.55,7,u,_t),J.cone(f+F,o+s,P,P+k*.14,Z*.85,7,u,_t)})});let nt=Ae(),it=40,l=40,vt=[];for(let f=0;f<=l;f++){let o=V0[2]+(V0[3]-V0[2])*f/l,c=[];for(let r=0;r<=it;r++){let k=V0[0]+(V0[1]-V0[0])*r/it;c.push([k,S(k,o)+.07,o])}vt.push(c)}nt.surface(vt,[0,1,0],E.w,Ia,0);let mt=Ae();{let f=Xt[1]+.14,o=3.75,c=4.65,r=-599,k=-595.4;mt.quad([[f,o,k],[f,o,r],[f,c,r],[f,c,k]],E.w,0,[[0,.75],[1,.75],[1,1],[0,1]],1,[1,0,0])}let X=Da(b,W),gt=new W.Group,Et=(f,o,c)=>{let r=new W.Mesh(f,o);return r.position.y=ot,r.updateMatrix(),r.matrixAutoUpdate=!1,r.name=c,gt.add(r),r};b.castShadow(Et(J.build(W),X,"peterson_hall")),Et(nt.build(W),X,"peterson_hall:grounds"),Et(mt.build(W),za(b,W),"peterson_hall:signs");let xt=b.collide,Q=f=>g(f);for(let[f,o]of[W0,R0,D0].entries())xt.addPolygon(Q(o),{top:ot+l0,bottom:ot-3,id:`peterson_hall:bar${f}`});xt.addPolygon(Q(qt),{top:ot+l0,bottom:ot+a0,id:"peterson_hall:bar_se"}),xt.addPolygon(Q(O),{top:ot+a0,bottom:ot-3,id:"peterson_hall:se_end"}),xt.addPolygon(Q(rt),{top:ot+a0,bottom:ot-3,id:"peterson_hall:mpr"}),xt.addPolygon(Q(L),{top:ot+a0,bottom:ot-3,id:"peterson_hall:porch_wall"}),xt.addPolygon(Q(Xt),{top:ot+u0,bottom:ot-3,id:"peterson_hall:link"});for(let[f,o,c,r]of[[-866.4,-865,-616,-602.4],[-864.9,-863.5,-579.5,-568.9],[-881.9,-880.5,-628.6,-616],[-877.4,-876,-591.8,-581.5]])xt.addPolygon(Q([f,o,c,r]),{top:ot+$0,bottom:ot-3,id:"peterson_hall:stack"});return b.treeless.push(Q(V0)),gt}function Do(b,W){return W.map(h=>`${b} = max(${b}, inR(p, vec4(${h.map(E=>E.toFixed(1)).join(", ")}), ap));`).join(`
`)}function Da(b,W){let h=b.look.linV,E=(S,pt)=>[S[0]-pt,S[2]-pt,S[1]+pt,S[3]+pt],g=[E(W0,2.5),E(R0,2.5),E(qt,2.5),E(D0,2.5),E(Xt,1),[-870,-602.4,-856,-591.8],[-819.5,-651,-815,-555],[-916,-558.5,-815,-555],[-916,-602,-900,-581.5],[-906,-651,-902,-616]],ot=[[-856,-602.4,-819.5,-591.8]];return b.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:`
varying vec4 vK;
uniform vec3 uLight, uMid, uDark, uChar, uStrip, uWinA, uWinB, uCorA, uCorB, uCorC, uGlA, uGlB, uDGl, uBrick, uWarm,
  uLawn, uMulch, uGravel, uConc, uPaver;
float bx1(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float inR(vec2 p, vec4 r, float aa) { return bx1(p.x, r.x, r.z, aa) * bx1(p.y, r.y, r.w, aa); }
float line1(float d, float w, float aa) { return 1.0 - smoothstep(w, w + aa, d); }
vec3 brickC(float s, float t, float aa) {
  float row = floor(t / 0.2), bs = s / 0.4 + 0.5 * mod(row, 2.0);
  vec3 c = uBrick * (0.86 + 0.24 * hash2(vec2(floor(bs), row)));
  float j = max(line1(abs(fract(t / 0.2) - 0.5) * 0.2 - 0.09, 0.0, aa), line1((0.5 - abs(fract(bs) - 0.5)) * 0.4, 0.012, aa));
  return mix(c, uBrick * 1.25, j * (1.0 - smoothstep(0.02, 0.06, aa)));
}`,fragmentMain:`
{
  float k = vK.x, s = vK.y, t = vK.z, q = vK.w;
  float as = max(fwidth(s), 1e-4), at = max(fwidth(t), 1e-4), aa = max(as, at);
  float fine = 1.0 - smoothstep(0.08, 0.4, at);   // vertical footprint only: long faces stay patterned at grazing angles
  if (k < 1.5) {
    // ----- metal-panel facades: long faces (k 0) staggered light / mid / charcoal checker, ends (k 1) charcoal
    if (t < ${qe.toFixed(1)}) {
      vec3 b = brickC(s, t, aa);
      if (k < 0.5 && q > 0.5) {
        // glazed ground floor toward the courtyard (kitchen, lounges), dark piers every 7 m
        float pier = 1.0 - bx1(fract(s / 7.0) * 7.0, 0.8, 7.0, as);
        vec3 g = mix(uDGl, uGlA * 0.6, 0.25 + 0.3 * smoothstep(0.5, 4.0, t)) * (1.0 - 0.6 * line1(abs(fract(s / 1.4) - 0.5) * 1.4, 0.03, as));
        float gl = bx1(t, 0.15, 4.0, at) * (1.0 - pier);
        albedo = mix(b, g, gl);
        emissive += uWarm * 0.45 * gl * uNight;
      } else albedo = b;
    } else {
      float tt = t - ${qe.toFixed(1)};
      vec3 avgC;
      if (k < 0.5) {
        float cw = 3.5 / 3.0, ci = floor(s / cw), cx = s - ci * cw;
        float off = hash2(vec2(ci, 5.0)) * 3.1;
        float row = floor((tt + off) / 3.1), ry = tt + off - row * 3.1;
        // regular rhythm: the window column of each bay is charcoal, light and mid panels alternate in a staggered checker
        float bc = mod(ci, 3.0);
        vec3 pc = bc < 0.5 ? uDark : (mod(row + bc + floor(ci / 3.0), 2.0) < 0.5 ? uLight : uMid);
        pc *= 0.95 + 0.08 * vnoise(vec2(s * 1.7, t * 0.4));
        float jn = max(line1(min(cx, cw - cx), 0.015, as), line1(min(ry, 3.1 - ry), 0.015, at));
        pc = mix(pc, uStrip, jn * 0.8);
        // window: one per 3.5 m bay, in the first panel column, staggered half a floor every other bay
        float bay = floor(s / 3.5), bxp = s - bay * 3.5;
        float wo = mod(bay, 2.0) * 1.3, wf = floor((tt + wo) / 3.1), wy = tt + wo - wf * 3.1;
        float sur = bx1(bxp, 0.08, 1.1, as) * bx1(wy, 0.45, 2.45, at);
        float win = bx1(bxp, 0.2, 0.98, as) * bx1(wy, 0.6, 2.25, at);
        vec3 gl = mix(uWinA, uWinB, hash2(vec2(bay, wf) + 9.0)) * (0.8 + 0.35 * smoothstep(0.8, 2.2, wy));
        vec3 c = mix(pc, uStrip, sur);
        c = mix(c, gl, win);
        avgC = mix(0.3 * uLight + 0.4 * uMid + 0.3 * uDark, uStrip, 0.35) * 0.82;
        albedo = mix(avgC, c, fine);
        float lit = step(hash2b(vec2(bay, wf) + 4.0), 0.55);
        emissive += uWarm * 0.55 * mix(0.12, win * lit * (0.6 + 0.5 * hash2(vec2(bay, wf) + 1.0)), fine) * uNight;
        shadeK *= 1.0 - 0.25 * (sur - win) * fine;
      } else {
        float ci = floor(s / 2.4), row = floor(tt / 3.1);
        vec3 pc = mix(uChar, uDark, hash2(vec2(ci, row) + 31.0)) * (0.95 + 0.08 * vnoise(vec2(s, t) * 0.8));
        float jn = max(line1(min(fract(s / 2.4), 1.0 - fract(s / 2.4)) * 2.4, 0.015, as), line1(min(fract(tt / 3.1), 1.0 - fract(tt / 3.1)) * 3.1, 0.015, at));
        pc = mix(pc, uStrip, jn * 0.8);
        float wy = tt - row * 3.1;
        float win = q > 0.5 ? bx1(s, q - 0.45, q + 0.45, as) * bx1(wy, 0.6, 2.25, at) : 0.0;
        albedo = mix(uChar, mix(pc, mix(uWinA, uWinB, 0.4), win), fine);
        emissive += uWarm * 0.5 * win * step(hash2b(vec2(q, row)), 0.6) * uNight * fine;
      }
      // coping at the parapet
      albedo = mix(albedo, uMid * 0.8, bx1(t, ${(l0-.25).toFixed(2)}, 99.0, at));
    }
  } else if (k < 2.5) {
    // ----- weathering steel: large plates, mottled rust, darker streaks
    // tall 1.2 x 3.1 m plates, running bond: every other column offset half a plate
    float pi = floor(s / 1.2), to = t + mod(pi, 2.0) * 1.55, pj = floor(to / 3.1);
    float h = hash2(vec2(pi, pj) + 17.0);
    vec3 c = mix(uCorA, uCorB, 0.35 + 0.4 * h);
    c *= 0.85 + 0.25 * vnoise(vec2(s, t) * 1.3) - 0.12 * vnoise(vec2(s * 4.0, t * 0.25));
    float fs = fract(s / 1.2) * 1.2, ft = fract(to / 3.1) * 3.1;
    float jn = max(line1(min(fs, 1.2 - fs), 0.01, as), line1(min(ft, 3.1 - ft), 0.01, at));
    albedo = mix(mix(uCorA, uCorB, 0.5), mix(c, uCorC, jn * 0.45), fine);
  } else if (k < 3.5) {
    // ----- curtain wall: blue reflective glass, black mullions every 1.5 m, slab band each floor
    float fy = fract((t - ${qe.toFixed(1)}) / 3.1) * 3.1;
    float mul = max(line1(min(fract(s / 1.5), 1.0 - fract(s / 1.5)) * 1.5, 0.035, as), line1(min(fy, 3.1 - fy), 0.08, at));
    vec3 g = mix(uGlA, uGlB, clamp(0.25 + t / 40.0 + 0.35 * vnoise(vec2(s * 0.2, t * 0.05)), 0.0, 1.0));
    float avgM = 0.08;
    albedo = mix(mix(g, uStrip, avgM), mix(g, uStrip, mul), fine);
    emissive += uWarm * 0.6 * (1.0 - mul * fine) * (0.7 + 0.3 * hash2(vec2(floor(s / 1.5), floor(fy / 3.1 + t / 3.1)))) * uNight;
  } else if (k < 4.5) {
    // ----- entrance link: near-black glass with dark mullions
    float mul = line1(min(fract(s / 1.5), 1.0 - fract(s / 1.5)) * 1.5, 0.03, as);
    vec3 g = mix(uDGl * 1.4, uGlA * 0.8, 0.3 + 0.35 * smoothstep(0.5, 4.0, t) + 0.15 * vnoise(vec2(s * 0.3, t)));
    float door = bx1(abs(s - 5.3), -1.0, 1.0, as) * bx1(t, 0.0, 2.5, at);   // double doors mid-face
    g = mix(g, uDGl * 0.5, line1(min(abs(abs(s - 5.3) - 1.0), abs(t - 2.5)), 0.05, aa) * door + line1(abs(s - 5.3), 0.03, as) * door);
    albedo = mix(g, uDGl * 0.45, mul * fine);
    albedo += uWarm * 0.06 * bx1(t, 0.1, 3.5, at) * (1.0 - mul * fine);   // lit lobby seen through clear glass
    emissive += uWarm * 0.55 * bx1(t, 0.1, 3.5, at) * (1.0 - mul * fine) * uNight;
  } else if (k < 5.5) {
    // ----- roof membrane
    albedo = vColor * (0.9 + 0.12 * vnoise(vec2(s, t) * 0.4)) * (1.0 - 0.15 * step(0.8, vnoise(vec2(s, t) * 0.13)));
  } else if (k < 6.5) {
    albedo = vColor;
  } else if (k < 7.5) {
    // ----- wood soffit slats
    albedo = vColor * (0.88 + 0.16 * hash2(vec2(floor(t / 0.15), floor(s / 3.0)))) * (1.0 - 0.3 * line1(abs(fract(t / 0.15) - 0.5) * 0.15, 0.012, at) * fine);
    emissive += vColor * 0.18 * uNight;
  } else if (k < 8.5) {
    // ----- grounds: lawn and mulch, gravel courtyard, concrete aprons and walks, herringbone brick walk
    vec2 p = vWorld.xz;
    float ap = max(max(fwidth(p.x), fwidth(p.y)), 1e-3);
    float fg = 1.0 - smoothstep(0.03, 0.15, ap);
    float mw = p.y > -592.0 ? 0.75 * smoothstep(0.3, 0.7, vnoise(p * 0.4)) + 0.25 : 0.6 * smoothstep(0.45, 0.85, vnoise(p * 0.4));   // mulched native-grass beds south of the courtyard
    vec3 c = mix(uLawn, uMulch, mw) * (0.88 + 0.18 * vnoise(p * 2.3));
    float gv = 0.0, cc = 0.0, bw = 0.0;
    ${Do("gv",ot)}
    ${Do("cc",g)}
    bw = inR(p, vec4(-866.0, -599.6, -815.0, -594.6), ap);
    c = mix(c, uGravel * (0.85 + 0.3 * vnoise(p * 6.0)), gv);
    vec3 cn = uConc * (0.94 + 0.08 * vnoise(p * 0.9));
    cn *= 1.0 - 0.18 * fg * max(line1(abs(fract(p.x / 1.5) - 0.5) * 1.5 - 0.735, 0.0, ap), line1(abs(fract(p.y / 1.5) - 0.5) * 1.5 - 0.735, 0.0, ap));
    c = mix(c, cn, cc);
    // herringbone: 0.2 x 0.1 pavers at 45 degrees
    vec2 h = vec2(p.x + p.y, p.x - p.y) * 0.7071 / 0.1;
    float blk = mod(floor(h.x / 2.0) + floor(h.y / 2.0), 2.0);
    vec2 hc = blk > 0.5 ? vec2(floor(h.x / 2.0), floor(h.y)) : vec2(floor(h.x), floor(h.y / 2.0));
    vec3 pv = uPaver * (0.78 + 0.35 * hash2(hc + 3.0));
    vec2 fh = blk > 0.5 ? vec2(fract(h.x / 2.0) * 2.0, fract(h.y)) : vec2(fract(h.x), fract(h.y / 2.0) * 2.0);
    float jt = line1(min(min(fh.x, 2.0 - fh.x), min(fh.y, 1.0 - fh.y)), 0.06, ap * 10.0);
    pv = mix(uPaver * 0.95, mix(pv, uConc * 0.8, jt * 0.6), fg);
    c = mix(c, pv, bw);
    albedo = c;
  } else if (k < 9.5) {
    albedo = vColor;
    emissive += uWarm * 1.6 * uNight;
  } else {
    albedo = vColor;
    emissive += uWarm * 1.3 * step(n.y, -0.5) * uNight + uWarm * 0.25 * uNight;
  }
}`,uniforms:{uLight:{value:h("#B4B7BC")},uMid:{value:h("#8B8F96")},uDark:{value:h("#55595F")},uChar:{value:h("#46494F")},uStrip:{value:h("#26282C")},uWinA:{value:h("#5B7F86")},uWinB:{value:h("#8FB0A8")},uCorA:{value:h("#74472F")},uCorB:{value:h("#5E3A28")},uCorC:{value:h("#3F271E")},uGlA:{value:h("#3E6F9F")},uGlB:{value:h("#5A87B3")},uDGl:{value:h("#262D33")},uBrick:{value:h("#4F4B4A")},uWarm:{value:h("#FFC27A")},uLawn:{value:h("#7D8B4A")},uMulch:{value:h("#7A6248")},uGravel:{value:h("#5F5D5A")},uConc:{value:h("#CDC6BC")},uPaver:{value:h("#A06E5C")}}})}function za(b,W){let h=document.createElement("canvas");h.width=512,h.height=512;let E=h.getContext("2d");E.fillStyle="#F2F2F0",E.fillRect(0,0,512,512),E.fillStyle="#2A2C30",E.fillRect(0,0,512,10),E.fillRect(0,118,512,10),E.fillStyle="#1E2024",E.textAlign="center",E.textBaseline="middle",E.font="bold 40px Helvetica, Arial, sans-serif",E.fillText("BUD AND VAL PETERSON",256,44,490),E.fillText("RESIDENCE HALL",256,88,490);let g=new W.CanvasTexture(h);return g.anisotropy=4,b.look.litMaterial({vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:"varying vec4 vK; uniform sampler2D uSign;",fragmentMain:"albedo = pow(texture(uSign, vK.yz).rgb, vec3(2.2)); emissive += albedo * 0.35 * vK.w * uNight;",uniforms:{uSign:{value:g}}})}var _o={};E0(_o,{build:()=>Ua,meta:()=>Ha});var Ha={key:"divine_nine",name:"Divine Nine Plaza",osmIds:[],anchor:[-255,-2],facts:["Opened 28 October 2023, at Homecoming","Nine plots, one for each National Pan-Hellenic Council organisation","Amphitheatre and stage open to everyone"]},Jt={GRAVEL:0,LAWN:1,MULCH:2,CONC:3,GRANITE:4,WOOD:5,STEEL:6,SIGN:7,LAMP:8,SHRUB:9},de=[["ALPHA PHI ALPHA","FRATERNITY, INC.","December 4, 1906"],["ZETA PHI BETA","SORORITY, INC.","January 16, 1920","GAMMA RHO CHAPTER","February 26, 2000"],["PHI BETA SIGMA","FRATERNITY, INC.","January 9, 1914","NU BETA CHAPTER","May 11, 1981"],["SIGMA GAMMA RHO","SORORITY, INC.","November 12, 1922"],["DELTA SIGMA THETA","SORORITY, INC.","January 13, 1913"],["IOTA PHI THETA","FRATERNITY, INC.","September 19, 1963"],["ALPHA KAPPA ALPHA","SORORITY, INC.","January 15, 1908","NU BETA CHAPTER","April 14, 1979"],["OMEGA PSI PHI","FRATERNITY, INC.","November 17, 1911","DELTA KAPPA CHAPTER","November 20, 1976"],["KAPPA ALPHA PSI","FRATERNITY, INC.","January 5, 1911","LAMBDA DELTA CHAPTER","February 6, 1982"]],Ho=.5,he=1.15,P0=.38,_a=`
varying vec4 vA;
uniform sampler2D uText;
uniform vec4 uLamps;
uniform vec3 uPanel, uInk;
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
`,Ga=`
int kind = int(vA.x + 0.5);
vec2 wp = vWorld.xz;
float y = vWorld.y, u = vA.y;
float ay = max(fwidth(y), 1e-4), au = max(fwidth(u), 1e-4);
float tx = texture(uText, vec2(u, clamp((y - vA.z) / ${he.toFixed(3)}, 0.0, 1.0))).r;   // uniform control flow
float pool = exp(-dot(wp - uLamps.xy, wp - uLamps.xy) / 30.0) + exp(-dot(wp - uLamps.zw, wp - uLamps.zw) / 30.0);
if (kind == 0) {                                   // crushed granite gravel: speckled grey
  float h = hash2(floor(wp * 18.0));
  albedo = vColor * (0.84 + 0.22 * vnoise(wp * 2.5)) * (0.86 + 0.28 * h);
} else if (kind == 1) {                            // lawn oval: mottled, faint mow bands
  albedo = vColor * (0.82 + 0.3 * vnoise(wp * 1.3)) * (0.95 + 0.06 * step(0.5, fract(wp.x / 1.6)));
} else if (kind == 2) {                            // pine straw and mulch
  albedo = vColor * (0.7 + 0.55 * vnoise(wp * 4.0));
} else if (kind == 3) {                            // broom-finished concrete, 1.5 m saw cuts
  albedo = vColor * (0.93 + 0.1 * vnoise(wp * 0.7));
  float ax = max(fwidth(wp.x), 1e-4);
  albedo *= 1.0 - 0.12 * max(lines(wp.x, 1.5, 0.01, ax), lines(wp.y, 1.5, 0.01, ax)) * step(0.5, n.y);
  albedo *= mix(0.9, 1.0, step(0.5, n.y));
} else if (kind == 4) {                            // split-face granite in 0.2 m courses, smooth cap
  float c = floor((y - vA.z) / 0.2);
  float blk = hash2(vec2(c, floor(u / 0.45 + 0.5 * c)));
  albedo = vColor * (0.86 + 0.12 * blk) * (0.85 + 0.3 * vnoise(vec2(u * 6.0, y * 9.0)));
  albedo *= 1.0 - 0.3 * lines(y - vA.z, 0.2, 0.008, ay) * step(abs(n.y), 0.5);
  albedo = mix(albedo, vColor * 1.06, step(0.5, n.y));
} else if (kind == 5) {                            // honey hardwood: short radial blocks with dark gaps
  albedo = vColor * (0.85 + 0.25 * vnoise(vec2(u * 9.0, y * 40.0)));
  albedo *= 1.0 - 0.55 * lines(u, 0.16, 0.012, au);
} else if (kind == 6) {                            // dark powder-coated steel / bronze
  albedo = vColor;
} else if (kind == 7) {                            // sign face: plain lettering on white
  albedo = mix(uPanel, uInk, tx);
  emissive += vec3(1.0, 0.92, 0.8) * 0.22 * uNight * (1.0 - 0.85 * tx);
} else if (kind == 8) {                            // lantern glass
  albedo = vColor * 0.6;
  emissive += vec3(1.0, 0.74, 0.42) * 1.1 * uNight;
} else {                                           // shrubs and grasses
  albedo = vColor * (0.7 + 0.5 * vnoise(wp * 2.2 + y * 3.0));
}
if (kind <= 5) emissive += vec3(1.0, 0.72, 0.42) * 0.07 * uNight * pool * albedo / max(max(albedo.r, albedo.g), 0.05);
`;function Oa(b){let E=document.createElement("canvas");E.width=256*de.length,E.height=592;let g=E.getContext("2d");g.fillStyle="#000",g.fillRect(0,0,E.width,592),g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle";let ot=(J,tt)=>`${J} ${tt}px "Helvetica Neue", Helvetica, Arial, sans-serif`,S=(J,tt,A,O,rt,L=220)=>{g.font=ot(O,rt);let dt=Math.min(1,L/g.measureText(A).width);g.setTransform(dt,0,0,1,J,tt),g.fillText(A,0,0),g.setTransform(1,0,0,1,0,0)};de.forEach(([J,tt,A,O,rt],L)=>{let dt=256*L+128;S(dt,110,J,800,58,240),S(dt,172,tt,700,34),g.fillRect(dt-70,222,140,3),S(dt,280,"Founded",400,26),S(dt,316,A,400,28),O&&(S(dt,400,O,800,28),S(dt,452,"Chartered",400,26),S(dt,488,rt,400,28))});let pt=new b.CanvasTexture(E);return pt.colorSpace=b.NoColorSpace,pt.format=b.RedFormat,pt.anisotropy=4,pt.minFilter=b.LinearMipmapLinearFilter,pt}async function Ua(b){let{THREE:W,look:h}=b,E=b.heightAt,g=b.collide,ot="divine_nine:",S=Mo(b),pt=o=>new Float32Array(o.flat()),J=Math.PI/180,tt=[-259.5,-3],A=[-240.5,-.9],O=(o,c,r)=>[o[0]+c*Math.cos(r),o[1]+c*Math.sin(r)],rt=(o,c,r,k,Z,u,F,s,d,N,P,G={})=>{S.S(d,N,G);for(let $=0;$<u;$++){let T=k+(Z-k)*$/u,_=k+(Z-k)*($+1)/u,q=[O(o,c,T),O(o,r,T),O(o,r,_),O(o,c,_)],ft=q.map((V,t)=>F(V,t===0||t===3?0:1)),p=q.map(s),C=r*T,H=r*_;S.face(q.map((V,t)=>[V[0],ft[t],V[1]]),[0,1,0],[C,C,H,H]);let R=[Math.cos((T+_)/2),0,Math.sin((T+_)/2)];for(let[V,t,e]of[[0,3,-1],[1,2,1]])S.face([[q[V][0],p[V],q[V][1]],[q[t][0],p[t],q[t][1]],[q[t][0],ft[t],q[t][1]],[q[V][0],ft[V],q[V][1]]],R.map(n=>n*e),[C,H,H,C]);for(let[V,t,e,n]of[[$===0,T,0,1],[$===u-1,_,3,2]]){if(!V)continue;let i=t===T?[Math.sin(t),0,-Math.cos(t)]:[-Math.sin(t),0,Math.cos(t)];S.face([[q[e][0],p[e],q[e][1]],[q[n][0],p[n],q[n][1]],[q[n][0],ft[n],q[n][1]],[q[e][0],ft[e],q[e][1]]],i,[0,r-c,r-c,0])}P&&g.addPolygon(pt(q),{top:Math.max(...ft),bottom:Math.min(...p)-1,id:ot+P.id,walkable:!!P.walk})}},L=o=>E(o[0],o[1])-.35,dt=8.4,st=8.2,v=de.map((o,c)=>(55+c*31.25+(c<7?-2.5:2.5))*J);S.S(Jt.MULCH,"#7A5A3A");for(let o=50;o<310;o+=10)o!==250&&o!==260&&S.drape([O(tt,dt-.3,o*J),O(tt,11.8,o*J),O(tt,11.8,(o+10)*J),O(tt,dt-.3,(o+10)*J)],.02);S.S(Jt.GRAVEL,"#A9A69F"),S.drape(ne(tt[0],tt[1],dt,40),.06);for(let o of v){let c=O(tt,st,o);S.drape(ne(c[0],c[1],1.65,14),.06)}S.drape([O(tt,dt-.5,-50*J),O(A,9,245*J),O(A,9,110*J),O(tt,dt-.5,50*J)],.06);let K=[O(tt,7.9,252*J),O(tt,15.5,254*J),O(tt,15.5,262*J),O(tt,7.9,264*J)];S.drape(K,.065),S.S(Jt.LAWN,"#6F9B3F"),S.drape(Array.from({length:32},(o,c)=>[-257.6+5.5*Math.cos(c/32*2*Math.PI),-3.6+4*Math.sin(c/32*2*Math.PI)]),.08);let ct=[];v.forEach((o,c)=>{let r=O(tt,st,o),k=E(r[0],r[1])+.06,Z=o+Math.PI,u=Z+80*J,F=Z+280*J;rt(r,1.62,1.92,u,F,10,()=>k+.56,L,Jt.GRANITE,c%2?"#C4C0B9":"#BAB6AF",{id:"wall"},{p1:k-.4}),rt(r,1.3,1.42,u+6*J,F-6*J,9,()=>k+.12,L,Jt.STEEL,"#3A3632",null);for(let d=0;d<6;d++){let N=O(r,1.33,u+8*J+(F-u-16*J)*d/5);S.rbox(N[0],N[1],.03,.03,0,k+.12,k+.36,!1)}let s=c%2?"#B87A47":"#C08250";rt(r,1.05,1.6,u+4*J,F-4*J,10,()=>k+.46,()=>k+.33,Jt.WOOD,s,{id:"seat"});for(let[d,N]of[[.6,.71],[.78,.89]])rt(r,1.53,1.6,u+4*J,F-4*J,10,()=>k+N,()=>k+d,Jt.WOOD,s,null);S.S(Jt.STEEL,"#2E2C2A");for(let d of[.08,.36,.64,.92]){let N=u+(F-u)*d,P=O(r,1.58,N);S.rbox(P[0],P[1],.025,.025,0,k+.46,k+.88,!1)}ct.push({p:O(tt,st-1.55,o+15.6*J),i:c})});for(let{p:o,i:c}of ct){let r=E(o[0],o[1])+.06,k=[tt[0]-o[0],tt[1]-o[1]],Z=Math.hypot(k[0],k[1]);k[0]/=Z,k[1]/=Z;let u=[-k[1],k[0]],F=Math.atan2(k[0],k[1]);S.S(Jt.STEEL,"#4A3A2F");let s=(T,_,q,ft)=>S.rbox(o[0]+u[0]*T,o[1]+u[1]*T,ft,.04,F,_,q);for(let T of[-1,1])s(T*.2875,r+.3,r+1.6,.0375);s(0,r+.3,r+P0,.25),s(0,r+P0+he,r+1.6,.25),S.S(Jt.STEEL,"#8C8478"),S.rbox(o[0],o[1],.25,.03,F,r+P0,r+P0+he,!1),S.S(Jt.STEEL,"#4A3A2F");for(let T of[-.27,.27])S.rbox(o[0]+u[0]*T,o[1]+u[1]*T,.035,.035,F,r-.3,r+.3);S.S(Jt.SIGN,"#F3F1EC",{p1:r+P0});let d=T=>[o[0]+u[0]*T*Ho/2+k[0]*.046,o[1]+u[1]*T*Ho/2+k[1]*.046],N=d(-1),P=d(1),G=c/de.length,$=(c+1)/de.length;S.face([[N[0],r+P0,N[1]],[P[0],r+P0,P[1]],[P[0],r+P0+he,P[1]],[N[0],r+P0+he,N[1]]],[k[0],0,k[1]],[$,G,G,$]),g.addBox(o[0],o[1],.33,.06,F,{top:r+1.6,bottom:r-1,id:ot+"sign",walkable:!1})}let Nt=o=>{let c=Math.sin(o*127.1)*43758.5453;return c-Math.floor(c)},kt=(o,c,r)=>{let k=E(o[0],o[1]),Z=[0,1,2,3,4,5,6].map(u=>[o[0]+1*c*Math.cos(r+u*2*Math.PI/7),k+.45*c,o[1]+1*c*Math.sin(r+u*2*Math.PI/7)]);for(let u=0;u<7;u++)for(let F of[[o[0],k+.95*c,o[1]],[o[0],k-.1,o[1]]]){let s=Z[u],d=Z[(u+1)%7],N=s.map((_,q)=>_-F[q]),P=d.map((_,q)=>_-F[q]),G=[N[1]*P[2]-N[2]*P[1],N[2]*P[0]-N[0]*P[2],N[0]*P[1]-N[1]*P[0]],$=[o[0],k+.5*c,o[1]],T=Math.hypot(...G)*Math.sign(G.reduce((_,q,ft)=>_+q*((F[ft]+s[ft]+d[ft])/3-$[ft]),0));S.face([F,s,d],G.map(_=>_/T))}};S.S(Jt.SHRUB,"#5E7F3A"),v.forEach((o,c)=>{for(let[r,k]of[[0,10.7],[15.6,10],[-15.6,10.4]])r<0&&c||r>0&&c===6||kt(O(tt,k,o+r*J),.7+.35*Nt(c*3+r),Nt(c+r*.1)*3)}),S.S(Jt.CONC,"#D0CCC4"),S.drape([...Array.from({length:19},(o,c)=>O(A,6,(90+10*c)*J)),...Array.from({length:17},(o,c)=>{let r=(-80+10*c)*J;return[A[0]+4*Math.cos(r),A[1]+6*Math.sin(r)]})],.1);let nt=110*J,it=245*J,l=14,vt=o=>{let c=Math.atan2(o[1]-A[1],o[0]-A[0]),r=O(A,6,c);return E(r[0],r[1])+.1},mt=o=>{let c=Math.atan2(o[1]-A[1],o[0]-A[0]),r=O(A,9.6,c),k=O(A,9.2,c);return Math.min(Math.max(E(r[0],r[1])+.07,vt(o)+.6),E(k[0],k[1])+.35)},X=o=>(vt(o)+mt(o))/2;rt(A,6,7.5,nt,it,l,X,L,Jt.CONC,"#C9C5BD",{id:"step",walk:!0}),rt(A,7.5,9,nt,it,l,mt,L,Jt.CONC,"#C3BFB7",{id:"step",walk:!0}),rt(A,6.9,7.45,nt+3*J,it-3*J,l,o=>X(o)+.05,o=>X(o)-.01,Jt.WOOD,"#B87A47",null),rt(A,8.4,8.95,nt+3*J,it-3*J,l,o=>mt(o)+.05,o=>mt(o)-.01,Jt.WOOD,"#B87A47",null),S.S(Jt.GRAVEL,"#A9A69F");for(let o=0;o<l;o++){let c=nt+(it-nt)*o/l,r=nt+(it-nt)*(o+1)/l,k=[O(A,9,c),O(A,10.6,c),O(A,10.6,r),O(A,9,r)],Z=k.map((u,F)=>F===0||F===3?mt(u):Math.max(E(u[0],u[1])+.07,vt(u)+.3));S.face(k.map((u,F)=>[u[0],Z[F],u[1]]),[0,1,0])}S.S(Jt.SHRUB,"#6E8F3E");for(let o of[nt-6*J,it+6*J])for(let c of[6.8,7.8,8.8])kt(O(A,c,o),.6,c+o);let gt=[-242.5,-.9];rt(gt,5.75,6,-45*J,45*J,8,o=>E(o[0],o[1])+.36,L,Jt.STEEL,"#2E2C2A",null),rt(gt,5.6,6.1,-45*J,45*J,8,o=>E(o[0],o[1])+.46,o=>E(o[0],o[1])+.36,Jt.WOOD,"#B87A47",{id:"seat"}),S.S(Jt.STEEL,"#C9A86A"),[150,165,180,195,210].forEach(o=>{let c=O(A,3.6,o*J),r=E(c[0],c[1])+.1,k=[tt[0]-c[0],tt[1]-c[1]],Z=Math.hypot(...k),u=k[0]/Z,F=k[1]/Z,s=Math.atan2(u,F);S.rbox(c[0],c[1],.34,.32,s,r+.28,r+.36);for(let N of[-1,1])S.rbox(c[0]-F*.36*N,c[1]+u*.36*N,.04,.4,s,r,r+.62);let d=[c[0]-u*.42,c[1]-F*.42];S.rbox(d[0],d[1],.34,.05,s,r+.3,r+.66),S.rbox(d[0]-u*.1,d[1]-F*.1,.32,.05,s,r+.66,r+1),g.addBox(c[0],c[1],.4,.45,s,{top:r+1,bottom:r-.5,id:ot+"chair",walkable:!1})});let Et=[[-249,-12],[-271.5,1.5]];for(let[o,c]of Et){let r=E(o,c)+.04;S.S(Jt.STEEL,"#1E2022"),S.box(o-.16,c-.16,o+.16,c+.16,r-.3,r+.5),S.box(o-.07,c-.07,o+.07,c+.07,r+.5,r+3.6,!1),S.box(o-.24,c-.24,o+.24,c+.24,r+4.15,r+4.3),S.S(Jt.LAMP,"#FFF2D8"),S.box(o-.18,c-.18,o+.18,c+.18,r+3.6,r+4.15,!1),g.addCircle(o,c,.16,{top:r+4.3,bottom:r-1,id:ot+"lamp",walkable:!1},6)}let xt=h.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aA; varying vec4 vA;",vertexMain:"vA = aA;",fragmentPars:_a,fragmentMain:Ga,uniforms:{uText:{value:Oa(W)},uLamps:{value:new W.Vector4(Et[0][0],Et[0][1],Et[1][0],Et[1][1])},uPanel:{value:h.linV("#F3F1EC")},uInk:{value:h.linV("#3C3C3C")}}}),Q=new W.Group;Q.name="divine_nine";let f=S.mesh(xt);return Q.add(f),b.castShadow(f),b.treeless.push(pt(ne(tt[0],tt[1],12.2,32)),pt(ne(A[0],A[1],10.8,28)),pt(K)),Q}var qo={};E0(qo,{build:()=>Va,meta:()=>Ka});var Q0=Math.PI/180,ao=4.3*Q0,Xe=30*Q0,Qe=84,to=2070,jt=(b,W,h,E)=>[b,h,W,h,W,E,b,E];function Se(b,W,h,E,g,ot=4){let S=[[W,h],[W,E],[b,E],[b,h]],pt=[-1,-1,1,1],J=[1,-1,-1,1],tt=[];for(let A=0;A<4;A++){let O=Array.isArray(g)?g[A]:g,rt=S[A][0]+pt[A]*O,L=S[A][1]+J[A]*O,dt=O>0?ot:0;for(let st=0;st<=dt;st++){let v=(A+st/Math.max(dt,1))*Math.PI/2;if(tt.push(rt+O*Math.sin(v),L-O*Math.cos(v)),!dt)break}}return tt}var C0=(b,W,h,E)=>{let g=Math.cos(E),ot=Math.sin(E),S=[];for(let pt=0;pt<b.length;pt+=2)S.push(W+b[pt]*g-b[pt+1]*ot,h+b[pt]*ot+b[pt+1]*g);return S};function Uo(b,W,h){let E=b/2,g=W/2;return[-E+h,-g,E-h,-g,E-h,-g+h,E,-g+h,E,g-h,E-h,g-h,E-h,g,-E+h,g,-E+h,g-h,-E,g-h,-E,-g+h,-E+h,-g+h]}var Ye=Se(-1124,-1040,-917,-897,[7,3,0,3]),eo=[-1125,-918,-1038,-918,-1038,-862,-1125,-862],Ko=C0(Uo(31,36.6,2.6),1420,-1036.5,ao),$o=C0(Uo(37.3,37.3,2.8),1417,-955,ao),oo=jt(-367,-279,1774,1796),r0=C0(jt(-25,25,-24,24),Qe,to,Xe),Vo=(b,W)=>[...b.flatMap(h=>[h,-W]),...[...b].reverse().flatMap(h=>[h,W])],ke=C0(Vo([-47,-10,-4,47],10),1127.5,1695,.96*Q0),q0=C0(Vo([-21,-13,-5,5,13,21],14.5),620.4,1843.2,50*Q0),Ka={key:"new_towers",name:"New Midtown towers",osmIds:["w1436985550","w1436985551"],anchor:[1419,-996],keepNames:!0,facts:["Skyline built 2024-2026","The Juniper 122 m and The Reserve 116 m (2024)","Signia by Hilton, 131 m, 976 rooms (2024)","Stella at Star Metals (2025), Cosm dome (2026)"],names:[{name:"Stella at Star Metals",sub:"22-storey apartments, 2025",ring:eo},{name:"The Juniper",sub:"36 floors, 122 m, 2024",ring:Ko},{name:"The Reserve at Juniper",sub:"33 floors, 116 m, 2024",ring:$o},{name:"Signia by Hilton Atlanta",sub:"GWCC hotel, 131 m, 2024",ring:oo},{name:"Cosm Atlanta",sub:"Shared Reality dome, 2026",ring:jt(4,52,2073,2135)},{name:"The Legacy at Centennial",sub:"Apartments, 109 m, 2025",ring:q0}]},Qt=0,je=1,Ee=2,Go=3,Be=4,Pe=5,Oo=6,w0=7,Je=8,Ze=9,$a=10;async function Va(b){let{THREE:W,look:h}=b,E=[],g=[],ot=[],S=[],pt=[],J=0,tt=[1,1,1],A=Qt,O=0,rt=0,L=(p,C,H=O)=>{A=p,O=H,tt=[1,3,5].map(R=>parseInt(C.slice(R,R+2),16)/255)},dt=(p,C,H,R,V,t,e,n)=>(E.push(p,C,H),g.push(R,V,t),ot.push(...tt),S.push(e,n,A,O),J++);function st(p,C,H,R,V,t,e=0){let n=H-p,i=R-C,w=Math.hypot(n,i);if(w<.01)return e;let x=i/w,B=-n/w,M=dt(p,V,C,x,0,B,e,V-rt),I=dt(H,V,R,x,0,B,e+w,V-rt),z=dt(H,t,R,x,0,B,e+w,t-rt),D=dt(p,t,C,x,0,B,e,t-rt);return pt.push(M,z,I,M,D,z),e+w}function v(p,C,H,R=!1,V=null){let t=p.length/2,e=0;for(let n=0;n<t;n++){let i=(n+1)%t;V&&V(n,p),e=R?st(p[i*2],p[i*2+1],p[n*2],p[n*2+1],C,H,e):st(p[n*2],p[n*2+1],p[i*2],p[i*2+1],C,H,e)}}function K(p,C,H=!0){let R=[];for(let e=0;e<p.length;e+=2)R.push(new W.Vector2(p[e],p[e+1]));let V=J,t=H?1:-1;for(let e of R)dt(e.x,C,e.y,0,t,0,e.x,e.y);for(let e of W.ShapeUtils.triangulateShape(R,[]))ct(V+e[0],V+e[1],V+e[2],H)}function ct(p,C,H,R){let V=E[C*3]-E[p*3],t=E[C*3+2]-E[p*3+2],e=E[H*3]-E[p*3],n=E[H*3+2]-E[p*3+2];t*e-V*n>0===R?pt.push(p,C,H):pt.push(p,H,C)}function Nt(p,C,H,R){let V=p.length/2;for(let t=0;t<V;t++){let e=(t+1)%V,n=J;for(let[i,w]of[[p,t],[p,e],[C,e],[C,t]])dt(i[w*2],H,i[w*2+1],0,R?1:-1,0,i[w*2],i[w*2+1]);ct(n,n+1,n+2,R),ct(n,n+2,n+3,R)}}let kt=(p,C,H,R=!0)=>{v(p,C,H),R&&K(p,H)};function nt(p,C){let H=p.length/2,R=[];for(let V=0;V<H;V++){let t=(V+H-1)%H,e=(V+1)%H,n=p[V*2]-p[t*2],i=p[V*2+1]-p[t*2+1],w=p[e*2]-p[V*2],x=p[e*2+1]-p[V*2+1],B=Math.hypot(n,i)||1,M=Math.hypot(w,x)||1;n/=B,i/=B,w/=M,x/=M;let I=i+x,z=-n-w,D=Math.hypot(I,z)||1,at=I/D*i+z/D*-n;I/=D,z/=D;let ht=C/Math.max(.35,at);R.push(p[V*2]+I*ht,p[V*2+1]+z*ht)}return R}let it=p=>{let C=b.terrain.ringStats(new Float32Array(p));return rt=C.median,C.min-2.5},l=p=>rt+p,vt=b.collide,mt=(p,C,H,R)=>vt.addPolygon(new Float32Array(p),{top:C,bottom:H,id:`new_towers:${R}`}),X=p=>b.treeless&&b.treeless.push(new Float32Array(p));{let p=it(eo),C=70,H=71.6,R=16.2;v(Ye,p,l(R),!1,w=>L(Be,"#4E4038",.11+w*.07)),v(Ye,l(R),l(C-6.4),!1,()=>L(je,"#C9783F",.31));let V=Se(-1110,-1040,-917,-897,[7,3,0,0]);v(V,l(C-6.4),l(C),!1,()=>L(je,"#C9783F",.31));let t=jt(-1124,-1110,-916,-898);L(Pe,"#2E4650",.53),v(t,l(C-6.4),l(C-.5)),L(Qt,"#5A4535"),kt(jt(-1124.3,-1109.9,-917.2,-896.8),l(C-.5),l(H)),K(jt(-1124,-1110,-917,-897),l(C-6.4),!1),L(Qt,"#5A4535"),v(nt(V,.12),l(C-1),l(H)),L(w0,"#8E8A82"),K(V,l(H-.9)),L(Qt,"#5A4535"),kt(jt(-1092,-1066,-912,-902),l(H-.9),l(74)),L(Qt,"#4A3B30"),kt(jt(-1060,-1050,-911,-903),l(H-.9),l(73.2));let e=[[-865,22.6],[-870,35.4],[-876,48.2],[-884,60.8]],n=p;e.forEach(([w,x],B)=>{let M=Se(-1125,-1099,-897.2,w,[0,7,7,0]);L(B===0?Be:je,B===0?"#4E4038":"#C9783F",.6+B*.07),v(M,n,l(x)),L(Je,"#6F8F3E",B*.13),K(M,l(x)),n=l(x)});let i=jt(-1099,-1042,-897.2,-872);v(i,p,l(R-.8),!1,()=>L(Be,"#4E4038",.83)),L(w0,"#C9C1B2",.2),K(i,l(R-.8)),L(Ze,"#3F8FA0",.5),kt(jt(-1080,-1060,-890,-880),l(R-.8),l(R-.7)),L(Je,"#5E7F3A",.7),kt(jt(-1097,-1084,-893,-874),l(R-.8),l(R+.4)),L(Qt,"#9A5434"),v(i,l(R-.8),l(R+.3)),mt(Ye,l(H),p,"stella-slab"),mt(jt(-1125,-1099,-897.2,-865),l(22.6),p,"stella-wing"),mt(i,l(R-.8),p,"stella-podium"),X(eo)}{let p=b.world.buildings.find(V=>V.id==="w1300600863"),C=p?p.top:36.2,H=[[[1406.1,-1056.5,1437.3,-1054.2,1408],[1437.3,-1054.2,1431.2,-972.9,0,-1018]],[[1434.2,-934.7,1397.1,-937.5,1404],[1437,-972.4,1434.2,-934.7,0]]],R=[[Ko,121.9,.17,"juniper-n",[[0,-2,15,10,5.2],[-4,6,9,7,2.8]]],[$o,115.8,.59,"juniper-s",[[2,1,16,12,5]]]];for(let[V,[t,e,n,i,w]]of R.entries()){it(t),p||(rt=4.68);for(let[I,z,D,at,ht,lt]of H[V]){let yt=I,Pt=z,St=D,$t=at,Vt=o0=>[I+(D-I)*o0,z+(at-z)*o0];if(ht){let o0=(ht-I)/(D-I);I<D?[yt,Pt]=Vt(o0):[St,$t]=Vt(o0)}lt&&([St,$t]=Vt((lt-z)/(at-z)));let Ot=Math.hypot(St-yt,$t-Pt),Kt=($t-Pt)/Ot*.15,i0=-(St-yt)/Ot*.15;L(Be,"#5E4636",n),st(yt+Kt,Pt+i0,St+Kt,$t+i0,rt-1,C-.4),L(Qt,"#6E4532"),st(yt+Kt*1.6,Pt+i0*1.6,St+Kt*1.6,$t+i0*1.6,C-1,C+.3)}let x=nt(t,.12);L(Ee,"#74483A",n),v(x,C-.4,l(e)),L(Qt,"#6E4532"),v(nt(x,.15),l(e-1.3),l(e+1.1)),L(Qt,"#5E3A2B"),v(x,l(e-.1),l(e+1.1),!0),L(w0,"#8F8E88",n),K(x,l(e-.1));let B=0,M=0;for(let I=0;I<t.length;I+=2)B+=t[I],M+=t[I+1];B/=t.length/2,M/=t.length/2,L(Qt,"#8C7058");for(let[I,z,D,at,ht]of w)kt(C0(jt(I-D/2,I+D/2,z-at/2,z+at/2),B,M,ao),l(e-.1),l(e+ht));mt(x,l(e),C,i)}}let gt=[pt.length];{let p=it([-367,1697,-248,1697,-248,1822,-367,1822]),C=131,H=138,R=20.5,V=-367,t=-279,e=1774,n=1796,i=-350,w=-300,x=.5,B=C-8.5;L(Go,"#2F4C6C",.21);let M=st(V,e,i,e,p,l(H));st(i,e,w,e,l(B),l(H),M),st(i,e,w,e,p,l(R),M),st(w,e,t,e,p,l(H),M+(w-i)),st(t,e,t,n,p,l(H),0),M=st(t,n,w,n,p,l(H)),st(w,n,i,n,l(B),l(H),M),st(w,n,i,n,p,l(R),M),st(i,n,V,n,p,l(H),M+(w-i)),st(V,n,V,e,p,l(H),0),L(Go,"#2A4565",.47),st(i,e+x,w,e+x,l(R),l(B),0),st(w,n-x,i,n-x,l(R),l(B),0),L(Qt,"#9FB4C6");for(let[yt,Pt]of[[i,e],[w,n]]){let St=yt===i?1:-1;st(yt,Pt+St*x,yt,Pt,l(R),l(B)),st(yt===i?w:i,Pt,yt===i?w:i,Pt+St*x,l(R),l(B))}K([i,e,w,e,w,e+x,i,e+x],l(B),!1),K([i,n-x,w,n-x,w,n,i,n],l(B),!1);let I=jt(V+.4,t-.4,e+.4,n-.4);L($a,"#5F7F9C",.3),v(I,l(C),l(H),!0),L(Qt,"#C9D2D8"),K([V,e,t,e,t,e+.4,V,e+.4],l(H)),K([V,n-.4,t,n-.4,t,n,V,n],l(H)),K([V,e+.4,V+.4,e+.4,V+.4,n-.4,V,n-.4],l(H)),K([t-.4,e+.4,t,e+.4,t,n-.4,t-.4,n-.4],l(H)),L(w0,"#8F8E88"),K(I,l(C)),L(Qt,"#B8BEC2"),kt(jt(-350,-300,1779,1791),l(C),l(C+4.5));let z=jt(-341,-248,1697,1774),D=jt(-367,-341,1697,1774),at=jt(-248,-204,1743,1771),ht=jt(-334,-269,1796,1822);L(Pe,"#7F9DB0",.13),v(z,p,l(R)),v(D,p,l(R-4)),L(Pe,"#7F9DB0",.71),v(at,p,l(12)),v(ht,p,l(R-4)),L(Qt,"#E1E4E5"),v(nt(z,.15),l(R-.9),l(R+.6)),v(nt(D,.15),l(R-4.9),l(R-3.4)),v(nt(ht,.15),l(R-4.9),l(R-3.4)),v(nt(at,.15),l(11.1),l(12.4)),L(w0,"#C8CBCC",.4),K(z,l(R+.3)),K(D,l(R-3.6)),K(at,l(12.1)),L(w0,"#D5D7D6",.8),K(ht,l(R-3.6)),L(Ze,"#4C9FC0",.5),kt(jt(-326,-306,1803,1812),l(R-3.6),l(R-3.5)),L(Qt,"#E1E4E5");let lt=jt(-334,-282,1797,1806);kt(lt,l(R+2.6),l(R+3.2),!1),K(lt,l(R+3.2)),K(lt,l(R+2.6),!1);for(let yt of[-332,-308,-284])kt(jt(yt-.3,yt+.3,1805.2,1805.8),l(R-3.6),l(R+2.6),!1);L(Je,"#5E7F3A",.3),st(-367.2,1697,-367.2,1724,p,l(9)),mt(oo,l(H),p,"signia-tower"),mt(z,l(R+.3),p,"signia-podium"),mt(D,l(R-3.6),p,"signia-spa"),mt(ht,l(R-3.6),p,"signia-pool"),mt(at,l(12.1),p,"signia-link");for(let yt of[oo,z,D,ht,at])X(nt(yt,3));X(jt(-400,-190,1680,1840))}let Et=null;{let p=it(r0),C=14,H=25,R=C0(jt(-16,16,-12,19),Qe,to,Xe),V=C0(Se(-30,30,-29,27,[10,6,6,10],5),Qe,to,Xe),t=nt(r0,14),e=Math.max(.12,b.terrain.ringStats(new Float32Array(t)).max-rt+.12);L(Qt,"#9A968C"),v(t,p,l(e)),L(w0,"#9C5B45",.15),K(t,l(e)),L(Pe,"#2A3640",.37),v(r0,p,l(5.2)),L(Oo,"#3A3E43",.2),v(r0,l(5.2),l(C)),L(w0,"#B9B5AC",.6),K(r0,l(C));let n=V;L(Qt,"#B98556"),K(n,l(C+.2),!1),L(Qt,"#3A3F45"),v(n,l(C+.2),l(C+1)),L(Ze,"#C2342C",.9),v(nt(n,.06),l(C+.3),l(C+.5));for(let B of[1.6,3.4])Nt(nt(n,-B),nt(n,-B-.22),l(C+.17),!1);L(w0,"#4E5965",.9);{let B=[],M=[];for(let D=0;D<n.length;D+=2)B.push(new W.Vector2(n[D],n[D+1]));for(let D=0;D<R.length;D+=2)M.push(new W.Vector2(R[D],R[D+1]));M.reverse();let I=J,z=l(C+1);for(let D of[...B,...M])dt(D.x,z,D.y,0,1,0,D.x,D.y);for(let D of W.ShapeUtils.triangulateShape(B,[M]))ct(I+D[0],I+D[1],I+D[2],!0)}L(Oo,"#4E5965",.55),v(R,l(C+1),l(H)),L(Qt,"#3A3F45"),v(nt(R,.12),l(H-.8),l(H+.4)),L(w0,"#DCDCD6",.95),K(R,l(H+.2));let i=0,w=1;for(let B=0;B<4;B++){let M=(B+1)%4,I=r0[M*2]-r0[B*2],z=r0[M*2+1]-r0[B*2+1],D=-I/Math.hypot(I,z);D<w&&(w=D,i=B)}let x=(i+1)%4;Et={ax:r0[i*2],az:r0[i*2+1],bx:r0[x*2],bz:r0[x*2+1],y:l(9.6)},mt(r0,l(C),p,"cosm-low"),mt(t,l(e),p-1,"cosm-deck"),mt(R,l(H+.2),l(C),"cosm-dome"),X(nt(r0,14))}gt.push(pt.length);{let p=b.world.buildings.find(R=>R.id==="w270470181"),C=it(ke),H=p?p.top-.4:C;p&&(rt=p.pad),v(ke,H,l(99),!1,R=>L(Ee,R===1||R===5?"#4A515A":"#D6DCDC",.35)),L(w0,"#C9CBCA",.3),K(ke,l(98.4)),L(Qt,"#B9BEBE"),kt(C0(jt(-22,-12,-5,5),1127.5,1695,.96*Q0),l(98.4),l(103)),mt(ke,l(99),H,"ascent")}{let p=it(q0);v(q0,p,l(24),!1,()=>L(Ee,"#8A6558",.77)),v(q0,l(24),l(109),!1,C=>L(Ee,[1,3,7,9].includes(C)?"#94746A":"#E6E4DE",.83)),L(w0,"#C9C7C0",.6),K(q0,l(108.4)),L(Qt,"#CFCDC7"),kt(C0(jt(-9,9,-6,6),620.4,1843.2,50*Q0),l(108.4),l(113)),mt(q0,l(109),p,"legacy"),X(nt(q0,3))}let xt=new W.BufferGeometry;xt.setAttribute("position",new W.Float32BufferAttribute(E,3)),xt.setAttribute("normal",new W.Float32BufferAttribute(g,3)),xt.setAttribute("color",new W.Float32BufferAttribute(ot,3)),xt.setAttribute("aW",new W.Float32BufferAttribute(S,4));let[Q,f]=gt,o=p=>{let C=new Map,H=p.map(V=>{let t=C.get(V);return t===void 0&&C.set(V,t=C.size),t}),R=new W.BufferGeometry;for(let[V,t]of Object.entries(xt.attributes)){let e=t.itemSize,n=new Float32Array(C.size*e);for(let[i,w]of C)for(let x=0;x<e;x++)n[w*e+x]=t.array[i*e+x];R.setAttribute(V,new W.BufferAttribute(n,e))}return R.setIndex(H),R.computeBoundingSphere(),R},c=qa(b),r=new W.Mesh(o(pt.slice(0,Q).concat(pt.slice(f))),c),k=new W.Mesh(o(pt.slice(Q,f)),c),Z=new W.Group;Z.name="landmark:signia_cosm",k.name="new_towers:downtown",k.matrixAutoUpdate=!1,Z.add(k),b.castShadow(k),r.name="new_towers",r.matrixAutoUpdate=!1;let u=new W.Group;u.add(r),b.castShadow(r);let F=document.createElement("canvas");F.width=1024,F.height=512;let s=F.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,1024,512),s.fillStyle="#fff",s.textBaseline="alphabetic",s.font='italic bold 168px Georgia, "Times New Roman", serif',s.fillText("Signia",200,150),s.font='italic bold 62px Georgia, "Times New Roman", serif',s.fillText("by",410,236),s.font='bold 112px Georgia, "Times New Roman", serif',s.fillText("Hilton",500,246),s.font="bold 190px Helvetica, Arial, sans-serif",s.fillText("Cosm",270,450);let d=new W.CanvasTexture(F);d.colorSpace=W.NoColorSpace,d.anisotropy=4;let N=[],P=[],G=[],$=[],T=0;function _(p,C,H,R,V,t,e,n,i,w,x){let B=H-p,M=R-C,I=Math.hypot(B,M),z=M/I,D=-B/I,at=.25,ht=[1,3,5].map(yt=>parseInt(x.slice(yt,yt+2),16)/255),lt=(yt,Pt)=>[p+B*yt+z*at,Pt,C+M*yt+D*at];for(let[yt,Pt]of[[lt(V,e),[0,i]],[lt(t,e),[1,i]],[lt(t,n),[1,w]],[lt(V,n),[0,w]]])N.push(...yt),P.push(...ht),G.push(...Pt);$.push(T,T+1,T+2,T,T+2,T+3),T+=4}{it([-367,1697,-248,1697,-248,1822,-367,1822]);let p=-309,C=30,H=(-279-p)/88;_(-279,1796,-367,1796,H+C/2/88,H-C/2/88,l(122.5),l(137.5),.5,1,"#E9EBEA")}if(Et){let p=Et,C=Math.hypot(p.bx-p.ax,p.bz-p.az),H=13;_(p.ax,p.az,p.bx,p.bz,.5+H/2/C,.5-H/2/C,p.y,p.y+3.25,0,.5,"#D2352C")}let q=new W.BufferGeometry;q.setAttribute("position",new W.Float32BufferAttribute(N,3)),q.setAttribute("color",new W.Float32BufferAttribute(P,3)),q.setAttribute("aT",new W.Float32BufferAttribute(G,2)),q.setAttribute("normal",new W.Float32BufferAttribute(new Float32Array(N.length),3)),q.setIndex($);{let p=q.attributes.normal;for(let C=0;C<T;C+=4){let H=q.attributes.position,R=H.getX(C),V=H.getZ(C),t=H.getX(C+1),e=H.getZ(C+1),n=Math.hypot(t-R,e-V)||1;for(let i=0;i<4;i++)p.setXYZ(C+i,(e-V)/n,0,-(t-R)/n)}}q.computeBoundingSphere();let ft=new W.Mesh(q,h.litMaterial({vertexColors:!0,vertexPars:"attribute vec2 aT; varying vec2 vT;",vertexMain:"vT = aT; vColor = pow(vColor, vec3(2.2));",fragmentPars:"uniform sampler2D uSign; varying vec2 vT;",fragmentMain:`
float a = texture(uSign, vT).r;
if (a < 0.45) discard;
emissive += vColor * 0.95 * uNight;`,uniforms:{uSign:{value:d}},side:W.DoubleSide}));return ft.name="new_towers:signs",ft.matrixAutoUpdate=!1,Z.add(ft),b.scene.add(Z),b.landmarks.set("signia_cosm",{meta:{key:"signia_cosm",far:!0,keepNames:!0},group:Z,update:null,colliders:["tower","podium","spa","pool","link"].map(p=>`new_towers:signia-${p}`).concat(["low","deck","dome"].map(p=>`new_towers:cosm-${p}`))}),u}function qa(b){return b.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aW; varying vec4 vW;",vertexMain:"vW = aW; vColor = pow(vColor, vec3(2.2));",fragmentPars:`
varying vec4 vW;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
vec3 sky(float v) { return mix(uHorizon, uSkyMid, clamp(v / 160.0, 0.0, 1.0)); }`,fragmentMain:`
float u = vW.x, v = vW.y, seed = vW.w;
int k = int(vW.z + 0.5);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
float winM = 0.0, avgW = 0.0, litShare = 0.45, glow = 1.0;
vec2 cell = vec2(0.0);
vec3 wallC = vColor;
if (k == 1 || k == 2) {
  // ---- Stella (copper frames, deep bays) / Juniper (brown panel, teal window pairs)
  bool st = k == 1;
  float bw = st ? 3.1 : 3.25, fh = st ? 3.2 : 3.15;
  float bi = floor(u / bw), fi = floor(v / fh);
  float fx = u - bi * bw, fy = v - fi * fh;
  cell = vec2(bi + floor(seed * 211.0), fi);
  float h = hash2(cell);
  vec3 glass = st ? vec3(0.045, 0.10, 0.10) : vec3(0.04, 0.15, 0.145);
  glass = glass * (0.8 + 0.45 * h) + sky(v) * 0.12 * (0.6 + 0.6 * fy / fh);
  float fr = 0.42;
  float win = inside(fx, fr, bw - fr, au) * inside(fy, st ? 0.42 : 0.85, fh - (st ? 0.3 : 0.35), av);
  float mid = thin(abs(fx - 0.5 * bw), st ? 0.05 : 0.04, au);
  float colH = hash2(vec2(bi + floor(seed * 211.0), 3.0));
  if (!st && colH < 0.08) win *= 0.0;                              // a few solid panel columns
  float bal = (!st && colH > 0.93 && hash2(cell + 9.0) < 0.5) ? 1.0 : 0.0;   // balcony columns (dark recess, rail)
  vec3 frame = wallC * (0.9 + 0.12 * vnoise(vec2(u * 0.4, v * 0.3) + seed * 50.0));
  // inner shadow along the top and left of the bay: the frame is deep
  float sh = st ? 1.0 - 0.45 * inside(fy, fh - 0.3 - 0.35, fh, av) - 0.25 * inside(fx, 0.0, fr + 0.3, au) : 1.0;
  vec3 c = mix(frame, mix(glass, vec3(0.02), bal * 0.35) * sh, win * (1.0 - mid));
  float fine = smoothstep(1.4, 4.0, min(bw / au, fh / av));
  avgW = st ? 0.55 : 0.36;
  albedo = mix(mix(frame, glass, avgW), c, fine);
  winM = win * (1.0 - mid);
  litShare = st ? 0.5 : 0.45;
} else if (k == 3 || k == 10) {
  // ---- Signia: reflective blue glass, silver pinstripes every 1.5 m, faint floor lines; crown band near the top
  float fh = 3.4, bw = 1.5;
  float bi = floor(u / bw), fi = floor(v / fh), fy = v - fi * fh;
  cell = vec2(floor(u / 4.5) + floor(seed * 97.0), fi);
  float refl = 0.7 + 0.45 * vnoise(vec2(u * 0.08 + seed * 30.0, v * 0.015)) + 0.15 * hash2(vec2(bi, floor(v / 40.0)));
  vec3 glass = wallC * refl * mix(0.8, 1.15, clamp(v / 140.0, 0.0, 1.0)) + sky(v) * 0.035;
  float crown = k == 10 ? 1.0 : inside(v, 122.6, 1e5, av);
  glass = mix(glass, wallC * 1.08 + sky(v) * 0.2, crown * 0.6);
  float pin = thin(abs(fract(u / bw + 0.5) - 0.5) * bw, 0.05, au);
  float fl = thin(abs(fy - 0.1), 0.05, av) * 0.18;
  float cl = thin(abs(v - 122.6), 0.14, av) * 0.7;
  vec3 fin = vec3(0.62, 0.66, 0.70);
  albedo = mix(glass, fin, max(max(pin, fl), cl));
  float fine = smoothstep(1.0, 3.5, bw / au);
  albedo = mix(mix(glass, fin, 0.08), albedo, fine);
  float room = inside(fy, 0.45, 3.05, av) * inside(fract(u / 4.5) * 4.5, 0.2, 4.3, au);
  winM = room * (1.0 - pin) * (1.0 - crown) * step(21.0, v);
  avgW = 0.75 * (1.0 - crown) * step(21.0, v);
  litShare = 0.34; glow = 0.6;
} else if (k == 4) {
  // ---- louvred parking screen: dark vertical blades, a lighter slab edge each 3.2 m
  float fy = fract(v / 3.2) * 3.2;
  float blade = 0.82 + 0.25 * smoothstep(0.3, 0.7, abs(fract(u / 0.32) - 0.5) * 2.0) * min(1.0, 0.03 / au);
  albedo = wallC * blade;
  albedo = mix(albedo, wallC * 1.6, thin(abs(fy - 0.15), 0.18, av));
  emissive += vec3(1.0, 0.8, 0.5) * 0.03 * uNight;
} else if (k == 5) {
  // ---- storefront / podium glass: mullions every 1.6 m, floor slabs every 4.5 m, warm at night
  float fh = 4.5, fy = fract(v / fh) * fh;
  float mull = thin(abs(fract(u / 1.6 + 0.5) - 0.5) * 1.6, 0.05, au);
  float slab = inside(fy, -0.1, 0.55, av);
  cell = vec2(floor(u / 6.4) + floor(seed * 77.0), floor(v / fh));
  vec3 glass = wallC * (0.8 + 0.3 * hash2(cell)) + sky(v) * 0.1;
  albedo = mix(glass, vec3(0.75, 0.77, 0.78) * 0.7, max(mull, slab));
  winM = (1.0 - mull) * (1.0 - slab);
  avgW = 0.8; litShare = 0.45;
  winM *= 0.3; glow = 0.55;
  if (abs(seed - 0.37) < 0.01) { litShare = 0.25; emissive += vec3(0.5, 0.05, 0.05) * 0.025 * uNight; }   // Cosm: fewer lit bays, red cast from the LEDs
} else if (k == 6) {
  // ---- ribbed metal panel
  float r = smoothstep(0.2, 0.8, abs(fract(u / 0.45) - 0.5) * 2.0);
  albedo = wallC * (0.82 + 0.28 * mix(0.5, r, min(1.0, 0.04 / au)));
} else if (k == 7) {
  albedo = wallC * (0.88 + 0.18 * fbm3(vWorld.xz * 0.15 + seed * 40.0));
} else if (k == 8) {
  albedo = wallC * (0.7 + 0.5 * fbm3(vWorld.xz * 0.5 + seed * 20.0));
} else if (k == 9) {
  albedo = wallC;
  emissive += wallC * 1.3 * uNight;
} else {
  albedo = wallC * (0.93 + 0.12 * vnoise(vWorld.xz * 0.3 + vWorld.y * 0.2));
}
// night: a share of windows lit warm; far away a dim average
if (avgW > 0.0) {
  float lit = step(hash2b(cell * 1.37 + 11.0), litShare);
  float hw = hash2(cell + 7.0);
  vec3 wc = mix(vec3(1.0, 0.55, 0.24), vec3(1.0, 0.76, 0.47), hw) * (0.4 + 0.4 * hash2(cell + 23.0));
  float fineN = smoothstep(1.2, 3.5, min(3.0 / au, 3.2 / av));
  emissive += wc * glow * mix(litShare * 0.45 * avgW, lit * winM, fineN) * uNight;
}`})}var Xo={};E0(Xo,{build:()=>rn,meta:()=>an});var no='"Helvetica Neue", Helvetica, Arial, sans-serif',Fe="#003057",io="#CDD0D1",jo="#B9BCBE",Ya="#B9B4A8",ja="#5B4634",Ja="#3E5A2C",Za="#EAAA00",Xa={SW:"#307FE2",C:"#C5E86C",NE:"#9063CD",TS:"#6CACE4",NW:"#FF8F61"},Jo=[[104,260.4,90,["Montgomery Knight","Building"],"270 Ferst Drive",101,"C"],[92.94,84.93,0,["Skiles Classroom","Building"],"686 Cherry Street",2,"C",7.1],[-822,-586,0,["Bud and Val Peterson","Residence Hall"],"920 Curran Street",225,"NW"],[-355.5,-29.5,0,["Exhibition Hall"],"460 Fourth Street",null,"SW"],[181.6,126.6,0,["D. M. Smith","Building"],"685 Cherry Street",24,"C"],[58,66,90,["Clough Undergraduate","Learning Commons"],"266 Fourth Street",166,"C"],[-72,74,90,["John Lewis","Student Center"],"350 Ferst Drive",104,"C"],[163,74,0,["Price Gilbert","Memorial Library"],"704 Cherry Street",77,"C"],[169,-274,150,["Klaus Advanced","Computing Building"],"266 Ferst Drive",153,"NE"]],Qa=[[121,351,215],[600.5,355.4,140],[412,-741,0],[-915,-742,315]],so=2048,Y0=1024,co=316,lo=288,ro=Math.round(1.335*co),Te=74,tn=370,en=[0,512],Yo=[1920,0,2048,1024];function on(b){let W=document.createElement("canvas");W.width=so,W.height=Y0;let h=W.getContext("2d"),E=(O,rt)=>`${O} ${Math.round(rt*co)}px ${no}`,g=Jo.map(([,,,O,rt,L,dt],st)=>{let v=st%5*tn,K=en[Math.floor(st/5)],ct=kt=>kt*co;h.fillStyle=io,h.fillRect(v,K,lo+Te+8,ro),h.fillStyle=Fe,h.textBaseline="alphabetic",h.textAlign="left",h.font=E(700,.075),h.fillText("Georgia Tech",v+ct(.07),K+ct(.17),ct(.6)),h.fillStyle="#FFFFFF",h.fillRect(v+ct(.01),K+ct(.24),ct(.89),ct(.66)),h.fillStyle=Fe,h.font=E(700,.088),O.forEach((kt,nt)=>h.fillText(kt,v+ct(.05),K+ct(.37+nt*.108),ct(.8))),h.font=E(600,.052),h.fillText(rt,v+ct(.05),K+ct(.85),ct(.8)),h.font=E(700,.045),h.fillText("Scan for Info",v+ct(.36),K+ct(1.03),ct(.36)),h.fillStyle="#2A2D30",h.fillRect(v+ct(.75),K+ct(.94),ct(.11),ct(.11)),h.fillStyle=io;for(let[kt,nt]of[[.76,.95],[.82,.95],[.76,1.01]])h.fillRect(v+ct(kt)+2,K+ct(nt)+2,ct(.03),ct(.03));let Nt=v+lo+8;return h.fillStyle=Xa[dt],h.beginPath(),h.arc(Nt+Te/2,K+ct(.34),ct(.075),0,Math.PI*2),h.fill(),L!=null&&(h.fillStyle=dt==="C"?Fe:"#FFFFFF",h.font=E(700,.06),h.textAlign="center",h.textBaseline="middle",h.fillText(String(L),Nt+Te/2,K+ct(.345),ct(.12))),{face:[v,K,v+lo,K+ro],edge:[Nt,K,Nt+Te,K+ro]}}),[ot,,S]=Yo,pt=Y0/11.7,J=O=>Y0-(O+1)*pt;h.fillStyle=jo,h.fillRect(ot,0,S-ot,Y0),h.fillStyle="rgba(255,255,255,0.06)";for(let O=ot+3;O<S;O+=7)h.fillRect(O,0,1,Y0);h.fillStyle=Fe,h.textAlign="left",h.textBaseline="alphabetic",h.save(),h.translate(ot+84,J(7.4)),h.rotate(-Math.PI/2),h.font=`700 46px ${no}`,h.fillText("Georgia Tech",0,0,2.9*pt),h.restore(),h.textAlign="center",h.font=`700 13px ${no}`,["A Unit of the","University System","of Georgia"].forEach((O,rt)=>h.fillText(O,(ot+S)/2,J(.82-rt*.17),118));let tt=new b.CanvasTexture(W);tt.anisotropy=4;let A=([O,rt,L,dt])=>[O/so,1-dt/Y0,L/so,1-rt/Y0];return{tex:tt,cells:g.map(O=>({face:A(O.face),edge:A(O.edge)})),pylon:A(Yo)}}function Zo(b){let{THREE:W,look:h}=b,E=h.linV,g=E(io),ot=E(jo),S=E(Ya),pt=E(ja),J=E(Ja),tt=E(Za),A=on(W),O=[],rt=[],L=[],dt=[],st=0,v=0,K=1,ct=0,Nt=0,kt=(Q,f,o)=>{Nt=Math.PI-o*Math.PI/180,st=Q,v=f,K=Math.cos(Nt),ct=Math.sin(Nt)},nt=(Q,f)=>[st+Q*K+f*ct,v-Q*ct+f*K],it=(Q,f,[o,c,r])=>{let k=[f[0]*K+f[2]*ct,f[1],-f[0]*ct+f[2]*K],Z=r?[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]]:null;for(let u of[0,1,2,0,2,3]){let[F,s,d]=Q[u],[N,P]=nt(F,d);O.push(N,s,P),rt.push(...k),L.push(o.x,o.y,o.z),dt.push(Z?Z[u][0]:0,Z?Z[u][1]:0,c)}},l=(Q,f,o,c,r,k,Z)=>{let u=F=>Z[F]||Z.all;it([[Q,o,k],[f,o,k],[f,c,k],[Q,c,k]],[0,0,1],u("front")),it([[f,o,r],[Q,o,r],[Q,c,r],[f,c,r]],[0,0,-1],u("back")),it([[f,o,k],[f,o,r],[f,c,r],[f,c,k]],[1,0,0],u("side")),it([[Q,o,r],[Q,o,k],[Q,c,k],[Q,c,r]],[-1,0,0],u("side")),it([[Q,c,k],[f,c,k],[f,c,r],[Q,c,r]],[0,1,0],u("top"))},vt=(Q,f)=>{let o=1/0,c=-1/0;for(let[r,k]of[[-Q,-f],[Q,-f],[Q,f],[-Q,f],[0,0]]){let[Z,u]=nt(r,k),F=b.heightAt(Z,u),s=Math.max(F,b.collide.groundAt(Z,u,F,.5));o=Math.min(o,F),c=Math.max(c,s)}return[o,c]},mt=(Q,f)=>Float32Array.from([[-Q,-f],[Q,-f],[Q,f],[-Q,f]].flatMap(([o,c])=>nt(o,c)));Jo.forEach(([Q,f,o,,,,,c],r)=>{kt(Q,f,o);let[k,Z]=c!=null?[c,c]:vt(.51,.17),u=Z+.24;l(-.5,.5,k-.1,Z+.04,-.165,.165,{all:[S,0]}),l(-.455,.455,k-.35,u-.013,-.1175,.1175,{all:[g,0]}),l(-.44,.44,u-.02,u,-.1025,.1025,{all:[ot,0]});let F=[g,1,A.cells[r].face];l(-.455,.455,u,u+1.335,-.1175,.1175,{front:F,back:F,side:[g,1,A.cells[r].edge],all:[g,0]}),b.collide.addBox(Q,f,.5,.165,Nt,{top:u+1.335,bottom:k-.35,id:`gt_signs:xi${r}`}),b.treeless.push(mt(1.2,.8))});let X=(Q,f)=>{let[o,c]=nt(Q,f),r=b.heightAt(o,c);return Math.max(r,b.collide.groundAt(o,c,r,.5))};Qa.forEach(([Q,f,o],c)=>{kt(Q,f,o);let r=3.4,k=1.4,Z=[[-r,k],[r,k],[r,-k],[-r,-k]],u=Z.map(([P,G])=>X(P,G)+.1),F=(P,G)=>{let $=(P+r)/(2*r),T=(G+k)/(2*k);return(u[3]*(1-$)+u[2]*$)*(1-T)+(u[0]*(1-$)+u[1]*$)*T},s=0;for(let P=-1;P<=1;P+=.25)for(let G=-1;G<=1;G+=.5)s=Math.max(s,X(P*r,G*k)+.05-F(P*r,G*k));for(let P=0;P<4;P++)u[P]+=s;it(Z.map(([P,G],$)=>[P,u[$],G]),[0,1,0],[pt,0]);for(let P=0;P<4;P++){let[G,$]=Z[P],[T,_]=Z[(P+1)%4],q=u[P],ft=u[(P+1)%4];it([[G,q-.3,$],[T,ft-.3,_],[T,ft,_],[G,q,$]],[Math.sign(G+T)*(G===T),0,Math.sign($+_)*($===_)],[S,0])}let d=F(0,0);for(let P=0;P<4;P++){let G=-2.44+P*1.62,$=F(G,1.02);l(G-.76,G+.76,$-.3,$+.32+.08*(P*5%3),.75,1.3,{all:[J,0]})}let N=[ot,3,A.pylon];l(-.61,.61,d-1,d+10.7,-.21,.21,{front:N,back:N,all:[ot,0]}),b.collide.addBox(Q,f,.61,.21,Nt,{top:d+10.7,bottom:d-1,id:`gt_signs:xm${c}`});for(let[P,G,$]of[[-1.89,-1.42,8.3],[1.42,1.945,9.1]]){l(P,G,d-1,d+$,-.16,.16,{all:[ot,0]});let T=(P+G)/2;for(let ft of[1,-1])l(T-.025,T+.025,d+.4,d+$-.35,ft>0?.16:-.185,ft>0?.185:-.16,{all:[tt,2]});let[_,q]=nt(T,0);b.collide.addBox(_,q,(G-P)/2,.16,Nt,{top:d+$,bottom:d-1,id:`gt_signs:xm${c}f${P<0?"l":"r"}`})}b.treeless.push(mt(4.2,2.2))});let gt=new W.BufferGeometry;gt.setAttribute("position",new W.Float32BufferAttribute(O,3)),gt.setAttribute("normal",new W.Float32BufferAttribute(rt,3)),gt.setAttribute("color",new W.Float32BufferAttribute(L,3)),gt.setAttribute("aT",new W.Float32BufferAttribute(dt,3)),gt.computeBoundingSphere();let Et=h.litMaterial({vertexColors:!0,uniforms:{uAtlas:{value:A.tex}},vertexPars:"attribute vec3 aT; varying vec3 vT;",vertexMain:"vT = aT;",fragmentPars:"uniform sampler2D uAtlas; varying vec3 vT;",fragmentMain:`
float k = vT.z;
if (k > 0.5 && abs(k - 2.0) > 0.5) {
  vec3 tx = texture(uAtlas, vT.xy).rgb;
  albedo = pow(tx, vec3(2.2));
  if (k > 2.5) emissive += vec3(1.0, 0.97, 0.9) * (1.0 - smoothstep(0.2, 0.45, tx.r)) * 1.2 * uNight;
} else {
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 3.0 + vWorld.y * 2.0));
  if (k > 1.5) emissive += vColor * (0.08 + 1.5 * uNight);
}`}),xt=new W.Mesh(gt,Et);return xt.matrixAutoUpdate=!1,xt.name="gt_signs:campus",xt}var an={key:"gt_signs",name:"GT signs",osmIds:[],minor:!0,anchor:[806,-276],facts:["Lit GT marks crown George Tower, CODA and the Fanning Center","They glow gold-white over Midtown after dark"],showName:!1},d0=3.8,Le=.5,fo=d0*2+Le,nn=[[0,d0,4,5],[0,1,0,5],[0,d0,0,1],[d0-1,d0,0,3],[1.9,d0,2,3]],sn=[[0,d0,4,5],[d0/2-.5,d0/2+.5,0,4]],ln=[...nn,...sn.map(([b,W,h,E])=>[b+d0+Le,W+d0+Le,h,E])];async function rn(b){let{THREE:W,look:h}=b,E=[],g=[],ot=[],S=[],pt=h.linV("#F4F1E6"),J=h.linV("#F7F3E8"),tt=h.linV("#B3A369"),A=h.linV("#003057"),O=h.linV("#A4925A"),rt=h.linV("#F2E2B0"),L,dt=1e9,st=(l,vt,mt,X,gt,Et,xt)=>{for(let Q of[l,vt,mt,l,mt,X]){let[f,o]=L(Q,gt);E.push(...f),g.push(...o),ot.push(Et.x,Et.y,Et.z),S.push(xt)}},v=(l,vt,mt,X,gt,Et,xt,Q,f,o)=>{let c=Math.max(1,Math.ceil((vt-l)/dt-1e-6));for(let r=0;r<c;r++){let k=l+(vt-l)*r/c,Z=l+(vt-l)*(r+1)/c;st([k,mt,Et],[Z,mt,Et],[Z,X,Et],[k,X,Et],[0,0,1],xt,f),st([Z,mt,gt],[k,mt,gt],[k,X,gt],[Z,X,gt],[0,0,-1],Q,0),st([k,X,Et],[Z,X,Et],[Z,X,gt],[k,X,gt],[0,1,0],Q,o),st([k,mt,gt],[Z,mt,gt],[Z,mt,Et],[k,mt,Et],[0,-1,0],Q,0)}st([vt,mt,Et],[vt,mt,gt],[vt,X,gt],[vt,X,Et],[1,0,0],Q,o),st([l,mt,gt],[l,mt,Et],[l,X,Et],[l,X,gt],[-1,0,0],Q,o)},K=(l,vt,mt,X,gt,Et,xt=1,Q=1)=>{let f=l/5,o=r=>(r-fo/2)*f*Q,c=r=>(r-2.5)*f;for(let[r,k,Z,u]of ln)v(o(r),o(k),c(Z),c(u),.02,.02+vt,mt,tt,xt,.15),v(o(r)-X,o(k)+X,c(Z)-X,c(u)+X,.015,vt-.1,tt,tt,.18,.1),gt&&v(o(r)-X-gt,o(k)+X+gt,c(Z)-X-gt,c(u)+X+gt,.01,vt-.22,Et,Et,0,0);return fo*f*Q},ct=(l,vt)=>{let mt=Math.PI-vt,X=Math.cos(mt),gt=Math.sin(mt),Et=([xt,Q,f])=>[xt*X+f*gt,Q,-xt*gt+f*X];return(xt,Q)=>{let f=Et(xt);return[[f[0]+l[0],f[1]+l[1],f[2]+l[2]],Et(Q)]}};for(let[l,vt]of[[-276.21,Math.PI],[-297.79,0]])L=ct([807.5,89.9,l],vt),K(5.8,.35,pt,.1,0,null,1.5);L=([X,gt,Et],[xt,Q,f])=>{let o=X/7.65,c=7.65+Et,r=Math.cos(o),k=Math.sin(o);return[[882.1-c*r,gt+124,-89.9+c*k],[xt*k-f*r,Q,xt*r+f*k]]},dt=.4,K(4.5,.3,J,.12,.1,A),dt=1e9;{let mt=30*Math.PI/180,X=b.heightAt(481,91);L=ct([481,X+.9+1.2,91],mt);let gt=K(2.4,.5,rt,.1,0,null,.22,1.16),Et=(d0+Le+d0/2+.5-fo/2)*.48*1.16;v(-gt/2-.15,Et+.15,-1.2-.9-.3,-1.2,-.05,.6,O,O,0,0);let xt=Math.PI-mt;b.collide.addBox(481+.27*Math.sin(xt),91+.27*Math.cos(xt),gt/2+.2,.4,xt,{top:X+3.4,bottom:X-.5,id:"gt_signs:fanning"});let Q=Math.cos(xt),f=Math.sin(xt),o=new Float32Array(8);[[-gt/2-1,-1],[gt/2+1,-1],[gt/2+1,1.6],[-gt/2-1,1.6]].forEach(([c,r],k)=>{o[k*2]=481+c*Q+r*f,o[k*2+1]=91-c*f+r*Q}),b.treeless.push(o)}L=ct([484.41,18.4,159.5],Math.PI/2),K(1.6,.15,J,.04,0,null);let Nt=new W.BufferGeometry;Nt.setAttribute("position",new W.Float32BufferAttribute(E,3)),Nt.setAttribute("normal",new W.Float32BufferAttribute(g,3)),Nt.setAttribute("color",new W.Float32BufferAttribute(ot,3)),Nt.setAttribute("aG",new W.Float32BufferAttribute(S,1)),Nt.computeBoundingSphere();let kt=h.litMaterial({vertexColors:!0,vertexPars:"attribute float aG; varying float vG;",vertexMain:"vG = aG;",fragmentPars:"varying float vG;",fragmentMain:`
      albedo = vColor * (0.96 + 0.08 * vnoise(vWorld.xz * 0.7 + vWorld.y));
      emissive += mix(vColor, vec3(1.0, 0.9, 0.7), 0.6) * vG * 1.7 * uNight;`}),nt=new W.Mesh(Nt,kt);nt.matrixAutoUpdate=!1,nt.name="gt_signs";let it=new W.Group;return it.add(nt,Zo(b)),b.castShadow(it),it}var ia={};E0(ia,{build:()=>yn,meta:()=>cn});var cn={key:"mercedes_benz",name:"Mercedes-Benz Stadium",far:!0,osmIds:["w536744534"],anchor:[-326,2128],facts:["Opened 2017; home of the Falcons and Atlanta United","Eight ETFE roof petals open like a camera aperture","Halo board: 58 ft tall, about 1,100 ft around","Hosted Super Bowl LIII and a 2026 World Cup semi-final"]},fn="w536744534",un=[-345.9,2000.2,-284.2,2002.9,-281.2,2005.5,-230,2019.1,-192.7,2062.7,-175.5,2102.7,-182.7,2154.4,-198.9,2189.2,-202.7,2200.2,-250.5,2234.4,-305.2,2255.7,-367,2253.9,-419.1,2237.6,-457,2193.9,-457.7,2189.1,-476.2,2153.9,-468.1,2101,-448.2,2055.8,-401.6,2021.8],m0=-326,p0=2128,F0=58*Math.PI/180,me=[Math.sin(F0),-Math.cos(F0)],pe=[Math.cos(F0),Math.sin(F0)],S0=12,Ne=52,hn=70,dn=62,mn=72,ra=88,po=.8,pn=10*Math.PI/180,vn=.45,z0=56,H0=49,Ie=2.5,uo=46,We=64,bn=63,gn=67,wn=42,zt=192,Gt=zt/8,Re=5,Qo=6,ta=0,xn=1,ea=2,oa=3,te=4,ho=5,aa=6,An=7,mo=8,De=9,na=10,Mn=11,sa=12,ze=13,la=14;async function yn(b){let{THREE:W,look:h}=b,E=b.world.buildings.find(a=>a.id===fn),g=E?Array.from(E.ring):un,ot=b.terrain.ringStats(g),S=ot.median,pt=ot.min-1,J=2*Math.PI/8,tt=F0-J/2,A=a=>tt+a*2*Math.PI/zt;function O(a){let m=Math.sin(a),y=-Math.cos(a),U=g.length/2,Y=100;for(let ut=0;ut<U;ut++){let et=(ut+1)%U,Ct=g[ut*2]-m0,At=g[ut*2+1]-p0,j=g[et*2]-m0-Ct,bt=g[et*2+1]-p0-At,wt=m*bt-y*j;if(Math.abs(wt)<1e-9)continue;let Mt=(Ct*bt-At*j)/wt,Lt=(Ct*y-At*m)/wt;Mt>0&&Lt>=0&&Lt<=1&&(Y=Math.max(Y,Mt))}return Y}let rt=a=>{let m=Math.sin(a),y=-Math.cos(a);return[m*me[0]+y*me[1],m*pe[0]+y*pe[1]]},L=(a,m,y)=>{let[U,Y]=rt(a);return 1/Math.hypot(U/m,Y/y)},dt=a=>{let[m,y]=rt(a);return 1/Math.pow((m/gn)**4+(y/wn)**4,.25)},st=a=>O(a)-6,v=(a,m,y,U=!1)=>{let Y=U?y:O(a)+y;return[m0+Math.sin(a)*Y,S+m,p0-Math.cos(a)*Y]},K=(a,m,y)=>[m0+me[0]*a+pe[0]*m,y,p0+me[1]*a+pe[1]*m],ct=a=>[Math.sin(a),0,-Math.cos(a)],Nt=a=>[Math.cos(a),0,Math.sin(a)],kt=-1e9;for(let a=0;a<64;a++){let m=a/64*2*Math.PI,y=dt(m)+4;for(let U=0;U<=y;U+=4){let Y=m0+Math.sin(m)*U,ut=p0-Math.cos(m)*U;kt=Math.max(kt,b.heightAt(Y,ut),b.ground?.visibleAt?b.ground.visibleAt(Y,ut):-1e9)}}let nt=Math.max(1,kt+1-S),it=S+nt,l=[],vt=[],mt=[];function X(a,m,y,U,Y,ut=0,et=null,Ct=null){let At=et&&Array.isArray(et[0])?et.slice():null;At&&(et=null);let j=m[0]-a[0],bt=m[1]-a[1],wt=m[2]-a[2],Mt=y[0]-a[0],Lt=y[1]-a[1],Bt=y[2]-a[2],Tt=bt*Bt-wt*Lt,Wt=wt*Mt-j*Bt,Dt=j*Lt-bt*Mt,Yt=Math.hypot(Tt,Wt,Dt);if(Yt<1e-4)return;if(Tt/=Yt,Wt/=Yt,Dt/=Yt,U&&Tt*U[0]+Wt*U[1]+Dt*U[2]<0&&([m,y]=[y,m],Tt=-Tt,Wt=-Wt,Dt=-Dt,At&&([At[1],At[2]]=[At[2],At[1]])),et){let t0=Math.sign(et[0]*Tt+et[1]*Wt+et[2]*Dt)||1;Tt=et[0]*t0,Wt=et[1]*t0,Dt=et[2]*t0}let Zt=[a,m,y];for(let t0=0;t0<3;t0++){let b0=Zt[t0];if(l.push(b0[0],b0[1],b0[2]),At){let M0=At[t0],U0=Math.sign(M0[0]*Tt+M0[1]*Wt+M0[2]*Dt)||1;vt.push(M0[0]*U0,M0[1]*U0,M0[2]*U0)}else vt.push(Tt,Wt,Dt);mt.push(Y,ut,0,Ct?Ct(b0):Math.atan2(b0[0]-m0,p0-b0[2])*135)}}let gt=(a,m,y,U,Y,ut,et)=>{X(a,m,y,Y,ut,et),X(a,y,U,Y,ut,et)},Et=(a,m,y)=>{let U=m[0]-a[0],Y=m[1]-a[1],ut=m[2]-a[2],et=y[0]-a[0],Ct=y[1]-a[1],At=y[2]-a[2],j=[Y*At-ut*Ct,ut*et-U*At,U*Ct-Y*et],bt=Math.hypot(...j);return j.map(wt=>wt/bt)};function xt(a,m,y,U,Y=0,ut=0,et=!1){let Ct=0;for(let j=0;j<zt;j++){let bt=a[j],wt=a[(j+1)%zt],Mt=m[(j+ut)%zt],Lt=Et(bt,wt,Mt),Bt=y(j);Number.isFinite(Lt[0])&&(Ct+=Lt[0]*Bt[0]+Lt[1]*Bt[1]+Lt[2]*Bt[2])}let At=(j,bt,wt)=>{let Mt=j[(bt+zt-1)%zt],Lt=j[(bt+1)%zt],Bt=j[bt],Tt=wt,Wt=Lt[0]-Mt[0],Dt=Lt[1]-Mt[1],Yt=Lt[2]-Mt[2],Zt=Tt[0]-Bt[0],t0=Tt[1]-Bt[1],b0=Tt[2]-Bt[2],M0=[Dt*b0-Yt*t0,Yt*Zt-Wt*b0,Wt*t0-Dt*Zt],U0=Math.hypot(...M0)||1;return M0.map(oe=>oe/U0)};for(let j=0;j<zt;j++){let bt=a[j],wt=a[(j+1)%zt],Mt=m[(j+1+ut)%zt],Lt=m[(j+ut)%zt],Bt=et?At(a,j,Lt):null,Tt=et?At(a,(j+1)%zt,Mt):null,Wt=et?At(m,(j+1+ut)%zt,wt):null,Dt=et?At(m,(j+ut)%zt,bt):null;Ct>=0?(X(bt,wt,Mt,null,U,Y,et?[Bt,Tt,Wt]:null),X(bt,Mt,Lt,null,U,Y,et?[Bt,Wt,Dt]:null)):(X(bt,Mt,wt,null,U,Y,et?[Bt,Wt,Tt]:null),X(bt,Lt,Mt,null,U,Y,et?[Bt,Dt,Wt]:null))}}let Q=a=>Array.from({length:zt},(m,y)=>a(y,A(y))),f=a=>{let m=ct(A(a));return[-m[0]*.5,1,-m[2]*.5]},o=a=>ct(A(a)),c=a=>ct(A(a)).map(m=>-m),r=()=>[0,1,0],k=()=>[0,-1,0];{let a=g.length/2,m=He(g,2),y=He(g,-.6),U=0;for(let Y=0;Y<a;Y++){let ut=(Y+1)%a,et=m[Y*2],Ct=m[Y*2+1],At=m[ut*2],j=m[ut*2+1],bt=Math.hypot(At-et,j-Ct),wt=[(j-Ct)/bt,0,-(At-et)/bt],Mt=[et,pt,Ct],Lt=[At,pt,j],Bt=[At,S+S0+.3,j],Tt=[et,S+S0+.3,Ct],Wt=(Yt=>Zt=>Yt+Math.hypot(Zt[0]-et,Zt[2]-Ct))(U);X(Mt,Lt,Bt,wt,ta,0,null,Wt),X(Mt,Bt,Tt,wt,ta,0,null,Wt),U+=bt;let Dt=S+S0;gt([et,Dt,Ct],[At,Dt,j],[y[ut*2],Dt,y[ut*2+1]],[y[Y*2],Dt,y[Y*2+1]],[0,-1,0],xn)}}let Z=(a,m)=>a===0?dn:Ne+(hn-Ne)*m,u=(a,m)=>a===0?10:2+3*m,F=(a,m)=>tt+(a+m)*J,s=Q((a,m)=>v(m,mn,-10)),d=[],N=[],P=Array.from({length:8},()=>[]);for(let a=0;a<8;a++){let m=[],y=[];for(let U=0;U<=Gt;U++){let Y=U/Gt;m.push(v(F(a,Y),S0,0)),y.push(v(F(a,Y),Z(a,Y),u(a,Y)))}N.push(m),d.push(y)}{let a=d[0],m=ct(F0);for(let U=1;U<Gt;U++)a[U]=a[0].map((Y,ut)=>Y+(a[Gt][ut]-Y)*U/Gt);let y=0;for(let U=0;U<=Gt;U++)y=Math.max(y,O(F(0,U/Gt))+2-Math.hypot(a[U][0]-m0,a[U][2]-p0));for(let U of a)U[0]+=m[0]*y,U[2]+=m[2]*y}for(let a=0;a<8;a++){let m=N[a],y=d[a],U=a===0?Gt/2:Gt/4,Y=ct(F(a,.5)),ut=Et(y[0],m[0],m[U]),et=Et(m[U],y[0],y[Gt]),Ct=Et(y[Gt],m[U],m[Gt]),At=Ft=>Ft[0]*Y[0]+Ft[2]*Y[2]<0?Ft.map(T0=>-T0):Ft,j=At(ut),bt=At(et),wt=At(Ct),Mt=Nt(F(a,.5)),Lt=Ft=>(Ft[0]-m0)*Mt[0]+(Ft[2]-p0)*Mt[2];for(let Ft=0;Ft<U;Ft++)X(y[0],m[Ft],m[Ft+1],Y,a===0?ea:oa,0,j,Lt),P[a].push([y[0],m[Ft],m[Ft+1]]);for(let Ft=0;Ft<Gt;Ft++)X(m[U],y[Ft],y[Ft+1],Y,oa,a===0?1:0,bt,Lt),P[a].push([m[U],y[Ft],y[Ft+1]]);for(let Ft=U;Ft<Gt;Ft++)X(y[Gt],m[Ft],m[Ft+1],Y,ea,0,wt,Lt),P[a].push([y[Gt],m[Ft],m[Ft+1]]);let Bt=(Ft,T0)=>{let L0=a*Gt+Ft+Re,N0=y[Math.max(0,Ft-1)],j0=y[Math.min(Gt,Ft+1)],J0=s[(L0+zt-1)%zt],ae=s[(L0+1)%zt],k0=T0?[j0[0]-N0[0],j0[1]-N0[1],j0[2]-N0[2]]:[ae[0]-J0[0],ae[1]-J0[1],ae[2]-J0[2]],I0=[s[L0%zt][0]-y[Ft][0],s[L0%zt][1]-y[Ft][1],s[L0%zt][2]-y[Ft][2]],Ue=[k0[1]*I0[2]-k0[2]*I0[1],k0[2]*I0[0]-k0[0]*I0[2],k0[0]*I0[1]-k0[1]*I0[0]],wa=Math.hypot(...Ue)||1;return Ue.map(xa=>xa/wa*(Ue[1]<0?-1:1))};for(let Ft=0;Ft<Gt;Ft++){let T0=y[Ft],L0=y[Ft+1],N0=s[(a*Gt+Ft+1+Re)%zt],j0=s[(a*Gt+Ft+Re)%zt],J0=Bt(Ft,!0),ae=Bt(Ft+1,!0),k0=Bt(Ft+1,!1),I0=Bt(Ft,!1);X(T0,L0,N0,[0,1,0],ho,a%2,[J0,ae,k0]),X(T0,N0,j0,[0,1,0],ho,a%2,[J0,k0,I0]),P[a].push([T0,L0,N0],[T0,N0,j0])}let Tt=(a+1)%8,Wt=F(a,1),Dt=m[Gt],Yt=y[Gt],Zt=d[Tt][0],t0=s[(Tt*Gt+Re)%zt],b0=(S0+Math.min(Z(a,1),Z(Tt,0)))/2,M0=u(a,1)*(b0-S0)/(Z(a,1)-S0),U0=u(Tt,0)*(b0-S0)/(Z(Tt,0)-S0),oe=Nt(Wt),xo=oe.map(Ft=>-Ft);X(Dt,Yt,Zt,M0>U0?oe:xo,te),X(Yt,Zt,t0,Z(a,1)>Z(Tt,0)?oe:xo,te),P[a].push([Dt,Yt,Zt],[Yt,Zt,t0])}let G=a=>Q((m,y)=>v(y,a,L(y,z0,H0),!0)),$=a=>Q((m,y)=>v(y,a,L(y,z0+Ie,H0+Ie),!0)),T=(a,m,y)=>a.map((U,Y)=>U+(m[Y]-U)*y),_=Array.from({length:8},(a,m)=>{let y=A(m*Gt)+pn;return v(y,ra,L(y,z0*po,H0*po),!0)}),q=Q(a=>T(_[Math.floor(a/Gt)],_[(Math.floor(a/Gt)+1)%8],a%Gt/Gt)),ft=q.map(a=>[a[0],a[1]-2.5,a[2]]),p=q.map((a,m)=>{let y=T(s[(m-Qo+zt)%zt],a,vn);return y[1]+=2,y}),C=l.length;xt(s,p,r,ho,0,Qo,!0),xt(p,q,r,aa,0);let H=l.length;xt(ft,q,c,aa,1);for(let a of[1,-1]){let[m,,y]=K(a*64,0,0),U=S+70,Y=S+100,ut=.45,et=[[m-ut,y-ut],[m+ut,y-ut],[m+ut,y+ut],[m-ut,y+ut]];for(let Ct=0;Ct<4;Ct++){let At=et[Ct],j=et[(Ct+1)%4];gt([At[0],U,At[1]],[j[0],U,j[1]],[j[0],Y,j[1]],[At[0],Y,At[1]],[(At[0]+j[0])/2-m,0,(At[1]+j[1])/2-y],te)}gt([et[0][0],Y,et[0][1]],[et[1][0],Y,et[1][1]],[et[2][0],Y,et[2][1]],[et[3][0],Y,et[3][1]],[0,1,0],te)}let R=G(uo),V=G(We),t=$(uo),e=$(bn);xt(V,ft,c,sa,1),xt(R,V,c,Mn),xt(R,t,k,te,1),xt(t,e,o,te,1);let n=[[0,nt],[0,nt+1.5],[.4,14],[.43,14],[.43,22],[.55,28],[.55,33],[.58,33],[.92,52],[.92,62]],i=[[0,nt],[0,nt+1.5],[.4,14],[.43,14],[.53,14],[.63,14],[.73,14],[.83,14],[.92,14],[.92,62]],w=a=>{let m=Math.abs(((a-F0)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*180/Math.PI;return Math.min(1,Math.max(0,(19-m)/3))},x=(a,m,y)=>{let U=dt(a),Y=U+(st(a)-U)*m;return[m0+Math.sin(a)*Y,S+y,p0-Math.cos(a)*Y]},B=n.map((a,m)=>Q((y,U)=>{let Y=w(U),ut=i[m];return x(U,a[0]+(ut[0]-a[0])*Y,a[1]+(ut[1]-a[1])*Y)}));[[De,0],[mo,0],[na,0],[De,1],[mo,1],[De,1],[na,0],[mo,2],[De,2]].forEach(([a,m],y)=>xt(B[y],B[y+1],f,a,m)),xt(e,B[9],k,sa,0);{let a=[m0,it,p0],m=B[0];for(let y=0;y<zt;y++)X(a,m[y],m[(y+1)%zt],[0,1,0],An)}function I(a,m,y,U,Y,ut,et){let Ct=[K(a-Y,m-ut,0),K(a+Y,m-ut,0),K(a+Y,m+ut,0),K(a-Y,m+ut,0)],At=K(a,m,0);for(let j=0;j<4;j++){let bt=Ct[j],wt=Ct[(j+1)%4];gt([bt[0],y,bt[2]],[wt[0],y,wt[2]],[wt[0],U,wt[2]],[bt[0],U,bt[2]],[(bt[0]+wt[0])/2-At[0],0,(bt[2]+wt[2])/2-At[2]],et)}gt([Ct[0][0],U,Ct[0][2]],[Ct[1][0],U,Ct[1][2]],[Ct[2][0],U,Ct[2][2]],[Ct[3][0],U,Ct[3][2]],[0,1,0],et)}for(let a of[1,-1]){let U=it+3.05;I(a*56.69,0,it-.05,U+.2,.17,.17,ze),I(a*(54.86+56.69)/2,0,U-.12,U+.12,(56.69-54.86)/2+.12,.12,ze),I(a*54.86,0,U-.12,U+.12,.12,2.82+.1,ze);for(let Y of[2.82,-2.82])I(a*54.86,Y,U-.12,U+10.67,.08,.08,ze)}let z=b.terrain,D=z.dx*4,at=(z.nx-1)/4,ht=(z.nz-1)/4,lt=(a,m)=>z.H[m*4*z.nx+a*4],yt=(a,m)=>{if(!z.H)return-1e9;let y=Math.min(Math.max((a-z.x0)/D,0),at-1.0001),U=Math.min(Math.max((m-z.z0)/D,0),ht-1.0001),Y=y|0,ut=U|0,et=y-Y,Ct=U-ut,At=lt(Y,ut),j=lt(Y+1,ut),bt=lt(Y,ut+1),wt=lt(Y+1,ut+1);return et+Ct<=1?At+(j-At)*et+(bt-At)*Ct:wt+(bt-wt)*(1-et)+(j-wt)*(1-Ct)},Pt=(a,m)=>b.ground?.visibleAt?b.ground.visibleAt(a,m):b.heightAt(a,m),St=(a,m)=>Math.max(b.heightAt(a,m),Pt(a,m),yt(a,m)),$t=(a,m)=>Math.min(b.heightAt(a,m),Pt(a,m)),Vt=a=>10+30*Math.max(0,Math.cos(a-F0))**2+10*Math.max(0,Math.cos(a))**2,Ot=[];{let a=g.length/2,m=He(g,2.5),y=8,U=[];for(let j=0;j<a;j++){let bt=Vt(Math.atan2(g[j*2]-m0,p0-g[j*2+1])),wt=He(g,-bt);U.push(wt[j*2],wt[j*2+1])}Ot.push(...U);let Y=(j,bt)=>{let wt=bt<0?g[j*2]+(m[j*2]-g[j*2])*-bt:g[j*2]+(U[j*2]-g[j*2])*bt,Mt=bt<0?g[j*2+1]+(m[j*2+1]-g[j*2+1])*-bt:g[j*2+1]+(U[j*2+1]-g[j*2+1])*bt;return[wt,Mt]},ut=[-1,...Array.from({length:y+1},(j,bt)=>bt/y)],et=[];for(let j=0;j<a;j++){let bt=(j+1)%a,wt=Math.hypot(g[bt*2]-g[j*2],g[bt*2+1]-g[j*2+1]),Mt=Math.max(1,Math.ceil(wt/4));for(let Lt=0;Lt<Mt;Lt++){let Bt=Lt/Mt;et.push(ut.map(Tt=>{let Wt=Y(j,Tt),Dt=Y(bt,Tt),Yt=Wt[0]+(Dt[0]-Wt[0])*Bt,Zt=Wt[1]+(Dt[1]-Wt[1])*Bt;return[Yt,St(Yt,Zt)+.15,Zt]}))}}let Ct=et.length,At=ut.length;for(let j=0;j<3;j++)for(let bt=0;bt<Ct;bt++)for(let wt=0;wt+1<At;wt++){let Mt=[et[bt][wt],et[(bt+1)%Ct][wt],et[(bt+1)%Ct][wt+1],et[bt][wt+1]],Lt=0;for(let[Bt,Tt,Wt,Dt]of[[.25,.25,.25,.25],[.5,.5,0,0],[0,.5,.5,0],[0,0,.5,.5],[.5,0,0,.5]]){let Yt=Mt[0][0]*Bt+Mt[1][0]*Tt+Mt[2][0]*Wt+Mt[3][0]*Dt,Zt=Mt[0][2]*Bt+Mt[1][2]*Tt+Mt[2][2]*Wt+Mt[3][2]*Dt,t0=Mt[0][1]*Bt+Mt[1][1]*Tt+Mt[2][1]*Wt+Mt[3][1]*Dt;Lt=Math.max(Lt,St(Yt,Zt)+.1-t0)}if(Lt>0)for(let Bt of Mt)Bt[1]+=Lt}for(let j=0;j<Ct;j++){let bt=(j+1)%Ct;for(let Bt=0;Bt+1<At;Bt++)gt(et[j][Bt],et[bt][Bt],et[bt][Bt+1],et[j][Bt+1],[0,1,0],la);let wt=et[j][At-1],Mt=et[bt][At-1],Lt=[Mt[2]-wt[2],0,-(Mt[0]-wt[0])];gt(wt,Mt,[Mt[0],$t(Mt[0],Mt[2])-.6,Mt[2]],[wt[0],$t(wt[0],wt[2])-.6,wt[2]],Lt,la,1)}}let Kt=new W.BufferGeometry;Kt.setAttribute("position",new W.Float32BufferAttribute(l,3)),Kt.setAttribute("normal",new W.Float32BufferAttribute(vt,3)),Kt.setAttribute("aK",new W.Float32BufferAttribute(mt,4)),Kt.computeBoundingSphere();let i0=[p,q,V].map(a=>Array.from({length:8},(m,y)=>[a[y*Gt][0],a[y*Gt][2]]).flat()),o0=new W.Mesh(Kt,Cn(h,S,it,i0));o0.matrixAutoUpdate=!1,o0.name="mercedes_benz:body";let A0=new W.Group;A0.name="landmark:mercedes_benz",A0.add(o0),b.castShadow(A0);let h0=a=>new Float32Array(a),c0=b.collide,v0=2,ee=(a,m=0,y=zt)=>{let U=[];for(let Y=m;Y<=y;Y+=v0){let ut=a(A(Y%zt));U.push(ut[0],ut[2])}return U},_0=a=>{let m=ee(a,0,zt-v0);return h0(m)},G0=a=>m=>x(m,a,0),ge=(a,m)=>y=>v(y,0,L(y,a,m),!0);c0.addPolygon(h0(g),{holes:[_0(G0(.92))],top:S+Ne,bottom:pt,id:"mercedes_benz:shell"});function go(a,m,y){let U=Math.sin(m),Y=-Math.cos(m),ut=0;for(let et of[a+7,a,a+1])for(let[Ct,At,j]of P[et%8]){if(Ct[1]<y&&At[1]<y&&j[1]<y||Ct[1]>y&&At[1]>y&&j[1]>y)continue;let bt=[];for(let[Yt,Zt]of[[Ct,At],[At,j],[j,Ct]]){if(Yt[1]===Zt[1]||(Yt[1]-y)*(Zt[1]-y)>0)continue;let t0=(y-Yt[1])/(Zt[1]-Yt[1]);bt.push([Yt[0]+(Zt[0]-Yt[0])*t0-m0,Yt[2]+(Zt[2]-Yt[2])*t0-p0])}if(bt.length<2)continue;let[wt,Mt]=bt,Lt=Mt[0]-wt[0],Bt=Mt[1]-wt[1],Tt=U*Bt-Y*Lt;if(Math.abs(Tt)<1e-9)continue;let Wt=(wt[0]*Bt-wt[1]*Lt)/Tt,Dt=(wt[0]*Y-wt[1]*U)/Tt;Wt>0&&Dt>=-1e-6&&Dt<=1+1e-6&&(ut=Math.max(ut,Wt))}return ut}let _e=[12,18,24,30,36,42,47,52,56,60,64,68,72];for(let a=0;a<8;a++)for(let m=0;m<6;m++){let y=m/6,U=(m+1)/6;for(let Y=0;Y+1<_e.length;Y++){let ut=_e[Y],et=_e[Y+1],Ct=[],At=[],j=!1;for(let bt=0;bt<=3;bt++){let wt=F(a,y+(U-y)*bt/3),Mt=0;for(let Tt of[ut+.01,(ut+et)/2,et-.01])Mt=Math.max(Mt,go(a,wt,S+Tt));for(let Tt=0;Tt<8;Tt++)for(let Wt of[0,1]){let Dt=Z(Tt,Wt);Dt>ut&&Dt<et&&(Mt=Math.max(Mt,go(a,wt,S+Dt-.01)))}Mt>0&&(j=!0);let Lt=v(wt,0,Math.max(Mt,O(wt)-1),!0),Bt=et<=Ne?v(wt,0,-2):x(wt,.92,0);Ct.push(Lt[0],Lt[2]),At.push(Bt[0],Bt[2])}if(j){for(let bt=At.length-2;bt>=0;bt-=2)Ct.push(At[bt],At[bt+1]);c0.addPolygon(h0(Ct),{top:S+et,bottom:S+ut,id:`mercedes_benz:skin${a}_${m}_${Y}`})}}}function pa(a,m,y,U,Y){let ut=null;for(let et=y;et<U;et+=9){let Ct=l[et],At=l[et+2],j=l[et+3],bt=l[et+5],wt=l[et+6],Mt=l[et+8],Lt=(bt-Mt)*(Ct-wt)+(wt-j)*(At-Mt);if(Math.abs(Lt)<1e-9)continue;let Bt=((bt-Mt)*(a-wt)+(wt-j)*(m-Mt))/Lt,Tt=((Mt-At)*(a-wt)+(Ct-wt)*(m-Mt))/Lt;if(Bt<-1e-6||Tt<-1e-6||Bt+Tt>1+1e-6)continue;let Wt=Bt*l[et+1]+Tt*l[et+4]+(1-Bt-Tt)*l[et+7];ut=ut===null?Wt:Y(ut,Wt)}return ut}let va=a=>m=>a<=1.6?ge(z0*a,H0*a)(m):T(ge(z0*1.6,H0*1.6)(m),G0(.92)(m),(a-1.6)/.4),Ge=24,O0=[],Oe=[];for(let a=Ge;a>=0;a--){let m=[];for(let y=0;y<zt;y+=v0){let U=T(V[y],ft[y],a/Ge);m.push(U[0],U[2])}O0.push(h0(m)),Oe.push(S+We+(ft[0][1]-S-We)*a/Ge)}for(let a of[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2])O0.push(_0(va(a))),Oe.push(S+62);for(let a=1;a<O0.length;a++){let m=0,y=0;for(let U of[O0[a],O0[a-1]])for(let Y=0;Y<U.length;Y+=2){let ut=pa(U[Y],U[Y+1],C,H,Math.max);ut!==null&&(m+=ut,y++)}c0.addPolygon(O0[a],{holes:[O0[a-1]],top:m/y,bottom:Oe[a],id:"mercedes_benz:roof"+a})}c0.addPolygon(_0(ge(z0+Ie,H0+Ie)),{holes:[_0(ge(z0,H0))],top:S+We,bottom:S+uo,id:"mercedes_benz:halo"}),c0.addPolygon(_0(G0(0)),{top:it,bottom:it-1.5,id:"mercedes_benz:field"});let wo=a=>{for(let m=0;m+1<n.length;m++){let[y,U]=n[m],[Y,ut]=n[m+1];if(a<=Y&&Y>y)return U+(ut-U)*Math.max(0,(a-y)/(Y-y))}return 62},we=(a,m,y,U,Y=0,ut=zt)=>{if(ut-Y>=zt){c0.addPolygon(_0(G0(m)),{holes:[_0(G0(a))],top:y,bottom:pt,id:U});return}let et=ee(G0(m),Y,ut),Ct=ee(G0(a),Y,ut);for(let At=Ct.length-2;At>=0;At-=2)et.push(Ct[At],Ct[At+1]);c0.addPolygon(h0(et),{top:y,bottom:pt,id:U})};for(let a=0;a<5;a++){let m=a*.08,y=m+.08;we(m,y,S+wo((m+y)/2+.02),"mercedes_benz:lower"+a)}we(.4,.43,S+14,"mercedes_benz:walk");let ba=Gt-2,ga=zt+2;[[.43,.49],[.49,.55],[.55,.58],[.58,.65],[.65,.72],[.72,.79],[.79,.86],[.86,.92]].forEach(([a,m],y)=>we(a,m,S+wo(Math.min(m,(a+m)/2+.02)),"mercedes_benz:tier"+y,ba,ga)),we(.43,.92,S+14,"mercedes_benz:concourse",2,Gt-2),b.treeless.push(h0(Ot));for(let a of["w25312496","w800491486","w800491487"]){let m=b.world.areas.find(y=>y.id===a);m&&b.treeless.push(m.ring)}return A0}function He(b,W){let h=b.length/2,E=[];for(let g=0;g<h;g++){let ot=(g+h-1)%h,S=(g+1)%h,pt=b[g*2]-b[ot*2],J=b[g*2+1]-b[ot*2+1],tt=b[S*2]-b[g*2],A=b[S*2+1]-b[g*2+1],O=Math.hypot(pt,J)||1,rt=Math.hypot(tt,A)||1,L=-J/O,dt=pt/O,st=-A/rt,v=tt/rt,K=W/(1+L*st+dt*v);E.push(b[g*2]+(L+st)*K,b[g*2+1]+(dt+v)*K)}return E}function Cn(b,W,h,E){let g=ot=>({value:b.linV(ot)});return b.litMaterial({uniforms:{uY0:{value:W},uFY:{value:h},uC:{value:[m0,p0]},uAx:{value:me},uPx:{value:pe},uOc:{value:[z0,H0]},uWin:{value:F0},uAp:{value:po},uApH:{value:ra},uSA:{value:E[0]},uSB:{value:E[1]},uSC:{value:E[2]},uStoreG:g("#4F6170"),uCol:g("#9EA4A9"),uWing:g("#B8BEC4"),uGl:g("#8FA3B3"),uGrid:g("#E4E7EA"),uDark:g("#6C737B"),uRoof:g("#CACED1"),uPet:g("#E8EBEC"),uSeam:g("#BFC5C9"),uRail:g("#4A5056"),uInt:g("#7590A6"),uCool:g("#CFE3F2"),uWarm:g("#FFD9A0"),uHalo:g("#F4F1EA"),uHalo2:g("#E0533A"),uTurf:g("#3F8F3A"),uTurf2:g("#378232"),uEnd:g("#1E2023"),uLine:g("#F2F2EE"),uSeat:g("#A51E2A"),uClub:g("#2E3136"),uAisle:g("#6E6E6C"),uWall:g("#1C2330"),uSuite:g("#262A31"),uBack:g("#33373D"),uWalk:g("#8C8B86"),uUnder:g("#3C4148"),uTruss:g("#80868D"),uBlack:g("#17191C"),uPost:g("#F2C230"),uCity:g("#4B5A6A"),uPave:g("#C8C2B4"),uTr2:g("#8A9096")},vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",vertexWorld:"if (aK.x > 13.5 || abs(aK.x - 7.0) < 0.5) wp.xyz += normalize(uCamPos - wp.xyz) * min(distance(uCamPos, wp.xyz) * 0.0012, 3.0);",fragmentPars:`
varying vec4 vK;
uniform float uY0, uFY, uWin, uAp, uApH; uniform vec2 uC, uAx, uPx, uOc, uSA[8], uSB[8], uSC[8];
// distance in plan from p to the nearest of the eight segments a[i]-b[i]
float segD(vec2 p, vec2 a[8], vec2 b[8]) {
  float d = 1e3;
  for (int i = 0; i < 8; i++) { vec2 pa = p - a[i], ba = b[i] - a[i]; d = min(d, length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0))); }
  return d;
}
uniform vec3 uStoreG, uCol, uWing, uGl, uGrid, uDark, uRoof, uPet, uSeam, uRail, uInt, uCool, uWarm, uHalo, uHalo2;
uniform vec3 uTurf, uTurf2, uEnd, uLine, uSeat, uClub, uAisle, uWall, uSuite, uBack, uWalk, uUnder, uTruss, uBlack, uPost, uCity, uPave, uTr2;
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridL(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
vec3 skyRefl(vec3 R, vec3 nn) {
  vec3 rf = reflect(R, nn);
  vec3 s = mix(uHorizon, uSkyMid, clamp(rf.y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.09, 0.095, 0.1) + uHorizon * 0.18, s, smoothstep(-0.02, 0.22, rf.y));
  return mix(s, vec3(luma(s)), 0.35);
}
// The halo board's soft video: a slow gradient of cool white and red-orange, no content.
vec3 halo(float a) { return mix(uHalo, uHalo2, 0.5 + 0.5 * cos(a * 2.0 + uTime * 0.4)); }
// Where (x, z) sits in the oculus: 1 on the edge of the opening, < 1 inside it.
float ocu(vec2 xz) { vec2 q = xz - uC; return length(vec2(dot(q, uAx), dot(q, uPx)) / uOc); }`,fragmentMain:`
int kind = int(vK.x + 0.5);
float fl = vK.y;
float u = vK.w, y = vWorld.y, h = y - uY0;
float au = max(fwidth(u), 1e-3), av = max(fwidth(y), 1e-3);
vec3 R = normalize(vWorld - uCamPos);
float fres = 0.2 + 0.6 * pow(1.0 - max(-dot(R, n), 0.04), 3.0);
vec2 d = vWorld.xz - uC;
float rr = length(d), ang = atan(d.x, -d.y);
float fu = dot(d, uAx), fv = dot(d, uPx);
float deg = ang * 57.29578;
float dw = abs(mod(ang - uWin + 3.14159265, 6.2831853) - 3.14159265) * 57.29578;   // degrees from the window
float win = clamp((19.0 - dw) / 3.0, 0.0, 1.0);
float aa = max(fwidth(ang * rr), 0.02);
vec3 glow = vec3(0.0), lit = vec3(0.0);   // glow: night only; lit: screens and lamps, day and night
if (kind == 0) {
  // storefront: glass between grey columns about 9.5 m apart, a transom at 5 m
  float col = gridL(u, 9.5, 0.45, au), tr = thin(abs(h - 5.0), 0.15, av);
  vec3 g = mix(uStoreG, skyRefl(R, n) * 0.7, fres * 0.7);
  float m = max(col, tr * 0.8);
  albedo = mix(g, uCol, m);
  glow = uWarm * (0.18 + 0.1 * vnoise(vec2(u * 0.11, 0.0))) * (1.0 - m) * (1.0 - tr);
} else if (kind == 1) {
  albedo = uCol;
} else if (kind == 2) {
  // silver wing: faint horizontal panel joints, fading out with distance
  float j = gridL(y, 1.6, 0.04, av) * (1.0 - smoothstep(0.05, 0.4, av));
  albedo = uWing * (0.96 + 0.06 * vnoise(vWorld.xz * 0.05 + y * 0.02)) * (1.0 - 0.12 * j);
} else if (kind == 3) {
  bool w = fl > 0.5;
  float pu = w ? 15.5 : 5.0, pv = w ? 6.5 : 4.5;
  float g = max(gridL(u, pu, w ? 0.35 : 0.18, au), gridL(h, pv, w ? 0.3 : 0.15, av));
  g *= 1.0 - smoothstep(0.3, 1.5, max(au, av) / (w ? 1.0 : 0.5)) * 0.6;
  vec3 tint = w ? uInt : uGl;
  vec3 gl = mix(tint, skyRefl(R, n) * (w ? 0.85 : 1.0), fres * (w ? 0.8 : 0.55));
  albedo = mix(gl, uGrid, g);
  if (w) {
    // seen through the window: the bowl lights, and the halo board as a band about 46-64 m up
    float band = smoothstep(44.0, 47.0, h) * (1.0 - smoothstep(62.0, 65.0, h));
    glow = (uWarm * (0.3 + 0.15 * smoothstep(20.0, 0.0, h)) * (1.0 - band) + halo(u * 0.02) * band * 0.9) * (1.0 - g);
  } else {
    glow = uCool * 0.16 * (1.0 - g) * (0.8 + 0.4 * vnoise(vWorld.xz * 0.03 + h * 0.05));
  }
} else if (kind == 4) {
  albedo = fl > 0.5 ? uBlack : uDark;
} else if (kind == 5) {
  // outer roof: the steep set-back box is dark metal, the shallow facets near-white
  float k = smoothstep(0.62, 0.72, n.y);
  albedo = mix(uDark, uRoof * (fl > 0.5 ? 0.93 : 1.0), k);
  glow = uCool * 0.05 * k;
} else if (kind == 6) {
  if (fl < 0.5) {
    // ETFE petal top: fine radial cushion seams, and a dark steel line where one petal laps the next
    float ma = abs(fract(deg / 1.5 + 0.5) - 0.5) * 1.5 * 0.017453 * rr;
    float seam = thin(ma, 0.12, aa) * (1.0 - smoothstep(0.1, 0.6, aa));
    albedo = mix(mix(uPet, uSeam, seam * 0.7), uRail, thin(segD(vWorld.xz, uSA, uSB), 0.5, aa));
    glow = uPet * 0.22;   // the petals are flood-lit white at night
  } else {
    // the petal's deep edge truss: dark steel with light diagonals
    float x = gridL(u + h * 3.0, 6.0, 0.25, au + av) + gridL(u - h * 3.0, 6.0, 0.25, au + av);
    albedo = mix(uTr2, uGrid, min(x, 1.0) * 0.4 * (1.0 - smoothstep(0.3, 1.2, au)));
  }
} else if (kind == 7) {
  // the field: artificial turf, NFL markings (yards in metres), black end zones, 6 ft white border
  float aq = max(max(fwidth(fu), fwidth(fv)), 1e-3);
  float afu = abs(fu), afv = abs(fv);
  vec3 c = mix(uTurf, uTurf2, step(0.5, fract(fu / 9.144)));
  float inF = step(afu, 54.86) * step(afv, 24.38);
  c = mix(c, uEnd, inF * step(45.72, afu));
  float L = thin(abs(afv - 24.33), 0.1, aq) * step(afu, 54.9);
  L = max(L, thin(abs(afu - 54.81), 0.1, aq) * step(afv, 24.38));
  L = max(L, step(24.38, afv) * step(afv, 26.21) * step(afu, 56.7));
  L = max(L, thin(abs(fract(fu / 4.572 + 0.5) - 0.5) * 4.572, 0.1, aq) * step(afu, 45.8) * step(afv, 24.38));
  float tick = thin(abs(fract(fu / 0.9144 + 0.5) - 0.5) * 0.9144, 0.05, aq) * step(afu, 45.72);
  L = max(L, (step(abs(afv - 2.82), 0.3) + step(abs(afv - 23.4), 0.3)) * tick * (1.0 - smoothstep(0.04, 0.12, aq)));
  // yard numbers, painted as two blocks each side of every 10-yard line, 12 yards in from the sideline
  float ten = abs(fract(fu / 9.144 + 0.5) - 0.5) * 9.144;
  L = max(L, step(afu, 41.0) * step(0.35, ten) * step(ten, 1.7) * step(abs(afv - 12.5), 0.9) * 0.95);
  // the 50: a plain white ring at midfield
  L = max(L, thin(abs(length(vec2(fu, fv)) - 4.5), 0.15, aq) * 0.9);
  albedo = mix(c, uLine, L);
} else if (kind == 8) {
  // seats: rows (riser and tread), aisles every 7.5 degrees, vomitory mouths in the lower bowl
  float rise = fl < 0.5 ? 0.38 : (fl < 1.5 ? 0.5 : 0.55);
  float row = fract(h / rise), ra = av / rise;
  vec3 seat = (fl > 0.5 && fl < 1.5) ? uClub : uSeat;
  vec3 c = mix(seat * 0.55, seat, smoothstep(0.45 - ra, 0.6 + ra, row));
  c = mix(c, seat * 0.8, smoothstep(0.3, 1.0, ra));
  float aisleM = abs(fract(deg / 7.5 + 0.5) - 0.5) * 7.5 * 0.017453 * rr;
  c = mix(c, uAisle, thin(aisleM, 0.6, aa) * 0.8);
  if (fl < 0.5) {
    float vm = abs(fract(deg / 15.0) - 0.5) * 15.0 * 0.017453 * rr;   // metres from the middle between aisles
    c = mix(c, uBlack, step(vm, 1.6) * step(abs(h - (uFY - uY0) - 7.0), 1.1));
  }
  // at the window end the club and upper rows are folded into the concourse floor
  albedo = mix(c, uWalk, win * step(0.5, fl));
  glow = albedo * 0.4;
} else if (kind == 9) {
  if (fl < 0.5) {
    // field wall: padded, dark navy, with an LED ribbon along the top
    float rib = step(uFY - uY0 + 0.9, h);
    albedo = mix(uWall, vec3(0.02), rib);
    lit = rib * mix(vec3(0.9, 0.12, 0.1), vec3(0.9), step(0.5, fract(deg / 6.0 + uTime * 0.02))) * 0.55;
  } else if (fl < 1.5) {
    // suite fascias: an LED ribbon at the foot, then dark glass suites with warm lit bays
    float rib = step(abs(h - 15.0), 0.6) + step(abs(h - 29.0), 0.6);
    float bay = step(abs(h - 19.0), 1.8) + step(abs(h - 31.3), 1.0);
    float mul = gridL(deg * 0.017453 * rr, 3.2, 0.15, aa);
    albedo = mix(uSuite, vec3(0.02), rib);
    lit = rib * vec3(0.85, 0.85, 0.9) * 0.5;
    glow = uWarm * bay * (1.0 - mul) * 0.35;
    lit += uWarm * bay * (1.0 - mul) * 0.05;
    albedo = mix(albedo, uWalk, win);
    lit *= 1.0 - win; glow *= 1.0 - win;
  } else {
    // back wall under the roof; at the window end it is the glass, looking out to the city
    float colm = gridL(deg * 0.017453 * rr, 9.0, 0.5, aa);
    vec3 c = mix(uBack, uBack * 1.5, colm);
    float g = max(gridL(deg * 0.017453 * rr, 15.5, 0.3, aa), gridL(h, 6.5, 0.25, av));
    float sky = clamp((h - 14.0) / 48.0, 0.0, 1.0);
    float town = step(h, 24.0 + 16.0 * vnoise(vec2(deg * 3.0, 1.0)) * step(0.35, vnoise(vec2(deg * 1.1, 7.0))));
    vec3 view = mix(mix(uHorizon, uSkyMid, sky), uCity, town);
    vec3 wv = mix(view, uGrid * 0.8, g);
    albedo = mix(c, wv, win);
    lit = win * (1.0 - g) * (view * 0.55 * (1.0 - uNight) + uWarm * town * step(0.82, hash2(floor(vec2(deg * 1.2, h / 3.5)))) * (1.0 - gridL(h, 3.5, 0.4, av)) * 0.6 * uNight);
  }
} else if (kind == 10) {
  albedo = uWalk;
  glow = albedo * 0.35;
} else if (kind == 11) {
  // the halo board's screen: eight video panels (live pictures of the field and crowd, and score panels)
  float hh = clamp((h - 46.0) / 18.0, 0.0, 1.0);
  float pf = fract(deg / 45.0 + 0.25), pid = floor(deg / 45.0 + 0.25 + 8.0);
  float sep = 1.0 - thin(min(pf, 1.0 - pf) * 41.0, 0.35, max(fwidth(pf) * 41.0, 0.02));
  vec3 turf = mix(vec3(0.06, 0.32, 0.07), vec3(0.09, 0.42, 0.1), step(0.5, fract(pf * 7.0 + 0.02 * uTime)));
  vec3 crowd = mix(vec3(0.25, 0.04, 0.05), vec3(0.55, 0.12, 0.12), vnoise(vec2(pf * 90.0, hh * 25.0)));
  vec3 vid = mix(turf, crowd, smoothstep(0.6, 0.66, hh));
  vec3 blue = mix(vec3(0.01, 0.04, 0.25), vec3(0.03, 0.1, 0.5), hh);
  blue = mix(blue, vec3(0.85), step(abs(hh - 0.5), 0.1) * step(abs(pf - 0.5), 0.3) + step(abs(hh - 0.25), 0.04) * step(abs(pf - 0.5), 0.18));
  vec3 scr = mix(vid, blue, step(0.5, mod(pid, 2.0)));
  albedo = vec3(0.03);
  lit = scr * sep * 0.9;
} else if (kind == 12) {
  if (fl < 0.5) {
    // roof underside: dark steel deck and trusses, the sports-light ring just outside the board
    float ar = max(fwidth(rr), 0.02);
    float x = max(gridL(rr, 9.0, 0.35, ar), gridL(deg * 0.017453 * rr, 7.0, 0.3, aa)) * (1.0 - smoothstep(0.4, 1.5, ar));
    albedo = mix(uUnder, uTruss, x * 0.6);
    float e = ocu(vWorld.xz);
    float lamp = step(abs(e - 1.1), 0.012) * step(0.6, fract(deg / 1.5));
    lit = vec3(1.0, 0.96, 0.88) * lamp * 1.4;
  } else {
    // the petal undersides: pale translucent ETFE between dark steel trusses (radial chords every 5.6 degrees,
    // rings every 4 m of rise, lattice diagonals); daylight glows through the panels, the bowl lights them at night
    float ma = abs(fract(deg / 5.625 + 0.5) - 0.5) * 5.625 * 0.017453 * rr, sa = deg * 0.017453 * rr;
    float x = max(thin(ma, 0.35, aa), 0.7 * gridL(h, 4.0, 0.12, av));
    x = max(x, 0.7 * min(1.0, gridL(sa + h * 1.5, 7.0, 0.14, aa + av) + gridL(sa - h * 1.5, 7.0, 0.14, aa + av)));
    x = max(x, thin(segD(vWorld.xz, uSC, uSB), 1.1, aa));   // the main petal-edge trusses
    x *= 1.0 - 0.5 * smoothstep(0.4, 1.5, aa);
    albedo = mix(uPet * 0.85, uRail, x);
    lit = uPet * 0.16 * (1.0 - x) * (1.0 - uNight);
    glow = uPet * 0.3 * (1.0 - x);
  }
} else if (kind == 13) {
  albedo = uPost;
} else {
  // plaza paving: 1.5 m concrete pavers, a darker kerb
  float aw = max(max(fwidth(vWorld.x), fwidth(vWorld.z)), 1e-3);
  float j = max(gridL(vWorld.x, 1.5, 0.03, aw), gridL(vWorld.z, 1.5, 0.03, aw)) * (1.0 - smoothstep(0.03, 0.12, aw));
  albedo = uPave * (0.94 + 0.1 * vnoise(vWorld.xz * 0.12)) * (1.0 - 0.15 * j) * (fl > 0.5 ? 0.8 : 1.0);
}
if (kind >= 7 && kind <= 13) {
  // Inside the bowl: the sun only reaches what sees it through the oculus, and the sky is mostly the roof.
  float tk = (uY0 + uApH - y) / max(uSunDir.y, 0.02);
  float open = (1.0 - smoothstep(0.85, 0.93, ocu(vWorld.xz + uSunDir.xz * tk) / uAp)) * step(0.02, uSunDir.y);
  float s = sunShadow(vWorld, n);
  vec3 full = twoTone(vec3(1.0), n, s), want = twoTone(vec3(1.0), n, min(s, open));
  albedo *= want / max(full, vec3(1e-4));
  shadeK *= mix(0.6, 1.0, 1.0 - smoothstep(0.9, 1.6, ocu(vWorld.xz) / uAp));
  // the stadium lights are on by day too: a touch of fill, much more at night
  if (kind == 7) glow = albedo * 0.45;
  lit += glow * 0.08;
}
emissive += glow * uNight + lit;
`})}var fa={};E0(fa,{build:()=>En,meta:()=>kn,update:()=>Bn});var kn={key:"skyline_downtown",name:"Downtown skyline",osmIds:[...Co,"w1292668916"],keepNames:!0,anchor:[900,1600],facts:["Westin Peachtree Plaza, 220 m glass cylinder (1976)","Truist Plaza 256 m, 191 Peachtree 235 m","Hyatt Regency's blue Polaris dome (1967)","SkyView Atlanta, 61 m Ferris wheel (2013)"],names:[{name:"The Westin Peachtree Plaza",sub:"73 floors, 220 m, 1976",ring:yo("o95")}]},ve=null,ca=0;async function En(b){let{THREE:W}=b,h=xe(b),{style:E,box:g,beam:ot,seat:S,Y:pt}=h,J=A=>b.treeless&&b.treeless.push(new Float32Array(A));ko(b,h),ca=h.count;for(let A of[n0(1400,2112,2232,2249),n0(1400,2105,2107,2121),n0(2105,2131,2107,2249)])J(A);{let rt=42*Math.PI/180,L=Math.sin(rt),dt=-Math.cos(rt),st=-dt,v=L;S(n0(499,515,1742,1758));let K=pt(33.5),ct=27.5,Nt=36,kt=(nt,it,l)=>[507+L*it*Math.sin(nt)+st*l,K+it*Math.cos(nt),1750+dt*it*Math.sin(nt)+v*l];E(Rt.LED,"#ECEEEF");for(let nt=0;nt<Nt;nt++){let it=nt/Nt*Math.PI*2,l=(nt+1)/Nt*Math.PI*2,vt=nt*4.8;ot(kt(it,ct,1.1),kt(l,ct,1.1),.7,vt),ot(kt(it,ct,-1.1),kt(l,ct,-1.1),.7,vt),ot(kt(it,1.5,nt%2?.9:-.9),kt(it,ct,nt%2?1.1:-1.1),.25,vt)}E(Rt.PLAIN,"#E6E8E9"),ot([507-st*2.6,K,1750-v*2.6],[507+st*2.6,K,1750+v*2.6],3.2);for(let nt of[1,-1])for(let it of[1,-1])ot([507+st*nt*2.2,K,1750+v*nt*2.2],[507+L*it*13+st*nt*7,pt(-1),1750+dt*it*13+v*nt*7],1.2);E(Rt.GLASS,"#C9D6DD",.9);for(let nt=0;nt<42;nt++){let it=kt(nt/42*Math.PI*2,ct+1.4,0);ot([it[0],it[1]-1.9,it[2]],[it[0],it[1]+.7,it[2]],2.2)}b.collide.addBox(507,1750,6,4,rt,{top:pt(4),bottom:pt(-2),id:"skyline_downtown:skyview-base"}),J(f0(507,1750,16,12)),E(Rt.PLAIN,"#D9DCDE"),g(Ao([507-L*6-st*4,1750-dt*6-v*4,507+L*6-st*4,1750+dt*6-v*4,507+L*6+st*4,1750+dt*6+v*4,507-L*6+st*4,1750-dt*6+v*4]),pt(-2),pt(4))}ve=h.mesh("skyline_downtown"),b.castShadow(ve);let tt=new W.Group;return tt.add(ve),tt}function Bn(b,W){let h=W.downtown?.shown?ca:1/0;ve.geometry.drawRange.count!==h&&ve.geometry.setDrawRange(0,h)}var ma={};E0(ma,{build:()=>Sn,meta:()=>Pn});var Pn={key:"fox_theatre",name:"Fox Theatre",osmIds:["w208355446"],anchor:[1094,235],facts:["Opened on Christmas Day 1929","Begun as the Yaarab Temple, a Shriners' headquarters","Saved from demolition by a public campaign in the 1970s"]},x0="#CFC1A3",vo="#E4D7B8",ua="#2E2A26",bo=[1093.1,236,1094.5,219.3,1091.2,219,1092.2,205.4,1089.1,205.2,1089.3,201.9,1097.5,202.6,1098.1,195.9,1122.7,197.7,1120,234.5,1106.7,233.5,1106.6,236.5],ha=[1106.6,236.5,1105.8,256.5,1083.2,256.7,1083.6,250.4,1088.9,250.8,1089.8,237.8,1093.1,236],be=[1142.7,216.9,1141.8,228.9,1125.1,227.7,1126,215.7],da=[[1140.6,218.9],[1140,227.1]];async function Sn(b){let W=xe(b),{style:h,quad:E,walls:g,cap:ot,box:S,pyramid:pt,loft:J,beam:tt,Y:A,ring:O,side:rt,panel:L,along:dt}=W,st=O("w208355446");if(!st)return null;let v=[];for(let u=0;u<st.length;u+=2)st[u]>1145?v.push(be[0],be[1]):st[u]<1144&&v.push(st[u],st[u+1]);let K=O("w1341948188");W.blocks("fox_theatre","w208355446",[[v,null,8,Rt.STRIPE,x0],["w1341948188",8,24,Rt.STRIPE,x0],[bo,8,20.2,Rt.STRIPE,x0],[ha,8,16.5,Rt.STRIPE,x0],["w1341948189",8,16.5,Rt.STRIPE,x0],["w1341948190",8,16.5,Rt.STRIPE,x0],[be,8,13,Rt.STRIPE,x0],[n0(1083.4,1089.1,250.7,256.5),16.5,18,Rt.STRIPE,x0],[n0(1099.2,1105.6,250.7,256.4),16.5,18,Rt.STRIPE,x0]]),h(Rt.PLAIN,x0);for(let[u,F]of[[bo,20.2],[ha,16.5],[be,13],[K||bo,K?24:20.2]])dt(u,1.6,(s,d)=>S(n0(s-.4,s+.4,d-.4,d+.4),A(F),A(F+1)));let ct=rt(v,0,1),Nt=rt(v,1,0);function kt(u,F,s,d,N){let P=F*.56,G=d+F*.3,$=-Math.acos(.5/.56),T=F>5?20:12,_=C=>{let H=$+C/T*(Math.PI-2*$);return[1139.5-u-P*Math.cos(H),A(G+P*Math.sin(H)),256.2+u*.0097+N]},q=[1139.5-u,_(0)[1],_(0)[2]],ft=C=>[C[0],A(s),C[2]],p=C=>E(C,[0,0,1],C.map(H=>[H[0],H[1]-W.pad]));p([_(0),q,ft(q),ft(_(0))]),p([q,_(T),ft(_(T)),ft(q)]);for(let C=0;C<T;C+=2)p([q,_(C),_(C+1),_(C+2)])}let nt=45.4;h(Rt.PLAIN,vo),kt(nt,8.6,0,5,.15),h(Rt.PLAIN,"#A48D66"),kt(nt,7.4,0,5,.3),h(Rt.PLAIN,vo),L(v,ct,nt-3.6,nt+3.6,A(5.9),A(6.7),.45),h(Rt.LIT,"#3A3024",12),kt(nt,2.3,.2,3.4,.45);for(let u of[-1,1]){kt(nt+u*2.5,1.5,.2,2.8,.45);for(let s of[0,1.5])kt(nt+u*(.75+s),.9,7.2,8.8-s*.5,.45);let F=nt+u*8;kt(F,2.4,.2,3,.2);for(let s of[-.6,.6])kt(F+s,.8,8.2,9.8,.2),kt(F+s,.4,12.6,14,.2)}let it=(u,F,s)=>{h(Rt.WARM,ua,.6),L(v,u,F,s,A(.9),A(4.4)),h(Rt.PLAIN,"#6B4A32"),L(v,u,F,s,A(4.4),A(5.5))};for(let u=1.6;u<30;u+=5.4)it(ct,u,u+4.2);for(let u=1.2;u<24;u+=5.4)it(Nt,u,u+4.2);let l=be.slice(0,4);h(Rt.WARM,"#4A2F22",.2),L(l,0,1,11,A(.9),A(4.4));let vt=1094.3,mt=251,X=24;h(Rt.PLAIN,vo),g(f0(vt,mt,4.7,X),A(16.5),A(18)),h(Rt.LATTICE,"#8F6A5C",.4);let gt=[[4.9,18],[5.2,19.2],[5.2,20.5],[4.9,21.9],[4.3,23.3],[3.4,24.6],[2.3,25.8],[1.1,26.8],[.15,27.6]];for(let u=0;u+1<gt.length;u++){let[F,s]=gt[u],[d,N]=gt[u+1],P=Math.hypot(N-s,F-d);for(let G=0;G<X;G++){let $=G/X*2*Math.PI,T=(G+1)/X*2*Math.PI,_=($+T)/2,q=(R,V,t)=>[vt+R*Math.cos(V),A(t),mt+R*Math.sin(V)],ft=G*2/3,p=(G+1)*2/3,C=u*.75,H=C+.75;E([q(F,$,s),q(F,T,s),q(d,T,N),q(d,$,N)],[Math.cos(_)*(N-s)/P,(F-d)/P,Math.sin(_)*(N-s)/P],[[ft,C],[p,C],[p,H],[ft,H]])}}h(Rt.PLAIN,"#B08A3C"),tt([vt,A(27.4),mt],[vt,A(29.4),mt],.16),S(n0(vt-.3,vt+.3,mt-.1,mt+.1),A(29),A(29.6));let Et=(u,F,s,d,N,P)=>{let G=d,$=s;for(let[T,_]of[[.94,.35],[.72,.7],[.4,.92]])J(f0(u,F,G,P),A($),f0(u,F,d*T,P),A(s+N*_)),G=d*T,$=s+N*_;pt(f0(u,F,G,P),A($),A(s+N))};h(Rt.RIB,"#7FB0A0",.6),Et(1086.4,253.6,18,2.8,3,16),Et(1102.1,253.5,18,2.8,3,16);for(let[u,F]of da){h(Rt.STRIPE,x0),g(f0(u,F,1.7,8),A(8),A(17.4)),h(Rt.PLAIN,x0),J(f0(u,F,1.7,8),A(17.4),f0(u,F,2.1,8),A(18)),S(f0(u,F,2.1,8),A(18),A(18.8)),g(f0(u,F,1.2,8),A(18.8),A(21.2)),h(Rt.WARM,ua,.4);for(let s=0;s<8;s+=2)L(f0(u,F,1.2,8),s,.2,.72,A(19.2),A(20.7),.12);h(Rt.RIB,"#A79F8C",.4),Et(u,F,21.2,1.35,2,8)}let xt=O("w1341948185");if(xt){h(Rt.LIT,"#8E2026",.4),g(xt,A(4.4),A(7.2)),ot(xt,A(7.2)),h(Rt.LIT,"#F5D9A0",1.6),ot(xt,A(4.4),!1);for(let u=0;u<xt.length/2;u++){let F=Math.hypot(xt[(u*2+2)%xt.length]-xt[u*2],xt[(u*2+3)%xt.length]-xt[u*2+1]);h(Rt.LIT,"#F2CF86",2),L(xt,u,0,F,A(4.4),A(4.9),.13),L(xt,u,0,F,A(6.8),A(7.2),.13),h(Rt.LIT,"#E8E6DE",1),L(xt,u,.4,F-.4,A(5.1),A(6.6),.13)}b.collide.addPolygon(new Float32Array(xt),{top:A(7.2),bottom:A(4.4),id:"fox_theatre:marquee"})}let Q=1144.4,f=219,o={F:[[-.5,-1,-.5,1],[-.5,1,.5,1],[-.5,.1,.35,.1]],O:[[-.5,-.7,-.5,.7],[.5,-.7,.5,.7],[-.5,.7,-.2,1],[-.2,1,.2,1],[.2,1,.5,.7],[-.5,-.7,-.2,-1],[-.2,-1,.2,-1],[.2,-1,.5,-.7]],X:[[-.5,-1,.5,1],[-.5,1,.5,-1]]};h(Rt.LIT,"#B3262B",.55),S(n0(Q-1.1,Q+1.1,f-.35,f+.35),A(8.2),A(19.2)),ot(n0(Q-1.1,Q+1.1,f-.35,f+.35),A(8.2),!1),pt(n0(Q-.8,Q+.8,f-.35,f+.35),A(19.2),A(20.6)),tt([1141,A(17.8),f],[Q-1,A(17.8),f],.3),tt([1141,A(9.5),f],[Q-1,A(9.5),f],.3),h(Rt.LIT,"#D9A93C",1);for(let u of[Q-1.1,Q+1.1])tt([u,A(8.2),f],[u,A(19.4),f],.24);h(Rt.LIT,"#F2E6C0",2);for(let u of[1,-1])"FOX".split("").forEach((F,s)=>{let d=17-s*3.3,N=f+u*.4;for(let[P,G,$,T]of o[F])tt([Q+u*P*1.2,A(d+G*1.15),N],[Q+u*$*1.2,A(d+T*1.15),N],.34)});let c=(u,F,s,d,N)=>b.collide.addCircle(u,F,s,{top:A(N),bottom:A(d),id:"fox_theatre:roof"});c(vt,mt,4.9,16.5,22.5),c(vt,mt,3,22.5,25.5);for(let u of[1086.4,1102.1])c(u,253.55,2.3,18,20.2);for(let[u,F]of da)c(u,F,1.8,8,18.8),c(u,F,1.25,18.8,22.4);b.collide.addBox(Q,f,1.1,.35,0,{top:A(19.2),bottom:A(8.2),id:"fox_theatre:sign"}),b.treeless.push(new Float32Array(n0(1082,1108,256.5,276)),new Float32Array(n0(1141,1152,212,232)));let r=b.world.byId.get("w1341948172");r&&(h(Rt.PLAIN,"#E4E6E4"),pt(f0(1191.9,207.8,5.9,12),r.top+1.05,r.top+7),tt([1191.9,r.top+6.5,207.8],[1191.9,r.top+9.5,207.8],.3),b.collide.addCircle(1191.9,207.8,3,{top:r.top+4,bottom:r.top,id:"fox_theatre:terrace-cone"}));let k=W.mesh("fox_theatre");b.castShadow(k);let Z=new b.THREE.Group;return Z.add(k),Z}export{_o as divine_nine,So as fifth_street_bridge,ma as fox_theatre,Xo as gt_signs,ia as mercedes_benz,qo as new_towers,Io as peters_deck,zo as peterson_hall,Aa as skyline,fa as skyline_downtown};
