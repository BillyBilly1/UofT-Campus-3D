// Toronto Archives. The west view shows that the entrance is under the
// WEST oculus, aligned with the two banded piers at the back of the walk.
// The south wall is the return of the buff ashlar tower, not a shopfront.
import {
  B,
  M,
  v,
  X,
  Y,
  Z,
  place,
  span,
  rod,
  quad,
  face,
  tri,
  panel,
  glazing,
  iron,
  ash,
  ink,
  zinc,
  stone,
  cream,
  chalk,
  clay,
  teal,
  concrete,
  lead,
  lamp,
  brass,
  label,
  oak,
} from '../buildings/axis-north/fabric.js';
import { screen, room, white, soil, sill, bronze, band } from '../spadina-north/parts.js';
import { shrub, species, border, bowl } from '../spadina-north/gardens-detail.js';
const tile = new M(0xe0c69c, 0.0216),
  grout = new M(0xb29775, 0.0216),
  pewter = new M(0x777f83, 0.39),
  buff = new M(0xceb28a, 0.0216),
  weathered = new M(0xb0b5a9, 0.32),
  trim = new M(0x474647, 0.31);
function grid(l, r, z, h, cols, rows) {
  panel(l, r, 0.018, z, h, grout);
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = l + ((r - l) * i) / cols,
        b = l + ((r - l) * (i + 1)) / cols;
      const bottom = z + ((h - z) * j) / rows,
        top = z + ((h - z) * (j + 1)) / rows;
      panel(a + 0.006, b - 0.006, 0, bottom + 0.006, top - 0.006, tile);
      face(v(a + 0.006, 0, bottom + 0.006), Y.scale(0.025), Z.scale(top - bottom - 0.012), buff);
      face(v(a + 0.006, 0, top - 0.006), X.scale(b - a - 0.012), Y.scale(0.025), buff);
    }
}
function oval(x, z) {
  const p = (theta, s = 1, y = 0) => v(x + 0.831 * s * Math.cos(theta), y, z + 0.551 * s * Math.sin(theta));
  const wall = (theta) => {
    const scale = 1 / Math.max(Math.abs(Math.cos(theta)), Math.abs(Math.sin(theta)));
    return v(x + 1.49 * scale * Math.cos(theta), 0, z + 1.017 * scale * Math.sin(theta));
  };
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16,
      b = ((i + 1) * Math.PI) / 16;
    quad(wall(a), wall(b), p(b, 1.15), p(a, 1.15), tile);
    quad(p(a, 1.15), p(b, 1.15), p(b, 1.15, -0.077), p(a, 1.15, -0.077), buff);
    quad(p(a, 1.15, -0.077), p(b, 1.15, -0.077), p(b, 1, -0.077), p(a, 1, -0.077), i % 2 ? tile : buff);
    quad(p(a, 1, -0.077), p(b, 1, -0.077), p(b, 1, 0.21), p(a, 1, 0.21), pewter);
    tri(v(x, 0.204, z), p(a, 1, 0.204), p(b, 1, 0.204), glazing(-7));
  }
  panel(x - 0.911, x + 0.911, 0.602, z - 0.645, z + 0.654, ink);
  for (const a of [x - 0.267, x + 0.267]) B(a - 0.023, 0.079, z - 0.531, a + 0.023, 0.206, z + 0.531, pewter);
  for (const b of [z - 0.273, z + 0.273]) B(x - 0.728, 0.081, b - 0.023, x + 0.728, 0.206, b + 0.023, pewter);
}
function doors(w) {
  const x = w / 2,
    a = x - 1.49,
    b = x + 1.49;
  for (const [l, r] of [
    [0, a],
    [b, w],
  ]) {
    grid(l, r, 0.132, 10.389, 2, 18);
    B(l - 0.014, -0.082, 0.107, r + 0.014, 0.158, 0.414, buff);
  }
  for (const u of [0.082, w - 0.082]) B(u - 0.073, -0.11, 0.183, u + 0.073, 0.111, 10.436, tile);
  room(a, b, 7.041, 4.393, oak, concrete);
  screen(a, b, 2.987, 3, 1, pewter, 0.097, 0.374);
  B(a, -0.161, 2.822, b, 0.043, 3.038, trim);
  label('255', x, -0.177, 2.834, 0.532, 0.179, white);
  for (const u of [a, b]) B(u - 0.059, -0.094, 0.174, u + 0.059, 0.199, 7.119, buff);
  for (let i = 0; i < 3; i++) {
    const u = a + (i * (b - a)) / 3;
    panel(u, u + (b - a) / 3, 0.197, 2.961, 7.04, glazing(-7));
    B(u - 0.026, 0.057, 2.963, u + 0.026, 0.231, 7.04, pewter);
  }
  for (const h of [3.066, 4.031, 5.019, 6.029, 6.973]) B(a, 0.049, h, b, 0.228, h + 0.061, pewter);
  B(a, 0.278, 3.408, b, 0.343, 3.877, bronze);
  B(a, 2.741, 0.176, x - 0.324, 3.149, 1.126, oak);
  B(a - 0.047, 2.668, 1.089, x - 0.223, 3.225, 1.21, stone);
  for (let i = 0; i < 4; i++) {
    const u = a + 0.36 + i * 0.753;
    rod(v(u, 1.752, 6.968), v(u, 1.752, 5.166), 0.021, bronze, 5);
    rod(v(u, 1.752, 4.848), v(u, 1.752, 5.166), 0.162, lamp, 10, 0.113);
  }
  grid(a, b, 7.035, 7.66, 5, 1);
  oval(x, 8.677);
  grid(a, b, 9.694, 10.391, 5, 1);
  B(-0.11, -0.139, 10.38, w + 0.11, 0.172, 10.507, buff);
  // Twin wall spotlights return to a cross arm beside the tower window.
  for (const u of [w - 0.452, w - 0.193]) {
    rod(v(u, 0.03, 7.862), v(u, -0.39, 7.862), 0.029, zinc, 5);
    rod(v(u, -0.311, 7.904), v(u, -0.457, 7.748), 0.066, white, 7, 0.104);
  }
}
function dome() {
  const p = (i, j) =>
    v(
      158.178 + 2.083 * Math.cos((i * Math.PI) / 16) * Math.cos((j * Math.PI) / 18),
      1765.18 + 2.083 * Math.sin((i * Math.PI) / 16) * Math.cos((j * Math.PI) / 18),
      10.66 + 2.095 * Math.sin((j * Math.PI) / 18),
    );
  for (let i = 0; i < 32; i++)
    for (let j = 0; j < 9; j++) {
      if (j === 8) tri(p(i, j), p(i + 1, j), p(i, j + 1), weathered);
      else quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), weathered);
      if (i % 2 === 0) rod(p(i, j), p(i, j + 1), 0.023, pewter, 5);
      if (j > 0 && j % 3 === 0) rod(p(i, j), p(i + 1, j), 0.018, pewter, 4);
    }
  rod(v(158.178, 1765.18, 12.689), v(158.178, 1765.18, 12.859), 0.145, pewter, 10, 0.074);
  rod(v(158.178, 1765.18, 12.842), v(158.178, 1765.18, 13.242), 0.016, bronze, 5);
}
function gate() {
  for (const y of [1763.727, 1767.489]) {
    const x = 133.452;
    B(x - 0.339, y - 0.341, 0.139, x + 0.339, y + 0.341, 1.974, clay);
    for (const [z, t] of [
      [0.133, 0.379],
      [0.777, 0.975],
      [1.368, 1.569],
      [1.924, 2.017],
    ])
      B(x - 0.36, y - 0.358, z, x + 0.36, y + 0.358, t, tile);
    B(x - 0.4, y - 0.404, 2.017, x + 0.4, y + 0.404, 2.089, stone);
    const u = y < 1765 ? y + 0.536 : y - 0.536;
    B(x - 0.138, u - 0.131, 0.141, x + 0.138, u + 0.131, 3.321, trim);
    B(x - 0.231, u - 0.209, 0.137, x + 0.231, u + 0.209, 0.411, stone);
  }
  span([133.31, 1767.091], [133.31, 1764.114], (w) => {
    B(0, -0.071, 2.602, w, 0.239, 3.312, trim);
    label('TORONTO', 1.058, -0.091, 2.815, 1.011, 0.27, white);
    label('ARCHIVES', 2.232, -0.091, 2.798, 1.139, 0.253, white);
    for (const [u, t] of [
      [0.204, 3.081],
      [0.281, 3.167],
      [0.358, 3.117],
      [0.436, 3.028],
    ])
      B(u, -0.108, 2.801, u + 0.026, -0.073, t, white);
  });
}
function globe(x, y, h) {
  rod(v(x, y, 0.143), v(x, y, 1.279), 0.18, iron, 9, 0.152);
  rod(v(x, y, 1.208), v(x, y, h), 0.087, pewter, 8, 0.061);
  for (const z of [0.354, 1.129, h - 0.297]) rod(v(x, y, z), v(x, y, z + 0.079), z > 2 ? 0.136 : 0.203, ink, 9);
  for (let j = 0; j < 6; j++) {
    const a = -Math.PI / 2 + (j * Math.PI) / 6,
      b = a + Math.PI / 6;
    rod(
      v(x, y, h + 0.256 * Math.sin(a)),
      v(x, y, h + 0.256 * Math.sin(b)),
      Math.max(0.022, 0.26 * Math.cos(a)),
      lamp,
      12,
      Math.max(0.022, 0.26 * Math.cos(b)),
    );
  }
  for (let i = 0; i < 4; i++) {
    const p = v(0.258 * Math.cos((i * Math.PI) / 2), 0.258 * Math.sin((i * Math.PI) / 2), 0);
    rod(v(x, y, h - 0.331), v(x + p.x, y + p.y, h + 0.036), 0.022, iron, 5);
  }
  rod(v(x, y, h + 0.015), v(x, y, h + 0.055), 0.294, iron, 12);
}
export function archiveTower() {
  span([155.82, 1767.35], [155.82, 1763.02], doors);
  span([155.82, 1763.02], [160.54, 1763.02], (w) => grid(0, w, 0.106, 10.425, 8, 18));
  B(160.438, 1763.021, 0.127, 160.547, 1767.309, 10.422, clay);
  B(155.82, 1767.238, 0.103, 160.542, 1767.35, 10.431, tile);
  B(155.64, 1762.84, 10.39, 160.73, 1767.51, 10.68, cream);
  dome();
  gate();
  B(132.46, 1764.45, 0.134, 155.866, 1766.78, 0.197, stone);
  B(151.211, 1762.089, 0.115, 155.839, 1767.614, 0.201, sill);
  B(155.4, 1761, 0.15, 160.86, 1763.03, 0.187, stone);
  for (const y of [1764.59, 1766.655]) B(133.168, y - 0.036, 0.194, 151.284, y + 0.036, 0.203, band);
  for (let x = 134.116; x < 151.14; x += 1.314) B(x, 1764.464, 0.195, x + 0.018, 1766.757, 0.202, ash);
  for (const y of [1763.991, 1767.185]) {
    const s = y < 1765 ? -1 : 1;
    B(134.217, y - 0.379, 0.122, 148.337, y + 0.372, 0.191, soil);
    border([134.263, y], [148.239, y], species.Box, 0.833, 1.182, 1.496, 0.186);
    border([136.127, y + 0.398 * s], [147.104, y + 0.398 * s], species.Hosta, 1.096, 0.687, 0.764, 0.177);
  }
  border([155.781, 1768.317], [155.708, 1790.846], species.Clipped, 1.089, 1.041, 1.061);
  border([153.963, 1795.571], [153.94, 1812.81], species.Spirea, 1.327, 1.145, 1.366);
  for (const [x, y, h] of [
    [134.27, 1770.12, 4.225],
    [142.491, 1768.147, 3.469],
    [150.046, 1767.747, 3.269],
    [153.981, 1760.36, 3.547],
  ])
    globe(x, y, h);
  for (const y of [1763.624, 1766.805]) bowl(154.951, y, 0.203, 0.358, 0.504, species.Lily);
}
