// North pavement in March video 25, 659–800 s. Follow the measured
// curb before it reaches the old survey cutoff just west of #74.
import { B, M, v, rod, pole, quad, segment, letters, light, ash, metal } from './common.js';
import { block } from '../../../../engine/geometry/context.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Budding, Elm, Plane, Fir } from '../../landscape/tree-sites.js';
const concrete = new M(0xb1aea5, 0.0214),
  dark = new M(0x272829, 0.382),
  iron = new M(0x393d43, 0.322),
  paver = new M(0x9b7767, 0.0215),
  joints = new M(0x786f6c, 0.0214),
  paint = new M(0xe5ad3a, 0.233),
  glass = new M(0x4c726e, -6);
function plug(x, y) {
  for (const [a, b, r] of [
    [0.05, 0.261, 0.158],
    [0.256, 0.312, 0.193],
    [0.297, 0.906, 0.136],
    [0.616, 0.732, 0.151],
    [0.91, 0.996, 0.131],
    [0.994, 1.033, 0.078],
    [1.029, 1.083, 0.036],
  ])
    pole(x, y, a, b, r, paint, 10);
  for (const s of [-1, 1]) {
    rod(v(x + 0.041 * s, y, 0.672), v(x + 0.198 * s, y, 0.672), 0.078, paint, 8);
    rod(v(x + 0.193 * s, y, 0.672), v(x + 0.218 * s, y, 0.672), 0.092, iron, 8);
  }
  block(x - 0.161, y - 0.152, x + 0.161, y + 0.152);
}
function pay(x, y) {
  B(x - 0.178, y - 0.153, 0.095, x + 0.178, y + 0.152, 1.758, dark);
  B(x - 0.191, y - 0.17, 1.667, x + 0.192, y + 0.173, 1.771, metal);
  B(x - 0.194, y - 0.116, 0.722, x - 0.176, y + 0.109, 1.58, light);
  B(x - 0.208, y - 0.082, 1.023, x - 0.172, y + 0.091, 1.231, dark);
  B(x - 0.209, y - 0.099, 1.282, x - 0.182, y + 0.107, 1.512, new M(0x097155, 0.293));
  const f = segment([x - 0.213, y - 0.108], [x - 0.213, y + 0.114]);
  letters(f, 'P', 0.111, 1.326, 0.11, 0.129, 0.007, light);
  block(x - 0.17, y - 0.15, x + 0.17, y + 0.15);
}
function shelter() {
  // Back of the glass shelter is flush with the lawn edge. Leave the
  // curb strip clear on the traffic-facing side and both ends open.
  const tin = new M(0x909899, 0.446),
    green = new M(0x61918f, 0.344);
  B(1064.778, 14.462, 0.094, 1072.461, 17.052, 0.177, concrete);
  for (const x of [1065.291, 1067.755, 1070.059, 1072.147]) {
    pole(x, 16.646, 0.175, 2.731, 0.086, tin, 8);
    rod(v(x, 16.646, 2.436), v(x, 15.127, 2.852), 0.047, tin, 6);
  }
  for (const x of [1065.381, 1072.053]) {
    B(x - 0.029, 15.625, 0.369, x + 0.036, 16.581, 2.464, glass);
    pole(x, 15.611, 0.157, 2.696, 0.048, tin, 8);
    block(x - 0.041, 15.604, x + 0.043, 16.617);
  }
  B(1065.297, 16.581, 0.375, 1072.146, 16.638, 2.537, glass);
  B(1065.022, 15.011, 2.693, 1072.363, 16.946, 2.774, green);
  B(1065.001, 14.987, 2.656, 1072.376, 15.084, 2.783, tin);
  block(1065.231, 16.536, 1072.181, 16.793);
  for (const x of [1066.14, 1070.36]) B(x - 0.079, 16.13, 0.151, x + 0.084, 16.419, 0.625, iron);
  B(1065.938, 15.97, 0.617, 1070.639, 16.445, 0.676, tin);
  for (const x of [1064.102, 1073.478]) {
    pole(x, 15.53, 0.128, 0.983, 0.317, iron, 10);
    pole(x, 15.53, 0.978, 1.083, 0.345, metal, 10);
    block(x - 0.307, 15.23, x + 0.312, 15.823);
  }
  // Tactile edge at the stop, followed by a broken brick utility strip.
  B(1065.324, 11.96, 0.103, 1090.088, 12.454, 0.178, paint);
  for (let i = 0; i < 37; i++) B(1065.553 + i * 0.667, 11.982, 0.171, 1065.569 + i * 0.667, 12.439, 0.183, joints);
}
function letterBoard(x, y, name) {
  const f = segment([x + 0.604, y + 0.197], [x - 0.607, y - 0.202]);
  f.ledge(0, f.width, 0.47, 1.683, -0.087, 0.048, light);
  for (const u of [0.048, f.width - 0.048]) f.ledge(u - 0.028, u + 0.028, 0.027, 1.752, -0.073, 0.066, iron);
  f.ledge(0, f.width, 1.372, 1.415, 0.038, 0.086, metal);
  letters(f, name, f.width * 0.5, 1.058, 1.021, 0.105, 0.068, iron);
}
// The separated track runs past the chapel, ending in a shallow
// ramp at the school driveway. Beyond it, the two lines become dashed.
// Walk #25, 665 / 683 / 725 / 737 / 746 / 776 s.
function cycleStrip(f) {
  const w = f.width,
    end = f.o.x + w;
  if (f.o.x < 1179) {
    const first = f.o.x < 1072,
      final = end > 1179;
    const a = first ? 1.165 : 0,
      b = final ? w - 6.721 : w;
    const path = new M(0x908c89, 0.0213);
    f.ledge(a, b, 0.068, 0.153, -1.717, -0.031, path);
    f.ledge(a, b, 0.071, 0.21, -1.927, -1.722, concrete);
    f.ledge(a, b, 0.118, 0.162, -2.299, -2.176, light);
    for (const q of [a, b]) {
      if (q === a ? !first : !final) continue;
      const u = q === a ? q - 1.11 : q + 1.151;
      const p = [
        [u, 0.133],
        [q, 0.208],
      ].sort((a, b) => a[0] - b[0]);
      const [l, z] = p[0],
        [r, h] = p[1];
      quad(f.at(l, z, -1.935), f.at(r, h, -1.935), f.at(r, h, -1.718), f.at(l, z, -1.718), concrete);
    }
    for (let i = a + 2.67; i < b - 0.151; i += 3.154) f.ledge(i, i + 0.021, 0.191, 0.214, -1.935, -1.721, joints);
    for (let i = a + 4.853; i < b - 0.493; i += 9.8) {
      f.ledge(i - 0.22, i + 0.221, 0.137, 0.162, -1.665, -1.456, iron);
      for (let j = 0; j < 4; j++)
        f.ledge(i - 0.185 + j * 0.099, i - 0.16 + j * 0.099, 0.151, 0.169, -1.65, -1.465, concrete);
    }
  }
  if (end > 1178) {
    const a = Math.max(0, w - (end - 1179.034)),
      b = Math.min(w, 1194.92 - f.o.x);
    for (const d of [-0.297, -2.058]) {
      for (let i = a; i < b - 0.144; i += 0.714) f.ledge(i, i + 0.349, 0.109, 0.148, d - 0.162, d, light);
    }
    if (b < w) {
      f.ledge(Math.max(b, 0), w, 0.106, 0.149, -2.288, -2.167, light);
      f.ledge(Math.max(b, 0), w, 0.106, 0.148, -2.671, -2.56, light);
    }
  }
}
function cyclePaint(x, y) {
  const white = new M(0xd6d3c7, 0.25);
  // Westbound stencil at the return to a painted track.
  const p = (u, t) => v(x + u, y + t, 0.163);
  for (const a of [-0.584, 0.592]) {
    const q = (i) => p(a + 0.264 * Math.cos((Math.PI * i) / 6), -0.122 + 0.23 * Math.sin((Math.PI * i) / 6));
    for (let i = 0; i < 12; i++) rod(q(i), q(i + 1), 0.033, white, 4);
  }
  for (const [a, b, c, d] of [
    [-0.584, -0.12, -0.372, 0.327],
    [-0.419, 0.187, 0.219, 0.166],
    [0.075, -0.173, 0.262, 0.35],
    [0.075, -0.173, 0.586, -0.128],
    [-0.416, 0.185, 0.083, -0.154],
    [0.193, 0.307, 0.392, 0.317],
    [0.286, 0.24, 0.574, -0.121],
    [-1.52, -0.04, -2.457, -0.04],
    [-2.486, -0.04, -2.148, 0.184],
    [-2.497, -0.04, -2.17, -0.258],
  ])
    rod(p(a, b), p(c, d), 0.037, white, 4);
}
function stretch(a, b) {
  const f = segment(a, b),
    w = f.width;
  cycleStrip(f);
  f.ledge(-0.009, w + 0.012, 0.086, 0.173, -0.015, 2.624, joints);
  const n = Math.round(w / 1.702);
  for (let j = 0; j < n; j++) {
    const x = (j * w) / n,
      t = x + w / n;
    f.ledge(x + 0.008, t - 0.009, 0.167, 0.184, 0.394, 2.617, concrete);
    for (let k = 0; k < 5; k++) f.panel(x + ((t - x) * k) / 5, x + ((t - x) * (k + 1)) / 5, 0.085, 0.163, 0.007, ash);
    for (let k = 0; k < 4; k++) {
      const u = x + ((t - x) * k) / 4;
      quad(
        f.at(u + 0.009, 0.178, 0.016),
        f.at(u + (t - x) / 4 - 0.008, 0.178, 0.016),
        f.at(u + (t - x) / 4 - 0.008, 0.178, 0.383),
        f.at(u + 0.009, 0.178, 0.383),
        paver,
      );
    }
  }
  f.ledge(0, w, 0.063, 0.19, -0.036, 0.012, ash);
}
export function wellesleyWalk() {
  const points = [
    [1071.386, 12.349],
    [1094.12, 12.449],
    [1148.361, 12.68],
    [1185.39, 13.52],
    [1206.32, 13.91],
    [1244.206, 13.666],
  ];
  for (let i = 1; i < points.length; i++) stretch(points[i - 1], points[i]);
  shelter();
  cyclePaint(1189.19, 12.453);
  cyclePaint(1076.436, 11.454);
  plug(1121.532, 12.914);
  pay(1131.223, 12.947);
  B(1109.582, 15.124, 0.066, 1120.152, 18.408, 0.194, concrete);
  B(1119.371, 15.301, 0.057, 1122.449, 20.892, 0.591, light);
  B(1119.457, 15.414, 0.564, 1122.332, 20.792, 0.623, new M(0x5d4539, 0.0217));
  B(1104.284, 15.245, 0.067, 1108.018, 19.971, 0.572, light);
  B(1104.395, 15.367, 0.537, 1107.891, 19.882, 0.632, new M(0x5a4136, 0.0217));
  letterBoard(1160.112, 17.789, 'REGIS COLLEGE');
  for (const [x, y] of [
    [1081.071, 12.69],
    [1118.154, 12.828],
    [1141.715, 12.963],
    [1173.318, 13.538],
    [1198.747, 14.152],
    [1219.443, 14.11],
    [1240.124, 13.882],
  ]) {
    pole(x, y, 0.075, 7.792, 0.093, ash, 8);
    pole(x, y, 0.074, 0.726, 0.139, iron, 8);
    const p = v(x, y, 7.277),
      q = v(x + 0.097, y - 2.317, 7.934);
    rod(p, q, 0.043, metal, 6);
    B(q.x - 0.116, q.y - 0.226, q.z - 0.09, q.x + 0.141, q.y + 0.391, q.z + 0.032, ash);
    block(x - 0.136, y - 0.128, x + 0.136, y + 0.128);
  }
  for (const [x, y] of [
    [1072.608, 13.398],
    [1103.661, 13.977],
    [1174.652, 14.937],
    [1225.867, 14.922],
  ]) {
    pole(x, y, 0.162, 0.193, 0.369, joints, 14);
    pole(x, y, 0.189, 0.2, 0.311, iron, 14);
    for (let j = -3; j <= 3; j++) {
      const w = 0.069 * (4 - Math.abs(j) * 0.57);
      B(x - w, y + j * 0.062 - 0.012, 0.194, x + w, y + j * 0.062 + 0.009, 0.204, metal);
    }
  }
  for (const [x, y, t, h] of [
    [1128.141, 18.673, Plane, 6.661],
    [1133.979, 18.706, Budding, 6.711],
    [1141.924, 18.921, Elm, 6.145],
    [1149.524, 18.708, Plane, 6.448],
    [1187.695, 18.013, Budding, 6.631],
    [1195.53, 18.235, Fir, 6.424],
    [1203.776, 18.678, Plane, 8.425],
    [1214.77, 18.438, Fir, 8.249],
    [1235.464, 19.295, Elm, 9.772],
  ])
    objects.push(new ObjectValue(1, x, y, 0.122, 0, t, h));
}
