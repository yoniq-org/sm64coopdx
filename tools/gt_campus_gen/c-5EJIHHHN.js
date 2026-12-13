import{_ as $,ca as R}from"./c-KX4LYW6S.js";var L={PLAIN:0,LAMP:1,GRANITE:2,GLASS:3,FINS:4,ART:5,LEAF:6,STEEL:7,PANEL:8,BRICK:9,UMBRELLA:10,RUST:11,FALL:12,FLAT:13,TRAIL:20,CON:21,LAWN:22,BED:23,REED:24,WATER:25,POOL:26,AGG:27,PAVER:28,PLAZA:29,RUBBER:30,SKATE:31,BOARD:32,ASPHALT:33,STONE:34,SPLASH:35,DISC:36,GRAVEL:37},S=null,z=null;function H(n){if(S)return S;let{look:x}=n,e=k=>{let a=x.linV(k);return`vec3(${a.x.toFixed(4)}, ${a.y.toFixed(4)}, ${a.z.toFixed(4)})`};return S=x.litMaterial({vertexColors:!0,vertexPars:"attribute vec4 aW; varying vec4 vW;",vertexMain:"vW = aW; vColor = pow(vColor, vec3(2.2));",fragmentPars:`
varying vec4 vW;
float px(vec2 p) { return max(max(fwidth(p.x), fwidth(p.y)), 1e-4); }
float on(float d, float hw, float aa) { return clamp((hw - d) / aa + 0.5, 0.0, 1.0) * min(1.0, 2.0 * hw / aa); }
float odd(float x) { return mod(floor(x), 2.0); }
float tri(float x, float w) { return abs(fract(x / w + 0.5) - 0.5) * w; }   // distance to the nearest multiple of w
vec3 grit(vec3 c, vec2 p, float aa) { return c * (0.94 + 0.12 * vnoise(p * 0.45)) * (1.0 + (1.0 - smoothstep(0.015, 0.05, aa)) * 0.16 * (vnoise(p * 27.0) - 0.5)); }
vec3 brick(vec3 c, vec2 p, vec2 s, float aa) {
  vec2 q = p / s; q.x += 0.5 * odd(q.y);
  vec2 g = fract(q), id = floor(q);
  float f = 1.0 - smoothstep(0.1, 0.4, aa / s.y);
  return c * mix(0.95, (0.84 + 0.26 * hash2(id)) * (1.0 - 0.3 * max(step(g.x, 0.05), step(g.y, 0.1))), f) * (0.93 + 0.14 * vnoise(p * 0.4));
}
vec3 wet(vec3 bed, vec2 p) {
  vec3 v = normalize(vWorld - uCamPos);
  float r = vnoise(p * 1.1 + uTime * vec2(0.25, 0.15)) + vnoise(p * 2.7 - uTime * vec2(0.2, 0.3)) - 1.0;
  float f = pow(1.0 - clamp(abs(v.y) + r * 0.04, 0.0, 1.0), 3.0);
  return mix(bed * (0.92 + 0.14 * r), mix(uSkyMid, uHorizon, f) * (0.75 + 0.2 * r), 0.04 + 0.5 * f);
}
// a wall painting of our own: big leaning bands, discs and steps, picked by the seed. No real work is copied.
vec3 paint(float k) { k = fract(k) * 8.0;
  return k < 1.0 ? ${e("#E4572E")} : k < 2.0 ? ${e("#17BEBB")} : k < 3.0 ? ${e("#FFC914")} : k < 4.0 ? ${e("#2E282A")} : k < 5.0 ? ${e("#76B041")} : k < 6.0 ? ${e("#F2E8D5")} : k < 7.0 ? ${e("#5B4B9A")} : ${e("#EE8FB0")}; }
vec3 mural(vec2 p, float s, vec3 bare) {
  float W = 5.0 + 4.0 * fract(s * 7.7), cell = floor(p.x / W), h = hash2(vec2(cell, s * 37.0)), h2 = hash2(vec2(cell, s * 37.0 + 9.0)), h3 = hash2(vec2(cell, s * 37.0 + 21.0));
  vec2 q = vec2(p.x - (cell + 0.5) * W, p.y - 1.5);
  if (h3 < 0.22) return bare * (0.92 + 0.12 * vnoise(p * 1.3));   // some bays stay bare
  // four colours a picture, its ground, its bands and its figure
  vec3 c0 = paint(h3 * 1.7), c1 = paint(h3 * 1.7 + 0.26), c2 = paint(h3 * 1.7 + 0.55), c3 = paint(h3 * 1.7 + 0.8);
  float w = vnoise(vec2(p.x * 0.45, p.y * 0.45 + s * 11.0)) * 2.2, lean = (h - 0.5) * 1.6, t = floor((q.x * lean + q.y + w) * (0.5 + h2));
  vec3 a = mod(t, 3.0) < 0.5 ? c1 : mod(t, 3.0) < 1.5 ? c0 : mix(c0, c2, 0.45);
  float r = length((q - vec2(h2 * 2.0 - 1.0, h * 0.8 - 0.2)) * vec2(1.0, 1.0 + 0.3 * h));
  if (h2 < 0.3) a = r < 1.35 ? (r < 0.5 ? c2 : r < 0.95 ? c3 : c2) : a;
  else if (h2 < 0.55) a = abs(q.x) * 0.8 + abs(q.y - 0.2) < 1.2 ? (abs(q.x) * 0.8 + abs(q.y - 0.2) < 0.65 ? c3 : c2) : a;
  else if (h2 < 0.8) { float l = abs(fract(q.x * 0.55 + 0.5) - 0.5) / 0.55 * 2.0 + abs(q.y - 0.1) * 0.9; a = l < 1.0 ? c3 : a; }
  else a = q.y < sin(q.x * 1.3 + h * 6.0) * 0.6 - 0.3 ? c3 : a;
  a = mix(a, bare, step(W * 0.5 - 0.12, abs(q.x)));   // a strip of wall between two pictures
  return a * (0.82 + 0.2 * vnoise(p * 3.0));
}`,fragmentMain:`
int k = int(vW.z + 0.5);
vec2 p = vW.xy;
float s = vW.w, aa = px(p), dist = length(vWorld - uCamPos);
vec3 c = vColor;
if (k >= 20) {
  if (k == 20) {
    // the trail: broomed concrete, a saw cut every 3 m, edges a little darker (u across, v along, s half the width)
    float f = 1.0 - smoothstep(0.02, 0.09, aa);
    c = grit(c, p, aa) * (1.0 + 0.05 * f * (vnoise(vec2(p.x * 2.0, p.y * 60.0)) - 0.5)) * (0.97 + 0.06 * hash2(vec2(floor(p.y / 3.0), 7.0)));
    c *= 1.0 - 0.34 * on(tri(p.y, 3.0), 0.008, aa) - 0.10 * smoothstep(s - 0.35, s, abs(p.x));
    albedo = c;
  } else if (k == 21) albedo = grit(c, p, aa) * (0.96 + 0.08 * vnoise(p * 1.7));
  else if (k == 22) {
    float f = 1.0 - smoothstep(20.0, 80.0, dist), m = fbm3(p * 0.16 + 31.7), m1 = fbm3(p * 0.017);
    c = mix(c * vec3(0.78, 0.9, 0.82), c * vec3(1.2, 1.05, 0.8), smoothstep(0.3, 0.7, m1));
    c *= 1.0 + (m - 0.5) * 0.4 + (vnoise(p * 1.9) - 0.5) * 0.28 * f + (vnoise(p * vec2(23.0, 13.0)) - 0.5) * 0.4 * (1.0 - smoothstep(0.012, 0.04, aa));
    albedo = c;
  } else if (k == 23 || k == 24) {
    // planting beds in December: mulch and leaves, with ivy or grasses in patches
    float m = fbm3(p * 0.35 + 11.0), f = 1.0 - smoothstep(0.01, 0.06, aa);
    c = mix(c, k == 23 ? ${e("#5F6E36")} : ${e("#A98F5E")}, smoothstep(0.42, 0.62, m) * 0.75);
    albedo = c * (0.78 + 0.44 * vnoise(p * 3.1)) * (1.0 + f * 0.6 * (vnoise(p * vec2(19.0, 29.0)) - 0.5));
  } else if (k == 25) albedo = wet(c * (0.85 + 0.3 * vnoise(p * 0.12)), p);
  else if (k == 26) { albedo = wet(c, p * 2.0); emissive += vec3(0.05, 0.10, 0.12) * uNight; }
  else if (k == 27) {
    // the pond walk: brown exposed aggregate
    float f = 1.0 - smoothstep(0.008, 0.03, aa);
    albedo = grit(c, p, aa) * (1.0 + f * 0.5 * (vnoise(p * 61.0) - 0.5));
  } else if (k == 28) {
    // brown pavers between pale bands that run with the plaza (s: the angle of its axis)
    vec2 q = mat2(cos(s), -sin(s), sin(s), cos(s)) * p;
    float b = max(on(tri(q.x, 3.3), 0.16, aa), on(tri(q.y, 3.3), 0.16, aa));
    albedo = mix(brick(c, q, vec2(0.3, 0.15), aa), grit(${e("#CFC9BD")}, p, aa), b);
  } else if (k == 29) {
    float b = max(on(tri(p.y, 4.4), 0.45, aa), on(tri(p.x + 1.0, 5.6), 0.22, aa));
    albedo = mix(brick(c, p, vec2(0.3, 0.15), aa), grit(${e("#C9C4B8")}, p, aa), b);
  } else if (k == 30) albedo = c * (0.95 + 0.08 * vnoise(p * 0.8)) * (1.0 + (1.0 - smoothstep(0.01, 0.04, aa)) * 0.35 * (vnoise(p * 43.0) - 0.5));
  else if (k == 31) {
    // trowelled skatepark concrete: cloudy, stained, saw cuts
    c *= 0.86 + 0.2 * fbm3(p * 0.6) + 0.06 * vnoise(p * 5.0);
    albedo = c * (1.0 - 0.22 * max(on(tri(p.x + p.y * 0.27, 3.6), 0.008, aa), on(tri(p.y - p.x * 0.27, 3.6), 0.008, aa)));
  } else if (k == 32) albedo = c * (0.82 + 0.3 * hash2(vec2(floor(p.x / 0.14), s))) * (1.0 - 0.5 * on(tri(p.x, 0.14), 0.008, aa)) * (0.9 + 0.2 * vnoise(p * vec2(3.0, 20.0)));
  else if (k == 33) albedo = grit(c, p, aa);
  else if (k == 34) albedo = brick(c, p, vec2(0.9, 0.6), aa);
  else if (k == 35) {
    // the splash pad: two rounds of coloured rings
    float r = min(length(p - vec2(2972.5, 916.6)), length(p - vec2(2980.0, 925.5)));
    vec3 a = mix(${e("#8FA9B5")}, ${e("#C2A58E")}, on(abs(r - 2.6), 1.1, aa));
    albedo = grit(mix(a, ${e("#B9C4C6")}, on(r, 1.1, aa)), p, aa) * (0.8 + 0.2 * smoothstep(0.3, 0.6, vnoise(p * 0.7)));
  } else if (k == 36) { vec2 q = p - vec2(2970.8, 903.4); albedo = brick(c, vec2(q.x + q.y * 0.4, q.y), vec2(0.9, 0.3), aa); }
  else albedo = c * (0.8 + 0.4 * vnoise(p * 13.0)) * (0.9 + 0.2 * vnoise(p * 0.8));
} else if (k == 0) albedo = c * (0.95 + 0.1 * vnoise(p * 0.9));
else if (k == 1) { albedo = c; emissive += c * s * uNight; }
else if (k == 2) {
  // rough ashlar, courses of uneven length
  float y = floor(p.y / 0.3), o = hash2(vec2(y, 3.0)) * 0.8, w = 0.55 + 0.5 * hash2(vec2(y, 8.0));
  vec2 g = vec2(tri(p.x + o, w), tri(p.y, 0.3));
  float f = 1.0 - smoothstep(0.03, 0.14, aa), id = hash2(vec2(floor((p.x + o) / w + 0.5), y));
  albedo = c * mix(0.97, (0.8 + 0.4 * id) * (0.9 + 0.2 * vnoise(p * 7.0)), f) * (1.0 - 0.45 * f * on(min(g.x, g.y), 0.012, aa));
} else if (k == 3) {
  // glazing s metres a bay, storeys of 3.2 m
  vec3 v = reflect(normalize(vWorld - uCamPos), n);
  float m = max(on(tri(p.x, s), 0.05, aa), on(tri(p.y, 3.2), 0.2, aa));
  albedo = mix(c + mix(uHorizon, uSkyMid, clamp(v.y * 2.0, 0.0, 1.0)) * 0.16, ${e("#4A4D50")}, m);
  emissive += vec3(1.0, 0.78, 0.5) * uNight * 0.55 * step(0.45, hash2(floor(vec2(p.x / (s * 4.0), p.y / 3.2)) + s * 13.0)) * (1.0 - m);
} else if (k == 4) {
  // the offices: black louvers on posts in front of the glass, storeys of 4.1 m
  vec3 v = reflect(normalize(vWorld - uCamPos), n);
  vec3 gl = c * (0.7 + 0.5 * hash2(floor(vec2(p.x / 3.0, p.y / 4.1)))) + mix(uHorizon, uSkyMid, clamp(v.y * 2.0, 0.0, 1.0)) * 0.13;
  float m = max(on(tri(p.y, 0.46), 0.12, aa), max(on(tri(p.x, 3.0), 0.1, aa), on(tri(p.y, 4.1), 0.3, aa)));
  albedo = mix(gl, ${e("#1A1B1D")} * (1.0 + 0.5 * clamp(n.y + 0.5, 0.0, 1.0)), m);
  emissive += vec3(1.0, 0.78, 0.5) * uNight * 0.6 * step(0.4, hash2(floor(vec2(p.x / 6.0, p.y / 4.1)) + 3.0)) * (1.0 - m);
} else if (k == 5) albedo = mural(p, s, c);
else if (k == 6) {
  float f = vnoise(vWorld.xz * 5.0 + vWorld.y * 6.0) * 0.6 + vnoise(vWorld.xz * 13.0 - vWorld.y * 11.0) * 0.4;
  albedo = c * (0.5 + 0.9 * f);
} else if (k == 7) albedo = c * (0.9 + 0.2 * vnoise(p * 2.0)) + 0.06 * pow(1.0 - abs(dot(normalize(vWorld - uCamPos), n)), 2.0);
else if (k == 8) {
  // a plain front: s metres between window pairs, storeys of 3.1 m
  vec2 q = vec2(tri(p.x + s * 0.5, s), fract(p.y / 3.1) * 3.1);
  float w = on(q.x, s * 0.3, aa) * on(abs(q.y - 1.65), 0.85, aa), fr = on(abs(q.x - s * 0.15), 0.04, aa);
  vec3 v = reflect(normalize(vWorld - uCamPos), n);
  albedo = mix(c * (0.95 + 0.1 * vnoise(p * 0.6)) * (1.0 - 0.12 * on(tri(p.y, 3.1), 0.03, aa)), mix(vec3(0.03, 0.04, 0.05) + mix(uHorizon, uSkyMid, clamp(v.y * 2.0, 0.0, 1.0)) * 0.12, vec3(0.05), fr), w);
  emissive += vec3(1.0, 0.72, 0.42) * uNight * 0.5 * w * step(0.55, hash2(vec2(floor(p.x / s + 0.5), floor(p.y / 3.1)) + 5.0));
} else if (k == 9) albedo = brick(c, p, vec2(0.22, 0.075), aa);
else if (k == 10) albedo = c * (0.75 + 0.25 * odd(p.x * 4.0));
else if (k == 11) albedo = c * (0.7 + 0.6 * fbm3(p * 1.3)) * (1.0 - 0.3 * on(tri(p.x, 0.28), 0.05, aa));
else if (k == 13) {
  // brick flats: storeys of 3.15 m in pairs under a belt, tall windows every 2.05 m, here and there three bays of open balconies
  vec2 q = p / vec2(2.05, 3.15), g = fract(q) - 0.5;
  float bal = step(hash2(vec2(floor(q.x / 3.0), floor(q.y / 2.0)) + s * 7.0), 0.2);
  float w = on(abs(g.x) * 2.05, 0.62, aa) * on(abs(g.y - 0.04) * 3.15, 0.98, aa), open = on(abs(fract(q.x / 3.0) - 0.5) * 6.15, 2.75, aa) * on(abs(g.y) * 3.15, 1.32, aa);
  float fr = max(on(abs(g.x) * 2.05, 0.03, aa), on(abs(g.y + 0.1) * 3.15, 0.03, aa)), lit = step(0.6, hash2(floor(q) + s * 3.0));
  vec3 v = reflect(normalize(vWorld - uCamPos), n), sky = mix(uHorizon, uSkyMid, clamp(v.y * 2.0, 0.0, 1.0));
  vec3 wall = brick(c, p, vec2(0.2, 0.07), aa) * (1.0 - 0.28 * on(tri(p.y, 6.3), 0.16, aa)), gl = mix(vec3(0.035, 0.045, 0.055) + sky * 0.16, vec3(0.04), fr);
  float rail = step(g.y * 3.15, -0.35) * 0.5;
  vec3 deep = mix(c * 0.28 + sky * 0.07, vec3(0.16), rail);
  albedo = mix(mix(wall, gl, w), mix(wall, deep, open), bal);
  emissive += vec3(1.0, 0.72, 0.42) * uNight * 0.5 * lit * mix(w * (1.0 - fr), open * 0.6, bal);
} else {
  float w = vnoise(vec2(p.x * 7.0, p.y * 1.4 + uTime * 5.0)) * 0.6 + vnoise(vec2(p.x * 17.0, p.y * 3.0 + uTime * 8.0)) * 0.4;
  albedo = mix(c, vec3(0.75, 0.80, 0.82), smoothstep(0.35, 0.65, w)); emissive += vec3(0.1, 0.16, 0.2) * uNight * w;
}`})}function G(n){return z||=n.look.litMaterial({vertexColors:!0,transparent:!0,side:n.THREE.DoubleSide,vertexPars:"attribute vec4 aW; varying vec4 vP;",vertexMain:"vP = aW; vColor = pow(vColor, vec3(2.2));",fragmentPars:"varying vec4 vP;",fragmentMain:`
float ax = max(fwidth(vP.x), 1e-4), ay = max(fwidth(vP.y), 1e-4), h = vP.w;
int k = int(vP.z + 0.5);
#define LN(x, w, r, a) (clamp(((r) - abs(fract((x) / (w) + 0.5) - 0.5) * (w)) / (a) + 0.5, 0.0, 1.0) * min(1.0, 2.0 * (r) / (a)))
float post = LN(vP.x, 2.0, 0.03, ax), rail = clamp((0.03 - abs(vP.y - h + 0.03)) / ay + 0.5, 0.0, 1.0) * min(1.0, 0.06 / ay) + clamp((0.02 - abs(vP.y - 0.1)) / ay + 0.5, 0.0, 1.0) * min(1.0, 0.04 / ay);
float fill = k == 0 ? mix(LN(vP.x, 0.12, 0.009, ax), 0.15, smoothstep(0.03, 0.06, ax))
  : k == 1 ? mix(max(LN(vP.x, 0.05, 0.003, ax), LN(vP.y, 0.05, 0.003, ay)), 0.2, smoothstep(0.015, 0.035, ax))
  : mix(max(LN(vP.x + vP.y, 0.07, 0.003, ax + ay), LN(vP.x - vP.y, 0.07, 0.003, ax + ay)), 0.16, smoothstep(0.015, 0.035, ax));
albedo = vColor; alpha = min(1.0, max(max(post, rail), fill));
if (alpha < 0.03) discard;`})}var D=n=>[1,3,5].map(x=>parseInt(n.slice(x,x+2),16)/255);function O(n){let x=[],e=[],k=[],a=[],c=[],o=0,p=(s,v,h,m,i,r,A,u,d)=>(x.push(s,v,h),e.push(m[0],m[1],m[2]),k.push(u[0],u[1],u[2]),a.push(i,r,A,d),o++),l={steel:"#3B3D3F"};return{vx:p,rgb:D,tri:(s,v,h)=>c.push(s,v,h),get count(){return c.length},rail(s,v=1.07,h=0,m=l.steel){let i=D(m),r=0,A=-1,u=-1;s.forEach((d,b)=>{let P=s[Math.min(s.length-1,b+1)],w=s[Math.max(0,b-1)],M=Math.hypot(P[0]-w[0],P[2]-w[2])||1,q=[(P[2]-w[2])/M,0,(w[0]-P[0])/M];b&&(r+=Math.hypot(d[0]-s[b-1][0],d[2]-s[b-1][2]));let t=p(d[0],d[1],d[2],q,r,0,h,i,v),f=p(d[0],d[1]+v,d[2],q,r,v,h,i,v);b&&c.push(A,t,u,u,t,f),A=t,u=f})},mesh(s,v,h=!1){let{THREE:m}=n,i=new m.BufferGeometry;i.setAttribute("position",new m.Float32BufferAttribute(x,3)),i.setAttribute("normal",new m.Float32BufferAttribute(e,3)),i.setAttribute("color",new m.Float32BufferAttribute(k,3)),i.setAttribute("aW",new m.Float32BufferAttribute(a,4)),i.setIndex(o>65535?new m.Uint32BufferAttribute(c,1):new m.Uint16BufferAttribute(c,1)),i.computeBoundingSphere();let r=new m.Mesh(i,s);return r.name=v,r.matrixAutoUpdate=!1,h&&(r.userData.floor=!0),r}}}function U(n,x){let e=R(n),k=0;return e.solid=(a,c,o,p)=>n.collide.addPolygon(Float32Array.from(a),{top:c,bottom:o,id:`${x}:${k++}`,...p}),e.round=(a,c,o,p,l)=>n.collide.addCircle(a,c,o,{top:p,bottom:l,walkable:!1,id:`${x}:${k++}`},6),e.band=(a,c,o)=>{let p=Math.hypot(c[0]-a[0],c[1]-a[1])||1,l=-(c[1]-a[1])/p*o/2,s=(c[0]-a[0])/p*o/2;return[a[0]+l,a[1]+s,a[0]-l,a[1]-s,c[0]-l,c[1]-s,c[0]+l,c[1]+s]},e.lamp=(a,c,o,p=[1,0],l=4.6)=>{e.style(L.PLAIN,"#8F8C86"),e.walls($(a,c,.22,8),o-.4,o+.12),e.cap($(a,c,.22,8),o+.12),e.style(L.STEEL,"#2A2B2D"),e.walls($(a,c,.065,6),o+.1,o+l);let s=F(e.band([a-p[0]*.08,c-p[1]*.08],[a+p[0]*.78,c+p[1]*.78],.34));e.walls(s,o+l-.1,o+l),e.cap(s,o+l),e.style(L.LAMP,"#FFE9C4",2.4),e.cap(s,o+l-.1,!1),n.collide.addCircle(a,c,.16,{top:o+l,bottom:o-1,walkable:!1,id:`${x}:lamp${k++}`},6)},e.bench=(a,c,o,p,l=1.8,s="#7A5B3C",v=!0)=>{let h=(i,r)=>[a+p[0]*i-p[1]*r,c+p[1]*i+p[0]*r],m=(i,r,A,u,d,b)=>e.box(F([...h(i,A),...h(r,A),...h(r,u),...h(i,u)]),o+d,o+b);e.style(L.STEEL,"#2F3032");for(let i of[-l*.4,l*.4])m(i-.03,i+.03,-.2,.2,-.1,.4);e.style(L.PLAIN,s),m(-l/2,l/2,-.23,.2,.4,.46),v&&m(-l/2,l/2,.2,.25,.46,.85),e.solid(F([...h(-l/2,-.23),...h(l/2,-.23),...h(l/2,.25),...h(-l/2,.25)]),o+.46,o-.5)},e.stairs=({p:a,w:c,n:o,fl:p,lo:l,hi:s},v="#C4BFB3",h=L.CON,m=.7)=>{let i=[],r=[0];for(let t=0;t<a.length;t+=2)i.push([a[t],a[t+1]]);for(let t=1;t<i.length;t++)r.push(r[t-1]+Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]));let A=t=>{let f=1;for(;f<r.length-1&&r[f]<t;)f++;let[E,B]=[i[f-1],i[f]],y=(t-r[f-1])/(r[f]-r[f-1]),g=r[f]-r[f-1];return[E[0]+(B[0]-E[0])*y,E[1]+(B[1]-E[1])*y,(B[0]-E[0])/g,(B[1]-E[1])/g]},u=p.reduce((t,f)=>t+f[1]-f[0],0),d=(s-l)/o,b=[],P=0,w=0;for(let[t,f]of p){let E=Math.max(1,Math.round(o*(P+f-t)/u)-Math.round(o*P/u)),B=Math.round(o*P/u);t>w+.02&&b.push([w,t,B]);for(let y=0;y<E;y++)b.push([t+(f-t)*y/E,t+(f-t)*(y+1)/E,B+y+1]);P+=f-t,w=f}let M=r[r.length-1];M>w+.02&&b.push([w,M,o]),e.style(h,v);let q=[];for(let[t,f,E]of b){let B=Math.max(1,Math.ceil((f-t)/1.5));for(let y=0;y<B;y++){let g=A(t+(f-t)*y/B),C=A(t+(f-t)*(y+1)/B),N=l+d*E,W=c/2,T=F([g[0]-g[3]*W,g[1]+g[2]*W,g[0]+g[3]*W,g[1]-g[2]*W,C[0]+C[3]*W,C[1]-C[2]*W,C[0]-C[3]*W,C[1]+C[2]*W]);e.box(T,N-d-m,N),e.solid(T,N,N-1.5-m),y||q.push([g[0],N,g[1],g[2],g[3]]),f===M&&y===B-1&&q.push([C[0],N,C[1],C[2],C[3]])}}return q},e}var F=n=>{let x=0,e=n.length;for(let a=0;a<e;a+=2)x+=n[a]*n[(a+3)%e]-n[(a+2)%e]*n[a+1];if(x>0)return n;let k=[];for(let a=e-2;a>=0;a-=2)k.push(n[a],n[a+1]);return k};function V(n,x,e,k,a,c){let o=s=>{let v=Math.imul(c*131+s^2654435769,2246822507);return v^=v>>>13,v=Math.imul(v,3266489909),((v^v>>>16)>>>0)/4294967296},p=n.rgb(["#BDA671","#A99362","#8F9058","#CDB98A"][o(0)*4|0]),l=p.map(s=>s*.7);for(let s=0;s<11;s++){let v=(s+o(s+1))*.571,h=a*(.7+.5*o(s+20)),m=h*(.25+.45*o(s+40)),i=Math.cos(v),r=Math.sin(v),A=.05+.05*a,u=(w,M,q,t)=>n.vx(x+i*w-r*M,e+q,k+r*w+i*M,[i*.4,.9,r*.4],w,q,L.LEAF,t,0),d=u(.05,-A,-.08,l),b=u(.05,A,-.08,l),P=u(m,0,h,p);n.tri(d,b,P),n.tri(b,d,P)}}export{L as a,H as b,G as c,O as d,U as e,F as f,V as g};
