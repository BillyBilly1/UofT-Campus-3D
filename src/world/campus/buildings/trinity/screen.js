// Inner doorway visible through Strachan Hall's gate from Hoskin. Compare
// The Beauty Above Us, Trinity Magazine, figs 1–4. The panelling, depth
// and gauge of the divided lights are reconstructed from the visible bays.
import { block, scene } from '../../../../engine/geometry/context.js';
import { firstQuad } from '../../../../simulation/campus/traffic.js';
import { quadPivot, quadLeaf as w, base } from '../../../../simulation/campus/trinity.js';
import { glazing } from '../interiors.js';
import {
  B,
  M,
  X,
  Z,
  v,
  quad,
  face,
  rod,
  pole,
  chain,
  place,
  arch,
  cut,
  sides,
  oak,
  iron,
  bronze,
} from './stone.js';
import { zodiac, corbel } from './relief.js';

const walnut = new M(0x40251c, 0.0218),
  raised = new M(0x734635, 0.0218),
  brass = new M(0xbf8941, 0.417),
  key = cut(0x736960),
  bond = cut(0x958878),
  hollow = cut(0x554e43),
  spring = 2.749,
  rise = 0.744,
  point = 0.081,
  glass = glazing(-7.47);

function leaves() {
  const saved = scene.joint;
  const sill = base + 0.022;
  for (const s of sides) {
    scene.joint = firstQuad + Number(s > 0);
    // The lock stile and the hanging stile have different widths. Every
    // light, glazing bar, hinge knuckle and pull swings with its own leaf.
    const oakRail = (u, z, end, top, m = oak, d = 0.042) => B(u * s, -d, z, end * s, d, top, m);
    oakRail(0.005, sill, 0.129, spring - 0.011, raised);
    oakRail(w - 0.144, sill, w - 0.008, spring - 0.011, raised);
    for (const [z, h] of [
      [sill, sill + 0.193],
      [0.961, 1.131],
      [spring - 0.218, spring - 0.011],
    ])
      oakRail(0.129, z, w - 0.144, h);
    for (let k = 0; k < 2; k++) {
      const a = 0.129 + (k * (w - 0.273)) / 2,
        b = a + (w - 0.273) / 2;
      oakRail(a, 0.385, b, 0.969, walnut, 0.028);
      oakRail(a + 0.042, 0.431, b - 0.042, 0.922, oak, 0.036);
      oakRail(a - 0.027, 0.379, a + 0.024, 0.976, raised, 0.053);
      for (const t of sides) {
        const rim = (x, z) => v(s * x, t * 0.036, z);
        chain(
          [
            rim(a + 0.039, 0.931),
            rim(b - 0.04, 0.931),
            rim(b - 0.04, 0.423),
            rim(a + 0.039, 0.423),
            rim(a + 0.039, 0.931),
          ],
          0.012,
          raised,
          5,
        );
      }
    }
    const a = 0.126,
      b = w - 0.141,
      z = 1.127,
      h = spring - 0.214;
    face(v(s > 0 ? a : -b, 0.002, z), X.scale(b - a), Z.scale(h - z), glass);
    for (let k = 0; k <= 3; k++) {
      const u = a + ((b - a) * k) / 3;
      oakRail(u - 0.015, z, u + 0.015, h, walnut, 0.028);
      oakRail(u - 0.009, z, u + 0.009, h, raised, 0.034);
    }
    for (let k = 0; k <= 5; k++) {
      const f = z + (k * (h - z)) / 5;
      oakRail(a, f - 0.016, b, f + 0.016, walnut, 0.024);
      oakRail(a, f - 0.01, b, f + 0.01, raised, 0.029);
    }
    for (const t of sides) {
      B(s * 0.044, 0.041 * t, 1.027, s * 0.101, 0.051 * t, 1.495, bronze);
      B(s * 0.016, t * 0.042, 0.217, s * (w - 0.018), t * 0.046, 0.312, bronze);
      for (const f of [1.103, 1.412]) {
        rod(v(s * 0.073, t * 0.05, f), v(s * 0.073, t * 0.097, f), 0.023, brass, 9, 0.015);
        rod(v(s * 0.073, t * 0.059, f), v(s * 0.073, t * 0.063, f), 0.032, brass, 9);
      }
      pole(s * 0.073, t * 0.097, 1.087, 1.431, 0.016, brass, 10);
    }
    for (const f of [0.473, 1.394, 2.535]) {
      oakRail(w - 0.101, f - 0.074, w - 0.011, f + 0.074, iron, 0.05);
      pole(w * s, 0, f - 0.096, f + 0.096, 0.023, bronze, 8);
      for (const z of [f - 0.07, f, f + 0.07]) pole(w * s, 0, z - 0.01, z + 0.011, 0.025, brass, 8);
    }
  }
  scene.joint = saved;
}

function transom() {
  B(-1.087, -0.061, spring - 0.006, 1.087, 0.063, spring + 0.083, raised);
  B(-1.094, -0.078, spring + 0.059, 1.094, 0.079, spring + 0.097, walnut);
  const top = (x) => spring + rise * Math.sqrt(Math.max(0, 1 - (x * x) / (w * w))) * (1 - point * Math.abs(x / w));
  for (let i = 0; i < 32; i++) {
    const p = (j, up) => {
      const x = w * Math.sin((j / 32 - 0.5) * Math.PI);
      return v(x, 0.007, up ? top(x) : spring + 0.004);
    };
    quad(p(i), p(i + 1), p(i + 1, true), p(i, true), glass);
  }
  arch(0, -0.067, spring, w - 0.067, rise - 0.067, 0.127, 0.143, oak, 32, point);
  arch(0, -0.078, spring, w - 0.073, rise - 0.073, 0.023, 0.163, raised, 32, point);
  for (let j = -3; j < 4; j++) {
    const x = j * 0.247;
    B(x - 0.015, -0.021, spring + 0.079, x + 0.015, 0.031, top(x) - 0.039, oak);
  }
}

function reveal() {
  // Sag at each vault rib. Fit spandrels to that soffit so the top never
  // projects through the floor above, and the fanlight stays fully clear.
  const at = (x, y) => {
    const u = Math.abs(x / 1.927);
    return v(x, y, 3.306 + 1.394 * Math.sqrt(1 - u * u) * (1 - 0.285 * u));
  };
  const radius = 1.085,
    height = rise + radius - w;
  for (let i = 0; i < 32; i++) {
    const p = (j, y) => {
      const a = (j / 32 - 0.5) * Math.PI;
      return v(radius * Math.sin(a), y, spring + height * Math.cos(a) * (1 - point * Math.abs(Math.sin(a))));
    };
    const a = p(i, -0.112),
      b = p(i + 1, -0.112),
      c = p(i, 0.192),
      d = p(i + 1, 0.192);
    quad(a, b, at(b.x, b.y), at(a.x, a.y), key);
    quad(d, c, at(c.x, c.y), at(d.x, d.y), key);
    quad(a, c, d, b, hollow);
  }
  for (const s of sides) {
    B(1.068 * s, -0.087, base, s * 1.121, 0.084, spring, walnut);
    // The fixed stop is on the hall side of the pivot. It closes the
    // daylight slot without fouling the pivot-side sweep of either door.
    B(0.993 * s, -0.084, base, 1.096 * s, -0.044, spring, walnut);
    B(1.004 * s, -0.098, base, 1.079 * s, -0.082, spring, oak);
    B(1.072 * s, -0.108, base, s * 1.096, 0.103, spring, raised);
    for (let i = 0; i < 12; i++) {
      const u = s * (radius + (i * (1.914 - radius)) / 12),
        w = u + (s * (1.914 - radius)) / 12;
      const a = Math.min(u, w),
        b = Math.max(u, w);
      for (const t of sides) {
        const y = t < 0 ? -0.112 : 0.192;
        const left = t < 0 ? a : b,
          right = t < 0 ? b : a;
        quad(v(left, y, base - 0.012), v(right, y, base - 0.012), at(right, y), at(left, y), key);
      }
    }
    B(1.085 * s, -0.112, base, 1.113 * s, 0.192, spring, hollow);
    B(1.084 * s, -0.267, base, 1.694 * s, 0.268, 0.359, hollow);
    for (let i = 0; i < 9; i++) {
      const z = 0.366 + i * 0.264;
      B(s * 1.178, -0.159, z, s * 1.577, 0.226, z + 0.257, i % 4 === 1 ? key : bond);
    }
    block(quadPivot.x + 0.993 * s, quadPivot.y - 0.289, quadPivot.x + 1.91 * s, quadPivot.y + 0.236);
    block(quadPivot.x + 1.224 * s, quadPivot.y + 0.231, quadPivot.x + 1.92 * s, 291.576);
  }
  // Recessed order for the zodiac between the two rolls. The two
  // returned orders pick up the same radius on the garden side.
  for (const [r, t, y, d, m] of [
    [1.084, 0.074, -0.162, 0.381, key],
    [1.148, 0.064, -0.221, 0.464, bond],
    [1.206, 0.281, -0.157, 0.373, hollow],
    [1.479, 0.044, -0.23, 0.475, bond],
    [1.516, 0.095, -0.196, 0.441, key],
    [1.601, 0.036, -0.163, 0.392, bond],
  ]) {
    arch(0, y, spring, r, rise + r - w, t, d, m, 32, point);
    for (const s of sides) B(s * r, y, 0.345, s * (r + t), y + d, spring, m);
  }
  for (const s of sides) {
    for (const r of [1.154, 1.208, 1.511]) pole(r * s, -0.221, 0.348, spring, 0.018, bond, 7);
    // Four carved stops under the vault. The academic attributes are
    // small stone motifs on the brackets. They carry no dynamic rig.
    corbel(s * 1.632, -0.467, 3.372, s < 0 ? 0 : 1);
    corbel(s * 1.632, -3.566, 3.372, s < 0 ? 3 : 2);
    for (let i = 0; i < 6; i++) {
      const angle = i <= 1 ? 0 : ((i - 1.4) * Math.PI) / 8;
      const u = Math.cos(angle),
        h = Math.sin(angle);
      const x = s * 1.345 * u,
        z = i === 0 ? 1.972 : i === 1 ? 2.481 : spring + (rise + 1.345 - w) * h * (1 - point * u);
      const tilt = Math.atan2(-s * 1.345 * h, (rise + 1.345 - w) * (u * (1 - point * u) + point * h * h));
      zodiac(x, -0.152, z, tilt, s === -1 ? i : 11 - i);
    }
  }
}
export function quadScreen() {
  place(quadPivot, X, () => {
    reveal();
    transom();
    leaves();
  });
}
