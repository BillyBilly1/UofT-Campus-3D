// KPMB's south addition. The full-height lecture theatre floats in front
// of the sloping shoulder. The office volume behind it projects north over
// the missions wing. Coordinates follow the City's separate upper shells.
import {
  hall,
  aisle,
  seatEnd,
  cafeFitout,
  foldingStairs,
  upperRoom,
  terrace,
  towerStiles,
  curtainPane,
} from './desautels.js';
import { auditoriumCap, officeRoof } from './rotman-roofs.js';
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod } from '../../core/geometry.js';
import { emitter } from '../design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { panel } from '../circle-west-masonry.js';
import { iron, lamp, dark, stone, lead, clear, apron, west, south, north, east, glowBar } from './george-craft.js';
import {
  curtain,
  pair,
  seminar,
  black,
  charcoal,
  warm,
  zinc,
  wall,
  office,
  maple,
  satin,
  soft,
} from './george-glass.js';

const basalt = new M(0x383838, 0.0212);
const graphite = new M(0x2e3339, 0.313);
const dove = new M(0x999a95, 0.0214);
const smoke = new M(0x708594, -7.47);
const darkSeat = new M(0x2f3032, 0.132);
const theatreGlass = new M(0x8aa0a5, -7);
const glassBlue = new M(0x90aebe, -7);

function theatre() {
  const x = 478.724,
    y = 276.174,
    n = 306.246;
  const low = 4.187,
    h = 13.603;
  B(x, y, low, 494.375, n, low + 0.337, black);
  B(x, y, h - 0.293, 494.386, n, h, black);
  // A separate cap with raised flashing keeps the roof visible from Robarts.
  B(x + 0.348, y + 0.389, h, 494.481, n - 0.364, h + 0.047, new M(0x656667, 0.0214));
  B(x - 0.067, y, h - 0.095, x + 0.167, n, h + 0.109, graphite);
  for (const Y of [y, n - 0.356]) {
    B(x, Y, low, 494.423, Y + 0.356, h, black);
    B(x, Y - 0.021, h - 0.087, 494.431, Y + 0.387, h + 0.093, graphite);
  }
  for (let i = 0; i < 11; i++) {
    const x0 = x + 0.083 + i * 1.414;
    for (const y0 of [y - 0.021, n + 0.009])
      for (let j = 0; j < 3; j++)
        B(x0, y0, 4.221 + j * 3.106, x0 + 1.389, y0 + 0.015, 7.303 + j * 3.106, j === 2 ? charcoal : graphite);
  }
  west(x, n, () => {
    curtain(0.361, 29.714, 0.182, 4.513, 13.328, 20, black, theatreGlass, 0.088);
    for (let i = 1; i < 20; i++) {
      const a = 0.361 + (29.353 * i) / 20;
      B(a - 0.036, -0.23, 4.438, a + 0.036, 0.14, 13.432, dark);
      B(a - 0.052, -0.244, 4.438, a + 0.052, -0.207, 13.432, black);
    }
    for (const height of [5.165, 8.686, 12.526])
      B(0.351, 0.138, height - 0.026, 29.718, 0.266, height + 0.029, black);
  });
  // Section runs parallel to St George. The audience faces north toward
  // the flat stage. Both the stepping and the adjacent stair are visible.
  B(479.064, 276.49, 4.498, 494.415, 305.897, 4.604, new M(0xbb8c58, -1.426));
  B(494.279, 276.483, 4.467, 494.507, 305.974, 13.346, warm);
  // A pair of suspended speaker clusters hang over the platform ends.
  for (const x0 of [480.109, 492.815]) {
    for (const a of [x0 - 0.257, x0 + 0.257])
      rod(new V(a, 304.675, 11.43), new V(a, 304.675, 13.176), 0.02, black, 5);
    for (let i = 0; i < 5; i++)
      B(
        x0 - 0.314,
        304.104 + i * 0.081,
        10.183 + i * 0.284,
        x0 + 0.316,
        304.84 + i * 0.081,
        10.444 + i * 0.284,
        black,
      );
  }
  for (let i = 0; i < 30; i++) {
    const y0 = 276.56 + i * 0.977;
    B(494.246, y0, 4.594, 494.292, y0 + 0.031, 13.319, maple);
  }
  B(479.18, 305.691, 4.473, 494.291, 305.893, 13.377, warm);
  B(481.206, 305.581, 6.308, 491.824, 305.679, 12.072, black);
  B(481.456, 305.572, 6.547, 491.581, 305.622, 11.836, soft);
  B(479.264, 302.103, 4.604, 494.274, 305.693, 4.876, stone);
  B(488.102, 302.476, 4.858, 488.881, 303.087, 5.935, graphite);
  B(488.007, 302.411, 5.904, 488.925, 303.177, 6.016, maple);
  for (let j = 0; j < 16; j++) {
    const edge = 298.134 - j * 1.177,
      z = 4.646 + j * 0.336;
    B(480.217, edge - 1.184, 4.591, 494.179, edge, z, charcoal);
    B(480.211, edge - 1.179, z - 0.035, 494.204, edge + 0.018, z + 0.024, stone);
    aisle(edge, z, j);
    for (let k = 0; k < 25; k++) {
      const a = 480.946 + k * 0.47 + (k > 11 ? 0.762 : 0);
      const cloth = (j + k) % 7 === 0 ? iron : darkSeat;
      seatEnd(a, edge, z, k);
      B(a, edge - 0.914, z + 0.408, a + 0.435, edge - 0.436, z + 0.495, cloth);
      B(a, edge - 0.939, z + 0.065, a + 0.435, edge - 0.837, z + 0.952, cloth);
      B(a + 0.057, edge - 0.791, z, a + 0.357, edge - 0.653, z + 0.412, black);
    }
  }
  B(480.198, 276.533, 4.551, 494.184, 279.39, 9.715, charcoal);
  B(479.14, 276.492, 9.691, 494.264, 276.639, 13.35, warm);
  const a = new V(480.149, 279.431, 9.755),
    b = new V(480.149, 298.241, 4.719);
  const height = new V(0, 0, 0.966);
  quad(a, b, b.add(height), a.add(height), clear);
  rod(a.add(height), b.add(height), 0.031, satin, 6);
  for (let j = 0; j < 9; j++) {
    const p = a.add(b.sub(a).scale(j / 8));
    rod(p, p.add(height), 0.025, iron, 5);
  }
  B(478.997, 276.496, 13.186, 494.387, 305.887, 13.309, wall);
  for (let i = 0; i < 12; i++) {
    const v = 277.226 + i * 2.475;
    B(479.052, v, 12.932, 494.283, v + 0.343, 13.191, charcoal);
    glowBar(479.439, v + 0.137, 12.932, 13.926);
  }
  hall();
  auditoriumCap();
  for (const Y of [282.247, 292.925, 300.759]) emitter(new V(482.83, Y, 12.664), 9.44, 1.48, 0xffcc88);
}

function cafe() {
  // The strip along the south side is open at grade. Keep the glass doors
  // at the north end, opposite the light court, on their own threshold.
  const a = 479.714,
    b = 494.453,
    y = 288.489,
    n = 306.197;
  B(a, y, 0.047, b, n, 0.184, wall);
  west(a, n, () => {
    curtain(0, 0.628, 0, 0.18, 4.211, 1, black);
    pair(1.656, 0, 0.179, 4.201, black);
    curtain(2.684, n - y, 0, 0.18, 4.211, 10, black);
    B(2.685, -0.036, 2.879, n - y, 0.07, 2.945, black);
    inscription('ROTMAN', 0.755, -0.068, 3.222, 1.81, 0.281, soft);
  });
  north(b, n, () => curtain(0, b - a, 0, 0.169, 4.201, 10, black));
  south(a, y, () => curtain(0, b - a, 0, 0.169, 4.201, 10, black));
  B(b - 0.164, y, 0.164, b, n, 4.218, warm);
  B(a + 0.039, y + 0.028, 4.052, b, n, 4.193, soft);
  for (let i = 0; i < 10; i++) {
    const k = y + 0.629 + i * 1.787;
    glowBar(480.403, k, 4.047, 13.611);
  }
  for (let row = 0; row < 4; row++) {
    const k = 290.21 + row * 3.688;
    seminar(482.061, k, 0.183, 2.739);
    seminar(486.019, k, 0.183, 2.736);
    if (row % 2 === 0) seminar(489.669, k, 0.183, 2.317);
  }
  B(491.671, 292.469, 0.181, 493.017, 300.489, 1.191, maple);
  B(491.571, 292.38, 1.191, 493.117, 300.565, 1.279, stone);
  for (let i = 0; i < 8; i++) {
    const c = 292.804 + i * 0.961;
    B(492.018, c, 1.264, 492.557, c + 0.659, 1.484 + (i % 3) * 0.152, i % 2 ? satin : iron);
  }
  cafeFitout();
  for (const k of [290.014, 296.002, 301.814]) {
    rod(new V(488.293, k, 0.164), new V(488.293, k, 4.101), 0.186, dove, 12);
    emitter(new V(482.082, k + 0.421, 3.893), 5.281, 1.07, 0xffdaab);
  }
}

function lightWell() {
  apron(470.672, 287.937, 479.726, 306.912, 0.177, 1.515);
  apron(470.702, 306.921, 478.653, 311.179, 0.16, 1.516);
  const a = 472.713,
    b = 478.38,
    y = 289.711,
    n = 300.637;
  for (const x of [a, b - 0.218]) B(x, y, 0.147, x + 0.218, n, 1.118, basalt);
  for (const k of [y, n - 0.181]) B(a, k, 0.153, b, k + 0.181, 1.119, basalt);
  B(a + 0.213, y + 0.153, 0.165, b - 0.21, n - 0.138, 0.238, black);
  for (let i = 0; i < 53; i++) {
    const c = 289.934 + i * 0.199;
    B(a + 0.213, c, 0.238, b - 0.21, c + 0.024, 0.274, charcoal);
  }
  for (let i = 0; i < 8; i++) {
    const k = y + ((n - y) * i) / 8;
    B(a - 0.014, k, 0.143, a + 0.014, k + 0.028, 1.115, graphite);
  }
  block(a, y, b, n);
  for (const k of [y, n - 0.168]) glowBar(a + 0.074, k, 1.135, b - a - 0.149);
  B(470.838, 311.482, 0.151, 485.236, 311.764, 0.463, basalt);
  B(470.883, 311.444, 0.43, 485.227, 311.486, 0.474, lamp);
}

function passage() {
  // The March walk shows a NO EXIT placard. Retain a sheltered drop-off
  // at the west and service doors in the rear court, not a through road.
  B(470.878, 281.014, 0.069, 494.602, 287.938, 0.16, new M(0x73716d, 0.0213));
  apron(476.953, 276.196, 494.997, 281.014, 0.159, 1.395);
  B(478.593, 276.185, 4.014, 494.435, 288.47, 4.189, dove);
  for (let i = 0; i < 11; i++) {
    const x = 479.118 + i * 1.469;
    B(x, 276.245, 3.962, x + 0.075, 288.438, 4.015, lamp);
    B(x + 0.18, 276.179, 4.001, x + 0.198, 288.45, 4.012, lead);
  }
  for (const x of [480.231, 488.898]) {
    rod(new V(x, 279.457, 0.139), new V(x, 279.457, 4.074), 0.169, dove, 16);
    emitter(new V(x + 0.069, 283.347, 3.829), 6.41, 0.871, 0xffd69a);
  }
  // Unoccupied stainless U racks.
  for (let j = 0; j < 6; j++) {
    const x = 478.18 + j * 0.951;
    for (const k of [277.398, 278.119]) rod(new V(x, k, 0.135), new V(x, k, 0.961), 0.029, satin, 6);
    rod(new V(x, 277.398, 0.96), new V(x, 278.119, 0.96), 0.029, satin, 6);
  }
  west(475.211, 288.416, () => {
    B(-0.037, -0.033, 0.121, 0.037, 0.036, 1.689, zinc);
    B(-0.231, -0.062, 1.242, 0.226, -0.032, 1.798, new M(0xd66b26, 0.08));
    inscription('NO', -0.109, -0.076, 1.569, 0.201, 0.105, black);
    inscription('EXIT', -0.168, -0.076, 1.371, 0.333, 0.119, black);
  });
  B(486.603, 273.378, -0.108, 495.142, 276.229, 6.124, graphite);
  for (let i = 0; i < 49; i++) B(486.541, 273.414, 0.219 + i * 0.117, 486.651, 276.126, 0.244 + i * 0.117, black);
  for (let i = 0; i < 8; i++) B(486.607 + i * 1.05, 273.327, 0.047, 486.632 + i * 1.05, 273.418, 6.053, black);
  B(494.119, 276.209, -0.11, 495.184, 288.517, 4.212, stone);
  west(494.073, 286.216, () => {
    B(0, -0.012, 0.165, 4.751, 0.049, 3.352, graphite);
    for (let i = 0; i < 18; i++) B(0.06, -0.034, 0.273 + i * 0.171, 4.703, 0.029, 0.321 + i * 0.171, charcoal);
    for (const x of [-0.161, 4.909]) {
      rod(new V(x, -0.756, 0.153), new V(x, -0.756, 0.987), 0.081, satin, 7);
      B(x - 0.197, -0.163, 3.693, x + 0.201, 0.013, 3.804, lamp);
    }
  });
}

function shoulder() {
  const x = 494.432;
  // Glazed stair behind the historic wing and the sloped return of
  // the fourth floor. Keep the terrace in front of the tower open.
  B(x, 272.795, 0.085, 512.015, 328.921, 0.225, stone);
  B(498.545, 328.921, 0.085, 512.015, 332.022, 0.225, stone);
  B(x, 272.795, 16.497, 512.015, 332.022, 16.884, wall);
  // Leave a real stair well at the atrium, including the turns.
  for (const z of [4.253, 8.411, 12.352]) {
    B(x, 273.177, z, 512.044, 307.99, z + 0.311, charcoal);
    B(x, 315.628, z, 512.044, 331.952, z + 0.311, charcoal);
    B(x, 307.99, z, 495.423, 315.628, z + 0.311, charcoal);
    B(498.678, 307.99, z, 512.044, 315.628, z + 0.311, charcoal);
  }
  west(x, 331.875, () => {
    curtain(0, 25.625, 0, 4.218, 12.401, 17, black, clear);
    curtain(3.883, 25.625, 0, 0.114, 4.212, 15, black, clear);
    curtain(0, 25.659, 0.012, 12.57, 16.535, 18, black, smoke);
    curtain(25.659, 59.069, 0.012, 12.57, 16.535, 22, black, glassBlue);
    for (let i = 0; i < 5; i++) B(0.22 + 4.88 * i, 0.184, 12.512, 0.49 + 4.88 * i, 5.877, 16.579, graphite);
    B(0, -0.012, 12.352, 25.716, 0.177, 12.613, graphite);
    B(43.626, 0.069, 0.03, 59.114, 0.163, 12.57, graphite);
  });
  B(500.481, 273.168, 0.124, 500.585, 331.969, 16.571, warm);
  foldingStairs();
  // The long vertical ribs facing the Newman garden differ from the
  // broad, transparent west facade. The lower two floors are recessed.
  south(x, 272.795, () => {
    B(-0.001, -0.004, -0.155, 17.614, 0.29, 8.776, charcoal);
    office(0.126, 17.481, 0.125, 8.854, 16.468, 13, graphite, 1240, 3.637, 1);
    for (let i = 0; i < 14; i++) B(i * 1.349, -0.198, 8.589, i * 1.349 + 0.051, 0.136, 16.776, black);
    B(0, -0.049, 8.544, 17.622, 0.142, 8.877, graphite);
    B(0.01, -0.099, 16.424, 17.604, 0.234, 16.893, black);
    for (let i = 0; i < 16; i++) B(0.361 + i * 1.084, -0.114, 0.137, 0.424 + i * 1.084, 0.018, 8.556, graphite);
  });
  B(511.889, 272.797, -0.144, 512.227, 288.146, 16.721, graphite);
  east(512.227, 272.797, () => {
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 11; i++) {
        const l = i * 1.39,
          z = j * 4.153;
        B(l, -0.041, z, l + 1.359, 0.018, z + 4.122, i === 3 || i === 9 ? charcoal : dark);
      }
    for (const x of [1.571, 12.178]) {
      B(x, -0.11, 0.113, x + 1.621, -0.009, 2.666, black);
      B(x + 0.117, -0.134, 0.175, x + 0.832, -0.104, 2.527, charcoal);
      B(x + 0.865, -0.134, 0.175, x + 1.521, -0.104, 2.527, charcoal);
      B(x + 0.651, -0.203, 1.068, x + 1.064, -0.117, 1.14, satin);
      B(x - 0.131, -0.267, 2.761, x + 1.77, 0.053, 2.892, lead);
      glowBar(x + 0.427, -0.215, 2.757, 0.767);
    }
  });
  B(511.99, 288.115, 0.079, 525.668, 302.724, 0.168, stone);
  B(512.016, 288.129, 13.733, 525.63, 302.72, 13.922, zinc);
  south(512.134, 288.115, () => {
    B(0, 0, 0.112, 13.513, 0.257, 4.216, charcoal);
    for (const a of [0.856, 6.338]) {
      B(a, -0.086, 0.124, a + 4.369, 0.027, 3.616, black);
      for (let i = 0; i < 12; i++)
        B(a + 0.113, -0.106, 0.229 + i * 0.271, a + 4.269, -0.085, 0.421 + i * 0.271, charcoal);
      B(a + 1.336, -0.191, 3.932, a + 2.829, 0.014, 4.078, lamp);
    }
    office(0, 13.511, 0, 4.141, 13.794, 10, graphite, 1324, 2.942, 2);
  });
  east(525.57, 288.159, () => {
    B(0, -0.041, -0.165, 11.756, 0.201, 4.173, graphite);
    for (const z of [4.17, 8.985]) office(0, 11.745, 0.052, z, z + 4.793, 8, black, 622 + Math.floor(z));
  });
  north(512.047, 332.026, () => {
    curtain(0, 17.596, 0, 4.215, 16.563, 11, graphite, smoke);
    curtain(0, 13.42, 0, 0.106, 4.216, 10, graphite, smoke);
  });
  // Fill the upper service court, stopping short of the public east alley.
  B(525.193, 299.862, -0.162, 525.435, 302.736, 4.181, graphite);
  B(512.021, 302.629, -0.15, 525.441, 332.148, 4.075, graphite);
  for (const z of [4.066, 8.232, 12.399]) {
    east(525.444, 299.79, () => {
      office(0, 32.311, 0, z + 0.068, z + 3.901, 21, black, 44 + Math.floor(z));
      B(0, -0.083, z + 3.873, 32.352, 0.074, z + 4.302, black);
    });
  }
  B(511.924, 302.387, 16.612, 525.45, 332.161, 16.938, zinc);
  east(525.471, 303.123, () => {
    for (let j = 0; j < 10; j++) {
      let u = j * 2.857;
      B(u, -0.073, 0.218, u + 2.804, 0.057, 3.981, j === 3 ? iron : charcoal);
      if (j === 1 || j === 6) {
        for (let i = 0; i < 12; i++)
          B(u + 0.313, -0.177, 0.723 + i * 0.156, u + 2.513, -0.066, 0.752 + i * 0.156, zinc);
      }
      if (j === 3 || j === 8) {
        B(u + 0.338, -0.135, 0.083, u + 2.532, -0.065, 3.103, black);
        B(u + 0.437, -0.175, 0.147, u + 1.399, -0.089, 2.927, graphite);
        B(u + 1.474, -0.175, 0.147, u + 2.427, -0.089, 2.927, graphite);
        B(u + 0.509, -0.232, 1.056, u + 2.385, -0.175, 1.137, zinc);
        glowBar(u + 0.936, -0.23, 3.268, 0.992);
      }
    }
  });
  south(512.08, 302.586, () => {
    B(0, -0.116, 13.686, 13.373, 0.086, 16.839, graphite);
    for (let i = 0; i < 17; i++) B(i * 0.766 + 0.085, -0.158, 13.798, i * 0.766 + 0.124, 0.046, 16.713, zinc);
  });
  north(525.44, 332.141, () => {
    B(0, 0, 4.064, 13.431, 0.191, 16.939, charcoal);
    for (const z of [4.206, 8.454, 12.633]) B(0, -0.073, z, 13.447, 0.328, z + 0.213, graphite);
  });
  for (const k of [300.676, 308.509, 317.257, 325.746])
    rod(new V(499.204, k, 16.806), new V(499.204, k, 20.605), 0.252, dove, 12);
  west(500.843, 331.952, () => curtain(0, 39.546, 0, 16.869, 20.497, 26, black));
  south(500.81, 292.341, () => curtain(0, 20.439, 0, 16.852, 20.497, 14, charcoal));
  east(521.19, 292.375, () => curtain(0, 7.401, 0, 16.807, 20.466, 5, black));
  B(511.977, 292.368, 16.563, 521.263, 302.648, 16.892, stone);
  B(512.422, 293.398, 16.887, 512.612, 326.551, 20.427, graphite);
  north(521.254, 331.992, () => curtain(0, 20.474, 0, 16.779, 20.461, 14, charcoal));
  for (let i = 0; i < 23; i++) {
    const v = 292.447 + i * 1.723;
    glowBar(496.23, v, 20.356, 4.623);
    B(494.446, v, 16.862, 500.921, v + 0.036, 16.912, maple);
  }
  for (let i = 0; i < 6; i++) seminar(505.813, 295.918 + i * 5.957, 16.871, 3.751);
  // Two parapet facets turn a corner above the auditorium.
  west(493.932, 318.413, () => {
    const p = new V(0, 0, 13.747),
      q = new V(12.233, 0, 16.866);
    quad(p, q, q.add(new V(0, 0, 0.358)), p.add(new V(0, 0, 0.358)), charcoal);
    quad(
      p.add(new V(0, 0, 0.353)),
      q.add(new V(0, 0, 0.353)),
      q.add(new V(0, 1.046, 0.353)),
      p.add(new V(0, 1.046, 0.353)),
      zinc,
    );
    B(12.233, 0, 16.867, 45.626, 1.052, 17.225, charcoal);
    const k = new V(q.x, 0, p.z);
    quad(p, k, q, q, glassBlue);
    for (let j = 1; j < 8; j++)
      B(p.x + j * 1.529, -0.016, p.z, p.x + j * 1.529 + 0.043, 0.134, p.z + (3.119 * j) / 8, graphite);
    curtain(12.233, 45.626, 0.041, 13.646, 16.871, 23, graphite, glassBlue, 0.044);
  });
  for (const y of [306.194, 318.433]) B(493.806, y, 8.533, 494.654, y + 0.132, 13.779, graphite);
  B(493.899, 306.198, 13.591, 494.701, 318.54, 13.803, graphite);
  south(512.087, 299.733, () => {
    B(0, 0, 13.918, 13.351, 0.163, 16.823, charcoal);
    for (let i = 0; i < 10; i++) B(i * 1.318, -0.034, 13.985, i * 1.318 + 0.102, 0.033, 16.847, graphite);
  });
}

export function rotmanSouth() {
  group('Rotman South / tiered auditorium and covered drop-off');
  theatre();
  cafe();
  lightWell();
  passage();
  shoulder();
}

// Alternating broad and narrow vertical spandrels are continuous over
// five storeys. Their rhythm wraps the two ends, including the high return.
function ribbon(width, modules, start, rows, direction) {
  const pitch = width / modules;
  const step = 3.812;
  for (let i = 0; i < modules; i++) {
    const a = i * pitch;
    const b = a + pitch;
    const narrow = a + pitch * 0.306;
    const wide = a + pitch * 0.548;
    towerStiles(a, narrow, wide, start, start + rows * step);
    B(a - 0.021, -0.032, start, a + 0.024, 0.099, start + step * rows, graphite);
    B(narrow - 0.009, -0.008, start, narrow + 0.012, 0.078, start + step * rows, zinc);
    B(wide - 0.011, -0.012, start, wide + 0.012, 0.082, start + step * rows, graphite);

    for (let j = 0; j < rows; j++) {
      const z = start + j * step;
      const code = (i * 37 + j * 17 + direction * 23) % 19;
      curtainPane(a, narrow, wide, b, z, step, code);
      // Recessed insulated spandrels and the open office strip.
      panel(a, narrow, 0.148, z, z + step, new M(i % 3 === 0 ? 0x4c6275 : 0x435566, 0.415));
      panel(narrow, wide, 0.137, z, z + step, new M(0x859baa, 0.391));
      panel(wide, b + 0.012, 0.139, z, z + 0.643, new M(0x495d6d, 0.371));
    }
  }
  for (let i = 0; i <= rows; i++) {
    const z = start + step * i;
    B(0, -0.034, z - 0.024, width, 0.124, z + 0.035, black);
  }
}

function upperFloors() {
  const x = 495.91,
    a = 292.37,
    b = 332.03;
  const start = 20.413;
  for (let j = 0; j <= 5; j++) {
    const z = start + j * 3.812;
    B(x + 0.079, a + 0.09, z - 0.13, 521.191, b - 0.053, z + 0.152, j === 5 ? zinc : charcoal);
    if (j === 5) break;
    for (let i = 0; i < 10; i++) {
      const v = a + i * 3.966;
      B(
        x + 3.489,
        v + 0.083,
        z + 0.125,
        x + 3.61,
        v + 3.953,
        z + 3.707,
        (i + j * 5) % 7 === 2 ? warm : new M(0x465667, 0.0214),
      );
      if (i > 0) B(x + 0.161, v, z + 0.141, x + 3.514, v + 0.086, z + 3.706, dove);
      if (i % 3 !== 1) upperRoom(x + 1.872, v + 1.911, z, i + j);
      if ((i + 5 * j) % 7 === 2) glowBar(x + 0.557, v + 1.797, z + 3.665, 2.643);
    }
    for (let i = 0; i < 6; i++) {
      const u = x + 5.341 + i * 3.309;
      upperRoom(u, a + 1.976, z, i + j);
      if ((j + i) % 4 !== 1) upperRoom(u, b - 2.385, z, i * j);
      if (j === 4 || (i + j) % 4 === 1) glowBar(u - 1.214, a + 1.854, z + 3.618, 2.433);
    }
    for (const v of [a + 3.41, b - 3.412])
      B(x + 3.472, v, z + 0.106, 521.09, v + 0.162, z + 3.748, new M(0x4a5d69, 0.0214));
    B(517.183, a + 3.415, z + 0.13, 517.311, b - 3.349, z + 3.752, new M(0x435469, 0.0214));
  }
  west(x, b, () => ribbon(b - a, 20, start, 5, 0));
  south(x, a, () => ribbon(25.31, 13, start, 5, 1));
  north(521.22, b, () => ribbon(25.31, 13, start, 5, 2));
  east(521.22, a, () => ribbon(b - a, 20, start, 5, 3));
  // Shorter zinc service volume on the side lane, level with the eighth
  // floor. Its blank strips are the mechanical shafts, not copied office bays.
  B(521.197, 299.759, 16.754, 525.392, 332.136, 35.804, graphite);
  for (let j = 0; j < 5; j++) {
    const z = 16.814 + j * 3.791;
    for (let i = 0; i < 22; i++) {
      const y = 299.837 + i * 1.463;
      const c = [0, 2, 1, 0, 0, 2, 0][i % 7];
      B(525.381, y, z, 525.461, y + 1.439, z + 3.756, [charcoal, zinc, graphite][c]);
      if (i > 6 && i < 16 && j < 4)
        for (let k = 0; k < 8; k++)
          B(525.428, y, z + 1.431 + k * 0.131, 525.589, y + 1.437, z + 1.472 + k * 0.131, lead);
    }
  }
  south(521.197, 299.759, () => {
    for (let i = 0; i < 7; i++)
      B(i * 0.597, -0.057, 16.703, i * 0.597 + 0.576, 0.086, 35.799, i % 2 ? charcoal : zinc);
  });
  B(521.081, 299.649, 35.767, 525.53, 332.197, 35.939, zinc);
}

function penthouse() {
  const h = 39.609;
  for (const x of [495.897, 521.121]) B(x, 292.348, h, x + 0.129, 332.071, h + 0.229, graphite);
  for (const y of [292.348, 331.959]) B(495.906, y, h, 521.11, y + 0.121, h + 0.226, graphite);
  officeRoof();
}

export function rotmanTower() {
  group('Rotman South / fifth-floor terrace and projecting glass tower');
  terrace();
  upperFloors();
  penthouse();
}
