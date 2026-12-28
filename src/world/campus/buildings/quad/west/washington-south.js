// Washington Ave south, looking west in UFH-Fall2021_51. The turned
// orientation means +X points toward Spadina, +Y toward Sussex. The paired
// roofs are not interchangeable. At 3/5 a narrow transverse gable joins
// the kitchen. At 7/9 a skylight and cut-back decks occupy that space.
import { B, V, M, X, Y, Z, face, quad, turn, line, group, red, concrete } from '../../robarts/sussex-detail.js';
import { zinc, iron, sill, guard, downlight, flue, intake, sign } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, meter, drip, hip, sheet, gableRoof, vent, pale, tar, ashlar, oak, directions } from './fabric.js';
import { white, cream, umber, shade, slate, slateB, grey, lintel, sage, rain, redBed, brickSide, stone, hung,
  bedroom, utility, rearDoor, serviceWall, streetWall, bow, bayLights, valleyRoof, flankGable, frontDoor,
  numbered, verandaPier, boards, pediment, gardenPaths } from './washington-parts.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const russet = red(0x954a3b), faded = red(0x9d5140), plum = red(0x874231), apricot = red(0xa55942);
const charcoal = new M(0x243032, 0.0218), putty = new M(0xbbb6a3, 0.0218);
const lead = new M(0x727679, 0.323), gravel = new M(0x99928a, 0.0214), board = new M(0x88755e, 0.0218);
const buff = new M(0xd2ad89, 0.0212);
const earth = new M(0x71615a, 0.0216);

function porticoFive(f) {
  boards(f, 0.671, 10.664, white, putty);
  const low = f.top, h = 3.337;
  for (const x of [0.864, 3.611, 7.715, 10.478]) verandaPier(x, -2.348, low, h, white);
  for (const [x, no] of [[3.611, '3'], [7.715, '5']]) {
    B(x - 0.092, -2.497, 2.412, x + 0.092, -2.461, 2.638, white);
    sign(no, x, -2.506, 2.451, 0.109, 0.148, iron);
  }
  B(0.683, -2.478, h, 10.653, -2.227, h + 0.304, cream);
  for (const x of [0.86, 3.609, 7.713, 10.483]) B(x - 0.087, -2.284, h + 0.016, x + 0.087, -0.123, h + 0.229, cream);
  drip(0.647, 10.702, -2.479, h + 0.038, 0.047, 0.063, putty);
  // Hipped porch terminating against the full-width passage. The little
  // timbered pediment sits over no. 5 instead of the party line.
  hip(0.303, 11.065, -2.797, 0.077, 3.724, 4.493, 1.463, 9.902, -0.446, -0.389,
    slate, zinc, white, 0.161);
  pediment(6.65, -2.766, 3.716, 3.593, 0.947, 2.593, cream, sage, slate);
  for (const x of [4.653, 6.655]) downlight(x, -1.279, 3.577, 2.94, 3.55);
  // The white downpipes turn twice, from the valley outlet into the
  // short run across the veranda slate. Their ends empty into the gutter.
  for (const [x,k] of [[3.865,-1], [7.413,1]]) {
    pipe(x, 0, 4.571, 7.343, white, 0.053);
    line(x, -0.079, 7.341, x, -0.312, 7.501, 0.056, white, 7);
    line(x, -0.241, 4.571, x, -0.464, 4.542, 0.053, white, 7);
    line(x, -0.464, 4.542, x + 1.441 * k, -2.742, 3.793, 0.053, white, 7);
    line(x + 1.441 * k, -2.742, 3.793, x + 1.441 * k, -2.777, 3.698, 0.054, white, 7);
  }
  B(0.318, -2.876, 3.658, 4.796, -2.739, 3.777, rain);
  B(8.518, -2.876, 3.658, 11.061, -2.739, 3.777, rain);
  turn(0.486, -0.22, 3, () => pipe(0.945, 0, 0.279, 3.672, white));
  line(0.407, -1.158, 3.671, 0.317, -1.158, 3.731, 0.058, rain, 7);
}

function threeFive() {
  group('华盛顿大道三号与五号 · Washington Ave 3 and 5');
  const f = westPorches.washington35;
  turn(f.x, f.y, 2, () => {
    const h = 7.552;
    streetWall(0, 0.307, h, russet, [], 301);
    bow(1.951, 3.288, 1.564, 0.907, h, russet, bayLights(0.943, 0.716, 1.208, 3.077, 4.899, 6.901,
      ['closed', 'parted', 'parted', null, 'slat', 'slat']), 303);
    const three = frontDoor(4.668, 1.473, f.top, sage, white);
    streetWall(3.595, 5.648, h, russet, [three, hung(4.701, 0.929, 4.796, 6.927, 'parted')], 305);
    numbered(three, 3, -1, 1);
    const five = frontDoor(6.655, 1.415, f.top, sage, white);
    streetWall(5.648, 7.752, h, faded, [five, hung(6.728, 0.892, 4.764, 6.909, null)], 501);
    numbered(five, 5, 1, 2);
    bow(9.396, 3.288, 1.609, 0.912, h, faded, bayLights(0.991, 0.702, 1.191, 3.088, 4.878, 6.908,
      ['parted', 'curtain', null, null, 'parted', null]), 504);
    streetWall(11.04, 11.32, h, faded, [], 509);
    porticoFive(f);

    // First light through the alley faces no. 1. No service entrance in
    // this face; leave the opening to the east side of the kitchen.
    turn(0, 10.154, 3, () => {
      serviceWall(0, 10.154, h, brickSide, [bedroom(1.438, 0.773, 4.966, 6.959), utility(3.025, 0.697, 1.685, 2.831),
        bedroom(4.756, 0.689, 5.514, 6.786), utility(6.773, 0.809), bedroom(6.806, 0.773, 4.966, 6.959)], 320, [0.219]);
      flankGable(-0.186, 5.869, 10.363, h, 10.95, brickSide, lintel,
        hung(5.839, 0.832, 8.073, 9.81, 'reed'), 338);
      meter(7.859, 0, 1.65);
      intake(9.019, 0, 0.537, 0.62, 0.391);
    });
    turn(11.32, 0, 1, () => {
      serviceWall(0, 10.154, h, redBed, [bedroom(2.142, 0.709, 4.966, 6.959), utility(3.826, 0.784),
        hung(5.681, 0.79, 4.025, 5.989, 'reed'), utility(7.666, 1.126), bedroom(8.308, 0.727, 4.966, 6.959)], 531, [9.967]);
      flankGable(-0.209, 4.285, 10.34, h, 10.95, redBed, sill, hung(4.301, 0.847, 8.161, 9.814, 'slat'), 541);
      meter(1.307, 0, 1.551);
    });
    turn(11.32, 10.154, 2, () => {
      wall(0, 1.049, 0.059, h, redBed, [bedroom(0.493, 0.566, 4.966, 6.959)], 547);
      wall(1.049, 10.53, 6.665, h, redBed, [], 548);
      wall(10.53, 11.32, 0.073, h, redBed, [], 549);
    });
    valleyRoof(-0.171, 11.485, -0.209, 4.285, 10.34, h, 10.95, slate, [
      [1.951, 1.903, -0.934, 10.84, hung(1.951, 0.791, 8.093, 9.722, 'slat'), russet, white, true],
      [5.682, 0.906, -0.235, 10.458,
        sash(5.682, 0.774, 7.761, 1.542, 1, white, { drape: 'parted', room: 0.881 }), white, white, false, 9.553],
      [9.396, 1.929, -0.938, 10.842, hung(9.396, 0.798, 8.07, 9.707, null), faded, white, true],
    ], 551, cream);
    for (const [x, y] of [[0.574, 5.101], [10.688, 5.188]]) {
      B(x - 0.324, y - 0.393, 9.971, x + 0.312, y + 0.391, 10.917, brickSide);
      B(x - 0.381, y - 0.436, 10.878, x + 0.364, y + 0.448, 10.975, sill);
      vent(x, y, 10.969, 0.217, 0.083, lead);
    }
    // Rear wings have different roof sections and fascia heights. Eastern
    // felt roof has an upstand at the party wall. Western roof has a gable
    // joining the ridge perpendicularly. Wrap the brick to both side doors.
    turn(0.79, 17.828, 3, () => serviceWall(0, 7.674, 7.257, apricot,
      [utility(1.332, 0.89), bedroom(1.418, 0.802, 4.672, 6.551), rearDoor(3.645),
        bedroom(5.964, 0.669, 4.922, 6.447)], 353, [0.243]));
    turn(10.271, 10.154, 1, () => serviceWall(0, 7.674, 7.111, brickSide,
      [utility(1.8, 0.712), bedroom(2.412, 0.797, 4.756, 6.54), utility(4.97, 0.96),
        bedroom(6.367, 0.821, 4.89, 6.542)], 557, [7.507]));
    turn(10.271, 17.828, 2, () => {
      serviceWall(0, 4.61, 7.129, brickSide, [utility(1.189, 1.192, 1.167), rearDoor(3.451, 0.968, umber),
        bedroom(1.083, 0.913, 4.578, 6.502), bedroom(3.519, 0.915, 4.632, 6.513)], 561, [4.444]);
      serviceWall(4.61, 9.481, 7.247, faded, [rearDoor(5.611, 0.935, sage), utility(7.97, 1.404, 1.312, 2.799),
        bedroom(5.661, 0.849, 4.652, 6.521), sash(8.092, 1.371, 4.739, 1.492, 2, white, { drape: 'slat' })], 362);
      flankGable(-0.072, 2.343, 4.619, 7.121, 7.756, brickSide);
      intake(2.396, 0, 7.296, 0.521, 0.279);
    });
    sheet(0.639, 5.706, 10.106, 17.991, 7.35, gravel, 1.05);
    B(5.517, 10.075, 7.048, 5.738, 17.947, 7.714, brickSide);
    B(5.489, 10.075, 7.715, 5.743, 17.968, 7.755, lead);
    B(0.682, 10.111, 7.233, 0.773, 17.959, 7.451, lead);
    vent(1.442, 14.502, 7.345, 0.521, 0.143);
    vent(2.307, 14.107, 7.345, 0.363, 0.094);
    turn(7.927, 17.976, 2, () => gableRoof(0, 0, 9.61, 7.121, 7.775, 4.893, grey, lead, 0.226));
    vent(8.272, 14.734, 7.699, 0.316, 0.1, rain);
    B(0.715, 17.829, 0.038, 10.333, 19.286, 0.129, concrete);
    B(0.631, 10.208, 0.034, -0.55, 19.188, 0.134, pale);
  });
  gardenPaths(washingtonPaths.slice(0, 3));
}

export function washingtonSouth() {
  threeFive();
  sevenNine();
}

// The recessed entry at no. 9 has a dark centre stile, three pieces of
// amber transom glass and the splayed board pediment seen between trees.
function entryNine(f, door) {
  const amber = new M(0xbe8a3c, -1.19);
  for (const t of [-0.291, 0.291]) B(door.x + t - 0.021, 0.109, door.z - 0.351,
    door.x + t + 0.021, 0.153, door.z - 0.062, charcoal);
  for (const t of [-0.394, 0.394]) {
    const a = door.x + t;
    face(new V(a - 0.074, 0.158, door.z - 0.312), X.scale(0.148), Z.scale(0.213), amber);
  }
  boards(f, 0.753, 10.551, white, shade, false);
  const low = f.top, cap = 3.483;
  for (const x of [0.968, 3.766, 7.545, 10.346]) verandaPier(x, -2.618, low, cap, white, true);
  B(0.739, -2.757, cap, 10.554, -2.491, cap + 0.305, cream);
  for (const x of [0.831, 10.456]) B(x - 0.084, -2.623, cap, x + 0.084, -1.082, cap + 0.279, cream);
  drip(0.704, 10.593, -2.759, cap + 0.025, 0.059, 0.067, charcoal);
  hip(0.4, 10.881, -3.088, 0.119, 3.85, 4.574, 1.862, 9.435, -0.591, -0.468,
    slate, lead, charcoal, 0.175);
  pediment(6.543, -3.099, 3.869, 2.903, 0.861, 2.681, cream, charcoal, slate, 5);
  for (const x of [4.808, 6.531]) downlight(x, -1.183, 3.697, 3.47, 3.25);
  const k = new M(0x8b542e, 0.0218);
  B(0.831, -2.046, 1.127, 1.811, -1.864, 1.158, k);
  for (const x of [0.888, 1.748]) B(x - 0.034, -2.132, low, x + 0.034, -1.786, 1.13, k);
  for (const x of [4.041, 7.277]) {
    pipe(x, 0, 4.435, 7.488, white);
    line(x, -0.079, 7.488, x, -0.323, 7.629, 0.046, white, 7);
  }
  pipe(10.673, -2.562, 0.331, 3.806, rain);
  B(10.584, -2.567, 3.678, 10.711, -1.995, 3.749, iron);
}
function nineBalconies() {
  // Central party upstand turns into the partition at the work deck.
  sheet(0.778, 10.149, 9.847, 17.543, 7.368, gravel, 0.878);
  B(5.54, 9.803, 7.33, 5.723, 17.513, 8.219, redBed);
  B(5.499, 9.763, 8.204, 5.764, 17.547, 8.277, lead);
  // The lighter square just below the ridge is an inclined roof light.
  const p = new V(7.468, 6.81, 9.51);
  const u = X.scale(1.561), v = new V(0, 1.312, -0.737), w = new V(0, 0.04, 0.121);
  const q = p.add(u), r = q.add(v), s = p.add(v);
  for (const [a, b] of [[p, q], [q, r], [r, s], [s, p]]) {
    quad(a.sub(Z.scale(0.397)), b.sub(Z.scale(0.397)), b.add(w), a.add(w), zinc);
    line(a.x, a.y + w.y, a.z + w.z, b.x, b.y + w.y, b.z + w.z, 0.052, white, 4);
  }
  const mist = new M(0xd7ded7, -7);
  quad(p.add(w), q.add(w), r.add(w), s.add(w), mist);
  face(p.sub(Z.scale(0.018)), u, v, putty);
  line(p.x + 0.779, p.y + w.y, p.z + w.z, s.x + 0.779, s.y + w.y, s.z + w.z, 0.026, rain, 5);
  // The lower return over the kitchen has a small service platform.
  // Access is by three timber rungs from the lower deck next door.
  hip(5.724, 10.109, 10.173, 17.365, 7.415, 8.257, 6.612, 8.885, 12.208, 15.919, grey, lead, zinc, 0.176);
  B(6.151, 10.513, 8.224, 9.823, 12.774, 8.373, board);
  for (let y = 10.56; y < 12.749; y += 0.198)
    face(new V(6.161, y, 8.381), X.scale(3.643), Y.scale(0.012), shade);
  for (const x of [6.219, 9.756]) for (const y of [10.55, 12.654])
    B(x - 0.046, y - 0.046, 7.481, x + 0.046, y + 0.046, 9.236, board);
  turn(9.761, 10.629, 1, () => guard(0, 2.021, 0, 8.371, 0.831, zinc));
  turn(6.215, 11.738, 1, () => guard(0, 0.912, 0, 8.371, 0.831, zinc));
  B(5.619, 10.57, 8.289, 6.206, 11.692, 8.368, board);
  for (const y of [10.641, 11.624]) {
    line(4.843, y, 7.545, 5.677, y, 8.333, 0.061, shade, 4);
    line(4.843, y, 8.357, 5.677, y, 9.171, 0.032, iron, 6);
    for (const x of [5.677, 6.215]) B(x - 0.037, y - 0.042, 8.351, x + 0.037, y + 0.043, 9.193, zinc);
    line(5.676, y, 9.201, 6.216, y, 9.201, 0.033, zinc);
  }
  for (let i = 0; i < 3; ++i)
    B(4.876 + i * 0.216, 10.657, 7.706 + i * 0.208, 5.201 + i * 0.216, 11.601, 7.746 + i * 0.208, board);
  turn(9.799, 12.662, 2, () => guard(0, 3.619, 0, 8.372, 0.839, zinc));
  vent(8.627, 14.033, 8.235, 0.312, 0.086, rain);
  // The outlines on the east deck in the aerial show a narrow slatted
  // strip against the railing. Retain its horizontal supports.
  sheet(1.119, 5.348, 10.589, 17.202, 7.525, board, 0.208, umber);
  guard(1.232, 5.315, 17.125, 7.529, 1.023, umber, 0.161);
  turn(1.192, 10.741, 1, () => guard(0, 6.399, 0, 7.529, 1.013, umber, 0.171));
  turn(5.287, 11.352, 1, () => guard(0, 5.797, 0, 7.529, 1.013, umber, 0.171));
  for (const x of [1.214, 3.917]) for (const y of [14.579, 17.063])
    B(x - 0.043, y - 0.044, 7.485, x + 0.043, y + 0.043, 9.376, shade);
  for (let x = 1.21; x < 4.094; x += 0.305) B(x - 0.031, 14.51, 9.377, x + 0.031, 17.129, 9.459, board);
  for (const y of [14.578, 17.065]) B(1.15, y - 0.049, 9.273, 4.065, y + 0.048, 9.384, shade);
  // Access through the small roof dormer. The original slope is behind
  // the top of this enclosure. Preserve both white jambs on the deck.
  B(1.261, 8.819, 7.469, 1.461, 11.039, 10.061, brickSide);
  B(3.567, 8.819, 7.469, 3.769, 11.039, 10.061, brickSide);
  B(1.191, 8.591, 10.011, 3.843, 11.225, 10.169, lead);
  B(1.448, 8.876, 10.159, 3.639, 11.017, 10.203, tar);
  B(1.334, 8.821, 8.783, 3.681, 8.973, 10.077, brickSide);
  turn(3.771, 11.051, 2, () => {
    wall(0, 2.511, 7.485, 10.043, brickSide, [frontDoor(1.309, 1.016, 7.535, putty, white, false)], 791);
    downlight(1.309, -0.105, 10.009, 1.947, 1.637);
  });
}
function sevenNine() {
  group('华盛顿大道七号与九号 · Washington Ave 7 and 9');
  const f = westPorches.washington79;
  turn(f.x, f.y, 2, () => {
    const h = 7.654;
    streetWall(0, 0.326, h, plum, [], 701);
    bow(2.006, 3.36, 1.573, 1.114, h, plum, bayLights(0.962, 0.742, 1.393, 3.177, 4.952, 6.989,
      ['parted', null, 'closed', null, 'slat', null]), 702);
    const seven = frontDoor(4.812, 1.175, f.top, charcoal, white, true);
    streetWall(3.686, 5.618, h, plum, [seven, hung(4.824, 0.869, 4.973, 7.011, 'slat')], 704);
    numbered(seven, 7, -1, 1);
    const nine = frontDoor(6.513, 1.194, f.top, charcoal, cream);
    streetWall(5.618, 7.628, h, russet, [nine, hung(6.467, 0.886, 5.005, 6.988, 'parted')], 917);
    numbered(nine, 9, 1, 1);
    bow(9.267, 3.278, 1.537, 1.118, h, russet, bayLights(0.947, 0.74, 1.373, 3.203, 4.998, 6.997,
      [null, 'slat', null, 'parted', null, 'curtain']), 919, buff);
    streetWall(10.906, 11.329, h, russet, [], 926);
    entryNine(f, nine);
    turn(0, 9.836, 3, () => {
      serviceWall(0, 9.836, h, redBed, [bedroom(1.607, 0.819, 4.882, 6.894), utility(1.642, 0.924),
        utility(4.773, 0.658, 2.211, 3.728), bedroom(6.387, 0.686, 4.882, 6.894), utility(7.699, 0.846)], 720, [0.229]);
      flankGable(-0.216, 5.701, 10.082, h, 10.98, redBed, lintel, hung(5.672, 0.908, 8.077, 9.641, null), 721);
      meter(8.869, 0, 1.552);
    });
    turn(11.329, 0, 1, () => {
      serviceWall(0, 9.836, h, brickSide, [utility(2.073, 0.891, 1.399), bedroom(2.127, 0.878, 4.882, 6.894),
        hung(4.892, 0.645, 3.472, 5.431, 'reed'), utility(7.654, 0.898), bedroom(8.136, 0.773, 4.882, 6.894)], 929, [9.64]);
      flankGable(-0.246, 4.135, 10.052, h, 10.98, brickSide, lintel, hung(4.143, 0.872, 8.15, 9.802, 'curtain'), 930);
      meter(3.638, 0, 1.649);
      intake(6.813, 0, 0.469, 0.695, 0.413);
    });
    turn(11.329, 9.836, 2, () => {
      wall(0, 1.353, 0.061, h, brickSide, [utility(0.672, 0.719)], 941);
      wall(1.353, 10.416, 6.647, h, brickSide, [], 942);
      wall(10.416, 11.329, 0.071, h, brickSide, [], 943);
    });
    valleyRoof(-0.158, 11.482, -0.246, 4.135, 10.052, h, 10.98, grey, [
      [2.006, 1.968, -1.136, 10.788, hung(2.006, 0.815, 8.103, 9.554, 'slat'), plum, white, true],
      [5.715, 1.086, -0.291, 10.607, sash(5.715, 1.319, 7.848, 1.301, 2, white,
        { drape: 'parted', room: 0.973 }), cream, white, false, 9.474],
      [9.267, 1.945, -1.142, 10.732, hung(9.267, 0.782, 8.099, 9.589, 'curtain'), russet, white, true],
    ], 794, cream);
    flue(0.635, 4.682, 9.966, 10.944, redBed);
    flue(10.717, 4.852, 9.85, 10.879, plum);
    turn(0.913, 17.342, 3, () => serviceWall(0, 7.506, 7.368, brickSide, [
      utility(1.664, 0.921), bedroom(1.799, 0.913, 4.831, 6.673),
      bedroom(4.501, 0.669, 5.112, 6.651), utility(5.821, 0.843)], 753, [0.239]));
    turn(9.976, 9.836, 1, () => serviceWall(0, 7.506, 7.381, redBed, [
      bedroom(1.194, 0.742, 4.896, 6.656), utility(2.584), rearDoor(4.244, 0.899, umber),
      bedroom(4.8, 0.828, 4.747, 6.681), utility(6.493, 0.733)], 951, [7.293]));
    turn(9.976, 17.342, 2, () => {
      serviceWall(0, 4.371, 7.365, redBed, [utility(1.332, 1.316), utility(3.516, 0.68, 1.628, 2.618),
        bedroom(1.274, 0.936, 4.829, 6.61), bedroom(3.176, 0.838, 4.92, 6.652)], 959);
      serviceWall(4.371, 9.063, 7.372, brickSide, [rearDoor(5.691, 0.976, charcoal), utility(7.795, 1.346),
        bedroom(5.745, 0.837, 4.852, 6.769), bedroom(7.793, 0.897, 4.844, 6.778)], 766, [4.555]);
    });
    nineBalconies();
    B(0.912, 17.337, 0.061, 10.023, 18.666, 0.129, concrete);
  });
  gardenPaths(washingtonPaths.slice(3, 5));
}
