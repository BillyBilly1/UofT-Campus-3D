// Roof of Convocation Hall. City 2024 ortho, ERA 2025 p. 102 and the two
// Iwanyshyn photographs of the oculus lift. Radii are relative to the
// surveyed drum centre. Heights of the curved copper and curb are fitted.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { place } from './design.js';
import { glazing, upperPane } from './interiors.js';
import { polar } from './botany.js';
import { housesTone } from './house-joinery.js';

const iron = new M(0x363a40, 0.315);
const galvanized = new M(0x979994, 0.39);
const charcoal = new M(0x3c3835, 0.225);
const oxide = new M(0x4c7168, 0.295);
const pale = new M(0xb4c5b8, 0.204);
const glass = glazing(upperPane);
const roof = new M(0x686560, 0.0214);
const tau = 2 * Math.PI;
const sectors = 144;
const step = tau / sectors;
const eave = 16.294;
const curb = 5.486;
const spring = 21.78;
const crown = 26.534;
const run = eave - curb;

// Use a circular segment between the rolled eave and the upper curb.
// The drop never becomes vertical. Both ends share the same curve centre.
const centre = (eave ** 2 - curb ** 2 + spring ** 2 - crown ** 2) / (2 * (spring - crown));
const radius2 = eave ** 2 + (spring - centre) ** 2;
const height = (r) => centre + Math.sqrt(radius2 - r * r);
const at = (a, r, z) => polar(a).scale(r).add(Z.scale(z));

// Open sweeps for the turned sheet edge. The two neighbouring panels
// share a rib with two sloping faces instead of stacked closed cylinders.
function copper() {
  const profile = [
    [16.05, 19.49, iron],
    [16.05, 20.376, charcoal],
    [16.184, 20.394, oxide],
    [16.148, 20.617, oxide],
    [15.976, 20.763, oxide],
    [15.91, 21.037, oxide],
    [15.91, 21.495, iron],
    [16.31, 21.59, iron],
    [16.348, 21.672, charcoal],
    [16.34, 21.762, oxide],
    [eave, spring],
  ];
  const bands = [0, 0.107, 0.217, 0.326, 0.431, 0.535, 0.635, 0.738, 0.836, 0.917, 1].map((u) => eave - u * run);
  for (let i = 0; i < sectors; ++i) {
    const a = i * step,
      b = (i + 1) * step;
    const streak = 0.021 * Math.sin(17 * a) + 0.014 * Math.cos(53 * a) + 0.018 * Math.cos(4 * a);
    for (let j = 0; j < profile.length - 1; j++) {
      const [r, z, m] = profile[j],
        [s, h] = profile[j + 1];
      const paint = m === oxide ? new M(housesTone(0x648b7e, 1 + streak * 2.5 + 0.056 * (j - 4)), 0.264) : m;
      quad(at(a, r, z), at(b, r, z), at(b, s, h), at(a, s, h), paint);
      if (j < 2 || j > 5) continue;
      const p = at(a, r + 0.023, z),
        q = at(a, s + 0.023, h);
      for (const side of [-1, 1]) {
        const angle = a + side * 0.0016;
        const f = [at(angle, r - 0.006, z), p, q, at(angle, s - 0.006, h)];
        quad(...(side < 0 ? f : f.reverse()), oxide);
      }
    }
    // Recently patched strips above the rear service roof. The apron
    // narrows towards the oculus, like the sheets to either side.
    const patch = i >= 80 && i < 82;
    const paint = (colour, gain) => new M(housesTone(colour, 1 + gain + streak), 0.26);
    const seam = patch ? pale : paint(0x547b70, 0);
    for (let j = 0; j < bands.length - 1; j++) {
      const r = bands[j],
        s = bands[j + 1];
      const p = (t, rr, dz = 0) => at(t, rr, height(rr) + dz);
      const weather = 0.016 * Math.cos(i * 3.43 + j * 0.99) - 0.033 * Math.exp(-j);
      const colour = patch ? (j < 6 ? 0xafc9bd : 0x99bcaf) : 0x7fa598;
      quad(p(a, r), p(b, r), p(b, s), p(a, s), paint(colour, weather));
      const h = 0.04;
      // Taper the seam width near the oculus where the spacing is tight.
      const dw = 0.002;
      quad(p(a - dw, r, -0.005), p(a, r, h), p(a, s, h), p(a - dw, s, -0.005), seam);
      quad(p(a, r, h), p(a + dw, r, -0.005), p(a + dw, s, -0.005), p(a, s, h), paint(colour, 0.04));
      if ((j + (i % 2)) % 3 === 2)
        quad(p(a, r, 0.014), p(b, r, 0.014), p(b, r - 0.03, 0.003), p(a, r - 0.03, 0.003), seam);
    }
    // Staggered arrays seen above the public entrances, not a continuous
    // fence. Each small snow cleat rests on the slope of its panel.
    if (i < 72 || i >= 108) {
      const k = i % 18;
      if (k < 6 || k >= 12) continue;
      for (let j = 0; j < 3; ++j) {
        const r = eave - 0.72 - j * 0.425 - (k % 2) * 0.194;
        const q = at(a + 0.5 * step, r, height(r));
        pole(q.x, q.y, q.z - 0.078, q.z + 0.128, 0.039, oxide, 5);
        rod(q.add(Z.scale(0.05)), q.add(Z.scale(0.147)), 0.04, charcoal, 5, 0.083);
      }
    }
  }
  for (const r of [9.45, 13.16, 15.322]) {
    const a = 81 * step;
    place(at(a, r, height(r)), polar(a + Math.PI / 2), () => {
      const w = r * step - 0.052;
      B(-w, -0.18, -0.159, w, 0.222, 0.236, iron);
      B(-w - 0.047, -0.222, 0.231, w + 0.047, 0.274, 0.298, galvanized);
      B(-w, -0.169, 0.295, w, 0.176, 0.305, charcoal);
    });
  }
}

// The 2020 roof lift reveals the octagonal bearing frame under the glass.
// Eight broad rafters with exposed shoes are visible in the 2024 ortho.
function oculus() {
  const reveal = new M(0x283238, 0.258);
  const lightWell = new M(0x526672, 0.236);
  pole(0, 0, crown - 1.189, crown - 1.066, curb, lightWell, 48);
  const side = Math.PI / 4;
  const rim = (i, r, dz) => at((i + 0.5) * side, r, crown + dz);
  for (let i = 0; i < 72; i++) {
    const a = i * step * 2,
      b = (i + 1) * step * 2;
    for (const [r, z, s, h, m] of [
      [5.62, -0.147, 5.62, 0.169, iron],
      [5.62, 0.169, 4.949, 0.169, charcoal],
      [4.949, 0.169, 4.949, -1.103, reveal],
      [5.637, 0.017, 5.637, 0.078, galvanized],
    ])
      quad(at(a, r, crown + z), at(b, r, crown + z), at(b, s, crown + h), at(a, s, crown + h), m);
  }
  const apex = Z.scale(crown + 1.949);
  for (let i = 0; i < 8; ++i) {
    const a = rim(i, 5.49, 0.217),
      b = rim(i + 1, 5.49, 0.217);
    const p = (t, f) =>
      a
        .add(b.sub(a).scale(t))
        .scale(1 - f)
        .add(apex.scale(f));
    for (let k = 0; k < 6; ++k) {
      const u = k / 6,
        v = (k + 1) / 6;
      quad(p(u, 0), p(v, 0), p(v, 0.934), p(u, 0.934), glass);
    }
    quad(rim(i, 5.53, -0.01), rim(i + 1, 5.53, -0.01), b, a, iron);
    quad(rim(i, 5.32, -0.085), rim(i, 5.32, 0.201), rim(i + 1, 5.32, 0.201), rim(i + 1, 5.32, -0.085), reveal);
    rod(a, b, 0.085, iron, 6);
    for (let k = 0; k < 6; ++k) rod(p(k / 6, 0), p(k / 6, 0.945), k ? 0.029 : 0.078, k ? iron : galvanized, 5);
    for (const f of [0.11, 0.652]) rod(p(0, f), p(1, f), 0.031, iron, 5);
    const down = Z.scale(0.338);
    rod(a.sub(down), apex.sub(down), 0.113, pale, 6);
    rod(a.sub(down), p(1, 0.64).sub(down), 0.051, galvanized, 6);
    rod(p(0, 0.64).sub(down), p(1, 0.64).sub(down), 0.063, galvanized, 5);
    const angle = side * (i + 0.5);
    place(at(angle, 5.541, crown), polar(angle + Math.PI / 2), () => {
      B(-0.273, -0.451, -0.177, 0.273, 0.193, 0.168, iron);
      for (const x of [-0.218, 0.218]) {
        B(x - 0.042, -0.389, 0.147, x + 0.042, 0.17, 0.301, charcoal);
        pole(x, -0.316, 0.283, 0.326, 0.037, galvanized, 6);
      }
    });
  }
  pole(0, 0, crown + 1.71, crown + 1.937, 0.464, iron, 16);
  rod(Z.scale(crown + 1.932), Z.scale(crown + 2.047), 0.47, galvanized, 16, 0.21);
  pole(0, 0, crown + 2.044, crown + 2.193, 0.139, charcoal, 12);
}

// Translucent raised lights above each apse and either side of each wing.
function lantern(x, y, z, angle, w, l, h, count) {
  place(new V(x, y, z), polar(angle), () => {
    const backing = new M(0xb5bdbb, 0.21);
    B(-w - 0.087, -l - 0.088, -0.06, w + 0.087, l + 0.088, 0.087, iron);
    B(-w, -l, 0.074, w, l, 0.268, galvanized);
    const node = (j, t, d = 0) => new V(j, l * t, 0.273 + h * (1 - t * t) + d);
    for (let i = 0; i < 6; i++) {
      const t = i / 3 - 1,
        v = t + 1 / 3;
      for (const [dz, m] of [
        [0, glass],
        [-0.117, backing],
      ])
        quad(node(-w, t, dz), node(w, t, dz), node(w, v, dz), node(-w, v, dz), m);
      for (let j = 0; j <= count; ++j) {
        const x = w * ((2 * j) / count - 1);
        rod(node(x, t), node(x, v), 0.024, pale, 4);
      }
      for (const s of [-1, 1]) {
        const a = node(s * w, t),
          b = node(s * w, v);
        const span = [new V(a.x, a.y, 0.255), new V(b.x, b.y, 0.255), b, a];
        quad(...(s === 1 ? span : span.reverse()), galvanized);
      }
    }
  });
}

export function hallRoof() {
  copper();
  oculus();
  for (let j = -1; j <= 1; ++j) {
    const angle = (j * Math.PI) / 2;
    place(new V(), polar(angle), () => {
      // Local +X faces east. The extended roof meets the parapet along
      // three edges. Narrow seams stop before hitting the dome skirting.
      B(17.84, -6.03, 19.217, 25.282, 6.03, 19.417, roof);
      for (const s of [-1, 1]) {
        B(19.37, s * 6.164 - 0.129, 19.196, 25.53, s * 6.164 + 0.129, 19.638, galvanized);
        B(19.372, s * 6.164 - 0.149, 19.637, 25.532, s * 6.164 + 0.149, 19.697, pale);
        const a = s * 0.393;
        lantern(18.27 * Math.cos(a), 18.27 * Math.sin(a), 19.51, a + Math.PI / 2, 1.192, 0.668, 0.231, 2);
      }
      B(25.258, -6.024, 19.208, 25.499, 6.024, 19.657, pale);
      for (let i = -6; i <= 6; i++) {
        const y = i * 0.923;
        B(19.22, y, 19.417, 25.28, y + 0.015, 19.436, charcoal);
      }
      lantern(22.464, 0, 19.418, Math.PI / 2, 2.178, 1.207, 0.408, 4);
      for (const y of [-3.276, 3.514]) {
        pole(20.934, y, 19.407, 19.53, 0.113, charcoal, 8);
        pole(20.934, y, 19.526, 19.742, 0.058, galvanized, 8);
      }
    });
  }
}
