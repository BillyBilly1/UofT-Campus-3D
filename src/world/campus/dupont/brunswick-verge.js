import { mansard, rakeEnd } from './duplex-roofs.js';
import { industrialElevation } from './industrial-storm.js';
import { brunswickFaces, dupontBay } from './brunswick-houses.js';
// Outside the marked street limits, the ground still has to support
// the view down Brunswick and along Dupont from the intersection.
import {
  B,
  M,
  v,
  quad,
  group,
  panel,
  perimeter,
  plate,
  hip,
  iron,
  zinc,
  ash,
  lead,
  oak,
  cream,
  lamp,
  stone,
  brass,
  ink,
} from '../buildings/axis-north/fabric.js';
import {
  moss,
  buff,
  band,
  concrete,
  gravel,
  timber,
  russet,
  entrance,
  stoop,
  chimney,
  gable,
  shingles,
} from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { turf, roof, stucco, plum } from './details.js';
import { outerRings } from './brunswick-rings.js';

function strip(x, y, r, t, z, m) {
  quad(v(x, y, z), v(r, y, z), v(r, t, z), v(x, t, z), m);
}

export function outerJunction(opening) {
  // The ground is made of small tiles to keep it in the same streaming
  // cells as the adjacent houses. A single long quad disappears at its edge.
  for (let x = -405; x < -145; x += 40)
    for (let y = 1296; y < 1710; y += 40) {
      strip(x, y, x + 40, y + 40, -0.065, turf);
    }
  // The western Dupont strip and both pavements now use the same
  // surveyed profiles as the rest of the block. Carry the tile edge
  // through the final 2 m under the garage lane at the northern limit.
  for (let x = -325; x < -245; x += 40)
    strip(x,1736,x+40,1738,-0.065,turf);
  // Brunswick and both continuous kerbs now come from the street
  // profiles. Keep only the two raised beds next to the existing doors.
  for (const [x, u] of [
    [-181.5, -174.24],
    [-162.18, -152.82],
  ]) {
    strip(x, 1462, u, 1509.451, 0.095, turf);
  }
  for (const [x, u, y, t] of [
    [-183.21, -174.19, 1520.08, 1522.64],
    [-183.14, -174.16, 1508.98, 1510.77],
    [-183.19, -174.16, 1516.68, 1518.84],
    [-162.28, -153.21, 1518.654, 1520.397],
    [-162.28, -153.21, 1526.472, 1528.139],
    [-162.27, -153.43, 1512.36, 1514.35],
  ])
    B(x, y, 0.028, u, t, 0.165, concrete);
  for (const [x, y, d] of [
    [-183.09, 1519.451, 8.595],
    [-183.087, 1511.33, 7.111],
    [-161.94, 1518.12, 7.551],
    [-162.02, 1528.48, 8.46],
  ]) {
    B(x, y, 0.126, x + d, y + 0.087, 0.214, stone);
    for (let a = x; a < x + d; a += 1.3) B(a, y, 0.175, a + 0.077, y + 0.073, 0.942, iron);
    for (const z of [0.376, 0.869]) B(x, y + 0.017, z, x + d, y + 0.07, z + 0.034, iron);
  }
  for (const [x, y, w, d] of [
    [-180.72, 1513.96, 1.16, 3.424],
    [-177.88, 1515.11, 2.434, 1.02],
    [-159.24, 1515.32, 4.69, 0.88],
    [-160.676, 1524.172, 2.186, 0.74],
  ])
    shrub(x, y, species.Box, w, d, 0.754);
  for (const x of [-207.747, -200.51, -196.32, -189.811]) shrub(x, 1505.85, species.Yew, 4.35, 2.273, 2.132);
  for (const y of [1472.194, 1477.353, 1484.186, 1489.902, 1494.467, 1500.937]) {
    shrub(-180.439, y, species.Yew, 2.46, 4.637, 1.89);
    shrub(-155.459, y - 1.351, species.Box, 3.156, 3.042, 1.379);
  }
  B(-246.55, 1566.936, -0.019, -212.938, 1588.474, 0.143, gravel);
  B(-246.562, 1528.704, -0.022, -235.139, 1547.106, 0.123, gravel);
  strip(-235.74, 1531.751, -212.531, 1547.11, 0.1391, concrete);
  for (const x of [-232.81, -228.425, -222.314, -218.678, -214.074]) {
    B(x - 0.543, 1565.278, 0.114, x + 0.549, 1567.673, 0.167, concrete);
  }
  for (const spec of facades) residence(opening, spec);
  gallery(opening);
  hip(-153.54, 1518.341, -139.48, 1528.462, 8.581, 11.728, 2.497, shingles);
  chimney(-147.74, 1526.816, 9.029, 11.921, 0.592, russet);
  hip(-195.11, 1520.44, -182.93, 1528.608, 6.787, 8.821, 1.88, roof);
  chimney(-191.785, 1527.329, 6.988, 9.117, 0.487, plum);
  hip(-194.41, 1508.62, -182.95, 1519.124, 6.644, 8.694, 2.681, roof);
  chimney(-192.241, 1513.846, 7.069, 9.167, 0.473, buff);
  hip(-153.621, 1512.189, -139.407, 1517.808, 6.901, 8.842, 2.142, shingles);
  // Upper west terrace of 532, overlooking the rear lane.
  B(-198.41, 1514.341, 6.632, -194.618, 1518.48, 6.796, oak);
  for (const y of [1514.371, 1518.418]) {
    for (let x = -198.357; x < -194.624; x += 0.62) B(x, y, 6.737, x + 0.046, y + 0.045, 7.649, iron);
    B(-198.383, y, 7.596, -194.573, y + 0.063, 7.661, ink);
  }
  for (let y = 1514.395; y < 1518.43; y += 0.312) B(-198.363, y, 6.702, -198.334, y + 0.032, 7.657, iron);
  B(-198.38, 1514.339, 7.596, -198.302, 1518.486, 7.661, ink);
  // 394's third-storey roof deck occupies the deeper eastern rear return.
  B(-218.066, 1579.487, 10.72, -214.768, 1586.391, 10.873, oak);
  for (const x of [-218.039, -214.844]) {
    for (let y = 1579.62; y < 1586.37; y += 0.28) B(x, y, 10.842, x + 0.033, y + 0.035, 11.884, iron);
    B(x - 0.022, 1579.581, 11.867, x + 0.078, 1586.372, 11.942, ink);
  }
  for (const y of [1579.536, 1586.293]) B(-218.02, y, 10.864, -214.793, y + 0.057, 11.93, iron);
  hip(-223.1, 1567.488, -214.022, 1577.482, 10.717, 12.411, 3.59, shingles);
  hip(-232.001, 1567.297, -223.11, 1577.706, 9.176, 11.19, 2.346, roof);
  chimney(-230.531, 1570.223, 9.347, 11.243, 0.578, russet);
  for (const y of [1573.954, 1577.51]) {
    B(-240.497, y, 7.961, -238.74, y + 1.363, 8.325, lead);
    B(-240.41, y + 0.093, 8.32, -238.82, y + 1.282, 8.409, zinc);
  }
}

// The front edge of each measured polygon is the local X axis.
// Bay positions, setbacks within openings and fittings are estimates.
// From bottom to top the fields are sill, lintel, number of lights.
const facades = [
  // Brunswick returns. The principal elevations are hand-fitted separately.
  [
    357647,
    buff,
    cream,
    [
      [
        [0, 4.576, 1.411, 4.034, 2],
        [4.576, 4.005, 4.998, 7.771, 2],
      ],
    ],
  ],
  [
    357974,
    russet,
    cream,
    [
      [
        [0, 3.807, 1.235, 3.4, 2],
        [3.807, 2.98, 4.193, 6.361, 1],
      ],
    ],
  ],
  [
    357774,
    russet,
    ink,
    [
      [
        [0, 3.916, 1.009, 3.323, 2],
        [3.916, 2.728, 4.318, 6.213, 2],
      ],
    ],
  ],
  [
    359996,
    russet,
    iron,
    [
      [
        [0, 4.047, 1.469, 3.411, 2],
        [4.047, 2.854, 4.734, 6.172, 1],
      ],
    ],
  ],
  [
    357833,
    plum,
    cream,
    [
      [
        [0, 3.96, 1.028, 3.102, 3],
        [3.96, 3.53, 4.556, 6.594, 2],
        [7.49, 3.24, 8.21, 9.891, 1],
      ],
      [0.444, 2.965, 5.739, 8.126],
      [
        [3.755, '396', 0.65, moss],
        [5.082, '394', 0.722, ink],
      ],
    ],
  ],
  [
    357809,
    russet,
    timber,
    [
      [
        [0, 4.228, 1.171, 3.512, 2],
        [4.228, 4.962, 4.94, 7.819, 2],
      ],
      [1.983, 3.976, 4.773, 6.71],
      [
        [0.944, '400', 0.536, iron],
        [7.578, '398', 0.873, timber],
      ],
    ],
  ],
  [
    357776,
    buff,
    iron,
    [
      [
        [0, 4.326, 0.637, 3.71, 3],
        [4.326, 3.644, 4.933, 7.163, 2],
      ],
      [1.986, 3.699, 4.328, 6.464],
      [
        [0.87, '404', 0.264, iron],
        [7.469, '402', 0.337, moss],
      ],
    ],
  ],
];

// Return windows are fitted to long side walls only. Each has a blind,
// deep sill and complete jambs. The narrow steps are solid party walls.
function endWall(open, w, h, wall, trim, levels, isRear) {
  if (w < 5.24) {
    panel(0, w, 0, 0.03, h, wall);
    return;
  }
  for (const [f, dy, z, t] of levels) {
    const width = w > 12.17 ? 1.323 : 1.087;
    const units = isRear ? [0.274, 0.746] : w > 11.21 ? [0.181, 0.398, 0.796] : [0.378, 0.738];
    for (let j = 0; j < units.length; j++) {
      const m = units[j] * w;
      const a = j ? (w * (units[j - 1] + units[j])) / 2 : 0;
      const b = j === units.length - 1 ? w : (w * (units[j] + units[j + 1])) / 2;
      open(
        a,
        b,
        f || 0.03,
        f + dy,
        m - width / 2,
        m + width / 2,
        z + 0.077,
        t - 0.114,
        wall,
        trim,
        isRear ? 2 : 1,
        stone,
        0.92,
      );
      panel(
        m - width / 2 + 0.075,
        m + width / 2 - 0.075,
        0.335,
        t - (isRear ? 0.448 : 0.724),
        t - 0.134,
        ash,
      );
      B(m - width / 2 - 0.093, -0.061, t - 0.114, m + width / 2 + 0.093, 0.098, t + 0.046, band);
    }
  }
}
const slateBlue = new M(0x3d5062, 0.29),
  siding = new M(0xd6d6d0, 0.0216);
function residence(open, [oid, wall, trim, [levels, windows, doors]]) {
  const [address, ridge, r] = outerRings[oid];
  const h = brunswickFaces[oid] ? levels.at(-1)[0] + levels.at(-1)[1] : ridge;
  group((address.includes('Brunswick') ? '布伦瑞克街 · ' : '杜邦街西端 · ') + address);
  perimeter(r, (w, i) => {
    if (i) {
      if (oid === 357833) {
        if (i === 1 || i === r.length - 1) {
          rakeEnd(w, 7.49, h, i !== 1, i === 1 ? siding : wall);
          return;
        }
        // The side toward 390 is light siding, with the shorter deck
        // projecting at the rear. South elevation has two white oriels.
        if (i >= 2 && i <= 6) {
          if (i < 4) {
            panel(0, w, 0, 0.11, h, siding);
            for (let z = 0.639; z < h - 0.071; z += 0.236) panel(0, w, -0.009, z, z + 0.012, stone);
            return;
          }
          endWall(open, w, h, siding, trim, levels, true);
          return;
        }
      }
      endWall(
        open,
        w,
        h,
        wall,
        trim,
        levels,
        Math.abs(r[i][0] - r[(i + 1) % r.length][0]) > 5.8 === address.includes('Dupont'),
      );
      return;
    }
    if (brunswickFaces[oid]) return brunswickFaces[oid](open, w, h);
    for (const [f, dy, z, t, n] of levels) {
      if (oid === 357833 && f > 7.2) {
        mansard(0, 4.418, 7.49, h, 2.275, 1.817, slateBlue, cream, cream, cream);
        mansard(4.418, w, 7.49, h, w - 1.998, 1.987, slateBlue, cream, cream, cream);
        break;
      }
      const bays = [];
      for (let j = 0; j < windows.length; j += 2) {
        const l = windows[j],
          u = windows[j + 1];
        if (f > 7.2 && u - l < 1.62) continue;
        const m = (l + u) / 2;
        const half = (u - l) * (!f ? 0.5 : f > 7.2 ? 0.265 : 0.369);
        bays.push([m - half, m + half, null]);
      }
      // The mirrored porches at 394/396 take the centre
      // bay at grade. Their shared upper light has a narrower mullion.
      if (!f)
        for (const d of doors) {
          for (let j = bays.length - 1; j >= 0; j--)
            if (bays[j][0] < d[0] + 0.57 && bays[j][1] > d[0] - 0.57) bays.splice(j, 1);
          bays.push([d[0] - 0.516, d[0] + 0.516, d]);
        }
      if (f && oid === 357833) bays.push([3.876, 4.927, null]);
      if (f && oid === 359996) bays.push([3.583, 4.732, null]);
      bays.sort((a, b) => a[0] - b[0]);
      for (let j = 0; j < bays.length; j++) {
        const [l, u, d] = bays[j];
        const a = j ? (bays[j - 1][1] + l) / 2 : 0;
        const b = j + 1 < bays.length ? (u + bays[j + 1][0]) / 2 : w;
        if (d) {
          const [x, no, s, m] = d;
          panel(a, l, 0, 0.03, dy, wall);
          panel(u, b, 0, 0.03, dy, wall);
          panel(l, u, 0, 0.03, s, stone);
          panel(l, u, 0, s + 2.431, dy, wall);
          entrance(x, 0, s, 1.032, 2.431, m, no);
          const steps = s < 0.4 ? 1 : Math.round((s - 0.12) / 0.175);
          const depth = 0.659;
          stoop(x, -depth, 1.27, depth, steps, s);
          B(
            x - 0.73,
            -Math.max(1.149, depth + 0.288 * steps + 0.085),
            0.047,
            x + 0.73,
            -depth,
            0.17,
            concrete,
          );
          const side = x < 1.7 ? x - 0.693 : x + 0.665;
          B(side - 0.054, -0.172, s + 1.528, side + 0.054, 0.007, s + 1.736, lamp);
          B(x - 0.742, -0.272, s + 2.43, x + 0.742, 0.042, s + 2.573, trim);
        } else if (oid === 357833 && f > 0 && f < 7 && (l > 5 || l < 3)) {
          dupontBay(open, a, b, f, dy, l, u, z, t, wall);
        } else {
          open(
            a,
            b,
            f || 0.03,
            f + dy,
            l,
            u,
            z,
            t,
            wall,
            trim,
            n,
            stone,
            f ? 1.132 : 1.943,
            oid === 357833 ? russet : ash,
          );
          const transom = t - (f ? 0.496 : 0.586);
          B(l + 0.034, 0.054, transom, u - 0.034, 0.141, transom + 0.061, trim);
          B(l - 0.114, -0.1, t, u + 0.112, 0.087, t + 0.154, oid === 357774 ? buff : stone);
          if (f) {
            const blind = oid === 357809 ? 0.476 : 0.307;
            panel(l + 0.016, u - 0.016, 0.338, t - blind, t, cream);
            panel(l + 0.016, u - 0.016, 0.313, t - blind - 0.027, t - blind, oak);
          } else {
            B(l + 0.128, 0.556, z + 0.043, u - 0.127, 1.204, z + 0.538, timber);
            B(l + 0.104, 0.514, z + 0.49, u - 0.108, 1.262, z + 0.627, oak);
            const x = l + (u - l) * 0.362;
            B(x, 0.766, z + 0.627, x + 0.025, 0.788, t - 0.613, brass);
            B(x - 0.101, 0.63, t - 0.724, x + 0.108, 0.882, t - 0.422, lamp);
          }
        }
      }
      if (f) B(0, -0.089, f - 0.129, w, 0.092, f + 0.012, band);
    }
    if (oid !== 357833) {
      B(-0.074, -0.18, h - 0.243, w + 0.068, 0.143, h - 0.098, trim);
      B(-0.088, -0.257, h - 0.097, w + 0.111, 0.196, h + 0.038, lead);
    }
    switch (oid) {
      case 357833:
        for (const x of [0.186, 2.914, 5.831, w - 0.187]) {
          B(x - 0.064, -1.184, 0.096, x + 0.069, -1.031, 3.421, cream);
          B(x - 0.107, -1.237, 0.084, x + 0.111, -0.967, 0.792, band);
          B(x - 0.106, -1.263, 3.128, x + 0.11, -0.987, 3.443, cream);
        }
        for (const [l, b] of [
          [0.12, 2.922],
          [5.803, w - 0.079],
        ]) {
          B(l, -1.249, 0.111, b, 0.017, 0.367, band);
          for (let x = l + 0.059; x < b - 0.04; x += 0.129)
            B(x - 0.011, -1.192, 0.354, x + 0.013, -1.155, 1.184, cream);
          B(l, -1.209, 1.173, b, -1.13, 1.248, cream);
        }
        B(-0.038, -1.327, 3.309, w + 0.029, 0.061, 3.438, cream);
        quad(
          v(-0.012, -1.334, 3.431),
          v(w + 0.017, -1.334, 3.431),
          v(w + 0.017, 0.039, 3.937),
          v(-0.012, 0.039, 3.937),
          slateBlue,
        );
        B(-0.06, -1.416, 3.328, w + 0.062, -1.296, 3.449, slateBlue);
        break;
      case 357809:
        B(0.096, -0.907, 3.026, 1.925, 0.084, 3.224, ink);
        B(0.206, -0.095, 2.036, 0.359, 0.043, 2.412, stone);
        gable(7.563, -0.965, 3.626, 2.054, 0.687, 1.099, russet, roof, cream, false);
        break;
      case 357776:
        B(0.098, -1.126, 3.83, w - 0.125, 0.04, 4.032, iron);
        for (const x of [1.925, 3.799, 6.919]) B(x, -0.187, 0.122, x + 0.116, 0.016, 3.838, stone);
        break;
    }
  });
  if (oid === 357833) {
    const q = r.map((p) => p.slice());
    q[0][1] += 1.168;
    q[1][1] += 1.168;
    plate(q, h, roof);
    B(-222.944, 1568.884, h - 0.029, -218.406, 1577.292, h + 0.024, new M(0x9e6656, 0.24));
    B(-218.397, 1568.871, h - 0.039, -214.172, 1577.266, h + 0.023, lead);
    B(-218.144, 1577.68, h - 0.046, -214.644, 1580.62, h + 0.118, oak);
    for (const x of [-218.062, -214.691]) {
      B(x - 0.029, 1577.676, h + 0.831, x + 0.033, 1580.619, h + 0.91, iron);
      for (let y = 1577.672; y < 1580.633; y += 0.143)
        B(x - 0.01, y, h + 0.111, x + 0.013, y + 0.024, h + 0.873, iron);
    }
    B(-218.101, 1580.57, h + 0.87, -214.68, 1580.621, h + 0.949, iron);
    for (let x = -218.036; x < -214.675; x += 0.15)
      B(x, 1580.584, h + 0.119, x + 0.021, 1580.617, h + 0.907, iron);
  } else plate(r, h, roof);
}

function gallery(open) {
  const [address, h, r] = outerRings[360020];
  group('杜邦街西端 · ' + address);
  perimeter(r, (w, i) => industrialElevation(open, w, i, h));
  plate(r, h, ash);
  for (const x of [-231.108, -220.103, -216.905]) {
    B(x, 1541.223, h, x + 1.148, 1542.553, h + 0.563, zinc);
    B(x - 0.04, 1541.173, h + 0.553, x + 1.191, 1542.62, h + 0.64, lead);
  }
}
