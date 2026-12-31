import {southRoads,sectionAt} from '../../../simulation/spadina.js';
import {cameronWalk} from './cameron-walk.js';
import { parkStore, napaneeWalk, southBed } from './napanee-walk.js';
// Atkinson Housing Co-op, west of Chinatown Centre. Court baselines and
// path anchors from © OpenStreetMap contributors (ways 609106155/6,
// 24263943, 62256252). Colours and fence heights estimated from the
// municipal orthophoto. The blue court is rotated relative to the grey one.
import { group, block } from '../../../engine/geometry/context.js';
import { southParked } from '../../campus/buildings/assets.js';
import { ring } from '../core/geometry.js';
import { M, B, v, X, Y, pole, rod, section, quad, roofPanel, cast, tin, slate, iron, oak, red, cream } from './kit.js';

const grass = new M(0x728450, 0.0217),
  path = new M(0xb1a799, 0.0214),
  paving = new M(0x75716d, 0.0213),
  paint = new M(0xf3eddf, 0.116),
  blue = new M(0x586c9c, 0.127),
  green = new M(0x405952, 0.346);
function lineArc(x, y, r, start = 0, end = 2 * Math.PI) {
  const point = (a, r) => v(x + Math.cos(a) * r, y + Math.sin(a) * r, 0.153);
  const n = Math.ceil((end - start) * 5);
  for (let i = 0; i < n; i++) {
    const a = start + ((end - start) * i) / n,
      b = start + ((end - start) * (i + 1)) / n;
    quad(point(a, r), point(a, r + 0.061), point(b, r + 0.061), point(b, r), paint);
  }
}
function fence(x, w, h) {
  const n = Math.ceil(w / 3);
  for (let i = 0; i <= n; i++) pole(x, (w * i) / n, 0.127, h, 0.044, green, 6);
  for (const z of [0.26, h - 0.09]) rod(v(x, 0, z), v(x, w, z), 0.029, green, 5);
  // Thin rails behind each net. Keep the sight lines into the court open.
  for (let z = 0.53; z < h - 0.11; z += 0.29) B(x - 0.011, 0, z, x + 0.011, w, z + 0.013, green);
  for (let y = 0.23; y < w; y += 0.23) B(x - 0.009, y, 0.26, x + 0.009, y + 0.012, h - 0.08, green);
}
function goal(x, mid, dir) {
  pole(x, mid, 0.12, 3.87, 0.083, iron, 8);
  const board = x + dir * 1.36,
    rim = board + dir * 0.38;
  for (const s of [-1, 1]) {
    rod(v(x, mid, 3.03), v(board, mid + s * 0.44, 3.53), 0.039, iron, 6);
    rod(v(x, mid, 3.81), v(board, mid + s * 0.44, 3.78), 0.04, iron, 6);
  }
  B(board - 0.047, mid - 0.887, 3.046, board + 0.047, mid + 0.887, 4.11, cream);
  const b = board + dir * 0.06;
  for (const u of [mid - 0.29, mid + 0.29]) B(b - 0.011, u - 0.014, 3.23, b + 0.011, u + 0.014, 3.65, red);
  for (const z of [3.23, 3.65]) B(b - 0.011, mid - 0.3, z, b + 0.011, mid + 0.3, z + 0.027, red);
  B(rim - 0.18, mid - 0.056, 3.16, rim + 0.18, mid + 0.056, 3.2, red);
  ring(v(rim, mid, 3.2), X, Y, 0.229, 0.018, red, 14);
  const at = (a, d, z) => v(rim + d * Math.cos(a), mid + d * Math.sin(a), z);
  for (let a = 0; a < 6.25; a += Math.PI / 5) rod(at(a, 0.226, 3.2), at(a + 0.45, 0.138, 2.81), 0.009, cream, 4);
}
function court(a, b, width, colour) {
  section(v(...a), v(...b), (len) => {
    const mid = width / 2;
    roofPanel(0, len, 0, width, 0.146, colour);
    for (const y of [0.53, width - 0.59]) roofPanel(0.58, len - 0.58, y, y + 0.064, 0.15, paint);
    for (const x of [0.58, len / 2, len - 0.64]) roofPanel(x, x + 0.06, 0.53, width - 0.53, 0.15, paint);
    lineArc(len / 2, mid, 1.74);
    for (const s of [-1, 1]) {
      const x = s > 0 ? 0.61 : len - 0.61,
        key = x + s * 5.34;
      for (const u of [mid - 2.01, mid + 1.95]) roofPanel(Math.min(x, key), Math.max(x, key), u, u + 0.06, 0.15, paint);
      roofPanel(key - 0.03, key + 0.03, mid - 2, mid + 2, 0.15, paint);
      lineArc(key, mid, 1.72);
      const theta = s > 0 ? 0 : Math.PI;
      lineArc(x + s * 1.54, mid, 5.85, theta - 1.42, theta + 1.42);
      goal(x - 0.35 * s, mid, s);
      fence(x - 0.61 * s, width, 3.86);
    }
  });
}
function bench(x, y) {
  for (const s of [-1, 1]) B(x - 0.18, y + s * 0.73 - 0.045, 0.126, x + 0.18, y + s * 0.73 + 0.045, 0.565, iron);
  for (let j = 0; j < 4; j++) B(x - 0.235 + j * 0.121, y - 0.95, 0.558, x - 0.131 + j * 0.121, y + 0.95, 0.625, oak);
  for (const z of [0.788, 0.942]) B(x - 0.242, y - 0.95, z, x - 0.18, y + 0.95, z + 0.123, oak);
}
export function cameron() {
  paulLane();
  cameronWalk();
  group('卡梅伦街合作住宅球场 · Atkinson / basketball courts');
  roofPanel(-157, -101.35, -282, -226, 0.125, grass);
  roofPanel(-132, -102, -261, -244, 0.132, path);
  roofPanel(-152.6, -137.8, -255, -226.6, 0.133, path);
  // The public route skirts the east windows of the pavilion,
  // wraps around the corner and meets its south entry.
  roofPanel(-123.22, -121.54, -272.86, -271.013, 0.14, path);
  roofPanel(-112.971, -111.429, -272.56, -260.89, 0.137, path);
  roofPanel(-114.77, -112.966, -270.67, -262.724, 0.131, paving);
  for (const y of [-269.824, -267.958, -266.093, -264.224]) roofPanel(-114.614, -113.242, y, y + 0.177, 0.142, cast);
  for (const y of [-271.02, -269.451, -267.892, -266.341, -264.772, -263.21, -261.65])
    roofPanel(-112.967, -111.437, y, y + 0.017, 0.143, paving);
  parkStore();
  court([-130.06, -260.39], [-104.56, -260.09], 14.13, paving);
  court([-138.8, -253.56], [-139.03, -228.76], 12.75, blue);
  // Backstops and the two hoops facing Cameron are in the playable strip.
  block(-104.9, -260.18, -104.39, -245.86);
  block(-105.13, -253.96, -104.71, -252.32);
  for (const y of [-251.4, -247.3]) bench(-132.62, y);
  for (const [a, b] of [
    [-276.9, -263],
    [-243.8, -237.6],
    [-236, -226.3],
  ]) {
    for (let y = a; y < b; y += 2.4) pole(-103, y, 0.116, 1.23, 0.042, green, 6);
    for (const z of [0.38, 1.19]) B(-103.036, a, z, -102.964, b, z + 0.061, green);
    for (let y = a; y < b; y += 0.19) B(-103.013, y, 0.37, -102.987, y + 0.022, 1.18, green);
    block(-103.05, a, -102.95, b);
  }
  group('卡梅伦街合作住宅庭院 · Atkinson / Grange and Napanee courts');
  roofPanel(-171.4, -103, -223.2, -183, 0.124, grass);
  napaneeWalk();
  // Narrow maintenance strip along the back lawn; a walk on the
  // east side runs from the wooden screens to the two recessed entries.
  roofPanel(-145.03, -125.817, -213.599, -212.434, 0.136, path);
  roofPanel(-115.822, -114.111, -216.071, -206.439, 0.137, path);
  roofPanel(-124.392, -114.123, -207.891, -206.264, 0.139, path);
  roofPanel(-140.936, -139.675, -223.278, -213.456, 0.138, path);
  for (const x of [-143.991, -142.023, -140.043, -138.062, -136.079, -134.095, -132.117, -130.132, -128.152, -126.189])
    roofPanel(x, x + 0.026, -213.581, -212.439, 0.139, paving);
  for (const y of [-215.072, -213.29, -211.51, -209.739, -207.94])
    roofPanel(-115.68, -114.15, y, y + 0.026, 0.142, paving);
  roofPanel(-171.4, -103, -183, -144, 0.124, grass);
  roofPanel(-171.4, -102, -225.54, -223.14, 0.133, path);
  for (const [x, y, r, t] of [
    [-154, -179, -152, -125],
    [-171, -126.55, -91, -124.32],
    [-132, -165.71, -102, -163.98],
    [-140, -262, -138, -225],
    [-137, -282, -134, -271],
    [-133, -273.8, -102, -271.59],
    [-117.3, -246, -115.6, -239],
  ])
    roofPanel(x, r, y, t, 0.135, path);
  for (const [x, y] of [
    [-151, -160],
    [-154.4, -186.38],
  ]) {
    B(x, y, 0.12, x + 12, y + 10.6, 0.15, cast);
    B(x + 0.18, y + 0.18, 0.126, x + 11.82, y + 10.42, 0.166, oak);
    for (const u of [x + 3, x + 7]) {
      for (const s of [-1, 1]) rod(v(u, y + 6 + s * 1.34, 0.15), v(u, y + 6, 2.38), 0.071, green, 6);
    }
    rod(v(x + 2.8, y + 6, 2.38), v(x + 7.2, y + 6, 2.38), 0.07, tin, 7);
    for (const u of [x + 4, x + 6]) {
      for (const s of [-1, 1]) rod(v(u + s * 0.23, y + 6, 0.58), v(u + s * 0.23, y + 6, 2.38), 0.012, slate, 4);
      B(u - 0.249, y + 5.85, 0.536, u + 0.249, y + 6.15, 0.61, slate);
    }
  }
  group('纳帕尼庭院停车场 · Napanee Court / Cameron parking');
  roofPanel(-122.42, -103.49, -194.5, -166.69, 0.14, paving);
  roofPanel(-115.38, -103.46, -212.48, -194.50, 0.14, paving);
  for (const x of [-122.36, -108.82])
    for (let i = 0; i <= 8; i++) {
      const y = -167.28 - 2.74 * i;
      roofPanel(x, x + 5.22, y, y + 0.063, 0.147, cream);
      const u = x + (x < -115 ? 0.8 : 4.42);
      B(u - 0.091, y - 1.98, 0.14, u + 0.09, y - 0.76, 0.257, cast);
    }
  for (const [x, y, c] of [
    [-106.3, -168.63, 0x6a2924],
    [-106.3, -171.37, 0xd9d8ce],
    [-106.3, -174.11, 0x474b54],
    [-106.3, -182.33, 0xd9d8ce],
    [-119.7, -171.37, 0x343336],
    [-119.7, -176.85, 0x6a2924],
    [-119.7, -179.59, 0x474b54],
  ]) {
    southParked(v(x, y, 0.141), x < -115 ? Math.PI : 0, c, 60);
    block(x - 2.394, y - 1.07, x + 2.394, y + 1.07);
  }
}
export { cameron as previewSelection };

// OSM 443108330 runs past the playable western limit (−224) to 5090592,
// Augusta Ave. The raised crossing reconciles the 14.5 cm threshold at
// −219. OSM 4675987 branches off at −174.33. No through traffic is added.
function paulLane() {
  const tar = new M(0x555356, 0.0213),
    kerb = new M(0xa0998d, 0.0214),
    border = new M(0x5a703b, -0.71);
  group('保罗巷尽头 · Paul Lane Gardens / Augusta junction');
  for (const [a, b, x, y] of [
    [-316, -373, -282.69, -225],
    [-275.39, -373, -222, -294.96],
    [-275.39, -284.25, -222, -225],
  ])
    roofPanel(a, x, b, y, 0.122, grass);
  roofPanel(-282.69, -275.39, -373, -225, 0.134, tar);
  // Follow the full footway transition and meet the surveyed east
  // carriageway at its first station, without a second sheet above it.
  roofPanel(-275.39, -225.09, -293.09, -286.1, 0.138, tar);
  quad(v(-225.09, -293.09, 0.138), v(-219, -293.02, 0.004), v(-219, -286.1, 0.004), v(-225.09, -286.1, 0.138), tar);
  for (const side of [-1, 1]) {
    const x = -279.04 + 3.65 * side;
    for (const [a, b] of side < 0
      ? [[-373, -225]]
      : [
          [-373, -293.09],
          [-286.1, -225],
        ]) {
      B(Math.min(x, x + side * 1.73), a, 0.102, Math.max(x, x + side * 1.73), b, 0.253, path);
      B(x - 0.078, a, 0.098, x + 0.078, b, 0.269, kerb);
    }
    const y = side < 0 ? -293.09 : -286.1;
    const j = y + side * 1.87;
    const lo = Math.min(y, j),
      hi = Math.max(y, j);
    B(-273.66, lo, 0.098, -225.09, hi, 0.253, path);
    B(-273.66, y - 0.098, 0.097, -225.09, y + 0.098, 0.269, kerb);
    quad(v(-225.09, lo, 0.253), v(-219, side<0 ? -294.87 : -286.1, 0.1469),
      v(-219, side<0 ? -293.02 : -284.25, 0.1469), v(-225.09, hi, 0.253), path);
    for (let x = -272.44; x < -225.4; x += 2.21) roofPanel(x, x + 0.023, lo, hi, 0.257, paving);
    for (const x of [-273.92, -271.88]) roofPanel(x, x + 0.104, -293.01, -286.17, 0.146, paint);
  }
  roofPanel(-273.66, -224.98, -281.21, -278.31, 0.135, path);
  for (const x of [-258.13, -251.88, -246.03, -240.94, -235.33, -229.88]) {
    const c =
      x < -255
        ? 0x2f3138
        : x < -248
          ? 0xe0e2d4
          : x < -243
            ? 0x5f6b74
            : x < -239
              ? 0x992820
              : x < -232
                ? 0x333238
                : 0x959c9e;
    southParked(v(x, -287.39, 0.138), Math.PI, c, 55);
    block(x - 2.394, -288.46, x + 2.394, -286.32);
  }
  for (const y of [-270.91, -270.28, -269.65, -269.02, -268.39, -267.76, -267.13])
    roofPanel(-282.54, -275.54, y, y + 0.306, 0.142, paint);
  for (const [x, y, h] of [
    [-273.28, -295.44, 7.22],
    [-230.92, -283.13, 7.54],
    [-286.04, -279.91, 6.93],
  ]) {
    pole(x, y, 0.12, h, 0.081, iron, 7);
    pole(x, y, 0.123, 0.63, 0.167, slate, 7);
    const reach = y < -290 ? 1.73 : -1.73;
    rod(v(x, y, h - 0.541), v(x, y + reach, h + 0.16), 0.049, tin, 6);
    rod(v(x, y, h), v(x, y + reach, h + 0.16), 0.047, tin, 6);
    B(x - 0.167, y + reach - 0.41, h - 0.089, x + 0.165, y + reach + 0.391, h + 0.164, cast);
    B(x - 0.133, y + reach - 0.381, h - 0.117, x + 0.136, y + reach + 0.357, h - 0.066, cream);
  }
  // Opposite corner is a small green with a fence, outside the playable limit.
  for (let i = 0; i <= 15; i++) {
    const y = -289.86 + i * 1.913;
    pole(-285.72, y, 0.121, 1.224, 0.061, green, 6);
    if (i === 15) break;
    for (const z of [0.302, 1.157]) B(-285.761, y, z, -285.68, y + 1.914, z + 0.047, green);
    for (let j = 0; j < 9; j++) B(-285.713, y + j * 0.212, 0.306, -285.692, y + j * 0.212 + 0.027, 1.167, green);
    for (let j = 0; j < 3; j++) {
      const d = y + 0.677 * j;
      rod(
        v(-287.46, d, 0.14),
        v(-287.39, d + 0.04, 1.013 + [0.19, 0.35, 0.32, 0.088][(i + j) % 4]),
        0.624,
        border,
        7,
        0.38,
      );
    }
  }
  group('瓦诺利步道与保罗巷 · Vanauley Walk and Paul Lane Gardens');
  roofPanel(-221.96, -137.46, -284.52, -225.55, 0.122, grass);
  roofPanel(-219.87, -217.15, -284.48, -246.83, 0.134, path);
  // Paul Lane and Queen now share the full Vanauley carriageway.
  // Retain the planted flanks and place the parked cars at kerb level.
  const vanauley=southRoads.find(r=>r.name==='Vanauley St');
  for(const [a,b] of [[-219.87,-180.5],[-168.4,-103.22]])
    roofPanel(a,b,-297.94,-294.62,.125,grass);
  for (const [hand,y] of [[-1,-306.75],[-1,-313.27],[1,-319.31],[1,-325.99]]) {
    const [c,r]=sectionAt(vanauley,y),x=c+hand*(r-1.271);
    southParked(v(x,y,.003),hand*Math.PI/2,hand<0?0x354055:0x923731,55);
    block(x-1.07,y-2.394,x+1.07,y+2.394);
  }
  // Crosswalk and pedestrian route to the court. Walk breaks line up
  // with the dwelling bays instead of laying a fence across the entrances.
  for (const x of [-181.27, -179.33, -168.87, -166.95]) roofPanel(x, x + 0.109, -292.89, -286.21, 0.011, paint);
  roofPanel(-180.41, -168.78, -284.32, -282.82, 0.136, path);
  roofPanel(-158.47, -143.4, -284.47, -277.43, 0.138, path);
  roofPanel(-119.47, -117.33, -284.44, -270.98, 0.136, path);
  roofPanel(-214.61, -202.28, -283.61, -278.27, 0.134, path);
  // Keep the continuous north–south SQ2 footway through this crossing.
  for(const [a,b] of [[-216.82,-214.598],[-210.815,-180.5],[-168.4,-140.68]])
    roofPanel(a,b,-298.06,-297.18,.139,path);
  for (const x of [-207.81, -198.19, -188.99, -159.34, -152.18, -142.89, -134.41, -126.28, -117.87, -108.87])
    roofPanel(x, x + 1.384, -299.84, -294.57, 0.138, path);

  // Cut through the south bed on the porch axis rather than leaving a
  // low barrier across the visitor's route from Vanauley Walk.
  const loam = new M(0x4f4031, 0.0217),
    light = new M(0x708742, -0.71),
    shadow = new M(0x334c2e, -0.71);
  roofPanel(-206.04, -204.32, -284.5, -278.38, 0.14, paving);
  for (let i = 0; i < 5; i++) roofPanel(-206.01, -204.35, -284.47 + i * 1.217, -283.279 + i * 1.217, 0.147, path);
  for (const [a, b, profile] of [
    [
      -214.33,
      -206.06,
      [
        0.357, 0.415, 0.684, 0.598, 0.693, 0.766, 0.717, 0.663, 0.733, 0.692, 0.723, 0.865, 0.766, 0.729, 0.617, 0.682,
        0.647, 0.462,
      ],
    ],
    [-204.29, -201.97, [0.364, 0.528, 0.605, 0.764, 0.719, 0.419]],
    [-167.97, -159.35, [0.43, 0.543, 0.625, 0.637, 0.82, 0.773, 0.657, 0.63, 0.756, 0.851, 0.848, 0.774, 0.63, 0.532]],
    [-146.43, -139.2, [0.513, 0.742, 0.725, 0.696, 0.617, 0.712, 0.558, 0.594, 0.726, 0.747, 0.65, 0.488]],
    [-128.54, -119.76, [0.394, 0.534, 0.642, 0.705, 0.731, 0.645, 0.698, 0.636, 0.688, 0.607, 0.865, 0.78, 0.576]],
    [-116.32, -111.31, [0.576, 0.739, 0.803, 0.725, 0.672, 0.653, 0.583, 0.525]],
  ]) {
    if (a < -200) {
      southBed(a, b);
      continue;
    }
    B(a, -282.26, 0.12, b, -281.56, 0.182, loam);
    for (const y of [-282.28, -281.582]) B(a, y, 0.133, b, y + 0.048, 0.217, oak);
    // A continuous sloping, irregular crown. Lower side leaves are in
    // shadow. Small sprays break the silhouette at individual shoots.
    let last;
    profile.forEach((h, i) => {
      const x = a + ((b - a) * i) / (profile.length - 1),
        d = [0.04, -0.017, 0.027, -0.048, 0.012][i % 5];
      const row = [
        v(x, -282.153, 0.18),
        v(x, -282.235 + d, h * 0.67 + 0.069),
        v(x, -282.123 - d, h - 0.058),
        v(x, -281.89 + d, h),
        v(x, -281.68 + d, h - 0.047),
        v(x, -281.585 - d, h * 0.69 + 0.05),
        v(x, -281.661, 0.18),
      ];
      if (last)
        for (let j = 0; j < 6; j++)
          quad(
            last[j],
            row[j],
            row[j + 1],
            last[j + 1],
            [shadow, border, i % 3 === 0 ? light : border, light, border, shadow][j],
          );
      if (!i || i === profile.length - 1) {
        const end = i ? [...row].reverse() : row;
        for (let j = 1; j < 6; j++) quad(end[0], end[j], end[j + 1], end[0], border);
      } else {
        for (const sign of [-1, 1]) {
          const branch = v(x, -281.953 + sign * 0.16, h - 0.085);
          const tip = v(x + 0.115 * sign, -281.961 + sign * (0.286 + d), h + 0.05 + d);
          rod(branch, tip, 0.016, shadow, 4, 0.008);
          for (const side of [-1, 1]) {
            const u = v(tip.x + 0.118 * side, tip.y - 0.082 * sign, tip.z + 0.04);
            quad(
              branch,
              v(u.x - 0.046, u.y + 0.032, u.z - 0.074),
              u,
              v(u.x + 0.035, u.y - 0.014, u.z - 0.036),
              side < 0 ? border : light,
            );
          }
        }
      }
      last = row;
    });
    block(a, -282.26, b, -281.56);
  }
  // West row sheltered south porch. Slabs connect to the transverse
  // walk. Keep the open space between that porch and the parking court.
  B(-217.47, -308.39, 0.025, -214.37, -300.91, 0.14, grass);
  roofPanel(-217.43, -214.49, -308.25, -307.99, 0.144, loam);
  roofPanel(-217.44, -216.98, -308.22, -300.94, 0.146, loam);
  for (let i = 0; i < 4; i++) {
    const u = -217.61 + i * 1.066;
    roofPanel(u, u + 1.048, -300.41, -298.68, 0.145, path);
  }
  roofPanel(-214.38, -213.38, -308.37, -298.06, 0.142, path);
  for (const y of [-307.67, -306.84, -305.26, -303.44, -302.88, -301.56]) {
    const x = -217.186;
    for (const s of [-1, 1])
      rod(v(x, y, 0.142), v(x + 0.148, y + s * 0.165, 0.398 + Math.abs(y + 305) * 0.063), 0.138, border, 6, 0.044);
  }
}
