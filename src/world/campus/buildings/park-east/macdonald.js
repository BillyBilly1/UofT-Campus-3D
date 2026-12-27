import { macdonaldFlight, landing } from '../../../../simulation/campus/civic-stairs.js';
import { block } from '../../../../engine/geometry/context.js';
import { hedge } from '../design.js';
import { flight } from './flight.js';
// Each office tower keeps its own scale, crown, core projection and entry.
// The two-storey block between towers is glazed. Plant and courtyards stay
// below the office floors and the Whitney passage crosses above street level.
import {
  M,
  B,
  v,
  group,
  quad,
  rod,
  plate,
  faces,
  rectangle,
  segment,
  shift,
  flat,
  metal,
  pair,
  slate,
  bronze,
  shadow,
  ash,
  emitter,
  pale,
  shop,
  reveal,
  door,
  letters,
} from './common.js';

const aggregate = new M(0xb2aa9f, 0.0214),
  cement = new M(0xc1baae, 0.0214),
  soffit = new M(0xd0c6ae, 0.0214);
const graphite = new M(0x484947, 0.31),
  bronzeGlass = new M(0xa4c1c4, -7),
  marble = new M(0x766a5d, 0.0216);
const lit = new M(0xffdfaf, 1.63);
// Retain depth on every office, but construct the head and sill directly
// between contiguous stone fins. The aperture has no solid outer backing.
function office(f, a, b, z, h, ix, iy, penthouse) {
  const x = (a + b) / 2,
    r = (b - a) * (penthouse ? 0.31 : 0.326),
    l = x - r,
    u = x + r;
  const mat = (ix + 5 * iy) % 7 === 0 ? aggregate : cement;
  const base = z + (penthouse ? 0.46 : 0.84),
    head = h - (penthouse ? 0.31 : 0.54);
  f.panel(a, l, z, h, 0, mat);
  f.panel(u, b, z, h, 0, mat);
  f.panel(l, u, z, base, 0, mat);
  f.panel(l, u, head, h, 0, mat);
  const side = (x, y, k) => f.at(x, y, k);
  const top = (y, k, d) => quad(side(l, y, k), side(u, y, k), side(u, y, d), side(l, y, d), aggregate);
  top(base, -1.64, 0);
  top(head, 0, -1.64);
  for (const s of pair) {
    const i = s < 0 ? l : u,
      inner = side(i, base, -1.64),
      out = side(i, base, 0),
      up = v(0, 0, head - base);
    if (s > 0) quad(out, inner, inner.add(up), out.add(up), shadow);
    else quad(inner, out, out.add(up), inner.add(up), shadow);
  }
  const phase = (ix * 29 + iy * 17 + Math.round(f.o.x)) % 19;
  f.panel(l, u, base, head, -1.64, phase === 3 ? new M(0xb48861, -1.28) : new M(0x4c514f, 0.14));
  f.panel(l, u, base, head, -0.224, bronzeGlass);
  f.panel(l, u, base, base + 0.094, -0.2, graphite);
  f.panel(l, u, head - 0.06, head, -0.2, graphite);
  if (phase < 7) f.panel(l + 0.02, u - 0.02, head - 0.32 - 0.166 * phase, head, -0.423, new M(0x888477, 0.17));
  if (!penthouse) f.panel(l, u, base + 0.59, base + 0.643, -0.207, graphite);
  f.ledge(a - 0.046, a + 0.046, z, h, -0.012, 0.097, aggregate);
}
const gold = new M(0xba914e, 0.42),
  teak = new M(0x7e6044, 0.0218);
function entrance(f, divisions, main, label, height) {
  const w = f.width,
    pitch = w / divisions;
  const isBay = label === 'MOWAT BLOCK',
    isHall = label === 'FERGUSON BLOCK';
  const recess = isBay ? 5.093 : label === 'HEARST BLOCK' ? 4.764 : 3.671;
  const lobby = shift(f, -recess);
  const bottom = height - 0.473;
  for (let i = 0; i < divisions; i++) {
    const a = i * pitch,
      b = a + pitch;
    const opening = main && Math.abs(i + 0.5 - divisions / 2) < (divisions % 2 ? 0.9 : 1);
    const g = shift(lobby, 0, a, b);
    if (opening) {
      for (const k of [0.25, 0.75]) door(g, k * pitch, 0.165, 3.237, pitch * 0.241, bronze);
      g.ledge(0, pitch, 3.184, 3.848, -0.38, 0.252, graphite);
      if (Math.abs(i + 0.5 - divisions / 2) < 0.41 || i < divisions / 2)
        letters(g, label, pitch * 0.5, 3.372, Math.min(pitch - 0.45, label.length * 0.241), 0.245, 0.271, pale);
      emitter(f.at((a + b) / 2, 5.163, -1.481), 5.6, 172, 0xffe2b4);
    } else {
      g.panel(0, pitch, 0.053, 0.38, 0, marble);
      reveal(g, 0, pitch, 0.374, 3.861, {
        divisions: 4,
        transom: 0.688,
        frame: bronze,
        depth: 3.18,
        blind: false,
        plane: -0.206,
      });
    }
    reveal(g, 0, pitch, 3.835, bottom, {
      divisions: 4,
      transom: 0.552,
      frame: graphite,
      depth: 3.36,
      blind: false,
      plane: -0.215,
    });
    g.ledge(0, pitch, 3.763, 3.965, -0.291, 0.072, bronze);
    f.ledge(a, b, bottom, height + 0.019, -recess - 0.297, 0.091, soffit);
    // The underside of the Mowat colonnade has a dark, gold-edged
    // rectangular recess, visible from both the footway and the door.
    if (isBay) {
      f.ledge(a + 0.55, b - 0.55, bottom - 0.023, bottom + 0.045, -recess + 0.286, -0.668, teak);
      f.ledge(a + 0.734, b - 0.734, bottom - 0.037, bottom, -recess + 0.482, -0.881, gold);
      f.ledge(a + 0.943, b - 0.943, bottom - 0.051, bottom, -recess + 0.713, -1.085, metal);
    } else {
      f.ledge(a + 0.57, b - 0.57, bottom - 0.136, bottom + 0.06, -recess + 0.513, -0.763, aggregate);
    }
    for (const ratio of [0.203, 0.797]) {
      const t = a + pitch * ratio;
      f.ledge(t - 0.162, t + 0.162, bottom - 0.162, bottom - 0.043, -1.682, -1.358, lit);
    }
    if (i) {
      const r = isBay ? 0.469 : 0.41;
      f.ledge(a - r, a + r, 0.07, bottom + 0.04, -1.05, -0.034, cement);
      f.ledge(a - r - 0.01, a + r + 0.01, 0.09, 0.372, -1.069, -0.017, marble);
      for (const d of pair)
        f.ledge(a + d * r * 0.642 - 0.05, a + d * r * 0.642 + 0.05, 0.374, bottom, -0.087, 0.024, aggregate);
      if (isBay) f.ledge(a - 0.25, a + 0.25, bottom - 0.23, bottom + 0.02, -recess, -0.779, cement);
    }
    if (!i || i === divisions - 1) {
      const x = i === 0 ? 0.137 : w - 0.137;
      f.ledge(x - 0.271, x + 0.271, 0.058, bottom + 0.1, -recess - 0.061, -0.267, aggregate);
    }
  }
  if (main) {
    if (isHall) {
      f.ledge(w / 2 - 9.61, w / 2 + 9.61, 4.158, 4.63, -recess, 3.512, graphite);
      f.ledge(w / 2 - 9.661, w / 2 + 9.661, 4.587, 4.722, -recess, 3.641, pale);
      for (const u of [-8.762, 8.762]) {
        const x = w / 2 + u;
        f.ledge(x - 0.193, x + 0.193, 0.13, 4.18, 2.559, 3.136, cement);
        const q = f.at(x, 0, 2.83);
        block(q.x - 0.201, q.y - 0.283, q.x + 0.201, q.y + 0.283);
      }
    }
    f.ledge(0.143, w - 0.143, 0.068, 0.183, -recess - 0.21, 3.721, ash);
  }
}
// Ventilation storeys have recessed metal blades in a continuous opening.
// Retain the triple-bay spacing of the piers in front of the grilles.
function plant(f, a, b, z, h, i) {
  const l = a + 0.146,
    u = b - 0.146;
  f.panel(a, b, z, h, -0.343, metal);
  f.ledge(a, l, z, h, -0.393, 0.029, aggregate);
  f.ledge(u, b, z, h, -0.393, 0.029, aggregate);
  f.ledge(l, u, z, z + 0.381, -0.362, 0.096, cement);
  f.ledge(l, u, h - 0.318, h, -0.362, 0.061, cement);
  if (i % 3 === 0) f.ledge(l, l + 0.091, z, h, -0.353, -0.118, bronze);
  for (let k = z + 0.512; k < h - 0.348; k += 0.22) f.panel(l, u, k, k + 0.081, -0.193, graphite);
}
function slab(plan, floors, top, entry, word, roof, grid = 2.23) {
  const dy = (top - 5.58) / (floors - 1);
  const base = 5.58 + dy;
  plate(plan, top, slate);
  plate(plan, base, soffit, true);
  faces(plan, (f, k) => {
    const count = 3 * Math.max(3, Math.round(f.width / (3 * grid)));
    const step = f.width / count;
    entrance(f, count / 3, k === entry, word, base);
    for (let i = 0; i < count; i++) {
      const a = i * step;
      for (let j = 0; j < floors - 2; j++) {
        const z = base + j * dy;
        if (j === floors - 3 || (word === 'MOWAT BLOCK' && j === 8)) plant(f, a, a + step, z, z + dy, i);
        else office(f, a, a + step, z, z + dy, i, j, false);
      }
      if (i % 3 === 0) f.ledge(a - 0.086, a + 0.086, base - 0.06, top, -0.033, 0.18, cement);
    }
    flat(f, top, cement);
    f.ledge(0, f.width, top - dy - 0.12, top - dy + 0.04, -0.14, 0.142, aggregate);
  });
  const [x, y, u, t, h] = roof;
  B(x, y, top, u, t, top + h, shadow);
  const p = rectangle(x, y, u, t);
  faces(p, (f) => {
    for (let x = 0.18; x < f.width; x += 1.2) f.ledge(x, x + 0.104, top, top + h, -0.06, 0.122, cement);
    for (let z = 0.28; z < h; z += 0.29) f.panel(0, f.width, top + z, top + z + 0.12, 0.054, aggregate);
    flat(f, top + h, cement);
  });
}
export function hepburn() {
  group('Hepburn Block / Grosvenor pilotis and office fins');
  slab(
    [
      [1174.63, -192.06],
      [1173.7, -105.72],
      [1198.61, -105.6],
      [1200.05, -191.63],
    ],
    12,
    46.34,
    3,
    'HEPBURN BLOCK',
    [1180.1, -138.65, 1192.9, -117.98, 5.51],
  );
}
export function ferguson() {
  group('Ferguson Block / north frontage on Wellesley');
  slab(
    [
      [1165.66, -26.57],
      [1245.36, -25.79],
      [1245.73, -50.88],
      [1165.88, -52.03],
    ],
    14,
    53.35,
    0,
    'FERGUSON BLOCK',
    [1183.91, -45.42, 1224.43, -32.86, 4.74],
  );
}
export function hearst() {
  group('Hearst Block / Bay Street return');
  slab(
    [
      [1268.96, -7.2],
      [1294.12, -6.81],
      [1295.07, -74.65],
      [1269.5, -74.98],
    ],
    10,
    41.27,
    1,
    'HEARST BLOCK',
    [1277.02, -59.51, 1287.66, -41.55, 2.38],
  );
}
export function mowat() {
  group('Mowat Block / tall slab and setback plant');
  slab(
    [
      [1270.61, -130.07],
      [1270.11, -98.6],
      [1319.29, -97.71],
      [1319.9, -129.13],
    ],
    24,
    94.83,
    2,
    'MOWAT BLOCK',
    [1283.42, -120.68, 1314.47, -107.68, 9.86],
    2.29,
  );
}
function podium(plan, open, entries) {
  const grass = new M(0x616e43, 0.0217);
  plate(plan, 10.69, grass);
  faces(plan, (f, i) => {
    const w = f.width;
    if (!open.includes(i)) {
      const bay = i === 8,
        level = bay ? landing(macdonaldFlight) : 0.162;
      shop(f, level, 5.33, bay ? [w * 0.23, w * 0.77] : entries.includes(i) ? [w / 2] : [], bronze, 1.63, 0x3b5551);
      if (bay) f.panel(0, w, 0.104, level, 0, cement);
      reveal(f, 0, w, 5.35, 10.36, {
        frame: bronze,
        divisions: Math.max(1, Math.round(w / 1.61)),
        transom: 0.77,
        depth: 2.31,
        plane: -0.12,
      });
      for (let x = 0.51; x < w; x += 3.19) f.ledge(x - 0.073, x + 0.073, 0.089, 10.38, -0.059, 0.139, graphite);
      f.ledge(0, w, 5.18, 5.57, -0.34, 0.19, graphite);
      f.ledge(0, w, 10.22, 10.67, -0.35, 0.26, graphite);
      if (entries.includes(i) && w > 18) {
        f.ledge(w / 2 - 4.7, w / 2 + 4.7, 3.98, 4.42, -0.23, 3.74, metal);
        letters(f, 'MACDONALD BLOCK', w / 2, 4.043, 4.81, 0.285, 3.76, pale);
      }
    }
    flat(f, 10.69, ash, 0.149);
  });
}
export function macdonald() {
  group('Macdonald Block / two-storey glass podium and roof gardens');
  // Three sides of the open quadrangle around the sunken landscape.
  const plan = [
    [1177.03, -105.97],
    [1176.94, -50.22],
    [1221.51, -49.85],
    [1222.06, -86.24],
    [1258.4, -85.57],
    [1258.24, -36.06],
    [1269.99, -36],
    [1271.08, -84],
    [1292.96, -83.85],
    [1293.31, -98.73],
    [1271.37, -99.26],
    [1271.94, -129.98],
    [1292.7, -129.41],
    [1292.79, -141.65],
    [1198.29, -143.17],
    [1197.76, -108.23],
    [1261.08, -107.02],
    [1260.99, -94.7],
    [1203.11, -95.46],
    [1203.39, -86.33],
    [1192.43, -86.58],
    [1192.68, -105.88],
  ];
  podium(plan, [1, 5, 9, 10, 11, 14, 21], [0, 2, 7, 13]);
  macdonaldPlaza();
  // Double-height garden entry. Deep soffit and stone beams across the plaza.
  const f = segment([1293.12, -132.43], [1292.88, -141.65]);
  f.ledge(-1.62, 10.84, 8.9, 10.12, -0.65, 4.12, cement);
  for (const x of [-1, 4.61, 10.2]) f.ledge(x - 0.28, x + 0.28, 0.07, 8.94, 2.87, 3.52, aggregate);
}

// Bay Street forecourt. The eastern entrance lies between the two towers.
// The plinth lines up with the corner of the glass two-storey connector.
function macdonaldPlaza() {
  const f = segment([1292.96, -83.85], [1293.31, -98.73]);
  const mid = f.width * 0.5;
  const white = new M(0xccc6b6, 0.0214),
    steel = new M(0x97988f, 0.48);
  flight(f, mid, macdonaldFlight, white, [-6.48, -2.28, 2.28, 6.48]);
  f.ledge(-1.14, f.width + 1.14, 0.063, 0.173, 3.53, 33.51, white);
  for (let i = 0; i < 9; i++) {
    const d = 5.91 + i * 3.166;
    f.ledge(-1.13, f.width + 1.13, 0.171, 0.183, d, d + 0.038, ash);
  }
  for (const t of pair) {
    const x = mid + t * 7.915;
    f.ledge(x - 0.712, x + 0.712, 0.12, 1.218, -0.196, 18.236, aggregate);
    f.ledge(x - 0.734, x + 0.734, 1.184, 1.346, -0.24, 18.294, cement);
    for (let i = 0; i < 6; i++) {
      const d = 1.153 + i * 2.792;
      hedge(f.at(x, 1.274, d), f.at(x, 1.274, d + 2.014), 0.811, 0.632, 0x516d3b, 7);
    }
    const a = f.at(x, 0, 1),
      b = f.at(x, 0, 18.279);
    block(a.x - 0.79, a.y - 0.678, b.x, b.y + 0.678);
    const l = mid + t * 5.78;
    for (let j = 0; j < 6; j++) {
      const q = f.at(l - j * 1.057 * t, 0, 19.712);
      const pole = v(q.x, q.y, 0.178);
      rod(pole, v(q.x, q.y, 1.137), 0.133, steel, 8);
      rod(v(q.x, q.y, 1.068), v(q.x, q.y, 1.115), 0.139, graphite, 8);
      block(q.x - 0.137, q.y - 0.137, q.x + 0.137, q.y + 0.137);
    }
  }
  // Dark bilingual sign at the 80 Grosvenor entrance.
  const sign = segment([1197.224, -199.757], [1192.126, -199.857]);
  sign.ledge(-1, 6, 0.106, 0.875, -0.843, 0.129, cement);
  sign.ledge(0.167, 4.931, 0.847, 2.151, -0.176, 0.034, metal);
  for (const [text, x, z, width] of [
    ['Macdonald Block', 1.494, 1.863, 1.79],
    ['Hepburn Block', 1.412, 1.618, 1.626],
    ['Macdonald', 3.632, 1.863, 1.194],
    ['Hepburn', 3.53, 1.618, 0.981],
    ['80 Grosvenor Street', 1.867, 1.151, 2.369],
  ]) {
    letters(sign, text.toUpperCase(), x, z, width, 0.166, 0.058, pale);
  }
  block(1191.21, -200, 1198.21, -198.91);
  B(1232.517, -151.538, 0.061, 1257.42, -141.378, 0.191, white);
  B(1294.98, -49.612, 0.064, 1326.241, -31.073, 0.164, ash);
  for (const x of [1234.12, 1254.263])
    for (const y of [-151.132, -143.763]) {
      B(x - 1.881, y - 0.866, 0.077, x + 1.881, y + 0.866, 0.492, cement);
      hedge(v(x - 1.106, y, 0.491), v(x + 1.106, y, 0.491), 0.777, 0.726, 0x556939, 8);
      block(x - 1.881, y - 0.866, x + 1.881, y + 0.866);
    }
}
