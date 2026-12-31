import { M, v, B, tri, panel, ledge, iron, paint, glass, stile, rail, lead, cream } from './detail.js';

const mullion = new M(0x433f3a, 0.46),
  fins = new M(0x864332, 0.0215),
  soffit = new M(0xbfa789, 0.0214),
  light = new M(0xd3cbba, 0.0212),
  drift = new M(0x926957, 0.0215);
// The taller part has bays grouped by apartment, including the narrower
// corner return. A narrow opaque spandrel separates bedrooms from living rooms.
const units = {
  0: ['lls', 'lls', 'sr', 'sl', 'rr'],
  1: ['sr', 'lsl', 'lls'],
  2: ['rr'],
  3: ['lsl'],
  4: ['sll', 'rrl', 'lls'],
  5: ['lr'],
  6: ['r'],
  7: ['lsl', 'sl', 'rrl'],
};
export function addReveals(w, z, t, i, k, count, red = false) {
  const motif = (units[i] || ['lls']).join('');
  const step = w / count;
  for (let j = 0; j < count; j++) {
    const l = j * step,
      r = (j + 1) * step;
    if (step < 1.68) continue;
    const letter = motif[j % motif.length];
    const ratio = letter === 'l' ? 0.353 : letter === 's' ? 0.637 : 0.689;
    const trim = red ? fins : light;
    if(red && step>2.2){
      // Interior floor plates and partitions read through the street glazing.
      const a=l+.263,b=r-.297,top=t-.418,low=z+.617;
      const left=letter==='l',edge=left?b-.406:a+.351;
      B(edge-.031,.434,low,edge+.027,.838,top,light);
      const drop=[[.29,.66,.13,.05,.27],[.098,.42,.41,.23,.72],[.55,.121,.242,.46,.21]][k][j%5];
      const h=top-(top-low)*drop;
      panel(a,.53*a+.47*b,.262,h,top,cream);
      panel(.53*a+.47*b+.016,b,.278,h+(left?-.043:.136),top,light);
      if(letter!=='s'){
        B(a+.064,.506,low+.098,b-.084,.803,low+.316,drift);
        B(a+.173,.721,low+.302,b-.251,.83,low+.633,left?cream:soffit);
      }else{
        B(a+.074,.367,low+.371,b-.073,.712,low+.438,soffit);
        B(a+.213,.477,low+.433,a+.461,.663,low+.76,iron);
      }
    }
    const u = l + step * ratio;
    const x = letter === 'l' ? l + 0.216 : r - 0.758;
    if (letter === 's') {
      B(x, -0.034, z + 0.512, x + 0.573, 0.123, t - 0.303, red ? mullion : soffit);
      for (let n = 0; n < 5; n++)
        panel(x + 0.063, x + 0.517, -0.041, z + 0.72 + n * 0.072, z + 0.748 + n * 0.072, mullion);
    }
    if (letter !== 's') {
      stile(u - 0.041, -0.056, z + 0.54, u + 0.043, 0.096, t - 0.29, mullion);
      rail(l + 0.213, -0.029, z + 1.096, r - 0.217, 0.08, z + 1.137, mullion);
    }
    if (k === 0 || k === 4 || k === 8) {
      const p = letter === 'l' ? u : l + 0.241,
        q = letter === 'l' ? r - 0.257 : u;
      panel(p, q, 0.323, t - (k === 0 ? 0.847 : k === 4 ? 1.347 : 1.147), t - 0.352, k === 4 ? soffit : cream);
    }
    if (j === 0 || j === count - 1 || j === 2 || j === 5 || j === 8) {
      const p = j === count - 1 ? r - 0.123 : l + 0.103;
      stile(p - 0.082, -0.249, z, p + 0.079, 0.021, t, trim);
      stile(p - 0.129, -0.144, z, p + 0.127, 0.071, t, trim);
    }
    if (red && k < 3) {
      rail(l + 0.194, -0.078, t - 0.261, r - 0.206, 0.041, t - 0.133, drift);
      for (const p of [l + 0.103, r - 0.138]) panel(p - 0.021, p + 0.021, -0.082, z + 0.093, t - 0.028, fins);
    }
  }
  if (k === 2 || k === 5 || k === 8) ledge(0, w, 0.191, t - 0.206, 0.143, red ? fins : light);
  if (!red && (i === 0 || i === 1)) {
    for (const j of i === 0 ? [3, 4, 8] : [2, 5]) {
      const a = step * j + 0.092,
        b = a + step - 0.207;
      ledge(a, b, 0.441, z + 0.362, 0.113, light);
      panel(a, b, -0.361, z + 0.487, z + 1.439, glass);
      rail(a, -0.395, z + 1.406, b, -0.313, z + 1.452, iron);
      for (const p of [a, b]) stile(p - 0.027, -0.403, z + 0.403, p + 0.033, -0.288, z + 1.449, mullion);
    }
  }
}
function planter(x, y, z, w, d) {
  B(x, y, z, x + w, y + d, z + 0.437, soffit);
  B(x + 0.052, y + 0.038, z + 0.431, x + w - 0.048, y + d - 0.041, z + 0.478, lead);
  for (let j = 0; j < 7; j++) {
    const u = x + (w * (j + 0.477)) / 7,
      p = y + d * 0.49;
    for (const [a, b, c, m] of [
      [0.196, 0.121, 0.37, paint.bottle],
      [-0.087, 0.094, 0.61, paint.leaf],
      [0.087, -0.142, 0.28, paint.green],
      [-0.173, -0.096, 0.386, paint.bottle],
    ]) {
      tri(v(u - 0.122, p, z + 0.466), v(u + a, p + b, z + 0.467 + c), v(u + 0.115, p, z + 0.471), m);
      tri(v(u, p - 0.108, z + 0.461), v(u + a, p + b, z + 0.463 + c), v(u, p + 0.112, z + 0.462), m);
    }
  }
}
export function terraces(z, h) {
  // Street-side setback and shared red-brick roof terrace.
  for (const y of [-833.947, -828.861, -819.317, -813.805, -805.981]) planter(168.258, y, z, 0.683, 3.713);
  for (const x of [172.034, 177.469, 182.932, 188.359]) planter(x, -842.112, z, 3.873, 0.655);
  for (const y of [-831.632, -825.548, -812.918, -805.717]) planter(171.293, y, h, 1.041, 4.523);
  for (const x of [173.411, 180.144, 187.733]) planter(x, -838.733, h, 5.232, 1.015);
  for (let j = 0; j < 3; j++) {
    const y = -828.317 + 8.469 * j;
    for (const x of [190.213, 193.04])
      for (const a of [y, y + 4.841]) B(x - 0.067, a - 0.064, h, x + 0.068, a + 0.064, h + 2.814, iron);
    for (let u = y - 0.143; u < y + 5; u += 0.347)
      B(190.038, u, h + 2.811, 193.226, u + 0.115, h + 2.922, soffit);
  }
}
