import { lettering } from '../yonge-letters.js';
const text = lettering(fallbackRun,true);
import { court } from './skate.js';
import { chelsea } from './chelsea.js';
import {
  v,
  B,
  M,
  tri,
  X,
  Y,
  Z,
  face,
  span,
  group,
  rod,
  emitter,
  pair,
  zinc,
  brass,
  ash,
  oak,
  lamp,
  cream,
  charcoal,
  text as fallbackRun,
  rodZ,
  ivory,
  stone,
  iron,
  bronze,
  lumen,
  panel,
  curtain,
  door,
  glazing,
} from '../axis-civic/detail.js';
import { crown as roof, perimeter, plate, rect, lights } from '../charles/parts.js';
import { led } from '../../streets/yonge/led.js';
import { aura } from './plan.js';
import { roofs } from './roofs.js';
import { college } from './college.js';
const blue = new M(0x1256b0, 0.33),
  sun = new M(0xfcc733, 1.49),
  white = new M(0xe5e2de, 0.0216),
  cool = new M(0x3d626e, 0.45),
  metal = new M(0x9aa6a7, 0.43),
  blueblack = new M(0x1f3039, 0.4),
  jade = new M(0x96c7b6, -7.0);
function ikea(x, y, z, w) {
  B(x - w / 2, y, z - w * 0.231, x + w / 2, y + 0.166, z + w * 0.231, blue);
  for (let j = 0; j < 20; j++) {
    const u = (a) =>
      v(x + w * 0.467 * Math.cos((Math.PI * a) / 10), y - 0.014, z + w * 0.186 * Math.sin((Math.PI * a) / 10));
    faceDisc(u(j), u(j + 1));
  }
  function faceDisc(a, b) {
    const c = v(x, y - 0.014, z);
    tri(c, a, b, sun);
  }
  text('IKEA', x, y - 0.059, z, 0.731 * w, 0.229 * w, blue);
}
function gerrard(w, i) {
  const d = Math.ceil(w / 1.903);
  curtain(0, w, 0.34, 0.082, 5.094, d, 1, i === 0 ? [6, 7, d - 9] : i === 2 ? [3, 10, 18] : i === 5 ? [3, 10, 18, 26] : i === 1 ? [] : [3, 4], 5.23);
  curtain(0, w, 0.027, 5.094, 18.998, d, 2, [], 4.55);
  for (const z of [5.11, 11.641, 17.64]) {
    B(-0.07, -0.29, z, w + 0.07, 0.57, z + 1.36, white);
    for (let j = 0; j <= d; j++) B((w * j) / d - 0.015, -0.308, z, (w * j) / d + 0.015, -0.238, z + 1.36, metal);
  }
  for (const t of [8.201, 10.43, 14.067, 16.334]) B(0, -0.099, t, w, 0.094, t + 0.089, blueblack);
  for (let j = 0; j < d; j += 3) B((j * w) / d + 0.154, 0.802, 5.212, (j * w) / d + 5.9, 1.313, 6.456, ivory);
  if (i === 1) {
    // Continuous sight line through the yellow-framed entrance to the
    // escalators. The screen and fascia are carried on the side posts.
    B(-.032,-.125,2.956,w+.042,.414,4.321,iron);
    B(0,.021,.172,w,5.521,.211,ivory);
    for(const s of [0,w-.207])B(s,-.263,.188,s+.208,.811,5.047,metal);
    for(let j=0;j<12;j++){
      const y=1.421+j*.292,z=.221+.173*j;
      B(1.038,y,.197,3.046,y+.281,z,iron);
      B(1.041,y-.008,z-.029,3.036,y+.036,z+.003,sun);
    }
    for(const u of [.978,3.074]){
      rod(v(u,1.37,1.036),v(u,4.912,3.197),.051,blueblack,8);
      for(let j=0;j<4;j++)rod(v(u,1.41+j*1.133,.201+j*.68),v(u,1.41+j*1.133,1.061+j*.68),.028,metal,6);
    }
    for(const y of [.761,1.919,3.067,4.241])B(.364,y,3.531,w-.36,y+.14,3.611,lumen);
    for (let j = 0; j < 4; j++) door(1.05 + j * 2.012, -0.216, 0.203, 1.972, 2.633, j < 2 ? metal : sun);
    B(w - 0.49, -0.274, 0.182, w + 0.122, 0.194, 5.31, sun);
    for (const i of [0, 1, 2]) {
      const x = 1.05 + i * 2.012;
      for (const s of pair) B(x + s * 0.943 - 0.043, -0.312, 0.201, x + s * 0.943 + 0.043, 0.177, 2.888, sun);
      B(x - 1, -0.308, 2.833, x + 1, 0.173, 3.016, sun);
      B(x - 0.077, -0.331, 1.271, x + 0.077, -0.293, 1.407, sun);
    }
    ikea(2, -0.347, 3.546, 2.811);
    B(-0.125, -0.466, 6.18, w + 0.125, 0.21, 12.993, white);
    B(3.862, -0.518, 11.986, w + 0.154, -0.459, 12.85, iron);
    text('AURA', 1.861, -0.536, 12.491, 2.934, 0.692, iron);
    text('SHOPS AT AURA', w * 0.734, -0.541, 12.421, 3.833, 0.447, lumen);
    B(-0.184, -0.564, 6.27, w + 0.173, -0.429, 11.94, metal);
    led(w / 2, -0.592, 9.1, w + 0.187, 5.535, 1);
  } else if (i === 0 || i === 2) {
    const x = i === 0 ? w - 10.74 : 10.46;
    ikea(x, -0.623, 12.279, 4.614);
    B(0, -1.74, 4.618, w, 0.145, 4.739, glazing());
    for (let k = 0; k < d; k += 2) {
      const p = (w * k) / d;
      B(p, -1.827, 4.48, p + 0.159, 0.416, 4.765, metal);
      rod(v(p, -1.687, 4.762), v(p, 0, 5.218), 0.029, zinc, 5);
    }
    B(0, -1.845, 4.536, w, -1.736, 4.712, metal);
    for (const k of [-1, 1]) emitter(v(x + k * 5, -1.25, 4.5), 9.77, 61, 0xfff0dc);
    if (i === 2) {
      B(0, -0.27, 3.462, 24, 0.34, 4.396, blue);
      text('RBC ROYAL BANK', 12.3, -0.301, 3.92, 7.9, 0.611, lumen);
      for (const t of [1.79, 21.77]) {
        B(t - 0.261, -0.218, 6.475, t + 0.261, 0.184, 11.655, blue);
        B(t - 0.743, -0.296, 2.985, t + 0.743, 0.322, 4.45, blue);
        text('RBC', t, -0.329, 3.498, 1.21, 0.414, sun);
        for (const s of pair) rod(v(t + s * 0.47, -0.34, 4.192), v(t, -0.34, 3.861), 0.066, sun, 7);
      }
      text('MARSHALLS', 6.29, -0.145, 13.79, 6.674, 0.744, lumen);
      B(28.23, -0.23, 3.413, w, 0.342, 4.504, blueblack);
      text('BMO', 37.51, -0.283, 3.988, 3.522, 0.761, lumen);
      for (const u of [25.41,26.77,31.78,33.17,40.62,41.947]){
        B(u-.564,1.735,.197,u+.564,2.469,2.31,blue);
        B(u-.512,1.69,.319,u+.512,1.819,2.057,metal);
        panel(u-.332,u+.332,1.681,1.214,1.77,iron);
        panel(u-.279,u+.274,1.67,1.263,1.703,cool);
        B(u-.427,1.471,.928,u+.421,1.727,1.038,blueblack);
        B(u-.192,1.517,1.039,u+.18,1.641,1.076,ivory);
        B(u-.518,1.694,2.094,u+.521,1.847,2.159,lumen);
      }
      for (let k = 0; k < 4; k++) {
        const a = 5.75 * k + 0.92;
        B(a, 1.37, 0.202, a + 3.116, 2.218, 1.247, oak);
        B(a, 1.312, 1.214, a + 3.116, 2.221, 1.311, cream);
        B(a + 0.72, 1.59, 1.298, a + 1.397, 1.691, 1.775, iron);
      }
    } else {
      text('AURA', w - 8.32, -0.109, 3.658, 4.822, 0.861, lumen);
      for (let i = 0; i < 8; i++) {
        const a = w - i * 1.927 - 0.42;
        B(a - 0.41, 1.429, 0.21, a + 0.31, 2.36, 1.246, i % 2 ? sun : ivory);
        if (i % 3) B(a - 0.412, 1.429, 1.256, a + 0.267, 2.12, 1.679, oak);
      }
    }
  } else if (i === 5) {
    for (const [a, b, l, m] of [
      [0.1, 12.49, 'GLOBE', cool],
      [12.49, 28, 'LE GENIE', bronze],
      [28, 44.53, 'ADEN CAMERA', iron],
      [44.53, 55.09, 'THE ALLEY', oak],
    ]) {
      B(a, -0.068, 3.04, b, 0.523, 4.284, m);
      text(l, (a + b) / 2, -0.081, 3.648, l.length * 0.542, 0.632, lumen);
    }
    // Camera bodies with individual lenses, park-side beverage counter
    // and fluted corner reception.
    for(let x=29.08;x<43;x+=2.29){
      if(x>33&&x<37)continue;
      B(x-.98,.95,.197,x+.98,1.97,.88,ivory);
      for(const z of [.88,1.293,1.719]){
        B(x-.98,.964,z,x+.98,1.703,z+.051,metal);
        for(let k=-2;k<=2;k++){
          const u=x+k*.371;
          B(u-.159,1.26,z+.054,u+.149,1.469,z+.293,k%3?iron:metal);
          rod(v(u,1.263,z+.179),v(u,1.031,z+.179),.102,blueblack,10);
          rod(v(u,1.033,z+.179),v(u,1.004,z+.179),.083,cool,10);
        }
      }
      panel(x-.986,x+.98,.954,.91,2.143,glazing());
    }
    B(45.1,1.078,.193,48.31,1.826,1.094,oak);
    for(let j=0;j<10;j++){
      const u=45.37+.291*j;
      rodZ(u,1.324,1.096,1.36,.097,j%3?cream:oak,9);
      rodZ(u,1.324,1.36,1.393,.113,metal,9);
    }
    for(let j=0;j<15;j++)B(1.19+j*.22,1.379,.228,1.293+j*.22,1.537,2.948,bronze);
    B(1.081,1,.193,4.538,1.817,1.132,stone);
    for (let t = 14; t < 27; t += 2.83) {
      rodZ(t, 1.54, 0.18, 1.078, 0.046, brass);
      rodZ(t, 1.54, 1.07, 1.158, 0.76, stone, 18);
      for (const s of pair) rodZ(t + s, 1.48, 0.206, 0.644, 0.241, oak);
    }
  }
}
// Two offset blades meet along a common spine. The lower wings have
// projecting balconies, the convex crown does not. Common edge faces
// are omitted below the neighbouring roof to avoid coincident panes.
function lantern(id, n) {
  const [h, r] = roofs[id];
  const lo = 26.18,
    dy = (h - lo) / n;
  const main = id === 141878 || id === 141879;
  group('386–388 Yonge / Aura ' + id);
  perimeter(r, (w, i) => {
    if (main && i >= r.length - 2 && id === 141879) return;
    const balcony = (id === 141881 && i < 2) || (id === 141880 && i >= 10) || (id === 141866 && i >= 7);
    const panes = Math.max(1, Math.round(w / 1.614));
    if (main && id === 141878 && i >= r.length - 3) {
      panel(0, w, 0, 251.42, h, cool);
      return;
    }
    const m = id === 141879 ? cool : blueblack;
    const start = id === 141881 && i >= 4 && i <= 9 ? 1.14 : 0;
    for (let k = 0; k < n; k++) {
      const z = lo + k * dy;
      const top = z + dy;
      panel(
        0,
        w,
        start + 0.891,
        z,
        top,
        new M(
          (k + i) % 8 === 1 ? 0x696769 : (k + 3 * i) % 7 === 4 ? 0x485766 : 0x263d4c,
          0.37914 + (k % 6) * 0.00007,
        ),
      );
      panel(0, w, start, z + 0.43, top - 0.153, glazing(-7));
      B(0, start - 0.068, z, w, start + 0.897, z + 0.43, balcony ? metal : m);
      panel(0, w, start - 0.009, top - 0.173, top, m);
      if (balcony) {
        B(-0.02, -1.482, z + 0.106, w + 0.02, 0.13, z + 0.333, white);
        panel(0, w, -1.394, z + 0.343, z + 1.341, jade);
        B(0, -1.443, z + 1.337, w, -1.36, z + 1.393, zinc);
        for (let j = 0; j <= panes; j++) {
          const x = (w * j) / panes;
          B(x - 0.024, -1.44, z + 0.305, x + 0.024, -1.37, z + 1.38, metal);
        }
      } else if (main && w > 2.7) {
        panel(0, w, start - 0.017, z + 1.267, z + 1.307, cool);
        if (k % 4 === 2) panel(w * 0.4, w * 0.86, start + 0.47, z + 0.6, top - 0.203, stone);
      }
    }
    for (let j = 0; j <= panes; j++) {
      const x = (w * j) / panes;
      B(x - 0.044, start - 0.114, lo, x + 0.044, start + 0.064, h, main ? cool : metal);
      if (main && j % 3 === 1) B(x - 0.021, start - 0.177, lo, x + 0.021, start + 0.034, h, metal);
    }
  });
  roof(r, h, metal, 0.711);
}
function garden() {
  group('College Park / east promenade');
  court();
  for (let i = 0; i < 17; i++)
    for (let j = 0; j < 24; j++) {
      const x = 1492 + 2.77 * j,
        y = -593.9 + i * 1.566;
      B(x, y, 0.152, x + 2.752, y + 1.55, 0.195, (i + j) % 3 ? stone : ash);
    }
  for (const y of [-590, -570])
    for (let i = 0; i < 4; i++) {
      const x = 1494 + 14 * i;
      B(x, y, 0.181, x + 10.63, y + 1.86, 0.52, ash);
      B(x - 0.051, y - 0.032, 0.52, x + 10.69, y + 1.93, 0.633, ivory);
      B(x + 0.216, y + 0.33, 0.632, x + 10.46, y + 1.549, 0.782, new M(0x526743, 0.023));
      for (let j = 0; j < 5; j++) B(x + 1, y + 0.075 * j, 0.63, x + 6.8, y + 0.075 * j + 0.055, 0.688, oak);
    }
}
export function yongePark() {
  chelsea();
  college();
  garden();
  group('382–386 Yonge / Shops at Aura, IKEA and Gerrard corner');
  perimeter(aura, gerrard);
  roof(aura, 19.02, white);
  const attic = [
    [1461.21, -655.53],
    [1552.5, -654.91],
    [1552.21, -607.7],
    [1554.46, -594.55],
    [1461.1, -594.21],
  ];
  perimeter(attic, (w) => curtain(0, w, 0, 18.98, 26.2, Math.ceil(w / 2.1), 2, [], 2.61));
  roof(attic, 26.21, metal);
  for (const [id, n] of [
    [141872, 1],
    [141866, 7],
    [141878, 72],
    [141879, 69],
    [141880, 36],
    [141881, 46],
  ])
    lantern(id, n);
}
