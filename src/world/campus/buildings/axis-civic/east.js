import {
  group,
  B,
  M,
  v,
  quad,
  span,
  rod,
  rodZ,
  panel,
  grid,
  canopy,
  door,
  elevation,
  sides,
  glazing,
  coping,
  vent,
  urn,
  emitter,
  tiers,
  rail,
  lintel,
  lead,
  ice,
  zinc,
  ash,
  night,
  stone,
  cream,
  sand,
  lamp,
  lumen,
  ivory,
  iron,
  brass,
  oak,
  text,
  pair,
} from './detail.js';
import { entry } from './west.js';
import { shop } from './lease.js';
const rbc = new M(0x152f5b, 0.28),
  beige = new M(0xac9f95, 0.0214),
  taupe = new M(0x89807a, 0.0214),
  grey = new M(0x898c86, 0.0214),
  tin = new M(0xbcc2c4, 0.41),
  mint = new M(0xbbd2d2, -7);
export function offices() {
  group('443 University • Royal Bank and language school');
  sides(989.6, -1033.5, 1019.2, -1001.6, (w, d) => {
    if (d === 2 || d === 3) {
      const a = d === 2 ? w - 16.48 : 0;
      if (d === 3) {
        entry(16.48, w, 4.74, '443', tin);
        text('ILSC', 25.481, -0.162, 4.149, 4.471, 0.391, lead);
      } else grid(0, a, 0, 0.173, 4.74, 6, 1, stone, 0.079, 0.349, { depth: 3.34, pane: glazing() });
      shop(a, a + 16.48, 'RBC ROYAL BANK', 'bank', rbc, ice, d === 3 ? 0.47 : 0.88, 4.74, 1.199);
      B(a + 0.129, -0.197, 3.643, a + 1.081, -0.136, 4.613, rbc);
      text('RBC', a + 0.608, -0.212, 4.068, 0.743, 0.389, brass);
      for (let j = 0; j <= 5; j++) {
        let q = (j * w) / 5;
        B(q - 0.223, -0.133, 0.128, q + 0.223, 0.38, 3.557, tin);
      }
    } else grid(0, w, 0, 0.166, 4.74, 8, 1, tin, 0.29, 0.517, { profile: 1 });
    grid(0, w, 0, 4.74, 17.71, 20, 4, tin, 0.092, 1.117, { trim: zinc, profile: 1, depth: 1.92 });
    for (let j = 0; j <= 5; j++) {
      let x = (w * j) / 5;
      B(x - 0.202, -0.223, 4.739, x + 0.202, 0.158, 17.89, tin);
      B(x - 0.061, -0.237, 4.754, x + 0.061, -0.221, 17.86, ash);
    }
    B(0, -0.136, 17.59, w, 0.061, 18.08, tin);
  });
  coping(989.6, -1033.5, 1019.2, -1001.6, 17.72);
  vent(995, -1032, 17.74, 16.7, 4.56, 4.47);
  group('439 University • recessed structural bays');
  sides(990, -1051.2, 1043, -1033.7, (w, d) => {
    if (d === 3) {
      shop(0, 8.316, 'STARBUCKS', 'food', 0x254537, ivory, 0.583, 4.388, 0.624);
      entry(8.316, w, 4.388, '439', lead);
      for (let x of [1.19, 6.64]) urn(x, -0.721);
    } else grid(0, w, 0, 0.193, 4.388, Math.round(w / 1.927), 1, zinc, 0.17, 0.253, { bay: 3, depth: 2.41 });
    grid(0, w, 0, 4.388, 11.511, Math.round(w / 1.716), 2, beige, 0.117, 1.103, { depth: 1.93, trim: lead, bay: 3 });
    grid(0, w, 0, 11.511, 70.58, d % 2 ? 12 : 36, 19, beige, 0.092, 1.247, {
      depth: 1.36,
      trim: lead,
      profile: 1,
      breaks: [0, 17],
    });
    for (let j = 0; j <= (d % 2 ? 3 : 9); j++) {
      let x = (w * j) / (d % 2 ? 3 : 9);
      B(x - 0.412, -0.292, 0.165, x + 0.412, 0.066, 70.85, beige);
      tiers(x - 0.396, x + 0.396, -0.296, 0.373, 70.84, 2.43, 1.134);
    }
    if (d === 3) {
      B(8.23, -0.33, 5.417, 16.72, -0.261, 6.649, lead);
      text('LUMINEX', 12.47, -0.354, 6.054, 6.165, 0.73, lumen, 0.096);
      for (let x of [11, 14.3]) rod(v(x, -0.277, 8.244), v(x, -2.284, 9.183), 0.039, zinc, 6);
    }
  });
  coping(990, -1051.2, 1043, -1033.7, 70.63);
  sides(
    1018.6,
    -1064.8,
    1045,
    -1051.26,
    (w, d) => grid(0, w, 0, 0.154, 58.89, d % 2 ? 8 : 15, 17, beige, 0.28, 1.417, { trim: beige, profile: 1, bay: 4 }),
    [2],
  );
  coping(1018.6, -1064.8, 1045, -1051.26, 58.92);
  vent(1021, -1047, 70.68, 11.77, 5.293, 2.226);
  group('425 University • six vertical window strips');
  elevation(990.3, -1051.3, 3, () => {
    entry(0, 7.213, 4.327, '425', lead);
    // Restaurant did not open until May 27. Keep this bay unsigned.
    grid(7.213, 22.7, 0, 0.179, 4.327, 7, 1, lead, 0.107, 0.347, { trim: zinc, pane: glazing(), depth: 3.64 });
    B(7.191, -0.193, 3.263, 22.7, 0, 4.197, rbc);
    text('CAIXA GERAL DE DEPOSITOS', 12.21, -0.215, 3.73, 8.734, 0.451, ivory);
    for (let j = 0; j < 6; j++) {
      let x = (22.7 * j) / 6,
        q = 22.7 / 6;
      grid(x, x + q, 0.051, 4.327, 36.851, 2, 8, taupe, 0.083, 1.681, { trim: lead, profile: 1, depth: 1.77 });
      B(x - 0.389, -0.229, 4.266, x + 0.389, 0.181, 37.76, grey);
      tiers(x - 0.388, x + 0.38, -0.24, 4.29, 37.74, 1.476, 0.912);
    }
    B(22.31, -0.229, 4.295, 22.716, 0.179, 37.76, grey);
    B(0, -0.17, 36.82, 22.7, 0.13, 37.77, grey);
  });
  sides(
    990.3,
    -1074,
    1018.3,
    -1051.3,
    (w) => grid(0, w, 0, 0.16, 37.72, 9, 9, taupe, 0.77, 1.482, { trim: grey, bay: 3 }),
    [3],
  );
  coping(990.3, -1074, 1018.3, -1051.3, 37.79);
  vent(995, -1069, 37.8, 12, 3.78, 1.94);
  group('University Centre • 393 University');
  elevation(991, -1077, 3, () => {
    grid(0, 26.74, 0, 0.148, 8.76, 11, 2, beige, 0.131, 0.351, { bay: 3, profile: 1, depth: 3.83 });
    entry(26.74, 43.5, 8.76, '393', zinc);
  });
  sides(991, -1120.5, 1049, -1077, (w, d) => {
    if (d !== 3) grid(0, w, 0, 0.127, 8.76, Math.round(w / 2.831), 2, beige, 0.317, 0.561, { trim: stone, bay: 3 });
    if (d === 3) {
      for (let [a, b] of [
        [0, 2.714],
        [15.43, 18.41],
        [25.41, 28.31],
        [40.91, 43.5],
      ]) {
        B(a, -0.24, 8.76, b, 0.517, 82.14, beige);
        tiers(a, b, -0.25, 8.76, 82.14, 3.37, 1.271);
      }
      for (let [a, b] of [
        [2.714, 15.43],
        [18.41, 25.41],
        [28.31, 40.91],
      ])
        grid(a, b, 0, 8.76, 82.14, Math.round((b - a) / 1.656), 19, beige, 0.064, 1.38, {
          trim: lead,
          profile: 2,
          pane: mint,
          reveal: 0.297,
        });
    } else
      grid(0, w, 0, 8.76, 82.14, Math.round(w / 1.862), 19, beige, 0.147, 1.385, { profile: 2, bay: 4, trim: lead });
  });
  coping(991, -1120.5, 1049, -1077, 82.14);
  for (let [a, b, u, t, h] of [
    [996, -1102.3, 1043, -1090.8, 96.17],
    [1002, -1112, 1038, -1102.39, 94.27],
  ]) {
    sides(a, b, u, t, (w) =>
      grid(0, w, 0, 82.14, h, Math.round(w / 2.316), 3, beige, 0.484, 1.401, { trim: stone, profile: 1 }),
    );
    coping(a, b, u, t, h);
  }
  group('375 University • Staples and Mos Mos');
  elevation(994, -1124, 3, () => {
    entry(0, 20, 4.65, '375', tin);
    grid(0, 20, 0.183, 4.65, 30.46, 12, 7, beige, 0.09, 1.44, { trim: lead, bay: 2, reveal: 0.249 });
    for (let j = 0; j <= 6; j++) {
      let x = (j * 20) / 6;
      B(x - 0.512, -0.292, 4.62, x + 0.512, 0.37, 30.75, beige);
      tiers(x - 0.49, x + 0.49, -0.303, 4.621, 30.69, 1.1, 0.701);
    }
  });
  elevation(991.6, -1144, 3, () => {
    shop(0, 7.91, 'MOS MOS', 'food', 0x363534, ivory, 0.726, 4.61, 0.746);
    shop(7.91, 28, 'STAPLES', 'market', 0xb22a2c, whiteInk, 0.214, 4.61, 0.963);
    grid(0, 28, 0, 4.61, 30.44, 10, 7, beige, 0.748, 1.403, { trim: beige, profile: 1 });
  });
  B(991.59, -1144.14, 0.142, 994.11, -1144, 30.44, beige);
  sides(
    991.6,
    -1172,
    1047,
    -1124,
    (w, d) => {
      const n = Math.round(w / 3.214);
      if (d === 0) shop(0, w, 'STAPLES', 'market', 0x912528, ice, 0.282, 4.61, 0.811);
      else grid(0, w, 0, 0.193, 4.61, n, 1, beige, 0.233, 0.719, { trim: zinc });
      grid(0, w, 0, 4.61, 30.44, n, 7, beige, 0.719, 1.412, { trim: beige, profile: 1 });
    },
    [3],
  );
  coping(991.6, -1172, 1047, -1124, 30.49);
  sides(994.2, -1169.87, 1044.93, -1125.78, (w) =>
    grid(0, w, 0, 30.47, 39, Math.round(w / 1.423), 2, tin, 0.064, 0.153, { profile: 1, pane: mint, trim: lead }),
  );
  coping(994.2, -1169.87, 1044.93, -1125.78, 39);
  vent(1001, -1154, 39, 18.41, 9.37, 5.76);
}
const whiteInk = new M(0xfff7eb, 1.39);
