import { mask, outside } from '../streets/axis/joins.js';
import { northRoads, sectionAt } from '../../../simulation/spadina.js';
import { door as coffeeDoor, ribbons, coffeeCourt, vents } from './typist.js';
import { bay374, highwayAd, office374, studioFront, studioPlant, forecourt, repair } from './silver-star.js';
import { northPortal, northTrim, eastTown } from './dupont-towns.js';
import { insideTowns, studioYard } from './west-return.js';
// Brunswick north end. OSM 7912448 / 265973706 / 1363349449 and the
// municipal 2025 orthophoto. The temporary barriers beyond the crossing
// mark the playable boundary, not an assertion of real street works.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  panel,
  plate,
  quad,
  face,
  perimeter,
  place,
  span,
  rod,
  group,
  label,
  hip,
  chalk,
  iron,
  zinc,
  lead,
  lamp,
  oak,
  ink,
  red,
  stone,
  cream,
  brass,
  glazing,
  claret,
  ash,
} from '../buildings/axis-north/fabric.js';
import { outerJunction } from './brunswick-verge.js';
import { block } from '../../../engine/geometry/context.js';
import { connection } from '../spadina-north/walks.js';
import {
  moss,
  soil,
  buff,
  band,
  concrete,
  gravel,
  timber,
  russet,
  entrance,
  stoop,
  chimney,
  archCourse,
  gable,
  shingles,
} from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { edgeLots } from './edge-lots.js';
import { tar, turf, roof, stucco, plum } from './details.js';

const amber = new M(0xdf662e, 0.228);
const slate = new M(0x444044, 0.0215);
const glass = glazing(-7);

function approach(id, i, x, w, d) {
  const r = edgeLots[id][1],
    o = v(...r[i]),
    u = v(...r[(i + 1) % r.length])
      .sub(o)
      .unit(),
    k = Z.cross(u);
  if (d > 0.1) {
    const a = o.add(u.scale(x - w * 0.471)).sub(k.scale(d)),
      b = o.add(u.scale(x + w * 0.471));
    block(a.x, a.y, b.x, b.y);
  }
  connection(id, o, k, x, w, d - 0.039, 0.181, concrete);
}
// The reveals, floor, back and soffit are separate from the glass, including
// the shallow rooms above the garage. Only the exposed faces of the internal
// mullions are needed at this distance from the main campus path.
export function opening(a, b, f, t, l, r, z, h, wall, trim, n, sill, d, back = lead) {
  panel(a, l, 0, f, t, wall);
  panel(r, b, 0, f, t, wall);
  panel(l, r, 0, f, z, wall);
  panel(l, r, 0, h, t, wall);
  panel(l, r, d, z, h, back);
  const w = X.scale(r - l),
    depth = Y.scale(d),
    rise = Z.scale(h - z);
  face(v(l + 0.077, 0.158, z), Y.scale(d - 0.158), rise, stone);
  face(v(r - 0.077, 0.158, z), rise, Y.scale(d - 0.158), stone);
  face(v(l, 0, z), w, depth, stone);
  face(v(l, 0, h), depth, w, cream);
  panel(l, r, 0.143, z, h, glass);
  // The jamb backs sit inside the masonry. The two exposed edge
  // returns connect each face to the glass and to the facade.
  panel(l, l + 0.077, 0, z, h, trim);
  panel(r - 0.077, r, 0, z, h, trim);
  face(v(l + 0.077, 0, z), Y.scale(0.158), rise, trim);
  face(v(r - 0.077, 0, z), rise, Y.scale(0.158), trim);

  for (const height of [z, h - 0.059]) panel(l, r, 0.015, height, height + 0.059, trim);
  for (let i = 1; i < n; i++) {
    const p = l + ((r - l) * i) / n;
    panel(p - 0.027, p + 0.027, 0.063, z, h, trim);
    face(v(p - 0.027, 0.063, z), rise, Y.scale(0.086), trim);
    face(v(p + 0.027, 0.063, z), Y.scale(0.086), rise, trim);
  }
  if (sill) B(l, -0.105, z - 0.076, r, 0.073, z, sill);
}
function blind(l, r, h, d, m) {
  panel(l, r, 0.32, h - d, h, m);
  panel(l, r, 0.298, h - d - 0.022, h - d, lead);
}

// 535/537. The massing dogleg is at the rear. The front fence and
// two tall porches are interpretations of the adjoining Annex houses.
function pair() {
  const [h, r] = edgeLots[357670];
  group('布伦瑞克街 · 535–537 Brunswick');
  perimeter(r, (w, i) => {
    if (i === 4) {
      for (const [a, b, x, no, m, trim, z] of [
        [0, 5.214, 4.212, 537, russet, moss, 0.79],
        [5.214, w, 6.232, 535, plum, cream, 0.839],
      ]) {
        const left = no === 537;
        const l = left ? a + 0.477 : a + 2.173,
          u = left ? b - 2.142 : b - 0.492;
        const q = left ? l - 0.477 : l - 0.221,
          e = left ? u + 0.223 : b;
        opening(q, e, 0.084, 3.899, l, u, 1.067, 3.225, m, trim, 3, stone, 2.918, stucco);
        blind(l + 0.064, u - 0.019, 3.207, left ? 0.393 : 0.107, cream);
        const centre = (l + u) / 2;
        if (left) {
          B(l + 0.128, 0.748, 1.071, u - 0.151, 1.257, 1.162, oak);
          B(l + 0.296, 1.739, 1.072, u - 0.182, 2.138, 2.137, timber);
          for (const s of [1.467, 1.911]) B(l + 0.249, 1.676, s, u - 0.147, 2.169, s + 0.068, oak);
          B(centre - 0.216, 0.851, 1.157, centre + 0.164, 1.118, 1.472, band);
        } else {
          B(l + 0.071, 1.03, 1.067, u - 0.086, 1.549, 1.386, moss);
          B(l + 0.067, 1.463, 1.372, u - 0.108, 1.601, 1.855, moss);
          B(u - 0.481, 0.77, 1.07, u - 0.435, 0.834, 2.243, brass);
          B(u - 0.669, 0.618, 2.008, u - 0.263, 1.029, 2.355, lamp);
        }
        panel(left ? e : a, x - 0.563, 0, 0.084, 3.899, m);
        panel(x + 0.563, left ? b : q, 0, 0.084, 3.899, m);
        panel(x - 0.563, x + 0.563, 0, 0.084, z, band);
        panel(x - 0.563, x + 0.563, 0, z + 2.407, 3.899, m);
        entrance(x, 0, z, 1.126, 2.407, left ? moss : timber, String(no));
        B(x - 0.644, -0.113, z - 0.032, x + 0.644, 0.209, z + 0.019, stone);
        B(x - 0.434, 1.328, z, x + 0.368, 1.837, z + 0.793, timber);
        B(x - 0.468, 1.301, z + 0.789, x + 0.421, 1.869, z + 0.841, oak);
        const side = x + (left ? -0.76 : 0.76);
        B(side - 0.107, -0.154, 1.608, side + 0.107, 0.069, 1.949, trim);
        B(side - 0.132, -0.175, 1.934, side + 0.132, 0.067, 1.986, brass);
        B(side - 0.082, -0.239, 2.462, side + 0.082, 0.042, 2.741, lamp);
        stoop(x, -1.192, 1.529, 1.192, 4, z);
        approach(357670, i, x, 1.51, 2.344);
        for (const p of [x - 0.802, x + 0.802]) {
          B(p - 0.078, -1.243, 0.127, p + 0.078, -1.068, 3.411, trim);
          B(p - 0.127, -1.275, 0.091, p + 0.127, -1.042, 0.855, stone);
        }
        B(x - 0.993, -1.411, 3.397, x + 0.991, 0.092, 3.568, trim);
        if (left) gable(x, -1.288, 3.559, 1.827, 0.391, 1.421, m, roof, cream, false);
        else B(x - 0.916, -1.317, 3.567, x + 0.903, -0.014, 3.704, lead);
        const mid = left ? q + 2.21 : b - 2.334;
        for (const [c, j] of [
          [a, mid],
          [mid, b],
        ]) {
          opening(
            c,
            j,
            3.899,
            7.007,
            c + 0.358,
            j - 0.382,
            4.386,
            6.595,
            m,
            trim,
            j - c > 2.653 ? 2 : 1,
            stone,
            1.801,
          );
          archCourse((c + j) / 2, -0.052, 6.613, (j - c) / 2 - 0.321, 0.18, 0.133, band, 9);
          if (c === a || left) blind(c + 0.391, j - 0.418, 6.546, left ? 0.429 : 0.813, cream);
        }
        opening(a, b, 7.007, h, a + 1.369, b - 1.37, 7.593, 9.496, m, trim, left ? 3 : 2, stone, 1.576);
        B(a, -0.279, h - 0.306, b, 0.064, h - 0.169, trim);
        B(a, -0.368, h - 0.176, b, 0.081, h - 0.059, lead);
        B(a, -0.086, 0.083, b, 0.029, 0.427, band);
      }
    } else if (i === 0 || i === 5 || i === 3) {
      for (let j = 0; j < 3; j++) {
        const a = (w * j) / 3,
          b = (w * (j + 1)) / 3;
        if (i === 3 && j !== 1) panel(a, b, 0, 0.082, h, plum);
        else
          for (const f of [0, 1, 2]) {
            const t = (h * f) / 3;
            opening(
              a,
              b,
              t,
              t + h / 3,
              (a + b) / 2 - 0.612,
              (a + b) / 2 + 0.612,
              t + 0.798,
              t + 2.611,
              russet,
              cream,
              1,
              stone,
              1.364,
            );
          }
      }
    } else panel(0, w, 0, 0.074, h, russet);
  });
  plate(r, h, roof);
  hip(-153.407, 1529.03, -139.707, 1539.609, h - 0.013, h + 1.792, 3.181, shingles);
  chimney(-145.931, 1534.46, h + 0.682, h + 2.327, 0.591, russet);
}

// Dupont Towns replaced the 536–538 Brunswick corner. Individual way
// outlines share their party-wall coordinates. The changing headhouse
// positions and the wide Brunswick return follow the orthophoto.
function townhouse(id, no, x, deck, blind2, blind3) {
  // UrbanToronto 300163, Feb 2021. Red masonry, full-height cedar
  // joint, narrow operable pane and raised five-step common section.
  const slate = new M(0xad5940, 0.0215);
  const [h, r] = edgeLots[id];
  group('杜邦街西端 · ' + no + ' Dupont');
  perimeter(r, (w, i) => {
    if (i === r.length - 1) {
      const a = no === 353 ? 3.123 : w * 0.416,
        l = a + 0.086,
        b = w - 0.512,
        c = (l + b) * 0.5,
        lift = 0.915,
        top = 4.196,
        firstHead = 6.958;
      northPortal(id, i, no, x, w, a, approach);
      place(v(0, 0, lift), X, () => {
        const t = top - lift;
        insideTowns(no, x, l, b, w);
        opening(a, w, 0.183, t, l, b, 0.482, 2.953, slate, ink, 1, band, 3.275, stucco);

        if (no === 353 || no === 359) {
          // The two listings document fireplaces; 353 also shows the
          // media storage and island. Their positions are interpretive.
          B(l + 0.266, 2.699, 0.485, b - 0.246, 3.253, 2.871, no === 353 ? stone : plum);
          panel(l + 0.418, b - 0.414, 2.684, 0.631, 1.207, ink);
          panel(l + 0.511, b - 0.531, 2.667, 0.758, 0.825, amber);
          B(l + 0.14, 2.507, 1.243, b - 0.15, 2.891, 1.326, oak);
          if (no === 353) {
            B(c - 0.737, 2.549, 1.491, c + 0.747, 2.707, 2.388, ink);
            B(l + 0.221, 0.921, 0.486, c + 0.219, 1.59, 1.104, oak);
            B(l + 0.202, 0.866, 1.092, c + 0.243, 1.638, 1.166, cream);
          } else {
            B(l + 0.04, 1.353, 0.489, l + 0.661, 2.116, 1.106, moss);
            B(l + 0.04, 1.952, 1.046, l + 0.662, 2.13, 1.559, moss);
            blind(l + 0.059, b - 0.086, 2.939, 0.429, cream);
          }
        } else if (no === 355 || no === 363) {
          B(l + 0.128, 1.172, 0.519, b - 0.189, 1.875, 1.153, no === 355 ? oak : iron);
          B(l + 0.094, 1.148, 1.134, b - 0.119, 1.911, 1.238, cream);
          const p = no === 355 ? c - 0.35 : c + 0.418;
          B(p - 0.016, 1.585, 2.097, p + 0.016, 1.625, 2.96, iron);
          B(p - 0.221, 1.438, 1.924, p + 0.223, 1.894, 2.129, no === 355 ? lamp : brass);
          if (no === 363)
            for (const q of [l + 0.029, b - 0.41]) B(q, 0.419, 0.48, q + 0.359, 0.5, 2.947, cream);
          else panel(l + 0.328, b - 0.324, 3.227, 1.633, 2.574, moss);
        } else {
          B(l + 0.074, 1.935, 0.503, b - 0.125, 2.584, 0.973, no === 357 ? band : slate);
          B(l + 0.068, 2.422, 0.907, b - 0.126, 2.692, 1.421, no === 357 ? concrete : iron);
          if (no === 357) {
            B(l + 0.387, 0.783, 0.489, b - 0.373, 1.415, 0.739, oak);
            B(c - 0.137, 0.911, 0.737, c + 0.116, 1.184, 0.969, brass);
          } else for (const q of [1.74, 2.189]) B(l + 0.063, 2.92, q, b - 0.14, 3.253, q + 0.073, oak);
        }
      });
      opening(a, w, top, firstHead, l, b, top + 0.233, 6.643, slate, ink, 1, stone, 1.975);
      opening(a, w, firstHead, h, l, b, 7.158, 9.227, slate, ink, 1, zinc, 2.17);
      blind(l + 0.033, b - 0.029, 6.631, blind2, no === 355 ? ink : stucco);
      blind(l + 0.029, b - 0.043, 9.171, blind3, no === 357 ? lead : cream);
      northTrim(w, l, b, h);
      // Rooftop access and skylight. The end suites differ in width
      // and have distinct roof stair locations on the source image.
      B(0.186, 0.454, h, w - 0.184, no === 353 ? 6.057 : 8.837, h + 0.082, band);
      if (no === 353) B(1.56, 6.057, h, w - 0.184, 8.837, h + 0.082, band);
      B(deck, 2.529, h + 0.077, deck + 1.38, 7.817, h + 1.994, chalk);
      B(deck - 0.091, 2.451, h + 1.971, deck + 1.469, 7.912, h + 2.106, lead);
      B(deck + 0.274, 3.411, h + 2.101, deck + 1.048, 5.696, h + 2.194, iron);
      B(deck + 0.33, 3.48, h + 2.179, deck + 0.982, 5.634, h + 2.207, glass);
      // Dark edging, upright guard and light-coloured housings in the
      // view from the opposite rooftop. The city roof footprints vary.
      for (const p of [deck + 0.069, deck + 1.303])
        B(p - 0.038, 2.494, h + 0.081, p + 0.039, 2.566, h + 2.028, stone);
      B(deck + 0.161, 2.479, h + 0.083, deck + 1.134, 2.547, h + 1.891, iron);
      B(deck + 0.252, 2.456, h + 0.216, deck + 1.053, 2.514, h + 1.766, ash);
      B(deck + 0.914, 2.43, h + 0.887, deck + 1.01, 2.486, h + 0.927, ink);
      for (let q = 0.583; q < w - 0.27; q += 1.23)
        B(q - 0.026, 0.372, h + 0.075, q + 0.029, 0.452, h + 1.024, ink);
      if (no === 357) {
        B(l + 0.164, 0.459, 4.479, b - 0.211, 1.224, 5.119, oak);
        B(l + 0.11, 0.421, 5.101, b - 0.164, 1.251, 5.195, cream);
        for (let k = 0; k < 5; k++)
          B(b - 0.516 + 0.079 * k, 0.326, 4.461, b - 0.463 + 0.079 * k, 0.494, 6.586, ink);
      } else if (no === 361 || no === 353) {
        for (let k = 0; k < 8; k++) {
          const q = l + 0.081 + ((b - l - 0.15) * k) / 8;
          B(q, 0.358, 4.536, q + 0.092, 0.405, 6.541, stone);
        }
      }
      B(no === 353 ? 0.542 : 0.069, 0.391, h + 0.04, w - 0.086, 0.445, h + 1.03, glass);
      B(0.049, 0.365, h + 1.013, w - 0.075, 0.461, h + 1.051, lead);
      if (no !== 353) B(0.056, 0.389, h + 0.024, 0.117, 9.077, h + 1.003, stone);
      B(no === 353 ? 1.535 : 0.144, 8.891, h, w - 0.195, 9.369, h + 0.594, ink);
      return;
    }
    if (no === 353 && eastTown(id, i, w, h, opening, approach)) return;
    if (no === 363 && i === 0) {
      for (const z of [0, 3.464, 6.572]) {
        const floor = z === 0 ? 3.464 : z === 3.464 ? 6.572 : h;
        opening(
          0,
          w,
          z,
          floor,
          w * 0.293,
          w * 0.707,
          z + 1.018,
          floor - 0.462,
          slate,
          ink,
          w > 4 ? 2 : 1,
          band,
          1.481,
        );
      }
    } else if (w > 2.714 && w < 3.57 && i < r.length - 3) {
      panel(0, w, 0, 0.093, 3.392, slate);
      B(0.188, -0.044, 0.141, w - 0.174, 0.038, 2.483, iron);
      for (const z of [0.61, 1.058, 1.506, 1.954]) panel(0.19, w - 0.175, -0.049, z, z + 0.024, zinc);
      opening(0, w, 3.392, 6.573, 0.445, w - 0.445, 4.092, 6.138, slate, ink, 2, band, 1.057);
      opening(0, w, 6.573, h, 0.4, w - 0.409, 7.207, 9.194, slate, ink, 2, band, 1.037);
    } else panel(0, w, 0, 0.031, h, slate);
  });
  plate(r, h, roof);
}

export function brunswickCorner() {
  pair();
  townhouse(1319088882, 353, 1.996, 3.23, 0.643, 0.218);
  townhouse(1319088880, 355, 0.908, 1.91, 1.862, 0.375);
  townhouse(1319088879, 357, 0.951, 1.72, 0.553, 0.253);
  townhouse(1319088878, 359, 0.948, 1.71, 0.872, 1.947);
  townhouse(1319088877, 361, 0.926, 1.82, 0.528, 1.583);
  townhouse(1319088881, 363, 0.945, 1.48, 0.543, 0.915);
  studios();
  wash();
  yard();
  outerJunction(opening);
}

// The 2025 Signet views show a white low-rise behind an enclosed outdoor
// terrace, a narrow board on the eastern edge and the black service roof.
// Keep the red car wash as three surveyed solids, not the rezoning scheme.
function studios() {
  const [h, r] = edgeLots[357464];
  group('杜邦街西端 · 388–390 Dupont / Typist');
  perimeter(r, (w, i) => {
    if (i === 7) {
      coffeeDoor(opening, w, i, approach);
      ribbons(w, h, opening);
      coffeeCourt(w, i);
    } else if (i === 9) repair(w, h);
    else if (i === 5) {
      // Courtyard wing, visible through the shared car park.
      for (let j = 0; j < 5; j++) {
        const l = (w * j) / 5,
          b = (w * (j + 1)) / 5,
          c = (l + b) / 2;
        opening(
          l,
          b,
          0.096,
          3.639,
          l + 0.606,
          b - 0.612,
          j === 2 ? 0.164 : 1.123,
          3.087,
          chalk,
          ink,
          j === 2 ? 2 : 1,
          stone,
          2.719,
        );
        opening(l, b, 3.639, h, c - 0.545, c + 0.545, 4.094, 6.982, chalk, iron, 1, stone, 1.762);
        archCourse(c, -0.037, 6.987, 0.58, 0.112, 0.114, ink, 9);
        B(c - 0.516, 0.034, 5.936, c + 0.521, 0.146, 5.993, iron);
        if (j !== 2) B(c - 0.433, 0.611, 1.159, c + 0.291, 1.127, 1.983, oak);
      }
    } else if (i === 6 || i === 8) {
      const n = 6;
      for (let j = 0; j < n; j++) {
        const l = (w * j) / n,
          b = (w * (j + 1)) / n;
        if (j === 0 || j === n - 1) panel(l, b, 0, 0.064, h, chalk);
        else {
          opening(l, b, 0.064, h, l + 0.618, b - 0.576, 4.347, 6.561, chalk, iron, 3, band, 1.899);
          B(l, -0.074, 0.111, b, 0.035, 0.413, stone);
        }
      }
    } else panel(0, w, 0, 0.051, h, chalk);
    B(0, -0.112, h - 0.128, w, 0.093, h + 0.097, iron);
  });
  plate(r, h, slate);
  vents(h);
  for (const [x, y, w] of [
    [-195.146, 1583.942, 2.303],
    [-193.583, 1590.166, 1.814],
    [-189.42, 1598.46, 2.14],
    [-195.68, 1605.781, 2.761],
    [-207.15, 1616.231, 1.977],
  ]) {
    B(x, y, h, x + w, y + 1.714, h + 0.219, lead);
    B(x + 0.086, y + 0.081, h + 0.216, x + w - 0.074, y + 1.633, h + 0.718, zinc);
    B(x + 0.351, y + 0.363, h + 0.711, x + w - 0.373, y + 1.308, h + 0.766, ash);
  }
}
function wash() {
  for (const [id, name] of [
    [358035, 'Silver Star'],
    [358044, 'Detailing'],
    [358888, 'Studio North'],
  ]) {
    const [h, r] = edgeLots[id];
    group('杜邦街西端 · 374 Dupont / ' + name);
    perimeter(r, (w, i) => {
      if (id === 358035 && i === 0) bay374(w, h, opening);
      else if (id === 358035 && i === 3) highwayAd(w, h);
      else if (id === 358044 && i === 0) office374(w, h, opening, approach);
      else if (id === 358888 && i === 5) studioFront(w, h, opening, approach);
      else if (id === 358888 && i === 6) {
        for (let j = 0; j < 7; j++) {
          const a = (j * w) / 7,
            b = ((j + 1) * w) / 7;
          opening(a, b, 0.066, h, a + 0.74, b - 0.748, 5.327, 7.731, stucco, ink, 2, band, 1.921);
        }
      } else if (id !== 358888 || !studioYard(i, w, h, opening, stucco)) {
        panel(0, w, 0, 0.053, h, id === 358888 ? stucco : chalk);
        if (id !== 358888) B(0, -0.067, 0.083, w, 0.078, 0.827, red);
      }
      B(-0.012, -0.099, h - 0.126, w + 0.013, 0.098, h + 0.047, id === 358888 ? lead : red);
    });
    plate(r, h, roof);
  }
  studioPlant();
}

export function works(a, b) {
  // Colliders start one player radius outside the mask. The nearest
  // face of the boards is just beyond the final standable station.
  block(a[0], a[1], b[0], b[1]);
  span(a, b, (w) => {
    const count = Math.ceil(w / 3.016);
    for (let j = 0; j <= count; j++) {
      const p = (j * w) / count;
      B(p - 0.149, -0.292, 0.041, p + 0.152, 0.322, 0.237, ink);
      B(p - 0.068, -0.116, 0.208, p + 0.071, 0.082, 1.061, amber);
      B(p - 0.088, -0.128, 1.068, p + 0.089, 0.086, 1.183, lamp);
    }
    for (const z of [0.352, 0.782]) {
      B(0, -0.159, z, w, -0.053, z + 0.204, amber);
      for (let p = 0.164; p < w - 0.401; p += 0.655)
        quad(
          v(p, -0.165, z),
          v(p + 0.323, -0.165, z),
          v(p + 0.491, -0.165, z + 0.204),
          v(p + 0.168, -0.165, z + 0.204),
          chalk,
        );
    }
  });
}
function railing(x, y, u, t) {
  const a = [x, y],
    b = [u, t];
  block(x, y, u, t);
  span(a, b, (w) => {
    for (let q = 0; q < w; q += 2.531) B(q, -0.043, 0.136, q + 0.069, 0.042, 1.214, iron);
    B(0, -0.064, 0.139, w, 0.071, 0.323, stone);
    for (const z of [0.597, 1.139]) B(0, -0.057, z, w, 0.054, z + 0.042, zinc);
  });
}
function yard() {
  group('布伦瑞克街口 · Dupont / Brunswick crossing');
  // Tile through to the edge of the existing generated lot ground.
  for (const [x, u] of [
    [-235.14, -193.32],
    [-193.32, -150],
  ])
    for (const [y, t] of [
      [1509.45, 1549],
      [1549, 1586],
      [1586, 1625],
    ])
      quad(v(x, y, -0.009), v(u, y, -0.009), v(u, t, -0.009), v(x, t, -0.009), tar);
  const court = (x, y, u, t, m, z = 0.149) => B(x, y, -0.008, u, t, z, m);
  // Drive aprons are outside the sweeps made by the street generator.
  court(-235.14, 1566.97, -212.7, 1624.8, turf, 0.127);
  // The orthophoto retains this tree against building 4058. Subtract
  // its planting bed from the parking court and keep the aisle open.
  const bed=[[-183.09,1594.54],[-181.22,1594.54],[-180.57,1595.13],
    [-180.57,1596.91],[-181.19,1597.54],[-183.09,1597.54]];
  const lot=[[-212.7,1566.66],[-144.589,1566.66],[-144.589,1616.96],[-212.7,1616.96]];
  outside(lot.map(([x,y])=>v(x,y,.155)),tar,[mask(bed.map(([x,y])=>v(x,y)))]);
  plate(bed,.143,soil);
  for(const ring of [lot,bed]) for(const [i,[x,y]] of ring.entries()){
    const [u,t]=ring[(i+1)%ring.length];
    const z=ring===bed?.143:-.008;
    const wall=[v(x,y,z),v(u,t,z),v(u,t,.155),v(x,y,.155)];
    quad(...(ring===bed?wall.reverse():wall),tar);
  }
  court(-198.242, 1566.741, -183.153, 1581.729, concrete, 0.163);
  court(-168.873, 1566.742, -154.614, 1578.286, gravel, 0.161);
  court(-235.14, 1509.45, -174.228, 1546.873, turf, 0.131);
  court(-212.699, 1543.65, -180.177, 1546.889, concrete, 0.154);
  court(-162.262, 1509.45, -153.121, 1546.71, turf, 0.151);
  // Match the corner at the pavement returns, including the shallow skew.
  for (const [a, b] of [
    [
      [-174.236, 1545.11],
      [-174.097, 1546.936],
    ],
    [
      [-162.162, 1544.31],
      [-161.985, 1546.811],
    ],
  ]) {
    const out = a[0] < -170 ? -1 : 1;
    const q = [
      v(...a, 0.153),
      v(...b, 0.153),
      v(b[0] + 0.85 * out, b[1], 0.153),
      v(a[0] + 0.85 * out, a[1], 0.153),
    ];
    if (out > 0) q.reverse();
    quad(...q, turf);
  }
  for (const x of [-211.546, -208.883, -206.21, -203.547, -200.884, -198.221])
    B(x, 1567.274, 0.154, x + 0.086, 1572.247, 0.166, chalk);
  for (const y of [1567.591, 1570.298, 1573.005, 1575.712, 1578.419, 1581.126, 1583.833, 1586.54])
    B(-182.644, y, 0.154, -177.882, y + 0.087, 0.167, chalk);
  for (const y of [1569.374, 1572.286, 1575.198]) B(-168.707, y, 0.162, -154.763, y + 0.028, 0.167, ash);
  for (const x of [-165.144, -161.668, -158.193]) B(x, 1566.812, 0.162, x + 0.042, 1578.05, 0.167, ash);
  forecourt();
  // OSM way 1363349449. Visible ladder stops just inside the ramp faces.
  const brunswick=northRoads.find(r=>r.name==='Brunswick Ave N');
  const onRoad=(y,f)=>{
    const [x,w]=sectionAt(brunswick,y);
    return v(x+f*(w-.31),y,.008);
  };
  for(let j=0;j<8;j++){
    const l=-1+j*(2-.13)/7,r=l+.13;
    quad(onRoad(1545.337,l),onRoad(1545.337,r),onRoad(1547.791,r),onRoad(1547.791,l),chalk);
  }
  quad(onRoad(1544.022,.08),onRoad(1544.022,1),onRoad(1544.311,1),onRoad(1544.311,.08),chalk);
  // Pole locations estimated from cast shadows in the orthophoto.
  const poles = [
    [-200.975, 1567.305, 9.212],
    [-161.047, 1567.14, 9.406],
    [-144.959, 1567.032, 8.977],
  ];
  for (const [x, y, h] of poles) {
    rod(v(x, y, 0.076), v(x, y, h), 0.147, timber, 7, 0.093);
    B(x - 0.766, y - 0.08, h - 0.527, x + 0.784, y + 0.09, h - 0.396, oak);
    rod(v(x, y, 7.317), v(x, y - 3.353, 7.941), 0.055, zinc, 5);
    B(x - 0.189, y - 3.683, 7.852, x + 0.198, y - 3.106, 7.988, iron);
    B(x - 0.161, y - 3.647, 7.821, x + 0.164, y - 3.151, 7.859, lamp);
    block(x - 0.096, y - 0.097, x + 0.096, y + 0.097);
  }
  for (let i = 1; i < poles.length; i++) {
    const [x, y, h] = poles[i - 1],
      [u, t, g] = poles[i];
    for (const dy of [-0.119, 0.14]) {
      const mid = v((x + u) / 2, (y + t) / 2 + dy, (h + g) / 2 - 1.108);
      rod(v(x, y + dy, h - 0.479), mid, 0.017, lead, 4);
      rod(mid, v(u, t + dy, g - 0.479), 0.017, lead, 4);
    }
  }
  group('布伦瑞克街口 · 路段界线 / Temporary works');
  works([-212.958, 1543.765], [-212.958, 1567.06]);
  works([-153.171, 1528.838], [-182.713, 1528.838]);
  railing(-212.641, 1543.826, -210.847, 1543.826);
  railing(-212.657, 1566.987, -212.657, 1588.079);
  railing(-212.68, 1587.863, -197.833, 1587.863);
  railing(-183.155, 1587.863, -168.235, 1587.863);
  railing(-160.831, 1587.863, -159.276, 1587.863);
  railing(-182.508, 1529.146, -182.508, 1533.048);
  for (const [x, y, d] of [
    [-211.579, 1573.863, 2.494],
    [-211.547, 1577.125, 3.435],
    [-211.35, 1581.606, 4.735],
    [-211.571, 1585.693, 2.482],
  ])
    shrub(x, y, species.Yew, 1.697, d, 1.049);
  for (const x of [-177.267, -175.809]) shrub(x, 1530.382, species.Box, 1.35, 1.107, 0.717);
}

// A separate temporary boundary at Bridgman, outside the walkable zone.
// The actual kerbs and buildings continue behind it to shield the bend.
export function bridgmanEnd() {
  group('布里奇曼街 · Bridgman temporary works');
  works([-144.342, 1690.255], [-144.342, 1703.741]);
  railing(-144.342, 1703.741, -144.342, 1706.854);
  railing(-144.342, 1682.751, -144.342, 1690.255);
}
