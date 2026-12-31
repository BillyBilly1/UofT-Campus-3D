import { dragonArcade } from '../spadina-south/dundas-rooms.js';
import { V } from '../../../engine/geometry/math.js';
import { M, choose } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, face, pole, rod, quad } from '../core/geometry.js';
import { section, brick, concrete } from './china-blocks.js';
import { glazing, upperPane, Room } from './interiors.js';
import { inscription } from './dundas-inscriptions.js';

const steel = new M(0x353e41, 0.378);
const alloy = new M(0x909995, 0.482);
const iron = new M(0x23292a, 0.294);
const glass = glazing();
const red = brick(0x8e5144);
const umber = brick(0x754438);
const sill = concrete(0xb2a895);
const lit = new M(0xffeed2, 1.51);
const white = new M(0xf8f1df, -1.41);
const gold = new M(0xf2be5e, -1.41);
const throat = new M(0x273639, 0.298);
const paper = new M(0xdcd2bd, 0.145);
const maroon = new M(0x972e2d, 0.24);

// The 2025 solid at 280 Spadina contains a circular north-east tower.
// Its upper glass, lift and painted frames sit above the same stair core.
const cx = -28.756,
  cy = -22.128,
  radius = 3.716;
const circle = (r, t, z = 0) => new V(cx + r * Math.cos(t), cy + r * Math.sin(t), z);
const tau = Math.PI * 2;

function glassEntrance(w, h, doors) {
  const c = w / 2;
  face(new V(0, 0, 0.161), X.scale(w), Z.scale(h - 0.161), glass);
  B(0, -0.061, 0.103, w, 0.186, 0.251, steel);
  B(0, -0.049, h - 0.073, w, 0.148, h + 0.011, steel);
  B(0, -0.064, 2.439, w, 0.142, 2.529, steel);
  for (const x of [0.012, w - 0.012]) B(x - 0.046, -0.066, 0.116, x + 0.046, 0.154, h, steel);
  if (doors) {
    B(0, -0.081, 0.172, w, 0.087, 0.351, alloy);
    B(c - 0.035, -0.068, 0.21, c + 0.035, 0.076, 2.451, iron);
    for (const s of [-1, 1]) {
      const x = c + s * 0.123;
      pole(x, -0.138, 0.865, 1.583, 0.021, alloy, 7);
      for (const z of [0.927, 1.532]) rod(new V(x, -0.142, z), new V(x, 0.024, z), 0.022, steel, 6);
    }
    B(0.032, -0.048, 1.079, w - 0.031, 0.028, 1.126, alloy);
    B(0.032, -0.02, 1.566, w - 0.031, 0.018, 1.593, paper);
  } else B(0.062, -0.038, 0.351, w - 0.064, 0.032, 0.413, steel);
}

function tower() {
  pole(cx, cy, 0.091, 0.174, 3.727, sill, 36);
  pole(cx, cy, 0.164, 23.471, 1.229, throat, 28);
  for (let j = 0; j < 3; j++) {
    const start = 4.446 + 5.742 * j;
    // A return flight is visible through the curved curtain wall.
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const u = (tau * i) / steps + 0.327,
        v = (tau * (i + 1)) / steps + 0.327;
      const z = start + (5.742 * i) / steps;
      const a = circle(1.22, u, z),
        b = circle(2.934, u, z),
        c = circle(2.934, v, z),
        d = circle(1.22, v, z);
      quad(a, b, c, d, sill);
      face(a, b.sub(a), Z.scale(-0.206), steel);
      face(b, c.sub(b), Z.scale(-0.229), alloy);
      const p = circle(2.819, u, z + 0.917),
        q = circle(2.819, v, z + 1.122);
      if (i % 2 === 0) rod(p, p.sub(Z.scale(0.967)), 0.026, steel, 5);
      rod(p, q, 0.029, alloy, 5);
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (tau * (i - 0.5)) / 24,
      b = (tau * (i + 0.5)) / 24;
    const p = circle(radius, a),
      q = circle(radius, b);
    const door = i === 3 || i === 4;
    if (i === 3) section(p, circle(radius, b + tau / 24), (w) => glassEntrance(w, 3.224, true));
    else if (!door) section(p, q, (w) => glassEntrance(w, 3.224, false));
    face(p.add(Z.scale(4.121)), q.sub(p), Z.scale(18.711), glazing(upperPane));
    pole(p.x, p.y, 4.084, 22.951, 0.052, steel, 6);
    for (let j = 0; j < 6; j++) {
      const h = 5.503 + 2.823 * j;
      face(
        circle(radius + 0.022, a, h),
        circle(radius + 0.022, b).sub(circle(radius + 0.022, a)),
        Z.scale(0.081),
        alloy,
      );
    }
  }
  // Solid landings only where the spiral reaches the core. The horizontal
  // perimeter beams are independent rings so the tread run remains clear.
  for (const z of [3.205, 4.074, 9.973, 15.691, 21.43, 22.742]) {
    const height = z < 4 ? 0.973 : 0.284;
    for (let i = 0; i < 24; i++) {
      const a = (tau * (i - 0.5)) / 24,
        b = (tau * (i + 0.5)) / 24;
      const p = circle(3.802, a, z),
        q = circle(3.802, b, z);
      const u = circle(3.525, a, z),
        v = circle(3.525, b, z);
      const lift = Z.scale(height);
      quad(p, q, q.add(lift), p.add(lift), z < 4 ? throat : steel);
      quad(u, v, q, p, alloy);
      quad(p.add(lift), q.add(lift), v.add(lift), u.add(lift), alloy);
    }
  }
  for (const z of [3.161, 4.217, 22.869]) pole(cx, cy, z, z + 0.106, 3.844, alloy, 36);
  pole(cx, cy, 23.012, 23.245, 3.681, steel, 36);
  pole(cx, cy, 23.189, 23.492, 3.224, iron, 36);
  const u = new V(-Math.SQRT1_2, Math.SQRT1_2),
    mid = circle(3.844, Math.PI / 4);
  section(mid.sub(u.scale(2.827)), mid.add(u.scale(2.827)), (w) => {
    B(0, -0.126, 3.151, w, 1.276, 4.354, throat);
    B(-0.04, -0.198, 3.144, w + 0.04, 0.741, 3.217, steel);
    B(0.048, -0.061, 3.109, w - 0.048, 0.22, 3.144, lit);
    inscription('DRAGON CITY MALL', 0.132, -0.149, 3.451, w - 0.264, 0.538, white);
    // Top-floor restaurant pennant, supported at two points above the glass.
    for (const z of [9.63, 15.927]) B(-0.056, -0.089, z, 1.077, 1.182, z + 0.113, steel);
    B(0.021, -0.127, 9.676, 1.024, -0.063, 15.97, new M(0xe8b750, 0.199));
    for (let j = 0; j < 9; j++) inscription('SKYDRAGON'[j], 0.283, -0.142, 15.263 - j * 0.654, 0.47, 0.488, maroon);
    B(0.979, -0.13, 16.932, w - 0.974, 0.618, 19.285, iron);
    inscription('龍城', 1.514, -0.162, 17.829, 2.714, 1.084, gold);
    inscription('DRAGON CITY', 1.188, -0.166, 17.207, 3.296, 0.363, white);
  });
  // At grade the lift, directory and opposite glazing sit inside the drum.
  section(circle(1.786, -0.061), circle(1.786, 1.638), (w) => {
    B(0, -0.183, 0.169, w, 0.172, 2.987, steel);
    for (const x of [0.112, w * 0.5 + 0.019]) B(x, -0.211, 0.184, x + w * 0.5 - 0.123, -0.152, 2.592, alloy);
    B(0.148, -0.232, 2.713, w - 0.143, -0.176, 2.876, lit);
    B(w * 0.5 - 0.074, -0.229, 0.171, w * 0.5 + 0.079, -0.151, 2.63, steel);
    B(w - 0.102, -0.258, 1.054, w + 0.063, -0.172, 1.388, iron);
    for (const z of [1.174, 1.276]) rod(new V(w - 0.023, -0.281, z), new V(w - 0.023, -0.248, z), 0.032, lit, 10);
    inscription('LIFT', w * 0.5 - 0.242, -0.266, 2.717, 0.476, 0.134, throat);
  });
  pole(cx, cy, 3.075, 3.171, 2.546, iron, 24);
  for (let j = 0; j < 7; j++) {
    const p = circle(2.343, (tau * j) / 7);
    pole(p.x, p.y, 3.042, 3.091, 0.117, lit, 10);
  }
}

function arcade(w, seed, door) {
  const count = Math.max(3, Math.round(w / 1.61)),
    pitch = w / count;
  for (let i = 0; i < count; i++) {
    const x = i * pitch;
    section(new V(x, 0), new V(x + pitch, 0), (d) => glassEntrance(d, 3.409, door && i === 1));
    if (i % 3 === 2) B(x - 0.056, -0.086, 0.156, x + 0.058, 0.297, 3.424, steel);
    B(x + 0.145, 0.852, 3.205, x + pitch - 0.138, 1.013, 3.308, lit);
  }
  B(0, -0.161, 3.351, w, 0.088, 4.273, seed % 2 ? maroon : throat);
  B(0, -0.652, 4.197, w, 0.702, 4.312, alloy);
  B(0, -0.636, 4.306, w, 0.329, 4.429, steel);
  B(0.154, -0.549, 4.175, w - 0.16, -0.449, 4.199, lit);
  for (const x of [0.127, w - 0.121]) {
    B(x - 0.116, -0.118, 0.107, x + 0.116, 0.496, 4.346, red);
    B(x - 0.128, -0.163, 0.11, x + 0.128, 0.367, 0.412, sill);
  }
}

function highStreet(w, seed) {
  // Two long upper dining levels behind dark bronze window bands.
  const height = 22.921;
  const count = Math.max(3, Math.round(w / 1.417));
  B(0.003, 0.986, 4.188, w - 0.004, 5.54, height, umber);
  for (let j = 0; j < 2; j++) {
    const z = 4.339 + j * 6.454;
    B(0, 0.012, z, w, 1.44, z + 1.113, red);
    B(0, -0.073, z + 1.069, w, 1.04, z + 1.247, sill);
    B(0, 0.126, z + 4.961, w, 1.048, z + 6.504, red);
    face(new V(0.013, 0.036, z + 1.226), X.scale(w - 0.026), Z.scale(3.79), glazing(upperPane));
    for (let i = 0; i < count; i++) {
      const x = (w * i) / count,
        t = (w * (i + 1)) / count;
      const tint = new M(
        [0x384243, 0x494539, 0x37434b][(i + j + seed) % 3],
        0.3791 + 0.00001 * ((seed + 11 * i + 19 * j) % 64),
      );
      B(x - 0.022, -0.044, z + 1.182, x + 0.033, 0.123, z + 5.032, steel);
      face(new V(x + 0.018, 0.883, z + 1.208), X.scale(t - x - 0.035), Z.scale(3.741), tint);
      B(x + 0.077, 0.242, z + 4.713, t - 0.071, 0.377, z + 4.774, lit);
      if ((i + seed + j) % 3 === 0)
        face(new V(x + 0.096, 0.252, z + 3.032), X.scale(t - x - 0.183), Z.scale(1.637), new M(0x958d7e));
    }
    for (const h of [2.921, 4.363, 4.932]) B(0, -0.046, z + h, w, 0.109, z + h + 0.059, steel);
    for (const x of [0.156, w - 0.156]) B(x - 0.128, -0.083, z, x + 0.128, 0.986, z + 6.465, red);
  }
  B(0, 0.144, 17.219, w, 1.348, height, red);
  for (const z of [17.27, 20.926, 22.317]) B(0, -0.091, z, w, 0.269, z + 0.154, sill);
  B(0, -0.203, height - 0.102, w, 1.612, height + 0.08, steel);
  for (let i = 0; i < count; i++) {
    const x = (w * i) / count;
    B(x + 0.16, 0.044, 18.391, x + w / count - 0.142, 0.222, 20.378, throat);
    for (let j = 0; j < 5; j++)
      face(new V(x + 0.183, 0.017, 18.547 + j * 0.342), X.scale(w / count - 0.352), new V(0, 0.037, 0.062), metallic);
  }
}

const metallic = new M(0x5c6263, 0.319);

export function dragonSpadina(w) {
  const bays = Math.max(1, Math.round(w / 7.894));
  const stride = w / bays;
  for (let i = 0; i < bays; i++) {
    section(new V(i * stride, 0), new V((i + 1) * stride, 0), (d) => {
      arcade(d, i, i % 2 === 0);
      B(0, 4.781, 0.104, d, 5.112, 4.34, umber);
      B(0, 0.046, 0.089, d, 5.004, 0.171, sill);
      B(0, 0.084, 3.296, d, 5.11, 3.407, steel);
      B(0.568, 1.258, 0.188, d - 0.768, 1.975, 0.927, throat);
      for (let n = 0; n < 3; n++) B(0.748 + n * 1.28, 1.18, 0.924, 1.411 + n * 1.28, 1.606, 1.279, alloy);
      highStreet(d, 7 + i);
      if (i === bays - 1)
        inscription(bays === 1 ? '280 SPADINA' : 'DRAGON CITY MALL', 0.617, -0.182, 3.58, d - 1.212, 0.427, white);
      else
        for (let j = 0; j < 5; j++) {
          const x = 0.429 + (j * (d - 1.114)) / 5;
          B(x, -0.187, 3.493, x + 0.927, -0.148, 4.081, new M(j % 2 ? 0xcdab6b : 0x783934));
        }
    });
  }
}

export function dragonParcel(parcel) {
  const { a, b, h } = parcel;
  const j = Math.round((-25 - b) / 8.5);
  // Keep the same number of material choices as the superseded generic
  // row so this local reconstruction does not move the other district props.
  const choices = Math.max(1, Math.round((h - 4.3) / 3.1)) * 4;
  let tone = 0;
  for (let i = 0; i < choices; i++) tone += choose([1, 2, 3, 4]);
  if (j === 0) {
    B(-33.549, -34.729, 0.061, -28.602, -26.432, 22.921, red);
    B(-33.511, -26.478, 0.081, -31.219, -22.011, 22.921, umber);
    section(new V(-24.741, -34.586), new V(-24.741, -26.477), dragonSpadina);
    B(-33.463, -26.578, 0.067, -24.757, -26.452, 22.902, red);
    B(-33.497, -34.624, 22.731, -24.739, -26.488, 22.938, steel);
    section(new V(-33.493, -22.041), new V(-33.493, -18.639), (w) => {
      for (let i = 0; i < 2; i++)
        section(new V(i * w * 0.5, 0), new V((i + 1) * w * 0.5, 0), (v) => glassEntrance(v, 3.409, false));
      B(-0.004, -0.054, 3.375, w, 0.126, 22.926, red);
      B(0, -0.025, 3.242, w, 0.52, 3.397, steel);
      B(0.012, -0.102, 4.288, w, 0.093, 4.433, sill);
    });
    tower();
    return;
  }
  new Room(a, b, -18.64, -1, 0.15).furnish(j === 1 ? 'dumpling' : 'context');
  B(a, -34.692, 0.084, b, -25.141, 22.921, red);
  B(a, -26.119, 4.249, b, -24.11, 22.921, umber);
  B(a, -24.146, 22.771, b, -18.607, 22.921, metallic);
  section(new V(b, -18.64), new V(a, -18.64), (w) => {
    arcade(w, j, true);
    dragonArcade(w, j);
    highStreet(w, tone);
    if (j === 1) inscription('JUICY DUMPLING', 0.838, -0.183, 3.539, w - 1.625, 0.487, white);
    else if (j === 2) inscription('DRAGON CITY MALL', 0.925, -0.183, 3.583, w - 1.838, 0.462, white);
    else if (j === 3) inscription('CANTEEN', 1.121, -.204, 3.56, w-2.241, .45, gold);
    else if (j === 5) {
      B(.25,-.204,3.433,5.821,-.172,4.189,maroon);
      inscription('PHO PASTEUR', .478, -.218, 3.589, 5.064, .378, white);
      B(5.834,-.204,3.433,w-.232,-.172,4.189,white);
      inscription('VITA', 6.105, -.224, 3.598, 1.775, .347, throat);
    } else
      for (let i = 0; i < 7; i++) {
        const x = 0.505 + i * 1.068;
        B(x, -0.198, 3.544, x + 0.823, -0.149, 4.113, steel);
        B(x + 0.068, -0.216, 3.617, x + 0.748, -0.188, 4.05, j % 2 ? maroon : throat);
      }
  });
}
