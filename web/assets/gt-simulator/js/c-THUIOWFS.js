import{oa as Ta,ra as B1,sa as Ae,ta as Ga,ua as E1}from"./c-KX4LYW6S.js";import{b as Qo}from"./c-JPQCGHAY.js";var Ha={};Qo(Ha,{build:()=>N1,meta:()=>k1});var k1={key:"tech_tower",name:"Tech Tower",osmIds:["w42706709"],anchor:[243.55,253.9],facts:["Built 1887-88 by Bruce & Morgan as the Academic Building","TECH signs since 1918, neon since about 1949","Tradition says the east-facing T is the one to steal","145 ft from the ground floor to the gilded finial"]},to=0,Oo=1,S1=2,F1=3,Wa=4,va=[to,.03,1,.5],To=[to,.03,0,0],Wo=[to,.05,0,0],Eo=[to,.08,0,0],fo=[to,.03,0,0],Jt=[S1,0,0,0],ae=[F1,0,0,0],Jo=239.6,te=247.5,oe=249.95,Vt=257.85,Lt=243.55,Bo=253.9,ee=3.95,Oa=[-2.5,-.83,.83,2.5],L1=[[0,1],[1,0],[0,-1],[-1,0]],z1={T:[[-.725,.725,.45,.75],[-.725,-.58,.22,.45],[.58,.725,.22,.45],[-.21,.21,-.6,.45],[-.45,.45,-.75,-.6]],E:[[-.55,-.13,-.45,.45],[-.725,.62,.45,.75],[-.725,.68,-.75,-.45],[-.13,.35,-.13,.13],[.47,.62,.2,.45],[.53,.68,-.45,-.2],[.22,.35,-.25,.25]],C:[[.45,.62,.2,.6],[.45,.62,-.6,-.2]],H:[[-.6,-.18,-.6,.6],[.18,.6,-.6,.6],[-.18,.18,-.13,.13],[-.725,-.05,.6,.75],[-.725,-.05,-.75,-.6],[.05,.725,.6,.75],[.05,.725,-.75,-.6]]};async function N1(v){let{THREE:g}=v,r=v.world.buildings.find(s=>s.id==="w42706709");if(!r)return null;let C=v.heightAt,u=s=>v.look.lin(s),c=v.collide,e=C(Lt,264.4),n=r.y0-1.5,t=e+19.8,o=e+12.5,y=e+15.6,p=e+24.5,w=e+1.5,P=e+29.2,F=e+30,l={brick:u("#B26048"),trim:u("#ECE9DF"),stone:u("#D8C7AC"),granite:u("#B3AFA4"),roof:u("#6A6C67"),deck:u("#55575A"),copper:u("#9DC3C6"),gold:u("#D9B450"),face:u("#F1EFE8"),side:u("#E0B526"),dark:u("#232527"),lamp:u("#EFE8D6"),tread:u("#C2C3BB"),riser:u("#A3A59D"),cheek:u("#B7B8B0"),cap:u("#CFD0C9"),marble:u("#D9A08C"),ceil:u("#E6E1D6"),navy:u(v.look.GT.navy),gtGold:u(v.look.GT.gold),gravel:u("#7E8791"),edge:u("#313334"),stoneG:u("#C6C3BB"),slab:u("#A9A69E"),penny:u("#B8774A")},B=qa(),f=[];for(let s=0;s<r.ring.length;s+=2)f.push([r.ring[s],r.ring[s+1]]);let S=0;for(let s=0;s<f.length;s++){let d=f[s],m=f[(s+1)%f.length];S+=d[0]*m[1]-m[0]*d[1]}S<0&&f.reverse();for(let[s,d]of[[m=>m>245,231.45],[m=>m<229,238.5]])for(let m=0;m<f.length;m++){let z=f[m],L=f[(m+1)%f.length];if(s(z[0])&&(z[1]-d)*(L[1]-d)<0&&Math.abs(L[0]-z[0])<1){f.splice(m+1,0,[z[0]+(L[0]-z[0])*(d-z[1])/(L[1]-z[1]),d]);break}}let I=f.length,V=[];for(let s=0;s<I;s++){let d=f[s],m=f[(s+1)%I],z=Math.hypot(m[0]-d[0],m[1]-d[1])||1;V.push([(m[1]-d[1])/z,(d[0]-m[0])/z])}let n0=f.map((s,d)=>{let m=V[(d+I-1)%I],z=V[d],L=.5/Math.max(.35,1+m[0]*z[0]+m[1]*z[1]);return[s[0]+(m[0]+z[0])*L,s[1]+(m[1]+z[1])*L]});f.forEach((s,d)=>{s[0]<229&&s[1]===238.5&&(n0[d][1]=238)});let G=(s,d,m,z,L,K,O)=>{B.face([[m[0],L-.45,m[1]],[z[0],L-.45,z[1]],[z[0],L,z[1]],[m[0],L,m[1]]],[K,0,O],l.trim,To),B.face([[s[0],L-.45,s[1]],[d[0],L-.45,d[1]],[z[0],L-.45,z[1]],[m[0],L-.45,m[1]]],[0,-1,0],l.trim,To)};for(let s=0;s<I;s++){let d=f[s],m=f[(s+1)%I],z=(d[0]+m[0])/2,L=(d[1]+m[1])/2;if(z>239.8&&z<247&&L>257.55&&L<259.4)continue;let K=L<231.2&&Math.max(d[1],m[1])<232,O=K?o:z<236.6&&L<238.6?y:t;B.wall(d[0],d[1],m[0],m[1],n,O,l.brick,[Oo,0,Math.hypot(m[0]-d[0],m[1]-d[1]),K?1:V[s][1]>.7?0:4]),G(d,m,n0[s],n0[(s+1)%I],O,V[s][0],V[s][1])}B.wall(236.35,231.5,250.92,231.45,o-.6,t,l.brick,[Oo,0,14.57,4]),G([236.35,231.5],[250.92,231.45],[235.85,231],[251.42,230.95],t,0,-1),Ie(B,228,251.8,238.5,257.6,t,.9,p,.5,l),Ie(B,236.4,251.8,231.4,257.6,t,.9,p,.5,l),Ie(B,251.8,263.5,233.7,250.4,t,.9,e+24.3,.5,l),Ie(B,252,260.85,244,256.85,t,.9,e+24.25,.5,l),Ie(B,236.3,251,221.9,231.45,o,.51,o+3.1,.4,l),Ka(B,[[263.35,243.5],[264.4,243.5],[266.4,245.6],[266.4,248.4],[264.3,250.4],[263.35,250.4]],t,[264.6,t+2.4,246.95],l.roof),Ka(B,[[239.5,221.9],[239.5,220.1],[241.3,218.4],[246.1,218.4],[247.8,220.2],[247.8,221.9]],o,[243.65,o+2.2,221.2],l.roof),Ze(B,"W",226,245.2,256.7,236,t,e+25.95,.4,.3,l,3);let r0=(e+25.95-p)*6.15/(e+25.95-t);B.face([[236,p,250.95-r0],[236,p,250.95+r0],[236,e+25.95,250.95]],[1,0,0],l.brick,Jt),Ze(B,"S",257.45,228,232.5,251.5,t,e+23.6,.3,.3,l,3),Ze(B,"S",256.87,254,260,251.5,t,e+23.1,.3,.25,l,6);let U=e+22,t0=(U-y)/4.6,I0=t+.45;Ze(B,"N",231.4,228,236.4,238.5,y,U,.4,.3,l,7);for(let s of[-1,1])B.face([[232.2+s*(U-I0)/t0,I0,238.5],[232.2,U,238.5],[232.2,U,238+(U-t)/.9]],[s,1,0],l.roof,ae);B.wall(228,238.5,236.4,238.5,y,t,l.brick,Jt),B.wall(236.4,238.5,236.4,231.45,y,t,l.brick,Jt),G([228,238.5],[236.4,238.5],[227.5,238],[235.9,238],t,0,-1),G([236.4,238.5],[236.4,231.45],[235.9,238],[235.85,231],t,-1,0),B.cyl(227.75,256.95,.9,n,t+1,12,l.brick,Jt),B.cyl(227.75,256.95,1.02,t+.6,t+1.15,12,l.trim,To,!0),B.cone(227.75,256.95,1.08,t+1.15,e+25.6,12,l.trim,To),B.cyl(227.75,256.95,.04,e+25.4,e+26.4,4,l.dark,fo);for(let[s,d,m]of[[237.6,233.6,e+27.6],[257.8,236.4,e+25.6]])B.box(s-.45,s+.45,y,m-.5,d-.7,d+.7,l.brick,Jt,!1),B.box(s-.6,s+.6,m-.5,m,d-.85,d+.85,l.brick,Jt,!0,!0),B.face([[s-.35,m+.01,d-.6],[s+.35,m+.01,d-.6],[s+.35,m+.01,d+.6],[s-.35,m+.01,d+.6]],[0,1,0],l.dark,fo);B.wall(Jo,Vt,te,Vt,n,P,l.brick,[Oo,0,7.9,2],[0,0,1]),B.wall(te,oe,Jo,oe,n,P,l.brick,[Oo,0,7.9,2],[0,0,-1]),B.wall(Jo,oe,Jo,Vt,n,P,l.brick,[Oo,0,7.9,2],[-1,0,0]),B.wall(te,Vt,te,oe,n,P,l.brick,[Oo,0,7.9,2],[1,0,0]);for(let[s,d]of[[Jo,oe],[te,oe],[Jo,Vt],[te,Vt]]){let m=s<Lt?1:-1,z=d<Bo?1:-1,L=s-.18*m,K=s+.9*m,O=d-.18*z,$=d+.9*z;B.box(Math.min(L,K),Math.max(L,K),n,e+28.55,Math.min(O,$),Math.max(O,$),l.brick,Jt,!1)}B.box(Jo-.35,te+.35,P,P+.4,oe-.35,Vt+.35,l.trim,To,!1,!0),B.box(Jo-.65,te+.65,P+.4,F,oe-.65,Vt+.65,l.trim,To,!0,!0);let q0=e+41.5,j0=s=>3.8*(q0-s)/(q0-F);for(let[s,d]of L1){let m=d,z=-s,L=(w0,K0,J0)=>[Lt+s*J0+m*w0,K0,Bo+d*J0+z*w0];B.face([L(-3.8,F,3.8),L(3.8,F,3.8),[Lt,q0,Bo]],[s,.33,d],l.copper,[Wa,0,0,0],[-3.8,3.8,0]);let K=F+2.75,O=F+4.1,$=1.4;B.face([L(-$,F,3.85),L($,F,3.85),L($,K,3.85),L(0,O,3.85),L(-$,K,3.85)],[s,0,d],l.brick,[Oo,0,2*$,5],[0,2*$,2*$,$,0]);for(let w0 of[-1,1]){B.face([L($*w0,F,3.85),L($*w0,K,3.85),L($*w0,K,j0(K)),L($*w0,F,j0(F))],[m*w0,0,z*w0],l.brick,Jt),B.face([L(($+.15)*w0,K-.1,3.95),L(0,O+.15,3.95),L(0,O+.15,j0(O+.15)),L(($+.15)*w0,K-.1,j0(K-.1))],[m*w0,1,z*w0],l.copper,[Wa,0,0,0],[($+.15)*w0,0,0,($+.15)*w0]),B.face([L(($+.15)*w0,K-.1,3.9),L(0,O+.15,3.9),L(0,O-.12,3.9),L(($+.15)*w0,K-.37,3.9)],[s,0,d],l.trim,To);let K0=L(1.7*w0,0,3.5);B.cyl(K0[0],K0[2],.3,F,F+3.2,8,l.brick,Jt),B.cyl(K0[0],K0[2],.37,F+3.2,F+3.38,8,l.trim,va,!0),B.cone(K0[0],K0[2],.37,F+3.38,F+4.05,8,l.trim,va)}for(let w0=0;w0<4;w0++){if(s===1&&w0===0)continue;let K0=L(Oa[w0],0,ee+.45);Va(B,"TECH"[w0],[K0[0],e+31.1,K0[2]],[m,0,z],[s,0,d],l)}let R0=(w0,K0,J0,bt,tt,i)=>{let k=L(w0,0,tt),R=L(K0,0,i);B.box(Math.min(k[0],R[0]),Math.max(k[0],R[0]),J0,bt,Math.min(k[2],R[2]),Math.max(k[2],R[2]),l.dark,fo,!0,!0)};R0(-3.2,3.2,e+30.3,e+30.4,ee+.4,ee+.5);for(let w0 of[-1,1])R0(2.5*w0-.04,2.5*w0+.04,F,e+30.3,ee+.41,ee+.49)}for(let[s,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.cyl(Lt+3.62*s,Bo+3.62*d,.28,F,F+1.4,8,l.brick,Jt),B.cone(Lt+3.62*s,Bo+3.62*d,.34,F+1.4,F+2.4,8,l.trim,va);let X=[to,.06,0,0];B.cyl(Lt,Bo,.06,q0-.4,q0+1.8,6,l.gold,X);for(let[s,d,m]of[[.22,41.95,.3],[.13,42.75,.17]])B.cone(Lt,Bo,s,e+d,e+d+m,8,l.gold,X),B.cone(Lt,Bo,s,e+d,e+d-m,8,l.gold,X);let Z=240.3,q=246.8,c0=259.2,j=259.6,x0=e+4.2,h0=e+6;B.box(239.3,247.8,n,w,Vt,261.7,l.granite,Eo),B.box(Z,241.1,w,h0,Vt,j,l.brick,Jt,!1),B.box(246,q,w,h0,Vt,j,l.brick,Jt,!1);for(let s of[242.2,244.9])for(let d=0;d<10;d++){let m=Math.PI*(1-d/10),z=Math.PI*(1-(d+1)/10),L=[s+Math.cos(m)*1.1,x0+Math.sin(m)*1.1],K=[s+Math.cos(z)*1.1,x0+Math.sin(z)*1.1];B.face([[L[0],L[1],j],[K[0],K[1],j],[K[0],h0,j],[L[0],h0,j]],[0,0,1],l.brick,Jt),B.face([[L[0],L[1],c0],[K[0],K[1],c0],[K[0],K[1],j],[L[0],L[1],j]],[s-(L[0]+K[0])/2,x0-(L[1]+K[1])/2,0],l.brick,Jt)}B.face([[243.3,x0,j],[243.8,x0,j],[243.8,h0,j],[243.3,h0,j]],[0,0,1],l.brick,Jt),B.box(243.27,243.83,w,w+.25,259.12,259.68,l.cap,Wo),B.cyl(243.55,259.4,.2,w+.25,x0-.22,10,l.marble,[to,.1,0,0]),B.box(243.22,243.88,x0-.22,x0,259.07,259.73,l.trim,To,!0,!0),B.box(Z-.05,q+.05,h0,e+6.95,Vt,j+.05,l.brick,Jt,!1,!0),B.face([[241,h0+.2,j+.07],[246.1,h0+.2,j+.07],[246.1,h0+.68,j+.07],[241,h0+.68,j+.07]],[0,0,1],l.stone,Wo);for(let[s,d]of[[Z-.03,241.13],[245.97,q+.03]])B.box(s,d,x0-.28,x0,j-.5,j+.03,l.stone,Wo,!1,!1);B.box(Z-.35,q+.35,e+6.95,e+7.35,Vt,j+.45,l.trim,To,!0,!0),B.face([[241.1,e+5.6,Vt],[246,e+5.6,Vt],[246,e+5.6,c0],[241.1,e+5.6,c0]],[0,-1,0],l.ceil,[to,0,0,.35]);let J=(s,d,m,z,L=4)=>{let K=-1e9;for(let O=0;O<=L;O++)for(let $=0;$<=2;$++)K=Math.max(K,C(s+(d-s)*O/L,m+(z-m)*$/2));return K},A0=J(242.15,244.95,264.2,264.8)+.03;ba(B,c,l,Lt,261.7,0,1,2.8,w,A0,2.5),ba(B,c,l,239.3,259.85,-1,0,1.9,w,J(236.2,236.8,258.9,260.8)+.03,2.5),ba(B,c,l,247.8,259.85,1,0,1.9,w,J(250.3,250.9,258.9,260.8)+.03,2.5);for(let s of[242.3,244.8]){ga(B,[s,w+.92,261.75],[s,A0+.92,264.15],.05,l.dark,fo);for(let[d,m]of[[261.8,w],[264.05,A0]])B.cyl(s,d,.025,m-.1,m+.92,4,l.dark,fo)}for(let s of[239.7,247.4])_a(B,s,w,261.3,l,!0,3);let F0=Lt-2.15,B0=Lt+2.15,W0=.4,k0=269,Q0=278.3,S0=22,U0=(Q0-k0)/S0,p0=J(F0-W0,B0+W0,267.6,k0)+.08,pt=J(F0,B0,Q0,Q0+.6)+.02,ct=[],b=[];for(let s=0;s<S0;s++)ct.push(J(F0-W0,B0+W0,k0+s*U0,k0+(s+1)*U0)+.08),b.push(p0+(pt-p0)*(s+1)/(S0+1));for(let s=0;s<500;s++)for(let d=0;d<S0;d++)b[d]=Math.max(ct[d],.5*((d?b[d-1]:p0)+(d<S0-1?b[d+1]:pt)));let N=s=>.5*((s?b[s-1]:p0)+(s<S0?b[s]:pt)),Q=pt-1.2,i0=p0;for(let s=0;s<=4;s++)for(let d of[267.6,k0])i0=Math.min(i0,C(F0-W0+(B0-F0+2*W0)*s/4,d)-.02);B.box(F0-W0,B0+W0,i0-.6,i0,267.6,k0,l.tread,Eo),B.face([[F0,i0,k0],[B0,i0,k0],[B0,b[0],k0],[F0,b[0],k0]],[0,0,-1],l.riser,Eo);for(let s=0;s<S0;s++){let d=k0+s*U0,m=d+U0,z=b[s],L=(s<S0-1?b[s+1]:pt)-.3;B.face([[F0,z,d],[B0,z,d],[B0,z,m],[F0,z,m]],[0,1,0],l.tread,Eo),B.face([[F0,L,m],[B0,L,m],[B0,z,m],[F0,z,m]],[0,0,1],l.riser,Eo);let K=s===S0-1?.25:0;c.addBox(Lt,(d+m-K)/2,2.15,(U0-K)/2,0,{top:z,bottom:z-2,id:"tech_tower:stair"}),K&&c.addBox(Lt,m-K/2,2.15,K/2,0,{top:z-.1,bottom:z-2,id:"tech_tower:stair"})}for(let s=0;s<8;s++)for(let d=0;d<4;d++){let m=Q0+.1*s,z=F0+d*1.075,L=J(z,z+1.075,m,m+.1,6);c.addBox(z+.5375,m+.05,.5375,.05,0,{top:L+.07,bottom:L-1.43,id:"tech_tower:stair"})}for(let[s,d]of[[F0-W0,F0],[B0,B0+W0]])for(let m=0;m<S0;m++){let z=k0+m*U0,L=z+U0,K=N(m)+.6,O=N(m+1)+.6;B.face([[s,Q,z],[s,Q,L],[s,O,L],[s,K,z]],[-1,0,0],l.cheek,Eo),B.face([[d,Q,z],[d,Q,L],[d,O,L],[d,K,z]],[1,0,0],l.cheek,Eo),B.face([[s,K,z],[d,K,z],[d,O,L],[s,O,L]],[0,1,0],l.cap,Eo),c.addBox((s+d)/2,(z+L)/2,W0/2,U0/2,0,{top:Math.max(K,O),bottom:Q,id:"tech_tower:cheek"})}for(let s of[F0-W0/2,B0+W0/2])for(let[d,m]of[[k0+.35,0],[Q0-.35,S0]]){let z=N(m)+.95;B.box(s-.4,s+.4,Q,z,d-.4,d+.4,l.cheek,Eo),B.box(s-.47,s+.47,z,z+.12,d-.47,d+.47,l.cap,Eo,!0,!0),_a(B,s,z+.12,d,l,m>0,m>0?3:4.3),c.addBox(s,d,.47,.47,0,{top:z+.12,bottom:Q,id:"tech_tower:pedestal",walkable:!1})}let g0=[];for(let s=0;s<=S0;s++)g0.push([Lt,N(s)+.9,k0+s*U0]);for(let s=0;s<S0;s++)ga(B,g0[s],g0[s+1],.06,l.dark,fo),ga(B,[Lt,g0[s][1]-.62,g0[s][2]],[Lt,g0[s+1][1]-.62,g0[s+1][2]],.04,l.dark,fo),c.addBox(Lt,k0+(s+.5)*U0,.05,U0/2,0,{top:Math.max(g0[s][1],g0[s+1][1]),bottom:b[s],id:"tech_tower:rail",walkable:!1});for(let s=0;s<S0;s+=3)B.cyl(Lt,k0+(s+.5)*U0,.025,b[s],(g0[s][1]+g0[s+1][1])/2,4,l.dark,fo);let z0=221.4,_0=231.1,O0=287*Math.PI/180,M0=Math.sin(O0),Z0=-Math.cos(O0),D0=Math.cos(O0),C0=Math.sin(O0),s0=J(z0-1.1,z0+1.1,_0-1.1,_0+1.1)+.03,b0=(s,d,m)=>[z0+D0*s+M0*d,m,_0+C0*s+Z0*d],V0=[];for(let s=0;s<12;s++){let d=s/12*Math.PI*2,m=b0(Math.cos(d)*1.1,Math.sin(d)*.8,0);m[1]=C(m[0],m[2])+.03,V0.push(m)}B.face(V0,[0,1,0],l.gravel,[to,-.3,0,0]);for(let s=0;s<12;s++){let d=V0[s],m=V0[(s+1)%12];B.face([[d[0],d[1]-.12,d[2]],[m[0],m[1]-.12,m[2]],[m[0],m[1]+.025,m[2]],[d[0],d[1]+.025,d[2]]],[(d[0]+m[0])/2-z0,0,(d[2]+m[2])/2-_0],l.edge,fo)}let h=(s,d,m,z,L,K,O,$)=>{B.face([b0(s,z,L+K),b0(d,z,L+K),b0(d,m,L+O),b0(s,m,L+O)],[M0*.3,1,Z0*.3],$,Wo),B.face([b0(s,z,L),b0(d,z,L),b0(d,z,L+K),b0(s,z,L+K)],[M0,0,Z0],$,Wo),B.face([b0(s,m,L),b0(d,m,L),b0(d,m,L+O),b0(s,m,L+O)],[-M0,0,-Z0],$,Wo),B.face([b0(s,m,L),b0(s,z,L),b0(s,z,L+K),b0(s,m,L+O)],[-D0,0,-C0],$,Wo),B.face([b0(d,m,L),b0(d,z,L),b0(d,z,L+K),b0(d,m,L+O)],[D0,0,C0],$,Wo)};h(-.45,.45,-.275,.275,s0-.05,.17,.17,l.slab),h(-.375,.375,-.255,.115,s0+.12,.15,.3,l.stoneG),B.face([b0(-.33,.25,s0+.13),b0(.37,.25,s0+.13),b0(.37,.125,s0+.13),b0(-.33,.125,s0+.13)],[0,1,0],l.penny,[to,-.45,0,0]);for(let[s,d]of[[-.2,.05],[.04,-.06],[.19,.03],[-.06,-.15],[.27,-.1],[-.29,-.08],[.11,.06]]){let m=s0+.12+.15+(.115-d)/.37*.15+.006;B.face([b0(s-.02,d+.02,m-.0075),b0(s+.02,d+.02,m-.0075),b0(s+.02,d-.02,m+.0075),b0(s-.02,d-.02,m+.0075)],[M0*.35,1,Z0*.35],l.penny,Wo)}let M=v.look.litMaterial({vertexColors:!0,side:g.DoubleSide,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:D1,fragmentMain:I1,uniforms:{uY0:{value:e},uMortar:{value:v.look.linV("#CBC2B2")},uGlass:{value:v.look.linV("#3E4F5C")},uFrame:{value:v.look.linV("#ECEAE2")},uStone:{value:v.look.linV("#D8C7AC")},uGranite:{value:v.look.linV("#8A857D")},uTerra:{value:v.look.linV("#B46247")},uDoor:{value:v.look.linV("#2A2C2E")}}}),x=new g.Group,a=new g.Mesh(B.build(g),M);a.matrixAutoUpdate=!1,a.name="tech_tower",x.add(a);let A=qa();Va(A,"T",[0,0,0],[-1,0,0],[0,0,-1],l);let D=new g.Mesh(A.build(g),M);D.name="tech_tower:T",D.position.set(Lt+ee+.45,e+31.1,Bo-Oa[0]),D.rotation.y=-Math.PI/2,x.add(D),v.castShadow(x);let H=[];for(let s of f)s[1]>258.3&&s[0]>239&&s[0]<248||H.push(s[0],s[1]);c.addPolygon(new Float32Array(H),{top:t,bottom:n-2,id:"tech_tower:main"}),c.addBox(Lt,Bo,ee,ee,0,{top:F,bottom:n-2,id:"tech_tower:tower"}),c.addBox(Lt,Bo,3.8,3.8,0,{top:e+36,bottom:F-.1,id:"tech_tower:spire",walkable:!1}),c.addBox(Lt,(Vt+261.7)/2,4.25,(261.7-Vt)/2,0,{top:w,bottom:n-2,id:"tech_tower:porch"});for(let s of[(Z+241.1)/2,(246+q)/2])c.addBox(s,(Vt+j)/2,.4,(j-Vt)/2,0,{top:e+7.35,bottom:n-2,id:"tech_tower:portico"});return c.addBox(Lt,(Vt+j)/2,3.25,(j-Vt)/2,0,{top:e+7.35,bottom:e+5.3,id:"tech_tower:portico"}),c.addCircle(243.55,259.4,.22,{top:x0,bottom:w-1,id:"tech_tower:column",walkable:!1},8),c.addBox(z0,_0,.45,.275,-O0,{top:s0+.42,bottom:s0-.5,id:"tech_tower:grave",walkable:!1}),v.treeless.push(new Float32Array([236,257.5,251,257.5,251,278.4,236,278.4]),new Float32Array([z0-1.6,_0-1.6,z0+1.6,_0-1.6,z0+1.6,_0+1.6,z0-1.6,_0+1.6]),new Float32Array([247.4,280.5,251.4,280.5,251.4,284.5,247.4,284.5]),new Float32Array([286.3,301.8,292.3,301.8,292.3,307.8,286.3,307.8]),new Float32Array([305.1,323.6,307.1,323.6,307.1,325.6,305.1,325.6])),v.anchors.techTowerT={object:D,pos:D.position.clone(),face:Math.PI/2},v.anchors.sidewaysGrave={pos:new g.Vector3(z0,s0+.3,_0)},x}function Ie(v,g,r,C,u,c,e,n,t,o){g-=t,r+=t,C-=t,u+=t;let y=Math.min((n-c)/e,(r-g)/2,(u-C)/2),p=c+y*e,w=g+y,P=r-y,F=C+y,l=u-y;v.face([[g,c,C],[r,c,C],[P,p,F],[w,p,F]],[0,1,-1],o.roof,ae),v.face([[r,c,u],[g,c,u],[w,p,l],[P,p,l]],[0,1,1],o.roof,ae),v.face([[g,c,u],[g,c,C],[w,p,F],[w,p,l]],[-1,1,0],o.roof,ae),v.face([[r,c,C],[r,c,u],[P,p,l],[P,p,F]],[1,1,0],o.roof,ae),P-w>.01&&l-F>.01&&v.face([[w,p,F],[P,p,F],[P,p,l],[w,p,l]],[0,1,0],o.deck,[to,.06,0,0])}function Ka(v,g,r,C,u){let c=g.map(([e,n])=>{let t=e-C[0],o=n-C[2],y=Math.hypot(t,o)||1;return[e+t/y*.4,n+o/y*.4]});for(let e=0;e<c.length;e++){let n=c[e],t=c[(e+1)%c.length];v.face([[n[0],r,n[1]],[t[0],r,t[1]],C],[(n[0]+t[0])/2-C[0],1,(n[1]+t[1])/2-C[2]],u,ae)}}function Ze(v,g,r,C,u,c,e,n,t,o,y,p){let w=g==="W"||g==="E",P=g==="W"||g==="N"?-1:1,F=(V,n0,G)=>w?[G,n0,V]:[V,n0,G],l=(C+u)/2,B=(n-e)/(l-C+t),f=r+P*o,S=e+t*B,I=w?[P,0,0]:[0,0,P];v.face([F(C-t,e,f),F(C-t,e,c),F(l,n,c),F(l,n,f)],w?[0,1,-1]:[-1,1,0],y.roof,ae),v.face([F(u+t,e,f),F(u+t,e,c),F(l,n,c),F(l,n,f)],w?[0,1,1]:[1,1,0],y.roof,ae),v.face([F(C,e,r),F(u,e,r),F(u,S,r),F(l,n,r),F(C,S,r)],I,y.brick,[Oo,0,u-C,p],[0,u-C,u-C,l-C,0]);for(let V of[C-t,u+t])v.face([F(V,e,f),F(l,n,f),F(l,n-.3,f),F(V,e-.3,f)],I,y.trim,To)}function ba(v,g,r,C,u,c,e,n,t,o,y){let p=Math.max(2,Math.round((t-o)/.17)),w=(t-o)/p,P=y/(p-1),F=Math.abs(c)*P/2+Math.abs(e)*n/2,l=Math.abs(e)*P/2+Math.abs(c)*n/2;for(let B=1;B<p;B++){let f=t-B*w,S=C+c*(B-.5)*P,I=u+e*(B-.5)*P;v.box(S-F,S+F,o-.6,f,I-l,I+l,r.tread,Eo),g.addBox(S,I,F,l,0,{top:f,bottom:f-2,id:"tech_tower:steps"})}}function _a(v,g,r,C,u,c,e){if(v.box(g-.17,g+.17,r,r+.3,C-.17,C+.17,u.dark,fo),v.cyl(g,C,.06,r+.3,r+e,6,u.dark,fo),v.box(g-.2,g+.2,r+e-.04,r+e+.03,C-.2,C+.2,u.dark,fo,!0,!0),v.box(g-.14,g+.14,r+e+.03,r+e+.5,C-.14,C+.14,u.lamp,[to,0,0,2.2],!1),v.cone(g,C,.26,r+e+.5,r+e+.78,4,u.dark,fo,Math.PI/4),!!c)for(let n of[1,-1]){v.box(Math.min(g,g+.66*n),Math.max(g,g+.66*n),r+2.7,r+2.74,C-.02,C+.02,u.dark,fo);let t=g+.09*n,o=g+.62*n,[y,p]=n>0?[u.navy,u.gtGold]:[u.gtGold,u.navy];v.face([[t,r+1.85,C],[o,r+1.85,C],[o,r+2.68,C],[t,r+2.68,C]],[0,0,1],y,[to,0,0,0]),v.face([[t,r+1.62,C],[o,r+1.62,C],[o,r+1.85,C],[t,r+1.85,C]],[0,0,1],p,[to,0,0,0])}}function ga(v,g,r,C,u,c){let e=r[0]-g[0],n=r[2]-g[2],t=Math.hypot(e,n)||1,o=-n/t*(C/2),y=e/t*(C/2),p=C/2,w=(P,F,l)=>[P[0]+o*F,P[1]+p*l,P[2]+y*F];v.face([w(g,-1,1),w(g,1,1),w(r,1,1),w(r,-1,1)],[0,1,0],u,c),v.face([w(g,-1,-1),w(g,1,-1),w(r,1,-1),w(r,-1,-1)],[0,-1,0],u,c),v.face([w(g,1,-1),w(g,1,1),w(r,1,1),w(r,1,-1)],[o,0,y],u,c),v.face([w(g,-1,-1),w(g,-1,1),w(r,-1,1),w(r,-1,-1)],[-o,0,-y],u,c)}function Va(v,g,r,C,u,c){let e=(S,I,V)=>[r[0]+C[0]*S*.9+u[0]*V,r[1]+I*.9,r[2]+C[2]*S*.9+u[2]*V],n=[to,0,.6,1],t=[to,0,1,.9],o=-.15,y=.15,p=(S,I,V)=>v.face(S,I,V?c.face:c.side,V?n:t),w=(S,I)=>[C[0]*S,I,C[2]*S];for(let[S,I,V,n0]of z1[g])p([e(S,V,y),e(I,V,y),e(I,n0,y),e(S,n0,y)],u,!0),p([e(S,V,o),e(S,V,y),e(S,n0,y),e(S,n0,o)],w(-1,0),!1),p([e(I,V,o),e(I,V,y),e(I,n0,y),e(I,n0,o)],w(1,0),!1),p([e(S,n0,o),e(I,n0,o),e(I,n0,y),e(S,n0,y)],[0,1,0],!1),p([e(S,V,o),e(I,V,o),e(I,V,y),e(S,V,y)],[0,-1,0],!1);if(g!=="C")return;let P=10,F=40*Math.PI/180,l=320*Math.PI/180,B=S=>[.72*Math.cos(S),.75*Math.sin(S)],f=S=>[.32*Math.cos(S),.42*Math.sin(S)];for(let S=0;S<P;S++){let I=F+(l-F)*S/P,V=F+(l-F)*(S+1)/P,n0=(I+V)/2,G=B(I),r0=B(V),U=f(I),t0=f(V);p([e(G[0],G[1],y),e(r0[0],r0[1],y),e(t0[0],t0[1],y),e(U[0],U[1],y)],u,!0),p([e(G[0],G[1],o),e(r0[0],r0[1],o),e(r0[0],r0[1],y),e(G[0],G[1],y)],w(Math.cos(n0),Math.sin(n0)),!1),p([e(U[0],U[1],o),e(t0[0],t0[1],o),e(t0[0],t0[1],y),e(U[0],U[1],y)],w(-Math.cos(n0),-Math.sin(n0)),!1)}for(let[S,I]of[[F,1],[l,-1]]){let V=B(S),n0=f(S);p([e(n0[0],n0[1],o),e(V[0],V[1],o),e(V[0],V[1],y),e(n0[0],n0[1],y)],w(Math.sin(S)*I,-Math.cos(S)*I),!1)}}function qa(){let v=[],g=[],r=[],C=[],u=[],c=0,e={face(n,t,o,y,p){let w=0,P=0,F=0;for(let S=0;S<n.length;S++){let I=n[S],V=n[(S+1)%n.length];w+=(I[1]-V[1])*(I[2]+V[2]),P+=(I[2]-V[2])*(I[0]+V[0]),F+=(I[0]-V[0])*(I[1]+V[1])}let l=w*t[0]+P*t[1]+F*t[2]<0,B=(l?-1:1)/(Math.hypot(w,P,F)||1),f=c;for(let S=0;S<n.length;S++){let I=n[S];v.push(I[0],I[1],I[2]),g.push(w*B,P*B,F*B),r.push(o.r,o.g,o.b),C.push(y[0],p?p[S]:y[1],y[2],y[3]),c++}for(let S=1;S<n.length-1;S++)l?u.push(f,f+S+1,f+S):u.push(f,f+S,f+S+1)},wall(n,t,o,y,p,w,P,F,l){let B=Math.hypot(o-n,y-t);e.face([[n,p,t],[o,p,y],[o,w,y],[n,w,t]],l||[y-t,0,n-o],P,F,F[0]===Oo?[0,B,B,0]:null)},box(n,t,o,y,p,w,P,F,l=!0,B=!1){e.face([[n,o,p],[n,o,w],[n,y,w],[n,y,p]],[-1,0,0],P,F),e.face([[t,o,p],[t,o,w],[t,y,w],[t,y,p]],[1,0,0],P,F),e.face([[n,o,p],[t,o,p],[t,y,p],[n,y,p]],[0,0,-1],P,F),e.face([[n,o,w],[t,o,w],[t,y,w],[n,y,w]],[0,0,1],P,F),l&&e.face([[n,y,p],[t,y,p],[t,y,w],[n,y,w]],[0,1,0],P,F),B&&e.face([[n,o,p],[t,o,p],[t,o,w],[n,o,w]],[0,-1,0],P,F)},cyl(n,t,o,y,p,w,P,F,l=!1){let B=[];for(let f=0;f<w;f++){let S=f/w*Math.PI*2;B.push([n+Math.cos(S)*o,t+Math.sin(S)*o])}for(let f=0;f<w;f++){let S=B[f],I=B[(f+1)%w];e.face([[S[0],y,S[1]],[I[0],y,I[1]],[I[0],p,I[1]],[S[0],p,S[1]]],[(S[0]+I[0])/2-n,0,(S[1]+I[1])/2-t],P,F)}l&&e.face(B.map(f=>[f[0],p,f[1]]),[0,1,0],P,F)},cone(n,t,o,y,p,w,P,F,l=0){for(let B=0;B<w;B++){let f=l+B/w*Math.PI*2,S=l+(B+1)/w*Math.PI*2,I=(f+S)/2;e.face([[n+Math.cos(f)*o,y,t+Math.sin(f)*o],[n+Math.cos(S)*o,y,t+Math.sin(S)*o],[n,p,t]],[Math.cos(I),o/(p-y),Math.sin(I)],P,F)}},build(n){let t=new n.BufferGeometry;return t.setAttribute("position",new n.Float32BufferAttribute(v,3)),t.setAttribute("normal",new n.Float32BufferAttribute(g,3)),t.setAttribute("color",new n.Float32BufferAttribute(r,3)),t.setAttribute("aK",new n.Float32BufferAttribute(C,4)),t.setIndex(c>65535?new n.Uint32BufferAttribute(u,1):new n.Uint16BufferAttribute(u,1)),t.computeBoundingSphere(),t}};return e}var D1=`
varying vec4 vK;
uniform float uY0;
uniform vec3 uMortar, uGlass, uFrame, uStone, uGranite, uTerra, uDoor;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
// Window opening: signed distance (negative inside). x from the window centre, y0 sill, y1 head (crown if arched).
float winD(float x, float y, float hw, float y0, float y1, float arch) {
  if (arch > 0.5) return max(length(vec2(x, max(y - (y1 - hw), 0.0))) - hw, y0 - y);
  return max(abs(x) - hw, max(y0 - y, y - y1));
}
vec3 brick(vec2 q, vec3 base, float au, float ay) {
  float c = q.y / 0.0677, row = floor(c);
  float bu = q.x / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  vec3 br = base * (0.92 + 0.14 * vnoise(q * 0.35));
  vec3 brD = br * (0.84 + 0.3 * hash2(vec2(floor(bu), row)));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.006, ay), thin(gridD(bu, 1.0) * 0.203, 0.006, au));
  return mix(mix(br, uMortar, 0.07), mix(brD, uMortar, joint), fineB);
}
`,I1=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float y = P.y - uY0;
float ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
if (kind < 0.5) {
  float m = vK.y >= 0.0 ? vnoise(P.xz * 3.1 + P.y * 2.3) : hash2(floor(P.xz * 24.0 + P.y * 11.0));
  albedo = base * (1.0 + abs(vK.y) * (2.0 * m - 1.0));
  if (vK.w > 0.0) {
    albedo *= 1.0 - 0.5 * uNight * (1.0 - vK.z);
    emissive += mix(vec3(1.0, 0.74, 0.42), base, vK.z) * vK.w * uNight;
  }
} else if (kind < 1.5) {
  // ---------------- brick walls: granite base, stone bands, white-framed windows (rows per layout), warm at night
  float u = vK.y, L = vK.z, lay = floor(vK.w + 0.5);
  float au = max(fwidth(u), 1e-4);
  albedo = brick(vec2(u, P.y), base, au, ay);
  vec3 gran = uGranite * (0.7 + 0.5 * hash2(floor(vec2(u / 0.62 + 0.5 * floor(P.y / 0.31), P.y / 0.31))));
  albedo = mix(albedo, gran, 1.0 - inside(y, 1.3, 1e5, ay));
  albedo = mix(albedo, uStone, inside(y, 1.12, 1.34, ay));
  if (lay < 2.5 || lay == 4.0) albedo = mix(albedo, uStone, max(max(inside(y, 2.28, 2.5, ay), inside(y, 6.88, 7.1, ay)), inside(y, 11.48, 11.7, ay)));
  float hw = 0.0, y0 = 0.0, y1 = 0.0, arch = 0.0, bay = lay == 4.0 ? 2.9 : 2.1, lights = 1.0, row = 0.0, ok = 1.0;
  if (lay == 0.0 || lay == 4.0) {
    if (y < 1.6) { hw = 0.45; y0 = -1.6; y1 = 0.6; ok = step(3.5, lay); }
    else if (y < 6.2) { hw = 0.5; y0 = 2.5; y1 = 5.3; row = 1.0; }
    else if (y < 10.6) { hw = 0.5; y0 = 7.1; y1 = 9.7; row = 2.0; }
    else if (y < 15.2) { hw = 0.5; y0 = 11.7; y1 = 14.3; arch = 1.0; row = 3.0; }
    else { hw = 0.3; y0 = 16.3; y1 = 17.9; row = 4.0; }
  } else if (lay == 1.0) {
    bay = 2.35;   // chapel: one double-height storey of tall round-arched windows over the basement
    if (y < 1.6) { hw = 0.45; y0 = -1.6; y1 = 0.6; }
    else { hw = 0.8; y0 = 4.2; y1 = 10.3; arch = 1.0; row = 2.0; }
  } else if (lay == 2.0) {
    bay = 0.0; lights = 3.0;
    if (y < 6.4) { hw = 0.75; y0 = 1.5; y1 = 5.0; arch = 1.0; lights = 1.0; row = 5.0; }
    else if (y < 10.6) { hw = 1.5; y0 = 7.1; y1 = 9.7; row = 6.0; }
    else if (y < 15.0) { hw = 1.5; y0 = 11.7; y1 = 14.3; row = 7.0; }
    else if (y < 22.0) { hw = 1.8; y0 = 15.6; y1 = 20.6; arch = 1.0; row = 8.0; }
    else { hw = 1.45; y0 = 25.75; y1 = 28.05; row = 9.0; }
  } else if (lay == 3.0) { bay = 0.0; hw = 0.85; y0 = 20.5; y1 = 22.9; arch = 1.0; lights = 3.0; row = 10.0; }
  else if (lay == 5.0) { bay = 0.0; hw = 0.95; y0 = 30.7; y1 = 32.5; arch = 1.0; row = 11.0; }   // dormer: big arch behind TECH
  else if (lay == 6.0) { bay = 0.0; hw = 0.45; y0 = 20.4; y1 = 22.2; arch = 1.0; row = 12.0; }
  else if (lay == 7.0) { bay = 0.0; hw = 0.34; y0 = 15.8; y1 = 17.2; row = 13.0; }   // west wing's north gable: 3 lights
  else ok = 0.0;
  float x = u - 0.5 * L, cell = 0.0;
  if (row == 5.0) x = abs(x) - 1.35;              // tower base: a door behind each portico arch
  if (row == 13.0) { cell = clamp(floor(x / 1.1 + 0.5), -1.0, 1.0); x -= cell * 1.1; }
  if (bay > 0.0) {
    float nb = L > 1.8 ? max(1.0, floor((L - 0.6) / bay)) : 0.0;
    float off = 0.5 * (L - nb * bay);
    cell = floor((u - off) / bay);
    x = u - off - (cell + 0.5) * bay;
    ok *= step(0.0, cell) * step(cell, nb - 1.0);
    if (row == 4.0) x = abs(x) - 0.5;            // 4th floor: small windows in pairs
  }
  if (ok > 0.5) {
    float d = winD(x, y, hw, y0, y1, arch);
    float top = y1 - arch * hw;
    float frameM = clamp(0.5 - d / au, 0.0, 1.0);
    float glassM = clamp(0.5 - (d + 0.09) / au, 0.0, 1.0);
    if (lights > 1.5) glassM *= 1.0 - thin(gridD(x + hw, 2.0 * hw / lights), 0.06, au);
    if (row != 5.0) glassM *= 1.0 - thin(abs(y - 0.5 * (y0 + top)), 0.035, ay);
    if (arch > 0.5) glassM *= 1.0 - thin(abs(y - top), 0.04, ay);   // fan transom bar
    float sill = inside(y, y0 - 0.18, y0, ay) * inside(abs(x), -1.0, hw + 0.12, au);
    float lint = (1.0 - arch) * inside(y, y1, y1 + 0.3, ay) * inside(abs(x), -1.0, hw + 0.15, au);
    float ring = arch * step(top, y) * inside(d, 0.0, 0.3, au);
    albedo = mix(albedo, uStone, max(sill, lint));
    albedo = mix(albedo, albedo * 0.8, ring);
    vec2 id = vec2(cell + floor(L * 7.3), row + 17.0 * floor(n.x * 2.0 + n.z * 5.0 + 8.0));
    vec3 g = uGlass * (0.8 + 0.35 * clamp((y - y0) / (y1 - y0), 0.0, 1.0)) * (0.88 + 0.24 * hash2(id + 3.0)) + uHorizon * 0.05;
    albedo = mix(albedo, uFrame, frameM);
    albedo = mix(albedo, g, glassM);
    float lit = step(hash2b(id), 0.45);
    if (row == 5.0) { albedo = mix(albedo, uDoor, glassM * step(y, 4.25)); lit = step(4.25, y); }
    if (row == 13.0 && cell < 0.5) { albedo = mix(albedo, uFrame * (0.95 - 0.35 * thin(gridD(y, 0.1), 0.02, ay)), glassM); lit = 0.0; }   // white louvres; the east light is glazed
    emissive += vec3(1.0, 0.72, 0.42) * (0.45 + 0.35 * hash2(id + 23.0)) * lit * glassM * uNight;
  }
  if (lay == 2.0) {
    // terracotta spandrel between the 2nd and 3rd floor lights; corbel band under the cornice
    float xc = abs(u - 0.5 * L);
    albedo = mix(albedo, uTerra * (0.9 + 0.2 * hash2(floor(vec2(u / 0.25, P.y / 0.25)))), 0.75 * max(inside(y, 9.95, 11.45, ay), inside(y, 23.7, 24.95, ay)) * inside(xc, -1.0, 1.5, au));
    albedo = mix(albedo, mix(uStone, uStone * 0.5, thin(gridD(u, 0.45), 0.08, au) * inside(y, 28.55, 28.95, ay)), inside(y, 28.55, 29.2, ay));
  }
} else if (kind < 2.5) {
  float u = abs(n.x) > abs(n.z) ? P.z : P.x;
  albedo = brick(vec2(u, P.y), base, max(fwidth(u), 1e-4), ay);
} else if (kind < 3.5) {
  // ---------------- asphalt shingles: courses every 0.2 m of height, staggered tabs
  float cc = P.y / 0.2, r = floor(cc);
  float u = (abs(n.x) > abs(n.z) ? P.z : P.x) / 0.34 + 0.5 * mod(r, 2.0);
  float fineR = clamp(0.25 / max(fwidth(cc), 1e-4) - 0.2, 0.0, 1.0);
  vec3 sh = base * (0.84 + 0.28 * hash2(vec2(floor(u), r))) * (1.0 - 0.3 * thin(gridD(cc, 1.0) * 0.2, 0.015, ay));
  albedo = mix(base * (0.93 + 0.12 * vnoise(P.xz * 0.5)), sh, fineR);
} else {
  // ---------------- copper fish-scale shingles, floodlit warm from below at night
  float sr = P.y / 0.26, r = floor(sr);
  float sx = vK.y / 0.3 + 0.5 * mod(r, 2.0);
  float d = length(vec2(fract(sx) - 0.5, (fract(sr) - 1.0) * 1.15));
  float fineS = clamp(0.3 / max(fwidth(sr), 1e-4) - 0.2, 0.0, 1.0);
  vec3 cu = base * (0.86 + 0.26 * hash2(vec2(floor(sx), r))) * (1.0 - 0.28 * thin(abs(d - 0.5) * 0.26, 0.012, ay));
  albedo = mix(base * (0.95 + 0.1 * vnoise(vec2(vK.y, P.y) * 0.7)), cu, fineS);
  float fl = uNight * (1.0 - 0.5 * smoothstep(30.0, 42.5, y));   // warm floodlights on the sign frames, up to the apex (n01, n02)
  emissive += dot(albedo, vec3(0.3, 0.5, 0.2)) * vec3(1.0, 0.68, 0.32) * 0.85 * fl;   // #FFD79A
  albedo *= 1.0 - 0.6 * fl;
}
`;var Xa={};Qo(Xa,{build:()=>O1,geoBuilder:()=>Qe,hash:()=>Ut,meta:()=>R1});var R1={key:"culc",name:"Clough Commons (CULC)",osmIds:["r3178622"],anchor:[86,0],facts:["Learning commons, opened August 2011","Open around the clock: 2,100 seats, 41 classrooms","LEED Platinum: roof garden and 347 solar panels","Bohlin Cywinski Jackson, architects"]},nt=0,Ko=1,Dt=2,Pe=3,xa=4,ue=5,ja=6,T1=7,me=8,G1=9,W1=10,rt=64.2,$t=66.4,qt=-52.5,zt=44.5,St=6.5,Et=16.5,ft=16,Ot=80,oo=20.6,go=27.5,pe=29,Nt=63.6,Ft=78.7,ht=51.4,ko=Et+.9,Kt=107.8,Ce=[25,22.4,24.4],ve=62.5;async function O1(v){let{THREE:g}=v,r=v.heightAt,C=v.world.buildings.find(b=>b.id==="r3178622"),u=(C?C.y0:-1.6)-.6,c=b=>v.look.lin(b),e={brick:c("#B07446"),glass:c("#3F5663"),glassLight:c("#8C9DA8"),alu:c("#A9B1B8"),aluLight:c("#C9D0D6"),white:c("#E2E5E6"),beam:c("#7D868E"),metal:c("#B9B7B0"),metalDark:c("#AEACA5"),concrete:c("#B8B6AE"),soffit:c("#9E9C95"),soffitL:c("#C4C8CA"),underside:c("#5A6066"),membrane:c("#DEDED8"),solar:c("#2B3646"),rail:c("#D9DDE0"),garden:c("#759249"),pavers:c("#C2BFB6"),spandrel:c("#B9C3C4"),signBand:c("#D3D8D8"),bedEdge:c("#55595C"),leaf:c("#4F7A33"),leafB:c("#5E8236"),leafFall:c("#8C8A3E"),shrub:c("#4C6A35"),grassTan:c("#B3A36C"),grassGreen:c("#64803C"),bark:c("#5A4A3E"),umbrella:c("#2F7D4A"),pole:c("#2A2A28"),vent:c("#E4E4DF"),door:c("#2B353C")},n=Qe(),t=(b,N,Q,i0,g0,z0,_0,O0=nt)=>n.box(b,N,Q,i0,g0,z0,_0,O0,_0,nt,0,0,0,_0),o=r(71.2,52.4),y=o+4.3,p=[66.4,77.1,y+.35,y+.75],w=zt;for(;w>-41.8&&r($t,w)>2;)w-=.5;n.wall($t,zt,$t,w,u,St,e.glass,Dt,1.5,3.1,0),n.wall($t,w,$t,-41.8,u,St,e.glass,W1),n.hrect(rt,$t,qt,zt,St,!1,e.soffit,nt,1),n.hrect($t,76.45,qt,-41.8,St,!1,e.soffit,nt,1);for(let b of[-34.5,-25.5,-16.5,-7.5,1.5,10.5,19.5,28.5,37.5])n.cyl($t+.22,b,.48,u,St,10,e.concrete,nt);let P=[[rt+.8,-51],[rt+.8,-44],[75.8,-51.8]];for(let[b,N]of P)n.cyl(b,N,.5,u,St,10,e.concrete,nt);n.wall($t,-41.8,68,-41.8,u,St,e.glass,Dt,1.5,3.1,0),n.wall(74.1,-41.8,76.35,-41.8,u,St,e.glass,Dt,1.5,3.1,0),n.box(68,74.1,u,4.1,-43,-41.8,e.glass,Dt,e.alu,nt,1.52,3,2),n.wall(68,-41.8,74.1,-41.8,4.1,St,e.glass,Dt,1.5,3.1,0),n.wall(76.45,-41.8,76.45,qt,u,St,e.glass,Dt,1.5,3.1,0);let F=qt-.1*(Ot-76.45)/(109.1-76.45);n.wall(76.45,qt,Ot,F,u,Et,e.glass,Dt,1.6,4.1,0),n.wall(Ot,F,109.1,qt-.1,u,oo,e.glass,Dt,1.6,4.1,0),n.wall(109.1,-52.6,107.9,21.7,u,Et,e.brick,Ko,2),n.wall(107.9,21.7,116.4,21.8,u,Et,e.brick,Ko,2),n.wall(116.4,21.8,115.8,47.4,u,Et,e.brick,Ko,3),n.wall(115.8,47.4,107.7,47.3,u,Et,e.brick,Ko,2),n.wall(107.7,47.3,107.9,48.8,u,Et,e.brick,Ko,3);let l=b=>48.4+.4*(b-Ft)/(107.9-Ft),B=7,f=(107.9-Ft)/B,S=[];for(let b=0;b<B;b++){let N=Ft+b*f,Q=N+f,i0=(N+Q)/2,g0=Math.max(r(N+.3,l(N)+.8),r(i0,l(i0)+.8),r(Q-.3,l(Q)+.8)),z0=Math.ceil((g0+4)*10)/10;S.push(z0),n.wall(Q,l(Q),N,l(N),u,z0,e.glass,Dt,1.8,30,2),n.wall(Q,l(Q),N,l(N),z0,Et,e.brick,Ko,2),t(N,Q,z0,z0+.25,l(N)-.03,l(N)+1.1,e.alu)}let I=(b,N)=>Math.max(...S.filter((Q,i0)=>Ft+(i0+1)*f>b&&Ft+i0*f<N));for(let[b,N]of[[79.4,84.9],[86.9,92.4],[94.4,99.9],[101.9,107.4]]){let Q=l((b+N)/2),i0=I(b,N)+.8,g0=Et-.15;n.box(b,N,i0,g0,Q+.6,Q+.68,e.alu,xa,e.aluLight,nt,0,0,0,e.alu),t(b+.1,N-.1,g0-.12,g0,Q-.05,Q+.6,e.aluLight),t(b+.1,N-.1,i0,i0+.12,Q-.05,Q+.6,e.aluLight)}n.wall(rt,zt,rt,qt,St,Et,e.brick,Ko,1),n.wall(rt,qt,rt+1.5,qt,St,Et,e.brick,Ko,0),n.wall(rt+1.5,qt,76.45,qt,St,Et,e.glassLight,Dt,1.6,3.3,1);let V=[[qt,23.4],[33.2,zt]],n0=[[qt,-26.4],[-20.6,-1.4],[3.8,23.4],[33.2,zt]];for(let[b,N]of[[9.2,.95],[10,.75]])for(let[Q,i0]of V)t(rt-N,rt,b,b+.07,Q,i0,e.aluLight);for(let[b,N]of n0)t(rt-.8,rt,14.4,14.47,b,N,e.aluLight);for(let b=-50;b<zt-.5;b+=4.6)b>23&&b<33.6||(t(rt-.95,rt,9,10.1,b,b+.08,e.alu),n0.some(([N,Q])=>b>N&&b<Q-.1)&&t(rt-.8,rt,14.2,14.47,b,b+.08,e.alu));for(let[b,N]of[[-26.4,-20.6],[-1.4,3.8]]){let i0=Et+.4;n.wall(61,N,61,b,10.5,i0,e.glassLight,Dt,(N-b)/2,(i0-10.5)/3,1),n.wall(61,b,rt,b,10.5,i0,e.glassLight,Dt,1.6,(i0-10.5)/3,1),n.wall(rt,N,61,N,10.5,i0,e.alu,xa),n.wall(rt,b,rt,N,Et,i0,e.alu,nt),n.hrect(61,rt,b,N,10.5,!1,e.alu,nt),t(60.9,rt,i0,i0+.15,b-.1,N+.1,e.white)}{let Q=Et-.3;n.wall(61,33.2,61,23.4,St,Q,e.glassLight,Dt,(33.2-23.4)/5,(Q-St)/4,1),n.wall(61,23.4,rt,23.4,St,Q,e.glassLight,Dt,1.6,(Q-St)/4,1),n.wall(rt,33.2,61,33.2,St,Q,e.alu,xa),n.hrect(61,rt,23.4,33.2,St,!1,e.soffit,nt,1),t(60.9,rt,Q,Et,23.4-.1,33.2+.1,e.white);for(let i0 of[8.85,11.3,13.75])t(60.15,61,i0,i0+.07,23.4,33.2,e.aluLight)}{n.wall(Nt,zt,$t,zt,u,St,e.glass,Dt,1.4,3.1,0),n.wall(Nt,zt,rt,zt,St,ko,e.alu,nt);let b=ko-.35;n.wall(Nt,ht,Nt,zt,u,b,e.glass,Dt,1.89,2.2,2),n.wall(Nt,ht,Nt,zt,b,ko,e.alu,nt),n.wall(Ft,48.4,Ft,ht,u,b,e.glass,Dt,1.89,2.2,2),n.wall(Ft,48.4,Ft,ht,b,ko,e.alu,nt);let N=y+1.1,Q=(b-N)/6;n.wall(Ft,ht,Nt,ht,N,b,e.glass,Dt,(Ft-Nt)/8,Q,2),n.wall(Ft,ht,Nt,ht,y,N,e.spandrel,nt),n.wall(Ft,ht,Nt,ht,b,ko,e.alu,nt),n.box(p[0],p[1],p[2],p[3],ht-.02,ht+.04,e.signBand,G1,e.signBand,nt,0,0,0,e.signBand),t(Nt-.12,Nt+.3,y,ko+.03,ht-.3,ht+.12,e.aluLight),t(Ft-.3,Ft+.12,y,ko+.03,ht-.3,ht+.12,e.aluLight),n.wall(77.7,49.2,64.6,49.2,u,y,e.door,Dt,2.62,30,0),n.wall(Ft,ht,77.7,ht,u,y,e.alu,nt),n.wall(64.6,ht,Nt,ht,u,y,e.alu,nt),n.wall(77.7,ht,77.7,49.2,u,y,e.alu,nt),n.wall(64.6,49.2,64.6,ht,u,y,e.alu,nt),n.hrect(64.6,77.7,49.2,ht,y,!1,e.soffit,nt,1);for(let C0 of[65.85,76.9])n.cyl(C0,ht-.55,.42,u,y,10,e.concrete,nt);{let C0=N+2*Q;t(Nt-.2,Ft+.2,C0,C0+.08,ht+.12,ht+1,e.aluLight);for(let s0=Nt+.9;s0<Ft;s0+=1.89)t(s0,s0+.06,C0-.28,C0,ht,ht+1,e.alu)}for(let C0 of[N+2*Q,N+4*Q]){t(Nt-1,Nt,C0,C0+.08,zt+.4,ht-.3,e.aluLight);for(let s0=zt+1.2;s0<ht-.5;s0+=1.89)t(Nt-1,Nt,C0-.28,C0,s0,s0+.06,e.alu)}let i0=60.6,g0=80.5,z0=48.9,_0=56.4,O0=18.6,M0=18.3,Z0=.42,D0=C0=>O0+(M0-O0)*(C0-z0)/(_0-z0);for(let[C0,s0]of[[49.3,ft],[ht-.18,ko]]){let b0=D0(C0)-Z0+.02;t(i0,g0,b0-.3,b0,C0-.12,C0+.12,e.beam);for(let V0 of[64.4,71.2,78])n.cyl(V0,C0,.13,s0,b0-.3,8,e.beam,nt)}for(let C0=0;C0<11;C0++){let s0=i0+.3+(g0-i0-.6)*C0/10;io(n,[[s0-.09,_0],[s0+.09,_0],[s0+.09,z0],[s0-.09,z0]],[M0,M0,O0,O0],Z0,e.beam,e.beam)}for(let C0=z0+.25;C0<_0-.1;C0+=.46){let s0=D0(C0)+.06,b0=.13;io(n,[[i0,C0+b0],[g0,C0+b0],[g0,C0-b0],[i0,C0-b0]],[s0-.16,s0-.16,s0+.16,s0+.16],.04,e.aluLight,e.aluLight)}io(n,[[i0,_0+.05],[g0,_0+.05],[g0,_0-.05],[i0,_0-.05]],[M0+.15,M0+.15,M0+.15,M0+.15],.34,e.beam,e.beam)}let G=[rt,qt,109.1,-52.6,107.9,21.7,116.4,21.8,115.8,47.4,107.7,47.3,107.9,48.8,Ft,48.4,Ft,ht,Nt,ht,Nt,zt,rt,zt],r0=G.length/2;n.hpoly(G,ft,e.membrane,ue);let U=Ya(G,.35),t0=Ya(G,.18),I0=b=>b>=7&&b<=10;for(let b=0;b<r0;b++){let N=(b+1)%r0,Q=I0(b)?ko:Et;n.wall(U[N*2],U[N*2+1],U[b*2],U[b*2+1],ft,Q,e.concrete,nt),n.poly([[G[b*2],Q,G[b*2+1]],[G[N*2],Q,G[N*2+1]],[U[N*2],Q,U[N*2+1]],[U[b*2],Q,U[b*2+1]]],[0,1,0],e.aluLight,nt),b===0?Ua(n,t0[0],t0[1],Ot,t0[1],e.rail):b!==1&&b!==3&&!I0(b)&&Ua(n,t0[b*2],t0[b*2+1],t0[N*2],t0[N*2+1],e.rail)}for(let[b,N]of[[7,6],[11,11]]){let Q=(N+1)%r0,i0=(G[N*2]+G[Q*2])/2-G[b*2],g0=(G[N*2+1]+G[Q*2+1])/2-G[b*2+1];n.poly([[G[b*2],Et,G[b*2+1]],[U[b*2],Et,U[b*2+1]],[U[b*2],ko,U[b*2+1]],[G[b*2],ko,G[b*2+1]]],[i0,0,g0],e.concrete,nt)}let q0=rt+.35,j0=qt+.35;n.hrect(q0,Ot,j0,33.2,ft+.03,!0,e.garden,me,0),n.hrect(70.6,72.6,j0,33.2,ft+.06,!0,e.pavers,me,1),n.hrect(q0,Ot,33.2,45,ft+.03,!0,e.pavers,me,1),n.hrect(Nt+.35,Ft-.35,45,ht-.35,ft+.03,!0,e.pavers,me,1),n.hrect(Ft-.35,Kt,45,48.05,ft+.03,!0,e.pavers,me,1);let X=(b,N,Q,i0,g0=.45)=>n.box(b,N,ft,ft+g0,Q,i0,e.bedEdge,nt,e.garden,me,0,0,0,null,2),Z=[[-51.4,-42.6],[-40.6,-31.8],[-29.8,-21],[-19,-10.2],[-8.2,.6],[2.6,11.4],[13.4,22.2],[24.2,32.6]],q=[],c0=0;Z.forEach(([b,N],Q)=>{X(65.3,69.9,b,N);let i0=N<12||b>34;if(i0&&X(73.6,79.3,b,N),Q<=4)q.push([67.6,(b+N)/2+(Q%2?1.2:-1.2)]);else for(let g0 of[.25,.7])Re(n,67.6+(g0-.5)*2,ft+.45,b+(N-b)*g0,c0++,e);if(i0)if(Q<=1)q.push([76.4,(b+N)/2]);else for(let g0 of[.3,.75])Re(n,76.4+(g0-.5),ft+.45,b+(N-b)*g0,c0++,e)}),X(65.2,68.6,36,40,.6),q.push([66.9,38]),X(72.8,79.4,35.8,42.6);for(let[b,N]of[[74.3,37.4],[77.6,37.2],[75.8,40.9],[78.4,41.2]])Re(n,b,ft+.45,N,c0++,e);X(66.2,68.8,47,48.2),X(74,76.6,48.9,50.1),Re(n,67.5,ft+.45,47.6,c0++,e),Re(n,75.3,ft+.45,49.5,c0++,e);for(let[b,N]of[[69.6,36.4],[69.9,41.6],[69,47.9],[72.6,48.9],[70.8,44.3]])n.cyl(b,N,.05,ft,ft+.72,5,e.alu,nt),n.cyl(b,N,.36,ft+.72,ft+.76,8,e.alu,nt,!0);q.forEach(([b,N],Q)=>K1(n,b,N,Q,Q===2?e.leafFall:Q%3===1?e.leafB:e.leaf,e,ft+.45));let j=109.1-1.2*7.6/74.3;n.wall(Ot,45,Ot,F,ft,oo,e.brick,Ko,2),n.wall(109.1,-52.6,j,-45,Et,oo,e.metal,Pe,1.5),n.wall(j,-45,Kt,-45,ft,oo,e.metal,Pe,1.5),n.poly([[Ot,oo,F],[109.1,oo,-52.6],[j,oo,-45],[Ot,oo,-45]],[0,1,0],e.membrane,ue),n.hrect(Ot,85,-45,10,oo,!0,e.membrane,ue),n.hrect(Ot,88,10,42,oo,!0,e.membrane,ue),n.wall(Kt,45,Ot,45,ft,oo,e.glass,Dt,1.8,30,2),n.wall(Kt,42,Kt,45,ft,oo,e.metal,Pe,1.5);for(let b of[81,87.5,94,100.5,106.6])n.cyl(b,47.5,.25,ft,oo,10,e.white,nt);io(n,[[79,51.6],[Kt+.1,51.6],[Kt+.1,42],[79,42]],[21,21,21,21],.4,e.white,e.soffitL,0,1),n.box(85,Kt,ft,go,-45,10,e.metal,Pe,e.membrane,ue,1.5),n.box(89,99,go,go+2.1,-44.4,-38.4,e.metal,Pe,e.membrane,ue,.3),n.box(88,Kt,ft,pe,10,42,e.metalDark,Pe,e.membrane,ue,1.5);for(let[b,N]of[[-24,-12],[-4,8]]){let Q=b+4.5,i0=Ce[0],g0=Ce[1],z0=Ce[2],_0=.25,O0=M0=>M0<Q?i0+(g0-i0)*(M0-b)/(Q-b):g0+(z0-g0)*(M0-Q)/(N-Q);$a(n,79.6,84.9,b+.8,Q,N-.8,ft,M0=>O0(M0)-_0+.02,e.glass),io(n,[[78.2,Q],[85,Q],[85,b],[78.2,b]],[g0,g0,i0,i0],_0,e.aluLight,e.soffitL),io(n,[[78.2,N],[85,N],[85,Q],[78.2,Q]],[z0,z0,g0,g0],_0,e.aluLight,e.soffitL)}{let O0=M0=>M0<29?25+-3*(M0-12)/17:22+1.6000000000000014*(M0-29)/5;$a(n,73,87.9,13,29,33,ft,M0=>O0(M0)-.34+.02,e.glass),io(n,[[ve,29],[88,29],[88,12],[ve,12]],[22,22,25,25],.34,e.aluLight,e.underside,0,1),io(n,[[ve,34],[88,34],[88,29],[ve,29]],[23.6,23.6,22,22],.34,e.aluLight,e.underside,0,1);for(let M0 of[13.2,18.2,23.2,28.2,32.8])n.box(72.85,73.15,ft,O0(M0)-.34+.06,M0-.15,M0+.15,e.beam,nt,null);t(ve,87.9,22-.34-.35,22-.34+.05,29-.15,29+.15,e.beam);for(let M0 of[ve+.6,67.8,72.5,77,81.5,86])io(n,[[M0-.1,29],[M0+.1,29],[M0+.1,12],[M0-.1,12]],[22+.3,22+.3,25+.3,25+.3],.3,e.beam,e.beam),io(n,[[M0-.1,34],[M0+.1,34],[M0+.1,29],[M0-.1,29]],[23.6+.3,23.6+.3,22+.3,22+.3],.3,e.beam,e.beam)}{let i0=g0=>19.6+.6999999999999993*(g0-72)/(Ot-72);for(let g0 of[35.4,39.2,43])io(n,[[72,g0+.1],[Ot,g0+.1],[Ot,g0-.1],[72,g0-.1]],[19.6,20.3,20.3,19.6],.3,e.beam,e.beam),n.cyl(72+.4,g0,.12,ft,i0(72+.4)-.28,8,e.beam,nt);for(let g0=72+.25;g0<Ot-.15;g0+=.45){let z0=i0(g0)+.1;io(n,[[g0-.17,43.4],[g0+.17,43.4],[g0+.17,35],[g0-.17,35]],[z0+.07,z0-.07,z0-.07,z0+.07],.04,e.aluLight,e.aluLight)}}for(let b=-37.5;b<8.4;b+=2.6){let N=go+.3,Q=N+.34;io(n,[[86,b+1.6],[Kt-.6,b+1.6],[Kt-.6,b],[86,b]],[N,N,Q,Q],.06,e.solar,e.underside,ja);for(let i0 of[86.5,96.6,Kt-1.1])n.box(i0,i0+.1,go,N+.12,b+.7,b+.8,e.alu,nt,null)}for(let b of[-30,-18,-6,4])n.cyl(85.6,b,.28,go,go+.7,8,e.vent,nt,!0);for(let b=0;b<7;b++){let N=89+b*2.65,Q=N+2.2,i0=35,g0=36.6,z0=pe+.3,_0=z0+1.6;io(n,[[N,g0],[Q,g0],[Q,i0],[N,i0]],[z0,z0,_0,_0],.1,e.solar,e.underside,ja);for(let O0 of[N+.1,Q-.18])n.box(O0,O0+.08,pe,_0-.05,i0+.05,i0+.13,e.alu,nt,null),n.box(O0,O0+.08,pe,z0,g0-.15,g0-.07,e.alu,nt,null)}for(let[b,N]of[[92,20],[100,24],[104,15]])n.cyl(b,N,.3,pe,pe+.6,8,e.vent,nt,!0);for(let b=-40;b<42;b+=3.1){let N=.75+.35*Ut(b,3),Q=59.3+1.2*(Ut(b,7)-.5);_1(n,Q,r(Q,b),b,1.7+.5*Ut(b,5),N,e.shrub,q1(b))}let x0=v.terrain,h0=x0.dx,J=.2,A0=(b,N,Q=J)=>[b,r(b,N)+Q,N],F0=(b,N,Q,i0)=>{for(let _0=Math.floor((b-x0.x0)/h0);_0<Math.ceil((Q-x0.x0)/h0);_0++)for(let O0=Math.floor((N-x0.z0)/h0);O0<Math.ceil((i0-x0.z0)/h0);O0++){let M0=Math.max(b,x0.x0+_0*h0),Z0=Math.min(Q,x0.x0+(_0+1)*h0),D0=Math.max(N,x0.z0+O0*h0),C0=Math.min(i0,x0.z0+(O0+1)*h0);if(Z0-M0<.05||C0-D0<.05)continue;let s0=[r(M0,D0),r(Z0,D0),r(M0,C0),r(Z0,C0)],b0=Math.min(5,Math.max(1,Math.ceil((Math.max(...s0)-Math.min(...s0))/.1)));for(let V0=0;V0<b0;V0++)for(let h=0;h<b0;h++){let M=M0+(Z0-M0)*V0/b0,x=M0+(Z0-M0)*(V0+1)/b0,a=D0+(C0-D0)*h/b0,A=D0+(C0-D0)*(h+1)/b0,D=r((M+x)/2,(a+A)/2);v.collide.addPolygon(new Float32Array([M,a,x,a,x,A,M,A]),{top:D+J,bottom:D-.5,id:"culc:pave"})}}let g0=(_0,O0,M0,Z0)=>{let D0=[];for(let C0=0;C0<_0.length;C0++){let s0=_0[C0],b0=_0[(C0+1)%_0.length],V0=Z0*(s0[O0]-M0),h=Z0*(b0[O0]-M0);if(V0>=0&&D0.push(s0),V0*h<0){let M=V0/(V0-h),x=[s0[0]+(b0[0]-s0[0])*M,s0[1]+(b0[1]-s0[1])*M];x[O0]=M0,D0.push(x)}}return D0},z0=[[0,b,[-1,0,0]],[0,Q,[1,0,0]],[1,N,[0,0,-1]],[1,i0,[0,0,1]]];for(let _0=Math.floor((b-x0.x0)/h0);_0<Math.ceil((Q-x0.x0)/h0);_0++)for(let O0=Math.floor((N-x0.z0)/h0);O0<Math.ceil((i0-x0.z0)/h0);O0++){let M0=x0.x0+_0*h0,Z0=x0.z0+O0*h0;for(let D0 of[[[M0,Z0],[M0,Z0+h0],[M0+h0,Z0]],[[M0+h0,Z0],[M0,Z0+h0],[M0+h0,Z0+h0]]]){let C0=g0(g0(g0(g0(D0,0,b,1),0,Q,-1),1,N,1),1,i0,-1);if(C0.length<3)continue;let s0=0;for(let b0=0;b0<C0.length;b0++){let V0=C0[(b0+1)%C0.length];s0+=C0[b0][0]*V0[1]-V0[0]*C0[b0][1]}if(!(Math.abs(s0)<1e-4)){n.poly(C0.map(([b0,V0])=>A0(b0,V0)),[0,1,0],e.pavers,me,1);for(let b0=0;b0<C0.length;b0++){let V0=C0[b0],h=C0[(b0+1)%C0.length];for(let[M,x,a]of z0)Math.abs(V0[M]-x)<1e-6&&Math.abs(h[M]-x)<1e-6&&n.poly([A0(V0[0],V0[1],-.1),A0(h[0],h[1],-.1),A0(h[0],h[1]),A0(V0[0],V0[1])],a,e.pavers,nt)}}}}};F0(55,45,110,56.7),F0(55,56.7,77.7,65),F0(88.1,56.7,110,60),F0(rt-.3,qt-1.5,77,-41.8),F0(rt-.3,-41.8,$t,zt);for(let[b,N]of[[82.2,52.6],[86.6,53.4],[91,52.6]]){let Q=r(b,N)+J;n.cyl(b,N,.04,Q-.2,Q+2.45,4,e.pole,nt),n.cone(b,N,Q+2.05,Q+2.65,1.35,8,e.umbrella)}let B0=H1(g),W0=v.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:j1,fragmentMain:U1,uniforms:{uSign:{value:B0},uSignR:{value:new g.Vector4(...p)},uGlassLo:{value:v.look.linV("#26323A")},uGlassHi:{value:v.look.linV("#6F8794")},uFrame:{value:v.look.linV("#A9B1B8")},uFrameL:{value:v.look.linV("#D2D7DB")},uMortar:{value:v.look.linV("#CFC8BA")}}}),k0=new g.Mesh(n.build(g),W0);k0.matrixAutoUpdate=!1,k0.name="culc";let Q0=new g.Group;Q0.add(k0),v.castShadow(Q0);let S0=v.collide,U0=u-2,p0=b=>new Float32Array(b);S0.addPolygon(p0([$t,-41.8,76.35,-41.8,76.45,qt,109.1,-52.6,107.9,21.7,116.4,21.8,115.8,47.4,107.7,47.3,107.9,48.8,Ft,48.4,Ft,ht,77.7,ht,77.7,49.2,64.6,49.2,64.6,ht,Nt,ht,Nt,zt,$t,zt]),{top:ft,bottom:U0,id:"culc:ground"}),S0.addBox(68+3.05,-42.4,3.05,.6,0,{top:4.1,bottom:U0,id:"culc:vestibule"}),S0.addPolygon(p0([rt,qt,76.45,qt,76.45,-41.8,$t,-41.8,$t,zt,rt,zt]),{top:ft,bottom:St,id:"culc:bar"});for(let[b,N]of[[-26.4,-20.6],[-1.4,3.8]])S0.addPolygon(p0([60.9,b,rt,b,rt,N,60.9,N]),{top:Et+.55,bottom:10.5,id:"culc:bay"});S0.addPolygon(p0([60.9,23.4,rt,23.4,rt,33.2,60.9,33.2]),{top:Et,bottom:St,id:"culc:bay"}),S0.addPolygon(p0([64.6,49.2,77.7,49.2,77.7,ht,64.6,ht]),{top:ft,bottom:y,id:"culc:box"});let pt=b=>{let N=new Float32Array(b.length);for(let Q=0;Q<b.length;Q+=2)N[Q]=b[b.length-2-Q],N[Q+1]=b[b.length-1-Q];return N};S0.addPolygon(p0(G),{holes:[pt(U)],top:Et+1.07,bottom:ft-.2,id:"culc:parapet",walkable:!1});for(let[b,N]of[...P,[65.85,ht-.55],[76.9,ht-.55]])S0.addCircle(b,N,.5,{top:St,bottom:U0,id:"culc:col",walkable:!1},8);for(let b of[-34.5,-25.5,-16.5,-7.5,1.5,10.5,19.5,28.5,37.5])S0.addCircle($t+.22,b,.48,{top:St,bottom:U0,id:"culc:col",walkable:!1},8);S0.addPolygon(p0([Ot,F,109.1,-52.6,j,-45,Ot,-45]),{top:oo,bottom:ft-.4,id:"culc:l5"}),S0.addPolygon(p0([Ot,-45,85,-45,85,10,88,10,88,42,Kt,42,Kt,45,Ot,45]),{top:oo,bottom:ft-.4,id:"culc:l5"}),S0.addPolygon(p0([79,42,Kt+.1,42,Kt+.1,51.6,79,51.6]),{top:21,bottom:oo,id:"culc:l5roof"}),S0.addPolygon(p0([85,-45,Kt,-45,Kt,10,85,10]),{top:go,bottom:ft-.4,id:"culc:upper"}),S0.addPolygon(p0([89,-44.4,99,-44.4,99,-38.4,89,-38.4]),{top:go+2.1,bottom:go-.1,id:"culc:upper"}),S0.addPolygon(p0([88,10,Kt,10,Kt,42,88,42]),{top:pe,bottom:ft-.4,id:"culc:upper"});let ct=(b,N,Q,i0,g0,z0,_0,O0,M0,Z0,D0)=>{let C0=s0=>s0<g0?_0+(O0-_0)*(s0-i0)/(g0-i0):O0+(M0-O0)*(s0-g0)/(z0-g0);for(let s0=i0;s0<z0-.001;s0+=1){let b0=Math.min(s0+1,z0),V0=Math.max(C0(s0),C0(b0));S0.addPolygon(p0([b,s0,N,s0,N,b0,b,b0]),{top:V0,bottom:ft-.4,id:D0}),S0.addPolygon(p0([Q,s0,b,s0,b,b0,Q,b0]),{top:V0,bottom:Math.min(C0(s0),C0(b0))-Z0-.2,id:D0})}};for(let b of[-24,-4])ct(79.6,85,78.2,b,b+4.5,b+12,Ce[0],Ce[1],Ce[2],.25,"culc:pod");ct(73,88,ve,12,29,34,25,22,23.6,.34,"culc:pavilion");for(let[b,N]of[[72,76],[76,Ot]])S0.addPolygon(p0([b,35,N,35,N,43.4,b,43.4]),{top:19.77+.7*(N-72)/8,bottom:19.3,id:"culc:pergola"});S0.addPolygon(p0([60.6,48.9,80.5,48.9,80.5,56.4,60.6,56.4]),{top:18.6,bottom:17.85,id:"culc:canopy"});for(let[b,N]of[[72.4,35.4],[72.4,39.2],[72.4,43],[64.4,49.3],[71.2,49.3],[78,49.3],[81,47.5],[87.5,47.5],[94,47.5],[100.5,47.5],[106.6,47.5]])S0.addCircle(b,N,.25,{top:21,bottom:ft-.2,id:"culc:post",walkable:!1},6);for(let b=-37.5;b<8.4;b+=2.6)S0.addPolygon(p0([86,b,Kt-.6,b,Kt-.6,b+1.6,86,b+1.6]),{top:go+.64,bottom:go-.1,id:"culc:pv",walkable:!1});for(let[b,N]of q)S0.addCircle(b,N,.3,{top:ft+3,bottom:ft,id:"culc:tree",walkable:!1},6);return v.treeless.push(p0([rt-.5,qt-1.7,77.2,qt-1.7,77.2,-41.5,rt-.5,-41.5]),p0([55,45,85,45,85,65,55,65]),p0([78.7,48.4,110,48.8,110,60,78.7,60]),p0([60,33,rt,33,rt,57,60,57]),p0([rt-1.2,-41.5,$t,-41.5,$t,zt,rt-1.2,zt])),Q0}function Ua(v,g,r,C,u,c){let e=Math.hypot(C-g,u-r);if(e<.2)return;let n=(C-g)/e,t=(u-r)/e,o=(p,w,P)=>io(v,[[g-t*p,r+n*p],[C-t*p,u+n*p],[C+t*p,u-n*p],[g+t*p,r-n*p]],[w,w,w,w],P,c,c);o(.06,Et+1.07,.05);for(let p of[.3,.55,.8])o(.01,Et+p,.015);let y=Math.max(1,Math.round(e/1.2));for(let p=0;p<y;p++){let w=(p+.5)/y,P=g+(C-g)*w,F=r+(u-r)*w;v.box(P-.03,P+.03,Et,Et+1.02,F-.03,F+.03,c,nt,null)}}function io(v,g,r,C,u,c,e=0,n=0){let t=g.map(([w,P],F)=>[w,r[F],P]),o=g.map(([w,P],F)=>[w,r[F]-C,P]);v.poly(t,[0,1,0],u,e),v.poly(o,[0,-1,0],c,0,n);let y=g.reduce((w,P)=>w+P[0],0)/4,p=g.reduce((w,P)=>w+P[1],0)/4;for(let w=0;w<4;w++){let P=(w+1)%4,F=(g[w][0]+g[P][0])/2-y,l=(g[w][1]+g[P][1])/2-p;v.poly([t[w],t[P],o[P],o[w]],[F,0,l],u,0)}}function $a(v,g,r,C,u,c,e,n,t){let o=n(C),y=n(u),p=n(c);v.poly([[g,e,C],[g,e,c],[g,p,c],[g,y,u],[g,o,C]],[-1,0,0],t,Dt,1.8,2.2,2),v.poly([[r,e,c],[r,e,C],[r,o,C],[r,y,u],[r,p,c]],[1,0,0],t,Dt,1.8,2.2,2),v.wall(g,C,r,C,e,o,t,Dt,1.8,2.2,2),v.wall(r,c,g,c,e,p,t,Dt,1.8,2.2,2)}function K1(v,g,r,C,u,c,e){let n=.8+.2*Ut(C,1),t=3*n,o=e+1.7*n+t*.75,y=[g,o,r];v.cyl(g,r,.16,e-.1,o,6,c.bark,nt),v.blob(g,o+.25*t,r,t*.6,t*.7,t*.6,u,C,!1,y);for(let p=0;p<6;p++){let w=p/6*Math.PI*2+Ut(C,p)*.8,P=t*(.42+.1*Ut(p,C)),F=t*(.42+.1*Ut(C+3,p));v.blob(g+Math.cos(w)*P,o+t*(.55*Ut(p+9,C)-.3),r+Math.sin(w)*P,F,F,F,u,C*7+p,!1,y)}}function Re(v,g,r,C,u,c){let e=.5+.2*Ut(u,2),n=.75+.25*Ut(u,4);v.blob(g,r+n*.3,C,e,n,e*1.15,Ut(u,6)<.3?c.grassTan:c.grassGreen,u+50,!0)}function _1(v,g,r,C,u,c,e,n){v.blob(g,r+c*.35,C,u,c,u*1.25,e,n,!0)}function Qe(){let v=[],g=[],r=[],C=[],u=[],c=0,e=(t,o,y,p)=>(v.push(t[0],t[1],t[2]),g.push(o[0],o[1],o[2]),r.push(y.r,y.g,y.b),C.push(p[0],p[1],p[2],p[3]),c++),n={poly(t,o,y,p,w=0,P=0,F=0){let l=0,B=0,f=0;for(let r0=0;r0<t.length;r0++){let U=t[r0],t0=t[(r0+1)%t.length];l+=(U[1]-t0[1])*(U[2]+t0[2]),B+=(U[2]-t0[2])*(U[0]+t0[0]),f+=(U[0]-t0[0])*(U[1]+t0[1])}let S=Math.hypot(l,B,f)||1;l/=S,B/=S,f/=S;let I=l*o[0]+B*o[1]+f*o[2]<0;I&&(l=-l,B=-B,f=-f);let V=[p,w,P,F],n0=[l,B,f],G=c;for(let r0 of t)e(r0,n0,y,V);for(let r0=1;r0<t.length-1;r0++)I?u.push(G,G+r0+1,G+r0):u.push(G,G+r0,G+r0+1)},wall(t,o,y,p,w,P,F,l,B=0,f=0,S=0){let I=y-t,V=p-o,n0=Math.hypot(I,V)||1;n.poly([[t,w,o],[y,w,p],[y,P,p],[t,P,o]],[V/n0,0,-I/n0],F,l,B,f,S)},hrect(t,o,y,p,w,P,F,l,B=0,f=0,S=0){n.poly([[t,w,y],[o,w,y],[o,w,p],[t,w,p]],[0,P?1:-1,0],F,l,B,f,S)},hpoly(t,o,y,p){let w=[];for(let B=0;B<t.length;B+=2)w.push({x:t[B],y:t[B+1]});let P=V1(w),F=c,l=[p,0,0,0];for(let B of w)e([B.x,o,B.y],[0,1,0],y,l);for(let[B,f,S]of P){let I=w[B].x,V=w[B].y;(w[f].x-I)*(w[S].y-V)-(w[f].y-V)*(w[S].x-I)<0?u.push(F+B,F+f,F+S):u.push(F+B,F+S,F+f)}},box(t,o,y,p,w,P,F,l,B,f=0,S=0,I=0,V=0,n0=null,G=0){n.wall(t,P,t,w,y,p,F,l,S,I,V),n.wall(o,w,o,P,y,p,F,l,S,I,V),n.wall(t,w,o,w,y,p,F,l,S,I,V),n.wall(o,P,t,P,y,p,F,l,S,I,V),B&&n.hrect(t,o,w,P,p,!0,B,f,G),n0&&n.hrect(t,o,w,P,y,!1,n0,nt)},cyl(t,o,y,p,w,P,F,l,B=!1){for(let f=0;f<P;f++){let S=f/P*Math.PI*2,I=(f+1)/P*Math.PI*2,V=(S+I)/2,n0=[t+Math.cos(S)*y,o+Math.sin(S)*y],G=[t+Math.cos(I)*y,o+Math.sin(I)*y];n.poly([[n0[0],p,n0[1]],[G[0],p,G[1]],[G[0],w,G[1]],[n0[0],w,n0[1]]],[Math.cos(V),0,Math.sin(V)],F,l)}if(B){let f=[];for(let S=0;S<P;S++){let I=S/P*Math.PI*2;f.push([t+Math.cos(I)*y,w,o+Math.sin(I)*y])}n.poly(f,[0,1,0],F,l)}},cone(t,o,y,p,w,P,F){for(let l=0;l<P;l++){let B=l/P*Math.PI*2,f=(l+1)/P*Math.PI*2,S=[t+Math.cos(B)*w,y,o+Math.sin(B)*w],I=[t+Math.cos(f)*w,y,o+Math.sin(f)*w],V=[t,p,o];n.poly([S,I,V],[0,1,0],F,nt),n.poly([S,I,V],[0,-1,0],F,nt)}},blob(t,o,y,p,w,P,F,l,B=!1,f=null){let V=c,n0=[T1,0,0,0],G=B?Math.PI*.62:Math.PI;for(let r0=0;r0<=4;r0++)for(let U=0;U<7;U++){let t0=G*r0/4,I0=(U+r0%2*.5)/7*Math.PI*2,q0=r0===0||r0===4?1:.86+.28*Ut(l*31+r0,U),j0=[Math.sin(t0)*Math.cos(I0),Math.cos(t0),Math.sin(t0)*Math.sin(I0)],X=[t+j0[0]*p*q0,o+j0[1]*w*q0,y+j0[2]*P*q0],Z=j0;if(f){let q=[X[0]-f[0],X[1]-f[1],X[2]-f[2]],c0=Math.hypot(...q)||1;Z=[j0[0]*.35+q[0]/c0*.65,j0[1]*.35+q[1]/c0*.65,j0[2]*.35+q[2]/c0*.65];let j=Math.hypot(...Z)||1;Z=[Z[0]/j,Z[1]/j,Z[2]/j]}e(X,Z,F,n0)}for(let r0=0;r0<4;r0++)for(let U=0;U<7;U++){let t0=V+r0*7+U,I0=V+(r0+1)*7+U,q0=V+r0*7+(U+1)%7,j0=V+(r0+1)*7+(U+1)%7;u.push(t0,q0,I0,q0,j0,I0)}},build(t){let o=new t.BufferGeometry;return o.setAttribute("position",new t.Float32BufferAttribute(v,3)),o.setAttribute("normal",new t.Float32BufferAttribute(g,3)),o.setAttribute("color",new t.Float32BufferAttribute(r,3)),o.setAttribute("aK",new t.Float32BufferAttribute(C,4)),o.setIndex(c>65535?new t.Uint32BufferAttribute(u,1):new t.Uint16BufferAttribute(u,1)),o.computeBoundingSphere(),o},get tris(){return u.length/3}};return n}function V1(v){let g=v.length,r=[...Array(g).keys()],C=[],u=0;for(let o=0;o<g;o++){let y=(o+1)%g;u+=v[o].x*v[y].y-v[y].x*v[o].y}let c=u>0?1:-1,e=(o,y,p)=>((v[y].x-v[o].x)*(v[p].y-v[o].y)-(v[y].y-v[o].y)*(v[p].x-v[o].x))*c,n=(o,y,p,w)=>e(y,p,o)>=0&&e(p,w,o)>=0&&e(w,y,o)>=0,t=0;for(;r.length>3&&t++<1e3;){let o=!1;for(let y=0;y<r.length;y++){let p=r[(y+r.length-1)%r.length],w=r[y],P=r[(y+1)%r.length];if(!(e(p,w,P)<=1e-9)&&!r.some(F=>F!==p&&F!==w&&F!==P&&n(F,p,w,P))){C.push([p,w,P]),r.splice(y,1),o=!0;break}}if(!o)break}return r.length===3&&C.push([r[0],r[1],r[2]]),C}function Ya(v,g){let r=v.length/2,C=new Float32Array(r*2);for(let u=0;u<r;u++){let c=(u+r-1)%r,e=(u+1)%r,n=v[u*2],t=v[u*2+1],o=n-v[c*2],y=t-v[c*2+1],p=v[e*2]-n,w=v[e*2+1]-t,P=Math.hypot(o,y)||1,F=Math.hypot(p,w)||1;o/=P,y/=P,p/=F,w/=F;let l=-y-w,B=o+p,f=Math.hypot(l,B);f<1e-6?(l=-y,B=o):(l/=f,B/=f);let S=Math.max(l*-y+B*o,.34);C[u*2]=n+l*g/S,C[u*2+1]=t+B*g/S}return C}function Ut(v,g){let r=Math.imul(Math.round(v*97)|0,668265261)^Math.imul(Math.round(g*131)|0,374761393);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var q1=v=>Math.round(v*10);function H1(v){let g=document.createElement("canvas");g.width=2048,g.height=80;let r=g.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,g.width,g.height),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.font='600 50px "Helvetica Neue", Helvetica, Arial, sans-serif';let C="G. WAYNE CLOUGH UNDERGRADUATE LEARNING COMMONS",u=r.measureText(C).width,c=Math.min(1,1960/u);r.setTransform(c,0,0,1,g.width/2,g.height/2+2),r.fillText(C,0,0);let e=new v.CanvasTexture(g);return e.colorSpace=v.NoColorSpace,e.anisotropy=4,e.minFilter=v.LinearMipmapLinearFilter,e}var j1=`
varying vec4 vK;
uniform sampler2D uSign;
uniform vec4 uSignR;
uniform vec3 uGlassLo, uGlassHi, uFrame, uFrameL, uMortar;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// distance to the nearest grid line of spacing s
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
vec3 glassTone(float t, float h) { return mix(uGlassLo, uGlassHi, 0.18 + 0.5 * t * t) * (0.88 + 0.24 * h) + uHorizon * 0.05; }
`,U1=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float u = abs(n.x) > abs(n.z) ? P.z : P.x;
float au = max(fwidth(u), 1e-4), ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
float glow = 0.0;                         // night light share on this pixel
vec3 glowC = vec3(1.0, 0.6, 0.32);       // warm interiors, as buildings.js
if (kind < 0.5) {
  albedo = base * (0.95 + 0.09 * vnoise(P.xz * 0.6 + P.y * 0.45));
  if (vK.y > 0.5) {
    // lit soffit: round downlights on a 3 m grid, a soft wash between them
    vec2 f = fract(P.xz / 3.0) - 0.5;
    glow = 0.05 + 0.45 * (1.0 - smoothstep(0.07, 0.15, length(f)));
    glowC = vec3(1.0, 0.8, 0.58);
  }
} else if (kind < 1.5) {
  // ---------------- brick: light mortar, per-brick tint, faded to the average when courses are sub-pixel
  float c = P.y / 0.0677, row = floor(c);
  float bu = u / 0.203 + 0.5 * mod(row, 2.0);
  float fineB = clamp(0.3 / max(fwidth(c), 1e-4) - 0.2, 0.0, 1.0);
  vec3 br = base * mix(0.9, 1.07, smoothstep(5.0, 17.0, P.y)) * (0.93 + 0.12 * vnoise(vec2(u, P.y) * 0.35));
  vec3 brD = br * (0.88 + 0.22 * hash2(vec2(floor(bu), row)));
  float joint = max(thin(gridD(c, 1.0) * 0.0677, 0.006, ay), thin(gridD(bu, 1.0) * 0.203, 0.006, au));
  brD = mix(brD, uMortar, joint);
  albedo = mix(mix(br, uMortar, 0.05), brD, fineB);
  albedo *= 1.0 - 0.06 * thin(gridD(P.y - 0.2, 1.354), 0.015, ay);   // faint horizontal joints scoring the brick (b01)
  float mode = floor(vK.y + 0.5);
  float win = 0.0, frame = 0.0, wy = 0.0, dark = 1.0;
  vec2 cell = vec2(0.0);
  if (mode == 1.0) {
    // bar: continuous lower ribbon window under the blades; the upper row is a near-continuous ribbon of 2.24 m panes
    // between thin light mullions on a 2.4 m pitch (c03, b01)
    float rb = inside(P.y, 8.6, 10.45, ay);
    float mr = thin(gridD(u, 1.5), 0.035, au);
    float px = (fract(u / 2.4) - 0.5) * 2.4;
    float pw = inside(P.y, 12.75, 14.25, ay) * inside(abs(px), -1.0, 1.12, au);
    float pf = inside(P.y, 12.65, 14.35, ay) * inside(abs(px), -1.0, 1.2, au);
    win = max(rb * (1.0 - mr), pw);
    frame = max(rb * mr, pf - pw);
    dark = mix(1.0, 0.5, rb);
    wy = rb > 0.5 ? (P.y - 8.6) / 1.85 : (P.y - 12.75) / 1.5;
    cell = rb > 0.5 ? vec2(floor(u / 3.0), 1.0) : vec2(floor(u / 2.4), 2.0);
    shadeK *= 1.0 - 0.25 * inside(P.y, 10.45, 10.65, ay);       // blade shadow line under the window head
  } else if (mode == 2.0) {
    // narrow vertical windows, 4.2 m floors
    float fy = P.y - floor((P.y + 0.8) / 4.2) * 4.2 + 0.8;
    float px = (fract(u / 2.9) - 0.5) * 2.9;
    float ok = step(0.5, P.y);
    win = ok * inside(fy, 1.0, 3.5, ay) * inside(abs(px), -1.0, 0.36, au);
    frame = ok * inside(fy, 0.92, 3.58, ay) * inside(abs(px), -1.0, 0.44, au) - win;
    wy = (fy - 1.0) / 2.5;
    cell = vec2(floor(u / 2.9), floor((P.y + 0.8) / 4.2));
  }
  vec3 g = glassTone(clamp(wy, 0.0, 1.0), hash2(cell + 3.0)) * dark;
  albedo = mix(albedo, uFrame, clamp(frame, 0.0, 1.0));
  albedo = mix(albedo, g, win);
  glow = win * step(hash2b(cell * 1.37 + 11.0), 0.55) * (0.22 + 0.3 * hash2(cell + 23.0));
} else if (kind < 2.5 || kind > 9.5) {
  // ---------------- glass curtain walls (mullion spacing vK.y, transom spacing vK.z, frame style vK.w) and the gallery
  bool gal = kind > 9.5;
  float ms = gal ? 1.5 : max(vK.y, 0.3), ts = gal ? 12.0 : max(vK.z, 0.3);
  float st = floor(vK.w + 0.5);
  float hwm = gal ? 0.035 : st == 1.0 ? 0.085 : 0.045;
  float mul = thin(gridD(u, ms), hwm, au);
  float tr = thin(gridD(P.y, ts), hwm * 0.9, ay);
  float fy = fract(P.y / ts);
  vec2 cell = vec2(floor(u / ms), floor(P.y / ts));
  float h = hash2(cell + 5.0);
  vec3 g = glassTone(fy, h);
  if (st == 1.0) g = mix(g, vec3(0.36, 0.42, 0.47), 0.5);              // light reflective panes on the bays
  if (st == 0.0) g *= 0.85;
  vec3 fr = st == 1.0 ? uFrameL : st == 0.0 ? uFrame * 0.55 : uFrame;
  if (gal) {
    // double-height gallery: dark interior, a mezzanine slab line, an exterior louvre band across the upper panes
    g = mix(uGlassLo * 0.6, uGlassHi * 0.55, smoothstep(-1.0, 6.0, P.y)) * (0.9 + 0.2 * hash2(vec2(floor(u / 1.5), 7.0))) + uHorizon * 0.04;
    float slab = inside(P.y, 3.45, 3.85, ay);
    g = mix(g, uFrame * 0.42, slab);
    float lv = inside(P.y, 4.85, 6.2, ay) * thin(gridD(P.y - 4.85, 0.27), 0.03, ay);
    tr = max(tr, lv);
    fr = uFrameL;
  }
  albedo = mix(g, fr, max(mul, tr));
  // night: the 24-hour gallery is one long lit strip with rows of ceiling lights; the glass rooms mostly lit, room by
  // room (three panes wide, one 4.2 m floor high), not pane by pane
  vec2 room = vec2(floor(u / (ms * 3.0)), floor((P.y + 0.6) / 4.2));
  float lit = gal ? 1.0 : step(hash2b(room * 1.37 + 11.0), st == 2.0 ? 0.85 : st == 1.0 ? 0.8 : 0.6);
  float bay = hash2(vec2(floor(u / 1.5), 3.0));
  float lv = gal ? (0.17 + 0.16 * thin(gridD(P.y - 0.6, 4.0), 0.22, ay) + 0.08 * smoothstep(1.0, 3.0, fract(P.y / 3.4) * 3.4)) * (0.7 + 0.45 * bay)
                 : (0.15 + 0.24 * hash2(room + 23.0)) * (st == 0.0 ? 0.7 : st == 1.0 ? 0.65 : 1.0);
  glow = (1.0 - max(mul, tr)) * lit * lv;
  if (gal) glowC = vec3(1.0, 0.68, 0.4);
} else if (kind < 3.5) {
  // ---------------- metal panels: horizontal seams every vK.y, vertical joints every 3 m
  float sp = max(vK.y, 0.3);
  vec2 cell = vec2(floor(u / 3.0), floor(P.y / sp));
  albedo = base * (0.94 + 0.08 * hash2(cell + 9.0)) * mix(0.93, 1.04, smoothstep(15.0, 26.0, P.y));
  albedo *= 1.0 - 0.22 * thin(gridD(P.y, sp), 0.03, ay) - 0.1 * thin(gridD(u, 3.0), 0.02, au);
} else if (kind < 4.5) {
  // ---------------- vertical ribbed / perforated silver screen
  float f = fract(u / 0.45);
  float rib = smoothstep(0.0, 0.15, f) * (1.0 - smoothstep(0.45, 0.6, f));
  float k = clamp(0.12 / au - 0.3, 0.0, 1.0);
  albedo = base * mix(0.96, 0.84 + 0.2 * rib, k) * (0.96 + 0.06 * vnoise(vec2(u * 0.2, P.y * 0.3)));
} else if (kind < 5.5) {
  // ---------------- roof membrane
  albedo = base * (0.88 + 0.16 * fbm3(P.xz * 0.13));
  albedo *= 1.0 - 0.06 * thin(gridD(P.x, 1.83), 0.03, max(fwidth(P.x), 1e-4));
} else if (kind < 6.5) {
  // ---------------- solar panels: dark cells, light grid, sky sheen on the face
  float gx = thin(gridD(P.x, 1.0), 0.025, max(fwidth(P.x), 1e-4)), gz = thin(gridD(P.z + P.y, 0.8), 0.02, max(fwidth(P.z), 1e-4));
  albedo = mix(base, uFrame * 0.6, max(gx, gz) * 0.6) + uHorizon * 0.08 * smoothstep(0.3, 0.9, n.y);
} else if (kind < 7.5) {
  // ---------------- foliage: leaf dabs, darker toward the heart, lighter where the crown faces the sky
  float d = fbm3(P.xz * 1.3 + P.y * 0.9);
  float dab = vnoise(P.xz * 2.4 + vec2(P.y * 1.9, -P.y * 1.3));
  albedo = base * (0.62 + 0.55 * d) * (0.72 + 0.36 * smoothstep(-0.5, 0.9, n.y)) * (0.72 + 0.46 * smoothstep(0.3, 0.7, dab));
  shadeK *= 0.85 + 0.15 * d;
} else if (kind < 8.5) {
  // ---------------- roof garden: sedum and grass patches between grey pavers (vK.y = 1: pavers only)
  vec2 q = P.xz;
  float jx = thin(gridD(q.x, 0.6), 0.012, max(fwidth(q.x), 1e-4)), jz = thin(gridD(q.y, 0.6), 0.012, max(fwidth(q.y), 1e-4));
  vec3 pav = vec3(0.49, 0.48, 0.45) * (0.92 + 0.12 * hash2(floor(q / 0.6))) * (1.0 - 0.25 * max(jx, jz));
  float plant = vK.y > 1.5 ? 1.0 : vK.y > 0.5 ? 0.0 : smoothstep(0.44, 0.5, fbm3(q * 0.16 + 3.0) + 0.1 * step(68.0, -q.x + 136.0));
  float m = fbm3(q * 0.9);
  vec3 sed = mix(base * 0.75, base * 1.35, m);
  sed = mix(sed, vec3(0.55, 0.42, 0.2), smoothstep(0.62, 0.7, fbm3(q * 0.35 + 9.0)));   // tan fountain grasses
  albedo = mix(pav, sed, plant);
} else {
  // ---------------- name band (kind 9)
  vec2 st2 = vec2((P.x - uSignR.x) / (uSignR.y - uSignR.x), (P.y - uSignR.z) / (uSignR.w - uSignR.z));
  float m = texture2D(uSign, vec2(st2.x, st2.y)).r;
  albedo = mix(base, vec3(0.042, 0.045, 0.05), m);
  glow = 0.1 * (1.0 - m);
  glowC = vec3(1.0, 0.72, 0.46);
}
emissive += glowC * glow * uNight;
`;var o1={};Qo(o1,{build:()=>en,meta:()=>$1});var $1={key:"tech_green",name:"Tech Green",osmIds:[],anchor:[.1,-.3],facts:["Campus quad, dedicated 2011","Over a 1.4 million gallon cistern","Largest open space on campus: room for 10,000","Einstein by Robert Berks sits at the north-west corner"]},xo=0,Za=1,Be=2,Te=3,Y1=4,X1=5,Z1=6,Q1=7,Qa=8,Ja=9,J1=10,tn=[-48.5,-48.3],t1=125*Math.PI/180,on=[-43.2,-61];async function en(v){let{THREE:g}=v,r=(X,Z)=>v.heightAt(X,Z),C=X=>v.look.lin(X),u={stone:C("#C4BFB3"),cap:C("#D3CFC5"),concrete:C("#C9C4B8"),coping:C("#D6D2C8"),gravel:C("#BFAE88"),mulch:C("#A08C78"),steel:C("#A8A69C"),bronze:C("#8A7A66"),granite:C("#AEAFAD"),dais:C("#3A3A3A"),post:C("#1F1F1E"),fabric:C("#D9D0B8"),table:C("#2C302E"),phone:C("#2A2B2D"),blue:C("#3D6FD9"),paper:C("#D8D2C0")},c=Qe(),e=v.collide,n=[],t=v.world.barriers.filter(X=>X.kind==="wall"&&an(X.pts)),o=0;for(let X of t){let Z=nn(X.pts,2),q=Z.length/2,c0=.23,j=.28,x0=[],h0=[];for(let J=0;J<q;J++){let A0=r(Z[J*2],Z[J*2+1]);x0.push(A0+.92),h0.push(A0-.5)}for(let J=0;J<q-1;J++){let A0=Z[J*2],F0=Z[J*2+1],B0=Z[J*2+2],W0=Z[J*2+3],k0=B0-A0,Q0=W0-F0,S0=Math.hypot(k0,Q0)||1,U0=Q0/S0,p0=-k0/S0;for(let pt of[1,-1]){let ct=pt*c0;c.poly([[A0+U0*ct,h0[J],F0+p0*ct],[B0+U0*ct,h0[J+1],W0+p0*ct],[B0+U0*ct,x0[J+1],W0+p0*ct],[A0+U0*ct,x0[J],F0+p0*ct]],[U0*pt,0,p0*pt],u.stone,Za);let b=pt*j;c.poly([[A0+U0*b,x0[J],F0+p0*b],[B0+U0*b,x0[J+1],W0+p0*b],[B0+U0*b,x0[J+1]+.08,W0+p0*b],[A0+U0*b,x0[J]+.08,F0+p0*b]],[U0*pt,0,p0*pt],u.cap,Be)}c.poly([[A0+U0*j,x0[J]+.08,F0+p0*j],[B0+U0*j,x0[J+1]+.08,W0+p0*j],[B0-U0*j,x0[J+1]+.08,W0-p0*j],[A0-U0*j,x0[J]+.08,F0-p0*j]],[0,1,0],u.cap,Be)}for(let[J,A0]of[[0,1],[q-1,q-2]]){let F0=Z[J*2],B0=Z[J*2+1],W0=F0-Z[A0*2],k0=B0-Z[A0*2+1],Q0=Math.hypot(W0,k0)||1,S0=W0/Q0,U0=k0/Q0;c.poly([[F0-U0*j,h0[J],B0+S0*j],[F0+U0*j,h0[J],B0-S0*j],[F0+U0*j,x0[J]+.08,B0-S0*j],[F0-U0*j,x0[J]+.08,B0+S0*j]],[S0,0,U0],u.stone,Za)}for(let J=0;J<q-1;J+=2){let A0=Math.min(J+2,q-1),F0=Z[J*2],B0=Z[J*2+1],W0=Z[A0*2],k0=Z[A0*2+1],Q0=W0-F0,S0=k0-B0,U0=Math.hypot(Q0,S0)||1,p0=S0/U0*j,pt=-Q0/U0*j,ct=-1e9,b=1e9;for(let N=J;N<=A0;N++)ct=Math.max(ct,x0[N]+.08),b=Math.min(b,h0[N]);e.addPolygon(new Float32Array([F0+p0,B0+pt,W0+p0,k0+pt,W0-p0,k0-pt,F0-p0,B0-pt]),{top:ct,bottom:b-.5,id:`culc:green-wall${o++}`})}}let y=-26,p=20,w=16,P=[45.5,50.5,55.5],F=5,l=.45,B=Array.from({length:w+1},(X,Z)=>y+(p-y)*Z/w),f=P.map(()=>[]),S=P.map(()=>[]);for(let X=0;X<w;X++){let Z=B[X],q=B[X+1],c0=Math.min(r(Z,P[0]-.4),r(q,P[0]-.4));P.forEach((j,x0)=>{let h0=Math.max(r(Z,j+F),r(q,j+F),r(Z,j+1),r(q,j+1))+.06;f[x0][X]=Math.min(Math.max(h0,c0+.3),c0+.56),S[x0][X]=(c0+f[x0][X])/2,c0=f[x0][X]})}let I=(X,Z,q,c0,j,x0,h0)=>c.poly([[X,j,q],[X,c0,Z],[X,x0,Z],[X,x0,q]],[h0,0,0],u.concrete,Te);P.forEach((X,Z)=>{let q=X+l,c0=X+F,j=f[Z],x0=S[Z];for(let h0=0;h0<w;h0++){let J=B[h0],A0=B[h0+1],F0=j[h0],B0=x0[h0],W0=Z?f[Z-1][h0]-.02:r(J,X)-.4,k0=Z?f[Z-1][h0]-.02:r(A0,X)-.4;if(c.poly([[J,W0,X],[A0,k0,X],[A0,B0,X],[J,B0,X]],[0,0,-1],u.concrete,Te),c.poly([[J,B0,X],[A0,B0,X],[A0,B0,q],[J,B0,q]],[0,1,0],u.coping,Te),c.poly([[J,B0-.02,q],[A0,B0-.02,q],[A0,F0,q],[J,F0,q]],[0,0,-1],u.concrete,Te),c.poly([[J,F0,q],[A0,F0,q],[A0,F0,c0],[J,F0,c0]],[0,1,0],u.gravel,Y1),h0<w-1){let Q0=x0[h0+1],S0=j[h0+1];Q0!==B0&&I(A0,X,q,Math.min(B0,Q0),Math.min(B0,Q0),Math.max(B0,Q0),Math.sign(B0-Q0)),S0!==F0&&I(A0,q,c0,Math.min(F0,S0),Math.min(F0,S0),Math.max(F0,S0),Math.sign(F0-S0))}if(Z===2){let Q0=r(J,c0)-.3,S0=r(A0,c0)-.3;F0>Math.min(Q0,S0)+.35&&c.poly([[A0,S0,c0],[J,Q0,c0],[J,F0,c0],[A0,F0,c0]],[0,0,1],u.concrete,Te)}e.addPolygon(new Float32Array([J,X,A0,X,A0,q,J,q]),{top:B0,bottom:r(J,X)-2,id:`culc:green-tread${Z}_${h0}`}),e.addPolygon(new Float32Array([J,q,A0,q,A0,c0,J,c0]),{top:F0,bottom:r(J,X)-2,id:`culc:green-tier${Z}_${h0}`})}for(let[h0,J,A0]of[[y,0,-1],[p,w-1,1]])I(h0,X,q,r(h0,X)-.4,r(h0,q)-.4,x0[J],A0),I(h0,q,c0,r(h0,q)-.4,r(h0,c0)-.4,j[J],A0)}),n.push(new Float32Array([y-.6,P[0]-.6,p+.6,P[0]-.6,p+.6,P[2]+F+.4,y-.6,P[2]+F+.4]));let V=(X,Z)=>f[X][Math.max(0,Math.min(w-1,Math.floor((Z-y)*w/(p-y))))],n0=[[0,-19],[0,-5],[0,9],[1,-14],[1,1],[1,15],[2,-21],[2,-8],[2,5],[2,16]].map(([X,Z],q)=>[X,Z,P[X]+2.9+.6*(Ut(q,3)-.5)]);n0.forEach(([X,Z,q],c0)=>{let j=V(X,Z);c.cyl(Z,q,.05,j,j+.72,6,u.table,xo),c.cyl(Z,q,.46,j+.72,j+.76,10,u.table,xo,!0);for(let x0 of[.4+c0,2.5+c0,4.6+c0]){let h0=Z+Math.cos(x0)*.85,J=V(X,h0);c.cyl(h0,q+Math.sin(x0)*.85,.19,J,J+.46,8,u.table,xo,!0)}e.addCircle(Z,q,.5,{top:j+.76,bottom:j-.5,id:`culc:green-table${c0}`,walkable:!1},8)});let G=[[[24,49],[28.2,49.6]],[[30.6,51.2],[34.8,50.8]],[[25,54.6],[29.2,55]],[[31.4,55.6],[35.4,56.2]]];{for(let h0=0;h0<9;h0++)for(let J=0;J<6;J++){let A0=22+19*h0/9,F0=22+19*(h0+1)/9,B0=45.5+(58-45.5)*J/6,W0=45.5+(58-45.5)*(J+1)/6;c.poly([[A0,r(A0,B0)+.035,B0],[F0,r(F0,B0)+.035,B0],[F0,r(F0,W0)+.035,W0],[A0,r(A0,W0)+.035,W0]],[0,1,0],u.mulch,X1)}n.push(new Float32Array([22,45.5,41,45.5,41,58,22,58])),G.forEach(([h0,J],A0)=>{for(let[F0,B0]of[h0,J]){let W0=r(F0,B0);c.cyl(F0,B0,.065,W0-.4,W0+2.35,8,u.post,xo,!0),e.addCircle(F0,B0,.14,{top:W0+2.35,bottom:W0-1,id:`culc:green-hpost${A0}`,walkable:!1},8)}sn(c,h0,J,r,u.fabric)})}for(let[X,Z]of[[31,-50],[28.6,-51.8],[27.3,-50.4],[22,-41],[12,-47.5],[7.5,-36],[26,-29],[-4,-31],[-19,-44]]){let q=r(X,Z)+.035,c0=[];for(let j=0;j<12;j++){let x0=j/12*Math.PI*2;c0.push([X+Math.cos(x0)*.52,q,Z+Math.sin(x0)*.52])}c.poly(c0,[0,1,0],u.steel,Z1,X,Z),n.push(new Float32Array([X-.7,Z-.7,X+.7,Z-.7,X+.7,Z+.7,X-.7,Z+.7]))}ln(c,r,u,e,n);{let[X,Z]=on,q=r(X,Z)+.09,c0=[];for(let j=0;j<16;j++){let x0=j/16*Math.PI*2;c0.push([X+Math.cos(x0)*1.65,q,Z+Math.sin(x0)*1.65])}c.poly(c0,[0,1,0],u.bronze,J1,X,Z)}[[-49.6,-65.2],[47.4,-68.8],[-49.6,68.4]].forEach(([X,Z],q)=>{let c0=r(X,Z);c.box(X-.15,X+.15,c0-.3,c0+2.45,Z-.15,Z+.15,u.phone,xo,u.phone,xo),c.box(X-.13,X+.13,c0+2.45,c0+2.75,Z-.13,Z+.13,u.blue,Ja,u.phone,xo),c.box(X-.17,X+.17,c0+2.75,c0+2.82,Z-.17,Z+.17,u.phone,xo,u.phone,xo),c.box(X-.16,X+.16,c0+1.1,c0+1.55,Z-.02-.15,Z-.15,u.blue,Ja,null),e.addCircle(X,Z,.24,{top:c0+2.82,bottom:c0-1,id:`culc:green-phone${q}`,walkable:!1},8)});let r0=v.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; varying vec4 vK;",vertexMain:"vK = aK;",fragmentPars:cn,fragmentMain:fn,uniforms:{uBrick:{value:v.look.linV("#9C5642")},uConc:{value:v.look.linV("#C9C4B8")}}}),U=new g.Mesh(c.build(g),r0);U.matrixAutoUpdate=!1,U.name="tech_green";let t0=new g.Group;t0.add(U),v.castShadow(t0);let I0=new Float32Array([-34.5,-54.1,36.4,-53,34.7,44.5,-36.3,44.5]);I0.grassOk=!0,n.push(I0,new Float32Array([46,-50,61,-50,61,44,46,44])),v.treeless.push(...n);let q0=[];for(let[X,Z]of[[37.7,-52],[36,-38.5]])q0.push(X,Z,1,.65);for(let X=-28;X<=43;X+=10)q0.push(37.3,X,1,.65);for(let X=-50;X<=40;X+=10)q0.push(-37.6,X,1,.65);for(let X=-45;X<=35;X+=10)q0.push(55,X,1,.65);let j0=(X,Z,[q,c0],[j,x0])=>{let h0=j-q,J=x0-c0,A0=Math.max(0,Math.min(1,((X-q)*h0+(Z-c0)*J)/(h0*h0+J*J)));return Math.hypot(X-q-h0*A0,Z-c0-J*A0)};for(let X of[P[0]+2.7,P[1]+2.7,P[2]+2.7,63.3])for(let Z=-36;Z<40;Z+=6.5){let q=Z+1.5*(Ut(Z,X)-.5),c0=X+1.5*(Ut(X,Z)-.5);if(n0.some(([,x0,h0])=>Math.hypot(q-x0,c0-h0)<1.6)||G.some(([x0,h0])=>j0(q,c0,x0,h0)<1.2))continue;let j=Ut(q,c0)<.2;q0.push(q,c0,j?0:1,j?.5:.55+.15*Ut(c0,q))}return v.anchors.techGreenTrees=new Float32Array(q0),t0}function an(v){for(let g=0;g<v.length;g+=2)if(Math.abs(v[g])>58||v[g+1]<-72||v[g+1]>74)return!1;return!0}function nn(v,g){let r=[v[0],v[1]];for(let C=2;C<v.length;C+=2){let u=v[C-2],c=v[C-1],e=v[C],n=v[C+1],t=Math.max(1,Math.ceil(Math.hypot(e-u,n-c)/g));for(let o=1;o<=t;o++)r.push(u+(e-u)*o/t,c+(n-c)*o/t)}return r}function sn(v,g,r,C,u){let[c,e]=g,[n,t]=r,o=n-c,y=t-e,p=Math.hypot(o,y),w=-y/p,P=o/p,F=C(c,e)+1.55,l=C(n,t)+1.55,B=8,f=[];for(let S=0;S<=B;S++){let I=S/B,V=1*Math.sin(Math.PI*I),n0=.12+.48*Math.sin(Math.PI*Math.min(1,Math.max(0,(I-.08)/.84)));f.push([c+o*I,F+(l-F)*I-V,e+y*I,n0])}for(let S=0;S<B;S++){let[I,V,n0,G]=f[S],[r0,U,t0,I0]=f[S+1],q0=[[I-w*G,V+.08*G,n0-P*G],[r0-w*I0,U+.08*I0,t0-P*I0],[r0+w*I0,U+.08*I0,t0+P*I0],[I+w*G,V+.08*G,n0+P*G]];v.poly(q0,[0,1,0],u,Qa),v.poly(q0,[0,-1,0],u,Qa)}}function ln(v,g,r,C,u){let[c,e]=tn,n=g(c,e)+.04,t=Math.cos(-t1),o=Math.sin(-t1),y=(t0,I0,q0)=>[c+t0*t+q0*o,n+I0,e-t0*o+q0*t],p=2.3,w=.42,P=.5,F=-1.75,l=1.75,B=12,f=(t0,I0,q0)=>y(Math.sin(I0)*t0,q0,Math.cos(I0)*t0),S=[];for(let t0=0;t0<16;t0++){let I0=t0/16*Math.PI*2;S.push(y(Math.cos(I0)*(p+.02),.02,Math.sin(I0)*(p+.02)))}v.poly(S,[0,1,0],r.dais,xo);for(let t0=0;t0<3;t0++){let I0=p+P*t0,q0=p+P*3,j0=w*(t0+1),X=t0?w*t0:-.4;for(let q=0;q<B;q++){let c0=F+(l-F)*q/B,j=F+(l-F)*(q+1)/B,x0=(c0+j)/2,h0=I0+P;v.poly([f(I0,c0,j0),f(I0,j,j0),f(h0,j,j0),f(h0,c0,j0)],[0,1,0],r.granite,Be),v.poly([f(I0,c0,X),f(I0,j,X),f(I0,j,j0),f(I0,c0,j0)],Ge(-Math.sin(x0),-Math.cos(x0),t,o),r.granite,Be),t0===2&&v.poly([f(q0,j,-.4),f(q0,c0,-.4),f(q0,c0,j0),f(q0,j,j0)],Ge(Math.sin(x0),Math.cos(x0),t,o),r.granite,Be)}for(let q of[F,l]){let c0=q<0?-1:1;v.poly([f(I0,q,-.4),f(q0,q,-.4),f(q0,q,j0),f(I0,q,j0)],Ge(c0*Math.cos(q),-c0*Math.sin(q),t,o),r.granite,Be)}let Z=[];for(let q=0;q<=B;q++){let c0=F+(l-F)*q/B,j=f(I0,c0,0);Z.push(j[0],j[2])}for(let q=B;q>=0;q--){let c0=F+(l-F)*q/B,j=f(q0,c0,0);Z.push(j[0],j[2])}C.addPolygon(new Float32Array(Z),{top:n+j0,bottom:n-1,id:`culc:green-einstein_step${t0}`})}let I=p+.78,V=r.bronze,n0=(t0,I0,q0,j0,X=8)=>rn(v,y(...t0),y(...I0),q0,j0,X,V);n0([0,.95,I+.08],[0,2.35,I+.3],.5,.55),n0([-.6,2.24,I+.3],[.6,2.24,I+.3],.24,.24),n0([0,2.4,I+.28],[0,2.62,I+.22],.17,.16,6),v.blob(...y(0,2.93,I+.16),.33,.4,.34,V,5),v.blob(...y(0,3.06,I+.3),.45,.33,.42,V,9);for(let t0 of[-1,1])n0([t0*.3,1.1,I+.02],[t0*.55,1.36,I-1.1],.31,.24),n0([t0*.55,1.36,I-1.1],[t0*.6,.18,I-1.42],.21,.15),n0([t0*.6,.12,I-1.36],[t0*.66,.12,I-1.86],.14,.12,6),n0([t0*.64,2.2,I+.3],[t0*.74,1.55,I-.12],.19,.16);n0([-.74,1.55,I-.12],[-.55,1.5,I-1],.15,.12,6),n0([.74,1.55,I-.12],[.62,1.46,I-.86],.15,.12,6);let G=[y(-.75,1.42,I-1.05),y(-.12,1.5,I-1.12),y(-.08,1.86,I-.95),y(-.71,1.78,I-.88)];v.poly(G,Ge(0,-1,t,o),r.paper,xo),v.poly(G,Ge(0,1,t,o),r.paper,xo);let r0=y(0,0,I-.6);C.addCircle(r0[0],r0[2],.95,{top:n+3.4,bottom:n-1,id:"culc:green-einstein",walkable:!1},10);let U=[];for(let t0=0;t0<12;t0++){let I0=t0/12*Math.PI*2;U.push(c+Math.cos(I0)*(p+1.9),e+Math.sin(I0)*(p+1.9))}u.push(new Float32Array(U))}function Ge(v,g,r,C){return[v*r+g*C,0,-v*C+g*r]}function rn(v,g,r,C,u,c,e){let n=[r[0]-g[0],r[1]-g[1],r[2]-g[2]],t=Math.hypot(...n),o=n.map(F=>F/t),y=Math.abs(o[1])<.9?[0,1,0]:[1,0,0],p=[o[1]*y[2]-o[2]*y[1],o[2]*y[0]-o[0]*y[2],o[0]*y[1]-o[1]*y[0]],w=Math.hypot(...p);p=p.map(F=>F/w);let P=[o[1]*p[2]-o[2]*p[1],o[2]*p[0]-o[0]*p[2],o[0]*p[1]-o[1]*p[0]];for(let F=0;F<c;F++){let l=F/c*Math.PI*2,B=(F+1)/c*Math.PI*2,f=(l+B)/2,S=(U,t0)=>[Math.cos(U)*p[0]*t0+Math.sin(U)*P[0]*t0,Math.cos(U)*p[1]*t0+Math.sin(U)*P[1]*t0,Math.cos(U)*p[2]*t0+Math.sin(U)*P[2]*t0],I=S(l,C),V=S(B,C),n0=S(l,u),G=S(B,u),r0=S(f,1);v.poly([[g[0]+I[0],g[1]+I[1],g[2]+I[2]],[g[0]+V[0],g[1]+V[1],g[2]+V[2]],[r[0]+G[0],r[1]+G[1],r[2]+G[2]],[r[0]+n0[0],r[1]+n0[1],r[2]+n0[2]]],r0,e,Q1)}}var cn=`
varying vec4 vK;
uniform vec3 uBrick, uConc;
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float gridD(float x, float s) { float f = fract(x / s); return min(f, 1.0 - f) * s; }
`,fn=`
float kind = floor(vK.x + 0.5);
vec3 P = vWorld;
float u = abs(n.x) > abs(n.z) ? P.z : P.x;
float au = max(fwidth(u), 1e-4), ay = max(fwidth(P.y), 1e-4);
vec3 base = vColor;
albedo = base;
if (kind < 0.5) {
  albedo = base * (0.95 + 0.08 * vnoise(P.xz * 0.9 + P.y));
} else if (kind < 1.5) {
  // ashlar: 0.3 m courses of 0.55-0.95 m blocks, light mortar, per-block tint
  float row = floor(P.y / 0.3), bu = u / 0.75 + 0.5 * mod(row, 2.0) + 0.3 * hash2(vec2(row, 7.0));
  float j = max(thin(gridD(P.y, 0.3), 0.007, ay), thin(gridD(bu, 1.0) * 0.75, 0.007, au));
  albedo = base * (0.86 + 0.22 * hash2(vec2(floor(bu), row))) * (0.94 + 0.1 * vnoise(vec2(u, P.y) * 3.0));
  albedo = mix(albedo, base * 1.12, j * clamp(0.02 / max(au, ay), 0.0, 1.0));
} else if (kind < 2.5) {
  // granite: fine salt-and-pepper speckle, faded when sub-pixel
  float f = clamp(0.03 / max(fwidth(P.x) + fwidth(P.z) + ay, 1e-4) - 0.3, 0.0, 1.0);
  float sp = hash2(floor(P.xz * 40.0 + P.y * 37.0));
  albedo = base * (0.96 + 0.08 * vnoise(P.xz * 2.0 + P.y)) * mix(1.0, 0.92 + 0.14 * sp, f);
} else if (kind < 3.5) {
  // concrete: saw-cut joints every 1.5 m, faint mottling
  float jj = thin(gridD(u, 1.5), 0.006, au) * step(abs(n.y), 0.5) + thin(gridD(P.x, 1.5), 0.006, max(fwidth(P.x), 1e-4)) * step(0.5, n.y);
  albedo = base * (0.92 + 0.12 * fbm3(P.xz * 0.6 + P.y)) * (1.0 - 0.3 * jj);
} else if (kind < 4.5) {
  // decomposed granite gravel
  float f = clamp(0.05 / max(fwidth(P.x) + fwidth(P.z), 1e-4) - 0.3, 0.0, 1.0);
  albedo = base * (0.9 + 0.18 * fbm3(P.xz * 0.5)) * mix(1.0, 0.82 + 0.3 * hash2(floor(P.xz * 25.0)), f);
} else if (kind < 5.5) {
  // shredded bark mulch: dark chips, a lighter dry cast
  float f = clamp(0.06 / max(fwidth(P.x) + fwidth(P.z), 1e-4) - 0.3, 0.0, 1.0);
  float ch = hash2(floor(vec2(P.x * 9.0 + P.z * 3.0, P.z * 14.0 - P.x * 2.0)));
  float ch2 = hash2(floor(vec2(P.x * 4.0 - P.z * 6.0, P.z * 5.0 + P.x * 7.0)) + 17.0);
  albedo = base * (0.78 + 0.4 * fbm3(P.xz * 0.35)) * mix(1.0, 0.6 + 0.45 * ch + 0.25 * ch2, f);
  albedo = mix(albedo, base * vec3(1.25, 1.15, 1.0), 0.3 * smoothstep(0.55, 0.8, fbm3(P.xz * 0.9 + 4.0)));
} else if (kind < 6.5) {
  // pale galvanised hatch lid in a dark recessed rim, a faint inner ring (vK.yz = centre)
  float r = length(P.xz - vK.yz);
  float fr = max(fwidth(r), 1e-4);
  float gap = thin(abs(r - 0.47), 0.05, fr);
  float ring = thin(abs(r - 0.25), 0.012, fr);
  albedo = base * (1.0 - 0.2 * ring) * (0.9 + 0.15 * vnoise(P.xz * 18.0));
  albedo = mix(albedo, vec3(0.023), gap);   // dark recessed rim (g01)
} else if (kind < 7.5) {
  // rough cast bronze: lumpy highlights, dark hollows, a little green-brown patina
  float rough = fbm3(P.xz * 5.0 + vec2(P.y * 4.3, -P.y * 3.1));
  albedo = base * (0.55 + 0.75 * rough);
  albedo = mix(albedo, vec3(0.16, 0.16, 0.11), 0.25 * smoothstep(0.55, 0.75, fbm3(P.zx * 1.7 + P.y * 1.3)));
} else if (kind < 8.5) {
  // hammock cloth: woven stripes along the length
  albedo = base * (0.9 + 0.1 * step(0.5, fract(u * 3.0)));
} else if (kind < 9.5) {
  // blue emergency light
  albedo = base;
  emissive += vec3(0.25, 0.45, 1.0) * (0.25 + 1.4 * uNight);
} else {
  // plaque: bronze disc with a ring of raised letters, radial brick ring, concrete outside (vK.yz = centre)
  vec2 d = P.xz - vK.yz;
  float r = length(d), a = atan(d.y, d.x), fr = max(fwidth(r), 1e-4);
  vec3 bz = vec3(0.26, 0.2, 0.13) * (0.85 + 0.3 * vnoise(d * 30.0));
  float letters = step(0.33, r) * step(r, 0.48) * step(0.45, hash2(vec2(floor(a * 22.0), floor(r * 30.0))));
  bz = mix(bz, vec3(0.62, 0.55, 0.42), letters * 0.8);
  float rowR = floor((r - 0.6) / 0.21), bc = floor(a * r / 0.2 + rowR * 0.5);
  vec3 br = uBrick * (0.85 + 0.3 * hash2(vec2(bc, rowR)));
  float mj = max(thin(gridD(r - 0.6, 0.21), 0.006, fr), thin(gridD(a * r / 0.2 + rowR * 0.5, 1.0) * 0.2, 0.006, max(fwidth(a * r), 1e-4)));
  br = mix(br, uConc * 0.9, mj);
  albedo = r < 0.58 ? bz : r < 1.6 ? br : uConc * (0.95 + 0.08 * vnoise(d * 4.0));
}
`;var a1={};Qo(a1,{build:()=>mn,meta:()=>hn});var hn={key:"coda",name:"CODA",osmIds:["w714119667","w791413998","w42792936"],anchor:[866,-92],facts:["CODA: 21 floors, 118.9 m, opened May 2019",'Glass core lifted on a white "martini glass" column',"Crum & Forster Building (1926) kept at its foot","Linear plaza runs from Spring St to W Peachtree"]},Y0=0,wa=1,dn=2,ya=3,We=4,e1=5,Ma=6,wo=7,Je=8,ta=9,oa=10,Oe=11;var un=13;async function mn(v){let{THREE:g,world:r,collide:C,look:u}=v,c=v.heightAt,e=E=>r.buildings.find(T=>T.id===E),n=e("w714119667"),t=e("w791413998"),o=e("w42792936");if(!n||!t||!o)throw new Error("OSM outlines missing");let y=[],p=[],w=[],P=[],F=[],l=[],B=0,f=E=>{let T=u.lin(E);return[T.r,T.g,T.b]};function S(E,T,W,Y,o0,f0,e0,d0,u0,E0,v0=0,G0=1,L0=0){return y.push(E,T,W),p.push(Y,o0,f0),w.push(e0[0],e0[1],e0[2]),P.push(d0,u0,E0,v0),F.push(G0,L0),B++}function I(E,T,W,Y,o0,f0){let e0=y[E*3],d0=y[E*3+1],u0=y[E*3+2],E0=y[T*3]-e0,v0=y[T*3+1]-d0,G0=y[T*3+2]-u0,L0=y[W*3]-e0,ot=y[W*3+1]-d0,$0=y[W*3+2]-u0;(v0*$0-G0*ot)*Y+(G0*L0-E0*$0)*o0+(E0*ot-v0*L0)*f0<0?l.push(E,W,T):l.push(E,T,W)}let V=(E,T,W,Y,o0,f0,e0)=>{I(E,T,W,o0,f0,e0),I(E,W,Y,o0,f0,e0)};function n0(E,T,W,Y,o0,f0,e0,d0,u0={}){let E0=Math.hypot(W-E,Y-T);if(E0<.02||f0-o0<.01)return;let v0=(Y-T)/E0,G0=-(W-E)/E0;u0.flip&&(v0=-v0,G0=-G0);let L0=u0.vb||0,ot=u0.p||0,$0=u0.q||0,xt=u0.u0||0,wt=u0.m?E0/Math.max(1,Math.round(E0/u0.m)):1,jt=S(E,o0,T,v0,0,G0,e0,d0,xt,o0-L0,ot,wt,$0),Qt=S(W,o0,Y,v0,0,G0,e0,d0,xt+E0,o0-L0,ot,wt,$0),Io=S(W,f0,Y,v0,0,G0,e0,d0,xt+E0,f0-L0,ot,wt,$0),Ro=S(E,f0,T,v0,0,G0,e0,d0,xt,f0-L0,ot,wt,$0);V(jt,Qt,Io,Ro,v0,0,G0)}function G(E,T,W,Y,o0,f0){let e0=ea(E),d0=e0.length/2;for(let u0=0;u0<d0;u0++){let E0=(u0+1)%d0,v0=e0[u0*2],G0=e0[u0*2+1],L0=e0[E0*2],ot=e0[E0*2+1],$0=Math.hypot(L0-v0,ot-G0)||1,xt=typeof f0=="function"?f0(v0,G0,L0,ot,(ot-G0)/$0,-(L0-v0)/$0):f0||{};xt&&n0(v0,G0,L0,ot,xt.y0??T,xt.y1??W,xt.c||Y,xt.k??o0,xt)}}function r0(E,T,W,Y,o0,f0={},e0=null){let d0=[],u0=[];for(let L0=0;L0<E.length;L0+=2)d0.push(new g.Vector2(E[L0],E[L0+1]));for(let L0 of e0||[]){let ot=[];for(let $0=0;$0<L0.length;$0+=2)ot.push(new g.Vector2(L0[$0],L0[$0+1]));u0.push(ot)}let E0=g.ShapeUtils.triangulateShape(d0,u0),v0=B,G0=W?1:-1;for(let L0 of d0.concat(...u0))S(L0.x,T,L0.y,0,G0,0,Y,o0,L0.x,L0.y,f0.p||0,1,f0.q||0);for(let L0 of E0)I(v0+L0[0],v0+L0[1],v0+L0[2],0,G0,0)}function U(E,T,W,Y,o0,f0,e0,d0,u0={},E0="nsewt"){E0.includes("n")&&n0(E,W,T,W,o0,f0,e0,d0,u0),E0.includes("s")&&n0(T,Y,E,Y,o0,f0,e0,d0,u0),E0.includes("e")&&n0(T,W,T,Y,o0,f0,e0,d0,u0),E0.includes("w")&&n0(E,Y,E,W,o0,f0,e0,d0,u0),E0.includes("t")&&r0([E,W,T,W,T,Y,E,Y],f0,!0,u0.tc||e0,u0.tk??d0,u0),E0.includes("b")&&r0([E,W,T,W,T,Y,E,Y],o0,!1,e0,d0,u0)}function t0(E,T,W,Y,o0={}){let f0=0,e0=0,d0=0;for(let v0=0;v0<E.length;v0++){let G0=E[v0],L0=E[(v0+1)%E.length];f0+=(G0[1]-L0[1])*(G0[2]+L0[2]),e0+=(G0[2]-L0[2])*(G0[0]+L0[0]),d0+=(G0[0]-L0[0])*(G0[1]+L0[1])}let u0=Math.hypot(f0,e0,d0)||1;f0/=u0,e0/=u0,d0/=u0,f0*T[0]+e0*T[1]+d0*T[2]<0&&(f0=-f0,e0=-e0,d0=-d0);let E0=B;for(let v0 of E)S(v0[0],v0[1],v0[2],f0,e0,d0,W,Y,v0[0]+v0[2],v0[1]-(o0.vb||0),o0.p||0,1,o0.q||0);for(let v0=1;v0<E.length-1;v0++)I(E0,E0+v0,E0+v0+1,f0,e0,d0)}function I0(E,T,W,Y,o0,f0,e0,d0,u0,E0,v0={}){for(let G0=0;G0<f0;G0++){let L0=e0+(d0-e0)*G0/f0,ot=e0+(d0-e0)*(G0+1)/f0,$0=(L0+ot)/2,xt=Math.cos(L0),wt=Math.sin(L0),jt=Math.cos(ot),Qt=Math.sin(ot),Io=S(E+W*xt,Y,T+W*wt,xt,0,wt,u0,E0,W*L0,Y,v0.p||0,v0.m||1),Ro=S(E+W*jt,Y,T+W*Qt,jt,0,Qt,u0,E0,W*ot,Y,v0.p||0,v0.m||1),de=S(E+W*jt,o0,T+W*Qt,jt,0,Qt,u0,E0,W*ot,o0,v0.p||0,v0.m||1),Me=S(E+W*xt,o0,T+W*wt,xt,0,wt,u0,E0,W*L0,o0,v0.p||0,v0.m||1);V(Io,Ro,de,Me,Math.cos($0),0,Math.sin($0))}}function q0(E,T,W,Y,o0,f0,e0={}){let d0=W.map((u0,E0)=>{let v0=W[Math.max(0,E0-1)],G0=W[Math.min(W.length-1,E0+1)],L0=G0[0]-v0[0],ot=G0[1]-v0[1],$0=Math.hypot(L0,ot)||1;return[ot/$0,-L0/$0]});for(let u0=0;u0<Y;u0++){let E0=u0/Y*Math.PI*2,v0=(u0+1)/Y*Math.PI*2,G0=(E0+v0)/2;for(let L0=0;L0<W.length-1;L0++){let ot=[[E0,L0],[v0,L0],[v0,L0+1],[E0,L0+1]].map(([wt,jt])=>{let[Qt,Io]=W[jt],[Ro,de]=d0[jt];return S(E+Qt*Math.cos(wt),Io,T+Qt*Math.sin(wt),Ro*Math.cos(wt),de,Ro*Math.sin(wt),o0,f0,Qt*wt,Io,e0.p||0,1,e0.q||0)}),$0=(d0[L0][0]+d0[L0+1][0])/2,xt=(d0[L0][1]+d0[L0+1][1])/2;V(ot[0],ot[1],ot[2],ot[3],$0*Math.cos(G0),xt,$0*Math.sin(G0))}}}let j0=f("#EEF0F1"),X=f("#2F5A80"),Z=f("#5D7486"),q=f("#BCB9B2"),c0=f("#8E5846"),j=f("#D9D0C0"),x0=f("#87513F"),h0=f("#5E6A60"),J=f("#ECEFF3"),A0=f("#959AA2"),F0=f("#4B4B51"),B0=f("#8F8E88"),W0=f("#B4B2AC"),k0=f("#8C5E40"),Q0=f("#4A6E34"),S0=f("#EE8A2C"),U0=f("#F4CD2E"),p0=f("#1B1C1F"),pt=f("#C9CDD2"),ct=f("#F3EBDD"),b=f("#A9BDC2"),N=f("#2A2F33"),Q=f("#2B3B49"),i0=(E,T,W)=>{let Y=0,o0=1/0;for(let f0=0;f0<E.length;f0+=2){let e0=(E[f0]-T)**2+(E[f0+1]-W)**2;e0<o0&&(o0=e0,Y=f0)}return[E[Y],E[Y+1]]},g0=n.ring,z0=i0(g0,910,-60),_0=i0(g0,803,-62),O0=i0(g0,803,-83),M0=i0(g0,910,-126),Z0=i0(g0,889,-127),D0=_0[0],C0=z0[0],s0=O0[1],b0=Z0[0],V0=E=>_0[1]+(E-_0[0])*(z0[1]-_0[1])/(z0[0]-_0[0]),h=i0(t.ring,889,-102.6),M=i0(t.ring,828,-103.1),x=E=>M[1]+(Math.min(E,h[0])-M[0])*(h[1]-M[1])/(h[0]-M[0]),a=h[1],A=n.pad+.2,D=n.top,H=D-1.1,s=(H-A)/21,d=E=>A+(E-1)*s,m=d(5),z=d(15),L=d(18),K=Math.min(n.y0,t.y0,o.y0)-1.5,O=836,$=s0+2.5,R0=b0-7,w0=s0-6.9,K0=7.2,J0=H-3,bt=806,tt=C0+3.8,i=E=>E<M[0]?-103.95:x(E)-.15,k=$+.15,R=(E,T,W,Y)=>{let o0=-1e9;for(let f0=E;f0<=T+1e-6;f0+=1)for(let e0=W;e0<=Y+1e-6;e0+=1)o0=Math.max(o0,c(f0,e0));return o0},_=[];for(let E=bt;E<tt-.5;E+=4)_.push(E);_.push(M[0]),_.push(tt),_.sort((E,T)=>E-T);let l0=[];for(let E of _){let T=12.85+.9*Math.min(1,Math.max(0,(E-bt)/(905-bt)));l0.push(Math.max(T,R(E-2,E+2,-104,k)+.08,l0.length?l0[l0.length-1]:-1e9))}let a0=E=>{if(E<=_[0])return l0[0];for(let T=1;T<_.length;T++)if(E<=_[T])return l0[T-1]+(l0[T]-l0[T-1])*(E-_[T-1])/Math.max(_[T]-_[T-1],1e-6);return l0[l0.length-1]},m0=[D0,V0(D0),C0,V0(C0),C0,$,D0,$],T0=[b0,a,C0,a,M0[0],M0[1],Z0[0],Z0[1]],y0=d(3),P0=2.6,N0=[b0,a,C0,a,M0[0],M0[1]+P0,Z0[0],Z0[1]+P0];G(m0,K,m,j0,ya,(E,T,W,Y,o0,f0)=>({m:3.2,p:o0<-.7||f0<-.7?1:.6})),G(N0,K,y0,j0,ya,(E,T,W,Y,o0)=>o0<-.7?null:{m:3.2,p:o0>.7?.6:.9}),G(T0,y0,m,j0,ya,(E,T,W,Y,o0)=>o0<-.7?null:{m:3.2,p:o0>.7?.6:.4}),r0([Z0[0],Z0[1],M0[0],M0[1],M0[0],M0[1]+P0,Z0[0],Z0[1]+P0],y0,!1,j0,Y0),n0(b0,Z0[1],b0,Z0[1]+P0,K,y0,J,Ma);let at=[C0,z0[1],C0,s0,M0[0],M0[1],Z0[0],Z0[1],b0,s0],gt=[D0-1.5,V0(D0-1.5),O,V0(O),...at,O,s0,O,s0-1.5,D0-1.5,s0-1.5],Bt=[D0+1.5,V0(D0+1.5),...at,O,s0,O,s0+1.5,D0+1.5,s0+1.5],Zt=[D0-3.8,V0(D0-3.8),...at,O,s0,O,s0-1.5,D0-3.8,s0-1.5],Gt=(E,T,W,Y)=>({m:1.6,p:Math.min(E,W)>b0-.5&&(T+Y)/2<s0-.5?9:14});G(gt,m,z,X,wa,(E,T,W,Y)=>({...Gt(E,T,W,Y),q:Math.max(E,W)<=O+.01?1:0})),G(Bt,z,L,X,wa,Gt),G(Zt,L,D,X,wa,Gt);for(let E of[[D0-1.5,V0(D0-1.5),D0,V0(D0),D0,s0-1.5,D0-1.5,s0-1.5],[D0,$,O,$,O,s0-1.5,D0,s0-1.5],[O,$,b0,$,b0,s0,O,s0],[b0,$,C0,$,C0,a,b0,a]])r0(E,m,!1,j0,Y0);r0([D0-3.8,V0(D0-3.8),D0+1.5,V0(D0+1.5),D0+1.5,s0-1.5,D0-3.8,s0-1.5],L,!1,j0,Y0),r0([D0+1.5,s0+1.5,O,s0+1.5,O,s0-1.5,D0+1.5,s0-1.5],L,!1,j0,Y0),r0([D0-1.5,V0(D0-1.5),D0+1.5,V0(D0+1.5),D0+1.5,s0-1.5,D0-1.5,s0-1.5],z,!0,B0,H),r0([D0+1.5,s0+1.5,O,s0+1.5,O,s0-1.5,D0+1.5,s0-1.5],z,!0,B0,H);let Mt=Aa(ea(Zt),.4);r0(Mt,H,!0,B0,H),G(Mt,H,D,X,Y0,{flip:!0,c:f("#8C9399")}),r0(ea(Zt),D,!0,f("#B9BFC4"),Y0,{},[Mt]);let so=Math.PI*2*K0/30;I0(R0,w0,K0,m,J0,21,Math.PI/2,Math.PI*2,Z,dn,{m:so});let Wt=[];for(let E=0;E<28;E++){let T=E/28*Math.PI*2;Wt.push(R0+K0*Math.cos(T),w0+K0*Math.sin(T))}r0(Wt,J0,!0,B0,H),U(R0-K0-.1,R0-5.8,w0+3.6,s0+.1,m,J0-10,j0,Y0,{},"nsewt");let kt=a0(R0)-.4,po=m-.95,Po=po-kt,vo=7.75,qo=[[1.05,kt],[1.05,kt+Po*.58]];for(let E=1;E<=12;E++){let T=E/12,W=.5*(Math.pow(T,1.5)+T*T*(3-2*T));qo.push([1.05+(vo-.12-1.05)*W,kt+Po*(.58+.42*T)])}q0(R0,w0,qo,24,j0,Y0),I0(R0,w0,vo,po,m+.05,24,0,Math.PI*2,j0,Y0,{p:1});let Ho=(E,T=24)=>{let W=[];for(let Y=0;Y<T;Y++){let o0=Y/T*Math.PI*2;W.push(R0+E*Math.cos(o0),w0+E*Math.sin(o0))}return W};r0(Ho(vo),po,!1,j0,Y0,{},[Ho(vo-.12)]),r0(Ho(vo),m+.05,!0,j0,Y0,{},[Ho(K0-.02,28)]),U(D0-1.4,D0,-79.2,-78.9,A+4.5,A+13,pt,Oe,{p:.55}),U(897,905,M0[1]+P0-.22,M0[1]+P0,A+3.3,A+4.3,pt,Oe,{p:.55},"nsewtb"),U(b0-.4,b0,-121.5,-112.5,H-4.6,H-1.3,pt,Oe,{p:.55},"nsewtb"),n0(871.5,V0(871.5)+.06,864.5,V0(864.5)+.06,K,A+4.6,N,Y0);let jo=d(3);U(808,872,$-1.6,$,jo-.35,jo,j0,Y0,{},"nsewtb"),U(808,872,$-1.62,$-1.5,jo,jo+1.1,b,Y0,{},"nsewt");let No=ea(t.ring),Uo=t.pad,xe=Uo+22.4,se=t.top,qe=Uo+30.5,He=(E,T)=>Math.min(E,T)<b0-1;G(No,xe-.6,xe,f("#54575D"),Y0,(E,T,W,Y)=>He(E,W)?{}:null),G(No,K,xe-.6,J,Ma,(E,T,W,Y,o0,f0)=>He(E,W)?f0>.7?(n0(E,T,W,Y,K,25.6,F0,e1,{p:1}),{y0:25.6}):{}:null);let je=Aa(No,-.22),Ue=Aa(No,.3);G(je,xe,qe,A0,e1,(E,T,W,Y)=>He(E,W)?{p:0}:null),G(Ue,se,qe,A0,Y0,(E,T,W,Y)=>He(E,W)?{flip:!0,c:f("#8E929A")}:null),r0(je,qe,!0,f("#9EA2AA"),Y0,{},[Ue]),r0(je,xe,!1,A0,Y0,{},[No]),r0(Ue,se,!0,B0,H),U(830.6,836.4,-124.6,-113,se-.2,se+9.2,J,Ma,{tc:f("#C9CCD0"),tk:Y0});for(let[E,T,W,Y,o0]of[[839,849,-121,-110,5.4],[852,862,-121,-110,6.4],[865,875,-121,-110,5.4],[878,885,-120,-111,4],[840,858,-108.5,-105.5,3]])U(E,T,W,Y,se-.2,se+o0,W0,un,{tc:f("#9A9993"),tk:H});U(M[0]-.55,M[0]-.25,-118,-111.5,Uo+24.6,Uo+28.4,f("#E8622A"),Oe,{p:.35},"nsewtb");let Sa=x(843.5)+.2;U(836.2,850.8,x(843.5)-.1,Sa,16.1,23.9,p0,Y0,{},"sewtb");{let E=Sa+.05,T=16.5,W=23.5,Y=836.6,o0=850.4,f0=S(o0,T,E,0,0,1,p0,ta,0,0),e0=S(Y,T,E,0,0,1,p0,ta,1,0),d0=S(Y,W,E,0,0,1,p0,ta,1,1),u0=S(o0,W,E,0,0,1,p0,ta,0,1);V(f0,e0,d0,u0,0,0,1)}let le=o.pad,lo=o.ring,Go=i0(lo,804.7,-103.8),$e=i0(lo,805.2,-127.9),De=E=>Go[0]+(E-Go[1])*($e[0]-Go[0])/($e[1]-Go[1]),mo=le+.9,$o=le+6.6,ie=le+9,Yt=le+13,Ct=Go[1]-5.7,Ht=Ct-13.2,vt=De((Ct+Ht)/2),Do=3,Ye={vb:le,m:3,p:1},we=[];for(let E=0;E<lo.length;E+=2)we.push(lo[E],lo[E+1]),lo[E]===Go[0]&&lo[E+1]===Go[1]&&we.push(De(Ct),Ct,De(Ct)+Do,Ct,De(Ht)+Do,Ht,De(Ht),Ht);if(Pa(we)<0==Pa(lo)<0&&we.length!==lo.length+8)throw new Error("C&F ring order");G(we,K,ie,c0,We,(E,T,W,Y,o0,f0)=>Math.max(E,W)>vt+.5&&Math.min(T,Y)>Ht-.01&&Math.max(T,Y)<Ct+.01?{...Ye,p:0,c:f("#E3DBCB"),k:Y0}:{...Ye,m:o0<-.9?5.5:f0<-.9?4.5:3});let re=818.55,ha=Yt-.8;G(lo,ie,Yt,c0,We,(E,T,W,Y,o0,f0)=>{let e0={...Ye,m:o0<-.9?2.7:f0<-.9?4.5:3};return Math.max(E,W)>re+.3?{...e0,y1:ha}:e0});let da=[];for(let E=0;E<lo.length;E+=2)lo[E]>re-.2&&da.push(lo[E],lo[E+1]);if(da.length>=6){let E=da.filter((Y,o0)=>o0%2),T=Math.min(...E),W=Math.max(...E);r0([re,T,820.6,T,820.6,W,re,W],ha,!0,B0,H),n0(re,W,re,T,ha,Yt,c0,We,{...Ye,p:0})}n0(vt,Ht,vt,Ct,K,mo,j,Y0),r0([vt,Ct,vt+Do,Ct,vt+Do,Ht,vt,Ht],mo,!0,j,wo,{p:1}),r0([vt,Ct,vt+Do,Ct,vt+Do,Ht,vt,Ht],ie,!1,j,Y0),U(vt+Do-.06,vt+Do,(Ct+Ht)/2-.85,(Ct+Ht)/2+.85,mo,mo+3.9,N,Y0,{},"w");{let E=(Ct-Ht)/3,T=.45,W=(E-2*T)/2,Y=Ct-Ht,o0=[[0,mo],[T,mo],[T,$o]];for(let d0=0;d0<3;d0++){let u0=d0*E+E/2;for(let E0=0;E0<=8;E0++){let v0=Math.PI-E0/8*Math.PI;o0.push([u0+W*Math.cos(v0),$o+W*Math.sin(v0)])}d0<2&&o0.push([(d0+1)*E+T,$o])}o0.push([Y-T,mo],[Y,mo],[Y,ie],[0,ie]);let f0=o0.map(([d0,u0])=>new g.Vector2(d0,u0)),e0=g.ShapeUtils.triangulateShape(f0,[]);for(let[d0,u0]of[[vt-.02,-1],[vt+.58,1]]){let E0=B;for(let[v0,G0]of o0)S(d0,G0,Ct-v0,u0,0,0,c0,We,v0,G0-le,0,3);for(let v0 of e0)I(E0+v0[0],E0+v0[1],E0+v0[2],u0,0,0)}for(let d0=0;d0<3;d0++){let u0=d0*E+E/2,E0=(v0,G0)=>[vt-.08,$o+v0*Math.sin(G0),Ct-u0-v0*Math.cos(G0)];for(let v0=0;v0<8;v0++){let G0=Math.PI*(1-v0/8),L0=Math.PI*(1-(v0+1)/8);t0([E0(W,G0),E0(W+.35,G0),E0(W+.35,L0),E0(W,L0)],[-1,0,0],j,Y0)}}for(let d0=1;d0<o0.length-4;d0++){let[u0,E0]=o0[d0],[v0,G0]=o0[d0+1],L0=Math.hypot(v0-u0,G0-E0);if(L0<1e-4)continue;let ot=(G0-E0)/L0,$0=-(v0-u0)/L0,xt=S(vt-.02,E0,Ct-u0,0,$0,-ot,j,Y0,0,0),wt=S(vt-.02,G0,Ct-v0,0,$0,-ot,j,Y0,0,0),jt=S(vt+.58,G0,Ct-v0,0,$0,-ot,j,Y0,0,0),Qt=S(vt+.58,E0,Ct-u0,0,$0,-ot,j,Y0,0,0);V(xt,wt,jt,Qt,0,$0,-ot)}for(let d0 of[1,2]){let u0=Ct-d0*E;I0(vt+.28,u0,.3,mo,$o-.45,10,0,Math.PI*2,j,Y0),U(vt-.06,vt+.62,u0-T,u0+T,$o-.45,$o,j,Y0,{},"nsewb"),U(vt-.04,vt+.6,u0-.38,u0+.38,mo,mo+.3,j,Y0)}}let Fa=(Go[0]+$e[0])/2,La=re,za=$e[1]+.05,Na=Go[1]+.15;U(Fa-.45,La+.45,za-.45,Na+.45,Yt-.75,Yt-.28,j,Y0,{},"nsewb");let Xe=.9,ce=Fa-Xe,fe=La+Xe,Yo=za-Xe,Xo=Na+Xe,he=(fe-ce)/2,y1=he*Math.tan(22*Math.PI/180),Co=Yt+y1,ye=(ce+fe)/2;U(ce,fe,Yo,Xo,Yt-.28,Yt,h0,Y0,{},"nsewb"),t0([[ce,Yt,Yo],[ce,Yt,Xo],[ye,Co,Xo-he],[ye,Co,Yo+he]],[-1,1,0],x0,Je),t0([[fe,Yt,Xo],[fe,Yt,Yo],[ye,Co,Yo+he],[ye,Co,Xo-he]],[1,1,0],x0,Je),t0([[ce,Yt,Yo],[ye,Co,Yo+he],[fe,Yt,Yo]],[0,1,-1],x0,Je),t0([[fe,Yt,Xo],[ye,Co,Xo-he],[ce,Yt,Xo]],[0,1,1],x0,Je),U(812.2,813.5,-108.9,-108,Co-1.8,Co+1.3,c0,We,{vb:le,p:0,m:3}),U(812.05,813.65,-109.05,-107.85,Co+1.3,Co+1.45,j,Y0);{let E=Ht+.4,T=Ct-.4,W=1e9;for(let e0=E;e0<=T+1e-6;e0+=.5)W=Math.min(W,c(vt-3,e0));W+=.03;let Y=7,o0=(mo-W)/Y,f0=2.8/(Y-1);for(let e0=0;e0<Y-1;e0++){let d0=vt-2.8+e0*f0,u0=W+(e0+1)*o0;U(d0,vt+.1,E,T,K,u0,q,wo,{p:1},"nswt"),n0(d0,T,d0,E,u0-o0,u0,q,Y0),ua(d0,vt,E,T,u0,`coda:cf-step${e0}`,Math.min(vt,d0+f0+.45))}Da(vt-2.8,vt,E,T)}{let T=i(bt),W=k,Y=1e9;for(let $0=T;$0<=W;$0+=1)Y=Math.min(Y,c(796.8,$0));Y+=.03;let o0=l0[0],f0=Math.max(2,Math.ceil((o0-Y)/.17)),e0=Math.ceil(f0/2),d0=.72,u0=bt-796.8-(f0-2)*d0,E0=796.8+(e0-1)*d0,v0=-1e9;for(let $0=T;$0<W+.25;$0+=.25)v0=Math.max(v0,Ra(E0,E0+u0,Math.min($0,W)));let G0=Math.max(Y+e0*(o0-Y)/f0,v0+.08),L0=796.8,ot=Y;for(let $0=0;$0<f0-1;$0++){let xt=$0===e0-1?u0:d0,wt=$0<e0?Y+($0+1)*(G0-Y)/e0:G0+($0+1-e0)*(o0-G0)/(f0-e0);U(L0,L0+xt,T,W,K,wt,q,wo,{p:1},"nst"),Ia(L0,T,W,ot,wt),ua(L0,L0+xt,T,W,wt,`coda:step${$0}`),L0+=xt,ot=wt}Ia(bt,T,W,ot,l0[0]),Da(796.8,E0,T,W)}function Da(E,T,W,Y){let o0=Math.max(1,Math.ceil((T-E)/.6)),f0=Math.max(1,Math.ceil(Y-W)),e0=[];for(let d0=0;d0<=f0;d0++)for(let u0=0;u0<=o0;u0++){let E0=E+(T-E)*u0/o0,v0=W+(Y-W)*d0/f0;e0.push(S(E0,c(E0,v0)+.03,v0,0,1,0,q,wo,0,0,1))}for(let d0=0;d0<f0;d0++)for(let u0=0;u0<o0;u0++){let E0=e0[d0*(o0+1)+u0];V(E0,E0+1,E0+o0+2,E0+o0+1,0,1,0)}}function Ia(E,T,W,Y,o0){let f0=S(E,Y,W,-1,0,0,q,oa,0,0),e0=S(E,Y,T,-1,0,0,q,oa,W-T,0),d0=S(E,o0,T,-1,0,0,q,oa,W-T,1),u0=S(E,o0,W,-1,0,0,q,oa,0,1);V(f0,e0,d0,u0,-1,0,0)}function ua(E,T,W,Y,o0,f0,e0=T){let d0=Math.ceil((Y-W)/.25),u0=null,E0=W,v0=0;for(let G0=0;G0<=d0;G0++){let L0=W+(Y-W)*G0/d0,ot=o0>=Ra(E,e0,L0)+.07;if(ot&&u0===null&&(u0=L0),u0!==null&&(!ot||G0===d0)){let $0=ot?L0:E0;$0>u0&&C.addBox((E+T)/2,(u0+$0)/2,(T-E)/2,($0-u0)/2,0,{top:o0,bottom:K,id:`${f0}-${v0++}`}),u0=null}E0=L0}}function Ra(E,T,W){let Y=c(T,W);for(let o0=E;o0<T;o0+=.2)Y=Math.max(Y,c(o0,W));return Y}for(let E=0;E<_.length-1;E++){let T=_[E],W=_[E+1];if(W-T<.05)continue;let Y=i(T+.001),o0=i(W-.001),f0=S(T,l0[E],k,0,1,0,q,wo,0,0),e0=S(W,l0[E+1],k,0,1,0,q,wo,0,0),d0=S(W,l0[E+1],o0,0,1,0,q,wo,0,0),u0=S(T,l0[E],Y,0,1,0,q,wo,0,0);V(f0,e0,d0,u0,0,1,0),C.addPolygon(new Float32Array([T,k,W,k,W,o0,T,Y]),{top:Math.max(l0[E],l0[E+1]),bottom:K,id:`coda:deck${E}`})}{let E=l0[l0.length-1];n0(tt,i(tt),tt,k,K,E,q,Y0);let T=1e9;for(let o0=i(tt);o0<=k;o0+=1)T=Math.min(T,c(tt+1,o0));let W=(E-T)/3;for(let o0 of[1,2]){let f0=tt+(o0-1)*.4,e0=f0+.4,d0=E-o0*W;U(f0,e0,i(tt),k,K,d0,q,wo,{p:1},"nset"),ua(f0,e0,i(tt),k,d0,`coda:wp-step${o0}`)}n0(C0,k,tt,k,K,E,q,Y0,{flip:!0}),n0(tt,i(tt),C0,i(tt),K,E,q,Y0,{flip:!0});let Y=a0(824)+1;U(818.4,M[0]+.1,-104.35,-103.75,K,Y,q,Y0),C.addBox((818.4+M[0])/2,-104.05,(M[0]-818.3)/2,.3,0,{top:Y,bottom:K,id:"coda:guard"})}{let W=x(838.5)-.05,Y=x(886)+1.3,o0=a0(886)+.5;U(838.5,886,W,Y,K,o0,k0,wo,{p:2,tc:Q0,tk:Y0},"sewt"),U(838.5+.2,886-.2,W+.1,Y-.2,o0,o0+.6,Q0,Y0,{},"sewt"),C.addBox((838.5+886)/2,(W+Y)/2,(886-838.5)/2,(Y-W)/2,0,{top:o0+.6,bottom:K,id:"coda:planter"});for(let f0=0;f0<4;f0++){let e0=838.5+f0*11.875+.3,d0=838.5+(f0+1)*((886-838.5)/4)-.3,u0=a0((e0+d0)/2)+.45;U(e0,d0,Y,Y+.7,a0(e0)-.1,u0,k0,wo,{p:2},"sewt"),C.addBox((e0+d0)/2,Y+.35,(d0-e0)/2,.35,0,{top:u0,bottom:K,id:`coda:bench${f0}`,walkable:!1})}}{let E=a0(814)+.5;U(808,820,-82.3,-80.4,K,E,k0,wo,{p:2,tc:Q0,tk:Y0},"nsewt"),U(808.2,819.8,-82.1,-80.5,E,E+.5,Q0,Y0,{},"nsewt"),C.addBox(814,-81.35,6,.95,0,{top:E+.6,bottom:K,id:"coda:planter-w"});for(let T of[811,817])I0(T,-81.6,.12,E,E+3,6,0,Math.PI*2,f("#5B4636"),Y0),q0(T,-81.6,[[.001,E+2.5],[1,E+3.1],[1.15,E+4.1],[.9,E+5.1],[.001,E+5.5]],6,f("#5E8A3C"),Y0)}for(let[E,T]of[[846,-84.6],[852,-88.2],[858,-84.4],[864,-87.8],[870,-84.6],[850,-92.6],[860,-92.8]]){let W=a0(E);U(E-.45,E+.45,T-.45,T+.45,W+.72,W+.77,j0,Y0,{},"nsewtb"),U(E-.06,E+.06,T-.06,T+.06,W,W+.72,j0,Y0,{},"nsew");for(let[Y,o0]of[[.85,0],[-.85,0],[0,.85],[0,-.85]]){let f0=E+Y,e0=T+o0,d0=Math.sign(Y)*.2,u0=Math.sign(o0)*.2;U(f0-.22,f0+.22,e0-.22,e0+.22,W+.42,W+.47,U0,Y0,{},"nsewtb"),U(f0+d0-(Y?.03:.22),f0+d0+(Y?.03:.22),e0+u0-(o0?.03:.22),e0+u0+(o0?.03:.22),W+.5,W+.86,U0,Y0,{},"nsewtb");for(let E0 of[-1,1]){let v0=Y?f0:f0+E0*.2,G0=Y?e0+E0*.2:e0;U(v0-(Y?.2:.02),v0+(Y?.2:.02),G0-(Y?.02:.2),G0+(Y?.02:.2),W,W+.42,U0,Y0,{},"nsew")}}}for(let[E,T,W]of[[828,-92,11],[838,-96,12.5],[847,-90,10.5],[856,-97,12],[864,-91,11.5],[872,-97.5,10],[897,-86,13],[903,-96,12]]){let Y=a0(E)+W,o0=[];for(let f0=0;f0<=4;f0++){let e0=-Math.PI/2+f0/4*Math.PI;o0.push([Math.max(.001,.36*Math.cos(e0)),Y+.36*Math.sin(e0)])}q0(E,T,o0,6,ct,Oe,{p:1.3,q:.08})}{let E=C0-4.2,T=-92.4,W=a0(C0-4)-.05,Y=.4,o0=.78,f0=.43,e0=(E0,v0,G0)=>[E+G0,W+v0,T-E0],d0=(E0,v0,G0,L0,ot)=>{for(let $0=0;$0<ot;$0++){let xt=G0+(L0-G0)*$0/ot,wt=G0+(L0-G0)*($0+1)/ot,jt=(xt+wt)/2,Qt=[E0+o0*Math.cos(xt),v0+o0*Math.sin(xt)],Io=[E0+o0*Math.cos(wt),v0+o0*Math.sin(wt)],Ro=[E0+f0*Math.cos(xt),v0+f0*Math.sin(xt)],de=[E0+f0*Math.cos(wt),v0+f0*Math.sin(wt)];for(let[Me,C1]of[[Y,1],[0,-1]])t0([e0(...Qt,Me),e0(...Io,Me),e0(...de,Me),e0(...Ro,Me)],[C1,0,0],S0,Y0);t0([e0(...Qt,0),e0(...Io,0),e0(...Io,Y),e0(...Qt,Y)],[0,Math.sin(jt),-Math.cos(jt)],S0,Y0),t0([e0(...Ro,0),e0(...de,0),e0(...de,Y),e0(...Ro,Y)],[0,-Math.sin(jt),Math.cos(jt)],S0,Y0)}if(L0-G0<Math.PI*1.99)for(let[$0,xt]of[[G0,-1],[L0,1]]){let wt=[E0+o0*Math.cos($0),v0+o0*Math.sin($0)],jt=[E0+f0*Math.cos($0),v0+f0*Math.sin($0)];t0([e0(...wt,0),e0(...jt,0),e0(...jt,Y),e0(...wt,Y)],[0,xt*Math.cos($0),xt*Math.sin($0)],S0,Y0)}},u0=(E0,v0,G0)=>U(E,E+Y,T-v0,T-E0,W,W+G0,S0,Y0);d0(.78,.78,.75,Math.PI*2-.75,14),d0(2.5,.78,0,Math.PI*2,16),d0(4.22,.78,0,Math.PI*2,16),u0(4.62,5,2.15),d0(5.94,.78,0,Math.PI*2,16),u0(6.34,6.72,1.56),C.addBox(E+Y/2,T-3.36,Y/2+.05,3.4,0,{top:W+2.15,bottom:K,id:"coda:letters"})}let Zo=new g.BufferGeometry;Zo.setAttribute("position",new g.Float32BufferAttribute(y,3)),Zo.setAttribute("normal",new g.Float32BufferAttribute(p,3)),Zo.setAttribute("color",new g.Float32BufferAttribute(w,3)),Zo.setAttribute("aK",new g.Float32BufferAttribute(P,4)),Zo.setAttribute("aQ",new g.Float32BufferAttribute(F,2)),Zo.setIndex(B>65535?new g.Uint32BufferAttribute(l,1):new g.Uint16BufferAttribute(l,1)),Zo.computeBoundingSphere();let M1=K0*(Math.PI-.72),A1=K0*(Math.PI+.72),P1=pn(v,new g.Vector4(M1,A1,J0-6.6,J0-.9),new g.Vector4(A,s,m,0)),ma=new g.Mesh(Zo,P1);ma.matrixAutoUpdate=!1,ma.name="coda";let pa=new g.Group;pa.add(ma),v.castShadow(pa);let bo=E=>new Float32Array(E);C.addPolygon(bo(m0),{top:m,bottom:K,id:"coda:base-s"}),C.addPolygon(bo(N0),{top:y0,bottom:K,id:"coda:base-e"}),C.addPolygon(bo(T0),{top:m,bottom:y0,id:"coda:base-e-up"}),C.addPolygon(bo(gt),{top:z,bottom:m,id:"coda:tower-a"}),C.addPolygon(bo(Bt),{top:L,bottom:z,id:"coda:tower-b"}),C.addPolygon(bo(Zt),{top:H,bottom:L,id:"coda:tower-c"}),C.addCircle(R0,w0,K0,{top:J0,bottom:m-3,id:"coda:drum"}),C.addCircle(R0,w0,1.15,{top:m-3,bottom:K,id:"coda:column"}),C.addPolygon(bo(No),{top:se,bottom:K,id:"coda:databank"}),C.addPolygon(bo(je),{holes:[bo(Ue)],top:qe,bottom:xe,id:"coda:databank-crown"}),C.addPolygon(bo(we),{top:ie,bottom:K,id:"coda:cf-low"}),C.addPolygon(bo(lo),{top:(Yt+Co)/2,bottom:ie-.05,id:"coda:cf-up"}),C.addBox(vt+Do/2,(Ct+Ht)/2,Do/2,(Ct-Ht)/2,0,{top:mo,bottom:K,id:"coda:cf-loggia"});for(let E of[1,2])C.addCircle(vt+.28,Ct-E*(Ct-Ht)/3,.36,{top:$o,bottom:K,id:`coda:cf-col${E}`});return v.treeless.push(bo([797.7,-59.6,915.4,-59.6,915.4,-129.2,797.7,-129.2])),pa}function pn(v,g,r){let C=u=>{let c=v.look.lin(u);return`vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`};return v.look.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aK; attribute vec2 aQ; varying vec4 vK; varying vec2 vQ;",vertexMain:"vK = aK; vQ = aQ;",uniforms:{uSignBox:{value:g},uGeo:{value:r}},fragmentPars:`
varying vec4 vK; varying vec2 vQ;
uniform vec4 uSignBox;   // drum sign band (behind the gt_signs letters): u0, u1 (arc length), y0, y1
uniform vec4 uGeo;       // ground-floor level, floor height, drum base
const vec3 GLASS_LO = ${C("#1E3248")}; const vec3 GLASS_HI = ${C("#44709A")};
const vec3 BAND_C = ${C("#A2C7C3")}; const vec3 MULL_C = ${C("#C3C9CE")}; const vec3 WHITE_C = ${C("#EEF0F1")};
const vec3 STORE_C = ${C("#2B3B49")}; const vec3 STONE_C = ${C("#D9D0C0")};
const vec3 MORTAR_C = ${C("#B9AFA2")}; const vec3 SASH_C = ${C("#F1EFE8")}; const vec3 GLASSW_C = ${C("#2E3A42")};
const vec3 PAVE_L = ${C("#DCD5CC")}; const vec3 PAVE_M = ${C("#C4BCB2")}; const vec3 PAVE_D = ${C("#6A6D6E")};
const vec3 DECK_C = ${C("#4E4E52")}; const vec3 NAVY_C = ${C("#003057")}; const vec3 GOLD_C = ${C("#B3A369")};
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
vec3 skyRefl(vec3 V, vec3 n) {
  vec3 R = reflect(V, n);
  float s = clamp(R.y * 1.3 + 0.1, 0.0, 1.0);
  return mix(horizonColor(R), mix(uSkyMid, uSkyTop, s), s);
}`,fragmentMain:`
int k = int(vK.x + 0.5);
float u = vK.y, v = vK.z, p = vK.w, m = max(vQ.x, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4), ay = max(fwidth(vWorld.y), 1e-4);
vec2 axz = max(fwidth(vWorld.xz), vec2(1e-4));
vec3 V = normalize(vWorld - uCamPos);
float FH = uGeo.y;
float fl = (vWorld.y - uGeo.x) / FH, fi = floor(fl), fy = (fl - fi) * FH;
vec3 base = vColor;
if (k == 0) {
  albedo = base * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
  if (p > 0.5) {                                     // ring of downlights on the column rim
    float spot = thin(abs(fract(u / 1.3 + 0.5) - 0.5) * 1.3, 0.09, au) * inside(vWorld.y, uGeo.z - 0.85, uGeo.z - 0.62, ay);
    albedo *= 1.0 - 0.45 * spot;
    emissive += vec3(1.0, 0.9, 0.72) * spot * 0.9 * uNight;
  }
} else if (k <= 3) {
  // ---------------- glass family: curtain wall (1), drum (2), white-framed base (3)
  float bu = u / m, bi = floor(bu);
  float dm = abs(fract(bu + 0.5) - 0.5) * m;
  float fine = smoothstep(1.3, 4.0, m / au);
  float fineF = smoothstep(1.3, 4.0, FH / av);
  vec3 sky = skyRefl(V, n);
  float fres = 0.12 + 0.88 * pow(1.0 - abs(dot(V, n)), 4.0);
  float cloud = vnoise(vec2(u * 0.03 + vWorld.y * 0.007 + p * 3.1, vWorld.y * 0.03));
  if (k == 1) {
    bool band = fi > p - 0.5 && fi < p + 2.5;
    float wid = floor(n.x * 4.0 + 0.5) * 57.0 + floor(n.z * 4.0 + 0.5) * 113.0 + p * 13.0;
    vec3 g = mix(GLASS_LO, GLASS_HI, smoothstep(uGeo.x, uGeo.x + 118.0, vWorld.y)) * (0.88 + 0.24 * cloud);
    g *= 0.92 + 0.16 * hash2(vec2(bi, fi) + wid) * fine;
    g = mix(g, sky * 0.72, fres * 0.6);
    // c01: bright silver pinstripes dominate; each floor shows only a thin dark slab line and, 0.2 floor lower,
    // the fainter lower edge of the spandrel strip under the slab
    float dsl = min(fy, FH - fy), ds2 = abs(fy - 0.8 * FH);
    float spr = inside(fy, 0.8 * FH, FH + 1.0, av), sp = spr * fineF;   // spandrel strip under each slab
    if (band) g = mix(mix(BAND_C * (0.9 + 0.12 * cloud), sky * 0.8, fres * 0.4), BAND_C * 0.7, sp);
    else g = mix(g, g * 0.94 + 0.004, sp);
    float mull = mix(0.15 / m, thin(dm, 0.075, au), fine);
    float flr = mix(0.24 / FH, thin(dsl, 0.12, av), fineF) * 0.75 + mix(0.12 / FH, thin(ds2, 0.06, av), fineF) * 0.4;
    vec3 lineC = g * 0.35;
    if (vQ.y > 0.5) {                                          // middle box: pale slab edges (c13), lighter glass
      flr = mix(0.24 / FH, thin(dsl, 0.12, av), fineF) * 0.5;
      lineC = mix(MULL_C, WHITE_C, 0.5);
      g = mix(g, BAND_C * 0.7, 0.18);
    }
    albedo = mix(mix(g, MULL_C, mull), lineC, flr);
    // night: scattered lit offices (cool and warm), whole lit floors here and there; the atrium lounges warm
    vec2 cell = vec2(floor(u / m) + wid, fi);
    float floorOn = step(hash2(vec2(fi * 1.7 + 3.0, wid * 0.37 + 5.0)), 0.35);
    float on = band ? step(hash2b(cell), 0.7) : step(hash2b(cell), mix(0.05, 0.65, floorOn));
    vec3 wc = band ? vec3(1.0, 0.78, 0.52) : mix(vec3(0.62, 0.74, 1.0), vec3(1.0, 0.8, 0.55), step(0.55, hash2(cell + 5.0)));
    float glow = on * (1.0 - thin(dm, 0.075, au)) * (1.0 - spr) * (0.13 + 0.15 * hash2(cell + 9.0));
    float fineC = smoothstep(1.3, 4.0, min(m / au, FH / av));
    emissive += wc * mix(band ? 0.12 : 0.045, glow, fineC) * uNight;
  } else if (k == 2) {
    vec3 g = vColor * (0.84 + 0.18 * cloud + 0.14 * smoothstep(uGeo.z, uGeo.z + 90.0, vWorld.y));
    g = mix(g, sky * 0.8, fres * 0.5);
    float t3 = mod(fi, 3.0) * FH + fy;
    float slab = inside(t3, -0.2, 1.15, av) * fineF;
    g = mix(g, g * 0.5, slab);
    float mull = thin(dm, 0.05, au);
    float tr = thin(min(fy, FH - fy), 0.035, av) * 0.5;
    albedo = mix(mix(g, MULL_C, 0.07), mix(g, MULL_C, max(mull, tr)), fine);
    float gl = (1.0 - slab * 0.85) * (1.0 - max(mull * fine, tr) * 0.75) * (0.5 + 0.35 * vnoise(vec2(u * 0.22, vWorld.y * 0.09)));
    emissive += vec3(1.0, 0.84, 0.64) * gl * 0.5 * uNight;
    emissive += vec3(1.0, 0.8, 0.55) * 0.32 * (1.0 - smoothstep(0.0, 10.0, vWorld.y - uGeo.z)) * uNight;   // rim uplights
    // half the glow in the sign band so the GT letters in front of it are not washed out
    emissive *= 1.0 - 0.5 * inside(u, uSignBox.x, uSignBox.y, au) * inside(vWorld.y, uSignBox.z, uSignBox.w, ay);
  } else {
    float gf = 1.0 - step(0.5, fi);
    float bandW = gf > 0.5 ? 1.0 - inside(fy, -1.0, FH - 1.0, av) : 1.0 - inside(fy, 0.9, FH + 1.0, av);
    float frame = max(bandW, thin(dm, 0.14, au) * fine + 0.09 * (1.0 - fine));
    vec3 g = mix(STORE_C * (0.9 + 0.15 * cloud), sky * 0.55, fres * 0.45) + vec3(0.03, 0.022, 0.014) * gf * p;
    albedo = mix(g, WHITE_C * (0.96 + 0.06 * cloud), frame);
    float on = gf > 0.5 ? 1.0 : step(hash2b(vec2(bi, fi) + 41.0), 0.4);
    vec3 wc = gf > 0.5 ? vec3(1.0, 0.74, 0.44) : vec3(1.0, 0.88, 0.7);
    float lit = (0.6 + 0.55 * smoothstep(0.5, FH - 1.0, fy)) * (0.8 + 0.4 * hash2(vec2(bi, fi) + 7.0));   // ceiling lights, bay to bay
    emissive += wc * (1.0 - frame) * on * lit * (gf > 0.5 ? 0.15 + 0.17 * p : 0.05 + 0.07 * p) * uNight;
    emissive += vec3(0.9, 0.92, 0.95) * frame * 0.035 * uNight;   // frames catch the uplights
  }
} else if (k == 4) {
  // ---------------- brick (Crum & Forster): running bond, stone courses, 6-over-6 sash windows, pediment hoods
  float bx = u / m, bi = floor(bx), fx = (bx - bi - 0.5) * m, ax = abs(fx);
  float cy = v / 0.076, row = floor(cy), cxb = u / 0.215 + 0.5 * mod(row, 2.0);
  float bfine = smoothstep(1.0, 3.0, 0.076 / av);
  float mort = max(thin(abs(fract(cy + 0.5) - 0.5) * 0.076, 0.007, av), thin(abs(fract(cxb + 0.5) - 0.5) * 0.215, 0.007, au));
  vec3 br = base * (0.96 + 0.08 * vnoise(vWorld.xz * 0.35 + v * 0.25));
  vec3 bc = br * (0.86 + 0.24 * hash2(vec2(floor(cxb), row) + 5.0));
  albedo = mix(br, mix(bc, MORTAR_C, mort * 0.7), bfine * 0.85);
  float stone = max(max(1.0 - inside(v, 1.0, 1e5, av), inside(v, 8.95, 9.5, av)), inside(v, 12.2, 1e5, av));
  float wOn = step(0.5, p);
  float w1 = inside(ax, -1.0, 0.68, au) * inside(v, 1.75, 4.55, av);
  float w2 = inside(ax, -1.0, 0.6, au) * inside(v, 5.85, 8.15, av);
  float w3 = inside(ax, -1.0, 0.52, au) * inside(v, 9.95, 11.45, av);
  float win = max(w1, max(w2, w3)) * wOn;
  float sur = inside(ax, -1.0, 0.9, au) * inside(v, 1.55, 4.75, av);
  float ped = inside(ax, -1.0, 1.05, au) * inside(v, 4.75, 5.5 - ax * 0.62, av);
  float sl2 = inside(ax, -1.0, 0.72, au) * inside(v, 5.68, 5.85, av);
  stone = max(stone, max(max(sur, ped), sl2) * wOn);
  albedo = mix(albedo, STONE_C * (0.95 + 0.07 * vnoise(vec2(u, v) * 0.9)), stone);
  albedo *= 1.0 - 0.35 * inside(v, 4.62, 4.75, av) * inside(ax, -1.0, 0.95, au) * wOn;
  float sill = v < 5.0 ? 1.75 : v < 9.0 ? 5.85 : 9.95, head = v < 5.0 ? 4.55 : v < 9.0 ? 8.15 : 11.45, ww = v < 5.0 ? 0.68 : v < 9.0 ? 0.6 : 0.52;
  float pane = inside(ax, -1.0, ww - 0.07, au) * inside(v, sill + 0.07, head - 0.07, av);
  float hy = (v - sill) / (head - sill);
  float bars = max(thin(abs(ax - ww / 3.0), 0.022, au), thin(abs(fract(hy * 4.0 + 0.5) - 0.5) * (head - sill) / 4.0, 0.022, av));
  vec3 gw = GLASSW_C * (0.8 + 0.4 * hash2(vec2(bi, floor(v / 4.0)) + 3.0)) + skyRefl(V, n) * 0.1;
  albedo = mix(albedo, mix(SASH_C, gw, pane * (1.0 - bars)), win);
  float on = step(hash2b(vec2(bi + floor(vWorld.x + vWorld.z), floor(v / 4.0))), 0.4);
  emissive += vec3(1.0, 0.72, 0.42) * 0.42 * on * pane * (1.0 - bars) * win * uNight;
  shadeK *= mix(0.8, 1.0, smoothstep(0.0, 2.0, v));
} else if (k == 5) {
  // ---------------- ribbed metal: silver crown screen (p 0), charcoal plaza wall (p 1)
  float rp = p > 0.5 ? 0.17 : 0.3;
  float rf = clamp(rp / (ay * 3.0) - 0.3, 0.0, 1.0);
  float rib = smoothstep(0.15, 0.45, abs(fract(vWorld.y / rp) - 0.5));
  albedo = base * mix(0.9, 0.72 + 0.42 * rib, rf) * (0.96 + 0.06 * vnoise(vec2(u * 0.2, vWorld.y * 0.2)));
  albedo *= 1.0 - 0.12 * thin(abs(fract(u / 4.5 + 0.5) - 0.5) * 4.5, 0.02, au);
  if (p > 0.5) emissive += vec3(1.0, 0.86, 0.64) * 0.5 * inside(vWorld.y, 24.9, 25.15, ay) * uNight;   // linear light
} else if (k == 6) {
  // ---------------- smooth white metal panels with joints
  float jx = thin(abs(fract(u / 3.0 + 0.5) - 0.5) * 3.0, 0.016, au);
  float jy = thin(abs(fract(vWorld.y / 1.6 + 0.5) - 0.5) * 1.6, 0.016, ay);
  albedo = base * (0.96 + 0.05 * vnoise(vec2(u, vWorld.y) * 0.25)) * (1.0 - 0.14 * max(jx, jy));
  emissive += vec3(0.78, 0.84, 0.95) * 0.035 * (1.0 - 0.6 * smoothstep(0.0, 25.0, vWorld.y - uGeo.x)) * uNight;   // wall washers
} else if (k == 7) {
  // ---------------- paving: plaza pavers in bands + decking (0), concrete (1), timber (2)
  vec2 w = vWorld.xz;
  if (p < 0.5) {
    float hb = hash2(vec2(floor(w.x / 1.5), 11.0));
    vec3 pc = hb < 0.5 ? PAVE_L : hb < 0.86 ? PAVE_M : PAVE_D;
    float jx = thin(abs(fract(w.x / 0.75 + 0.5) - 0.5) * 0.75, 0.008, axz.x);
    float jz = thin(abs(fract(w.y / 0.5 + 0.5 * mod(floor(w.x / 0.75), 2.0) + 0.5) - 0.5) * 0.5, 0.008, axz.y);
    albedo = pc * (0.94 + 0.1 * vnoise(w * 0.9)) * (1.0 - 0.16 * max(jx, jz));
    float dk = inside(w.x, 838.0, 851.0, axz.x);
    float boards = thin(abs(fract(w.x / 0.16 + 0.5) - 0.5) * 0.16, 0.006, axz.x);
    albedo = mix(albedo, DECK_C * (0.92 + 0.1 * vnoise(vec2(w.x * 4.0, w.y * 0.3))) * (1.0 - 0.25 * boards), dk);
  } else if (p < 1.5) {
    albedo = base * (0.92 + 0.12 * vnoise(w * 0.6 + vWorld.y));
  } else {
    albedo = base * (0.84 + 0.26 * vnoise(vec2((w.x + w.y) * 0.25, vWorld.y * 9.0)));
  }
} else if (k == 8) {
  // ---------------- terracotta tile courses
  float rf = min(1.0, 0.25 / max(ay / 0.12, 1e-4));
  float rowT = smoothstep(0.0, 0.3, fract(vWorld.y / 0.12));
  albedo = base * (0.8 + 0.2 * mix(0.7, rowT, rf)) * (0.88 + 0.22 * vnoise(vWorld.xz * 0.7));
} else if (k == 9) {
  // ---------------- LED video screen: navy and gold motion graphics (abstract), pixel grid up close
  vec2 s = vec2(u, v);
  float t = uTime;
  vec3 c = NAVY_C * 0.6;
  float pic = inside(s.x, 0.03, 0.7, au) * inside(s.y, 0.16, 0.95, av);
  float sw = fract(s.x * 0.8 - s.y * 0.35 - t * 0.04);
  vec3 pcol = mix(NAVY_C * 1.6, GOLD_C, smoothstep(0.55, 0.95, sw) * 0.75) + 0.07 * vnoise(s * vec2(9.0, 5.0) + t * 0.3);
  c = mix(c, pcol, pic);
  float rw = floor(s.y * 8.0);
  float bar = inside(s.x, 0.74, 0.74 + 0.22 * hash2(vec2(rw, floor(t * 0.25))), au) * inside(fract(s.y * 8.0), 0.25, 0.75, av * 8.0) * inside(s.y, 0.16, 0.95, av);
  c = mix(c, vec3(0.7, 0.72, 0.75), bar * 0.8);
  c = mix(c, GOLD_C * 1.2, inside(s.y, 0.03, 0.12, av) * step(0.45, fract(s.x * 7.0 + t * 0.2)));
  float px = max(thin(abs(fract(s.x * 140.0) - 0.5), 0.1, au * 140.0), thin(abs(fract(s.y * 70.0) - 0.5), 0.1, av * 70.0));
  c *= 1.0 - 0.3 * px;
  albedo = c * 0.3;
  emissive += c * mix(0.75, 0.6, uNight);
} else if (k == 10) {
  // ---------------- step risers: LED strip under each nosing
  albedo = base * (0.94 + 0.08 * vnoise(vWorld.xz * 0.8 + vWorld.y)) * (1.0 - 0.4 * inside(v, 0.62, 1.2, av));
  emissive += vec3(1.0, 0.88, 0.7) * inside(v, 0.7, 0.9, av) * 0.85 * uNight;
} else if (k == 11) {
  // ---------------- self-lit: globes, blank sign boxes
  albedo = base;
  emissive += base * (p * uNight + vQ.y);
} else if (k == 12) {
  albedo = base * (0.86 + 0.2 * fbm3(vWorld.xz * 0.11));
} else {
  float lc = vWorld.y / 0.2;
  albedo = base * (0.86 + 0.14 * mix(0.5, smoothstep(0.0, 0.45, fract(lc)), min(1.0, 0.2 / (ay * 3.0))));
}
`})}function Pa(v){let g=0,r=v.length/2;for(let C=0;C<r;C++){let u=(C+1)%r;g+=v[C*2]*v[u*2+1]-v[u*2]*v[C*2+1]}return g/2}function ea(v){if(Pa(v)>=0)return Array.from(v);let g=[];for(let r=v.length-2;r>=0;r-=2)g.push(v[r],v[r+1]);return g}function Aa(v,g){let r=v.length/2,C=[];for(let u=0;u<r;u++){let c=(u+r-1)%r,e=(u+1)%r,n=v[u*2],t=v[u*2+1],o=n-v[c*2],y=t-v[c*2+1],p=v[e*2]-n,w=v[e*2+1]-t,P=Math.hypot(o,y)||1,F=Math.hypot(p,w)||1;o/=P,y/=P,p/=F,w/=F;let l=-y-w,B=o+p,f=Math.hypot(l,B);f<1e-6?(l=-y,B=o):(l/=f,B/=f);let S=Math.max(l*-y+B*o,.34);C.push(n+l*g/S,t+B*g/S)}return C}var r1={};Qo(r1,{build:()=>yn,meta:()=>vn});var vn={key:"scheller_tower",name:"George Tower | Scheller Tower",osmIds:["w1355836113"],anchor:[857.7,-285.2],facts:["Tech Square Phase III, opened 2026","George Tower: 18 floors, home of ISyE","Scheller Tower: 14 floors, Scheller College of Business","Two towers on one shared core, LEED Platinum"]},bn="w1355836113",gn=0,n1=1,Ke=2,s1=3,aa=4,na=5,It=7,xn=9,sa=10,At=5.8,eo=11.5,yo=17.7,Mo=18.8,ao=21.6,_e=23,ho=64.3,Ee=81.1,ne=65.6,Ca=[801.6,-317.2,876,-317.2,876,-250.8,801.6,-250.8],wn=[801.6,-317.2,876,-317.2,876,-286,874.8,-286,874.8,-252,837.6,-252,837.6,-254.3,806.6,-255.8,805.1,-286.8,801.6,-286.8],et=(v,g,r,C)=>[v,r,g,r,g,C,v,C],_o=[et(818.5,876.5,-270,-249.3),et(817.9,876.5,-270,-248.8),et(818.8,877.1,-270,-249.5)],ke=[[_e,34.75],[35.05,47.35],[47.65,65.6]],Se=et(801.6,858,-297.5,-276.5),l1=et(820,856.5,-276.5,-270),i1=et(820,855.5,-278.5,-270);async function yn(v){let{THREE:g,look:r}=v,C=v.world.buildings.find(a=>a.id===bn),u=C?C.ring:new Float32Array([801.4,-320.6,914.4,-320,914,-249.9,801,-250.5]),c=v.terrain.ringStats(u),e=c.median,n=c.min-1.5,t=a=>e+a,o={p:[],n:[],c:[],a:[],q:[],i:[],nv:0},y=[255,255,255],p=It,w=[0,0,0,0],P=(a,A,D=[0,0,0,0])=>{p=a,y=[1,3,5].map(H=>parseInt(A.slice(H,H+2),16)),w=D.map(H=>Math.round(Math.max(0,Math.min(1,H))*255))};function F(a,A,D,H,s,d,m,z,L){return o.p.push(a,A,D),o.n.push(H,s,d),o.c.push(y[0],y[1],y[2]),o.a.push(m,z,L,p),o.q.push(w[0],w[1],w[2],w[3]),o.nv++}function l(a,A,D,H,s,d){let m=o.p,z=m[a*3],L=m[a*3+1],K=m[a*3+2],O=m[A*3]-z,$=m[A*3+1]-L,R0=m[A*3+2]-K,w0=m[D*3]-z,K0=m[D*3+1]-L,J0=m[D*3+2]-K;($*J0-R0*K0)*H+(R0*w0-O*J0)*s+(O*K0-$*w0)*d<0?o.i.push(a,D,A):o.i.push(a,A,D)}function B(a,A,D,H=0){let s=0,d=0,m=0;for(let K=0;K<4;K++){let O=a[K],$=a[(K+1)%4];s+=(O[1]-$[1])*(O[2]+$[2]),d+=(O[2]-$[2])*(O[0]+$[0]),m+=(O[0]-$[0])*(O[1]+$[1])}let z=Math.hypot(s,d,m)||1;s/=z,d/=z,m/=z,s*A[0]+d*A[1]+m*A[2]<0&&(s=-s,d=-d,m=-m);let L=a.map((K,O)=>F(K[0],K[1],K[2],s,d,m,D?D[O][0]:K[0],D?D[O][1]:K[1]-e,H));l(L[0],L[1],L[2],s,d,m),l(L[0],L[2],L[3],s,d,m)}function f(a,A,D,H,s,d,m,z,L=0,K=0){let O=D-a,$=H-A,R0=Math.hypot(O,$);if(R0<.01)return;let w0=$/R0,K0=-O/R0,J0=K||R0,bt=F(a,s,A,w0,0,K0,L,s-e,J0),tt=F(D,d,H,w0,0,K0,L+R0,d-e,J0),i=F(D,z,H,w0,0,K0,L+R0,z-e,J0),k=F(a,m,A,w0,0,K0,L,m-e,J0);l(bt,tt,i,w0,0,K0),l(bt,i,k,w0,0,K0)}let S=(a,A,D,H,s,d,m,z)=>f(a,A,D,H,s,s,d,d,m,z);function I(a,A,D,H=!1,s=null){let d=a.length/2;for(let m=0;m<d;m++){let z=(m+1)%d;s&&s(m),H?S(a[z*2],a[z*2+1],a[m*2],a[m*2+1],A,D):S(a[m*2],a[m*2+1],a[z*2],a[z*2+1],A,D)}}function V(a,A,D=!0){let H=[];for(let m=0;m<a.length;m+=2)H.push(new g.Vector2(a[m],a[m+1]));let s=D?1:-1,d=o.nv;for(let m of H)F(m.x,A,m.y,0,s,0,m.x,A-e,0);for(let m of g.ShapeUtils.triangulateShape(H,[]))l(d+m[0],d+m[1],d+m[2],0,s,0)}function n0(a,A,D,H){let s=a.length/2;for(let d=0;d<s;d++){let m=(d+1)%s;B([[a[d*2],D,a[d*2+1]],[a[m*2],D,a[m*2+1]],[A[m*2],D,A[m*2+1]],[A[d*2],D,A[d*2+1]]],[0,H?1:-1,0])}}function G(a,A,D,H){let s=a.length/2;for(let d=0;d<s;d++){let m=(d+1)%s,z=a[m*2]-a[d*2],L=a[m*2+1]-a[d*2+1],K=Math.hypot(z,L)||1;B([[a[d*2],D,a[d*2+1]],[a[m*2],D,a[m*2+1]],[A[m*2],H,A[m*2+1]],[A[d*2],H,A[d*2+1]]],[L/K,-1,-z/K])}}function r0(a,A,D,H=!0){I(a,A,D),H&&V(a,D,!0)}let U=(a,A)=>et(a[0]+A,a[2]-A,a[1]+A,a[5]-A),t0=(a,A)=>P(n1,"#E2E6EA",[.12,a,1,A/20]);t0(.11,At),S(801.6,-317.2,876,-317.2,n,t(Mo)),t0(.23,At),S(876,-317.2,876,-286,n,t(Mo)),t0(.41,0),S(876,-286,876,-250.8,t(At),t(Mo)),t0(.53,0),S(876,-250.8,837.6,-250.8,t(At),t(Mo),0,74.4),f(837.6,-250.8,801.6,-250.8,t(At),t(eo),t(Mo),t(Mo),38.4,74.4),t0(.67,At),f(801.6,-250.8,801.6,-286.8,t(eo),t(At),t(Mo),t(Mo),0,66.4),S(801.6,-286.8,801.6,-317.2,n,t(Mo),36,66.4),P(s1,"#2E3B45",[0,.2,0,0]),S(874.8,-286,874.8,-252,n,t(At)),S(874.8,-252,837.6,-252,n,t(At)),P(s1,"#2E3B45",[0,.7,0,1]),f(837.6,-254.3,806.6,-255.8,n,n,t(At),t(eo)),f(806.6,-255.8,805.1,-286.8,n,n,t(eo),t(At)),P(It,"#3E434D"),S(805.1,-286.8,801.6,-286.8,n,t(At)),S(837.6,-252,837.6,-254.3,n,t(At)),S(876,-286,874.8,-286,n,t(At)),P(aa,"#7E807C",[.6,0,0,0]),V(et(874.8,876,-286,-250.8),t(At),!1),V(et(837.6,874.8,-252,-250.8),t(At),!1),B([[801.6,t(eo),-250.8],[837.6,t(At),-250.8],[837.6,t(At),-254.3],[806.6,t(eo),-255.8]],[0,-1,0]),B([[801.6,t(eo),-250.8],[801.6,t(At),-286.8],[805.1,t(At),-286.8],[806.6,t(eo),-255.8]],[0,-1,0]),P(It,"#BFC4C8"),f(837.6,-250.75,801.55,-250.75,t(At),t(eo),t(At+.9),t(eo+.9)),f(801.55,-250.75,801.55,-286.8,t(eo),t(At),t(eo+.9),t(At+.9)),P(It,"#D8E4F2",[.5,0,0,0]),f(837.6,-250.7,801.5,-250.7,t(At),t(eo),t(At+.13),t(eo+.13)),f(801.5,-250.7,801.5,-286.8,t(eo),t(At),t(eo+.13),t(At+.13));let I0=[801.9,-316.9,875.7,-316.9,875.7,-251.1,801.9,-251.1];P(na,"#B9B6AE",[0,.3,1,0]),V(I0,t(yo)),P(It,"#D3D6D8"),I(I0,t(yo),t(Mo),!0),P(It,"#E4E6E8"),n0(Ca,I0,t(Mo),!0),P(Ke,"#26303E",[0,.5,0,0]),I(et(821.5,873.5,-270,-252.6),t(yo),t(ao));let q0=[.13,.29,.47,.61,.79,.83,.97,.07,.19,.31,.43,.59];_o.forEach((a,A)=>I(a,t(ke[A][0]),t(ke[A][1]),!1,D=>P(n1,"#E2E6EA",[.2,q0[A*4+D],0,0]))),P(aa,"#938A80",[.22,0,0,0]);let j0=U(_o[0],.9);G(_o[0],j0,t(_e),t(ao)),V(j0,t(ao),!1);let X=[U(et(818.8,876.5,-270,-249.3),.35),U(et(818.8,876.5,-270,-249.5),.35)];for(let a=0;a<2;a++)P(It,"#3A4048"),I(X[a],t(ke[a][1]),t(ke[a+1][0])),P(It,"#C9CDD1"),n0(_o[a],X[a],t(ke[a][1]),!0),P(aa,"#A9A49C"),n0(_o[a+1],X[a],t(ke[a+1][0]),!1);let Z=U(_o[2],.35);P(na,"#9A9A96",[0,.6,0,0]),V(Z,t(ho)),P(It,"#C9CDD1"),I(Z,t(ho),t(65.6),!0),P(It,"#DADDDF"),n0(_o[2],Z,t(65.6),!0),P(It,"#D6D8D9"),r0(et(823,832,-268,-262),t(ho),t(ho+2.5)),r0(et(834,845,-267.5,-259.5),t(ho),t(ho+2.9)),r0(et(848,856,-266.5,-259),t(ho),t(ho+2.2)),r0(et(861,869,-262,-255),t(ho),t(ho+1.9)),P(It,"#E9EEF4",[.45,0,0,0]),r0(et(858.6,872,-250.62,-250.32),t(21.45),t(ao-.01),!1);let q=et(804,855.5,-295.5,-278.5),c0=et(801.25,858.35,-297.85,-276.15);P(Ke,"#26303E",[0,.8,0,0]),I(q,t(yo),t(ao)),P(It,"#B3ACA0"),I(c0,t(ao),t(_e)),n0(c0,Se,t(_e),!0),P(aa,"#938A80"),n0(c0,q,t(ao),!1);let j=[.21,.44,.66,.88];I(Se,t(_e),t(83.2),!1,a=>P(gn,"#5A7389",[0,j[a],a===1?.46:0,.77]));let x0=U(Se,.3);P(na,"#8F8E88",[0,.9,0,0]),V(x0,t(Ee)),P(Ke,"#1E2630"),I(x0,t(Ee),t(83.2),!0),P(It,"#9AA3AA"),n0(Se,x0,t(83.2),!0),P(It,"#8D9196"),r0(et(812,846,-292,-282),t(Ee),t(83)),P(Ke,"#26303E",[0,.65,0,0]),I(i1,t(yo),t(ao)),P(Ke,"#2E4B66",[0,.4,0,0]),S(820,-270,820,-276.5,t(ao),t(ne)),S(856.5,-276.5,856.5,-270,t(ao),t(ne)),P(na,"#8F8E88",[0,.75,0,0]),V(l1,t(ne));let h0=v.heightAt;P(xn,"#C8B89A",[0,.5,0,0]);let J=[876.3],A0=[-317.2];for(let a=880;a<914;a+=5)J.push(a);J.push(914.2);for(let a=-315;a<-250.5;a+=5)A0.push(a);A0.push(-250.2);let F0=o.nv;for(let a of A0)for(let A of J)F(A,h0(A,a)+.06,a,0,1,0,A,0,0);for(let a=0;a<A0.length-1;a++)for(let A=0;A<J.length-1;A++){let D=F0+a*J.length+A,H=D+1,s=D+J.length,d=s+1;l(D,s,H,0,1,0),l(H,s,d,0,1,0)}let B0=[];for(let a of[-265,-259.5,-254])for(let A of[882,891,900,909])B0.push([A+(a===-259.5?1.5:0),a]);B0.push([895,-309],[895,-295],[895,-281],[912.6,-304],[912.6,-290],[912.6,-277]);let W0=new g.IcosahedronGeometry(1,1),k0=W0.attributes.position.array,Q0=(a,A,D)=>{let H=Math.sin(a*12.9898+A*78.233+D*37.719)*43758.5453;return H-Math.floor(H)};function S0(a,A,D,H,s=1){P(It,"#5A4B40");for(let m=0;m<6;m++){let z=m/6*Math.PI*2,L=(m+1)/6*Math.PI*2,K=.13*s,O=.08*s,$=A+4.4*s;B([[a+Math.cos(z)*K,A-.3,D+Math.sin(z)*K],[a+Math.cos(L)*K,A-.3,D+Math.sin(L)*K],[a+Math.cos(L)*O,$,D+Math.sin(L)*O],[a+Math.cos(z)*O,$,D+Math.sin(z)*O]],[Math.cos(z+.52),0,Math.sin(z+.52)])}P(sa,["#4F7A33","#5E8236","#4C6A35"][H%3],[0,H*.137%1,0,0]);let d=[[0,6,0,1.6],[.9,5.3,.4,1.2],[-.8,5.5,-.6,1.25],[.1,4.9,.9,1.05]].map(m=>m.map(z=>z*s));for(let[m,z,L,K]of d){let O=$=>{let R0=K*(.82+.36*Q0(k0[$]+H,k0[$+1]+m,k0[$+2]+L));return[a+m+k0[$]*R0,A+z+k0[$+1]*R0*.85,D+L+k0[$+2]*R0]};for(let $=0;$<k0.length;$+=9){let R0=[O($),O($+3),O($+6)],w0=[R0[1][0]-R0[0][0],R0[1][1]-R0[0][1],R0[1][2]-R0[0][2]],K0=[R0[2][0]-R0[0][0],R0[2][1]-R0[0][1],R0[2][2]-R0[0][2]],J0=w0[1]*K0[2]-w0[2]*K0[1],bt=w0[2]*K0[0]-w0[0]*K0[2],tt=w0[0]*K0[1]-w0[1]*K0[0],i=(k0[$]+k0[$+3]+k0[$+6])/3,k=(k0[$+1]+k0[$+4]+k0[$+7])/3,R=(k0[$+2]+k0[$+5]+k0[$+8])/3;J0*i+bt*k+tt*R<0&&(J0=-J0,bt=-bt,tt=-tt);let _=Math.hypot(J0,bt,tt)||1,l0=Math.hypot(i,k,R)||1,a0=J0/_+i/l0,m0=bt/_+k/l0+.25,T0=tt/_+R/l0,y0=Math.hypot(a0,m0,T0)||1;a0/=y0,m0/=y0,T0/=y0;let P0=R0.map(N0=>F(N0[0],N0[1],N0[2],a0,m0,T0,0,0,0));l(P0[0],P0[1],P0[2],i,k,R)}}}B0.forEach(([a,A],D)=>S0(a,h0(a,A),A,D));let U0=[et(909,911,-316.4,-314.6),et(911.8,913.4,-316.4,-315.2)];P(It,"#6F7A68"),U0.forEach((a,A)=>r0(a,h0(a[0],a[1])-.3,h0(a[0],a[1])+1.5-.3*A));let p0=t(yo),pt=new g.IcosahedronGeometry(1,0),ct=pt.attributes.position.array;function b(a,A,D,H,s,d,m){P(sa,["#4C6E30","#5A7B36","#46632F"][m%3],[0,m*.271%1,0,0]);for(let z=0;z<ct.length;z+=9){let L=(ct[z]+ct[z+3]+ct[z+6])/3,K=(ct[z+1]+ct[z+4]+ct[z+7])/3,O=(ct[z+2]+ct[z+5]+ct[z+8])/3,$=Math.hypot(L,K+.5,O)||1,R0=[0,3,6].map(w0=>F(a+ct[z+w0]*H,A+Math.max(ct[z+w0+1],-.3)*s,D+ct[z+w0+2]*d,L/$,(K+.5)/$,O/$,0,0,0));l(R0[0],R0[1],R0[2],L,K,O)}}function N(a,A,D,H,s,d,m,z=0){let L=[];for(let K=0;K<m;K++){let O=K/m*Math.PI*2,$=(K+1)/m*Math.PI*2,R0=(O+$)/2;B([[a+Math.cos(O)*s,D,A+Math.sin(O)*s],[a+Math.cos($)*s,D,A+Math.sin($)*s],[a+Math.cos($)*d,H,A+Math.sin($)*d],[a+Math.cos(O)*d,H,A+Math.sin(O)*d]],[Math.cos(R0),.3,Math.sin(R0)]),L.push(a+Math.cos(O)*(z>0?d:s),A+Math.sin(O)*(z>0?d:s))}z&&V(L,z>0?H:D,z>0)}let Q=[];function i0(a,A,D){if(P(It,"#A7A196"),I(a,p0,p0+A),P(sa,"#4A5E2E",[0,.6,0,0]),V(a,p0+A),Q.push([a,A]),!D)return;let H=a[2]-a[0],s=a[5]-a[1],d=H>s,m=Math.max(H,s),z=Math.max(1,Math.round(m/1.4));for(let L=0;L<z;L++){let K=(L+.5)/z,O=Math.min(H,s)*.45,$=d?a[0]+K*H:(a[0]+a[2])/2,R0=d?(a[1]+a[5])/2:a[1]+K*s;b($,p0+A,R0,d?.75:O,.45+.15*(L*7%3)/2,d?O:.75,L)}}function g0(a,A){P(It,"#8E8C86"),I(a,p0,p0+.15),P(sa,A,[0,.3,0,0]),V(a,p0+.12)}function z0(a,A){P(It,"#3B4046"),N(a,A,p0,p0+.72,.05,.05,4),N(a,A,p0+.76,p0+2.4,.03,.03,4),P(It,"#D9D8D2"),N(a,A,p0+.72,p0+.76,.45,.45,8,1),P(It,"#3D5A4A");for(let[D,H]of[[.95,0],[-.95,0],[0,.95],[0,-.95]]){let s=a+D,d=A+H,m=s+Math.sign(D)*.2,z=d+Math.sign(H)*.2;r0(et(s-.21,s+.21,d-.21,d+.21),p0,p0+.46),r0(D?et(m-.03,m+.03,d-.21,d+.21):et(s-.21,s+.21,z-.03,z+.03),p0+.46,p0+.9)}P(It,"#EDE8DA"),N(a,A,p0+2.1,p0+2.55,1.35,.06,8,-1)}i0(et(802.2,803.6,-275.5,-254),.55,!0),i0(et(805,816.8,-252.6,-251.2),.55,!0),g0(et(805.5,812.5,-267.5,-258.5),"#6F9A45"),P(It,"#9C7653"),r0(et(806,808.4,-269.2,-268.6),p0,p0+.45),r0(et(809.6,812,-269.2,-268.6),p0,p0+.45),r0(et(813.4,814,-265.2,-260.8),p0,p0+.45);let _0=[[816,-273.4],[816,-263],[816,-256.6]];_0.forEach(([a,A],D)=>{i0(et(a-.9,a+.9,A-.9,A+.9),.5,!1),S0(a,p0+.5,A,D+1,.68)});for(let[a,A]of[[807,-273.2],[811.6,-273.2],[808,-255.3],[812.4,-255.3]])z0(a,A);for(let a of[et(804,822,-315.6,-299.6),et(824.5,842,-315.6,-299.6),et(844.5,862,-315.6,-299.6),et(864.5,874,-315.6,-299.6),et(861,874,-296,-288),et(860.5,874,-284,-272.5)])g0(a,"#6C8240");W0.dispose(),pt.dispose();let O0=new g.BufferGeometry;O0.setAttribute("position",new g.Float32BufferAttribute(o.p,3)),O0.setAttribute("normal",new g.Float32BufferAttribute(o.n,3)),O0.setAttribute("color",new g.BufferAttribute(new Uint8Array(o.c),3,!0)),O0.setAttribute("aW",new g.Float32BufferAttribute(o.a,4)),O0.setAttribute("aP",new g.BufferAttribute(new Uint8Array(o.q),4,!0)),O0.setIndex(o.nv>65535?new g.Uint32BufferAttribute(o.i,1):new g.Uint16BufferAttribute(o.i,1)),O0.computeBoundingSphere();let M0=new g.Mesh(O0,Mn(r));M0.matrixAutoUpdate=!1,M0.name="scheller_tower:body";let Z0=An(g,r,e),D0=(a,A)=>[0,1,2,3].map(D=>{let H=(D+1)%4,s=[a[D*2],A,a[D*2+1]],d=[a[H*2],A,a[H*2+1]],m=d[0]-s[0],z=d[2]-s[2],L=Math.hypot(m,z);return[s,d,[z/L,-m/L]]}),C0=D0(_o[2],t(65.6));C0.splice(0,1,[[818.8,t(65.6),-270],[820,t(65.6),-270],[0,-1]],[[856.5,t(65.6),-270],[877.1,t(65.6),-270],[0,-1]]);let s0=[...D0(Se,t(83.2)),...C0,[[820,t(ne),-276.5],[820,t(ne),-270],[-1,0]],[[856.5,t(ne),-270],[856.5,t(ne),-276.5],[1,0]]],b0=Ta(v,s0,{color:"#FFDDAE",out:.05,gain:2.2,name:"scheller_tower:led"}),V0=new g.Group;V0.name="landmark:scheller_tower",V0.add(M0,Z0,b0),v.castShadow(M0);let h=v.collide,M=a=>new Float32Array(a),x=a=>`scheller_tower:${a}`;h.addPolygon(M(wn),{top:t(yo),bottom:n-2,id:x("podium-base")}),h.addPolygon(M(Ca),{top:t(yo),bottom:t(At-.2),id:x("podium")}),h.addPolygon(M(et(821.5,873.5,-270,-252.6)),{top:t(ao),bottom:t(yo-.2),id:x("scheller-l4"),walkable:!1}),h.addPolygon(M(et(817.9,877.1,-270,-248.8)),{top:t(ho),bottom:t(ao-.1),id:x("scheller")}),h.addPolygon(M(q),{top:t(ao),bottom:t(yo-.2),id:x("george-l4"),walkable:!1}),h.addPolygon(M(c0),{top:t(Ee),bottom:t(ao-.1),id:x("george")}),h.addPolygon(M(i1),{top:t(ao),bottom:t(yo-.2),id:x("link-l4"),walkable:!1}),h.addPolygon(M(l1),{top:t(ne),bottom:t(ao-.1),id:x("link")}),Q.forEach(([a,A],D)=>h.addPolygon(M(a),{top:p0+A,bottom:p0-.5,id:x(`planter${D}`)})),_0.forEach(([a,A],D)=>h.addCircle(a,A,.2,{top:p0+3.5,bottom:p0,id:x(`ttree${D}`),walkable:!1},8));for(let[a,A,D]of[[0,et(823,832,-268,-262),2.5],[1,et(834,845,-267.5,-259.5),2.9],[2,et(848,856,-266.5,-259),2.2],[3,et(861,869,-262,-255),1.9]])h.addPolygon(M(A),{top:t(ho+D),bottom:t(ho-.5),id:x(`roofbox${a}`)});return h.addPolygon(M(et(812,846,-292,-282)),{top:t(83),bottom:t(Ee-.5),id:x("penthouse")}),h.addPolygon(M(Ca),{holes:[M(I0)],top:t(Mo),bottom:t(yo-.2),id:x("podium-parapet"),walkable:!1}),h.addPolygon(M(_o[2]),{holes:[M(Z)],top:t(65.6),bottom:t(ho-.2),id:x("scheller-parapet"),walkable:!1}),h.addPolygon(M(Se),{holes:[M(x0)],top:t(83.2),bottom:t(Ee-.2),id:x("george-parapet"),walkable:!1}),U0.forEach((a,A)=>h.addPolygon(M(a),{top:h0(a[0],a[1])+1.5-.3*A,bottom:h0(a[0],a[1])-1,id:x(`xfmr${A}`)})),B0.forEach(([a,A],D)=>h.addCircle(a,A,.25,{top:h0(a,A)+4.2,bottom:h0(a,A)-1,id:x(`tree${D}`),walkable:!1},8)),v.treeless.push(M(et(817.5,877.5,-250.6,-248.5))),V0}function Mn(v){let g=r=>({value:v.linV(r)});return v.litMaterial({vertexColors:!0,uniforms:{uFinW:g("#E6E9EC"),uSchG:g("#34495A"),uPodG:g("#304352"),uGeoG:g("#526C68"),uGeoS:g("#0C1B24"),uDarkG:g("#26303E"),uBrick:g("#3E434D"),uMull:g("#C3C9CE")},vertexPars:`
attribute vec4 aW; attribute vec4 aP;
varying vec4 vW; varying vec4 vP;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP;`,fragmentPars:`
varying vec4 vW; varying vec4 vP;
uniform vec3 uFinW, uSchG, uPodG, uGeoG, uGeoS, uDarkG, uBrick, uMull;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
// What glass mirrors: the street and the buildings across it when the reflected ray points down or level, the sky
// (muted, never full sky-blue) when it points up. tilt: per-panel wobble.
vec3 skyRefl(vec3 R, vec3 nn, float tilt) {
  vec3 rf = reflect(R, nn);
  float y = rf.y + tilt;
  vec3 s = mix(uHorizon, uSkyMid, clamp(y * 1.6 + 0.15, 0.0, 1.0));
  s = mix(vec3(0.09, 0.095, 0.1) + uHorizon * 0.18, s, smoothstep(-0.02, 0.22, y));
  return mix(s, vec3(luma(s)), 0.35);
}
// What is seen through shop glass: a room of height hs and depth dd behind the pane (interior mapping).
// Returns albedo; lamp gets how much lit ceiling is seen.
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
  w = mix(w, vec3(0.1, 0.09, 0.08), step(y, 1.9) * step(0.55, k));   // furniture and people
  lamp = 0.25;
  return w;
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, L = max(vW.z, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
vec3 T = vec3(-n0.z, 0.0, n0.x);                 // along the wall, the way u grows
float rN = max(-dot(R, n0), 0.04);
float rT = dot(R, T);
float fres = 0.2 + 0.55 * pow(1.0 - rN, 3.0);
vec3 wc = vec3(1.0, 0.7, 0.42);                  // warm interior light
float glow = 0.0;

if (kind == 1) {
  // ---- white fins / panels over glass. The wall is the fins' front plane; the glass sits d behind it. Per pixel:
  // fin front, the side of a fin, or the glass between, with the fins' own sun shadows. Far away: the average.
  float pod = vP.z;
  float baseH = vP.w * 20.0;
  if (pod > 0.5 && v < baseH) {
    // charcoal brick plinth with big shop windows
    vec3 b = uBrick * (0.86 + 0.22 * vnoise(vec2(u * 1.7, v * 4.3))) * (0.92 + 0.16 * hash2(floor(vec2(u / 0.6, v / 0.2))));
    b *= 1.0 - 0.14 * thin(abs(fract(v / 0.2) - 0.5) * 0.2, 0.012, av);
    float nb = max(1.0, floor(L / 9.0 + 0.5)), bw = L / nb;
    float bi = floor(u / bw), bx = u - bi * bw - 0.5 * bw;
    float win = inside(abs(bx), -1.0, bw * 0.34, au) * inside(v, 0.6, baseH - 0.9, av) * step(0.3, hash2(vec2(bi + 7.0, floor(vP.y * 97.0))));
    float lamp;
    vec3 rm = room(bx, v - 0.6, baseH - 1.5, 7.0, R, T, rN, bi, lamp);
    vec3 wg = mix(rm * 0.4, skyRefl(R, n0, 0.0) * 0.55, fres);
    albedo = mix(b, wg, win);
    albedo = mix(albedo, uMull * 0.62, inside(v, baseH - 0.4, baseH + 0.2, av));
    glow = win * (0.35 + 0.6 * lamp);
  } else {
    float d = vP.x;
    float P0 = pod > 0.5 ? 2.2 : 1.5;
    float nb = max(1.0, floor(L / P0 + 0.5)), P = L / nb;
    float mi = floor(u / P), fu = u - mi * P;
    float h = hash2(vec2(mi + floor(vP.y * 173.0), 19.0));
    float gsh = pod > 0.5 ? 0.2 + 0.32 * floor(h * 2.999) / 2.0 : 0.3 + 0.26 * floor(h * 2.999) / 2.0;
    float g0 = P * (1.0 - gsh), g1 = P;
    float gap = inside(fu, g0, g1, au);
    float ug = fu + d * rT / rN;
    float vg = v + d * R.y / rN;
    float hitG = inside(ug, g0, g1, au);
    float glassM = gap * hitG, sideM = gap * (1.0 - hitG);
    float sideS = ug < 0.5 * (g0 + g1) ? 1.0 : -1.0;   // +1: the side of the fin on the left, facing +T
    vec3 S = uSunDir;
    float sN = dot(S, n0), sT = dot(S, T);
    float shG = 0.0, sideLit = 0.0;
    if (sN > 0.02) {
      shG = 1.0 - inside(ug + d * sT / sN, g0, g1, au * 2.0);
      float zh = sideS > 0.0 ? (fu - g0) * rN / max(-rT, 1e-3) : (g1 - fu) * rN / max(rT, 1e-3);
      sideLit = step(0.0, sideS * sT) * step(zh * abs(sT), (g1 - g0) * sN);
    }
    // glass: floor spandrels and a transom; the view ray's drop gives them parallax
    float F0 = pod > 0.5 ? 5.8 : 22.3, FH = pod > 0.5 ? 5.95 : 4.2;
    float fl = floor((vg - F0) / FH), fy = (vg - F0) - fl * FH;
    float sp = inside(fy, -0.1, pod > 0.5 ? 0.9 : 0.55, av);
    float tr = thin(abs(fy - FH * 0.74), 0.03, av);
    vec3 gb = pod > 0.5 ? uPodG : uSchG;
    float hv = hash2(vec2(mi, fl) + 3.0);
    vec3 gl = gb * (0.75 + 0.35 * clamp(fy / FH, 0.0, 1.0)) * (0.88 + 0.24 * hv);
    gl = mix(gl, skyRefl(R, n0, (hv - 0.5) * 0.3) * 0.75, fres);
    gl = mix(gl, uFinW * 0.7, max(sp, tr * 0.5));
    vec3 finC = uFinW * (0.95 + 0.06 * hash2(vec2(mi, 5.0 + floor(vP.y * 31.0))));
    if (pod > 0.5) finC *= 1.0 - 0.1 * thin(abs(fract((v - 5.8) / 2.975) - 0.5) * 2.975, 0.012, av);   // panel joints
    albedo = mix(finC, gl, glassM);
    if (sideM > 0.5) n = (sideLit > 0.5 || sideS * sT <= 0.0) ? sideS * T : -sideS * T;
    else if (glassM > 0.5 && shG > 0.5) n = -n0;
    float litC = step(hash2b(vec2(floor(mi * 0.5) + floor(vP.y * 89.0), fl + 7.0)), pod > 0.5 ? 0.7 : 0.45);
    glow = glassM * (1.0 - sp) * litC * (0.45 + 0.4 * hv);
    // far away: glass, fin fronts and fin sides by the share each covers; sides turned from the sun read darker
    float fine = smoothstep(1.2, 3.2, P / au);
    float sideV = min(d * abs(rT) / rN / P, gsh), glassV = gsh - sideV;
    float sideK = mix(0.62, 1.0, step(0.0, -rT * sT) * step(0.02, sN));
    vec3 glAvg = mix(gb * 0.95, skyRefl(R, n0, 0.0) * 0.75, fres) * 0.85 + uFinW * 0.1;
    vec3 far = glAvg * glassV + uFinW * (0.97 * (1.0 - gsh) + 0.97 * sideK * sideV);
    albedo = mix(far, albedo, fine);
    glow = mix(glassV * (pod > 0.5 ? 0.7 : 0.45) * 0.55, glow, fine);
    if (fine < 0.5) n = n0;
  }
} else if (kind == 0) {
  // ---- George: reflective glass on a 1.5 m x half-floor grid; each pane catches the sky a little differently.
  // Teal-grey spandrels and near-black vision panes in a staggered checkerboard (the "pixel" pattern). A dark slot.
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float vv = max(v - 23.0, 0.0);
  float ri = floor(vv / 2.1), fv = vv - ri * 2.1, fl = floor(vv / 4.2);
  float h1 = hash2(vec2(ci + floor(vP.y * 211.0), ri + 41.0)), h2 = hash2(vec2(ci, ri) + 9.0);
  float spd = step(0.5, fract((ci + ri) * 0.5));                       // 1 = vision pane
  float k = 0.9 + 0.2 * clamp(v / 85.0, 0.0, 1.0);
  float sunB = 0.6 + 0.7 * max(dot(n0, uSunDir), 0.0);                // spandrel backing in sun reads lighter
  vec3 base = mix(uGeoG * sunB, uGeoS, spd) * k * (0.9 + 0.2 * h2);
  float cloud = 0.72 + 0.56 * fbm3(vec2(u, v) * 0.045 + vP.y * 30.0);   // clouds in the glass
  float g0 = 0.2 + 0.55 * pow(1.0 - rN, 2.0);                          // reflective glass
  const float VR = 0.5;                                                // vision panes reflect less
  const vec3 GT = vec3(0.68, 0.86, 0.78);                               // teal cast of the coating
  float gr = g0 * mix(1.0, VR, spd);
  vec3 sr = skyRefl(R, n0, (h1 - 0.5) * 0.35);
  sr = mix(sr, vec3(luma(sr)), 0.4) * GT;
  vec3 c = mix(base, sr * cloud, gr);
  float mul = max(thin(min(fu, pw - fu), 0.03, au), thin(min(fv, 2.1 - fv), 0.025, av) * 0.8);
  c = mix(c, uMull * 0.62, mul);
  float slot = vP.z > 0.01 ? inside(u, vP.z * L - 0.45, vP.z * L + 0.45, au) * inside(v, 23.0, vP.w * 100.0, av) : 0.0;
  c = mix(c, vec3(0.022, 0.028, 0.034), slot);
  float fine = smoothstep(1.6, 4.5, min(pw / au, 2.1 / av));
  // far away: the checkerboard's average (spandrel and vision halves, each with its own reflectance)
  vec3 sr0 = skyRefl(R, n0, 0.0);
  sr0 = mix(sr0, vec3(luma(sr0)), 0.4) * GT;
  vec3 avg = (0.5 * (1.0 - g0) * uGeoG * sunB + 0.5 * (1.0 - VR * g0) * uGeoS) * k + 0.5 * (1.0 + VR) * g0 * sr0;
  avg = avg * 0.97 + uMull * 0.03;
  albedo = mix(avg, c, fine) * 1.05;
  n = vec3(0.0, -1.0, 0.0);   // mirror glass: lit by what it reflects, not by the sun (no orange cast at dusk)
  float lit = step(hash2b(vec2(ci + floor(vP.y * 61.0), fl * 3.0 + 1.0)), 0.36) * spd;
  float hw = hash2(vec2(ci, fl) + 13.0);
  wc = mix(vec3(1.0, 0.72, 0.44), vec3(0.72, 0.78, 0.88), step(0.72, hw));
  glow = mix(0.36 * 0.5 * 0.55, lit * (1.0 - mul) * (1.0 - slot) * (0.4 + 0.4 * hw), fine);
} else if (kind == 2) {
  // ---- dark recessed glass (the L4 bands) and the blue glass of the link, with rooms behind the panes
  float nb = max(1.0, floor(L / 1.6 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  const float FH = 3.9;
  float fl = floor((v - 17.7) / FH), fy = (v - 17.7) - fl * FH;
  float hc = hash2(vec2(ci, 17.0 + floor(vP.y * 40.0)));
  float lamp;
  vec3 rm = room(fu + ci * pw, fy, FH, 9.0, R, T, rN, ci, lamp);
  vec3 c = mix(vColor * (0.75 + 0.35 * hc), rm * vColor * 1.8, 0.3);
  vec3 sr = skyRefl(R, n0, (hc - 0.5) * 0.3);
  c = mix(c, sr * 0.7, fres * 0.6);
  float mul = max(thin(min(fu, pw - fu), 0.04, au), thin(min(fy, FH - fy), 0.05, av));
  c = mix(c, uMull * 0.4, mul);
  float fine = smoothstep(1.6, 4.5, min(pw / au, FH / av));
  vec3 sr0 = skyRefl(R, n0, 0.0);
  albedo = mix(vColor * 0.9 + sr0 * fres * 0.5, c, fine) * 1.4 * (1.0 + 0.25 * max(dot(n0, uSunDir), 0.0));
  n = vec3(0.0, -1.0, 0.0);
  float lit = step(hash2b(vec2(ci * 0.5 + floor(vP.y * 51.0), fl + 3.0)), 0.4);
  glow = (1.0 - mul) * lit * (0.12 + 0.7 * lamp * lamp) * fine + (1.0 - fine) * 0.1;
} else if (kind == 3) {
  // ---- storefronts and the Commons: dark bronze mullions and transoms over a lit room behind the glass
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float tall = vP.w;
  float mul = max(thin(min(fu, pw - fu), 0.11, au), max(thin(abs(v - 3.0), 0.1, av), thin(abs(v - 7.2), 0.1, av) * tall));
  float lamp;
  vec3 rm = room(u, max(v, 0.05), tall > 0.5 ? 11.0 : 5.6, tall > 0.5 ? 12.0 : 8.0, R, T, rN, floor(vP.y * 9.0), lamp);
  // glass under a soffit: a dim room behind it and a weak reflection
  vec3 c = mix(rm * vec3(0.8, 0.95, 0.85) * (tall > 0.5 ? 0.32 : 0.22), skyRefl(R, n0, 0.0) * (tall > 0.5 ? 0.45 : 0.3), fres * 0.6);
  c = mix(c, vec3(0.03, 0.028, 0.026), mul);
  c = mix(c, uBrick * 0.8, 1.0 - step(-0.2, v));
  float fine = smoothstep(1.6, 4.5, pw / au);
  albedo = mix(vec3(0.05, 0.055, 0.052), c, fine);
  // ceiling fittings read as bright dots by day (faded out before they get sub-pixel)
  emissive += vec3(1.0, 0.93, 0.8) * smoothstep(0.85, 0.95, lamp) * 0.35 * smoothstep(8.0, 16.0, pw / au) * (1.0 - mul);
  n = vec3(0.0, -1.0, 0.0);   // clear glass: no sunlit diffuse face, no cast shadows drawn on it
  glow = (1.0 - mul) * step(-0.2, v) * (0.25 + 0.75 * lamp * lamp);
  if (tall > 0.5) wc = vec3(1.0, 0.86, 0.66);
} else if (kind == 4) {
  // ---- metal soffit panels (warm grey; tan in low sun)
  vec2 p = vWorld.xz + vWorld.y * 0.7;
  float ax = max(fwidth(p.x), 1e-4), az = max(fwidth(p.y), 1e-4);
  float j = max(thin(abs(fract(p.x / 1.2 + 0.5) - 0.5) * 1.2, 0.02, ax), thin(abs(fract(p.y / 2.4 + 0.5) - 0.5) * 2.4, 0.02, az));
  albedo = vColor * (0.93 + 0.12 * vnoise(p * 0.35)) * (1.0 - 0.25 * j);
  shadeK *= 1.0 + 0.1 * max(-n0.y, 0.0);        // light bounced up from the street
  emissive += vColor * vP.x * 0.5 * uNight;      // soffit uplights at night
} else if (kind == 5) {
  // ---- roofs: membrane; on terraces 1.2 m pavers
  vec2 p = vWorld.xz;
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.11 + vP.y * 50.0));
  if (vP.z > 0.5) {
    float ax = max(fwidth(p.x), 1e-4), az = max(fwidth(p.y), 1e-4);
    albedo *= 1.0 - 0.14 * max(thin(abs(fract(p.x / 1.2 + 0.5) - 0.5) * 1.2, 0.015, ax), thin(abs(fract(p.y / 1.2 + 0.5) - 0.5) * 1.2, 0.015, az));
  }
} else if (kind == 9) {
  // ---- at grade east of the podium: surface lot (z < -273), paver walk, courtyard gravel with a paver edging
  vec2 p = vWorld.xz;
  float ax = max(fwidth(p.x), 1e-4), az = max(fwidth(p.y), 1e-4);
  if (p.y < -273.0) {
    // asphalt; stall rows along the west and east edges (2.6 m bays), a planted centre island, planted edge strips
    albedo = vec3(0.05, 0.052, 0.056) * (0.85 + 0.3 * fbm3(p * 0.4));
    float bay = thin(abs(fract((p.y + 273.0) / 2.6 + 0.5) - 0.5) * 2.6, 0.06, az);
    float rows = max(inside(p.x, 877.5, 883.0, ax), inside(p.x, 907.0, 912.0, ax)) * inside(p.y, -314.5, -275.0, az);
    float lines = max(bay * rows, max(thin(abs(p.x - 883.0), 0.06, ax), thin(abs(p.x - 907.0), 0.06, ax)) * inside(p.y, -314.5, -275.0, az));
    albedo = mix(albedo, vec3(0.62, 0.62, 0.6), lines);
    float plant = max(1.0 - inside(p.x, 877.5, 912.0, ax), inside(p.y, -274.4, -273.0, az));
    plant = max(plant, inside(p.x, 891.0, 899.0, ax) * inside(p.y, -312.0, -277.0, az));
    vec3 mulch = vec3(0.13, 0.17, 0.07) * (0.75 + 0.5 * vnoise(p * 1.1));
    albedo = mix(albedo, mulch, plant);
  } else if (p.y < -269.0) {
    albedo = vec3(0.47, 0.44, 0.38) * (0.9 + 0.1 * hash2(floor(p / 0.6)));
  } else {
    albedo = vColor * (0.84 + 0.22 * fbm3(p * 0.7)) * (0.92 + 0.16 * hash2(floor(p * 5.0)));
    float e = min(min(p.x - 876.3, 914.2 - p.x), min(p.y + 269.0, -250.2 - p.y));
    albedo = mix(albedo, vec3(0.42, 0.4, 0.37), 1.0 - step(1.2, e));
  }
} else if (kind == 10) {
  // ---- courtyard tree crowns: leaf dabs in world space, darker underneath
  albedo = vColor * (0.72 + 0.4 * vnoise(vWorld.xz * 1.3 + vWorld.y * 0.9)) * (0.82 + 0.22 * n0.y);
  shadeK *= 0.82 + 0.18 * clamp(n0.y + 0.5, 0.0, 1.0);
} else {
  // ---- plain painted metal and stone; vP.x makes it a light (LED lines, sign strips)
  albedo = vColor * (0.95 + 0.08 * vnoise(vWorld.xz * 0.5 + vWorld.y * 0.3));
  emissive += vColor * vP.x * 1.4 * uNight;
}
emissive += wc * glow * uNight;
`})}function An(v,g,r){let C=document.createElement("canvas");C.width=1024,C.height=256;let u=C.getContext("2d");u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font='700 118px "Helvetica Neue", Helvetica, Arial, sans-serif',"letterSpacing"in u&&(u.letterSpacing="10px");let e=[["SCHELLER",64],["GEORGE",192]].map(([l,B])=>(u.fillText(l,512,B),Math.min(1e3,u.measureText(l).width+12)/1024)),n=new v.CanvasTexture(C);n.anisotropy=4;let t=[],o=[],y=[],p=[];[[0,859.7,870.9,-250.45,19.75,21.45],[1,803.9,809.5,-276.1,21.75,22.85]].forEach(([l,B,f,S,I,V])=>{let n0=t.length/3,G=e[l]/2,r0=1-(l*128+128)/256,U=1-l*128/256;t.push(B,r+I,S,f,r+I,S,f,r+V,S,B,r+V,S),o.push(0,0,1,0,0,1,0,0,1,0,0,1),y.push(.5-G,r0+.06,.5+G,r0+.06,.5+G,U-.06,.5-G,U-.06),p.push(n0,n0+1,n0+2,n0,n0+2,n0+3)});let w=new v.BufferGeometry;w.setAttribute("position",new v.Float32BufferAttribute(t,3)),w.setAttribute("normal",new v.Float32BufferAttribute(o,3)),w.setAttribute("aUv",new v.Float32BufferAttribute(y,2)),w.setIndex(p),w.computeBoundingSphere();let P=g.litMaterial({uniforms:{uSign:{value:n}},vertexPars:"attribute vec2 aUv; varying vec2 vSignUv;",vertexMain:"vSignUv = aUv;",fragmentPars:"uniform sampler2D uSign; varying vec2 vSignUv;",fragmentMain:`
if (texture(uSign, vSignUv).a < 0.5) discard;
albedo = vec3(0.86, 0.86, 0.84);
emissive += vec3(0.95, 0.92, 0.85) * 0.6 * uNight;`}),F=new v.Mesh(w,P);return F.matrixAutoUpdate=!1,F.name="scheller_tower:signs",F}var b1={};Qo(b1,{build:()=>Ln,meta:()=>Pn});var Pn={key:"crosland_pg",name:"Crosland Tower and Price Gilbert Library",osmIds:["r3178620","r3178630"],anchor:[178,42],facts:["Price Gilbert opened 1953; Crosland Tower added 1968","Library Next renewal by BNIM with Praxis3, 2019-2020","Named for Dorothy M. Crosland, library director 1953-71","White sunshade louvres screen Crosland's south face"]},H0={PLAIN:0,BRICK:1,LOUVRE:2,CURTAIN:3,GREEN:4,JOINT:5,BASE:6,PGN:7,PGS:8,BRIDGE:9,PAVE:10,CONC:11,SIGN:12,ROOF:13,BED:14,VENT:15},p1=.67*Math.PI/180,la=Math.cos(p1),ia=Math.sin(p1),Cn=200.4,Bn=51.25,Fe=[-17.15,-17.15,-6.85,-17.15,-6.85,-16.45,-5.15,-16.45,-5.15,-19.65,5.15,-19.65,5.15,-16.45,6.85,-16.45,6.85,-17.15,17.15,-17.15,17.15,-6.85,16.45,-6.85,16.45,-5.15,19.65,-5.15,19.65,5.15,16.45,5.15,16.45,6.85,17.15,6.85,17.15,17.15,6.85,17.15,6.85,16.45,5.15,16.45,5.15,19.65,-5.15,19.65,-5.15,16.45,-6.85,16.45,-6.85,17.15,-17.15,17.15,-17.15,6.85,-16.45,6.85,-16.45,5.15,-19.65,5.15,-19.65,-5.15,-16.45,-5.15,-16.45,-6.85,-17.15,-6.85],c1=[-17.15,-17.15,-6.85,-17.15,-6.85,-16.45,-5.15,-16.45,-5.15,-19.65,5.15,-19.65,5.15,-5.15,19.65,-5.15,19.65,5.15,5.15,5.15,5.15,19.65,-5.15,19.65,-5.15,5.15,-19.65,5.15,-19.65,-5.15,-16.45,-5.15,-16.45,-6.85,-17.15,-6.85],En=[5.15,-16.45,6.85,-16.45,6.85,-17.15,17.15,-17.15,17.15,-6.85,16.45,-6.85,16.45,-5.15,5.15,-5.15],kn=[16.45,5.15,16.45,6.85,17.15,6.85,17.15,17.15,6.85,17.15,6.85,16.45,5.15,16.45,5.15,5.15],Sn=[-5.15,16.45,-6.85,16.45,-6.85,17.15,-17.15,17.15,-17.15,6.85,-16.45,6.85,-16.45,5.15,-5.15,5.15],Ao=4.2,Fo=25.2,Vo=29.4,v1=.9,Le=36.2,f1=Fo+5.5,Tt=Fo+v1,_t=Vo+v1,st=-84.3,lt=-29.75,X0=-33.6,dt=-1.45,So=-.6,be=.4,h1=7.15,d1=7.75,ge=14.85,ra=16,Ve=15.75,Fn=[-29.75,-16,-17.15,-16,-17.15,-6.85,-16.45,-6.85,-16.45,-5.15,-19.65,-5.15,-19.65,5.15,-16.45,5.15,-16.45,6.85,-17.15,6.85,-17.15,26.5,-64.5,26.5,-64.5,-1.45,-29.75,-1.45],u1=[-29.75,-16,-17.15,-16,-17.15,-6.85,-16.45,-6.85,-16.45,-5.15,-19.65,-5.15,-19.65,-1.45,-29.75,-1.45],Rt=(v,g,r,C)=>[v,r,g,r,g,C,v,C],ca="#E2DACB",ze="#E6E1D7",ka="#D3D8DC",m1="#9A6650",Ba="#A06A54",Ea="#DCD8CF";async function Ln(v){let{THREE:g,look:r}=v,C=(i,k)=>Cn+i*la-k*ia,u=(i,k)=>Bn+i*ia+k*la,c=(i,k)=>v.heightAt(C(i,k),u(i,k)),e=i=>{let k=new Float32Array(i.length);for(let R=0;R<i.length;R+=2)k[R]=C(i[R],i[R+1]),k[R+1]=u(i[R],i[R+1]);return k},n=(i,k,R,_,l0,a0=c)=>{let m0=l0===Math.max?-1/0:1/0;for(let T0=i;T0<=k+1e-6;T0+=2.5)for(let y0=R;y0<=_+1e-6;y0+=2.5)m0=l0(m0,a0(T0,y0));return m0},t=Math.min(14.2,Math.max(12.8,Math.max(n(-29.5,-17.5,-15.5,-1.5,Math.max),n(-29.5,-20,-1.5,3,Math.max))+.12)),o=i=>t+i,y=(i,k,R)=>Math.max(c(i,k)+R,i>-30&&k>-1.5&&k<12?t-.08*Math.max(0,k+1.45):-1/0),p=n(-19.6,19.6,-19.6,19.6,Math.min)-1.2,w=n(st,lt,X0,dt,Math.min)-1.2,P={p:[],n:[],c:[],a:[],q:[],i:[],nv:0},F=[255,255,255],l=H0.PLAIN,B=[0,0,0,0],f=(i,k,R=[0,0,0,0])=>{l=i,F=[1,3,5].map(_=>parseInt(k.slice(_,_+2),16)),B=R.map(_=>Math.round(Math.max(0,Math.min(1,_))*255))};function S(i,k,R,_,l0,a0,m0,T0,y0){return P.p.push(C(i,R),k,u(i,R)),P.n.push(_*la-a0*ia,l0,_*ia+a0*la),P.c.push(F[0],F[1],F[2]),P.a.push(m0,T0,y0,l),P.q.push(B[0],B[1],B[2],B[3]),P.nv++}function I(i,k,R){let _=P.p,l0=P.n,a0=_[i*3],m0=_[i*3+1],T0=_[i*3+2],y0=_[k*3]-a0,P0=_[k*3+1]-m0,N0=_[k*3+2]-T0,at=_[R*3]-a0,gt=_[R*3+1]-m0,Bt=_[R*3+2]-T0;(P0*Bt-N0*gt)*l0[i*3]+(N0*at-y0*Bt)*l0[i*3+1]+(y0*gt-P0*at)*l0[i*3+2]<0?P.i.push(i,R,k):P.i.push(i,k,R)}function V(i,k,R,_=0){let l0=0,a0=0,m0=0;for(let P0=0;P0<4;P0++){let N0=i[P0],at=i[(P0+1)%4];l0+=(N0[1]-at[1])*(N0[2]+at[2]),a0+=(N0[2]-at[2])*(N0[0]+at[0]),m0+=(N0[0]-at[0])*(N0[1]+at[1])}let T0=Math.hypot(l0,a0,m0)||1;l0/=T0,a0/=T0,m0/=T0,l0*k[0]+a0*k[1]+m0*k[2]<0&&(l0=-l0,a0=-a0,m0=-m0);let y0=i.map((P0,N0)=>S(P0[0],P0[1],P0[2],l0,a0,m0,R?R[N0][0]:P0[0],R?R[N0][1]:P0[1]-t,_));I(y0[0],y0[1],y0[2]),I(y0[0],y0[2],y0[3])}function n0(i,k,R,_,l0,a0,m0,T0,y0=0,P0=0){let N0=R-i,at=_-k,gt=Math.hypot(N0,at);if(gt<.01)return;let Bt=at/gt,Zt=-N0/gt,Gt=P0||gt,Mt=S(i,l0,k,Bt,0,Zt,y0,l0-t,Gt),so=S(R,a0,_,Bt,0,Zt,y0+gt,a0-t,Gt),Wt=S(R,T0,_,Bt,0,Zt,y0+gt,T0-t,Gt),kt=S(i,m0,k,Bt,0,Zt,y0,m0-t,Gt);I(Mt,so,Wt),I(Mt,Wt,kt)}let G=(i,k,R,_,l0,a0,m0,T0)=>n0(i,k,R,_,l0,l0,a0,a0,m0,T0);function r0(i,k,R=!0){let _=[];for(let m0=0;m0<i.length;m0+=2)_.push(new g.Vector2(i[m0],i[m0+1]));let l0=R?1:-1,a0=P.nv;for(let m0 of _)S(m0.x,k,m0.y,0,l0,0,m0.x,m0.y,0);for(let m0 of g.ShapeUtils.triangulateShape(_,[]))I(a0+m0[0],a0+m0[1],a0+m0[2])}let U=(i,k,R,_,l0,a0=!0)=>r0(Rt(i,k,R,_),l0,a0);function t0(i,k,R,_,l0,a0,m0="NESWT"){m0.includes("N")&&G(i,R,k,R,l0,a0),m0.includes("E")&&G(k,R,k,_,l0,a0),m0.includes("S")&&G(k,_,i,_,l0,a0),m0.includes("W")&&G(i,_,i,R,l0,a0),m0.includes("T")&&U(i,k,R,_,a0,!0),m0.includes("B")&&U(i,k,R,_,l0,!1)}function I0(i,k,R,_){let l0=[k[0]-i[0],k[1]-i[1],k[2]-i[2]],a0=Math.hypot(l0[0],l0[1],l0[2]);l0[0]/=a0,l0[1]/=a0,l0[2]/=a0;let m0=-l0[2],T0=l0[0],y0=Math.hypot(m0,T0);y0<1e-4&&(m0=1,T0=0,y0=1),m0/=y0,T0/=y0;let P0=[-T0*l0[1],T0*l0[0]-m0*l0[2],m0*l0[1]];P0[1]<0&&(P0=P0.map(at=>-at));let N0=(at,gt,Bt)=>[at[0]+m0*gt*R*.5+P0[0]*Bt*_*.5,at[1]+P0[1]*Bt*_*.5,at[2]+T0*gt*R*.5+P0[2]*Bt*_*.5];V([N0(i,-1,1),N0(k,-1,1),N0(k,1,1),N0(i,1,1)],P0),V([N0(i,-1,-1),N0(k,-1,-1),N0(k,1,-1),N0(i,1,-1)],P0.map(at=>-at)),V([N0(i,1,-1),N0(k,1,-1),N0(k,1,1),N0(i,1,1)],[m0,0,T0]),V([N0(i,-1,-1),N0(k,-1,-1),N0(k,-1,1),N0(i,-1,1)],[-m0,0,-T0])}function q0(i,k,R,_,l0,a0,m0=!0){let T0=[];for(let y0=0;y0<a0;y0++){let P0=y0/a0*Math.PI*2;T0.push(i+Math.cos(P0)*R,k+Math.sin(P0)*R)}for(let y0=0;y0<a0;y0++){let P0=(y0+1)%a0;G(T0[y0*2],T0[y0*2+1],T0[P0*2],T0[P0*2+1],_,l0)}m0&&r0(T0,l0,!0)}function j0(i,k){let R=i.length/2,_=[],l0=a0=>{let m0=(a0+1)%R,T0=i[m0*2]-i[a0*2],y0=i[m0*2+1]-i[a0*2+1],P0=Math.hypot(T0,y0);return[-y0/P0,T0/P0]};for(let a0=0;a0<R;a0++){let m0=(a0+R-1)%R,[T0,y0]=l0(m0),[P0,N0]=l0(a0),at=T0*N0-y0*P0;if(Math.abs(at)<1e-6){_.push(i[a0*2]+P0*k[a0],i[a0*2+1]+N0*k[a0]);continue}_.push(i[a0*2]+(k[m0]*N0-y0*k[a0])/at,i[a0*2+1]+(T0*k[a0]-k[m0]*P0)/at)}return _}function X(i,k,R,_,l0,a0,m0){let T0=i.length/2,y0=j0(i,Array.from({length:T0},(P0,N0)=>_.includes(N0)?0:.3));f(H0.ROOF,l0,[0,.4,0,0]),r0(y0,k);for(let P0=0;P0<T0;P0++){if(_.includes(P0))continue;let N0=(P0+1)%T0;f(H0.PLAIN,a0),G(y0[N0*2],y0[N0*2+1],y0[P0*2],y0[P0*2+1],k,R),f(H0.PLAIN,m0),V([[i[P0*2],R,i[P0*2+1]],[i[N0*2],R,i[N0*2+1]],[y0[N0*2],R,y0[N0*2+1]],[y0[P0*2],R,y0[P0*2+1]]],[0,1,0])}}function Z(i,k,R,_,l0){let a0=Math.max(1,Math.ceil((k-i)/2.5)),m0=Math.max(1,Math.ceil((_-R)/2.5)),T0=P.nv;for(let y0=0;y0<=m0;y0++)for(let P0=0;P0<=a0;P0++){let N0=i+(k-i)*P0/a0,at=R+(_-R)*y0/m0;S(N0,y(N0,at,l0),at,0,1,0,N0,at,0)}for(let y0=0;y0<m0;y0++)for(let P0=0;P0<a0;P0++){let N0=T0+y0*(a0+1)+P0,at=N0+1,gt=N0+a0+1,Bt=gt+1;I(N0,gt,at),I(at,gt,Bt)}}function q(i,k,R,_,l0,a0=Math.max(1,Math.ceil(Math.hypot(R-i,_-k)/2.5))){for(let m0=0;m0<a0;m0++){let T0=i+(R-i)*m0/a0,y0=k+(_-k)*m0/a0,P0=i+(R-i)*(m0+1)/a0,N0=k+(_-k)*(m0+1)/a0,at=c(T0,y0),gt=c(P0,N0);n0(T0,y0,P0,N0,at-.25,gt-.25,at+l0,gt+l0)}}function c0(i,k,R,_,l0,a0,m0,T0,y0){let P0=_*.5*l0,N0=-R*.5*l0;f(H0.SIGN,y0),V([[i-P0,a0,k-N0],[i+P0,a0,k+N0],[i+P0,m0,k+N0],[i-P0,m0,k-N0]],[R,0,_],[[0,0],[1,0],[1,1],[0,1]],T0)}function j(i,k,R){f(H0.PLAIN,"#1E2124"),q0(i,k,.11,R,R+.5,8,!1),q0(i,k,.065,R+.5,R+3.75,8,!1),q0(i,k,.13,R+3.75,R+3.85,8,!1),f(H0.PLAIN,"#D9CFBD",[1,0,0,0]),q0(i,k,.2,R+3.85,R+4.3,8,!1),f(H0.PLAIN,"#1E2124"),q0(i,k,.25,R+4.3,R+4.42,8,!0)}let x0=v.collide,h0=i=>`crosland_pg:${i}`,J=(i,k,R,_,l0=!0)=>x0.addPolygon(e(i),{top:k,bottom:R,id:h0(_),walkable:l0}),A0=i=>[H0.CURTAIN,"#3E4F5C",[0,i,0,0]],F0=i=>[H0.LOUVRE,ka,[0,i,0,0]],B0=i=>[H0.GREEN,"#29434A",[0,i,0,0]],W0=(i,k)=>[H0.JOINT,"#4B5058",[i,k,0,0]],k0=(i,k=-1,R=_t)=>[H0.BRICK,m1,[k>=0?1:0,i,Math.max(0,k),R/40]],Q0=[[_t,A0(.05),Ao],[_t,W0(0,.1)],[_t,W0(1,.15)],[_t,A0(.2),Ao],[_t,A0(.25),Ao],[_t,A0(.3),Ao],[Tt,W0(1,.35)],[Tt,W0(0,.4)],[Tt,A0(.45),Ao],[Tt,k0(.5,-1,Tt),0],[Tt,W0(0,.55)],[Tt,W0(1,.6)],[_t,k0(.65)],[_t,k0(.7,8.8/10.3)],[_t,k0(.75)],[Tt,W0(1,.8)],[Tt,W0(0,.85)],[Tt,k0(.9,-1,Tt),.2,6.65],[Tt,F0(.95),Ao],[Tt,B0(.02)],[Tt,B0(.07)],[_t,B0(.12)],[_t,F0(.17),Ao],[_t,B0(.22)],[Tt,B0(.27)],[Tt,B0(.32)],[Tt,F0(.37),Ao],[Tt,k0(.42,-1,Tt),3.6,7.65],[Tt,W0(0,.47)],[Tt,W0(1,.52)],[_t,k0(.57)],[_t,k0(.62,1.5/10.3)],[_t,k0(.67)],[_t,W0(1,.72)],[_t,W0(0,.77)],[Fo,k0(.82,-1,Fo),Ao]],S0=i=>{let k=Fe.length/2,R=(i+1)%k,_=Fe[i*2],l0=Fe[i*2+1],a0=Fe[R*2],m0=Fe[R*2+1],T0=Math.hypot(a0-_,m0-l0),y0=(a0-_)/T0,P0=(m0-l0)/T0;return{as:_,at:l0,bs:a0,bt:m0,len:T0,es:y0,et:P0,ns:P0,nt:-y0}};Q0.forEach(([i,k,R,_],l0)=>{let{as:a0,at:m0,bs:T0,bt:y0,len:P0,es:N0,et:at,ns:gt,nt:Bt}=S0(l0);if(R===void 0){f(...k),G(a0,m0,T0,y0,p,o(i));return}let Zt=o(R),Gt=o(R-.8),Mt=.4,so=Math.min(.7,P0*.2);f(...k),G(a0,m0,T0,y0,Zt,o(i),0,P0),f(H0.PLAIN,ca),G(a0,m0,T0,y0,Gt,Zt),V([[a0,Gt,m0],[T0,Gt,y0],[T0-gt*Mt,Gt,y0-Bt*Mt],[a0-gt*Mt,Gt,m0-Bt*Mt]],[0,-1,0]);let Wt=a0+N0*so,kt=m0+at*so,po=T0-N0*so,Po=y0-at*so;G(a0,m0,Wt,kt,p,Gt),G(po,Po,T0,y0,p,Gt),G(Wt,kt,Wt-gt*Mt,kt-Bt*Mt,p,Gt),G(po-gt*Mt,Po-Bt*Mt,po,Po,p,Gt);let vo=P0-2*so,qo=_?Math.min(0,c(a0+N0*_+gt*2,m0+at*_+Bt*2)+.12-t):0;f(H0.BASE,"#2E3A44",[0,l0/36,_?(_-so)/vo:0,-qo/8]),G(Wt-gt*Mt,kt-Bt*Mt,po-gt*Mt,Po-Bt*Mt,p,Gt,0,vo)});for(let[i,k,R,_,l0]of[[5.15,-16.45,5.15,-5.15,A0(.11)],[5.15,-5.15,16.45,-5.15,k0(.21)],[16.45,5.15,5.15,5.15,k0(.31)],[5.15,5.15,5.15,16.45,B0(.41)],[-5.15,16.45,-5.15,5.15,B0(.51)],[-5.15,5.15,-16.45,5.15,k0(.61)]])f(...l0),G(i,k,R,_,o(Fo)-.1,o(_t));f(...A0(.87)),G(-17.15,-6.85,-17.15,-17.15,o(Fo),o(_t)),X(c1,o(Vo),o(_t),[],"#D0CEC7","#BDB7AD",Ea);for(let i of[En,kn,Sn])X(i,o(Fo),o(Tt),[6,7],"#D0CEC7","#BDB7AD",Ea);f(H0.BRICK,m1,[0,.93,0,0]),t0(-8.2,8.2,-8.2,8.2,o(Vo)-.1,o(Le),"NESW"),f(H0.PLAIN,Ea),t0(-8.3,8.3,-8.3,8.3,o(Le),o(Le+.15),"NESWT"),f(H0.VENT,"#8E9499"),V([[-2.6,o(Vo+1.2),8.23],[-6.6,o(Vo+1.2),8.23],[-6.6,o(Vo+5),8.23],[-2.6,o(Vo+5),8.23]],[0,0,1]),f(H0.PLAIN,"#A7A9A8"),t0(2.4,5.6,-6.2,-3.4,o(Le+.15),o(Le+1.4),"NESWT"),f(H0.PLAIN,ka);for(let[i,k,R]of[[18,o(f1),!0],[22,o(_t+.8),!1],[26,o(f1),!0]]){let{as:_,at:l0,len:a0,es:m0,et:T0,ns:y0,nt:P0}=S0(i),N0=(Wt,kt)=>[_+m0*Wt+y0*kt,l0+T0*Wt+P0*kt],at=[];for(let Wt=0;Wt<=4;Wt++){let kt=Math.min(a0-.15,Math.max(.15,Wt*a0/4)),[po,Po]=N0(kt-.15,0),[vo,qo]=N0(kt+.15,0),[Ho,jo]=N0(kt-.15,.4),[No,Uo]=N0(kt+.15,.4);G(Ho,jo,No,Uo,o(Ao),k),G(po,Po,Ho,jo,o(Ao),k),G(No,Uo,vo,qo,o(Ao),k),G(vo,qo,po,Po,o(Tt)-.05,k),V([[po,k,Po],[vo,k,qo],[No,k,Uo],[Ho,k,jo]],[0,1,0]),at.push(N0(kt,.2))}if(!R)continue;let[gt,Bt]=N0(0,.2),[Zt,Gt]=N0(a0,.2),Mt=6.5,so=o(Fo+1.95);I0([gt,k-.2,Bt],[Zt,k-.2,Gt],.4,.4),I0([gt-y0*Mt,so,Bt-P0*Mt],[Zt-y0*Mt,so,Gt-P0*Mt],.25,.3);for(let[Wt,kt]of at)I0([Wt,k-.3,kt],[Wt-y0*Mt,so,kt-P0*Mt],.22,.3),t0(Wt-y0*Mt-.12,Wt-y0*Mt+.12,kt-P0*Mt-.12,kt-P0*Mt+.12,o(Fo),so,"NESW")}c0(-17.18,9.5,-1,0,5.6,o(2.88),o(3.56),0,ca),f(H0.PLAIN,ca),t0(17.15,18.15,10.6,16.4,o(-.65),o(.25),"NESTB"),c0(18.18,13.5,1,0,5.6,o(-.55),o(.15),0,ca),f(H0.BRICK,Ba,[0,.13,0,0]),G(st,dt,st,X0,w,o(ra)),G(lt,X0,lt,dt,w,o(ra)),G(st,X0,st+.6,X0,w,o(So)),G(lt-.6,X0,lt,X0,w,o(So)),G(st+.6,X0,st+.6,X0+2.5,w,o(So)),G(lt-.6,X0+2.5,lt-.6,X0,w,o(So));let U0=-33.85,p0=Math.min(-2,c(U0,X0+1)-t),pt=lt-st-1.2;f(H0.BASE,"#2E3A44",[1,.21,(U0-st-.6)/pt,-p0/8]),G(st+.6,X0+2.5,lt-.6,X0+2.5,w,o(So),0,pt),f(H0.PLAIN,"#EEEBE4"),U(st+.6,lt-.6,X0,X0+2.5,o(So),!1),c0(U0,X0+2.46,0,-1,6.2,o(p0+2.5),o(Math.min(So-.08,p0+3.25)),1,ze),f(H0.PLAIN,ze),G(st,X0,lt,X0,o(So),o(be)),G(st,X0,st+.7,X0,o(be),o(ge)),G(lt-.7,X0,lt,X0,o(be),o(ge)),G(st+.7,X0,lt-.7,X0,o(h1),o(d1)),G(st,X0,lt,X0,o(ge),o(ra)),U(st+.7,lt-.7,X0,X0+.25,o(be)),U(st+.7,lt-.7,X0,X0+.25,o(h1),!1),U(st+.7,lt-.7,X0,X0+.25,o(d1)),U(st+.7,lt-.7,X0,X0+.25,o(ge),!1),G(st+.7,X0,st+.7,X0+.25,o(be),o(ge)),G(lt-.7,X0+.25,lt-.7,X0,o(be),o(ge)),f(H0.PGN,"#3E4F5C",[0,.3,0,0]),G(st+.7,X0+.25,lt-.7,X0+.25,o(be),o(ge),0,lt-st-1.4);let ct=[];for(let i=0;i<13;i++){let k=Math.floor(i/2)*8.42+(i%2?4.02:0),R=lt-k,_=R-(i%2?4.4:4.02);if(f(H0.BRICK,Ba,[0,.4+i*.02,0,0]),i%2===0){G(R,dt,_,dt,w,o(15.1));continue}let l0=(i-1)/2,a0=_>-64.5?Math.min(0,Math.min(y(R,dt,.12),y(_,dt,.12),y((R+_)/2,dt,.12))-.03-t):0;G(R,dt,_,dt,w,o(a0)),G(R,dt,_,dt,o(7.1),o(7.9)),f(H0.PGS,"#5A6168",[l0===0?1:0,.13*l0+.05,0,0]),G(R-.3,dt,_+.3,dt,o(a0),o(7.1),0,3.8),G(R-.3,dt,_+.3,dt,o(7.9),o(15.1),0,3.8),f(H0.PLAIN,"#D8D9D8");for(let[m0,T0]of[[R-.3,R],[_,_+.3]])t0(m0,T0,dt,dt+.25,w,o(15.1),"ESW"),ct.push([m0,T0]);l0===0&&c0((R+_)/2,dt+.05,0,1,3.7,o(3.5),o(4.12),1,ze)}f(H0.PLAIN,ze),t0(st,lt,dt,dt+1.8,o(7.1),o(7.9),"ESWT"),f(H0.PLAIN,"#D2CEC5"),U(st,lt,dt,dt+1.8,o(7.1),!1),f(H0.PLAIN,"#A9AEB1"),I0([st+.1,o(8.95),dt+1.7],[lt-.1,o(8.95),dt+1.7],.06,.06);for(let i=st+.1;i<=lt-.05;i+=(lt-st-.2)/15)t0(i-.025,i+.025,dt+1.675,dt+1.725,o(7.9),o(8.92),"NESW");f(H0.PLAIN,ze),t0(st-.5,lt+.5,dt,dt+1.5,o(15.1),o(15.8),"ESW"),f(H0.PLAIN,"#EEEBE4"),U(st-.5,lt+.5,dt,dt+1.5,o(15.1),!1),f(H0.ROOF,"#DAD7CF",[0,.7,0,0]),U(st-.5,lt+.5,dt,dt+1.5,o(15.8)),X(Rt(st,lt,X0,dt),o(Ve),o(ra),[2],"#DAD7CF","#C9C2B6",ze),f(H0.BRICK,Ba,[0,.8,0,0]),t0(-70.3,-42.3,-26,-9,o(Ve)-.1,o(20.5),"NESW"),f(H0.ROOF,"#C9C6BE",[0,.55,0,0]),U(-70.3,-42.3,-26,-9,o(20.5)),f(H0.VENT,"#8E9499"),V([[-48.5,o(16.6),-8.97],[-64.1,o(16.6),-8.97],[-64.1,o(19.6),-8.97],[-48.5,o(19.6),-8.97]],[0,0,1]),V([[-64.1,o(16.6),-26.03],[-48.5,o(16.6),-26.03],[-48.5,o(19.6),-26.03],[-64.1,o(19.6),-26.03]],[0,0,-1]);let b=-30,N=-16.4,Q=-14.6,i0=-5.3,g0=3.5,z0=4,_0=6.3,O0=6.8,M0=13.1,Z0=13.6;f(H0.PLAIN,"#4A4E52"),t0(b,N,Q,i0,o(g0),o(z0),"NSB"),f(H0.CONC,"#7D8083"),U(b,N,Q,i0,o(z0)),f(H0.PLAIN,"#2C2F33");for(let i of[Q+.08,i0-.08]){I0([b,o(z0+1.1),i],[N,o(z0+1.1),i],.06,.06),I0([b,o(z0+.55),i],[N,o(z0+.55),i],.04,.04);for(let k=-29.6;k<=-17;k+=1.575)t0(k-.03,k+.03,i-.03,i+.03,o(z0),o(z0+1.07),"NESW");for(let k of[-29.55,-23.45,-17.35])t0(k-.12,k+.12,i-.12,i+.12,o(z0),o(_0),"NESW")}t0(b,N,Q,i0,o(_0),o(O0),"NSB"),U(b,N,Q,Q+.12,o(O0)),U(b,N,i0-.12,i0,o(O0)),t0(b,N,Q,i0,o(M0),o(Z0),"NS"),U(b,N,Q,Q+.12,o(M0),!1),U(b,N,i0-.12,i0,o(M0),!1),f(H0.ROOF,"#5B5F62",[0,.2,0,0]),U(b,N,Q,i0,o(Z0)),f(H0.BRIDGE,"#44566F",[0,.5,0,0]),G(b,Q+.12,N,Q+.12,o(O0),o(M0),0,N-b),G(N,i0-.12,b,i0-.12,o(O0),o(M0),0,N-b),f(H0.PAVE,"#C7C3BA"),r0(u1,t),f(H0.CONC,"#B8B3A9"),G(-29.75,-16,-17.15,-16,p,t);for(let i=-29.75;i<-19.66;i+=2.5){let k=Math.min(-19.65,i+2.5),R=y(k,-1.45,.12),_=y(i,-1.45,.12);n0(k,-1.45,i,-1.45,Math.min(R,t)-.1,Math.min(_,t)-.1,t,t)}let D0=Math.max(c(-28.5,-26.6),c(-25.7,-26.6),c(-22.5,-26.6))+.04,C0=(t-D0)/24,s0=[-16];for(let i=1;i<=23;i++)s0.push(s0[i-1]-(i===12?2.2:.36));f(H0.CONC,"#BDB8AE");for(let i=1;i<=23;i++){let k=t-i*C0;t0(-29.75,-21.6,s0[i],s0[i-1],D0-.6,k,"NT"),J(Rt(-29.75,-21.6,s0[i],s0[i-1]),k,D0-1.5,`step${i}`)}let b0=[-16,t],V0=[s0[11],t-11*C0],h=[s0[11],t-12*C0],M=[s0[12],t-12*C0],x=[s0[23],t-23*C0];f(H0.CONC,"#B8B3A9");for(let[i,k]of[[b0,V0],[h,M],[M,x]])n0(-21.35,k[0],-21.35,i[0],D0-1,D0-1,k[1]+.15,i[1]+.15),n0(-21.6,i[0],-21.6,k[0],D0-1,D0-1,i[1]+.15,k[1]+.15),V([[-21.6,i[1]+.15,i[0]],[-21.35,i[1]+.15,i[0]],[-21.35,k[1]+.15,k[0]],[-21.6,k[1]+.15,k[0]]],[0,1,0]);G(-21.6,x[0],-21.35,x[0],D0-1,x[1]+.15),f(H0.PLAIN,"#2E3236");for(let i of[-29.62,-25.7,-21.475]){for(let[R,_]of[[b0,V0],[h,M],[M,x]])I0([i,R[1]+.9,R[0]],[i,_[1]+.9,_[0]],.05,.05);if(i<-29)continue;let k=i>-22?.15:0;for(let[R,_]of[b0,[(b0[0]+V0[0])/2,(b0[1]+V0[1])/2],V0,M,[(M[0]+x[0])/2,(M[1]+x[1])/2],x])t0(i-.03,i+.03,R-.03,R+.03,_+k-.02,_+.88,"NESW")}I0([-21.35,t+1.05,-16.05],[-17.2,t+1.05,-16.05],.05,.05),I0([-21.35,t+.55,-16.05],[-17.2,t+.55,-16.05],.035,.035);for(let i=-21.3;i<=-17.2;i+=1.36)t0(i-.03,i+.03,-16.08,-16.02,t,t+1.03,"NESW");j(-20.2,-27.4,c(-20.2,-27.4)+.1),j(-18.3,-15.2,t),f(H0.BED,"#5E4A34",[.6,.7,0,0]),Z(-21.3,-17.4,-28.5,-16.2,.1),f(H0.CONC,"#8F8C86"),q(-21.3,-28.5,-17.4,-28.5,.1),f(H0.PAVE,"#C7C3BA");let a=-64.5+44.85/18*13,A=-64.5+44.85/18*3;Z(-64.5,-19.65,-1.45,26.5,.12),Z(-19.65,-17.15,5.15,17.15,.12),Z(-19.65,-17.15,17.15,26.5,.12),Z(-64.5,a,26.5,31,.12),Z(A,a,31,43,.12),f(H0.CONC,"#B9B5AC"),q(-64.5,26.5,-64.5,-1.45,.12),q(-64.5,31,-64.5,26.5,.12),q(A,31,-64.5,31,.12,3),q(A,43,A,31,.12),q(a,43,A,43,.12),q(a,26.5,a,43,.12),q(-19.65,26.5,a,26.5,.12,5),q(-17.15,26.5,-19.65,26.5,.12),q(-17.15,17.15,-17.15,26.5,.12);for(let[i,k,R,_,l0]of[[-19.4,-17.15,12.4,16.9,.7],[-21.9,-19.65,-1,4.6,.55]]){let a0=n(i,k,R,_,Math.max,(m0,T0)=>y(m0,T0,.12));f(H0.CONC,"#BAB5AB"),t0(i,k,R,_,a0-.6,a0+.4,"NSW"),f(H0.BED,"#5E4A34",[l0,.5,0,0]),U(i+.15,k,R+.15,_-.15,a0+.36),f(H0.CONC,"#BAB5AB"),U(i,k,R,R+.15,a0+.4),U(i,k,_-.15,_,a0+.4),U(i,i+.15,R+.15,_-.15,a0+.4),J(Rt(i,k,R,_),a0+.4,a0-1,`bed${R}`,!1)}let D=[[-26.8,8.2],[-29.4,11.4],[-25.9,14.2],[-31.3,15.6],[-28.1,18.6],[-33.9,9.6],[-36.2,13.1],[-24.4,21.4],[-38.6,17.2]];f(H0.CONC,"#A4A39E"),D.forEach(([i,k],R)=>{let _=y(i,k,.1);q0(i,k,.5,_-.2,_+.45,12,!0),x0.addCircle(C(i,k),u(i,k),.5,{top:_+.45,bottom:_-1,id:h0(`seat${R}`)},12)});let H=[[-21.6,24.8],[-36,24.8],[-50.5,24.8],[-63.2,24.8],[-41,2.4],[-59,2.4],[-22.6,.4]];for(let[i,k]of H){let R=y(i,k,.12);j(i,k,R),x0.addCircle(C(i,k),u(i,k),.13,{top:R+4.4,bottom:R-1,id:h0(`lamp${i}`),walkable:!1},8)}for(let[i,k]of[[-20.2,-27.4]])x0.addCircle(C(i,k),u(i,k),.13,{top:c(i,k)+4.4,bottom:c(i,k)-1,id:h0("lampstair"),walkable:!1},8);let s=17,d=29,m=i=>Math.max(c(i,s+.3),c(i,(s+d)/2),c(i,d-.3)),z=i=>Math.min(c(i,s+.3),c(i,(s+d)/2),c(i,d-.3)),L=[],K=Math.max(m(-64.5),m(-64.9))+.12,O=-64.5,$=0;for(let i=0;i<90&&O>-95;i++){let k=O-.42,R=Math.max(m(k),m(O))+.12,_=K-.15>=R?K-.15:Math.max(K,R);if($=_===K?$+1:0,O<-82&&$>3)break;L.length&&L[L.length-1][2]===_?L[L.length-1][0]=k:L.push([k,O,_]),K=_,O=k}for(let i=0;i<12&&K-c(O-.42,(s+d)/2)>.3;i++)L.push([O-.42,O,K-.15]),K-=.15,O-=.42;L.forEach(([i,k,R],_)=>{let l0=Math.min(z(i),z(k))-.6,a0=_+1<L.length?L[_+1][2]:l0;f(H0.CONC,"#C2BDB3"),t0(i,k,s,d,l0,R,"WT"),J(Rt(i,k,s,d),R,l0-1,`gstair${_}`),f(H0.CONC,"#B3AEA4"),t0(i,k,s-.3,s,l0,R+.5,"NST"),t0(i,k,d,d+.3,l0,R+.5,"NST"),G(i,s,i,s-.3,Math.max(a0+.5,l0),R+.5),G(i,d+.3,i,d,Math.max(a0+.5,l0),R+.5),f(H0.PLAIN,"#2E3236"),_+1<L.length&&I0([k,R+.9,23],[L[_+1][1],L[_+1][2]+.9,23],.05,.05),_%4===0&&t0(k-.03,k+.03,22.97,23.03,R,R+.9,"NESW")});let R0=L.length?L[L.length-1][0]:-64.5,w0=[-79,-75.4,-71.8,-68.2,-64.47];for(let i=0;i<4;i++){let k=w0[i],R=w0[i+1],_=n(k,R,-.9,16.67,Math.max)+.45,l0=n(k,R,-.9,16.67,Math.min)-.4;f(H0.CONC,"#BAB5AB"),t0(k,R,-.9,16.67,l0,_,i===3?"NESW":"NSW"),f(H0.BED,"#5E4A34",[.8,.45+i*.07,0,0]),U(k,R,-.9,16.67,_),f(H0.BED,"#3F5A2E",[1,.6+i*.05,0,0]),t0(k+.5,R-.5,-.4,16.17,_,_+.9,"NESWT"),J(Rt(k,R,-.9,16.67),_,l0-1,`terrace${i}`)}let K0=-46;f(H0.BED,"#4A4D52",[0,.3,0,0]),Z(st+.6,lt-.6,K0,X0-1.6,.1),f(H0.CONC,"#C4C0B7"),Z(st+.6,lt-.6,X0-1.6,X0+2.5,.12),f(H0.CONC,"#8F8C86"),q(st+.6,X0,st+.6,K0,.12),q(st+.6,K0,lt-.6,K0,.1),q(lt-.6,K0,lt-.6,X0,.12);let J0=new g.BufferGeometry;J0.setAttribute("position",new g.Float32BufferAttribute(P.p,3)),J0.setAttribute("normal",new g.Float32BufferAttribute(P.n,3)),J0.setAttribute("color",new g.BufferAttribute(new Uint8Array(P.c),3,!0)),J0.setAttribute("aW",new g.Float32BufferAttribute(P.a,4)),J0.setAttribute("aP",new g.BufferAttribute(new Uint8Array(P.q),4,!0)),J0.setIndex(P.nv>65535?new g.Uint32BufferAttribute(P.i,1):new g.Uint16BufferAttribute(P.i,1)),J0.computeBoundingSphere();let bt=new g.Mesh(J0,Nn(g,r));bt.matrixAutoUpdate=!1,bt.name="crosland_pg:body",v.castShadow(bt);let tt=new g.Group;return tt.name="landmark:crosland_pg",tt.add(bt),J(Fe,o(Fo),p-2,"crosland"),J(c1,o(Vo),o(Fo)-.2,"crosland-cross"),J(Rt(-8.2,8.2,-8.2,8.2),o(Le),o(Vo)-.2,"crosland-penthouse"),J(Rt(st,lt,X0+2.5,dt),o(Ve),w-2,"pg"),J(Rt(st,st+.6,X0,X0+2.5),o(So),w-2,"pg-pier-w"),J(Rt(lt-.6,lt,X0,X0+2.5),o(So),w-2,"pg-pier-e"),J(Rt(st,lt,X0,X0+2.5),o(Ve),o(So),"pg-frame"),J(Rt(st,lt,dt,dt+1.8),o(7.9),o(7.1),"pg-canopy"),J(Rt(st-.5,lt+.5,dt,dt+1.5),o(15.8),o(15.1),"pg-slab"),J(Rt(-70.3,-42.3,-26,-9),o(20.5),o(Ve)-.2,"pg-penthouse"),ct.forEach(([i,k],R)=>J(Rt(i,k,dt,dt+.25),o(15.1),w-1,`pg-fin${R}`,!1)),J(Rt(-29.75,-17.15,Q,i0),o(Z0),o(g0),"bridge"),J(u1,t,t-3,"passage"),J(Rt(-21.6,-21.35,s0[23],-16),t+1,D0-1.5,"stair-cheek",!1),J(Rt(-21.35,-17.15,-16.1,-15.95),t+1.05,t-.3,"passage-rail",!1),v.treeless.push(e(Fn),e(Rt(-64.5,a,26.5,31)),e(Rt(A,a,31,43)),e(Rt(-29.75,-17.15,-28.5,-16)),e(Rt(R0-1,-64.5,s-.6,d+.6)),e(Rt(-79,-64.47,-.9,16.67)),e(Rt(st+.6,lt-.6,K0,X0))),tt}function zn(v){let g=document.createElement("canvas");g.width=1024,g.height=256;let r=g.getContext("2d");r.fillStyle="#fff",r.textBaseline="middle";let C=c=>`600 ${c}px "Helvetica Neue", Helvetica, Arial, sans-serif`;["CROSLAND TOWER","PRICE GILBERT LIBRARY"].forEach((c,e)=>{let t=p=>{r.font=C(p);let w=0;for(let P of c)w+=r.measureText(P).width;return w+.2*p*(c.length-1)},o=Math.min(74,96e3/t(100)),y=512-t(o)/2;r.font=C(o);for(let p of c)r.fillText(p,y,e*128+66),y+=r.measureText(p).width+.2*o});let u=new v.CanvasTexture(g);return u.anisotropy=4,u}function Nn(v,g){let r=C=>({value:g.linV(C)});return g.litMaterial({vertexColors:!0,uniforms:{uSign:{value:zn(v)},uMortar:r("#CFC9BE"),uWhite:r(ka),uLGlass:r("#2E3A44"),uCurG:r("#3E4F5C"),uSpand:r("#2F3B47"),uMull:r("#3A3F44"),uGreen:r("#29434A"),uPGSG:r("#5A6168"),uBrG:r("#44566F"),uBrF:r("#2A2C2E"),uBand:r("#9C5B45"),uInk:r("#2B2D2F"),uLeaf:r("#3F5A2E"),uWood:r("#8A6440"),uSlit:r("#4F5B57")},vertexPars:`
attribute vec4 aW; attribute vec4 aP;
varying vec4 vW; varying vec4 vP;`,vertexMain:`
vColor = pow(vColor, vec3(2.2));
vW = aW; vP = aP;`,fragmentPars:`
varying vec4 vW; varying vec4 vP;
uniform sampler2D uSign;
uniform vec3 uMortar, uWhite, uLGlass, uCurG, uSpand, uMull, uGreen, uPGSG, uBrG, uBrF, uBand, uInk, uLeaf, uWood, uSlit;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
vec3 skyRefl(vec3 R, vec3 nn) {
  vec3 rf = reflect(R, nn);
  return mix(uHorizon, uSkyMid, clamp(rf.y * 1.6 + 0.15, 0.0, 1.0));
}`,fragmentMain:`
int kind = int(vW.w + 0.5);
float u = vW.x, v = vW.y, L = max(vW.z, 0.05);
float au = max(fwidth(u), 1e-4), av = max(fwidth(v), 1e-4);
vec3 n0 = n;
vec3 R = normalize(vWorld - uCamPos);
float rN = max(-dot(R, n0), 0.04);
float fres = 0.18 + 0.6 * pow(1.0 - rN, 4.0);
vec3 refl = skyRefl(R, n0);
vec3 wc = vec3(1.0, 0.89, 0.74);                 // interior light, neutral warm (about 4000 K)
float glow = 0.0;
float seed = floor(vP.y * 255.0 + 0.5);

if (kind == 1) {
  // ---- brick: modular courses in running bond, per-brick tone, fading to the average far away
  vec3 c = vColor * (0.9 + 0.16 * fbm3(vec2(u * 0.35 + seed * 7.0, v * 0.22)));
  float cy = v / 0.0677, row = floor(cy);
  float cx = u / 0.2032 + 0.5 * mod(row, 2.0);
  vec3 bc = c * (0.84 + 0.3 * hash2(vec2(floor(cx), row + seed * 13.0)));
  float mort = max(thin(abs(fract(cy + 0.5) - 0.5) * 0.0677, 0.006, av), thin(abs(fract(cx + 0.5) - 0.5) * 0.2032, 0.006, au));
  bc = mix(bc, uMortar, mort * 0.8);
  c = mix(mix(c, uMortar, 0.1), bc, smoothstep(0.6, 2.0, 0.0677 / av));
  if (vP.x > 0.5) {
    // arm faces: a full-height slit window with grey-green spandrels, and recessed slots under the parapet
    float top = vP.w * 40.0, uc = vP.z * L;
    float slit = inside(u, uc - 0.5, uc + 0.5, au) * inside(v, -3.9, 25.0, av);
    float fl = floor(v / 4.2), fy = v - fl * 4.2;
    float spd = clamp(inside(fy, -0.1, 0.9, av) + inside(fy, 3.7, 4.3, av), 0.0, 1.0);
    vec3 g = mix(uCurG * 0.75, refl * 0.6, fres * 0.6);
    g = mix(g, uSlit * 0.8, spd);
    g = mix(g, uMull, thin(abs(abs(u - uc) - 0.47), 0.04, au));
    c = mix(c, g, slit);
    glow += slit * (1.0 - spd) * step(hash2b(vec2(fl, seed)), 0.8) * 0.8;
    float pp = L / 15.0, fu = u - floor(u / pp) * pp;
    float slot = inside(fu, 0.5 * pp - 0.15, 0.5 * pp + 0.15, au) * inside(v, top - 3.4, top - 1.2, av);
    c = mix(c, c * mix(0.42, 0.26, inside(v, top - 1.5, top - 1.2, av)), slot);
  }
  albedo = c;
} else if (kind == 2) {
  // ---- white louvre screen: horizontal blades over dark glass; more blade and more underside when seen from below
  float tanA = R.y / rN;
  float bf = clamp(0.45 + 0.42 * abs(tanA), 0.45, 0.86);
  float P = 0.36, fy = fract(v / P);
  float blade = inside(fy, 1.0 - bf, 1.0, av / P);
  float und = tanA > 0.0 ? 1.0 - smoothstep(0.0, 0.55, (fy - (1.0 - bf)) / bf) : 0.0;
  vec3 bc = uWhite * (1.0 - 0.24 * und);
  float fl = floor(v / 4.2), fv = v - fl * 4.2;
  vec3 gl = mix(uLGlass, refl * 0.5, fres * 0.4);
  gl = mix(gl, gl * 1.7 + 0.02, smoothstep(3.4, 4.0, fv) * 0.5);
  vec3 c = mix(gl, bc, blade);
  float rail = inside(fv, 0.0, 0.14, av);
  c = mix(c, uWhite * 0.95, rail);
  float fine = smoothstep(1.0, 3.0, P / av);
  albedo = mix(mix(gl, uWhite * (tanA > 0.0 ? 0.86 : 1.0), bf), c, fine);
  float lit = step(hash2b(vec2(floor(u / 2.575) + seed * 5.0, fl + 3.0)), 0.95);
  float vis = mix(0.21, inside(fv, 3.05, 3.95, av), fine);
  glow = (1.0 - rail) * (lit * mix(0.2, (1.0 - blade) * 0.3 + blade * 0.08, fine) + 0.7 * vis * step(hash2b(vec2(floor(u / 2.575) + seed, fl + 8.0)), 0.95));
} else if (kind == 3) {
  // ---- curtain wall: 1.5 m mullions, dark spandrel at every floor, lit ceilings and linear fixtures at night
  float nb = max(1.0, floor(L / 1.47 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float fl = floor(v / 4.2), fv = v - fl * 4.2;
  float spd = inside(fv, -0.2, 0.75, av);
  float hv = hash2(vec2(ci + seed * 3.0, fl));
  vec3 inner = mix(vec3(0.05, 0.055, 0.06), vec3(0.22, 0.21, 0.19), smoothstep(3.0, 3.9, fv));
  vec3 gl = mix(uCurG * (0.85 + 0.25 * hv), inner, 0.35);
  gl = mix(gl, refl * 0.7, fres * 0.6);
  vec3 c = mix(gl, mix(uSpand, refl * 0.5, fres * 0.3), spd);
  float mul = max(thin(min(fu, pw - fu), 0.04, au), thin(abs(fv - 0.75), 0.03, av));
  c = mix(c, uMull, mul);
  float fine = smoothstep(1.0, 3.0, min(pw / au, 0.95 / av));
  albedo = mix(mix(mix(uCurG * 0.92, refl * 0.7, fres * 0.6), uSpand, 0.22), c, fine);
  float lit = step(hash2b(vec2(floor(ci / 4.0) + seed * 7.0, fl + 1.0)), 0.94);
  float fx = thin(abs(fv - 3.85), 0.05, av);
  float cl = smoothstep(2.6, 3.7, fv);   // the lit ceiling band at the top of each floor
  glow = mix(0.3, lit * (1.0 - spd) * (1.0 - mul) * (0.15 + 0.7 * cl) * (0.8 + 0.3 * hv) + fx * lit * 1.2, fine);
} else if (kind == 4) {
  // ---- dark green glass (south arm returns and joints)
  float nb = max(1.0, floor(L / 1.5 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float fl = floor(v / 4.2), fv = v - fl * 4.2;
  vec3 c = uGreen * (0.85 + 0.3 * hash2(vec2(ci + seed * 3.0, fl + 9.0)));
  c = mix(c, refl * 0.6, fres * 0.55);
  float mul = max(thin(min(fu, pw - fu), 0.035, au), thin(min(fv, 4.2 - fv), 0.05, av));
  float sl = inside(fv, 0.0, 0.6, av);
  c = mix(mix(c, c * 0.6, sl), uMull * 0.8, mul);
  float fine = smoothstep(1.0, 3.0, min(pw / au, 4.2 / av));
  albedo = mix(mix(uGreen, refl * 0.6, fres * 0.55), c, fine);
  float lit = step(hash2b(vec2(ci + seed * 7.0, fl + 5.0)), 0.25);
  glow = mix(0.16, lit * (1.0 - mul) * (1.0 - sl) * (0.1 + 0.5 * smoothstep(2.6, 3.7, fv)), fine);   // lit ceiling band
} else if (kind == 5) {
  // ---- joints: grey metal panels, a thin glass strip in the wider slots
  vec3 c = vColor * (0.92 + 0.12 * vnoise(vec2(u * 2.0, v * 0.5)));
  c *= 1.0 - 0.3 * lines(v, 1.4, 0.012, av);
  float strip = vP.x > 0.5 ? inside(u, 0.5 * L - 0.2, 0.5 * L + 0.2, au) : 0.0;
  c = mix(c, mix(vec3(0.05, 0.06, 0.07), refl * 0.5, fres * 0.5), strip);
  albedo = c;
  glow = strip * 0.5 * step(hash2b(vec2(floor(v / 4.2), seed)), 0.7);
} else if (kind == 6) {
  // ---- ground-storey glazing: 1.6 m mullions, transoms, lit ceilings, entrance doors; x = Price Gilbert (amber)
  float pg = vP.x;
  float nb = max(1.0, floor(L / 1.6 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float fl = floor(v / 4.2), fv = v - fl * 4.2;
  vec3 inner = mix(vec3(0.04, 0.042, 0.045), mix(vec3(0.24, 0.22, 0.2), uWood * 0.6, pg), smoothstep(3.2, 3.9, fv));
  vec3 c = mix(vColor * 0.8, inner, 0.5);
  c = mix(c, refl * 0.6, fres * 0.55);
  float mul = max(thin(min(fu, pw - fu), 0.045, au), max(thin(abs(fv - 2.8), 0.04, av), thin(min(fv, 4.2 - fv), 0.07, av)));
  float dc = vP.z * L, dfl = -vP.w * 8.0;
  float door = vP.z > 0.0 ? inside(u, dc - 1.8, dc + 1.8, au) * inside(v, dfl, dfl + 2.4, av) : 0.0;
  float dl = door * max(lines(u - dc, 0.9, 0.03, au), thin(abs(v - dfl - 1.05), 0.025, av));
  mul = max(mul * (1.0 - door), max(dl, door * thin(abs(v - dfl - 2.4), 0.05, av)));
  c = mix(c, uMull * 0.7, mul);
  float fine = smoothstep(1.0, 3.0, pw / au);
  albedo = mix(mix(vColor * 0.75, refl * 0.6, fres * 0.55), c, fine);
  wc = mix(wc, vec3(1.0, 0.68, 0.36), pg);
  glow = mix(0.62, (1.0 - mul) * (0.52 + 0.25 * hash2(vec2(ci, fl + seed))) + 0.35 * smoothstep(3.2, 3.9, fv), fine);
} else if (kind == 7) {
  // ---- Price Gilbert north glass: 2.1 m panes in pairs, two tiers, mezzanine at 42 %, wood ceilings, amber at night
  float nb = max(1.0, floor(L / 2.1 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float tier = step(7.45, v);
  float t0 = mix(0.4, 7.75, tier), t1 = mix(7.15, 14.85, tier), th = t1 - t0;
  float fv = (v - t0) / th;
  float mez = inside(fv, 0.4, 0.46, av / th);
  float ceil1 = smoothstep(0.28, 0.4, fv) * (1.0 - step(0.4, fv));
  float ceil2 = smoothstep(0.84, 0.98, fv);
  vec3 inner = mix(vec3(0.12, 0.11, 0.1), uWood * 0.7, max(ceil1, ceil2));
  inner *= 0.85 + 0.3 * hash2(vec2(floor(ci / 2.0) + 21.0, tier * 2.0 + step(0.43, fv)));
  vec3 c = mix(uCurG * 0.8, inner, 0.62);
  c = mix(c, refl * 0.65, fres * 0.55);
  c = mix(c, vec3(0.07, 0.07, 0.075), mez);
  float mi = fu < 0.5 * pw ? ci : ci + 1.0;
  float mul = max(thin(min(fu, pw - fu), mod(mi, 2.0) < 0.5 ? 0.08 : 0.035, au), thin(abs(v - mix(t0, t1, 0.43)), 0.04, av));
  c = mix(c, uMull, mul);
  float fine = smoothstep(1.0, 3.0, pw / au);
  albedo = mix(mix(mix(uCurG * 0.8, vec3(0.15, 0.13, 0.11), 0.6), refl * 0.65, fres * 0.55), c, fine);
  wc = vec3(1.0, 0.76, 0.48);
  float lit = step(hash2b(vec2(floor(ci / 2.0) + 3.0, tier + 2.0 * step(0.43, fv))), 0.95);
  glow = mix(0.35, lit * (1.0 - mul) * (1.0 - mez) * (0.12 + 0.85 * max(ceil1, ceil2)), fine);
} else if (kind == 8) {
  // ---- Price Gilbert south windows: two panes, transoms, a lit interior; doors in the entrance bay (x)
  float pw = 0.5 * L, ci = step(pw, u), fu = u - ci * pw;
  float upper = step(7.5, v);
  float fv = v - mix(0.0, 7.9, upper), wh = mix(7.1, 7.2, upper);
  vec3 inner = mix(vec3(0.15, 0.14, 0.12), uWood * 0.55, smoothstep(wh - 1.1, wh - 0.3, fv));
  inner *= 0.8 + 0.4 * hash2(vec2(ci + seed * 5.0, floor(fv / 2.3) + upper * 7.0));
  vec3 c = mix(uPGSG, inner, 0.55);
  c = mix(c, refl * 0.75, 0.2 + fres * 0.5);
  float tr = upper > 0.5 ? max(thin(abs(fv - 2.0), 0.04, av), thin(abs(fv - 4.4), 0.05, av))
           : max(thin(abs(fv - (vP.x > 0.5 ? 2.6 : 3.9)), 0.045, av), max(thin(abs(fv - 6.3), 0.04, av), vP.x > 0.5 ? thin(abs(fv - 3.42), 0.04, av) : 0.0));
  float mul = max(thin(min(fu, pw - fu), 0.05, au), tr);
  float door = vP.x > 0.5 ? (1.0 - upper) * step(fv, 2.6) : 0.0;
  float dl = door * max(lines(u, 0.95, 0.03, au), thin(abs(fv - 1.05), 0.025, av));
  c = mix(c, uMull, max(mul, dl));
  float fine = smoothstep(1.0, 3.0, pw / au);
  albedo = mix(mix(mix(uPGSG, vec3(0.13, 0.12, 0.1), 0.5), refl * 0.6, fres * 0.5), c, fine);
  wc = vec3(1.0, 0.68, 0.36);
  glow = (1.0 - mul) * step(hash2b(vec2(seed, upper + 4.0)), 0.85) * 0.75;
} else if (kind == 9) {
  // ---- bridge glass: 1.25 m mullions, the floor band between the storeys, vertical LED lines at night
  float nb = max(1.0, floor(L / 1.25 + 0.5)), pw = L / nb;
  float ci = floor(u / pw), fu = u - ci * pw;
  float band = inside(v, 9.95, 10.15, av);
  // Glazed on both sides: the sky shows through, darker toward the floor slabs.
  float slab = smoothstep(9.3, 9.9, v) * (1.0 - step(9.95, v)) + smoothstep(12.45, 13.05, v);
  vec3 thru = mix(uBrG, uHorizon * 0.9, 0.5);
  vec3 c = mix(thru, vec3(0.06, 0.06, 0.065), 0.22 + 0.45 * slab);
  c = mix(c, refl * 0.7, fres * 0.5);
  float mul = max(thin(min(fu, pw - fu), 0.05, au), max(thin(abs(v - 8.9), 0.03, av), thin(abs(v - 12.1), 0.03, av)));
  c = mix(c, uBrF, max(mul, band));
  float led = lines(u - 0.5 * pw, 2.0 * pw, 0.03, au) * (1.0 - band);
  float fine = smoothstep(1.0, 3.0, pw / au);
  albedo = mix(mix(mix(thru, vec3(0.06, 0.06, 0.065), 0.35), refl * 0.7, fres * 0.5), c, fine);
  wc = vec3(1.0, 0.9, 0.74);
  float cb = inside(v, 8.6, 9.3, av) + inside(v, 11.8, 12.45, av);   // lit ceilings of the two storeys
  glow = mix(0.4, (1.0 - mul) * (1.0 - band) * (0.2 + 0.7 * cb) + led * 1.5, fine);
} else if (kind == 10) {
  // ---- plaza paving: 1.8 m concrete panels, brick bands on a 12 m grid (u, v = local s, t)
  float aa = max(au, av);
  vec3 c = vColor * (0.9 + 0.12 * hash2(floor(vec2(u, v) / 1.8) + 40.0)) * (0.88 + 0.16 * fbm3(vec2(u, v) * 0.15));
  c *= 1.0 - 0.35 * max(lines(u, 1.8, 0.008, au), lines(v, 1.8, 0.008, av));
  vec2 bq = abs(fract((vec2(u, v) - vec2(-23.0, 2.0)) / 12.0 + 0.5) - 0.5) * 12.0;
  float bS = inside(bq.x, -1.0, 0.275, au), bT = inside(bq.y, -1.0, 0.275, av);
  vec2 bp = bS > bT ? vec2(v, u) : vec2(u, v);
  float br = floor(bp.y / 0.1), bx = bp.x / 0.2 + 0.5 * mod(br, 2.0);
  vec3 bc = uBand * (0.85 + 0.3 * hash2(vec2(floor(bx), br) + 77.0));
  bc = mix(bc, uMortar * 0.8, 0.7 * max(lines(bp.x, 0.2, 0.006, aa), lines(bp.y, 0.1, 0.006, aa)));
  bc = mix(uBand * 0.95, bc, smoothstep(0.5, 1.5, 0.1 / aa));
  albedo = mix(c, bc, max(bS, bT));
} else if (kind == 11) {
  // ---- concrete and granite
  albedo = vColor * (0.88 + 0.16 * fbm3(vWorld.xz * 0.6 + vWorld.y * 0.8));
} else if (kind == 12) {
  // ---- sign panel: lettering from the canvas strip (row in vW.z)
  vec2 st = vec2(u, (1.0 - vW.z) * 0.5 + v * 0.5);
  float a = textureLod(uSign, st, log2(max(max(au, av * 0.125) * float(textureSize(uSign, 0).x), 1.0))).a;
  albedo = mix(vColor * (0.95 + 0.05 * vnoise(vWorld.xz * 3.0)), uInk, smoothstep(0.25, 0.75, a));
} else if (kind == 13) {
  // ---- roof membrane with seams and stains
  vec2 p = vWorld.xz;
  albedo = vColor * (0.86 + 0.2 * fbm3(p * 0.09 + seed)) * (1.0 - 0.08 * lines(p.x, 3.0, 0.03, max(fwidth(p.x), 1e-4)));
} else if (kind == 14) {
  // ---- gravel (x = 0) or mulch with shrubs (x = shrub cover)
  vec2 p = vWorld.xz;
  vec3 c = vColor * (0.8 + 0.35 * hash2(floor(p * 6.0))) * (0.85 + 0.25 * fbm3(p * 0.8));
  float sh = vP.x > 0.0 ? smoothstep(0.5, 0.56, fbm3(p * 0.9 + 11.0) + 0.3 * vP.x - 0.12) : 0.0;
  albedo = mix(c, uLeaf * (0.7 + 0.5 * vnoise(p * 4.0)) * (0.8 + 0.3 * fbm3(p * 2.0)), sh);
  shadeK *= mix(1.0, 0.85, sh);
} else if (kind == 15) {
  // ---- grey louvre vent
  albedo = vColor * (0.95 - 0.35 * lines(v, 0.12, 0.02, av));
} else {
  // ---- painted metal, stone and concrete; x lights it (lanterns)
  albedo = vColor * (0.94 + 0.1 * vnoise(vWorld.xz * 0.7 + vWorld.y * 0.5));
  emissive += vec3(1.0, 0.74, 0.42) * vP.x * 1.6 * uNight;
}
emissive += wc * glow * uNight;
`})}var g1={};Qo(g1,{build:()=>Wn,meta:()=>Dn});var Dn={key:"campanile",name:"Kessler Campanile",osmIds:[],anchor:[-78.9,39.3],facts:["24.4 m (80 ft) stainless steel tower built for the 1996 Olympics","Artist Richard Hill; donor Richard C. Kessler","Fountain, plaza and amphitheatre rebuilt in 2022",'Nicknamed "The Shaft"']},no={WATER:0,GRANITE:1,BRUSHED:2,SHAFT:3,MIRROR:4,CONC:5,STONE:6,STEEL:7,LAMP:8,MULCH:9},In=`
varying vec4 vA;
varying vec4 vB;
uniform vec3 uP0, uP1, uP2, uWater;
uniform vec4 uChord;   // xy = point on the flat side, zw = its outward normal
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
vec3 skyR(vec3 V, vec3 nn) { vec3 r = reflect(V, nn); return mix(horizonColor(r), uSkyMid, smoothstep(0.05, 0.6, r.y)) * smoothstep(-0.3, 0.05, r.y) + vec3(0.03) * (1.0 - smoothstep(-0.3, 0.05, r.y)); }
`,Rn=`
int kind = int(vA.x + 0.5);
float y = vWorld.y;
vec2 wp = vWorld.xz;
float ay = max(fwidth(y), 1e-4), axz = max(max(fwidth(wp.x), fwidth(wp.y)), 1e-4);
vec3 V = normalize(vWorld - uCamPos);
if (kind == 0) {                                   // zero-entry basin: blue-grey "pixel" pavers under shallow water
  vec2 pc = floor(wp / 0.6);
  float h = hash2(pc + 71.0);
  vec3 pav = h < 0.33 ? uP0 : h < 0.7 ? uP1 : uP2;
  pav *= 1.0 - 0.12 * max(lines(wp.x, 0.6, 0.012, axz), lines(wp.y, 0.6, 0.012, axz));
  float depth = smoothstep(0.0, 7.0, -dot(wp - uChord.xy, uChord.zw));   // 0 at the flat (walk) side
  vec2 q = wp * 1.1 + vec2(uTime * 0.31, uTime * 0.17);
  float n0 = vnoise(q), nx = vnoise(q + vec2(0.2, 0.0)), nz = vnoise(q + vec2(0.0, 0.2));
  float n1 = vnoise(q * 2.3 - vec2(uTime * 0.4, 0.0));
  vec3 wn = normalize(vec3((n0 - nx) * 0.5 + (n1 - 0.5) * 0.08, 1.0, (n0 - nz) * 0.5));
  float fr = 0.06 + 0.9 * pow(1.0 - max(dot(-V, wn), 0.0), 4.0);
  vec3 under = mix(pav, pav * uWater * 1.25, 0.4 + 0.4 * depth) * (0.95 - 0.2 * depth);
  albedo = mix(under, skyR(V, wn), min(fr, 0.85) * (0.35 + 0.65 * depth));
  emissive += uSunColor * pow(max(dot(reflect(V, wn), uSunDir), 0.0), 300.0) * 1.5 * (1.0 - uNight) * (0.3 + 0.7 * depth);
  emissive += mix(vec3(0.85, 0.3, 0.65), vec3(0.8, 0.85, 0.95), smoothstep(0.35, 0.65, vnoise(wp * 0.12 + vec2(uTime * 0.03, 0.0)))) * 0.09 * uNight * (0.4 + 0.6 * depth);
} else if (kind == 1) {                            // polished dark mauve-brown granite slabs (base): mottled, mirror sheen
  albedo = vColor * (0.85 + 0.3 * vnoise(wp * 3.0 + y * 4.0));
  albedo = mix(albedo, skyR(V, n), 0.12 + 0.25 * pow(1.0 - abs(dot(V, n)), 3.0));
  float sl = fract((y - vA.z) / 0.2);   // each slab: bright polished lip on top, shadow line under it
  albedo = mix(albedo, vColor * 1.5, max(step(0.7, n.y) * 0.4, thin(abs(sl - 0.97) * 0.2, 0.008, ay) * step(n.y, 0.5)));
  albedo *= 1.0 - 0.45 * thin(abs(sl - 0.03) * 0.2, 0.01, ay) * step(n.y, 0.5);
} else if (kind == 2) {                            // brushed stainless collar with a row of fasteners
  albedo = vColor * (0.9 + 0.12 * vnoise(vec2((wp.x + wp.y) * 40.0, y * 0.5)));
  float r = length(fract(vec2((wp.x + wp.y) * 2.5, (y - vA.z) * 2.5)) - 0.5);
  albedo *= 1.0 - 0.35 * (1.0 - smoothstep(0.08, 0.14, r)) * step(abs(n.y), 0.5);
  albedo = mix(albedo, skyR(V, n), 0.15);
} else if (kind == 3) {                            // louvred shaft: thin plates, dark gaps, bright plate lips
  float s = fract((y - vA.z) / 0.073);
  float plate = smoothstep(0.28, 0.28 + ay / 0.073 + 0.02, s);
  vec3 c = mix(vec3(0.024, 0.025, 0.027), vec3(0.068, 0.07, 0.073), plate);
  c = mix(c, vec3(0.26, 0.25, 0.23), thin(abs(s - 0.92) * 0.073, 0.005, ay));
  albedo = mix(vec3(0.05), c, smoothstep(1.2, 3.0, 0.073 / ay));
  albedo = mix(albedo, skyR(V, n), 0.04 + 0.12 * pow(1.0 - abs(dot(V, n)), 3.0));
  emissive += vec3(0.7, 0.78, 0.9) * 0.18 * uNight * (1.0 - smoothstep(vA.z + 1.0, vA.z + 12.0, y));
} else if (kind == 4) {                            // mirror-polished crown: reflects the sky, flashes in the sun
  albedo = mix(vColor * 0.3, skyR(V, n), 0.85);
  emissive += uSunColor * pow(max(dot(reflect(V, n), uSunDir), 0.0), 60.0) * 0.8 * (1.0 - uNight);
} else if (kind == 5) {                            // light concrete walk ring: saw-cut joints
  albedo = vColor * (0.92 + 0.12 * vnoise(wp * 0.8));
  vec2 d = wp - vB.xy;
  albedo *= 1.0 - 0.15 * lines(atan(d.y, d.x) * vB.z, 1.6, 0.012, max(fwidth(atan(d.y, d.x) * vB.z), 1e-4));
} else if (kind == 6) {                            // light granite: curb, seat steps, low walls
  albedo = vColor * (0.9 + 0.14 * vnoise(wp * 2.0 + y * 3.0)) * mix(0.8, 1.0, step(0.5, n.y));
  albedo *= 1.0 - 0.18 * lines(vA.y, 1.8, 0.012, max(fwidth(vA.y), 1e-4));
} else if (kind == 7) {                            // steel
  albedo = vColor;
} else if (kind == 9) {                            // mulch beds, berm lawn
  albedo = vColor * (0.8 + 0.4 * vnoise(wp * 7.0));
} else {                                           // lantern glass
  albedo = vColor * 0.5;
  emissive += vec3(1.0, 0.7, 0.38) * 0.8 * uNight;
}
`,Tn=`
float pulse = 0.8 + 0.2 * sin(uTime * 2.3 + aA.w) + 0.05 * sin(uTime * 7.1 + aA.w * 3.0);
transformed.y = aA.z + (transformed.y - aA.z) * pulse;
vA = aA;
`,Gn=`
float t = vA.y;
float st = vnoise(vec2((vWorld.x + vWorld.z) * 9.0, vWorld.y * 2.2 - uTime * 7.0));
albedo = vec3(0.86, 0.9, 0.94);
alpha = (0.25 + 0.45 * st) * (1.0 - smoothstep(0.7, 1.0, t)) * smoothstep(0.0, 0.08, t) * (0.8 + 0.2 * abs(n.y));
emissive += mix(vec3(0.95, 0.35, 0.75), vec3(0.85, 0.9, 1.0), step(3.0, mod(vA.w, 6.0))) * 0.5 * uNight * (0.5 + st);
alpha = min(1.0, alpha + 0.25 * uNight);
`;async function Wn(v){let{THREE:g,look:r}=v,C=v.heightAt,u=Ae(v),c=v.collide,e=h=>new Float32Array(h.flat()),n="campanile:",t=-71.9,o=35,y=13.3,p=[.8647,-.5023],w=7.64,P=Math.atan2(p[1],p[0]),F=Math.acos(w/y),l=P+F,B=P+2*Math.PI-F,f=(h,M)=>[t+h*Math.cos(M),o+h*Math.sin(M)],S=28,I=h=>l+(B-l)*h/S,V=(h,M=0)=>C(h[0],h[1])+M,n0=[];for(let h=0;h<=S;h++)n0.push(f(y,I(h)));u.S(no.WATER,"#939CA6"),u.drape(n0,.065);let G=(h,M,x,a,A,D,H,s,d,m)=>{u.S(s,d);for(let z=0;z<A;z++){let L=x+(a-x)*z/A,K=x+(a-x)*(z+1)/A,O=[f(h,L),f(M,L),f(M,K),f(h,K)],$=O.map((tt,i)=>D(tt,i<2?L:K,i===0||i===3?h:M)),R0=h*L,w0=h*K;u.face(O.map((tt,i)=>[tt[0],$[i],tt[1]]),[0,1,0],[R0,R0,w0,w0]);let K0=[Math.cos(L),0,Math.sin(L)],J0=[Math.cos(K),0,Math.sin(K)],bt=[Math.cos((L+K)/2),0,Math.sin((L+K)/2)];u.face([[O[0][0],H(O[0]),O[0][1]],[O[3][0],H(O[3]),O[3][1]],[O[3][0],$[3],O[3][1]],[O[0][0],$[0],O[0][1]]],bt.map(tt=>-tt),[R0,w0,w0,R0]),u.face([[O[1][0],H(O[1]),O[1][1]],[O[2][0],H(O[2]),O[2][1]],[O[2][0],$[2],O[2][1]],[O[1][0],$[1],O[1][1]]],bt,[R0,w0,w0,R0]),z===0&&u.face([[O[0][0],H(O[0]),O[0][1]],[O[1][0],H(O[1]),O[1][1]],[O[1][0],$[1],O[1][1]],[O[0][0],$[0],O[0][1]]],[K0[2],0,-K0[0]]),z===A-1&&u.face([[O[3][0],H(O[3]),O[3][1]],[O[2][0],H(O[2]),O[2][1]],[O[2][0],$[2],O[2][1]],[O[3][0],$[3],O[3][1]]],[-J0[2],0,J0[0]]),m&&c.addPolygon(e(O),{top:Math.max(...$),bottom:Math.min(...$)-1.5,id:n+m})}};G(y,y+.45,l,B,S,h=>V(h,.17),h=>V(h,-.3),no.STONE,"#CACDCF","curb"),u.S(no.CONC,"#D4D7D8",{b:[t,o,15,0]});for(let h=0;h<S;h++)u.drape([f(y+.45,I(h)),f(16.3,I(h)),f(16.3,I(h+1)),f(y+.45,I(h+1))],.11);let r0=115/180*Math.PI,U=245/180*Math.PI;for(let[h,M]of[[l,r0],[U,B]]){let x=Math.ceil((M-h)/.15);for(let a=0;a<x;a++){let A=h+(M-h)*a/x,D=h+(M-h)*(a+1)/x;u.drape([f(16.3,A),f(17.2,A),f(17.2,D),f(16.3,D)],.11)}}let t0=h=>V(f(16.3,h),.11),I0=h=>.45+.55*Math.min(1,Math.max(0,(h-r0)/.5)),q0=245/180*Math.PI-.9,j0=.65/17.6;for(let h=1;h<=3;h++){let M=16.3+.9*(h-1),x=M+.9,a=(A,D)=>Math.max(t0(D)+(.4*h-.1)*I0(D),V(A,.03));G(M,x,r0,q0-j0,9,a,A=>V(A,-.4),no.STONE,h===3?"#C5CCD3":"#C9CED3","step"),G(M,x,q0+j0,U,6,a,A=>V(A,-.4),no.STONE,h===3?"#C5CCD3":"#C9CED3","step")}let X=U-.3,Z=h=>t0(h)+1.1*I0(h);for(let[h,M]of[[19,21],[21,23],[23,25]])G(h,M,r0,X,16,(x,a)=>Math.max(Z(a),V(x,.1)),x=>V(x,-.4),no.MULCH,"#6B9A45",null);for(let h=0;h<16;h++){let M=r0+(X-r0)*h/16,x=r0+(X-r0)*(h+1)/16,a=Z((M+x)/2);c.addPolygon(e([f(19,M),f(25,M),f(25,x),f(19,x)]),{top:a,bottom:a-1.5,id:n+"berm"})}[.1,.3,.5,.7,.9,1.1].forEach((h,M)=>{let x=16.3+.45*M;G(x,x+.45,q0-j0,q0+j0,1,a=>Math.max(t0(q0)+h,V(a,.03)),a=>V(a,-.4),no.STONE,"#C9CED3","aisle")});{let h=q0,M=f(16,h),x=f(19.3,h),a=t0(h),A=Math.max(t0(h)+1.25,V(f(19,h),.05));u.S(no.STEEL,"#B9BDBF"),u.beam([M[0],a+.9,M[1]],[x[0],A+.9,x[1]],.05);for(let D of[0,.5,1]){let H=M[0]+(x[0]-M[0])*D,s=M[1]+(x[1]-M[1])*D,d=a+(A-a)*D;u.beam([H,d,s],[H,d+.9,s],.045)}}u.S(no.STONE,"#A9ACAA");for(let h of v.world.barriers){if(h.kind!=="retaining_wall")continue;let M=h.pts;if(!(M[0]<-115||M[0]>-70||M[1]<20||M[1]>70))for(let x=0;x+3<M.length;x+=2){let a=M[x],A=M[x+1],D=M[x+2],H=M[x+3],s=Math.hypot(D-a,H-A),d=Math.max(1,Math.round(s/2)),m=(H-A)/s*.2,z=-(D-a)/s*.2;for(let L=0;L<d;L++){let K=L/d,O=(L+1)/d,$=[a+(D-a)*K,A+(H-A)*K],R0=[a+(D-a)*O,A+(H-A)*O],w0=[[$[0]+m,$[1]+z],[R0[0]+m,R0[1]+z],[R0[0]-m,R0[1]-z],[$[0]-m,$[1]-z]],K0=w0.map(tt=>V(tt,.5)),J0=s*K,bt=s*O;u.face(w0.map((tt,i)=>[tt[0],K0[i],tt[1]]),[0,1,0],[J0,bt,bt,J0]);for(let[tt,i,k]of[[0,1,1],[2,3,-1]])u.face([[w0[tt][0],K0[tt]-1,w0[tt][1]],[w0[i][0],K0[i]-1,w0[i][1]],[w0[i][0],K0[i],w0[i][1]],[w0[tt][0],K0[tt],w0[tt][1]]],[k*m*5,0,k*z*5],[J0,bt,bt,J0]);c.addPolygon(e(w0),{top:Math.max(...K0),bottom:Math.min(...K0)-1.5,id:n+"wall"})}}}for(let h of[100,255,300].map(M=>M/180*Math.PI)){let[M,x]=f(16.9,h),a=C(M,x)+.06;u.S(no.STEEL,"#1E2022"),u.box(M-.07,x-.07,M+.07,x+.07,a,a+3.4,!1),u.box(M-.25,x-.25,M+.25,x+.25,a+3.95,a+4.07),u.S(no.LAMP,"#FFF2D8"),u.box(M-.18,x-.18,M+.18,x+.18,a+3.4,a+3.95,!1),c.addCircle(M,x,.12,{top:a+4,bottom:a-1,id:n+"lamp",walkable:!1},6)}let q=[];for(let h of["w1453498880","w1453498881","w1453498882","w1453230951","w1453498876","w1453498877","w1453668245","w1453668246","w1453668247","w1453668248","w1453668250","w1453668244"]){let M=v.world.areas.find(a=>a.id===h);if(!M)continue;v.treeless.push(M.ring);let x=[];for(let a=0;a<M.ring.length;a+=2)x.push([M.ring[a],M.ring[a+1]]);if(x.length>3&&x[0][0]===x.at(-1)[0]&&x[0][1]===x.at(-1)[1]&&x.pop(),q.push(x),M.kind==="wood"){u.S(no.MULCH,"#795C4A");for(let[a,A,D]of g.ShapeUtils.triangulateShape(x.map(H=>new g.Vector2(H[0],H[1])),[]))u.drape([x[a],x[A],x[D]],.02)}}let c0=(h,M)=>{let x=Math.sin(h*127.1+M*311.7)*43758.5453;return x-Math.floor(x)},j=(h,M,x)=>{let a=!1;for(let A=0,D=x.length-1;A<x.length;D=A++){let[H,s]=x[A],[d,m]=x[D];s>M!=m>M&&h<(d-H)*(M-s)/(m-s)+H&&(a=!a)}return a},x0=(h,M,x)=>Math.min(...x.map((a,A)=>{let D=x[(A+1)%x.length],H=D[0]-a[0],s=D[1]-a[1],d=Math.max(0,Math.min(1,((h-a[0])*H+(M-a[1])*s)/(H*H+s*s)));return Math.hypot(h-a[0]-H*d,M-a[1]-s*d)})),h0=[[-117.6,66.3,-65.6,85.3],[-65.6,66.5,-47,77],[-112.7,42.5,-100.8,59.7],[-117.6,8,-114.2,39]],J=[],A0=5.5,F0=q.flat().map(h=>h[0]),B0=q.flat().map(h=>h[1]);for(let h=Math.floor(Math.min(...F0)/A0);h<=Math.floor(Math.max(...F0)/A0);h++)for(let M=Math.floor(Math.min(...B0)/A0);M<=Math.floor(Math.max(...B0)/A0);M++){let x=(h+.5+(c0(h,M)*2-1)*1.5/A0)*A0,a=(M+.5+(c0(M,h)*2-1)*1.5/A0)*A0;Math.hypot(x-t,a-o)<25.1||h0.some(A=>x>A[0]&&x<A[2]&&a>A[1]&&a<A[3])||q.some(A=>j(x,a,A)&&x0(x,a,A)>=1)&&J.push(x,a,0,.3+.1*c0(h+7,M-3))}let W0=v.anchors.landmarkTrees;v.anchors.landmarkTrees=W0?Float32Array.from([...W0,...J]):new Float32Array(J);let k0=-78.9,Q0=39.3,S0=C(k0,Q0)+.05,U0=Math.PI/180,p0=30*U0;for(let h=0;h<14;h++)u.S(no.GRANITE,h%2?"#5E5250":"#544948",{p1:S0}),u.rbox(k0,Q0,2.2-1.15*h/13,2.2-1.15*h/13,p0,h?S0+.2*h:S0-.5,S0+.2*(h+1)),p0+=1.3*U0;let pt=S0+2.8,ct=pt+.8;u.S(no.BRUSHED,"#8A8680",{p1:pt}),u.rbox(k0,Q0,.925,.925,p0,pt,ct);let b=ct,N=S0+21.3,Q=24,i0=30*U0,g0=(h,M,x)=>{let a=M+x*Math.PI/2+Math.PI/4,A=h*Math.SQRT2;return[k0+A*Math.cos(a),Q0-A*Math.sin(a)]};u.S(no.SHAFT,"#464646",{p1:b});for(let h=0;h<Q;h++){let M=h/Q,x=(h+1)/Q,a=.875-.5*M,A=.875-.5*x,D=p0+i0*M,H=p0+i0*x,s=b+(N-b)*M,d=b+(N-b)*x;for(let m=0;m<4;m++){let z=g0(a,D,m),L=g0(a,D,m+1),K=g0(A,H,m+1),O=g0(A,H,m),$=(z[0]+L[0])/2-k0,R0=(z[1]+L[1])/2-Q0,w0=Math.hypot($,R0);u.face([[z[0],s,z[1]],[L[0],s,L[1]],[K[0],d,K[1]],[O[0],d,O[1]]],[$/w0,.03,R0/w0])}}let z0=p0+i0,_0=.375,O0=(h,M,x,a,A,D,H=!0,s=0)=>{for(let d=0;d<4;d++){let m=a+d*Math.PI/2+Math.PI/4,z=m+Math.PI/2,L=x*Math.SQRT2,K=s*Math.SQRT2,O=[h+L*Math.cos(m),A,M-L*Math.sin(m)],$=[h+L*Math.cos(z),A,M-L*Math.sin(z)],R0=(m+z)/2,w0=[Math.cos(R0),(x-s)/(D-A),-Math.sin(R0)],K0=Math.hypot(...w0);H?u.face([O,$,[h,D,M]],w0.map(J0=>J0/K0)):u.face([O,$,[h+K*Math.cos(z),D,M-K*Math.sin(z)],[h+K*Math.cos(m),D,M-K*Math.sin(m)]],w0.map(J0=>J0/K0))}};u.S(no.MIRROR,"#C8CDD2"),O0(k0,Q0,_0,z0,N,N+.55,!1,.2),O0(k0,Q0,.17,z0,N+.55,S0+24.4);for(let h=0;h<4;h++){let M=g0(_0-.06,z0,h);O0(M[0],M[1],.07,z0,N-.1,N+1.3)}c.addBox(k0,Q0,2,2,p0-14*1.3*U0,{top:S0+24.4,bottom:S0-1,id:n+"tower",walkable:!1});let M0=Ae(v);v.world.props.filter(h=>h.k==="fountain"&&Math.hypot(h.x-t,h.z-o)<y).forEach((h,M)=>{let x=C(h.x,h.z)+.05,a=1.3+1.1*(M*5%7)/6;M0.S(0,"#FFFFFF",{p1:x,p2:M*1.7});for(let A=0;A<6;A++){let D=A/6*2*Math.PI,H=(A+1)/6*2*Math.PI,s=(D+H)/2,d=(m,z,L)=>[h.x+m*Math.cos(z),L,h.z+m*Math.sin(z)];M0.face([d(.05,D,x),d(.05,H,x),d(.15,H,x+a),d(.15,D,x+a)],[Math.cos(s),.1,Math.sin(s)],[0,0,1,1])}});let Z0="attribute vec4 aA; attribute vec4 aB; varying vec4 vA; varying vec4 vB;",D0=r.litMaterial({vertexColors:!0,vertexPars:Z0,vertexMain:"vA = aA; vB = aB;",fragmentPars:In,fragmentMain:Rn,uniforms:{uP0:{value:r.linV("#6F7882")},uP1:{value:r.linV("#939CA6")},uP2:{value:r.linV("#B3BBC3")},uWater:{value:r.linV("#5E7A86")},uChord:{value:new g.Vector4(t+p[0]*w,o+p[1]*w,p[0],p[1])}}}),C0=r.litMaterial({vertexColors:!0,vertexPars:Z0,vertexMain:Tn,fragmentPars:"varying vec4 vA; varying vec4 vB;",fragmentMain:Gn,transparent:!0,depthWrite:!1,side:g.DoubleSide}),s0=new g.Group;s0.name="campanile";let b0=u.mesh(D0);s0.add(b0),v.castShadow(b0),M0.tris()&&s0.add(M0.mesh(C0)),v.treeless.push(e(Ga(t,o,25.1,32)));let V0=v.world.areas.find(h=>h.id==="w1453498883");return V0&&v.treeless.push(V0.ring),s0}var w1={};Qo(w1,{build:()=>jn,meta:()=>On});var On={key:"wreck_home",name:"Reck Garage",osmIds:["w1280334945"],anchor:[-58.5,134.2],facts:["Home of the Ramblin' Wreck, opened with a ribbon-cutting on 7 March 2023","A 1,000 sq ft net-zero glass pavilion with thirty 400 W solar panels on the roof","Turntable inside the east door, car lift at the west end","2024 AIA Georgia Design Award of Honor"]},it={PLAIN:0,PANEL:1,GLASSO:2,GLASSI:3,FASCIA:4,SOFFIT:5,ROOF:6,BRICK:7,CONC:8,GRAVEL:9,GRANITE:10,FLOOR:11,CEIL:12,INWALL:13,TEXT:14,LAMP:15},ut=-64.9,Pt=-52.1,mt=130.6,yt=137.8,ro=-66.7,Lo=-50.3,co=128.8,zo=139.6,Xt=131.08,uo=135.81,Ne=135.98,fa=[-55,133.45],x1=[-61.4,133.45],Kn=72/256,_n=`
varying vec4 vA;
varying vec4 vB;
uniform float uFY;
uniform vec3 uWarm, uLed, uB0, uB1, uB2, uMort, uMull, uGold, uSteel, uTT;
uniform vec4 uTurn, uLift, uBox, uEng1, uEng2;
uniform sampler2D uText;
float inside(float x, float a, float b, float aa) { return clamp(min(x - a, b - x) / aa + 0.5, 0.0, 1.0); }
float thin(float d, float hw, float aa) { return (1.0 - smoothstep(hw - aa, hw + aa, d)) * min(1.0, hw / aa); }
float lines(float x, float p, float hw, float aa) { return thin(abs(fract(x / p + 0.5) - 0.5) * p, hw, aa); }
vec3 skyR(vec3 V, vec3 nn) { vec3 r = reflect(V, nn); return mix(horizonColor(r), uSkyMid, smoothstep(0.05, 0.6, r.y)) * smoothstep(-0.3, 0.05, r.y) + vec3(0.03) * (1.0 - smoothstep(-0.3, 0.05, r.y)); }
// warm light thrown on the paving at night: strongest off the north glass and out of the open east door
float pool(vec2 p) {
  vec2 d = abs(p - uBox.xy) - uBox.zw;
  float od = length(max(d, 0.0));
  float side = p.y < uBox.y - uBox.w ? 1.0 : (p.x > uBox.x + uBox.z && p.y < uBox.y + 1.6) ? 0.9 : 0.2;
  return side * exp(-0.55 * od);
}
// one row of the text atlas, uv in the unit square of its world rectangle
float txt(vec2 uv, float row) {
  float m = inside(uv.x, 0.0, 1.0, 0.002) * inside(uv.y, 0.0, 1.0, 0.002);
  return m * texture(uText, vec2(uv.x, row + (uv.y - 0.5) * ${Kn.toFixed(6)})).r;
}
`,Vn=`
int kind = int(vA.x + 0.5);
float y = vWorld.y - uFY;
vec2 wp = vWorld.xz;
float u = vA.y;
float ay = max(fwidth(y), 1e-4), axz = max(max(fwidth(wp.x), fwidth(wp.y)), 1e-4), au = max(fwidth(u), 1e-4);
vec3 V = normalize(vWorld - uCamPos);
float fr = pow(1.0 - abs(dot(V, n)), 4.0);
float pl = pool(wp) * uNight;
if (kind == 0) {                                   // plain: frames, furniture, poles. p1 night glow, p2 day glow
  emissive += albedo * uWarm * (vA.z * uNight + vA.w);
} else if (kind == 1) {                            // pale grey wall panels: joints every p1, shadow gap at the base
  albedo *= 0.8 + 0.2 * smoothstep(0.0, 2.7, y) + 0.06 * (vnoise(vec2(u * 0.9, y * 0.6)) - 0.5);
  albedo *= 1.0 - 0.45 * lines(u, vA.z, 0.007, au);
  albedo *= 1.0 - 0.5 * (1.0 - smoothstep(0.015, 0.03 + ay, y));
  if (n.z > 0.5) {                                 // the fight-song lines cut into the south wall
    float e = txt(vec2((wp.x - uEng1.x) / (uEng1.y - uEng1.x), (y - uEng1.z) / (uEng1.w - uEng1.z)), 0.5)
            + txt(vec2((wp.x - uEng2.x) / (uEng2.y - uEng2.x), (y - uEng2.z) / (uEng2.w - uEng2.z)), ${(1-210/256).toFixed(6)});
    albedo = mix(albedo, vec3(1.0), 0.85 * min(e, 1.0));
  }
} else if (kind == 2) {                            // clerestory glass from outside: sky, mullions every p1, glow at night
  float mu = lines(u, vA.z, 0.03, au);
  albedo = mix(mix(vColor, skyR(V, n) * 0.5, 0.1 + 0.35 * fr), uMull, mu);
  emissive += (1.0 - mu) * (skyR(V, n) * 0.04 * (1.0 - uNight) + uWarm * 0.75 * uNight);
} else if (kind == 3) {                            // clerestory from inside: daylight through it
  float mu = lines(u, vA.z, 0.03, au);
  albedo = mix(vColor, uMull, mu);
  shadeK = 0.3;
  emissive += (1.0 - mu) * uSkyMid * 0.15 * (1.0 - uNight);
} else if (kind == 4) {                            // white fascia and head bands
  albedo *= 0.96 + 0.05 * vnoise(wp * 2.0 + y);
} else if (kind == 5) {                            // soffit: joints square to the wall, lit from the box at night
  float v = clamp((y - 3.75) / 0.7, 0.0, 1.0) * 1.8;
  shadeK = 0.6 * (0.9 + 0.1 * dot(normalize(n.xz + 1e-4), normalize(uSunDir.xz + 1e-4)));   // always shaded: dark band, a tone per face
  albedo *= (0.7 + 0.3 * smoothstep(0.0, 1.8, v)) * (1.0 - 0.6 * lines(u - vA.w, vB.x, 0.02, au));
  emissive += albedo * uWarm * uNight * vA.z * (0.1 + 0.8 * exp(-1.6 * v));
} else if (kind == 6) {                            // roof membrane with the 3 x 10 solar array in the middle
  vec2 q = (wp - uBox.xy) / vec2(1.02, 1.72);
  float pv = inside(q.x, -5.0, 5.0, axz) * inside(q.y, -1.5, 1.5, axz);
  float fl = max(lines(q.x, 1.0, 0.02, axz / 1.02), lines(q.y, 1.0, 0.012, axz / 1.72));
  vec3 pc = mix(mix(vec3(0.02, 0.026, 0.045), skyR(V, n) * 0.35, 0.25 + 0.5 * fr), vec3(0.55), fl);
  albedo = mix(albedo * (0.95 + 0.08 * vnoise(wp * 0.7)), pc, pv);
} else if (kind == 7) {                            // brick pavers: running bond, per-brick colour fading with distance
  vec2 b = wp / vec2(0.2, 0.1);
  b.x += 0.5 * mod(floor(b.y), 2.0);
  vec2 cell = floor(b);
  float h = hash2(cell + 13.0);
  vec3 bc = (h < 0.4 ? uB0 : h < 0.8 ? uB1 : uB2) * (0.88 + 0.24 * hash2b(cell));
  albedo = mix((uB0 + uB1 + uB2) * 0.32, bc, 1.0 - smoothstep(0.01, 0.04, axz));
  vec2 f = (0.5 - abs(fract(b) - 0.5)) * vec2(0.2, 0.1);
  albedo = mix(albedo, uMort, 0.7 * max(thin(f.x, 0.004, axz), thin(f.y, 0.004, axz)));
  albedo *= 0.9 + 0.15 * vnoise(wp * 0.35);
  emissive += albedo * uWarm * 0.9 * pl;
} else if (kind == 8) {                            // concrete: saw-cut slabs, brick bands across every p1 m
  albedo *= 0.92 + 0.12 * fbm3(wp * 0.6);
  albedo *= 1.0 - 0.2 * max(lines(wp.x - vA.w, 1.28, 0.006, axz), lines(wp.y - vB.y, 1.3, 0.006, axz));
  float band = max(inside(fract((wp.x - vA.w) / max(vA.z, 0.01)) * vA.z, 0.0, 0.2, axz), max(inside(wp.y, vB.x, vB.y, axz), inside(wp.y, vB.z, vB.w, axz)));
  albedo = mix(albedo, uB0 * (0.9 + 0.2 * vnoise(wp * 3.0)), band * step(0.0, vA.z));
  emissive += albedo * uWarm * 0.9 * pl;
} else if (kind == 9) {                            // dark gravel
  float g = hash2(floor(wp * 30.0));
  albedo = mix(albedo, albedo * mix(0.7, 1.35, g), 1.0 - smoothstep(0.02, 0.06, axz)) * (0.9 + 0.2 * vnoise(wp * 1.3));
  emissive += albedo * uWarm * 0.9 * pl;
} else if (kind == 10) {                           // granite: mottled, speckled, joints every 1.2 m
  float sp = hash2(floor(wp * 60.0 + y * 37.0));
  albedo *= 0.88 + 0.2 * vnoise(wp * 2.0 + y * 3.0) + 0.12 * (sp - 0.5) * (1.0 - smoothstep(0.01, 0.03, axz));
  albedo *= 1.0 - 0.3 * (abs(n.y) > 0.5 ? lines(wp.x, 1.2, 0.004, axz) : lines(u, 1.2, 0.004, au));
  emissive += albedo * uWarm * 0.6 * pl;
} else if (kind == 11) {                           // garage floor: turntable and lift bay set into it
  shadeK = 0.3;                                    // indoors: lit only through the glass and doors by day
  albedo *= 0.94 + 0.08 * vnoise(wp * 0.8);
  vec2 q = wp - uTurn.xy;
  float r = length(q);
  vec2 dq = vec2(q.x + q.y, q.y - q.x) * 0.7071;
  float tread = max(lines(dq.x, 0.12, 0.012, axz), lines(dq.y, 0.12, 0.012, axz)) * (1.0 - smoothstep(0.01, 0.03, axz));
  albedo = mix(albedo, uTT * (0.9 + 0.35 * tread), inside(r, -1.0, uTurn.z, axz));
  albedo = mix(albedo, uSteel, thin(abs(r - uTurn.z + 0.06), 0.06, axz));
  albedo *= 1.0 - 0.6 * thin(abs(r - uTurn.z - 0.015), 0.012, axz);
  vec2 lq = abs(wp - uLift.xy);
  float bay = inside(lq.x, -1.0, uLift.z, axz) * inside(lq.y, -1.0, uLift.w, axz);
  float trim = bay * (1.0 - inside(lq.x, -1.0, uLift.z - 0.09, axz) * inside(lq.y, -1.0, uLift.w - 0.09, axz));
  albedo = mix(albedo, uSteel * 0.55, inside(lq.x, -1.0, uLift.z - 0.25, axz) * inside(abs(lq.y - 0.62), -1.0, 0.27, axz));
  albedo = mix(albedo, uGold, trim);
  emissive += albedo * uWarm * (0.05 + 0.5 * uNight);
} else if (kind == 12) {                           // black mesh ceiling with LED strips running north-south
  albedo *= 1.0 + 0.6 * max(lines(wp.x, 0.1, 0.006, axz), lines(wp.y, 0.1, 0.006, axz)) * (1.0 - smoothstep(0.01, 0.03, axz));
  float led = lines(wp.x - uBox.x - 1.065, 2.13, 0.035, axz) * inside(abs(wp.y - uBox.y), -1.0, 3.1, axz);
  emissive += uLed * (led * (1.2 + 1.5 * uNight) + 0.2 * uNight);   // the lit grid reads between the strips at night
} else if (kind == 13) {                           // closets lining the solid walls: grey below, white above
  shadeK = 0.3;
  albedo = mix(albedo, vec3(0.78), smoothstep(1.24, 1.26, y));
  albedo *= 1.0 - 0.3 * lines(u, 0.64, 0.004, au) - 0.25 * thin(abs(y - 1.25), 0.004, ay);
  emissive += albedo * uLed * (0.04 + 0.8 * uNight);
} else if (kind == 14) {                           // monument sign face: dark capitals, lit at night
  float uu = (wp.x - vB.x) / (vB.y - vB.x);
  if (vA.w < 0.0) uu = 1.0 - uu;
  float m = txt(vec2(uu, (vWorld.y - vB.z) / (vB.w - vB.z)), vA.z);
  albedo = mix(albedo, vec3(0.02, 0.025, 0.03), m);
  emissive += albedo * uWarm * 0.5 * uNight;
} else {                                           // lamp heads
  emissive += uLed * vA.z * (n.y < -0.5 ? 1.0 : 0.3) * (0.02 + 3.0 * uNight);
}
`,qn=`
vec3 V = normalize(vWorld - uCamPos);
float fr = 0.06 + 0.94 * pow(1.0 - abs(dot(V, n)), 5.0);
vec3 r = reflect(V, n);
float nz = vnoise(vWorld.xz * 0.5 + vWorld.y * 0.4);
float tl = smoothstep(0.09, 0.13, r.y + 0.05 * (nz - 0.5));    // reflected treeline, sky from about 6 degrees up
vec3 sky = mix(mix(vec3(0.025, 0.035, 0.025), vec3(0.08, 0.1, 0.07), vnoise(vWorld.xz * 1.7 + vWorld.y * 2.1)), mix(horizonColor(r), uSkyMid, smoothstep(0.2, 0.6, r.y)), tl);
albedo = vColor * 0.45;
emissive += sky * (0.45 + 0.55 * fr) * (1.0 - uNight) + uWarm * 0.16 * uNight;
alpha = mix(0.68 + 0.3 * fr, 0.1 + 0.4 * fr, uNight);
`;function Hn(v){let g=document.createElement("canvas");g.width=1024,g.height=256;let r=g.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,1024,256),r.fillStyle="#fff",r.textBaseline="middle",r.font='700 54px "Helvetica Neue", Helvetica, Arial, sans-serif';let C="I'M A RAMBLIN' WRECK FROM GEORGIA TECH",u="AND A HELL OF AN ENGINEER",c=1e3/r.measureText(C).width;r.textAlign="left",r.setTransform(c,0,0,1,12,128),r.fillText(C,0,0),r.setTransform(c,0,0,1,12,210),r.fillText(u,0,0),r.setTransform(1,0,0,1,0,0),r.textAlign="center",r.fillText("RECK GARAGE",512,40);let e=r.measureText("RECK GARAGE").width,n=new v.CanvasTexture(g);return n.colorSpace=v.NoColorSpace,n.anisotropy=4,n.minFilter=v.LinearMipmapLinearFilter,{t:n,signPx:e}}async function jn(v){let{THREE:g,look:r}=v,C=v.heightAt,u=v.collide,c=Ae(v),e=Ae(v),n=h=>new Float32Array(h.flat()),t="wreck_home:",o=(h,M,x,a)=>[[h,M],[x,M],[x,a],[h,a]],y=(h,M,x,a)=>{let A=-1/0;for(let D=h;D<=x+1e-6;D+=.5)for(let H=M;H<=a+1e-6;H+=.5)A=Math.max(A,C(D,H));return A},p=Math.max(y(ro,co,Lo,zo)+.18,y(-77,124.2,-47,140.6)+.1),w=Math.max(p-.45,y(-68.5,124.2,-49.5,128.6)+.03),P=(p-w)/3,F=Math.max(w-.2,y(-58.5,123.7,-49.5,124.2)+.05),l=h=>p+h,B=(h,M)=>Math.max(C(h,M)+.07,p-Math.max(0,h+47)*.15),f=(h,M,x,a,A,D=0)=>c.wall(h,x,M,x,a,A,D),S=(h,M,x,a,A,D=0)=>c.wall(M,x,h,x,a,A,D),I=(h,M,x,a,A,D=0)=>c.wall(x,h,x,M,a,A,D),V=(h,M,x,a,A,D=0)=>c.wall(x,M,x,h,a,A,D),n0=(h,M,x,a,A,D=1,H=c)=>H.face([[h,A,M],[x,A,M],[x,A,a],[h,A,a]],[0,D,0]),G=(h,M,x,a,A,D,H=!0)=>c.box(h,M,x,a,A,D,H),r0=(h,M,x,a,A,D)=>{c.box(h,M,x,a,A,D),n0(h,M,x,a,A,-1)},U=(h,M)=>{let x=[h];for(let a=Math.floor(h)+1;a<M;a++)a-h>.05&&M-a>.05&&x.push(a);return x.push(M),x},t0=(h,M,x,a,A)=>{let D=U(h,M),H=U(x,a),s=(d,m)=>[d,A(d,m),m];for(let d=0;d+1<D.length;d++)for(let m=0;m+1<H.length;m++){let z=s(D[d],H[m]),L=s(D[d+1],H[m]),K=s(D[d],H[m+1]),O=s(D[d+1],H[m+1]);for(let $ of[[z,K,L],[L,K,O]]){let R0=[$[1][0]-$[0][0],$[1][1]-$[0][1],$[1][2]-$[0][2]],w0=[$[2][0]-$[0][0],$[2][1]-$[0][1],$[2][2]-$[0][2]],K0=[R0[1]*w0[2]-R0[2]*w0[1],R0[2]*w0[0]-R0[0]*w0[2],R0[0]*w0[1]-R0[1]*w0[0]],J0=Math.hypot(K0[0],K0[1],K0[2])*Math.sign(K0[1]);K0=K0.map(bt=>bt/J0),c.face($,K0)}}},I0=(h,M,x,a,A)=>{let D=U(h,M);for(let H=0;H+1<D.length;H++){let s=D[H],d=D[H+1];c.face([[s,C(s,x)-.3,x],[d,C(d,x)-.3,x],[d,a(d,x),x],[s,a(s,x),x]],[0,0,A],[s,d,d,s])}},q0=(h,M,x,a,A)=>{let D=U(h,M);for(let H=0;H+1<D.length;H++){let s=D[H],d=D[H+1];c.face([[x,C(x,s)-.3,s],[x,C(x,d)-.3,d],[x,a(x,d),d],[x,a(x,s),s]],[A,0,0],[s,d,d,s])}},j0=()=>p,X=()=>w;c.S(it.BRICK,"#A96446"),c.flat([[-77,124.2],[-68.5,124.2],[-68.5,128.6],[-49.5,128.6],[-49.5,124.2],[-47,124.2],[-47,137.8],[-77,137.8]],p,1,[o(ut,mt,Pt,yt)]),c.S(it.CONC,"#CFC9BB",{p1:2.56,p2:ut-.1,b:[137.8,138,140.4,140.6]}),n0(-77,137.8,-47,140.6,p),c.S(it.BRICK,"#A96446"),t0(-47,-44.6,124.2,137.8,B),c.S(it.CONC,"#CFC9BB",{p1:2.56,p2:ut-.1,b:[137.8,138,140.4,140.6]}),t0(-47,-44.6,137.8,140.6,B),c.S(it.GRAVEL,"#6E6B63"),n0(-68.5,124.7,-49.5,127.8,w),n0(-68.5,127.8,-58.5,128.6,w),c.S(it.GRANITE,"#C6C2B8"),n0(-68.5,124.2,-49.5,124.7,w),n0(-58.5,128.2,-49.5,128.6,p-P),n0(-58.5,127.8,-49.5,128.2,p-2*P),n0(-58.5,123.7,-49.5,124.2,F),c.S(it.GRANITE,"#B0AA9D"),f(-58.5,-49.5,128.6,p-P,p),f(-58.5,-49.5,128.2,p-2*P,p-P),f(-58.5,-49.5,127.8,w,p-2*P),c.face([[-58.5,w,127.8],[-58.5,w,128.6],[-58.5,p-2*P,128.6],[-58.5,p-2*P,127.8]],[-1,0,0]),c.face([[-58.5,p-2*P,128.2],[-58.5,p-2*P,128.6],[-58.5,p-P,128.6],[-58.5,p-P,128.2]],[-1,0,0]),f(-68.5,-58.5,128.6,w,p),I(124.2,128.6,-68.5,w,p),V(124.2,128.6,-49.5,w,p),c.S(it.GRANITE,"#A39E93"),q0(124.2,140.6,-77,j0,-1),I0(-58.5,-49.5,123.7,()=>F,-1),q0(123.7,124.2,-58.5,()=>F,-1),q0(123.7,124.2,-49.5,()=>F,1),I0(-77,-68.5,124.2,j0,-1),I0(-68.5,-49.5,124.2,X,-1),I0(-49.5,-47,124.2,j0,-1),I0(-47,-44.6,124.2,B,-1),q0(124.2,140.6,-44.6,B,1),I0(-77,-47,140.6,j0,1),I0(-47,-44.6,140.6,B,1),c.S(it.GRANITE,"#B0AA9D"),G(-49.8,137.95,-47.2,138.6,p,l(.55)),c.S(it.FLOOR,"#3A3D40"),n0(ut,mt,Pt,yt,p),c.S(it.CEIL,"#1E1F21"),n0(ut,mt,Pt,yt,l(3.55),-1),c.S(it.FASCIA,"#E9E7E0"),n0(ut,mt,Pt,yt,l(4.5),-1);let Z=ut+.45,q=Pt-.45,c0=(q-Z)/10;c.S(it.PLAIN,"#2B2B2B"),G(Z,mt,q,mt+.14,p,l(.08)),r0(Z,mt+.02,q,mt+.12,l(2.79),l(2.85)),r0(Z,mt,q,mt+.14,l(3.58),l(3.75));for(let h=1;h<10;h++){let M=Z+h*c0;G(M-.03,mt,M+.03,mt+.14,l(.08),l(3.58),!1)}e.S(0,"#55656E"),e.face([[Z,l(.08),mt+.07],[q,l(.08),mt+.07],[q,l(3.58),mt+.07],[Z,l(3.58),mt+.07]],[0,0,-1]),c.S(it.PLAIN,"#E8E8E4"),G(ut,mt,ut+.45,Xt,p,l(3.75),!1),G(Pt-.45,mt,Pt,Xt,p,l(3.75),!1),c.S(it.PANEL,"#C9C5BD",{p1:1.28}),S(ut,Pt,yt,p,l(2.7)),c.S(it.PLAIN,"#E8E8E4"),S(ut,Pt,yt,l(2.7),l(2.76)),c.S(it.GLASSO,"#2F3A40",{p1:1.28}),S(ut,Pt,yt,l(2.76),l(3.6)),c.S(it.FASCIA,"#F2F2EC"),S(ut,Pt,yt,l(3.6),l(3.75)),c.S(it.INWALL,"#8E9296"),f(ut+.25,Pt-.25,yt-.25,p,l(2.7)),c.S(it.GLASSI,"#56646C",{p1:1.28}),f(ut+.25,Pt-.25,yt-.25,l(2.7),l(3.55));let j=3;for(let h of[1,-1]){let M=h>0?Pt:ut,x=M-.25*h,a=h>0?I:V,A=h>0?V:I;c.S(it.PANEL,"#C9C5BD",{p1:.91}),a(Ne,yt,M,p,l(2.7)),c.S(it.PLAIN,"#E8E8E4"),a(Ne,yt,M,l(2.7),l(2.76)),c.S(it.GLASSO,"#2F3A40",{p1:.91}),a(Ne,yt,M,l(2.76),l(3.6)),c.S(it.GLASSO,"#2F3A40",{p1:1.18}),a(Xt,uo,M,l(j+.08),l(3.6)),c.S(it.FASCIA,"#F2F2EC"),a(Xt,yt,M,l(3.6),l(3.75)),c.S(it.INWALL,"#8E9296"),A(Ne,yt-.25,x,p,l(2.7)),c.S(it.GLASSI,"#56646C",{p1:.91}),A(Ne,yt-.25,x,l(2.7),l(3.55)),c.S(it.GLASSI,"#56646C",{p1:1.18}),A(Xt,uo,x,l(j),l(3.55)),c.S(it.PLAIN,"#E8E8E4"),G(Math.min(M+.02*h,M-.3*h),uo,Math.max(M+.02*h,M-.3*h),Ne,p,l(3.75),!1),a(Xt,uo,M,l(j),l(j+.08)),n0(Math.min(M,x),Xt,Math.max(M,x),uo,l(j),-1)}c.S(it.PLAIN,"#E8E8E4");for(let h=0;h<=4;h++){let M=Xt+h*(uo-Xt)/4;G(ut+.07,Math.max(Xt,M-.03),ut+.13,Math.min(uo,M+.03),p,l(j),!1)}for(let h=0;h<=5;h++){let M=h*j/5;r0(ut+.07,Xt,ut+.13,uo,l(Math.max(0,M-.03)),l(Math.min(j,M+.03)))}e.face([[ut+.1,p,Xt],[ut+.1,p,uo],[ut+.1,l(j),uo],[ut+.1,l(j),Xt]],[-1,0,0]);let x0=l(j-.1),h0=l(j-.04),J=Pt-1,A0=Pt+2,F0=Xt+.06,B0=uo-.06;for(let h=0;h<=4;h++){let M=F0+h*(B0-F0)/4;r0(J,Math.max(F0,M-.03),A0,Math.min(B0,M+.03),x0,h0)}for(let h=0;h<=5;h++){let M=J+h*(A0-J)/5;r0(Math.max(J,M-.03),F0,Math.min(A0,M+.03),B0,x0,h0)}e.face([[J,l(j-.07),F0],[A0,l(j-.07),F0],[A0,l(j-.07),B0],[J,l(j-.07),B0]],[0,1,0]),c.S(it.PLAIN,"#F0F0EC",{p1:.45,p2:.05}),G(Z,mt+.15,Z+4*c0,mt+.75,p,l(.95)),c.S(it.PLAIN,"#DADAD5",{p1:.3}),r0(Z,mt+.13,Z+4*c0+.02,mt+.78,l(.95),l(1)),c.S(it.PLAIN,"#4A6C90",{p1:.6,p2:.03}),G(-59.2,yt-.75,-57.6,yt-.25,p,l(2.2)),c.S(it.ROOF,"#D9D8D2"),n0(ro,co,Lo,zo,l(4.6)),c.S(it.FASCIA,"#F2F2EC"),f(ro,Lo,co,l(4.45),l(4.6)),S(ro,Lo,zo,l(4.45),l(4.6)),I(co,zo,Lo,l(4.45),l(4.6)),V(co,zo,ro,l(4.45),l(4.6));let W0=l(3.75),k0=l(4.45),Q0=Math.hypot(1.8,.7),S0=-1.8/Q0,U0=.7/Q0,p0=(h,M,x,a,A,D)=>{c.S(it.SOFFIT,"#B4B0A8",{p1:x,p2:D,b:[A,0,0,0]}),c.face(h,M,a)},pt=[ut-ro,Pt-ro,Lo-ro,0],ct=[mt-co,yt-co,zo-co,0];p0([[ut,W0,mt],[Pt,W0,mt],[Lo,k0,co],[ro,k0,co]],[0,S0,-U0],1,pt,1.28,ut-ro),p0([[ut,W0,yt],[Pt,W0,yt],[Lo,k0,zo],[ro,k0,zo]],[0,S0,U0],.3,pt,1.28,ut-ro),p0([[Pt,W0,mt],[Pt,W0,yt],[Lo,k0,zo],[Lo,k0,co]],[U0,S0,0],.85,ct,1.2,mt-co),p0([[ut,W0,mt],[ut,W0,yt],[ro,k0,zo],[ro,k0,co]],[-U0,S0,0],.5,ct,1.2,mt-co);let b=(h,M,x)=>{c.S(it.PLAIN,"#18191A"),G(h-.06,M-.06,h+.06,M+.06,x,x+4,!1),c.S(it.LAMP,"#18191A",{p1:1}),r0(h-.1,M-.3,h+.1,M+.3,x+4,x+4.16),u.addCircle(h,M,.12,{top:x+4.16,bottom:x-1,id:t+"lamp",walkable:!1},8)};b(-60.3,126.4,w),b(-47.6,129.6,p),b(-74,127.5,p),b(-71.5,136.5,p);{let x=C(-67.5,141.4);c.S(it.PLAIN,"#18191A"),G(-67.5-.09,141.4-.09,-67.5+.09,141.4+.09,x-.2,x+.45),G(-67.5-.045,141.4-.045,-67.5+.045,141.4+.045,x+.45,x+3,!1),r0(-67.5-.13,141.4-.13,-67.5+.13,141.4+.13,x+3,x+3.06),c.rbox(-67.5,141.4,.17,.17,Math.PI/4,x+3.48,x+3.56),G(-67.5-.04,141.4-.04,-67.5+.04,141.4+.04,x+3.56,x+3.72),c.S(it.LAMP,"#25292D",{p1:3}),G(-67.5-.11,141.4-.11,-67.5+.11,141.4+.11,x+3.06,x+3.48,!1),u.addCircle(-67.5,141.4,.12,{top:x+3.72,bottom:x-1,id:t+"lantern",walkable:!1},8)}let N=Hn(g);{c.S(it.GRANITE,"#8C887E"),G(-48.75,125.2,-46.45,125.55,p,l(.2)),c.S(it.PLAIN,"#F4F3EE"),G(-48.7,125.25,-46.5,125.5,l(.2),l(1));let h=1.5*1024/N.signPx,M=h*72/1024,x=l(.62);c.S(it.TEXT,"#F4F3EE",{p1:1-40/256,p2:-1,b:[-47.6-h/2,-47.6+h/2,x-M/2,x+M/2]}),c.face([[-48.7,l(.2),125.23],[-46.5,l(.2),125.23],[-46.5,l(1),125.23],[-48.7,l(1),125.23]],[0,0,-1]),u.addBox(-47.6,125.375,1.15,.175,0,{top:l(1),bottom:p-1,id:t+"sign",walkable:!1})}let Q=(h,M,x,a)=>{let A=Math.PI-a,D=Math.sin(a),H=-Math.cos(a);c.rbox(h,M,.22,.22,A,x+.42,x+.46),c.rbox(h+D*.2,M+H*.2,.22,.02,A,x+.46,x+.85),c.rbox(h,M,.03,.03,A,x,x+.42,!1)},i0=(h,M,x,a)=>{c.S(it.PLAIN,"#F0F0EE"),r0(h-.4,M-.4,h+.4,M+.4,x+.72,x+.75),G(h-.05,M-.05,h+.05,M+.05,x,x+.72,!1);for(let A of a)Q(h+Math.sin(A)*.7,M-Math.cos(A)*.7,x,A);u.addCircle(h,M,.45,{top:x+.75,bottom:x-1,id:t+"table"},8)},g0=(h,M,x)=>{c.S(it.PLAIN,"#F0F0EE"),G(h-.3,M-.85,h+.3,M+.35,x+.26,x+.32),G(h-.26,M-.8,h+.26,M+.3,x,x+.26,!1),c.beam([h,x+.3,M+.32],[h,x+.78,M+.85],.6,.05),u.addBox(h,M,.32,.9,0,{top:x+.36,bottom:x-1,id:t+"lounger"})},z0=Math.PI;i0(-61.8,129.5,p,[z0/2,-z0/2]),i0(-63.5,126.4,w,[0,z0/2,-z0/2]),i0(-55,126,w,[z0,z0/2,-z0/2]),i0(-48.4,127,p,[z0/2,-z0/2]),i0(-72.5,130.5,p,[0,z0/2,-z0/2]),i0(-73,134.5,p,[z0,z0/2,-z0/2]),g0(-67.6,126.5,w),g0(-66.6,126.5,w);let _0="attribute vec4 aA; attribute vec4 aB; varying vec4 vA; varying vec4 vB;",O0=h=>({value:r.linV(h)}),M0=3.6*1024/1e3,Z0=12/1024*M0,D0=r.litMaterial({vertexColors:!0,vertexPars:_0,vertexMain:"vA = aA; vB = aB;",fragmentPars:_n,fragmentMain:Vn,uniforms:{uFY:{value:p},uWarm:O0("#FFD7A0"),uLed:O0("#FFF1DE"),uB0:O0("#7E4632"),uB1:O0("#A96446"),uB2:O0("#B8704E"),uMort:O0("#B9B1A2"),uMull:O0("#2B2B2B"),uGold:O0("#E0B030"),uSteel:O0("#8A8E92"),uTT:O0("#5F6266"),uTurn:{value:new g.Vector4(fa[0],fa[1],2.2,0)},uLift:{value:new g.Vector4(x1[0],x1[1],2.3,1.25)},uBox:{value:new g.Vector4((ut+Pt)/2,(mt+yt)/2,(Pt-ut)/2,(yt-mt)/2)},uEng1:{value:new g.Vector4(-59.6-Z0,-59.6-Z0+M0,1.62-.1,1.62+.1)},uEng2:{value:new g.Vector4(-56.8-Z0,-56.8-Z0+M0,1.33-.1,1.33+.1)},uText:{value:N.t}}}),C0=r.litMaterial({vertexColors:!0,vertexPars:_0,vertexMain:"vA = aA; vB = aB;",fragmentPars:"varying vec4 vA; varying vec4 vB; uniform vec3 uWarm;",fragmentMain:qn,uniforms:{uWarm:O0("#FFD7A0")},transparent:!0,depthWrite:!1,side:g.DoubleSide}),s0=new g.Group;s0.name="wreck_home";let b0=c.mesh(D0);s0.add(b0),v.castShadow(b0),s0.add(e.mesh(C0));let V0=(h,M,x,a,A,D=l(3.75))=>u.addPolygon(n(o(M,x,a,A)),{top:D,bottom:p-1,id:t+h,walkable:!1});V0("north-glass",ut,mt-.05,Pt,mt+.2),V0("south-wall",ut,yt-.25,Pt,yt),V0("east-wall",Pt-.3,uo,Pt+.02,yt),V0("west-wall",ut-.02,uo,ut+.3,yt),V0("ne-pier",Pt-.45,mt,Pt,Xt),V0("nw-pier",ut,mt,ut+.45,Xt),V0("west-door",ut,Xt,ut+.15,uo),V0("display",-59.2,yt-.75,-57.6,yt-.25,l(2.2)),u.addPolygon(n(o(Z,mt+.13,Z+4*c0+.02,mt+.78)),{top:l(1),bottom:p-1,id:t+"counter"}),u.addPolygon(n(o(ro,co,Lo,zo)),{top:l(4.6),bottom:l(4),id:t+"roof"}),u.addPolygon(n([[-77,124.2],[-68.5,124.2],[-68.5,128.6],[-49.5,128.6],[-49.5,124.2],[-47,124.2],[-47,140.6],[-77,140.6]]),{top:p,bottom:p-1.5,id:t+"apron"}),u.addPolygon(n(o(-68.5,124.2,-49.5,128.6)),{top:w,bottom:w-1.5,id:t+"terrace"}),u.addPolygon(n(o(-58.5,128.2,-49.5,128.6)),{top:p-P,bottom:w-1.5,id:t+"step-1"}),u.addPolygon(n(o(-58.5,127.8,-49.5,128.2)),{top:p-2*P,bottom:w-1.5,id:t+"step-2"}),u.addPolygon(n(o(-58.5,123.7,-49.5,124.2)),{top:F,bottom:F-1.5,id:t+"step-lawn"}),u.addPolygon(n(o(-49.8,137.95,-47.2,138.6)),{top:l(.55),bottom:p-1,id:t+"block"});for(let h=0;h<4;h++)for(let[M,x]of[[124.2,131],[131,136],[136,140.6]]){let a=-47+.6*h,A=a+.6,D=B((a+A)/2,(M+x)/2);u.addPolygon(n(o(a,M,A,x)),{top:D,bottom:D-1.5,id:t+"ramp"})}return v.treeless.push(n(o(-78,123.5,-43,141.2)),n(o(-67,116,-50,123.5)),n(o(-43,130,-36,137))),v.anchors.wreckHome={pos:new g.Vector3(fa[0],p,fa[1]),yaw:Math.PI/2},s0}export{g1 as campanile,a1 as coda,B1 as crc,b1 as crosland_pg,Xa as culc,r1 as scheller_tower,E1 as student_center,o1 as tech_green,Ha as tech_tower,w1 as wreck_home};
