import {
  B,
  M,
  X,
  Y,
  v,
  place,
  group,
  rod,
  panel,
  quad,
  tri,
  lights,
  row,
  opening,
  arch,
  perimeter,
  grille,
  label,
  ash,
  iron,
  stone,
  cream,
  chalk,
  ink,
  lamp,
  bronze,
  clay,
  glazing,
  zinc,
  concrete,
  linen,
  red,
  pewter,
  emitter,
  pair,
  terrace,
  plant,
  door,
} from '../axis-north/fabric.js';
import { vitrine, glowing, casework, black, ribbon } from '../bloor-mink/fittings.js';
import { temple, pumps } from './plan.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
const earth = new M(0x665243, 0.0215),
  ashlar = new M(0xc9b8a1, 0.0216),
  mortar = new M(0x8d8274, 0.0216),
  bronzed = new M(0x745542, 0.42),
  field = new M(0x2e6254, 0.35);
function cornice(w, z, depth) {
  for (const [h, d, t, m] of [
    [0, 1, 0.097, mortar],
    [0.098, 0.83, 0.17, ashlar],
    [0.24, 1.2, 0.073, cream],
    [0.32, 1.56, 0.094, stone],
    [0.419, 1, 0.06, bronze],
  ])
    B(-0.082, -depth * d, z + h, w + 0.082, 0.28, z + h + t, m);
}
function relief(x, z, r) {
  for (let i = 0; i < 17; i++) {
    const a = (i * Math.PI * 2) / 17,
      b = a + (Math.PI * 2) / 17;
    const pt = (a, t, y) => v(x + Math.cos(a) * t, y, z + Math.sin(a) * t);
    rod(pt(a, r, -0.196), pt(b, r, -0.196), 0.041, mortar, 6);
    rod(pt(a, r * 0.79, -0.237), pt(a + 0.23, r, -0.25), 0.062, ashlar, 6, 0.031);
  }
}
function doorway(x) {
  for (const s of pair) {
    B(x + s * 1.18 - 0.12, -0.151, 0.13, x + s * 1.18 + 0.12, 0.16, 3.76, ashlar);
    for (const z of [0.14, 0.47, 3.14, 3.42])
      B(x + s * 1.18 - 0.24, -0.271, z, x + s * 1.18 + 0.24, 0.15, z + 0.12, cream);
  }
  B(x - 1.04, 0.07, -0.39, x + 1.04, 2.26, 0.21, stone);
  door(x, 0.643, 0.212, 2.02, 2.67, bronze);
  panel(x - 1.04, x + 1.04, 2.26, 0.18, 4.09, ink);
  panel(x - 1.04, x + 1.04, 0.377, 2.89, 3.67, glazing(-7));
  for (let i = 0; i < 19; i++) {
    const p = (k, d) => v(x + 1.044 * Math.cos((k * Math.PI) / 19), d, 3.67 + 1.044 * Math.sin((k * Math.PI) / 19));
    tri(v(x, 0.37, 3.67), p(i, 0.37), p(i + 1, 0.37), glazing(-7));
    quad(p(i + 1, 0), p(i, 0), v(p(i, 0).x, 0, 5.18), v(p(i + 1, 0).x, 0, 5.18), ashlar);
    quad(p(i, 0.37), p(i, 0), p(i + 1, 0), p(i + 1, 0.37), mortar);
  }
  arch(x, 0, 3.67, 1.042, 0.247, 0.13, cream, 19);
  for (const s of pair) {
    B(x + s * 1.04 - 0.05, 0, 0.19, x + s * 1.04 + 0.05, 0.66, 3.66, mortar);
    rod(v(x, 0.25, 3.67), v(x + s * 0.67, 0.25, 4.39), 0.027, bronze, 5);
  }
  B(x - 0.135, -0.21, 4.63, x + 0.135, 0.07, 5.094, stone);
  rod(v(x, -0.32, 3.43), v(x, -0.32, 3.99), 0.123, lamp, 6);
}
function concert() {
  group('共济会堂 · 888 Yonge and The Concert Hall');
  place(v(0, 0, rise(956)), X, () => {
    perimeter(temple, (w, i) => {
      const front = i === 4,
        round = i > 0 && i < 4;
      if (front) {
        const c = w / 2 - 0.21;
        for (const j of [-1, 0, 1]) doorway(c + j * 2.33);
        for (const s of pair) {
          const a = s < 0 ? 0 : c + 3.51,
            b = s < 0 ? c - 3.51 : w;
          B(a, 0, -0.41, b, 0.72, 5.18, ashlar);
          B(a + 0.89, -0.079, 0.11, b - 0.87, 0.13, 0.63, mortar);
          const x = (a + b) / 2;
          grille(x - 0.51, x + 0.51, -0.227, 1.63, 3.77, ink);
          B(x - 0.84, -0.32, 3.76, x + 0.84, 0.07, 3.98, cream);
        }
        emitter(v(c, -1.16, 4.24), 8.39, 62, 0xffda94, 2);
      } else {
        B(0, 0, -0.6, w, 0.46, 5.22, ashlar);
        if (i === 0)
          for (let u = 2.17; u < w - 2.12; u += 5.15) {
            grille(u - 0.73, u + 0.73, -0.23, 1.97, 4.23, bronze);
            for (const z of [1.86, 4.18]) B(u - 0.92, -0.289, z, u + 0.92, 0.12, z + 0.14, cream);
          }
        if (i === 2) {
          label('MASONIC', w * 0.5, -0.118, 3.51, 1.61, 0.24, black);
          label('TEMPLE', w * 0.5, -0.12, 3.08, 1.39, 0.252, black);
          B(0.13, -0.13, 1.84, w - 0.13, 0.16, 2.54, bronze);
          label('888', w * 0.5, -0.16, 2.01, 0.82, 0.29, cream);
        }
      }
      B(-0.031, 0, 5.18, w + 0.023, 0.54, 8.53, ashlar);
      if (!round) {
        const count = front ? 7 : Math.max(2, Math.round(w / 4.04));
        for (let j = 0; j < count; j++) {
          const a = (w * j) / count + 0.19,
            b = (w * (j + 1)) / count - 0.19;
          if (front && j % 2 === 1) grille(a + 0.41, b - 0.41, -0.189, 5.84, 7.74, bronze);
          else {
            B(a, -0.071, 5.86, b, 0.14, 7.72, mortar);
            B(a + 0.13, -0.121, 5.99, b - 0.13, 0.129, 7.59, earth);
            relief((a + b) / 2, 6.78, 0.544);
          }
        }
      } else panel(0.046, w - 0.046, -0.098, 5.84, 7.71, earth);
      cornice(w, 5.01, 0.147);
      cornice(w, 8.16, 0.294);
      if (front) {
        const x = w * 0.5 - 0.1;
        for (const s of pair) {
          const a = s < 0 ? 0 : x + 2.69,
            b = s < 0 ? x - 2.69 : w;
          row(a, b, 0, 8.55, 15.96, 1, 1.71, 9.12, 12.61, earth, cream, false, 2);
          row(
            Math.min(x + s * 2.69, x + s * 1.13),
            Math.max(x + s * 2.69, x + s * 1.13),
            0,
            8.55,
            15.96,
            1,
            0.94,
            9.16,
            12.13,
            earth,
            cream,
            false,
            1,
          );
          B(x + s * 1.105 - 0.09, -0.19, 8.53, x + s * 1.105 + 0.09, 0.17, 12.83, cream);
        }
        row(x - 1.13, x + 1.13, 0, 8.55, 15.96, 1, 2.16, 9.16, 13.92, earth, cream, true, 2);
        row(0, w, 0, 15.96, 21.22, 3, 1.35, 17.36, 19.29, earth, cream, false, 2);
        label('INFO TECH', w / 2, -0.277, 23.49, 12.11, 1.029, glowing);
      } else if (i === 0) {
        row(0, w, 0, 8.55, 15.96, 7, 1.56, 9.12, 12.61, earth, cream, false, 2);
        row(0, w, 0, 15.96, 21.22, 7, 1.3, 17.37, 19.29, earth, cream, false, 2);
      } else if (round) {
        B(-0.031, -0.03, 8.55, w + 0.042, 0.47, 21.22, ashlar);
        for (let z = 9; z < 21.21; z += 0.653) panel(0, w, -0.037, z, z + 0.022, mortar);
      } else ribbon(w, 8.55, 21.22, 3, 7, 2, earth, bronze, 1.6, 1.05, 0.27);
      B(-0.023, 0, 21.22, w + 0.026, 0.42, 24.22, ashlar);
      cornice(w, 21.19, 0.38);
      for (let x = 0.23; x < w; x += 0.412) B(x - 0.079, -0.39, 21.69, x + 0.079, 0.11, 21.94, mortar);
      cornice(w, 21.95, 0.41);
      if (round || i === 4 || i === 0) B(0, -0.043, 23.83, w, 0.33, 24.34, stone);
    });
    terrace(temple, 24.27, bronzed);
    plant(1515.23, 961.3, 24.31, 9.34, 7.62, 3.42);
  });
}
function tyre(x, y, z, r) {
  const p = (u, t) => v(x + r * u, y, z + r * t);
  tri(p(-1, 0.61), p(0, -0.91), p(1, 0.61), glowing);
  tri(p(-0.937, 0.56).sub(Y.scale(0.026)), p(0, -0.854).sub(Y.scale(0.026)), p(0.937, 0.56).sub(Y.scale(0.026)), red);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      b = a + Math.PI / 8;
    const at = (a, r) => p(r * Math.cos(a), 0.63 + r * Math.sin(a)).sub(Y.scale(0.059));
    tri(at(a, 0.253), at(b, 0.169), p(0, 0.63).sub(Y.scale(0.059)), field);
    tri(at(b, 0.169), at(a + Math.PI / 4, 0.253), p(0, 0.63).sub(Y.scale(0.059)), field);
  }
}
function pumpsAt(a, b, r, t, shell) {
  const mid = (t + b) / 2,
    h = shell ? 4.61 : 4.42,
    m = shell ? new M(0xeeb413, 0.34) : chalk;
  place(v(0, 0, rise(mid)), X, () => {
    B(a, b, h - 0.48, r, t, h, m);
    B(a - 0.08, b - 0.076, h - 0.54, r + 0.08, t + 0.076, h - 0.47, red);
    for (const j of [0.24, 0.73]) {
      const y = b + (t - b) * j;
      B(a + 3, y - 0.78, -0.66, r - 3, y + 0.78, 0.29, concrete);
      for (const x of [a + 3.78, r - 3.78]) {
        rod(v(x, y, 0.28), v(x, y, h - 0.45), 0.194, pewter, 9);
        for (const d of pair) {
          const q = x + d * 0.78;
          B(q - 0.34, y - 0.47, 0.3, q + 0.34, y + 0.47, 1.73, shell ? m : ink);
          B(q - 0.34, y - 0.489, 1.44, q + 0.34, y + 0.489, 2.23, chalk);
          panel(q - 0.29, q + 0.29, y - 0.508, 1.57, 1.89, black);
          B(q - 0.35, y - 0.49, 2.22, q + 0.35, y + 0.49, 2.34, red);
          for (let k = 0; k < 7; k++) {
            const at = (i) => v(q + 0.349 + 0.176 * Math.sin(i * 0.48), y - 0.26, 2.31 - 0.198 * i);
            rod(at(k), at(k + 1), 0.025, ink, 5);
          }
        }
        B(x - 0.169, y - 0.14, h - 0.597, x + 0.169, y + 0.14, h - 0.466, lamp);
      }
    }
    B(a - 1.23, b + 0.67, -0.39, a - 0.92, b + 0.94, 5.86, zinc);
    place(v(a - 1.07, b + 0.81), Y.scale(-1), () => {
      B(-1.45, -0.16, 2.96, 1.45, 0.19, 6.63, pewter);
      panel(-1.39, 1.39, -0.18, 4.49, 6.57, chalk);
      if (shell) label('SHELL', 0, -0.207, 5.28, 2.31, 0.49, red);
      else {
        tyre(0, -0.208, 5.57, 1.03);
        B(-0.67, -0.136, 2.332, 0.67, 0.094, 2.937, ink);
        label('835', 0, -0.166, 2.492, 0.966, 0.271, glowing);
      }
      for (let i = 0; i < 2; i++) {
        panel(-1.37, 1.37, -0.18, 3.09 + i * 0.71, 3.69 + i * 0.71, i ? red : field);
        label(i ? 'REGULAR' : 'PREMIUM', 0, -0.21, 3.21 + i * 0.71, 2.39, 0.31, glowing);
      }
    });
  });
}
function tire() {
  group('加拿大轮胎店 · 839 Yonge, Party City and 835 Yonge Gas Plus');
  pumpsAt(...pumps[0], false);
  place(v(1566.14, 1049.2, rise(1000)), Y.scale(-1), () => {
    const w = 88.27,
      m = new M(0xa46743, 0.0218),
      coal = new M(0x343238, 0.42);
    for (const x of [0, 31.02]) {
      const end = x + 7.77;
      vitrine(x, end, 4.88, 4, x ? [1, 2] : -1, pewter, 5.73, cream);
      B(x, -0.291, 4.83, end, 0.09, 10.11, coal);
      for (let j = 0; j < 8; j++) panel(x + 0.1, end - 0.1, -0.307, 5.14 + j * 0.633, 5.17 + j * 0.633, iron);
      tyre(x + 3.88, -0.44, 7.53, 2.11);
    }
    vitrine(7.77, 31.02, 3.87, 13, -1, iron, 5.17, ash);
    B(7.77, -0.176, 3.79, 31.02, 0.14, 7.03, m);
    for (let j = 0; j < 23; j++) B(7.89 + j, -0.206, 3.81, 7.907 + j, 0.08, 6.99, bronzed);
    label('CANADIAN TIRE', 19.37, -0.243, 4.75, 19.35, 1.19, glowing);
    lights(7.77, 31.02, 7.01, 9.26, 14, iron, 0.09);
    B(7.77, -0.109, 9.24, 31.02, 0.46, 9.84, pewter);
    for (let i = 0; i < 12; i++) casework(8.41 + i * 1.88, 1.09, 1.31, 'food');
    const step = (w - 38.79) / 10;
    for (let j = 0; j < 10; j++) {
      const a = 38.79 + j * step,
        b = a + step;
      const tunnel = j === 3 || j === 4;
      if (!tunnel) vitrine(a + 0.21, b - 0.21, 4.23, 3, j === 1 ? 1 : -1, pewter, 5.44, linen);
      if (!tunnel || j === 3) B(a, -0.133, -0.69, a + 0.34, 0.55, 9.53, ashlar);
      if (!tunnel || j === 4) B(b - 0.26, -0.187, -0.59, b, 0.59, 9.47, ashlar);
      B(a, -0.056, 4.23, b, 0.67, 5.13, mortar);
      opening((a + b) / 2, 0, 5.13, 8.98, step - 0.73, 9.57, stone, cream, true, 4, j + 8);
      B(a, -0.237, 9.37, b, 0.53, 9.8, ashlar);
      if (j < 3) tyre((a + b) / 2, -0.16, 6.79, 1.029);
      if (j >= 5) {
        B(a + 0.24, -0.24, 3.41, b - 0.22, 0.13, 4.41, new M(0x532650, 0.34));
        const letters = 'PARTY CITY',
          col = [red, glowing, new M(0x77c8c3, 1.36), new M(0xfdc449, 1.2)];
        for (let k = 0; k < 9; k++) {
          const u = a + 0.59 + (k % 5) * 0.73,
            z = 1.86 + Math.sin(k * 3 + j) * 0.754;
          rod(v(u, 0.52, z - 0.26), v(u, 0.52, z + 0.12), 0.108, col[(k + j) % 4], 8, 0.252);
          rod(v(u, 0.52, z + 0.12), v(u, 0.52, z + 0.31), 0.252, col[(k + j) % 4], 8, 0.094);
          rod(v(u, 0.52, z - 0.26), v((a + b) / 2, 0.87, 0.56), 0.009, linen, 4);
        }
        if (j % 2)
          for (let k = 0; k < letters.length; k++)
            label(letters[k], a + 0.71 + k * 0.389, -0.28, 3.7, 0.326, 0.426, col[k % 4]);
      }
    }
    for (const y of [0, 1, 2, 3, 4, 5, 6, 7]) B(38.79 + y, -0.79, -0.49, 38.91 + y, 0.23, 1.17, zinc);
    B(0, 0, -1.12, 55.8, 86.98, 0.19, concrete);
    B(65.44, 0, -1.12, w, 86.98, 0.19, concrete);
    for (const [a, b] of [
      [0, 55.83],
      [65.44, w],
    ]) {
      B(a, 21.09, 0.17, b, 86.89, 9.74, clay);
      B(a, 0, 9.57, b, 86.91, 9.81, concrete);
    }
    B(55.83, 0, 4.28, 65.44, 86.91, 9.8, iron);
    for (const x of [0, w, 55.83, 65.44]) {
      B(x - 0.043, 0.19, -0.76, x + 0.043, 21.31, x === 55.83 || x === 65.44 ? 4.29 : 9.78, stone);
      for (let y = 1; y < 20; y += 4.2) B(x - 0.176, y, -0.46, x + 0.176, y + 0.47, 4.21, ashlar);
    }
    for (let j = 0; j < 12; j++) {
      B(56.62, j * 1.91, 4.19, 64.71, j * 1.91 + 0.173, 4.28, iron);
      B(58.61, j * 1.91, 4.16, 61.61, j * 1.91 + 0.166, 4.22, lamp);
    }
    for (let j = 0; j < 5; j++) plant(7.69 + j * 14.8, 23.31, 9.8, 4.9, 9.13, 1.65);
    plant(56, 51, 9.8, 16, 12.9, 2.31);
  });
  group('壳牌加油站 · 1077 Yonge');
  pumpsAt(...pumps[1], true);
}
export function davenport() {
  concert();
  tire();
}
