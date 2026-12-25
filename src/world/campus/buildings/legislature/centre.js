import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { south } from '../../../../simulation/campus/legislature.js';
import { B, quad, pole, rod } from '../../core/geometry.js';
import { emitter, place } from '../design.js';
import { glazing, upperPane } from '../interiors.js';
import { southPorch } from './porch.js';
import {
  stone,
  brown,
  trim,
  shadow,
  cut,
  iron,
  bronze,
  wood,
  copper,
  lead,
  sides,
  elevation,
  panel,
  arch,
  mould,
  room,
  rough,
  bay,
  row,
  oculus,
  shaft,
  cornice,
  gable,
  hip,
} from './stone.js';

function dome(x, y, z, r) {
  // Octagonal drum, convex copper panels, standing seams and a capped vent.
  const p = (i, h, scale) =>
    new V(
      x + r * scale * Math.cos(((i - 0.5) * Math.PI) / 4),
      y + r * scale * Math.sin(((i - 0.5) * Math.PI) / 4),
      z + h * r,
    );
  const profile = [
    [0, 1],
    [0.084, 1.015],
    [0.219, 0.998],
    [0.437, 0.922],
    [0.627, 0.79],
    [0.776, 0.598],
    [0.87, 0.354],
    [0.89, 0.231],
  ];
  for (let i = 0; i < 8; i++) {
    for (let k = 1; k < profile.length; k++) {
      const a = p(i, ...profile[k - 1]),
        b = p(i + 1, ...profile[k - 1]),
        c = p(i + 1, ...profile[k]),
        d = p(i, ...profile[k]);
      quad(a, b, c, d, k === 1 ? lead : copper);
      for (let j = 0; j < 6; j++) {
        const v = j / 6;
        rod(a.add(b.sub(a).scale(v)), d.add(c.sub(d).scale(v)), j === 0 ? 0.043 : 0.021, lead, 4);
      }
    }
    quad(p(i, 0.89, 0.231), p(i + 1, 0.89, 0.231), p(i + 1, 1.092, 0.167), p(i, 1.092, 0.167), lead);
    quad(p(i, 1.092, 0.167), p(i + 1, 1.092, 0.167), p(i + 1, 1.17, 0.096), p(i, 1.17, 0.096), copper);
    quad(p(i, 1.17, 0.096), p(i + 1, 1.17, 0.096), p(i, 1.19, 0), p(i, 1.19, 0), copper);
  }
}

function turret(x, y, front) {
  const r = 3.84,
    z = 34.22,
    e = 40.03;
  const octagon = (base, top, scale, m) => {
    const p = (i, h) =>
      new V(
        x + r * scale * Math.cos(((i - 0.5) * Math.PI) / 4),
        y + r * scale * Math.sin(((i - 0.5) * Math.PI) / 4),
        h,
      );
    for (let i = 0; i < 8; i++) {
      quad(p(i, base), p(i + 1, base), p(i + 1, top), p(i, top), m);
      quad(p(i, top), p(i + 1, top), new V(x, y, top), new V(x, y, top), m);
    }
  };
  octagon(z - 0.25, z + 0.24, 1.041, cut);
  const half = r * Math.sin(Math.PI / 8);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      u = new V(Math.cos(a), Math.sin(a));
    place(new V(x, y).add(u.scale(r * Math.cos(Math.PI / 8))), Z.cross(u), () => {
      panel(-half, half, 0, z + 0.24, 36.85);
      bay(-half, half, 0, 36.85, 39.68, 1.18, 37.01, 39.08);
      for (const s of sides) shaft(s * 0.862, -0.086, 36.92, 39.32, 0.161);
    });
  }
  octagon(36.62, 36.84, 1.025, trim);
  octagon(39.66, 39.98, 1.044, cut);
  octagon(39.98, e + 0.295, 1.064, lead);
  dome(x, y, e + 0.295, 4.02);
  for (const s of sides) {
    const u = x + s * 3.39;
    shaft(u, y + (front ? -3.46 : 3.46), 16.54, 38.56, 0.569, true);
    pole(u, y + (front ? -3.46 : 3.46), 38.51, 38.76, 0.46, trim, 10);
  }
}

function towerFace(side) {
  panel(-3.77, 3.77, 0, -0.12, 2.36, brown);
  rough(-3.77, 3.77, 0, 0.05, 2.26);
  B(-3.78, -0.33, 0.43, 3.78, 0.11, 0.67, trim);
  B(-3.78, -0.24, 1.58, 3.78, 0.08, 1.78, cut);
  rough(-3.77, -2.09, 0, 2.46, 16.16);
  rough(2.09, 3.77, 0, 2.46, 16.16);
  rough(-2.09, 2.09, 0, 13.96, 16.16);
  for (const s of sides) {
    rough(s * 2.753 - 0.41, s * 2.753 + 0.41, 0, 16.66, 24.09);
    rough(s * 2.81 - 0.294, s * 2.81 + 0.294, 0, 24.48, 33.74);
  }
  rough(-2.86, 2.86, 0, 31.05, 33.72);
  B(-3.86, -0.227, 2.16, 3.86, 0.1, 2.49, cut);
  for (const s of sides) {
    const x = s * 1.144;
    elevation(x, 0, 0, () => {
      const l = s < 0 ? -2.626 : -1.144,
        b = s < 0 ? 1.144 : 2.626;
      // Offset outer jambs leave a broader masonry shoulder at each corner.
      panel(l, -0.938, 0, 2.36, 16.6);
      panel(0.938, b, 0, 2.36, 16.6);
      bay(-0.938, 0.938, 0, 2.36, 8.23, 1.244, 2.994, 7.04);
      bay(-0.938, 0.938, 0, 8.23, 16.6, 1.244, 9.66, 13.72, true);
      B(-0.568, -0.075, 7.23, 0.568, 0.04, 9.39, trim);
      mould(0, -0.088, 8.36, 0.31, 0.105, 0.052, true, 12, [cut]);
      for (const t of sides) shaft(t * 0.859, -0.054, 2.65, 13.15, 0.129);
    });
  }
  if (side === 1) for (const x of [-1.68, 0, 1.68]) B(x - 0.44, -0.63, 15.58, x + 0.44, 0.17, 16.48, trim);
  cornice(-3.96, 3.96, 0, 16.52, 0.69);
  row(-2.364, 2.364, 0, 16.6, 24.33, 3, 0.772, 17.96, 22.91, true);
  panel(-3.77, -2.364, 0, 16.6, 24.33);
  panel(2.364, 3.77, 0, 16.6, 24.33);
  cornice(-3.77, 3.77, 0, 24.37, 0.24);
  if (side === -1) {
    oculus(-3.77, 3.77, 0, 24.33, 34.1, 28.02, 2.03, true);
    mould(0, 0, 28.02, 2.34, 0.39, 0.13, true, 32);
  } else {
    bay(-3.77, 3.77, 0, 24.33, 34.1, 3.08, 25.11, 29.94, true, brown, 2);
    mould(0, 0, 28.4, 1.84, 0.63, 0.23);
    B(-3.59, -1.37, 24.36, 3.59, 0.12, 24.91, trim);
    for (const x of [-3.13, 0, 3.13]) B(x - 0.323, -1.27, 24.91, x + 0.323, -0.73, 26.01, stone);
    for (let i = -11; i <= 11; i++) pole(i * 0.254, -1.01, 24.9, 26.04, 0.03, iron, 5);
    cornice(-3.6, 3.6, -0.84, 26.31, 0.53);
  }
  cornice(-3.77, 3.77, 0, 33.91);
}

function tower(x, y, front) {
  const r = 3.77;
  for (let i = 0; i < 4; i++) {
    const a = ((i - 1) * Math.PI) / 2;
    elevation(x + r * Math.cos(a), y + r * Math.sin(a), i, () => {
      if (front && i === 0) {
        towerFace(Math.sign(x));
        return;
      }
      const start = (i === 1 && x > 0) || (i === 3 && x < 0) || (!front && i === 2) ? -0.12 : 30.6;
      if (start < 0) {
        row(-r, r, 0, start, 8.23, 2, 1.42, 2.91, 7.02);
        row(-r, r, 0, 8.23, 16.6, 2, 1.42, 9.61, 13.8, true);
        row(-r, r, 0, 16.6, 24.33, 3, 1, 17.96, 22.91, true);
        cornice(-r, r, 0, 16.52);
        row(-r, r, 0, 24.33, 30.6, 2, 1.17, 25.78, 29.18, true);
        cornice(-r, r, 0, 24.37);
      }
      panel(-r, r, 0, 30.6, 34.1);
      cornice(-r, r, 0, 33.91);
    });
  }
  B(x - r, y - r, 33.95, x + r, y + r, 34.16, trim);
  turret(x, y, front);
}

function chamber() {
  const y = 3.11;
  for (const x of [-6.48, 0, 6.48]) {
    const a = x - 3.24,
      b = x + 3.24,
      w = 2.28,
      z = 18.74;
    panel(a, x - w, y, 10.68, 23.78);
    panel(x + w, b, y, 10.68, 23.78);
    panel(x - w, x + w, y, 10.68, 12.15);
    room(x - w, x + w, y, 12.15, z + w, 4.87, 3);
    panel(x - w, x + w, y + 0.28, 12.15, z, glazing(upperPane));
    arch(x, y, z, w, 23.78, 0.28, stone, glazing(upperPane), 24);
    mould(x, y, z, w, 0.191, 0.41, false, 24, [trim]);
    mould(x, y, z, w + 0.189, 0.715, 0.27, false, 29);
    mould(x, y, z, w + 0.897, 0.085, 0.41, false, 24, [cut]);
    B(x - w, y - 0.17, 18.1, x + w, y + 0.33, 18.76, trim);
    B(x - 0.08, y + 0.104, 12.1, x + 0.08, y + 0.31, 18.13, wood);
    B(x - w, y + 0.086, 15.19, x + w, y + 0.31, 15.36, wood);
    const c = new V(x, y + 0.124, z);
    for (let j = 1; j < 8; j++) {
      const vec = new V(Math.cos((j * Math.PI) / 8), 0, Math.sin((j * Math.PI) / 8));
      rod(c.add(vec.scale(0.92)), c.add(vec.scale(w)), 0.039, bronze, 5);
    }
    mould(x, y + 0.194, z, 0.87, 0.067, 0.103, false, 16, [wood]);
    for (const s of sides) shaft(x + s * 2.648, y - 0.149, 12.02, z, 0.266);
  }
  for (const x of [-3.24, 3.24]) {
    shaft(x, y - 0.211, 11.41, 18.74, 0.27);
    B(x - 0.996, y - 0.585, 18.42, x + 0.996, y + 0.112, 18.76, cut);
  }
  cornice(-10, 10, y, 23.89, 0.225);
  for (let j = -2; j <= 2; j++) {
    const x = j * 3.89;
    if (j !== 0) oculus(x - 1.945, x + 1.945, y, 23.78, 29.81, 25.955, 1.148);
    else {
      panel(-1.945, 1.945, y, 23.78, 29.81);
      mould(0, y, 25.955, 1.359, 0.29, 0.334, true, 32, [cut]);
      mould(0, y, 25.955, 1.163, 0.196, 0.202, true, 24, [trim]);
      const relief = new M(0xbf896e, 0.0212);
      rod(new V(0, y, 25.9), new V(0, y - 0.18, 25.9), 1.14, shadow, 24);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        rod(
          new V(0, y - 0.189, 25.9),
          new V(0.923 * Math.cos(a), y - 0.232, 25.9 + 0.924 * Math.sin(a)),
          0.117,
          relief,
          6,
          0.161,
        );
      }
      B(-0.39, y - 0.376, 25.56, 0.39, y - 0.21, 26.41, cut);
      rod(new V(0, y - 0.338, 25.96), new V(0, y - 0.514, 25.96), 0.419, trim, 8, 0.246);
    }
    if (j < 2) {
      const k = x + 1.94;
      shaft(k, y - 0.092, 24.14, 27.64, 0.154);
      for (const s of sides) {
        for (const t of [24.53, 27.25]) {
          const p = new V(k, y - 0.16, t);
          const q = p.add(new V(s * 0.534, -0.1, t < 25 ? -0.37 : 0.37));
          rod(p, q, 0.121, cut, 6, 0.061);
          rod(q, q.add(new V(s * 0.19, -0.077, t < 25 ? 0.164 : -0.164)), 0.119, trim, 7, 0.174);
        }
      }
    }
  }
  rough(-9.73, 9.73, y, 27.89, 29.38);
  rough(-9.73, 9.73, y, 30.01, 32.46);
  cornice(-10, 10, y, 29.71, 0.535);
  panel(-10, 10, y, 29.81, 33.22);

  cornice(-10, 10, y, 33.06, 0.57);
  for (let j = -22; j <= 22; j++) B(j * 0.43 - 0.11, y - 0.362, 32.42, j * 0.43 + 0.11, y, 32.76, trim);
  // Small corbels below the chamber cornice and a carved cable band.
  for (let j = -30; j <= 30; j++) {
    const p = new V(j * 0.313, y - 0.09, 28.35);
    rod(p, p.add(new V(0.19, -0.097, 0.205)), 0.121, trim, 6, 0.091);
  }
  const t = y - 0.72;
  row(-2.47, 2.47, t, 29.9, 35.33, 3, 1.146, 30.94, 33.67);
  for (const s of sides) {
    B(s * 2.81 - 0.35, t, 29.89, s * 2.81 + 0.35, y + 4, 35.4, stone);
    shaft(s * 3.09, t - 0.06, 30.03, 36.13, 0.209);
  }
  cornice(-3.1, 3.1, t, 34.51);
  gable(0, t, 35.34, 3.22, 38.65, 5.11);
}

export function centre() {
  southPorch(south);
  chamber();
  for (const s of sides) {
    tower(s * 13.49, 3.77, true);
    tower(s * 13.49, 42.3, false);
    elevation(s * 16.77, s > 0 ? 7.54 : 38.53, s > 0 ? 1 : 3, () => {
      row(0, 30.99, 0, -0.13, 8.3, 7, 1.82, 2.76, 6.78, false, stone, 2);
      row(0, 30.99, 0, 8.3, 16.54, 7, 1.82, 9.39, 13.78, true, stone, 2);
      row(0, 30.99, 0, 16.54, 24.37, 7, 1.84, 18.01, 22.92, true, stone, 2);
      row(0, 30.99, 0, 24.37, 33.19, 7, 1.68, 26.19, 29.37);
      for (const h of [2.22, 8.3, 16.54, 24.37, 32.98]) cornice(0, 30.99, 0, h);
    });
    B(s * 9.88 - 0.18, 0, -0.1, s * 9.88 + 0.18, 3.12, 33.2, stone);
    // Return the recessed chamber and the upper corners into the turrets.
    B(s * 16.96 - 0.28, 7.36, 0.05, s * 16.96 + 0.28, 7.54, 33.12, stone);
    B(s * 16.96 - 0.28, 38.53, 0.05, s * 16.96 + 0.28, 38.71, 33.12, stone);
    B(s * 16.96 - 0.28, 46.05, 0.05, s * 16.96 + 0.28, 46.24, 33.12, stone);
    // Narrow raised chimneys flank the rear link to the library.
    shaft(s * 7.55, 48.89, 26.03, 43.71, 1.62, true);
    pole(s * 7.55, 48.89, 43.52, 44.12, 1.7, shadow, 14);
    pole(s * 7.55, 48.89, 44.12, 44.42, 1.82, cut, 14);
    emitter(new V(s * 11.82, -1.6, 2.75), 13, 17, 0xffc187);
    emitter(new V(s * 13.49, -2.83, 12.1), 17.8, 38, 0xffd5a2);
    emitter(new V(s * 5.73, 0.02, 12.9), 13.94, 28, 0xffc487);
  }
  elevation(0, 46.07, 2, () => {
    row(-10, 10, 0, 23.47, 33.15, 5, 2.41, 25.6, 30.48, true, stone, 2);
    cornice(-10, 10, 0, 32.91);
  });
  hip(-16.97, 16.97, 2.72, 46.23, 33.16, 53.84, 14.23, 16.58);
  for (const x of [-2.74, 2.74])
    for (const y of [19.3, 29.65]) {
      rod(new V(x, y, 53.81), new V(x, y, 55.5), 0.24, lead, 7, 0.027);
      pole(x, y, 54.16, 54.31, 0.25, copper, 8);
    }
}
