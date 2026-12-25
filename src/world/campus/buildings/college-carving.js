// South entrance. Scale from the existing tower survey. The arched carving,
// grille, and light/dark stone rhythm follow UC's public entrance photographs
// and the oblique view at 13:09 of clip 171. Patterns are drawn here in 3D.
import { scene, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { collegeLeaf, collegeThreshold } from '../../../simulation/campus/college-entry.js';
import { firstCollege } from '../../../simulation/campus/traffic.js';
import { B, pole, rod, ring, quad, face } from '../core/geometry.js';
import { emitter, Dice } from './design.js';
import { quarryBand, quarryHip, quarryGable, quarryWindow, damp, soft, bone } from './trail-stone.js';
const pale = new M(0xcebb94, 0.0212),
  ochre = new M(0xb69770, 0.0212),
  cream = new M(0xd1bfa4, 0.0212);
const joint = new M(0x5c503f, 0.0212),
  coal = new M(0x352e26, 0.0212),
  blue = new M(0x657077, 0.365);
const black = new M(0x2d2722, 0.375),
  copper = new M(0x977745, 0.628);
const sides = [-1, 1];
const PI = Math.PI;
const at = (a, r, h, y) => new V(Math.cos(a) * r, y, h + Math.sin(a) * r);

function curve(fn, n, r, paint, t = 5) {
  let a = fn(0);
  for (let i = 1; i <= n; i++) {
    const b = fn(i / n);
    rod(a, b, r, paint, t);
    a = b;
  }
}
function carvedArch(h, y, r, n, pitch, form) {
  if (form === 'chevrons') {
    for (let j = 0; j < 3; j++)
      curve(
        (t) => {
          const notch = (Math.round(t * 2 * n) % 2 === 0 ? 0 : 1) * pitch;
          return at(t * PI, r + j * 0.065 + notch, h, y - j * 0.014);
        },
        n * 2,
        0.042,
        j === 1 ? ochre : cream,
        5,
      );
  } else if (form === 'cable') {
    for (let j = 0; j < 3; j++)
      curve(
        (t) => {
          const phi = 2 * PI * (t * n + j / 3);
          return at(t * PI, r + 0.048 * Math.sin(phi), h, y + 0.049 * Math.cos(phi));
        },
        n * 9,
        0.046,
        j === 1 ? ochre : cream,
        5,
      );
  } else
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * PI) / n;
      const point = at(a, r, h, y);
      const u = new V(-Math.sin(a), 0, Math.cos(a)),
        v = new V(Math.cos(a), 0, Math.sin(a));
      if (form === 'flowers') {
        for (let k = 0; k < 4; k++) {
          const dir = [u, v, u.scale(-1), v.scale(-1)][k];
          rod(point, point.add(dir.scale(0.114)).sub(Y.scale(0.029)), 0.043, pale, 5, 0.016);
        }
        rod(point, point.sub(Y.scale(0.076)), 0.042, cream, 6, 0.013);
      } else rod(point, point.sub(Y.scale(0.079)), pitch, i % 3 ? bone : pale, 6, pitch * 0.43);
    }
}

function shaft(x, y, k, base = 0.328, high = 3.335) {
  const h = high - base;
  pole(x, y, base, high, 0.125, k === 0 ? joint : soft, 14);
  for (const [a, b, r] of [
    [0.0, 0.075, 0.206],
    [0.082, 0.16, 0.182],
    [0.179, 0.239, 0.153],
    [h - 0.262, h - 0.201, 0.153],
    [h - 0.19, h - 0.076, 0.18],
  ])
    pole(x, y, base + a, base + b, r, pale, 10);
  B(x - 0.2, y - 0.196, high - 0.08, x + 0.2, y + 0.18, high + 0.032, cream);
  for (let i = 0; i < 8; i++) {
    const a = i * 0.25 * PI;
    rod(
      new V(x + 0.128 * Math.cos(a), y + 0.128 * Math.sin(a), high - 0.236),
      new V(x + 0.219 * Math.cos(a), y + 0.219 * Math.sin(a), high - 0.074),
      0.018,
      ochre,
      4,
      0.048,
    );
  }
  if (k === 0)
    for (let i = 0; i < 4; i++)
      curve(
        (t) => {
          const a = (t * 2 + i * 0.25) * PI * 2;
          return new V(x + Math.cos(a) * 0.118, y + Math.sin(a) * 0.118, base + 0.24 + (h - 0.51) * t);
        },
        42,
        0.049,
        cream,
        5,
      );
  if (k === 1)
    for (let j = 0; j < 12; j++)
      for (let s of sides) {
        const z = base + 0.263 + ((h - 0.61) * j) / 12;
        rod(new V(x - 0.129 * s, y - 0.106, z), new V(x, y - 0.151, z + 0.112), 0.044, bone, 5);
        rod(new V(x - 0.126 * s, y - 0.1, z + 0.071), new V(x, y - 0.139, z + 0.183), 0.032, cream, 4);
      }
  if (k === 2)
    for (let j = 0; j < 6; j++) {
      const angle = (-PI * (j + 0.5)) / 6;
      pole(x + 0.128 * Math.cos(angle), y + 0.128 * Math.sin(angle), base + 0.23, high - 0.24, 0.024, bone, 5);
    }
}

// A pair of outward-visible, inward-swinging oak leaves, each using a single
// rigid transform. Include backs, hinges, threshold gap, fasteners and pull.
function entranceDoors() {
  const y = collegeThreshold - 0.237;
  const stream = new Dice(388092);
  const hinge = collegeLeaf;
  const top = (x) => 2.708 + 0.368 * Math.sqrt(Math.max(0, 1 - (x / hinge) ** 2));
  const saved = scene.joint;
  for (const s of sides) {
    scene.joint = firstCollege + +(s > 0);
    for (let i = 0; i < 11; i++) {
      let u = 0.008 + ((hinge - 0.028) * i) / 11,
        v = 0.004 + ((hinge - 0.028) * (i + 1)) / 11;
      B(s * u, y - 0.054, 0.202, s * v, y + 0.058, top(v), new M(stream.tint(0x9c492b, 0.062), 0.187));
      B(s * (u + 0.013), y - 0.059, 0.215, s * (u + 0.019), y - 0.055, top(v) - 0.011, new M(0xc2693d, 0.159));
    }
    for (const z of [0.59, 1.387, 2.304]) {
      B(0.104 * s, y - 0.084, z - 0.038, (hinge - 0.013) * s, y - 0.052, z + 0.038, black);
      B(0.04 * s, y + 0.062, z - 0.047, 1.299 * s, y + 0.085, z + 0.047, new M(0x5e3222, 0.195));
      pole(s * hinge, y + 0.056, z - 0.095, z + 0.11, 0.048, black, 8);
      for (let x = 0.15; x < 1.25; x += 0.143)
        rod(new V(x * s, y - 0.079, z), new V(x * s, y - 0.107, z), 0.017, copper, 7, 0.012);
      for (const edge of sides) {
        for (const [x, r, spin] of z === 1.387
          ? [
              [1.017, 0.201, 1],
              [0.248, 0.086, -1],
            ]
          : [
              [0.922, 0.225, 1],
              [0.483, 0.165, -1],
            ]) {
          curve(
            (t) => {
              const a = t * PI * 2.33,
                v = r * (1 - 0.866 * t);
              return new V(s * (x + v * spin * Math.sin(a)), y - 0.089, z + edge * (r - v * Math.cos(a)));
            },
            26,
            0.021,
            black,
          );
        }
      }
    }
    for (let d of sides) {
      B(0.086 * s, y + 0.068 * d, 1.005, 0.19 * s, y + 0.089 * d, 1.335, black);
      const u = 0.134 * s;
      curve((t) => new V(u, y + d * (0.079 + 0.084 * Math.sin(PI * t)), 1.067 + t * 0.214), 10, 0.021, copper);
      const at = new V(u, y + 0.094 * d, 1.282);
      rod(at, at.add(Y.scale(d * 0.017)), 0.027, copper, 8);
    }
  }
  scene.joint = saved;
  for (let i = 0; i < 36; i++) {
    const a = -hinge + (hinge * i) / 18,
      b = a + hinge / 18;
    quad(
      new V(a, y - 0.032, top(a) + 0.003),
      new V(b, y - 0.032, top(b) + 0.003),
      new V(b, y - 0.032, 3.522),
      new V(a, y - 0.032, 3.522),
      joint,
    );
    // A solid curved soffit, including the interior reveal. One front
    // face left the sky visible from the hall as the doors moved.
    const h = (x) => top(x) - 0.012;
    quad(
      new V(b, y + 0.121, h(b)),
      new V(a, y + 0.121, h(a)),
      new V(a, y + 0.121, 3.526),
      new V(b, y + 0.121, 3.526),
      joint,
    );
    quad(
      new V(a, y + 0.121, h(a)),
      new V(b, y + 0.121, h(b)),
      new V(b, y - 0.032, h(b)),
      new V(a, y - 0.032, h(a)),
      joint,
    );
    quad(
      new V(b, y + 0.121, 3.524),
      new V(a, y + 0.121, 3.524),
      new V(a, y - 0.032, 3.524),
      new V(b, y - 0.032, 3.524),
      soft,
    );
  }
  curve((t) => new V(hinge * (t * 2 - 1), y - 0.092, top(hinge * (t * 2 - 1)) + 0.04), 42, 0.065, pale, 9);
  curve((t) => new V(hinge * (t * 2 - 1), y + 0.127, top(hinge * (t * 2 - 1)) + 0.008), 42, 0.093, joint, 8);
  for (const s of sides) B(s * (hinge - 0.015), y + 0.092, 0.172, s * 1.382, y + 0.168, 3.501, joint);
  B(-1.378, y - 0.234, 0.164, 1.377, y + 0.145, 0.193, blue);
}

export function collegiateEntry() {
  entranceDoors();
  for (let s of sides) {
    const mirror = (a, b, y, d, base, h, material) => B(s * a, y, base, s * b, d, h, material);
    mirror(1.373, 2.734, -1.469, 0.861, 0.144, 3.484, soft);
    mirror(1.34, 1.482, -1.613, -1.35, 0.177, 2.862, new M(0x542b1a, 0.205));
    // Flanking buttresses with carved blind niches, lead caps and plaques.
    const x = 3.639 * s;
    B(x - 0.58, -2.94, 0.174, x + 0.58, -2.365, 7.008, bone);
    B(x - 0.64, -3.048, 0.176, x + 0.642, -2.571, 0.772, soft);
    B(x - 0.671, -3.111, 0.74, x + 0.667, -2.673, 0.864, pale);
    B(x - 0.391, -2.992, 1.366, x + 0.391, -2.946, 2.548, new M(0x7b4634, 0.383));
    for (let j = 0; j < 10; j++) {
      const span = j === 0 ? 0.275 : j === 9 ? 0.137 : 0.284 + (j % 3) * 0.023;
      B(x - span, -3.005, 2.388 - j * 0.09, x + span, -2.992, 2.4 - j * 0.09, copper);
    }
    for (let u of sides)
      for (let z of [1.423, 2.494])
        rod(new V(x + u * 0.347, -2.986, z), new V(x + u * 0.347, -3.022, z), 0.024, copper, 8);
    B(x - 0.698, -3.059, 3.319, x + 0.698, -2.279, 3.51, joint);
    B(x - 0.684, -3.094, 3.515, x + 0.684, -2.338, 3.609, pale);
    for (let side of sides) pole(x + side * 0.343, -2.989, 4.32, 5.48, 0.081, pale, 8);
    B(x - 0.4, -3.048, 4.196, x + 0.4, -2.92, 4.325, pale);
    quarryBand(x, -3.115, 5.48, 0.33, 0.432, 0.126, 0.199, pale);
    for (let j = -2; j <= 2; j++) B(x + j * 0.23 - 0.075, -3.076, 6.431, x + j * 0.23 + 0.075, -2.768, 6.933, soft);
    B(x - 0.683, -3.082, 6.854, x + 0.683, -2.351, 6.979, pale);
    quarryHip(x, -2.33, 1.536, 1.707, 6.981, 7.492, 0.764);
    for (let k = 0; k < 4; k++) shaft(s * (1.603 + k * 0.368), -1.676 - k * 0.343, k);
    for (let k = 0; k < 4; k++) mirror(1.441 + k * 0.365, 1.8 + k * 0.365, -1.688 - k * 0.33, -1.24, 0.182, 0.41, bone);
  }
  // The wall above the two leaves has a different arch radius from its
  // archivolts. Back every ring so missed sun rays cannot reach the lobby.
  B(-2.714, -1.42, 3.382, 2.714, -0.97, 6.688, soft);
  for (let i = 0; i < 6; i++) {
    const y = -1.72 - i * 0.231;
    quarryBand(0, y, 3.411, 1.271 + i * 0.285, 1.296 + i * 0.285, 0.289, 0.342, i % 2 ? bone : pale, false, 39);
  }
  carvedArch(3.411, -2.913, 2.826, 64, 0.07, 'flowers');
  carvedArch(3.411, -2.715, 2.462, 43, 0.094, 'chevrons');
  carvedArch(3.411, -2.485, 2.234, 34, 0.052, 'cable');
  carvedArch(3.411, -2.26, 1.977, 41, 0.075, 'dots');
  carvedArch(3.411, -2.01, 1.696, 39, 0.068, 'dots');
  quarryBand(0, -1.546, 3.372, 0, 0, 1.342, 0.135, pale, false, 32);
  for (const [center, z, r] of [
    [0, 3.76, 0.504],
    [-0.761, 3.542, 0.342],
    [0.761, 3.542, 0.342],
  ]) {
    ring(new V(center, -1.621, z), X, Z, r, 0.043, cream, 20);
    for (let j = 0; j < 7; j++) {
      const a = (j * 2 * PI) / 7;
      ring(
        new V(center + 0.62 * r * Math.cos(a), -1.642, z + 0.62 * r * Math.sin(a)),
        X,
        Z,
        0.272 * r,
        0.025,
        ochre,
        8,
      );
    }
  }
  // A field of raised lozenges in the triangular sandstone tympanum.
  for (let j = 0; j < 20; j++) {
    let z = 5.126 + j * 0.27;
    for (let i = -12; i <= 12; i++) {
      let x = i * 0.366 + (j % 2) * 0.183;
      if (Math.hypot(x, z - 3.372) < 3.314 || z + Math.abs(x) * 0.93 > 10.494) continue;
      const p = new V(x, -2.476, z),
        c = p.sub(Y.scale(0.057));
      const pts = [p.add(X.scale(0.17)), p.add(Z.scale(0.234)), p.sub(X.scale(0.17)), p.sub(Z.scale(0.234))];
      for (let k = 0; k < 4; k++) quad(pts[k], pts[(k + 1) % 4], c, c, (i + j + k) % 4 ? pale : ochre);
    }
  }
  for (let s of sides) rod(new V(s * 4.293, -2.548, 6.861), new V(0, -2.548, 10.951), 0.097, blue, 6);
}

export function southBelfry() {
  B(-3.516, -4.883, 9.271, 3.516, -4.644, 14.12, joint);
  for (let s of sides) quarryWindow(s * 0.961, -4.937, 9.78, 11.874, 0.75, 0.828, 0.159);
  for (let i = 0; i < 3; i++) shaft((i - 1) * 0.176, -5.316, i, 9.682, 11.831);
  for (let i = 0; i < 2; i++)
    quarryBand(0, -5.316 - i * 0.145, 11.964, 2.08 + i * 0.207, 1.896 + i * 0.207, 0.21, 0.251, pale);
  carvedArch(11.964, -5.491, 2.248, 46, 0.077, 'dots');
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 3; j++) {
      const x = 0.393 * i + (j % 2) * 0.196,
        z = 13.057 + j * 0.243;
      if (x * x + (z - 12) ** 2 > 3.176) continue;
      ring(new V(x, -5.117, z), X, Z, 0.148, 0.038, bone, 8);
    }
  for (let s of sides) shaft(s * 2.211, -5.167, 2, 9.72, 11.918);
  B(-2.589, -5.374, 9.525, 2.589, -4.9, 9.703, bone);
}
