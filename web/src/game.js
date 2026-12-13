import { Mario, loadEngine } from "./mario.js";
import { CampusMap, startPoint } from "./map.js";
const $ = (s) => document.querySelector(s);
const icons = {
  sound:
    '<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  full: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',
  play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
  map: '<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zm6-3v15m8-12v15"/>',
  pin: '<path d="M19.5 10c0 5.4-7.5 11.5-7.5 11.5S4.5 15.4 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  gamepad:
    '<path d="M7 6h10c2.4 0 3.7 2 4.2 5l.8 5c.4 3-1.6 4.3-3.8 2.3L15.5 16h-7l-2.7 2.3c-2.2 2-4.2.7-3.8-2.3l.8-5C3.3 8 4.6 6 7 6Z"/><path d="M7.5 9v5M5 11.5h5m6-1h.01m2 2h.01"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  arrow: '<path d="M3 12h16m-6-6 6 6-6 6"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
};
function icon(el, key) {
  el.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[key] + "</svg>";
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => icon(el, el.dataset.icon));
window.rbGone = (error) => {
  throw error;
};
let ctx,
  mario,
  map,
  ready = false,
  playing = false,
  pendingPlay = false,
  sound = localStorage.getItem("c64-muted") !== "yes",
  audio;
let start = startPoint,
  yaw = Math.PI / 2,
  pitch = 0.24,
  zoom = 4.8,
  accum = 0,
  elapsed = 0,
  lastRadar = -1;
let touchX = 0,
  touchY = 0,
  touchButtons = 0,
  tapButtons = 0,
  lastGamepadMenu = false,
  drag = null,
  stick = null;
const keys = new Set(),
  dialog = $("#panel"),
  home = $("#home"),
  hud = $("#hud");
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
function clear() {
  keys.clear();
  touchButtons = tapButtons = touchX = touchY = 0;
  drag = stick = null;
  $("#stick div").style.transform = "none";
}
function audioOn() {
  if (!sound) return;
  try {
    audio ||= new AudioContext();
    audio.resume().catch(() => {});
  } catch {}
}
function updateSound() {
  document.querySelectorAll(".sound").forEach((b) => {
    b.setAttribute("aria-label", sound ? "Mute sound" : "Enable sound");
    if (b.querySelector("i"))
      icon(b.querySelector("i"), sound ? "sound" : "mute");
  });
  $(".sound-word").textContent = sound ? "On" : "Off";
}
document.querySelectorAll(".sound").forEach(
  (b) =>
    (b.onclick = () => {
      sound = !sound;
      localStorage.setItem("c64-muted", sound ? "no" : "yes");
      updateSound();
      if (sound) audioOn();
      else audio?.suspend();
    }),
);
updateSound();
function notice(text) {
  const el = $("#notice");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(notice.timer);
  notice.timer = setTimeout(() => (el.hidden = true), 2200);
}
$(".full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notice("Fullscreen is unavailable in this browser.");
  }
};
function showPanel(name) {
  clear();
  window.campusIdle = true;
  for (const k of ["pause", "control", "map"])
    $("#" + k + "-panel").hidden = k !== name;
  if (!dialog.open) dialog.showModal();
  if (name === "map") {
    if (map) {
      map.list();
      map.draw();
    } else $("#map-help").textContent = "Loading the campus map…";
  }
}
function closePanel() {
  dialog.close();
  window.campusIdle = !playing;
  clear();
  if (playing) $("#c").focus();
}
$("#close").onclick = closePanel;
$("#resume").onclick = closePanel;
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  closePanel();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closePanel();
  }
});
document
  .querySelectorAll(".map-open")
  .forEach((el) => (el.onclick = () => showPanel("map")));
document
  .querySelectorAll(".controls-open")
  .forEach((el) => (el.onclick = () => showPanel("control")));
$("#pause").onclick = () => showPanel("pause");
$("#home-link").onclick = () => {
  playing = false;
  pendingPlay = false;
  closePanel();
  home.hidden = false;
  hud.hidden = true;
  $("#enter span").textContent = "Resume campus";
};
function go() {
  audioOn();
  if (!ready) {
    pendingPlay = true;
    $("#enter span").textContent = "Preparing campus…";
    return;
  }
  if (dialog.open) closePanel();
  pendingPlay = false;
  playing = true;
  accum = 0;
  home.hidden = true;
  hud.hidden = false;
  window.campusIdle = false;
  clear();
  $("#c").focus();
  $("#hint").style.opacity = 1;
  clearTimeout(go.timer);
  go.timer = setTimeout(() => ($("#hint").style.opacity = 0), 9000);
}
$("#enter").onclick = go;
function safePoint(x, z) {
  const ter = ctx.terrain;
  x = clamp(x, ter.x0 + 3, ter.xMax - 3);
  z = clamp(z, ter.z0 + 3, ter.zMax - 3);
  // A landmark anchor can lie in a solid building. Prefer the closest walkable
  // entrance or pavement, preserving decks and outdoor stairs.
  for (let r = 0; r < 130; r += 2) {
    const samples = Math.max(1, Math.ceil(r * 1.6));
    for (let i = 0; i < samples; i++) {
      const a = (i * 2 * Math.PI) / samples,
        px = x + r * Math.cos(a),
        pz = z + r * Math.sin(a);
      const base = ctx.ground.drawnAt(px, pz),
        y = ctx.collide.groundAt(px, pz, base + 1.5);
      const spot = new ctx.THREE.Vector3(px, Math.max(base, y) + 0.02, pz);
      const solids = ctx.collide.shapesAt(px, pz);
      if (
        solids.some(
          (s) => s.bottom < spot.y + 1.6 && s.height(px, pz) > spot.y + 0.5,
        )
      )
        continue;
      ctx.collide.resolve(spot, 0.55, 1.65, 0.45);
      if (Math.hypot(px - spot.x, pz - spot.z) < 0.15) return spot;
    }
  }
  return new ctx.THREE.Vector3(x, ctx.collide.groundAt(x, z) + 0.02, z);
}
function relocate(p) {
  if (ctx.inside) ctx.interiors.leave({ instant: true });
  const pos = safePoint(p.x, p.z);
  yaw = p.key === "tech_tower" ? 0 : Math.PI / 2;
  pitch = 0.23;
  mario.spawn(pos.x, pos.y + 0.025, pos.z, ((Math.PI - yaw) * 32768) / Math.PI);
  ctx.emit("teleport", { x: pos.x, z: pos.z, campusTravel: true });
  start = p;
  $("#start-name").textContent = p.name;
  lastRadar = -1;
}
$("#travel").onclick = () => {
  if (!ready) return;
  relocate(map.selection);
  go();
};
function interact() {
  const item = ctx?.interact.current;
  if (item && playing && !dialog.open) item.use(ctx);
}
$("#interact button").onclick = interact;
const movement = new Set([
  "KeyW",
  "KeyS",
  "KeyA",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyQ",
  "KeyE",
  "Space",
  "KeyJ",
  "ShiftLeft",
  "ShiftRight",
  "KeyI",
  "KeyK",
]);
function buttonFor(code) {
  return code === "Space"
    ? 32768
    : code === "KeyJ"
      ? 16384
      : code.startsWith("Shift")
        ? 8192
        : 0;
}
addEventListener("keydown", (e) => {
  if (e.target.matches("input")) return;
  if (dialog.open) {
    if (e.code === "KeyM" && !e.repeat && !$("#map-panel").hidden) closePanel();
    return;
  }
  if (e.code === "KeyM" && !e.repeat) {
    showPanel("map");
    return;
  }
  if ((e.key === "?" || e.code === "KeyH") && !e.repeat) {
    showPanel("control");
    return;
  }
  if (!playing) {
    if (e.code === "Enter" && !e.repeat && !e.target.closest("button,a")) go();
    return;
  }
  if (e.code === "Escape") {
    e.preventDefault();
    showPanel("pause");
    return;
  }
  if (e.code === "KeyF" && !e.repeat) {
    interact();
    return;
  }
  if (movement.has(e.code)) {
    e.preventDefault();
    keys.add(e.code);
    if (!e.repeat) tapButtons |= buttonFor(e.code);
  }
});
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("blur", () => {
  clear();
  if (playing && !dialog.open) showPanel("pause");
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clear();
    if (playing && !dialog.open) showPanel("pause");
  }
});
const canvas = $("#c");
canvas.addEventListener("pointerdown", (e) => {
  if (!playing || dialog.open) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  yaw += (e.clientX - drag.x) * 0.006;
  pitch = clamp(pitch + (e.clientY - drag.y) * 0.004, -0.22, 1.19);
  drag.x = e.clientX;
  drag.y = e.clientY;
});
canvas.addEventListener("lostpointercapture", () => (drag = null));
canvas.addEventListener(
  "wheel",
  (e) => {
    if (!playing) return;
    e.preventDefault();
    zoom = clamp(zoom + e.deltaY * 0.007, 2.6, 10);
  },
  { passive: false },
);
const pad = $("#stick");
function moveStick(e) {
  const r = pad.getBoundingClientRect(),
    x = (e.clientX - r.left - r.width / 2) / 33,
    y = (r.top + r.height / 2 - e.clientY) / 33,
    mag = Math.max(1, Math.hypot(x, y));
  touchX = x / mag;
  touchY = y / mag;
  pad.firstElementChild.style.transform =
    "translate(" + touchX * 30 + "px," + -touchY * 30 + "px)";
}
pad.onpointerdown = (e) => {
  stick = e.pointerId;
  pad.setPointerCapture(stick);
  moveStick(e);
};
pad.onpointermove = (e) => {
  if (e.pointerId === stick) moveStick(e);
};
pad.onlostpointercapture = () => {
  touchX = touchY = 0;
  stick = null;
  pad.firstElementChild.style.transform = "none";
};
document.querySelectorAll("[data-button]").forEach((b) => {
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    touchButtons |= +b.dataset.button;
    tapButtons |= +b.dataset.button;
  };
  b.onlostpointercapture = () => (touchButtons &= ~+b.dataset.button);
});
function step() {
  let x =
    touchX +
    Number(keys.has("KeyD") || keys.has("ArrowRight")) -
    Number(keys.has("KeyA") || keys.has("ArrowLeft"));
  let y =
    touchY +
    Number(keys.has("KeyW") || keys.has("ArrowUp")) -
    Number(keys.has("KeyS") || keys.has("ArrowDown"));
  let bx = touchButtons | tapButtons;
  tapButtons = 0;
  for (const k of keys) bx |= buttonFor(k);
  yaw += 0.065 * (Number(keys.has("KeyE")) - Number(keys.has("KeyQ")));
  pitch = clamp(
    pitch + 0.045 * (Number(keys.has("KeyI")) - Number(keys.has("KeyK"))),
    -0.22,
    1.19,
  );
  const gp = navigator.getGamepads?.()?.[0];
  if (gp) {
    const axis = (i) => (Math.abs(gp.axes[i] || 0) > 0.13 ? gp.axes[i] : 0);
    x += axis(0);
    y -= axis(1);
    yaw += axis(2) * 0.078;
    pitch = clamp(pitch + axis(3) * 0.048, -0.22, 1.19);
    if (gp.buttons[0]?.pressed) bx |= 32768;
    if (gp.buttons[2]?.pressed) bx |= 16384;
    if (gp.buttons[6]?.pressed || gp.buttons[7]?.pressed) bx |= 8192;
    if (gp.buttons[9]?.pressed && !lastGamepadMenu) showPanel("pause");
    lastGamepadMenu = !!gp.buttons[9]?.pressed;
  }
  const mag = Math.max(1, Math.hypot(x, y));
  mario.step(x / mag, y / mag, (-yaw * 32768) / Math.PI, bx);
  mario.audioFrame(audio, sound);
  const p = mario.position,
    t = ctx.terrain;
  if (
    !Number.isFinite(p.y) ||
    p.y < mario.collision.origin[1] - 95 ||
    p.x < t.x0 + 1 ||
    p.x > t.xMax - 1 ||
    p.z < t.z0 + 1 ||
    p.z > t.zMax - 1 ||
    mario.pose[24] < 256
  ) {
    relocate(start);
    notice("Back at " + start.name);
  }
}
function drive(dt) {
  if (!playing || dialog.open) return;
  accum += Math.min(0.12, dt);
  while (accum >= 1 / 30) {
    step();
    accum -= 1 / 30;
  }
  mario.draw(Math.min(1, accum * 30));
  elapsed += dt;
  ctx.avatar.camYaw = yaw;
  ctx.avatar.yaw = (-mario.pose[26] * Math.PI) / 32768 + Math.PI;
  ctx.avatar.grounded = Math.abs(mario.position.y - mario.floor) < 0.065;
  if (lastRadar < 0 || elapsed - lastRadar > 0.18) {
    map.drawRadar((-mario.pose[26] * Math.PI) / 32768 + Math.PI);
    $("#location").textContent =
      ctx.inside?.name || map.nearest(mario.position);
    const item = ctx.interact.current;
    $("#interact").hidden = !item;
    if (item) $("#interact span").textContent = item.label;
    lastRadar = elapsed;
  }
}
function camera() {
  const T = ctx.THREE,
    p = ctx.avatar.pos,
    cam = ctx.camera;
  const dist = ctx.inside ? Math.min(zoom, ctx.avatar.cam.dist) : zoom;
  const dir = new T.Vector3(
    -Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch),
  );
  const focus = new T.Vector3(p.x, p.y + 1.12, p.z),
    to = focus.clone().addScaledVector(dir, dist);
  const hit = ctx.collide.segmentHit(
    focus.x,
    focus.y,
    focus.z,
    to.x,
    to.y,
    to.z,
  );
  const length = Math.max(0.35, dist * hit - (hit < 1 ? 0.22 : 0));
  cam.position.copy(focus).addScaledVector(dir, length);
  if (!ctx.inside)
    cam.position.y = Math.max(
      cam.position.y,
      ctx.heightAt(cam.position.x, cam.position.z) + 0.25,
    );
  cam.lookAt(focus);
}
window.campusIdle = true;
window.rbBoot = {
  set(progress) {
    $("#progress").style.width = Math.round(progress * 100) + "%";
    $("#load-label").textContent =
      "Loading campus · " + Math.round(progress * 100) + "%";
  },
};
function fatal(error) {
  console.error(error);
  $("#loading").hidden = false;
  $("#load-label").textContent = "Could not start. " + error.message;
  $("#enter span").textContent = "Retry";
  $("#enter").onclick = () => location.reload();
}
async function startGame() {
  const enginePromise = loadEngine();
  enginePromise.catch(() => {});
  await import("./js/main-VKHPN4XM.js");
  while (!window.rb.ready) {
    if (window.rb.fatal) throw Error(window.rb.fatal);
    await new Promise((r) => setTimeout(r, 80));
  }
  ctx = rb.ctx;
  const banks = await enginePromise;
  mario = new Mario(ctx, banks);
  map = new CampusMap(ctx);
  ctx.avatar.modes.set("walk", { update: drive });
  ctx.cameraDrivers.play = camera;
  ctx.cameraDrivers.pause = camera;
  ctx.on("teleport", (e) => {
    if (e.campusTravel) return;
    const p = ctx.avatar.pos;
    yaw = ctx.avatar.camYaw;
    mario.spawn(p.x, p.y + 0.025, p.z, ((Math.PI - yaw) * 32768) / Math.PI);
    lastRadar = -1;
  });
  $("#map-help").textContent = "Choose a landmark or click the map to travel.";
  map.select(startPoint);
  relocate(startPoint);
  camera();
  ready = true;
  $("#loading").hidden = true;
  $("#travel").disabled = false;
  // The build photographs the live scene and the browser tests exercise this same player.
  window.campus = {
    ctx,
    mario,
    map,
    relocate,
    get playing() {
      return playing;
    },
  };
  if (pendingPlay) go();
}
$("#travel").disabled = true;
startGame().catch(fatal);
addEventListener("resize", () => {
  if (map && dialog.open) map.draw();
});
