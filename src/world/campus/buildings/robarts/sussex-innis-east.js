// St George Street. Four double bays follow three blind bays and the
// glazed corner. The letters sit in the middle blind bay, above the doors.
import { hedge } from '../circle-west-masonry.js';
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  V,
  M,
  group,
  turn,
  panel,
  line,
  opening,
  wall,
  stairs,
  inscription,
  ivory,
  silver,
  lead,
  coal,
  trim,
  concrete,
  lightbulb,
  border,
  emitter,
  glass,
  slate,
  red,
} from './sussex-detail.js';
import {
  salmon,
  bright,
  russet,
  aluminum,
  dark,
  clerestory,
  skyGlass,
  ceiling,
  pine,
  entry,
  curtain,
  study,
  foyer,
  table,
  seat,
  overhead,
  mech,
} from './sussex-innis-detail.js';

const walkway = new M(0xb99284, 0.0223),
  offWhite = new M(0xe9e5e0, 0.321);
const obsidian = new M(0x34383b, 0.32),
  backing = red(0x944535);

function brickHead(a, b, y, z) {
  // Soldier course and two projecting stretchers above each long span.
  B(a, y - 0.036, z, b, y + 0.052, z + 0.183, bright);
  B(a, y - 0.065, z + 0.194, b, y + 0.041, z + 0.246, salmon);
  B(a, y - 0.039, z + 0.26, b, y + 0.035, z + 0.299, bright);
}
function streetPier(x, depth = 1.381) {
  B(x - 0.291, -0.017, 0.024, x + 0.291, depth, 3.574, salmon);
  B(x - 0.31, -0.034, 0.082, x + 0.31, depth, 0.281, backing);
}

function offices() {
  // x is northing, local depth is measured west from the outer piers.
  for (const [i, a] of [416.34, 422.412, 428.484, 434.556].entries()) {
    const b = a + 6.072;
    for (const [j, z] of [0, 3.463, 6.793].entries()) {
      const sill = j === 0 ? 1.359 : z + 0.782;
      const head = j === 0 ? 3.273 : z + 2.871;
      const seed = 43 + i * 17 + j * 5;
      const left = a + 0.649,
        right = b - 0.649;
      // The office glazing sits in a shallow common recess, while each
      // pair gets a full-height brick pier and an individual room behind.
      const holes = [];
      for (let k = 0; k <= 1; k++) {
        const center = a + 1.754 + 2.562 * k;
        holes.push(opening(center, 2.019, sill, head, 2, { void: true }));
        const l = center - 1.0095,
          r = center + 1.0095;
        for (const u of [l, r]) B(u - 0.027, 0.097, sill, u + 0.027, 0.271, head, russet);
        B(l - 0.022, 0.018, sill - 0.072, r + 0.022, 0.287, sill, aluminum);
        B(l, 0.081, head, r, 0.266, head + 0.043, russet);
        curtain(l, r, 0.219, sill, head, 2, aluminum, j ? clerestory : skyGlass, [], 0.056);
        study(l - 0.076, r + 0.077, 0.276, sill - 0.821, head + 0.231, 2.849, seed + k);
      }
      const low = j ? z : -0.123;
      wall(a, b, 0.076, low, j === 2 ? 10.277 : z + (j ? 3.33 : 3.463), i % 2 ? salmon : bright, holes);
      brickHead(left - 0.202, right + 0.202, 0, head + 0.042);
    }
    B(a - 0.268, -0.043, 0.078, a + 0.256, 0.101, 10.328, salmon);
    B(a + 0.091, -0.057, 3.751, b - 0.19, 0.089, 3.815, bright);
    B(a + 0.093, -0.053, 7.103, b - 0.188, 0.089, 7.157, bright);
    B(a + 0.028, -0.021, 0.078, b - 0.02, 0.129, 0.873, russet);
  }
  // Blank end, with a recessed door under the last bay.
  B(440.348, -0.026, 3.399, 445.008, 0.193, 10.297, salmon);
  B(440.369, -0.051, 0.031, 440.943, 1.582, 3.471, salmon);
  streetPier(444.709, 1.617);
  B(440.723, 0.073, 3.319, 444.523, 1.689, 3.419, ceiling);
  B(440.941, 1.52, 0.047, 444.48, 1.681, 3.374, russet);
  B(441.001, 1.211, 0.073, 444.459, 1.568, 0.631, walkway);
  entry(442.653, 1.409, 0.629, 3.219, 2.048, aluminum, 0.358);
  brickHead(440.929, 444.421, -0.023, 3.414);
}

function portal() {
  const faces = [404.299, 408.362, 411.916, 416.34];
  // Shadow lines are built as shallow steps in the brickwork.
  for (let i = 0; i < 3; i++) {
    const a = faces[i],
      b = faces[i + 1];
    B(a, 0.073, 3.431, b, 0.309, 10.336, salmon);
    B(a + 0.262, 0.033, 4.201, b - 0.262, 0.112, 6.386, bright);
    B(a + 0.264, 0.036, 7.498, b - 0.264, 0.113, 9.752, bright);
    B(a - 0.219, -0.024, 3.398, a + 0.28, 0.089, 10.354, salmon);
    for (const z of [3.41, 6.651]) {
      brickHead(a + 0.177, b - 0.171, -0.017, z);
      B(a + 0.162, -0.016, z + 0.332, b - 0.161, 0.081, z + 0.443, salmon);
      B(a + 0.152, -0.031, z + 0.487, b - 0.157, 0.077, z + 0.557, salmon);
    }
    streetPier(a);
  }
  B(416.014, -0.023, 0.114, 416.541, 1.443, 3.461, salmon);
  B(404.287, 0.151, 3.336, 416.365, 1.692, 3.447, ceiling);
  B(404.208, 0.11, 0.056, 416.326, 1.742, 0.182, walkway);
  B(404.266, 1.394, 0.054, 404.453, 5.178, 3.403, backing);
  B(416.239, 1.386, 0.029, 416.403, 5.282, 3.408, backing);
  foyer(404.419, 416.286, 1.452, 5.93, 0.185, 3.334, 11, backing);
  curtain(404.399, 409.029, 1.447, 0.188, 3.344, 3, aluminum, skyGlass, [2.34]);
  entry(410.144, 1.447, 0.187, 3.344, 2.23);
  curtain(411.259, 416.282, 1.447, 0.184, 3.345, 3, aluminum, skyGlass, [2.34]);
  // Second closure at the inside of the vestibule.
  curtain(406.391, 413.843, 3.543, 0.186, 3.261, 5, lead, glass, [2.309]);
  B(407.187, 1.708, 0.184, 413.064, 3.33, 0.199, dark);
  B(404.924, 3.324, 0.201, 406.326, 4.588, 1.192, pine);
  B(404.862, 3.271, 1.162, 406.404, 4.651, 1.248, ivory);
  seat(405.588, 5.034, 0.185, 1);
  for (const x of [405.88, 410.154, 414.63]) {
    line(x, 0.618, 3.307, x, 0.618, 3.338, 0.141, lightbulb, 9);
    emitter(new V(x, 0.651, 3.137), 3.864, 3.599, 0xffdda0);
  }
  // Individually raised white letters directly on the brick panel.
  for (const [word, w, z] of [
    ['INNIS', 1.575, 5.399],
    ['COLLEGE', 2.21, 4.902],
  ]) {
    inscription(word, 409.019, 0.011, z, w, 0.342, lead);
    inscription(word, 409.032, -0.016, z + 0.018, w, 0.342, offWhite);
  }
}

function corner() {
  // Shared corner studios. Leave both elevations open to the same desks,
  // blinds and ceiling instead of boxing in the return behind each pane.
  for (const [i, h] of [3.438, 6.761].entries()) {
    const low = h + 0.482,
      top = h + 3.102;
    B(435.423, 399.81, h - 0.162, 440.766, 404.447, low, salmon);
    B(435.491, 399.81, top, 440.767, 404.448, top + 0.259, salmon);
    B(440.148, 399.804, h - 0.016, 440.759, 400.383, top + 0.221, salmon);
    B(435.348, 399.823, h - 0.019, 435.909, 400.262, top + 0.266, salmon);
    B(440.351, 403.904, h - 0.031, 440.766, 404.489, top + 0.278, salmon);
    curtain(435.887, 440.149, 399.945, low, top, 4, aluminum, clerestory);
    turn(440.748, 0, 1, () => curtain(400.37, 403.941, 0.156, low, top, 3, aluminum, clerestory));
    B(435.312, 399.79, low - 0.068, 440.351, 400.018, low + 0.027, aluminum);
    B(440.582, 400.164, low - 0.063, 440.787, 403.976, low + 0.025, aluminum);
    B(435.373, 400.02, h - 0.118, 435.48, 404.292, top + 0.142, russet);
    B(435.484, 404.168, h, 440.428, 404.328, top + 0.161, ceiling);
    for (const [u, v] of [
      [436.543, 402.476],
      [438.458, 401.243],
    ]) {
      table(u, v, low);
      seat(u + 0.121, v + 0.791, low, 1);
      overhead(u, v, top - 0.302, 1.41);
    }
    const side = i ? 438.072 : 436.01,
      end = i ? 440.091 : 436.927;
    panel(side, end, 400.091, i ? 8.861 : 5.952, top, ceiling);
    B(side, 400.056, i ? 8.816 : 5.906, end, 400.151, i ? 8.864 : 5.958, silver);
  }
  B(440.127, 399.81, 0.041, 440.771, 400.427, 3.511, salmon);
  B(435.302, 399.81, 0.012, 435.911, 401.383, 3.526, salmon);
  B(435.745, 399.937, 3.312, 440.636, 404.378, 3.451, ceiling);
  foyer(433.036, 439.448, 401.352, 404.224, 0.178, 3.223, 7, russet);
  curtain(431.382, 439.271, 401.316, 0.189, 3.288, 6, aluminum, skyGlass, [0.721, 2.278]);
  turn(440.748, 0, 1, () => curtain(401.314, 404.372, 1.477, 0.181, 3.334, 3, aluminum, skyGlass, [0.714, 2.231]));
  B(434.419, 403.179, 0.209, 437.801, 403.859, 1.041, pine);
  B(434.337, 403.101, 1.046, 437.909, 403.901, 1.134, concrete);
  for (const x of [434.05, 435.682, 437.521, 438.524]) seat(x, 402.266, 0.178, -1, lead);
  line(438.863, 400.487, 3.299, 438.863, 400.535, 3.341, 0.113, lightbulb, 10);
  // Western return of the south face to the narrow glazed stair hall.
  B(430.892, 399.807, 3.444, 435.729, 400.101, 10.217, salmon);
  B(430.892, 399.8, 0.031, 431.412, 401.46, 3.547, salmon);
  B(430.949, 399.886, 3.291, 435.72, 401.478, 3.478, ceiling);
  brickHead(431.36, 435.408, 399.78, 3.464);
  brickHead(435.786, 440.327, 399.783, 3.465);
  B(430.891, 399.844, 3.278, 432.35, 424.81, 3.433, ceiling);
  B(430.897, 399.859, 3.433, 431.127, 424.783, 10.323, russet);
  B(430.895, 401.45, 0.126, 432.38, 424.799, 3.273, russet);
  B(430.861, 399.816, 10.199, 432.622, 424.753, 10.356, lead);
}

function greenReturn() {
  // The narrower, lower service return abuts the north end. The upper
  // office panes look back into the Green above a single-storey bar.
  turn(429.081, 441.824, 3, () => {
    const holes = [];
    for (let i = 0; i < 3; i++) {
      const x = 2.052 + i * 4.423;
      holes.push(
        opening(x, 2.654, 5.567, 6.797, 2, { frame: aluminum, split: false, bar: 0.041, room: 2.013 }),
        opening(x, 2.648, 7.847, 9.817, 2, { frame: aluminum, split: false, bar: 0.046, room: 2.071 }),
      );
    }
    wall(0, 17.077, 0, -0.147, 10.267, russet, holes);
    for (const x of [0.105, 4.25, 8.662, 13.074]) B(x - 0.133, -0.097, 4.918, x + 0.144, 0.047, 10.281, salmon);
    B(0.067, -0.103, 7.108, 13.197, 0.077, 7.225, bright);
  });
  turn(440.767, 445.009, 2, () => {
    wall(0, 8.105, 0.044, -0.089, 10.287, salmon, [
      opening(2.141, 1.321, 0.203, 2.577, 1, { door: true, frame: dark, depth: 0.406, inlay: lead }),
    ]);
    B(1.126, -0.632, 2.659, 3.17, 0.109, 2.777, aluminum);
  });
  B(432.659, 441.803, 0.042, 432.808, 445.007, 10.265, salmon);
  B(429.113, 441.857, 0, 432.719, 444.893, 5.008, russet);
  B(429.022, 441.793, 4.926, 432.798, 444.981, 5.104, lead);
  B(429.083, 441.761, 5.008, 432.784, 441.834, 10.272, bright);
  B(429.062, 424.73, 10.218, 432.444, 441.859, 10.367, lead);
  B(429.037, 424.734, 10.36, 429.173, 441.9, 10.694, dark);
  B(432.242, 424.774, 3.501, 433.04, 424.866, 10.32, russet);
}

function plantRoom() {
  B(432.344, 399.791, 10.181, 440.756, 445.034, 10.321, slate);
  for (const x of [432.341, 440.623]) {
    B(x, 399.789, 10.286, x + 0.161, 445.037, 10.947, obsidian);
    B(x - 0.019, 399.731, 10.914, x + 0.184, 445.061, 10.977, lead);
  }
  for (const y of [399.813, 444.854]) B(432.299, y, 10.211, 440.804, y + 0.177, 10.924, dark);
  // Low sheet-metal housing, ducts and capped flues above the corner.
  mech(433.587, 439.226, 400.833, 406.514, 10.292, 12.133, new M(0xb1b7b8, 0.286));
  for (const x of [434.928, 437.473, 438.768]) {
    line(x, 402.427, 12.149, x, 402.427, 12.929, 0.142, lead, 10);
    line(x, 402.427, 12.779, x, 402.427, 12.927, 0.214, aluminum, 10, 0.257);
  }
  mech(434.619, 438.746, 422.587, 430.308, 10.313, 12.365);
  for (const x of [435.431, 436.627, 437.767]) {
    line(x, 422.592, 11.837, x, 414.821, 11.837, 0.31, aluminum, 10);
    line(x, 414.821, 11.838, x, 414.096, 10.943, 0.311, aluminum, 10);
    line(x, 414.101, 10.937, x, 408.741, 10.938, 0.306, aluminum, 10);
    line(x, 408.743, 10.938, x, 408.743, 10.33, 0.304, aluminum, 10);
    for (const y of [409.161, 411.07, 413.17, 415.72, 417.96, 420.43]) {
      const z = y < 414 ? 10.938 : 11.83;
      line(x, y - 0.042, z, x, y + 0.047, z, 0.328, silver, 10);
      B(x - 0.053, y - 0.051, 10.333, x + 0.057, y + 0.056, z - 0.251, lead);
    }
  }
  B(434.297, 433.218, 10.31, 438.194, 437.369, 11.288, aluminum);
  for (let i = 0; i < 9; i++) {
    const y = 433.37 + i * 0.438;
    B(434.48, y, 11.286, 438.019, y + 0.193, 11.339, dark);
  }
  for (let i = 0; i < 13; i++) {
    const y = 405.831 + i * 3.171;
    line(439.843, y, 10.292, 439.843, y, 11.422, 0.027, silver);
  }
  for (const z of [11.139, 11.444]) line(439.843, 405.827, z, 439.843, 443.887, z, 0.025, silver);
}

// Flat approach for the principal entrance followed by the northbound
// three-riser flight, raised pink paving and hedge behind the stone edge.
function eastWalk() {
  B(431.034, 396.837, 0.068, 444.272, 401.47, 0.179, walkway);
  B(439.354, 401.472, 0.067, 445.897, 412.051, 0.178, walkway);
  B(444.295, 396.879, 0.092, 446.759, 401.468, 0.178, concrete);
  B(444.149, 411.979, 0.053, 446.754, 444.872, 0.171, concrete);
  B(440.464, 444.851, 0.053, 446.751, 447.175, 0.18, concrete);
  stairs('stGeorge', null, walkway, 0);
  stairs('north', null, walkway, 0);
  for (const [a, b] of [
    [412.104, 413.19],
    [442.897, 443.981],
  ]) {
    const z = a < 420 ? 0.278 : 0.621,
      h = a < 420 ? 0.621 : 0.278;
    for (const [y, t] of [
      [a, z],
      [b, h],
    ])
      line(443.728, y, t, 443.728, y, t + 0.914, 0.024, coal);
    line(443.728, a - 0.322, z + 0.861, 443.728, b + 0.318, h + 0.896, 0.032, coal);
  }
  for (const [a, b] of [
    [413.634, 423.73],
    [425.026, 437.41],
    [438.713, 441.792],
  ]) {
    B(444.13, a, 0.112, 445.261, b, 0.736, trim);
    B(444.064, a - 0.038, 0.682, 445.352, b + 0.04, 0.795, concrete);
    B(444.253, a + 0.14, 0.794, 445.176, b - 0.132, 0.818, lead);
    block(444.064, a - 0.033, 445.301, b + 0.037);
    turn(444.144, a, 1, () => hedge(0.238, b - a - 0.238, -0.554, Math.round(a * 173), 0.687, 0.817));
  }
  border(445.312, 414.026, 1.317, 28.079, 412, 1.271);
}

export function sussexInnisEast() {
  group('Innis College / St George entrance, paired study windows and roof plant');
  turn(440.748, 0, 1, () => {
    portal();
    offices();
  });
  corner();
  greenReturn();
  plantRoom();
  eastWalk();
}
