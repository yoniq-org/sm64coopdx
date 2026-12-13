/**
 * Pure-JS Procedural 1024x1024 RGBA Texture Atlas Generator
 * Generates crisp athletic fields, stadium scoreboard, courts, and GT signage.
 */

export const ATLAS_W = 1024;
export const ATLAS_H = 1024;

// Minimal 5x7 crisp bitmap font for signage, endzones, scoreboard, yard numbers
const FONT = {
  'A': ['01110','10001','10001','11111','10001','10001','10001'],
  'B': ['11110','10001','10001','11110','10001','10001','11110'],
  'C': ['01111','10000','10000','10000','10000','10000','01111'],
  'D': ['11110','10001','10001','10001','10001','10001','11110'],
  'E': ['11111','10000','10000','11110','10000','10000','11111'],
  'F': ['11111','10000','10000','11110','10000','10000','10000'],
  'G': ['01111','10000','10000','10111','10001','10001','01110'],
  'H': ['10001','10001','10001','11111','10001','10001','10001'],
  'I': ['11111','00100','00100','00100','00100','00100','11111'],
  'J': ['00111','00010','00010','00010','10010','10010','01100'],
  'K': ['10001','10010','10100','11000','10100','10010','10001'],
  'L': ['10000','10000','10000','10000','10000','10000','11111'],
  'M': ['10001','11011','10101','10101','10001','10001','10001'],
  'N': ['10001','11001','10101','10011','10001','10001','10001'],
  'O': ['01110','10001','10001','10001','10001','10001','01110'],
  'P': ['11110','10001','10001','11110','10000','10000','10000'],
  'Q': ['01110','10001','10001','10001','10101','10010','01101'],
  'R': ['11110','10001','10001','11110','10100','10010','10001'],
  'S': ['01111','10000','10000','01110','00001','00001','11110'],
  'T': ['11111','00100','00100','00100','00100','00100','00100'],
  'U': ['10001','10001','10001','10001','10001','10001','01110'],
  'V': ['10001','10001','10001','10001','10001','01010','00100'],
  'W': ['10001','10001','10001','10101','10101','11011','10001'],
  'X': ['10001','10001','01010','00100','01010','10001','10001'],
  'Y': ['10001','10001','01010','00100','00100','00100','00100'],
  'Z': ['11111','00001','00010','00100','01000','10000','11111'],
  '0': ['01110','10011','10101','10101','11001','10001','01110'],
  '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00110','01000','10000','11111'],
  '3': ['11110','00001','00001','01110','00001','00001','11110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'],
  '5': ['11111','10000','11110','00001','00001','10001','01110'],
  '6': ['01110','10000','11110','10001','10001','10001','01110'],
  '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'],
  '9': ['01110','10001','10001','01111','00001','00001','01110'],
  '-': ['00000','00000','00000','11111','00000','00000','00000'],
  '!': ['00100','00100','00100','00100','00100','00000','00100'],
  '.': ['00000','00000','00000','00000','00000','01100','01100'],
  ' ': ['00000','00000','00000','00000','00000','00000','00000'],
};

class Canvas2D {
  constructor(w, h) {
    this.w = w; this.h = h;
    this.data = new Uint8Array(w * h * 4);
  }
  setPx(x, y, r, g, b, a = 255) {
    x = x | 0; y = y | 0;
    if (x < 0 || x >= this.w || y < 0 || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.data[i] = r; this.data[i + 1] = g; this.data[i + 2] = b; this.data[i + 3] = a;
  }
  fillRect(x, y, w, h, r, g, b, a = 255) {
    const x0 = Math.max(0, x | 0), y0 = Math.max(0, y | 0);
    const x1 = Math.min(this.w, (x + w) | 0), y1 = Math.min(this.h, (y + h) | 0);
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) {
        const i = (yy * this.w + xx) * 4;
        this.data[i] = r; this.data[i + 1] = g; this.data[i + 2] = b; this.data[i + 3] = a;
      }
    }
  }
  strokeRect(x, y, w, h, t, r, g, b) {
    this.fillRect(x, y, w, t, r, g, b);
    this.fillRect(x, y + h - t, w, t, r, g, b);
    this.fillRect(x, y, t, h, r, g, b);
    this.fillRect(x + w - t, y, t, h, r, g, b);
  }
  strokeCircle(cx, cy, rad, t, r, g, b) {
    const r0 = rad - t * 0.5, r1 = rad + t * 0.5;
    for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) {
      for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d >= r0 && d <= r1) this.setPx(x, y, r, g, b);
      }
    }
  }
  fillCircle(cx, cy, rad, r, g, b) {
    for (let y = Math.floor(cy - rad); y <= Math.ceil(cy + rad); y++) {
      for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x++) {
        if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= rad * rad) this.setPx(x, y, r, g, b);
      }
    }
  }
  drawText(text, cx, cy, sx, sy, r, g, b, { rot90 = 0 } = {}) {
    text = text.toUpperCase();
    const charW = 6 * sx, charH = 7 * sy;
    const totalW = text.length * charW - sx;
    for (let idx = 0; idx < text.length; idx++) {
      const glyph = FONT[text[idx]] || FONT[' '];
      const gx0 = -totalW * 0.5 + idx * charW;
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] !== '1') continue;
          const lx = gx0 + col * sx;
          const ly = -charH * 0.5 + row * sy;
          if (rot90 === 0) {
            this.fillRect(cx + lx, cy + ly, sx, sy, r, g, b);
          } else if (rot90 === 1) {
            this.fillRect(cx - ly - sy, cy + lx, sy, sx, r, g, b);
          } else if (rot90 === -1) {
            this.fillRect(cx + ly, cy - lx - sx, sy, sx, r, g, b);
          } else if (rot90 === 2) {
            this.fillRect(cx - lx - sx, cy - ly - sy, sx, sy, r, g, b);
          }
        }
      }
    }
  }
}

export function buildTextureAtlas() {
  const cv = new Canvas2D(ATLAS_W, ATLAS_H);
  cv.fillRect(0, 0, ATLAS_W, ATLAS_H, 200, 200, 200);

  // ==========================================================================
  // REGION 0: [0..512, 0..1024] — BOBBY DODD STADIUM HYUNDAI FIELD!
  // Field total length = 120 yards (10yd North endzone + 100yd playing field + 10yd South endzone)
  // ==========================================================================
  const fw = 512, fh = 1024;
  // Green apron around field
  cv.fillRect(0, 0, fw, fh, 46, 114, 48);
  const mx = 24, my = 24;
  const playW = fw - mx * 2;
  const playH = fh - my * 2;
  const ydPx = playH / 120.0;

  // Alternating mowed grass bands every 5 yards
  for (let yd = 10; yd < 110; yd += 5) {
    const y0 = my + yd * ydPx;
    const band = ((yd - 10) / 5) & 1;
    const r = band ? 54 : 66, g = band ? 132 : 148, b = band ? 48 : 56;
    cv.fillRect(mx, y0, playW, ydPx * 5 + 1, r, g, b);
  }

  // North Endzone (Tech Gold #B3A369 / #EAAA00 with Navy border & "GEORGIA TECH")
  cv.fillRect(mx, my, playW, ydPx * 10, 179, 163, 105);
  cv.strokeRect(mx, my, playW, ydPx * 10, 4, 0, 48, 87);
  cv.drawText('GEORGIA TECH', fw * 0.5, my + ydPx * 5, 6, 7, 0, 48, 87);

  // South Endzone (GT Navy #003057 with Gold "GEORGIA TECH")
  cv.fillRect(mx, my + ydPx * 110, playW, ydPx * 10, 0, 48, 87);
  cv.strokeRect(mx, my + ydPx * 110, playW, ydPx * 10, 4, 234, 170, 0);
  cv.drawText('GEORGIA TECH', fw * 0.5, my + ydPx * 115, 6, 7, 234, 170, 0, { rot90: 2 });

  // Outer white boundary & goal lines
  cv.strokeRect(mx, my, playW, playH, 5, 245, 248, 245);
  cv.fillRect(mx, my + ydPx * 10 - 2, playW, 5, 245, 248, 245);
  cv.fillRect(mx, my + ydPx * 110 - 2, playW, 5, 245, 248, 245);

  // Every 5-yard line & hash marks
  for (let yd = 15; yd <= 105; yd += 5) {
    const y = my + yd * ydPx;
    cv.fillRect(mx, y - 1, playW, 3, 242, 246, 242);
  }
  for (let yd = 11; yd < 110; yd++) {
    if (yd % 5 === 0) continue;
    const y = my + yd * ydPx;
    cv.fillRect(mx + 6, y, 8, 2, 235, 240, 235);
    cv.fillRect(mx + playW - 14, y, 8, 2, 235, 240, 235);
    cv.fillRect(mx + playW * 0.38, y, 8, 2, 235, 240, 235);
    cv.fillRect(mx + playW * 0.62 - 8, y, 8, 2, 235, 240, 235);
  }

  // Yard numbers (10, 20, 30, 40, 50, 40, 30, 20, 10)
  const nums = [10, 20, 30, 40, 50, 40, 30, 20, 10];
  for (let i = 0; i < nums.length; i++) {
    const y = my + (20 + i * 10) * ydPx;
    const s = String(nums[i]);
    cv.drawText(s, mx + 52, y, 3, 4, 245, 248, 245, { rot90: 1 });
    cv.drawText(s, mx + playW - 52, y, 3, 4, 245, 248, 245, { rot90: -1 });
  }

  // Iconic Midfield 50-yard GT Gold & Navy Logo!
  const midY = my + 60 * ydPx;
  cv.fillCircle(fw * 0.5, midY, 54, 0, 48, 87);
  cv.strokeCircle(fw * 0.5, midY, 52, 5, 255, 255, 255);
  cv.fillCircle(fw * 0.5, midY, 46, 179, 163, 105);
  cv.drawText('GT', fw * 0.5, midY, 7, 8, 0, 48, 87);

  // ==========================================================================
  // REGION 1: [512..1024, 0..256] — BOBBY DODD GIANT SCOREBOARD
  // ==========================================================================
  cv.fillRect(512, 0, 512, 256, 8, 24, 46);
  cv.strokeRect(516, 4, 504, 248, 6, 214, 176, 82);
  cv.fillRect(524, 14, 488, 54, 0, 48, 87);
  cv.drawText('BOBBY DODD STADIUM', 768, 41, 4, 5, 234, 170, 0);
  cv.drawText('GEORGIA TECH', 768, 104, 5, 6, 255, 255, 255);
  cv.fillRect(560, 142, 416, 62, 18, 38, 68);
  cv.strokeRect(560, 142, 416, 62, 3, 179, 163, 105);
  cv.drawText('GT 64 - 0', 768, 173, 6, 6, 255, 215, 64);
  cv.drawText('GO JACKETS!', 768, 228, 3, 4, 214, 176, 82);

  // ==========================================================================
  // REGION 2: [512..1024, 256..512] — ROE STAMPS RECREATION FIELD (SOCCER TURF)
  // ==========================================================================
  cv.fillRect(512, 256, 512, 256, 44, 128, 52);
  for (let i = 0; i < 16; i++) {
    const x0 = 512 + i * 32;
    cv.fillRect(x0, 256, 32, 256, i & 1 ? 50 : 62, i & 1 ? 134 : 150, i & 1 ? 52 : 60);
  }
  cv.strokeRect(530, 274, 476, 220, 4, 242, 246, 242);
  cv.fillRect(766, 274, 4, 220, 242, 246, 242);
  cv.strokeCircle(768, 384, 34, 4, 242, 246, 242);
  cv.strokeRect(530, 320, 68, 128, 4, 242, 246, 242);
  cv.strokeRect(938, 320, 68, 128, 4, 242, 246, 242);
  cv.strokeRect(530, 350, 26, 68, 3, 242, 246, 242);
  cv.strokeRect(980, 350, 26, 68, 3, 242, 246, 242);

  // ==========================================================================
  // REGION 3: [512..1024, 512..768] — PETERS DECK BLUE TENNIS / BASKETBALL COURT
  // ==========================================================================
  cv.fillRect(512, 512, 512, 256, 56, 118, 72); // outer green surround
  cv.fillRect(556, 540, 424, 200, 42, 92, 162); // tournament blue court
  cv.strokeRect(556, 540, 424, 200, 4, 245, 248, 250);
  // Tennis singles sidelines & service boxes
  cv.fillRect(556, 564, 424, 3, 245, 248, 250);
  cv.fillRect(556, 713, 424, 3, 245, 248, 250);
  cv.fillRect(766, 540, 4, 200, 245, 248, 250);
  cv.fillRect(654, 564, 3, 152, 245, 248, 250);
  cv.fillRect(880, 564, 3, 152, 245, 248, 250);
  cv.fillRect(654, 639, 229, 3, 245, 248, 250);

  // ==========================================================================
  // REGION 4: [512..1024, 768..1024] — GT CAMPUS SIGNAGE
  // ==========================================================================
  // Top half [512..1024, 768..896]: Georgia Tech Monument Sign
  cv.fillRect(512, 768, 512, 128, 0, 42, 78);
  cv.strokeRect(518, 774, 500, 116, 6, 179, 163, 105);
  cv.drawText('GEORGIA TECH', 768, 816, 6, 6, 234, 170, 0);
  cv.drawText('ATLANTA GA', 768, 864, 3, 4, 238, 240, 244);

  // Bottom half [512..1024, 896..1024]: Russ Chandler Outfield Green Monster / Scoreboard
  cv.fillRect(512, 896, 512, 128, 12, 48, 30);
  cv.strokeRect(518, 902, 500, 116, 5, 179, 163, 105);
  cv.drawText('RUSS CHANDLER', 768, 940, 5, 5, 234, 170, 0);
  cv.drawText('GT BASEBALL', 768, 988, 4, 4, 245, 248, 245);

  return { data: cv.data, width: ATLAS_W, height: ATLAS_H };
}
