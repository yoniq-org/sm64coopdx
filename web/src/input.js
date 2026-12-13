const A = 0x8000,
  B = 0x4000,
  Z = 0x2000;
const buttons = {
  Space: A,
  KeyJ: A,
  KeyX: B,
  KeyK: B,
  ControlLeft: Z,
  ControlRight: Z,
  ShiftLeft: Z,
  ShiftRight: Z,
};
const moveKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']);
export function controls(canvas, active, advance) {
  const keys = new Set();
  const touchButtons = new Map();
  const stick = { x: 0, y: 0 };
  const sample = { x: 0, y: 0, lookX: 0, lookY: 0, zoom: 0, buttons: 0, taps: 0 };
  let dx = 0,
    dy = 0,
    zoom = 0,
    drag = null,
    lastX = 0,
    lastY = 0,
    stickId = null,
    gamepadDown = 0;
  function reset() {
    keys.clear();
    touchButtons.clear();
    stick.x = stick.y = dx = dy = zoom = sample.taps = 0;
    drag = stickId = null;
    gamepadDown = 0;
    document.querySelector('#stick i').style.transform = '';
    document.querySelectorAll('.touch .down').forEach((el) => el.classList.remove('down'));
  }
  addEventListener('blur', reset);
  addEventListener('keydown', (ev) => {
    if (!active() || (!buttons[ev.code] && !moveKeys.has(ev.code))) return;
    ev.preventDefault();
    advance();
    if (!keys.has(ev.code)) sample.taps |= buttons[ev.code] || 0;
    keys.add(ev.code);
  });
  addEventListener('keyup', (ev) => {
    if (keys.has(ev.code)) advance();
    keys.delete(ev.code);
  });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
  canvas.addEventListener('pointerdown', (ev) => {
    if (!active() || drag !== null) return;
    drag = ev.pointerId;
    lastX = ev.clientX;
    lastY = ev.clientY;
    canvas.setPointerCapture(ev.pointerId);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (ev.pointerId !== drag || !active()) return;
    dx += (ev.clientX - lastX) * 0.006;
    dy += (ev.clientY - lastY) * 0.005;
    lastX = ev.clientX;
    lastY = ev.clientY;
  });
  canvas.addEventListener('lostpointercapture', () => {
    drag = null;
  });
  canvas.addEventListener(
    'wheel',
    (ev) => {
      if (!active()) return;
      ev.preventDefault();
      zoom += Math.sign(ev.deltaY) * 0.5;
    },
    { passive: false },
  );
  const joystick = document.querySelector('#stick');
  function moveStick(ev) {
    const b = joystick.getBoundingClientRect(),
      r = b.width * 0.42;
    const x = (ev.clientX - b.left - b.width / 2) / r,
      y = -(ev.clientY - b.top - b.height / 2) / r;
    const norm = Math.max(1, Math.hypot(x, y));
    stick.x = x / norm;
    stick.y = y / norm;
    joystick.firstElementChild.style.transform = `translate(${stick.x * r * 0.65}px, ${-stick.y * r * 0.65}px)`;
  }
  joystick.onpointerdown = (ev) => {
    if (stickId !== null) return;
    stickId = ev.pointerId;
    joystick.setPointerCapture(stickId);
    moveStick(ev);
  };
  joystick.onpointermove = (ev) => {
    if (ev.pointerId === stickId) moveStick(ev);
  };
  joystick.onlostpointercapture = () => {
    stickId = null;
    stick.x = stick.y = 0;
    joystick.firstElementChild.style.transform = '';
  };
  for (const el of document.querySelectorAll('[data-pad]')) {
    const button = { A, B, Z }[el.dataset.pad];
    el.onpointerdown = (ev) => {
      advance();
      el.setPointerCapture(ev.pointerId);
      touchButtons.set(ev.pointerId, button);
      sample.taps |= button;
      el.classList.add('down');
    };
    el.onlostpointercapture = (ev) => {
      advance();
      touchButtons.delete(ev.pointerId);
      el.classList.remove('down');
    };
  }
  const axis = (n) => (Math.abs(n) < 0.16 ? 0 : n);
  return {
    reset,
    read(dt) {
      let x = +keys.has('KeyD') - keys.has('KeyA') + stick.x;
      let y = +keys.has('KeyW') - keys.has('KeyS') + stick.y;
      let pressed = 0;
      keys.forEach((key) => {
        pressed |= buttons[key] || 0;
      });
      touchButtons.forEach((button) => {
        pressed |= button;
      });
      let pan = +keys.has('ArrowRight') - keys.has('ArrowLeft');
      let tilt = +keys.has('ArrowUp') - keys.has('ArrowDown');
      let pad;
      try {
        pad = Array.from(navigator.getGamepads?.() || []).find(Boolean);
      } catch {}
      if (pad) {
        x += axis(pad.axes[0] || 0);
        y -= axis(pad.axes[1] || 0);
        pan += axis(pad.axes[2] || 0);
        tilt -= axis(pad.axes[3] || 0);
        const down =
          (pad.buttons[0]?.pressed ? A : 0) |
          (pad.buttons[2]?.pressed || pad.buttons[1]?.pressed ? B : 0) |
          (pad.buttons[6]?.pressed || pad.buttons[4]?.pressed ? Z : 0);
        sample.taps |= down & ~gamepadDown;
        gamepadDown = down;
        pressed |= down;
      }
      const norm = Math.max(1, Math.hypot(x, y));
      Object.assign(sample, {
        x: x / norm,
        y: y / norm,
        lookX: dx + pan * 2.6 * dt,
        lookY: dy + tilt * 1.5 * dt,
        zoom,
        buttons: pressed,
      });
      dx = dy = zoom = 0;
      return sample;
    },
  };
}
