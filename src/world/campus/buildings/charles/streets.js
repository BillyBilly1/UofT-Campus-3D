// Local walks, end of Charles and Sultan, between the four surveyed blocks.
// Bloor and the road west of 1193 already have their own traffic surfaces.
import { quad } from '../../core/geometry.js';
import { cutSlab } from '../../streets/survey-cuts.js';
import { origin, along, across, irwinCut } from '../../../../simulation/campus/irwin.js';
import { hedge } from '../design.js';
import { Tree } from '../../landscape/grove.js';
import { Linden, Plane, Sugar, Elm } from '../../landscape/tree-sites.js';
import { block } from '../../../../engine/geometry/context.js';
import {
  M,
  B,
  v,
  X,
  Y,
  place,
  rod,
  inscription,
  ash,
  stone,
  lead,
  cream,
  brass,
  lamp,
  iron,
  teal,
  emitter,
  group,
} from './parts.js';
const asphalt = new M(0x535355, 0.0213),
  cement = new M(0xb6aea2, 0.0214),
  white = new M(0xe2dfd0, 0.121),
  paint = new M(0x31577d, 0.32);
const pits = [
  [1195.19, 561.44],
  [1195.32, 566.16],
  [1195.18, 575.33],
  [1195.22, 581.71],
  [1208.16, 560.62],
  [1208.19, 571.51],
  [1208.12, 579.92],
  [1208.18, 528.19],
  [1208.19, 521.14],
  [1219.72, 539.96],
  [1231.89, 539.97],
  [1259.18, 462.11],
  [1265.08, 462.14],
  [1274.15, 462.14],
  [1282.64, 462.14],
  [1287.54, 462.14],
  [1277.44, 462.12],
  [1319.3, 480.42],
  [1319.43, 489.14],
  [1319.41, 532.08],
  [1319.36, 541.61],
  [1332.04, 95.53],
  [1332.02, 112.31],
  [1331.97, 131.43],
  [1329.21, 181.29],
  [1328.96, 203.23],
  [1328.16, 226.63],
  [1325.6, 310.23],
];
const eastPits = [
  [1356.22, 91.22],
  [1356.18, 99.11],
  [1356.05, 132.86],
  [1355.96, 140.49],
  [1353.34, 171.84],
  [1352.44, 209.2],
  [1352.31, 216.37],
  [1353.17, 247.4],
  [1353.04, 270.56],
  [1348.01, 307.45],
  [1347.88, 347.11],
  [1344.76, 389.34],
  [1344.56, 401.3],
  [1344.89, 428.8],
  [1344.68, 437.83],
  [1345.25, 482.35],
  [1345.31, 511.6],
  [1345.07, 535.73],
  [1345.27, 562.88],
  [1345.19, 585.17],
  [1345.13, 601.76],
];
pits.push(
  ...eastPits,
  [1418, 165.18],
  [1434.42, 165.1],
  [1456.21, 164.11],
  [1423.36, 246.99],
  [1430.91, 244.21],
  [1439.1, 240.11],
  // Keep the Irwin grate on the planting strip, clear of no. 26's stairs.
  [1443.246, 238.664],
  [1454.42, 234.89],
  [1426.18, 297.44],
  [1443.73, 297.54],
  // Young trees in the grates between the Burano stone front and Bay.
  [1337.54, -234.22],
  [1337.46, -242.83],
  [1337.58, -248.11],
  [1337.53, -257.66],
  [1337.63, -266.31],
  [1337.43, -275.19],
  [1335.21, -287.81],
  [1333.75, -296.43],
  [1358.63, -229.48],
  [1358.31, -264.75],
  [1357.85, -281.05],
  [1356.56, -294.31],
);
// College Street and the fire memorial. The street trees are separate
// from the lawn clusters. Clear the camera axis through the two plazas.
const collegeTrees = [
  [1017.54, -349.42, 0.69],
  [1013.75, -369.28, 0.617],
  [1002.33, -371.74, 0.648],
  [1019.19, -363.84, 0.631],
  [1014.48, -340.42, 0.597],
  [1006.77, -371.62, 0.403],
  [919.94, -436.712, 0.64],
  [909.22, -437.94, 0.58],
  [917.38, -466.33, 0.606],
  [913.41, -475.978, 0.58],
  [903.782, -437.95, 0.52],
  [1041.04, -414.634, 0.419],
  [1062.852, -413.84, 0.44],
  [1071.78, -411.96, 0.53],
  [1103.86, -411.65, 0.469],
  [1116.148, -411.82, 0.438],
  [1132.979, -412.01, 0.522],
  [1147.84, -411.83, 0.55],
  [1162.96, -411.52, 0.591],
  [1090.317, -381.94, 0.461],
  [1107.382, -382.08, 0.484],
  [1122.338, -381.71, 0.391],
  [1136.381, -381.613, 0.519],
  [1175.108, -381.53, 0.482],
  [1186.129, -380.441, 0.42],
  [1218.689, -381.35, 0.452],
  // Leave the CPSO colonnade, brick east wing and 800 Bay banking hall clear.
  [1241.60, -386.31, 0.451],
  [1250.53, -386.25, 0.46],
  [1268.44, -385.13, 0.534],
  [1280.377, -385.155, 0.49],
  [1162.817, -382.78, 0.57],
  [1182.259, -381.316, 0.519],
];
export function streetTrees(g) {
  for (const [i, [x, y, r]] of collegeTrees.entries()) {
    const lawn = y > -376;
    g.placements.push(
      new Tree([Elm, Linden, Plane, Sugar][i % 4], v(x, y, lawn ? 0.121 : 0.177), i * 1.783, r, r + 0.082, 54),
    );
  }
  for (const [i, [x, y]] of pits.entries())
    g.placements.push(
      new Tree(
        [Linden, Plane, Elm, Sugar][i % 4],
        v(x, y, 0.199),
        i * 2.11,
        0.41 + 0.031 * (i % 5),
        0.55 + 0.031 * (i % 3),
        54,
      ),
    );
}
function road(a, b, w, edgeLeft, edgeRight, crossings, level = 0.109) {
  const lift = Math.max(0, level - 0.109);
  B(a, -w, 0.022, b, w, level, asphalt);
  for (const [s, p] of [
    [-1, edgeRight],
    [1, edgeLeft],
  ]) {
    for (const [l, r] of p) {
      const y0 = s * w,
        y1 = s * (w + 3.1);
      B(l, Math.min(y0, y1), 0.036, r, Math.max(y0, y1), 0.176, cement);
      B(l, Math.min(y0, y0 + s * 0.23), 0.085, r, Math.max(y0, y0 + s * 0.23), 0.192, stone);
      for (let x = l + 1.88; x < r; x += 1.88) B(x, Math.min(y0, y1), 0.176, x + 0.019, Math.max(y0, y1), 0.18, ash);
      for (let x = l + 5; x < r; x += 19) {
        const y = y0 - s * 0.33;
        B(x, y - 0.19, 0.11 + lift, x + 0.68, y + 0.19, 0.123 + lift, lead);
        for (let i = 0; i < 8; i++)
          B(x + 0.08 * i, y - 0.16, 0.123 + lift, x + 0.08 * i + 0.024, y + 0.16, 0.129 + lift, ash);
      }
    }
  }
  for (const x of crossings)
    for (let y = -w + 0.23; y < w - 0.2; y += 0.87)
      B(x, y, 0.119 + lift, x + 2.39, Math.min(y + 0.4, w), 0.125 + lift, white);
}
function post(x, y, name, alley = false) {
  place(v(x, y), X, () => {
    rod(v(0, 0, 0.19), v(0, 0, 5.86), 0.068, iron, 8);
    rod(v(0, 0, 0.14), v(0, 0, 0.78), 0.151, iron, 8, 0.102);
    rod(v(0, 0, 5.79), v(0, 0, 6.02), 0.29, iron, 8, 0.16);
    rod(v(0, 0, 5.45), v(0, 0, 5.78), 0.165, lamp, 8, 0.271);
    if (name) {
      B(-0.81, -0.11, 3.21, 0.86, 0.09, 3.61, paint);
      inscription(name, -0.72, -0.128, 3.31, 1.51, 0.19, white);
      place(v(0.72, 0.113, 3.31), X.scale(-1), () => inscription(name, 0, 0, 0, 1.51, 0.19, white));
    }
    if (!alley) emitter(v(0, 0, 5.58), 8.1, 49, 0xffe2bf, 2);
  });
}
export function streets() {
  group('苏丹街与圣托马斯街 · Sultan and St Thomas Streets');
  for (const [x, y] of collegeTrees) {
    if (y < -379 && y > -421) {
      B(x - 0.912, y - 0.856, 0.132, x + 0.936, y + 0.868, 0.201, iron);
      for (let k = -5; k <= 5; k++) B(x - 0.872, y + k * 0.141, 0.2, x + 0.891, y + k * 0.141 + 0.049, 0.211, ash);
    }
    block(x - 0.182, y - 0.182, x + 0.182, y + 0.182);
  }
  bayStreet();
  eastWalks();
  // The previous footprint flood failed to close the clipped parcels on the
  // east boundary. Explicit cores stop movement through closed storefronts,
  // without sealing the 1166 drop-off, the hotel court or service alleys.
  for (const box of [
    [1140.12, 555.87, 1148.16, 590.82],
    [1148.25, 556, 1149.67, 585.69],
    [1149.67, 561.87, 1156.31, 585.69],
    [1156.31, 556, 1191, 585.69],
    [1211.32, 558.77, 1233.08, 586.88],
    [1214.09, 555.95, 1233.08, 558.79],
    [1212.8, 557.43, 1214.15, 558.79],
    [1237.64, 557.2, 1264.1, 584.47],
    [1212.49, 510.19, 1261.62, 515.31],
    [1214.39, 515.21, 1261.62, 531.41],
    [1243.92, 506.21, 1261.58, 510.51],
    [1261.71, 506.39, 1265.97, 534.03],
    [1256.29, 468.74, 1286.08, 490.93],
    [1295.86, 464.55, 1317.4, 496.86],
    [1266.62, 498.47, 1283, 536.73],
    [1283.03, 503.36, 1308.29, 545.64],
    [1307.99, 520.7, 1311, 545.63],
    [1282.54, 545.83, 1316.6, 557.01],
    [1266.61, 485.77, 1295.81, 498.32],
    [1154.99, 590.17, 1192.15, 616.45],
    [1211.3, 588.04, 1223.34, 617.19],
    [1223.99, 587.91, 1243.52, 617.87],
    [1243.71, 587.92, 1264.5, 618.39],
    [1264.96, 558.21, 1278.39, 614],
    [1278.53, 558.16, 1317.38, 613.85],
    [1161.87, 648.21, 1195, 692.46],
    [1195.14, 658.95, 1229.19, 687.81],
    [1210.17, 644.04, 1220.88, 659.21],
    [1204.9, 648.24, 1210.44, 658.98],
    [1195, 648.21, 1204.98, 658.85],
    [735.79, 641.32, 781.75, 663.11],
    [758.94, 663.1, 781.67, 681.98],
    [735.42, 682, 781.63, 701.14],
    [782.18, 640.33, 795, 687.61],
    [795.25, 640.36, 807.99, 677.86],
  ])
    block(...box);
  // Block aprons close the gaps in the old ground cover at the east margin.
  for (const [a, b, x, y] of [
    [1140, 551, 1197.43, 620],
    [1206.58, 552, 1318.16, 620],
    [1153, 461.52, 1197.43, 541.77],
    [1206.58, 461.56, 1322, 541.77],
    [1267, 539, 1320, 554],
  ])
    B(a, b, 0.006, x, y, 0.152, cement);
  B(1264.53, 537.34, 0.154, 1282.29, 556.78, 0.163, asphalt);
  B(1194, 447, 0.012, 1318.16, 620, 0.088, asphalt);
  B(1318.16, 447, 0.012, 1343, 613.12, 0.088, asphalt);
  B(1119, 537, -0.11, 1197, 557, 0.084, cement);
  // Continue the Renaissance service walk from its rear sill to the
  // sloping south boundary of EOR 24941. The shops stop at y=693.699.
  cutSlab(1137.9651, 693.699, 0.04, 1155, 695, 0.12, stone);
  cutSlab(1155, 640, 0.04, 1233, 695, 0.12, stone);
  // Bloor now owns the full carriageway north of this sidewalk.
  B(1142.22, 616.61, 0.11, 1197.42, 620.68, 0.181, cement);
  for (const pit of pits) {
    const [x,y]=pit;
    block(x - 0.153, y - 0.15, x + 0.153, y + 0.15);
    // The east walk has its own nine-slat grate, sized for this strip.
    if(eastPits.includes(pit))continue;
    B(x - 0.73, y - 0.74, 0.151, x + 0.73, y + 0.76, 0.195, iron);
    for (let k = -5; k <= 5; k++)
      B(x - 0.66, y + k * 0.119 - 0.029, 0.195, x + 0.66, y + k * 0.119 + 0.026, 0.206, ash);
  }
  const north = [
    [461.52, 541.69],
    [551.03, 620.3],
  ];
  place(v(1202, 0), Y, () => road(454.39, 621.36, 4.57, north, north, [462.15, 537.9, 552.06, 616.97]));
  place(v(0, 546.37), X, () =>
    road(
      1141.9,
      1264.46,
      4.62,
      [
        [1142, 1197.43],
        [1206.57, 1264],
      ],
      [
        [1153, 1197.43],
        [1206.57, 1264],
      ],
      [1192.86, 1208.37],
      0.114,
    ),
  );
  place(v(0, 454.09), X, () =>
    road(
      1194.36,
      1290,
      5.7,
      [
        [1194.4, 1197.43],
        [1206.57, 1290],
      ],
      [[1194.41, 1290]],
      [1208.12],
      0.172, // above the 0.166 m pedestrian strip in the earlier survey
    ),
  );
  B(1264, 541.73, 0.16, 1271, 551, 0.17, asphalt);
  // The western handover and the Bloor normal belong to bay-junctions.
  for (const [x, y, label] of [
    [1196.64, 551.93, 'SULTAN ST'],
    [1207.26, 540.45, 'ST THOMAS ST'],
    [1207.5, 460.88, 'CHARLES ST W'],
    [1196.4, 617.96, 'ST THOMAS ST'],
    [1318.15, 462.48, 'BAY ST'],
  ])
    post(x, y, label);
  for (const y of [481.26, 509.77, 532.82, 574.21, 596.88]) post(1207.64, y, '', true);
  for (const x of [1156.33, 1175.99, 1216.2, 1243.1]) post(x, 552.04, '', true);
}

// West side of Bay. The carriageway shifts west north of St. Mary.
// At St. Joseph the forecourt is about ten metres deep, with bands
// of white paving running across the original MBTW planter layout.
function bayStreet() {
  const deck = new M(0xb7b4a8, 0.0214),
    face = new M(0x7b7e77, 0.0214);
  B(1299.83, 139.29, 0.048, 1332.98, 152.58, 0.178, deck);
  // The lower head of St Basil Lane is cut to the garage angle.
  B(1329.39, 84.02, 0.021, 1333.66, 139.29, 0.179, deck);
  B(1282.93, 149.3, 0.031, 1294.78, 152.01, 0.164, deck);
  for (let i = 0; i < 14; i++)
    B(1301.42 + i * 2.04, 139.35, 0.177, 1302.11 + i * 2.04, 152.54, 0.183, i % 2 ? white : face);
  for (let j = 0; j < 36; j++) B(1299.83, 139.64 + 0.362 * j, 0.178, 1332.51, 139.65 + 0.362 * j, 0.184, ash);
  for (const [u, w, a, b] of [
    [1303.41, 144.51, 1308.25, 145.85],
    [1303.41, 147.77, 1308.27, 149.11],
    [1312.55, 144.51, 1318.63, 145.85],
    [1312.55, 147.77, 1318.63, 149.11],
    [1321.64, 144.51, 1327.19, 145.85],
    [1321.64, 147.77, 1327.19, 149.11],
    [1331.49, 90.14, 1332.6, 103.44],
    [1331.49, 107.83, 1332.61, 116.59],
    [1331.37, 123.55, 1332.35, 134.8],
  ]) {
    B(u, w, 0.173, a, b, 0.478, face);
    B(u - 0.058, w - 0.058, 0.468, a + 0.058, b + 0.058, 0.532, deck);
    B(u + 0.113, w + 0.108, 0.532, a - 0.113, b - 0.109, 0.548, lead);
    if (a - u > b - w) hedge(v(u + 0.22, (w + b) / 2, 0.53), v(a - 0.22, (w + b) / 2, 0.53), 0.847, 0.278, 0x73953c, 6);
    else hedge(v((u + a) / 2, w + 0.24, 0.53), v((u + a) / 2, b - 0.24, 0.53), 0.744, 0.346, 0x65913e, 5);
    block(u, w, a, b);
  }
  for (const a of [1308.89, 1311.98, 1319.3, 1321.11, 1327.91])
    for (const y of [144.96, 148.28]) {
      B(a - 0.077, y - 0.102, 0.16, a + 0.077, y + 0.102, 1.24, iron);
      B(a - 0.081, y - 0.107, 0.896, a + 0.081, y + 0.107, 1.13, lamp);
      block(a - 0.078, y - 0.1, a + 0.078, y + 0.1);
    }
  post(1330.64, 151.12, 'ST JOSEPH ST');
  post(1322.68, 373.1, 'ST MARY ST');
  for (const [x,y] of [[1333.75,89],[1333.44,118],[1332.58,180],[1330.34,239],
    [1328.71,279],[1326.19,345],[1324.29,394],[1322.97,430]])post(x,y,'',true);
}

// East sidewalk and the service streets visible through gaps in the towers.
// The player boundary still follows the existing Campus survey raster.
function eastWalks() {
  const base = new M(0x9c9b95, 0.0214);
  B(1343.7, 613.12, 0.032, 1352.79, 614.79, 0.17, cement);
  // Irwin switches alignment as it passes the rear of Polo Club II.
  // Cut both mouths on the normal of the north-south crossing. Each
  // side of the angled street reaches that plane at a different station.
  const edge=(d,z,last=false)=>origin.add(along.scale(last?8:irwinCut(d))).add(across.scale(d)).add(v(0,0,z));
  const ribbon=(a,b,z,h,m)=>quad(edge(a,z),edge(a,h,true),edge(b,h,true),edge(b,z),m);
  ribbon(-3.94,3.94,.120,.131,asphalt);
  for(const s of [-1,1]) {
    const kerb=(a,b,h,m)=>ribbon(s>0?a:-b,s>0?b:-a,h,h,m);
    kerb(3.94,4.17,.192,stone);
    kerb(4.17,7.04,.176,cement);
    const d=s*3.94;
    const face=[edge(d,.12),edge(d,.131,true),edge(d,.192,true),edge(d,.192)];
    quad(...(s>0?face:face.reverse()),stone);
  }
  place(origin.clone(), along.clone(), () =>
    road(8, 58.78, 3.94, [[8, 58.78]], [[8, 58.78]], [], 0.131));
  const runs=(a,b)=>[[0,a-166.61],[b-166.61,129.45]];
  place(v(1411,166.61), Y, () => road(0,129.45,3.342,runs(243.17,251.12),
    runs(edge(-3.94,0).y-1.24,edge(3.94,0).y),[],.120));
  for (const [x, y, u, t] of [
    [1415.2, 162.31, 1435.53, 170.1],
    [1436.54, 161.94, 1444.96, 171.83],
    [1445.01, 161.01, 1459, 168],
    [1431.75, 137, 1457.34, 152.44],
    [1415.01, 288.44, 1455.96, 290.54],
    [1437.15, 212, 1459, 224.14],
  ]) {
    B(x, y, 0.041, u, t, 0.158, cement);
    for (let k = x + 0.21; k < u; k += 1.614) B(k, y, 0.158, k + 0.018, t, 0.162, base);
  }
  for (const x of [1416.14, 1434.53, 1446.19, 1455.59]) {
    B(x, 163.94, 0.112, x + 2.44, 167.13, 0.542, stone);
    hedge(v(x + 0.231, 165.6, 0.553), v(x + 2.14, 165.6, 0.553), 0.764, 0.849, 0x4f7033, 5);
  }
  for (const [x, y] of eastPits) {
    B(x - 0.69, y - 0.87, 0.086, x + 0.69, y + 0.87, 0.196, iron);
    for (let j = -4; j <= 4; j++)
      B(x - 0.546, y + 0.18 * j - 0.045, 0.193, x + 0.546, y + 0.18 * j + 0.045, 0.208, lead);
  }
  for (const [x, y, label] of [
    [1354.59, 149.02, 'ST JOSEPH ST'],
    [1351.85, 258.62, 'IRWIN AVE'],
    [1347.34, 360.45, 'ST MARY ST'],
    [1343.23, 461.18, 'CHARLES ST W'],
  ])
    post(x, y, label);
  for (const y of [34, 72, 123, 190, 272, 324, 393, 432, 499, 521, 567, 607])
    post(y > 447 ? 1341.7 : y < 150 ? 1353.41 - .013 * y : 1352.15 - .037 * (y-150), y, '', true);
}
