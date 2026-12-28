// The 2024 Toronto orthophoto shows three raised hexagons, an inset
// triangular perimeter strip and paired plant on the SW and NW edges.
// Roof-image displacement is corrected against the six stair cores.
// Membrane laps, guards and pipe diameters are inferred.
import { edges, lid, wall, B, v, M, rod, quad, warm, stone, zinc, black, deck, sill, pebbles } from './cast.js';
import { sheetHead, middleRoof } from './stack-heads.js';
import { pole } from '../../core/geometry.js';

const curb = new M(0xbab7ad, 0.38);
const cap = new M(0x7c817d, 0.36);
const felt = new M(0x615f5d, 0.0213);
const seam = new M(0x56514d, 0.18);
const intake = new M(0x4c5352, 0.36);

function stripe(a, b, h, radius, mat) {
  const w = wall(a, b);
  w.ledge(0, w.width, h - 0.006, h + 0.02, -radius, radius, mat);
}

function rim(ring, h, rise) {
  edges(ring, (w) => {
    w.ledge(-0.066, w.width + 0.066, h - 0.074, h + rise, -0.248, 0.066, stone);
    w.ledge(-0.103, w.width + 0.095, h + rise - 0.036, h + rise + 0.053, -0.287, 0.098, curb);
    // A raised cove below the metal counterflashing.
    quad(
      w.at(0, h + 0.012, -0.545),
      w.at(w.width, h + 0.012, -0.545),
      w.at(w.width, h + 0.182, -0.245),
      w.at(0, h + 0.182, -0.245),
      felt,
    );
    for (let x = 1.94; x < w.width - 0.15; x += 2.03)
      w.ledge(x, x + 0.027, h + rise + 0.05, h + rise + 0.066, -0.283, 0.095, cap);
  });
}

// Clip the membrane courses to the actual roof polygon, including its
// re-entrant angles. Discard portions below the raised drum.
function laps(ring, h, dx, dy, spacing = 1.14, omit = [], colour = seam) {
  const basis = ([x, y]) => [x * dx + y * dy, y * dx - x * dy];
  const outline = ring.map(basis);
  const levels = outline.map((p) => p[1]);
  for (let r = Math.min(...levels) + 0.63; r < Math.max(...levels); r += spacing) {
    const cut = [];
    for (const loop of [outline, ...omit.map((p) => p.map(basis))]) {
      loop.forEach(([a, b], i) => {
        const [c, d] = loop[(i + 1) % loop.length];
        if (b < r !== d < r) cut.push(a + ((r - b) * (c - a)) / (d - b));
      });
    }
    cut.sort((a, b) => a - b);
    const xy = (t, u) => v(t * dx - u * dy, t * dy + u * dx, h + 0.009);
    for (let i = 0; i < cut.length - 1; i += 2) {
      const x = cut[i] + 0.056,
        y = cut[i + 1] - 0.056;
      if (y > x) quad(xy(x, r), xy(y, r), xy(y, r + 0.026), xy(x, r + 0.026), colour);
    }
  }
}

function fan(f, x, depth, h, radius) {
  const pos = f.at(x, h, depth);
  const p = (a, r, z) => v(pos.x + Math.cos(a) * r, pos.y + Math.sin(a) * r, h + z);
  pole(pos.x, pos.y, h - 0.002, h + 0.04, radius, black, 16);
  for (let j = 0; j < 16; j++) {
    const a = (j * Math.PI) / 8,
      b = a + Math.PI / 8;
    quad(p(a, radius, 0.007), p(b, radius, 0.007), p(b, radius, 0.217), p(a, radius, 0.217), cap);
    rod(p(a, radius, 0.213), p(b, radius, 0.213), 0.022, curb, 4);
    if (j % 2 === 0) {
      quad(
        p(a, radius * 0.11, 0.09),
        p(a + 0.11, radius * 0.92, 0.065),
        p(b + 0.17, radius * 0.89, 0.129),
        p(b, radius * 0.21, 0.14),
        zinc,
      );
      rod(p(a, 0.07, 0.205), p(a, radius, 0.205), 0.014, black, 4);
    }
  }
  pole(pos.x, pos.y, h + 0.059, h + 0.244, radius * 0.19, curb, 8);
}

function coolers(a, b, h, count) {
  const f = wall(a, b),
    length = f.width;
  f.ledge(0, length, h, h + 0.237, -0.7, 0.7, black);
  f.ledge(-0.07, length + 0.07, h + 0.221, h + 1.193, -0.81, 0.81, zinc);
  const back = wall(b, a);
  for (const face of [f, back]) {
    face.panel(0, length, h + 0.293, h + 1.092, 0.818, intake);
    for (let k = 0; k < 7; k++) {
      const z = h + 0.33 + 0.108 * k;
      face.ledge(0, length, z, z + 0.026, 0.813, 0.878, cap);
    }
    for (let j = 0; j <= count; j++) {
      const x = (length * j) / count;
      face.ledge(x - 0.047, x + 0.047, h + 0.241, h + 1.22, 0.808, 0.897, curb);
    }
  }
  for (let i = 0; i < count; i++)
    fan(f, (length * (i + 0.5)) / count, 0, h + 1.19, Math.min((length / count) * 0.416, 0.635));
}

function hatch(x, y, z) {
  B(x - 0.9, y - 0.71, z, x + 0.9, y + 0.71, z + 0.133, felt);
  B(x - 0.8, y - 0.617, z + 0.127, x + 0.8, y + 0.621, z + 0.36, cap);
  B(x - 0.87, y - 0.659, z + 0.344, x + 0.86, y + 0.668, z + 0.421, curb);
  for (const a of [-0.56, 0.56]) B(x + a - 0.06, y + 0.588, z + 0.35, x + a + 0.06, y + 0.696, z + 0.452, black);
}

export function stackRoof(outline, core, caps, h) {
  rim(outline, h, 0.31);
  const joint = new M(0x796f69, 0.0213);
  laps(outline, h, 1, 0, 1.24, [core], joint);
  const way = [
    [362.3, 255.66],
    [362.3, 334.12],
    [430.15, 294.89],
  ];
  way.forEach((p, i) => serviceRun(p, way[(i + 1) % 3], h, 0.718));
  for (const [a, b] of [
    [
      [364.52, 274.05],
      [364.52, 315.39],
    ],
    [
      [387.29, 266.74],
      [411.17, 280.57],
    ],
    [
      [387.28, 323.34],
      [410.83, 309.74],
    ],
  ])
    pipeRun(a, b, h);
  for (const [x, y] of [
    [365.09, 260.35],
    [365.17, 329.513],
    [423.63, 294.86],
    [360.47, 292.02],
  ])
    rainHead(x, y, h);
  for (const [a, b] of [
    [
      [362.3, 280.66],
      [369.72, 280.66],
    ],
    [
      [362.3, 309.12],
      [369.7, 309.12],
    ],
    [
      [387, 269.82],
      [383.61, 275.82],
    ],
    [
      [387, 319.82],
      [383.61, 313.94],
    ],
    [
      [412.11, 284.42],
      [409.26, 289.31],
    ],
    [
      [412.11, 305.32],
      [409.26, 300.43],
    ],
  ])
    stripe(a, b, h, 0.177, curb);
  for (const [k, [top, p]] of caps.entries()) {
    edges(p, (f) => {
      f.ledge(0, f.width, top - 0.104, top + 0.022, -0.12, 0.137, sill);
      f.ledge(0, f.width, top - 0.183, top - 0.112, -0.021, 0.023, pebbles);
    });
    rim(p, top, 0.207);
    sheetHead(p, top, k);
  }
  // The stepped perimeter leaves a Y between the pale heads.
  laps(
    core,
    65.35,
    0,
    1,
    1.045,
    caps.map(([, p]) => p),
    joint,
  );
  middleRoof(65.35);
  for (const [x, y, sign] of [
    [361.96, 259.96, 1],
    [361.96, 329.84, -1],
    [434.36, 292.66, 1],
  ]) {
    coolers([x - 0.62, y], [x - 0.62, y + sign * 3.02], h, 2);
    hatch(x + 1.71, y + sign * 1.26, h);
  }
  // The large four-fan intake lies alongside the north-west penthouse.
  for (let k = 0; k < 3; k++) {
    const a = 385.16 + k * 1.839,
      b = 319.42 - k * 1.062;
    coolers([a, b], [a + 1.64, b + 2.84], h, 2);
  }
  coolers([382.57, 322.76], [378.18, 325.28], h, 4);
  for (const [x, y] of [
    [400.9, 273.94],
    [408.67, 278.39],
  ]) {
    const box = wall([x, y], [x + 2.58, y + 1.49]);
    box.ledge(0, box.width, h, h + 1.36, -1.26, 0.98, cap);
    box.ledge(-0.06, box.width + 0.06, h + 1.31, h + 1.47, -1.31, 1.04, warm);
    for (let k = 0; k < 7; k++)
      box.ledge(0.16, box.width - 0.16, h + 0.17 + k * 0.143, h + 0.23 + k * 0.143, 0.976, 1.012, intake);
  }
}

export function fisherRoof(outline, head) {
  rim(outline, 24.18, 0.352);
  laps(outline, 24.18, 0.8660254, 0.5, 1.035);
  for (const [a, b] of [
    [
      [404.4, 244.91],
      [416.64, 236.92],
    ],
    [
      [416.64, 236.92],
      [418.7, 229.34],
    ],
    [
      [416.64, 236.92],
      [430.22, 257.79],
    ],
  ]) {
    stripe(a, b, 24.18, 0.242, felt);
    const w = wall(a, b);
    for (let k = 0.06; k < w.width - 0.25; k += 0.758)
      w.ledge(k, Math.min(w.width, k + 0.711), 24.197, 24.251, -0.226, 0.229, cap);
  }
  hatch(412.9, 239.33, 24.18);
  for (const [x, y] of [
    [403.16, 232.5],
    [409.12, 241.72],
    [432.46, 244.08],
    [427.43, 253.3],
  ])
    rainHead(x, y, 24.18);
  pipeRun([411.66, 232.15], [421.36, 237.78], 24.18);
  serviceRun([417.47, 237.63], [423.59, 237.12], 24.18, 0.609);
  // Access irons on the back of the shaft run from the gallery roof to
  // the first change of section, below the two cheeks of the exhaust.
  const w = wall([420.1, 234.16], [423.32, 237.24]);
  for (const x of [1.004, 1.536]) {
    rod(w.at(x, 24.21, 0.277), w.at(x, 27.032, 0.801), 0.034, zinc, 7);
    for (const z of [24.622, 25.104, 26.535]) {
      const d = 0.277 + (z - 24.21) * 0.186;
      rod(w.at(x, z, d), w.at(x, z, -0.024), 0.021, black, 5);
    }
  }
  for (let i = 0; i < 9; i++) {
    const z = 24.514 + i * 0.277,
      d = 0.277 + (z - 24.21) * 0.186;
    rod(w.at(1.004, z, d), w.at(1.536, z, d), 0.022, curb, 6);
  }
  rim(head, 35.3, 0.154);
  lid(head, 35.309, deck);
  for (let i = 0; i < 2; i++) {
    const x = 422.15 + 2.073 * i;
    B(x - 0.88, 231.23, 35.31, x + 0.88, 234.33, 35.42, intake);
    for (let j = 0; j < 16; j++) B(x - 0.88, 231.24 + j * 0.19, 35.411, x + 0.88, 231.31 + j * 0.19, 35.491, zinc);
  }
}

// Fabricated flashings and narrow walk boards align to the roof edge, so
// they also follow the 30-degree bearing of the two library wings.
export function serviceRun(a, b, z, width = 0.87) {
  const f = wall(a, b);
  const n = Math.max(1, Math.round(f.width / 0.661));
  const w = width / 2;
  f.ledge(0, f.width, z + 0.006, z + 0.029, -w, w, seam);
  for (let j = 0; j < n; j++) {
    const x = (j * f.width) / n,
      end = ((j + 1) * f.width) / n;
    f.ledge(x + 0.012, end - 0.012, z + 0.027, z + 0.068, -w + 0.035, w - 0.035, j % 5 === 1 ? zinc : curb);
    if (width > 1.24) f.ledge(x + 0.012, end - 0.012, z + 0.068, z + 0.072, -0.009, 0.009, seam);
  }
}

export function pipeRun(a, b, h, offset = 0) {
  const f = wall(a, b);
  const n = Math.ceil(f.width / 2.17);
  for (let i = 0; i <= n; i++) {
    const x = (f.width * i) / n;
    f.ledge(x - 0.079, x + 0.079, h, h + 0.132, offset - 0.441, offset + 0.441, cap);
    f.ledge(x - 0.051, x + 0.051, h + 0.127, h + 0.183, offset - 0.409, offset + 0.409, black);
  }
  for (const d of [offset - 0.177, offset + 0.177]) {
    const at = (x) => f.at(x, h + 0.278, d);
    rod(at(0), at(f.width), 0.102, zinc, 8);
    for (let i = 0; i <= n; i++) {
      const x = (f.width * i) / n;
      rod(at(x - 0.039), at(x + 0.039), 0.122, curb, 8);
    }
    for (const x of [0, f.width]) {
      rod(at(x), f.at(x, h + 0.014, d), 0.101, zinc, 8);
      rod(f.at(x, h - 0.039, d), f.at(x, h + 0.109, d), 0.151, seam, 8);
    }
  }
}

export function rainHead(x, y, z, w = 1.76) {
  // Raised membrane patch with a radial strainer over the roof drain.
  B(x - w / 2, y - w / 2, z + 0.002, x + w / 2, y + w / 2, z + 0.029, cap);
  B(x - w * 0.43, y - w * 0.43, z + 0.028, x + w * 0.43, y + w * 0.43, z + 0.043, zinc);
  pole(x, y, z + 0.039, z + 0.077, 0.139, black, 12);
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4;
    rod(v(x + 0.127 * Math.cos(a), y + 0.127 * Math.sin(a), z + 0.076), v(x, y, z + 0.222), 0.014, curb, 4);
  }
}

export function bissellPlant(outline, pent) {
  const h = 26.78;
  rim(outline, h, 0.264);
  laps(outline, h, 0.5, 0.8660254, 1.17, [pent]);
  rim(pent, 30.41, 0.132);
  laps(pent, 30.41, 0.8660254, -0.5);
  // In the City ortho this is a quiet folded membrane, crossed by a
  // single pale joint between the hexagonal plant room and Sussex.
  const seamRun = wall([418.77, 347.497], [429.467, 366.047]);
  seamRun.ledge(0, seamRun.width, h + 0.004, h + 0.038, -0.101, 0.101, curb);
  for (const d of [-0.121, 0.121])
    seamRun.ledge(0, seamRun.width, h + 0.011, h + 0.056, d - 0.023, d + 0.023, zinc);
  for (let i = 0; i < 15; i++) {
    const x = 0.41 + i * 1.431;
    seamRun.ledge(x, x + 0.034, h + 0.038, h + 0.06, -0.142, 0.142, seam);
  }
  for (const [x, y] of [
    [404.63, 356.71],
    [412.47, 354.88],
    [417.33, 364.529],
    [426.189, 355.94],
    [436.46, 343.01],
    [430.78, 356.71],
    [434.925, 352.74],
  ])
    rainHead(x, y, h, 0.684);
  for (const [x, y] of [
    [411.66, 345.23],
    [418.17, 342.44],
  ])
    rainHead(x, y, 30.41, 0.594);
  // Two white spun caps to either side of the continuous raised joint
  // in the foreground of ERA 18. Keep the slot drain off that joint.
  for (const d of [-5.19, 5.19]) {
    const { x, y } = seamRun.at(4.376, h, d);
    pole(x, y, h, h + 0.043, 0.253, felt, 12);
    pole(x, y, h + 0.033, h + 0.396, 0.137, curb, 12);
    pole(x, y, h + 0.304, h + 0.327, 0.149, zinc, 12);
    pole(x, y, h + 0.391, h + 0.453, 0.139, black, 12);
    rod(v(x, y, h + 0.436), v(x, y, h + 0.573), 0.207, new M(0xdfdfdc, 0.472), 12, 0.011);
  }
  // Capped roof nipples on low flashed boots rather than a freestanding
  // bank of chillers. The mechanical grilles are in the penthouse walls.
  for (const [x, y] of [
    [411.391, 359.332],
    [426.63, 349.645],
    [432.79, 358.372],
  ]) {
    pole(x, y, h, h + 0.098, 0.238, felt, 9);
    pole(x, y, h + 0.092, h + 0.239, 0.122, zinc, 9);
    pole(x, y, h + 0.237, h + 0.281, 0.159, black, 9);
    pole(x, y, h + 0.281, h + 0.312, 0.214, curb, 9);
  }
}

export { rim, laps, coolers, hatch, fan };
