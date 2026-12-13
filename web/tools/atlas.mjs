// Runs at build time inside the browser, using the same geographic decoder as the level.
export async function renderAtlas({ codec, files, landmarks }) {
  const ctx = window.rb.ctx;
  const { bounds, worldLocations } = await import('/src/atlas.js');
  const { I: decodeRegion } = await import(codec);
  const worlds = [ctx.world];
  for (const file of files) worlds.push(await decodeRegion(file, ctx.terrain, () => null));
  const buildings = new Map(),
    areas = new Map();
  for (const world of worlds) {
    for (const b of world.buildings) buildings.set(b.id, b);
    for (const a of world.areas) areas.set(a.id, a);
  }

  const canvas = document.createElement('canvas'),
    scale = 0.8;
  canvas.width = Math.round((bounds[2] - bounds[0]) * scale);
  canvas.height = Math.round((bounds[3] - bounds[1]) * scale);
  const g = canvas.getContext('2d', { alpha: false });
  g.fillStyle = '#dadbc8';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(scale, 0, 0, scale, -bounds[0] * scale, -bounds[1] * scale);

  function path(coords, close) {
    if (!coords.length) return;
    g.moveTo(coords[0], coords[1]);
    for (let i = 2; i < coords.length; i += 2) g.lineTo(coords[i], coords[i + 1]);
    if (close) g.closePath();
  }
  function polygon(ring, holes, color, stroke) {
    g.beginPath();
    path(ring, true);
    for (const hole of holes || []) path(hole, true);
    g.fillStyle = color;
    g.fill('evenodd');
    if (stroke) {
      g.lineWidth = 1;
      g.strokeStyle = stroke;
      g.stroke();
    }
  }
  for (const ring of ctx.world.campus) polygon(ring, null, '#e7e5cf');
  const colors = {
    grass: '#afc49b',
    park: '#a7bd91',
    wood: '#92ad80',
    forest: '#92ad80',
    pitch: '#98b78b',
    water: '#92b9bf',
    plaza: '#dcd8c5',
    parking: '#d3d2c3',
    garden: '#adc29c',
    meadow: '#b6c8a1',
  };
  for (const a of areas.values()) polygon(a.ring, a.holes, colors[a.kind] || '#c9d3b4');
  g.fillStyle = '#9fb38d';
  for (const { trees } of worlds)
    for (let i = 0; i < trees.length; i += 2) {
      g.beginPath();
      g.arc(trees[i], trees[i + 1], 2.4, 0, Math.PI * 2);
      g.fill();
    }
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (const outline of [true, false]) {
    g.strokeStyle = outline ? '#c3c2ae' : '#f6f2df';
    for (const { roads } of worlds)
      for (const road of roads) {
        g.lineWidth = Math.max(1.2, road.width) + (outline ? 2 : 0);
        g.beginPath();
        path(road.pts, false);
        g.stroke();
      }
  }
  for (const b of buildings.values()) polygon(b.ring, b.holes, '#b8b5a4', '#a5a28f');
  const locations = worldLocations(ctx, [...buildings.values()]);
  for (const [key, url] of landmarks) {
    const { meta } = await import(url);
    if (meta?.anchor)
      locations.push({ key, name: meta.name, x: meta.anchor[0], z: meta.anchor[1], district: 'Landmark' });
  }
  return { image: canvas.toDataURL('image/webp', 0.88).split(',')[1], locations };
}
