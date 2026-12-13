// The scenery entry reads only these host services. Mario owns input and timing.
export function loadScenery(onProgress) {
  window.campusSleep = true;
  const fullDetail = new URLSearchParams(location.search).get('quality') === 'full';
  window.campusLayer = (name, ctx) => {
    if (name !== 'wreck' && name !== 'team_vehicles') return ctx;
    // Keep the models, their parking locations and their solid body colliders.
    // Driving modes, vehicle markers and their prompts belong to the simulator.
    return Object.assign(Object.create(ctx), {
      avatar: Object.assign(Object.create(ctx.avatar), { modes: new Map() }),
      interact: { add() {} },
      markers: new Map(),
    });
  };
  window.campusSceneryInput = {
    state: { touch: matchMedia('(pointer:coarse)').matches, enabled: false, locked: false },
    move: { x: 0, y: 0 },
    look: { dx: 0, dy: 0 },
    held: () => false,
    pressed: () => false,
    showButton() {},
    showTouch() {},
    update() {},
    endFrame() {},
    requestLock() {},
    exitLock() {},
    consume() {},
  };
  const softwareGL = (gl) => {
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    return (
      !!info &&
      /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
    );
  };
  window.campusContext = (canvas, settings) => {
    // Multisampling is fixed when the canvas creates its context.
    const probe = document
      .createElement('canvas')
      .getContext('webgl2', { powerPreference: settings.powerPreference });
    const antialias = fullDetail || !softwareGL(probe);
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
    return canvas.getContext('webgl2', { ...settings, antialias });
  };
  window.campusGeometry = (mesh, T) => {
    const geometry = mesh.geometry,
      pos = geometry?.attributes.position;
    if (!window.campusSoftware || !mesh.isMesh || mesh.isInstancedMesh || !pos) return geometry;
    if (!(pos.data?.array || pos.array)) return;
    if (!geometry.index && pos.count >= 810) {
      const index = pos.count > 65535 ? new Uint32Array(pos.count) : new Uint16Array(pos.count);
      for (let i = 0; i < index.length; i++) index[i] = i;
      geometry.setIndex(new T.BufferAttribute(index, 1));
    }
    return geometry;
  };
  window.campusMultiDraw = (gl) => {
    if (!window.campusSoftware) return null;
    const draw = gl.drawElements.bind(gl);
    return {
      multiDrawElementsWEBGL(mode, counts, firstCount, type, offsets, firstOffset, runs) {
        for (let i = 0; i < runs; i++) draw(mode, counts[firstCount + i], type, offsets[firstOffset + i]);
      },
    };
  };
  window.campusCellReach = (mesh) => {
    if (mesh.name.includes(':tile:') || mesh.name === 'ground:outer') return 620;
    if (mesh.name.startsWith('ground:') || mesh.parent?.name === 'signals') return 115;
    const layer = mesh.parent?.name || '';
    if (layer.includes('skyline')) return 2200;
    if (layer === 'trees' || layer === 'props' || layer === 'grass') return 70;
    if (layer === 'connector' || layer === 'highway') return 160;
    return 220;
  };
  window.campusResolution = (ratio, w, h) =>
    window.campusSoftware ? Math.min(ratio, Math.sqrt(64_000 / (w * h))) : ratio;
  window.campusGraphics = (gl, graphics) => {
    const software = softwareGL(gl);
    graphics.people = 'off';
    graphics.traffic = 'off';
    window.campusSoftware = software && !fullDetail;
    if (fullDetail) {
      graphics.sharp = '1';
      graphics.trees = 'full';
      graphics.shadows = 'full';
      return 'high';
    }
    if (window.campusSoftware) {
      graphics.shadows = 'off';
      graphics.sharp = '0.5';
      graphics.trees = 'simple';
      // The original low tier also streams the downtown and eastside districts
      // on approach, keeping their GPU uploads out of the first campus frames.
      return 'low';
    }
    return null;
  };
  window.rbGone = (error) => {
    throw error;
  };
  let landmarks = 0,
    reported = 0;
  const report = (value, phase) => {
    reported = Math.max(reported, value);
    onProgress(reported, phase);
  };
  window.rbBoot = {
    set(value, phase) {
      const mapped = value <= 0.76 ? value * 0.33 : 0.25 + (0.75 * (value - 0.76)) / 0.24;
      report(mapped, phase);
    },
    landmark(key, total) {
      report(0.31 + (0.48 * ++landmarks) / total, key.replaceAll('_', ' '));
    },
  };
  return new Promise((resolve, reject) => {
    let timer;
    import('/generated/scenery/entry.mjs')
      .then(() => {
        timer = setInterval(() => {
          if (window.rb?.ready) {
            clearInterval(timer);
            resolve(window.rb.ctx);
          }
          if (window.rb?.fatal) {
            clearInterval(timer);
            reject(new Error(window.rb.fatal));
          }
        }, 60);
      })
      .catch(reject);
  });
}
