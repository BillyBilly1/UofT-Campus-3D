// 142–160 Kendal, Casa Loma campus. The curved front is the measured
// 358516 ring. The silver-framed double doors, blue curved fascia and
// concrete soffit follow the campus entrance photographs. Beyond the
// forecourt, course heights and the number of laboratory windows are
// estimates. The light wells and octagonal roofs follow the 2025 ortho.
import {
  B,
  M,
  v,
  group,
  plate,
  perimeter,
  panel,
  rod,
  pipe,
  side,
  under,
  quad,
  line,
  oak,
  ink,
  iron,
  glazing,
  lead,
  zinc,
  cream,
  lamp,
  stone,
  brass,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { concrete, soil, gravel } from '../spadina-north/parts.js';
import { border, species } from '../spadina-north/gardens-detail.js';
import { northCourt } from './macpherson-rings.js';
import { grid, walk } from './lofts.js';
const newBlue = new M(0x235164, 0.374);
const stoneWall = new M(0xb2a897, 0.0216),
  charcoal = new M(0x3e484d, 0.387),
  glassShade = new M(0x51636b, 0.37914),
  silver = new M(0xb7b9b7, 0.435),
  sign = new M(0x1a416a, 0.328),
  brick = new M(0x873f35, 0.0215),
  brown = new M(0x8e6f5c, 0.0218),
  creamBrick = new M(0xb9a282, 0.0215),
  factoryPanels = new M(0xd9d7ca, 0.0216),
  ochreFacing = new M(0xc99963, 0.0215),
  serviceWing = new M(0x98513f, 0.0215),
  ribbonPanel = new M(0xd2d3ce, 0.0216);

function setDoors(id, i, x, z, t, width) {
  const a = x - width * 0.5,
    b = x + width * 0.5;
  grid(a, b, z, t, 2, 1, silver, lead, 2.771);
  for (const p of [x - 0.169, x + 0.169]) {
    pipe(p, -0.039, z + 0.831, z + 1.486, 0.023, silver, 6);
    for (const u of [z + 0.881, z + 1.436]) B(p - 0.016, -0.05, u, p + 0.018, 0.151, u + 0.034, silver);
  }
  B(a, -0.089, z - 0.115, b, 0.141, z + 0.022, concrete);
  B(a, 0.009, z, b, 0.131, z + 0.224, silver);
  B(x - 0.53, 0.613, t - 0.083, x + 0.55, 1.174, t - 0.016, lamp);
  B(a + 0.15, 2.155, z, b - 0.125, 2.628, z + 0.856, oak);
  B(a + 0.061, 2.078, z + 0.847, b - 0.071, 2.733, z + 0.921, stone);
  walk(id, i, x, width + 0.359, 0.051);
}
function studentCentre(w, i) {
  const x = w / 2;
  B(0.022, -3.583, 0.061, w - 0.021, 0.132, 0.168, concrete);
  grid(0.033, 2.452, 0.156, 2.717, 2, 1, silver, glassShade);
  setDoors(358516, i, 3.477, 0.179, 2.717, 2.05);
  grid(4.502, w - 4.513, 0.156, 2.717, 3, 1, silver, glassShade);
  setDoors(358516, i, w - 3.488, 0.179, 2.717, 2.05);
  grid(w - 2.463, w - 0.03, 0.156, 2.717, 2, 1, silver, glassShade);
  grid(0, w, 2.717, 4.063, 12, 1, silver, glassShade);
  B(-0.066, -0.073, 0.124, 0.065, 0.121, 4.069, stoneWall);
  B(w - 0.067, -0.063, 0.115, w + 0.06, 0.137, 4.069, stoneWall);
  // The two radii are distinct: a stepped outer concrete face and
  // a narrower lower return behind the blue metal sign band.
  for (let j = 0; j < 14; j++) {
    const at = (k, z) => v((w * k) / 14, -3.862 + 0.027 * (k - 7) ** 2, z);
    const a = at(j, 3.932),
      b = at(j + 1, 3.932),
      l = v(a.x, 0.129, 3.932),
      r = v(b.x, 0.129, 3.932);
    quad(a, l, r, b, stoneWall);
    quad(a, b, at(j + 1, 4.424), at(j, 4.424), sign);
    quad(at(j, 4.424), at(j + 1, 4.424), at(j + 1, 5.386), at(j, 5.386), stoneWall);
    quad(at(j, 5.386), at(j + 1, 5.386), v(b.x, 0.117, 5.386), v(a.x, 0.117, 5.386), lead);
    const u = (a.x + b.x) / 2;
    pipe(u, -1.089, 3.917, 3.934, 0.068, lamp, 6);
  }
  for (const p of [0.029, w - 0.04]) B(p - 0.069, -2.557, 3.921, p + 0.069, 0.162, 5.387, stoneWall);
  B(w - 0.271, -2.524, 0.114, w + 0.043, 0.046, 3.939, stoneWall);
  B(x - 3.455, -3.979, 4.367, x + 3.452, -3.27, 5.062, stoneWall);
  B(x - 3.462, -3.995, 3.977, x + 3.469, -3.29, 4.419, sign);
  line('GEORGE BROWN', x, -3.988, 4.501, 6.179, 0.451, cream, 1, 0.024);
  line('COLLEGE', x + 1.887, -4.012, 4.043, 1.816, 0.228, cream, 1, 0.013);
  panel(0, w, 0, 4.063, 5.367, stoneWall);
  for (const x of [1.701, w - 1.807]) {
    B(x - 0.423, -0.102, 1.017, x + 0.426, 0.027, 2.187, sign);
    line(i === 48 ? 'E' : 'C', x, -0.11, 1.51, 0.49, 0.471, cream);
  }
}
function ribbon(w, i, f, t, m, open, j) {
  const a = Math.min(0.72, w * 0.14),
    l = a,
    r = w - a;
  const z = f + (t - f) * (open ? 0.05 : 0.247),
    h = t - (t - f) * (open ? 0.049 : 0.232);
  panel(0, l, 0, f, t, m);
  panel(r, w, 0, f, t, m);
  panel(l, r, 0, f, z, m);
  panel(l, r, 0, h, t, m);
  grid(
    l,
    r,
    z,
    h,
    Math.max(1, Math.round((r - l) / (open ? 1.23 : 1.475))),
    open ? 2 : 1,
    open ? silver : charcoal,
    glassShade,
  );
  if (!j && open) {
    B(l + 0.19, 0.618, z + 0.037, r - 0.211, 0.94, z + 0.758, oak);
    for (let u = l + 0.453; u < r - 0.157; u += 1.874)
      B(u - 0.047, 0.441, h - 0.245, u + 0.048, 0.817, h - 0.184, lamp);
  }
  if (w > 3.66) B(0, -0.08, t - 0.114, w, 0.054, t + 0.006, open ? lead : stone);
}
function collegeWing(w, i, h) {
  const south = i >= 29 && i <= 59,
    glazed = [45, 48, 53, 58, 59, 60].includes(i);
  const m = south || i < 3 ? ribbonPanel : i < 19 ? creamBrick : brown;
  if (w < 2.913) {
    panel(0, w, 0, 0.078, h, m);
    if (i >= 30 && i < 44) {
      for (const z of [4.081, 8.141, 12.179]) B(0, -0.019, z, w, 0.048, z + 0.041, stone);
      // A continuous blue-green clerestory turns on the cylinder next
      // to 140 Kendal. Keep the reveals on the angled facets.
      if (w > 0.274) {
        for (const z of [5.526, 9.581, 13.397]) {
          B(0, -0.104, z, w, -0.021, z + 1.709, glassShade);
          panel(0.021, w - 0.019, -0.111, z + 0.042, z + 1.663, newBlue);
          B(0.01, -0.152, z - 0.054, w - 0.004, 0.005, z + 0.013, silver);
        }
      }
    }
    return;
  }
  if (i === 48) {
    studentCentre(w, i);
    ribbon(w, i, 5.311, 8.721, m, true, 1);
    ribbon(w, i, 8.721, 12.368, m, false, 2);
    ribbon(w, i, 12.368, h, m, false, 3);
  } else if (i === 60) {
    const x = w / 2;
    panel(0, w, 0, 3.516, 4.127, creamBrick);
    grid(0, x - 1.173, 0.169, 3.516, 6, 2, charcoal, glassShade);
    setDoors(358516, i, x, 0.184, 2.566, 2.346);
    grid(x - 1.173, x + 1.173, 2.566, 3.516, 2, 1, charcoal, glassShade);
    grid(x + 1.173, w, 0.169, 3.516, 6, 2, charcoal, glassShade);
    B(0, -2.446, 3.477, w, 0.047, 3.649, silver);
    B(x - 3.763, -2.472, 3.56, x + 3.761, 0.09, 4.353, sign);
    line('GEORGE BROWN', x, -2.483, 3.744, 5.662, 0.41, cream, 1, 0.012);
    for (const u of [1.126, w - 1.182]) pipe(u, -1.969, 0.134, 3.513, 0.174, stone, 9);
    for (let j = 1; j < 4; j++) ribbon(w, i, 4.127 + (j - 1) * 4.137, 4.127 + j * 4.137, brown, false, j);
  } else if (w < 5.037 || i < 12 || i > 69) {
    panel(0, w, 0, 0.08, h, m);
    if (w > 6.721) for (const j of [1, 2, 3]) B(0, -0.068, j * 4.117, w, 0.025, j * 4.117 + 0.118, concrete);
  } else {
    for (let j = 0; j < 4; j++)
      ribbon(w, i, 0.071 + (j * (h - 0.071)) / 4, 0.071 + ((j + 1) * (h - 0.071)) / 4, m, glazed, j);
    if (!glazed) for (let u = 4.151; u < w - 0.841; u += 5.801) B(u, -0.241, 0.129, u + 0.252, 0.081, h, m);
  }
  B(0, -0.119, h - 0.113, w, 0.217, h + 0.114, lead);
}
function kendal() {
  const [h, r] = northCourt[358516];
  group('乔治布朗学院 · Casa Loma / 142–160 Kendal');
  perimeter(r, (w, i) => collegeWing(w, i, h));
  plate(r, h, stone);
  for (const [x, y, radius] of [
    [-91.393, 1804.093, 6.57],
    [-91.286, 1827.517, 6.531],
    [-118.164, 1803.823, 6.193],
    [-118.415, 1827.049, 6.23],
    [-115.27, 1769.262, 5.77],
    [-141.993, 1776.238, 5.361],
    [-158.229, 1776.819, 5.339],
  ]) {
    pipe(x, y, h - 0.02, h + 1.373, radius, concrete, 8);
    pipe(x, y, h + 1.362, h + 1.512, radius + 0.169, silver, 8);
    pipe(x, y, h + 1.501, h + 1.617, radius - 0.242, brown, 8);
  }
  B(-165.314, 1713.131, h, -151.331, 1734.918, h + 1.542, serviceWing);
  B(-164.682, 1713.843, h + 1.546, -151.943, 1734.16, h + 1.656, concrete);
  B(-128.47, 1723.021, h, -101.449, 1731.622, h + 0.379, stone);
  for (const x of [-126.49, -121.899, -117.358, -112.703, -108.154]) {
    B(x, 1724.584, h + 0.364, x + 2.42, 1730.766, h + 1.366, iron);
    B(x - 0.132, 1724.435, h + 1.352, x + 2.56, 1730.93, h + 1.49, zinc);
  }
  // The east entrance forecourt, retaining bed and route to the back
  // entrance have distinct slab joints. Keep the 500 Macpherson walk
  // on the opposite side of the carriageway.
  B(-90.624, 1710.741, 0.058, -73.868, 1767.216, 0.162, concrete);
  B(-91.593, 1767.211, 0.04, -73.854, 1845.657, 0.158, stone);
  for (let y = 1712.926; y < 1767; y += 2.388) B(-86.796, y, 0.152, -73.962, y + 0.017, 0.165, lead);
  B(-83.352, 1766.337, 0.132, -78.318, 1786.348, 0.266, stoneWall);
  B(-83.25, 1766.481, 0.264, -78.419, 1786.187, 0.292, soil);
  border([-79.063, 1766.617], [-79.087, 1785.87], species.Yew, 1.21, 1.377, 1.281, 0.297);
  for (const y of [1768.637, 1772.971, 1777.318, 1781.658]) {
    B(-78.184, y, 0.16, -77.876, y + 0.27, 0.658, concrete);
    B(-78.185, y + 2.47, 0.16, -77.877, y + 2.763, 0.658, concrete);
    for (const x of [-78.394, -78.242, -78.089, -77.945])
      B(x, y - 0.103, 0.65, x + 0.118, y + 2.856, 0.724, oak);
  }
  B(-129.926, 1711.841, 0.062, -95.618, 1716.053, 0.225, soil);
  border([-128.926, 1712.065], [-96.251, 1712.17], species.Box, 1.367, 1.638, 1.159, 0.23);
}
function serviceFlight() {
  // Off-white stair leading from the rear court to the second floor,
  // visible behind the rail tracks in Signet photo 319.
  const x = -128.906,
    y = 1681.716,
    d = 0.249;
  for (let j = 0; j < 23; j++) {
    const u = x + j * d,
      z = 0.154 + (j + 1) * 0.173;
    B(u, y, z - 0.068, u + d + 0.002, y + 1.203, z, silver);
    if (j % 3 === 0)
      for (const t of [y + 0.023, y + 1.166]) pipe(u + 0.088, t, z - 0.127, z + 0.907, 0.016, zinc, 5);
  }
  for (const t of [y + 0.027, y + 1.143]) {
    rod(v(x, t, 0.158), v(x + 23 * d, t, 4.059), 0.065, silver, 4);
    for (const z of [0.642, 1.156]) rod(v(x, t, z), v(x + 23 * d, t, z + 3.967), 0.024, factoryPanels, 5);
  }
  B(x + 23 * d, y - 0.032, 4.048, x + 23 * d + 1.876, y + 1.369, 4.159, factoryPanels);
  for (const q of [x + 23 * d + 0.106, x + 23 * d + 1.708])
    B(q - 0.038, y + 0.026, 0.113, q + 0.038, y + 0.109, 4.168, lead);
  B(x + 23 * d + 0.342, y + 1.243, 4.121, x + 23 * d + 1.445, y + 1.419, 6.437, factoryPanels);
  B(x + 23 * d + 0.413, y + 1.187, 5.135, x + 23 * d + 1.358, y + 1.251, 6.381, glassShade);
  B(x + 23 * d + 1.148, y + 1.125, 4.983, x + 23 * d + 1.292, y + 1.261, 5.057, iron);
  block(x, y, x + 23 * d + 1.876, y + 1.239);
}
function bridgman() {
  const [h, r] = northCourt[356499];
  group('肯德尔大道 · 140 Kendal / 3–5 Bridgman');
  perimeter(r, (w, i) => {
    if (w < 4.11) {
      panel(0, w, 0, 0.056, h, factoryPanels);
      return;
    }
    if (i === 5) {
      panel(0, w, 0, 0.068, h, factoryPanels);
      for (const x of [0.174, 6.221, 12.284]) B(x, -0.041, 0.138, x + 0.024, 0.012, h, stoneWall);
      for (const z of [0.538, 3.895, 7.641]) B(0, -0.024, z, w, 0.034, z + 0.028, stoneWall);
      for (const [a, u, z, t] of [
        [1.341, 4.169, 1.772, 2.743],
        [10.231, 13.526, 1.087, 2.231],
        [14.981, 17.875, 1.119, 2.258],
        [10.229, 13.493, 5.133, 6.301],
        [14.981, 17.887, 5.178, 6.269],
      ]) {
        B(a, -0.099, z, u, -0.023, t, newBlue);
        B(a, -0.143, z - 0.058, u, -0.022, z + 0.024, silver);
        B(a, -0.109, (z + t) / 2, u, -0.03, (z + t) / 2 + 0.039, silver);
        for (const x of [a, (u + a) / 2, u]) B(x - 0.034, -0.132, z, x + 0.036, -0.028, t, silver);
      }
      return;
    }
    const count = i === 1 ? 5 : i === 0 ? 3 : Math.max(1, Math.round(w / 7.66));
    for (let j = 0; j < count; j++) {
      const x = (j * w) / count,
        s = ((j + 1) * w) / count;
      panel(x, x + 0.613, 0, 0.06, h, factoryPanels);
      panel(s - 0.613, s, 0, 0.06, h, factoryPanels);
      const l = x + 0.613,
        b = s - 0.613,
        c = (l + b) / 2;
      panel(l, b, 0, 3.363, 4.741, factoryPanels);
      panel(l, b, 0, 6.991, h, factoryPanels);
      grid(l, b, 4.741, 6.991, Math.ceil((b - l) / 1.457), 2, charcoal, glassShade);
      if ((i === 0 && j === 1) || (i === 1 && (j === 1 || j === 4))) {
        panel(l, c - 0.699, 0, 0.073, 3.363, factoryPanels);
        panel(c + 0.699, b, 0, 0.073, 3.363, factoryPanels);
        setDoors(356499, i, c, 0.191, 2.512, 1.398);
        panel(c - 0.699, c + 0.699, 0, 2.512, 3.363, factoryPanels);
        const n = i === 0 ? '140' : j === 1 ? '3' : '5';
        B(c - 1.087, -0.712, 2.603, c + 1.087, 0.063, 2.935, ink);
        line(n, c, -0.723, 2.649, 0.496, 0.211, white);
      } else {
        panel(l, b, 0, 0.083, 1.298, factoryPanels);
        grid(l, b, 1.298, 3.363, Math.ceil((b - l) / 1.382), 2, charcoal, glassShade);
      }
    }
    B(0, -0.133, h - 0.18, w, 0.115, h + 0.047, lead);
  });
  plate(r, h, gravel);
  B(-131.462, 1679.235, 0.083, -74.301, 1683.43, 0.148, concrete);
  serviceFlight();
  B(-118.451, 1688.919, h - 0.113, -114.366, 1693.338, h + 2.468, factoryPanels);
  B(-118.541, 1688.837, h + 2.443, -114.269, 1693.43, h + 2.582, lead);
  B(-103.187, 1687.475, h - 0.02, -99.217, 1693.119, h + 1.458, serviceWing);
  B(-103.259, 1687.42, h + 1.447, -99.107, 1693.221, h + 1.552, lead);
  B(-73.443, 1689.232, 0.055, -71.576, 1694.896, 0.149, concrete);
  B(-71.596, 1689.232, 0.055, -67.776, 1691.204, 0.149, concrete);
  B(-76.421, 1683.081, 0.042, -73.361, 1699.883, 0.132, stoneWall);
  for (const [x, y, w] of [
    [-121.44, 1689.36, 4.71],
    [-113.56, 1687.214, 4.351],
    [-102.38, 1690.771, 6.862],
    [-84.465, 1691.117, 3.16],
  ]) {
    B(x, y, h, x + w, y + 1.933, h + 0.876, concrete);
    B(x - 0.098, y - 0.131, h + 0.865, x + w + 0.087, y + 2.039, h + 0.972, iron);
  }
}
const white = new M(0xeeeae0, 0.292);
function residence() {
  const [h, r] = northCourt[358485];
  group('肯德尔大道 · Habayit Shelanu / 155 Kendal');
  perimeter(r, (w, i) => {
    // The two faces toward the forecourt are blank ochre brick
    // with four short, pale horizontal stone bands. The western wing
    // is lifted on pillars above the turnout.
    if (i === 17 || i === 33) {
      const n = i === 17 ? 4 : 2;
      if (i === 17) {
        B(0, 0, 0.064, w, 3.467, 0.178, concrete);
        B(0, 0, 2.581, w, 3.508, 2.921, stoneWall);
        panel(0, w, 3.419, 0.118, 2.663, lead);
        for (const u of [0.154, 4.343, 8.897, w - 0.147])
          B(u - 0.114, 0.031, 0.061, u + 0.114, 0.362, 2.663, stoneWall);
        for (const u of [0, w - 0.169]) B(u, 0, 0.071, u + 0.178, 3.451, 2.717, brick);
      }
      panel(0, w, 0, i === 17 ? 2.711 : 0.073, h, ochreFacing);
      for (const z of [3.482, 6.116, 8.744, 11.425]) {
        for (let j = 0; j < n; j++)
          B(1.704 + j * 2.266, -0.051, z, 2.827 + j * 2.266, 0.025, z + 0.196, factoryPanels);
      }
      B(0, -0.081, h - 0.176, w, 0.083, h + 0.07, stone);
      return;
    }
    if (w < 2.14) {
      panel(0, w, 0, 0.083, h, ochreFacing);
      return;
    }
    const count = Math.max(1, Math.round(w / 3.838));
    for (let j = 0; j < count; j++) {
      const l = (j * w) / count,
        b = ((j + 1) * w) / count;
      for (let k = 0; k < 5; k++) {
        const z = 0.062 + (k * (h - 0.062)) / 5,
          t = 0.062 + ((k + 1) * (h - 0.062)) / 5;
        const a = l + 0.452,
          e = b - 0.452;
        if (k === 0 && i === 8) {
          setDoors(358485, i, w / 2, 0.186, 2.531, 1.864);
          panel(0, w / 2 - 0.932, 0, 0.07, t, brick);
          panel(w / 2 + 0.932, w, 0, 0.07, t, brick);
          panel(w / 2 - 0.932, w / 2 + 0.932, 0, 2.531, t, brick);
          B(0, -1.354, 2.628, w, 0.111, 2.823, lead);
          B(0.057, -1.379, 2.711, w - 0.044, 0.081, 3.102, ink);
          line('155', w / 2, -1.392, 2.766, 0.681, 0.243, cream, 1, 0.009);
          continue;
        }
        const height = t - 0.419;
        panel(l, a, 0, z, t, ochreFacing);
        panel(e, b, 0, z, t, ochreFacing);
        panel(a, e, 0, z, z + 0.728, ochreFacing);
        panel(a, e, 0, height, t, stoneWall);
        grid(a, e, z + 0.728, height, e - a > 1.55 ? 2 : 1, 1, iron, glassShade, 0.765);
        panel(a + 0.058, e - 0.059, 0.333, height - 0.217, height - 0.038, stone);
      }
    }
  });
  plate(r, h, concrete);
  B(-56.453, 1785.905, h, -51.412, 1792.439, h + 1.255, stone);
  B(-56.613, 1785.834, h + 1.249, -51.335, 1792.51, h + 1.349, lead);
  B(-60.05, 1733.773, 0.076, -21.526, 1762.827, 0.163, gravel);
  for (const x of [-59.177, -47.16, -38.269, -27.732])
    for (let y = 1736.071; y < 1762.1; y += 2.87) B(x, y, 0.154, x + 4.722, y + 0.097, 0.169, cream);
  B(-63.366, 1734.733, 0.072, -59.411, 1743.677, 0.175, concrete);
  border([-61.521, 1744.871], [-61.448, 1759.263], species.Box, 1.142, 1.047, 1.116, 0.164);
}
export function casaLoma() {
  kendal();
  bridgman();
  residence();
}
