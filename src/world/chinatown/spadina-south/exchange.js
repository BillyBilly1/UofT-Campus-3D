// Individual details of the small frontages north of Grange and across
// from 222. Use the BIA owner's closeups for the layered signs and fitouts.
import {
  B,
  v,
  pole,
  rod,
  letters,
  roundel,
  section,
  glass,
  cream,
  tin,
  iron,
  oak,
  panel,
  bronze,
  daylight,
} from './kit.js';
import { paint, black, milk, redOak, mould, brass } from './joinery.js';
import {
  bevel,
  bottles,
  booth,
  showcase,
  bowls,
  pennant,
  orange,
  lemon,
  pink,
  ruby,
  deep,
  sea,
  prussian,
  kiwi,
  grape,
} from './display.js';
import { fittings, skinRack } from './fittings.js';
import { stool } from './lofts.js';
const gold = paint(0xffca61, -1.415),
  pine = paint(0x1a573e),
  azure = paint(0x204a7a),
  cocoa = paint(0x674232),
  rough = paint(0xb68057, 0.0218);
function exchange(a, b) {
  const x = (a + b) / 2;
  B(a, 0.697, 0.157, b, 1.406, 1.054, oak);
  B(a - 0.031, 0.657, 1.047, b + 0.033, 1.422, 1.126, cream);
  panel(a, b, 0.913, 1.122, 2.342, glass);
  for (let i = 0; i < 4; i++) {
    const z = 1.351 + i * 0.213;
    panel(a + 0.124, b - 0.137, 1.834, z, z + 0.181, prussian);
    for (let j = 0; j < 3; j++)
      panel(
        a + 0.192 + (j * (b - a - 0.348)) / 3,
        a + 0.318 + (j * (b - a - 0.348)) / 3,
        1.813,
        z + 0.041,
        z + 0.067,
        j === 1 ? kiwi : lemon,
      );
  }
  roundel(x, 0.887, 1.538, 0.133, bronze, 14);
  roundel(x, 0.862, 1.541, 0.083, gunmetal, 10);
  B(x - 0.242, 0.658, 1.112, x + 0.252, 1.145, 1.189, tin);
}
const gunmetal = paint(0x333a39, 0.3);
function salon(a, b, name) {
  const n = Math.max(1, Math.floor((b - a) / 1.382));
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * (i + 0.5)) / n;
    const frame = name.includes('BARBER') ? iron : name.includes('NAILS') ? pink : bronze;
    B(x - 0.453, 3.167, 0.74, x + 0.444, 3.303, 2.306, frame);
    panel(x - 0.399, x + 0.403, 3.158, 0.813, 2.219, tin);
    B(x - 0.489, 2.662, 0.854, x + 0.487, 3.271, 0.921, milk);
    bottles(x - 0.419, x + 0.374, 2.867, 0.928, 3, [ruby, prussian, cream]);
    pole(x, 1.636, 0.164, 0.228, 0.338, tin, 8);
    pole(x, 1.636, 0.225, 0.72, 0.084, tin, 6);
    B(x - 0.312, 1.373, 0.691, x + 0.311, 1.936, 0.784, frame);
    B(x - 0.293, 1.322, 0.769, x + 0.296, 1.481, 1.241, frame);
    B(x - 0.181, 1.321, 1.235, x + 0.176, 1.458, 1.372, frame);
    for (let s of [-1, 1]) {
      const u = x + s * 0.301;
      pole(u, 1.67, 0.745, 0.986, 0.028, tin, 5);
      B(u - 0.053, 1.432, 0.961, u + 0.046, 1.908, 1.035, black);
    }
    for (let j = 0; j < 4; j++)
      roundel(x + (j % 2 ? 0.443 : -0.451), 3.134, 1.276 + Math.floor(j / 2) * 0.573, 0.041, daylight, 7);
  }
}
function crossing(l, r, name) {
  const n = Math.max(1, Math.floor((r - l) / 1.681)),
    x = (l + r) / 2;
  const striped = name === 'BANH MI BOYS' || name === 'POPEYES',
    tea = name === 'Gong cha' || name === 'Chatime' || name === 'CoCo' || name === 'KUNG FU TEA';
  const col = name === 'KINTON RAMEN' ? gold : name === 'Chatime' ? grape : tea ? deep : striped ? orange : pine;
  if (tea) {
    B(l, 0.963, 0.162, r, 1.724, 1.123, col);
    B(l - 0.016, 0.917, 1.059, r + 0.017, 1.746, 1.171, cream);
    if(name==='Chatime'){
      if(r-l>1.327){
        B(l+.071,1.014,1.171,l+.558,1.519,1.243,iron);
        for(let i=0;i<2;i++){
          const p=l+.184+i*.21;
          pole(p,1.248,1.243,1.563,.089,i===0?grape:ivory,8);
          pole(p,1.248,1.563,1.592,.098,gunmetal,7);
          B(p-.017,1.234,1.58,p+.016,1.263,1.704,cream);
          B(p-.022,1.129,1.685,p+.11,1.266,1.712,cream);
        }
        B(r-.576,1.201,1.171,r-.073,1.643,1.789,grape);
        panel(r-.536,r-.114,1.193,1.258,1.714,black);
        pole(r-.303,1.123,1.171,1.386,.062,ivory,8);
        B(r-.359,1.048,1.563,r-.245,1.242,1.591,tin);
      }else{
        for(const [i,f]of [.184,.395,.696].entries()){
          const p=l+(r-l)*f,h=[1.427,1.368,1.564][i];
          rod(v(p,1.203,1.171),v(p,1.203,h),.063,[ivory,sea,grape][i],8,.082);
          pole(p,1.203,h,h+.014,.087,milk,9);
          for(const d of [-.046,0,.046])roundel(p+d,1.133,1.218,.019,black,6);
        }
      }
    }
    for (let i = 0; name!=='Chatime' && i < 5; i++) {
      const x = l + ((r - l) * (i + 0.5)) / 5;
      rod(v(x, 1.183, 1.164), v(x, 1.183, 1.436), 0.058, i % 2 ? ivory : oak, 7, 0.081);
      pole(x, 1.183, 1.428, 1.449, 0.088, ink, 7);
      rod(v(x, 1.18, 1.454), v(x + 0.03, 1.184, 1.561), 0.012, black, 5);
    }
    for (let j = 0; j < 3; j++) {
      const p = l + ((r - l) * (j + 0.5)) / 3;
      B(p - 0.166, 2.733, 0.957, p + 0.17, 3.174, 1.533, gunmetal);
      pole(p, 2.938, 1.529, 1.882, 0.158, col, 8);
      pole(p, 2.938, 1.872, 1.922, 0.167, tin, 7);
      B(p - 0.027, 2.634, 1.312, p + 0.019, 2.711, 1.458, black);
    }
    B(l, 2.726, 0.162, r, 3.289, 1.042, oak);
    return;
  }
  if (name === 'HOMEMADE RAMEN' || name === 'Mom’s Pan Fried Bun' || name === 'BAO' || name === 'Banbudian Bistro') {
    booth(x, 2.558, 0.158, r - l, name === 'Banbudian Bistro' ? deep : walnut, brass);
    for (let j = 0; j < n; j++) {
      const u = l + ((r - l) * (j + 0.5)) / n;
      B(u - 0.037, 1.663, 0.176, u + 0.043, 1.832, 0.814, black);
      B(u - 0.496, 1.384, 0.79, u + 0.491, 2.098, 0.886, oak);
      if (name === 'BAO' || name.includes('Pan')) {
        for (let p = 0; p < 3; p++) pole(u, 1.731, 0.884 + p * 0.119, 1.009 + p * 0.119, 0.218, p % 2 ? oak : rough, 9);
        for (let p = 0; p < 3; p++) bevel(u + (p - 1) * 0.11, 1.692, 1.246, 0.06, 0.113, cream, 6);
      } else bowls(u - 0.224, 1.764, 0.891, 2);
      stool(u, 1.011, 0.169, black);
      pole(u, 1.723, 2.138, 2.694, 0.017, tin, 5);
      bevel(u, 1.73, 1.978, 0.174, 0.313, name === 'BAO' ? bronze : ruby, 8);
    }
    return;
  }
  B(l, 1.459, 0.165, r, 2.097, 1.075, col);
  B(l - 0.009, 1.413, 1.029, r + 0.021, 2.13, 1.157, milk);
  for (let i = 0; i < n; i++) {
    const u = l + ((r - l) * (i + 0.5)) / n;
    B(u - 0.446, 3.059, 1.623, u + 0.426, 3.213, 2.319, black);
    panel(u - 0.393, u + 0.391, 3.042, 1.672, 2.283, milk);
    roundel(u, 3.016, 2.054, 0.149, col, 11);
    for (let j = 0; j < 3; j++) panel(u - 0.211, u + 0.236, 3.012, 1.743 + j * 0.057, 1.76 + j * 0.057, ink);
    B(u - 0.219, 1.583, 1.161, u + 0.214, 1.844, 1.461, gunmetal);
    panel(u - 0.191, u + 0.187, 1.57, 1.197, 1.419, prussian);
  }
}
const ink = paint(0x241f20),
  ivory = paint(0xe7cda1),
  walnut = paint(0x644331, 0.0218);
export function speciality(l, r, bay) {
  const [, num, name, , , , kind] = bay,
    w = r - l;
  const x = (l + r) / 2,
    a = l + 0.061,
    b = r - 0.064;
  if (w < 0.943) return false;
  if (num === '279') exchange(a, b);
  else if (kind === 'beauty') salon(a, b, name);
  else if (num === '269') {
    showcase(a, b, 0.782, 0.707, 2, Math.max(2, Math.floor(w / 0.378)), 'watch');
    const z = 1.911;
    roundel(x, 1.644, z, 0.437, brass, 25);
    roundel(x, 1.613, z, 0.383, ink, 24);
    for (let j = 0; j < 12; j++)
      roundel(x + 0.314 * Math.sin((j * Math.PI) / 6), 1.601, z + 0.314 * Math.cos((j * Math.PI) / 6), 0.021, cream, 6);
    rod(v(x, 1.584, z), v(x - 0.146, 1.587, z + 0.186), 0.016, milk, 4);
    rod(v(x, 1.584, z), v(x + 0.219, 1.588, z + 0.082), 0.019, milk, 4);
  } else if (num === '251') {
    const n = Math.max(2, Math.floor(w / 0.469));
    for (let j = 0; j < 4; j++) {
      const z = 0.321 + j * 0.421;
      B(a, 0.686, z, b, 1.284, z + 0.041, j === 0 ? iron : lemon);
      for (let i = 0; i < n; i++) {
        const x = a + ((b - a) * (i + 0.5)) / n;
        if (j === 0 || j === 2) {
          rod(v(x, 0.913, z + 0.042), v(x, 0.913, z + 0.281), 0.084, tin, 8, 0.144);
          pole(x, 0.913, z + 0.276, z + 0.301, 0.153, black, 8);
          pole(x, 0.913, z + 0.295, z + 0.347, 0.036, redOak, 6);
        } else {
          B(x - 0.16, 0.799, z + 0.041, x + 0.162, 1.181, z + 0.373, [sea, azure, ruby, chalk][(i + j) % 4]);
          panel(x - 0.123, x + 0.106, 0.79, z + 0.137, z + 0.283, milk);
        }
      }
    }
    for (let j = 0; j < 2; j++) {
      const z = 0.153 + j * 0.231;
      B(a + 0.033, -1.113 + 0.39 * j, z, b - 0.066, -0.161, z + 0.174, ash);
      mould(a + 0.018, b - 0.043, -1.143 + 0.39 * j, -0.917 + 0.39 * j, z + 0.125, z + 0.226, lemon);
      for (let i = 0; i < n; i++) {
        const u = a + ((b - a) * (i + 0.5)) / n;
        pole(u, -0.891 + 0.391 * j, z + 0.163, z + 0.427, 0.143, i % 2 ? cream : azure, 7);
      }
    }
  } else if (num === '265' || num === '227') {
    const n = Math.max(1, Math.floor(w / 0.416));
    for (let j = 0; j < 4; j++) {
      const z = 0.443 + j * 0.448;
      B(a, 1.049, z, b, 1.487, z + 0.044, oak);
      for (let i = 0; i < n; i++) {
        const u = a + ((b - a) * (i + 0.5)) / n;
        pole(u, 1.212, z + 0.044, z + 0.355, 0.134, num === '265' ? bronze : milk, 7);
        pole(u, 1.212, z + 0.341, z + 0.388, 0.139, num === '265' ? ruby : pine, 7);
        panel(u - 0.076, u + 0.074, 1.076, z + 0.143, z + 0.281, num === '265' ? cream : sea);
      }
    }
    if (num === '265') {
      B(a, -0.718, 0.173, b, -0.041, 0.793, redOak);
      for (let j = 0; j < n; j++) {
        const p = a + ((b - a) * (j + 0.5)) / n;
        B(p - 0.141, -0.658, 0.797, p + 0.148, -0.136, 0.846, oak);
        for (let k = 0; k < 3; k++) bevel(p, -0.561 + 0.157 * k, 0.834, 0.107, 0.089, k === 1 ? orange : walnut, 5);
      }
    }
  } else if (['273', '277', '223', '225', '229', '262'].includes(num)) {
    skinRack(
      a,
      b,
      1.176,
      2.34,
      num === '223' ? [grape, redOak, cream] : num === '277' ? [ruby, milk, grape] : [ruby, milk, prussian],
      'sport',
    );
    if (w > 1.4) {
      B(a, 0.471, 0.157, b, 0.963, 0.557, oak);
      for (let j = 0; j < 4; j++) {
        const u = a + ((b - a) * (j + 0.5)) / 4;
        B(u - 0.067, 0.626, 0.556, u + 0.076, 0.759, 0.819, j % 2 ? milk : ruby);
        pole(u, 0.719, 0.823, 0.919, 0.109, j % 2 ? lemon : cream, 7);
      }
    }
  } else if (kind === 'tea' || [263, 266, 261, 272, 392, 400, 402].includes(+num)) crossing(a, b, name);
  else return false;
  return true;
}
const chalk = paint(0xe8dcc2),
  ash = paint(0x938776);
export function bespokeSign(l, r, z, t, bay) {
  const [, num, name, sub, , , kind] = bay;
  const x = (l + r) * 0.5,
    w = r - l;
  if (num === '269') {
    mould(l, r, -0.237, 0.077, z, t, ruby);
    mould(l, r, -0.291, -0.208, z + 0.602, t - 0.166, azure);
    letters(sub, x, -0.341, z + 0.293, w - 0.441, 0.42, gold, 0, 0.092);
    for (let j = 0; j < 3; j++)
      letters('CITIZEN', l + (w * (j + 0.5)) / 3, -0.318, z + 0.731, w / 3 - 0.161, 0.155, milk, 4, 0.023);
    letters(name, x, -0.317, t - 0.092, w - 0.384, 0.128, lemon, 1, 0.057);
    B(r - 0.427, -0.144, 0.301, r - 0.028, 0.047, 2.569, brass);
    roundel(r - 0.231, -0.153, 1.683, 0.184, black, 14);
    roundel(r - 0.231, -0.159, 1.686, 0.129, tin, 12);
  } else if (num === '271') {
    mould(l, r, -0.241, 0.052, z, t, pine);
    letters(sub, x, -0.315, z + 0.653, w - 0.133, 0.439, gold, 1, 0.068);
    letters(name, x, -0.308, z + 0.203, w - 0.17, 0.206, gold, 4, 0.056);
    for (let s of [-1, 1]) {
      const a = r + 0.052 * s;
      section(v(a, s === 1 ? -1.061 : -0.039), v(a, s === 1 ? -0.039 : -1.061), (w) => {
        mould(0.02, w - 0.024, -0.026, 0.063, z - 0.479, t + 0.043, pine);
        roundel(w * 0.47, -0.064, z + 0.231, 0.374, lemon, 16, 0.163);
        for (let i = 0; i < 5; i++)
          roundel(0.22 + i * 0.114, -0.067, z + 0.623 + 0.041 * Math.cos(i), 0.051 + i * 0.004, gold, 8);
      });
    }
  } else if (num === '265') {
    mould(l, r, -0.223, 0.078, z, t, deep);
    mould(l, r, -0.242, -0.115, z, z + 0.224, cream);
    letters('永生行', x, -0.326, z + 0.59, w - 0.71, 0.619, gold, 0, 0.083);
    letters('TIEM THUOC BAC VINH SINH', x, -0.281, z + 0.118, w - 0.31, 0.141, ruby, 1, 0.035);
    pennant(l + 0.031, r - 0.036, z - 0.281, 0.435, pine, cream, 1.447);
  } else if (num === '251') {
    const first = name.startsWith('A&A');
    mould(l, r, -0.208, 0.093, z, t, first ? cream : pine);
    if (first) {
      letters(sub, x, -0.273, z + 0.614, w - 0.426, 0.413, ruby, 0, 0.067);
      letters(name, x, -0.267, z + 0.235, w - 0.471, 0.219, azure, 0, 0.057);
    } else {
      letters(name, x, -0.281, z + 0.49, w - 0.421, 0.456, milk, 1, 0.063);
      mould(l, r, -0.267, 0.031, z - 0.117, z + 0.061, lemon);
    }
    for (let u of [l, r - 0.245]) mould(u, u + 0.24, -0.166, 0.041, 0.143, z, lemon);
    mould(l, r, -0.239, 0.019, t, t + 0.441, milk);
    letters(first ? 'HARDWARE' : 'ELECTRONICS', x, -0.287, t + 0.209, w - 0.464, 0.279, first ? azure : ruby, 3, 0.038);
  } else if (num === '279') {
    mould(l, r, -0.129, 0.056, z, t, cream);
    letters('Y$S', x - 0.372, -0.218, z + 0.406, 1.289, 0.466, prussian, 4, 0.076);
    letters('EXCHANGE', x, -0.203, z + 0.111, w - 0.432, 0.179, black, 0, 0.061);
    roundel(x + 0.694, -0.204, z + 0.442, 0.217, brass, 17);
    letters('$', x + 0.693, -0.219, z + 0.452, 0.199, 0.248, milk, 4, 0.016);
  } else if (num === '227') {
    mould(l, r, -0.172, 0.092, z, t, milk);
    letters(sub, x, -0.251, z + 0.673, w - 0.54, 0.488, sea, 0, 0.074);
    mould(l, r, -0.253, 0.062, z + 0.042, z + 0.298, sea);
    letters('227 Spadina Ave.', x, -0.278, z + 0.173, w - 0.471, 0.202, milk, 1, 0.024);
    pennant(l + 0.022, r - 0.031, z - 0.252, 0.361, pine, cream, 1.176);
  } else if (num === '277') {
    mould(l, r, -0.229, 0.032, z, t, ruby);
    letters(sub, x, -0.312, z + 0.674, w - 0.28, 0.428, milk, 0, 0.08);
    letters(name, x, -0.296, z + 0.257, w - 0.521, 0.239, milk, 4, 0.057);
    for (let i = 0; i < 5; i++) {
      const u = l + 0.435 + 0.346 * i;
      panel(u - 0.139, u + 0.143, -0.18, z - 0.423, z - 0.024, i % 2 ? milk : ruby);
      roundel(u, -0.192, z - 0.213, 0.062, i % 2 ? ruby : milk, 9);
    }
  } else return false;
  return true;
}
