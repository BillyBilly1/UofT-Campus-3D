import { planting, Yew } from '../landscape/house-flora.js';
import { harbordWest } from './harbord-west.js';
import { flights, tread, sill, foot, width } from '../../../simulation/campus/wilson.js';
import { M, group, block, scene } from '../../../engine/geometry/context.js';
import { entrances } from './portals.js';
import { crescent } from './crescent.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, rod, ring, pole } from '../core/geometry.js';
import { emitter, place, Dice } from '../buildings/design.js';
import { glazing, upperPane } from '../buildings/interiors.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';

// N approach on service way 1461353594. Municipal upper perimeter 137794.
// Clip 174, northbound 188–216 s. Clearances, pipe diameters, window and
// column spacing are estimates based on nearby cars and the surveyed span.
const stone = new M(0x928a78, 0.0214),
  shade = new M(0x524f47, 0.0214);
const brick = new M(0x784536, 0.0215),
  iron = new M(0x373b3b, 0.32);
const zinc = new M(0x9a9a91, 0.62),
  amber = new M(0xe0ac2b, 0.31);
const asphalt = new M(0x625f5c, 0.0213),
  paint = new M(0xb58836, 0.12);

function shell() {
  B(350.07, -224.99, 4.28, 357.5, -205.78, 9.44, brick);
  B(350.04, -225.008, 4.16, 357.53, -205.73, 4.28, shade);
  B(350.01, -225.048, 9.41, 357.56, -205.71, 9.53, iron);
  B(357.48, -224.61, 4.18, 359.91, -205.82, 4.35, shade);
  for (const [y, s] of [
    [-225, -1],
    [-205.77, 1],
  ]) {
    const x = 353.71;
    B(x - 0.57, y, 6.13, x + 0.57, y + 0.063 * s, 8.63, shade);
    B(x - 0.48, y + 0.064 * s, 6.18, x + 0.48, y + 0.083 * s, 8.56, new M(0x522e2c, 0.21));
    B(x - 0.29, y + 0.084 * s, 7.29, x - 0.12, y + 0.116 * s, 7.34, zinc);
    B(x - 0.6, y + 0.018 * s, 6.09, x + 0.6, y + 0.155 * s, 6.17, zinc);
    B(x - 0.224, y + 0.003 * s, 4.43, x + 0.224, y + 0.041 * s, 4.64, new M(0xdad6c6));
    for (let j = 0; j < 4; j++)
      B(x - 0.16 + 0.09 * j, y + 0.041 * s, 4.49, x - 0.113 + 0.09 * j, y + 0.045 * s, 4.56, iron);
    const barY = y - 0.582 * s;
    rod(new V(351.77, barY, 3.76), new V(355.65, barY, 3.76), 0.061, amber, 10);
    for(let i=0;i<11;i++){
      const u=351.831+i*0.352;
      rod(new V(u,barY,3.76),new V(u+0.17,barY,3.76),0.063,iron,9);
    }
    for (const a of [352.04, 355.38]) pole(a, barY, 3.79, 4.17, 0.012, zinc, 6);
  }
  // Exposed beams, the secondary joists under the slab and the grid of
  // square columns. Left-hand switch rooms are enclosed below the bridge.
  for (const x of [350.26, 352.83, 355.44, 357.32]) B(x - 0.093, -224.9, 4.025, x + 0.093, -205.79, 4.17, iron);
  for (let i = 0; i <= 4; i++) {
    const y = -224.56 + i * 4.615;
    B(350.04, y - 0.253, 0.096, 350.65, y + 0.264, 4.176, stone);
    B(350.03, y - 0.276, 0.091, 350.674, y + 0.286, 0.332, shade);
    B(350.05, y - 0.177, 3.973, 357.52, y + 0.177, 4.164, shade);
    B(350.04, y - 0.209, 3.91, 357.54, y + 0.209, 3.973, iron);
    if (i === 4) continue;
    B(350.88, y + 1.653, 4.026, 351.201, y + 2.893, 4.16, iron);
    B(350.917, y + 1.707, 4.006, 351.164, y + 2.864, 4.026, new M(0xe1e5d8, 2.7));
    emitter(new V(351.04, y + 2.29, 3.93), 6.8, 11.7, 0xf0f7fe);
    if (i === 0) continue;
    B(350.025, y + 0.21, 0.11, 350.402, y + 4.44, 4.16, shade);
    for (let j = 0; j < 4; j++) {
      const b = y + 0.302 + j * 1.009;
      const rust = new M([0x753f32, 0x773d31, 0x66332c, 0x72392b][(i + j) % 4], 0.23);
      B(350.4, b, 0.217, 350.454, b + 0.997, 3.64, rust);
      B(350.398, b, 0.171, 350.415, b + 0.997, 0.215, new M(0xc56531, 1.3));
      for (const z of [0.36, 2.96]) B(350.45, b + 0.029, z, 350.497, b + 0.079, z + 0.16, iron);
      const h = b + (j % 2 ? 0.126 : 0.882);
      rod(new V(350.532, h, 1.232), new V(350.532, h, 1.481), 0.012, zinc, 6);
      for (const z of [1.232, 1.481]) rod(new V(350.452, h, z), new V(350.539, h, z), 0.011, zinc, 6);
      if (j % 2 === 0) {
        B(350.455, b + 0.352, 1.384, 350.46, b + 0.579, 1.673, new M(0xd7cfb5));
        B(350.461, b + 0.373, 1.596, 350.465, b + 0.553, 1.65, new M(0x9b291d));
        for (let k = 0; k < 3; k++)
          B(350.461, b + 0.376, 1.439 + 0.032 * k, 350.465, b + 0.54 - 0.016 * k, 1.447 + 0.032 * k, iron);
      }
    }
  }
}

function utilityPipes() {
  // The eastern brick laboratory, roller shutter and lit deep-set windows.
  B(359.678, -225.02, 0.109, 359.931, -205.66, 4.261, brick);
  B(359.588, -225.05, 0.103, 359.692, -205.62, 0.416, shade);
  B(359.579, -217.043, 0.173, 359.688, -213.889, 3.03, shade);
  for (let j = 0; j < 49; j++) {
    const z = 0.222 + j * 0.055;
    B(359.542, -216.923, z, 359.589, -213.984, z + 0.053, new M(0xb5ae94, 0.33));
  }
  for (const y of [-224.37, -210.76, -208.59]) {
    B(359.57, y, 0.618, 359.683, y + 1.826, 2.974, new M(0xd8ac77, 0.99));
    for (let j = 0; j < 7; j++) {
      const b = y + 0.27 * j;
      B(359.485, b, 0.631, 359.553, b + 0.136, 2.946, new M(j % 2 ? 0x866c55 : 0x987f65));
    }
    face(new V(359.416, y + 1.831, 0.614), Y.scale(-1.831), Z.scale(2.37), glazing(upperPane));
    for (const z of [0.599, 1.811, 2.96]) B(359.382, y, z, 359.67, y + 1.83, z + 0.045, zinc);
    for (const a of [y, y + 0.903, y + 1.793]) B(359.374, a, 0.6, 359.672, a + 0.04, 3.004, zinc);
  }
  B(357.372, -226.548, 0.12, 359.664, -224.519, 0.317, stone);
  for (let j = 0; j < 2; j++) {
    const x = 358.169 + 0.584 * j,
      y = -225.693,
      z = 3.26 + 0.093 * j;
    pole(x, y, 0.312, z - 0.465, 0.195, zinc, 12);
    for (const h of [0.43, 1.67, 2.701]) pole(x, y, h, h + 0.063, 0.21, iron, 12);
    const curve = (t) => new V(x, y + 0.465 * (1 - Math.cos(t)), z - 0.465 * (1 - Math.sin(t)));
    for (let k = 0; k < 7; k++) rod(curve((k * Math.PI) / 14), curve(((k + 1) * Math.PI) / 14), 0.195, zinc, 12);
    rod(curve(Math.PI / 2), new V(x, -205.317, z), 0.195, zinc, 12);
    const bend = (t) => new V(x, -205.317+0.465*Math.sin(t), z-0.465*(1-Math.cos(t)));
    for(let k=0;k<7;k++)rod(bend(k*Math.PI/14),bend((k+1)*Math.PI/14),0.195,zinc,12);
    pole(x,-204.852,0.094,z-0.465,0.195,zinc,12);
    for(const h of [0.285,1.607,2.473])pole(x,-204.852,h,h+0.066,0.21,iron,12);
    for (let k = 0; k < 12; k++) {
      const b = y + 0.612 + k * 1.717;
      rod(new V(x, b, z), new V(x, b + 0.041, z), 0.209, iron, 12);
      if (k % 3 === 1) pole(x, b, z + 0.181, 4.21, 0.023, zinc, 6);
    }
  }
  rod(new V(357.96, -224.69, 3.382), new V(357.96, -206.78, 3.382), 0.038, amber, 8);
  for (const [x, y] of [
    [357.52, -224.733],
    [357.52, -225.538],
    [357.52, -226.348],
    [358.16, -226.348],
    [358.815, -226.348],
    [359.461, -226.348],
  ]) {
    pole(x, y, 0.308, 1.436, 0.084, amber, 10);
    pole(x, y, 0.31, 0.371, 0.138, shade, 10);
    pole(x, y, 1.437, 1.47, 0.076, new M(0xc28f20), 10);
  }
  for (const y of [-206.76, -205.36, -203.98]) pole(357.22, y, 0.156, 1.114, 0.034, iron, 8);
  for (const z of [0.566, 1.114]) {
    rod(new V(357.22, -206.76, z), new V(357.22, -203.98, z), 0.034, iron, 8);
    rod(new V(357.22, -203.98, z), new V(359.62, -203.98, z), 0.034, iron, 8);
  }
  block(357.185, -206.76, 357.255, -203.94);
  block(357.21, -204.015, 359.62, -203.94);
}

function serviceGround() {
  B(349.58, -239.62, 0.111, 359.675, -197.02, 0.172, asphalt);
  B(344.204, -240.162, 0.11, 349.58, -225.43, 0.172, new M(0x666360, 0.0213));
  for (const x of [350.89, 354.56]) {
    B(x - 0.285, -235.964, 0.171, x + 0.285, -235.454, 0.181, iron);
    for (let i = 0; i < 11; i++) B(x - 0.263 + i * 0.048, -235.927, 0.18, x - 0.244 + i * 0.048, -235.498, 0.186, zinc);
  }
  pole(353.01, -235.739, 0.168, 0.181, 0.349, iron, 28);
  ring(new V(353.01, -235.739, 0.183), X, Y, 0.315, 0.011, zinc, 28);
  for (let j = -6; j <= 6; j++) {
    const b = 0.046 * j,
      d = Math.sqrt(0.093 - b * b);
    B(353.004 + b, -235.739 - d, 0.181, 353.016 + b, -235.739 + d, 0.187, new M(0x696560, 0.34));
  }
  // A stationary vehicle and cabinet appear at the west loading door
  // at 188–198 s. Keep the required turning clearance through the drive.
  place(new V(347.305, -227.212, 0.174), X.scale(-1), () => car(0, 0, 0xd9d8ce, true));
  scene.obstacles.pop();
  block(344.911, -228.24, 349.699, -226.184);
  B(346.79, -225.973, 0.17, 348.431, -224.707, 2.42, new M(0x344956, 0.32));
  B(346.758, -226.012, 2.416, 348.479, -224.686, 2.493, zinc);
  for (let j = 0; j < 14; j++) B(346.824 + j * 0.112, -225.996, 0.28, 346.86 + j * 0.112, -225.968, 2.375, iron);
  for (const x of [348.807, 349.745]) pole(x, -225.679, 0.16, 1.08, 0.068, amber, 8);
  for (let j = 0; j < 7; j++) {
    const x = 349.794 + 0.027 * j;
    B(x, -226.413, 0.171, x + 0.018, -225.995, 0.183, paint);
  }
  const diced = new Dice(137794);
  let origin = new V(351.47, -238.49, 0.1798);
  for (let j = 0; j < 43; j++) {
    const next = origin.add(new V(diced.sample(-0.098, 0.193), diced.sample(0.18, 0.501), 0));
    const edge = X.scale(diced.sample(0.008, 0.022));
    quad(origin, origin.add(edge), next.add(edge), next, new M(0x302f2a));
    origin = next;
  }
  for (let j = 0; j < 4; j++) {
    const a = new V(352.86 + 0.116 * j, -238.902 + j * 0.872, 0.181);
    for (const s of [-1, 1]) face(a, new V(s * 0.155, -0.308, 0), X.scale(0.041), new M(0xb3442d));
  }
  for (const y of [-232.267, -231.604, -227.481]) B(344.683, y, 0.172, 349.419, y + 0.071, 0.176, paint);
  B(349.398, -232.267, 0.172, 349.472, -227.41, 0.176, paint);
  for (let i = 0; i < 6; i++)
    face(new V(344.72 + 0.69 * i, -232.204, 0.177), X.scale(0.079), new V(0.598, 0.603, 0), paint);
  for (const [x, y, tint] of [
    [358.2, -221.958, 0xd9d8ce],
    [358.15, -216.246, 0x979a99],
    [358.14, -210.493, 0x394652],
  ]) {
    place(new V(x, y, 0.174), Y, () => car(0, 0, tint, true));
    scene.obstacles.pop();
    block(x - 1.026, y - 2.394, x + 1.026, y + 2.394);
  }
}

export function access() {
  // The tall upright yew has a 30 mm woody stem under the soft hedge.
  // Preserve gaps between stems instead of blocking the whole planting bed.
  for (const { species, at, height, reach } of planting) {
    if (species !== Yew || height * 1.214 < 0.72) continue;
    const r = 0.03 * reach;
    block(at.x - r, at.y - r, at.x + r, at.y + r);
  }
  group('Ursula Franklin / covered service drive and plant rooms');
  shell();
  utilityPipes();
  serviceGround();
  group('Bahen / curved overhang, vestibule and service court');
  bahenHall();
  group('Queen’s Park Crescent West / Wellesley Street West underpass');
  crescent();
  entrances();
  terraceSteps();
  harbordWest();
  // Join the end of the Forestry arcade to the red cylinder. Survey
  // footprints 138837/138845 overlap at this joint.
  group('Forestry / stone return at the northern end of the covered walk');
  B(292.18, -35.14, 0.047, 292.67, -33.63, 4.21, new M(0xb7a38c, 0.0216));
  B(292.134, -35.13, 0.052, 292.76, -33.69, 0.543, new M(0x8c796a, 0.0216));
  B(292.121, -35.13, 3.808, 292.72, -33.62, 4.127, new M(0xc4bcaa, 0.0214));
  for (let i = 0; i < 7; ++i)
    B(292.15, -35.093, 0.98 + i * 0.407, 292.23, -33.71, 0.989 + i * 0.407, new M(0x716454, 0.0216));
}

// Clip 174, 115–142 s. The rounded upper facade overhangs the east
// entrance, revealing a second transparent return and one round column.
function bahenHall() {
  const frame = new M(0x64605c, 0.46),
    limestone = new M(0xb89e79, 0.0216);
  const warm = new M(0xffe6b4, 1.72);
  B(354.901, -308.14, 0.085, 369.911, -307.918, 7.421, new M(0xc6b990, 0.0215));
  for (let k = 0; k < 4; k++) {
    const x = 356.32 + 3.739 * k;
    B(x, -308.261, 4.314, x + 1.293, -308.138, 6.147, stone);
    B(x + 0.105, -308.279, 4.489, x + 1.176, -308.257, 6.029, new M(0xf1d1a2, 0.912));
    B(x + 0.102, -308.331, 4.408, x + 1.19, -308.277, 4.509, zinc);
    if (k % 2 === 0) {
      B(x - 0.374, -308.208, 0.168, x + 1.656, -308.141, 3.204, frame);
      B(x - 0.325, -308.217, 1.903, x + 1.599, -308.209, 3.115, new M(0x425054, 0.383));
      B(x - 0.345, -308.257, 1.824, x + 1.643, -308.203, 1.897, zinc);
    }
  }
  const span = [
    [381.29, -308.13],
    [381.46, -309.44],
    [381.97, -311.19],
    [382.73, -312.69],
    [383.74, -314.07],
    [385.12, -315.38],
    [386.54, -316.3],
    [388.26, -317.02],
    [389.77, -317.37],
    [391.34, -317.48],
    [393.11, -317.31],
    [395.41, -316.58],
    [396.98, -315.69],
    [397.69, -316.47],
  ];
  for (let j = 1; j < span.length; j++) {
    const [x, y] = span[j - 1],
      [u, v] = span[j];
    quad(new V(x, -308.08, 7.381), new V(u, -308.08, 7.381), new V(u, v, 7.381), new V(x, y, 7.381), stone);
    face(new V(x, y, 7.314), new V(u - x, v - y), Z.scale(0.136), limestone);
  }
  B(369.8, -308.15, 0.105, 397.69, -300.57, 0.191, new M(0x9f846a, 0.0214));
  B(369.8, -308.15, 7.365, 397.69, -300.57, 7.456, stone);
  B(369.801, -300.604, 0.19, 397.69, -300.374, 7.391, new M(0xc0a278, -1.42));
  B(369.72, -308.144, 0.19, 369.91, -300.49, 7.394, limestone);
  B(397.55, -316.51, 0.19, 397.72, -300.49, 7.394, limestone);
  for (const x of [373.15, 377.86, 382.57, 387.28]) {
    B(x - 1.9, -304.789, 0.189, x + 1.9, -304.177, 1.135, new M(0x876040, 0.0218));
    B(x - 1.96, -304.88, 1.135, x + 1.96, -304.101, 1.21, new M(0xd3ba89));
    for (const s of [-1, 1]) {
      const a = x + s * 1.12;
      pole(a, -304.44, 2.757, 7.36, 0.009, iron, 5);
      pole(a, -304.44, 2.56, 2.769, 0.161, warm, 12);
      pole(a, -304.44, 2.739, 2.782, 0.183, zinc, 12);
      // Empty chairs, individual steel legs and a pair of open laptops
      // at the long desks in the two-storey lobby.
      const seat = new M(x < 377 ? 0x616f75 : x < 385 ? 0x826545 : 0x695645, 0.15);
      B(a - 0.341, -303.973, 0.72, a + 0.341, -303.45, 0.803, seat);
      B(a - 0.322, -303.483, 0.788, a + 0.323, -303.403, 1.462, seat);
      for (const side of [-1, 1])
        for (const y of [-303.927, -303.496]) pole(a + 0.297 * side, y, 0.18, 0.736, 0.019, zinc, 6);
      if (s > 0 && x < 385) {
        B(a - 0.264, -304.671, 1.213, a + 0.261, -304.352, 1.253, zinc);
        B(a - 0.261, -304.673, 1.251, a + 0.261, -304.633, 1.562, frame);
        B(a - 0.148, -304.681, 1.321, a + 0.155, -304.662, 1.347, zinc);
      } else if (s < 0) {
        const colors = [0x98543a, 0x5d6f77, 0xb3ab92];
        for (let k = 0; k < (x < 380 ? 2 : 4); k++) {
          const b = 1.215 + k * 0.059;
          B(
            a - 0.154 + 0.022 * k,
            -304.613,
            b,
            a + 0.261 + 0.022 * k,
            -304.282,
            b + 0.057,
            new M(colors[k % 3], 0.0218),
          );
          B(a - 0.086 + 0.022 * k, -304.619, b + 0.022, a + 0.144 + 0.022 * k, -304.611, b + 0.036, new M(0xe4d6bc));
        }
      }
    }
    B(x - 1.884, -301.394, 5.86, x + 1.884, -301.177, 5.974, warm);
    emitter(new V(x, -305.911, 3.542), 5.68, 1.28, 0xffdea3);
  }
  for (let i = 0; i < 5; i++) {
    const x = 371.252 + 3.501 * i;
    B(x, -300.703, 1.813, x + 2.421, -300.633, 3.998, frame);
    B(x + 0.068, -300.725, 1.881, x + 2.355, -300.7, 3.932, new M(i % 2 ? 0x485665 : 0x34465a, 0.29));
    B(x + 0.151, -300.748, 3.39, x + 1.92, -300.723, 3.674, new M(0x91a8af));
    for (let j = 0; j < 7; j++)
      B(
        x + 0.17,
        -300.75,
        3.197 - 0.123 * j,
        x + 1.589 + 0.31 * Math.sin(7 * i + j),
        -300.731,
        3.22 - 0.123 * j,
        new M(0xc9c7af),
      );
  }
  for (const x of [372.25, 380.44, 387.72]) {
    pole(x, -302.46, 0.191, 7.37, 0.228, new M(0xe1dac9, 0.0214), 14);
    pole(x, -302.46, 0.19, 0.419, 0.254, zinc, 14);
  }
  for (const x of [372.91, 377.61, 382.31, 387.01]) {
    B(x - 1.63, -306.57, 6.962, x + 1.63, -306.33, 7.078, warm);
    emitter(new V(x,-306.32,5.218), 7.1, 3.963, 0xffe0b7, 2);
  }
  for (const x of [383.94, 388.59]) {
    pole(x,-309.109,0.163,1.081,0.108,zinc);
    pole(x,-309.109,0.957,1.046,0.115,warm);
  }
  const bays = 13,
    w = 19.63 / bays;
  for (let i = 0; i < bays; i++) {
    const l = 369.91 + w * i;
    for (const z of [0.21, 2.666, 4.984]) {
      face(new V(l, -308.132, z), X.scale(w), Z.scale(z < 1 ? 2.39 : 2.31), glazing());
    }
    B(l, -308.22, 0.195, l + 0.092, -307.986, 7.36, frame);
    if (i < 10) {
      for (const x of [l + 0.14, l + w - 0.082]) B(x, -308.229, 0.202, x + 0.037, -308.04, 2.596, zinc);
      B(l + 0.083, -308.226, 0.19, l + w, -308.045, 0.327, zinc);
      B(l + 0.086, -308.252, 1.124, l + w, -308.065, 1.193, zinc);
      pole(l + w - 0.214, -308.302, 0.916, 1.36, 0.023, zinc, 6);
    }
    for (const z of [2.589, 3.684, 4.923, 6.191, 7.281]) B(l, -308.21, z, l + w, -308.054, z + 0.086, frame);
  }
  for (let i = 0; i < 9; i++) {
    const y = -308.13 - i * 0.93;
    const x = 389.54 + 0.09 * i;
    face(new V(x, y, 0.218), new V(0.09, -0.93), Z.scale(7.13), glazing(upperPane));
    B(x - 0.06, y - 0.051, 0.18, x + 0.095, y + 0.051, 7.36, frame);
    B(x - 0.06, y - 0.985, 0.179, x + 0.163, y, 0.407, limestone);
    B(x - 0.06, y - 0.985, 3.434, x + 0.163, y, 3.593, frame);
    B(x + 2.35, y - 0.923, 0.19, x + 2.48, y, 7.362, new M(0xccc2a7, 0.32));
  }
  B(390.27, -316.52, 0.16, 397.61, -316.321, 7.391, limestone);
  B(390.27, -317.081, 0.09, 394.633, -316.519, 7.38, limestone);
  pole(386.838, -311.348, 0.141, 7.381, 0.397, frame, 20);
  pole(386.838, -311.348, 0.153, 0.361, 0.435, shade, 20);
  for (const x of [384.385, 387.791]) {
    pole(x, -311.59, 7.341, 7.378, 0.168, warm, 10);
    emitter(new V(x, -311.59, 7.337), 7.5, 1.43, 0xf6faff);
  }
  // The graded way continues west. Narrow joints and individual edging
  // units meet the planted south bed without a step across the path.
  B(351.14, -312.62, 0.111, 370.02, -308.205, 0.174, new M(0xb3a797, 0.0214));
  B(370.02, -318.36, 0.116, 389.725, -308.153, 0.174, new M(0x706c65, 0.0214));
  for (let j = 0; j < 65; j++) {
    const x = 351.305 + j * 0.588;
    B(x, -312.62, 0.174, x + 0.01, -308.212, 0.177, new M(0x57514a));
  }
  for (let j = 0; j < 12; j++) {
    const y = -312.606 + j * 0.368;
    B(351.155, y, 0.174, 389.69, y + 0.009, 0.1778, new M(0x61594e));
  }
  for (let k = 0; k < 3; k++) {
    const x = 362.86 + 0.752 * k;
    B(x, -308.997, 0.178, x + 0.736, -308.389, 1.429, frame);
    B(x, -309.008, 1.052, x + 0.736, -308.383, 1.347, new M(0x33322f));
    B(x + 0.109, -309.013, 1.094, x + 0.627, -309.009, 1.285, new M(0x1d1d1b));
    B(x, -309.041, 1.365, x + 0.736, -308.373, 1.47, zinc);
  }
  B(356.267, -312.751, 0.145, 369.86, -312.579, 0.561, stone);
  B(356.241, -312.78, 0.56, 369.92, -312.556, 0.622, limestone);
  B(356.267, -316.52, 0.168, 369.857, -312.753, 0.475, new M(0x576239, 0.0217));
  // The low edging gives access to the raised grass from the service
  // side. The continuous higher retaining wall still faces the entrance.
  B(355.88, -316.92, 0.075, 370.24, -316.52, 0.282, stone);
  B(355.88, -316.52, 0.075, 356.267, -312.78, 0.282, stone);
  B(369.857, -316.52, 0.075, 370.24, -312.78, 0.282, stone);
  for (let j = 1; j < 14; j++) B(355.88 + 1.025 * j, -316.92, 0.282, 355.892 + 1.025 * j, -316.518, 0.285, shade);
}

// The measured edge drops 0.65 m to the court floor. Return the four
// treads into the stone cap and finish both exposed sides.
function terraceSteps() {
  group('Wilson Hall / access to the raised planting bed');
  for (const { x, y, u, v } of flights) {
    const p = (d, s, z) => new V(x - v * d + u * s, y + u * d + v * s, z);
    const w = width / 2;
    for (let i = 0; i < 4; i++) {
      const z = sill - (i * (sill - foot)) / 4;
      const a = i === 0 ? -0.04 : i * tread,
        b = (i + 1) * tread;
      const m = new M(i % 2 ? 0xb1aaa0 : 0xaea79b, 0.0214);
      quad(p(a, -w, z), p(a, w, z), p(b, w, z), p(b, -w, z), m);
      quad(p(b, -w, z), p(b, w, z), p(b, w, 0.089), p(b, -w, 0.089), stone);
      quad(
        p(b - 0.036, -w, z + 0.004),
        p(b - 0.036, w, z + 0.004),
        p(b, w, z + 0.004),
        p(b, -w, z + 0.004),
        new M(0xbeb4a4, 0.0214),
      );
      for (const side of [-1, 1]) {
        const [l, r] = side > 0 ? [a, b] : [b, a];
        quad(p(l, w * side, 0.086), p(r, w * side, 0.086), p(r, w * side, z), p(l, w * side, z), stone);
      }
    }
  }
}
