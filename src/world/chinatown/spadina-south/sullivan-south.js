// 141451. The address row is one municipal mass on Sullivan. Openings,
// garden edges and rooms are interpretive. Keep differently sized rooms
// inside each bay instead of reusing the exterior as the back of the glass.
import {shrubLine} from './border-leaves.js';
import { B, v, panel, roofPanel, pole, rod, roundel, quad, oak, tin, slate, cream, iron, cast, bronze } from './kit.js';
import { paint, chalk, black, redOak, mould, brass } from './joinery.js';
import { florist } from './fittings.js';
const evergreen = paint(0x3b5942),
  berry = paint(0x843c3c),
  gold = paint(0xba8d3c),
  sage = paint(0x8e9b7b),
  night = paint(0x345061),
  canvas = paint(0xddc29a),
  soil = paint(0x664a38, 0.0217);
function drape(l, r, z, t, col) {
  for (let i = 0; i < 6; i++) {
    const a = l + ((r - l) * i) / 6,
      b = l + ((r - l) * (i + 1)) / 6;
    const y = i % 2 ? 0.457 : 0.563,
      d = i % 2 ? 0.563 : 0.457;
    quad(v(a, y, z), v(b, d, z), v(b, d, t), v(a, y, t), col);
  }
}
export function sullivanRoom(a, c, s, t, j, n) {
  const x = (a + c) / 2;
  if (j) {
    if(n===0||n===6||n===10){
      panel(a+.021,c-.031,1.656,s+.093,t-.064,n===0?canvas:n===6?evergreen:berry);
      if(n===6||n===10){
        const p=x+(n===6?-.111:.183);
        pole(p,1.177,n===6?s+.419:s+.18,s+.81,.023,brass,5);
        rod(v(p,1.177,s+.721),v(p,1.177,s+.911),.158,cream,7,.078);
      }
    }
    if (n === 0 || n === 8 || n === 6) {
      const width = n === 6 ? 0.279 : 0.392;
      drape(a, a + width, s, t, n === 6 ? night : sage);
      drape(c - width, c, s, t, n === 6 ? night : sage);
      mould(a + 0.179, c - 0.152, 1.023, 1.609, s, s + 0.337, redOak);
      mould(a + 0.153, c - 0.132, 0.981, 1.637, s + 0.329, s + 0.421, canvas);
      if (n !== 8) florist(x, 0.727, s, 4, true);
    } else if (n === 2 || n === 5 || n === 10) {
      const z = n === 2 ? t - 0.596 : n === 5 ? t - 1.016 : t - 0.391;
      for (let p = t - 0.064; p > z; p -= 0.069)
        mould(a + 0.021, c - 0.021, 0.458, 0.492, p, p + 0.047, n === 2 ? oak : cream);
      mould(a + 0.02, c - 0.019, 0.436, 0.499, z, z + 0.023, bronze);
      pole(c - 0.072, 0.419, z - 0.148, t - 0.061, 0.004, brass, 5);
      mould(a + 0.067, c - 0.081, 1.072, 1.629, s, s + 0.182, n === 5 ? sage : night);
    } else {
      const col = [evergreen, berry, night, cream][n % 4];
      mould(a + 0.071, c - 0.055, 1.117, 1.619, s, s + 0.399, col);
      mould(a + 0.063, c - 0.049, 1.081, 1.62, s + 0.388, s + 0.443, oak);
      if (n === 1 || n === 4) {
        for (let p = a + 0.093; p < c - 0.12; p += 0.112)
          B(p, 1.164, s + 0.445, p + 0.095, 1.43, s + 0.701, p < x ? gold : night);
      } else roundel(x, 1.569, s + 0.902, 0.262, brass, 15);
    }
    return;
  }
  if (n === 0) {
    mould(a + 0.069, c - 0.071, 0.729, 1.621, s, s + 0.337, night);
    mould(a + 0.068, c - 0.069, 1.267, 1.621, s + 0.327, s + 0.825, night);
    for (const u of [a + 0.452, c - 0.466]) mould(u - 0.181, u + 0.181, 1.131, 1.324, s + 0.356, s + 0.675, gold);
    drape(a, a + 0.318, s, t, berry);
    florist(c - 0.322, 0.651, s, 6, true);
  } else if (n === 2) {
    for (let h = s + 0.101; h < t - 0.289; h += 0.371) {
      mould(a + 0.051, c - 0.049, 0.944, 1.438, h, h + 0.047, oak);
      for (let p = a + 0.142; p < c - 0.081; p += 0.123)
        B(p, 1.019, h + 0.046, p + 0.11, 1.244, h + 0.283 + Math.sin(p * 11) * 0.027, p < x ? sage : berry);
    }
  } else if (n === 4) {
    mould(a + 0.073, c - 0.067, 0.944, 1.553, s, s + 0.288, redOak);
    mould(a + 0.054, c - 0.051, 0.923, 1.598, s + 0.281, s + 0.328, cream);
    for (const p of [a + 0.241, x, c - 0.249]) florist(p, 1.196, s + 0.331, 4, true);
    mould(a + 0.05, c - 0.06, 1.586, 1.661, s + 0.831, t - 0.115, evergreen);
  } else if (n === 6) {
    mould(a + 0.082, c - 0.073, 0.882, 1.392, s, s + 0.242, slate);
    mould(x - 0.326, x + 0.333, 1.337, 1.619, s + 0.351, s + 1.007, oak);
    panel(x - 0.275, x + 0.278, 1.326, s + 0.398, s + 0.961, canvas);
    roundel(x, 1.314, s + 0.671, 0.195, berry, 15);
    drape(c - 0.333, c, s, t, sage);
  } else if (n === 8) {
    mould(a + 0.083, c - 0.071, 0.991, 1.608, s, s + 0.319, oak);
    mould(a + 0.064, c - 0.039, 0.943, 1.612, s + 0.311, s + 0.368, tin);
    for (const p of [a + 0.171, a + 0.421, x + 0.263])
      pole(p, 1.16, s + 0.372, s + 0.517, 0.088, p < x ? cream : bronze, 9);
    mould(x - 0.067, x + 0.077, 1.374, 1.512, s + 0.377, s + 0.67, iron);
    rod(v(x, 1.447, s + 0.661), v(x, 1.142, s + 0.702), 0.022, tin, 6);
  } else {
    mould(a + 0.062, c - 0.062, 0.871, 1.613, s, s + 0.329, black);
    mould(a + 0.046, c - 0.044, 0.866, 1.604, s + 0.32, s + 0.46, redOak);
    for (let j = 0; j < 28; j++) {
      const p = a + 0.1 + (j * (c - a - 0.201)) / 28;
      mould(p, p + (c - a - 0.24) / 28, 0.731, 0.972, s + 0.454, s + 0.482, cream);
      if (![2, 6].includes(j % 7)) mould(p - 0.014, p + 0.019, 0.828, 0.93, s + 0.481, s + 0.518, black);
    }
    mould(a + 0.083, c - 0.098, 0.97, 1.503, s + 0.451, s + 0.821, redOak);
    drape(a, a + 0.267, s, t, canvas);
  }
}
export function sullivanGarden(l, r, i) {
  if (![0, 2, 4, 6, 8, 10].includes(i)) return;
  const a = l + 0.187,
    b = r - 0.193,
    y = i === 4 ? -1.42 : -3.241;
  for (const p of [a, b]) mould(p - 0.04, p + 0.039, -3.625, -0.473, 0.131, 0.198, i === 4 ? cast : redOak);
  if(i===8){
    const x=(a+b)*.5;
    for(const [l,r,z] of [[a,x-.147,.234],[x+.147,b,.379]]){
      B(l,y,.124,r,y+.686,z,cast);
      roofPanel(l+.049,r-.046,y+.044,y+.653,z+.004,soil);
      shrubLine(l+.084,r-.079,y+.329,z+.004,l===a?.467:.296,l===a);
    }
  }else if (i === 2 || i === 10) {
    B(a, y, 0.124, b, y + 0.726, 0.308, redOak);
    roofPanel(a + 0.048, b - 0.042, y + 0.049, y + 0.684, 0.312, soil);
    if(i===2)shrubLine(a+.076,b-.093,y+.36,.312,.344,true);
    else{
      const p=a+(b-a)*.376;
      shrubLine(a+.089,p,y+.31,.312,.291);
      shrubLine(p+.128,b-.092,y+.417,.312,.574,true);
    }
  } else if (i === 4) {
    for (let n = 0; n < 3; n++)
      for (let j = 0; j < 5; j++)
        roofPanel(
          a + (n * (b - a)) / 3,
          b - ((2 - n) * (b - a)) / 3 - 0.019,
          -3.568 + j * 0.525,
          -3.065 + j * 0.525,
          0.146,
          slate,
        );
    florist(a + 0.286, -0.93, 0.154, 7, true);
  }
}
