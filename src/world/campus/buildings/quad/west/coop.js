// Huron 395–405. Local X increases southwards, starting at the northern
// corner of each semi. The co-op floor plans show the side bows, rear
// stair returns and the gaps between the kitchens. The aerial resolves
// the newer extensions, cut-back flat decks and vents.
import { B, V, M, face, quad, X, Y, Z, turn, line, group, red, concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, sill, cut, entry, guard, downlight, flue, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, cellar, pipe, meter, treads, sideGuard, jack, drip, hip, gableRoof, triangle, sheet,
  vent, pale, grey, shadow, tar, oak, fir, ashlar, wine, cedar, fired, directions } from './fabric.js';
import { coopBay, coopGable, dormer, gallery, standpipe, simPorch, macleanPorch, ballardPorch } from './coop-front.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const terra = red(0xa55542), simBrick = red(0x994f3b), ballard = red(0x8b4a40);
const pressed = red(0x8b4535), marl = red(0xa96a55);
const weather = new M(0x8c8378, 0.0218);
const whiteRoof = new M(0xb4ab9d, 0.0214), silver = new M(0x858484, 0.29);
const teal = new M(0x2b514e, 0.0218), bark = new M(0x50332f, 0.0218);
const dark = new M(0x3c3a3d, 0.0218);
const khaki = new M(0x848071, 0.0214);

// These are individual hung lights set in the narrow side and rear
// elevations. Split the basement into rubble courses below the water table.
const small = (x, w = 0.81, z = 1.982, h = 1.823, trim = ivory) => sash(x, w, z, h, 1, trim, { room: 1.21 });
const high = (x, w = 0.83, z = 5.378, h = 1.738, trim = ivory) => sash(x, w, z, h, 1, trim, { room: 1.28, drape: 'parted' });
function masonry(w, h, brick, holes, seed, stone = ashlar) {
  wall(0, w, 0.051, 1.007, stone, holes.filter((f) => f.low < 1), seed);
  drip(0, w, 0, 0.968, 0.061, 0.087, sill);
  const upper = holes.filter((f) => f.low >= 1);
  wall(0, w, 1.007, h, brick, upper, seed + 3);
  for (const f of upper) if (!f.door) jack(f.x, 0, f.z, 2 * f.r, pressed, null, 0.175);
  drip(0, w, 0, h - 0.253, 0.042, 0.076, brick);
  drip(0, w, 0, h - 0.129, 0.078, 0.081, brick);
}

// The five segments follow the short splayed return on the main stair.
// Ground and upper windows do not follow the same centre line.
function sideBow(u, a, b, c, d, w, h, brick, trim, low, top, seed) {
  const plan = [[u, 0], [a, 0], [b, -w], [c, -w], [d, 0]];
  for (let i = 1; i < plan.length; i++) segment(...plan[i - 1], ...plan[i], (span) => {
    const mid = i === 3;
    const lights = i === 1 ? low : mid ?
      [cellar(span * 0.5, 0.847), sash(span * 0.5, span * 0.689, 1.908, 1.98, 2, trim),
        sash(span * 0.5, span * 0.654, 5.37, 1.72, 2, trim)] :
      [small(span / 2, 0.49, 1.908, 1.98, trim), high(span / 2, 0.49, 5.37, 1.72, trim)];
    masonry(span, h, brick, lights, seed + i);
    if (i > 1) {
      drip(0, span, 0, 4.059, 0.054, 0.116, pale);
      drip(0, span, 0, h - 0.132, 0.105, 0.111, fir);
    }
  });
  // A shallow three-sided tin hood returns to the side eave.
  const p = new V((b + c) / 2, 0.191, h + 0.688);
  for (let i = 2; i < plan.length; i++) {
    const s = plan[i - 1], t = plan[i];
    const l = new V(s[0], s[1] - 0.09, h), r = new V(t[0], t[1] - 0.09, h);
    quad(l, r, p, p, dark);
    line(l.x, l.y, l.z, p.x, p.y, p.z, 0.031, zinc, 4);
  }
  top(d);
}
function backDoor(x, w, trim, light = false) {
  return entry(x, w, 0.203, 2.512, { trim, depth: 0.235, wood: !light, split: 2.276 });
}
function yardWall(w, h, m, openings, seed, outlets = []) {
  wall(0, w, 0.062, h, m, openings, seed);
  for (const f of openings) {
    if (!f.door) jack(f.x, 0, f.z, f.r * 2, pressed, null, 0.21);
    else {
      B(f.x - f.r - 0.224, -0.631, f.z + 0.212, f.x + f.r + 0.224, 0.073, f.z + 0.288, zinc);
      for (const k of directions) {
        const x = f.x + k * (f.r + 0.114);
        line(x, -0.536, f.z + 0.206, x, -0.031, f.z - 0.303, 0.037, iron, 4);
      }
      downlight(f.x, -0.338, f.z + 0.199, 2.6, 2.08);
      B(f.x - f.r - 0.114, -0.478, 0.123, f.x + f.r + 0.114, 0.059, f.low, concrete);
    }
  }
  drip(0, w, 0, h - 0.179, 0.083, 0.091, m);
  for (const x of outlets) pipe(x, 0, 0.324, h - 0.11);
}

// Sim House and Xavier House share a string course. The 395 front is
// narrower and its ground-floor glass has a white surround.
function simAndXavier() {
  group('Huron 397 Sim House and 395 Xavier House / Campus Co-op');
  const f = westPorches.sim;
  turn(f.x, f.y, 3, () => {
    coopBay(2.105, 4.21, 1.1, 8.061, simBrick, ivory, ivory, 2.514, 1.986, true, false, 397);
    coopBay(10.635, 4.21, 1.1, 8.061, terra, teal, ivory, 2.486, 1.898, true, false, 395);
    gallery(4.21, 8.53, 1.1, f.top, 8.08, simBrick, bark, 397, true);
    simPorch(f);
    standpipe(3.112, -0.038, 1.085);
    pipe(0.175, 1.118, 0.3, 8.019, fir);
    turn(0, 19.08, 3, () => {
      sideBow(0, 6.33, 7.194, 9.631, 10.489, 0.41, 8.026, simBrick, teal,
        [small(1.54, 1.11), high(1.588), cellar(3.931, 1.022), high(4.383, 0.914)], (d) =>
          turn(d, 0, 0, () => masonry(17.98 - d, 8.026, simBrick,
            [small(1.259), high(2.365, 0.76, 5.602, 1.35), small(5.208, 0.91), high(5.198, 0.902)], 417)), 397);
      pipe(0.344, 0, 0.22, 7.991);
      meter(2.652, 0, 1.614);
    });
    turn(12.74, 1.1, 1, () => {
      sideBow(0, 6.246, 7.07, 9.536, 10.417, 0.48, 8.026, terra, ivory,
        [small(2.236, 0.84), high(2.191), small(4.795, 0.81, 2.609, 1.124)], (d) =>
          turn(d, 0, 0, () => masonry(17.98 - d, 8.026, terra, [high(1.645), small(3.147),
            high(3.236, 0.72), cellar(5.447, 0.923), small(5.617, 1.112), high(5.592, 1.054)], 415)), 395);
      pipe(0.287, 0, 0.267, 8.026, iron);
      pipe(17.599, 0, 0.277, 8.026);
    });
    turn(12.74, 19.08, 2, () => {
      wall(0, 12.74, 0.12, 8.026, marl, [sash(2.68, 1.37, 5.618, 1.778, 2), high(10.54)], 439);
    });
    // Rear branches diverge after the shared kitchen. A central notch
    // remains open to the sky beyond the connecting shed.
    turn(0.671, 24.58, 3, () => yardWall(5.5, 6.546, marl, [
      small(1.812, 0.754), high(3.262, 1.015, 4.178, 1.615)], 453));
    turn(11.573, 19.08, 1, () => yardWall(5.5, 6.546, marl, [
      high(1.415, 0.74, 4.331, 1.61), small(3.028, 1.18)], 457));
    turn(11.573, 24.58, 2, () => yardWall(10.902, 6.546, marl, [
      small(1.092, 0.981), high(3.061, 0.882, 4.152, 1.601), small(5.108, 0.851, 1.309, 1.92),
      high(6.78, 1.17, 4.198, 1.664), small(8.19, 0.848), high(9.273, 0.863, 4.17, 1.59)], 455));
    hip(0.482, 11.745, 18.81, 24.77, 6.562, 7.684, 2.524, 9.74, 19.85, 23.847, dark, silver);
    sheet(3.586, 8.87, 18.899, 24.394, 7.934, whiteRoof, 0.853);
    for (const a of [3.618, 8.819]) B(a - 0.064, 18.995, 7.418, a + 0.064, 24.357, 7.931, silver);
    B(3.613, 24.283, 6.313, 8.835, 24.376, 7.925, weather);
    for (const y of [20.071, 21.858, 23.512]) line(3.475, y, 6.793, 3.475, y, 7.924, 0.056, iron);
    turn(0.671, 28.116, 3, () => yardWall(3.536, 3.118, pressed, [small(1.588, 0.835, 1.182, 1.424)], 477));
    turn(5.05, 24.58, 1, () => yardWall(3.536, 3.118, pressed, [], 478));
    turn(5.05, 28.116, 2, () => {
      yardWall(4.379, 3.118, pressed, [backDoor(1.218, 1.083, teal), sash(3.138, 1.374, 1.011, 1.41, 2)], 479, [4.151]);
      meter(2.091, 0, 1.332);
    });
    sheet(0.564, 5.185, 24.408, 28.28, 3.118, khaki);
    turn(6.52, 28.146, 3, () => yardWall(3.566, 3.354, marl, [], 480));
    turn(11.155, 24.58, 1, () => yardWall(3.566, 3.354, marl, [small(1.201, 1.084, 1.382, 1.346)], 481));
    turn(11.155, 28.146, 2, () => {
      yardWall(4.635, 3.354, marl, [sash(1.482, 1.513, 1.166, 1.493, 2), backDoor(3.595, 1.084, bark)], 482, [0.293]);
      intake(2.478, 0, 1.887, 0.363, 0.429);
    });
    hip(6.363, 11.282, 24.478, 28.316, 3.363, 4.091, 7.427, 10.291, 25.161, 27.433, dark, khaki);
    hip(-0.188, 12.91, 0.892, 19.272, 8.038, 10.738, 3.097, 9.643, 5.531, 15.83, grey, silver, iron);
    coopGable(2.105, -0.119, 8.203, 4.638, 2.843, 6.116, 3, 2.21, 1.039, ivory, null, false, 397);
    coopGable(10.635, -0.119, 8.203, 4.619, 2.843, 6.117, 3, 2.143, 1.067, teal, null, false, 395);
    dormer(6.37, 1.731, 8.658, 2.067, 10.239, teal, ivory, 2, 398);
    turn(0.187, 10.568, 3, () => dormer(0, 0, 8.179, 1.897, 9.823, dark, ivory, 2, 397));
    turn(12.556, 9.317, 1, () => dormer(0, 0, 8.179, 2.021, 9.813, dark, ivory, 2, 395));
    turn(12.74, 18.84, 2, () => {
      dormer(4.361, 0, 8.114, 1.953, 9.762, dark, ivory, 2, 415);
      dormer(8.407, 0, 8.114, 1.952, 9.762, dark, ivory, 2, 417);
    });
    flue(0.52, 15.763, 7.978, 10.072, pressed);
    flue(12.214, 4.671, 7.872, 10.162, terra);
    vent(8.885, 14.521, 10.741, 0.322);
  });
}

// The smaller MacLean / Dayfoot plan has a recess between the rear
// branches. The roof at the lane is one storey below the front attic.
function macleanAndDayfoot() {
  group('Huron 401 MacLean and 399 Dayfoot / Campus Co-op');
  const f = westPorches.maclean;
  turn(f.x, f.y, 3, () => {
    coopBay(2.156, 4.312, 1.04, 8.047, terra, ivory, teal, 2.555, 1.891, true, false, 401);
    coopBay(11.042, 4.316, 1.04, 8.047, simBrick, ivory, teal, 2.534, 1.889, true, false, 399);
    gallery(4.312, 8.884, 1.04, f.top, 8.064, pressed, bark, 401, false);
    macleanPorch(f);
    standpipe(10.814, -0.007, 1.068);
    turn(0, 14.59, 3, () => {
      sideBow(0, 3.028, 3.847, 6.377, 7.194, 0.446, 8.048, terra, ivory,
        [high(1.413, 0.796, 5.835, 1.123)], (d) => turn(d, 0, 0, () =>
          masonry(13.55 - d, 8.048, terra, [small(1.107), high(1.147, 0.809),
            cellar(3.135, 0.772), small(4.345, 0.9), high(4.407, 0.925)], 423)), 401);
      pipe(12.961, 0, 0.291, 8.001, fir);
      pipe(0.229, 0, 0.267, 8.031);
    });
    turn(13.2, 1.04, 1, () => {
      sideBow(0, 5.312, 6.156, 9.163, 10.026, 0.511, 8.048, simBrick, teal,
        [small(1.682, 0.919), high(1.786, 0.857), cellar(3.411, 0.913), high(3.624, 0.709)], (d) =>
        turn(d, 0, 0, () => masonry(13.55 - d, 8.048, simBrick,
          [high(1.411, 0.793), small(2.67, 0.891), high(2.667, 0.741)], 424)), 399);
      meter(4.271, 0, 1.338);
      pipe(0.173, 0, 0.213, 8.012, fir);
      pipe(13.198, 0, 0.32, 8.042);
    });
    turn(13.2, 14.59, 2, () => masonry(13.2, 8.048, marl, [small(0.757, 0.91),
      high(0.767, 0.89), high(5.921, 1.123, 6.472, 1.189), high(8.727, 1.092, 6.472, 1.189)], 431));
    turn(0.738, 23.201, 3, () => {
      yardWall(8.611, 6.329, marl, [small(1.415, 0.998, 1.211, 1.712),
        high(1.553, 1.069, 3.982, 1.692), small(3.695, 0.728), high(5.962, 0.941, 4.038, 1.706),
        small(7.026, 0.902)], 441, [0.284]);
      intake(4.861, 0, 0.778, 0.77, 0.45);
    });
    turn(11.269, 14.59, 1, () => yardWall(8.064, 6.327, pressed, [small(1.694, 0.765),
      high(1.712, 0.791, 3.991, 1.817), small(4.127, 0.974), high(4.207, 1.089, 3.957, 1.884),
      small(6.197, 0.966, 1.225, 1.552), high(6.329, 1.073, 4.272, 1.383)], 439, [0.423]));
    turn(5.287, 23.201, 2, () => {
      yardWall(4.549, 6.329, marl, [backDoor(1.093, 0.962, teal), sash(3.221, 1.511, 1.041, 1.667, 2, ivory, { drape: 'slat' }),
        high(1.144, 0.987, 3.947, 1.777), sash(3.235, 1.339, 4.206, 1.433, 2)], 445);
      meter(2.172, 0, 1.507);
    });
    turn(11.269, 22.654, 2, () => {
      yardWall(4.167, 6.327, pressed, [sash(1.317, 1.403, 1.036, 1.655, 2), backDoor(3.141, 1.064, bark),
        sash(1.293, 1.502, 3.929, 1.71, 2), high(3.374, 0.724, 4.205, 1.393)], 443, [0.193]);
      intake(2.284, 0, 1.693, 0.327, 0.326);
    });
    turn(5.287, 20.147, 1, () => yardWall(3.054, 6.329, marl, [high(1.414, 0.741, 4.718, 0.933)], 444));
    turn(7.102, 22.654, 3, () => yardWall(2.507, 6.327, pressed, [], 448));
    turn(7.102, 20.147, 2, () => yardWall(1.815, 6.326, marl, [small(0.876, 0.626, 2.327, 1.32)], 447));
    // Shared roof with a small sunken stair curb, northern lean-to and southern hip.
    hip(0.555, 11.467, 14.489, 20.257, 6.345, 7.688, 3.635, 8.154, 15.551, 19.128, grey, whiteRoof);
    sheet(0.629, 5.389, 20.13, 23.331, 6.371, weather, 1.157);
    hip(6.949, 11.419, 20.137, 22.842, 6.328, 7.076, 8.437, 10.166, 21.488, 21.488, dark);
    B(4.048, 15.891, 7.668, 7.589, 18.737, 7.843, khaki);
    for (const v of [15.951, 18.679]) B(4.033, v - 0.041, 7.81, 7.646, v + 0.049, 7.987, silver);
    for (const u of [4.091, 7.521]) B(u - 0.045, 16.017, 7.81, u + 0.049, 18.666, 7.984, silver);
    for (const u of [5.149, 5.556, 6.007]) line(u, 16.212, 7.925, u, 18.285, 7.925, 0.084, zinc);
    vent(6.924, 17.527, 7.847, 0.4);
    hip(-0.207, 13.409, 0.842, 14.779, 8.068, 10.946, 3.359, 9.836, 5.802, 11.437, dark, grey);
    coopGable(2.156, -0.146, 8.186, 4.763, 3.081, 6.445, 3, 2.267, 1.028, teal, null, false, 401);
    coopGable(11.042, -0.146, 8.186, 4.763, 3.081, 6.445, 3, 2.267, 1.028, teal, null, false, 399);
    dormer(6.581, 1.411, 8.458, 2.475, 10.205, teal, ivory, 2, 402);
    turn(13.16, 5.298, 1, () => dormer(0, 0, 8.165, 1.901, 9.746, dark, ivory, 2, 420));
    turn(13.2, 14.399, 2, () => {
      dormer(4.011, 0, 8.138, 1.976, 9.835, grey, ivory, 2, 448);
      dormer(7.824, 0, 8.138, 1.874, 9.835, grey, ivory, 2, 447);
    });
    flue(11.967, 3.763, 7.741, 11.089, simBrick);
    flue(0.743, 12.046, 7.861, 10.041, marl);
  });
}
export function cooperative() {
  simAndXavier();
  macleanAndDayfoot();
  ballardAndRochdale();
}

// Ballard and Rochdale are the only pair with brick attic cheeks, cut
// scallop trim, a kinked parapet and a diagonal lattice at the porch.
function ballardAndRochdale() {
  group('Huron 405 Ballard and 403 Rochdale / Campus Co-op');
  const f = westPorches.ballard;
  turn(f.x, f.y, 3, () => {
    const width = 13.86;
    coopBay(2.254, 4.508, 1.06, 8.137, ballard, ivory, ivory, 2.767, 2.044, false, true, 405);
    coopBay(11.606, 4.508, 1.06, 8.137, terra, teal, teal, 2.759, 2.038, false, true, 403);
    gallery(4.508, 9.352, 1.06, f.top, 8.145, ballard, bark, 405, true);
    ballardPorch(f);
    standpipe(2.292, -0.035, 1.093);
    standpipe(12.169, -0.041, 1.111);
    meter(1.275, -0.036, 0.729);
    for (const a of [3.957, 9.884]) pipe(a, 0.606, 0.359, 8.123, pressed, 0.036);
    turn(0, 18.872, 3, () => {
      sideBow(0, 5.187, 5.988, 9.021, 9.893, 0.603, 8.131, ballard, teal,
        [cellar(1.321, 1.024), small(1.325, 0.938), high(1.341), small(3.251, 0.813),
          high(3.634, 0.968)], (d) => turn(d, 0, 0, () => masonry(17.812 - d, 8.131, ballard,
            [small(1.229), high(1.245), high(3.55, 0.928, 4.377, 1.523), small(5.968, 1.012),
              high(5.966, 1.04)], 455)), 405);
      pipe(0.343, 0, 0.305, 8.072);
      pipe(17.637, 0, 0.285, 8.112, pressed);
    });
    // The south wall steps back twice on the municipal survey. Its kitchen
    // and stair windows open into the gap, rather than against a party wall.
    turn(width, 1.06, 1, () => {
      masonry(7.984, 8.131, terra, [cellar(1.472, 0.917), small(1.472, 0.931), high(1.467),
        small(4.618, 0.91), high(4.604, 0.902), high(6.515, 0.68, 4.318, 1.36)], 403);
      pipe(0.189, 0, 0.252, 8.086);
    });
    turn(width, 9.044, 2, () => masonry(1.538, 8.131, terra,
      [small(0.766, 0.716, 1.635, 1.869), high(0.776, 0.687)], 407));
    turn(12.322, 9.044, 1, () => {
      masonry(3.151, 8.131, marl, [small(1.015, 0.918, 1.661, 1.766),
        high(1.022), high(2.379, 0.751)], 408);
      intake(2.149, 0, 2.427, 0.552, 0.516);
    });
    turn(12.322, 12.195, 0, () => masonry(0.711, 8.131, marl, [], 409));
    turn(13.033, 12.195, 1, () => {
      masonry(6.677, 8.131, marl, [cellar(1.918, 1.182), small(1.887, 0.951), high(1.911, 0.857),
        high(3.897, 0.879), small(5.022, 1.105), high(5.461, 0.861)], 410);
      pipe(0.287, 0, 0.312, 8.108);
      pipe(6.395, 0, 0.311, 8.111);
    });
    turn(13.033, 18.872, 2, () => masonry(13.033, 8.131, pressed,
      [small(0.603, 0.716), high(0.607, 0.827), small(12.385, 0.847), high(12.368, 0.831)], 412));
    turn(1.623, 24.115, 3, () => {
      yardWall(5.243, 6.568, pressed, [small(1.739, 1.027, 1.097, 1.941),
        high(1.837, 1.227, 4.196, 1.739), high(3.987, 0.942, 4.216, 1.732)], 442, [4.981]);
      meter(2.693, 0, 1.116);
    });
    turn(11.932, 18.872, 1, () => {
      yardWall(5.243, 6.568, marl, [small(1.527, 0.902, 1.397, 1.646),
        high(1.467, 0.847, 4.096, 1.893), small(3.443, 1.093, 1.221, 1.771), high(3.508, 1.255, 4.27, 1.686)],
        443, [0.296]);
    });
    turn(11.932, 24.115, 2, () => {
      yardWall(10.309, 6.568, marl, [
        sash(1.589, 1.434, 1.118, 1.774, 2, ivory, { drape: 'reed' }), backDoor(3.881, 1.02, teal),
        backDoor(6.443, 1.064, bark), sash(8.93, 1.378, 1.09, 1.812, 2),
        high(1.675, 1.115, 4.027, 1.831), high(3.55, 0.827, 4.238, 1.554),
        high(6.607, 0.859, 4.137, 1.709), sash(8.899, 1.504, 4.113, 1.809, 2, ivory, { drape: 'parted' }),
      ], 446, [0.307, 5.145, 10.086]);
      intake(2.768, 0, 1.002, 0.573, 0.703);
      meter(7.591, 0, 1.112);
      for (const z of [3.257, 3.385]) line(0.192, -0.038, z, 10.056, -0.038, z, 0.021, iron, 5);
    });
    sheet(1.535, 12.048, 18.762, 24.227, 6.601, whiteRoof, 1.079, khaki);
    for (const x of [1.609, 11.961]) {
      B(x - 0.086, 18.868, 6.551, x + 0.086, 24.211, 6.918, marl);
      B(x - 0.105, 18.861, 6.902, x + 0.112, 24.225, 6.957, silver);
    }
    B(1.606, 24.029, 6.587, 11.968, 24.196, 6.908, pressed);
    B(1.563, 24.005, 6.906, 12.018, 24.235, 6.958, silver);
    // North roof guard and the two service pipes visible on the aerial.
    guard(2.015, 10.119, 23.781, 6.589, 1.046, silver);
    sideGuard(2.015, 18.724, 23.79, 6.589, silver, 1.044);
    sideGuard(10.119, 18.724, 23.79, 6.589, silver, 1.044);
    vent(8.897, 20.219, 6.601, 0.492, 0.192);
    vent(9.068, 21.694, 6.601, 0.34, 0.148);
    B(3.376, 20.776, 6.59, 4.468, 21.847, 6.864, silver);
    B(3.325, 20.719, 6.863, 4.511, 21.879, 6.914, zinc);
    hip(-0.174, 13.061, 0.878, 19.081, 8.162, 10.651, 4.774, 8.794, 6.537, 15.691, grey, dark, iron);
    // The forward south bedroom returns beyond the main hip.
    hip(10.812, 14.041, 0.926, 9.225, 8.141, 9.257, 11.131, 11.131, 2.027, 7.374, grey, dark);
    coopGable(2.254, -0.133, 8.281, 4.968, 2.698, 6.591, 2, 1.369, 1.357, ivory, ballard, true, 405);
    coopGable(11.606, -0.133, 8.281, 4.983, 2.698, 6.594, 2, 1.385, 1.358, teal, terra, true, 403);
    dormer(6.93, 1.743, 8.545, 2.118, 10.293, teal, ivory, 2, 404);
    turn(0.15, 10.363, 3, () => dormer(0, 0, 8.287, 2.157, 9.836, dark, ivory, 2, 451));
    turn(12.781, 12.969, 1, () => dormer(0, 0, 8.271, 2.167, 9.862, dark, ivory, 2, 452));
    turn(13.025, 18.673, 2, () => {
      dormer(4.594, 0, 8.234, 1.944, 9.842, dark, ivory, 2, 453);
      dormer(8.117, 0, 8.234, 1.942, 9.839, dark, ivory, 2, 454);
    });
    // Wider transverse gable visible behind the northern roof monitor.
    turn(0.13, 13.145, 3, () => {
      triangle(0, 0, 8.124, 2.191, 2.103, ballard);
      gableRoof(0, -0.098, 5.634, 8.119, 10.31, 4.662, dark, iron);
    });
    flue(0.735, 4.531, 7.941, 10.116, ballard);
    flue(0.787, 16.187, 7.99, 10.17, pressed);
    flue(12.394, 16.064, 8.001, 10.081, pressed);
    vent(8.056, 14.021, 10.652, 0.434, 0.11);
  });
}
