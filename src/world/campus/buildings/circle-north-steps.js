// The old narrow ramp proxy did not reach the south door. Keep the
// surveyed 2.04 m run, five treads, carved cheeks and an open axis.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { B, face, rod, pole, quad } from '../core/geometry.js';
import { collegeAxis as x } from '../../../simulation/campus/college-entry.js';
import {
  northToe as y,
  northRun as run,
  northCount as count,
  northRise as rise,
  northWidth as w,
  northBase as base,
} from '../../../simulation/campus/circle-north.js';
import { Dice } from './design.js';
import { salt, lead, shadow, iron } from './circle-north-stone.js';
const cap = new M(0xb6afa4, 0.0212),
  mortar = new M(0x756f68, 0.0212);
const deck = base + count * rise;
const landing = y + run * count;
export function northPorch() {
  const d = new Dice(171806);
  B(x - w, landing, 0.062, x + w, -1.956, deck - 0.064, mortar);
  for (let j = 0; j < 8; j++) {
    const a = landing + ((-1.957 - landing) * j) / 8;
    for (let k = 0; k < 9; k++) {
      const left = x - w + (2 * w * k) / 9;
      B(
        left + 0.003,
        a,
        deck - 0.065,
        left + (2 * w) / 9 - 0.002,
        a + 0.597,
        deck,
        new M(d.tint(0x98938e, 0.061), 0.0212),
      );
    }
  }
  for (let i = 0; i < count; i++) {
    const h = base + rise * (i + 1),
      low = y + run * i;
    B(x - w, low, 0.084, x + w, low + run, h - 0.045, mortar);
    for (let j = 0; j < 6; j++) {
      const a = x - w + j * (w / 3);
      B(a + 0.003, low - 0.022, h - 0.048, a + w / 3 - 0.002, low + run, h, new M(d.tint(0xb2aaa2, 0.074), 0.0212));
    }
    face(new V(x - w + 0.047, low + 0.039, h + 0.002), X.scale(2 * w - 0.094), Y.scale(0.021), shadow);
  }
  for (const s of [-1, 1]) {
    const axis = x + s * (w + 0.473);
    B(axis - 0.484, landing - 0.018, 0.062, axis + 0.484, -2.391, deck + 0.053, mortar);
    B(axis - 0.507, landing - 0.028, deck + 0.049, axis + 0.508, -2.388, deck + 0.142, cap);
    const a = new V(axis - 0.502, y - 0.273, base + 0.181),
      b = a.add(X.scale(1.004));
    const v = new V(0, run * count + 0.288, deck - base);
    quad(a, b, b.add(v), a.add(v), salt);
    const span = new V(0, 0, 0.103);
    quad(a.sub(span), b.sub(span), b, a, cap);
    for (const p of [a, b]) {
      const bottom = new V(p.x, p.y, 0.073);
      quad(bottom, p, p.add(v), new V(p.x, landing, 0.073), mortar);
      rod(p, p.add(v), 0.089, cap, 6);
    }
    const start = a.add(X.scale(0.502)).add(new V(0, 0.22, 0.066));
    rod(start, start.add(v.scale(0.864)), 0.154, salt, 8);
    rod(start, start.add(v.scale(0.111)), 0.184, cap, 8);
    block(axis - 0.451, y - 0.276, axis + 0.451, -2.529);
    B(x + s * 2.804, -2.699, 0.041, x + s * 4.272, 1.648, deck + 0.216, shadow);
  }
  // The one centre rail is set just to the east of the player's entry
  // line. Its post bases and scrolls follow the actual reconstructed slope.
  const axis = x + 0.689;
  const point = (t, z) => new V(axis, y + t * run, base + (t + 0.5) * rise + z);
  for (const i of [0.5, 2.5, 4.5]) {
    const p = point(i, 0);
    pole(axis, p.y, p.z - 0.028, p.z + 0.886, 0.027, iron, 8);
    pole(axis, p.y, p.z - 0.004, p.z + 0.084, 0.051, lead, 8);
    for (const s of [-1, 1]) {
      const q = point(i, 0.451);
      const arc = (t) => q.add(new V(0, s * 0.137 * Math.sin(t), 0.143 * (1 - Math.cos(t))));
      for (let j = 0; j < 8; j++) rod(arc(j * 0.549), arc((j + 1) * 0.549), 0.011, iron, 4);
    }
  }
  rod(point(-0.014, 0.886), point(5.281, 0.886), 0.034, iron, 9);
  for (const s of [-1, 1]) {
    const p = point(s === -1 ? -0.014 : 5.281, 0.886);
    const arc = (t) => p.add(new V(0, 0.103 * s * Math.sin(t), 0.107 * (Math.cos(t) - 1)));
    for (let j = 0; j < 9; j++) rod(arc(j * 0.382), arc((j + 1) * 0.382), 0.03, iron, 7);
  }
  block(axis - 0.03, y - 0.082, axis + 0.03, landing + 0.146);
}
