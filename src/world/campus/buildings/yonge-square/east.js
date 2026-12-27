import { masseyHall, victorianStages, towerBase, serviceFace } from './backstage.js';
import { paramount, jewellery, hawk, metropole } from './victorian.js';
import { booth, warm, atm, rack, flasks, bureau, spa } from './windows.js';
import {
  door,
  rod,
  B,
  v,
  group,
  elevation,
  span,
  rodZ,
  tube,
  quad,
  tri,
  emitter,
  grid,
  sashRow,
  lintel,
  arch,
  coping,
  vent,
  panel,
  glazing,
  text,
  board,
  display,
  shop,
  curtain,
  counter,
  menu,
  shelving,
  flagSign,
  canopy,
  hip,
  crown,
  pediment,
  ribbon,
  M,
  slate,
  marine,
  iron,
  zinc,
  amber,
  white,
  ivory,
  ice,
  coal,
  cream,
  stone,
  brickRed,
  oak,
  lumen,
  lead,
  lamp,
  brass,
  ruby,
  red,
  mint,
  bronze,
  forest,
  ash,
  clay,
} from './parts.js';
import { shops, rect } from './plan.js';
import { mirvish, elgin } from './theatres.js';
const gold = new M(0xfacf67, 1.41),
  navy = new M(0x132d49, 0.34),
  orange = new M(0xf37931, 1.63),
  pink = new M(0xef5fa4, 1.67),
  glaze = new M(0xadd6e5, -7),
  yellow = new M(0xe6b538, 0.27),
  limestone = new M(0xc99773, 0.0212);
function pharmacy(w, h) {
  shop(0, w, 4.68, [0, 0.113, 0.227, 0.357, 0.465, 0.571, 0.68, 0.786, 0.89, 1], [0, 1], zinc, 0.5, ice);
  flasks(5.11, 8.24, 1.87, 13, 5, true);
  for (const [x, u] of [
    [9.11, 11.98],
    [14.32, 17.89],
  ]) {
    B(x, 1.07, 0.216, u, 1.78, 0.638, ivory);
    for (let y of [1.14, 1.37])
      for (let t = x + 0.118; t < u - 0.083; t += 0.213) {
        rodZ(t, y, 0.64, 0.999, 0.086, Math.sin(t * 3) > 0 ? ruby : ice, 7);
        rodZ(t, y, 0.999, 1.087, 0.046, ivory, 6);
      }
    B(x, 1.7, 0.636, u, 1.83, 2.37, marine);
    board(x, u, 1.591, 1.784, 0.457, 'SHOPPERS', ruby, white, 0.485);
  }
  flasks(11.23, 16.61, 3.614, 18, 6, true);
  counter(0.62, 4.36, 3, ice, ruby);
  B(0.08, -0.26, 3.474, 7.78, -0.041, 4.63, ruby);
  B(0.06, -0.283, 4.625, 7.8, -0.019, 4.682, lead);
  text('SHOPPERS', 3.93, -0.309, 4.145, 4.394, 0.526, white);
  text('DRUG MART', 3.93, -0.31, 3.64, 3.24, 0.157, white);
  grid(0, w, 0, 4.68, 9.58, 7, 1, stone, 0.17, 0.53, { trim: ice });
  grid(0, w, 0, 9.58, h, 14, 1, cream, 0.26, 0.73, { trim: stone, profile: 1 });
  for (let t of [4.67, 9.64, h - 0.37]) lintel(0, w, t, cream, 0.31);
  display(w / 2, -0.14, h + 4.76, w - 0.38, 9.37, 2);
  B(0.07, 0.27, h + 0.12, w, 0.71, h + 9.59, iron);
}
function squareFace() {
  span([1629, -1067.49], [1590.6, -1067.49], (w) => {
    curtain(0, w, 0.1, 0.07, 9.63, 16, 2, [1, 2, 14, 15]);
    for (let j = 0; j < 8; j++) B(j * 4.79, -0.21, 0.09, j * 4.79 + 0.33, 0.37, 9.57, stone);
    for (const x of [8.09, 15.29, 22.54, 29.36]) {
      flasks(x, x + 2.657, 0.91, 11, 5, true);
      B(x - 0.07, 0.72, 2.51, x + 2.71, 1.46, 2.77, x === 15.29 ? marine : ruby);
    }
    grid(0, w, 0, 9.62, 14.58, 26, 1, cream, 0.19, 0.65, { trim: ash, bay: 4 });
    board(w - 8.04, w, -0.31, 3.76, 1, 'SHOPPERS DRUG MART', ruby);
    lintel(0, w, 9.62, ivory, 0.26);
    lintel(0, w, 14.28, cream, 0.34);
    for (let z of [14.81, 23.98]) B(0, 0.05, z, w, 0.26, z + 0.23, lead);
    for (let i = 0; i < 8; i++) {
      let x = 1.74 + 4.84 * i;
      tube(v(x, 0.74, 22.65), v(x, 5.93, 14.56), 0.095, lead);
      B(x - 0.1, 0.44, 14.31, x + 0.1, 0.69, 24.43, iron);
    }
    display(w / 2, -0.23, 19.31, w - 0.27, 9.36, 0);
  });
}
function pub(w, h) {
  shop(0, w, 4.16, [0, 0.183, 0.394, 0.61, 0.79, 1], [3], forest, 0.56, oak);
  for (const x of [1.04, 3.23, 5.078]) booth(x, 1.59, forest, 'wood');
  for (const x of [1.11, 2.74, 4.37]) {
    rodZ(x, 3.43, 0.237, 0.78, 0.37, brass, 12, 0.638);
    rodZ(x, 3.43, 0.78, 2.447, 0.638, bronze, 12);
    rodZ(x, 3.43, 2.447, 2.97, 0.638, brass, 12, 0.217);
    rodZ(x, 3.43, 2.97, 4.1, 0.137, brass, 9);
    for (const z of [0.837, 1.86, 2.38]) rodZ(x, 3.43, z, z + 0.044, 0.662, brass, 12);
  }
  for (let x of [1.13, 2.81, 4.49]) {
    rodZ(x, 1.75, 2.64, 4.12, 0.023, brass);
    rodZ(x, 1.75, 2.45, 2.66, 0.21, lamp, 7, 0.074);
  }
  for (let i of [0, 2.6, 5.78, w - 0.21]) B(i, -0.129, 0.18, i + 0.24, 0.22, 4.19, forest);
  B(0, -0.23, 3.21, w, 0.07, 4.27, iron);
  text('RESTAURANT', 1.47, -0.269, 3.76, 2.58, 0.25, white);
  text('BREWERY', 7.53, -0.269, 3.76, 2.26, 0.25, white);
  board(2.94, 6.07, -0.38, 3.08, 1.27, '3 BREWERS', wine(), white, 0.3);
  flagSign(0.49, 0, 4.58, 1.18, 1.24, '3 BREWERS', wine());
  sashRow(0, w, 0, 4.27, h, 3, brickRed, limestone, false, 0.45, 1, 1, forest);
  for (let i = 0; i < 3; i++) {
    const x = (w * (i + 0.5)) / 3;
    for (let j = -2; j < 3; j++)
      B(x + 0.273 * j - 0.11, -0.09, 8.7, x + 0.273 * j + 0.11, 0.009, 9.08 + 0.12 * (2 - Math.abs(j)), cream);
  }
  lintel(0, w, h, forest);
  hip(0, w, 0.03, 8.1, h, h + 2.22, 0.94, 2.13);
  B(3.58, 0.59, h, 5.46, 2.71, h + 1.8, forest);
  panel(3.78, 5.23, 0.57, h + 0.12, h + 1.66, glazing());
  pediment(4.521, 0.39, h + 1.71, 1.21, 0.53, forest, zinc);
}
function wine() {
  return new M(0x821e2d, 0.27);
}
function theatreRow(id, w, h) {
  switch (id) {
    case 279:
      pharmacy(w, h);
      break;
    case 275:
      pub(w, h);
      break;
    case 273:
      shop(0, w, 3.82, [0, 0.38, 0.7, 1], [0], coal, 0.72, cream);
      counter(0.54, w - 0.21, 2.81, orange, ice);
      for (const x of [3.26, 4.4, 5.53]) {
        B(x - 0.28, 0.781, 0.22, x + 0.28, 1.12, 2.19, ivory);
        B(x - 0.251, 0.749, 1.16, x + 0.251, 0.79, 2.109, coal);
        panel(x - 0.183, x + 0.183, 0.724, 1.243, 2.036, orange);
        rod(v(x, 0.7, 1.72), v(x, 0.68, 1.72), 0.147, cream, 9);
      }
      for (let i = 0; i < 3; i++) menu(0.16 + i * 1.91, 1.97 + i * 1.91, 3.52, 1.84, 1.04, ruby, white);
      sashRow(0, w, 0, 3.82, h, 2, ivory, slate, false, 0.58, 1, 0, zinc);
      for (let x of [0.28, 2.29, 3.36, 5.34])
        for (let k = 0; k < 16; k++) B(x, -0.09, 4.62 + k * 0.175, x + 0.52, 0.02, 4.72 + k * 0.175, marine);
      board(0.07, w - 0.07, -0.24, 3.26, 1.02, 'POPEYES', coal, orange);
      flagSign(0.55, -0.24, 3.18, 0.91, 0.91, 'P', ruby);
      text('LOUISIANA KITCHEN', w / 2, -0.275, 3.32, 2.58, 0.11, orange);
      break;
    case 271:
      shop(0, w, 3.54, [0, 0.39, 0.68, 1], [0], zinc, 0.39, cream);
      B(1.95, 1.21, 0.217, w - 0.26, 1.98, 1.184, oak);
      for (let x = 2.03; x < w - 0.36; x += 0.105) B(x, 1.16, 0.271, x + 0.03, 1.281, 1.181, bronze);
      panel(1.96, w - 0.28, 1.179, 1.181, 1.607, glazing());
      for (const u of [2.58, 3.95]) {
        rodZ(u, 2.398, 0.8, 2.695, 0.047, zinc, 7);
        rodZ(u, 2.398, 1.13, 2.468, 0.174, clay, 12, 0.327);
        B(u - 0.449, 2.776, 0.828, u + 0.457, 2.934, 2.732, ash);
        for (const z of [1.2, 1.69, 2.179]) B(u - 0.382, 2.76, z, u + 0.382, 2.79, z + 0.068, orange);
      }
      menu(1.34, w - 0.26, 3.27, 1.99, 0.92, oak, white);
      B(0, 0, 3.51, w, 0.34, h, stone);
      for (let j = 0; j < 10; j++)
        for (let k = 0; k < 5; k++)
          B(
            j * 0.48,
            -0.064,
            4.36 + k * 0.77,
            j * 0.48 + 0.46,
            0.07,
            5.1 + k * 0.77,
            (j + k) % 2 ? new M(0x524d4b, 0.39) : lead,
          );
      board(0, w, -0.28, 3.07, 1.11, 'ALFORAT', forest, white);
      text('IRAQI STREET FOOD', w * 0.5, -0.31, 3.18, 2.82, 0.151, lamp);
      break;
    case 267:
      shop(0, w, 4.64, [0, 0.18, 0.35, 0.54, 0.74, 0.87, 1], [1, 2], zinc, 0.57, coal);
      for (const x of [1.476, 6.229, 7.772]) {
        B(x - 0.531, 0.916, 0.254, x + 0.531, 1.72, 1.048, iron);
        B(x - 0.539, 0.898, 1.024, x + 0.538, 1.698, 1.113, ruby);
        B(x - 0.49, 1.43, 1.106, x + 0.49, 1.557, 2.065, lead);
        panel(x - 0.438, x + 0.438, 1.409, 1.396, 1.962, x < 2 ? marine : ruby);
        for (const s of [-1, 1]) rodZ(x + s * 0.192, 1.146, 1.111, 1.223, 0.068, x < 7 ? ice : amber, 7);
      }
      shelving(5.42, 8.94, 3.76, 6, iron, [marine, ivory, ruby, coal, amber, ruby, marine, lead, ice, ivory]);
      grid(0, w, 0, 4.64, h, 6, 1, ice, 0.082, 0.22, { pane: glaze });
      for (let x of [0, w - 1.15]) B(x, -0.12, 0.19, x + 1.13, 0.44, h, ivory);
      for (let z of [3.29, h - 1.49]) {
        board(1.13, w - 1.13, -0.31, z, 1.48, '', iron);
        text('EB', 3.39, -0.34, z + 0.75, 1.61, 0.89, red);
        text('GAMES', 6.02, -0.34, z + 0.75, 3.52, 0.86, white);
      }
      display(6.64, -0.127, 7.6, 3.77, 5.34, 1);
      flagSign(0.53, -0.13, 5.26, 0.97, 2.87, 'EB', navy);
      break;
    case 263:
      mirvish(w, h);
      break;
    case 261:
      shop(0, w, 4.07, [0, 0.21, 0.39, 0.62, 0.84, 1], [2], brass, 0.85, brickRed);
      for (const x of [1.181, 6.982]) booth(x, 1.789, wine(), 'round');
      for (const x of [1.1, 2.72, 4.32, 5.93, 7.46]) hawk(x, 4.16);
      for (let x = 0.21; x < 8; x += 0.24) B(x, 3.59, 0.29, x + 0.071, 3.71, 3.87, brass);
      text('BY CHEF SANJEEV KAPOOR', 4.125, -0.448, 3.261, 3.541, 0.108, white);
      for (let i = 0; i < 4; i++) {
        const a = 0.89 + 2.09 * i;
        rodZ(a, 1.78, 2.45, 3.81, 0.026, bronze);
        rodZ(a, 1.78, 2.31, 2.58, 0.18, amber, 8, 0.11);
      }
      B(0.08, -0.39, 3.129, w - 0.09, -0.141, 4.12, coal);
      text('KHAZANA', w * 0.5, -0.417, 3.724, 4.272, 0.483, gold);
      sashRow(0, w, 0, 4.07, h, 3, brickRed, clay, true, 0.59, 1, 3, bronze);
      lintel(0, w, h, clay, 0.38, 0, true);
      menu(w - 0.98, w - 0.16, -0.17, 0.79, 1.57, wine(), gold);
      break;
    case 257:
      jewellery(w, h);
      break;
    case 253:
      paramount(w, h);
      break;
    case 247:
      // Octo Zone — claw cabinets behind the glazed storefront.
      shop(0, 9.11, 4.09, [0, 0.16, 0.34, 0.54, 0.73, 0.9, 1], [2], zinc, 0.26, lead);
      shop(9.11, w, 4.09, [0, 0.33, 0.72, 1], [0], coal, 0.37, slate);
      for (let x of [0.39, 1.38, 2.37, 5.56, 6.55, 7.54, 11.9, 12.89]) {
        B(x, 1.09, 0.22, x + 0.89, 1.94, 0.93, navy);
        B(x, 1.22, 2.16, x + 0.89, 1.94, 2.34, pink);
        for (let y of [x, x + 0.84]) B(y, 1.21, 0.91, y + 0.047, 1.95, 2.19, zinc);
        B(x, 1.06, 0.87, x + 0.89, 1.31, 0.92, pink);
        rodZ(x + 0.43, 1.154, 0.92, 1, 0.047, red);
        panel(x + 0.04, x + 0.84, 1.27, 0.94, 2.16, glazing(-8));
        for (let i = 0; i < 5; i++)
          rodZ(
            x + 0.15 + (i % 3) * 0.24,
            1.5,
            0.93 + (i > 2 ? 0.23 : 0),
            1.16 + (i > 2 ? 0.23 : 0),
            0.114,
            [mint, marine, gold, ice, pink][i],
            7,
            0.084,
          );
        rodZ(x + 0.46, 1.6, 1.71, 2.17, 0.027, iron, 5);
        for (let d of [-1, 1]) tube(v(x + 0.46, 1.6, 1.74), v(x + 0.46 + d * 0.14, 1.6, 1.55), 0.018);
      }
      emitter(v(6, 1.6, 2.61), 6.74, 2.13, 0xff81d1);
      grid(0, w, 0, 4.09, h, 7, 1, ice, 0.107, 0.196, { trim: ice, pane: glaze });
      for (let j = 0; j < 7; j++) {
        const x = (j * w) / 7;
        B(x + 0.037, -0.117, 3.283, x + w / 7 - 0.069, 0.039, 5.738, navy);
        board(
          x + 0.092,
          x + w / 7 - 0.113,
          -0.158,
          5.142,
          0.462,
          ['OCTO', 'ZONE', 'ARCADE', '247', 'GAMES', 'PRIZES', 'OCTO'][j],
          navy,
          j % 2 ? pink : mint,
          0.439,
        );
        for (let k = 0; k < 6; k++) {
          const u = x + 1.06 + 0.439 * Math.cos(k * 1.047);
          rod(
            v(u, -0.131, 4.221 + 0.432 * Math.sin(k * 1.047)),
            v(u, -0.169, 4.221 + 0.432 * Math.sin(k * 1.047)),
            0.138,
            [pink, marine, gold, mint][(k + j) % 4],
            7,
          );
        }
      }
      text('OCTO', w * 0.503, -0.256, 6.397, 5.81, 1.23, pink, 0.098);
      text('OCTO', w * 0.503, -0.243, 6.354, 5.92, 1.251, white, 0.098);
      B(0, -0.096, 2.84, 0.774, 0.294, h, ice);
      display(w * 0.5, -0.22, 12.451, w - 0.418, 5.37, 3);
      for (const q of [1.31, 5.57, 9.11, 13.67]) {
        B(q, 0.03, h - 0.18, q + 0.212, 0.453, 15.31, iron);
        tube(v(q, 0.25, 14.3), v(q, 3, h + 0.05), 0.07);
      }
      for (let k = 1; k < 6; k++) {
        let x = (k * w) / 7;
        B(x - 0.047, -0.089, 0.22, x + 0.047, 0.036, h, ice);
      }
      break;
    case 245:
      shop(0, w, 4.06, [0, 0.19, 0.44, 0.73, 1], [2], iron, 0.4, stone);
      counter(0.39, 3.84, 2.01, oak, ice);
      for (let x = 0.19; x < w; x += 0.281) B(x, -0.134, 4.371, x + 0.077, 0.013, h, coal);
      for (const x of [2.48, 5.13]) warm(x, 1.117, 3.81, 2.284, brass);
      for (let k = 0; k < 2; k++) {
        rodZ(1.12 + 1.55 * k, 3.14, 0.41, 2.42, 0.046, zinc);
        rodZ(1.12 + 1.55 * k, 3.14, 1.18, 2.25, 0.13, oak, 9, 0.27);
      }
      sashRow(0, w, 0, 4.06, h, 3, slate, ivory, false, 0.69, 1, 1, iron);
      board(0.13, w - 0.13, -0.32, 3.21, 1.1, 'ALPHAS SHAWARMA', coal, amber, 0.43);
      menu(w - 1.56, w - 0.31, -0.13, 0.62, 1.64, iron, white);
      break;
    case 243:
      shop(0, w, 3.91, [0, 0.222, 0.494, 0.725, 1], [1], iron, 0.37, oak);
      counter(0.62, w - 0.59, 2.73, clay, oak);
      for (const x of [1.032, 5.187, 6.951]) booth(x, 1.217, ruby, 'wood');
      for (let j = 0; j < 12; j++) B(0.65 + j * 0.58, 2.666, 0.483, 0.74 + j * 0.58, 2.789, 1.016, cream);
      for (let j = 0; j < 4; j++) menu(0.22 + j * 1.87, 1.97 + j * 1.87, 3.76, 2.08, 1.11, coal, lumen);
      B(0, 0.319, 3.912, w, 0.627, h, stone);
      for (let i = 0; i < 5; i++) {
        const x = 0.853 + i * 1.543;
        B(x - 0.502, 0.007, 4.441, x + 0.502, 0.324, 6.44, iron);
        panel(x - 0.453, x + 0.453, -0.008, 4.49, 6.394, glazing());
        B(x - 0.459, -0.032, 5.952, x + 0.459, 0.088, 6.007, ash);
      }
      B(0.045, -0.114, 7.011, w - 0.043, 0.416, h - 0.394, coal);
      for (let j = 0; j < 24; j++) B(0.07, -0.167, 7.08 + j * 0.133, w - 0.069, 0.181, 7.117 + j * 0.133, lead);
      lintel(0, w, h, stone, 0.238);
      board(0.09, w - 0.09, -0.319, 3.026, 1.313, 'BURGER KING', ruby, white, 0.394);
      for (let q of [0.42, w - 0.45]) rod(v(q, -0.301, 3.696), v(q, -0.415, 3.696), 0.287, ivory, 14);
      break;
    case 241:
      metropole(w, h);
      break;
    case 239:
      shop(0.122, 2.155, 3.893, [0, 0.122, 0.894, 1], [1], coal, 0.862, iron);
      B(0.169, 1.962, 0.224, 2.107, 2.129, 3.053, navy);
      B(0, -0.117, 3.202, 2.356, 0.436, 4.298, stone);
      board(0.124, 2.259, -0.287, 2.989, 0.534, 'INBLACK', navy, white, 0.509);
      board(0.35, 2.053, -0.177, 2.55, 0.441, 'ESCAPE ROOM', navy, white, 0.367);
      shop(2.231, w - 0.054, 4.457, [0, 0.279, 0.557, 0.816, 1], [1], zinc, 0.83, ivory);
      rack(2.367, 3.851, 1.46, [ruby, coal, pink, iron, ruby, ivory], 1.939);
      for (const [l, r] of [[2.236, 3.988], [5.818, w - 0.069]]) panel(l, r, 0.276, 0.395, 1.367, slate);
      shelving(5.923, 8.26, 1.98, 5, stone, [ivory, coal, amber, ruby, marine]);
      B(0, 0, 4.31, w, 0.41, h, stone);
      B(0.103, -0.298, 4.04, w - 0.13, 0.128, 5.212, coal);
      text('EST', 0.886, -0.332, 4.813, 0.612, 0.228, ivory);
      text('1972', 0.886, -0.332, 4.464, 0.912, 0.261, ivory);
      text('STAG SHOP', 5.071, -0.332, 4.64, 6.351, 0.837, pink);
      B(0.286, -0.117, 5.302, w - 0.304, 0.217, 11.131, coal);
      text('STAG SHOP', 4.347, -0.152, 10.084, 4.796, 0.714, pink);
      for (let i = 0; i < 4; i++) {
        const z = 7.107 + i * 0.814;
        for (const s of [-1, 1]) {
          const u = w / 2 + s * 3.276, c = w / 2 + s * 0.121;
          const paint = [pink, marine, mint, amber][i];
          quad(v(c, -0.164, 8.156 - s * 0.041), v(u, -0.164, z - s * 0.248), v(u, -0.164, z + s * 0.248), v(c, -0.164, 8.156 + s * 0.041), paint);
          for (let j = 0; j < 5; j++) {
            const p = t => v(u + Math.sin(t * Math.PI * 0.4) * 0.432, -0.197, z + Math.cos(t * Math.PI * 0.4) * 0.432);
            tri(v(u, -0.197, z), p(j + 2), p(j), ivory);
          }
        }
      }
      text('CELEBRATING SINCE 1972', 4.363, -0.169, 5.934, 6.601, 0.346, ivory);
      lintel(0, w, h, cream, 0.313);
      break;
    case 237:
      shop(0, w, 4.01, [0, 0.2, 0.4, 0.59, 0.78, 1], [1], brass, 0.96, iron);
      counter(0.49, w - 0.38, 2.54, oak, cream);
      grid(0, w, 0.13, 4.01, h, 4, 3, iron, 0.088, 0.336, { trim: bronze, pane: glaze });
      for (const x of [0.996, 4.906, 6.747, 8.458]) {
        booth(x, 1.481, brickRed, 'hot');
        warm(x, 1.322, 3.86, 2.397, ruby);
      }
      B(0.074, -0.146, 4.12, w - 0.061, 0.19, 7.34, ivory);
      text('HAIDILAO', 4.721, -0.193, 5.934, 5.09, 0.92, ruby);
      text('HOT POT', 4.721, -0.194, 4.93, 2.78, 0.441, brickRed);
      B(0.06, 0, 4.17, 0.58, 0.52, h, new M(0x983122));
      board(0.1, w - 0.11, -0.27, 3.22, 0.91, 'HAIDILAO HOT POT', ruby);
      flagSign(0.19, -0.33, 5.37, 1.07, 3.13, 'HDL', ruby);
      lintel(0, w, h, brickRed);
      break;
  }
}
function redStore(w, h, n, side) {
  const pitch = w / n;
  for (let j = 0; j < n; j++) {
    const l = j * pitch,
      r = l + pitch,
      x = (l + r) / 2;
    shop(
      l + 0.26,
      r - 0.26,
      4.77,
      [0, 0.29, 0.7, 1],
      side ? (j === 0 ? [1] : []) : j === 0 || j === n - 1 ? [1] : [],
      iron,
      0.67,
      oak,
    );
    B(l - 0.22, -0.12, 0.07, l + 0.29, 0.61, 8.77, brickRed);
    for (let t of [0.39, 0.61, 4.61, 7.86, 8.37]) B(l - 0.31, -0.185, t, l + 0.35, 0.73, t + 0.14, limestone);
    spa(l, r, j, side);
    for (let k = 1; k < 17; k++) {
      const z = 8.851 + k * 0.503;
      B(l - 0.083, -0.07, z, l + 0.082, 0.124, z + 0.219, k % 2 ? clay : brickRed);
    }
    grid(l + 0.29, r - 0.22, 0, 4.77, 8.5, 3, 1, clay, 0.128, 0.39, { trim: bronze });
    if (j === 0 || (!side && j === n - 1))
      board(
        l + 0.29,
        r - 0.22,
        -0.21,
        4.03,
        0.71,
        side || j ? 'SWEAT AND TONIC' : 'URBAN OUTFITTERS',
        iron,
        white,
        0.39,
      );
    if (j % 2 === 0) emitter(v(l, -0.33, 8.22), 8.4, 3.9, 0xffb566);
  }
  sashRow(0, w, 0, 8.5, 17.87, n, brickRed, clay, true, 0.61, 3, 2, bronze);
  sashRow(0, w, 0, 17.87, h, n * 2, brickRed, clay, false, 0.52, 1, 1, lead);
  lintel(0, w, 8.62, limestone, 0.36);
  lintel(0, w, 17.96, clay, 0.32);
  lintel(0, w, h, brickRed, 0.41, 0, true);
  for (let j = 0; j < n; j++) {
    let x = (j + 0.5) * pitch;
    arch(x, -0.07, 16.46 - 0.305 * pitch, 0.305 * pitch + 0.25, 0.14, 0.08, clay);
    B(x - 0.306 * pitch, -0.121, 12.88, x + 0.306 * pitch, 0.36, 13.22, limestone);
  }
}
function shuter(id, w, h) {
  switch (id) {
    case 221:
      shop(0, w, 4.11, [0, 0.16, 0.29, 0.48, 0.66, 0.8, 1], [1, 4], zinc, 0.42, stone);
      bureau(3.318, 2.808, ivory);
      bureau(6.293, 2.361, oak);
      for (const x of [8.8, 13.65]) B(x - 0.22, 0.4, 0.246, x + 0.22, 1.11, 3.38, stone);
      B(9.047, 3.131, 0.23, 13.376, 3.43, 3.521, lead);
      for (let x = 10; x < 13; x += 0.319) B(x, 3.092, 0.24, x + 0.062, 3.171, 3.52, bronze);
      board(0, 8.11, -0.23, 3.37, 1.04, 'EASYFINANCIAL', ivory, forest);
      board(8.17, w, -0.27, 3.43, 0.72, '221', lead, ivory);
      sashRow(0, w, 0, 4.41, 7.71, 5, stone, cream, false, 0.59, 2, 1, zinc);
      sashRow(0, w, 0, 7.71, h, 5, ivory, stone, false, 0.47, 1, 1, zinc);
      lintel(0, w, h, cream);
      break;
    case 211:
      shop(0, 6.36, 4.24, [0, 0.42, 0.71, 1], [1], iron);
      shop(6.36, 11.09, 4.24, [0, 0.45, 1], [1], zinc);
      shop(11.09, 18.31, 4.24, [0, 0.24, 0.5, 0.77, 1], [0], ice);
      board(11.12, 18.28, -0.237, 3.19, 1.04, 'CIRCLE K', ruby);
      B(11.13, -0.28, 3.16, 18.26, -0.19, 3.26, orange);
      flasks(13.67, 17.914, 1.428, 15, 4, true);
      for (let x = 13.341; x < 17.846; x += 1.059) {
        B(x, 3.12, 0.231, x + 0.913, 3.66, 2.649, iron);
        panel(x + 0.053, x + 0.85, 3.064, 0.523, 2.331, glaze);
        B(x + 0.066, 3.06, 2.301, x + 0.83, 3.114, 2.436, lumen);
      }
      for (const x of [1.18, 5.005]) {
        B(x - 0.42, 1.18, 0.21, x + 0.42, 3.916, 1.057, lead);
        B(x - 0.474, 1.11, 1.057, x + 0.474, 3.96, 1.141, ice);
        tube(v(x, 0.837, 1.446), v(x, 4.01, 1.446), 0.043, zinc);
        for (const y of [1.321, 3.141]) rodZ(x, y, 1.13, 1.449, 0.042, zinc, 6);
      }
      board(0.72, 5.91, 0.127, 2.842, 0.326, '1 YONGE UNIVERSITY', yellow, iron, 0.49);
      for (let x = 6.88; x < 10.65; x += 0.64) B(x, 2.813, 0.22, x + 0.126, 3.173, 3.69, oak);
      B(7.12, 1.67, 0.23, 8.39, 2.31, 0.616, ash);
      board(23.41, 25.81, 0.341, 2.351, 0.483, 'MAGIC TAILOR', ivory, iron, 0.343);
      shop(18.31, w, 4.24, [0, 0.2, 0.47, 0.76, 1], [1], iron);
      board(19.04, 24.75, -0.28, 3.24, 0.74, 'CLUTCH VAPE', iron, ice);
      board(0.22, 6.24, -0.18, 3.38, 0.67, 'TTC QUEEN', coal);
      board(6.45, 11.04, -0.31, 3.33, 0.77, '215', zinc);
      board(24.78, w, -0.24, 3.27, 0.6, '211', coal);
      shelving(21.8, 25.1, 2, 5, iron, [navy, cream, oak, marine]);
      for (let j = 0; j < 6; j++)
        sashRow(
          0,
          w,
          0,
          4.24 + j * 3.298,
          7.538 + j * 3.298,
          7,
          clay,
          limestone,
          j === 5,
          0.66,
          j % 2 ? 3 : 2,
          1,
          bronze,
        );
      lintel(0, w, h, brickRed, 0.39, 0, true);
      for (let x = 0; x <= w; x += w / 7) B(x - 0.17, -0.18, 4.16, x + 0.14, 0.24, h - 0.25, brickRed);
      break;
    case 207:
      shop(0, w, 4.21, [0, 0.155, 0.35, 0.52, 0.68, 0.86, 1], [1, 5], iron, 0.55, bronze);
      bureau(1.49, 3.173, bronze);
      for (const x of [6.749, 8.597, 10.48]) booth(x, 1.562, navy, 'wood');
      flasks(6.01, 10.973, 3.678, 18, 4);
      for (const x of [1.29, 4.382, 6.769, 8.626, 10.497]) warm(x, 1.32, 4.036, 2.384, x > 6 ? brass : ice);
      menu(5.58, 6.36, -0.19, 0.8, 1.49, wine(), lamp);
      board(5.57, w - 0.14, -0.23, 3.37, 0.81, 'FIRKIN ON YONGE', navy);
      canopy(0.23, 5.36, -0.02, 3.26, 1.28, zinc);
      board(0.31, 5.26, -0.22, 3.49, 0.71, 'YONGE SUITES', iron);
      grid(0, w, 0, 4.21, h, 6, 11, ash, 0.1, 0.73, {
        trim: ice,
        bay: 3,
        profile: 1,
        pane: glaze,
        breaks: [1, 5],
      });
      for (let i = 0; i < 2; i++) B(0.31 + i * 4, -0.09, 4.21, 0.83 + i * 4, 0.39, 29.74, ice);
      break;
  }
}
// 197 Yonge. The restored elevation has three separate short flights,
// a double-height inner door light and a continuous stone spandrel.
// The adjacent glazed pavilion is a separate building.
function commerce(w, h) {
  const middle = w / 2,
    pale = new M(0xd1bf9f, 0.0214),
    mid = new M(0xad9677, 0.0216),
    carved = new M(0x987e60, 0.0216),
    plaque = new M(0x5d473b, 0.32),
    metal = new M(0x413831, 0.44);
  const cornice = 10.624;
  B(0, 4.989, 0.23, w, 5.171, h, pale);
  B(0, 0.031, 0.103, w, 5.121, 0.197, mid);
  B(0, 1.594, 0.186, w, 5.126, 1.132, mid);
  B(0, 0.572, 10.513, w, 5.126, 10.89, mid);
  for (const s of [-1, 1]) {
    const x = middle + s * 1.882, pier = middle + s * (middle - 1.108);
    B(pier - 1.102, -0.037, 0.194, pier + 1.102, 2.852, cornice, pale);
    B(pier - 1.123, -0.081, 0.204, pier + 1.123, 2.123, 1.057, mid);
    const frame = (r, d, bottom, top, t, paint) => {
      for (const u of [pier - r, pier + r - t]) B(u, d, bottom, u + t, -0.018, top, paint);
      for (const z of [bottom, top - t]) B(pier - r, d, z, pier + r, -0.012, z + t, paint);
    };
    frame(1.051, -0.167, 1.353, 10.105, 0.218, pale);
    frame(0.836, -0.123, 1.566, 9.919, 0.109, mid);
    frame(0.725, -0.158, 1.688, 9.801, 0.119, pale);
    frame(0.607, -0.092, 1.793, 9.678, 0.055, mid);
    frame(0.548, -0.071, 1.853, 9.612, 0.079, pale);
    for (let j = 0; j < 12; j++) {
      const z = 1.91 + 0.671 * j;
      for (const u of [pier - 1.039, pier + 0.844]) panel(u, u + 0.193, -0.179, z, z + 0.012, mid);
    }
    for (const [z, t, r] of [[1.032, 1.169, 1.153], [1.173, 1.337, 1.125],
      [10.039, 10.227, 1.117], [10.219, 10.469, 1.154], [10.489, 10.67, 1.214]]) {
      B(pier - r, -0.171 - (r - 1.102), z, pier + r, 1.997, t, z > 10 ? pale : mid);
    }
    B(pier - 0.513, -0.194, 2.142, pier + 0.513, 0.039, 3.235, bronze);
    B(pier - 0.484, -0.221, 2.171, pier + 0.484, -0.163, 3.216, plaque);
    B(pier - 0.548, -0.287, 3.221, pier + 0.548, -0.017, 3.277, brass);
    for (const [label, z, width, height] of [['THE', 2.874, 0.211, 0.072],
      ['MASSEY', 2.697, 0.826, 0.139], ['TOWER', 2.518, 0.549, 0.102]]) {
      text(label, pier, -0.253, z, width, height, pale);
    }
    for (const dx of [-0.443, 0.443])
      for (const z of [2.21, 3.166]) rod(v(pier + dx, -0.243, z), v(pier + dx, -0.271, z), 0.019, brass, 6);
    B(x - 0.803, -0.113, 0.201, x + 0.803, 1.677, 0.997, mid);
    B(x - 0.849, -0.196, 0.993, x + 0.849, 1.628, 1.11, pale);
    crown(x, 0.653, 1.106, 0.548, cornice, pale, true);
    for (const dx of [-0.456, 0.456]) {
      const X = x + dx;
      rod(v(X, 0.079, 10.257), v(X, -0.137, 10.257), 0.272, mid, 19);
      const curl = j => v(X + (0.251 - j * 0.006) * Math.cos(j * 0.34), -0.169, 10.257 + (0.251 - j * 0.006) * Math.sin(j * 0.34));
      for (let i = 0; i < 36; i++) tube(curl(i), curl(i + 1), 0.029, pale);
    }
    for (const a of [pier - 0.524, pier + 0.524]) {
      B(a - 0.148, -0.143, 14.083, a + 0.148, 0.448, 15.347, mid);
      B(a - 0.208, -0.241, 15.146, a + 0.208, 0.368, 15.414, pale);
      rod(v(a, -0.116, 14.971), v(a, -0.262, 14.971), 0.195, pale, 12);
    }
    B(pier - 0.564, -0.341, 10.79, pier + 0.564, -0.022, 11.91, mid);
    B(pier - 0.501, -0.374, 10.873, pier + 0.501, -0.108, 11.846, pale);
    text(s < 0 ? 'EST' : 'ERECTED', pier, -0.402, 11.545, 0.743, 0.138, carved);
    text(s < 0 ? '1867' : '1905', pier, -0.409, 11.217, 0.677, 0.205, carved);
    for (const sign of [-1, 1]) {
      const u = pier + sign * 0.599;
      rodZ(u, -0.309, 10.719, 11.983, 0.122, pale, 8, 0.158);
      for (const z of [10.716, 11.942]) rod(v(u, -0.314, z), v(u, -0.481, z), 0.178, mid, 12);
      tube(v(pier, -0.393, 10.247), v(u, -0.392, 10.764), 0.088, mid);
    }
  }
  // The steps run across all three intercolumniations. Window stonework
  // is recessed behind their landings, clear of the free-standing shafts.
  for (let j = -1; j <= 1; j++) {
    const x = middle + 3.601 * j, k = j ? 1.316 : 1.082;
    for (let i = 0; i < 6; i++) {
      const y = 0.026 + i * 0.261, z = 0.363 + i * 0.154;
      B(x - k, y, 0.186, x + k, 1.634, z, stone);
      B(x - k, y - 0.036, z - 0.063, x + k, y + 0.171, z + 0.003, pale);
    }
    for (const s of [-1, 1]) {
      const u = x + s * (k - 0.074);
      for (const t of [0.136, 1.386]) rodZ(u, t, 0.293 + t * 0.588, 1.17 + t * 0.59, 0.025, metal, 7);
      tube(v(u, 0.133, 1.241), v(u, 1.387, 1.989), 0.032, metal);
      tube(v(u, 1.387, 1.989), v(u, 1.924, 1.989), 0.031, metal);
    }
    const width = j ? 1.781 : 1.822, a = x - width, b = x + width, r = j ? 1.088 : 0.893;
    B(a, 2.413, 1.104, b, 2.978, j ? 2.097 : 1.157, mid);
    for (const q of [a, x + r]) B(q, 2.456, 1.149, q + width - r, 3.046, 10.54, pale);
    for (const [z, top] of [[4.211, 5.086], [6.849, 7.846], [9.256, 10.542]]) {
      B(a, 2.187, z, b, 2.911, top, pale);
      B(a - 0.017, 2.091, top - 0.129, b + 0.016, 2.572, top + 0.014, mid);
      B(a, 2.122, z, b, 2.527, z + 0.106, mid);
    }
    B(x - 0.911, 2.137, 4.441, x + 0.911, 2.201, 4.83, mid);
    B(x - 0.854, 2.114, 4.512, x + 0.854, 2.196, 4.781, pale);
    for (let n = 0; n < 9; n++) {
      const u = x - 1.347 + 0.329 * n;
      rod(v(u, 2.152, 7.307), v(u, 2.043, 7.307), 0.122, mid, 8);
      rod(v(u, 2.021, 7.307), v(u, 1.995, 7.307), 0.061, pale, 6);
    }
    B(x - 0.152, 1.947, 7.046, x + 0.152, 2.374, 7.672, pale);
    B(x - 0.199, 1.891, 7.531, x + 0.199, 2.374, 7.688, mid);
    for (const [z, top, upper] of [[j ? 2.109 : 3.314, 4.249, false], [5.077, 6.864, false], [7.841, 9.287, true]]) {
      const l = upper ? 1.268 : r;
      B(x - l - 0.094, 3.29, z, x + l + 0.094, 3.44, top, upper ? iron : j ? plaque : metal);
      panel(x - l, x + l, 2.387, z, top, glazing(-8));
      const posts = upper ? [-1, -0.67, -0.33, 0, 0.33, 0.67, 1] : (!j && z < 4 ? [-1, 0, 1] : [-1, -0.483, 0.483, 1]);
      for (const u of posts) {
        const w0 = upper && u === 0 ? 0.086 : upper ? 0.017 : 0.049;
        B(x + u * l - w0, 2.266, z, x + u * l + w0, 2.443, top, upper && u ? metal : mid);
      }
      for (const p of upper ? [0, 0.25, 0.5, 0.75, 1] : [0, z < 4 ? 0.559 : 0.731, 1]) {
        const h0 = z + p * (top - z);
        B(x - l, 2.249, h0 - 0.024, x + l, 2.41, h0 + 0.023, upper ? metal : mid);
      }
      for (const q of [x - l - 0.138, x + l]) B(q, 2.176, z, q + 0.139, 2.693, top, pale);
    }
    if (!j) {
      panel(x - 0.963, x + 0.963, 3.033, 1.146, 3.341, coal);
      door(x, 2.411, 1.144, 1.775, 2.204, metal);
      B(x - 1.004, 2.219, 3.288, x + 1.004, 2.664, 3.398, mid);
    } else {
      B(x - 1.167, 2.107, 1.967, x + 1.167, 2.716, 2.114, mid);
      if (j === -1) {
        for (const z of [1.339, 1.572, 1.808]) {
          rod(v(x, 2.369, z), v(x, 2.257, z), 0.093, ruby, 10);
          rod(v(x, 2.241, z), v(x, 2.214, z), 0.049, zinc, 9);
        }
      } else {
        B(x - 0.211, 2.296, 1.382, x + 0.211, 2.474, 1.861, zinc);
        panel(x - 0.193, x + 0.193, 2.268, 1.736, 1.839, ruby);
      }
    }
  }
  B(0, -0.162, cornice, w, 2.617, 12.931, pale);
  lintel(0, w, 10.824, mid, 0.216);
  text('THE CANADIAN BANK OF COMMERCE', middle, -0.209, 11.417, w - 4.18, 0.373, carved);
  for (const z of [10.963, 11.778]) B(2.069, -0.251, z, w - 2.069, -0.123, z + 0.074, mid);
  lintel(-0.059, w + 0.059, 12.686, pale, 0.434, 0.018, true);
  B(0, 0.192, 12.793, w, 5.153, 15.39, pale);
  B(3.216, 0.324, 15.342, w - 3.216, 5.12, 15.634, pale);
  for (const [edge, z] of [[0, 15.373], [3.223, 15.609]]) B(edge, 0.102, z, w - edge, 0.619, z + 0.106, mid);
  pediment(middle, -0.322, 12.943, middle + 0.233, h - 12.833, mid, pale);
  pediment(middle, -0.364, 13.093, middle - 1.191, 2.011, pale, pale);
  for (const s of [-1, 1]) {
    for (let k = 1; k < 25; k++) {
      const u = middle + s * k * 0.223, z = 15.148 - 0.348 * k * 0.223;
      B(u - 0.049, -0.448, z, u + 0.049, -0.312, z + 0.143, mid);
    }
  }
}
// 205 Yonge. Ornament and profiles from Ontario Heritage Trust views
// 34954 and 34955. The central tablet below the entablature is blank.
function torontoBank(w, h) {
  const x = w * 0.5, z = 13.38, m = cream;
  const grey = new M(0xa6a092, 0.0215),
    buff = new M(0xd0c3ac, 0.0214),
    dark = new M(0x534937, 0.421),
    roof = new M(0x9fa4a5, 0.449);
  const rosette = (u, y, height, r) => {
    rod(v(u, y, height), v(u, y - 0.068, height), r, grey, 10);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      rod(v(u, y - 0.061, height),
        v(u + Math.cos(a) * r * 0.798, y - 0.103, height + Math.sin(a) * r * 0.798), r * 0.234, m, 5, r * 0.314);
    }
    rod(v(u, y - 0.105, height), v(u, y - 0.134, height), r * 0.226, buff, 7);
  };
  const swag = (u, y, height, r) => {
    const p = (i, d) => v(u + i * r / 9, y, height + 0.424 * r * (i * i / 81) + d);
    for (let j = -9; j < 9; j++) {
      const length = 0.064 + 0.114 * Math.cos(j / 6.4);
      tube(p(j, 0), p(j + 1, 0), length, j % 2 ? grey : buff);
      tube(p(j, -0.062), p(j + 0.388, -0.196), length * 0.494, m);
    }
    for (const t of [-1, 1]) rosette(u + t * r, y + 0.042, height + 0.424 * r, 0.147);
  };
  B(0, 4.591, 0.19, w, 5.156, h, grey);
  B(0, 2.419, 0.15, w, 4.912, 1.267, buff);
  for (let i = 0; i < 4; i++) {
    const q = 0.947 + ((w - 1.894) * i) / 3;
    B(q - 0.782, -0.07, 0.15, q + 0.782, 1.494, 1.389, m);
    B(q - 0.821, -0.121, 1.117, q + 0.821, 1.591, 1.374, buff);
    crown(q, 0.642, 1.346, 0.598, z, m, true);
    for (let k = 0; k < 14; k++) {
      const a = k * Math.PI / 7;
      const at = (r, t, d = 0) => v(q + Math.cos(a + d) * r, 0.642 + Math.sin(a + d) * r, t);
      rod(at(0.536, 12.097), at(0.743, 12.778), 0.066, buff, 6, 0.162);
      for (const s of [-1, 1]) tube(at(0.67, 12.511), at(0.787, 12.956, s * 0.172), 0.067, m);
      rod(at(0.652, 12.993), at(0.842, 13.101), 0.118, grey, 7, 0.162);
    }
  }
  for (const a of [0, x + 1.254]) B(a, -0.125, 0.154, a + x - 1.254, 2.631, 1.231, buff);
  for (let i = 0; i < 6; i++) {
    const t = 0.374 + 0.176 * i;
    B(x - 1.262, 0.017 + i * 0.304, 0.154, x + 1.262, 2.462, t, stone);
    B(x - 1.272, -0.002 + i * 0.304, t - 0.067, x + 1.272, 0.192 + i * 0.304, t + 0.006, buff);
  }
  panel(x - 1.055, x + 1.055, 2.776, 1.237, 4.331, iron);
  door(x, 2.337, 1.257, 2.063, 2.584, zinc);
  panel(x - 1.039, x + 1.039, 2.321, 3.851, 4.262, glazing());
  for (const q of [x - 1.211, x + 1.211]) {
    B(q - 0.181, 1.941, 1.217, q + 0.181, 2.732, 4.882, buff);
    B(q - 0.118, 1.882, 1.433, q + 0.118, 1.953, 4.288, m);
    for (let i = 0; i < 8; i++) rod(v(q, 1.913, 1.614 + i * 0.349), v(q, 1.822, 1.614 + i * 0.349), 0.052, grey, 7);
    B(q - 0.213, 1.811, 4.292, q + 0.213, 2.747, 4.519, m);
    rosette(q, 1.829, 4.621, 0.137);
  }
  B(x - 1.389, 1.919, 4.258, x + 1.389, 2.723, 5.226, buff);
  for (let j = -3; j <= 3; j++) rosette(x + j * 0.275, 1.883, 4.611, 0.107);
  lintel(x - 1.496, x + 1.496, 5.139, m, 0.223, 1.808, true);
  pediment(x, 1.593, 5.167, 1.497, 0.679, m, buff);
  pediment(x, 1.541, 5.228, 1.148, 0.422, grey, m);
  for (let j = -1; j <= 1; j++) {
    const u = x + j * 3.55, a = u - 1.777, b = u + 1.777;
    const win = (r, lo, hi, bars) => {
      for (const q of [a, u + r]) B(q, 2.306, lo, q + (1.777 - r), 2.907, hi, buff);
      B(u - r, 3.382, lo, u + r, 3.512, hi, dark);
      panel(u - r, u + r, 2.429, lo, hi, glazing(-8));
      for (const t of bars) B(u + t * r - 0.041, 2.288, lo, u + t * r + 0.041, 2.509, hi, zinc);
      for (const t of [lo, (lo + hi) * 0.5, hi]) B(u - r, 2.267, t - 0.033, u + r, 2.494, t + 0.034, zinc);
      B(u - r - 0.165, 2.093, lo - 0.167, u + r + 0.165, 2.588, lo - 0.013, m);
    };
    B(a, 3.672, 1.189, b, 4.831, 13.462, buff);
    if (j) {
      win(0.912, 1.801, 4.356, [-1, 0, 1]);
      B(a, 2.392, 4.358, b, 2.882, 6.003, buff);
      B(u - 0.788, 2.322, 4.789, u + 0.788, 2.414, 5.562, grey);
      B(u - 0.719, 2.287, 4.858, u + 0.719, 2.358, 5.495, buff);
    }
    win(j ? 0.917 : 1.214, 6.029, 8.282, [-1, -0.43, 0.43, 1]);
    B(a, 2.241, 8.384, b, 2.765, 9.583, buff);
    B(a, 2.076, 9.467, b, 2.668, 9.638, m);
    swag(u, 2.031, 8.762, j ? 0.91 : 1.108);
    if (j) {
      win(0.889, 9.723, 10.927, [-1, -0.36, 0.36, 1]);
      rod(v(u, 2.44, 11.787), v(u, 2.173, 11.787), 0.509, grey, 21);
      rod(v(u, 2.173, 11.787), v(u, 2.109, 11.787), 0.362, iron, 15);
      for (let i = 0; i < 9; i++)
        rosette(u + 0.56 * Math.cos(i * 0.6981), 2.122, 11.787 + 0.56 * Math.sin(i * 0.6981), 0.103);
    } else {
      const r = 1.278, spring = 10.704;
      panel(u - r, u + r, 2.206, 9.669, spring, glazing());
      const arc = i => v(u + r * Math.cos(i * Math.PI / 24), 2.206, spring + r * Math.sin(i * Math.PI / 24));
      for (let k = 0; k < 24; k++) tri(v(u, 2.206, spring), arc(k), arc(k + 1), glazing());
      for (const d of [-r, -0.496, 0.496, r])
        B(u + d - 0.048, 2.113, 9.647, u + d + 0.048, 2.271, spring + Math.sqrt(Math.max(0, r * r - d * d)), zinc);
      B(u - r, 2.087, 10.639, u + r, 2.262, 10.731, zinc);
      arch(u, 2.241, spring, r, 0.151, 0.242, grey, 26);
      arch(u, 2.224, spring, r + 0.143, 0.142, 0.359, m, 26);
      B(u - 0.191, 1.826, 11.932, u + 0.191, 2.481, 12.346, buff);
      rosette(u, 1.809, 12.154, 0.147);
    }
    for (const t of [4.455, 5.828, 8.374, 9.611])
      B(a - 0.042, 2.209, t, b + 0.041, 2.572, t + 0.121, m);
  }
  B(0, -0.18, z, w, 4.998, z + 1.661, buff);
  lintel(0, w, z + 0.171, m, 0.42, -0.082, true);
  // Empty central stone tablet and the palmettes on both sides.
  B(x - 2.143, -0.328, 13.431, x + 2.143, 0.031, 14.877, m);
  B(x - 2.021, -0.372, 13.529, x + 2.021, -0.194, 14.778, grey);
  B(x - 1.951, -0.399, 13.615, x + 1.951, -0.201, 14.701, buff);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 6; k++) rosette(x + s * (2.493 + k * 0.648), -0.212, 14.172, 0.231);
    const u = x + s * 4.235, t = 17.692;
    rod(v(u, 1.266, t), v(u, 0.739, t), 0.839, grey, 29);
    rod(v(u, 0.728, t), v(u, 0.682, t), 0.529, iron, 26);
    rod(v(u, 0.671, t), v(u, 0.617, t), 0.493, glazing(-8), 20);
    for (let j = 0; j < 16; j++) {
      const a = j * Math.PI / 8;
      const q = u + Math.cos(a) * 0.748, b = t + Math.sin(a) * 0.748;
      rod(v(q, 0.796, b), v(q, 0.573, b), 0.12, buff, 7, 0.171);
    }
    for (const j of [-1, 1]) rosette(u + j * 0.625, 0.544, t + 0.53, 0.229);
    swag(u, 0.49, t - 0.738, 0.663);
    for (let i = 1; i <= 18; i++) {
      const v0 = i * 0.288;
      B(x + s * v0 - 0.087, -0.51, 16.888 - 0.296 * v0, x + s * v0 + 0.087, -0.309, 17.073 - 0.296 * v0, m);
    }
  }
  lintel(-0.157, w + 0.157, 15.186, m, 0.557, -0.075, true);
  pediment(x, -0.433, 15.296, x + 0.256, 2.436, m, buff);
  pediment(x, -0.467, 15.511, x - 0.817, 1.622, grey, m);
  B(0, 0.862, 14.706, w, 4.968, h, cream);
  B(x - 0.366, 0.186, 17.638, x + 0.366, 1.057, 18.731, buff);
  rosette(x, 0.157, 18.23, 0.342);
  lintel(0, w, h, m, 0.62, 0.84, true);
  rodZ(x, 6.116, h, h + 1.369, 4.576, m, 28);
  for (const q of [0.162, 1.291]) rodZ(x, 6.116, h + q, h + q + 0.154, 4.693, grey, 28);
  const dome = (i, j) => v(x + 4.517 * Math.cos(i) * Math.cos(j), 6.116 + 4.517 * Math.cos(i) * Math.sin(j), h + 1.439 + 4.229 * Math.sin(i));
  for (let i = 0; i < 11; i++) {
    const a = i * Math.PI / 22, b = (i + 1) * Math.PI / 22;
    rodZ(x, 6.116, h + 1.436 + 4.223 * Math.sin(a), h + 1.436 + 4.223 * Math.sin(b), 4.51 * Math.cos(a), roof, 32, 4.51 * Math.cos(b));
    for (let j = 0; j < 16; j++) tube(dome(a, j * Math.PI / 8), dome(b, j * Math.PI / 8), 0.018, zinc);
  }
}
function homesense(w, h) {
  shop(0, w, 5.16, [0, 0.1, 0.22, 0.34, 0.49, 0.62, 0.74, 0.87, 1], [1, 2, 6], ice, 0.57, stone);
  for (const x of [0.99, 8.036, 10.726, 13.209]) {
    B(x - 0.673, 0.826, 0.213, x + 0.673, 1.874, 0.681, oak);
    B(x - 0.652, 0.871, 0.68, x + 0.653, 1.846, 0.839, cream);
    B(x - 0.655, 1.692, 0.819, x + 0.656, 1.869, 1.41, ruby);
    rodZ(x + 0.228, 1.172, 0.838, 1.512, 0.046, brass, 6);
    rodZ(x + 0.228, 1.172, 1.454, 1.792, 0.308, ivory, 12, 0.175);
  }
  bureau(17.686, 3.122, ice);
  board(1.54, 10.46, -0.44, 4.09, 1.73, 'HOMESENSE', ruby, white, 0.53);
  B(1.85, -0.49, 4.28, 10.14, -0.42, 4.34, white);
  board(12.15, w - 0.21, -0.27, 3.37, 0.64, '193', lead);
  grid(0, w, 0, 5.17, 9.41, 9, 1, bronze, 0.106, 0.46, { trim: lead });
  grid(0, w, 0, 9.41, h, 8, 6, limestone, 0.13, 0.96, { pane: glaze, trim: bronze });
  for (let j = 0; j < 5; j++) {
    let x = (w * j) / 4;
    B(x - 0.27, -0.24, 8.96, x + 0.25, 0.21, h, limestone);
    B(x - 0.38, -0.31, h - 1.09, x + 0.36, 0.34, h - 0.14, cream);
  }
  for (let t of [9.39, h - 0.14]) lintel(0, w, t, cream, 0.42, 0, true);
}
function lot([id, top, b, x, h, p]) {
  const w = top - b,
    d = 1630 - x,
    wall = id === 235 || id === 211 || id === 261 ? brickRed : id === 205 ? cream : id === 279 ? stone : ash;
  group(
    'Yonge • ' +
      id +
      ' • ' +
      {
        279: 'Shoppers Drug Mart',
        275: '3 Brewers',
        273: 'Popeyes',
        271: 'Alforat',
        267: 'EB Games',
        263: 'CAA Ed Mirvish Theatre',
        261: 'Khazana',
        257: 'Jewellery Mart',
        253: 'Paramount',
        247: 'Octo Zone',
        245: 'Alphas Shawarma',
        243: 'Burger King',
        241: 'Money Mart',
        239: 'Stag Shop and INBLACK',
        237: 'Haidilao',
        235: 'Urban Outfitters and Sweat and Tonic',
        221: 'easyfinancial',
        211: 'Circle K and Clutch Vape',
        207: 'Firkin and Yonge Suites',
        205: 'Bank of Toronto',
        199: 'Massey glass lobby',
        197: 'Massey historic bank',
        195: 'HomeSense',
        189: 'Elgin and Winter Garden Theatre',
      }[id],
  );
  elevation(x, top, 3, () => {
    // The deep return shared by the adjoining lots is behind every shop.
    B(
      id === 279 ? 3.85 : id === 221 ? 4.25 : 0.03,
      5.12,
      0.113,
      id === 235 ? w - 3.1 : w - 0.03,
      d,
      h - 0.13,
      wall,
    );
    for (let q of [0, w - 0.069])
      if (q === 0 ? id !== 279 && id !== 221 : id !== 235) B(q, 0.02, 0.17, q + 0.069, 5.23, h, wall);
    B(0, 0.17, 0.08, w, 5.23, 0.214, stone);
    B(0, 0.14, h - 0.22, w, 5.23, h, wall);
    B(0, 0.11, h, w, 0.41, h + p, wall);
    B(0, 0.08, h + p, w, 0.43, h + p + 0.09, zinc);
    // Rear parapets and mechanical runs follow each roof's actual depth.
    serviceFace(id, w, h, d);
    B(0.041, 5.161, h - 0.15, w - 0.046, d - 0.043, h, lead);
    if (![197, 199, 205].includes(id)) {
      const u = 1.023 + (id % 5) * 0.401;
      B(u, 11.283, h, u + 0.497, d - 3.34, h + 0.396, zinc);
      for (let y = 11.68; y < d - 3.47; y += 1.57)
        B(u - 0.016, y, h + 0.016, u + 0.525, y + 0.055, h + 0.418, iron);
      for (let j = 0; j < Math.ceil(w / 8); j++) {
        const x = 0.517 + ((w - 1.03) * (j + 0.5)) / Math.ceil(w / 8),
          y = 13.019 + (id % 9);
        B(x - 1.09, y, h, x + 1.09, y + 1.49, h + 0.283, ash);
        for (const s of [-1, 1]) {
          quad(
            v(x - 1.046, y + 0.745 + s * 0.733, h + 0.288),
            v(x + 1.046, y + 0.745 + s * 0.733, h + 0.288),
            v(x + 1.046, y + 0.745, h + 0.718),
            v(x - 1.046, y + 0.745, h + 0.718),
            glaze,
          );
          for (let i = -1; i <= 1; i++)
            tube(
              v(x + i * 1.042, y + 0.745 + s * 0.73, h + 0.278),
              v(x + i * 1.042, y + 0.745, h + 0.719),
              0.037,
              ice,
            );
        }
      }
    }
    if (id === 235) redStore(w, h, 8, false);
    else if (id >= 237) theatreRow(id, w, h);
    else if (id >= 207) shuter(id, w, h);
    else if (id === 205) torontoBank(w, h);
    else if (id === 197) commerce(w, h);
    else if (id === 199) {
      curtain(0, w, 0, 0.07, h, 5, 3, [2, 3], 4.81);
      canopy(1.2, w - 0.41, 0, 3.27, 1.32, ice);
      bureau(2.332, 2.806, stone);
      for (let x = 7.753; x < 10.91; x += 0.143) B(x, 3.983, 0.226, x + 0.063, 4.523, 3.386, brass);
      for (const x of [2.11, 3.25, 4.36, 5.769, 7.59]) warm(x, 1.49, 3.426, 2.69, brass);
      text('MASSEY TOWER', w / 2, -0.14, 3.76, 5.83, 0.41, ice);
    } else if (id === 195) homesense(w, h);
    else elgin(w, h);
  });
  coping(x + 0.24, b + 0.118, 1629.97, top - 0.116, h, wall);
  if (id !== 189) vent(1618 + (id % 4), b + w * 0.46, h, 3.34, 0.96 + (id % 3) * 0.24, 1.13 + (id % 4) * 0.21);
  if (id === 235) elevation(x, b - 0.11, 0, () => redStore(d, h, 7, true));
  if (id === 221)
    elevation(1630, top + 0.19, 2, () => {
      curtain(0, 16, 0.04, 0.118, 4.31, 8, 1, [1, 4]);
      bureau(1.386, 2.46, ivory);
      bureau(5.431, 2.493, ash);
      B(7.41, 0.82, 0.214, 14.86, 1.37, 0.922, bronze);
      for (let x = 7.819; x < 14.561; x += 0.537) rodZ(x, 1.096, 0.931, 1.372, 0.154, ivory, 8, 0.096);
      panel(7.492, 14.71, 0.808, 0.923, 1.49, glazing());
      board(0.25, 6.9, -0.15, 3.23, 0.94, 'H AND R BLOCK', forest);
      board(7, 16, -0.27, 3.14, 0.81, 'DIAMONDS FOR LESS', navy);
      grid(16, d, 0.05, 0.13, 4.21, 9, 1, lead, 0.11, 0.49);
      sashRow(0, d, 0, 4.31, 10.92, 10, stone, cream, false, 0.5, 2, 2, zinc);
    });
  if (id === 279) squareFace();
}
function skyline() {
  group('Massey Tower • rippling white balcony plates');
  let path = [
    [1600.2, -1332],
    [1601.2, -1337.2],
    [1600.8, -1347.9],
    [1602, -1351.4],
    [1605, -1353],
    [1639.2, -1353.2],
    [1642, -1351.8],
    [1643.7, -1347.3],
    [1643, -1342.2],
    [1643.9, -1325.3],
    [1636.5, -1327.1],
    [1629.7, -1327.6],
    [1622, -1327],
    [1618, -1325.9],
  ];
  B(1601, -1352, 13.87, 1642, -1329, 34.04, zinc);
  span([1600.72, -1329], [1600.72, -1352], (w) =>
    grid(0, w, 0, 11.57, 34.43, 13, 6, slate, 0.074, 0.16, { pane: glaze }),
  );
  ribbon(path, 34, 202.31, 51, 2.44, ivory, glaze, 0.32, ice);
  for (let j = 0; j < 51; j++) {
    let z = 34 + (j * 168.31) / 51;
    const P = (s, q, h) => v(1599.5 + 0.56 * Math.cos(s * 6.28 + j * 0.21) + q, -1332.13 - 20.1 * s, z + h);
    for (let i = 0; i < 8; i++) {
      let a = i / 8,
        b = (i + 1) / 8;
      quad(P(a, 0, 0), P(b, 0, 0), P(b, 0, 0.41), P(a, 0, 0.41), ivory);
      quad(P(a, 0, 0.41), P(b, 0, 0.41), P(b, 3, 0.41), P(a, 3, 0.41), stone);
      quad(P(a, 0.08, 0.41), P(b, 0.08, 0.41), P(b, 0.08, 1.4), P(a, 0.08, 1.4), glazing(-8));
    }
  }
  group('Victoria Street • theatre roofs and Pantages');
  victorianStages();
  for (let [x, y, u, t, n, h, m] of [
    [1636, -1085, 1673, -1067, 15, 57.62, stone],
    [1636, -1198, 1671, -1173, 21, 69.07, brickRed],
    [1637, -1242, 1674, -1207, 40, 128.85, ice],
  ]) {
    B(x + 0.17, y + 3, 0.12, u - 2.93, t - 3, 6.44, lead);
    towerBase(x, y, u, t, n, h);
    ribbon(rect(x, y, u, t), 6.44, h, n, 2.2, m, glaze, 0.77, zinc);
    vent(x + 9, y + 7, h, 14, 7, 3.1);
  }
  masseyHall();
}
export function east() {
  shops.forEach(lot);
  skyline();
}
