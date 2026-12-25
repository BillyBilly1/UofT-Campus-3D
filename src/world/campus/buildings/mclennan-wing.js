// The first two-storey service wing in #166 (54–91 s). Its stair window
// and mechanical rooftop face north. The door is a level above the alley.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, pole, rod } from '../core/geometry.js';
import { cutPanel, labBay } from './lab-bays.js';
import { place } from './design.js';

const chocolate = new M(0x503638, 0.0215);
const ash = new M(0xafa897, 0.0214);
const truss = new M(0x535157, 0.37);
const iron = new M(0x333332, 0.264);
const silver = new M(0xa8a499, 0.48);

function stairLight() {
  // Exterior window projection leaves the mechanical section behind it.
  const a = 381.976,
    b = 385.129;
  for (const edge of [a, b]) B(edge - 0.111, -139.695, 0.102, edge + 0.12, -138.579, 9.903, ash);
  for (const [z, h] of [
    [0.116, 0.746],
    [4.105, 4.879],
    [8.623, 9.862],
  ])
    B(a, -139.63, z, b, -138.591, h, ash);
  for (const [z, h] of [
    [0.703, 4.119],
    [4.868, 8.64],
  ]) {
    labBay(a + 0.079, b - 0.071, -138.754, z, h, 0.842, Math.round(z * 1901), 'desk', true);
    for (let k = 0; k < 8; k++) {
      const u = z + (k * (h - z)) / 8;
      B(a, -138.803, u, b, -138.657, u + 0.051, silver);
    }
    const c = (a + b) * 0.5;
    B(c - 0.031, -138.769, z, c + 0.031, -138.643, h, silver);
  }
  B(a - 0.146, -139.719, 9.824, b + 0.164, -138.53, 10.048, truss);
  const drain = new M(0x585b50, 0.358);
  pole(a - 0.193, -139.261, 0.24, 9.854, 0.081, drain, 8);
  for (let j = 0; j < 6; j++) pole(a - 0.193, -139.261, 0.33 + j * 1.78, 0.37 + j * 1.78, 0.099, truss, 8);
  // Roof air intake, slatted baffles, ladder and raised curb.
  B(378.921, -148.686, 9.637, 386.793, -140.411, 11.497, truss);
  B(378.83, -148.743, 11.436, 386.83, -140.366, 11.643, silver);
  for (let i = 0; i < 13; i++) {
    const z = 9.821 + i * 0.124;
    B(378.949, -140.457, z, 386.754, -140.352, z + 0.051, iron);
    B(386.716, -148.613, z, 386.855, -140.42, z + 0.051, iron);
  }
  for (let i = 0; i < 7; i++) B(379.121 + i * 1.22, -140.482, 9.671, 379.204 + i * 1.22, -140.311, 11.603, silver);
  for (let x of [381.054, 381.605]) B(x, -140.331, 9.742, x + 0.041, -140.206, 12.298, truss);
  for (let i = 0; i < 8; i++) B(381.048, -140.269, 9.743 + i * 0.277, 381.659, -140.221, 9.779 + i * 0.277, silver);
  // Plaque beside the door, not legible in the footage.
  B(379.27, -139.158, 1.261, 379.953, -139.076, 1.719, new M(0x847d6d, 0.217));
  for (let i = 0; i < 6; i++)
    B(379.344, -139.081, 1.328 + i * 0.054, 379.83 - i * 0.018, -139.068, 1.342 + i * 0.054, iron);
}

function fireEscape(cuts) {
  const x = 387.824,
    y = -175.593;
  place(new V(x, y, 0), Y, () => {
    const n = 16,
      d = 0.249,
      dz = 0.174;
    const deck = 0.173 + n * dz;
    const edge = n * d;
    for (let i = 0; i < n; i++) {
      const z = 0.173 + (i + 1) * dz;
      const a = i * d;
      B(a, -1.354, z - 0.054, a + d + 0.002, -0.253, z, iron);
      B(a, -1.359, z - 0.057, a + 0.021, -0.246, z + 0.005, truss);
      for (let j = 0; j < 3; j++) B(a + 0.054 + j * 0.062, -1.317, z, a + 0.061 + j * 0.062, -0.28, z + 0.006, truss);
    }
    B(edge, -1.354, deck - 0.116, edge + 1.568, -0.005, deck, truss);
    for (const t of [edge + 0.072, edge + 1.469]) {
      B(t - 0.029, -1.32, 0.167, t + 0.033, -1.257, deck, iron);
      rod(new V(t, -1.287, deck - 0.137), new V(t, -0.051, deck - 1.241), 0.036, truss, 6);
    }
    for (const v of [-1.329, -0.234]) {
      const base = new V(0.022, v, 0.221);
      rod(base, base.add(new V(edge, 0, n * dz)), 0.066, iron, 6);
      for (let k = 0; k <= n; k++) {
        const q = base.add(new V(k * d, 0, k * dz));
        rod(q, q.add(Z.scale(1.067)), k % 4 ? 0.009 : 0.024, iron, 6);
      }
      for (const lift of [0.194, 1.065])
        rod(base.add(Z.scale(lift)), base.add(new V(edge, 0, n * dz + lift)), lift > 0.5 ? 0.026 : 0.019, iron, 7);
    }
    for (let i = 0; i < 10; i++)
      B(edge + i * 0.164, -1.341, deck, edge + i * 0.164 + 0.023, -1.318, deck + 1.148, iron);
    B(edge, -1.361, deck + 1.093, edge + 1.558, -1.306, deck + 1.155, iron);
    B(edge + 1.464, -1.328, deck, edge + 1.533, -0.121, deck + 1.077, truss);
    const opening = [edge + 0.442, edge + 1.123, deck + 1.159, deck + 1.999];
    cuts.push([opening[0] + y, opening[1] + y, opening[2], opening[3]]);
    cutPanel(edge + 0.218, edge + 1.334, -0.099, deck, deck + 2.283, ash, [opening], 0.112);
    cutPanel(edge + 0.295, edge + 1.264, -0.144, deck + 0.062, deck + 2.197, iron, [opening], 0.053);
    cutPanel(edge + 0.407, edge + 1.158, -0.168, deck + 1.104, deck + 2.054, truss, [opening], 0.056);
    labBay(opening[0], opening[1], -0.182, opening[2], opening[3], 0.896, 138749);
    B(edge + 0.421, -0.238, deck + 0.771, edge + 0.477, -0.14, deck + 1.068, silver);
    B(edge + 0.077, -0.292, deck + 2.263, edge + 1.497, -0.021, deck + 2.359, truss);
  });
}

export function southWing(spandrel) {
  // Match the nearby surveyed wall without closing the passage.
  B(376.946, -139.742, 0.093, 387.846, -139.155, 10.867, chocolate);
  B(376.815, -139.737, 10.833, 387.959, -139.086, 10.963, silver);
  B(387.71, -178.829, 9.692, 387.841, -139.196, 10.844, chocolate);
  B(385.663, -179.063, 9.685, 387.866, -178.732, 10.851, chocolate);
  B(376.897, -143.291, 10.771, 387.854, -139.287, 10.887, ash);
  B(385.642, -178.781, 10.743, 387.839, -143.232, 10.841, ash);
  B(387.834, -178.898, 10.791, 387.921, -139.171, 10.957, silver);
  stairLight();
  const cuts = [];
  fireEscape(cuts);
  for (let i = 0; i < 5; i++) {
    const y = -167.312 + i * 5.127;
    const opening = [y + 0.099, y + 0.848, 2.767, 3.854];
    cuts.push(opening);
    place(new V(387.841, 0, 0), Y, () => {
      cutPanel(y, y + 0.943, -0.105, 2.671, 3.967, new M(0xb39873, 0.0212), [opening], 0.111);
      cutPanel(y + 0.083, y + 0.866, -0.113, 2.754, 3.868, iron, [opening], 0.031);
      labBay(opening[0], opening[1], -0.128, opening[2], opening[3], 0.925, 6119 + i * 157, 'shelf');
    });
    for (const t of [0.091, 0.475, 0.826]) B(387.945, y + t, 2.731, 387.995, y + t + 0.032, 3.867, silver);
    B(387.957, y + 0.084, 3.326, 388.009, y + 0.868, 3.369, silver);
    B(387.809, y - 0.033, 2.671, 388.061, y + 0.979, 2.758, ash);
  }
  place(new V(387.841, 0, 0), Y, () => {
    cutPanel(-178.827, -139.659, 0, 0.057, 9.739, spandrel, cuts, 0.319);
  });
}
