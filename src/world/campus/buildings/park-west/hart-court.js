// Metalwork and planting at Hart House. Campus photographs from 2014 and
// 2023 and the 2024 ortho show a changing set of tables and umbrellas.
// Keep the two works of art as studies in scale and patina.
import { B, M, v, Z, rod, quad, place, pair, ash } from '../park-east/common.js';
import { parasol, diningSet } from './plaza.js';
import { trainIvy } from '../trail-ivy.js';
const dark = new M(0x282a28, 0.32),
  cast = new M(0x384741, 0.31),
  patina = new M(0x477062, 0.36),
  green = new M(0x579482, 0.32),
  ironwork = new M(0x303337, 0.42),
  steel = new M(0x817a6e, 0.348),
  fabric = new M(0xa63133, 0.22),
  soffit = new M(0x822323, 0.191);

// The wheel, two loop masses, slotted crossbar and raised spine read
// from across the circle without scanning or tracing the surface relief.
function forecourtBronze() {
  const z = 0.912;
  B(-0.62, -0.555, 0.131, 0.62, 0.555, 0.347, dark);
  rod(v(0, -0.185, z), v(0, 0.185, z), 0.588, cast, 20);
  for (const s of pair) {
    rod(v(0, s * 0.18, z), v(0, s * 0.231, z), 0.546, patina, 20);
    rod(v(0, s * 0.227, z), v(0, s * 0.242, z), 0.086, dark, 9);
    for (let i = 0; i < 16; i++) {
      const t = (i * Math.PI) / 8;
      const p = (r) => v(r * Math.cos(t), s * 0.233, z + r * Math.sin(t));
      rod(p(0.129), p(i % 2 ? 0.494 : 0.41), 0.029, cast, 4, 0.012);
    }
    rod(v(0.116 * s, 0, 1.363), v(0.309 * s, 0, 2.31), 0.105, cast, 6, 0.151);
    const p = (t) => v(s * (0.511 + 0.201 * Math.cos(t)), 0.06 * Math.cos(t), 1.786 + 0.22 * Math.sin(t));
    for (let k = 0; k < 8; k++) rod(p(k * 0.785), p((k + 1) * 0.785), 0.104, patina, 6, 0.115);
    B(s * 0.683 - 0.098, -0.187, 2.114, s * 0.683 + 0.098, 0.181, 2.636, cast);
  }
  B(-0.836, -0.191, 2.102, 0.832, 0.194, 2.314, cast);
  B(-0.836, -0.19, 2.419, 0.832, 0.193, 2.628, cast);
  B(-0.413, -0.087, 2.623, -0.179, 0.149, 3.576, cast);
  rod(v(-0.189, -0.226, 1.958), v(0.086, -0.226, 1.931), 0.188, patina, 8, 0.131);
  B(-0.289, -0.557, 0.139, 0.29, -0.566, 0.231, steel);
}
function seat() {
  for (const x of [-0.863, 0.863]) {
    for (const y of [-0.207, 0.191]) rod(v(x, y, 0.158), v(x, y, 0.593), 0.035, ironwork, 6);
    rod(v(x, -0.241, 0.561), v(x, 0.23, 0.561), 0.039, ironwork, 6);
    rod(v(x, -0.237, 0.563), v(x, -0.309, 1.115), 0.031, ironwork, 6);
    rod(v(x, 0.209, 0.56), v(x, 0.18, 0.742), 0.029, ironwork, 6);
    rod(v(x, 0.18, 0.742), v(x, -0.257, 0.742), 0.027, ironwork, 6);
  }
  for (let i = 0; i < 5; i++) {
    const y = -0.211 + i * 0.09,
      z = 0.691 + i * 0.089;
    B(-0.927, y, 0.559, 0.927, y + 0.072, 0.607, ironwork);
    B(-0.927, -0.224 - i * 0.011, z, 0.927, -0.162 - i * 0.011, z + 0.073, ironwork);
  }
}
// Long diagonal and curved supports on a green pedestal at the south
// end of the quadrangle's cross path. Static sculpture, no actor rig.
function courtBronze() {
  B(-0.509, -0.488, 0.154, 0.517, 0.496, 0.391, ash);
  B(-0.392, -0.391, 0.38, 0.392, 0.391, 0.549, dark);
  B(-0.366, -0.359, 0.537, 0.366, 0.359, 0.603, green);
  const p = (x, y, z) => v(x * 1.085, y * 1.085, 0.594 + (z - 0.594) * 1.087);
  const loop = (points, material) => {
    for (let i = 1; i < points.length; i++) {
      const [x, y, z, r] = points[i - 1],
        [a, b, c, t] = points[i];
      rod(p(x, y, z), p(a, b, c), r, material, 7, t);
    }
  };
  loop(
    [
      [-0.201, -0.047, 0.582, 0.081],
      [-0.233, -0.091, 0.905, 0.067],
      [-0.137, -0.114, 1.257, 0.083],
      [-0.207, -0.197, 1.689, 0.18],
      [0.027, -0.127, 1.774, 0.212],
      [0.142, 0.147, 1.981, 0.176],
      [0.106, 0.243, 1.916, 0.136],
    ],
    green,
  );
  loop(
    [
      [0.211, 0.081, 0.608, 0.05],
      [0.13, 0.147, 1.127, 0.085],
      [0.036, -0.129, 1.51, 0.121],
      [-0.207, -0.177, 1.646, 0.142],
    ],
    green,
  );
  loop(
    [
      [-0.251, -0.139, 1.733, 0.105],
      [-0.229, 0.151, 1.404, 0.071],
      [0.102, 0.172, 1.193, 0.073],
      [0.239, 0.114, 1.472, 0.054],
      [0.132, -0.109, 1.71, 0.081],
    ],
    patina,
  );
  rod(p(0.152, 0.187, 1.912), p(0.114, 0.217, 2.098), 0.132, green, 9, 0.081);
}
function courtPlanting() {
  for (const [a, b] of [
    [735.19, 749.692],
    [753.318, 767.802],
  ]) {
    for (let x = a; x < b; x += 0.151) {
      const heavy = (x - a) % 1.706 < 0.163;
      rod(v(x, 114.187, 0.172), v(x, 114.187, heavy ? 0.934 : 0.819), heavy ? 0.029 : 0.013, ironwork, 4);
    }
    for (const h of [0.318, 0.777]) rod(v(a, 114.187, h), v(b, 114.187, h), 0.022, ironwork, 5);
  }
  for (const x of [749.127, 753.91])
    for (const y of [122.307, 127.08]) {
      rod(v(x, y, 0.581), v(x, y, 1.594), 0.032, cast, 5);
      for (let j = 0; j < 7; j++) {
        const tip = v(x + 0.23 * Math.sin(j * 2.439), y + 0.16 * Math.cos(j * 2.439), 1.361 + 0.081 * j);
        rod(v(x, y, 1.289), tip, 0.028, patina, 4, 0.063);
        rod(tip, tip.add(Z.scale(0.171)), 0.136, new M(j % 2 ? 0x45642a : 0x657e43, 0.0217), 5, 0.076);
      }
    }
}
function terrace() {
  const x = 737.88,
    u = 744.631,
    y = 91.622;
  const p = (a, t) => v(a, y + t, 2.608 + t * 0.197);
  quad(p(x, 0), p(u, 0), p(u, 2.977), p(x, 2.977), fabric);
  quad(p(u, 2.977), p(u, 0), p(x, 0), p(x, 2.977), soffit);
  B(x, y - 0.032, 2.457, u, y + 0.042, 2.615, fabric);
  for (const a of [x, u]) {
    rod(v(a, y, 0.141), p(a, 0), 0.043, steel, 6);
    rod(p(a, 0), p(a, 2.977), 0.039, steel, 6);
    quad(p(a, 0), p(a, 2.982), v(a, y + 2.982, 2.46), v(a, y, 2.46), fabric);
  }
  for (const x of [747.198, 749.673, 752.148, 754.623]) {
    const y = 91.681;
    parasol(x, y, 0.172, 1.23, new M(x > 754 ? 0x8b2226 : 0x46456a, 0.22));
    diningSet(x, y, 0.168);
  }
  for (const x of [746.798, 749.453]) diningSet(x, 88.443, 0.167);
  place(v(740.968, 93.451), v(-1, 0), seat);
  place(v(744.73, 93.118), v(-1, 0), seat);
  place(v(766.182, 93.415), v(-1, 0), seat);
  B(739.411, 83.387, 0.114, 745.375, 84.136, 0.621, ash);
}
export function hartGarden() {
  place(v(752.243, 88.13), v(0.986, -0.166).unit(), forecourtBronze);
  place(v(751.492, 114.612), v(1, 0), courtBronze);
  place(v(753.423, 115.692), v(1, 0), seat);
  terrace();
  courtPlanting();
  // Offset climbing stems from their roots. Short branches run over
  // lintels and below sills. Keep views through both tiers of windows.
  const ivy = [
    [735.821, 736.271, 95.39, 0.66, 6.87, 0.176],
    [736.191, 737.722, 95.317, 1.26, 2.177, 0.176],
    [738.061, 741.915, 95.311, 1.91, 1.153, 5.516],
    [739.338, 740.018, 95.324, 0.681, 8.412, 0.951],
    [740.646, 742.032, 95.321, 1.296, 6.682, 0.632],
    [740.647, 741.591, 95.28, 1.142, 2.711, 6.457],
    [746.872, 748.273, 95.046, 1.253, 4.49, 0.59],
    [747.944, 748.628, 95.084, 0.798, 3.223, 2.992],
    [752.979, 754.146, 94.949, 1.034, 5.175, 0.239],
    [753.281, 754.167, 94.97, 0.636, 3.937, 4.388],
    [752.608, 755.641, 94.979, 1.447, 1.273, 5.497],
    [764.812, 766.664, 95.112, 1.051, 2.93, 0.47],
    [765.936, 766.644, 95.183, 0.71, 4.131, 2.484],
  ];
  for (const [x, u, y, w, h, b] of ivy) trainIvy(v(x, y), v(u, y), w, h, Math.round((x + h) * 211), b);
}
