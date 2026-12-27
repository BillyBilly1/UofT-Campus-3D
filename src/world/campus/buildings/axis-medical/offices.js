import {
  B,
  M,
  rod,
  quad,
  group,
  segment,
  shift,
  shop,
  letters,
  edge,
  shell,
  ribbon,
  bays,
  plant,
  coping,
  screen,
  vents,
  ash,
  light,
  stone,
  teal,
  prism,
  cloud,
  zinc,
  metal,
  blue,
  ice,
  granite,
  bronze,
  ink,
  red,
  emitter,
  aluminium,
  store,
  bushes,
  hood,
  warm,
  concrete,
} from './components.js';
const mirror = new M(0x7499ac, -7),
  paleBlue = new M(0xa4b9c0, -6),
  white = new M(0xe2e0d6, 0.0214),
  black = new M(0x29292e, 0.37),
  navy = new M(0x243744, 0.404),
  buff = new M(0xc0ad8f, 0.0216),
  green = new M(0x216a42, 0.28),
  burgundy = new M(0x85281e, 0.189),
  scotia = new M(0xb62a26, 0.211),
  pink = new M(0xb44073, 0.211);
// Revolving leaves in a cylindrical stainless surround. The jambs stop at
// 60 degrees either side of each opening. Keep clear of the glazing return.
function revolving(f, x, d, r) {
  const p = (a, z, rr = r) => f.at(x + Math.cos(a) * rr, z, d + Math.sin(a) * rr);
  for (let j = 0; j < 32; j++) {
    const a = (j * Math.PI) / 16,
      b = a + Math.PI / 16;
    if (j < 5 || j > 26 || (j > 10 && j < 21)) quad(p(a, 0.207), p(b, 0.207), p(b, 2.803), p(a, 2.803), cloud);
    for (const z of [0.246, 2.789]) rod(p(a, z), p(b, z), 0.047, aluminium, 5);
  }
  rod(f.at(x, 0.193, d), f.at(x, 2.841, d), 0.068, zinc, 8);
  for (let j = 0; j < 4; j++) {
    const a = 0.444 + (j * Math.PI) / 2;
    quad(f.at(x, 0.267, d), p(a, 0.267), p(a, 2.736), f.at(x, 2.736, d), prism);
    rod(p(a, 0.24), p(a, 2.753), 0.027, zinc, 5);
    rod(f.at(x, 0.981, d), p(a, 0.981), 0.024, zinc, 5);
  }
}
export function industrial() {
  group('大学大道522号 · 522 University / office grid and colonnade');
  // The 1960s frame has 13 stacked rows above two open lobby levels.
  shell(
    'm867',
    (f, i, z, h) => {
      const w = f.width;
      if (w > 4) {
        const n = i === 6 || i === 0 ? 14 : 10;
        bays(f, 11.173, h, 13, n, white, {
          ratio: 0.789,
          height: 0.733,
          glass: cloud,
          frame: metal,
          bar: 1,
          depth: 0.342,
          sill: concrete,
        });
        f.ledge(0, w, 9.086, 11.274, -0.62, 0.087, white);
        for (let k = 0; k <= n; k++) {
          const x = (k * w) / n;
          f.ledge(x - 0.138, x + 0.138, 10.956, h, -0.324, 0.224, white);
          f.ledge(x - 0.147, x + 0.147, 9.187, 10.979, 0.057, 0.119, concrete);
        }
        for (let j = 0; j < 14; j++) {
          const t = 11.172 + (j * (h - 11.172)) / 13;
          f.ledge(0, w, t - 0.143, t + 0.149, -0.239, 0.115, concrete);
        }
      } else f.panel(0, w, z, h, 0, white);
      coping(f, h);
    },
    granite,
    9.11,
  );
  shell('522Lobby', (f, i, z, h) => {
    if (i === 3) {
      shop(f, 0.158, 4.47, [18.36, 21.73], black, 1.824);
      for (const x of [18.421, 21.691]) revolving(f, x, 0.264, 1.316);
      f.ledge(13.934, 26.17, 2.846, 3.713, -0.098, 2.119, metal);
      letters(f, '522 UNIVERSITY', 20.061, 3.086, 6.236, 0.388, 2.181, ice);
      store(shift(f, 0.491, 27.817, 40.04), 'SCOTIABANK', scotia, ice, 'bank', 4.29, 0.366);
    } else shop(f, 0.189, 4.479, [], metal, 1.637, 0x504e46);
    f.ledge(0, f.width, 4.467, 5.116, -0.162, 0.723, concrete);
    screen(f, 5.108, h, 1, Math.ceil(f.width / 1.767), prism, black, zinc);
  });
  for (const [x, y] of [
    [924.736, -824.01],
    [924.96, -866.699],
    [925.8, -846.76],
    [895.242, -867.03],
    [894.787, -823.359],
  ]) {
    B(x - 0.636, y - 0.638, 0.19, x + 0.636, y + 0.638, 9.214, white);
    B(x - 0.646, y - 0.654, 0.154, x + 0.646, y + 0.654, 0.443, ash);
    for (const s of [-1, 1])
      B(x + 0.636, y + s * 0.453 - 0.022, 0.437, x + 0.67, y + s * 0.453 + 0.022, 9.125, concrete);
  }
  const f = edge('522Lobby', 3);
  for (const [a, b] of [
    [1.563, 5.283],
    [10.548, 14.359],
    [26.543, 30.283],
  ])
    bushes(f, a, b, 2.946, 1.177);
  shell('m1585', (f, i, z, h) => {
    vents(f, z, h);
    coping(f, h);
  });
  plant(910.33, -854.01, 62.5, 1.169, 2);
}
export function rehabilitation() {
  group('多大康复科学楼 · University of Toronto / 500 University');
  shell('m874', (f, i, z, h) => {
    const w = f.width;
    if (i === 1) {
      shop(f, 0.18, 4.566, [14.57, 17.554], zinc, 1.636);
      f.ledge(10.445, 22.337, 3.116, 4.025, -0.048, 2.342, aluminium);
      letters(f, 'FACULTY OF MEDICINE', 16.124, 3.549, 7.316, 0.308, 2.379, black);
      letters(f, 'UNIVERSITY OF TORONTO', 16.11, 3.243, 5.34, 0.181, 2.382, black);
      letters(f, '500', 11.54, 3.316, 1.471, 0.486, 2.396, black);
      for (let x = 11.33; x < 22; x += 1.155) rod(f.at(x, 3.045, 1.781), f.at(x, 3.129, 1.781), 0.088, warm, 8);
      for (const u of [8.011, 23.844]) bushes(f, u - 1.731, u + 1.731, 0.363, 1.121);
      emitter(f.at(15.622, 2.98, 1.751), 5.72, 11.763, 0xffe4bf);
    } else shop(f, 0.176, 4.567, [], metal, 2.08);
    screen(f, 4.557, h, 9, i === 1 || i === 3 ? 16 : 19, mirror, metal, navy);
    for (let j = 0; j < w; j += w / (i === 1 || i === 3 ? 16 : 19)) {
      rod(f.at(j, 0.163, 0.249), f.at(j, h, 0.249), 0.064, zinc, 6);
      for (const t of [4.56, 8.41, 12.24, 16.07, 19.89])
        f.ledge(j - 0.113, j + 0.113, t - 0.133, t + 0.094, 0.027, 0.361, metal);
    }
    coping(f, h);
  });
  shell('m1584', (f, i, z, h) => {
    vents(f, z, h);
    coping(f, h);
  });
}
function shutter(f, i, z, h) {
  const w = f.width,
    front = f.n.x < -0.93,
    outer = i % 2;
  if (w < 1.33) {
    f.panel(0, w, z, h, 0, ice);
    return;
  }
  if (front && w < 4.85) {
    bays(f, z, h, 12, 1, ice, { ratio: 0.565, height: 0.548, bar: 1, glass: mirror, sill: zinc, frame: aluminium });
    for (const x of [0.148, w - 0.192]) f.ledge(x - 0.112, x + 0.112, z, h, -0.076, 0.215, aluminium);
  } else {
    screen(f, z, h, Math.round((h - z) / 3.9245), Math.ceil(w / 1.621), cloud, aluminium, paleBlue);
    for (let x = 0.1; x < w; x += 6.23) f.ledge(x - 0.05, x + 0.05, z, h, -0.129, 0.176, ice);
  }
}
function raisedShop(f, word, tint, kind, h = 4.481, pos = 0.67) {
  store(shift(f, -0.32), word, tint, ice, kind, h, pos);
  f.ledge(0, f.width, h - 0.943, h - 0.822, -0.313, 0.19, metal);
  f.ledge(0, f.width, h, 6.2, -0.611, 0.031, aluminium);
}
export function elm() {
  group('榆树街与大学大道525号 · 525 University / west bow and Elm storefronts');
  shell('m2222', (f, i, z, h) => {
    const w = f.width;
    if (i === 27) {
      for (const [a, b, name, tint, type] of [
        [0, 11.19, 'FIREHOUSE SUBS', red, 'cafe'],
        [11.19, 22.07, 'MISTER PHARMACIST', blue, 'retail'],
        [22.07, 35.714, 'FRESHSLICE PIZZA', red, 'cafe'],
        [35.714, w, 'ISTILO SALON', ink, 'retail'],
      ]) {
        raisedShop(shift(f, 0, a, b), name, tint, type, 4.12, a === 0 ? 0.31 : 0.69);
        if (a === 0 || a === 22.07) hood(f, (a + b) / 2, 4.331, b - a - 0.342, 1.41, zinc);
      }
    } else if (i === 4 || i === 25) {
      raisedShop(f, i === 4 ? 'CHIPOTLE' : 'FIREHOUSE SUBS', i === 4 ? burgundy : red, 'cafe', 4.287, 0.56);
    } else if (i === 0) {
      raisedShop(shift(f, 0, w - 10.227, w), 'CHIPOTLE MEXICAN GRILL', burgundy, 'cafe', 4.602);
      shop(shift(f, 0.01, 0, w - 10.227), 0.177, h, [], ink, 1.748);
    } else if (i === 7 || i === 22 || (i >= 11 && i <= 18)) {
      if (i >= 11 && i <= 18) {
        if (i !== 11) return;
        const base = segment([989.66, -839.61], [989.31, -831.84]);
        shop(shift(base, -1.453), 0.163, h, [2.863, 5.158], metal, 1.354, 0x846844);
        base.ledge(-0.315, base.width + 0.315, 5.692, h, -1.581, 1.261, metal);
        letters(base, '525 UNIVERSITY', 3.816, 5.786, 4.62, 0.319, 1.309, ice);
        for (let j = 0; j < 7; j++)
          base.ledge(0.146, 7.335, 5.538, 5.662, -1.45 + 0.364 * j, -1.361 + 0.364 * j, j % 2 ? warm : concrete);
        emitter(base.at(3.41, 5.198, 0.02), 6.33, 17.085, 0xffd991);
      } else {
        f.ledge(0, w, z, h, -0.743, 0.086, ice);
        f.ledge(w * 0.25, w * 0.737, 0.21, 4.317, 0.05, 0.114, zinc);
      }
    } else if (w > 2.7) shop(f, 0.186, h, [], black, 1.463);
    else f.panel(0, w, z, h, 0, ice);
  });
  for (const k of [2226, 2227, 2228, 2229, 2230, 2224, 2225])
    shell('m' + k, (f, i, z, h) => {
      if (k === 2224 || k === 2225) {
        if (i === 1) f.panel(0, f.width, z, h, 0, ink);
        else {
          screen(f, z, h, 11, Math.max(1, Math.round(f.width / 0.884)), mirror, navy, teal);
          if (k === 2224) f.ledge(0, f.width, 6.188, 7.353, -0.279, 0.187, black);
        }
      } else shutter(f, i, z, h);
      coping(f, h, aluminium);
    });
  plant(1000.6, -836.54, 62, 1.487, 3);
}
export function university505() {
  group('大学大道505号 · 505 University / arc canopy and Edward Street');
  shell('m2233', (f, i, z, h) => {
    const w = f.width;
    if (i === 1) {
      const x = w / 2;
      store(shift(f, 0, w - 8.859, w), 'CULTURES', green, ice, 'cafe', 4.16, 0.71);
      shop(shift(f, 0, 0, w - 8.859), 0.171, 4.172, [10.426], metal, 1.588, 0x777462);
      f.ledge(0, w, 4.161, 4.722, -0.09, 0.076, light);
      for (let j = 0; j < 18; j++) {
        const point = (u, z) => f.at(1.425 + (u * (w - 2.85)) / 18, z, 0.496 + Math.sin((u * Math.PI) / 18) * 2.73);
        quad(point(j + 1, 3.4), point(j, 3.4), point(j, 4.633), point(j + 1, 4.633), aluminium);
        quad(point(j, 3.394), point(j + 1, 3.394), f.at(x, 3.394, -1.443), f.at(x, 3.394, -1.443), light);
        quad(point(j + 1, 4.63), point(j, 4.63), f.at(x, 4.63, -1.443), f.at(x, 4.63, -1.443), zinc);
        rod(point(j, 3.39), point(j, 4.655), 0.021, metal, 5);
      }
      f.ledge(x - 1.044, x + 1.044, 3.298, 4.766, 3.127, 3.356, concrete);
      letters(f, '505', x, 3.798, 1.595, 0.486, 3.39, ice);
      letters(f, '505', 10.396, 2.819, 0.762, 0.235, 0.022, ice);
      emitter(f.at(x, 3.115, 1.964), 6.37, 21.561, 0xffe1b4);
    } else if (i === 0 || i === 2) {
      if (i === 2) {
        shop(shift(f, 0, 0, 8.678), 0.164, 4.718, [], bronze, 1.618);
        shop(shift(f, 0, 8.685, w), 0.157, 4.718, [], bronze, 1.832);
      } else shop(f, 0.157, 4.718, [8.281], bronze, 1.927);
    } else shop(f, 0.162, 4.718, [], zinc, 2.441);
    if (i === 0 || i === 2) {
      bays(f, 4.718, 81.127, 19, 22, buff, {
        bar: 1,
        frame: bronze,
        ratio: 0.664,
        height: 0.527,
        depth: 0.212,
        glass: cloud,
        sill: null,
      });
      for (const x of [0.41, w - 0.41]) f.ledge(x - 0.173, x + 0.173, 0.147, 81.39, -0.074, 0.131, buff);
    } else {
      ribbon(f, 4.718, 81.12, 19, buff, teal, w / 14, bronze, 0.713);
      for (let j = 0; j <= 14; j++) {
        const x = (j * w) / 14;
        f.ledge(x - 0.138, x + 0.138, 4.711, 81.309, -0.038, 0.418, stone);
        f.ledge(x - 0.062, x + 0.062, 4.706, 81.329, 0.414, 0.469, buff);
      }
    }
    f.ledge(-0.49, w + 0.49, 81.11, h, -0.291, 1.414, bronze);
    coping(f, h, metal, 1.483);
  });
  shell('m2235', (f, i, z, h) => {
    f.panel(0, f.width, z, h, 0, light);
    for (let t = z + 0.41; t < h; t += 0.61) f.panel(0, f.width, t, t + 0.057, 0.041, ash);
    coping(f, h);
  });
  for (const name of ['m2231', 'm2232'])
    shell(name, (f, i, z, h) => {
      if (i === 1) {
        if (name === 'm2231') {
          store(shift(f, 0, 0, 4.159), 'THAI EXPRESS', pink, ice, 'cafe', h - 0.093, 0.54);
          store(shift(f, 0, 4.159, f.width), 'SUSHIMAN', red, ice, 'cafe', h - 0.09, 0.497);
        } else store(f, 'THE PRINTING HOUSE', ink, ice, 'retail', h - 0.05, 0.36);
      } else if (i === 0 && name === 'm2232') store(f, 'THE PRINTING HOUSE', ink, ice, 'retail', h - 0.05, 0.683);
      else shop(f, 0.147, h, [], metal, 1.631);
      coping(f, h, zinc);
    });
}
