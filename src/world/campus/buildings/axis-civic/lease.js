// Lease boundaries and sign treatments are kept with the street address.
// Each shop has its own proportions, door position, lighting & display type.
import { simcoePiers } from './plan.js';
import {
  M,
  B,
  v,
  Y,
  Z,
  quad,
  face,
  rod,
  rodZ,
  panel,
  group,
  sides,
  elevation,
  oak,
  lead,
  night,
  stone,
  zinc,
  iron,
  ice,
  cream,
  brass,
  ash,
  glazing,
  emitter,
  lamp,
  lumen,
  door,
  canopy,
  text,
  flag,
  rail,
  pediment,
  coping,
  vent,
  grid,
  hip,
  pair,
  sashRow,
  lintel,
  urn,
} from './detail.js';
const blue = new M(0x19437d, 0.28),
  teal = new M(0x3fa6a7, 0.38),
  gold = new M(0xedbb59, 1.46),
  white = new M(0xf4efe9, 1.26),
  red = new M(0xb72830, 1.34),
  black = new M(0x24232a, 0.32);
export function shop(l, r, name, kind, bg, ink = white, entry = 0.81, h = 4.28, sign = 0.83, angle = 0) {
  const w = r - l,
    x = (l + r) / 2,
    wide = w > 7.9,
    bay = Math.min(1.97, w * 0.311),
    pos = l + Math.max(bay * 0.5 + 0.12, Math.min(w - bay * 0.5 - 0.12, w * entry)),
    low = h - sign,
    back = wide ? 6.24 : 4.56;
  const color = typeof bg === 'number' ? new M(bg, 0.32) : bg,
    m = kind === 'bank' ? ice : kind === 'food' ? oak : kind === 'market' ? cream : kind === 'pub' ? brass : zinc;
  panel(
    l,
    r,
    back,
    0.114,
    h,
    new M(kind === 'food' ? 0x937351 : kind === 'bank' ? 0xafa99d : kind === 'pub' ? 0x69523f : 0x6c6258, 0.37923),
  );
  for (let a of [l, r]) {
    face(v(a, 0.16, 0.18), Y.scale(back - 0.16), Z.scale(h - 0.18), m);
    B(a - 0.036, -0.061, 0.122, a + 0.036, 0.415, h, lead);
  }
  B(l, 0.07, 0.115, r, back, 0.212, ash);
  B(l, 0.06, low - 0.113, r, back, h, night);
  for (let [a, b] of [
    [l, pos - bay * 0.5],
    [pos + bay * 0.5, r],
  ]) {
    const n = Math.ceil((b - a) / 1.89);
    for (let i = 0; i < n; i++) {
      const u = a + ((b - a) * i) / n,
        t = u + (b - a) / n;
      panel(u, t, 0.168, 0.452, low, glazing());
      B(u - 0.033, 0.076, 0.18, u + 0.033, 0.23, low, lead);
      B(u, 0.028, 0.139, t, 0.23, 0.476, kind === 'food' ? color : lead);
      B(u, 0.061, low - 0.62, t, 0.207, low - 0.554, lead);
    }
  }
  door(pos, 0.171, 0.212, bay, 2.431, lead);
  panel(pos - bay * 0.5, pos + bay * 0.5, 0.169, 2.643, low, glazing());
  // Projecting fascia, illuminated face and underside, isolated from glass.
  B(l, -0.123, low, r, 0.19, h, color);
  B(l, -0.181, low - 0.042, r, 0.069, low + 0.025, lead);
  if (name) {
    const logo = Math.min(w * 0.81, name.length * sign * 0.466);
    text(name, x, -0.147, low + sign * 0.51, logo, Math.min(sign * 0.58, (logo / name.length) * 1.39), ink, angle);
  }
  const count = Math.max(1, Math.floor(w / 1.7));
  for (let i = 0; i < count; i++) {
    let a = l + ((i + 0.5) * w) / count;
    if (kind === 'food' || kind === 'pub') {
      rodZ(a, 1.621, low - 0.68, low - 0.089, 0.011, lead, 5);
      rodZ(a, 1.621, low - 0.811, low - 0.681, 0.139, lamp, 9, 0.049);
      if (Math.abs(a - pos) > 0.89) {
        B(a - 0.54, 0.818, 0.929, a + 0.54, 1.43, 1.014, oak);
        for (let s of pair) {
          rodZ(a + s * 0.327, 1.6, 0.21, 0.671, 0.042, lead, 6);
          rodZ(a + s * 0.327, 1.6, 0.658, 0.738, 0.179, m, 9);
        }
        rodZ(a, 1.139, 0.212, 0.959, 0.054, zinc, 6);
      }
      B(a - 0.799, back - 0.34, 1.46, a + 0.799, back - 0.11, 2.445, iron);
      for (let j = 0; j < 6; j++)
        panel(
          a - 0.62,
          a + 0.412 + (j % 3) * 0.061,
          back - 0.35,
          1.61 + j * 0.126,
          1.64 + j * 0.126,
          j % 3 ? ice : lamp,
        );
    } else if (kind === 'bank') {
      if (i % 2) {
        B(a - 0.6, 2.16, 0.214, a + 0.6, 3.57, 2.29, stone);
        B(a - 0.53, 2.138, 0.659, a + 0.53, 2.171, 2.143, blue);
        panel(a - 0.373, a + 0.373, 2.124, 1.21, 1.828, lumen);
      } else {
        B(a - 0.667, 1.48, 0.24, a + 0.667, 1.976, 1.04, m);
        B(a - 0.419, 1.58, 1.05, a + 0.419, 1.681, 1.509, iron);
      }
    } else {
      for (let j = 0; j < 4; j++) {
        const z = 0.471 + j * 0.432;
        B(a - 0.681, 2.3, z, a + 0.681, 2.941, z + 0.055, m);
        for (let k = 0; k < 6; k++) {
          const d = a - 0.61 + k * 0.201;
          B(
            d,
            2.343,
            z + 0.055,
            d + 0.142,
            2.65,
            z + 0.272 + 0.059 * ((k + i) % 3),
            [color, ice, cream, lead, brass][(i + j + k) % 5],
          );
        }
      }
    }
    if (i % 2 === 0) B(a - 0.51, 2.668, low - 0.17, a + 0.511, 2.757, low - 0.109, lumen);
  }
  B(l + 0.12, back - 1.431, 0.22, r - 0.12, back - 0.797, 1.126, m);
  B(l + 0.084, back - 1.52, 1.117, r - 0.084, back - 0.68, 1.191, stone);
  if (kind === 'food' || kind === 'pub')
    for (let a = l + 0.29; a < r - 0.38; a += 0.349) rodZ(a, back - 1.32, 1.193, 1.381, 0.082, cream, 7, 0.062);
  emitter(v(x, 2.493, low - 0.423), wide ? 6.4 : 4.56, 1.29, kind === 'bank' ? 0xe1eefc : 0xffd8aa);
}
function aFrame(x, y, ink) {
  for (let s of pair) {
    const a = v(x - 0.306, y + s * 0.292, 0.195),
      b = v(x + 0.306, y + s * 0.292, 0.195);
    quad(a, b, v(x + 0.303, y, 1.032), v(x - 0.303, y, 1.032), ink);
    for (let p of [a, b]) rod(p, p.add(v(0, -s * 0.292, 0.878)), 0.027, lead, 5);
  }
}
function hongFace(w) {
  shop(0, w, 'HONG SHING', 'food', 0x34363b, white, 0.79, 3.62, 0.77, 0.066);
  panel(0, w, 0.062, 0.59, 2.69, ash);
  B(0, -0.091, 3.62, w, 0.187, 6.86, teal);
  for (let t = 0.059; t < w; t += 0.124) B(t, -0.115, 3.62, t + 0.02, -0.069, 6.837, teal);
  text('JUJU', w * 0.426, -0.174, 5.12, w * 0.246, 0.896, white, 0.058);
  text('CAFE', w * 0.718, -0.18, 5.4, w * 0.17, 0.314, white);
  text('BOARD GAMES', w * 0.717, -0.183, 4.969, w * 0.217, 0.271, white);
}
export function dundas() {
  group('Dundas West • 209 to 197 and 58 Centre');
  const charcoal = new M(0x38353a, 0.0215),
    ochre = new M(0xb18170, 0.0215);
  // Looking from the north walk, highest numbers are on the right.
  elevation(1048.9, -1001.8, 2, () => {
    for (const [a, b, name, kind, bg, ink, d, slant] of [
      [0, 6.65, 'ALI BABAS', 'food', black, gold, 0.6, 0.15],
      [6.65, 11.18, 'CHA MIAO', 'food', black, white, 0.82],
      [11.18, 15.52, 'VAPE OCEAN', 'market', black, white, 0.26],
      [15.52, 19.51, 'MAKI MART', 'food', ice, red, 0.8],
      [19.51, 24.36, 'ROLLTATION', 'food', black, white, 0.787, 0.133],
      [24.36, 29.5, 'UNIVERSITY FOOD COURT', 'food', teal, blue, 0.775],
    ]) {
      shop(a, b, name, kind, bg, ink, d, 3.63, 0.865, slant);
      if (a === 24.36) {
        panel(a + 0.157, b - 1.39, 0.034, 0.555, 1.58, red);
        panel(a + 0.144, b - 1.39, 0.041, 2.2, 2.94, teal);
      }
      if (a === 19.51) aFrame(a + 0.88, -0.99, cream);
      if (a === 6.65) {
        for (let i = 0; i < 2; i++)
          rod(v(a + 0.328 + i * 0.157, -0.159, 3.359), v(a + 0.461 + i * 0.157, -0.17, 3.543), 0.026, white, 5);
      }
    }
    sashRow(0, 6.65, 0, 3.63, 7.77, 1, ochre, ash, false, 0.7, 3, 2, lead);
    text('DENTAL OFFICE', 3.325, -0.115, 7.211, 4.846, 0.343, white);
    sashRow(6.65, 11.18, 0, 3.63, 7.079, 1, ochre, stone, false, 0.55, 2, 2);
    sashRow(11.18, 29.5, 0, 3.63, 6.85, 8, charcoal, charcoal, false, 0.478, 1, 2);
  });
  for (let [a, b, h] of [
    [1019.4, 1037.72, 6.85],
    [1037.72, 1042.25, 7.079],
    [1042.25, 1048.9, 7.77],
  ]) {
    B(a, -1024.2, 0.101, Math.min(b, 1042.32), -1008.34, h, ochre);
    B(a, -1008.36, 0.124, Math.min(b, 1042.32), -1008.07, 3.61, lead);
    B(a, -1008.35, 3.58, Math.min(b, 1042.32), -1004.1, h, a === 1019.4 ? charcoal : ochre);
    coping(a, -1024.2, b, -1001.8, h);
  }
  elevation(1048.9, -1024.2, 1, () => {
    shop(0, 13.16, 'WAH TOO SEAFOOD', 'food', 0x8a1b20, gold, 0.27, 3.512, 0.729);
    grid(13.16, 19.12, 0, 0.176, 3.512, 3, 1, lead, 0.069, 0.42, { depth: 2.76, pane: glazing() });
    panel(19.12, 22.4, 0, 0.186, 3.513, ochre);
    sashRow(0, 22.4, 0, 3.512, 7.77, 5, ochre, ash, false, 0.55);
  });
  group('Dundas and Centre • Hong Shing and JuJu');
  elevation(1080, -1001.4, 2, () => hongFace(12));
  elevation(1068, -1001.4, 3, () => hongFace(19.6));
  B(1074.32, -1022, 0.12, 1080, -1007.9, 6.87, ochre);
  coping(1068, -1022, 1080, -1001.4, 6.87);
  group('Dundas West • 189 to 181 gabled terraces');
  for (let [x, w, name, bg, colour, d, h] of [
    [1080, 4.16, 'USLURP NOODLE', 0x71303b, white, 0.23, 6.97],
    [1084.16, 4.34, 'BIG BELLY', 0x60a228, white, 0.83, 6.79],
    [1088.5, 4.8, 'MOMS PAN FRIED BUN', ice, black, 0.82, 6.84],
    [1093.3, 5.44, 'HOT HOT RICE NOODLE', black, white, 0.24, 6.956],
    [1098.74, 6.26, 'INDIAN BIRIYANI HOUSE', 0x60272c, gold, 0.61, 7.01],
  ]) {
    elevation(x + w, -1001.4, 2, () => {
      shop(0, w, name, 'food', bg, colour, d, 3.636, 0.917);
      sashRow(0, w, 0, 3.636, h, 1, ochre, stone, false, 0.46, 2, 3);
      pediment(w * 0.5, -0.191, h, w * 0.51, 1.993, ochre, cream);
    });
    B(x, -1022, 0.133, x + w - 0.014, -1008.68, h, ochre);
    hip(x, x + w, -1022, -1001.4, h, h + 2.029, w * 0.48, 0.1);
  }
}
export function queen() {
  group('Queen West • 180 Federal Court and Mackenzie');
  const buff = new M(0xb1a797, 0.0214),
    dark = new M(0x4a4542, 0.0215),
    oxblood = new M(0x7c2637, 0.29);
  elevation(821, -1438.3, 0, () => {
    shop(0, 25.81, 'PLANTA QUEEN', 'food', oxblood, ice, 0.67, 4.766, 0.679);
    for (let j = 1; j <= 24; j++) {
      B(j - 0.12, -0.174, 0.154, j - 0.085, 0.072, 1.177, oxblood);
    }
    grid(25.81, 46.46, 0, 0.189, 4.766, 10, 1, lead, 0.081, 0.121, { depth: 4.31, pane: glazing() });
    canopy(27.1, 45.26, 0, 4.76, 2.26);
    shop(46.46, 63.87, 'GREEN BOX', 'food', 0x305e46, white, 0.81, 4.766, 0.41);
    // The shop corner returns along the lane. Only the high canopy and
    // cantilever extend over the trafficable width of Simcoe Street.
    B(63.87, 0, 0.152, 64.44, 0.32, 4.766, zinc);
    for (let p of [26.1, 46.4, 63.7]) rodZ(p, -0.34, 0.17, 7.91, 0.457, zinc, 12);
    B(25.41, -2.231, 7.64, 75.61, 0.761, 8.07, ice);
    grid(0, 64.44, 0, 4.766, 8.11, 27, 1, stone, 0.134, 0.313, { trim: lead });
  });
  sides(
    821,
    -1438.3,
    885.44,
    -1409.5,
    (w, d) => {
      grid(0, w, 0, 0.152, 8.11, d % 2 ? 12 : 24, 2, zinc, 0.118, 0.328, { trim: lead, depth: 3.6, bay: 4 });
    },
    [0],
  );
  sides(821, -1438.3, 885.44, -1409.5, (w, d) => {
    grid(0, w, 0, 8.11, 63.31, d % 2 ? 12 : 26, 13, buff, 0.409, 1.39, {
      trim: buff,
      lip: 0.101,
      profile: 2,
      bay: 5,
      roof: true,
    });
  });
  sides(
    885.52,
    -1430.54,
    896.5,
    -1410.1,
    (w, d) => grid(0, w, 0, 8.11, 63.31, d % 2 ? 10 : 5, 13, lead, 0.119, 0.939, { trim: zinc, profile: 1 }),
    [3],
  );
  coping(821, -1438.3, 896.5, -1409.5, 63.35);
  B(885.44, -1438.3, 8.08, 896.5, -1409.5, 8.37, ice);
  for (const [x, y, r] of simcoePiers) rodZ(x, y, 0.08, y < -1438 ? 7.91 : 8.11, r, zinc, 12);
  B(885.5, -1431.27, 63.41, 897, -1409.5, 64.06, ice);
  vent(833, -1428, 63.37, 21, 7, 3.1);
  group('The Rex • Queen Street marquee');
  elevation(807, -1438.6, 0, () => {
    shop(0, 13.8, 'THE REX', 'pub', 0x182e52, gold, 0.615, 4.5, 1.2);
    for (let k = 0; k < 2; k++) sashRow(0, 13.8, 0, 4.51 + k * 3.43, 7.94 + k * 3.43, 4, dark, stone, false, 0.45);
    B(4, -1.21, 3.657, 12, 0.14, 4.716, cream);
    text('JAZZ AND BLUES BAR', 8, -1.239, 4.118, 6.88, 0.449, night);
  });
  sides(807, -1438.6, 820.8, -1409, (w, d) => sashRow(0, w, 0, 0.162, 11.37, d === 2 ? 4 : 7, dark), [0]);
  coping(807, -1438.6, 820.8, -1409, 11.378);
  group('Queen West • 219 to 231 • retail and apartments');
  elevation(874.4, -1459.2, 2, () => {
    shop(0, 21.89, 'STARBUCKS', 'food', black, ice, 0.71, 4.62, 0.543);
    shop(21.89, 29.94, 'REAL FRUIT', 'food', black, white, 0.311, 4.62, 0.81);
    for (let x of [5.28, 16.18]) {
      rod(v(x, -0.189, 4.117), v(x, -0.245, 4.117), 0.482, new M(0x226347, 0.31), 17);
      rod(v(x, -0.246, 4.117), v(x, -0.271, 4.117), 0.311, ice, 17);
    }
    grid(0, 29.94, 0, 4.62, 14.25, 14, 2, night, 0.104, 0.216, { profile: 1, bay: 5 });
    shop(29.94, 34.74, '4EVER SUSHI', 'food', black, white, 0.82, 3.49, 0.647);
    shop(34.74, 39.12, 'CLUTCH VAPE', 'market', oxblood, ice, 0.22, 3.49, 0.491);
    shop(39.12, 44.28, 'TORONTO CANNABIS', 'market', 0x464045, cream, 0.769, 3.49, 0.568);
    shop(44.28, 50.8, 'TOWER BARBER', 'market', 0x4c484c, cream, 0.316, 3.49, 0.744);
    sashRow(29.94, 50.8, 0, 3.49, 6.939, 7, dark, stone, false, 0.52);
    lintel(29.94, 50.8, 6.994, cream, 0.247, 0, true);
  });
  sides(823.6, -1475, 844.46, -1459.2, (w) => sashRow(0, w, 0, 0.163, 6.94, 4, dark), [2, 1]);
  coping(823.6, -1475, 844.46, -1459.2, 7.09);
  sides(844.5, -1488, 874.4, -1459.2, (w) => grid(0, w, 0, 0.19, 14.25, 12, 3, night, 0.121, 0.407, { profile: 1 }), [
    2,
  ]);
  coping(844.5, -1488, 874.4, -1459.2, 14.25);
  // The red/dark glass balcony strips at 210 Simcoe's Queen neighbour.
  for (let k = 0; k < 21; k++) {
    let x = 846.89 + (k % 4 === 2 ? 0.93 : 0),
      y = -1462.46 + Math.sin(k * 0.83) * 0.44,
      z = 14.3 + k * 3.07;
    sides(x, -1483.36, x + 25, y, (w, d) => {
      grid(0, w, 0, z, z + 3.07, Math.ceil(w / 2.11), 1, lead, 0.11, 0.232, { trim: night });
      const m = k % 6 === 1 ? new M(0x952c39, 0.38) : k % 3 ? night : ice;
      B(-1.09, -1.53, z, w + 1.12, 0.24, z + 0.189, lead);
      panel(-1.09, w + 1.12, -1.44, z + 0.18, z + 1.218, glazing(-8));
      B(-1.13, -1.55, z + 0.15, w + 1.11, -1.39, z + 0.746, m);
      B(-1.1, -1.49, z + 1.16, w + 1.1, -1.38, z + 1.249, zinc);
    });
  }
  coping(846.96, -1483.36, 871.99, -1462.81, 78.77);
  vent(851, -1477, 78.77, 13, 6, 3.88);
}
