// St John Henry Newman Chapel, formerly St Thomas Aquinas. The south
// chancel is glazed. The entrance with steps is on the narrow east path.
import { rubble, rake, capPier, moulding, cusped, crown, doorRelief, gutter } from './newman-stone.js';
import { openPot, flashing } from '../flues.js';
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { chapelFlight } from '../../../../simulation/campus/robarts-george.js';
import { B, face, quad, rod, ring } from '../../core/geometry.js';
import { emitter } from '../design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { light, arch, pane, room, surround, panel, stroke, sides, steps, hedge } from '../circle-west-masonry.js';
import {
  lead,
  shadow,
  iron,
  walnut,
  lamp,
  west,
  east,
  north,
  south,
  gable,
  triangle,
  apron,
} from './george-craft.js';

const schist = new M(0x716e66, 0.0216);
const facing = new M(0x857e74, 0.0216);
const tracery = new M(0xc8bda7, 0.0212);
const band = new M(0xb5aa97, 0.0212);
const grey = new M(0x73777d, 0.265);
const pewter = new M(0x959899, 0.326);

function finial(x, y, z, scale) {
  const p = (u, v) => new V(x + scale * u, y, z + scale * v);
  const bar = (a, b, c, d, r) => rod(p(a, b), p(c, d), r * scale, tracery, 8);
  bar(0, -0.142, 0, 1.084, 0.074);
  bar(-0.406, 0.726, 0.406, 0.726, 0.063);
  for (const s of sides) bar(s * 0.366, 0.621, s * 0.366, 0.841, 0.054);
  bar(-0.119, 1.022, 0.119, 1.022, 0.061);
  bar(-0.252, 0.025, 0.252, 0.025, 0.14);
  bar(-0.173, 0.186, 0.173, 0.186, 0.115);
}

// A pair of crossing lead strips is clipped to each individual light.
// Keep the large quatrefoil and the stone forks separate from the cames.
function diamonds(x, radius, bottom, h, d) {
  const step = radius > 0.4 ? 0.248 : 0.195;
  for (const s of sides) {
    for (let k = -3; k < (h - bottom) / (2 * step) + 4; k++) {
      const mid = bottom + k * 2 * step;
      const l = Math.max(-radius, (bottom - mid) / 2);
      const r = Math.min(radius, (h - mid) / 2);
      if (l < r) stroke(x + s * l, d, mid + 2 * l, x + s * r, mid + 2 * r, 0.016, pewter);
    }
  }
}

function lancet(f, cols, seed, principal = false) {
  const { x, r, z, low, rise } = f;
  const width = principal ? 0.181 : r > 0.5 ? 0.118 : 0.093;
  surround(f, width, tracery, 0, 0.312);
  moulding(f, width, principal);
  pane(f, 0.289, new M(0x7b8b91, -7));
  room(f, seed, 0.303, principal ? 3.214 : 1.773, 'chapel');
  const pitch = (r * 2) / cols;
  const bottomFork = z - Math.min(0.505, pitch * 0.458);
  for (let i = 0; i < cols; i++) {
    const u = x - r + (i + 0.5) * pitch;
    if (i > 0) B(u - pitch / 2 - 0.056, -0.046, low - 0.027, u - pitch / 2 + 0.056, 0.297, bottomFork, tracery);
    if (cols > 1) {
      cusped(u, bottomFork + pitch * 0.512, pitch * 0.414, -0.077);
      for (const s of sides) {
        const x = u + s * pitch * 0.421;
        B(x - 0.011, 0.161, low, x + 0.011, 0.223, bottomFork, lead);
        rod(new V(x, 0.113, low), new V(x, 0.113, bottomFork), 0.022, band, 5);
      }
      arch(u, -0.02, bottomFork, pitch * 0.449, pitch * 0.6, 0.061, 0.273, tracery, true, 12);
      for (const s of sides)
        stroke(
          u + s * pitch * 0.24,
          0.039,
          bottomFork + pitch * 0.427,
          u + s * pitch * 0.442,
          0.016 + bottomFork + pitch * 0.218,
          0.035,
          band,
        );
    }
    diamonds(u, pitch * 0.46, low, cols > 1 ? bottomFork : z, 0.26);
  }
  if (principal) {
    arch(x, -0.132, z, r + 0.182, rise + 0.221, 0.072, 0.221, band, true, 16);
    for (const s of sides) {
      arch(x + s * r * 0.49, -0.013, bottomFork + pitch * 0.29, r * 0.462, 1.704, 0.098, 0.302, tracery, true, 14);
      const branch = x + s * r * 0.49;
      for (const t of sides) {
        const u = branch + t * 0.224;
        arch(u, -0.052, 9.465, 0.197, 0.273, 0.042, 0.228, tracery, true, 9);
        for (const sign of sides) {
          const a = u + sign * 0.196;
          B(a - 0.024, -0.055, 8.978, a + 0.025, 0.194, 9.468, tracery);
          stroke(u, -0.052, 8.794, a, 8.993, 0.052, band, 0.166);
          stroke(u + sign * 0.108, -0.031, 9.579, u + sign * 0.201, 9.522, 0.04, band);
          stroke(u + sign * 0.128, -0.021, 9.001, u + sign * 0.043, 8.898, 0.042, band);
        }
        panel(u - 0.172, u + 0.172, 0.156, 9.231, 9.258, pewter);
      }
      const u = x + s * 0.219;
      for (const t of sides) {
        const a = u + t * 0.212;
        B(a - 0.021, -0.049, 9.976, a + 0.019, 0.176, 10.371, tracery);
        stroke(u + t * 0.121, -0.047, 10.461, u + t * 0.209, 10.427, 0.034, band);
      }
      arch(u, -0.052, 10.362, 0.192, 0.319, 0.049, 0.222, tracery, true, 10);
      panel(u - 0.171, u + 0.171, 0.138, 10.186, 10.214, pewter);
      stroke(branch + s * 0.428, -0.055, 8.971, branch + s * 0.438, 9.571, 0.037, tracery, 0.146);
    }
    ring(new V(x, 0.029, z + 1.074), new V(1, 0), new V(0, 0, 1), 0.31, 0.056, tracery, 16);
    crown(x, -0.014, z + 1.074, 0.301);
    for (const side of sides) {
      const u = x + side * 0.919;
      crown(u, -0.08, 9.259, 0.181);
      for (let i = 0; i < 8; i++) {
        const t = low + ((bottomFork - low) * i) / 8;
        B(
          u - 0.067,
          -0.083,
          t + 0.01,
          u + 0.067,
          0.054,
          t + (bottomFork - low) / 8 - 0.009,
          i % 4 ? tracery : band,
        );
      }
    }
    B(x - 0.065, -0.066, bottomFork - 0.019, x + 0.065, 0.296, z + 0.842, tracery);
    for (const h of [5.309, 6.418, 7.535, 8.604]) panel(x - r, x + r, 0.221, h, h + 0.031, iron);
  }
}

function buttress(x, h) {
  capPier(x, h);
  const part = (w, start, end, back, paint) => B(x - w / 2, back, start, x + w / 2, 0.072, end, paint);
  part(0.726, 0.031, 0.763, -0.736, facing);
  part(0.786, 0.756, 0.915, -0.772, tracery);
  part(0.623, 0.914, 1.487, -0.667, facing);
  part(0.658, 1.441, 1.553, -0.703, band);
  part(0.551, 1.516, h, -0.597, schist);
  part(0.615, h - 0.076, h + 0.08, -0.634, band);
  const a = new V(x - 0.307, -0.637, h + 0.08),
    b = new V(x + 0.307, -0.637, h + 0.08);
  const v = new V(0, 0.653, 0.576);
  quad(a, b, b.add(v), a.add(v), tracery);
  for (const p of [a, b]) {
    const end = p.add(new V(0, 0.653, 0));
    if (p === a) quad(end, p, p.add(v), p.add(v), band);
    else quad(p, end, p.add(v), p.add(v), band);
  }
}

function chancel() {
  south(527.173, 247.346, () => {
    const low = [-3.684, -0.733, 0, 0.733, 3.684].map((x) => light(x, 0.402, 2.156, 3.527, 0.294, true));
    const high = light(0, 3.743, 5.126, 8.816, 2.439, true);

    // Stop the outer shoulders at the eaves. The arch continues up
    // inside the gable, so only the middle bay rises to the crown.
    rubble(-2.501, 2.501, -0.136, 11.32, [high, ...low.slice(1, 4)], 5367);
    for (const s of sides) {
      const a = s * 4.687,
        b = s * 2.501;
      rubble(Math.min(a, b), Math.max(a, b), -0.136, 8.737, [low[s < 0 ? 0 : 4]], 5512);
      const top = new V(b, 0, 11.32);
      quad(new V(Math.min(a, b), 0, 8.737), new V(Math.max(a, b), 0, 8.737), top, top, schist);
      for (let i = 0; i < 3; i++)
        B(a - s * 0.52, -0.049, 7.493 + i * 0.412, a + s * 0.039, 0.164, 7.769 + i * 0.412, band);
    }
    for (const [i, f] of low.entries()) lancet(f, 1, 412 + i);
    lancet(high, 4, 428, true);
    B(-1.195, -0.113, 1.962, 1.195, 0.055, 2.071, tracery);
    B(-2.179, -0.164, 4.864, 2.179, 0.084, 5.063, band);
    B(-4.735, -0.167, 0.074, 4.735, 0.164, 0.709, facing);
    B(-4.809, -0.211, 0.704, 4.809, 0.258, 0.828, band);
    for (const s of sides) {
      buttress(4.417 * s, 5.019);
      buttress(2.369 * s, 5.436);
      const x = 2.52 * s;
      B(x - 0.314, -0.312, 5.785, x + 0.314, 0.034, 8.698, band);
      B(x - 0.406, -0.348, 5.706, x + 0.406, 0.055, 5.944, tracery);
      arch(x, -0.428, 8.688, 0.306, 0.455, 0.124, 0.431, tracery, true, 10);
      arch(x, -0.437, 8.582, 0.168, 0.304, 0.05, 0.147, band, true, 10);
      panel(x - 0.207, x + 0.207, -0.335, 6.06, 8.584, facing);
      B(x - 0.038, -0.351, 6.077, x + 0.038, -0.335, 8.621, band);
      for (const side of sides) {
        stroke(x + side * 0.416, -0.465, 8.745, x, 9.302, 0.052, band, 0.124);
        stroke(x + side * 0.131, -0.476, 8.688, x + side * 0.067, 8.732, 0.036, tracery, 0.086);
      }
      B(x - 0.042, -0.471, 9.281, x + 0.042, -0.239, 9.457, band);
      for (const side of sides)
        B(x + side * 0.328 - 0.044, -0.398, 5.903, x + side * 0.328 + 0.044, 0.037, 8.741, tracery);
      stroke(4.755 * s, -0.029, 8.652, 0, 14.291, 0.231, band, 0.273);
    }
    triangle(0, 2.501, 0, 11.319, 14.296, schist);
    rake(0, 2.501, 11.319, 14.296, 6573);
    for (const s of sides) {
      // Double raking coping. Joints of the cap follow the roof pitch.
      stroke(4.805 * s, -0.118, 8.722, 0, 14.454, 0.137, tracery, 0.273);
      stroke(4.731 * s, -0.172, 8.658, 0, 14.305, 0.057, band, 0.109);
      for (let i = 1; i < 14; i++) {
        const x = (4.747 * s * i) / 14,
          h = 14.361 - (i * 5.652) / 14;
        stroke(x - 0.071 * s, -0.183, h - 0.059, x + 0.067 * s, h + 0.058, 0.013, lead);
      }
    }
    for (const s of sides) {
      const x = 0.554 * s;
      B(x - 0.154, -0.162, 1.931, x + 0.154, 0.07, 2.069, band);
      B(x - 0.204, -0.178, 1.903, x + 0.204, 0.07, 1.973, tracery);
    }
    const center = new V(0, -0.078, 12.482);
    ring(center, new V(1, 0), new V(0, 0, 1), 0.557, 0.113, band, 20);
    rod(new V(0, 0.02, 12.482), new V(0, -0.105, 12.482), 0.5, facing, 20);
    ring(new V(0, -0.125, 12.482), new V(1, 0), new V(0, 0, 1), 0.432, 0.029, tracery, 14);
    panel(-0.189, 0.189, -0.156, 12.351, 12.603, tracery);
    const tip = new V(0, -0.156, 12.161);
    quad(new V(-0.189, -0.156, 12.352), tip, new V(0.189, -0.156, 12.352), new V(0.189, -0.156, 12.352), tracery);
    for (const side of sides)
      for (const [u, h] of [
        [-0.089, 12.517],
        [0.089, 12.517],
        [-0.079, 12.353],
        [0.079, 12.353],
        [0, 12.263],
      ])
        stroke(u + side * 0.061, -0.174, h + 0.046, u, h - 0.008, 0.023, schist, 0.013);
  });
  finial(527.173, 247.233, 14.331, 1.028);
  hedge(519.568, 522.347, 246.298, 4191, 1.001);
  for (const x of [523.586, 525.534, 527.413, 529.096, 531.024])
    hedge(x - 0.416, x + 0.416, 246.211, Math.trunc(x * 10), 1.186);
}

// Standing seams turn over the cap and end short of the eave drip.
function zincSeams(r, a, b, h, peak, cx = 0) {
  const n = Math.round((b - a) / 0.524),
    step = (b - a) / n;
  for (const s of sides) {
    const p = (y, t, d) => new V(cx + s * r * t, y, peak + (h - peak) * t + d);
    for (let j = 0; j <= n; j++) {
      const y = a + j * step;
      const sketch = [p(y, 0.004, 0.008), p(y, 0.998, 0.008), p(y, 0.998, 0.081), p(y, 0.004, 0.081)];
      quad(...sketch, lead);
      quad(...sketch.reverse(), pewter);
      rod(p(y, 0.004, 0.081), p(y, 0.998, 0.081), 0.013, pewter, 4);
      if (j < n) {
        for (const k of [0.331, 0.672]) {
          const line = k + (j % 2) * 0.108;
          rod(p(y, line, 0.014), p(y + step, line, 0.014), 0.009, lead, 4);
        }
      }
    }
    for (let j = 0; j < n; j += 3) {
      const y = a + j * step;
      rod(p(y, 0.007, 0.063), p(Math.min(b, y + 3 * step - 0.015), 0.007, 0.063), 0.067, pewter, 6);
    }
  }
}
function nave() {
  east(531.86, 247.346, () => {
    const portal = light(8.434, 1.957, 0.576, 2.961, 0.997, true);
    const windows = [4.731, 12.614, 16.675, 20.677].map((x) => light(x, 1.478, 3.952, 7.367, 0.933, true));
    rubble(0, 22.454, -0.13, 8.737, [portal, ...windows], 5657);
    for (const [i, f] of windows.entries()) lancet(f, 2, 613 + i);
    for (const x of [0.245, 6.469, 10.621, 14.639, 18.778, 22.047]) buttress(x, x < 1 ? 4.213 : 3.792);
    surround(portal, 0.22, tracery, 0, 0.294, false);
    pane(portal, 0.25, walnut);
    doorRelief(portal.x, portal.r, portal.low, portal.z, portal.rise);
    B(8.41, 0.183, 0.581, 8.457, 0.266, 3.832, shadow);
    for (const s of sides) {
      for (let i = 1; i < 6; i++) {
        const x = 8.434 + s * i * 0.164;
        B(x - 0.008, 0.221, 0.618, x + 0.008, 0.258, 3.043, shadow);
      }
      const x = 8.434 + s * 0.129;
      for (const z of [1.025, 2.527]) B(x, 0.151, z, x + s * 0.761, 0.211, z + 0.062, iron);
      ring(new V(x, 0.139, 1.506), new V(1, 0), new V(0, 0, 1), 0.108, 0.022, band, 12);
      B(x + 1.09 * s, -0.117, 2.626, x + 1.242 * s, 0.014, 2.877, lamp);
    }
    for (const [a, b] of [
      [0, 7.239],
      [9.659, 22.454],
    ]) {
      B(a, -0.165, 0.065, b, 0.041, 0.655, facing);
      B(a, -0.227, 0.646, b, 0.09, 0.787, band);
    }
    B(-0.028, -0.112, 8.511, 22.536, 0.044, 8.607, band);
    B(-0.04, -0.162, 8.569, 22.517, 0.042, 8.669, lead);
    for (let i = 0; i < 38; i++) {
      const x = i * 0.593 + 0.062;
      B(x, -0.141, 8.443, x + 0.181, 0.081, 8.522, schist);
      B(x - 0.014, -0.166, 8.496, x + 0.196, -0.033, 8.544, band);
    }
    for (let i = 0; i < 6; i++) B(1.32 + i * 3.801, -0.216, 8.327, 1.552 + i * 3.801, -0.034, 8.414, lamp);
    // A pale plaque on the corner buttress is visible from Hoskin.
    B(0.321, -0.783, 1.255, 1.25, -0.637, 2.132, tracery);
    for (const h of [1.341, 2.032]) B(0.463, -0.642, h, 1.116, 0.017, h + 0.042, iron);
    B(0.421, -0.802, 1.625, 0.646, -0.78, 2.026, new M(0x214775, 0.144));
    B(0.511, -0.813, 1.687, 0.542, -0.801, 1.986, band);
    B(0.455, -0.813, 1.877, 0.611, -0.801, 1.915, band);
    inscription('NEWMAN', 0.707, -0.817, 1.913, 0.437, 0.078, iron);
    inscription('CENTRE', 0.703, -0.817, 1.79, 0.451, 0.066, iron);
    inscription('CHAPEL', 0.692, -0.817, 1.665, 0.475, 0.076, iron);
    for (const h of [1.404, 1.488]) panel(0.452, 1.137, -0.806, h, h + 0.013, iron);
    // The side-rail follows the three risers. Keep the centre clear.
    const u = 9.528;
    const a = new V(u, -1.337, 1.094),
      b = new V(u, -0.483, 1.486);
    rod(a, b, 0.037, iron, 6);
    rod(b, new V(u, 0.073, 1.486), 0.037, iron, 6);
    for (let j = 0; j < 7; j++) {
      const p = j < 5 ? a.add(b.sub(a).scale(j / 4)) : b.add(new V(0, (j - 4) * 0.24));
      rod(new V(p.x, p.y, 0.142), p, j % 2 === 0 ? 0.025 : 0.015, iron, 5);
    }
    emitter(new V(8.434, -0.631, 3.508), 3.6, 0.795, 0xffdbac);
  });
  steps(chapelFlight, band);
  apron(531.806, 247.864, 534.461, 270.518, 0.15, 1.353);
  west(522.486, 269.8, () => rubble(0, 22.454, 6.368, 8.737, [], 2839));
  gutter(532.061, 247.267, 270.091, 8.637, 1);
  gutter(518.821, 247.251, 269.941, 6.019, -1);
  south(527.173, 247.346, () => {
    gable(0, 4.878, -0.083, 22.718, 8.626, 14.354, grey, lead, 0);
    zincSeams(4.878, -0.083, 22.718, 8.626, 14.354);
  });
  north(527.173, 269.8, () => {
    rubble(-4.687, 4.687, 0.019, 8.737, [], 8222);
    triangle(0, 4.687, 0, 8.737, 14.354, schist);
    rake(0, 4.687, 8.737, 14.354, 2802);
    for (const s of sides) stroke(4.695 * s, -0.032, 8.676, 0, 14.309, 0.131, band, 0.144);
  });
  finial(527.173, 270.017, 14.334, 0.85);
}

function aisle() {
  south(518.99, 247.346, () => {
    const w = light(1.815, 1.53, 2.574, 4.891, 0.769, true);
    rubble(0, 3.497, -0.17, 6.093, [w], 5802);
    lancet(w, 2, 919);
    const p = new V(3.509, 0, 7.461);
    quad(new V(0, 0, 6.079), new V(3.509, 0, 6.079), p, p, schist);
    const a = new V(-0.188, -0.082, 6.038),
      b = new V(3.534, -0.082, 7.498);
    face(a, b.sub(a), new V(0, 22.781), grey);
    for (let j = 0; j < 40; j++) {
      const d = new V(0, 0.348 + j * 0.564);
      rod(a.add(d), b.add(d), 0.024, lead, 4);
    }
    B(-0.181, -0.139, 5.952, 0.069, 22.61, 6.107, lead);
    stroke(-0.179, -0.121, 6.093, 3.514, 7.488, 0.13, lead, 0.133);
  });
  west(518.99, 269.8, () => {
    const windows = [2.208, 5.801, 9.405, 13.076, 20.141].map((x) => light(x, 1.45, 2.246, 4.203, 0.754, true));
    rubble(0, 22.454, -0.11, 6.107, windows, 5947);
    windows.forEach((f, i) => lancet(f, 2, 891 + i));
    for (const x of [0.47, 4.011, 7.63, 11.243, 14.94, 18.821, 22.144]) buttress(x, 3.537);
    B(0, -0.102, 0.091, 22.446, 0.021, 0.763, facing);
    B(0, -0.139, 0.748, 22.446, 0.058, 0.831, tracery);
  });
  west(515.96, 256.533, () => {
    const f = light(2.287, 1.679, 0.141, 2.51, 0.83, true);
    rubble(0, 4.573, -0.13, 3.951, [f], 6092);
    surround(f, 0.157, tracery, 0, 0.228, false);
    pane(f, 0.206, walnut);
    doorRelief(f.x, f.r, f.low, f.z, f.rise);
    B(2.251, 0.129, 0.14, 2.329, 0.227, 3.317, iron);
    B(1.464, 0.146, 1.139, 3.074, 0.201, 1.251, band);
    triangle(2.287, 2.29, 0, 3.935, 5.868, schist);
    rake(2.287, 2.29, 3.935, 5.868, 4198);
    gable(2.287, 2.448, -0.146, 3.204, 3.89, 5.947, grey, lead, 0);
    zincSeams(2.448, -0.146, 3.204, 3.89, 5.947, 2.287);
  });
  for (const y of [251.96, 256.533]) B(515.96, y - 0.073, 0.048, 519.091, y + 0.067, 3.977, schist);
  finial(515.842, 254.247, 5.912, 0.627);
  apron(513.856, 253.028, 516.193, 255.448, 0.141, 1.122);
  // Rear sacristy, pointed bell opening and tall corner masonry stack.
  north(525.39, 282.24, () => {
    const lights = [-3.823, -1.251, 1.25, 3.817].map((x) => light(x, 1.189, 2.019, 4.135, 0.739, true));
    rubble(-5.682, 5.682, -0.139, 5.69, lights, 6237);
    lights.forEach((f, i) => lancet(f, 2, 816 + i));
    triangle(0, 5.69, 0, 5.681, 10.91, schist);
    rake(0, 5.69, 5.681, 10.91, 81104);
    for (const s of sides) stroke(5.793 * s, -0.094, 5.671, 0, 11.036, 0.179, band, 0.203);
    ring(new V(0, -0.089, 7.654), new V(1, 0, 0), new V(0, 0, 1), 0.503, 0.104, tracery, 20);
    rod(new V(0, 0.028, 7.654), new V(0, -0.092, 7.654), 0.443, shadow, 20);
    for (let j = -3; j <= 3; j++) {
      const z = 7.654 + j * 0.111,
        w = Math.sqrt(0.414 ** 2 - (j * 0.111) ** 2);
      B(-w, -0.143, z - 0.022, w, -0.083, z + 0.022, lead);
    }
    gable(0, 5.924, -0.193, 12.573, 5.568, 11.107, grey, lead, 0);
    zincSeams(5.924, -0.193, 12.573, 5.568, 11.107);
  });
  for (const [draw, x, y] of [
    [west, 519.708, 282.24],
    [east, 531.072, 269.8],
  ]) {
    draw(x, y, () => {
      const lights = [2.092, 6.148, 9.959].map((u) => light(u, 1.483, 1.839, 4.01, 0.848, true));
      rubble(0, 12.44, -0.15, 5.715, lights, 6382);
      lights.forEach((f, i) => lancet(f, 2, 9088 + i));
      B(0, -0.117, 0.046, 12.44, 0.041, 0.848, schist);
    });
  }
  gutter(531.327, 269.901, 282.389, 5.581, 1);
  gutter(519.473, 269.901, 282.389, 5.581, -1);
  B(518.758, 269.471, 0.045, 522.185, 273.947, 7.72, schist);
  B(521.357, 269.578, 7.663, 522.047, 270.268, 10.757, schist);
  // Separate saddle flashing and paired throats above the bellcote.
  flashing(521.702, 269.923, 8.392, 0.345, 0.345);
  for (const [z, r, h, m] of [
    [9.712, 0.392, 0.087, band],
    [10.421, 0.381, 0.109, facing],
    [10.527, 0.426, 0.082, band],
    [10.601, 0.453, 0.079, tracery],
    [10.674, 0.474, 0.093, lead],
  ]) {
    B(521.702 - r, 269.923 - r, z, 521.702 + r, 269.923 + r, z + h, m);
  }
  for (const x of [521.501, 521.903]) openPot(x, 269.923, 10.754, 0.339, 0.159, 0.228, facing, band);
  south(520.481, 269.651, () => {
    const f = light(0, 1.013, 7.442, 8.913, 0.673, true);
    rubble(-1.055, 1.055, 7.238, 10.063, [f], 6527);
    surround(f, 0.104, band, 0, 0.651);
    B(-1.139, -0.121, 10.031, 1.123, 0.714, 10.217, band);
    B(-1.172, -0.159, 10.189, 1.151, 0.751, 10.266, tracery);
    B(-1.182, -0.187, 10.267, 1.183, 0.782, 10.311, lead);
    B(-0.641, 0.252, 9.002, 0.641, 0.354, 9.073, iron);
    rod(new V(0, 0.316, 9.016), new V(0, 0.316, 8.779), 0.032, iron, 7);
    const bell = new M(0x796143, 0.65);
    for (const [z, h, r, t] of [
      [8.341, 8.401, 0.249, 0.212],
      [8.4, 8.488, 0.212, 0.159],
      [8.476, 8.761, 0.159, 0.128],
      [8.742, 8.813, 0.128, 0.049],
    ]) {
      rod(new V(0, 0.306, z), new V(0, 0.306, h), r, bell, 12, t);
    }
    rod(new V(0, 0.306, 8.318), new V(0, 0.306, 8.397), 0.044, iron, 7);
  });
}

export function newmanChapel() {
  group('Newman Chapel / Hoskin tracery and east portal');
  chancel();
  nave();
  aisle();
}
