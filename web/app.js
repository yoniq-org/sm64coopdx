/**
 * Super Mario 64 — Georgia Tech Campus Web Runtime
 *
 * Fetches the verified SM64 US ROM (from sm64coopdx/rom/ via /rom/sm64.z64)
 * plus our compiled Georgia Tech campus geometry & collision binaries directly
 * into Emscripten's in-memory filesystem, launches sm64coopdx WASM from web/build,
 * and powers the live Georgia Tech HUD (fast travel, time of day, camera, location).
 */
(() => {
  const GT_SCALE = 80.0;
  const TIME_PRESETS = [
    { name: 'Afternoon', svg: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>' },
    { name: 'High Noon', svg: '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32 2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32 2.12-2.12"/>' },
    { name: 'Sunset',    svg: '<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V2m-7.78 8.22 1.42 1.42M1 18h2m18 0h2m-4.64-6.36 1.42-1.42M23 22H1"/>' },
    { name: 'Night',     svg: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' },
  ];
  const CAM_MODES = ['Free 360°', 'Mouse Look', 'Classic'];

  const $ = (id) => document.getElementById(id);
  const canvas = $('canvas');
  const loadingOverlay = $('loading-overlay');
  const progressFill = $('progress-fill');
  const loadStatus = $('load-status');
  const loadPct = $('load-pct');
  const romPickerBox = $('rom-picker-box');
  const romFileInput = $('rom-file-input');
  const hud = $('hud');
  const locNameEl = $('loc-name');
  const locMetaEl = $('loc-meta');
  const travelDrawer = $('travel-drawer');
  const travelSearch = $('travel-search');
  const travelList = $('travel-list');
  const helpCard = $('help-card');
  const toastEl = $('toast');

  let landmarksData = { spawn: null, landmarks: [], buildings: [] };
  let activeTab = 'landmarks';
  let timePreset = 0;
  let camModeIdx = 0;
  let camDistIdx = 1; // Medium-wide default ideal for campus exploration
  let hudHidden = false;
  let posScratchPtr = 0;
  let toastTimer = null;
  let appReady = false;

  function setProgress(pct, text) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    progressFill.style.width = `${clamped}%`;
    loadPct.textContent = `${clamped}%`;
    if (text) loadStatus.textContent = text;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function focusCanvas() {
    if (document.activeElement && document.activeElement !== canvas) {
      document.activeElement.blur();
    }
    canvas.focus({ preventScroll: true });
  }

  async function fetchArrayBuffer(url, onProgress) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const totalHeader = res.headers.get('X-Uncompressed-Length') || res.headers.get('Content-Length');
    const total = totalHeader ? parseInt(totalHeader, 10) : 0;
    if (!res.body || !onProgress) {
      return new Uint8Array(await res.arrayBuffer());
    }
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
      if (total > 0) onProgress(Math.min(1, received / total));
    }
    const out = new Uint8Array(received);
    let off = 0;
    for (const c of chunks) {
      out.set(c, off);
      off += c.byteLength;
    }
    return out;
  }

  function waitForRomUpload() {
    romPickerBox.classList.remove('hidden');
    loadStatus.textContent = 'Waiting for SM64 US ROM (.z64)...';
    return new Promise((resolve) => {
      romFileInput.addEventListener('change', async () => {
        const file = romFileInput.files && romFileInput.files[0];
        if (!file) return;
        const buf = new Uint8Array(await file.arrayBuffer());
        romPickerBox.classList.add('hidden');
        resolve(buf);
      }, { once: true });
    });
  }

  function reportClient(level, msg) {
    try {
      fetch('/api/client-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level, msg: String(msg), ua: navigator.userAgent }),
      }).catch(() => {});
    } catch {}
  }

  window.addEventListener('error', (ev) => {
    const msg = `${ev.message} (${ev.filename}:${ev.lineno})`;
    loadStatus.textContent = `Error: ${ev.message}`;
    reportClient('error', msg);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const msg = String(ev.reason?.stack || ev.reason || 'Unhandled rejection');
    loadStatus.textContent = `Error: ${ev.reason?.message || ev.reason}`;
    reportClient('rejection', msg);
  });

  function resizeCanvas() {
    const w = Math.max(320, Math.min(1920, Math.floor(window.innerWidth)));
    const h = Math.max(240, Math.min(1080, Math.floor(window.innerHeight)));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Render Fast Travel List
  function renderTravelList() {
    const q = (travelSearch.value || '').trim().toLowerCase();
    travelList.innerHTML = '';

    if (activeTab === 'landmarks') {
      const items = (landmarksData.landmarks || []).filter((lm) =>
        !q || lm.name.toLowerCase().includes(q) || (lm.desc || '').toLowerCase().includes(q)
      );
      for (const lm of items) {
        const btn = document.createElement('button');
        btn.className = 'travel-item';
        btn.innerHTML = `<div class="travel-item-title">${lm.name}</div><div class="travel-item-desc">${lm.desc || ''}</div>`;
        btn.addEventListener('click', () => {
          teleportTo(lm.x, lm.y, lm.z, lm.yaw ?? 90, lm.name);
          closeDrawers();
          focusCanvas();
        });
        travelList.appendChild(btn);
      }
    } else {
      const items = (landmarksData.buildings || []).filter((b) =>
        !q || b.n.toLowerCase().includes(q)
      );
      for (const b of items.slice(0, 120)) {
        const btn = document.createElement('button');
        btn.className = 'travel-item';
        const offsetM = Math.max(14, (b.r || 18) + 8);
        const tx = Math.round(b.x * GT_SCALE);
        const tz = Math.round((b.z + offsetM) * GT_SCALE);
        btn.innerHTML = `<div class="travel-item-title">${b.n}</div><div class="travel-item-desc">${Math.round(b.x)}m E, ${Math.round(b.z)}m S</div>`;
        btn.addEventListener('click', () => {
          teleportTo(tx, -5000, tz, 180, b.n);
          closeDrawers();
          focusCanvas();
        });
        travelList.appendChild(btn);
      }
    }
  }

  function closeDrawers() {
    travelDrawer.classList.add('hidden');
    helpCard.classList.add('hidden');
  }

  function toggleTravelDrawer() {
    const opening = travelDrawer.classList.contains('hidden');
    closeDrawers();
    if (opening) {
      travelDrawer.classList.remove('hidden');
      renderTravelList();
      travelSearch.focus();
    } else {
      focusCanvas();
    }
  }

  function toggleHelpCard() {
    const opening = helpCard.classList.contains('hidden');
    closeDrawers();
    if (opening) helpCard.classList.remove('hidden');
    else focusCanvas();
  }

  // Native WASM Bridges
  function teleportTo(x, y, z, yawDeg = 90, label = '') {
    if (!window.Module || !window.Module._gt_teleport_mario) return;
    window.Module._gt_teleport_mario(x, y, z, yawDeg);
    if (label) showToast(`Warped to ${label}`);
  }

  function getMarioPos() {
    if (!window.Module || !window.Module._gt_get_mario_pos || !posScratchPtr) return null;
    window.Module._gt_get_mario_pos(posScratchPtr);
    const idx = posScratchPtr >> 2;
    const h = window.Module.HEAPF32;
    return { x: h[idx], y: h[idx + 1], z: h[idx + 2], yaw: h[idx + 3] };
  }

  function setTimeOfDay(idx, silent = false) {
    timePreset = ((idx % TIME_PRESETS.length) + TIME_PRESETS.length) % TIME_PRESETS.length;
    if (window.Module && window.Module._gt_set_time_of_day) {
      window.Module._gt_set_time_of_day(timePreset);
    }
    $('time-ico').innerHTML = TIME_PRESETS[timePreset].svg;
    $('time-label').textContent = TIME_PRESETS[timePreset].name;
    if (!silent) showToast(`Sky: ${TIME_PRESETS[timePreset].name}`);
  }

  function cycleCameraMode() {
    camModeIdx = (camModeIdx + 1) % CAM_MODES.length;
    if (window.Module && window.Module._gt_set_mouse_camera && window.Module._gt_toggle_camera_mode) {
      if (camModeIdx === 0) {
        // Classic -> Free 360
        window.Module._gt_toggle_camera_mode();
        window.Module._gt_set_mouse_camera(0);
      } else if (camModeIdx === 1) {
        // Free 360 -> Mouse Look
        window.Module._gt_set_mouse_camera(1);
      } else {
        // Mouse Look -> Classic
        window.Module._gt_set_mouse_camera(0);
        window.Module._gt_toggle_camera_mode();
      }
    }
    $('cam-label').textContent = CAM_MODES[camModeIdx];
    showToast(`Camera: ${CAM_MODES[camModeIdx]}`);
  }

  function cycleCameraZoom() {
    camDistIdx = (camDistIdx + 1) % 3;
    if (window.Module && window.Module._gt_set_camera_distance) {
      window.Module._gt_set_camera_distance(camDistIdx);
    }
    const labels = ['Close', 'Medium', 'Wide Campus'];
    showToast(`Camera Distance: ${labels[camDistIdx]}`);
  }

  // Nearest campus building / landmark telemetry loop
  function updateLocationHud() {
    const p = getMarioPos();
    if (!p) return;
    const xm = p.x / GT_SCALE;
    const ym = p.y / GT_SCALE;
    const zm = p.z / GT_SCALE;

    let bestName = 'Georgia Tech Campus';
    let bestDist = Infinity;

    for (const lm of landmarksData.landmarks || []) {
      const d = Math.hypot(xm - lm.xm, zm - lm.zm);
      if (d < 62 && d < bestDist) {
        bestDist = d;
        bestName = lm.name;
      }
    }
    if (bestDist > 42) {
      for (const b of landmarksData.buildings || []) {
        const d = Math.hypot(xm - b.x, zm - b.z) - (b.r || 15) * 0.45;
        if (d < 68 && d < bestDist) {
          bestDist = d;
          bestName = b.n;
        }
      }
    }

    const ew = xm >= 0 ? `${Math.round(xm)}m E` : `${Math.round(-xm)}m W`;
    const ns = zm >= 0 ? `${Math.round(zm)}m S` : `${Math.round(-zm)}m N`;
    locNameEl.textContent = bestName;
    locMetaEl.textContent = `${ew} · ${ns} · Elev ${ym >= 0 ? '+' : ''}${Math.round(ym)}m`;
  }

  // Wire UI Events
  $('btn-travel').addEventListener('click', (e) => { e.currentTarget.blur(); toggleTravelDrawer(); });
  $('btn-close-travel').addEventListener('click', () => { closeDrawers(); focusCanvas(); });
  $('btn-help').addEventListener('click', (e) => { e.currentTarget.blur(); toggleHelpCard(); });
  $('btn-close-help').addEventListener('click', () => { closeDrawers(); focusCanvas(); });
  $('btn-time').addEventListener('click', (e) => { e.currentTarget.blur(); setTimeOfDay(timePreset + 1); focusCanvas(); });
  $('btn-cam').addEventListener('click', (e) => { e.currentTarget.blur(); cycleCameraMode(); focusCanvas(); });
  $('btn-zoom').addEventListener('click', (e) => { e.currentTarget.blur(); cycleCameraZoom(); focusCanvas(); });
  $('btn-fs').addEventListener('click', (e) => {
    e.currentTarget.blur();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
    focusCanvas();
  });

  $('tab-landmarks').addEventListener('click', () => {
    activeTab = 'landmarks';
    $('tab-landmarks').classList.add('active');
    $('tab-buildings').classList.remove('active');
    renderTravelList();
  });
  $('tab-buildings').addEventListener('click', () => {
    activeTab = 'buildings';
    $('tab-buildings').classList.add('active');
    $('tab-landmarks').classList.remove('active');
    renderTravelList();
  });
  travelSearch.addEventListener('input', renderTravelList);

  // Keyboard shortcuts & browser scroll prevention
  window.addEventListener('keydown', (e) => {
    const typing = document.activeElement === travelSearch;
    if (e.code === 'Escape' && (!travelDrawer.classList.contains('hidden') || !helpCard.classList.contains('hidden'))) {
      closeDrawers();
      focusCanvas();
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (typing) {
      e.stopPropagation();
      return;
    }
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    if (!appReady) return;
    if (e.code === 'KeyM') { toggleTravelDrawer(); e.preventDefault(); }
    else if (e.code === 'KeyT') { setTimeOfDay(timePreset + 1); }
    else if (e.code === 'KeyC') { cycleCameraMode(); }
    else if (e.code === 'KeyV') { cycleCameraZoom(); }
    else if (e.code === 'KeyH') {
      hudHidden = !hudHidden;
      hud.classList.toggle('hud-hidden', hudHidden);
    } else if (e.key === '?') {
      toggleHelpCard();
    }
  }, true);

  canvas.addEventListener('mousedown', () => {
    closeDrawers();
    focusCanvas();
  });

  // Expose API for power users & automated verification
  window.gtApp = {
    get ready() { return appReady; },
    get landmarks() { return landmarksData; },
    teleport: teleportTo,
    getMarioPos,
    setTimeOfDay,
    setCameraDistance: (idx) => {
      camDistIdx = idx;
      window.Module?._gt_set_camera_distance?.(idx);
    },
    setCameraAngle: (yawDeg, tiltDeg) => {
      window.Module?._gt_set_camera_angle?.(yawDeg, tiltDeg);
    },
    toggleHud: (visible) => {
      hudHidden = !visible;
      hud.classList.toggle('hud-hidden', hudHidden);
    },
  };

  // Boot Sequence
  async function boot() {
    try {
      setProgress(5, 'Loading Georgia Tech landmark directory...');
      landmarksData = await (await fetch('assets/gt_landmarks.json')).json();

      // Parallel fetch of ROM, Campus 3D Geometry, Campus Collision, Lang, Palettes
      setProgress(10, 'Downloading Super Mario 64 ROM & Georgia Tech Campus...');
      const prog = { rom: 0, gfx: 0, col: 0 };
      const updateTotal = () => {
        const pct = 10 + prog.rom * 15 + prog.gfx * 42 + prog.col * 10;
        setProgress(pct, 'Downloading Georgia Tech Campus (3D buildings, terrain, landmarks)...');
      };

      const romPromise = fetchArrayBuffer('/rom/sm64.z64', (p) => { prog.rom = p; updateTotal(); })
        .catch(() => waitForRomUpload());
      const gfxPromise = fetchArrayBuffer('assets/gt_campus_gfx.bin', (p) => { prog.gfx = p; updateTotal(); });
      const colPromise = fetchArrayBuffer('assets/gt_campus_col.bin', (p) => { prog.col = p; updateTotal(); });
      const langPromise = fetchArrayBuffer('lang/English.ini');
      const palListPromise = fetch('/palettes/list.json').then((r) => r.ok ? r.json() : []).catch(() => []);

      const [romBytes, gfxBytes, colBytes, langBytes, palList] = await Promise.all([
        romPromise, gfxPromise, colPromise, langPromise, palListPromise
      ]);

      const palFiles = await Promise.all(
        palList.map(async (name) => ({ name, bytes: await fetchArrayBuffer(`palettes/${name}`) }))
      );

      setProgress(82, 'Loading WebAssembly Super Mario 64 engine...');

      // Configure Emscripten Module BEFORE loading sm64coopdx.js
      window.Module = {
        canvas,
        noInitialRun: true,
        print: (txt) => console.log('[SM64]', txt),
        printErr: (txt) => {
          console.warn('[SM64]', txt);
          if (/error|fatal|failed/i.test(txt)) reportClient('wasm-err', txt);
        },
        onAbort: (what) => {
          const msg = `Engine aborted: ${what}`;
          console.error('[GT SM64]', msg);
          loadingOverlay.classList.remove('hidden', 'fade-out');
          loadStatus.textContent = msg;
          reportClient('abort', msg);
        },
        onRuntimeInitialized: () => {
          try {
            setProgress(92, 'Mounting Georgia Tech Campus into virtual filesystem...');
            const FS = window.Module.FS;
            const mkdirSafe = (p) => { try { FS.mkdir(p); } catch {} };
            mkdirSafe('/sm64');
            mkdirSafe('/sm64/user');
            mkdirSafe('/sm64/lang');
            mkdirSafe('/sm64/palettes');

            FS.writeFile('/sm64/baserom.us.z64', romBytes);
            FS.writeFile('/sm64/gt_campus_gfx.bin', gfxBytes);
            FS.writeFile('/sm64/gt_campus_col.bin', colBytes);
            FS.writeFile('/sm64/lang/English.ini', langBytes);
            for (const pf of palFiles) {
              FS.writeFile(`/sm64/palettes/${pf.name}`, pf.bytes);
            }

            setProgress(98, 'Launching Georgia Tech Campus...');
            resizeCanvas();

            // Allocate 16-byte float scratch buffer for live Mario telemetry
            posScratchPtr = window.Module._malloc(16);

            // Start sm64coopdx main()
            window.Module.callMain([]);

            // Free temporary binary copies from MEMFS now that GPU VBOs & collision grid are loaded
            try { FS.unlink('/sm64/gt_campus_gfx.bin'); } catch {}
            try { FS.unlink('/sm64/gt_campus_col.bin'); } catch {}

            // Default slightly zoomed-out campus camera distance so architecture shines
            setTimeout(() => {
              if (window.Module._gt_set_camera_distance) {
                window.Module._gt_set_camera_distance(1);
              }
            }, 350);

            setProgress(100, 'Welcome to Georgia Tech!');
            appReady = true;
            reportClient('ready', `canvas=${canvas.width}x${canvas.height}`);
            hud.classList.remove('hidden');
            loadingOverlay.classList.add('fade-out');
            setTimeout(() => loadingOverlay.classList.add('hidden'), 400);
            focusCanvas();

            setInterval(updateLocationHud, 200);
          } catch (err) {
            console.error('[GT SM64] Runtime init failed:', err);
            loadingOverlay.classList.remove('hidden', 'fade-out');
            loadStatus.textContent = `Init Error: ${err.message}`;
            reportClient('init-err', err.stack || err.message);
          }
        },
      };

      const script = document.createElement('script');
      script.src = 'sm64coopdx.js';
      script.async = true;
      script.onerror = () => {
        loadStatus.textContent = 'Failed to load sm64coopdx.js';
      };
      document.body.appendChild(script);
    } catch (err) {
      console.error('[GT SM64] Boot error:', err);
      loadStatus.textContent = `Load Error: ${err.message}`;
    }
  }

  boot();
})();
