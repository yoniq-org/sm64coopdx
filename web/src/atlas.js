export const featured = [
  {
    key: 'tech_tower',
    name: 'Tech Tower',
    district: 'Historic District',
    x: 243.55,
    z: 253.9,
    start: [242.2, 296],
    yaw: 0,
  },
  { key: 'tech_green', name: 'Tech Green', district: 'Central Campus', x: 0, z: 0, start: [-12, 22] },
  {
    key: 'bobby_dodd',
    name: 'Bobby Dodd Stadium',
    district: 'East Campus',
    x: 414,
    z: 239,
    start: [409, 250],
  },
  { key: 'klaus', name: 'Klaus Computing', district: 'Computing Quad', x: 112, z: -270 },
  { key: 'crc', name: 'Campus Recreation Center', district: 'West Campus', x: -615, z: -110 },
  { key: 'west_village', name: 'West Village', district: 'West Campus', x: -684, z: -520 },
  { key: 'tech_square', name: 'Tech Square', district: 'Midtown', x: 760, z: -215 },
  { key: 'campanile', name: 'Kessler Campanile', district: 'Central Campus', x: -78.9, z: 39.3 },
];
export const bounds = [-2400, -2720, 4280, 2640];
const atlas = new Image();
atlas.src = '/campus/atlas.webp';
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function landing(ctx, place) {
  const [x, z] = place.start || [place.x, place.z];
  const safe = (px, pz) => {
    const y = ctx.collide.groundAt(px, pz, ctx.heightAt(px, pz) + 1.4);
    const test = { x: px, y: y + 0.15, z: pz };
    ctx.collide.resolve(test, 0.68, 1.8, 0.2);
    return Math.hypot(test.x - px, test.z - pz) < 0.02 ? y : null;
  };
  // Start outdoors even if the landmark anchor is in the middle of a building.
  for (let radius = 0; radius <= 180; radius += 3) {
    const count = Math.max(1, Math.ceil((Math.PI * radius) / 3));
    for (let i = 0; i < count; i++) {
      const theta = (i * 2 * Math.PI) / count,
        px = x + Math.sin(theta) * radius,
        pz = z + Math.cos(theta) * radius;
      const y = safe(px, pz);
      if (y !== null) return [px, pz, place.yaw ?? Math.atan2(place.x - px, pz - place.z), y];
    }
  }
  return [x, z, 0, ctx.collide.groundAt(x, z)];
}

function baseMap(g, w, h, x, z, scale) {
  g.fillStyle = '#e2e1ca';
  g.fillRect(0, 0, w, h);
  if (atlas.complete && atlas.naturalWidth) {
    const left = w / 2 + (bounds[0] - x) * scale,
      top = h / 2 + (bounds[1] - z) * scale;
    g.drawImage(atlas, left, top, (bounds[2] - bounds[0]) * scale, (bounds[3] - bounds[1]) * scale);
  }
}
function indicator(g, x, y, yaw, size) {
  g.save();
  g.translate(x, y);
  g.rotate(yaw);
  g.shadowBlur = 4;
  g.shadowColor = '#5e503c88';
  g.lineWidth = 2.5;
  g.fillStyle = '#e15e37';
  g.strokeStyle = '#fff8df';
  g.beginPath();
  g.moveTo(0, -size);
  g.lineTo(size * 0.71, size * 0.66);
  g.lineTo(0, size * 0.36);
  g.lineTo(-size * 0.71, size * 0.66);
  g.closePath();
  g.stroke();
  g.fill();
  g.restore();
}
export function miniMap(canvas, x, z, yaw) {
  const g = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height;
  baseMap(g, w, h, x, z, 1.15);
  indicator(g, w / 2, h / 2, yaw, 12);
}
export function campusAtlas(panel, onTravel) {
  const canvas = panel.querySelector('canvas'),
    g = canvas.getContext('2d');
  const search = panel.querySelector('input'),
    list = panel.querySelector('.places');
  const location = panel.querySelector('.map-selection'),
    travel = panel.querySelector('.travel');
  let places = [...featured],
    limit = 50,
    selected = featured[0],
    user = null,
    x = -50,
    z = -90,
    scale = 0.39;
  let width = 1,
    height = 1,
    drag = null,
    moved = false,
    viewButtons = [];
  function draw() {
    if (!panel.open) return;
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseMap(g, width, height, x, z, scale);
    const projection = (p) => [width / 2 + (p.x - x) * scale, height / 2 + (p.z - z) * scale];
    const labels = [];
    const visible = [...featured.filter((p) => p.key !== selected.key), selected];
    viewButtons = [];
    for (const p of visible) {
      const [px, py] = projection(p),
        isSelected = p.key === selected.key;
      if (px < 0 || py < 0 || px > width || py > height) continue;
      g.fillStyle = isSelected ? '#f8bd3d' : '#233b3b';
      g.strokeStyle = '#faf6df';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(px, py, isSelected ? 8 : 5, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      viewButtons.push([px, py, p]);
      const labelWidth = p.name.length * 6.5,
        box = [px - labelWidth / 2, py - 29, px + labelWidth / 2, py - 10];
      const overlap = labels.some((b) => b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1]);
      if (isSelected || (!overlap && scale > 0.23 && px > labelWidth / 2 && px < width - labelWidth / 2)) {
        labels.push(box);
        g.font = '600 13px Barlow, sans-serif';
        g.lineWidth = 4;
        g.lineJoin = 'round';
        g.textAlign = 'center';
        g.strokeText(p.name, px, py - 15);
        g.fillStyle = '#192b29';
        g.fillText(p.name, px, py - 15);
      }
    }
    if (user) {
      const [px, py] = projection(user);
      indicator(g, px, py, user.yaw, 10);
    }
    panel.querySelector('.map-scale span').textContent = Math.round(70 / scale) + ' m';
    panel.querySelector('.map-selection strong').textContent = selected.name;
    panel.querySelector('.map-selection small').textContent = selected.district;
  }
  function showList() {
    const q = search.value.trim().toLowerCase(),
      hits = q ? places.filter((p) => p.name.toLowerCase().includes(q)) : places;
    list.replaceChildren();
    for (const p of hits.slice(0, limit)) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'place' + (selected.key === p.key ? ' chosen' : '');
      const name = document.createElement('strong');
      name.textContent = p.name;
      const region = document.createElement('small');
      region.textContent = p.district;
      el.append(name, region);
      el.onclick = () => select(p, true);
      list.append(el);
    }
    if (hits.length > limit) {
      const more = document.createElement('button');
      more.className = 'more-places';
      more.textContent = 'More locations';
      more.onclick = () => {
        const top = list.scrollTop;
        limit += 75;
        showList();
        list.scrollTop = top;
      };
      list.append(more);
    }
    if (!hits.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No matching locations.';
      list.append(empty);
    }
  }
  function select(p, center) {
    selected = p;
    if (center) {
      x = p.x;
      z = p.z;
    }
    showList();
    draw();
  }
  function zoom(factor, px = width / 2, py = height / 2) {
    const next = clamp(scale * factor, 0.12, 3);
    x += (px - width / 2) * (1 / scale - 1 / next);
    z += (py - height / 2) * (1 / scale - 1 / next);
    scale = next;
    draw();
  }
  panel.querySelector('[data-zoom="in"]').onclick = () => zoom(1.6);
  panel.querySelector('[data-zoom="out"]').onclick = () => zoom(1 / 1.6);
  search.oninput = () => {
    limit = 50;
    showList();
  };
  canvas.onpointerdown = (ev) => {
    drag = { id: ev.pointerId, px: ev.clientX, py: ev.clientY, x, z };
    moved = false;
    canvas.setPointerCapture(ev.pointerId);
  };
  canvas.onpointermove = (ev) => {
    if (!drag || drag.id !== ev.pointerId) return;
    const dx = ev.clientX - drag.px,
      dy = ev.clientY - drag.py;
    if (Math.hypot(dx, dy) > 4) moved = true;
    if (moved) {
      x = clamp(drag.x - dx / scale, bounds[0], bounds[2]);
      z = clamp(drag.z - dy / scale, bounds[1], bounds[3]);
      draw();
    }
  };
  canvas.onpointerup = (ev) => {
    if (!drag || drag.id !== ev.pointerId) return;
    drag = null;
    if (moved) return;
    const b = canvas.getBoundingClientRect(),
      px = ev.clientX - b.left,
      py = ev.clientY - b.top;
    const hit = viewButtons.findLast((v) => Math.hypot(px - v[0], py - v[1]) < 16);
    if (hit) {
      select(hit[2], false);
      return;
    }
    const wx = clamp(x + (px - width / 2) / scale, bounds[0] + 2, bounds[2] - 2);
    const wz = clamp(z + (py - height / 2) / scale, bounds[1] + 2, bounds[3] - 2);
    select({ key: 'pin', name: 'Dropped pin', district: 'Map destination', x: wx, z: wz }, false);
  };
  canvas.onpointercancel = () => {
    drag = null;
  };
  canvas.onwheel = (ev) => {
    ev.preventDefault();
    const b = canvas.getBoundingClientRect();
    zoom(Math.exp(-ev.deltaY * 0.0018), ev.clientX - b.left, ev.clientY - b.top);
  };
  travel.onclick = () => onTravel(selected);
  new ResizeObserver(draw).observe(canvas);
  atlas.addEventListener('load', draw);
  function setCatalogue(catalogue) {
    const names = new Set(featured.map((p) => p.name.toLowerCase()));
    const keys = new Set(featured.map((p) => p.key));
    places = [...featured];
    for (const p of catalogue) {
      if (!p.name || names.has(p.name.toLowerCase()) || keys.has(p.key)) continue;
      names.add(p.name.toLowerCase());
      keys.add(p.key);
      places.push(p);
    }
    if (panel.open) showList();
  }
  let live = [],
    archive = [];
  fetch('/campus/locations.json')
    .then((r) => r.json())
    .then((data) => {
      archive = data;
      setCatalogue(live.concat(archive));
    })
    .catch(() => {}); // The live world also supplies the complete index.
  return {
    setWorld(ctx) {
      const refresh = (world) => {
        live = worldLocations(ctx, world.buildings);
        setCatalogue(live.concat(archive));
      };
      refresh(ctx.world);
      ctx.on('region', ({ world }) => refresh(world));
    },
    open(player, current) {
      user = player;
      search.value = '';
      if (current) selected = current;
      x = player?.x ?? -15;
      z = player?.z ?? -85;
      scale = clamp(Math.min((innerWidth * 0.55) / 1700, (innerHeight * 0.68) / 1050), 0.22, 0.65);
      panel.showModal();
      showList();
      draw();
      panel.querySelector('.close').focus();
      location.hidden = false;
    },
  };
}

export function worldLocations(ctx, records = ctx.world.buildings) {
  const landmarks = [...ctx.landmarks]
    .filter(([, v]) => v.meta.anchor)
    .map(([key, { meta }]) => ({
      key,
      name: meta.name,
      x: meta.anchor[0],
      z: meta.anchor[1],
      district: 'Landmark',
    }));
  const buildings = records
    .filter((b) => b.name)
    .map((b) => ({
      key: b.id,
      name: b.name,
      x: Math.round(b.cx * 10) / 10,
      z: Math.round(b.cz * 10) / 10,
      district: b.campus ? 'Campus building' : 'Atlanta',
    }));
  return landmarks.concat(buildings.sort((a, b) => a.name.localeCompare(b.name)));
}
