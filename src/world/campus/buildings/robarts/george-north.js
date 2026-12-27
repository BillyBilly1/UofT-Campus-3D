// Zeidler's Rotman North. The two low street wings have different
// sections. The west face is interrupted twice, first by the mint-coloured
// light slot and then by the faceted reading bay at the entrance court.
import { faceBrick } from '../../../../engine/materials/masonry.js';
import {
  dressedBand,
  frameSlot,
  libraryBay,
  studyAlcoves,
  canopy,
  entryBay,
  pennant,
  serviceEntry,
  foldTrim,
} from './zeidler.js';
import { fleck } from './fleck.js';
import { northRoof, foldedDuct } from './rotman-roofs.js';
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod } from '../../core/geometry.js';
import { emitter } from '../design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { light, skin, panel, hedge } from '../circle-west-masonry.js';
import {
  lamp,
  iron,
  lead,
  stone,
  clear,
  segment,
  west,
  south,
  east,
  north,
  glowBar,
  apron,
} from './george-craft.js';
import { curtain, pair, seminar, office, black, charcoal, wall, warm, zinc, soft, satin } from './george-glass.js';

const brick = new M(0xa25945, faceBrick);
const red = new M(0x8d4a38, faceBrick);
const ruby = new M(0xbc204b, 0.151);
const buff = new M(0xcebeaa, 0.0212);
const cream = new M(0xe3d4bb, 0.0212);
const patina = new M(0x798584, 0.33);
const mint = new M(0xa8d5d8, -7.2);
const ash = new M(0x9b9b92, 0.0214);
const gravel = new M(0x998f82, 0.0213);

// Each slot is specified by its two ends, sill, head and subdivisions.
// Projecting frames, recessed desks, blinds and lighting belong to the slot.
function cladding(a, b, bottom, top, paint, slots, seed, frame = patina, depth = 0.105) {
  skin(
    a,
    b,
    bottom,
    top,
    paint,
    slots.map(([l, r, z, h]) => light((l + r) * 0.5, r - l, z, h)),
  );
  for (const [l, r, z, h, n, rows = 0] of slots) {
    office(l, r, depth, z, h, n, frame, seed++, 2.61, rows);
    frameSlot(l, r, depth, z, h, n, paint === red || paint === brick ? paint : null, top);
  }
}

function coping(w, y, z) {
  B(-0.042, y - 0.09, z - 0.196, w + 0.067, y + 0.245, z + 0.089, zinc);
  for (let i = 1; i < w / 1.293; i++) {
    const a = i * 1.293;
    panel(a, a + 0.018, y - 0.094, z - 0.195, z + 0.089, patina);
  }
}

function fins(a, b, y, z, span, n) {
  for (let i = 1; i < n; i++) {
    const h = z + (i * span) / n;
    B(a, y - 0.185, h, b, y, h + 0.046, patina);
    B(a, y - 0.227, h + 0.007, b, y - 0.173, h + 0.048, satin);
  }
}

function steelWing() {
  // Southern end turns the corner into the garage. Project the steel
  // skin forward of the brick plinth, leaving the last five windows full-depth.
  const w = 18.105;
  west(479.231, 354.23, () => {
    B(0, 0, -0.121, w, 0.31, 1.337, buff);
    dressedBand(0, w, -0.054, 0.146, 1.313, 15);
    cladding(0, w, 1.324, 4.919, red, [[13.288, w, 1.607, 4.038, 5, 1]], 211);
    B(13.236, -0.112, 1.291, w, 0.068, 1.622, zinc);
    B(13.236, -0.114, 4.031, w, 0.068, 4.925, zinc);
    for (const [z, h, a, b] of [
      [5.162, 8.084, 0.296, w],
      [10.339, 12.895, 0.296, w],
    ]) {
      office(a, b, 0.066, z, h, 18, patina, 231 + Math.floor(z));
      fins(a, b, 0.024, z, h - z, 6);
      B(0, -0.028, z, a, 0.121, h, zinc);
      for (const k of [2.974, 7.268, 12.252]) B(k, -0.226, z, k + 0.449, 0.089, h, zinc);
    }
    for (const [low, high, count] of [
      [4.91, 5.162, 1],
      [8.084, 10.339, 3],
      [12.895, 14.352, 2],
    ]) {
      B(0, -0.118, low, w, 0.018, high, zinc);
      for (let q = 1; q < count; q++) {
        const h = low + ((high - low) * q) / count;
        panel(0, w, -0.122, h - 0.012, h + 0.012, patina);
      }
      for (let i = 1; i < 17; i++) {
        const x = (i * w) / 17;
        panel(x - 0.009, x + 0.009, -0.126, low, high, patina);
      }
    }
    hedge(2.007, 13.873, -0.683, 759, 0.706);
    B(0, -0.423, 12.886, w + 0.117, 0.03, 13.05, patina);
    coping(w, -0.091, 14.326);
  });
  south(479.231, 336.125, () => {
    B(0, 0, -0.129, 9.504, 0.322, 1.522, buff);
    cladding(
      0,
      9.504,
      1.496,
      14.298,
      brick,
      [
        [0, 5.673, 1.615, 4.032, 6, 2],
        [0, 5.673, 5.168, 8.067, 6],
        [0, 2.487, 10.312, 12.896, 3],
        [8.448, 9.182, 1.871, 4.046, 1],
        [8.428, 9.181, 5.304, 7.931, 1],
      ],
      19,
    );
    for (const [r, a, b] of [
      [5.715, 1.397, 1.61],
      [5.718, 4.021, 5.169],
      [2.511, 8.057, 10.334],
      [2.482, 12.883, 14.302],
    ])
      B(0, -0.141, a, r, 0.038, b, zinc);
    for (const [r, z, h] of [
      [5.696, 5.168, 8.067],
      [2.465, 10.332, 12.894],
    ])
      fins(0, r, 0, z, h - z, 6);
    for (const x of [6.56, 8.089]) {
      B(x - 0.047, -0.514, 3.853, x + 0.043, 0.118, 3.92, iron);
      rod(new V(x, -0.388, 3.914), new V(x, -0.388, 4.156), 0.151, lamp, 10, 0.118);
      B(x - 0.175, -0.562, 4.086, x + 0.172, -0.211, 4.128, iron);
    }
    coping(9.563, 0, 14.326);
  });
  north(483.962, 354.23, () => {
    B(0, -0.011, -0.16, 4.733, 0.216, 1.321, buff);
    cladding(
      0,
      4.733,
      1.32,
      14.26,
      brick,
      [
        [0.433, 1.862, 1.803, 4.158, 2, 1],
        [0.448, 1.88, 5.643, 8.415, 2],
      ],
      38,
    );
    for (const h of [4.876, 9.434]) B(0, -0.062, h, 4.764, 0.119, h + 0.174, cream);
    coping(4.787, 0, 14.327);
  });
  B(479.272, 336.174, 13.967, 488.701, 354.173, 14.229, gravel);
  B(488.559, 336.127, -0.15, 488.813, 337.872, 14.261, red);
  B(488.673, 337.755, -0.16, 493.989, 338.063, 14.372, brick);
  B(487.969, 337.712, 12.975, 491.444, 354.256, 14.293, gravel);
}

// Four windows with enamel kick panels below the narrow middle-storey
// lights. The three crimson flags correspond to the walk in March.
function redWing() {
  west(478.022, 374.966, () => {
    const w = 18.108;
    const ground = Array.from({ length: 4 }, (_, j) => [0.557 + j * 4.377, 4.063 + j * 4.377, 0.342, 3.946, 4]);
    const slots = Array.from({ length: 13 }, (_, j) => [0.731 + j * 1.337, 1.247 + j * 1.337, 5.488, 8.777, 1]);
    cladding(0, w, -0.156, 10.163, brick, [...ground, ...slots], 68);
    let x0 = 0;
    for (const [a, b] of ground) {
      B(x0, -0.043, 0.137, a, 0.011, 1.491, buff);
      B(a, 0.009, 0.337, b, 0.11, 1.257, zinc);
      B(a, 0.022, 2.833, b, 0.173, 2.919, satin);
      B(a, 0.024, 3.381, b, 0.174, 3.441, patina);
      for (let i = 0; i <= 4; i++) {
        const u = a + (i * (b - a)) / 4;
        B(u - 0.042, -0.018, 0.324, u + 0.042, 0.061, 3.963, patina);
      }
      x0 = b;
    }
    B(x0, -0.043, 0.12, w, 0.011, 1.491, buff);
    for (const [a, b] of slots) {
      B(a, -0.006, 6.479, b, 0.123, 6.564, satin);
      B(a - 0.123, -0.059, 8.777, b + 0.123, 0.126, 8.985, brick);
    }
    for (let i = 0; i < 3; i++) {
      const c = 4.498 + i * 4.377;
      for (const z of [1.57, 4.38]) B(c - 0.051, -1.256, z, c + 0.051, 0.072, z + 0.061, iron);
      pennant(c, i);
      // Vertical white lettering faces north and south along the walk.
      const letters = () => {
        for (let j = 0; j < 6; j++) inscription('ROTMAN'[j], 0.308, -0.008, 3.869 - j * 0.391, 0.369, 0.282, cream);
      };
      east(c + 0.058, -1.142, letters);
      west(c - 0.058, -0.166, letters);
    }
    dressedBand(-0.059, w + 0.021, -0.18, 9.894, 10.338, 14);
    B(-0.056, -0.151, 9.873, w + 0.024, 0.107, 10.344, buff);
    office(0, w, 0.098, 10.342, 13.366, 18, patina, 102);
    fins(0, w, 0.025, 10.347, 3.015, 6);
    for (const j of [4, 9, 14]) B((j * w) / 18 - 0.203, -0.245, 10.325, (j * w) / 18 + 0.203, 0.117, 13.378, zinc);
    B(-0.059, -0.511, 13.364, w + 0.08, 0.568, 14.354, zinc);
    coping(w, -0.445, 14.345);
  });
  south(478.022, 356.858, () => {
    B(0, 0, -0.145, 5.983, 0.169, 1.501, buff);
    cladding(
      0,
      5.983,
      1.501,
      10.181,
      brick,
      [
        [3.743, 5.381, 1.719, 4.061, 2, 1],
        [3.674, 5.376, 5.558, 8.682, 2],
      ],
      47,
    );
    B(0, -0.067, 9.879, 5.977, 0.1, 10.337, buff);
    cladding(0, 5.98, 10.325, 14.268, brick, [[0, 1.911, 10.342, 13.359, 2]], 82);
    fins(0, 1.944, 0.025, 10.342, 3.017, 6);
    B(0, -0.15, 13.336, 1.977, 0.066, 14.262, zinc);
    coping(5.972, 0, 14.338);
  });
  B(478.054, 356.893, 14.053, 488.102, 374.982, 14.241, gravel);
  B(483.947, 354.169, 14.054, 488.096, 356.984, 14.237, gravel);
  B(478.114, 356.931, 4.398, 487.986, 375.214, 4.796, wall);
}

function butterfly(a, b, y, rise, reach, posts) {
  const z = 3.509;
  B(a, y - 0.123, z - 0.327, b, y + 0.123, z + 0.062, charcoal);
  B(a, y - 0.157, z - 0.298, b, y - 0.124, z - 0.053, zinc);
  const steps = Math.ceil((b - a) / 1.121);
  canopy(a, b, y, rise, reach, posts, steps);
  for (const s of [-1, 1]) {
    const center = new V(a, y, z),
      tip = new V(a, y + s * reach, z + rise);
    const span = new V(b - a, 0, 0);
    const offset = new V(0, 0, -0.056);
    const ridge = tip.sub(center);
    if (s > 0) {
      quad(center, center.add(span), tip.add(span), tip, mint);
      quad(center.add(offset), tip.add(offset), tip.add(offset).add(span), center.add(offset).add(span), mint);
    } else {
      quad(tip, tip.add(span), center.add(span), center, mint);
      quad(tip.add(offset), center.add(offset), center.add(offset).add(span), tip.add(offset).add(span), mint);
    }
    B(a, tip.y - 0.046, tip.z - 0.067, b, tip.y + 0.044, tip.z + 0.04, patina);
    for (let i = 0; i <= steps; i++) {
      const p = center.add(span.scale(i / steps)),
        q = p.add(ridge);
      const joint = p.add(new V(0, 0, -0.277));
      const rib = q.add(new V(0, 0, -0.104));
      const d = new V(0.053, 0, 0);
      quad(joint, rib, q, p, zinc);
      quad(p.add(d), q.add(d), rib.add(d), joint.add(d), zinc);
      quad(joint, joint.add(d), rib.add(d), rib, charcoal);
      rod(p, q, 0.057, satin, 4);
    }
  }
  for (const x of posts) {
    B(x - 0.178, y - 0.137, 0.128, x + 0.178, y + 0.137, z - 0.229, patina);
    B(x - 0.246, y - 0.211, 0.133, x + 0.246, y + 0.211, 0.263, lead);
    for (const s of [-1, 1]) {
      rod(new V(x, y, 2.809), new V(x, y + reach * s, z + rise - 0.051), 0.093, zinc, 5);
      rod(new V(x, y, 2.727), new V(x + 1.675 * s, y, z - 0.217), 0.087, zinc, 5);
    }
    glowBar(x + 0.215, y - 0.051, 3.191, 1.349);
    emitter(new V(x + 0.857, y, 2.988), 3.414, 0.59, 0xffe9bd);
  }
}

function lightSlot() {
  const w = 2.658;
  west(483.957, 356.886, () => {
    B(-0.107, 0.155, 0.054, w + 0.113, 4.958, 0.168, stone);
    pair(w / 2, 0.137, 0.168, 3.721, patina);
    for (const a of [0, w - 0.307]) curtain(a, a + 0.307, 0.139, 0.161, 3.771, 1, patina);
    B(0, 0, 3.733, w, 0.191, 4.138, patina);
    curtain(0, w, 0.014, 4.103, 14.329, 3, patina, mint);
    B(0, 3.779, 0.142, w, 3.916, 14.334, soft);
    for (let j = 0; j < 7; j++) B(0, -0.026, 4.389 + j * 1.543, w, 0.083, 4.442 + j * 1.543, patina);
    for (let j = 0; j < 3; j++) {
      B(0, 0.109, 4.218 + j * 3.89, w, 3.818, 4.496 + j * 3.89, wall);
      glowBar(0.308, 0.641, 4.209 + j * 3.89, 1.918);
    }
  });
  // The upper strip tapers down to the front of the narrow recess.
  const p = new V(478.161, 354.229, 3.994);
  const s = new V(3.071, 0, 9.412);
  const t = new V(0, w);
  quad(p, p.add(s), p.add(s).add(t), p.add(t), mint);
  for (let i = 0; i <= 3; i++) {
    const a = p.add(t.scale(i / 3));
    rod(a, a.add(s), 0.052, patina, 4);
  }
  for (let i = 0; i <= 6; i++) {
    const a = p.add(s.scale(i / 6));
    rod(a, a.add(t), 0.052, patina, 4);
  }
  const end = p.add(s),
    edge = new V(483.999, 354.229, 14.291);
  quad(end, edge, edge.add(t), end.add(t), mint);
  quad(p, new V(479.254, 354.229, 3.994), end, end, mint);
  quad(p.add(t), end.add(t), new V(478.072, 356.886, 3.994), new V(478.072, 356.886, 3.994), mint);
  butterfly(475.601, 484.026, 355.556, 0.454, 1.42, []);
  apron(470.426, 353.892, 478.019, 357.178, 0.16, 1.379);
  apron(478.022, 354.224, 484.037, 356.884, 0.162, 1.379);
}

function readingBay() {
  const loop = [
    [482.319, 379.809],
    [481.555, 379.061],
    [479.65, 381.04],
    [477.71, 379.51],
    [479.77, 376.02],
    [478.022, 374.966],
  ];
  const tip = new V(482.124, 376.966, 14.454);
  const pivot = new V(482.124, 376.966, 11.933);
  for (let i = 0; i < loop.length - 1; i++) {
    const v = loop[i],
      u = loop[i + 1];
    segment(v, u, (w) => {
      B(0, -0.021, -0.142, w, 0.268, 1.337, buff);
      libraryBay(w, Math.ceil(w / 1.143));
      curtain(0, w, 0, 1.309, 11.98, Math.ceil(w / 1.143), patina);
      for (const z of [2.936, 3.667, 4.598, 6.723, 7.221, 8.094, 9.365, 10.816])
        B(0, -0.064, z, w, 0.107, z + 0.078, patina);
      for (const z of [4.032, 8.427]) B(0, -0.118, z, w, 0.087, z + 0.473, zinc);
      B(0, -0.087, 11.973, w, 0.177, 12.336, zinc);
      B(-0.049, -0.076, 1.316, 0.051, 0.108, 12.365, patina);
    });
    const a = new V(...v, 12.332),
      b = new V(...u, 12.332);
    quad(a, b, tip, tip, mint);
    rod(a, tip, 0.054, satin, 5);
    const mid = a.add(b).scale(0.5);
    if (a.sub(b).len() > 2) rod(mid, tip, 0.038, patina, 5);
    for (const z of [1.3, 4.343, 8.672, 11.94]) {
      const m = new V(...v, z),
        n = new V(...u, z),
        c = new V(pivot.x, pivot.y, z);
      quad(m, n, c, c, wall);
    }
  }
  for (const z of [1.276, 4.325, 8.644, 11.94]) B(481.345, 374.676, z - 0.123, 486.945, 379.736, z, wall);
  B(485.962, 373.973, -0.144, 486.269, 379.784, 12.582, warm);
  B(482.022, 375.244, 0.131, 485.997, 375.423, 12.416, wall);
  for (const z of [1.309, 4.333, 8.678]) {
    seminar(483.818, 377.52, z, 2.657);
    glowBar(481.906, 377.848, z + 2.864, 3.755);
  }
  studyAlcoves();
  const northEdge = new V(482.319, 379.809, 14.249);
  quad(tip, northEdge, new V(482.319, 379.809, 12.332), new V(482.319, 379.809, 12.332), mint);
  const southEdge = new V(478.022, 374.966, 14.244);
  quad(tip, new V(478.022, 374.966, 12.332), southEdge, southEdge, mint);
  quad(tip, southEdge, new V(487.99, 374.969, 14.241), northEdge, gravel);
  quad(
    northEdge,
    new V(487.99, 374.969, 14.241),
    new V(488.018, 379.799, 14.24),
    new V(488.018, 379.799, 14.24),
    gravel,
  );
  north(486.884, 379.794, () => {
    B(0, 0, -0.154, 4.584, 0.217, 1.326, buff);
    cladding(
      0,
      4.584,
      1.312,
      14.33,
      red,
      [
        [0.449, 2.237, 1.437, 4.041, 2, 1],
        [3.177, 4.571, 1.431, 4.041, 2, 1],
        [3.177, 4.571, 5.575, 8.801, 2, 1],
        [3.177, 4.571, 10.354, 13.234, 2, 1],
      ],
      128,
    );
    for (const z of [4.39, 9.791]) B(0, -0.116, z, 4.578, 0.18, z + 0.361, buff);
    coping(4.578, 0, 14.293);
  });
}

function forecourt() {
  apron(470.431, 382.248, 485.892, 391.342, 0.166, 1.151);
  apron(477.689, 381.052, 486.967, 382.243, 0.165, 1.16);
  const x = 475.921;
  for (const y of [389.728, 391.441]) {
    B(x, y, 0.155, x + 2.574, y + 1.422, 0.314, buff);
    B(x + 0.124, y + 0.121, 0.307, x + 2.463, y + 1.311, 0.319, new M(0x51463a, 0.0213));
  }
  B(473.138, 382.267, 0.121, 474.031, 385.084, 1.112, buff);
  B(473.497, 384.317, 1.11, 474.014, 385.089, 1.509, buff);
  block(473.142, 382.268, 474.029, 385.084);
  west(473.126, 385.014, () => {
    inscription('ROTMAN', 0.277, -0.021, 0.692, 2.106, 0.261, patina);
    hedge(0.364, 2.743, -0.396, 123, 0.594);
  });
  west(474.246, 390.248, () => {
    for (const a of [0, 0.932]) B(a, -0.046, 0.101, a + 0.073, 0.061, 1.927, charcoal);
    B(0, 0, 0.38, 1.007, 0.073, 1.909, satin);
    B(0, -0.031, 1.484, 1.007, 0.018, 1.519, lead);
    inscription('UNIVERSITY OF', 0.157, -0.016, 1.772, 0.741, 0.064, black);
    inscription('TORONTO', 0.153, -0.016, 1.591, 0.745, 0.133, black);
    inscription('ROTMAN', 0.094, -0.014, 1.043, 0.841, 0.137, black);
    inscription('SCHOOL OF', 0.131, -0.014, 0.897, 0.745, 0.084, black);
    inscription('MANAGEMENT', 0.114, -0.014, 0.773, 0.764, 0.086, black);
  });
  butterfly(473.519, 485.519, 386.983, 0.752, 2.157, [475.946, 482.764]);
}

function mainDoor() {
  // Left side of the main door steps forward beneath a tall glass stack.
  // The measured wall turns through two bearings, even across the portal.
  const corner = [484.216, 390.488];
  segment([484.631, 394.52], corner, (w) => {
    B(0, 0, -0.159, w, 0.227, 1.271, buff);
    cladding(
      0,
      w,
      1.267,
      18.443,
      brick,
      [
        [2.858, w, 1.427, 3.388, 1],
        [2.076, w, 4.768, 16.988, 2, 12],
      ],
      84,
      patina,
      -0.153,
    );
    for (const z of [4.377, 9.25, 13.349]) B(0, -0.048, z, 2.092, 0.103, z + 0.427, cream);
    B(0, -0.035, 18.229, w, 0.166, 20.943, zinc);
    B(0.588, -0.062, 1.825, 2.011, 0.025, 3.368, black);
    inscription('ROTMAN', 0.714, -0.079, 2.396, 1.173, 0.211, ruby);
    inscription('SCHOOL', 0.715, -0.079, 2.139, 1.172, 0.184, ruby);
    coping(w, 0, 20.917);
  });
  segment(corner, [485.75, 382.489], (w) => {
    entryBay(w);
    B(0, 0, -0.146, w, 7.641, 0.167, stone);
    B(0, 0, 3.492, w, 7.681, 3.924, wall);
    B(0, -0.017, 3.49, w, 0.247, 4.419, brick);
    B(0, 0, 0.158, 2.842, 0.863, 1.255, buff);
    B(2.83, 0, 0.142, 3.454, 0.847, 1.31, buff);
    B(2.833, 0, 1.302, 3.454, 0.847, 3.496, brick);
    office(0, 2.836, 0.813, 1.24, 3.49, 3, patina, 94, 3.216, 1);
    B(3.425, 0.009, 0.162, 3.469, 6.817, 3.493, buff);
    pair(4.491, 0.411, 0.163, 3.493);
    pair(6.563, 0.412, 0.163, 3.493);
    curtain(7.598, w, 0.413, 0.163, 3.489, 1);
    B(0, 6.784, 0.162, w, 6.947, 3.492, warm);
    seminar(5.577, 5.237, 0.167, 3.382);
    glowBar(1.368, 2.412, 3.488, 6.154);
    emitter(new V(4.586, 2.011, 3.348), 5.583, 1.328, 0xffdeb0);
    B(0, -0.157, 4.119, 3.466, 0.188, 4.789, zinc);
    B(3.43, -0.052, 4.333, w, 0.119, 4.775, cream);
    curtain(0, 3.457, -0.157, 4.75, 17.352, 4, patina);
    for (let i = 0; i < 12; i++) B(0, -0.221, 4.783 + i * 1.042, 3.458, -0.074, 4.852 + i * 1.042, patina);
    B(-0.094, 3.486, 4.704, 3.463, 3.814, 17.4, soft);
    for (const z of [4.774, 9.028, 13.213, 17.318]) B(0, 0, z - 0.165, 3.576, 3.519, z, wall);
    for (const z of [5.701, 9.922, 14.103]) {
      skin(3.457, w, z - 1.134, z + 2.999, brick, [light((4.312 + w) * 0.5, w - 4.312, z, z + 1.985)]);
      B(3.466, -0.054, z + 2.991, w, 0.188, z + 3.453, cream);
      // Remove the opening across the opaque portion before glazing.
      office(4.312, w, -0.202, z, z + 1.985, 5, patina, 174 + Math.floor(z), 2.785, 1);
      frameSlot(4.312, w, -0.202, z, z + 1.985, 5, null, z + 3);
    }
    const a = new V(0, -0.082, 17.36),
      b = new V(w, -0.082, 17.36),
      c = new V(w, -0.082, 20.104);
    const d = new V(0, -0.082, 20.984),
      e = new V(w, -0.082, 20.984);
    quad(a, b, c, c, clear);
    quad(a, c, e, d, zinc);
    B(0, 3.495, 17.264, w, 3.687, 20.984, wall);
    rod(a, c, 0.071, satin, 4);
    for (let i = 1; i < 9; i++) {
      const x = (w * i) / 9;
      B(x - 0.031, -0.151, 17.346, x + 0.031, 0.074, 17.36 + (2.744 * i) / 9, zinc);
    }
    B(0, -0.149, 17.315, w, 0.037, 17.424, satin);
    cladding(0, w, 20.984, 22.035, zinc, [[0.392, w - 0.654, 21.174, 21.745, 7]], 168);
    coping(w, 0, 22.001);
    B(-0.266, -0.911, 21.884, w + 0.128, 1.983, 22.137, zinc);
    for (let i = 0; i < 6; i++) {
      const x = 0.18 + 1.509 * i;
      B(x, -0.688, 22.129, x + 0.063, -0.627, 22.514, iron);
      B(x - 0.118, -0.785, 22.438, x + 0.167, -0.572, 22.552, charcoal);
    }
  });
  north(486.895, 382.49, () => {
    B(0, 0, -0.141, 1.17, 0.242, 1.284, buff);
    B(0, 0, 1.279, 1.17, 0.242, 4.392, brick);
    curtain(0, 1.169, 0, 4.386, 17.416, 2, patina);
    B(0, 0, 17.399, 1.17, 0.242, 22.02, zinc);
    for (const h of [6.814, 10.908, 15.154]) B(0, -0.093, h, 1.169, 0.104, h + 0.09, patina);
  });
  west(486.882, 382.489, () => {
    B(0, 0, -0.171, 2.734, 0.211, 1.313, buff);
    cladding(
      0,
      2.734,
      1.297,
      14.342,
      brick,
      [
        [0, 1.221, 1.299, 3.574, 2, 1],
        [0, 1.212, 5.433, 8.389, 2, 3],
        [0, 1.202, 9.882, 12.478, 2, 3],
      ],
      159,
    );
    for (const z of [4.274, 9.133]) B(1.212, -0.034, z, 2.754, 0.072, z + 0.336, buff);
    coping(2.755, 0, 14.344);
  });
  B(486.9, 379.797, 14.02, 488.212, 382.561, 14.228, gravel);
  forecourt();
}

// Entry to the below-grade St George garage. End the visible lane inside
// the portal. The campus ground mesh has no cut for the underground levels.
function garage() {
  const yellow = new M(0xf7bc15, 0.177),
    blue = new M(0x07518e, 0.164);
  const led = new M(0xe64836, 1.59);
  const asphalt = new M(0x4b4d50, 0.0213);
  B(470.435, 328.854, 0.073, 498.409, 334.438, 0.156, asphalt);
  apron(472.059, 334.438, 494.079, 336.133, 0.157, 1.414);
  south(477.422, 334.439, () => {
    B(0, -0.021, 0.142, 16.473, 0.112, 0.226, stone);
  });
  north(485.547, 328.864, () => {
    B(0, 0, 0.093, 7.425, 0.241, 0.587, stone);
    hedge(0.354, 7.281, 0.702, 512, 0.426, 0.212);
    B(5.12, -0.056, 0.444, 7.844, 0.146, 1.257, blue);
    inscription('P', 5.248, -0.079, 0.621, 0.394, 0.486, cream);
    inscription('UNDERGROUND', 5.901, -0.079, 0.949, 1.839, 0.131, cream);
    inscription('GARAGE', 6.164, -0.079, 0.657, 1.353, 0.193, cream);
    B(0, -0.074, 0.925, 5.142, 0.019, 1.037, black);
    for (let i = 0; i < 10; i++) B(0.046 + i * 0.507, -0.086, 0.916, 0.101 + i * 0.507, -0.027, 1.045, yellow);
    for (const x of [0.176, 4.835]) B(x, -0.101, 0.134, x + 0.099, -0.029, 1.023, iron);
  });
  block(478.126, 328.507, 485.542, 328.926);
  for (const y of [328.947, 333.968]) {
    B(483.436, y, 0.134, 498.56, y + 0.101, 1.955, black);
    B(483.317, y - 0.061, 0.144, 498.64, y + 0.166, 0.26, charcoal);
    for (let i = 0; i < 7; i++)
      B(483.583 + i * 2.238, y - 0.011, 0.218, 483.603 + i * 2.238, y + 0.111, 1.955, charcoal);
    for (const a of [488.605, 492.152, 495.618]) B(a, y - 0.017, 0.437, a + 0.04, y + 0.119, 1.527, lamp);
  }
  west(483.333, 334.436, () => {
    for (const a of [0.03, 5.486]) {
      B(a - 0.043, -0.051, 0.129, a + 0.044, 0.088, 2.993, iron);
      B(a - 0.17, -0.109, 1.187, a + 0.168, -0.034, 2.429, buff);
      for (let j = 0; j < 5; j++) panel(a - 0.134, a + 0.138, -0.114, 1.291 + j * 0.198, 1.335 + j * 0.198, iron);
    }
    B(-0.073, -0.085, 2.527, 5.574, 0.186, 2.986, blue);
    B(-0.064, -0.104, 2.538, 1.521, 0.122, 2.972, yellow);
    inscription('MAX CLEARANCE', 0.023, -0.127, 2.792, 1.433, 0.097, black);
    inscription('1.9 M', 0.414, -0.128, 2.586, 0.711, 0.143, black);
    B(1.504, -0.104, 2.539, 4.473, 0.153, 2.981, black);
    inscription('ST GEORGE GARAGE', 1.583, -0.121, 2.687, 2.788, 0.149, led);
    rod(new V(1.506, 0.105, 2.184), new V(4.571, 0.105, 2.184), 0.091, yellow, 10);
    for (const a of [1.613, 1.819, 4.27, 4.477]) {
      rod(new V(a, 0.103, 2.184), new V(a + 0.052, 0.103, 2.184), 0.093, ruby, 10);
      B(a, 0.097, 2.211, a + 0.011, 0.11, 2.637, iron);
    }
    inscription('CLEARANCE 1.9 M', 2.168, -0.011, 2.132, 1.737, 0.108, black);
  });
  B(493.988, 327.423, 0.137, 498.511, 328.98, 4.29, red);
  B(493.969, 334.031, -0.14, 498.473, 337.807, 4.337, brick);
  B(493.94, 328.824, 2.887, 498.537, 334.144, 4.261, black);
  B(498.371, 328.888, 0.121, 498.566, 334.163, 3.014, new M(0x0b0c0e, 0.048));
  for (let j = 0; j < 13; j++) B(498.301, 329.002, 0.238 + j * 0.199, 498.407, 333.936, 0.27 + j * 0.199, black);
  glowBar(494.614, 331.439, 2.887, 1.718);
  // Glass bridge between the new teaching block and the earlier school.
  west(493.931, 337.828, () => {
    B(0, 0, 2.866, 8.913, 0.212, 3.331, charcoal);
    curtain(0, 8.902, 0.037, 3.292, 16.851, 7, black, clear);
    B(0, 3.558, 3.286, 8.917, 3.668, 16.881, soft);
    for (const z of [3.299, 7.055, 10.916, 14.396]) {
      B(0, -0.037, z - 0.255, 8.922, 3.703, z, charcoal);
      seminar(3.879, 1.81, z, 3.824);
      glowBar(0.922, 1.112, z - 0.256, 6.394);
    }
    for (const z of [5.266, 8.831, 12.455]) B(0, -0.041, z, 8.916, 0.197, z + 0.063, zinc);
    skin(0, 5.964, 16.813, 22.021, zinc, [light(2.924, 5.226, 17.312, 19.436)]);
    office(0.311, 5.537, -0.16, 17.312, 19.436, 6, patina, 192, 2.721, 1);
  });
  B(498.477, 332.031, 0.125, 514.344, 337.779, 0.259, stone);
  B(494.097, 332.044, 21.83, 514.314, 337.782, 22.061, gravel);
  east(514.322, 332.141, () => {
    B(0, 0, -0.103, 5.597, 0.327, 1.287, buff);
    cladding(
      0,
      5.576,
      1.251,
      22.017,
      red,
      [
        [0.664, 4.82, 1.611, 3.783, 4],
        [0.665, 4.818, 5.629, 8.096, 4],
        [0.654, 4.805, 9.866, 12.146, 4],
        [0.654, 4.802, 13.839, 16.374, 4],
        [0.654, 4.802, 17.942, 20.252, 4],
      ],
      306,
    );
    coping(5.57, 0, 22.011);
  });
  emitter(new V(492.979, 331.454, 2.709), 5.814, 0.681, 0xffdebb);
}

function foldedRoof(a, b, c, d, count) {
  const p = new V(...a),
    q = new V(...b),
    r = new V(...c),
    s = new V(...d);
  quad(p, q, r, s, zinc);
  foldTrim(p, q, r, s, count);
  const pitch = q.sub(p),
    back = r.sub(s);
  for (let i = 0; i <= count; i++) {
    const l = p.add(pitch.scale(i / count)),
      h = s.add(back.scale(i / count));
    const normal = pitch.cross(h.sub(l)).unit().scale(0.057);
    const width = pitch.unit().scale(0.043);
    quad(l, l.add(normal), h.add(normal), h, patina);
    quad(l.add(normal), l.add(normal).add(width), h.add(normal).add(width), h.add(normal), satin);
  }
}

// The projecting triangular light over the two wide office strips and
// the clerestory behind it are visible from the library above the trees.
function southRoof() {
  west(487.922, 354.196, () => {
    cladding(
      0,
      10.783,
      14.219,
      22.314,
      zinc,
      [
        [0.505, 10.272, 15.682, 17.271, 11, 1],
        [0.503, 10.275, 18.946, 20.614, 11, 1],
      ],
      355,
    );
    coping(10.786, 0, 22.323);
    cladding(
      10.782,
      16.454,
      14.218,
      21.419,
      zinc,
      [
        [11.116, 16.178, 15.461, 17.638, 6, 1],
        [11.117, 16.179, 18.468, 20.621, 6, 1],
      ],
      361,
    );
    B(10.781, -0.057, 14.128, 11.142, 0.096, 21.55, patina);
    B(16.18, -0.161, 14.107, 16.594, 0.089, 21.498, charcoal);
    coping(16.583, 0, 21.427);
    const peak = new V(10.441, -0.088, 20.946);
    const hood = new V(5.413, -0.081, 19.926);
    const prow = new V(9.049, -1.791, 18.739);
    quad(hood, prow, peak, peak, mint);
    quad(hood, new V(9.031, -0.071, 17.324), prow, prow, clear);
    quad(prow, new V(10.377, -0.083, 17.727), peak, peak, clear);
    for (const [a, b] of [
      [peak, hood],
      [hood, prow],
      [prow, peak],
    ])
      rod(a, b, 0.065, satin, 5);
    for (let i = 1; i < 6; i++) rod(hood.add(peak.sub(hood).scale(i / 6)), prow, 0.022, satin, 4);
    rod(prow, new V(prow.x, prow.y, 14.187), 0.056, patina, 5);
  });
  south(487.914, 337.74, () => {
    cladding(0, 3.569, 14.272, 21.514, zinc, [[0.329, 3.263, 14.487, 20.404, 4, 4]], 372);
    B(0, -0.136, 14.232, 0.263, 0.276, 21.493, charcoal);
    B(3.241, -0.229, 14.262, 3.583, 0.159, 21.515, charcoal);
    B(0, -0.216, 21.378, 3.591, 0.23, 21.581, patina);
  });
  // Zinc roof over the rear classroom, cut by the small square dormers.
  south(491.481, 337.616, () => {
    B(0, -0.099, 12.397, 17.876, 0.171, 14.369, brick);
    cladding(0, 17.859, 14.348, 19.012, zinc, [[0.302, 17.612, 14.77, 16.442, 18, 1]], 388);
    B(0, -0.098, 14.091, 17.943, 0.156, 14.504, buff);
    foldedRoof([0, 0, 19.011], [17.859, 0, 19.011], [17.859, 1.124, 21.342], [0, 1.124, 21.342], 24);
    quad(new V(0, 0, 19.011), new V(0, 1.124, 21.342), new V(0, 1.124, 19.011), new V(0, 1.124, 19.011), zinc);
    for (let i = 0; i < 5; i++) {
      const a = 0.958 + i * 3.562;
      B(a, -0.368, 18.743, a + 1.734, 1.086, 20.564, patina);
      B(a - 0.047, -0.501, 20.591, a + 1.781, 1.051, 20.714, zinc);
      curtain(a + 0.147, a + 1.586, -0.398, 18.871, 20.476, 2, charcoal);
      B(a + 0.107, -0.415, 19.752, a + 1.617, -0.351, 19.808, satin);
    }
  });
  north(512.694, 354.196, () => {
    cladding(
      0,
      24.791,
      14.201,
      22.305,
      brick,
      [
        [0.412, 24.424, 15.317, 16.951, 24],
        [0.429, 24.403, 18.833, 21.275, 24, 1],
      ],
      397,
    );
    B(0, -0.101, 17.784, 24.814, 0.067, 18.111, buff);
    B(0, -0.129, 21.356, 24.815, 0.105, 22.344, zinc);
    coping(24.797, -0.111, 22.253);
  });
  B(487.962, 337.737, 21.364, 491.496, 343.556, 21.523, gravel);
  B(491.44, 338.732, 21.214, 509.372, 343.558, 21.356, gravel);
  B(509.226, 336.433, 20.286, 514.657, 354.609, 20.482, gravel);
  B(509.234, 337.571, 14.196, 514.626, 338.014, 20.484, zinc);
  B(487.993, 343.428, 22.063, 512.671, 354.199, 22.309, gravel);
  B(487.922, 343.453, 20.348, 512.697, 343.578, 22.341, patina);
  for (let i = 0; i < 3; i++) {
    const start = 489.018 + i * 7.787;
    B(start, 343.298, 20.871, start + 6.362, 343.462, 22.118, lead);
    for (let j = 0; j < 8; j++)
      B(start, 343.227, 20.919 + j * 0.145, start + 6.365, 343.373, 20.951 + j * 0.145, satin);
  }
  B(512.551, 343.439, 20.317, 512.762, 354.246, 22.361, zinc);
}

function skylight() {
  // The rectangular void runs from the lower reading floor right up
  // to the folded skylight. A four-sided curb meets the flashing.
  B(488.012, 354.169, 13.911, 512.093, 355.371, 14.227, gravel);
  B(488.013, 355.369, 13.911, 490.188, 377.431, 14.228, gravel);
  B(507.09, 355.369, 13.911, 512.12, 377.431, 14.226, gravel);
  B(488.012, 377.423, 13.912, 512.112, 382.591, 14.225, gravel);
  fleck();
  // Flashings and the two short diagonal exhaust ducts over the front bays.
  for (const [x, y] of [
    [484.166, 346.626],
    [485.202, 364.516],
    [484.315, 372.447],
  ]) {
    B(x, y, 14.211, x + 1.931, y + 1.225, 14.491, patina);
    B(x - 0.021, y - 0.031, 14.493, x + 1.96, y + 1.258, 14.549, zinc);
    foldedDuct(x, y);
  }
}

function eastRange() {
  // Two inset bridge bays separate the three stretches of the lane.
  // The masonry loading doors and deep upper screen are inferred.
  const parts = [
    [525.104, 336.47, 18.071],
    [524.926, 357.139, 23.037],
    [524.792, 383.079, 11.585],
  ];
  for (const [idx, [x, y, w]] of parts.entries())
    east(x, y, () => {
      const count = [3, 4, 2][idx];
      const pitch = w / count;
      const base = Array.from({ length: count }, (_, j) => [
        0.742 + j * pitch,
        (j + 1) * pitch - 0.783,
        1.507,
        3.962,
        4,
        1,
      ]);
      const slots = [];
      for (const h of [5.518, 9.712])
        for (let i = 0; i < count; i++) {
          const a = i * pitch + 0.986;
          slots.push([a, a + pitch - 1.949, h, h + 2.366, 4, 1]);
        }
      const door = idx === 0 || idx === 2;
      const range = door ? base.slice(1) : base;
      cladding(0, w, -0.167, 14.356, brick, [...range, ...slots], 502 + idx * 30);
      B(0, -0.044, 0.085, w, 0.042, 1.25, buff);
      if (door) {
        serviceEntry(pitch);
        B(0.739, -0.121, 0.156, pitch - 0.889, 0.056, 3.646, charcoal);
        for (let i = 0; i < 2; i++) {
          const a = 0.879 + (i * (pitch - 1.892)) / 2;
          B(a, -0.157, 0.26, a + (pitch - 1.934) / 2, -0.105, 3.526, lead);
          B(a + 0.257, -0.179, 1.339, a + (pitch - 1.991) / 2 - 0.218, -0.157, 2.523, black);
        }
        B(0.49, -0.91, 3.694, pitch - 0.68, 0.106, 3.901, zinc);
        glowBar(1.233, -0.638, 3.688, 2.996);
      }
      for (const z of [4.535, 8.766, 13.284]) {
        B(0, -0.056, z, w, 0.084, z + 0.278, buff);
        dressedBand(0, w, -0.079, z, z + 0.266, count * 4);
      }
      cladding(0, w, 14.327, 19.187, zinc, [[0.337, w - 0.344, 14.735, 17.584, count * 5, 2]], 613 + idx);
      for (let i = 0; i < count; i++) B(i * pitch, -0.209, 14.31, i * pitch + 0.286, 0.017, 19.163, patina);
      foldedRoof(
        [0, 0, 19.139],
        [w, 0, 19.139],
        [w - (idx === 2 ? 4.39 : 0), 4.164, 22.08],
        [0, 4.164, 22.08],
        count * 6,
      );
      for (const a of idx === 2 ? [0] : [0, w]) {
        const p = new V(a, 0, 19.135),
          q = new V(a, 4.164, 19.135),
          r = new V(a, 4.164, 22.08);
        if (a) quad(p, q, r, r, zinc);
        else quad(p, r, q, q, zinc);
      }
      coping(w, 0, 19.061);
    });
  for (const [y, w] of [
    [354.536, 2.61],
    [380.161, 2.931],
  ]) {
    east(523.642, y, () => {
      B(0, 0, -0.159, w, 0.265, 3.979, red);
      office(0, w, 0.116, 3.959, 18.978, 3, patina, 642, 2.671, 12);
      B(0, 0, 18.971, w, 0.235, 19.112, zinc);
      for (const x of [0, w]) B(x - 0.032, -1.483, -0.151, x + 0.022, 0.314, 19.126, red);
      foldedRoof([0, 0, 19.056], [w, 0, 19.056], [w, 2.88, 22.092], [0, 2.88, 22.092], 4);
    });
  }
  south(514.307, 336.466, () => {
    const w = 10.827;
    cladding(
      0,
      w,
      -0.161,
      14.369,
      red,
      [
        [0.627, 4.479, 1.572, 3.983, 4],
        [5.562, 10.127, 1.572, 3.983, 4],
        [0.647, 4.488, 5.662, 7.654, 4],
        [5.634, 10.141, 5.661, 7.674, 4],
        [0.591, 10.154, 9.611, 12.573, 10],
      ],
      663,
    );
    cladding(0, w, 14.323, 19.156, zinc, [[0.451, 10.762, 14.749, 17.583, 10, 2]], 682);
    B(0, 0, 19.115, 6.698, 0.132, 22.093, zinc);
    B(0, -0.047, 13.297, w, 0.124, 13.527, buff);
    B(0, -0.034, 0.134, w, 0.07, 1.325, buff);
  });
  west(512.071, 382.559, () => {
    cladding(0, 28.411, 14.207, 20.221, brick, [[0.351, 27.973, 16.211, 19.113, 26, 1]], 695);
    B(0, -0.092, 15.049, 28.376, 0.08, 15.428, cream);
    B(0, -0.082, 19.343, 28.369, 0.066, 20.398, zinc);
    foldedRoof([0, 0, 20.341], [28.4, 0, 20.341], [28.4, 6.294, 22.114], [0, 6.294, 22.114], 38);
  });
  B(518.341, 336.456, 21.808, 521.039, 393.672, 22.089, gravel);
  B(514.61, 336.519, 21.838, 518.554, 354.391, 22.105, zinc);
  B(512.75, 354.213, 20.192, 518.501, 354.573, 22.123, zinc);
  B(514.553, 336.519, 20.312, 514.748, 354.524, 22.114, zinc);
}

function northRange() {
  const y = 394.641;
  north(524.827, y, () => {
    const windows = [];
    for (const [a, b] of [
      [0.758, 9.269],
      [10.493, 16.732],
      [18.316, 26.211],
      [27.809, 36.853],
    ]) {
      const n = Math.round((b - a) / 1.262);
      windows.push([a, b, 1.414, 3.926, n, 1], [a, b, 5.622, 7.803, n, 1], [a, b, 9.932, 12.362, n, 1]);
    }
    cladding(0, 40.208, -0.173, 14.514, brick, windows, 716);
    B(0, -0.037, 0.115, 40.204, 0.156, 1.316, buff);
    B(37.603, -0.115, 0.149, 39.736, 0.077, 3.294, charcoal);
    B(37.702, -0.147, 0.199, 38.636, 0.076, 3.083, patina);
    B(38.716, -0.147, 0.199, 39.639, 0.076, 3.083, patina);
    B(37.354, -0.613, 3.273, 40.217, 0.114, 3.459, zinc);
    glowBar(38.149, -0.411, 3.269, 1.153);
    for (const h of [4.321, 8.456, 12.949]) {
      B(0, -0.065, h, 40.211, 0.105, h + 0.312, buff);
      dressedBand(0, 40.21, -0.092, h, h + 0.309, 31);
    }
    cladding(
      0,
      40.21,
      14.448,
      19.09,
      zinc,
      [
        [0.218, 9.83, 14.757, 17.839, 9, 2],
        [10.632, 26.693, 14.758, 17.841, 14, 2],
        [27.517, 39.913, 14.758, 17.844, 11, 2],
      ],
      791,
    );
    B(0, -0.151, 18.732, 40.231, 0.174, 19.154, patina);
    foldedRoof([0, 0, 19.142], [40.211, 0, 19.142], [40.211, 4.392, 22.033], [4.083, 4.392, 22.033], 54);
    const left = new V(40.211, 0, 19.14),
      right = new V(40.211, 4.392, 19.14),
      tip = new V(40.211, 4.392, 22.028);
    quad(left, right, tip, tip, zinc);
    rod(new V(0, 0, 19.124), new V(4.1, 4.396, 22.04), 0.083, patina, 6);
  });
  // The two parts of the north roof meet the square stair and service
  // tower. Its pale cap is about 2.4 m above the ridge of the zinc roof.
  const x = 502.49,
    h = 24.392;
  B(x, 382.575, 14.099, 509.224, 388.676, h - 1.34, red);
  B(x - 0.031, 382.551, 19.283, 509.241, 388.677, 19.578, buff);
  B(x - 0.026, 382.536, h - 1.398, 509.254, 388.705, h - 0.024, buff);
  B(x - 0.121, 382.437, h - 0.053, 509.333, 388.801, h + 0.047, lead);
  B(x + 0.364, 382.93, h + 0.036, 508.979, 388.393, h + 0.076, gravel);
  B(503.244, 383.701, h + 0.079, 507.328, 386.175, h + 0.428, patina);
  for (const z of [16.688, 17.512, 20.451]) {
    for (let i = 0; i < 3; i++) {
      const a = x + 0.971 + i * 1.941;
      B(a, 382.471, z, a + 0.393, 382.588, z + 0.336, iron);
      B(a, 382.391, z + 0.294, a + 0.441, 382.579, z + 0.377, zinc);
    }
  }
  for (const [a, b, n] of [
    [486.865, 502.47, 15],
    [509.223, 512.132, 3],
  ]) {
    south(a, 382.548, () => {
      const w = b - a;
      cladding(0, w, 14.207, 19.832, red, [[0.252, w - 0.273, 15.228, 17.322, n, 1]], 831);
      cladding(0, w, 19.772, 21.097, zinc, [[0.086, w - 0.141, 19.848, 20.704, n]], 841);
      B(0, -0.102, 18.148, w, 0.101, 18.453, buff);
      foldedRoof([0, 0, 21.089], [w, 0, 21.089], [w, 4.257, 22.073], [0, 4.257, 22.073], n * 2);
    });
  }
  B(484.534, 386.751, 21.768, 520.845, 390.373, 22.059, gravel);
  B(485.662, 382.381, 21.927, 487.077, 386.96, 22.051, zinc);
  B(486.877, 382.469, 21.059, 487.036, 386.992, 22.018, zinc);
  B(512.073, 382.411, 20.317, 518.441, 386.934, 22.092, zinc);
  B(484.502, 390.371, 19.221, 484.737, 394.476, 20.869, zinc);
  // Seal the stepped interior and the rear of the visible window bays.
  B(489.953, 340.523, -0.141, 511.756, 355.282, 13.317, stone);
  B(489.876, 355.275, -0.139, 511.827, 389.44, 8.791, wall);
  B(507.124, 355.282, 8.627, 512.038, 389.36, 13.883, wall);
  B(489.859, 377.461, 8.669, 511.978, 389.39, 13.889, wall);
  B(514.953, 340.392, 0.162, 521.152, 391.145, 18.926, wall);
}

export function rotmanNorth() {
  group('Rotman North / zinc and brick wings on St George');
  steelWing();
  redWing();
  lightSlot();
  readingBay();
  mainDoor();
  garage();
  group('Rotman North / lantern and folded roof over the east court');
  southRoof();
  skylight();
  eastRange();
  northRange();
  northRoof();
}
