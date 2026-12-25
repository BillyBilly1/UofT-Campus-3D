import { george } from '../../../simulation/campus/plan.js';
import { robartsCloseFront } from './north-robarts.js';
import { Dice, place, label } from './design.js';
import { tile, quad, face, B as _B, rod, pole } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { cityscapeRoof } from './context.js';

export const split = 221;

export const axisY = 234.508;

export const half = 6;

export const harbordWalk = 3.88;

export const edgeWest = george - half;

export const edgeEast = george + half;

export const roadZ = 0.002;

export const markZ = 0.0056;

export const curbZ = 0.145;

export const jointWest = edgeWest - harbordWalk;

export const jointEast = edgeEast + harbordWalk;

export const whiteLine = 0xd7d6d0;

export const amber = 0xd4a044;

export function robarts(w, id, z, h, range, key) {
  if (robartsCloseFront(w, id, z, h, key)) {
    return;
  }
  let random = new Dice((key + 218013) >>> 0);
  let cast = tile('grit', 2.2, random.pick([0xb6ac9b, 0xb2aba2, 0xb1a692, 0xa9a094, 0xb6ad9d]));
  let fascia = tile('bed', 4.45, 0xa39987);
  let W = w.width;
  w.panel(0, W, z - 0.061, h, 0, duplicate(cast));
  if (h - z < 1.836 || W < 0.824) {
    return;
  }
  w.ledge(0.008, W - 0.008, h - 0.641, h + 0.119, 0.003, 0.311, duplicate(fascia));
  if (h > 63 || id == 138787 || id == 138796 || W < 2.883) {
    if (W > 1.24 && z < h - 3) {
      w.panel(0.153, W - 0.137, h - 2.552, h - 2.415, 0.081, new M(0x746d65));
    }
    return;
  }
  let stacks = id == 138792;
  let connection = id == 138795 || id == 138786 || id == 138783;
  let base = stacks ? 15.97 : connection ? 8.34 : 6.31;
  let bottom = Math.max(base, z + 0.368),
    top = h - 1.477;
  if (top - bottom < 2.84) {
    return;
  }
  let depth = stacks ? 1.091 : 0.53;
  w.ledge(0.018, W - 0.018, bottom - 0.336, bottom + 0.096, 0.011, depth + 0.247, duplicate(fascia));
  w.ledge(0.012, W - 0.012, top + 0.015, h - 0.521, 0.011, depth + 0.22, duplicate(cast));
  if (z < base - 3.127) {
    w.panel(0.11, W - 0.111, z + 0.723, base - 0.428, 0.047, new M(0x363d41, 0.28));
    let run = Math.max(1, Math.trunc(Math.round(W / 4.771)));
    for (let i = 0; i <= run; i++) {
      let x = ((W - 0.713) * i) / run;
      w.ledge(x, x + 0.701, z + 0.081, base - 0.211, 0.056, 0.81, duplicate(cast));
    }
    for (let a = base - 4.241; a > z + 1.108; a -= 3.983) {
      w.ledge(0.051, W - 0.051, a, a + 0.579, 0.078, 0.356, duplicate(fascia));
    }
  }
  if (W < 4.126 && !connection) {
    return;
  }
  let count = Math.max(1, Math.trunc(Math.round(W / (stacks ? 3.415 : connection ? 1.65 : 2.411))));
  let pitch = W / count;
  for (let i = 0; i < count; i++) {
    let c = (i + 0.5) * pitch;
    let r = 0.5 * Math.min(pitch - 0.23, connection ? 1.29 : stacks ? 0.778 : 0.535);
    let a = c - r,
      b = c + r;
    w.panel(a - 0.087, b + 0.087, bottom, top, 0.134, new M(0x292c2b));
    let floor = stacks ? 4.112 : 3.872;
    for (let s = bottom + 0.102; s < top - 0.302; s += floor) {
      let lit = random.sample() < 0.089;
      let high = Math.min(top - 0.081, s + floor * 0.941);
      let tint = new M(random.pick([0x464a4a, 0x364048, 0x485457, 0x425258]), 0.276);
      w.panel(a, b, s, high, 0.177, lit ? new M(0xd2ae7a, -1.343) : tint);
      w.panel(a, b, high - 0.187, high, 0.221, new M(0x303231));
    }
    let left = i * pitch,
      right = (i + 1) * pitch;
    for (let s of [-1, 1]) {
      let edge = s < 0 ? left : right,
        u = c + s * (r + 0.042);
      let inset = 0.103;
      let A = w.at(u, bottom, 0.255),
        B = w.at(u + s * inset, bottom, depth);
      let C = w.at(edge, bottom, depth + 0.086);
      let rise = Z.scale(top - bottom + 0.124);
      quad(A.clone(), B.clone(), B.add(rise), A.add(rise), duplicate(fascia));
      quad(B.clone(), C.clone(), C.add(rise), B.add(rise), duplicate(cast));
      if ((s < 0 && i == 0) || (s > 0 && i + 1 == count)) {
        quad(
          C.clone(),
          C.add(rise),
          C.add(rise).sub(w.n.scale(depth + 0.086)),
          C.sub(w.n.scale(depth + 0.086)),
          duplicate(cast),
        );
      }
      if (stacks) {
        for (let p = 0.291; p < Math.abs(edge - u) - 0.11; p += 0.346) {
          let at = u + s * p;
          w.panel(at - 0.024, at + 0.024, bottom, top, depth + 0.109, new M(0x756c60));
        }
      }
    }
  }
}

export function centreline(x) {
  if (x >= george) {
    return axisY;
  }
  let data = [
    new V(318.29, 206.266, 0),
    new V(403.146, 205.834, 0),
    new V(407.608, 206.726, 0),
    new V(411.55, 208.054, 0),
    new V(414.345, 209.242, 0),
    new V(417.927, 211.217, 0),
    new V(436.045, 221.206, 0),
    new V(george, axisY, 0),
  ];
  for (let i = 1; i < data.length; i++) {
    if (x <= data[i].x) {
      let a = data[i - 1].clone(),
        b = data[i].clone();
      return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
    }
  }
  return axisY;
}

export function slope(x) {
  return (centreline(x + 1.182) - centreline(x - 1.182)) / 2.364;
}

export function harbordRim(x, sign) {
  let m = slope(x);
  return centreline(x) + sign * 6.21 * Math.sqrt(1 + m * m);
}

export function harbordLevel(x, y, w, length, z, m) {
  face(new V(x, y, z), X.scale(w), Y.scale(length), m);
}

export function curb(a, b) {
  let u = a.sub(Z.scale(0.211)),
    v = b.sub(Z.scale(0.211));
  quad(a.clone(), u.clone(), v.clone(), b.clone(), tile('curb', 2.35, 0xb3aca6));
}

export function sidewalk() {
  return tile('sidewalk', 2.1, 0xc5bfb5);
}

export function harbordCorner(sx, sy) {
  let x = george + sx * half,
    outer = x + harbordWalk * sx;
  let a = sy < 0 ? split : 245.7;
  let c = new V(x, harbordRim(x, sy), curbZ),
    vertical = Y.scale(sy),
    toward = new V(sx, slope(x) * sx, 0).unit();
  let dist = sx < 0 && sy < 0 ? 2.922 : 3.129;
  let p = new V(x, a, curbZ);
  let apron = [p.clone()];
  for (let j = 0; j <= 9; j++) {
    let k = j / 9;
    let next = c.add(vertical.scale(dist * (1 - k) * (1 - k))).add(toward.scale(dist * k * k));
    curb(p.clone(), next.clone());
    apron.push(next);
    p = next;
  }
  let q = new V(outer, harbordRim(outer, sy), curbZ);
  curb(p.clone(), q.clone());
  apron.push(q);
  apron.push(new V(outer, a, curbZ));
  cityscapeRoof(duplicate(apron), curbZ, sidewalk());
  harbordLevel(x, Math.min(a, c.y) - 0.158, outer - x, Math.abs(a - c.y) + 0.316, -0.019, tile('road', 5.7));
}

export function harbordStreet(a, b) {
  let count = Math.max(1, Math.trunc(Math.ceil((b - a) / 2.316)));
  for (let i = 0; i < count; i++) {
    let x = a + ((b - a) * i) / count,
      u = a + ((b - a) * (i + 1)) / count;
    let point = (x, y, z) => {
      return new V(x, y, z);
    };
    for (let t of [-1, 1]) {
      let p = point(x, harbordRim(x, t), roadZ),
        q = point(u, harbordRim(u, t), roadZ);
      let m = point(x, centreline(x), roadZ),
        n = point(u, centreline(u), roadZ);
      quad(m.clone(), n.clone(), q.clone(), p.clone(), tile('road', 5.7));
      if (Math.abs(x - george) < 10.2) {
        continue;
      }
      let k = Y.scale(0.047 * t),
        d = Z.scale(markZ - roadZ);
      quad(m.add(d), n.add(d), n.add(d).add(k), m.add(d).add(k), new M(amber));
      if (x < jointWest && u > jointWest + 0.001) {
        continue;
      }
      if (x > edgeEast - 0.003 && x < jointEast - 0.001) {
        continue;
      }
      p.z = q.z = curbZ;
      let back = Y.scale(2.615 * t);
      curb(p.clone(), q.clone());
      quad(p.clone(), q.clone(), q.add(back), p.add(back), sidewalk());
      let a = p.add(back),
        b = q.add(back);
      let limit = t < 0 ? (x < george ? 198.751 : 224.682) : 266;
      limit = t < 0 ? Math.min(limit, a.y - 0.082, b.y - 0.082) : limit;
      a.z = b.z = 0.112;
      quad(a.clone(), b.clone(), new V(u, limit, 0.108), new V(x, limit, 0.108), new M(0x526935, -0.693));
    }
  }
}

export function harbordPavement() {
  let road = tile('road', 5.7);
  harbordLevel(edgeWest, split, 12, 163.7, roadZ, duplicate(road));
  for (let sx of [-1, 1]) {
    let edge = george + sx * half;
    harbordLevel(edge, 245.7, sx * harbordWalk, 139, curbZ, sidewalk());
    curb(new V(edge, 245.7, curbZ), new V(edge, 384.7, curbZ));
    harbordLevel(edge + sx * harbordWalk, 266, sx * 23, 118.7, 0.091, new M(0x566734, -0.693));
    harbordLevel(george + sx * 4.15 - 0.051, 245.7, 0.102, 139, markZ, new M(whiteLine));
    for (let sy of [-1, 1]) {
      harbordCorner(sx, sy);
    }
  }
  harbordLevel(george - 0.051, 245.7, 0.102, 139, markZ, new M(amber));
  harbordStreet(326.1, jointWest);
  harbordStreet(jointWest, edgeWest);
  harbordStreet(edgeEast, jointEast);
  harbordStreet(jointEast, 608.1);
  for (let i = 0; i < 12; i++) {
    let x = edgeWest + 0.239 + i;
    harbordLevel(x, 221.319, 0.51, 2.697, markZ, new M(whiteLine));
    harbordLevel(x, 242.257, 0.51, 2.744, markZ, new M(whiteLine));
  }
  harbordLevel(edgeWest, 245.379, 5.965, 0.247, markZ, new M(whiteLine));
  for (let side of [-1, 1]) {
    let x = george + side * 8.177,
      y = centreline(x);
    for (let i = 0; i < 12; i++) {
      harbordLevel(x - 1.073, y - 5.87 + i, 2.124, 0.412, markZ + 0.001, new M(whiteLine));
    }
  }
}

export function harbordSignal(root, right, cross) {
  place(root.clone(), right.clone(), () => {
    let cabinet = new M(0xf4b52f, 0.254);
    _B(-0.166, -0.131, -0.471, 0.166, 0.127, 0.471, duplicate(cabinet));
    for (let i = 0; i < 3; i++) {
      let z = (i - 1) * 0.314;
      let lens = new M(i == 0 ? 0x39df91 : i == 1 ? 0xffad12 : 0xf33421, -2 - i - (cross ? 0.1 : 0));
      rod(new V(0, -0.114, z), new V(0, -0.163, z), 0.142, new M(0x1f201f), 9);
      rod(new V(0, -0.157, z), new V(0, -0.172, z), 0.116, duplicate(lens), 10);
      _B(-0.139, -0.337, z + 0.096, 0.139, -0.154, z + 0.126, new M(0x1e1d19));
    }
  });
}

export function mast(sx, sy) {
  let x = george + sx * 6.834,
    y = harbordRim(x, sy) + sy * 1.163;
  let graphite = new M(0x42423e, 0.323);
  pole(x, y, 0.121, 0.815, 0.134, duplicate(graphite), 8);
  pole(x, y, 0.734, 7.621, 0.083, duplicate(graphite), 8);
  let cap = new V(x, y, 6.517);
  let arm = cap.sub(X.scale(sx * 4.69));
  rod(cap.clone(), arm.clone(), 0.067, duplicate(graphite), 7);
  rod(cap.add(Z.scale(0.912)), arm.add(X.scale(sx * 0.716)), 0.026, duplicate(graphite), 5);
  let ahead = arm.sub(Z.scale(0.617));
  rod(arm.clone(), ahead.clone(), 0.045, duplicate(graphite), 6);
  harbordSignal(ahead.clone(), X.scale(sy), false);
  let branch = Y.scale(-sx),
    perp = branch.cross(Z);
  rod(new V(x, y, 4.021), new V(x, y, 4.021).add(perp.scale(0.241)), 0.071, duplicate(graphite), 6);
  harbordSignal(new V(x, y, 4.021).add(perp.scale(0.31)), branch.clone(), true);
  for (let side of [-1, 1]) {
    let mid = new V(x, y, 3.454 - 0.299 * Math.trunc(side < 0));
    let tangent = (side > 0 ? X : Y).clone();
    let title = side > 0 ? (sx < 0 ? 'Harbord St' : 'Hoskin Ave') : 'St George St';
    place(mid.clone(), tangent.clone(), () => {
      _B(-0.808, -0.162, -0.148, 0.808, -0.056, 0.148, new M(0x203e59));
      label(title, new V(0, -0.171, 0), X.clone(), 1.391, 0.172, 0.012, new M(0xeae8db));
    });
  }
}

export function harbordBuild() {
  group('St George / Harbord and Hoskin');
  harbordPavement();
  for (let sx of [-1, 1]) {
    for (let sy of [-1, 1]) {
      mast(sx, sy);
    }
  }
}
