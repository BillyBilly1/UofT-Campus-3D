import {indoorRack} from './cotton.js';
import { tenant } from './tenancies.js';
// Ground floors are seen through real entrance and storefront panes.
// Store layout, room depth and inventory are artistic interpretations.
import {
  B,
  v,
  panel,
  rod,
  quad,
  under,
  side,
  pipe,
  paint,
  lit,
  ellipse,
  ring,
  maple,
  fir,
  iron,
  cream,
  zinc,
  stone,
  satin,
  oak,
  brass,
  outerGlass,
  enamel,
  ink,
  shadow,
  glow,
  deep,
  emitter,
} from './detail.js';

import { salesFloor, exhibit } from './shop-displays.js';
function luminaire(x, y, z, m) {
  pipe(x, y, z - 0.384, z, 0.012, iron, 5);
  rod(v(x, y, z - 0.42), v(x, y, z - 0.37), 0.143, m, 9);
  rod(v(x, y, z - 0.439), v(x, y, z - 0.42), 0.108, lit.white, 8);
}
function rack(a, b, y, h, m, tier = 4) {
  B(a, y + 0.224, 0.17, b, y + 0.303, h, deep);
  for (const x of [a, b]) B(x - 0.029, y, 0.135, x + 0.031, y + 0.321, h + 0.023, m);
  for (let k = 0; k < tier; k++)
    B(a, y - 0.036, 0.263 + ((h - 0.266) * k) / tier, b, y + 0.257, 0.307 + ((h - 0.266) * k) / tier, m);
}
function boxRow(a, b, y, z, t, n, p, labels = true) {
  const pitch = (b - a) / n;
  for (let j = 0; j < n; j++) {
    const l = a + j * pitch + 0.009,
      r = l + pitch - 0.014;
    const m = p[j % p.length],
      h = t - (j % 3) * 0.013;
    panel(l, r, y, z, h, m);
    side(l, y, y + 0.116, z, h, m, true);
    under(l, r, y, y + 0.116, h, m);
    if (labels) panel(l + 0.021, r - 0.021, y - 0.002, h - (h - z) * 0.42, h - (h - z) * 0.29, enamel);
  }
}
function chair(x, y, m) {
  B(x - 0.196, y - 0.165, 0.524, x + 0.196, y + 0.194, 0.598, m);
  B(x - 0.193, y + 0.134, 0.59, x + 0.19, y + 0.197, 0.997, m);
  for (const d of [-0.154, 0.154]) B(x + d - 0.019, y - 0.146, 0.147, x + d + 0.019, y + 0.159, 0.531, iron);
}
function meal(x, y, surface, meal, no) {
  B(x - 0.392, y - 0.34, 0.867, x + 0.392, y + 0.342, 0.929, surface);
  pipe(x, y, 0.148, 0.872, 0.064, iron, 6);
  B(x - 0.195, y - 0.219, 0.14, x + 0.195, y + 0.22, 0.178, iron);
  for (const d of [-1, 1]) chair(x + d * 0.589, y, surface === maple ? fir : paint.wine);
  if (meal === 'dim' || meal === 'dumpling') {
    const layers = no === '388' ? 4 : meal === 'dim' ? 2 : 1;
    for (let j = 0; j < layers; j++) {
      const h = 0.929 + j * 0.094;
      pipe(x, y, h, h + 0.086, 0.161, paint.gold, 10);
      pipe(x, y, h + 0.086, h + 0.094, 0.167, maple, 10);
    }
    dish(x - 0.361, x - 0.186, y, 0.93, 1, enamel);
  } else if (meal === 'bbq' || meal === 'pot') {
    pipe(x, y, 0.931, 0.966, 0.217, iron, 10);
    pipe(x, y, 0.966, 0.989, 0.184, satin, 10);
    pipe(x, y, 0.99, 1.013, 0.126, paint.red, 9);
    if (meal === 'bbq') {
      pipe(x, y, 1.879, 2.66, 0.093, zinc, 7);
      pipe(x, y, 1.788, 1.902, 0.193, zinc, 9);
    }
  } else {
    for (const s of [-1, 1]) {
      pipe(x + s * 0.207, y, 0.931, 0.988, 0.118, enamel, 8);
      rod(v(x + s * 0.177, y - 0.162, 0.95), v(x + s * 0.177, y + 0.17, 0.95), 0.011, fir, 4);
    }
    B(x - 0.064, y + 0.142, 0.93, x + 0.047, y + 0.278, 1.098, paint.wine);
  }
}
function counter(a, b, y, m, trim) {
  B(a, y + 0.08, 0.138, b, y + 0.536, 1.082, m);
  B(a - 0.032, y, 1.079, b + 0.03, y + 0.564, 1.147, trim);
  panel(a + 0.071, b - 0.071, y + 0.072, 0.209, 0.292, trim);
  const x = a + (b - a) * 0.72;
  B(x - 0.171, y + 0.117, 1.149, x + 0.158, y + 0.308, 1.205, ink);
  B(x - 0.152, y + 0.16, 1.198, x + 0.166, y + 0.211, 1.431, iron);
  panel(x - 0.138, x + 0.146, y + 0.153, 1.239, 1.394, paint.black);
}
function cards(a, b, y, z, t, n, m) {
  for (let i = 0; i < n; i++) {
    const u = a + ((b - a) * i) / n,
      r = a + ((b - a) * (i + 1)) / n - 0.021;
    B(u, y, z, r, y + 0.035, t, m);
    panel(u + 0.036, r - 0.037, y - 0.003, z + 0.04, t - 0.06, deep);
    for (let k = 0; k < 4; k++)
      panel(u + 0.076, r - 0.091, y - 0.005, t - 0.152 - k * 0.073, t - 0.137 - k * 0.073, k ? cream : lit.yellow);
    panel(u + 0.03, r - 0.031, y - 0.008, t - 0.061, t - 0.043, lit.white);
  }
}
const drinks = [paint.maroon, paint.yellow, paint.bottle, brass, paint.green, paint.red];
function bottles(a, b, y, z, n, p) {
  const w = (b - a) / n;
  for (let j = 0; j < n; j++) {
    const x = a + (j + 0.5) * w,
      m = p[j % p.length],
      r = Math.min(0.052, w * 0.4);
    panel(x - r, x + r, y, z, z + 0.169, m);
    panel(x - 0.4 * r, x + 0.4 * r, y, z + 0.168, z + 0.231, m);
    panel(x - r * 0.87, x + r * 0.87, y - 0.003, z + 0.06, z + 0.126, cream);
  }
}
function dish(a, b, y, z, n, m) {
  const pitch = (b - a) / n;
  for (let j = 0; j < n; j++) {
    const x = a + (j + 0.5) * pitch,
      h = z + 0.143;
    pipe(x, y, z, h, pitch * 0.384, m, 8);
    pipe(x, y, h - 0.021, h + 0.011, pitch * 0.431, iron, 8);
    pipe(x, y, h + 0.012, h + 0.021, pitch * 0.343, enamel, 7);
    B(x - 0.017, y - 0.017, h + 0.021, x + 0.017, y + 0.017, h + 0.048, ink);
  }
}
function fan(x, y, z, r) {
  const p = (i, d) =>
    v(x + r * d * Math.cos(0.22 + (2.7 * i) / 18), y + (i % 2) * 0.019, z + r * d * Math.sin(0.22 + (2.7 * i) / 18));
  for (let i = 0; i < 18; i++) {
    quad(p(i, 0.26), p(i, 1), p(i + 1, 1), p(i + 1, 0.26), i % 2 ? paint.mango : paint.gold);
    quad(p(i, 0.89), p(i, 0.94), p(i + 1, 0.94), p(i + 1, 0.89), paint.red);
    rod(v(x, y - 0.014, z), p(i, 0.844), 0.006, oak, 4);
  }
}
function cycle(x, y, z, r) {
  for (const s of [-1, 1]) {
    ring(x + r * 1.538 * s, y, z, r, r, ink, 0.036, 16);
    ring(x + r * 1.538 * s, y + 0.008, z, r * 0.87, r * 0.87, zinc, 0.012, 16);
    for (let i = 0; i < 6; i++)
      rod(
        v(x + r * 1.538 * s, y, z),
        v(x + r * 1.538 * s + r * 0.873 * Math.cos(i * 1.0472), y, z + r * 0.873 * Math.sin(i * 1.0472)),
        0.004,
        zinc,
        4,
      );
  }
  const p = (a, b) => v(x + r * a, y - 0.037, z + r * b);
  for (const [a, b, c, d] of [
    [-1.54, 0, -0.23, -0.3],
    [-0.23, -0.3, 1, 1],
    [1, 1, -0.6, 1],
    [-0.6, 1, -1.54, 0],
    [-0.23, -0.3, -0.69, 1.41],
    [1.54, 0, 0.84, 1.57],
    [0.79, 1.57, 1.51, 1.7],
  ])
    rod(p(a, b), p(c, d), 0.023, paint.red, 6);
  B(x - r, y - 0.09, z + r * 1.33, x - r * 0.45, y + 0.03, z + r * 1.51, ink);
}
function casework(a, b, y, use) {
  B(a, y + 0.04, 0.213, b, y + 0.595, 0.591, iron);
  under(a, b, y + 0.02, y + 0.56, 0.594, cream);
  under(a, b, y + 0.02, y + 0.56, 1.252, outerGlass);
  panel(a, b, y + 0.032, 0.593, 1.229, outerGlass);
  panel(a, b, y + 0.015, 1.224, 1.266, brass);
  for (const x of [a, b]) B(x - 0.022, y, 0.586, x + 0.022, y + 0.556, 1.265, brass);
  if (use === 'watch' || use === 'optical') {
    for (let j = 0; j < 4; j++) {
      const x = a + ((j + 0.5) * (b - a)) / 4;
      B(x - 0.115, y + 0.11, 0.59, x + 0.115, y + 0.453, 0.818, paint.indigo);
      if (use === 'watch') {
        B(x - 0.034, y + 0.239, 0.814, x + 0.034, y + 0.263, 1.073, brass);
        ellipse(x, y + 0.231, 0.96, 0.129, 0.129, paint.gold, 10);
        ellipse(x, y + 0.229, 0.96, 0.105, 0.105, cream, 10);
        rod(v(x, y + 0.223, 0.96), v(x + 0.027, y + 0.223, 0.927), 0.005, ink, 4);
      } else {
        for (const d of [-0.061, 0.061]) ring(x + d, y + 0.101, 0.77, 0.055, 0.039, j % 2 ? brass : ink, 0.009, 12);
        panel(x - 0.011, x + 0.011, y + 0.101, 0.77, 0.783, brass);
      }
    }
  } else
    for (const z of [0.605, 0.917]) {
      under(a, b, y + 0.049, y + 0.527, z, enamel);
      for (let j = 0; j < 6; j++) {
        const x = a + ((j + 0.5) * (b - a)) / 6;
        pipe(x, y + 0.211, z + 0.007, z + 0.112, 0.094, z > 0.7 ? paint.gold : paint.mango, 8);
        if (use === 'donut') pipe(x, y + 0.211, z + 0.113, z + 0.128, 0.041, fir, 7);
      }
    }
}
function cloth(a, b, y, h) {
  rod(v(a, y, h), v(b, y, h), 0.018, iron, 6);
  const fabrics = [paint.indigo, paint.mango, paint.white, paint.wine, paint.sky, paint.rose];
  for (let k = 0; k < 7; k++) {
    const x = a + 0.19 + (b - a - 0.38) * (k / 6),
      m = fabrics[k % 6],
      d = y - k * 0.014;
    rod(v(x, d, h), v(x, d, h - 0.134), 0.009, iron, 4);
    B(x - 0.149, d, h - 0.921, x + 0.132, d + 0.082, h - 0.185, m);
    B(x - 0.203, d, h - 0.423, x + 0.211, d + 0.086, h - 0.177, m);
    panel(x - 0.04, x + 0.044, d - 0.005, h - 0.31, h - 0.178, cream);
  }
}
function poster(x, y, z, w, h, disc = false) {
  panel(x - w / 2, x + w / 2, y, z, z + h, enamel);
  panel(x - w * 0.458, x + w * 0.458, y - 0.005, z + 0.049, z + h - 0.051, disc ? paint.wine : paint.indigo);
  if (disc) {
    ellipse(x, y - 0.012, z + h * 0.521, w * 0.74, w * 0.74, ink, 15);
    ellipse(x, y - 0.016, z + h * 0.521, w * 0.221, w * 0.221, paint.gold, 9);
  } else
    for (let j = 0; j < 5; j++)
      panel(
        x - w * 0.362,
        x + w * 0.318,
        y - 0.011,
        z + h * 0.392 + 0.079 * j,
        z + h * 0.432 + 0.079 * j,
        j > 2 ? lit.yellow : cream,
      );
}
const food = new Set([
  'noodle',
  'pot',
  'dim',
  'dumpling',
  'bbq',
  'pho',
  'bar',
  'burger',
  'sub',
  'pizza',
  'sweet',
  'donut',
  'tea',
  'bakery',
]);
const cases = new Set(['watch', 'optical', 'donut', 'bakery', 'sweet']);
function furnishing(a, b, d, t, use, theme, faceColour, no) {
  const w = b - a,
    x = (a + b) / 2;
  if (w < 0.63) return;
  switch (use) {
    case 'vinyl':
    case 'music':
      poster(x, d - 0.119, 0.812, Math.min(0.878, w * 0.75), 1.109, true);
      B(a, 0.81, 0.135, b, 1.371, 0.979, oak);
      boxRow(
        a + 0.044,
        b - 0.044,
        0.838,
        0.975,
        1.29,
        Math.ceil(w / 0.292),
        [paint.red, ink, paint.blue, cream, paint.gold],
        false,
      );
      for (let j = 0; j < 3; j++)
        poster(a + (w * (j + 0.5)) / 3, 0.764, 0.892, Math.min(0.269, w / 3 - 0.009), 0.306, true);
      break;
    case 'fan':
    case 'craft': {
      const woven = no === '384',
        depth = woven ? 1.051 : 0.87;
      rack(a, b, depth, 2.194, woven ? oak : theme, 4);
      for (let j = 0; j < 4; j++) {
        const z = 0.313 + j * 0.482;
        if (woven) {
          for (let k = 0; k < 5; k++) {
            const u = a + (w * (k + 0.5)) / 5;
            pipe(u, depth + 0.119, z, z + 0.219, 0.186, maple, 8);
            for (let i = 0; i < 3; i++)
              pipe(u, depth + 0.119, z + 0.032 + i * 0.088, z + 0.051 + i * 0.088, 0.192, oak, 8);
            ring(u, depth + 0.132, z + 0.248, 0.118, 0.118, cream, 0.021, 10);
          }
        } else
          boxRow(
            a + 0.064,
            b - 0.035,
            depth + 0.029,
            z,
            z + 0.32,
            Math.ceil(w / (no === '438' ? 0.347 : 0.221)),
            no === '362' ? [maple, cream, brass] : [enamel, paint.sky, theme, paint.mango, paint.blue, paint.green],
          );
      }
      if (use === 'fan') fan(x, 0.511, 0.502, Math.min(w * 0.412, 0.777));
      break;
    }
    case 'copper':
      rack(a, b, 0.763, 2.339, zinc, 4);
      for (let j = 0; j < 3; j++)
        dish(
          a + 0.023,
          b - 0.017,
          0.899,
          0.324 + j * 0.517,
          Math.min(8, Math.ceil(w / 0.385)),
          j === 1 ? brass : satin,
        );
      boxRow(a, b, 0.751, 1.87, 2.238, Math.ceil(w / 0.44), [paint.maroon, cream, paint.yellow]);
      break;
    case 'bike':
      cycle(x, 0.851, 0.608, Math.min(0.341, w * 0.184));
      poster(x, d - 0.065, 0.717, 0.683, 1.022);
      break;
    case 'beauty':
    case 'cloth':
      if(no==='426'||no==='424')indoorRack(a,b);
      else cloth(a + 0.029, b - 0.03, 0.94, 1.841);
      rack(a, b, d - 0.532, 2.165, iron, 3);
      break;
    case 'clinic':
    case 'studio':
    case 'reception':
    case 'yoga':
    case 'salon':
      if (use === 'salon') {
        ellipse(x, d - 0.092, 1.569, 0.836, 1.306, satin);
        ring(x, d - 0.105, 1.569, 0.438, 0.682, brass, 0.042, 18);
      } else poster(x, d - 0.052, 0.902, 0.733, 1.2);
      chair(x, 1.453, theme);
      break;
    case 'herbs':
    case 'wine':
    case 'pharmacy':
      rack(a, b, 0.841, 2.371, use === 'wine' ? fir : cream, 5);
      for (let j = 0; j < 5; j++)
        bottles(
          a + 0.045,
          b - 0.047,
          0.873,
          0.311 + j * 0.423,
          Math.min(15, Math.ceil(w / 0.158)),
          use === 'pharmacy' ? [cream, paint.blue, paint.green] : drinks,
        );
      break;
    case 'game':
    case 'gift':
    case 'market': {
      const [pitch, count, h, finish, ...stock] = {
        438: [0.219, 5, 2.1, oak, cream, paint.gold, paint.green],
        404: [0.341, 3, 1.66, paint.green, paint.rose, paint.mango, paint.sky],
        402: [0.38, 4, 2.183, iron, paint.sky, paint.blue, cream],
        '425–427': [0.415, 4, 1.81, zinc, cream, maple, cream, paint.red],
        349: [0.28, 3, 1.453, brass, paint.maroon, paint.gold, paint.red],
        '389–391': [0.222, 4, 1.838, ink, paint.violet, ink, paint.rose],
        327: [0.279, 3, 2.119, paint.blue, lit.white, paint.red, cream, paint.blue],
        '366–366A': [0.317, 4, 1.931, maple, paint.bottle, cream, paint.rose],
      }[no] || [0.281, 3, 1.65, theme, theme, faceColour, paint.gold];
      rack(a, b, 0.758, h, finish, count);
      const step = (h - 0.266) / count;
      for (let j = 0; j < count; j++)
        boxRow(a + 0.039, b - 0.039, 0.804, 0.321 + j * step, 0.254 + (j + 1) * step, Math.ceil(w / pitch), stock);
      if (use === 'game') poster(x, 0.731, 0.864, Math.min(0.8, w * 0.711), 0.66);
      break;
    }
    default:
      if (cases.has(use)) casework(a, b, 0.774, use);
      else if (w > 1.632) meal(x, 1.47, no === '421–423' || use === 'pho' ? maple : fir, use, no);
      else chair(x, 1.366, maple);
  }
}
// The two walls of 267 belong to one L-shaped dining room. In the survey
// the north return is square to Spadina to within 0.01 degrees. Its last
// d metres are the entry lobby, shared with the beginning of the long wall.
function burgerCorner(q, t, d) {
  const long = q.start === 0,
    a = q.start,
    b = q.end;
  if (long) {
    side(b, 0.08, d, 0.14, t, deep, true);
    panel(a + d - 0.002, b, d, 0.14, t, fir);
    under(a, b, 0.086, d, 0.162, stone);
    under(a, b, 0.062, d, t, deep, true);
    for (const x of [3.971, 6.133, 12.416, 15.332, 17.228]) {
      meal(x, 0.951, oak, 'burger', '267');
      luminaire(x, 0.951, t, paint.red);
    }
    counter(a + 3.155, b - 0.167, d - 0.891, paint.red, cream);
    cards(a + 3.244, b - 0.282, d - 0.119, 1.548, 2.376, 8, paint.charcoal);
    under(0.632, 1.886, 1.421, 1.581, t - 0.072, glow, true);
  } else {
    side(a, 0.08, d, 0.14, t, deep);
    panel(a, b - d + 0.002, d, 0.14, t, fir);
    under(a, b - d + 0.001, 0.086, d, 0.162, stone);
    under(a, b - d + 0.001, 0.062, d, t, deep, true);
    counter(a + 0.178, b - d - 0.093, d - 0.903, paint.charcoal, cream);
    cards(a + 0.194, b - d - 0.115, d - 0.164, 1.562, 2.314, 2, paint.red);
    meal(a + 1.196, 1.011, maple, 'burger', '267');
    luminaire(a + 1.196, 1.011, t, paint.red);
  }
}
export function shopRoom(q, height, d) {
  if (q.no === '267' && q.store === 'BURGER KING') return burgerCorner(q, height - 0.064, d);
  const { start: a, end: b, use, paint: colour, no, cells } = q,
    w = b - a,
    x = (a + b) * 0.5,
    theme = paint[colour];
  const back = food.has(use) ? (use === 'bar' ? deep : fir) : no === '275' ? paint.white : shadow;
  const t = height - 0.064;
  panel(a, b, d, 0.14, t, back);
  side(a, 0.08, d, 0.14, t, no === '275' ? cream : deep);
  side(b, 0.08, d, 0.14, t, no === '275' ? cream : deep, true);
  if(no==='377'){
    const {a:l,b:r,depth}=cells.find(c=>c.depth);
    under(a,l,.086,d,.162,oak);under(r,b,.086,d,.162,oak);
    under(l,r,depth+.057,d,.162,oak);
  }else under(a, b, 0.086, d, 0.162, food.has(use) ? stone : oak);
  under(a, b, 0.062, d, t, deep, true);
  if (!tenant(q, t, d, fan, dish)) {
    const fixture = Math.min(t - 0.074, 2.648);
    const bespoke = salesFloor(q, d, t);
    if (!bespoke) under(a + 0.28, b - 0.28, 1.539, 1.667, fixture, glow, true);
    if (food.has(use)) {
      cards(a + 0.166, b - 0.146, d - 0.149, 1.576, Math.min(2.37, t - 0.096), Math.min(6, Math.ceil(w / 1.4)), theme);
      counter(
        a + 0.181,
        b - 0.177,
        d - 1.054,
        use === 'burger'
          ? paint.red
          : ['sub', 'tea', 'sweet', 'bakery'].includes(use)
            ? theme
            : use === 'bar'
              ? fir
              : maple,
        use === 'pot' ? ink : cream,
      );
      if (use === 'tea' || use === 'sub') bottles(a + 0.263, x - 0.228, d - 0.776, 1.151, 7, drinks);
    } else if (!bespoke && use !== 'cloth' && use !== 'beauty') {
      B(a + 0.036, d - 0.19, 0.302, b - 0.046, d - 0.068, 0.466, theme);
      B(a + 0.036, d - 0.19, 1.165, b - 0.046, d - 0.068, 1.261, theme);
    }
    const shelves = [];
    let left = a + q.pier + 0.04;
    for (const cell of cells) {
      if (cell.depth || cell.key === 'p') {
        if (cell.a - left > 0.65) shelves.push([left, cell.a - 0.033]);
        left = cell.b + 0.044;
      }
    }
    if (b - q.pier - left > 0.65) shelves.push([left, b - q.pier - 0.069]);
    for (const [l, r] of shelves) {
      if (!exhibit(l, r, d, no, use, l === shelves[0][0])) furnishing(l, r, d, fixture, use, theme, paint[q.ink], no);
      if (food.has(use) && r - l > 1.42) luminaire((l + r) / 2, 1.226, t, theme);
    }
    if (['bbq', 'dim', 'pot', 'dumpling', 'noodle'].includes(use) && w > 4.11) {
      for (const c of [a + 0.466, b - 0.468]) {
        pipe(c, 0.518, t - 0.185, t, 0.01, brass, 4);
        for (const [offset, r] of [
          [0.198, 0.103],
          [0.27, 0.152],
          [0.356, 0.172],
          [0.434, 0.141],
          [0.504, 0.09],
        ])
          pipe(c, 0.518, t - offset - 0.076, t - offset, r, offset === 0.198 ? brass : lit.red, 8);
        pipe(c, 0.518, t - 0.704, t - 0.575, 0.023, paint.yellow, 5);
      }
    }
  }
  // Limit dynamic lights to the major public rooms.
  if (
    ['474', '462–464', '421–423', '410', '400', '379', '360', '350', '346', '345', '335–337', '332', '309'].includes(no)
  )
    emitter(v(x, 0.713, 2.468), 4.01, 10.5, 0xffce8b, 2);
}
