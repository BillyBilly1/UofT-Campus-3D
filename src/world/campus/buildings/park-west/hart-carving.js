// South elevation of Hart House. Datum is the top landing, not the sidewalk.
// The stone screen stands proud of the vault. The two cloth hangings sit
// outside that screen and their lettering runs upwards along the warp.
import { scene } from '../../../../engine/geometry/context.js';
import { M, rod, v, quad, tri, X, place, emitter } from '../park-east/common.js';
import { label } from '../design.js';
import { quarryTrim as weathered, bone } from '../trail-stone.js';
const ash = new M(0xbcb098, 0.0212),
  old = new M(0x938670, 0.0212),
  shadow = new M(0x5b5248, 0.0216),
  lead = new M(0x373432, 0.33),
  bright = new M(0xedece0, 0.19),
  sides = [-1, 1];

// A four-centred head reads as a pair of shallow curves at this scale.
function head(f, x, z, r, h, d, t, m) {
  const point = (j) => {
    const a = Math.PI * (j / 12 - 0.5);
    return f.at(x + r * Math.sin(a), z + h * Math.cos(a) * (1 - 0.33 * Math.abs(Math.sin(a))), d);
  };
  for (let j = 0; j < 12; j++) rod(point(j), point(j + 1), t, m, 6);
}
function hanging(f, x) {
  const ink = new M(0x123465, 0.216);
  for (const z of [2.712, 7.473]) {
    rod(f.at(x - 0.588, z, 0.251), f.at(x + 0.588, z, 0.251), 0.027, lead, 7);
    for (const s of sides) rod(f.at(x + s * 0.491, z, -0.011), f.at(x + s * 0.491, z, 0.254), 0.023, lead, 6);
  }
  for (let j = 0; j < 10; j++) {
    const p = (k, z) => f.at(x + (k - 5) * 0.105, z, 0.252 + 0.006 * Math.cos(k * 1.33));
    quad(p(j + 1, 2.715), p(j, 2.715), p(j, 7.471), p(j + 1, 7.471), ink);
  }
  place(f.at(x, 5.81, 0.265), f.u.scale(-1), () => {
    const first = scene.v.length;
    label('Hart House', v(0, 0, 0), X, 2.43, 0.287, 0.006, bright);
    const up = (p) => v(-p.z, p.y, p.x);
    for (let j = first; j < scene.v.length; j++) {
      const point = scene.v[j];
      point.p = up(point.p);
      point.n = up(point.n);
    }
  });
  // Outline of the small university crest below the vertical legend.
  crest(f, x, 3.68, 0.128, 0.265, bright);
  for (const [w, z] of [
    [0.302, 3.399],
    [0.227, 3.324],
    [0.339, 2.924],
  ])
    f.panel(x - w, x + w, z, z + 0.022, 0.264, bright);
}
function crest(f, x, z, r, d, mat) {
  const p = (u, w, b = 0) => f.at(x + r * u, z + r * w, d + r * b);
  const edge = [
    [-1, 0.91],
    [0, 0.72],
    [1, 0.91],
    [0.94, -0.21],
    [0.58, -0.82],
    [0, -1.15],
    [-0.58, -0.82],
    [-0.94, -0.21],
  ];
  for (let j = 0; j < edge.length; j++) {
    const a = p(...edge[j]),
      b = p(...edge[(j + 1) % edge.length]);
    tri(b, a, p(0, 0, 0.24), mat);
    rod(a, b, r * 0.094, mat, 5);
  }
  rod(p(0, 0.69, 0.28), p(0, -0.947, 0.28), r * 0.101, weathered, 6);
  rod(p(-0.851, 0.18, 0.23), p(0.851, 0.18, 0.23), r * 0.101, weathered, 6);
}
export function southScreen(f, c, h) {
  for (const s of sides) hanging(f, c + s * 2.292);
  const spring = h + 1.857;
  for (const [gap, d, t, m] of [
    [-0.098, -0.07, 0.055, old],
    [0.039, 0.143, 0.048, ash],
    [0.16, 0.18, 0.063, bone],
    [0.287, 0.214, 0.052, weathered],
  ]) {
    const r = 1.096 + gap;
    for (const s of sides) {
      const x = c + s * r;
      rod(f.at(x, h, d), f.at(x, spring, d), t, m, 8);
    }
    head(f, c, spring, r, 1.387 + gap, d, t, m);
  }
  for (const s of sides) {
    const x = c + s * 1.491;
    f.ledge(x - 0.087, x + 0.087, spring - 0.217, 5.675, -0.03, 0.208, ash);
    f.ledge(x - 0.143, x + 0.143, spring - 0.094, spring + 0.094, 0.113, 0.283, bone);
    f.ledge(x - 0.127, x + 0.127, 5.51, 5.774, 0.129, 0.31, weathered);
    for (let i = 0; i < 4; i++) {
      const u = c + s * (0.526 + i * 0.242);
      const low = 5.29 - (i * i * 0.075 + i * 0.088);
      f.ledge(u - 0.106, u + 0.106, low, 5.572, 0.014, 0.097, old);
      for (const e of sides) rod(f.at(u + e * 0.101, low, 0.145), f.at(u + e * 0.101, 5.61, 0.145), 0.028, ash, 6);
      head(f, u, 5.411, 0.102, 0.123, 0.154, 0.023, bone);
    }
  }
  f.ledge(c - 1.615, c + 1.615, 5.556, 5.746, 0.001, 0.304, ash);
  f.ledge(c - 0.438, c + 0.438, 5.252, 5.884, 0.153, 0.341, weathered);
  crest(f, c, 5.58, 0.256, 0.354, ash);
  for (let j = -1; j <= 1; j++) {
    const x = c + j * 0.98;
    const top = j ? 8.813 : 9.481;
    for (const z of [7.571, top]) {
      head(f, x, z - 0.231, 0.411, 0.301, -0.018, 0.054, ash);
      for (const s of sides) head(f, x + s * 0.261, z - 0.331, 0.147, 0.139, -0.024, 0.032, bone);
    }
    for (let i = 1; i <= 5; i++) {
      const u = x + (i - 3) * 0.138;
      f.panel(u - 0.009, u + 0.009, 6.014, top - 0.166, -0.153, lead);
    }
    for (let z = 6.171; z < top - 0.161; z += 0.184) f.panel(x - 0.423, x + 0.423, z, z + 0.015, -0.157, lead);
    const z = top + 0.138;
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      head(f, x + Math.cos(a) * 0.135, z + Math.sin(a) * 0.138, 0.119, 0.121, -0.063, 0.029, ash);
    }
  }
  head(f, c, 8.197, 1.589, 1.872, 0.156, 0.046, ash);
  for (let j = -2; j <= 2; j++) {
    const x = c + j * 1.409;
    f.ledge(x - 0.136, x + 0.136, 10.759, 11.02, 0.014, 0.201, weathered);
    f.ledge(x - 0.181, x + 0.181, 10.948, 11.147, 0.068, 0.324, bone);
    rod(f.at(x, 10.887, 0.276), f.at(x, 10.847, 0.433), 0.109, old, 7, 0.074);
  }
  f.ledge(0.012, 2 * c - 0.012, 11.077, 11.222, -0.022, 0.219, ash);
  crest(f, c, 11.79, 0.267, 0.081, weathered);
  for (let j = 0; j < 3; j++) {
    const d = -0.224 - 0.694 * j;
    head(f, c, spring, 1.022, 1.301, d, 0.043, old);
    for (const s of sides) f.ledge(c + s - 0.059, c + s + 0.059, h, spring, d - 0.051, d + 0.052, old);
  }
  f.ledge(c - 1.11, c + 1.11, h - 0.149, h, -2.158, 0.113, shadow);
}
export function stairLamps(f, c, half, foot) {
  for (const s of sides) {
    const x = c + s * (half + 0.209),
      d = f.o.y - foot + 0.24;
    const axis = (z, t, r, m, R = r) => rod(f.at(x, z, d), f.at(x, t, d), r, m, 8, R);
    axis(0.127, 0.31, 0.179, lead, 0.126);
    axis(0.298, 2.398, 0.078, lead, 0.049);
    axis(2.376, 2.503, 0.083, lead, 0.19);
    axis(2.498, 2.94, 0.15, new M(0xffedc3, 1.29), 0.19);
    axis(2.934, 3.08, 0.237, lead, 0.061);
    axis(3.068, 3.195, 0.045, lead, 0.018);
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const p = (z, r) => f.at(x + Math.cos(a) * r, z, d + Math.sin(a) * r);
      rod(p(2.48, 0.147), p(2.947, 0.19), 0.017, lead, 5);
    }
    emitter(f.at(x, 2.706, d), 3.79, 1.55, 0xffdfa9, 3);
  }
}
export function westCourt(f) {
  const c = f.width / 2;
  // Hood mould, stops and a separate return over the west gallery doors.
  for (const [r, d, t] of [
    [1.82, 0.152, 0.057],
    [1.955, 0.205, 0.063],
  ])
    head(f, c, 2.168, r, 2.06 + r - 1.774, d, t, ash);
  for (const s of sides) {
    const x = c + s * 1.916;
    f.ledge(x - 0.102, x + 0.102, 0.203, 2.298, -0.04, 0.18, ash);
    f.ledge(x - 0.212, x + 0.212, 2.015, 2.341, -0.007, 0.271, weathered);
    {
      // The upper two-light windows are centred on the thirds. The
      // pipes drop just inside their jambs, on the gallery piers.
      const u = c + s * (f.width / 6 - 1.105);
      const p = (z, d) => f.at(u, z, d);
      rod(p(0.441, 0.125), p(10.372, 0.125), 0.061, lead, 8);
      rod(p(0.442, 0.125), p(0.256, 0.361), 0.067, lead, 8);
      for (let z = 0.916; z < 10.43; z += 1.524) f.ledge(u - 0.097, u + 0.097, z, z + 0.061, -0.012, 0.201, lead);
      f.ledge(u - 0.177, u + 0.177, 10.238, 10.548, 0.013, 0.256, lead);
    }
  }
}
