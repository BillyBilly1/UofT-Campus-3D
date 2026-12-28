import { roofSlate } from '../../../engine/materials/masonry.js';
import { openPot } from './flues.js';
import { M } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { face, PI, quad, B, rod, pole } from '../core/geometry.js';
import { mix } from './debris.js';
import { tri } from './botany.js';

export const quarryField = new M(0x625950, 0.0216);

export const deep = new M(0x39332e, 0.0212);

export const quarryTrim = new M(0xa6967f, 0.0212);

export const bone = new M(0xb7a58d, 0.0212);

export const soft = new M(0x897c6f, 0.0212);

export const quarrySlate = new M(0x595c62, roofSlate);

export const damp = new M(0x514942, 0.0212);

export const quarryLead = new M(0x454545, 0.24);

export const quarryFrame = new M(0x413429, 0.241);

export function blocks(a, b, y, z, h, color, seed, course = 0.275) {
  if (b <= a || h <= z) {
    return;
  }
  let d = new Dice(((Math.imul(seed >>> 0, 21017) >>> 0) + 43877) >>> 0);
  let n = Math.trunc(Math.ceil((h - z) / course));
  let dy = (h - z) / n;
  for (let i = 0; i < n; i++) {
    let bottom = z + dy * i + 0.004;
    let x = a;
    while (x < b - 0.043) {
      let r = x + d.sample(0.361, 0.945) * (course / 0.275);
      if (r > b - 0.225) {
        r = b;
      }
      let tint = d.tint(color, 0.122);
      if (d.sample() < 0.11) {
        tint = d.pick([0x76665a, 0x72675b, 0x534c46, 0x675849, 0x4e4841]);
      }
      let py = y - d.sample(0.007, 0.039);
      let p = new V(x, py, bottom),
        u = new V(r - x - 0.008, 0, 0),
        v = Z.scale(dy - 0.012);
      face(p.clone(), u.clone(), v.clone(), new M(tint, 0.0212));
      face(p.add(v), u.clone(), Y.scale(y - py + 0.003), duplicate(soft));
      face(p.add(u), Y.scale(y - py + 0.003), v.clone(), duplicate(damp));
      x = r;
    }
  }
}

export function quarryBand(x, y, h, r, rise, width, depth, stone, pointed = false, N = 18, soffit = duplicate(deep)) {
  let pt = (t, off, dy) => {
    let u = Math.cos(PI * t);
    let k = pointed ? Math.sqrt(Math.max(0, 1 - Math.abs(u))) * (1 + 0.233 * Math.abs(u)) : Math.sin(PI * t);
    return new V(x + u * (r + off), y + dy, h + (rise + off) * k);
  };
  for (let i = 0; i < N; i++) {
    let a = i / N,
      b = (i + 1) / N;
    let p = pt(a, 0, 0),
      q = pt(b, 0, 0),
      c = pt(b, width, 0),
      e = pt(a, width, 0);
    let back = Y.scale(depth);
    quad(p.clone(), e.clone(), c.clone(), q.clone(), duplicate(i % 4 ? stone : soft));
    quad(p.clone(), q.clone(), q.add(back), p.add(back), duplicate(soffit));
    quad(e.clone(), e.add(back), c.add(back), c.clone(), stone);
    if (i && width > 0.093) {
      quad(
        p.sub(Y.scale(0.002)),
        e.sub(Y.scale(0.002)),
        e.add(Z.scale(0.009)).add(X.scale(0.009)),
        p.add(Z.scale(0.009)).add(X.scale(0.009)),
        duplicate(damp),
      );
    }
  }
}

export function quarryWindow(x, y, z, h, r, rise, margin, pointed = false, style = 0) {
  let py = y - 0.133;
  let room = Math.trunc(Math.floor(x * 1.593 + h * 7.131 + y * 0.456));
  let glass = new M(
    style == 2 ? 0x392e25 : style ? 0x3c4649 : 0x373a38,
    style == 2 ? 0.32 : 0.3791 + 0.00001 * (mix(room >>> 0) % 64),
  );
  let c = new V(x, py, h);
  let at = (i) => {
    let t = i / 18,
      u = Math.cos(PI * t);
    return c
      .add(X.scale(r * u))
      .add(
        Z.scale(
          rise * (pointed ? Math.sqrt(Math.max(0, 1 - Math.abs(u))) * (1 + 0.233 * Math.abs(u)) : Math.sin(PI * t)),
        ),
      );
  };
  for (let i = 0; i < 18; i++) {
    tri(c.clone(), at(i), at(i + 1), duplicate(glass));
  }
  face(new V(x - r, py, z), X.scale(r * 2), Z.scale(h - z), duplicate(glass));
  quarryBand(x, py - 0.201, h, r, rise, margin, 0.329, duplicate(quarryTrim), pointed);
  quarryBand(x, py - 0.136, h, r - 0.042, rise - 0.032, 0.052, 0.142, duplicate(bone), pointed);
  if (style == 2) {
    for (let j = -4; j <= 4; j++) {
      B(x + 0.2 * r * j - 0.083, py - 0.028, z, x + 0.2 * r * j + 0.081, py - 0.003, h - 0.068, duplicate(quarryFrame));
    }
  }
  for (let s of [-1, 1]) {
    let a = x + s * r;
    B(a, py - 0.204, z - 0.031, a + s * margin, y + 0.03, h + 0.008, duplicate(quarryTrim));
    B(a + s * 0.024, py - 0.241, h - 0.073, a + s * (margin + 0.045), y + 0.041, h + 0.047, duplicate(bone));
    B(a, py - 0.074, z, a - 0.053 * s, py, h, duplicate(quarryFrame));
    if (r > 0.48) {
      B(x + 0.475 * s * r - 0.014, py - 0.041, z, x + 0.475 * s * r + 0.014, py, h, duplicate(quarryFrame));
    }
  }
  if (r > 0.337) {
    B(x - 0.034, py - 0.064, z, x + 0.034, py, h + rise - 0.019, duplicate(quarryFrame));
  }
  for (let f of [0.396, 0.675, 1]) {
    B(x - r, py - 0.039, z + (h - z) * f - 0.022, x + r, py, z + (h - z) * f + 0.023, duplicate(quarryFrame));
  }
  B(x - r - margin - 0.064, py - 0.282, z - 0.134, x + r + margin + 0.064, y + 0.006, z + 0.019, duplicate(bone));
  B(x - r - margin, py - 0.176, z - 0.208, x + r + margin, y, z - 0.131, duplicate(soft));
}

export function quarryHip(x, y, w, d, e, h, end, roof = duplicate(quarrySlate)) {
  let a = x - w * 0.5,
    b = x + w * 0.5,
    c = y - d * 0.5,
    f = y + d * 0.5;
  let A = new V(a, c, e),
    D = new V(a, f, e),
    B1 = new V(b, c, e),
    C = new V(b, f, e);
  let P = new V(a + end, y, h),
    Q = new V(b - end, y, h);
  quad(A.clone(), B1.clone(), Q.clone(), P.clone(), duplicate(roof));
  quad(C.clone(), D.clone(), P.clone(), Q.clone(), duplicate(roof));
  tri(D.clone(), A.clone(), P.clone(), duplicate(roof));
  tri(B1.clone(), C.clone(), Q.clone(), duplicate(roof));
  B(a - 0.042, c - 0.042, e - 0.218, b + 0.042, f + 0.042, e + 0.031, duplicate(quarryLead));
  if (w > 2 * end + 0.016) {
    rod(P.clone(), Q.clone(), 0.086, duplicate(quarryLead), 6);
  }
  for (let t of [A.clone(), D.clone()]) {
    rod(t.clone(), P.clone(), 0.051, duplicate(quarryLead), 6);
  }
  for (let t of [C.clone(), B1.clone()]) {
    rod(t.clone(), Q.clone(), 0.051, duplicate(quarryLead), 6);
  }
  for (let x = a + end + 0.186; x < b - end; x += 0.678) {
    let top = new V(x, y, h);
    for (let low of [c, f]) {
      rod(new V(x, low, e), top.clone(), 0.018, duplicate(quarryLead), 4);
    }
  }
}

export function finial(x, y, z, h) {
  pole(x, y, z - 0.28, z + h, 0.0365, duplicate(quarryLead), 7);
  for (let f of [0.042, 0.197, 0.757]) {
    rod(new V(x, y, z + h * f), new V(x, y, z + h * f + 0.15), 0.126, duplicate(quarryLead), 7, 0.077);
  }
  rod(new V(x, y, z + h - 0.221), new V(x, y, z + h + 0.201), 0.079, duplicate(quarryLead), 7, 0.006);
}

export function quarryGable(x, y, w, depth, z, h, wall) {
  let A = new V(x - w * 0.5, y, z),
    B1 = new V(x + w * 0.5, y, z),
    C = new V(x, y, h),
    v = Y.scale(depth);
  tri(A.clone(), B1.clone(), C.clone(), duplicate(wall));
  tri(B1.add(v), A.add(v), C.add(v), duplicate(wall));
  for (let a of [A.clone(), B1.clone()]) {
    // Both pitches face skyward when viewed from a high camera.
    if ((a.x-x)*depth<0) quad(a.clone(), C.clone(), C.add(v), a.add(v), duplicate(quarrySlate));
    else quad(C.clone(), a.clone(), a.add(v), C.add(v), duplicate(quarrySlate));
    rod(a.sub(Y.scale(0.094)), C.sub(Y.scale(0.094)), 0.13, duplicate(quarryTrim), 6);
    rod(a.add(Y.scale(0.14)), C.add(Y.scale(0.14)), 0.14, duplicate(quarryLead), 6);
  }
}

export function mullion(x, y, z, h, r, stone = duplicate(bone)) {
  pole(x, y, z, h, r, stone, 9);
  for (let high of [z, h - 0.171]) {
    pole(x, y, high, high + 0.083, r * 1.44, duplicate(soft), 9);
    pole(x, y, high + 0.073, high + 0.171, r * 1.63, stone, 9);
  }
}

export function quarryChimney(x, y, bottom, height, pipes) {
  B(x - 0.387, y - 0.768, bottom, x + 0.387, y + 0.768, height - 1.31, duplicate(quarryField));
  B(x - 0.476, y - 0.829, height - 1.48, x + 0.476, y + 0.829, height - 1.277, duplicate(quarryTrim));
  for (let j = 0; j < pipes; j++) {
    let b = y - 0.676 + ((j + 0.5) * 1.352) / pipes;
    B(x - 0.253, b - 0.207, height - 1.34, x + 0.253, b + 0.207, height - 0.331, soft);
    for (let i = 0; i < 4; i++) {
      const h = height - 1.273 + i * 0.227;
      B(x - 0.258, b - 0.212, h, x + 0.258, b + 0.212, h + 0.218, i === 0 ? quarryTrim : soft);
    }
    openPot(x, b, height - 0.372, 0.399, 0.257, 0.207, soft, quarryLead);
  }
}
