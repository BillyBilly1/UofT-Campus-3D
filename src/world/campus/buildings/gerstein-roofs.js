// The 2024 Toronto orthophoto separates the two runs of stacks, the old
// semicircular hall and the later terraces. Elevations are local estimates
// within the bands of 138711, 138712, 138714–16 and 138718.
import { flue } from './flues.js';
import {
  B, M, X, Y, Z, v, rod, pole, face, quad, tri, span, mix, glazing,
  frame, courses, stone, queenston, rubble, lead, steel, nickel, graphite,
  slate, pale, deep, lamp, Dice,
} from './gerstein-detail.js';

const cap = new M(0x77908b, 0.36);
const tar = new M(0x575457, 0.23);

const gravel = new M(0x706b67, 0.0214);

// Exposed membrane courses run under the paver walks. Slightly varying
// seam planes break up the sheen without duplicating the roof slab.
function membrane(x, y, w, d, z, pitch = 1.06) {
  const dice = new Dice(Math.round(x * 341 - y * 72));
  for (let u = x; u < x + w - 0.04; u += pitch) {
    const width = Math.min(pitch, x + w - u);
    const tint = new M(dice.tint(0x646063, 0.065), 0.0214);
    face(v(u, y, z), X.scale(width - 0.026), Y.scale(d), tint);
    for (let t = y + dice.sample(2, 7); t < y + d - 0.02; t += 8.4)
      face(v(u, t, z + 0.009), X.scale(width), Y.scale(0.017), tar);
  }
}

function flashing(x, y, u, t, z) {
  span([x, y], [u, t], (w) => {
    B(0, -0.069, z - 0.143, w, 0.248, z + 0.114, tar);
    B(-0.069, -0.111, z + 0.104, w + 0.067, 0.318, z + 0.186, cap);
    for (let s = 0.82; s < w; s += 1.94)
      B(s, -0.119, z + 0.102, s + 0.026, 0.328, z + 0.191, steel);
  });
}

function hatch(x, y, z, w, d) {
  B(x, y, z - 0.047, x + w, y + d, z + 0.298, steel);
  B(x - 0.07, y - 0.07, z + 0.283, x + w + 0.07, y + d + 0.07, z + 0.395, nickel);
  B(x + 0.078, y + 0.06, z + 0.389, x + w - 0.078, y + d - 0.06, z + 0.424, pale);
}

// First floor above the reading bay. Visible from UC Tower in the 1987
// photograph: tripartite windows below a dark horizontal drip.
function highLights(w, n, z) {
  B(0, 0, z - 0.18, w, 0.45, z + 0.731, queenston);
  B(0, 0, z + 2.621, w, 0.45, z + 3.524, queenston);
  B(0, 0.265, z + 0.567, w, 2.056, z + 0.728, stone);
  B(0, 0.268, z + 2.608, w, 2.056, z + 2.805, stone);
  B(0, 1.947, z + 0.706, w, 2.097, z + 2.716, deep);
  for (let j = 0; j < n; j++) {
    const l = (j * w) / n, r = ((j + 1) * w) / n;
    for (const [a, b] of [[l, l + 0.182], [r - 0.182, r]]) B(a, 0, z + 0.721, b, 0.44, z + 2.639, stone);
    frame(l + 0.18, r - 0.18, 0.144, z + 0.727, z + 2.63, 3, [z + 2.07], nickel, 0.051, -7);
    B(l + 0.11, -0.096, z + 0.637, r - 0.11, 0.225, z + 0.759, stone);
    if (j % 3 === 1) B(l + 0.38, 0.94, z + 2.541, r - 0.38, 1.053, z + 2.623, lamp);
  }
}

function serviceTerrace() {
  // The tall lift above the stacks is offset from the machinery enclosure.
  for (let j = 0; j < 59; j++) {
    const y = -100.81 + j * 0.824;
    B(778.487, y, 13.323, 779.68, y + 0.79, 13.401, j % 7 ? gravel : nickel);
  }
  for (let i = 0; i < 9; i++) {
    const x = 771.28 + i * 0.797;
    B(x, -97.11, 13.319, x + 0.765, -96.14, 13.402, gravel);
  }
  B(771.52, -101.341, 13.327, 776.974, -100.316, 13.836, steel);
  B(771.453, -101.399, 13.814, 777.063, -100.251, 13.912, nickel);
  for (const x of [772.26, 773.462, 774.664]) {
    pole(x, -100.819, 13.896, 14.143, 0.459, lead, 16);
    pole(x, -100.819, 14.125, 14.189, 0.494, nickel, 16);
    pole(x, -100.819, 14.189, 14.203, 0.428, graphite, 16);
    for (let j = -3; j <= 3; j++) {
      const r = Math.sqrt(0.415 ** 2 - (j * 0.114) ** 2);
      B(x - r, -100.832 + j * 0.114, 14.203, x + r, -100.81 + j * 0.114, 14.225, nickel);
    }
  }
  B(770.938, -99.302, 13.344, 771.835, -95.388, 14.24, nickel);
  B(771.101, -96.257, 13.343, 777.832, -95.387, 14.24, nickel);
  B(776.919, -99.958, 13.343, 777.843, -96.169, 14.246, nickel);
  for (let j = 0; j < 7; j++) {
    const x = 771.104 + 0.99 * j;
    B(x, -96.287, 14.205, x + 0.048, -95.348, 14.276, steel);
  }
  hatch(772.857, -64.113, 16.587, 1.19, 1.43);
}

export function upperWorks() {
  const a = v(737.69, -37.61, 9.683), b = v(736.791, -79.831, 9.683);
  quad(a, b, v(782.265, -79.965, 9.683), v(781.859, -37.44, 9.683), lead);
  B(737.759, -79.769, 9.52, 782.007, -37.659, 9.659, lead);
  // Terminate the low terrace at the outer chord of the apse. A complete
  // rectangular slab here used to cut through the fan trusses at 9.6 m.
  B(744.41, -92.581, 9.528, 782.324, -79.86, 9.673, lead);
  B(744.41, -101.31, 9.528, 747.482, -92.57, 9.673, lead);
  const arc = i => v(756.53 + 9.12 * Math.cos(Math.PI * i / 36), -101.65 + 9.03 * Math.sin(Math.PI * i / 36), 9.673);
  for (let i = 0; i < 36; i++) {
    const p = arc(i), q = arc(i + 1);
    quad(q, p, v(p.x, -92.568, 9.673), v(q.x, -92.568, 9.673), tar);
  }
  membrane(737.81, -79.76, 43.947, 42.064, 9.703, 1.32);
  membrane(744.496, -92.547, 20.26, 12.78, 9.7);
  flashing(a.x, a.y, b.x, b.y, 9.685);
  flashing(781.8, -37.437, a.x, a.y, 9.685);
  flashing(744.526, -79.977, 744.079, -101.21, 9.694);
  for (const x of [748.6, 753.18, 759.34]) hatch(x, -78.932, 9.702, 1.21, 2.369);

  // Perimeter only. The earlier solid box lay immediately behind the panes.
  span([764.7, -51.06], [764.706, -96.84], (w) => highLights(w, 16, 9.685));
  span([781.94, -50.99], [764.7, -51.06], (w) => highLights(w, 6, 9.685));
  B(766.83, -103.93, 9.608, 781.971, -53.302, 13.183, queenston);
  B(764.7, -104.11, 9.607, 766.907, -96.806, 13.183, queenston);
  B(764.497, -104.296, 13.127, 782.368, -50.791, 13.331, lead);
  membrane(764.646, -104.143, 17.482, 53.19, 13.349);
  flashing(764.646, -50.981, 764.619, -104.188, 13.337);
  flashing(782.127, -50.981, 764.646, -50.981, 13.337);
  flashing(764.619, -104.188, 782.127, -104.188, 13.337);
  // Narrower upper storey, five bays between solid stone ends.
  B(770.28, -84.662, 13.206, 776.489, -79.03, 16.391, queenston);
  B(770.28, -64.947, 13.206, 776.489, -59.771, 16.391, queenston);
  B(773.64, -79.112, 13.227, 776.489, -64.884, 16.391, queenston);
  span([770.28, -64.949], [770.28, -79.028], (w) => highLights(w, 5, 13.046));
  B(770.141, -84.834, 16.331, 776.642, -59.602, 16.573, lead);
  membrane(770.288, -84.609, 6.219, 24.724, 16.587);
  for (const x of [770.284, 776.475]) flashing(x, -59.81, x, -84.67, 16.55);
  for (const y of [-84.672, -59.812]) flashing(770.141, y, 776.622, y, 16.55);
  serviceTerrace();
}

// Slate laid in courses on pitched roofs, including hips with unequal
// lengths at eaves and ridge. Corners are ordered counter-clockwise.
function slope(a, b, c, d, steps) {
  quad(a, b, c, d, slate);
  for (let j = 1; j < steps; j++) {
    const p = mix(a, d, j / steps), q = mix(b, c, j / steps);
    const rise = d.sub(a).scale(0.016 / steps);
    quad(p, q, q.add(rise).add(Z.scale(0.03)), p.add(rise).add(Z.scale(0.03)), steel);
  }
  rod(a, b, 0.071, graphite, 6);
  rod(c, d, 0.078, cap, 8);
}

function southRange(x, y, u, t, z, h) {
  const mid = (x + u) / 2;
  const a = v(x, y, z), b = v(u, y, z), c = v(u, t, z), d = v(x, t, z);
  const e = v(mid, y, h), f = v(mid, t, h);
  slope(d, a, e, f, 26);
  slope(b, c, f, e, 26);
  tri(a, b, e, rubble);
  tri(c, d, f, rubble);
  for (const p of [a, b]) rod(p, e, 0.074, steel, 6);
  for (const p of [c, d]) rod(p, f, 0.074, steel, 6);
}

function chimney(x, y) {
  const dice = new Dice(Math.round(x * 322));
  pole(x, y, 11.474, 17.608, 0.846, rubble, 24);
  for (let j = 0; j < 18; j++) {
    const z = 13.067 + j * 0.261;
    for (let k = 0; k < 11; k++) {
      const a = (k + (j % 2) * 0.5) * (2 * Math.PI / 11), b = a + 0.56;
      const r = dice.sample(0.896, 0.918);
      const t = v(x + r * Math.cos(a), y + r * Math.sin(a), z);
      const u = v(x + r * Math.cos(b), y + r * Math.sin(b), z);
      face(t, u.sub(t), Z.scale(0.246), new M(dice.tint(0x766d62, 0.18), 0.0212));
    }
  }
  pole(x, y, 17.504, 17.617, 0.941, stone, 24);
  pole(x, y, 17.614, 17.776, 1.012, rubble, 24);
  flue(x, y, 17.772, 0.358, 1, {
    sides: 24, phase: 0, material: stone, rim: lead, bore: 0.862,
    section: [[0, 1.012], [0.14, 1.012], [0.198, 1.101], [0.71, 1.101],
      [0.716, 1.187], [0.913, 1.187], [1, 0.971]],
  });
  for (let j = 0; j < 16; j++) {
    const a = Math.PI * j / 8;
    pole(x + 0.912 * Math.cos(a), y + 0.912 * Math.sin(a), 17.33, 17.643, 0.093, stone, 6);
  }
}

export function oldRoofs() {
  southRange(750.164, -143.09, 764.968, -119.835, 12.121, 15.592);
  southRange(771.092, -141.837, 779.273, -118.972, 12.127, 14.608);
  for (const x of [750.344, 764.718, 771.259, 779.031])
    B(x - 0.11, -137.526, 11.476, x + 0.111, -119.724, 12.167, rubble);
  // Small flat area between the eastern gable and the old reading roof.
  membrane(764.921, -141.469, 6.12, 22.149, 12.087);
  hatch(766.29, -122.2, 12.089, 1.3, 1.628);
  chimney(749.549, -120.458);
  chimney(764.512, -120.442);
  // Two halves of the former stacks meet at a continuous east-west ridge.
  const w = 765.185, e = 806.713, r = -115.979, n = -109.374, s = -122.334;
  const end = v(e, r, 17.707), start = v(w, r, 17.707);
  slope(v(e, n, 14.683), v(w, n, 14.683), start, end, 22);
  // Frame the southern roof light on all four sides; there is no slate
  // under its panes. The upper and lower strips share the roof pitch.
  const left = 792.473, right = left + 7 * 0.556;
  const pt = (x, y, dz = 0) => v(x, y, 14.683 + (y - s) * 3.024 / (r - s) + dz);
  const front = s + (r - s) * 6 / 22, back = s + (r - s) * 13 / 22;
  for (const [x, u] of [[w, left], [right, e]])
    slope(pt(x, s), pt(u, s), pt(u, r), pt(x, r), 22);
  slope(pt(left, s), pt(right, s), pt(right, front), pt(left, front), 6);
  slope(pt(left, back), pt(right, back), pt(right, r), pt(left, r), 9);
  const glass = glazing(-7);
  for (const x of [left, right]) {
    quad(pt(x, front, 0.133), pt(x, back, 0.133), v(x, back, 14.579), v(x, front, 14.579), steel);
    rod(pt(x, front, 0.127), pt(x, back, 0.127), 0.068, cap, 6);
  }
  for (const y of [front, back])
    B(left, y - 0.043, 14.621, right, y + 0.043, pt(left, y, 0.115).z, steel);
  quad(pt(left, front, 0.128), pt(right, front, 0.128), pt(right, back, 0.128), pt(left, back, 0.128), glass);
  for (let j = 1; j < 7; j++) {
    const x = left + j * 0.556;
    rod(pt(x, front, 0.128), pt(x, back, 0.128), 0.035, cap, 6);
  }
  for (const y of [front, (front + back) / 2, back])
    rod(pt(left, y, 0.128), pt(right, y, 0.128), 0.046, nickel, 6);
  B(left, front, 14.614, right, back, 14.697, deep);
  for (const x of [793.39, 795.55]) B(x, front, 14.691, x + 0.089, back, 14.771, nickel);
  tri(v(e, s, 14.683), v(e, n, 14.683), end, rubble);
  tri(v(w, n, 14.683), v(w, s, 14.683), start, rubble);
  B(w, s, 12.052, 775.277, n, 14.69, rubble);
  B(775.225, -112.31, 11.589, 785.205, n, 14.686, rubble);
  B(782.193, -120.09, 11.61, 785.212, -109.372, 14.687, rubble);
  B(781.321, -122.323, 10.464, e, -120.074, 14.676, rubble);
  span([781.321, -122.323], [e, -122.323], (w) => {
    courses(0, w, 10.518, 14.551, 0, 3871, true);
    B(0, -0.098, 14.453, w, 0.242, 14.676, stone);
    for (let i = 0; i < 36; i++) {
      const x = (i + 0.5) * w / 36;
      B(x - 0.104, -0.123, 14.236, x + 0.104, 0.06, 14.474, queenston);
    }
  });
  B(765.25, -110.691, 11.814, 782.153, -104.194, 13.201, queenston);
  membrane(765.258, -109.345, 16.837, 5.145, 13.226);
}

export function stackTower() {
  B(775.261, -119.6, 11.611, 782.712, -112.144, 21.335, rubble);
  for (const z of [19.703, 20.134, 20.967, 21.326]) B(775.061, -119.774, z, 782.898, -111.939, z + 0.147, stone);
  B(774.97, -119.849, 21.409, 783.05, -111.868, 21.517, lead);
  const p = [[775.261, -119.6], [782.712, -119.6], [782.712, -112.144], [775.261, -112.144]];
  for (let i = 0; i < 4; i++) span(p[i], p[(i + 1) % 4], (w) => {
    courses(0, w, 17.656, 19.706, 0, i * 451 + 882, true);
    for (let j = 0; j < 13; j++) {
      const x = (j + 0.5) * w / 13;
      B(x - 0.126, -0.131, 19.412, x + 0.126, 0.023, 19.716, stone);
      B(x - 0.143, -0.187, 19.615, x + 0.144, 0.021, 19.755, queenston);
    }
    B(0, -0.121, 21.495, w, 0.319, 21.731, stone);
    B(0, -0.159, 21.706, w, 0.354, 21.819, lead);
  });
  membrane(775.536, -119.339, 6.95, 6.838, 21.541);
  hatch(776.217, -117.31, 21.552, 0.986, 1.12);
}
