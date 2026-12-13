import*as $ from"./three-BUNLGHZA.js";var _={PLAIN:0,CONC:1,FLOOR:2,METAL:3,TREAD:4,SUITE:5,SIGN:6,LAMP:7,GLOW:8,PETAL:9,BELT:10,BLOCK:11,HALO:12,RIBBON:13,COLUMN:14,SCREEN:15,FIELD:16,WOOD:17,CLOTH:18,SKY:19,TOWER:20,LAND:21},r0={PANE:0,RAIL:1,FILM:2,GLARE:3},J="attribute vec4 aK; varying vec4 vK; varying vec3 vP;",j="vK = aK; vP = transformed;",n0=`
  float ln(float d, float h, float p) { return clamp((h - d) / max(p, 1e-4) + 0.5, 0.0, 1.0) * min(1.0, 2.0 * h / max(p, 1e-4)); }
  float per(float x, float s) { return abs(fract(x / s + 0.5) - 0.5) * s; }
  float tri(vec2 q, float s, float h, float p) { return max(ln(per(q.y, s), h, p), max(ln(per(q.x * 0.866 + q.y * 0.5, s), h, p), ln(per(q.x * 0.866 - q.y * 0.5, s), h, p))); }
  vec3 film() { vec3 s = mix(uHorizon, uSkyMid, 0.35); return mix(s, vec3(luma(s)), 0.55) * 1.25; }
`,f0=`
  int k = int(vK.x + 0.5);
  vec2 q = vK.yz, qx = dFdx(q), qy = dFdy(q), fw = abs(qx) + abs(qy);
  float px = max(fw.x, fw.y);
  vec3 an = abs(normalize(vNormalW));
  vec2 g = an.y > 0.5 ? vP.xz : an.x > 0.5 ? vP.zy : vP.xy;
  if (k == 1) {
    albedo *= 0.86 + 0.26 * fbm3(g * 0.9) - 0.16 * max(ln(per(g.x, 3.0), 0.015, fwidth(g.x)), ln(per(g.y, 3.0), 0.015, fwidth(g.y)));
  } else if (k == 2) {
    float gl = 1.0 - abs(dot(n, normalize(uCamPos - vWorld)));
    albedo *= 0.88 + 0.2 * fbm3(g * 0.35) - 0.2 * max(ln(per(g.x, 6.0), 0.012, fwidth(g.x)), ln(per(g.y, 6.0), 0.012, fwidth(g.y)));
    albedo += 0.12 * gl * gl * gl * (0.6 + 0.6 * vnoise(g * 0.6));
  } else if (k == 3) {
    float r = abs(fract(q.x / 0.5) - 0.5) * 2.0;
    albedo *= mix(0.76 + 0.34 * smoothstep(0.25, 0.7, r), 0.95, clamp(fw.x * 2.8, 0.0, 1.0)) * (1.0 - 0.3 * ln(per(q.y, 9.0), 0.05, fw.y));
    if (vK.w > 0.5) albedo = vColor * (0.45 + 2.4 * tri(q, 4.6, 0.14, px) + 1.2 * tri(q.yx + 2.0, 2.9, 0.07, px));
  } else if (k == 4) {
    float e = vK.w - abs(q.x), a = clamp((0.6 - e) / max(fw.x, 1e-3) + 0.5, 0.0, 1.0);
    albedo *= mix(0.62, 1.12, a) * (0.9 + 0.2 * fbm3(g * 1.3));
    albedo = mix(albedo, vec3(0.75, 0.72, 0.6), a * 0.7 * ln(abs(q.y - 0.04), 0.035, fw.y));
  } else if (k == 5) {
    float c = floor(q.x / 4.6), f = fract(q.x / 4.6), h = hash2(vec2(c, 7.0));
    vec3 room = mix(vec3(0.17, 0.125, 0.085), vec3(0.11, 0.115, 0.125), step(0.6, h)) * (0.35 + 0.9 * q.y) * (0.55 + 0.6 * hash2b(vec2(c, 2.0)));
    room = mix(room, vec3(1.5, 1.2, 0.8), ln(abs(q.y - 0.93), 0.016, fw.y) * step(abs(f - 0.5), 0.3));
    room = mix(room, mix(vec3(0.25, 0.6, 1.2), vec3(1.2, 0.3, 0.25), step(0.5, hash2(vec2(c, floor(uTime * 0.2))))), step(abs(f - 0.4), 0.1) * step(abs(q.y - 0.63), 0.07));
    room *= 1.0 - 0.9 * step(q.y, 0.13 + 0.09 * step(0.25, fract(q.x * 1.6)));
    emissive = room * 0.3 * (1.0 - ln(0.5 - abs(f - 0.5), 0.025, fw.x / 4.6)); albedo = vec3(0.03);
  } else if (k == 6) {
    vec3 t = texture2D(uAtlas, q).rgb; albedo *= t; emissive = t * vK.w;
  } else if (k == 7) {
    emissive = vColor * vK.w; albedo = vec3(0.0);
  } else if (k == 8) {
    float l = max(ln(per(q.x, 3.2), 0.09, fw.x), ln(per(q.y, 3.2), 0.09, fw.y));
    emissive = film() * (0.8 + 0.25 * vnoise(q * 0.15)) * (1.0 - 0.8 * l); albedo *= 0.15;
  } else if (k == 9) {
    float l = tri(q, 4.2, 0.13, px * 1.1);
    emissive = film() * (0.82 + 0.2 * vnoise(q * 0.12 + 9.0)) * (1.0 - 0.75 * l) * (1.0 - 0.4 * ln(q.x, 0.5, fw.x)) + vec3(0.012, 0.013, 0.016) * uNight; albedo = vec3(0.10) * (1.0 - l);
  } else if (k == 10) {
    float s = per(q.y + uTime * 0.6, 0.4); albedo *= 1.0 - 0.6 * ln(s, 0.03, fw.y) - 0.25 * ln(per(q.x, 0.06), 0.012, fw.x);
    albedo = mix(albedo, vec3(0.8, 0.6, 0.1), ln(abs(abs(q.x) - vK.w), 0.03, fw.x));
  } else if (k == 11) {
    vec2 s = vec2(0.4, 0.2), c = g / s; c.x += 0.5 * mod(floor(c.y), 2.0); vec2 f = abs(fract(c) - 0.5);
    albedo *= 0.95 + 0.08 * hash2(floor(c)) - 0.18 * max(ln((0.5 - f.x) * s.x, 0.006, fwidth(g.x)), ln((0.5 - f.y) * s.y, 0.006, fwidth(g.y)));
  } else if (k == 12) {
    float u = fract(q.x), t = uTime * 0.05, d = abs(fract(q.x * 1.0 - q.y * 0.12 + t) - 0.5) * 2.0, e = abs(fract(q.x * 2.0 + q.y * 0.2 - t * 1.4) - 0.5) * 2.0;
    vec3 c = mix(vec3(0.012, 0.014, 0.022), vec3(0.55, 0.015, 0.03), smoothstep(0.55, 0.95, d));
    c = mix(c, vec3(0.02, 0.09, 0.30), smoothstep(0.7, 1.0, e) * 0.9);
    c += vec3(0.5) * smoothstep(0.985, 1.0, d) + vec3(0.9, 0.05, 0.08) * step(0.965, q.y) + vec3(0.9, 0.05, 0.08) * step(q.y, 0.03);
    vec4 m = texture2D(uBoard, vec2(u, 1.0 - (1.0 - q.y) * 0.4218));
    emissive = mix(c, m.rgb, m.a) * 0.95; albedo = vec3(0.0);
  } else if (k == 13) {
    vec4 m = texture2D(uBoard, vec2(fract(q.x / 46.0), 0.5605 - (1.0 - q.y) * 0.0625));
    float d = abs(fract(q.x / 23.0 - uTime * 0.07) - 0.5) * 2.0;
    vec3 c = mix(vec3(0.012, 0.016, 0.03), vec3(0.5, 0.012, 0.025), smoothstep(0.35, 0.9, d) * (0.5 + 0.5 * step(0.5, fract(q.x * 0.8 + q.y * 0.6))));
    emissive = mix(c, m.rgb, m.a) * 0.9; albedo = vec3(0.0);
  } else if (k == 14) {
    float d = abs(fract(q.y * 1.5 + abs(q.x - 0.5) * 0.7 - uTime * 0.12) - 0.5) * 2.0;
    vec3 c = mix(vec3(0.02, 0.03, 0.08), vec3(0.55, 0.012, 0.03), smoothstep(0.2, 0.9, q.y * 0.6 + d * 0.4));
    c += vec3(0.5, 0.45, 0.4) * smoothstep(0.93, 1.0, d);
    vec4 m = texture2D(uBoard, vec2(0.703 * q.y, 0.4218 - 0.375 * q.x));
    emissive = mix(c, m.rgb, m.a) * 0.95; albedo = vec3(0.0);
  } else if (k == 15) {
    float d = abs(fract((vP.z - vP.y * 0.7) / 17.0 - uTime * 0.04) - 0.5) * 2.0;
    vec3 c = mix(vec3(0.5, 0.012, 0.03), vec3(0.015, 0.06, 0.26), smoothstep(-4.0, 30.0, vP.z + vP.y * 0.8 - 14.0 + 9.0 * d)) * (0.55 + 0.6 * d) + 0.35 * smoothstep(0.975, 1.0, d);
    emissive = mix(c, vec3(1.0), texture2D(uAtlas, q).r) * 0.9; albedo = vec3(0.0);
  } else if (k == 16) {
    const float YD = 0.9144, X = 54.864, Z = 24.384;
    vec2 a = abs(q);
    float t = fbm3(q * 0.28) + 0.5 * vnoise(q * 9.0) * clamp(1.5 - px * 12.0, 0.0, 1.0);
    albedo = vec3(0.175, 0.275, 0.088) * (0.72 + 0.42 * t);
    float w = 0.0, o = max(a.x - X, a.y - Z), in_ = step(a.y, Z);
    float ow = max(fwidth(o), 1e-4); w = clamp(o / ow + 0.5, 0.0, 1.0) * clamp((1.83 - o) / ow + 0.5, 0.0, 1.0);
    if (o < 0.0) {
      if (a.x < 45.9) {
        w = max(w, ln(per(q.x, 5.0 * YD), 0.06, fw.x));
        w = max(w, ln(per(q.x, YD), 0.05, fw.x) * max(ln(abs(a.y - 2.82), 0.3, fw.y), ln(abs(a.y - Z + 0.45), 0.3, fw.y)));
        float c = floor(q.x / (10.0 * YD) + 0.5), r = (q.x - c * 10.0 * YD) * sign(q.y), v = (Z - 6.4 - a.y) / 1.83;
        if (abs(c) < 4.5 && v > 0.0 && v < 1.0 && abs(r) > 0.2 && abs(r) < 1.5) {
          float digit = r > 0.0 ? 0.0 : 5.0 - abs(c), u = r > 0.0 ? (r - 0.2) / 1.3 : (r + 1.5) / 1.3;
          w = max(w, textureGrad(uAtlas, vec2((digit + u) * 0.03125, 0.0625 * v), qx * vec2(0.024, 0.034), qy * vec2(0.024, 0.034)).r);
        }
      }
      float u = q.y * sign(q.x) / 33.0 + 0.5, v = (a.x - 47.7) / 5.2;
      if (abs(u - 0.5) < 0.5 && v > 0.0 && v < 1.0) w = max(w, textureGrad(uAtlas, vec2(0.21875 + u * 0.1875, 0.0625 * v), qx.yx * vec2(0.0057, 0.012), qy.yx * vec2(0.0057, 0.012)).r);
      w = max(w, ln(abs(a.x - 45.72), 0.1, fw.x));
      w = max(w, ln(abs(a.x - 43.9), 0.05, fw.x) * ln(a.y, 0.45, fw.y));
    }
    albedo = mix(albedo, vec3(0.72, 0.74, 0.7), w * 0.94);
    albedo = mix(albedo, vec3(0.6, 0.5, 0.04), 0.7 * ln(abs(o - 3.7), 0.05, px) * step(per(q.x + q.y, 1.4), 0.45));
  } else if (k == 17) {
    albedo *= 0.8 + 0.35 * hash2(vec2(floor(q.x / 0.18), 3.0)) - 0.35 * ln(per(q.x, 0.18), 0.008, fw.x) + 0.12 * (vnoise(vec2(q.x * 30.0, q.y * 2.0)) - 0.5);
  } else if (k == 18) {
    float d = fract(q.y * 2.5 + abs(q.x - 0.5) * 1.2);
    albedo = mix(albedo, vec3(0.75, 0.73, 0.7), step(abs(d - 0.5), 0.05) + step(0.93, max(abs(q.x - 0.5) * 2.0, 0.0)));
    albedo *= 0.85 + 0.2 * vnoise(vec2(q.x * 5.0, 2.0));
  } else if (k > 18) {
    vec3 d = normalize(vWorld - uCamPos); float day = 1.0 - uNight;
    vec3 hz = horizonColor(d), sky = mix(mix(hz, uSkyMid, smoothstep(0.0, 0.22, d.y)), uSkyTop, smoothstep(0.2, 0.9, d.y));
    if (k == 19) albedo = sky;
    else if (k == 20) {
      vec2 s = vec2(3.2, 3.7), c = floor(q / s), f = fract(q / s); float far = clamp(max(fwidth(q.x), fwidth(q.y)) * 0.5 - 0.3, 0.0, 1.0);
      float win = mix(step(0.18, f.x) * step(0.3, f.y) * step(f.y, 0.86), 0.45, far) * step(0.02, 1.0 - abs(n.y));
      float sun = 0.55 + 0.5 * max(dot(n, uSunDirSky), 0.0);
      albedo = vColor * sun * mix(0.03, 1.0, day) * mix(1.0, 0.5, win) + win * sky * 0.18;
      albedo += win * mix(step(0.62, hash2(c + vK.w)), 0.38, far) * vec3(1.0, 0.75, 0.42) * 0.85 * uNight;
      albedo = mix(albedo, hz, 0.16 + 0.2 * smoothstep(300.0, 1600.0, distance(vWorld, uCamPos)));
    } else albedo = mix(vColor * mix(0.05, 0.9, day), hz, smoothstep(120.0, 900.0, distance(vWorld, uCamPos)));
    emissive = albedo; albedo = vec3(0.0);
  }
  bool hall = k == 2 || k == 11 || k != 4 && vP.y < 25.6 && length(vP.xz / vec2(97.0, 74.0)) > 1.0, turf = abs(vP.x) < 61.0 && abs(vP.z) < 37.5 && vP.y < 14.0;
  albedo *= mix(1.0, k == 16 ? 1.65 : turf ? 1.2 : hall ? 0.85 : k == 3 ? 0.06 : 0.13, uDusk);`,c0=`
  float f = fract(vK.y), far = clamp(fwidth(vK.y) * 3.2 - 0.6, 0.0, 1.0), x = abs(f - 0.5), y = vK.z;
  bool back = vK.w < 0.5;
  vec3 al = normalize(cross(vec3(0.0, 1.0, 0.0), n) + 1e-5), at = vWorld;   // along the row; at: the middle of this seat
  if (vK.w < 1.5) { at -= al * (f - 0.5) * 0.52 * sign(dot(al, dFdx(vWorld)) * dFdx(vK.y) + dot(al, dFdy(vWorld)) * dFdy(vK.y)); at.y += back ? 0.45 - 0.86 * y : 0.03 - 0.3 * y; }
  if (distance(at, uCamPos) < 3.0) discard;
  float b = back ? (y - 0.46) / 0.54 : y;                       // 0..1 up the shell itself; below it the back strip is legs
  vec2 c = vec2(x - 0.34, max(b - 0.72, 0.28 - b) - 0.0) ;
  bool on = b > 0.0 && x < 0.455 && !(c.x > 0.0 && c.y > 0.0 && length(c / vec2(0.115, 0.28)) > 1.0), leg = back && b <= 0.0 && x > 0.46;
  if (vK.w < 1.5 && far < 0.6 && !on && !leg) discard;
  if (vK.w > 1.5) {} else if (leg) albedo = vec3(0.05); else {
    albedo *= 0.93 + 0.14 * hash2(vec2(floor(vK.y), floor(vP.y * 7.0)));
    albedo *= back ? 0.8 + 0.28 * b : 0.72 + 0.2 * b;
    albedo *= mix(1.0 - 0.25 * smoothstep(0.36, 0.455, x), 0.74, far);
    if (far >= 0.6 && back && b <= 0.0) albedo *= 0.3;
  }
  albedo *= 1.0 - 0.8 * uDusk;`,x0=`
  vec2 id = floor(instanceMatrix[3].xz * 7.0);
  float h1 = texelFetch(uNoise, ivec2(mod(id, 256.0)), 0).r, h2 = texelFetch(uNoise, ivec2(mod(id * 3.0 + 17.0, 256.0)), 0).r;
  float beat = abs(fract(uTime * (0.22 + 0.2 * h1) + h2) - 0.5) * 2.0, up = step(0.93, h1) * smoothstep(0.3, 0.8, beat);
  if (distance((modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz + vec3(0.0, 0.8, 0.0), uCamPos) < 3.0) transformed *= 0.0;   // as the seats
  else if (aP == 3.0) transformed = vec3(position.x * 1.1, mix(position.y, 1.75 - position.y * 0.55, up), position.z * mix(1.0, 0.4, up));   // arms: in the lap, or up
  transformed.x += (beat - 0.5) * 0.05 * max(0.0, position.y - 0.4);
  if (aP == 1.0 || aP == 3.0) vColor = mix(mix(vec3(0.62, 0.36, 0.23), vec3(0.16, 0.075, 0.04), step(0.5, h2)), vec3(0.36, 0.19, 0.11), step(0.75, h1));
  if (aP == 2.0) vColor = mix(vec3(0.03, 0.04, 0.08), vec3(0.12, 0.11, 0.09), step(0.6, h2));
  if (aP == 4.0) vColor = mix(vec3(0.02, 0.013, 0.01), vColor, step(0.7, h2));
  float tall = instanceMatrix[1].y;
  if (tall > 1.5) {
    vec3 p = position;
    if (aP == 2.0) transformed = p.z < -0.46 || p.z > -0.4 && p.z < 0.0 ? vec3(p.x, p.y, p.z + 0.42) : vec3(p.x, 0.88 + p.z, 0.52 - p.y);
    else if (aP == 3.0) transformed = p.x * (h1 - 0.3) > 0.0 ? vec3(p.x, 1.2 + p.z, 0.76 - p.y) : p + vec3(0.0, 0.35, 0.0);
    else transformed.y += 0.36;
    transformed.y *= (tall - 1.0) / tall;
  } else vColor *= 1.0 - 0.72 * uDusk;`;function v0(R,c,P,u=!0){let y=F=>R.look.litMaterial({...F,vertexMain:F.vertexMain.replace("uDusk",u?"uNight":"0.0"),fragmentMain:F.fragmentMain?.replace("uDusk",u?"uNight":"0.0")}),D="varying vec4 vK; varying vec3 vP;"+n0;return{big:y({vertexColors:!0,vertexPars:J,vertexMain:j,fragmentPars:D+"uniform sampler2D uBoard, uAtlas;",fragmentMain:f0,uniforms:{uBoard:c,uAtlas:P}}),seat:y({vertexColors:!0,side:$.DoubleSide,vertexPars:J,vertexMain:j,fragmentPars:D,fragmentMain:c0}),crowd:y({vertexPars:"attribute float aP; uniform float uNight;",vertexMain:x0}),glass:y({vertexColors:!0,side:$.DoubleSide,transparent:!0,depthWrite:!1,vertexPars:J,vertexMain:j,fragmentPars:D,fragmentMain:`
      vec2 q = vK.yz, fw = fwidth(q);
      if (vK.x < 0.5) { alpha = 0.16 + 0.75 * max(ln(per(q.x, 2.4), 0.04, fw.x), ln(per(q.y, 3.3), 0.04, fw.y)); albedo *= 0.5; emissive = film() * 0.05; }
      else if (vK.x < 1.5) {
        float a = max(ln(per(q.x, 1.6), 0.03, fw.x), ln(abs(q.y - vK.w), 0.06, fw.y)), m = max(ln(per(q.y, 0.11), 0.004, fw.y), ln(per(q.x, 0.11), 0.004, fw.x));
        alpha = max(a, m * 0.8); albedo *= 1.0 - 0.6 * uDusk; if (alpha < 0.02) discard;
      } else if (vK.x > 2.5) {
        vec2 g = 1.0 - q * q; alpha = pow(max(g.x * g.y, 0.0), 2.5) * (0.22 + 0.4 * uNight); albedo = vec3(0.0); emissive = vec3(0.95, 0.98, 1.0);
      } else {
        float l = max(ln(per(q.x, 7.4), 0.16, fw.x), ln(per(q.y, 4.1), 0.11, fw.y));
        alpha = mix(0.4, 1.0, l); albedo *= 0.5; emissive = mix(film() * 0.75, film() * 0.35, l);
      }`})}}function m0(){let R=document.createElement("canvas");R.width=1024,R.height=512;let c=R.getContext("2d"),P=new $.CanvasTexture(R);P.colorSpace=$.SRGBColorSpace,P.wrapS=$.RepeatWrapping,P.anisotropy=4;let u=(F,b=800)=>{c.font=`${b} ${F}px "Helvetica Neue", Arial, system-ui, sans-serif`},y=(F,b,N,k,O="#fff",z="center",I)=>{u(k,I),c.textAlign=z,c.textBaseline="middle",c.fillStyle=O,c.fillText(F,b,N)},D="";return{tex:P,draw(F=Date.now(),b=null){let N=Math.floor(F/1e3),k=900-N%900,O=1+Math.floor(N/900)%4,z=b?b.t:`${Math.floor(k/60)}:${String(k%60).padStart(2,"0")}`,I=b?b.half>2?"EXTRA TIME":`HALF ${b.half}`:`QUARTER ${O}`,G=`${z} ${I} ${b?.a} ${b?.b}`;if(G!==D){D=G,c.clearRect(0,0,1024,512),y("ATLANTA",270,82,112),c.fillStyle="#C8102E",c.fillRect(48,146,444,8),y("WELCOME TO THE CITY IN THE FOREST",270,176,22,"#E6E2DA","center",600),c.fillStyle="rgba(4,6,12,.82)",c.fillRect(580,14,404,188),c.fillStyle="#C8102E",c.fillRect(580,14,404,6),y(z,782,92,118),y("HOME",640,170,26,"#C9C4BB","center",700),y(String(b?b.a:0),708,168,46),y(b?`H${b.half}`:`Q${O}`,782,170,34,"#F2B632"),y(String(b?b.b:0),856,168,46),y("GUEST",926,170,26,"#C9C4BB","center",700);for(let[H,Z]of[[130,"ATLANTA"],[390,z],[640,"MAKE SOME NOISE"],[890,I]])y(Z,H,241,25,H===390?"#F2B632":"#fff");y("ATLANTA",306,398,125),y(z,656,396,40),c.fillStyle="#fff",c.fillRect(606,424,100,4),P.needsUpdate=!0}}}}function d0(R=2048,c=1024){let P=document.createElement("canvas");P.width=R,P.height=c;let u=P.getContext("2d"),y=new $.CanvasTexture(P),D=new Map;y.colorSpace=$.SRGBColorSpace,y.anisotropy=8,u.fillStyle="#000",u.fillRect(0,c-64,R,64),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font="900 66px Rockwell, Georgia, serif";for(let k=0;k<6;k++)u.fillText(String(k),k*64+32,c-29,54);u.textBaseline="alphabetic",u.font='800 84px "Helvetica Neue", Arial, system-ui, sans-serif',u.fillText("ATLANTA",640,c-2,380),u.textBaseline="middle";let F={},b=0;function N(k,O,z,I="#1B1D20",G="#fff",H=64,Z=.7){let X=k+I+G+H,W=H,L=Math.min(R,Math.round(H*O/z));if(D.has(X))return D.get(X);let Y=F[H];(!Y||Y.x+L>R)&&(Y=F[H]={x:0,y:b},b+=W);let{x:Q,y:r}=Y;if(r+W>c-64)return console.warn(`stadium: no room for the sign "${k}"`),[0,0,0,0];u.fillStyle=I,u.fillRect(Q,r,L,W),u.fillStyle=G;let i=W*Z,x=()=>{u.font=`700 ${i}px "Helvetica Neue", Arial, system-ui, sans-serif`};for(x();i>10&&u.measureText(k).width>L*.9;x())i-=2;u.fillText(k,Q+L/2,r+W*.54);let m=[(Q+.5)/R,1-(r+W-.5)/c,(Q+L-.5)/R,1-(r+.5)/c];return Y.x+=L,D.set(X,m),y.needsUpdate=!0,m}return{tex:y,sign:N}}import*as q from"./three-BUNLGHZA.js";var U=(R,c,P)=>R.map((u,y)=>u+(c[y]-u)*P);function h0(R,c,P,u,y){let D=new Map,F=r=>{let i=D.get(r);if(!i){let x=R.look.lin(r);D.set(r,i=[x.r,x.g,x.b])}return i};function b(){let r=[],i=[],x=[],m=[],d=[],f=0,C=0,E=[1,1,1],p=0,A={style(e,o="#FFFFFF",l=0,s=1){C=e;let a=F(o);return E=s===1?a:[a[0]*s,a[1]*s,a[2]*s],p=l,A},quad(e,o,l,s,a,t,v){let n=(o[1]-e[1])*(l[2]-e[2])-(o[2]-e[2])*(l[1]-e[1]),w=(o[2]-e[2])*(l[0]-e[0])-(o[0]-e[0])*(l[2]-e[2]),T=(o[0]-e[0])*(l[1]-e[1])-(o[1]-e[1])*(l[0]-e[0]),S=Math.hypot(n,w,T);S<1e-6&&(n=(l[1]-e[1])*(s[2]-e[2])-(l[2]-e[2])*(s[1]-e[1]),w=(l[2]-e[2])*(s[0]-e[0])-(l[0]-e[0])*(s[2]-e[2]),T=(l[0]-e[0])*(s[1]-e[1])-(l[1]-e[1])*(s[0]-e[0]),S=Math.hypot(n,w,T)||1);let B=a&&n*a[0]+w*a[1]+T*a[2]<0?-1:1,g=[e,o,l,s];for(let h=0;h<4;h++){let M=g[h],K=v?v[h]:1;r.push(M[0],M[1],M[2]),i.push(n*B/S,w*B/S,T*B/S),x.push(E[0]*K,E[1]*K,E[2]*K),m.push(C,t?t[h][0]:0,t?t[h][1]:0,p)}B>0?d.push(f,f+1,f+2,f,f+2,f+3):d.push(f,f+2,f+1,f,f+3,f+2),f+=4},wall(e,o,l,s,a,t={}){let v=Math.hypot(o[0]-e[0],o[1]-e[1]),n=t.u||0,w=t.dir?[a[0],0,a[1]]:[a[0]-(e[0]+o[0])/2,0,a[1]-(e[1]+o[1])/2],T=t.uv?[[t.uv[0],t.uv[1]],[t.uv[2],t.uv[1]],[t.uv[2],t.uv[3]],[t.uv[0],t.uv[3]]]:[[n,t.unit?0:l],[n+v,t.unit?0:l],[n+v,t.unit?1:s],[n,t.unit?1:s]];A.quad([e[0],l,e[1]],[o[0],l,o[1]],[o[0],s,o[1]],[e[0],s,e[1]],w,T,t.dims&&[t.dims[0],t.dims[0],t.dims[1],t.dims[1]])},flat(e,o,l,s,a,t=1,v){A.quad([e[0],a,e[1]],[o[0],a,o[1]],[l[0],a,l[1]],[s[0],a,s[1]],[0,t,0],v)},block(e,o,l,s={}){let a=[e.reduce((t,v)=>t+v[0],0)/e.length,e.reduce((t,v)=>t+v[1],0)/e.length];if(e.forEach((t,v)=>{let n=e[(v+1)%e.length];A.wall(t,n,o,l,[t[0]+n[0]-a[0],t[1]+n[1]-a[1]])}),s.top!==!1)for(let t=2;t<e.length;t+=2)A.flat(e[0],e[t-1],e[t],e[t+1]||e[t],l);if(s.under)for(let t=2;t<e.length;t+=2)A.flat(e[0],e[t-1],e[t],e[t+1]||e[t],o,-1)},bar(e,o,l,s=l){let a=[o[0]-e[0],o[1]-e[1],o[2]-e[2]],t=Math.hypot(...a),v=Math.abs(a[1])/t>.95?[1,0,0]:[0,1,0],n=[a[1]*v[2]-a[2]*v[1],a[2]*v[0]-a[0]*v[2],a[0]*v[1]-a[1]*v[0]],w=Math.hypot(...n);n=n.map(g=>g/w);let T=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]].map(g=>g/t),S=(g,h,M)=>[g[0]+(n[0]*l*h+T[0]*s*M)/2,g[1]+(n[1]*l*h+T[1]*s*M)/2,g[2]+(n[2]*l*h+T[2]*s*M)/2],B=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let g=0;g<4;g++){let h=B[g],M=B[(g+1)%4],K=[h[0]+M[0],h[1]+M[1]];A.quad(S(e,...h),S(e,...M),S(o,...M),S(o,...h),[0,1,2].map(V=>n[V]*K[0]+T[V]*K[1]))}},mesh(e,o,l=0){let s=new q.BufferGeometry;s.setAttribute("position",new q.BufferAttribute(Float32Array.from(r),3)),s.setAttribute("normal",new q.BufferAttribute(Int8Array.from(i,(t,v)=>Math.round(t*127)),3,!0)),s.setAttribute("color",new q.BufferAttribute(Float32Array.from(x),3)),s.setAttribute("aK",new q.BufferAttribute(Float32Array.from(m),4)),s.setIndex(new q.BufferAttribute(Uint32Array.from(d),1));let a=new q.Mesh(s,o);return a.name=`${u}:${e}`,a.renderOrder=l,a.frustumCulled=!1,P.add(a),A.tris=d.length/3,r.length=i.length=x.length=m.length=d.length=0,a}};return A}let N=b(),k=b(),O=b(),z=(r,i,x,m,d=1,f=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,E])=>[r+(d*x*C-f*m*E)/2,i+(f*x*C+d*m*E)/2]);function I(r,i,x,m,d,f,C,E,p={}){let A=Math.hypot(C,E),e=[E/A,-C/A],o=y.sign(r,d,f,p.bg,p.fg,p.px,p.size),l=[i-e[0]*d/2,x-e[1]*d/2],s=[i+e[0]*d/2,x+e[1]*d/2];N.style(p.kind??_.SIGN,"#FFFFFF",p.glow??.45).wall(l,s,m,m+f,[C,E],{dir:1,uv:[o[0],o[1],o[2],o[3]]})}let G=[],H=c.origin.y;function Z(r,i,x,m=!0,d){let f=E=>{let p=new Float32Array(E.length*2);return E.forEach((A,e)=>{let o=c.toWorld(A[0],0,A[1]);p[e*2]=o.x,p[e*2+1]=o.z}),p},C=`interior:${u}:${G.length}`;G.push(C),R.collide.addPolygon(f(r),{bottom:H+i,top:H+x,walkable:m,id:C,holes:d?.map(f)})}let X=(r,i,x,m,d=.1)=>{let f=Math.hypot(i[0]-r[0],i[1]-r[1])||1;Z(z((r[0]+i[0])/2,(r[1]+i[1])/2,f,d,(i[0]-r[0])/f,(i[1]-r[1])/f),x,m,!1)},W=(r,i,x,m=1.1,d)=>{O.style(r0.RAIL,"#8B9096",m-.03).wall(r,i,x,x+m,[1,.01],{dir:1,uv:[0,0,Math.hypot(i[0]-r[0],i[1]-r[1]),m]}),d||X(r,i,x-.3,x+m)},L=[];function Y(r,i,x,m,d,f,C,E,p=[.6,.6],A){let e=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.hypot(m[0]-x[0],m[1]-x[1]),l=[x[0]+m[0]-r[0]-i[0],x[1]+m[1]-r[1]-i[1]],s=Math.hypot(...l)/2,a=[l[0]/s/2,l[1]/s/2];N.style(_.TREAD,"#A09E98",A??e/2,E),N.flat(r,i,m,x,d,1,[[-e/2,0],[e/2,0],[e/2,s],[-e/2,s]]),f&&N.style(_.TREAD,"#8C8A84",A??e/2,E*.9).wall(r,i,d-f,d,[-a[0],-a[1]],{dir:1,uv:[-e/2,.5,e/2,.5]});let t=(e+o)/2,v=U(r,x,.6),n=U(i,m,.6),w=Math.floor((t-p[0]-p[1])/.52);if(w<1)return;let T=U(v,n,p[0]/t),S=U(v,n,1-p[1]/t),B=(h,M,K)=>[h[0]+a[0]*M,d+K,h[1]+a[1]*M],g=Array.isArray(C)?C:[1,C];for(let h=0,M=0;h<g.length;h+=2){let K=Math.round(g[h]*w)/w;if(K<=M)continue;let V=U(T,S,M),e0=U(T,S,K),t0=(a0,o0,l0,s0,i0)=>{k.style(d,g[h+1],i0,E),k.quad(B(V,a0,o0),B(e0,a0,o0),B(e0,l0,s0),B(V,l0,s0),[-a[0],.2,-a[1]],[[M*w,0],[K*w,0],[K*w,1],[M*w,1]])};t0(0,0,.12,.86,0),t0(-.05,.42,-.27,.72,1),M=K}L.push([T,S,d,w,-a[0],-a[1]])}function Q(r,i,x,m,d=[]){let f=(a,t,v,n,w,T,S,B=1)=>{let g=new q.BoxGeometry(n,w,T).translate(a,t,v),h=g.attributes.position.count;return g.deleteAttribute("uv"),g.setAttribute("aP",new q.Float32BufferAttribute(new Float32Array(h).fill(S),1)),g.setAttribute("color",new q.Float32BufferAttribute(new Float32Array(h*3).fill(B),3)),g},C=R.utils.mergeGeometries([f(0,.79,.05,.4,.56,.24,0),f(0,1.2,.02,.2,.25,.21,1),f(0,1.31,.04,.23,.12,.24,4),f(-.1,.5,-.2,.16,.15,.5,2),f(.1,.5,-.2,.16,.15,.5,2),f(-.1,.24,-.42,.13,.46,.13,2),f(.1,.24,-.42,.13,.46,.13,2),f(-.23,.74,-.12,.09,.09,.4,3),f(.23,.74,-.12,.09,.09,.4,3)]),E=i+d.length,p=new q.InstancedMesh(C,r,E),A=new q.Matrix4,e=new q.Color,o=new Set,l=0,s=(a,t,v,n)=>{A.makeRotationY(Math.atan2(-a[4],-a[5])+(c.rand()-.5)*n).scale(new q.Vector3(1,v+.16*c.rand(),1)).setPosition(t[0],a[2],t[1]),p.setMatrixAt(l,A),p.setColorAt(l++,e.set(x[Math.floor(c.rand()*x.length)]))};for(let a of d)s(a,a[0],1.92,.8);for(let a=0;l<E&&a<2e4;a++){let t=L[Math.floor(c.rand()*L.length)];if(c.rand()>(t[2]<m?1:.45))continue;let v=Math.floor(c.rand()*t[3]);for(let n=0;n<1+Math.floor(c.rand()*4)&&l<E&&v+n<t[3];n++){let w=U(t[0],t[1],(v+n+.5)/t[3]),T=`${t[2].toFixed(1)},${w[0].toFixed(1)},${w[1].toFixed(1)}`;o.has(T)||(o.add(T),s(t,w,.92,.3))}}return p.count=p.userData.all=l,p.name=`${u}:crowd`,p.frustumCulled=!1,P.add(p),p}return{writer:b,B:N,seats:k,glass:O,rect:z,sign:I,ids:G,solid:Z,fence:X,rail:W,people:L,row:Y,crowd:Q}}export{_ as a,r0 as b,v0 as c,m0 as d,d0 as e,U as f,h0 as g};
