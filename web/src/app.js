import { loadScenery } from './scenery.js';
import { createMario, loadMarioAssets } from './mario.js';
import { campusAtlas, featured, landing, miniMap } from './atlas.js';
import { controls } from './input.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const coordinates = $('coordinates');
const dialogs = { map: $('map-dialog'), help: $('help-dialog'), pause: $('pause-dialog') };
const mixer = sound();
const mode = () => document.body.dataset.mode;
const activePanel = () => Object.values(dialogs).find((p) => p.open);
const playing = () => mode() === 'play' && !activePanel();
let simulationTime = performance.now();
const input = controls($('c'), playing, advance);
function advance() {
  const now = performance.now();
  const dt = Math.min(0.35, (now - simulationTime) / 1000);
  simulationTime = now;
  if (dt <= 0 || !game || !started || !playing()) return;
  game.update(dt, input.read(dt));
  $('cannon-sight').hidden = !game.pose.cannonReady;
  updateCoordinates();
  hudTime += dt;
  if (hudTime > 0.2) {
    hudTime = 0;
    updateHud();
  }
}
let game,
  world,
  spawn = featured[0],
  queued = false,
  failed = false,
  started = false;
let progress = 0,
  hudTime = 0,
  poi = [];
const atlas = campusAtlas(dialogs.map, (place) => {
  spawn = place;
  dialogs.map.close();
  begin(true);
});

function announce(message) {
  $('notice').textContent = message;
  $('notice').hidden = false;
  clearTimeout(announce.timer);
  announce.timer = setTimeout(() => {
    $('notice').hidden = true;
  }, 2600);
}
function loading(value) {
  progress = value;
  if (!queued) return;
  const percent = Math.round(value * 100);
  $('load-state').hidden = false;
  $('load-state').style.setProperty('--progress', percent + '%');
  $('load-state').lastElementChild.textContent = 'Preparing campus · ' + percent + '%';
}
function sync() {
  simulationTime = performance.now();
  const active = playing();
  window.campusSleep = !active;
  world?.setState(active ? 'play' : 'pause');
  mixer.setActive(active);
  if (!active) {
    input.reset();
    $('interact').hidden = true;
  }
  $('cannon-sight').hidden = !(active && game?.pose.cannonReady);
}
function formatMetres(value) {
  return (Math.round(value * 100) / 100).toFixed(2);
}
function updateCoordinates() {
  // avatar.pos includes the engine's moving origin, so coordinates work across the entire campus.
  const { x, y, z } = world.avatar.pos;
  const text = `X ${formatMetres(x)}  Y ${formatMetres(y)}  Z ${formatMetres(z)}`;
  if (coordinates.textContent !== text) coordinates.textContent = text;
}
function updateHud() {
  const [x, , z] = game.pose.position;
  miniMap($('mini').firstElementChild, x, z, game.yaw);
  let name = 'Atlanta',
    near = 180 * 180;
  for (const p of poi) {
    const d = (x - p.x) ** 2 + (z - p.z) ** 2;
    if (d < near) {
      near = d;
      name = p.name;
    }
  }
  if (spawn.key !== 'pin') {
    const [sx, sz] = spawn.start || [spawn.x, spawn.z];
    if (Math.hypot(x - sx, z - sz) < 22) name = spawn.name;
  }
  $('place-name').textContent = world.inside?.name || name;
  const prompt = world.interact.current;
  $('interact').hidden = !prompt || !playing();
  if (prompt)
    $('interact').textContent = (matchMedia('(pointer: coarse)').matches ? '' : 'E · ') + prompt.label;
}
function begin(travel = false) {
  mixer.unlock();
  if (failed) {
    location.reload();
    return;
  }
  if (!game) {
    queued = true;
    loading(progress);
    $('enter').querySelector('span').textContent = 'Loading campus';
    loadGame().catch(() => {});
    return;
  }
  queued = false;
  $('load-state').hidden = true;
  if (!started || travel) {
    if (world.inside) world.interiors.leave({ instant: true });
    game.warp(...landing(world, spawn), spawn.key === 'tech_tower' ? 0.30 : undefined);
  }
  const opening = mode() === 'title';
  started = true;
  document.body.dataset.mode = 'play';
  sync();
  game.camera();
  updateCoordinates();
  updateHud();
  $('c').focus({ preventScroll: true });
  if (opening || travel) mixer.start();
}
function title() {
  activePanel()?.close();
  document.body.dataset.mode = 'title';
  queued = false;
  $('enter').querySelector('span').textContent = started ? 'Resume exploring' : 'Enter campus';
  $('load-state').hidden = true;
  sync();
  $('enter').focus({ preventScroll: true });
}
function openPanel(which) {
  if (activePanel()) activePanel().close();
  if (which === 'map') {
    const pos = started && game?.pose.position;
    atlas.open(pos ? { x: pos[0], z: pos[2], yaw: game.yaw } : null, spawn);
  } else {
    dialogs[which].showModal();
    dialogs[which].querySelector('.close').focus();
  }
  sync();
}
for (const d of Object.values(dialogs)) {
  d.querySelector('.close').onclick = () => d.close();
  d.addEventListener('click', (ev) => {
    if (ev.target === d) {
      const r = d.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)
        d.close();
    }
  });
  d.addEventListener('close', () => {
    sync();
    if (playing()) $('c').focus({ preventScroll: true });
  });
}
$('enter').onclick = () => begin();
$('open-map').onclick = $('mini').onclick = () => openPanel('map');
$('help').onclick = () => openPanel('help');
$('pause').onclick = () => openPanel('pause');
$('home').onclick = () => {
  if (mode() === 'play') openPanel('pause');
  else title();
};
$('resume').onclick = () => dialogs.pause.close();
$('to-title').onclick = title;
$('respawn').onclick = () => {
  dialogs.pause.close();
  begin(true);
};
document.querySelectorAll('[data-menu]').forEach((el) => (el.onclick = () => openPanel(el.dataset.menu)));
$('interact').onclick = () => {
  const item = world?.interact.current;
  if (playing() && item) item.use(world);
};
function audioUI() {
  const text = mixer.enabled ? 'Sound on' : 'Sound off';
  $('audio').setAttribute('aria-label', text);
  $('audio').setAttribute('aria-pressed', mixer.enabled);
  $('audio').querySelector('span').textContent = text;
  $('audio')
    .querySelector('use')
    .setAttribute('href', mixer.enabled ? '#i-sound' : '#i-mute');
}
$('audio').onclick = () => {
  mixer.unlock();
  mixer.toggle();
  audioUI();
};
audioUI();
$('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    announce('Fullscreen is unavailable in this browser.');
  }
};
document.addEventListener('fullscreenchange', () =>
  $('fullscreen').setAttribute(
    'aria-label',
    document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen',
  ),
);

const guides = {
  keyboard: [
    ['Move', 'W A S D'],
    ['Jump', 'Space or J'],
    ['Punch / kick / dive / grab or release', 'X or K'],
    ['Crouch / ground pound', 'Shift or Ctrl'],
    ['Look around', 'Drag or arrow keys'],
    ['Zoom camera', 'Mouse wheel'],
    ['Enter doorway', 'E'],
    ['Aim / fire cannon', 'W A S D or arrows / Space'],
    ['Dismount shell', 'Shift or Ctrl'],
    ['Map / pause', 'M / Esc'],
  ],
  gamepad: [
    ['Move', 'Left stick'],
    ['Look around', 'Right stick'],
    ['Jump', 'A / Cross'],
    ['Punch / dive / grab or release', 'X / Square'],
    ['Crouch / ground pound', 'LT / L2'],
    ['Aim / fire cannon', 'Left stick / A'],
    ['Map / pause', 'M / Esc on keyboard'],
  ],
  touch: [
    ['Move', 'Left joystick'],
    ['Look around', 'Drag the scenery'],
    ['Jump', 'A'],
    ['Punch / dive / grab or release', 'B'],
    ['Crouch / ground pound', 'Z'],
    ['Enter doorway', 'Tap its prompt'],
    ['Aim / fire cannon', 'Joystick / A'],
    ['Open map', 'Tap the minimap'],
  ],
};
function showGuide(device) {
  const list = dialogs.help.querySelector('dl');
  list.replaceChildren();
  for (const [action, key] of guides[device]) {
    const row = document.createElement('div'),
      dt = document.createElement('dt'),
      dd = document.createElement('dd');
    dt.textContent = action;
    dd.textContent = key;
    row.append(dt, dd);
    list.append(row);
  }
  for (const b of dialogs.help.querySelectorAll('[data-device]'))
    b.setAttribute('aria-pressed', b.dataset.device === device);
}
for (const b of dialogs.help.querySelectorAll('[data-device]')) b.onclick = () => showGuide(b.dataset.device);
showGuide(matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard');

addEventListener('keydown', (ev) => {
  if (ev.repeat || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  const panel = activePanel();
  if (panel) {
    const typing = ev.target.tagName === 'INPUT';
    if (ev.code === 'Escape' || (!typing && ev.code === 'KeyM' && panel === dialogs.map)) {
      ev.preventDefault();
      panel.close();
    }
    return;
  }
  if (ev.target.tagName === 'INPUT') return;
  const action = {
    KeyM: () => openPanel('map'),
    KeyH: () => openPanel('help'),
    KeyF: () => $('fullscreen').click(),
    Escape: () => {
      if (playing()) openPanel('pause');
    },
    KeyE: () => $('interact').click(),
    Enter: () => {
      if (mode() === 'title') begin();
    },
  }[ev.code];
  if (action && !(ev.code === 'Enter' && ev.target.closest('button'))) {
    ev.preventDefault();
    action();
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing()) openPanel('pause');
});

async function initialize() {
  const [ctx, assets] = await Promise.all([loadScenery(loading), loadMarioAssets()]);
  world = ctx;
  const mario = await createMario(ctx, assets, mixer.event, announce);
  atlas.setWorld(ctx);
  function updateLandmarks() {
    const markers = [];
    for (const { meta } of ctx.landmarks.values()) {
      if (!meta.anchor || ['interiors', 'skyline', 'trees', 'gt_signs', 'sculptures'].includes(meta.key))
        continue;
      markers.push({ x: meta.anchor[0], z: meta.anchor[1], name: meta.name });
    }
    poi = featured.concat(markers);
  }
  updateLandmarks();
  ctx.on('region', updateLandmarks);
  // Simulation keeps accepting input while WebGL is uploading a new district.
  // Rendering and the timer share one timestamp, so a step is never counted twice.
  ctx.avatar.modes.set('walk', { update: advance });
  setInterval(advance, 1000 / 30);
  ctx.cameraDrivers.play = ctx.cameraDrivers.pause = mario.camera;
  ctx.ui.prompt = () => {}; // The game's prompt supports both touch and keyboard.
  ctx.on('interiors:enter', () => {
    hudTime = 1;
  });
  ctx.on('interiors:exit', () => {
    hudTime = 1;
  });
  game = mario;
  sync();
  if (queued) begin(true);
  return { ctx, game };
}
let boot;
export function loadGame() {
  if (!boot)
    boot = initialize().catch((error) => {
      console.error('Campus startup', error);
      failed = true;
      $('load-state').hidden = false;
      $('load-state').lastElementChild.textContent = error.message;
      $('enter').querySelector('span').textContent = 'Retry campus';
      throw error;
    });
  return boot;
}
