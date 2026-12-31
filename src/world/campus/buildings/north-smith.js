import { M, block, group } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { rod, B, face, quad } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Dice } from './design.js';
import { glazing, shopPane } from './interiors.js';
import { Front } from './context-skin.js';
import { eastFlights } from './north-patio.js';
import { outdoor } from './north-furnishings.js';

export const smithStone = new M(0xb5ada2, 0.0214);

export const smithSlab = new M(0xa99d8a, 0.0216);

export const smithChrome = new M(0x8d9494, 0.507);

export const smithBronze = new M(0x43423f, 0.315);

export function smithRail(a, b, z, fence = true, collision = true) {
  let n = Math.max(1, Math.trunc(Math.ceil(b.sub(a).len() / 1.58)));
  let u = Z.scale(z);
  for (let f of [0.083, 0.694, 1]) {
    rod(a.add(u.scale(f)), b.add(u.scale(f)), f == 1 ? 0.029 : 0.021, duplicate(smithChrome), 7);
  }
  for (let i = 0; i <= n; i++) {
    let p = a.add(b.sub(a).scale(i / n));
    rod(p.clone(), p.add(u), 0.032, duplicate(smithChrome), 7);
    rod(p.clone(), p.add(Z.scale(0.069)), 0.047, duplicate(smithBronze), 7);
    if (i == n || !fence) {
      continue;
    }
    for (let j = 1; j < 10; j++) {
      let v = p.add(b.sub(a).scale(j / (10 * n)));
      rod(v.add(u.scale(0.086)), v.add(u.scale(0.978)), 0.009, duplicate(smithChrome), 4);
    }
  }
  if (collision) {
    block(
      Math.min(a.x, b.x) - 0.035,
      Math.min(a.y, b.y) - 0.035,
      Math.max(a.x, b.x) + 0.035,
      Math.max(a.y, b.y) + 0.035,
    );
  }
}

export function pad(a, b, c, d, z, run = 1.311, across = 1.493) {
  B(a, c, -0.093, b, d, z - 0.013, duplicate(smithStone));
  let n = Math.max(1, Math.trunc(Math.round((b - a) / run))),
    m = Math.max(1, Math.trunc(Math.round((d - c) / across)));
  let dx = (b - a) / n,
    dy = (d - c) / m;
  let tint = new Dice((7331 * a + 9919 * c) >>> 0);
  for (let j = 0; j < m; j++) {
    for (let i = 0; i < n; i++) {
      let l = a + dx * i,
        s = c + dy * j;
      face(
        new V(l + 0.004, s + 0.004, z),
        X.scale(dx - 0.008),
        Y.scale(dy - 0.008),
        new M(tint.tint(0xb7aba0, 0.061), 0.0214),
      );
    }
  }
}

export function smithFlight(from, to, left, right, low, high, n, rails = true) {
  for (let j = 0; j < n; ++j) {
    let x = from + ((to - from) * j) / n,
      y = from + ((to - from) * (j + 1)) / n;
    let z = low + ((high - low) * (j + 1)) / n;
    B(x, left, 0.063, y, right, z, duplicate(smithSlab));
    let sign = to > from ? 1 : -1;
    B(x - 0.011 * sign, left + 0.153, z - 0.032, x + 0.049 * sign, right - 0.153, z + 0.004, new M(0x918577, 0.0216));
    B(x + 0.045 * sign, left + 0.171, z + 0.002, x + 0.061 * sign, right - 0.171, z + 0.006, new M(0xd1c3b0, 0.0216));
  }
  if (rails) {
    for (let y of [left + 0.081, right - 0.081]) {
      smithRail(new V(from, y, low + 0.112), new V(to, y, high + 0.016), 0.934, false);
    }
  }
}

export function upperDoor(w, c) {
  let aluminum = new M(0x8b8d8c, 0.407);
  w.ledge(0, w.width, 0.115, 5.743, -0.441, 0.009, duplicate(smithStone));
  w.ledge(-0.009, w.width + 0.009, 5.108, 5.642, 0.006, 0.624, duplicate(smithStone));
  w.ledge(-0.039, w.width + 0.041, 5.631, 5.721, 0.061, 0.714, duplicate(aluminum));
  w.ledge(0, w.width, 2.038, 2.206, 0.003, 0.115, duplicate(aluminum));
  let count = Math.max(2, Math.trunc(Math.round(w.width / 1.469)));
  let step = w.width / count;
  for (let i = 0; i < count; i++) {
    let l = step * i,
      r = l + step;
    if (Math.abs(0.5 * (l + r) - c) < 2) {
      continue;
    }
    w.panel(l, r, 2.231, 5.099, 0.036, new M(i % 3 ? 0x383b37 : 0x5c5446, 0.221));
    w.panel(l, r, 2.263, 5.098, 0.105, glazing(shopPane));
    w.ledge(l, l + 0.093, 2.134, 5.141, 0.032, 0.185, duplicate(smithBronze));
    w.ledge(l, r, 4.114, 4.211, 0.09, 0.167, duplicate(aluminum));
  }
  w.panel(c - 2.499, c + 2.499, 2.061, 5.113, 0.187, new M(0x282421, 0.212));
  for (let i = -2; i < 2; ++i) {
    let a = c + i * 1.063,
      b = a + 1.054;
    w.panel(a + 0.056, b - 0.053, 2.169, 4.622, 0.203, new M(i & 1 ? 0x38403d : 0x424845, 0.381));
    w.panel(a + 0.056, b - 0.053, 2.169, 4.622, 0.288, glazing(shopPane));
    for (let x of [a, b - 0.057]) {
      w.ledge(x, x + 0.058, 2.067, 4.726, 0.19, 0.328, duplicate(aluminum));
    }
    for (let z of [2.118, 3.078, 4.612]) {
      w.ledge(a, b, z, z + 0.078, 0.21, 0.336, duplicate(aluminum));
    }
    let x = i & 1 ? a + 0.179 : b - 0.178;
    rod(w.at(x, 2.971, 0.433), w.at(x, 3.422, 0.433), 0.021, duplicate(smithChrome), 7);
    for (let z of [2.971, 3.422]) {
      rod(w.at(x, z, 0.287), w.at(x, z, 0.433), 0.019, duplicate(smithChrome), 6);
    }
    w.panel(a, b, 4.74, 5.107, 0.311, new M(0x44403c, 0.322));
  }
  for (let x of [c - 2.314, c + 2.314]) {
    w.ledge(x - 0.128, x + 0.128, 2.065, 5.292, 0.139, 0.404, duplicate(smithBronze));
  }
  w.ledge(c - 2.629, c + 2.629, 5.01, 5.115, 0.115, 0.818, duplicate(aluminum));
  for (let x of [c - 1.112, c + 1.112]) {
    w.ledge(x - 0.411, x + 0.413, 4.968, 5.018, 0.59, 0.72, new M(0xfff1da, 1.337));
  }
}

export function smithRamp() {
  let run = (a, b, y, end, z, top) => {
    let p = new V(a, y, z),
      q = new V(b, y, z),
      u = new V(a, end, top),
      v = new V(b, end, top);
    // The upper run returns toward the street. Keep its walking face
    // and the movement joints upward on both halves of the switchback.
    if(end>y) quad(p.clone(),q.clone(),v.clone(),u.clone(),duplicate(smithStone));
    else quad(p.clone(),u.clone(),v.clone(),q.clone(),duplicate(smithStone));
    for (let x of [a + 0.072, b - 0.072]) {
      let lo = new V(x, y, z),
        hi = new V(x, end, top);
      smithRail(lo.clone(), hi.clone(), 0.948, false);
      let foot = lo.clone(),
        back = hi.clone();
      foot.z = back.z = 0.091;
      quad(foot.clone(), back.clone(), hi.clone(), lo.clone(), new M(0x8f8378, 0.0214));
      rod(lo.add(Z.scale(0.04)), hi.add(Z.scale(0.04)), 0.0435, duplicate(smithChrome), 6);
    }
    for (let j = 1; j < 8; ++j) {
      let k = p.add(u.sub(p).scale(j * 0.125)).add(Z.scale(0.002));
      const across=q.sub(p),along=u.sub(p).unit().scale(.008);
      face(k.clone(),end>y?across:along,end>y?along:across,new M(0x837b6e,.0216));
    }
  };
  run(340.438, 342.307, 86.88, 95.52, 0.155, 0.958);
  run(342.316, 344.183, 95.52, 83.37, 0.958, 2.062);
  pad(340.438, 344.183, 95.52, 97.109, 0.958);
  smithRail(new V(340.51, 95.52, 0.958), new V(340.51, 97.032, 0.958), 0.948);
  smithRail(new V(344.11, 95.52, 0.958), new V(344.11, 97.032, 0.958), 0.948);
  smithRail(new V(340.51, 97.032, 0.958), new V(344.11, 97.032, 0.958), 0.948);
  pad(342.315, 342.84, 81.784, 83.37, 2.062);
  block(342.341, 81.752, 342.828, 81.836);
  smithRail(new V(342.386, 81.827, 2.062), new V(342.386, 83.37, 2.062), 0.942);
}

export function walls() {
  let north = new Front(new V(436.35, 104.957), new V(345.15, 104.957));
  let n = 17;
  let dx = north.width / n;
  for (let i = 0; i < n; i++) {
    let l = i * dx,
      c = l + dx * 0.49;
    if (i % 5 == 2) {
      north.ledge(c - 1.782, c + 1.784, 0.107, 3.341, 0.008, 0.093, duplicate(smithStone));
      north.panel(c - 1.621, c + 1.619, 0.148, 3.214, 0.11, new M(0x5c5b56, 0.219));
      for (let k = 0; k < 18; k++) {
        north.panel(c - 1.597, c + 1.598, 0.229 + k * 0.161, 0.251 + k * 0.161, 0.124, duplicate(smithChrome));
      }
      north.ledge(c - 1.938, c + 1.936, 3.33, 3.489, 0.008, 0.398, duplicate(smithChrome));
      for (let x of [c - 1.99, c + 1.992]) {
        let p = north.at(x, 0.108, 0.549);
        rod(p.clone(), p.add(Z.scale(0.91)), 0.083, new M(0xb88d32, 0.23), 7);
        rod(p.add(Z.scale(0.681)), p.add(Z.scale(0.783)), 0.086, new M(0x504435), 7);
      }
    } else {
      north.panel(l + 0.611, l + dx - 0.613, 1.349, 3.322, 0.065, new M(0x3b4142, 0.421));
      north.ledge(l + 0.57, l + dx - 0.517, 1.289, 1.379, 0.017, 0.242, duplicate(smithStone));
      for (let k = 0; k < 5; k++) {
        let t = l + 0.617 + (dx - 1.227) * k * 0.25;
        north.ledge(t - 0.042, t + 0.042, 1.37, 3.358, 0.023, 0.156, duplicate(smithBronze));
      }
      north.ledge(l + 0.583, l + dx - 0.53, 2.696, 2.764, 0.012, 0.165, duplicate(smithChrome));
    }
  }
  for (let i = 0; i < 4; ++i) {
    let y = 87.07 + i * 5.218;
    B(337.684, y - 0.214, 0.091, 338.253, y + 0.214, 4.072, duplicate(smithStone));
    block(337.684, y - 0.214, 338.253, y + 0.214);
    B(339.145, y - 0.073, 3.928, 343.06, y + 0.071, 4.006, new M(0xfff1d5, 1.411));
  }
}

export function smithBuild() {
  group('Sidney Smith Hall / twin open terraces and accessible ramp');
  pad(337.121, 345.176, 85.902, 105.16, 0.137);
  pad(337.123, 342.84, 73.42, 85.902, 0.146);
  pad(342.84, 368.11, 74.41, 83.37, 2.062);
  pad(344.184, 368.11, 83.37, 85.911, 2.062);
  smithFlight(339.9, 342.84, 76.69, 81.79, 0.158, 2.062, 11);
  smithRail(new V(342.912, 74.48, 2.062), new V(342.912, 76.75, 2.062), 0.97);
  smithRail(new V(342.912, 74.48, 2.062), new V(367.782, 74.48, 2.062), 0.97);
  smithRail(new V(344.23, 83.49, 2.062), new V(344.23, 85.81, 2.062), 0.958);
  smithRamp();
  pad(413.33, 436.33, 76.616, 85.914, 2.062);
  pad(422.653, 436.33, 68.21, 76.616, 2.062);
  smithFlight(442.72, 440.36, 75.73, 81.34, 0.145, 1.102, 6);
  pad(438.69, 440.36, 75.73, 81.34, 1.102);
  smithFlight(438.69, 436.33, 75.73, 81.34, 1.102, 2.062, 6);
  for (let y of [75.811, 81.259]) {
    smithRail(new V(440.36, y, 1.102), new V(438.69, y, 1.102), 0.97);
  }
  smithRail(new V(436.253, 81.31, 2.062), new V(436.253, 85.76, 2.062), 0.957);
  smithRail(new V(413.51, 76.803, 2.062), new V(422.741, 76.803, 2.062), 0.97);
  eastFlights();
  B(422.613, 68.19, 2.055, 436.331, 68.306, 2.072, new M(0x978f82, 0.0216));
  upperDoor(new Front(new V(367.896, 73.383), new V(367.896, 85.896)), 8.39);
  upperDoor(new Front(new V(413.364, 85.896), new V(413.364, 76.587)), 4.42);
  upperDoor(new Front(new V(422.938, 48.268), new V(432.94, 48.268)), 5.208);
  block(367.73, 73.26, 368.35, 85.929);
  block(413.18, 76.58, 413.56, 85.912);
  block(422.96, 48.08, 432.95, 48.5);
  block(345.08, 85.879, 436.22, 104.93);
  block(411.21, 30.867, 422.64, 76.486);
  B(445.906, 126.991, 0.082, 452.518, 127.045, 0.137, new M(0x39332d));
  for (let j = 0; j < 81; j++) {
    let x = 445.911 + j * 0.0815;
    B(x, 126.992, 0.135, x + 0.046, 127.041, 0.142, new M(0x696765, 0.241));
  }
  walls();
  outdoor();
}
