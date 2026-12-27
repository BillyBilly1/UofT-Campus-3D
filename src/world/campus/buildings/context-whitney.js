import { flue, headers, flashing } from './flues.js';
import { tile, quad, face, B, pole, PI, rod } from '../core/geometry.js';
import { M, group } from '../../../engine/geometry/context.js';
import { glazing, upperPane } from './interiors.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { slabs, label, Dice } from './design.js';
import { Front } from './context-skin.js';
import { cityscapeRoof } from './context.js';
import { study } from './whitney-study.js';
import { cornice, courtWings, flight } from './context-quad.js';

export const whitneySill = 1.252;

export const storey = 3.099;

export const eaves = 10.549;

export const ridge = 13.74;

export const whitneySlate = 0x48484f;

export const ironwork = 0x242629;

export const whitneyLimestone = 0xc6b8a1;

export function redBrick() {
  return tile('wine', 3.1, 0x9ccfce);
}

export function casement(w, c, radius, z, high, plane, d, dormer = false, longSash = true) {
  let a = c - radius,
    b = c + radius;
  let stone = new M(whitneyLimestone, 0.102),
    frame = new M(0xaea597, -0.719);
  const depth = dormer ? 0.381 : 0.858;
  if (!dormer) study(w, a, b, z, high, plane, depth);
  w.panel(a, b, z, high, plane - depth, d.sample() < 0.137 ? new M(0xb99d6d, -1.352) : new M(0x23252a, 0.059));
  if (d.sample() < 0.753) {
    let u = d.sample(z + 0.081, high - 0.144);
    let col = d.pick([0x968671, 0x8b8379, 0xa69a87, 0x817e80, 0xbab0a4]);
    w.panel(a, b, u, high, plane - 0.349, new M(col));
    w.panel(a, b, u, u + 0.044, plane - 0.333, new M(0x524f4d));
  }
  w.panel(a, b, z, high, plane - 0.123, glazing(upperPane));
  for (let side of [-1, 1]) {
    let p = c + side * radius;
    quad(w.at(p, z, plane), w.at(p, high, plane), w.at(p, high, plane - depth), w.at(p, z, plane - depth), stone);
    w.panel(p - 0.042, p + 0.042, z, high, plane - 0.089, duplicate(frame));
  }
  let mid = (z + high) * 0.5;
  w.panel(a, b, mid - 0.034, mid + 0.034, plane - 0.066, duplicate(frame));
  w.panel(c - 0.018, c + 0.018, z, high, plane - 0.058, duplicate(frame));
  if (longSash) {
    for (let h of [(z + mid) * 0.5, (mid + high) * 0.5]) {
      w.panel(a, b, h - 0.012, h + 0.012, plane - 0.079, duplicate(frame));
    }
    for (let side of [-1, 1]) {
      let p = c + side * (radius + 0.048);
      w.ledge(p - 0.055, p + 0.055, z - 0.021, high + 0.075, plane - 0.132, plane + 0.024, stone);
    }
    w.ledge(a - 0.147, b + 0.147, z - 0.121, z, plane - depth, plane + 0.197, stone);
    w.ledge(a - 0.128, b + 0.128, high, high + 0.112, plane - depth, plane + 0.078, stone);
    if (!dormer) {
      w.ledge(c - 0.089, c + 0.089, high, high + 0.176, plane + 0.025, plane + 0.113, stone);
    }
  } else {
    w.panel(a, b, z, z + 0.058, plane - 0.081, duplicate(frame));
    w.panel(a, b, high - 0.052, high, plane - 0.083, duplicate(frame));
    for (let h of [z, high]) {
      quad(w.at(a, h, plane), w.at(b, h, plane), w.at(b, h, plane - depth), w.at(a, h, plane - depth), stone);
    }
  }
}

export function whitneyDormer(w, c, dates) {
  let a = 0.693,
    b = 0.517,
    sole = 10.907,
    cap = 12.621,
    peak = 13.148;
  let plane = -0.203;
  let trim = new M(0xbdb6ae, -0.719),
    cladding = new M(0x545158, 0.123);
  for (let sign of [-1, 1]) {
    let u = c + sign * a;
    quad(w.at(u, sole, plane), w.at(u, cap, plane), w.at(u, cap, -1.86), w.at(u, sole, -1.86), duplicate(cladding));
    let x = c + sign * b;
    w.panel(Math.min(x, u), Math.max(x, u), sole, cap, plane, trim);
    let edge = w.at(c + sign * (a + 0.122), cap, -0.026),
      top = w.at(c, peak, -0.026);
    quad(edge.clone(), top.clone(), top.sub(w.n.scale(2.651)), edge.sub(w.n.scale(2.651)), new M(whitneySlate, 0.257));
    face(edge.clone(), top.sub(edge), Z.scale(0.106), trim);
  }
  w.panel(c - a, c + a, sole, sole + 0.213, plane, trim);
  w.panel(c - a, c + a, cap - 0.164, cap, plane, trim);
  w.wedge(c - a, c + a, cap, peak, plane, trim);
  w.wedge(c - 0.47, c + 0.47, cap + 0.073, peak - 0.113, plane + 0.041, new M(0x89857e));
  casement(w, c, b, sole + 0.213, cap - 0.164, plane, dates, true, false);
}

export function roofHip(w, run) {
  let half = (depth, z, taper) => {
    let a = Math.min(taper, w.width * 0.4999);
    return [w.at(a, z, depth), w.at(w.width - a, z, depth)];
  };
  let [a, b] = half(0.15, eaves + 0.114, -0.15);
  let [c, d] = half(-1.517, 13.211, 1.517);
  let [e, f] = half(-run, ridge, run);
  quad(b.clone(), a.clone(), c.clone(), d.clone(), new M(whitneySlate, 0.158));
  quad(d.clone(), c.clone(), e.clone(), f.clone(), new M(0x535154, 0.234));
}

export function whitneyChimney(w, x, d) {
  let p = w.at(x, 0, d);
  B(p.x - 0.37, p.y - 0.77, 11.341, p.x + 0.37, p.y + 0.77, 14.85, redBrick());
  B(p.x - 0.417, p.y - 0.815, 14.63, p.x + 0.417, p.y + 0.815, 14.823, redBrick());
  B(p.x - 0.476, p.y - 0.844, 14.824, p.x + 0.476, p.y + 0.844, 14.976, new M(0x878076));
  headers(p.x, p.y, 14.483, 0.37, 0.77, new M(0x823f31));
  flashing(p.x, p.y, 12.781, 0.37, 0.77);
  for (const y of [p.y - 0.433, p.y, p.y + 0.433]) {
    flue(p.x, y, 14.968, 0.43, 0.164, { material: new M(0x875343), rim: new M(0x674843), sides: 10 });
  }
}

export function whitneyArch(w, c) {
  let foot = 1.131,
    spring = 3.26,
    r = 1.003;
  let stone = new M(whitneyLimestone, 0.111),
    oak = new M(0x48332c, -0.718),
    pane = glazing(upperPane);
  w.panel(c - 1.5, c + 1.5, 0.111, 4.702, -0.381, new M(0x231e1b));
  for (let sign of [-1, 1]) {
    let a = c + sign * (r + 0.172);
    let b = c + sign * 1.448,
      u = c + sign * (r + 0.245);
    w.panel(Math.min(b, u), Math.max(b, u), foot - 0.251, 4.571, 0.004, redBrick());
    w.ledge(a - 0.173, a + 0.173, foot, spring, -0.378, 0.226, stone);
    w.ledge(a - 0.211, a + 0.211, foot, foot + 0.352, 0.024, 0.288, stone);
    w.ledge(a - 0.258, a + 0.258, spring - 0.132, spring + 0.032, -0.133, 0.319, stone);
    a = c + sign * 0.49;
    w.ledge(a - 0.484, a + 0.484, foot, spring, -0.341, -0.155, duplicate(oak));
    w.panel(a - 0.368, a + 0.368, foot + 0.716, spring - 0.122, -0.128, duplicate(pane));
    w.ledge(a - 0.342, a + 0.342, foot + 0.086, foot + 0.611, -0.164, -0.099, new M(0x503d33));
    w.panel(a - 0.024, a + 0.024, foot + 0.706, spring - 0.116, -0.112, duplicate(oak));
    w.ledge(
      c + sign * 0.119 - 0.035,
      c + sign * 0.119 + 0.035,
      foot + 0.78,
      foot + 1.174,
      -0.16,
      -0.062,
      new M(0x9c875a, 0.414),
    );
  }
  for (let j = 0; j < 15; j++) {
    let pt = (k, radius, depth) => {
      let a = (k * PI) / 15;
      return w.at(c + radius * Math.cos(a), spring + radius * Math.sin(a), depth);
    };
    let a = j + 0.009,
      b = j + 0.991;
    let out = j == 7 ? 0.299 : 0.225,
      edge = j == 7 ? r + 0.47 : r + 0.336;
    let lower = pt(j, r + 0.245, 0.004),
      upper = pt(j + 1, r + 0.245, 0.004);
    let topL = lower.clone(),
      topR = upper.clone();
    topL.z = topR.z = 4.611;
    quad(lower.clone(), upper.clone(), topR.clone(), topL.clone(), redBrick());
    quad(pt(a, r, out), pt(b, r, out), pt(b, edge, out), pt(a, edge, out), stone);
    quad(pt(a, edge, out), pt(b, edge, out), pt(b, edge, 0.003), pt(a, edge, 0.003), stone);
    quad(pt(a, r, out), pt(b, r, out), pt(b, r, -0.384), pt(a, r, -0.384), new M(0x9d9484));
    let m = w.at(c, spring, -0.166);
    quad(m.clone(), pt(j, r, -0.166), pt(j + 1, r, -0.166), m.clone(), duplicate(pane));
    if (j % 3 == 0) {
      rod(m.clone(), pt(j, r, -0.18), 0.023, duplicate(oak), 4);
    }
  }
  w.ledge(c - 1.478, c + 1.478, 4.736, 4.854, -0.051, 0.351, stone);
  for (let j = 0; j < 6; j++) {
    w.ledge(c - 1.517, c + 1.517, 0.129, foot - j * 0.163, -0.401 + j * 0.316, 0.541 + j * 0.316, stone);
  }
  for (let sign of [-1, 1]) {
    let x = c + 1.394 * sign;
    for (let j of [0, 2, 5]) {
      let a = w.at(x, foot - j * 0.163, 0.412 + j * 0.316);
      rod(a.sub(Z.scale(0.011)), a.add(Z.scale(0.891)), 0.032, new M(ironwork), 6);
    }
    rod(w.at(x, foot + 0.992, 0.209), w.at(x, foot - 0.031, 2.205), 0.035, new M(ironwork), 6);
  }
}

export function elevation(w, count, entry, random) {
  let pitch = w.width / count;
  let stone = tile('grit', 2.2, whitneyLimestone);
  for (let i = 0; i < count; i++) {
    let a = pitch * i,
      b = pitch * (i + 1),
      c = (a + b) * 0.5;
    let door = entry && i == Math.trunc(count / 2);
    if (!door) {
      const l = c - 0.423,
        r = c + 0.423;
      w.panel(a, l, -0.061, whitneySill, 0, stone);
      w.panel(r, b, -0.061, whitneySill, 0, stone);
      w.panel(l, r, -0.061, 0.399, 0, stone);
      w.panel(l, r, 0.934, whitneySill, 0, stone);
      casement(w, c, 0.423, 0.399, 0.934, 0, new Dice((i + 41) * 2459), false, false);
      w.ledge(l - 0.074, r + 0.074, 0.316, 0.398, -0.107, 0.096, new M(whitneyLimestone, 0.0212));
      w.ledge(a, b, whitneySill - 0.137, whitneySill + 0.021, -0.019, 0.136, new M(whitneyLimestone));
    } else {
      whitneyArch(w, c);
      w.panel(a, b, -0.02, whitneySill + storey, -0.442, redBrick());
    }
    for (let floor = 0; floor < 3; floor++) {
      if (door && !floor) {
        continue;
      }
      let z = whitneySill + floor * storey;
      let start = z + 0.587,
        top = z + 2.518;
      let r = door ? 0.811 : floor == 0 ? 0.688 : 0.634;
      w.panel(a, c - r, z, z + storey, 0, redBrick());
      w.panel(c + r, b, z, z + storey, 0, redBrick());
      w.panel(c - r, c + r, z, start, 0, redBrick());
      w.panel(c - r, c + r, top, z + storey, 0, redBrick());
      casement(w, c, r, start, top, 0, random);
    }
    if ((i + 1) % 3 || door) {
      whitneyDormer(w, c, random);
    }
  }
  let W = w.width;
  w.ledge(0, W, eaves - 0.283, eaves - 0.177, -0.13, 0.093, new M(whitneyLimestone));
  w.ledge(-0.135, W + 0.135, eaves - 0.177, eaves + 0.024, -0.098, 0.19, stone);
  w.ledge(-0.208, W + 0.208, eaves + 0.025, eaves + 0.164, -0.325, 0.212, new M(0x635c5a, 0.376));
  if (entry) {
    for (let x of [0.438, pitch * 6, pitch * 10, pitch * 15, pitch * 19, W - 0.43]) {
      rod(w.at(x, 0.22, 0.097), w.at(x, eaves + 0.064, 0.097), 0.064, new M(0x584c43, 0.279), 7);
      rod(w.at(x, 0.25, 0.097), w.at(x, 0.153, 0.272), 0.069, new M(0x584c43, 0.279), 6);
    }
    for (let x of [pitch * 2, pitch * 7, pitch * 11, pitch * 14, pitch * 18, pitch * 23]) {
      whitneyChimney(w, x, -3.99);
    }
  }
}

export function whitneyFence(y, h) {
  let x = 472.716;
  let bays = Math.max(1, Math.trunc(Math.round((h - y) / 2.673)));
  let pitch = (h - y) / bays;
  B(x - 0.128, y, 0.125, x + 0.128, h, 0.334, tile('grit', 2.2, 0x968d7d));
  for (let z of [0.513, 1.243, 1.358]) {
    B(x - 0.042, y, z, x + 0.042, h, z + 0.044, new M(ironwork));
  }
  for (let i = 0; i <= bays; i++) {
    let a = y + pitch * i;
    B(x - 0.057, a - 0.057, 0.332, x + 0.057, a + 0.057, 1.539, new M(ironwork));
    B(x - 0.092, a - 0.09, 1.518, x + 0.09, a + 0.09, 1.609, new M(ironwork));
    if (i == bays) {
      continue;
    }
    for (let j = 1; j < 16; j++) {
      let b = a + (pitch * j) / 16;
      B(x - 0.016, b - 0.017, 0.331, x + 0.016, b + 0.017, 1.493, new M(ironwork));
    }
  }
}

export function whitneyGrounds(door) {
  B(472.274, 147.182, 0.066, 528.862, 224.682, 0.149, new M(0x52672c, -0.693));
  slabs(472.274, 477.741, door - 1.706, door + 1.706, 0.171, 1.307, 1.73, 0xb5ab9d);
  whitneyFence(147.33, door - 1.711);
  whitneyFence(door + 1.711, 221.57);
  for (let y of [147.33, door - 1.711, door + 1.711, 221.57]) {
    B(472.462, y - 0.261, 0.147, 472.98, y + 0.261, 1.559, redBrick());
    B(472.384, y - 0.328, 1.536, 473.049, y + 0.328, 1.689, new M(whitneyLimestone));
  }
  pole(473.33, door - 2.96, 0.142, 2.046, 0.041, new M(0x343337, 0.318), 7);
  B(473.15, door - 3.522, 1.624, 473.342, door - 2.39, 2.4, new M(0x1e3456, 0.21));
  label('Whitney Hall', new V(473.142, door - 2.956, 1.926), Y.scale(-1), 0.894, 0.111, 0.012, new M(0xdad9cb));
  label('85', new V(473.142, door - 2.956, 2.19), Y.scale(-1), 0.211, 0.151, 0.012, new M(0xdad9cb));
}

export function whitneyBuild(p) {
  group('85 St George / Whitney Hall');
  let drawings = new Dice(947266);
  let longWall = new Front(p.p[6].clone(), p.p[8].clone());
  elevation(longWall, 25, true, drawings);
  elevation(new Front(p.p[5].clone(), p.p[6].clone()), 5, false, drawings);
  elevation(new Front(p.p[8].clone(), p.p[10].clone()), 5, false, drawings);
  for (let i = 0; i < 24; i++) {
    if ((i >= 5 && i <= 9) || (i >= 13 && i <= 15) || (i >= 17 && i <= 19) || i >= 21 || !i) {
      continue;
    }
    let w = new Front(p.p[i].clone(), p.p[(i + 1) % 24].clone());
    let W = w.width;
    // #170, 451–478 s provides the window and sill vocabulary for the
    // quad. Continue round the two blank returns according to their pitch.
    if (W < 3.01) {
      w.panel(0, W, -0.08, eaves, 0, redBrick());
      w.ledge(0, W, eaves - 0.211, eaves + 0.114, -0.111, 0.141, new M(whitneyLimestone));
      continue;
    }
    if (i === 16 || i === 20) {
      flight(w, 4, drawings);
      w.panel(0, W, cornice, eaves, -0.106, redBrick());
    } else {
      elevation(w, Math.max(1, Math.round(W / 3.063)), false, drawings);
    }
  }
  cityscapeRoof(duplicate(p.p), cornice - 0.074, new M(whitneySlate, 0.226));
  let cover = (a, b, c, d) => {
    let r = Math.min(a.sub(b).len(), b.sub(c).len()) * 0.5;
    for (let edge of [
      new Front(a.clone(), b.clone()),
      new Front(b.clone(), c.clone()),
      new Front(c.clone(), d.clone()),
      new Front(d.clone(), a.clone()),
    ]) {
      roofHip(edge, r);
    }
  };
  cover(p.p[6].clone(), p.p[8].clone(), p.p[10].clone(), p.p[5].clone());
  cover(
    p.p[5].sub(X.scale(3.619)).add(Y.scale(4.219)),
    p.p[19].sub(X.scale(3.619)),
    p.p[20].add(X.scale(3.61)),
    p.p[3].add(X.scale(3.61)),
  );
  cover(p.p[18].sub(X.scale(3.59)), p.p[11].sub(X.scale(3.59)), p.p[12].add(X.scale(3.61)), p.p[17].add(X.scale(3.61)));
  courtWings(p);
  whitneyGrounds(longWall.at(0.5 * longWall.width, 0).y);
}
