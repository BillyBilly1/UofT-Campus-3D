import { queenWindow } from './queen-windows.js';
// The municipal outline joins all eight Queen stores west of 414.
// Tenancy references are from One Address, OSM and the local BIA.
// Upper sash, entrance recesses and fitouts estimated between party walls.
import {
  B,
  v,
  rod,
  pole,
  panel,
  letters,
  cream,
  iron,
  tin,
  zinc,
  slate,
  cast,
  oak,
  daylight,
  glass,
  roundel,
  roofPanel,
} from './kit.js';
import {
  paint,
  gunmetal,
  milk,
  redOak,
  limestone,
  chalk,
  terracotta,
  mould,
  coping,
  surround,
  chamber,
  springDoor,
  scupper,
  utility,
  litCase,
} from './joinery.js';
import { millWindow, desk, stool } from './lofts.js';
import { skinRack, florist } from './fittings.js';
import {
  portal,
  booth,
  bowls,
  bottles,
  showcase,
  pennant,
  lemon,
  ruby,
  sea,
  orange,
  pink,
  kiwi,
  prussian,
} from './display.js';

const creamBrick = paint(0xb19766, 0.0215),
  soot = paint(0x393536, 0.0215),
  whiteBrick = paint(0xd3bfa5, 0.0215),
  ox = paint(0x75342a, 0.0215),
  rose = paint(0xb36650, 0.0215),
  blue = paint(0x293d53),
  ochre = paint(0xc98127),
  deep = paint(0x274e3f),
  hall = paint(0x756356, 0.3792);

function lunch(l, r, z) {
  const x = (l + r) * 0.5;
  booth(x, 2.019, 0.151, r - l - 0.157, ox, oak);
  const n = Math.max(1, Math.floor((r - l) / 0.895));
  for (let i = 0; i < n; i++) {
    const u = l + ((r - l) * (i + 0.5)) / n;
    pole(u, 1.637, 0.149, 0.871, 0.048, iron, 6);
    B(u - 0.371, 1.272, 0.857, u + 0.365, 1.962, 0.927, oak);
    bowls(u, 1.561, 0.928, 1, cream);
    stool(u, 0.847, 0.153, redOak);
    pole(u, 1.635, 2.134, z, 0.018, gunmetal, 5);
    rod(v(u, 1.635, 2.033), v(u, 1.635, 2.241), 0.157, ochre, 8, 0.062);
    pole(u, 1.635, 2.019, 2.037, 0.128, daylight, 7);
  }
}
function tenant(a, b, num, h) {
  if (b - a < 0.602) return;
  const x = (a + b) / 2,
    w = b - a;
  if (num === '426') {
    showcase(a, b, 0.759, 0.721, 3, Math.max(2, Math.floor(w / 0.31)), 'bun');
    if (w > 1.12)
      for (let j = 0; j < 3; j++) {
        const z = 0.581 + j * 0.526;
        B(a, 2.149, z, b, 2.68, z + 0.079, oak);
        for (let u = a + 0.179; u < b - 0.122; u += 0.267) {
          roundel(u, 2.199, z + 0.201, 0.117, ochre, 9);
          roundel(u, 2.19, z + 0.201, 0.047, soot, 8);
        }
      }
  } else if (num === '428' || num === '412') {
    if (w > 1.07) {
      desk(x, 1.263, 0.152, w - 0.084, 'archive');
      stool(x, 2.269, 0.156);
    } else florist(x, 1.144, 0.159, 5, true);
    if(num==='412'){
      B(a+.04,2.871,.151,b-.053,3.369,h,a<1?blue:oak);
      panel(a+.146,b-.145,2.86,.883,2.215,a<1?cream:deep);
      if(a<1){
        for(const z of [1.127,1.599,2.102])mould(a+.115,b-.134,2.54,2.884,z,z+.051,oak);
        for(let j=0;j<4;j++){
          const p=a+.286+j*.127;
          B(p,2.594,1.178,p+.108,2.86,j===2?1.436:1.493,[deep,rose,blue,ox][j]);
        }
      }
      if(a>1){
        const u=a+.446;
        for(const z of [1.252,1.648]){
          B(a+.074,2.407,z,b-.064,2.892,z+.069,oak);
          for(let i=0;i<(z>1.3?3:5);i++){
            const p=u+.217*i;
            B(p-.087,2.473,z+.069,p+.088,2.78,z+(i===1?.307:.275),[deep,ox,blue,rose,cream][i]);
            panel(p-.047,p+.057,2.468,z+.147,z+.183,milk);
          }
        }
        B(b-.541,2.043,.158,b-.119,2.801,.624,deep);
        B(b-.477,2.291,.567,b-.211,2.616,1.254,oak);
      }
      B(a+.179,1.918,h-.084,b-.192,2.053,h,daylight);
    }
    if (num === '428') {
      B(a + 0.036, 2.986, 0.156, b - 0.036, 3.132, 2.314, deep);
      letters('TAX', x, 2.974, 1.739, w * 0.723, 0.262, chalk);
    }
  } else if (num === '422') {
    B(a, 1.32, 0.172, b, 1.878, 0.932, cream);
    B(a - 0.023, 1.273, 0.911, b + 0.026, 1.917, 0.976, pink);
    for (let j = 0; j < 4; j++) {
      const z = 0.739 + 0.37 * j;
      mould(a, b, 2.14, 2.477, z, z + 0.04, milk);
      bottles(a + 0.054, b - 0.053, 2.208, z + 0.041, Math.max(2, Math.floor(w / 0.173)), [
        pink,
        sea,
        prussian,
        ruby,
        lemon,
      ]);
    }
    if (w > 1.13)
      for (let u = a + 0.288; u < b - 0.137; u += 0.845) {
        stool(u, 0.819, 0.156, ox);
        rod(v(u, 1.622, 0.978), v(u + 0.074, 1.622, 1.343), 0.021, tin, 6);
        rod(v(u + 0.072, 1.622, 1.34), v(u - 0.173, 1.475, 1.32), 0.047, milk, 6);
      }
  } else if (num === '418') {
    skinRack(a, b, 1.046, 1.871, [deep, soot, creamBrick, gunmetal], 'coat');
    B(a, 2.079, 0.15, b, 2.741, 0.731, oak);
    for (let j = 0; j < 4; j++) {
      const z = 0.72 + j * 0.313;
      mould(a, b, 1.976, 2.696, z, z + 0.046, iron);
      for (let u = a + 0.097; u < b - 0.171; u += 0.382)
        B(u, 2.011, z + 0.048, u + 0.213, 2.479, z + 0.221, j % 2 ? deep : soot);
    }
  } else if (num === '430' || num === '420' || num === '416') {
    const trim = num === '420' ? sea : num === '416' ? ruby : deep;
    B(a, 0.854, 0.142, b, 1.474, 1.013, trim);
    B(a - 0.023, 0.817, 1.004, b + 0.019, 1.514, 1.076, milk);
    if (num === '416') {
      const p = x;
      pole(p, 1.244, 1.074, 2.169, 0.023, tin, 6);
      rod(v(p, 1.246, 1.242), v(p, 1.246, 1.927), 0.117, terracotta, 9, 0.243);
      B(a, 1.658, 1.067, b, 2.012, 2.023, iron);
      for (let j = 0; j < 4; j++)
        mould(a + 0.031, b - 0.032, 1.633, 1.683, 1.184 + j * 0.197, 1.287 + j * 0.197, orange);
    } else {
      for (let u = a + 0.142; u < b - 0.12; u += 0.314) {
        B(u - 0.137, 0.891, 1.079, u + 0.136, 1.313, 1.127, tin);
        pole(u, 1.109, 1.129, 1.21, 0.098, num === '420' ? kiwi : orange, 7);
      }
      panel(a, b, 0.841, 1.074, 1.557, glass);
      for (const u of [a, b]) pole(u, 0.835, 1.072, 1.583, 0.021, tin, 6);
      B(a, 0.823, 1.556, b, 1.217, 1.591, slate);
    }
    if (w > 1.04)
      for (let j = 0; j < 3; j++) {
        const u = a + ((j + 0.5) * w) / 3;
        B(u - w * 0.149, 2.746, 1.63, u + w * 0.149, 2.838, 2.286, soot);
        roundel(u, 2.721, 2.037, 0.139, cream, 9);
        roundel(u, 2.712, 2.036, 0.109, [orange, ruby, kiwi][j], 7);
        mould(u - w * 0.088, u + w * 0.093, 2.713, 2.777, 1.778, 1.819, milk);
      }
  } else if (w > 0.829) lunch(a, b, h);
}
function queenWest(w, h, run) {
  let l = 0;
  for (const [end, num, name, , bg, ink, , pos] of run) {
    const [wall, frame, head, n] = {
      430: [creamBrick, iron, 3.416, 3],
      428: [rose, deep, 3.347, 2],
      426: [whiteBrick, redOak, 3.349, 2],
      424: [soot, iron, 3.386, 3],
      422: [whiteBrick, milk, 3.43, 2],
      420: [rose, deep, 3.366, 2],
      418: [ox, gunmetal, 3.51, 3],
      416: [terracotta, redOak, 3.533, 2],
      414: [ox, iron, 3.674, 2],
      412: [creamBrick, blue, 3.412, 3],
    }[num];
    const r = w * end,
      x = (l + r) * 0.5;
    const a = l + 0.144,
      b = r - 0.14;
    const u = l + pos * (r - l);
    const c = u - 0.563,
      d = u + 0.563,
      t = head - 0.643;
    const panelColour = paint(bg),
      text = paint(ink, -1.412);
    panel(l, a, 0, 0, head, wall);
    panel(b, r, 0, 0, head, wall);
    chamber(a, b, 0.145, t, 0, 3.371, slate, hall, wall);
    portal(a, b, 0.163, t, c, d, 0.213, frame, num, num === '418' ? 0.53 : 0.327);
    if(num==='412'){
      B(c,3.171,.148,d,3.37,2.399,blue);
      panel(c+.078,d-.079,3.167,1.048,2.318,hall);
      B(c+.126,3.098,.957,c+.281,3.198,1.018,cream);
      B(c+.118,.714,t-.097,d-.121,.978,t,daylight);
    }
    if (!queenWindow(name, l, r, c, d, t, head, a, b)) {
      mould(l + 0.014, r - 0.013, -0.183, 0.221, t - 0.019, head, frame);
      mould(l + 0.041, r - 0.044, -0.217, -0.169, t + 0.034, head - 0.047, panelColour);
      letters(
        name,
        x,
        -0.242,
        (t + head) / 2,
        r - l - 0.432,
        num === '422' ? 0.249 : 0.305,
        text,
        num === '424' ? 2 : 1,
        0.025,
      );
      tenant(a + 0.07, c - 0.091, num, t);
      tenant(d + 0.088, b - 0.084, num, t);
    }
    for (const q of [a + 0.531, b - 0.541]) B(q - 0.129, 0.542, t - 0.081, q + 0.128, 1.582, t - 0.009, daylight);
    if (num === '426' || num === '414')
      pennant(a, b, t - 0.089, 0.392, num === '426' ? ox : soot, num === '426' ? milk : soot, 0.862);
    if (num === '428') mould(a + 0.048, a + 0.357, -0.257, -0.126, t + 0.169, t + 0.475, kiwi);
    if (num === '424' || num === '416') {
      for (let i = 0; i < 4; i++) {
        const q = a + ((b - a) * (i + 0.5)) / 4;
        B(q - 0.273, 0.329, 2.112, q + 0.273, 0.359, 2.53, num === '424' ? ox : cream);
      }
    }
    const levels = num === '414' ? 3 : 1;
    const dz = (h - 0.264 - head) / levels;
    for (let j = 0; j < levels; j++)
      for (let i = 0; i < n; i++) {
        const z = head + dz * j;
        millWindow(
          l + ((r - l) * i) / n,
          l + ((r - l) * (i + 1)) / n,
          z,
          z + dz,
          wall,
          frame,
          num === '424' ? 3 : 2,
          i + j,
          'ocho',
          num === '414' ? 0.138 : 0,
        );
      }
    panel(l, r, 0, h - 0.265, h, wall);
    coping(l, r, h, frame, num === '424' ? gunmetal : cast);
    if (num === '416' || num === '430' || num === '422') scupper(l + 0.109, -0.161, h, tin);
    l = r;
  }
}
function cameronCorner(k, w, h) {
  // The wide west return has the upper-flat entrance (1 Cameron).
  // Keep the narrow 406 portal and other two Queen stores in their own bays.
  const a = k === 0 ? 1.998 : 0.197,
    b = w - 0.198;
  if (!k) {
    panel(0, 0.31, 0, 0, 3.69, terracotta);
    panel(1.571, a, 0, 0, 3.69, terracotta);
    chamber(0.31, 1.571, 0.163, 2.932, 0, 3.176, cast, hall, terracotta);
    springDoor(0.31, 1.571, 0.46, 0.175, 2.932, gunmetal, '1');
    for (let i = 0; i < 6; i++) B(0.369, 1.258 + i * 0.294, 0.157, 1.516, 1.56 + i * 0.294, 0.33 + i * 0.163, oak);
    mould(0.231, 1.668, -0.296, 0.132, 2.921, 3.696, iron);
    letters('CAMERON', 0.95, -0.328, 3.298, 1.227, 0.171, milk);
    utility(1.712, -0.138, 0.779, 0.691);
    scupper(0.119, -0.165, h, iron);
  }
  chamber(a, b, 0.176, 2.908, 0, k ? 1.66 : 3.424, oak, hall, creamBrick);
  mould(a, b, -0.014, 0.269, 0.122, 0.49, gunmetal);
  panel(a, b, 0.162, 0.481, 2.913, glass);
  for (let i = 0; i <= (k ? 3 : 5); i++) {
    const u = a + ((b - a) * i) / (k ? 3 : 5);
    mould(u - 0.039, u + 0.038, 0.071, 0.214, 0.456, 2.906, iron);
  }
  mould(a, b, 0.078, 0.197, 2.339, 2.404, iron);
  if (!k) lunch(a + 0.113, b - 0.182, 2.913);
  else {
    showcase(a + 0.095, b - 0.097, 0.791, 0.694, 3, 5, 'bun');
    B(a + 0.097, 0.782, 0.126, b - 0.096, 1.264, 0.38, redOak);
  }
  panel(k ? 0 : 1.997, a, 0, 0, 3.69, terracotta);
  panel(b, w, 0, 0, 3.69, terracotta);
  mould(a - 0.113, b + 0.121, -0.273, 0.163, 2.882, 3.71, ochre);
  letters(k ? 'MY ROTI' : 'MY ROTI PLACE', (a + b) * 0.5, -0.308, 3.31, (b - a) * 0.745, 0.377, gunmetal, 2, 0.029);
  if (!k) {
    pennant(a + 0.058, b - 0.056, 2.713, 0.32, ochre, cream, 0.987);
    litCase(a + 0.205, a + 0.754, -0.182, 1.037, 'MENU');
  }
  const n = k ? 1 : 3;
  for (let i = 0; i < n; i++)
    millWindow((w * i) / n, (w * (i + 1)) / n, 3.705, h - 0.31, terracotta, gunmetal, k ? 3 : 2, i, 'ocho', 0.134);
  panel(0, w, 0, h - 0.312, h, terracotta);
  coping(0, w, h, iron, cream);
  roofPanel(0, w, -2.331, 0.015, 0.137, cast);
}
function bulwer(num, w, h) {
  const loft = num === '51',
    shop = num === '45';
  const wall = loft ? creamBrick : shop ? ox : whiteBrick,
    frame = loft ? gunmetal : shop ? deep : blue;
  const head = loft ? 3.713 : shop ? 3.218 : 3.334;
  const a = 0.209,
    b = w - 0.213,
    t = head - 0.332;
  const x = loft ? 1.767 : shop ? w * 0.55 : w - 1.239;
  const d = loft ? 1.069 : 0.629;
  panel(0, a, 0, 0, head, wall);
  panel(b, w, 0, 0, head, wall);
  chamber(a, b, 0.154, t, 0, 3.811, oak, hall, limestone);
  portal(a, b, 0.174, t, x - d, x + d, 0.237, frame, num, loft ? 0.293 : 0.748);
  mould(a, b, -0.137, 0.214, t, head, frame);
  B(x - d - 0.113, -0.879, t - 0.064, x + d + 0.135, 0.071, t + 0.081, slate);
  letters(num, x, -0.906, t + 0.007, d * 0.61, 0.137, milk);
  for (const [l, r] of [
    [a + 0.167, x - d - 0.188],
    [x + d + 0.185, b - 0.133],
  ]) {
    if (r - l < 0.889) continue;
    if (loft) {
      const split=l+(r-l)*.62;
      B(split-.057,2.617,.157,split+.06,3.811,t,gunmetal);
      B(split+.061,3.141,.154,r,3.813,t,oak);
      panel(split+.139,r-.103,3.131,.78,2.571,blue);
      B(l,3.405,.158,split-.044,3.809,t,deep);
      for(const z of [1.304,1.923,2.536])mould(l+.093,split-.064,3.077,3.43,z,z+.051,cream);
      for(const z of [1.358,1.977])for(const p of [l+.284,l+.516,l+1.153])
        B(p,3.164,z,p+.186,3.391,z+.326,p<l+.5?rose:oak);
      B(x-.823,1.087,t-.111,x+.838,1.334,t,daylight);
      for (let p = l + 0.776; p < split - 0.42; p += 1.867) {
        desk(p, 1.349, 0.166, 1.447, 'archive');
        stool(p, 2.276, 0.153);
        B(p - 0.536, 1.318, t - 0.286, p + 0.534, 1.497, t - 0.224, daylight);
      }
      booth((split+r)*.5,1.727,.154,r-split-.121,blue,oak);
      florist(r - 0.329, 0.742, 0.158, 6, true);
    } else if (shop) {
      desk((r + l) / 2, 1.24, 0.15, r - l - 0.258, 'tailor');
      skinRack(l + 0.137, r - 0.137, 2.982, 2.081, [blue, iron, ruby, cream], 'coat');
    } else {
      booth((l + r) / 2, 1.278, 0.154, r - l - 0.044, blue, oak);
      florist(l + 0.442, 0.913, 0.163, 4);
      const u=l+(r-l)*.286;
      panel(l+.113,r-.093,.419,2.453,t,cream);
      B(u-.072,2.198,.155,u+.073,3.812,t,blue);
      B(l+.008,2.756,.157,u,3.81,t,oak);
      for(const h of [1.021,1.437,1.868])mould(l+.061,u-.077,2.424,2.775,h,h+.044,cream);
      B(u+.126,2.593,.156,r-.103,3.512,1.19,deep);
      B(u+.107,2.537,1.166,r-.08,3.553,1.236,cream);
      panel(u+.316,r-.221,3.789,1.341,2.46,oak);
      panel(u+.429,r-.342,3.774,1.465,2.339,blue);
      // 35 Bulwer: leave the recessed side door open to view. This
      // is the north return, without claiming the Queen tenancy.
      const q=(l+r)*.5+.143;
      for(const p of [q-.492,q+.514])B(p-.026,.628,.154,p+.027,1.051,.718,iron);
      B(q-.611,.557,.701,q+.659,1.107,.764,oak);
      B(q-.405,.683,.758,q-.108,.944,.832,rose);
      B(q-.362,.675,.83,q-.105,.938,.884,cream);
      pole(q+.322,.787,.762,1.013,.102,blue,9);
      pole(q+.322,.787,1.011,1.114,.057,cream,7);
      B(r-.411,.731,.154,r-.028,1.237,1.449,deep);
      for(const z of [.328,.883,1.441]){
        B(r-.442,.523,z,r-.002,.788,z+.037,oak);
        B(r-.326,.549,z+.036,r-.166,.726,z+.232,z===.883?blue:cream);
      }
      B(u+.389,2.889,1.231,u+.529,3.123,1.588,rose);
      pole(r-.449,2.826,1.233,1.781,.091,blue,7);
      pole(r-.735,1.731,2.19,t,.022,iron,5);
      rod(v(r-.735,1.731,1.969),v(r-.735,1.731,2.235),.213,cream,7,.085);
    }
  }
  const n = loft ? 3 : shop ? 4 : 2;
  for (let i = 0; i < n; i++)
    millWindow(
      (w * i) / n,
      (w * (i + 1)) / n,
      head,
      h - 0.248,
      wall,
      frame,
      loft ? 4 : 2,
      i,
      loft ? 'factory' : 'ocho',
      shop ? 0.142 : 0,
    );
  panel(0, w, 0, h - 0.249, h, wall);
  coping(0, w, h, frame, loft ? zinc : cream);
  scupper(w - 0.125, -0.179, h, tin);
  if (shop) {
    roofPanel(0, w, -10.103, 0, 0.134, cast);
    for (let j = 0; j < 5; j++) roofPanel(0, w, -9.927 + j * 1.941, -9.903 + j * 1.941, 0.139, slate);
  }
}
export function queenReturns(id, k, w, h, run) {
  if ((id === 140799 || id === 140798) && run) queenWest(w, h, run);
  else if (id === 140247 && k <= 1) cameronCorner(k, w, h);
  else if (id === 141433 && k === 16) bulwer('51', w, h);
  else if (id === 141429 && k === 3) bulwer('45', w, h);
  else if (id === 141425 && k === 5) bulwer('35', w, h);
  else return false;
  return true;
}
