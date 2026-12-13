const GREEN = { key: "tech_green", name: "Tech Green", x: 0, z: 0 };
export const startPoint = GREEN;
const first = [
  "tech_green",
  "tech_tower",
  "bobby_dodd",
  "campanile",
  "culc",
  "crc",
  "west_village",
  "tech_square",
  "klaus",
  "mccamish",
];
const doors = {
  tech_tower: [243, 282],
  culc: [66, 54],
  student_center: [-123, 74],
  klaus: [75, -263],
  crc: [-529, -88],
  west_village: [-670, -516],
  bobby_dodd: [417, 237],
  campanile: [-70, 35],
  fifth_street_bridge: [603, -247],
};
export function destinations(ctx) {
  const all = [];
  for (const [key, { meta }] of ctx.landmarks) {
    if (!meta.anchor || !meta.name) continue;
    const [x, z] = doors[key] || meta.anchor;
    all.push({ key, name: meta.name, x, z });
  }
  for (const b of ctx.world.buildings) {
    if (
      !b.campus ||
      !b.name ||
      all.some((p) => p.name.toLowerCase() === b.name.toLowerCase())
    )
      continue;
    all.push({ key: b.id, name: b.name, x: b.cx, z: b.cz });
  }
  return all.sort(
    (a, b) =>
      (first.includes(a.key) ? first.indexOf(a.key) : 100) -
        (first.includes(b.key) ? first.indexOf(b.key) : 100) ||
      a.name.localeCompare(b.name),
  );
}

export class CampusMap {
  constructor(ctx) {
    this.ctx = ctx;
    this.places = destinations(ctx);
    this.selection = GREEN;
    this.canvas = document.querySelector("#atlas");
    this.radar = document.querySelector("#radar");
    // One north-up cartographic backing is shared by the minimap and travel map.
    const t = ctx.terrain;
    this.bounds = { x: t.x0, z: t.z0, w: t.xMax - t.x0, h: t.zMax - t.z0 };
    this.base = document.createElement("canvas");
    this.base.width = 3200;
    this.scale = 3200 / this.bounds.w;
    this.base.height = Math.round(this.bounds.h * this.scale);
    const pen = this.base.getContext("2d");
    pen.fillStyle = "#d6dec2";
    pen.fillRect(0, 0, this.base.width, this.base.height);
    pen.scale(this.scale, this.scale);
    pen.translate(-t.x0, -t.z0);
    const path = (r) => {
      pen.moveTo(r[0], r[1]);
      for (let i = 2; i < r.length; i += 2) pen.lineTo(r[i], r[i + 1]);
    };
    for (const a of ctx.world.areas) {
      pen.fillStyle = /water|pond|pool/.test(a.kind)
        ? "#9fc7c3"
        : /wood|grass|park|pitch|garden/.test(a.kind)
          ? "#a9bf98"
          : "#c7cbb5";
      pen.beginPath();
      path(a.ring);
      pen.closePath();
      for (const hole of a.holes || []) {
        path(hole);
        pen.closePath();
      }
      pen.fill("evenodd");
    }
    pen.lineJoin = "round";
    pen.lineCap = "round";
    for (const r of ctx.world.roads) {
      pen.beginPath();
      path(r.pts);
      pen.strokeStyle = r.width > 8 ? "#e8d6a5" : "#f5f2e4";
      pen.lineWidth = Math.max(1.8, r.width);
      pen.stroke();
    }
    for (const b of ctx.world.buildings) {
      pen.fillStyle = b.campus ? "#949c87" : "#afb5a1";
      pen.strokeStyle = "#88907e";
      pen.lineWidth = 1.2;
      pen.beginPath();
      path(b.ring);
      pen.closePath();
      for (const hole of b.holes || []) {
        path(hole);
        pen.closePath();
      }
      pen.fill("evenodd");
      pen.stroke();
    }
    this.search = document.querySelector("#search");
    this.search.addEventListener("input", () => this.list());
    let pan = null;
    this.canvas.addEventListener("pointerdown", (e) => {
      this.canvas.setPointerCapture(e.pointerId);
      pan = {
        x: e.clientX,
        y: e.clientY,
        center: [...this.viewCenter],
        moved: false,
      };
    });
    this.canvas.addEventListener("pointermove", (e) => {
      if (!pan) return;
      const rect = this.canvas.getBoundingClientRect(),
        dx = e.clientX - pan.x,
        dy = e.clientY - pan.y;
      if (Math.hypot(dx, dy) > 4) pan.moved = true;
      if (!pan.moved) return;
      this.viewCenter = [
        pan.center[0] - (dx * this.zoom) / rect.width,
        pan.center[1] - (dy * this.zoom) / rect.width,
      ];
      this.draw();
    });
    this.canvas.addEventListener("pointercancel", () => {
      pan = null;
    });
    this.canvas.addEventListener("pointerup", (e) => {
      if (!pan) return;
      const moved = pan.moved;
      pan = null;
      if (moved) return;
      const rect = this.canvas.getBoundingClientRect(),
        x = this.view.x + ((e.clientX - rect.left) / rect.width) * this.view.w,
        z = this.view.z + ((e.clientY - rect.top) / rect.height) * this.view.h;
      const near = this.marked.find(
        (p) => Math.hypot(p.x - x, p.z - z) < this.view.w / 35,
      );
      this.select(near || { key: "pin", name: "Dropped pin", x, z }, false);
    });
    this.viewCenter = [35, -190];
    this.zoom = 2250;
    document.querySelector("#zoom-in").onclick = () =>
      this.setZoom(this.zoom / 1.6);
    document.querySelector("#zoom-out").onclick = () =>
      this.setZoom(this.zoom * 1.6);
    document.querySelector("#map-center").onclick = () => {
      const p = ctx.avatar.pos;
      this.viewCenter = [p.x, p.z];
      this.draw();
    };
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const rect = this.canvas.getBoundingClientRect(),
          fx = (e.clientX - rect.left) / rect.width - 0.5,
          fz = (e.clientY - rect.top) / rect.height - 0.5;
        const next = Math.max(
          300,
          Math.min(7400, this.zoom * Math.exp(e.deltaY * 0.0014)),
        );
        this.viewCenter[0] += fx * (this.zoom - next);
        this.viewCenter[1] +=
          (fz * (this.zoom - next) * rect.height) / rect.width;
        this.zoom = next;
        this.draw();
      },
      { passive: false },
    );
  }
  setZoom(value) {
    this.zoom = Math.max(300, Math.min(7400, value));
    this.draw();
  }
  select(p, center = true) {
    this.selection = p;
    document.querySelector("#selection").textContent = p.name;
    if (
      center &&
      this.view &&
      (p.x < this.view.x ||
        p.x > this.view.x + this.view.w ||
        p.z < this.view.z ||
        p.z > this.view.z + this.view.h)
    )
      this.viewCenter = [p.x, p.z];
    this.list();
    this.draw();
  }
  list() {
    const holder = document.querySelector("#places");
    holder.replaceChildren();
    const query = this.search.value.toLowerCase().trim();
    const results = this.places.filter((p) =>
      p.name.toLowerCase().includes(query),
    );
    for (const p of results) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = p.name;
      if (p.key === this.selection.key) btn.className = "active";
      btn.onclick = () => this.select(p);
      holder.append(btn);
    }
    if (!results.length) holder.textContent = "No matching landmarks.";
  }
  region(pen, w, h, x, z, width) {
    const height = (width * h) / w,
      b = this.bounds;
    pen.fillStyle = "#c9d2b8";
    pen.fillRect(0, 0, w, h);
    pen.drawImage(
      this.base,
      (x - width / 2 - b.x) * this.scale,
      (z - height / 2 - b.z) * this.scale,
      width * this.scale,
      height * this.scale,
      0,
      0,
      w,
      h,
    );
    return { x: x - width / 2, z: z - height / 2, w: width, h: height };
  }
  draw() {
    const c = this.canvas,
      rect = c.getBoundingClientRect();
    if (!rect.width) return;
    const d = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(rect.width * d);
    c.height = Math.round(rect.height * d);
    const pen = c.getContext("2d"),
      v = (this.view = this.region(
        pen,
        c.width,
        c.height,
        ...this.viewCenter,
        this.zoom,
      ));
    const dot = (p, r, col) => {
      const x = ((p.x - v.x) / v.w) * c.width,
        y = ((p.z - v.z) / v.h) * c.height;
      pen.beginPath();
      pen.arc(x, y, r * d, 0, 2 * Math.PI);
      pen.fillStyle = col;
      pen.fill();
      pen.strokeStyle = "#fcf8ea";
      pen.lineWidth = 2 * d;
      pen.stroke();
    };
    this.marked = this.places.filter(
      (p) =>
        first.includes(p.key) ||
        p === this.selection ||
        (this.zoom < 700 &&
          p.x > v.x &&
          p.x < v.x + v.w &&
          p.z > v.z &&
          p.z < v.z + v.h),
    );
    for (const p of this.marked) dot(p, 3.7, "#414e43");
    dot(this.ctx.avatar.pos, 5, "#488e94");
    dot(this.selection, 6, "#d99112");
  }
  drawRadar(yaw) {
    const c = this.radar,
      g = c.getContext("2d"),
      p = this.ctx.avatar.pos;
    this.region(g, c.width, c.height, p.x, p.z, 260);
    g.save();
    g.translate(75, 75);
    g.rotate(yaw);
    g.beginPath();
    g.moveTo(0, -13);
    g.lineTo(8, 8);
    g.lineTo(0, 4);
    g.lineTo(-8, 8);
    g.closePath();
    g.fillStyle = "#e5402b";
    g.fill();
    g.strokeStyle = "#fff";
    g.lineWidth = 2.5;
    g.stroke();
    g.restore();
  }
  nearest(p) {
    let best = Infinity,
      name = "Georgia Tech";
    for (const loc of this.places) {
      const d = Math.hypot(loc.x - p.x, loc.z - p.z);
      if (d < best && d < 175) {
        name = loc.name;
        best = d;
      }
    }
    return name;
  }
}
