// Looking west from 250 Dundas. Clip 164, 505–613 s and the public
// massing 141504–12, 141770–74. All coordinates in local campus metres.
import {
  B,
  M,
  v,
  rod,
  rodZ,
  panel,
  group,
  sides,
  elevation,
  grid,
  glazing,
  span,
  vent,
  ice,
  lead,
  zinc,
  stone,
  cream,
  iron,
  ash,
  oak,
  lamp,
  brick,
  door,
  coping,
  text,
  emitter,
  bush,
} from './detail.js';
import { shop } from './lease.js';
const red = new M(0xa74439, 0.41),
  green = new M(0x177950, 0.35),
  sky = new M(0x59828b, -7),
  plum = new M(0x755054, 0.0215),
  sand = new M(0xb29a85, 0.0214);
export function forecourt() {
  // Four mapped trees sit in the retaining wall at 52 Division. The nearest
  // of the two bike stations is in front of this planter, not against the road.
  B(805, -1007, 0.13, 874, -989, 0.197, stone);
  for (let x = 806; x < 874; x += 2.2) B(x, -1006, 0.194, x + 0.024, -989, 0.205, ash);
  for (let y = -1004; y < -989; y += 2.1) B(805, y, 0.194, 874, y + 0.019, 0.206, ash);
  for (let [a, b] of [
    [807, 836.7],
    [839.4, 859.7],
  ]) {
    B(a, -1003.17, 0.16, b, -1001.25, 0.59, ash);
    B(a - 0.06, -1003.23, 0.58, b + 0.06, -1001.21, 0.66, cream);
    B(a + 0.23, -1003, 0.658, b - 0.23, -1001.43, 0.69, plum);
    for (let x = a + 0.62; x < b - 0.3; x += 0.81) bush(x, -1002.11, 0.69, 0.467 + 0.09 * Math.sin(2 * x));
  }
  for (let x = 810; x < 872; x += 6.1) {
    B(x, -1006.31, 7.745, x + 1.28, -1006, 7.79, lamp);
    if (x < 860) emitter(v(x, -1005.9, 7.69), 5.6, 1.22, 0xffddac);
  }
  for (let x of [827, 851]) {
    rodZ(x, -1000.8, 0.17, 4.21, 0.068, lead);
    for (let s of [1, -1]) {
      rod(v(x, -1000.8, 3.91), v(x + 0.9 * s, -1000.8, 4.59), 0.051, lead);
      B(x + 0.89 * s - 0.36, -1001, 4.56, x + 0.89 * s + 0.36, -1000.6, 4.66, lead);
      B(x + 0.89 * s - 0.32, -1001, 4.51, x + 0.89 * s + 0.32, -1000.6, 4.56, lamp);
    }
  }
  for (let [x, y, n] of [
    [827.45, -988.8, 25],
    [751.7, -960.623, 16],
  ]) {
    B(x - 0.5, y - 0.51, 0.154, x + n - 0.38, y + 0.51, 0.227, zinc);
    for (let i = 0; i < n; i++) {
      const t = x + i;
      B(t - 0.107, y - 0.179, 0.22, t + 0.107, y + 0.179, 1.048, ash);
      B(t - 0.085, y - 0.24, 0.51, t + 0.085, y + 0.251, 1.021, lead);
      B(t - 0.061, y - 0.244, 0.852, t + 0.061, y + 0.255, 0.92, ice);
    }
    B(x - 0.96, y - 0.53, 0.18, x - 0.63, y + 0.53, 2.628, lead);
    B(x - 0.97, y - 0.48, 0.71, x - 0.62, y + 0.48, 2.38, ice);
  }
}
export function grange() {
  group('280–294 Dundas • Artistry colonnade');
  const h = 18.5;
  sides(724.8, -958.4, 784, -935, (w, d) => {
    if (!d) {
      grid(0, 4.5, 2.5, 0.18, 5.76, 3, 1, lead, 0.133, 0.317);
      elevation(4.5, 2.5, 0, () => shop(0, 10.6, 'MATCHA MATCHA', 'food', green, lamp, 0.57, 5.76, 1.29));
      grid(15.1, w, 2.5, 0.18, 5.76, 25, 1, lead, 0.116, 0.407, { profile: 1, bay: 4, depth: 4.31 });
      for (let i = 0; i < 11; i++) {
        const x = 0.88 + i * 5.74;
        rodZ(x, 0.318, 0.187, 5.85, 0.472, cream, 14);
        rodZ(x, 0.318, 0.181, 0.442, 0.539, lead, 14);
        for (let j = 0; j < 2; j++) B(x + 0.52, 0.68 + j, 5.693, x + 4.12, 0.736 + j, 5.74, lamp);
      }
      for (let i = 0; i < 18; i++)
        B(5.39 + i * 0.519, -0.18, 0.181, 5.897 + i * 0.519, 0.251, 0.978, i % 4 === 2 ? ice : green);
      B(0, -0.433, 5.72, w, 2.507, 5.914, oak);
    } else grid(0, w, 0.08, 0.187, 5.77, Math.round(w / 1.87), 1, lead, 0.14, 0.371, { profile: 1, bay: 3 });
    grid(0, w, 0, 5.76, h, Math.round(w / 1.684), 3, red, 0.094, 1.104, { trim: lead, pane: sky, bay: 5 });
    for (let k = 0; k < 3; k++) {
      const z = 5.76 + k * 4.246;
      B(-0.39, -0.394, z, w + 0.39, 0.012, z + 0.889, red);
      B(-0.4, -0.405, z + 0.89, w + 0.4, 0.05, z + 0.965, lead);
    }
  });
  coping(724.8, -958.4, 784, -935, h);
  sides(729, -955, 741, -942, (w) => grid(0, w, 0, h, 37.49, 6, 6, zinc, 0.081, 0.414, { balcony: 1.29, pane: sky }));
  coping(729, -955, 741, -942, 37.49);
  group('Artistry • white wraparound decks');
  sides(742, -956, 780, -933, (w) =>
    grid(0, w, 0, h, 103.68, Math.round(w / 1.86), 27, lead, 0.074, 0.48, { trim: zinc, pane: sky, bay: 4 }),
  );
  const loop = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j <= 5; j++) {
      const a = ((i + j / 5) * Math.PI) / 2;
      loop.push([
        (i === 0 || i === 3 ? 778.7 : 743.3) + 2.67 * Math.cos(a),
        (i < 2 ? -934.3 : -954.7) + 2.67 * Math.sin(a),
      ]);
    }
  for (let i = 0; i < loop.length; i++)
    span(loop[i], loop[(i + 1) % loop.length], (w) => {
      for (let j = 0; j <= 27; j++) {
        const z = h + (j * (103.68 - h)) / 27;
        B(-0.013, -0.08, z, w + 0.013, 1.64, z + 0.239, ice);
        panel(0, w, 0.029, z + 0.24, z + 1.216, glazing(-8));
        B(0, -0.049, z + 1.194, w, 0.075, z + 1.274, cream);
      }
    });
  coping(742, -956, 780, -933, 103.69);
  vent(750, -950, 103.71, 18, 9, 1.49);
  group('275 Dundas • Village by the Grange and curved corner');
  sides(751, -992.4, 784, -979.37, (w, d) => {
    if (d === 2) {
      shop(10, 22.4, 'SUBWAY', 'food', 0x175336, lamp, 0.34, 4.26, 0.87);
      shop(22.4, 33, 'GALLERY SUSHI', 'food', 0x232124, lamp, 0.67, 4.26, 0.78);
      grid(10, w, 0, 4.26, 12.12, 8, 3, sand, 0.29, 0.82, { profile: 1, bay: 2 });
    } else if (d === 1) grid(0, 3.03, 0, 0.194, 12.12, 2, 4, stone, 0.144, 0.417);
    else grid(0, w, 0, 0.19, 12.12, Math.round(w / 2.6), 4, sand, 0.47, 0.81, { profile: 1 });
  });
  const arc = [];
  for (let i = 0; i <= 12; i++) {
    const t = (i * Math.PI) / 24;
    arc.push([774 + 10 * Math.cos(t), -989.37 + 10 * Math.sin(t)]);
  }
  for (let i = 0; i < 12; i++)
    span(arc[i], arc[i + 1], (w) => {
      if (i === 5 || i === 6) door(w / 2, 0.032, 0.194, w, 2.79, zinc);
      else panel(0, w, 0.032, 0.176, 3.139, glazing());
      panel(0, w, 0.022, 3.131, 12.12, sky);
      panel(0, w, 2.2, 0.17, 12.12, lead);
      B(-0.032, -0.083, 0.19, 0.032, 0.112, 12.12, zinc);
      for (let z = 3.16; z < 12; z += 1.381) B(-0.015, -0.053, z, w + 0.015, 0.118, z + 0.077, ice);
      B(0, -0.465, 3.02, w, 0.037, 3.285, stone);
      B(0, -0.056, 11.94, w, 0.051, 12.2, lead);
    });
  span(arc[4], arc[8], (w) => text('VILLAGE BY THE GRANGE', w / 2, -0.778, 4.68, w, 0.419, lamp));
  B(751, -992.38, 12.09, 774, -979.42, 12.19, ash);
  B(774, -992.38, 12.09, 784, -989.37, 12.19, ash);
  sides(759.38, -1021, 781, -991.91, (w, d) => {
    if (d === 1) {
      grid(0, w - 7.5, 0, 0.195, 4.31, 9, 1, sand, 0.352, 0.493, { bay: 3 });
      shop(w - 7.5, w, 'BASKIN ROBBINS', 'food', 0x6c4065, lamp, 0.51, 4.31, 1.012);
    } else grid(0, w, 0, 0.194, 4.31, Math.round(w / 2.58), 1, sand, 0.317, 0.493);
    grid(0, w, 0, 4.31, 44.67, Math.round(w / 2.81), 12, plum, 0.536, 0.878, { trim: sand, bay: 3, profile: 1 });
    if (d === 1 || d === 2)
      grid(w * 0.32, w * 0.68, -0.456, 4.32, 44.67, 4, 12, lead, 0.124, 0.562, { trim: zinc, pane: sky });
  });
  coping(759.38, -1021, 781, -991.91, 44.68);
  vent(766, -1019, 44.71, 9, 7, 1.62);
  group('281–289 Dundas • McCaul corner and OCAD');
  for (let [l, r, title, color, h, n] of [
    [709.1, 727.22, '', 0x6e3542, 8.59, 2],
    [727.22, 732.05, 'PIZZAIOLO', 0x7b2f26, 6.84, 1],
    [732.05, 737.01, 'LILI KITCHEN', 0x312729, 6.731, 1],
    [737.01, 742, 'KATSU AND SALMON', 0x242321, 6.53, 1],
    [742, 746.18, 'PATCHMONS THAI DESSERTS', 0x65294a, 6.67, 1],
    [746.18, 751, 'THE LIBRARY', 0x282322, 6.84, 1],
  ]) {
    sides(
      l,
      -1007,
      r,
      -979.57,
      (w, d) => {
        if (d === 2 && title) shop(0, w, title, 'food', color, lamp, title.startsWith('P') ? 0.74 : 0.31, 3.68, 0.8);
        else grid(0, w, 0, 0.18, 3.68, Math.ceil(w / 2.4), 1, lead, 0.145, 0.473);
        grid(0, w, 0, 3.68, h, Math.ceil(w / 2.91), n, title ? ash : plum, 0.227, 0.797, { profile: 1 });
        B(-0.02, -0.214, h - 0.3, w + 0.02, 0.04, h, lead);
      },
      l > 710 ? [1, 3] : [1],
    );
    coping(l, -1007, r, -979.57, h);
  }
}
