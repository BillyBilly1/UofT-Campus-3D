// Heritage designations for 1, 3 and 5 Elmsley Place describe three
// different principal elevations. The west side is paired across a lane.
import {
  M,
  v,
  rod,
  tri,
  pole,
  ring,
  place,
  Z,
  fence,
  shift,
  sash,
  slate,
  brown,
  pale,
  bronze,
  light,
  ash,
  limestone,
} from './common.js';
import {
  rooms,
  gable,
  dormer,
  hip,
  chimney,
  hood,
  eaves,
  band,
  archBand,
  red,
  russet,
  soot,
  tile,
} from './heritage.js';
const merlot = new M(0x713c35, 0.0215),
  shingles = new M(0x6b5451, 0.26),
  ivory = new M(0xd7cdb9, 0.21);
function crest(f, z, h, tone = ivory) {
  const w = f.width;
  band(f, z, 0.53, ash, 0.092);
  band(f, z + 0.53, 0.12, light, 0.151);
  eaves(f, h, tone, 0.36);
  if (w > 2.39) for (let x = 0.22; x < w; x += 0.61) f.ledge(x - 0.051, x + 0.051, h - 0.526, h - 0.228, 0, 0.24, tone);
}
function veranda(f, x, w, mat = ivory, d = 2.1) {
  hood(f, x, w, 3.31, d, mat);
  const front = shift(f, d - 0.09),
    a = x - w * 0.5,
    b = x + w * 0.5;
  for (const s of [-1, 1]) {
    const l = x + s * (w * 0.5 - 0.23);
    f.ledge(l - 0.226, l + 0.226, 0.056, 1.36, d - 0.47, d + 0.031, merlot);
    f.ledge(l - 0.278, l + 0.278, 1.34, 1.49, d - 0.51, d + 0.067, light);
    if (w > 4) {
      const q = x + s * 1.341;
      const p = front.at(q, 0);
      pole(p.x, p.y, -0.075, 3.34, 0.078, mat, 10);
      for (const z of [1.29, 2.98, 3.16]) pole(p.x, p.y, z, z + 0.127, 0.162, mat, 10);
      fence(f, Math.min(l, q), Math.max(l, q), 0.18, 1.28, d - 0.21, mat);
    }
  }
  if (w > 4) f.ledge(a, b, 0.074, 0.17, 0.014, d + 0.05, ash);
}
function rise(f, x, w, h, top, trim = ivory, stone = red) {
  const a = x - w * 0.5,
    b = x + w * 0.5;
  gable(f, x, w, h - 0.033, top, w * 0.91, stone, trim, shingles);
  for (const u of [a, b]) rod(f.at(u, h + 0.061, 0.28), f.at(u * 0.51 + x * 0.49, h + 0.061, 0.28), 0.107, trim, 6);
  for (const k of [-0.41, 0.41]) {
    f.panel(x + k - 0.31, x + k + 0.31, h + 0.68, h + 1.96, 0.156, bronze);
    for (const s of [-0.337, 0.337])
      f.ledge(x + k + s - 0.037, x + k + s + 0.037, h + 0.651, h + 2.04, 0.112, 0.204, trim);
    for (const z of [0.65, 1.37, 1.99]) f.ledge(x + k - 0.35, x + k + 0.35, h + z, h + z + 0.077, 0.09, 0.2, trim);
  }
}
export function founders(f, z, h) {
  const w = f.width,
    front = f.n.x < -0.91;
  if (front) {
    const m = w * 0.5;
    rooms(
      f,
      z,
      h,
      [m],
      merlot,
      [
        [4.53, 1.08, 2.88, 7.3, 0.53, 3, 4],
        [0, 5.26, 7.81, 5.29, 0.399, 2, 1],
      ],
      light,
      ivory,
    );
    veranda(f, m, 6.92, brown);
    archBand(f, m, 2.31, 1.37, 0.28, 0.18, red);
    rise(f, m, w * 0.55, h, 14.52, brown, merlot);
    for (const u of [2.1, w - 2.1]) dormer(f, u, h - 0.126, 2.16, 1.71, 4.27, merlot, shingles);
    for (const x of [m - 4.42, m + 4.42]) {
      ring(f.at(x, 6.31, 0.091), f.u, Z, 0.516, 0.11, limestone, 18);
    }
  } else {
    rooms(
      f,
      z,
      h,
      [],
      merlot,
      [
        [4.66, 1.14, 3.34, 3.8, 0.52, 2, 1],
        [0, 5.28, 7.57, 4.28, 0.437, 2, 1],
      ],
      light,
      ivory,
    );
    if (f.n.y < -0.9) {
      const sun = shift(f, 1.42);
      sash(sun, 0.53, w - 0.44, 0.26, 3.67, 0.82, 3.34, red, ivory, { ratio: 0.91, divisions: 7, frame: ivory });
      f.ledge(0.39, w - 0.31, 3.62, 3.91, 0, 1.63, brown);
      for (const u of [0.51, w - 0.44]) f.ledge(u - 0.14, u + 0.14, -0.08, 3.67, 0, 1.47, red);
    }
  }
  crest(f, z, h, brown);
}
export function phelan(f, z, h) {
  const w = f.width,
    front = f.n.x < -0.88 && w > 7,
    door = w * 0.763;
  rooms(
    f,
    z,
    h,
    front ? [door] : [],
    red,
    [
      [4.24, 1.21, 3.53, 3.82, 0.566, 2, 1],
      [0, 4.74, 7.19, 3.25, 0.482, 2, 1],
    ],
    ash,
    ivory,
  );
  crest(f, z, h, brown);
  if (front) {
    rise(f, w * 0.5, w + 0.73, h, 13.6, brown, ivory);
    veranda(f, door, 3.83, brown, 1.84);
    archBand(f, door, 2.22, 1.21, 0.134, 0.17, light);
    // Two storeys of projecting window above the lower veranda return.
    const q = w * 0.359;
    f.ledge(q - 1.54, q + 1.54, 4.09, 4.36, -0.14, 0.85, light);
    f.ledge(q - 1.43, q + 1.43, 4.36, 7.46, -0.1, 0.621, red);
    const bay = shift(f, 0.81);
    sash(bay, q - 1.39, q + 1.39, 4.39, 7.78, 4.66, 7.51, merlot, pale, {
      ratio: 0.88,
      frame: pale,
      divisions: 3,
      depth: 0.55,
    });
    f.ledge(q - 1.6, q + 1.6, 7.73, 7.98, 0, 1.074, brown);
  } else if (f.n.y < -0.8 && w > 10) {
    veranda(f, w * 0.73, 4.7, brown, 1.5);
    dormer(f, w * 0.37, h - 0.04, 2.72, 1.95, 4.27, red, shingles);
  }
}
export function windle(f, z, h, pts) {
  const w = f.width,
    main = f.n.y < -0.73 && w > 14;
  const entries = pts.length ? pts : main ? [w - 2.24] : [];
  rooms(
    f,
    z,
    h,
    entries,
    russet,
    [
      [3.78, 0.92, 3.07, main ? w / 6 : 3.15, 0.56, 3, 3],
      [0, 4.36, 6.31, main ? w / 6 : 3.15, 0.5, 3, 3],
    ],
    ash,
    pale,
  );
  crest(f, z, h);
  if (main) {
    veranda(f, w * 0.722, w * 0.53, ivory, 2.25);
    for (const x of [w * 0.23, w * 0.67]) dormer(f, x, h - 0.12, 2.92, 1.72, 3.22, ivory, slate);
  }
  if (f.n.x < -0.8 && w > 7) veranda(f, w * 0.48, 4.38, ivory, 1.36);
}
export function pairHouses(f, z, h, pts, id) {
  const w = f.width,
    { x, y } = f.o,
    gilson = id === 139190;
  const face = f.n.x > 0.87 && w > 3.2,
    side = f.n.y < -0.9 && w > 5.74;
  const wall = gilson && y < 214 && x > 1167 && f.n.y >= -0.6 ? new M(0xd4b68d, 0.0215) : gilson ? russet : merlot;
  const special = face || (side && !gilson && x < 1165);
  const e = special ? [w * 0.53] : pts;
  rooms(
    f,
    z,
    h,
    e,
    wall,
    [
      [4.62, 1.14, 3.41, 3.69, 0.58, 2, 1],
      [0, 5.18, h - 0.98, 3.66, 0.579, 2, 1],
    ],
    ash,
    ivory,
  );
  crest(f, z, h, gilson ? ivory : soot);
  if (special) {
    veranda(f, w * 0.53, Math.min(w + 0.14, 6.65), gilson ? ivory : brown, 2.23);
    if (w > 5.2 && (!gilson || y > 216)) rise(f, w * 0.5, w + 0.28, h, h + 4.77, ivory, red);
  }
  if (w > 9.72) for (let x = 3.16; x < w - 1.36; x += 6.46) dormer(f, x, h - 0.08, 2.61, 1.56, 3.8, red);
}
export function foundersRoof() {
  hip(1212.59, 179.85, 10.55, 24.21, 9.383, 13.97, 4.18, shingles);
  chimney(1215.76, 175.93, 9.28, 14.18, red, 3, true);
}
export function phelanRoof() {
  hip(1215.95, 212.65, 18.58, 10.18, 8.62, 13.37, 0.79, shingles);
  hip(1214.08, 207.32, 12.66, 8.14, 8.61, 12.49, 3.07, tile);
  chimney(1217.31, 213.9, 8.27, 13.89, red, 4);
}
export function windleRoof() {
  place(v(1213.79, 240.1), v(0.84, -0.5426).unit(), () => hip(0, 0, 19.11, 9.8, 7.263, 11.81, 4.24, slate));
  hip(1224.54, 237.51, 10.6, 10.9, 7.241, 11.34, 4.15);
  hip(1217.45, 244, 4.72, 5.66, 7.29, 11.67, 2.69);
  chimney(1214.18, 239.99, 7.05, 12.71, red, 5, true);
}
export function sullivanRoof() {
  hip(1164.84, 184.11, 18.88, 18.43, 9.292, 13.97, 7.53, shingles);
  hip(1165.22, 176.94, 17.46, 11.62, 9.26, 13.66, 3.89, shingles);
  hip(1173.78, 191.9, 8.43, 9.02, 9.27, 13.36, 4.14, shingles);
  chimney(1158.92, 187.58, 8.96, 14.67, merlot, 3, true);
  chimney(1168.11, 176.3, 9.04, 14.69, merlot, 3, true);
}
export function gilsonRoof() {
  hip(1165.9, 212.54, 16.04, 20.29, 8.428, 12.75, 6.78, slate);
  chimney(1163.82, 213.88, 8.19, 13.16, red, 3);
  // Rounded stair bay facing Elmsley Place at the north end of the pair.
  const pt = (j) =>
    v(1173.18 + 3.34 * Math.cos((j * Math.PI) / 12), 216.13 + 3.34 * Math.sin((j * Math.PI) / 12), 8.427);
  for (let j = 0; j < 24; j++) {
    tri(pt(j), pt(j + 1), v(1173.18, 216.13, 13.26), tile);
    rod(pt(j), pt(j + 1), 0.078, brown, 6);
  }
}
