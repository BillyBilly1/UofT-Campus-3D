// St Basil Lane. Parking, two roof vents, walk edges and the narrow
// apron towards the church are visible in the 2024 city orthophoto.
// Retain the earlier window estimates until a clear elevation surfaces.
import { M, B, v, rod, quad, pole, place, plate, light, ash, zinc, metal } from './common.js';
import { block } from '../../../../engine/geometry/context.js';
import { southParked } from '../assets.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Crimson, Elm } from '../../landscape/tree-sites.js';
const tar = new M(0x807a76, 0.0213),
  stripe = new M(0xdec45a, 0.273),
  frame = new M(0x5c5c5c, 0.399);
export function stableLot() {
  const lot = [
    [1115.207, 56.131],
    [1131.16, 56.36],
    [1131.224, 65.076],
    [1135.59, 68.863],
    [1145.73, 69.182],
    [1146.208, 81.631],
    [1150.84, 82.164],
    [1151.026, 89.576],
    [1146.602, 89.564],
    [1146.322, 96.527],
    [1115.433, 95.529],
  ];
  plate(lot, 0.173, tar);
  for (const [x, y, w, n] of [
    [1115.4, 71.01, 5.26, 6],
    [1116.1, 94.6, -4.83, 6],
    [1115.574, 56.483, 4.912, 6],
    [1145.939, 87.814, 4.848, 2],
  ]) {
    for (let j = 0; j < n; j++) {
      B(x + j * 2.57, Math.min(y, y + w), 0.156, x + 0.078 + j * 2.57, Math.max(y, y + w), 0.184, light);
      if (j < n - 1 && y > 87) B(x + j * 2.57 + 0.466, y - 0.332, 0.169, x + j * 2.57 + 2.073, y - 0.138, 0.264, ash);
    }
  }
  for (const [x, y, q, c] of [
    [1116.734, 73.648, 1, 0xadafae],
    [1121.784, 73.64, -1, 0x535656],
    [1126.969, 73.492, -1, 0x2b3942],
    [1117.399, 92.231, 1, 0xadafae],
    [1119.884, 92.187, 1, 0x2b3942],
    [1125.115, 92.21, -1, 0x343336],
    [1127.661, 92.256, -1, 0xdcd8ce],
    [1119.52, 58.856, 1, 0x363333],
    [1127.134, 58.882, 1, 0x343336],
    [1147.273, 90.619, -1, 0x535656],
  ]) {
    southParked(v(x, y, 0.178), q * Math.PI * 0.5, c);
    block(x - 0.986, y - 2.259, x + 1.017, y + 2.238);
  }
  // Yellow clear zone next to the southwest exit of the Coach House.
  for (let j = 0; j < 6; j++) {
    const a = 1130.881 + j * 0.676,
      b = Math.min(1134.77, a + 1.759),
      h = 56.55 + (b - a);
    quad(v(a, 56.55, 0.189), v(a + 0.115, 56.55, 0.189), v(b + 0.116, h, 0.189), v(b, h, 0.189), stripe);
  }
  for (const [x, y] of [
    [1132.91, 75.996],
    [1141.381, 75.489],
    [1129.772, 82.911],
  ]) {
    B(x - 0.275, y - 0.232, 0.167, x + 0.248, y + 0.253, 0.186, frame);
    for (let i = 0; i < 6; i++)
      B(x - 0.249, y - 0.206 + i * 0.077, 0.178, x + 0.23, y - 0.185 + i * 0.077, 0.195, zinc);
  }
  const stain = new M(0x6b6664, 0.0213);
  for (const x of [1122.724, 1125.381, 1125.936, 1132.219]) {
    const y = x < 1126 ? 71.218 : 76.763;
    quad(
      v(x - 0.016, y, 0.185),
      v(x - 0.012, y - 1.931, 0.185),
      v(x + 0.074, y - 1.911, 0.185),
      v(x + 0.026, y, 0.185),
      stain,
    );
  }
  // Lower portion of the short chain-link return visible behind the
  // iron stair in the contemporary photograph.
  for (const y of [63.841, 65.801, 67.761, 69.721, 71.681]) pole(1145.096, y, 0.144, 1.944, 0.034, frame, 7);
  for (const z of [0.306, 1.201, 1.901]) rod(v(1145.096, 63.831, z), v(1145.096, 71.745, z), 0.019, frame, 5);
  for (let j = 0; j < 48; j++) {
    const y = 63.86 + j * 0.155;
    for (const q of [-1, 1])
      rod(v(1145.097, y + (q < 0 ? 0.497 : 0), 0.308), v(1145.097, y + (q > 0 ? 0.497 : 0), 1.898), 0.005, zinc, 3);
  }
  block(1145.049, 63.816, 1145.132, 71.762);
  objects.push(new ObjectValue(1, 1133.693, 54.798, 0.074, 0, Crimson, 5.378));
}
export function churchApron() {
  const axis = v(0.961, -0.276, 0).unit();
  place(v(1237.686, 252.549), axis, () => {
    for (const x of [-0.601, 0.491]) {
      pole(x, 0.168, 3.629, 4.207, 0.082, metal, 8);
      pole(x, 0.168, 4.166, 4.231, 0.117, zinc, 8);
    }
    // Two narrow strips of paving along the east wall and a broad
    // paved return in front of the gable.
    B(-5.628, -9.613, 0.067, 5.827, -3.972, 0.184, ash);
    B(2.231, -4.421, 0.076, 4.012, 2.026, 0.17, tar);
    for (let k = 0; k < 6; k++) {
      for (let j = 0; j < 2; j++)
        B(2.426 + j * 0.693, -3.759 + k * 0.888, 0.163, 3.095 + j * 0.693, -2.901 + k * 0.888, 0.185, light);
    }
    for (let i = 0; i < 8; i++) B(-4.579 + i * 1.363, -9.379, 0.183, -4.567 + i * 1.363, -4.108, 0.19, tar);
    for (const u of [-5.111, -6.466, -8.169]) B(-5.416, u, 0.183, 5.323, u + 0.013, 0.19, tar);
    B(-8.841, -3.116, 0.071, -2.212, -1.15, 0.18, ash);
    for (let j = 0; j < 9; j++) B(-8.712 + j * 0.719, -3.1, 0.172, -8.694 + j * 0.719, -1.151, 0.189, tar);
  });
  objects.push(new ObjectValue(1, 1230.058, 250.673, 0.096, 0, Elm, 6.216));
}
