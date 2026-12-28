// T138547 and T138548. The 2025 orthophoto shows the roof edges displaced
// north of the ground survey. Register each separately against its eaves.
import { B, M, v, quad, rod, metal, plate, ash, light, zinc, aluminium } from '../park-east/common.js';
import { fit } from '../quad/core/fittings.js';

const membrane = new M(0xbcbab0, 0.0214),
  lap = new M(0x918f87, 0.0214),
  cell = new M(0x2f435b, 0.434),
  bus = new M(0x738699, 0.391),
  steel = new M(0x6b726f, 0.38),
  rubber = new M(0x343535, 0.22);

// Three landscape modules on one south-facing rack. The continuous backing
// and perimeter remain in the building mesh for distant flight and studio.
const deck = 11.857,
  pitch = 1.768;
function pvRack(fine) {
  for (const x of [-0.568, 0.568]) {
    for (const y of [0.17, 2.84]) {
      const h = 0.203 + y * 0.173;
      B(x - 0.149, y - 0.133, 0, x + 0.149, y + 0.133, 0.088, rubber);
      B(x - 0.034, y - 0.033, 0.079, x + 0.034, y + 0.033, h, steel);
      if (fine) B(x - 0.086, y - 0.054, h - 0.068, x + 0.086, y + 0.054, h, aluminium);
    }
    rod(v(x, 0.045, 0.18), v(x, 2.986, 0.688), 0.046, steel, 4);
    if (fine) rod(v(x, 1.951, 0.479), v(x, 2.835, 0.099), 0.022, zinc, 4);
  }
  if (!fine) return;
  for (const x of [-0.437, 0, 0.437]) {
    const at = (s, y) => v(x + s, y, 0.238 + y * 0.173);
    quad(at(-0.005, 0.025), at(0.005, 0.025), at(0.005, 2.989), at(-0.005, 2.989), bus);
  }
}
function array(y, n) {
  const a = 605.55,
    b = a + n * pitch;
  const point = (x, t, d = 0) => v(x, y + t, deck + 0.226 + 0.173 * t + d);
  quad(point(a, 3), point(b, 3), point(b, 0), point(a, 0), steel);
  quad(point(a, 0), point(b, 0), point(b, 3), point(a, 3), cell);
  for (let i = 0; i <= n; i++) {
    const x = a + i * pitch;
    rod(point(x, 0, 0.008), point(x, 3, 0.008), 0.019, aluminium, 4);
    if (i < n) fit(pvRack, v(x + pitch / 2, y, deck), 0, 1, 1, 115);
  }
  for (let i = 0; i <= 3; i++) rod(point(a, i, 0.008), point(b, i, 0.008), 0.026, aluminium, 4);
}
function vent(x, y, w, d, h, z = deck) {
  B(x - 0.12, y - 0.115, z - 0.02, x + w + 0.12, y + d + 0.115, z + 0.13, rubber);
  B(x, y, z + 0.099, x + w, y + d, z + h, steel);
  B(x - 0.073, y - 0.063, z + h, x + w + 0.073, y + d + 0.063, z + h + 0.092, aluminium);
  for (let t = z + 0.221; t < z + h - 0.072; t += 0.123)
    B(x + 0.053, y - 0.057, t, x + w - 0.053, y + 0.018, t + 0.044, zinc);
}
export function larkinPlant() {
  plate(
    [
      [604.34, 378.87],
      [649.56, 378.82],
      [649.62, 353.23],
      [604.4, 353.12],
    ],
    deck,
    membrane,
  );
  for (let x = 605.98; x < 649; x += 1.862) B(x, 353.62, deck - 0.01, x + 0.036, 378.38, deck + 0.009, lap);
  array(354.063, 24);
  array(358.949, 24);
  array(368.136, 12);
  array(373.86, 24);
  // Two intake screens above the central chase and its elbow to the east.
  vent(631.92, 362.987, 2.503, 2.967, 1.583);
  for (const y of [363.037, 364.522]) {
    B(632.063, y, 13.52, 634.312, y + 1.331, 13.561, metal);
    for (let i = 0; i < 11; i++) B(632.143 + i * 0.204, y, 13.545, 632.169 + i * 0.204, y + 1.331, 13.59, steel);
  }
  vent(643.313, 369.406, 3.02, 2.797, 0.739);
  vent(610.925, 364.791, 0.78, 0.624, 0.491);
  vent(637.97, 371.272, 0.877, 0.562, 0.342);
  for (const [x, y, u, t] of [
    [633.06, 362.065, 633.97, 362.993],
    [633.99, 365.887, 634.822, 367.353],
    [634.819, 366.498, 641.528, 367.355],
    [640.687, 362.063, 641.522, 366.498],
  ]) {
    B(x, y, 12.134, u, t, 12.846, ash);
    const count = Math.ceil(Math.max(u - x, t - y) / 0.973);
    for (let j = 0; j < count; j++) {
      const x1 = u - x > t - y ? x + ((u - x) * j) / count : x,
        y1 = u - x > t - y ? y : y + ((t - y) * j) / count;
      const x2 = u - x > t - y ? x1 + 0.054 : u,
        y2 = u - x > t - y ? t : y1 + 0.054;
      B(x1 - 0.026, y1 - 0.027, 12.093, x2 + 0.026, y2 + 0.027, 12.874, zinc);
      if (!(j % 2)) B(x1, y1, deck, x2, y2, 12.118, steel);
    }
  }
  for (const y of [366.12, 366.269]) rod(v(626.541, y, 12.003), v(632.048, y, 12.003), 0.054, zinc, 6);
  for (let x = 626.68; x < 632; x += 1.283) B(x, 365.931, deck, x + 0.118, 366.437, 11.969, rubber);

  const roof = 4.411;
  plate(
    [
      [607.92, 392.97],
      [613.48, 398.77],
      [624.41, 398.71],
      [624.39, 395.31],
      [628.32, 395.29],
      [629.79, 393.69],
      [629.88, 389.55],
      [628.6, 388.6],
      [626.69, 388.61],
      [626.63, 378.88],
      [616.03, 378.94],
      [616.03, 381.13],
      [607.95, 381.12],
    ],
    roof,
    light,
  );
  for (let y = 382.3; y < 398.4; y += 1.52) {
    const x = 608.221 + Math.max(0, y - 392.887) * 0.969,
      u = y > 395 ? 624.073 : y > 389 ? 628.597 : 626.371;
    B(x, y, 4.404, u, y + 0.038, 4.423, membrane);
  }
  vent(621.729, 396.381, 1.406, 1.298, 0.607, roof);
  vent(614.03, 395.18, 0.918, 0.821, 0.339, roof);
  vent(615.167, 391.147, 0.678, 0.708, 0.395, roof);
  const run = [
    [608.611, 381.6],
    [608.611, 392.418],
    [613.895, 397.894],
    [622.387, 397.894],
    [622.387, 397.12],
  ];
  for (let i = 1; i < run.length; i++) {
    const a = v(...run[i - 1], 4.509),
      b = v(...run[i], 4.509);
    rod(a, b, 0.034, steel, 6);
    const n = Math.ceil(b.sub(a).len() / 1.648);
    for (let j = 0; j < n; j++) {
      const { x, y } = a.add(b.sub(a).scale(j / n));
      B(x - 0.079, y - 0.079, roof, x + 0.079, y + 0.079, 4.493, lap);
    }
  }
}
