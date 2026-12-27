import {
  M,
  group,
  v,
  B,
  pole,
  rod,
  plate,
  quad,
  segment,
  ash,
  shadow,
  pair,
  metal,
  lamp,
  emitter,
  letters,
  place,
} from './common.js';

import { Dice, hedge } from '../design.js';
import { waste, bikeRing } from '../../streets/equipment.js';
import { lamp as lantern } from '../legislature/porch.js';

// Survey lines 21674620 and 1119086047. The north section ties into the
// existing Wellesley intersection. Offsets run to the right going north.
const road = [
  [976.55, -295.5],
  [995.91, -281.44],
  [1005.88, -273.25],
  [1013.61, -266.17],
  [1020.13, -259.46],
  [1026.45, -252.19],
  [1033.09, -243.78],
  [1039.28, -235.05],
  [1040.85, -232.53],
  [1043.24, -228.73],
  [1046.9, -222.09],
  [1053.02, -206.13],
  [1054.95, -188.87],
  [1054.86, -176.81],
  [1054.48, -153.94],
  [1053.5, -94.86],
  [1053.07, -68.84],
];
const asphalt = new M(0x656466, 0.0222),
  grass = new M(0x64763e, 0.0217),
  stripe = new M(0xcfcfc5, 0.0214);
const sand = new M(0xbab4a9, 0.0214),
  curb = new M(0x99948e, 0.0214),
  joint = new M(0x716f69, 0.0214);
function ribbon(points) {
  const line = points.map(([x, y]) => v(x, y));
  const offsets = line.map((p, i) => {
    const u = i ? p.sub(line[i - 1]).unit() : line[1].sub(p).unit(),
      w = i + 1 < line.length ? line[i + 1].sub(p).unit() : u;
    return v(u.y + w.y, -u.x - w.x).scale(1 / (1 + u.x * w.x + u.y * w.y));
  });
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      axis = b.sub(a),
      length = axis.len();
    const p = (s, t, z) =>
      a
        .add(axis.scale(t))
        .add(offsets[i - 1].scale((1 - t) * s))
        .add(offsets[i].scale(t * s))
        .add(v(0, 0, z));
    const strip = (l, r, z, m, u = 0, t = 1) => quad(p(l, u, z), p(r, u, z), p(r, t, z), p(l, t, z), m);
    strip(-6.44, 6.44, 0.135, asphalt);
    for (const s of pair) {
      const range = (l, r, z, m, u = 0, t = 1) => strip(s > 0 ? l : -r, s > 0 ? r : -l, z, m, u, t);
      range(6.44, 6.68, 0.207, curb);
      const lo = s * 6.44;
      quad(
        p(lo, s > 0 ? 1 : 0, 0.113),
        p(lo, s > 0 ? 0 : 1, 0.113),
        p(lo, s > 0 ? 0 : 1, 0.207),
        p(lo, s > 0 ? 1 : 0, 0.207),
        curb,
      );
      range(6.68, 9.9, 0.172, joint);
      range(6.01, 6.102, 0.141, stripe);
      const count = Math.max(1, Math.round(length / 1.78));
      for (let k = 0; k < count; k++) {
        const u = (k + 0.006) / count,
          t = (k + 0.994) / count;
        range(6.68, 8.15, 0.181, sand, u, t);
        range(8.16, 9.9, 0.181, sand, u, t);
        if (k % 4 < 2) range(2.08, 2.188, 0.141, stripe, k / count, (k + 1) / count);
      }
    }
  }
}
function pavers(a, b, c, d, z, step = 1.82) {
  const p = segment([a, b], [c, d]);
  const count = Math.ceil(p.width / step);
  p.ledge(0, p.width, 0.05, z - 0.007, -1.55, 1.55, joint);
  for (let i = 0; i < count; i++) {
    const l = (p.width * i) / count + 0.008,
      r = (p.width * (i + 1)) / count - 0.008;
    for (let k = 0; k < 2; k++) p.ledge(l, r, z - 0.009, z, -1.55 + k * 1.55, 0.0 + k * 1.55 - 0.009, sand);
  }
}
function lightPost(x, y, sign) {
  const m = new M(0x777a78, 0.31);
  pole(x, y, 0.076, 0.36, 0.183, ash);
  pole(x, y, 0.33, 7.47, 0.086, m, 8);
  const end = v(x + 2.38 * sign, y, 7.69);
  rod(v(x, y, 7.19), end, 0.058, m, 6);
  rod(v(x, y, 6.46), v(x + sign * 1.52, y, 7.5), 0.031, m, 6);
  B(end.x - 0.4, y - 0.182, 7.53, end.x + 0.4, y + 0.182, 7.69, m);
  B(end.x - 0.31, y - 0.135, 7.51, end.x + 0.31, y + 0.135, 7.54, lamp);
  emitter(end, 11.32, 295, 0xffe5bf);
}
function granite(x, y, w, d) {
  const r = new Dice(Math.round(x * 37 + y));
  B(x, y, 0.07, x + w, y + d, 0.172, joint);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < Math.floor(w / 0.27); k++) {
      const l = x + k * 0.27;
      B(
        l + 0.005,
        y + (j * d) / 3,
        0.169,
        l + 0.265,
        y + ((j + 1) * d) / 3 - 0.008,
        0.189,
        new M(r.pick([0x978e82, 0xb2a598, 0xc5b8ac, 0x998982]), 0.0214),
      );
    }
}
function streetSign(x, y, name) {
  pole(x, y, 0.092, 3.45, 0.059, metal, 9);
  for (const sign of pair) {
    const f = segment([x - sign * 1.04, y + sign * 0.067], [x + sign * 1.04, y + sign * 0.067]);
    f.ledge(0, 2.08, 2.61, 3.06, -0.064, 0.052, new M(0x1d3744, 0.26));
    letters(f, name, 1.04, 2.728, 1.82, 0.213, 0.061, stripe);
  }
}
function crossing(x, y, dx) {
  for (let j = -6; j <= 6; j++) {
    if (dx) B(x + j * 0.97 - 0.27, y - 1.8, 0.138, x + j * 0.97 + 0.27, y + 1.8, 0.153, stripe);
    else B(x - 1.71, y + j * 0.87 - 0.24, 0.147, x + 1.71, y + j * 0.87 + 0.24, 0.157, stripe);
  }
}
export function crescent() {
  group('Queen’s Park Crescent East / Frost forecourt and Grosvenor');
  // Reconnect the city edge east of the legislative precinct. The public
  // walks have their own surfacing; the low distant skirt cannot be walked.
  plate(
    [
      [978.4, -314.1],
      [981.3, -189.6],
      [1021.8, -189.6],
      [1021.8, -63.7],
      [1146, -63.7],
      [1146, -275.4],
      [1089, -275.4],
      [1029, -336.2],
      [1007, -332.5],
    ],
    0.094,
    grass,
  );
  plate(
    [
      [968.1, -294.1],
      [985, -269.4],
      [1003, -274.4],
      [980, -302.5],
    ],
    0.088,
    grass,
  );
  ribbon(road);
  pavers(987.6, -304.8, 1011.8, -286.72, 0.165);
  pavers(1011.8, -286.72, 1035.2, -264.42, 0.168);
  pavers(1035.2, -264.42, 1053.4, -239.4, 0.169);
  pavers(1053.4, -239.4, 1066.58, -222.48, 0.164);
  // Frost forecourt runs up to the shallow curve and its recessed portal.
  plate(
    [
      [1010.2, -287.6],
      [1033.6, -264.1],
      [1040.6, -253.6],
      [1059.34, -275.5],
      [1038.69, -305.2],
    ],
    0.155,
    sand,
  );
  for (const p of [
    [1015.2, -292.87],
    [1042.4, -265.3],
    [1045, -269.66],
  ]) {
    const [x, y] = p;
    lantern(x, y, 0.17);
  }
  const beds = [
    [1072, -303, 25, 4],
    [1044, -309, 15, 5],
  ];
  for (const [x, y, w, d] of beds) B(x, y, 0.052, x + w, y + d, 0.082, grass);
  plate(
    [
      [1141, -195.63],
      [1141, -56.19],
      [1143.44, -24],
      [1221, -18],
      [1221, 4.65],
      [1305, 6.99],
      [1322, -137.26],
      [1301, -145.23],
      [1292, -145.52],
      [1286, -203.31],
    ],
    0.091,
    grass,
  );
  B(1056, -240.12, 0.061, 1152, -184.6, 0.101, grass);
  B(1072, -220.05, 0.098, 1289, -181.07, 0.115, grass);
  B(1054, -220.71, 0.097, 1288.6, -210.07, 0.144, asphalt);
  B(1152.27, -276.4, 0.071, 1161.56, -30.31, 0.127, asphalt);
  B(1146.27, -259, 0.083, 1167.1, -220.02, 0.105, grass);
  B(1140, -266, 0.04, 1151, -221, 0.094, grass);
  for (const y of [-222.39, -208.34]) pavers(1061.54, y, 1288.24, y, 0.177);
  for (const x of [1150.42, 1163.42]) pavers(x, -258.6, x, -32, 0.18);
  B(1065.25, -230.91, 0.092, 1143.91, -224.05, 0.141, grass);
  pavers(1109.7, -223.52, 1109.7, -230.31, 0.193);
  for (const [l, r] of [
    [1063, 1106],
    [1112, 1141],
  ])
    granite(l, -221.38, r - l, 0.73);
  for (const x of [1065.6, 1117, 1148.98, 1165.81]) crossing(x, -215.36, false);
  for (const y of [-224, -205]) crossing(1156.71, y, true);
  crossing(1054.58, -202, true);
  crossing(1053.72, -131.8, true);
  for (const x of [1088.6, 1124, 1150.13, 1181.61, 1228.15]) lightPost(x, -208.24, -1);
  for (const y of [-187, -145, -118, -74]) lightPost(1061 + (y < -150 ? 1 : 0), y, -1);
  streetSign(1148.67, -223.35, 'SURREY PL');
  streetSign(1065.29, -207.4, 'GROSVENOR ST');
  waste(1146.96, -224.15, 0.134, 0);
  pavers(986.1, -200.17, 1036, -200.17, 0.151);
  pavers(1035.93, -200.17, 1048.14, -203.1, 0.161);
  pavers(1065.91, -219.56, 1061.12, -209.08, 0.182);
  pavers(1066.45, -207.78, 1062.1, -187.81, 0.182);
  B(1061.58, -192.13, 0.05, 1066.22, -65.04, 0.153, sand);
  for (const [x, y] of [
    [1069, -114],
    [1070, -111.58],
    [1068.2, -87.71],
    [1074.5, -45.3],
  ])
    lantern(x, y, 0.119);
  for (const y of [-118.24, -86.73, -52.31, -18.64]) pavers(1062.26, y, 1080.24, y, 0.166);
  pavers(1071.92, -134.8, 1148.87, -135.12, 0.169);
  pavers(1062.1, -131.74, 1072.26, -134.88, 0.167);
  for (const x of [1124, 1136]) bikeRing(x, -136.99, 0.107, 0.21, true);
  // Limestone plinths and low hedges beneath the ground-floor sashes.
  for (const [l, r] of [
    [1081, 1106],
    [1113, 1139],
  ])
    hedge(v(l, -228.55, 0.149), v(r, -228.55, 0.149), 0.86, 0.82, 0x475a28, 12);
  for (const y of [-126.28, -92.85, -59.5, -26.16]) {
    hedge(v(1073.61, y, 0.12), v(1073.61, y + 5.26, 0.12), 0.95, 0.73, 0x576533, 12);
    hedge(v(1073.58, y + 11, 0.12), v(1073.58, y + 15.61, 0.12), 0.95, 0.74, 0x576533, 12);
  }
}
export function gardens() {
  group('Queen’s Park East / government gardens and raised planters');
  B(1141.5, -48.25, 0.058, 1311.27, 1.52, 0.102, grass);
  B(1220.57, -4.54, 0.037, 1302.46, 16.02, 0.098, grass);
  B(1219.2, 1.54, 0.069, 1305.6, 13.63, 0.14, asphalt);
  pavers(1192.1, -2.34, 1301.43, -0.69, 0.186);
  pavers(1203.86, -25.7, 1203.56, -2, 0.173);
  pavers(1149.67, -49.82, 1148.6, -15.43, 0.179);
  pavers(1150.92, -148.94, 1244.65, -148.15, 0.18);
  pavers(1244.65, -148.15, 1321.01, -146, 0.185);
  pavers(1324.82, -146.55, 1324.18, -82.7, 0.161);
  plate(
    [
      [1229.43, -145.72],
      [1316, -144.98],
      [1327.3, -139.27],
      [1327.07, -86],
      [1284, -84.25],
      [1284, -14],
      [1242, -12],
    ],
    0.113,
    grass,
  );
  B(1303.92, -149.26, 0.064, 1330.13, -78.46, 0.123, sand);
  // Complete each approach to the two-storey lobby. The landscape under
  // construction in the aerial does not establish the final joint spacing.
  pavers(1227.9, -148.53, 1226.82, -209, 0.178);
  pavers(1245.19, -151.19, 1244.22, -208.52, 0.183);
  pavers(1245.27, -164.21, 1227.61, -166.85, 0.176);
  pavers(1163.18, -76.68, 1177.61, -77.92, 0.174);
  pavers(1171.69, -58.96, 1171.72, -92.12, 0.17);
  B(1171.39,-84.01,.081,1177.29,-72.91,.189,sand);
  for(let k=0;k<6;k++){
    const y=-83.37+k*1.927;
    B(1171.41,y,.187,1177.11,y+.021,.193,joint);
  }
  B(1199.48,-196.18,.063,1205.15,-143.18,.157,sand);
  pavers(1202.41,-193.17,1186.72,-195.28,.172);
  pavers(1243.11, -5.1, 1253.29, -30.11, 0.178);
  pavers(1253.29, -30.11, 1253.11, -56.81, 0.178);
  pavers(1186, -209.23, 1186.57, -191.1, 0.174);
  pavers(1162.91, -153.31, 1176.06, -153, 0.167);
  for (let j = 0; j < 6; j++) {
    const x = 1162.2 + j * 18;
    for (const y of [-7.4, -177.3]) {
      if (y > -20 ? j === 2 : j < 3) continue;
      const l = y > -20 ? 1.92 : 3.62;
      B(x - l, y - l, 0.08, x + l, y + l, 0.52, ash);
      B(x - l + 0.2, y - l + 0.2, 0.52, x + l - 0.2, y + l - 0.2, 0.56, shadow);
      hedge(v(x - l + 0.46, y, 0.56), v(x + l - 0.46, y, 0.56), 1.03, 0.69, 0x4d6532, 19);
    }
  }
}

export function precinct() {
  group('Queen’s Park East / wing approaches and carriage court');
  // Open the centre aisle of both eastern courts. Paving leads back to
  // Surrey Place below the bridge, and to the Grosvenor crossing south.
  for (const y of [-102, -69, -36]) pavers(1117.28, y, 1149.62, y + 0.29, 0.176);
  for (const [x, y] of [
    [1136, -102],
    [1137, -69],
    [1132, -35],
  ]) {
    for (const dy of [-5.49, 5.07]) {
      B(x - 3.64, y + dy - 1.42, 0.068, x + 2.16, y + dy + 0.18, 0.264, ash);
      B(x - 3.35, y + dy - 1.29, 0.254, x + 1.88, y + dy, 0.285, grass);
      hedge(v(x - 3.16, y + dy - 0.61, 0.282), v(x + 1.69, y + dy - 0.61, 0.282), 0.69, 0.76, 0x4d5b3d, 5);
    }
  }
  pavers(1107.94, -11.16, 1108.05, -3.84, 0.178);
  pavers(1061.28, -48.26, 1061.67, -12, 0.173);
  pavers(1062.08, -135.41, 1063.26, -185.71, 0.177);
  pavers(1065.57, -196.62, 1149.69, -196.09, 0.146);
  pavers(1071.46, -136.13, 1071.34, -196.54, 0.153);
  pavers(1150.71, -195.97, 1186.63, -195.98, 0.159);
  pavers(1186.63, -194.88, 1186.72, -208.31, 0.164);
  pavers(1107.51, -135.05, 1107.12, -149.18, 0.161);
  pavers(1107.12, -149.18, 1070.94, -155.19, 0.16);
  // Charles Street has paved approaches on both sides. Keep the seams
  // below the tops of the raised doors and clear of the public sidewalks.
  for (const [x, y, n, rows, step] of [
    [1015.68, 444.47, 15, 2, 1.462],
    [1024.11, 465.493, 17, 7, 1.394],
    [1190.98, 469.12, 4, 6, 1.376],
    [1207.01, 477.99, 4, 9, 1.524],
    [1299, 138.87, 12, 6, 1.627],
  ]) {
    const grid = segment([x, y], [x + step * n, y]);
    grid.ledge(0, grid.width, 0.031, 0.168, 0, rows * step, joint);
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < n; i++)
        grid.ledge(
          i * step + 0.007,
          (i + 1) * step - 0.007,
          0.167,
          0.174,
          j * step + 0.007,
          (j + 1) * step - 0.007,
          sand,
        );
  }
  for (const [x, y] of [
    [1031.65, 447.47],
    [1024.87, 471.69],
    [1045.2, 472.09],
    [1192.88, 481.72],
    [1209.14, 479.63],
    [1303.88, 141.87],
    [1315.14, 141.937],
  ]) {
    B(x - 1.027, y - 0.49, 0.164, x + 1.027, y + 0.49, 0.687, ash);
    B(x - 0.984, y - 0.45, 0.687, x + 0.984, y + 0.45, 0.732, shadow);
    hedge(v(x - 0.779, y, 0.73), v(x + 0.779, y, 0.73), 0.802, 0.568, 0x546937, 13);
  }
  pavers(1230.66, 357.26, 1311.36, 357.76, 0.157);
  for (let i = 0; i < 10; i++) {
    const x = 1232.07 + (i + 0.5) * 7.884 + (i % 2 === 0 ? -1 : 1) * 1.744;
    pavers(x, 356.03, x, 360.146, 0.165, 1.433);
  }
  // Bridge the grass verges on Charles at the actual lobby thresholds.
  for (const [a, b, c, d] of [
    [1035.97, 462.8, 1035.88, 474.85],
    [974.1, 387.1, 963.93, 387.26],
    [994.77, 387.44, 1005.77, 386.81],
    [1232.34, 382.91, 1232.62, 373.61],
    [1310.31, 139.67, 1310.31, 150.03],
    [1191.63, 476.46, 1196.17, 476.46],
    [1207.11, 484.28, 1213.22, 484.1],
  ])
    pavers(a, b, c, d, 0.16);
  // Keep the estate paths on the public side of each threshold.
  for (const [a, b, c, d] of [
    [1063.69, 40.72, 1076.93, 40.72],
    [1066.51, 69.17, 1080.24, 69.92],
    [1065, 109.31, 1076.061, 109.49],
    [1063.29, 128.76, 1072.11, 129.04],
    [1117.29, 71.85, 1138.62, 71.78],
    [1112.64, 165.86, 1117.84, 156.2],
    [1113.21, 188.25, 1112.7, 181.56],
  ])
    pavers(a, b, c, d, 0.176, 1.37);
  // Four short paths across the verge. The municipal path remains in
  // place where it already reaches the main lane.
  for (const [x, y, u, t] of [
    [1144.25, 325.04, 1150.33, 324.61],
    [1194.56, 180.39, 1207.75, 178.55],
    [1194.7, 212.38, 1207.24, 215.41],
    [1192.71, 208.23, 1174.17, 207.79],
    [1192.38, 218.48, 1173.36, 219.36],
    [1191.8, 185.53, 1174.36, 182.65],
  ])
    pavers(x, y, u, t, 0.179, 1.24);
  for (const x of [1167.74, 1183.92, 1209.39, 1241.4]) lightPost(x, -2.24, -1);
  pavers(1244.24, 14.81, 1333.67, 16.09, 0.166);
  pavers(1316.69, 15.85, 1316.64, 22.41, 0.178);
  pavers(1289.99, 16.11, 1289.97, 23.52, 0.175);
  pavers(1171.17, 452.39, 1194.255, 453.23, 0.16);
}

// In the 2024 city orthophoto this former sales-site footprint is open
// paving. The paving rays and ring of dry jets follow the park photographs.
export function clover() {
  group('Clover Hill Park / St Basil forecourt and dry fountain');
  const x = 1310.18,
    y = 216.53;
  const surface = new M(0xbdb1a2, 0.0214),
    steel = new M(0x81817c, 0.48);
  const polar = (j, r, z) => v(x + r * Math.cos((j * Math.PI) / 24), y + r * Math.sin((j * Math.PI) / 24), z);
  plate(
    [
      [1293.1, 228.8],
      [1323, 230.01],
      [1325.91, 206.56],
      [1296.3, 204.39],
    ],
    0.137,
    surface,
  );
  for (let i = 0; i < 48; i++) {
    const p = (r, z) => polar(i, r, z),
      q = (r, z) => polar(i + 1, r, z);
    quad(p(0.03, 0.154), p(9.15, 0.154), q(9.15, 0.154), q(0.03, 0.154), i % 3 === 1 ? sand : surface);
    quad(p(9.15, 0.155), p(9.54, 0.155), q(9.54, 0.155), q(9.15, 0.155), ash);
    if (i % 3 === 0) for (const r of [3.79, 5.725]) rod(p(r, 0.149), p(r, 0.164), 0.106, steel, 9);
    if ((i >= 8 && i < 18) || (i >= 26 && i < 30) || (i >= 34 && i < 38)) {
      quad(p(9.549, 0.119), q(9.549, 0.119), q(9.549, 0.601), p(9.549, 0.601), ash);
      quad(q(10.27, 0.119), p(10.27, 0.119), p(10.27, 0.601), q(10.27, 0.601), ash);
      quad(p(9.54, 0.601), q(9.54, 0.601), q(10.28, 0.601), p(10.28, 0.601), sand);
      for (const j of [i, i + 1])
        quad(polar(j, 9.549, 0.117), polar(j, 10.27, 0.117), polar(j, 10.27, 0.601), polar(j, 9.549, 0.601), ash);
    }
  }
  pavers(1308.2, 204.55, 1303.01, 169.33, 0.145, 1.46);
  pavers(1320.04, 215.71, 1335.41, 215.64, 0.147);
  pavers(1299.51, 216.41, 1287.09, 217.5, 0.144);
  pavers(1287.09, 217.5, 1277.8, 241.83, 0.145);
}
