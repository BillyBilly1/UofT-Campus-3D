// Figure 51, 53 and 56 in Heritage Planning's field photographs and
// the 2024 orthophoto. Garden levels and furniture dimensions estimated.
import { B, M, v, pole, rod, tri, light, ash, metal, pale, lamp, bronze } from './common.js';
import { ObjectValue, objects } from '../../../../simulation/campus/trail-grade.js';
import { BlueSpruce, Budding, Plane } from '../../landscape/tree-sites.js';
import { block } from '../../../../engine/geometry/context.js';
import { southParked } from '../assets.js';
import { landing } from '../victoria/landings.js';
const paving = new M(0x988a7a, 0.0214),
  paver = new M(0x886e60, 0.0215),
  chair = new M(0x454344, 0.37),
  treePit = new M(0x4c4236, 0.0217),
  canvas = new M(0x4c494f, 0.167),
  pine = new M(0x85644c, 0.0218),
  yard = new M(0x777374, 0.0213),
  iron = new M(0x696d6e, 0.421);
function table(x, y, s) {
  const z = 0.189;
  for (const a of [-0.429, 0.429]) {
    for (const b of [-0.341, 0.34]) rod(v(x + a, y + b, z), v(x + a * 0.74, y + b * 0.71, z + 0.692), 0.024, metal, 5);
  }
  B(x - 0.598, y - 0.401, z + 0.679, x + 0.601, y + 0.404, z + 0.749, chair);
  for (const q of [-1, 1]) {
    const c = x + q * 0.839;
    for (const a of [-0.146, 0.184]) {
      for (const b of [-0.186, 0.197]) pole(c + a, y + b, z, z + 0.467, 0.019, metal, 5);
      rod(v(c + q * 0.183, y + a, z + 0.46), v(c + q * 0.231, y + a, z + 0.941), 0.019, chair, 6);
    }
    B(c - 0.228, y - 0.219, z + 0.423, c + 0.226, y + 0.226, z + 0.479, chair);
    B(c + 0.182 * q - 0.023, y - 0.19, z + 0.588, c + 0.229 * q + 0.025, y + 0.207, z + 0.923, chair);
  }
  pole(x, y, z + 0.712, z + 2.697, 0.021, iron, 7);
  const apex = v(x, y, z + 2.73);
  const rim = (i) => v(x + 1.41 * Math.cos((i * Math.PI) / 4), y + 1.41 * Math.sin((i * Math.PI) / 4), z + 2.205);
  for (let i = 0; i < 8; i++) {
    const m = s ? canvas : pale;
    tri(apex, rim(i), rim(i + 1), m);
    tri(v(x, y, z + 2.708), rim(i + 1), rim(i), m);
    rod(rim(i), apex, 0.016, chair, 5);
  }
  block(x - 1.024, y - 0.385, x + 1.021, y + 0.402);
}
function court() {
  // Small square, two broad stairs, tree bed, and the paving strip to
  // the original chapel frontage and west-garden path.
  B(1228.762, 108.051, 0.046, 1248.343, 124.925, 0.182, paving);
  B(1228.591, 86.745, 0.042, 1229.925, 110.331, 0.185, paver);
  B(1225.481, 86.111, 0.086, 1234.173, 87.746, 0.18, paver);
  B(1224.689, 121.543, 0.05, 1230.221, 124.978, 0.189, paver);
  for (let y = 108.664; y < 124.818; y += 0.763) B(1228.819, y - 0.008, 0.169, 1248.271, y + 0.008, 0.191, ash);
  for (let x = 1229.263; x < 1248.126; x += 1.241) B(x - 0.007, 108.097, 0.177, x + 0.008, 124.827, 0.193, ash);
  landing('flahiffCourtSouth');
  landing('flahiffCourtNorth');
  for (const x of [1231.192, 1241.46]) {
    block(x - 0.068, 111.461, x + 0.071, 121.035);
    for (const start of [111.523, 120.993]) {
      const s = start < 114 ? 1 : -1;
      rod(v(x, start, 1.133), v(x, start + s * 1.202, 1.561), 0.031, metal, 6);
      for (const [d, z] of [
        [0.079, 0.197],
        [1.31, 0.627],
      ])
        pole(x, start + d * s, z, z + 0.932, 0.031, metal, 6);
    }
    rod(v(x, 112.681, 1.557), v(x, 119.857, 1.557), 0.033, metal, 6);
    for (const y of [114.813, 117.366]) pole(x, y, 0.583, 1.561, 0.029, metal, 6);
  }
  // Seat-height raised planting bed splits the two runs of steps.
  B(1235.848, 112.963, 0.584, 1241.178, 119.339, 0.884, ash);
  B(1235.957, 113.116, 0.872, 1241.048, 119.223, 0.912, treePit);
  block(1235.846, 112.98, 1241.14, 119.29);
  for (const [x, y, s] of [
    [1230.993, 122.261, true],
    [1229.871, 117.23, false],
    [1244.938, 114.443, true],
  ])
    table(x, y, s);
  const sag = (i) => v(1232.213 + i * 0.734, 124.828 - i * 0.496, 3.67 - 0.942 * Math.sin((i * Math.PI) / 21));
  for (let i = 0; i < 21; i++) {
    rod(sag(i), sag(i + 1), 0.011, metal, 4);
    const p = sag(i);
    pole(p.x, p.y, p.z - 0.096, p.z, 0.038, lamp, 5);
  }
}
function lane() {
  B(1224.766, 81.681, 0.031, 1244.332, 86.053, 0.174, paving);
  B(1210.111, 82.877, 0.069, 1215.1, 135.343, 0.178, yard);
  B(1244.302, 82.023, 0.038, 1293.216, 91.386, 0.179, yard);
  B(1247.269, 91.386, 0.047, 1278.456, 95.271, 0.179, yard);
  B(1262.466, 95.271, 0.045, 1278.318, 98.088, 0.18, yard);
  B(1292.111, 89.428, 0.028, 1295.443, 137.86, 0.173, paving);
  // Slatted fence, bins and a pair of safety posts on St Basil Lane.
  for (const [a, b, y] of [
    [1225.426, 1234.164, 86.227],
    [1262.492, 1278.561, 98.059],
  ]) {
    for (let u = a; u < b; u += 1.418) B(u - 0.054, y - 0.046, 0.124, u + 0.057, y + 0.058, 2.237, bronze);
    for (let j = 0; j < 13; j++) B(a, y - 0.031, 0.206 + 0.159 * j, b, y + 0.034, 0.347 + 0.159 * j, pine);
    block(a, y - 0.059, b, y + 0.069);
  }
  const green = new M(0x2e493f, 0.269);
  for (const x of [1236.347, 1238.027]) {
    B(x - 0.768, 83.464, 0.314, x + 0.776, 84.366, 1.407, green);
    B(x - 0.799, 83.403, 1.387, x + 0.795, 84.409, 1.481, metal);
    for (const q of [x - 0.622, x + 0.629]) rod(v(q, 83.512, 0.268), v(q, 83.738, 0.268), 0.096, metal, 7);
    B(x - 0.368, 83.441, 0.867, x + 0.354, 83.472, 1.063, pale);
  }
  block(1235.531, 83.377, 1238.867, 84.423);
  for (const x of [1244.767, 1247.612, 1250.966]) {
    pole(x, 83.189, 0.166, 1.112, 0.071, new M(0xe0b435, 0.296), 8);
    block(x - 0.073, 83.091, x + 0.079, 83.266);
  }
  for (const [x, y, n] of [
    [1248.985, 94.821, 5],
    [1262.881, 97.516, 6],
  ]) {
    for (let i = 0; i < n; i++) B(x + i * 2.549, y - 4.811, 0.175, x + 0.072 + i * 2.549, y, 0.193, light);
  }
  for (const [x, y, col, q] of [
    [1264.158, 95.141, 0x9c4440, 1],
    [1274.321, 95.173, 0x343336, -1],
  ]) {
    southParked(v(x, y, 0.178), q * Math.PI * 0.5, col);
    block(x - 1.012, y - 2.266, x + 1.009, y + 2.262);
  }
}
export function flahiffCourt() {
  court();
  lane();
  B(1259.36, 106.399, 0.061, 1261.311, 121.977, 0.177, paving);
  B(1261.09, 118.149, 0.074, 1268.121, 121.794, 0.174, paving);
  for (const [x, y, z, t, h] of [
    [1227.419, 117.63, 0.102, BlueSpruce, 7.419],
    [1229.461, 99.571, 0.143, Budding, 8.21],
    [1266.334, 118.462, 0.117, BlueSpruce, 8.226],
    [1270.619, 111.956, 0.102, Plane, 11.181],
    [1265.86, 106.364, 0.123, Budding, 5.798],
  ])
    objects.push(new ObjectValue(1, x, y, z, 0, t, h));
  // Only roof plant visible in the orthophoto, not the future tower.
  B(1283.223, 90.852, 11.585, 1288.172, 93.531, 12.495, iron);
  for (const x of [1284.186, 1285.643, 1287.126])
    for (const y of [91.513, 92.803]) {
      pole(x, y, 12.481, 12.529, 0.526, metal, 10);
      pole(x, y, 12.492, 12.564, 0.137, iron, 8);
    }
  B(1238.356, 92.215, 11.345, 1239.92, 96.326, 12.196, metal);
  B(1238.257, 92.154, 12.163, 1239.991, 96.44, 12.226, iron);
}
