import { approachPlants } from './frye.js';
import { eastHedges } from './lane.js';
// 201, 744–816 s. The service drive widens at the bike parking and
// narrows into the path through Gate House. Keep both cross aisles free.
import { B, v, Y, Z, M, quad, tri, rod, pole, ring, span } from './stone.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Tree } from '../../landscape/grove.js';
import { BlueSpruce, Budding, Plane, Elm, Crimson } from '../../landscape/tree-sites.js';
import { inscription, emitter, lamp } from '../bloor/detail.js';
import { Dice, place } from '../design.js';
import { polar, prototype } from '../botany.js';
import { softscapeHedge } from '../botany-props.js';
import { block } from '../../../../engine/geometry/context.js';

const mortar = new M(0x665d59, 0.0212),
  coping = new M(0xaaa39a, 0.0212),
  dark = new M(0x23262a, 0.45),
  gravel = new M(0x555242, 0.0218),
  grey = new M(0x94918b, 0.0222),
  enamel = new M(0xe6e0d0, 0.27);
function wall(a, b, top = 0.473) {
  span(a, b, (w) => {
    B(0, -0.117, 0.056, w, 0.117, top - 0.116, mortar);
    const n = Math.ceil(w / 1.214);
    for (let i = 0; i < n; i++) {
      const x = (w * i) / n,
        t = (w * (i + 1)) / n;
      B(x + 0.007, -0.16, top - 0.118, t - 0.007, 0.165, top, coping);
      B(x + 0.009, -0.127, 0.153, t - 0.007, 0.128, top - 0.143, new M(i % 2 ? 0x857973 : 0x968c7d, 0.0216));
    }
  });
}
function post(x, y, z) {
  const p = (h) => v(x, y, z + h);
  for (const [a, b, r, q] of [
    [0, 0.078, 0.184, 0.184],
    [0.078, 0.74, 0.116, 0.076],
    [0.74, 0.879, 0.123, 0.089],
    [0.879, 3.549, 0.064, 0.051],
    [3.547, 3.651, 0.12, 0.09],
    [3.65, 3.816, 0.087, 0.17],
    [4.302, 4.496, 0.297, 0.082],
    [4.49, 4.598, 0.073, 0.025],
  ])
    rod(p(a), p(b), r, dark, 8, q);
  rod(p(3.806), p(4.314), 0.153, lamp, 6, 0.247);
  for (let j = 0; j < 6; j++) {
    const u = polar((j * Math.PI) / 3);
    rod(p(3.78).add(u.scale(0.153)), p(4.323).add(u.scale(0.249)), 0.017, dark, 5);
  }
  pole(x, y, z + 4.286, z + 4.33, 0.277, dark, 6);
  emitter(p(3.937), 9.15, 12.9, 0xffdda1, 3);
  block(x - 0.112, y - 0.112, x + 0.112, y + 0.112);
}
function sign(x, y, caption) {
  B(x - 0.337, y - 0.069, 0.651, x + 0.337, y + 0.054, 1.487, enamel);
  B(x - 0.338, y - 0.079, 1.351, x + 0.334, y + 0.043, 1.499, dark);
  for (const s of [-0.337, 0.337]) pole(x + s, y, 0.127, 1.536, 0.022, dark, 7);
  inscription(caption, x - 0.288, y - 0.082, 1.386, 0.553, 0.066, enamel);
  for (const [z, w] of [
    [1.24, 0.331],
    [1.193, 0.425],
    [1.147, 0.37],
    [0.993, 0.453],
    [0.945, 0.241],
    [0.827, 0.481],
  ])
    B(x - 0.213, y - 0.078, z, x - 0.213 + w, y - 0.068, z + 0.018, mortar);
}

export function forecourt() {
  // Two curb lines break at the mid-stair landing. The flower strips
  // are tapered to follow the corner rather than filling the forecourt.
  for (const [a, b, c] of [
    [1032.012, 1046.983, 366.288],
    [1054.369, 1072.58, 366.76],
  ]) {
    wall([a, c], [b, c], 0.525);
    B(a, c + 0.115, 0.086, b, c + 3.668, 0.469, gravel);
    for (const x of [a, b]) wall([x, c], [x, c + 3.71], 0.521);
  }
  wall([1072.58, 366.76], [1078.505, 368.683], 0.522);
  wall([1078.505, 368.683], [1078.832, 378.38], 0.52);
  B(1074.162, 368.68, 0.082, 1078.683, 378.312, 0.469, gravel);
  quad(
    v(1072.58, 366.769, 0.469),
    v(1078.504, 368.676, 0.469),
    v(1078.512, 369.982, 0.469),
    v(1072.58, 370.428, 0.469),
    gravel,
  );
  // Low stone plinth of the central cross-campus footpath.
  for (const s of [-1, 1]) {
    const z = 0.439;
    const a = [1086.613, 368.373 + s * 2.317],
      b = [1115.126, 368.101 + s * 2.317];
    wall(a, b, z);
    B(
      1086.531,
      Math.min(a[1], b[1]) + (s > 0 ? 0.076 : -0.49),
      0.089,
      1114.825,
      Math.max(a[1], b[1]) + (s > 0 ? 0.49 : -0.076),
      0.269,
      new M(0x576831, 0.0217),
    );
  }
  const sand = new M(0xaca69f, 0.0212);
  quad(
    v(1086.607, 366.11, 0.201),
    v(1115.189, 365.85, 0.201),
    v(1115.189, 370.35, 0.201),
    v(1086.607, 370.618, 0.201),
    sand,
  );
  for (const s of [-1, 1]) {
    const y = 368.373 + s * 2.317;
    wall([1086.666, y], [1086.706, y + s * 6.877], 0.439);
  }
  B(1086.327, 362.366, 0.079, 1086.743, 363.816, 0.197, mortar);
  place(v(1086.658, 363.14), Y, () => sign(0, 0, 'BURWASH'));
  B(1032.441, 353.898, 0.093, 1040.534, 362.242, 0.204, sand);
  B(1040.517, 357.716, 0.092, 1076.377, 362.188, 0.202, sand);
  for (let i = 0; i < 17; i++) {
    const x = 1032.505 + i * 2.593;
    B(x, 357.728, 0.201, x + 0.012, 362.161, 0.207, mortar);
  }
  for (const [x, y] of [
    [1082.442, 367.342],
    [1057.036, 362.011],
  ])
    pole(x, y, 0.191, 0.228, 0.256, dark, 12);
  for (const x of [1046.392, 1054.957]) post(x, 352.714, 0.163);
  for (const [x, y] of [
    [1057.169, 359.649],
    [1116.875, 374.321],
    [1117.374, 361.201],
  ])
    post(x, y, 0.148);
  for (const [x, y] of [
    [1081.563, 367.079],
    [1052.751, 360.092],
    [1039.436, 360.721],
  ]) {
    B(x - 0.287, y - 0.287, 0.101, x + 0.287, y + 0.287, 0.173, mortar);
    for (let j = 0; j < 8; j++)
      B(x - 0.261 + j * 0.067, y - 0.269, 0.173, x - 0.24 + j * 0.067, y + 0.272, 0.183, dark);
  }
  sign(1046.109, 365.983, 'VICTORIA');
  sign(1055.204, 366.453, 'OLD VIC');
  // This separate pair of light concrete walls belongs to the walk
  // leading past Frye Hall, not to the sandstone portal above it.
  for (const s of [-1, 1]) {
    const x = 1050.915 + s * 1.242;
    B(x - 0.123, 350.22, 0.091, x + 0.122, 352.525, 0.421, coping);
    B(x - 0.145, 350.211, 0.419, x + 0.144, 352.535, 0.503, enamel);
    wall([x, 352.559], [x + s * 6.446, 352.649], 0.444);
  }
  // Ring racks at Northrop Frye. Retain the existing row closest to
  // the library and keep a clear approach from the raised ramp.
  B(1034.169, 355.466, 0.071, 1039.596, 357.245, 0.174, grey);
  for (let i = 0; i < 4; i++) {
    const x = 1035.231 + i * 1.018;
    pole(x, 356.427, 0.127, 1.013, 0.032, new M(0x939391, 0.514), 7);
    ring(v(x, 356.427, 0.632), Y, Z, 0.345, 0.022, new M(0x9c9b96, 0.546), 13);
  }
}

export function planting() {
  block(1239.002,232.076,1239.210,232.284);
  // Re-site the procedural grid on the two lawns according to the 2024
  // ortho and the spring walk. The two original specimens on the east
  // steps stood directly across the paired arches.
  const offsets = [
    [1113.77, 485.64, 1113.34, 488.902, Plane, 9.877],
    [1114.56, 477, 1113.97, 474.691, Budding, 7.49],
    [1234.98, 450.66, 1236.927, 446.146, Plane, 8.912],
    [1084.07, 387.9, 1098.41, 397.22, Elm, 17.52],
    [1085.27, 380.61, 1081.323, 370.31, BlueSpruce, 7.32],
    [1093.69, 372.88, 1108.16, 383.41, Plane, 12.55],
    [1106.14, 364.33, 1106.62, 353.471, Elm, 15.52],
    [1097.48, 363.46, 1094.61, 352.21, Plane, 10.22],
    [1088.84, 364.14, 1087.71, 350.14, Budding, 4.87],
    [1081.9, 355.59, 1079.41, 354.76, Budding, 5.61],
    [1088.9, 353.97, 1075.14, 352.71, Budding, 4.27],
    [1114.95, 376.88, 1100.44, 411.69, Elm, 13.68],
    [1111.98, 386.23, 1107.78, 389.476, Budding, 9.31],
    [1086.64, 423, 1083.396, 411.878, Budding, 5.37],
    [1095.3, 422.96, 1090.53, 413.317, Plane, 12.57],
    [1067.63, 429.61, 1064.91, 418.214, Budding, 5.12],
  ];
  for (const item of objects) {
    if (item.tag === 1 && Math.hypot(item.x - 998.79, item.y - 389.58) < 0.016) {
      item.x = 997.981;
      item.y = 394.112;
    }
    if (item.tag === 1 && Math.hypot(item.x - 1056.97, item.y - 467.41) < 0.016) {
      item.k = Plane;
      item.w = 4.112;
      item.x = 1061.429;
    }
    if (item.tag === 1 && Math.hypot(item.x - 1004.1, item.y - 384.21) < 0.018) {
      item.x = 1003.715;
      item.y = 382.23;
    }
    if (item.tag !== 1 && item.tag !== 2) continue;
    if (item.x < 1065 || item.x > 1236 || item.y < 350 || item.y > 490) continue;
    const target = offsets.find(([x, y]) => Math.abs(x - item.x) < 0.015 && Math.abs(y - item.y) < 0.015);
    if (target) Object.assign(item, { tag: 1, x: target[2], y: target[3], k: target[4], w: target[5] });
  }
  for (const [x, y, z, model, h] of [
    // The north driveway meets the entrance path at the old planting
    // point. Keep the spruce in the turf wedge south of the walk.
    [1239.106, 232.18, 0.095, BlueSpruce, 6.994],
    [1258.679, 236.97, 0.113, Plane, 3.728],
    [1123.152, 468.134, 0.998, Crimson, 3.143],
    [1194.87, 446.236, 0.227, Budding, 8.413],
    [1212.031, 446.013, 0.227, Budding, 9.049],
    [1226.934, 445.939, 0.225, Budding, 8.962],
    [1248.941, 445.967, 0.187, Plane, 7.831],
  ])
    objects.push(new ObjectValue(1, x, y, z, 0, model, h));
  for (const [x, y] of [
    [1037.311, 368.716],
    [1043.961, 368.391],
    [1075.208, 370.73],
  ])
    objects.push(new ObjectValue(1, x, y, 0.467, 0, Budding, 4.51));
}

// One small tulip group has alternate leaf folds and cup-shaped blooms.
// The distant mesh keeps the flower colours and a reduced fan of leaves.
function tulip(type, fine) {
  const d = new Dice(427 * type + 331),
    stem = new M(0x385428, 0.0217);
  for (let i = 0; i < 5; i++) {
    let root = polar(i * 2.4).scale(i === 0 ? 0 : d.sample(0.147, 0.227)),
      h = d.sample(0.291, 0.432);
    const tip = root.add(Z.scale(h)).add(polar(i).scale(0.067));
    const flower = new M(
      d.pick(type ? [0xe5b632, 0xe15f25, 0xc42726] : [0xb52324, 0xcc372d, 0xdc3c32, 0xee9b26]),
      0.0217,
    );
    if (fine) rod(root, tip, 0.005, stem, 4);
    for (let j = 0; j < (fine ? 4 : 2); j++) {
      const dir = polar(i * 1.9 + j * 1.63),
        w = Z.cross(dir).scale(0.037);
      const mid = root.add(dir.scale(0.076)).add(Z.scale(0.133));
      const end = root.add(dir.scale(0.167)).add(Z.scale(h * 0.617));
      const l = new M(d.pick([0x44682c, 0x38542a, 0x72853d]), 0.0217);
      quad(root, mid.sub(w), end, mid.add(w), l);
      quad(root, mid.add(w), end, mid.sub(w), l);
    }
    const cap = (k, r, t) => tip.add(polar(k * Math.PI * 0.4).scale(r)).add(Z.scale(t));
    for (let j = 0; j < 5; j++) {
      const a = cap(j, 0.043, 0.071),
        b = cap(j + 1, 0.043, 0.071);
      tri(tip, b, a, flower);
      tri(a, b, tip.add(Z.scale(0.032)), flower);
      if (fine) tri(b, a, cap(j + 0.5, 0.052, 0.094), flower);
    }
  }
}
export function gardenBeds(grove) {
  // The mature tree is inside Flahiff’s raised stone planter. The
  // planter owns its collider, so the normal ground filter rejects it.
  grove.placements.push(new Tree(Plane, v(1237.793, 116.322, 0.906), 0.933, 1.064, 1.106, 37));
  const blooms = [0, 1].map((k) => prototype(grove, (f) => tulip(k, f)));
  const bush = [0, 1].map((k) => prototype(grove, (f) => softscapeHedge(k, f)));
  eastHedges(grove, bush);
  approachPlants(grove, bush, blooms);
  const d = new Dice(139272);
  for (let i = 0; i < 18; i++) {
    const x = 1240.126 + i * 0.942,
      y = 239.079 - i * 0.263;
    grove.placements.push(new Tree(bush[d.next() % 2], v(x, y, 0.117), -0.28, 1.152, d.sample(1.229, 1.962), 24));
  }
  for (let i = 0; i < 9; i++) {
    const x = 1260.127 + i * 0.262,
      y = 244.057 + i * 0.933;
    grove.placements.push(new Tree(bush[d.next() % 2], v(x, y, 0.118), 1.29, 1.205, d.sample(1.571, 2.624), 26));
  }
  for (const [a, b, y, z, scale] of [
    [1236.422, 1240.654, 113.536, 0.909, 1.262],
    [1236.392, 1240.771, 118.73, 0.909, 1.313],
    [1240.541, 1241.261, 116.288, 0.909, 1.531],
    [1268.792, 1274.11, 109.241, 0.167, 2.272],
    [1224.772, 1246.546, 140.615, 0.081, 1.969],
    [1257.728, 1280.316, 141.761, 0.082, 1.918],
    [1250.203, 1254.145, 143.682, 0.088, 1.216],
    [1234.273, 1237.21, 108.77, 0.123, 1.669],
    [1151.217, 1155.868, 138.667, 0.179, 1.412],
    [1179.811, 1199.531, 137.776, 0.106, 1.655],
    [1104.881, 1107.906, 15.918, 0.636, 1.223],
    [1119.967, 1122.633, 15.983, 0.618, 1.317],
    [1139.111, 1151.788, 16.256, 0.107, 1.462],
    [1155.167, 1175.817, 16.995, 0.094, 1.498],
    [1176.696, 1181.286, 17.348, 0.078, 1.381],
    [1122.235, 1126.69, 467.223, 0.998, 1.224],
    [1122.267, 1126.723, 468.568, 0.998, 1.371],
    [1132.012, 1142.419, 465.668, 0.538, 0.911],
    [1189.553, 1198.729, 445.594, 0.222, 1.483],
    [1210.013, 1214.438, 445.609, 0.222, 1.58],
  ])
    for (let x = a; x < b; x += 0.798)
      grove.placements.push(new Tree(bush[d.next() % 2], v(x, y, z), 0, 0.982, scale * d.sample(0.882, 1.114), 22));
  for (let y = 481.131; y < 497.758; y += 0.952)
    grove.placements.push(
      new Tree(bush[d.next() % 2], v(1135.301, y, 0.58), Math.PI * 0.5, 1.307, d.sample(1.012, 1.334), 25),
    );
  for (const x of [1201.692, 1208.307]) {
    for (let j = 0; j < 4; j++) {
      const p = polar(j * Math.PI * 0.5)
        .scale(0.278)
        .add(v(x, 446.146, 1.104));
      grove.placements.push(new Tree(blooms[j % 2], p, j * 0.884, 1.177, d.sample(1.31, 1.732), 23));
    }
    grove.placements.push(new Tree(bush[d.next() % 2], v(x, 446.146, 1.102), Math.PI * 0.5, 0.694, 1.956, 24));
  }
  for (let x = 1060.527; x < 1072.44; x += 0.977) {
    grove.placements.push(new Tree(bush[d.next() % 2], v(x, 468.242, 0.612), 0, 1.181, d.sample(2.789, 3.947), 22));
  }
  for (const [a, b, y] of [
    [1071.22, 1081.866, 329.176],
    [1091.942, 1099.481, 329.607],
  ]) {
    for (let x = a; x < b; x += 0.841)
      grove.placements.push(new Tree(bush[d.next() % 2], v(x, y, 0.131), 0, 1.136, d.sample(1.003, 2.091), 24));
    for (let x = a; x < b; x += 0.644)
      grove.placements.push(
        new Tree(blooms[d.next() % 2], v(x, y + 0.817, 0.129), d.sample(0, 6.28), 1.047, 0.947, 18),
      );
  }
  for (let i = 0; i < 10; i++)
    grove.placements.push(new Tree(blooms[i % 2], v(1081.37, 330.092 + i * 0.576, 0.161), i * 0.647, 1, 0.974, 19));
  // Pockets along the low wall at Carr, in the TST garden, and to
  // the left of the Charles Street entrance to Birge-Carnegie.
  for (const [x, y, n, turn, scale] of [
    [1236.588, 184.602, 9, true, 1.727],
    [1236.642, 192.411, 4, true, 1.328],
    [1236.284, 199.779, 11, true, 1.543],
    [1232.718, 214.297, 8, true, 1.468],
    [1091.264, 203.688, 9, true, 2.178],
    [1092.249, 217.216, 7, true, 2.304],
    [1078.423, 229.769, 4, true, 1.932],
    [1074.125, 229.936, 3, true, 2.511],
    [1080.411, 228.859, 10, false, 1.793],
    [1081.791, 199.834, 9, false, 1.816],
    [1069.919, 36.013, 5, true, 3.161],
    [1068.517, 43.817, 3, false, 2.641],
    [1115.972, 162.036, 8, true, 3.14],
    [1117.323, 166.859, 4, false, 2.503],
    [1069.637, 116.174, 7, true, 1.265],
    [1071.163, 119.213, 5, true, 1.412],
    [1069.961, 131.01, 7, true, 1.014],
    [1069.589, 123.622, 5, true, 1.143],
    [989.521, 443.433, 7, false, 1.181],
  ])
    for (let i = 0; i < n; i++) {
      const at = v(
        x + (turn ? d.sample(-0.072, 0.079) : i * 0.838),
        y + (turn ? i * 0.853 : d.sample(-0.061, 0.055)),
        0.092,
      );
      grove.placements.push(
        new Tree(bush[d.next() % 2], at, turn ? Math.PI * 0.5 : 0, 1.076, scale * d.sample(0.912, 1.124), 23),
      );
    }
  for (const [a, b, y] of [
    [1032.482, 1046.403, 366.297],
    [1054.841, 1072.224, 366.76],
    [1072.918, 1077.621, 366.915],
  ]) {
    const line = (x) => (a > 1072 ? y + (x - a) * 0.337 : y);
    for (let x = a; x < b; x += 0.557) {
      const y = line(x);
      grove.placements.push(
        new Tree(
          blooms[d.next() % 2],
          v(x, y + d.sample(0.362, 0.742), 0.47),
          d.sample(0, 6.28),
          1.12,
          d.sample(0.78, 1.127),
          20,
        ),
      );
      if (x < b - 0.13)
        grove.placements.push(
          new Tree(
            blooms[d.next() % 2],
            v(x + 0.19, y + d.sample(0.884, 1.145), 0.47),
            d.sample(0, 6.28),
            0.971,
            d.sample(0.8, 1.05),
            20,
          ),
        );
    }
    for (let x = a; x < b; x += 0.83)
      grove.placements.push(
        new Tree(bush[d.next() % 2], v(x, line(x) + 1.698, 0.467), 0, 1.01, d.sample(0.566, 1.09), 25),
      );
  }
  for (let y = 370; y < 378; y += 0.87)
    grove.placements.push(new Tree(bush[1], v(1078.118, y, 0.462), Math.PI * 0.5, 0.972, 1.022, 26));
  // The residence faces the spring beds. Keep the paths in the
  // Goldring garden open on both sides of the L-shaped plantings.
  for (const [x, y, n, turn] of [
    [1029.241, 500.294, 12, false],
    [1037.021, 496.21, 13, true],
    [1028.981, 504.608, 8, false],
    [1035.177, 504.619, 7, false],
    [1039.426, 504.661, 7, false],
    [1041.251, 500.317, 9, true],
    [1045.496, 496.424, 27, true],
    [1043.423, 508.316, 5, false],
  ])
    for (let j = 0; j < n; j++) {
      const s = j * 0.427,
        r = d.sample(-0.17, 0.178);
      const pos = v(x + (turn ? r : s), y + (turn ? s : r), 0.201);
      grove.placements.push(new Tree(blooms[0], pos, d.sample(0, 6.281), 1.072, d.sample(0.612, 0.911), 20));
    }
  for (const [x, y] of [
    [1029.23, 497.299],
    [1031.38, 501.505],
    [1039.183, 505.587],
    [1043.736, 506.027],
    [1043.907, 497.439],
  ]) {
    for (let j = 0; j < 6; j++) {
      const p = polar((j * Math.PI) / 3)
        .scale(0.357)
        .add(v(x, y, 0.19));
      grove.placements.push(new Tree(blooms[0], p, j * 0.91, 0.921, d.sample(0.664, 0.911), 20));
    }
  }
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 4; k++) {
      const x = 1059.134 - 0.264 * (j * 6.102 + 0.902 + k * 0.911),
        y = 501.721 + 0.964 * (j * 6.102 + 0.902 + k * 0.911);
      grove.placements.push(new Tree(bush[j % 2], v(x, y, 0.229), 1.84, 1.11, d.sample(0.781, 1.341), 23));
    }
}
