import { lettering } from '../yonge-letters.js';
const text = lettering(fallbackRun,true);
// Eaton's College Street. The long north and east faces meet on a very
// substantial blank pier. The residential wing switches to a low parapet.
import {
  v,
  B,
  M,
  Y,
  X,
  face,
  rod,
  span,
  group,
  emitter,
  pair,
  lead,
  zinc,
  brass,
  ash,
  oak,
  lamp,
  cream,
  charcoal,
  text as fallbackRun,
  crown,
  rail,
  rodZ,
  ivory,
  stone,
  iron,
  bronze,
  lumen,
  tiers,
  lintel,
  panel,
  curtain,
  door,
} from '../axis-civic/detail.js';
import { crown as roof, perimeter, lights, rect } from '../charles/parts.js';
import { eaton } from './plan.js';
import { roofs } from './roofs.js';
const warm = new M(0xd5cbb9, 0.0212),
  smoke = new M(0x82776a, 0.0212),
  red = new M(0x9d2730, 0.46),
  pine = new M(0x2e5057, 0.36),
  bell = new M(0x1564af, 1.51),
  black = new M(0x2c2928, 0.47);
function crest(x, y, z, r) {
  for (const [d, k, m] of [
    [0, 1, stone],
    [0.07, 0.88, ivory],
    [0.12, 0.73, smoke],
    [0.14, 0.61, warm],
  ])
    rod(v(x, y - d, z), v(x, y - d - 0.085, z), r * k, m, 20);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    rod(v(x, y - 0.229, z), v(x + r * 0.54 * Math.cos(a), y - 0.24, z + r * 0.54 * Math.sin(a)), 0.034, ivory, 5);
  }
}
function pennant(x, label, colour) {
  for (const z of [7.5, 15.6]) {
    B(x - 0.053, -1.58, z, x + 0.053, 0, z + 0.086, iron);
    B(x - 0.85, -1.52, z, x + 0.85, -1.43, z + 0.067, zinc);
  }
  B(x - 0.821, -1.51, 7.55, x + 0.821, -1.465, 15.58, colour);
  const h = 6.05 / label.length;
  Array.from(label, (c, i) => text(c, x, -1.54, 14.65 - h * (i + 0.5), h * 0.75, h * 0.79, lumen));
  crest(x, -1.53, 15.08, 0.304);
}
function flutes(x) {
  crown(x, -0.139, 6.63, 0.669, 26.64, warm, true);
  for (const s of pair) {
    crest(x + s * 0.616, -0.712, 26.19, 0.219);
    for (let k = 0; k < 4; k++) {
      const d = s * (0.056 + 0.152 * k);
      rod(v(x + d, -0.761, 25.52), v(x + d * 1.39, -0.903, 26.03), 0.079, ivory, 7, 0.102);
    }
  }
}
function window(x, z, h, w = 1.16) {
  const a = x - w / 2,
    b = x + w / 2;
  lights(a, b, z, h, 2, bronze, 0.137, 1.6);
  for (const u of [a, b]) {
    B(u - 0.068, -0.024, z - 0.094, u + 0.068, 0.43, h + 0.111, stone);
    B(u - 0.027, 0.186, z, u + 0.027, 0.241, h, bronze);
  }
  for (const t of [z + 0.48, h - 0.47]) B(a, 0.207, t, b, 0.274, t + 0.053, bronze);
  B(a - 0.128, -0.117, z - 0.114, b + 0.128, 0.251, z + 0.047, stone);
  B(a - 0.158, -0.161, z - 0.069, b + 0.158, -0.013, z - 0.002, ivory);
  B(a - 0.069, -0.037, h, b + 0.069, 0.186, h + 0.081, cream);
}
function shop(a, b, label, m, fg, n = 4, doors = [1], decor = '') {
  const x = (a + b) / 2;
  curtain(a, b, 0.119, 0.081, 4.528, n, 1, doors, 5.9);
  B(a, -0.117, 3.33, b, 0.134, 4.54, m);
  B(a, -0.176, 4.45, b, 0.118, 4.59, bronze);
  B(a, -0.141, 3.303, b, 0.091, 3.376, brass);
  if (label)
    text(
      label,
      x,
      -0.146,
      3.92,
      Math.min((b - a) * 0.8, label.length * 0.57),
      0.681,
      fg,
      decor === 'coffee' ? 0.12 : 0,
    );
  for (const j of [a, b]) B(j - 0.119, -0.14, 0.15, j + 0.119, 0.34, 4.539, black);
  for (let j = 0; j < n; j++) {
    const t = a + ((j + 0.5) * (b - a)) / n;
    if (doors.includes(j)) continue;
    const r = Math.min(0.86, ((b - a) / n) * 0.414);
    if (label === 'WINNERS') {
      const y = j % 3 ? 1.23 : 1.61;
      for (const d of pair) {
        rodZ(t + d*r, y, .21, 1.93, .031, zinc, 6);
        B(t+d*r-.062,y-.33,.189,t+d*r+.062,y+.33,.262,iron);
      }
      B(t-r,y-.026,1.867,t+r,y+.027,1.92,zinc);
      for (let i=0;i<7;i++) {
        const x=t-r+(2*i+1)*r/7, fabric=[smoke,pine,cream,red,ivory,oak][(i+j)%6];
        rodZ(x,y,1.683,1.921,.013,iron,5);
        B(x-.082,y-.176,.724+(i%4)*.104,x+.093,y+.218,1.699,fabric);
        B(x-.098,y-.238,1.25,x+.079,y+.217,1.647,fabric);
      }
    } else if (label === 'PLANET FITNESS') {
      B(t-r,3.51,.196,t+r,3.76,3.206,m);
      B(t-r,3.414,2.644,t+r,3.627,2.747,brass);
      B(t-.531,.813,.236,t+.531,2.691,.394,iron);
      B(t-.44,.869,.391,t+.44,2.596,.434,black);
      for(const d of pair){
        rod(v(t+d*.47,2.478,.31),v(t+d*.47,2.078,1.65),.051,zinc,7);
        rod(v(t+d*.47,2.126,1.38),v(t+d*.47,1.642,1.38),.043,black,6);
      }
      B(t-.53,2.01,1.391,t+.53,2.238,1.761,m);
      panel(t-.311,t+.306,2,1.443,1.722,black);
      B(t-r,1.2,3.123,t+r,1.38,3.174,lumen);
    } else if(label==='444'||label==='COLLEGE PARK'){
      if(j%2){
        B(t-r,1.984,.199,t+r,2.247,2.978,stone);
        for(let k=-2;k<=2;k++)B(t+.19*k-.034,1.943,.292,t+.19*k+.034,2,2.862,brass);
      }else{
        B(t-r,1.19,.19,t+r,1.917,1.079,bronze);
        B(t-r-.034,1.148,1.076,t+r+.034,2,1.176,ivory);
        B(t-.287,1.48,1.175,t+.287,1.602,1.61,iron);
      }
    } else if (decor === 'coffee') {
      rodZ(t, 1.22, 0.21, 0.93, 0.068, iron);
      rodZ(t, 1.22, 0.92, 1.011, r, oak, 18);
      for (const s of pair) rodZ(t + s * r, 1.92, 0.232, 0.627, 0.212, red);
    } else if (decor === 'blinds' || label === 'ALLEEN') {
      // Window coverings. Overlapped louvers, pleated sample and beaded pull.
      const h = 1.53 + (j % 4) * 0.286;
      B(t - r, 1.16, 2.961, t + r, 1.32, 3.092, iron);
      for (let k = 0; k < 19; k++) {
        const z = h + (k * (2.959 - h)) / 19;
        B(t - r, 1.197, z, t + r, 1.283, z + (2.959 - h) / 20, j % 2 ? cream : oak);
      }
      rodZ(t + r - 0.071, 1.153, h - 0.273, 3.03, 0.014, brass, 5);
      rodZ(t + r - 0.071, 1.153, h - 0.32, h - 0.239, 0.031, iron, 6);
    } else if (decor === 'fruit') {
      B(t - r, 0.98, 0.207, t + r, 1.94, 1.074, ivory);
      B(t - r - 0.02, 0.95, 1.07, t + r + 0.02, 2, 1.148, oak);
      for (let k = -2; k <= 2; k++) {
        rodZ(t + 0.243 * k, 1.35, 1.149, 1.573, 0.104, k % 2 ? red : pine, 9);
        rodZ(t + 0.243 * k, 1.35, 1.573, 1.62, 0.111, zinc, 9);
      }
      panel(t - r, t + r, 2.63, 1.91, 2.828, lumen);
      text('REAL FRUIT', t, 2.6, 2.376, 1.56, 0.233, red);
    } else if (decor === 'home') {
      B(t - r, 1, 0.229, t + r, 2.35, 0.561, oak);
      B(t - r, 0.941, 0.547, t + r, 2.44, 0.774, warm);
      B(t - r, 2.171, 0.74, t + r, 2.42, 1.33, smoke);
      for (const d of pair) B(t + d * r - 0.121, 1, 0.32, t + d * r + 0.12, 2.14, 0.963, cream);
    } else if (decor === 'bell' || decor === 'phone') {
      B(t - r, 1.18, 0.214, t + r, 1.83, 0.91, ivory);
      for (let k = -1; k <= 1; k++) B(t + 0.391 * k - 0.091, 1.29, 0.905, t + 0.391 * k + 0.091, 1.364, 1.258, black);
      panel(t - r, t + r, 2.129, 1.5, 2.944, lumen);
      text(decor === 'bell' ? 'BELL' : 'FREEDOM', t, 2.109, 2.16, 1.13, 0.35, bell);
    } else {
      B(t - r, 1.16, 0.21, t + r, 2.79, 0.396, oak);
      for (let k = 0; k < 3; k++) B(t - r, 1.754, 0.39 + k * 0.554, t + r, 2.59, 0.478 + k * 0.554, brass);
    }
  }
  emitter(v(x, -0.48, 3.453), 7.6, 34, decor === 'bell' ? 0xcfe6ff : 0xffd9a3);
}
function arcade(w, n, side) {
  const dx = (w - 4) / n;
  B(0, -0.019, 4.54, w, 0.84, 6.72, warm);
  tiers(0, w, -0.025, 4.56, 6.55, 1.72, 0.756, stone);
  lintel(0, w, 6.65, ivory, 0.47);
  for (const [z, h] of [
    [6.72, 7.59],
    [11.23, 12.46],
    [16.16, 17.46],
    [21.14, 22.52],
    [25.92, 26.89],
  ]) {
    B(0, 0, z, w, 0.566, h, warm);
    tiers(0, w, -0.011, z, h, 1.58, 0.67, stone);
  }
  for (let i = 0; i < n; i++) {
    const a = 2 + i * dx,
      b = a + dx,
      x = (a + b) / 2;
    for (const [z, h] of [
      [7.59, 11.23],
      [12.46, 16.16],
      [17.46, 21.14],
      [22.52, 25.92],
    ]) {
      let q = a;
      for (const d of [-1, 0, 1]) {
        const u = x + d * 1.51;
        B(q, 0, z, u - 0.58, 0.63, h, i % 3 === 1 ? ivory : warm);
        window(u, z, h);
        q = u + 0.58;
      }
      B(q, 0, z, b, 0.63, h, warm);
    }
    if (i) flutes(a);
    crest(x, -0.087, 28.74, 0.592);
    for (const k of [-1, 0, 1]) {
      const u = x + k * 1.51;
      for (let j = 0; j < 5; j++) B(u - 0.49 + j * 0.224, -0.034, 11.49, u - 0.431 + j * 0.224, 0.069, 12.12, cream);
    }
    const flag = (
      side
        ? { 1: ['CARLU', pine], 2: ['METRO', red], 3: ['WINNERS', iron], 5: ['WINNERS', iron], 7: ['BRICK', red] }
        : { 2: ['WINNERS', iron], 4: ['METRO', red], 6: ['CARLU', pine] }
    )[i];
    if (flag) pennant(a, ...flag);
    if (i % 2 === 0) emitter(v(x, -1.2, 7.2), 9, 43, 0xffe5bb);
  }
  for (const a of [0, w - 2]) {
    B(a, -0.16, 6.79, a + 2, 0.724, 26.71, ivory);
    tiers(a, a + 2, -0.172, 6.88, 26.7, 2.24, 0.76, stone);
    for (const d of [0.18, 0.32, 1.65, 1.79]) B(a + d, -0.195, 7, a + d + 0.06, 0.051, 26.57, warm);
  }
  B(0, -0.042, 26.72, w, 1.06, 30.55, warm);
  for (const z of [26.74, 27.41, 30.22, 30.72]) lintel(0, w, z, ivory, z === 30.72 ? 0.67 : 0.296, 0, z === 27.41);
  rail(0, w, -0.21, 30.811, 0.653, bronze);
  for (let i = 0; i <= n; i++) {
    const x = 2 + i * dx;
    B(x - 0.142, -0.372, 30.67, x + 0.142, -0.032, 31.64, bronze);
    rodZ(x, -0.223, 31.6, 31.94, 0.146, bronze, 7, 0.018);
  }
  const corner = side ? 5.71 : w - 5.71;
  text('COLLEGE PARK', corner, -0.08, 5.533, 8.58, 0.788, iron);
  if (side) {
    shop(0.11, 11.32, 'TIM HORTONS', black, red, 6, [2], 'coffee');
    shop(11.32, 22.93, 'COLLEGE PARK', bronze, lumen, 6, [1, 2, 3, 4]);
    B(16.128, -0.343, 4.732, 18.047, -0.072, 5.666, red);
    text('TTC', 17.09, -0.353, 5.21, 1.54, 0.55, lumen);
    shop(22.93, 39.14, 'WINNERS', iron, lumen, 8, [4, 5]);
    shop(39.14, 53.07, '', bronze, lumen, 7, []);
    shop(53.07, w - 0.13, '', black, brass, 12, [3, 4, 5]);
  } else {
    // TTC Stage 4 plan, spring 2026. Fire stair and vehicular access
    // interrupt the shopfront between Alleen and the drink counter.
    B(0.05, -0.08, 0.13, 2.91, 1.32, 4.54, stone);
    for (const k of [0.77, 2.063]) {
      B(k - 0.608, -0.137, 0.208, k + 0.608, 0.027, 3.02, lead);
      B(k - 0.48, -0.169, 1.89, k + 0.48, -0.137, 2.912, charcoal);
      B(k - 0.414, -0.184, 1.14, k + 0.454, -0.153, 1.202, zinc);
      for (let j = 0; j < 8; j++) B(k - 0.43, -0.179, 0.32 + j * 0.066, k + 0.43, -0.14, 0.361 + j * 0.066, zinc);
    }
    for (const [a, b] of [
      [2.91, 3.61],
      [11.21, 12.04],
    ])
      B(a, -0.079, 0.174, b, 7.12, 4.55, warm);
    B(3.61, -0.042, 3.608, 11.23, 7.28, 4.588, bronze);
    B(3.61, 0.075, 0.001, 11.22, 7.318, 0.204, ash);
    B(3.6, 7.21, 0.198, 11.25, 7.32, 3.61, iron);
    for (let j = 0; j < 19; j++) B(3.628, 7.103, 0.293 + j * 0.172, 11.199, 7.26, 0.378 + j * 0.172, lead);
    for (let k = 0; k < 3; k++) B(3.81, 1.18 + k * 2.19, 3.45, 11.13, 1.331 + k * 2.19, 3.611, lumen);
    for (const k of [3.971, 7.38, 10.88]) {
      rodZ(k, 0.552, 0.197, 1.384, 0.127, brass);
      for (const h of [0.753, 1.068]) rodZ(k, 0.552, h, h + 0.114, 0.129, iron);
    }
    B(3.7, 0.141, 3.113, 11.14, 0.273, 3.33, brass);
    for (let t = 3.7; t < 11; t += 0.472) B(t, 0.123, 3.114, t + 0.21, 0.286, 3.335, iron);
    text('COLLEGE PARK', 7.411, -0.074, 4.15, 4.51, 0.416, ivory);
    emitter(v(7.41, 1.55, 3.32), 6.36, 33, 0xffecd4);
    shop(12.01, 19.76, 'REAL FRUIT', red, lumen, 4, [2], 'fruit');
    shop(19.76, 29.57, 'FREEDOM MOBILE', new M(0x1c475f, 0.31), lumen, 5, [1], 'phone');
    shop(29.57, 42.01, 'WINNERS', iron, lumen, 6, [2, 3]);
    shop(42.01, w - 11.35, '', bronze, lumen, 5, []);
    shop(w - 11.35, w - 0.14, 'TIM HORTONS', black, red, 6, [2], 'coffee');
  }
}
function wing(w) {
  const portal = 48.29;
  shop(0.12, 15.64, 'BELL', black, bell, 8, [3], 'bell');
  shop(15.64, 36.61, 'PLANET FITNESS', new M(0x523583, 0.45), lamp, 10, [5, 6]);
  shop(36.61, portal - 4.1, '', bronze, lumen, 4, [], 'blinds');
  shop(portal + 4.1, 73.76, 'THE BRICK', red, lumen, 11, [3, 4], 'home');
  shop(73.76, 80.89, '444', bronze, lumen, 4, [1, 2]);
  B(73.66, -1.36, 3.182, 81.02, 0.09, 3.392, bronze);
  for (let i = 0; i < 6; i++) B(73.98 + i * 1.318, -1.293, 3.142, 74.22 + i * 1.318, -0.103, 3.181, lamp);
  shop(80.89, w - 0.15, 'ALLEEN', iron, ivory, 4, [2]);
  for (let i = 0; i < 16; i++) {
    const x = 81.4 + 0.438 * i;
    B(x, 1.05, 0.542, x + 0.361, 1.137, 2.916, [stone, ivory, cream, smoke][Math.floor(i / 4)]);
  }
  for (const s of pair) {
    const x = portal + s * 2.641;
    B(x - 0.39, 1.23, 0.21, x + 0.39, 2.12, 0.922, bronze);
    B(x - 0.32, 1.31, 0.923, x + 0.32, 2.06, 1.231, stone);
    for (let k = -2; k <= 2; k++)
      rod(v(x, 1.633, 1.125), v(x + k * 0.174, 1.78, 2.371 - Math.abs(k) * 0.238), 0.108, pine, 7);
  }
  for (let j = 0; j < 12; j++)
    B(portal - 3.21 + j * 0.538, 3.908, 0.211, portal - 2.744 + j * 0.538, 4.12, 3.61, j % 2 ? oak : bronze);
  for (let i = -1; i <= 1; i++) door(portal + 2.14 * i, 0.694, 0.203, 2.13, 3.002, brass);
  B(portal - 3.24, 0.53, 3.23, portal + 3.24, 0.83, 4.64, bronze);
  panel(portal - 3.18, portal + 3.18, 4.04, 0.193, 4.59, black);
  B(portal - 3.18, 0.089, 0.155, portal + 3.18, 4.04, 0.201, smoke);
  for (const s of pair) {
    const x = portal + 3.69 * s;
    B(x - 0.49, -0.088, 0.179, x + 0.49, 0.876, 4.84, cream);
    for (let i = 0; i < 5; i++) {
      const z = 0.441 + i * 0.82;
      B(x - 0.352, -0.13, z, x + 0.352, -0.06, z + 0.722, warm);
      B(x - 0.271, -0.147, z + 0.074, x + 0.271, -0.122, z + 0.64, i < 2 ? bronze : stone);
    }
    for (const d of [0, 0.093, 0.184])
      B(x - s * (0.331 + d) - 0.04, -0.26, 0.22, x - s * (0.331 + d) + 0.04, 0.944, 4.911, warm);
  }
  for (let i = -10; i < 10; i++) {
    const pt = (k, z) => v(portal + 3.27 * Math.sin(k * 0.119), 0.41 - 2.08 * Math.cos(k * 0.119), z);
    const a = pt(i, 3.28),
      b = pt(i + 1, 3.28);
    rod(a, b, 0.084, zinc, 8);
    span([a.x, a.y], [b.x, b.y], (d) => B(0, -0.079, 3.29, d, 0.14, 3.71, zinc));
    rod(pt(i, 3.31), v(portal, 1.06, 3.31), 0.041, bronze, 6);
  }
  text('APARTMENTS', portal, -1.788, 3.519, 2.72, 0.211, ivory);
  text('424', portal, -1.721, 4.147, 1.53, 0.858, lumen);
  text('YONGE', portal - 1.821, -1.51, 3.966, 1.687, 0.39, zinc);
  text('STREET', portal + 1.821, -1.51, 3.966, 1.74, 0.39, zinc);
  emitter(v(portal, -0.51, 3.25), 6.91, 66, 0xffd09c);
  B(0, 0, 4.54, w, 0.76, 25.8, cream);
  for (const z of [6.53, 12.59, 17.41, 24.53, 25.75]) lintel(0, w, z, stone, 0.403);
  tiers(0, w, -0.019, 4.61, 25.64, 1.81, 0.81, stone);
  text('COLLEGE PARK', 5.12, -0.062, 5.384, 8.16, 0.797, iron);
  // Narrow clerestories and the high blank stepped frieze over the south wing.
  for (let j = 0; j < 13; j++) {
    const x = ((j + 0.5) * w) / 13;
    for (const z of [7.3, 13.61, 18.48])
      for (const d of [-1, 0, 1]) {
        if (z > 18 && j % 3 === 0 && d) continue;
        const u = x + 1.406 * d;
        B(u - 0.681, -0.924, z - 0.224, u + 0.681, -0.055, z + 2.43, warm);
        lights(u - 0.536, u + 0.536, z, z + 2.23, 1, bronze, -1.12, 0.16);
        B(u - 0.638, -1.143, z - 0.171, u + 0.638, -0.861, z, stone);
      }
    if (j % 3 === 2) B(x - 3.28, -0.877, 16.83, x + 3.28, 0.08, 23.71, ivory);
  }
}
function flank(w, z, h, pitch, rows, m) {
  const n = Math.max(1, Math.round(w / pitch)),
    dy = (h - z) / rows;
  if (w < 1.84) {
    panel(0, w, 0, z, h, m);
    return;
  }
  for (let j = 0; j < rows; j++) {
    const t = z + j * dy,
      l = t + 0.758,
      u = t + dy - 0.48;
    if (z < 1 || z === 4.49) {
      if (j === 0) B(0,-.173,.142,w,.06,.418,stone);
      B(0,-.104,t+dy-.28,w,.174,t+dy-.211,stone);
      for(let i=0;i<n;i++){
        const x=(i+.5)*w/n;
        if(j === 0 && z < 1 && i%5===2){
          B(x-1.34,-.243,.179,x+1.34,.11,l+.17,bronze);
          door(x,-.293,.211,2.361,2.615,bronze);
          B(x-1.561,-1.064,2.879,x+1.566,.072,3.064,bronze);
          B(x-.821,-.813,2.838,x+.81,-.539,2.885,lumen);
        }
        if(i%3===0)B(x-w/n*.49,-.144,t,x-w/n*.49+.183,.143,t+dy,stone);
      }
    }
    B(0, 0, t, w, 0.433, l, m);
    B(0, 0, u, w, 0.433, t + dy, m);
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        b = (w * (i + 1)) / n,
        d = (b - a) * 0.211;
      B(a, 0, l, a + d, 0.541, u, m);
      B(b - d, 0, l, b, 0.541, u, m);
      lights(a + d, b - d, l, u, 2, lead, 0.056, 0.844);
      B(a + d - 0.074, -0.063, l - 0.072, b - d + 0.074, 0.286, l + 0.028, stone);
    }
  }
}
export function college() {
  group('444 Yonge / College Park, Eaton’s and the Carlu');
  const seam = [1551.8, -477.36];
  span(seam, eaton[4], (w) => arcade(w, 7, false));
  span(eaton[4], eaton[5], (w) => arcade(w, 9, true));
  span(eaton[5], eaton[0], (w) => flank(w, 0.11, 30.71, 4.31, 6, warm));
  // 141848 shares its north wall with Eaton’s. Carry only the parapet over it.
  const gallery = [1497.4,-477.3];
  span(eaton[0], gallery, (w) => flank(w, 0.11, 30.71, 4.3, 6, warm));
  span(gallery, eaton[1], w => panel(0,w,0,29.5,30.81,warm));
  roof([eaton[0], eaton[1], seam, eaton[4], eaton[5]], 30.828);
  group('424 Yonge / College Park Apartments');
  span(eaton[3], seam, wing);
  span([1514.02,-489], eaton[2], (w) => flank(w, 0.12, 25.79, 4.31, 6, cream));
  span(eaton[2], eaton[3], (w) => {
    shop(0.14, w - 0.14, 'COLLEGE PARK', bronze, lumen, 18, [11, 12]);
    flank(w, 4.49, 25.78, 5.11, 4, warm);
  });
  span(seam, eaton[1], (w) => panel(0, w, -0.011, 25.74, 30.81, cream));
  roof([eaton[1], eaton[2], eaton[3], seam], 25.81);
  const r = rect(1514.33, -562.47, 1532.48, -477.45);
  perimeter(r, (w) => flank(w, 25.79, 47.33, 3.09, 7, warm));
  roof(r, 47.33, stone);
  for (const id of [141844, 141846, 141855, 141863, 141864]) {
    const [h, r] = roofs[id],
      t = id === 141844 ? 47.32 : 30.78;
    perimeter(r, (w) =>
      flank(
        w,
        t,
        h,
        id === 141863 ? 3.279 : 4.096,
        Math.max(1, Math.floor((h - t) / 4)),
        id === 141855 ? smoke : warm,
      ),
    );
    roof(r, h, stone);
  }
  for (let i = 0; i < 4; i++) {
    const x = 1535 + i * 3.21;
    B(x, -436, 44.24, x + 2.96, -428, 46.21, zinc);
    for (let j = 0; j < 12; j++) B(x, -436.086, 44.34 + j * 0.144, x + 2.96, -435.968, 44.439 + j * 0.144, lead);
    for (const y of [-434, -430]) {
      rodZ(x + 1.48, y, 46.21, 46.49, 1.244, lead, 16);
      rodZ(x + 1.48, y, 46.5, 46.55, 0.282, zinc);
    }
  }
}
