import {shrubLine} from './border-leaves.js';
import {courtSash,courtRoom,courtEntrance} from './court-sashes.js';
import {sullivanOdd} from "./sullivan-odd.js";
import {grangeRoom,grangeWalk} from './grange-rooms.js';
import {sullivanFront} from './sullivan-front.js';
import { bed } from './landmark.js';
import { napanee } from './napanee.js';
// Atkinson Co-op and the older attached houses. K indices correspond to
// the 2025 surveyed sawtooth setbacks. Lowercase openings are living rooms,
// uppercase are entries. Positions inferred within the original walk-ups.
// The 1968 brown brick courts differ from the newer TCHC renderings.
import {
  B,
  letters,
  section,
  roofPanel,
  v,
  Y,
  Z,
  quad,
  panel,
  pole,
  rod,
  roundel,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
  bronze,
} from './kit.js';
import {
  paint,
  chalk,
  gunmetal,
  brass,
  black,
  milk,
  redOak,
  mould,
  sill,
  surround,
  chamber,
  rail,
  utility,
  scupper,
  curved,
} from './joinery.js';
const brick = paint(0x934930, 0.0215),
  buff = paint(0xac805b, 0.0215),
  walnut = paint(0x593f2c, 0.0218),
  merlot = paint(0x733f32, 0.0215),
  grey = paint(0x827970, 0.0214);
const rose = paint(0xa65a48, 0.0215),
  oat = paint(0xc9ad8c, 0.0215),
  russet = paint(0x8a5033, 0.0215),
  brown = paint(0x84563f, 0.0215),
  moss = paint(0x41603a, -0.71);
const plum = paint(0x7a3739),
  spruce = paint(0x26503f),
  mustard = paint(0xc79a40),
  teal = paint(0x386769),
  navy = paint(0x293b51),
  cadet = paint(0x566274);
const styles = {
  // Wall / entrance paint / flashing / floors / type / selective entrance bays.
  140789: [buff, spruce, chalk, 2, 'bay', { 0: 'tctccp', 1: 'Lcpc', 2: 'pLccRp', 3: 'cccp' }],
  140790: [rose, navy, milk, 3, 'gable', { 0: 'pcptcp', 1: 'ccp', 2: 'pLRp', 3: 'pcLc' }],
  140707: [brick, navy, cream, 2, 'canopy', { 4: 'L', 8: 'R', 12: 'L', 16: 'R', 17: 'cpL', 18: 'cpLRcpcR' }],
  140709: [brown, mustard, cast, 3, 'flat', { 0: 'pLcRcpLR', 1: 'pcc' }],
  140759: [buff, plum, chalk, 3, 'flat', { 0: 'Lpc', 4: 'pcR', 5: 'cLpRccRLpcLpRpLccRpLc' }],
  140755: [brown, spruce, tin, 3, 'canopy', { 1: 'cLRpccRpLc', 2: 'p' }],
  140116: [rose, navy, milk, 2, 'gable', { 16: 'LpcRRcLpRc', 22: 'L', 25: 'pRc' }],
  140705: [
    brick,
    spruce,
    cream,
    2,
    'canopy',
    { 9: 'Lc', 11: 'pLcRcL', 13: 'cR', 20: 'rL', 42: 'L', 46: 'R', 50: 'L', 54: 'R', 58: 'L', 62: 'R', 66: 'L' },
  ],
  140706: [brown, plum, bronze, 3, 'flat', { 15: 'LcRcLc' }],
  140710: [russet, navy, tin, 2, 'flat', { 13: 'L', 17: 'R', 24: 'LcRc', 26: 'pLcRcL', 30: 'R' }],
  140711: [brown, teal, cast, 3, 'flat', { 3: 'L', 7: 'R', 11: 'L', 15: 'R' }],
  140712: [rose, teal, cream, 2, 'canopy', { 5: 'L', 9: 'R' }],
  140297: [merlot, spruce, tin, 2, 'flat', { 0: 'R', 6: 'L', 10: 'R' }],
  140146: [buff, cadet, cream, 3, 'canopy', { 8: 'L', 12: 'R', 16: 'L', 20: 'R', 24: 'L', 28: 'R', 32: 'Lc' }],
  140296: [brick, plum, tin, 2, 'flat', { 5: 'R', 9: 'L', 13: 'R' }],
  140763: [
    brown,
    mustard,
    cast,
    3,
    'gallery',
    { 0: 'LcpcRpRcLcpcRpRcLcpcRpRc', 1: 'pRcp', 3: 'cLpRccpLcpcRpLcpRcLcpc', 4: 'cRpc' },
  ],
  140762: [
    russet,
    teal,
    chalk,
    3,
    'gallery',
    { 0: 'Rcpc', 1: 'RpLcpcRpLcpcRpLcpcRpLcpc', 2: 'pcLc', 3: 'cLpRpccLRpLcpcRpLcpRcLc' },
  ],
  140162: [rose, spruce, cast, 2, 'flat', { 0: 'pLcRLppRcLpR', 1: 'pRcp', 2: 'pcRLccRLccRL', 3: 'Lccp' }],
  140876: [rose, plum, milk, 3, 'gable', { 4: 'LcRpLc', 6: 'pRcLcpR', 8: 'LcRcLcRc', 12: 'Lp', 14: 'R', 16: 'pLc' }],
  141097: [buff, navy, chalk, 2, 'bay', { 0: 'pRcp', 2: 'ccpR', 3: 'cLp' }],
  140890: [brick, cadet, chalk, 3, 'bay', { 9: 'RcLppLRc', 12: 'L', 20: 'pR', 28: 'L' }],
  141418: [oat, teal, grey, 3, 'flat', { 0: 'Lcp', 4: 'RpL', 8: 'pLLc', 9: 'pRcpcRc' }],
  140888: [rose, navy, cream, 3, 'bay', { 0: 'L', 4: 'R', 8: 'L', 12: 'R', 24: 'L' }],
  141032: [brown, spruce, milk, 3, 'gable', { 3: 'RcLcRpL' }],
  141079: [brick, plum, cream, 3, 'bay', { 0: 'LcRcLc', 2: 'RcLpRc' }],
  141447: [
    rose,
    spruce,
    chalk,
    3,
    'gable',
    { 3: 'Lp', 13: 'pR', 23: 'L', 25: 'pL', 27: 'Rc', 37: 'cRLcL', 39: 'cLRc', 41: 'Rpc', 43: 'Lp', 45: 'pcRLc' },
  ],
  141047: [oat, teal, tin, 3, 'gable', { 1: 'LcRpRc', 3: 'RcLcRp' }],
  141451: [russet, navy, tin, 2, 'flat', { 5: 'Lp', 9: 'pR', 20: 'L', 26: 'R', 28: 'L' }],
  140952: [brick, teal, cream, 3, 'bay', { 0: 'RpLcRc', 9: 'Lc', 13: 'cR' }],
  140871: [
    buff,
    navy,
    milk,
    3,
    'gable',
    {
      6: 'pL',
      8: 'cRpLpc',
      10: 'RpcLcc',
      12: 'pLcRcpLc',
      14: 'pcRLc',
      16: 'cLpcRcLp',
      4: 'cR',
      18: 'LcR',
      24: 'Lp',
      28: 'RcL',
      34: 'LcR',
      40: 'Lp',
      42: 'R',
      46: 'RcL',
      50: 'LcR',
    },
  ],
  140872: [
    rose,
    spruce,
    milk,
    3,
    'bay',
    {
      9: 'L',
      11: 'R',
      15: 'Lc',
      19: 'LcR',
      21: 'RpL',
      25: 'R',
      29: 'L',
      34: 'R',
      36: 'cL',
      41: 'R',
      45: 'L',
      51: 'L',
      53: 'R',
    },
  ],
  141026: [brick, spruce, milk, 3, 'gable', { 1: 'pLRc', 4: 'LcRc', 7: 'RcL' }],
};
const rooms = [0x786a60, 0x705d54, 0x66706b, 0x584f47].map((c, i) => paint(c, 0.3791 + i * 0.000113));
function vestibule(l, r, h, coat, door, cap, style, sign, corner) {
  const x = (l + r) / 2,
    y = style === 'gallery' ? 0.628 : 0.348;
  const s = style === 'gable' ? 0.598 : style === 'bay' ? 0.481 : 0.262;
  const t = Math.min(h - 0.157, s + 2.184);
  const radius = Math.min(0.587, (r - l) * 0.403),
    a = x - radius,
    b = x + radius;
  panel(l, r, 0, 0, s, coat);
  panel(l, a, 0, s, h, coat);
  panel(b, r, 0, s, h, coat);
  panel(a, b, 0, t, h, coat);
  chamber(a, b, s, t, 0, 1.683, oak, rooms[corner % 4], grey, cast);
  mould(a, b, y, y + 0.056, s, s + 0.884, door);
  const div = x + sign * 0.153;
  panel(a, b, y + 0.032, s + 0.873, t, windowGlass);
  for (let u of [a + 0.049, b - 0.053]) mould(u - 0.053, u + 0.052, y - 0.046, y + 0.078, s + 0.871, t, door);
  mould(div - 0.032, div + 0.033, y - 0.029, y + 0.067, s + 0.818, t, door);
  mould(a, b, y - 0.051, y + 0.069, t - 0.098, t, door);
  for (let j = 0; j < 4; j++)
    mould(a + 0.077, b - 0.07, y - 0.021, y + 0.017, s + 0.079 + j * 0.164, s + 0.106 + j * 0.164, door);
  const lock = x + sign * (radius - 0.132);
  B(lock - 0.035, y - 0.036, s + 0.783, lock + 0.039, y + 0.027, s + 1.119, bronze);
  rod(v(lock, y - 0.021, s + 0.919), v(lock, y - 0.108, s + 0.919), 0.044, brass, 6);
  B(a + 0.109, 0.894, s + 0.011, b - 0.167, 1.46, s + 0.19, redOak);
  mould(a - 0.028, b + 0.028, -0.229, y + 0.109, s - 0.068, s + 0.012, cast);
  const steps = s > 0.4 ? 3 : 1;
  for (let j = 0; j < steps; j++) {
    const top = s - ((s - 0.146) * j) / steps;
    B(a - 0.144, -0.714 - 0.241 * j, 0.11, b + 0.141, -0.091, top, grey);
    B(a - 0.159, -0.748 - 0.241 * j, top - 0.034, b + 0.152, -0.706 - 0.241 * j, top + 0.011, cream);
  }
  if (steps > 1) {
    const u = sign > 0 ? a - 0.127 : b + 0.126;
    rod(v(u, -1.271, 0.938), v(u, -0.229, s + 0.93), 0.033, iron, 5);
    for (let i = 0; i < 5; i++) {
      const y = -1.221 + i * 0.242;
      pole(u, y, 0.192, 0.951 + ((s - 0.136) * i) / 4, 0.021, iron, 4);
    }
  }
  const box = sign > 0 ? b + 0.122 : a - 0.128;
  if (r - l > 1.659) {
    B(box - 0.098, -0.132, 1.081, box + 0.094, 0.021, 1.324, gunmetal);
    B(box - 0.111, -0.167, 1.274, box + 0.111, 0.019, 1.331, zinc);
    panel(box - 0.063, box + 0.056, -0.14, 1.142, 1.167, cream);
    B(box - 0.091, -0.119, 1.906, box + 0.088, 0.036, 2.135, black);
    panel(box - 0.066, box + 0.069, -0.126, 1.934, 2.091, daylight);
  }
  if (style === 'flat') {
    mould(a - 0.154, b + 0.148, -0.509, 0.054, t + 0.033, t + 0.142, cap);
    mould(a - 0.159, b + 0.152, -0.573, 0.067, t + 0.121, t + 0.16, iron);
  } else {
    const outer = style === 'gallery' ? 1.073 : style === 'canopy' ? 0.841 : 1.251;
    const z = t + 0.021;
    B(l + 0.034, -outer, z, r - 0.048, 0.021, z + 0.099, cast);
    B(l + 0.014, -outer - 0.032, z + 0.097, r - 0.014, 0.055, z + 0.178, cap);
    if (style !== 'gallery')
      for (const u of [l + 0.093, r - 0.087]) {
        B(u - 0.047, -outer + 0.033, 0.143, u + 0.045, -outer + 0.117, z, cap);
        rod(v(u, -outer + 0.071, z - 0.502), v(u, -outer + 0.432, z), 0.059, cap, 4);
      }
  }
  if (r - l > 2.079 && corner % 3 === 0) {
    const x = sign > 0 ? l + 0.202 : r - 0.213;
    rod(v(x, -0.459, 0.142), v(x, -0.459, 0.642), 0.152, redOak, 7, 0.209);
    for (let u of [-0.13, 0.03, 0.14])
      rod(v(x, -0.462, 0.619), v(x + u, -0.426, 0.848 + 0.261 * (u + 0.2)), 0.172, moss, 6, 0.041);
  }
}
function homeWindow(l, r, b, t, coat, cap, type, j, i, style, id, k) {
  const w = r - l,
    h = t - b,
    x = (l + r) / 2,
    loft = style === 'gallery';
  const sash=courtSash(id,k,i-k,j);
  const inset = type === 'p' ? 0.124 : type === 'c' ? 0.176 : loft ? 0.265 : 0.231;
  const a = l + w * inset,
    c = r - w * inset,
    s = b + h * (sash?sash.sill:j ? 0.246 : type === 'p' ? 0.173 : 0.281),
    z = t - h * 0.152;
  const frame = style === 'gable' || style === 'bay' ? milk : gunmetal;
  const arch = (style === 'gable' || style === 'bay') && j === 1;
  const panes = type === 'p' ? 3 : w > 2.21 ? 2 : 1;
  panel(l, r, 0, b, s, coat);
  panel(l, a, 0, s, t, coat);
  panel(c, r, 0, s, t, coat);
  panel(a, c, 0, z, t, coat);
  chamber(a, c, s, z, 0, 1.672, oak, rooms[(i + j) % 4], cast, slate);
  panel(a, c, 0.218, s, z, windowGlass);
  surround(a + 0.026, c - 0.028, s + 0.021, z - 0.023, 0.135, 0.239, frame, 0.037);
  if(sash){
    for(const frac of sash.bars){
      const u=a+(c-a)*frac;
      mould(u-.026,u+.027,.111,.228,s,z,frame);
    }
    if(sash.rail){
      const q=s+(z-s)*sash.rail;
      mould(sash.code==='s'?a+(c-a)*.67:a,c,.097,.227,q,q+.049,frame);
    }
  }else for (let n = 1; n < panes; n++) {
    const u = a + ((c - a) * n) / panes;
    mould(u - 0.029, u + 0.029, 0.153, 0.238, s, z, frame);
  }
  if (!sash && (panes === 1 || type !== 'p')) mould(a, c, 0.123, 0.224, s + (z - s) * 0.56, s + (z - s) * 0.56 + 0.043, frame);
  sill(a, c, s, cast, sash?.depth??0.093);
  if (arch) curved(a - 0.059, c + 0.081, z - 0.082, 0.11, -0.103, 0.036, 0.128, coat, chalk, 7);
  else mould(a - 0.046, c + 0.045, -0.061, 0.022, z, z + 0.079, cap);
  if(id===140706&&k===15){
    const n=i-k,q=c-a;
    // Inferred three separate households in the enclosed Napanee court.
    if(n<2){
      panel(a+.01,a+q*.226,.42,s,z,teal);
      B(a+.03,.83,s,c-.047,1.37,s+.286,navy);
      B(a+.04,1.331,s+.249,c-.05,1.515,s+.656,spruce);
      B(x-.21,1.089,s+.28,x+.055,1.331,s+.499,cream);
      if(j===1)roundel(x,1.658,s+.953,.229,brass,11);
    }else if(n<4){
      panel(a+.021,c-.022,.426,z-(j===1?.612:.243),z,cream);
      B(a+.03,1.232,s,x,1.602,z-.132,oak);
      for(let h=s+.11;h<z-.399;h+=.393){
        B(a+.063,1.223,h,x-.042,1.231,h+.289,slate);
        B(a+.061,1.151,h-.014,x-.031,1.233,h+.029,tin);
      }
    }else{
      for(const p of [a+.013,c-q*.161])panel(p,p+q*.141,.474,s+.06,z,oat);
      B(a+.06,.753,s,c-.073,1.344,s+.403,walnut);
      B(a+.033,.719,s+.401,c-.042,1.386,s+.45,oak);
      if(!j){
        pole(x,1.112,s+.449,s+.967,.032,brass,6);
        rod(v(x,1.112,s+.846),v(x,1.112,s+1.076),.19,daylight,9,.104);
        panel(a+.213,c-.19,1.66,s+.646,z-.243,teal);
      }else panel(a+.236,c-.183,1.648,s+.581,z-.237,j===1?plum:cast);
    }
    return;
  }
  if(id===141097&&k===3&&j){
    if(i===k+1){
      B(a+.021,.61,s,c-.024,1.417,s+.436,merlot);
      panel(a+.033,c-.041,.442,z-.438,z,cream);
    }else{
      panel(a+.027,a+(c-a)*.24,.511,s+.03,z,i===k?oat:navy);
      panel(x-.291,x+.292,1.651,s+.377,z-.208,teal);
      roundel(x+.04,1.647,s+.883,.157,mustard,11);
    }
    return;
  }
  if (id === 141447 && k >= 37) {
    grangeRoom(k,i-k,j,a,c,s,z);
  } else if(sash){
    courtRoom(id,k,i-k,j,a,c,s,z,sash.code);
  } else if (id === 140759 && k === 4 && !j) {
    // Paul Lane west end: the wide picture window and sash look into
    // two different rooms. Furniture behind these windows is inferred.
    if (i === 4) {
      B(a + 0.17, 0.848, s, c - 0.34, 1.426, s + 0.268, walnut);
      B(a + 0.143, 0.818, s + 0.258, c - 0.302, 1.442, s + 0.298, oak);
      for (const u of [a + 0.263, a + 0.799, x + 0.051]) {
        panel(u, u + 0.44, 0.843, s + 0.023, s + 0.239, redOak);
        B(u + 0.192, 0.802, s + 0.163, u + 0.246, 0.845, s + 0.189, brass);
      }
      const p = x - 0.42;
      B(p - 0.267, 0.907, s + 0.3, p + 0.276, 1.343, s + 0.371, black);
      pole(p - 0.04, 1.113, s + 0.369, s + 0.391, 0.186, slate, 14);
      pole(p - 0.04, 1.113, s + 0.39, s + 0.396, 0.057, mustard, 12);
      rod(v(p + 0.237, 1.277, s + 0.412), v(p + 0.083, 1.032, s + 0.413), 0.009, tin, 5);
      for (const [n, m] of [navy, cream, plum, spruce, oak, mustard].entries()) {
        const u = x + 0.029 + n * 0.043;
        B(u, 0.927, s + 0.302, u + 0.039, 1.264, s + 0.624 - (n % 3) * 0.024, m);
      }
      B(x + 0.347, 0.924, s + 0.298, x + 0.604, 1.249, s + 0.765, walnut);
      for (const h of [0.434, 0.643]) roundel(x + 0.475, 0.916, s + h, h < 0.5 ? 0.099 : 0.061, black, 12);
      rod(v(c - 0.293, 0.655, s), v(c - 0.293, 0.655, s + 0.244), 0.114, redOak, 9, 0.161);
      for (const d of [-0.199, -0.085, 0.011, 0.234])
        rod(
          v(c - 0.294, 0.655, s + 0.238),
          v(c - 0.296 + d, 0.677 + d * 0.54, s + 0.555 - 1.3 * d * d),
          0.082,
          moss,
          6,
          0.003,
        );
    } else {
      B(a + 0.105, 0.913, s, c - 0.171, 1.547, s + 0.419, spruce);
      for (const [u, m] of [
        [x - 0.452, cream],
        [x + 0.171, mustard],
      ])
        B(u, 0.813, s + 0.052, u + 0.348, 1.064, s + 0.35, m);
      mould(x - 0.513, x + 0.513, 1.582, 1.658, s + 0.641, s + 1.368, walnut);
      panel(x - 0.466, x + 0.467, 1.575, s + 0.69, s + 1.314, cream);
      roundel(x + 0.174, 1.567, s + 1.097, 0.14, plum, 11);
      panel(x - 0.373, x + 0.344, 1.557, s + 0.799, s + 0.948, teal);
      for (let n = 0; n < 7; n++)
        panel(a + 0.024 + n * 0.068, a + 0.107 + n * 0.068, 0.437 + (n % 2) * 0.073, s, z, n % 2 ? oat : cream);
    }
  } else if (id===141097&&k===3&&!j) {
    panel(a+.025,c-.026,.471,z-(z-s)*.112,z,navy);
    panel(a+.021,c-.018,1.654,s+.348,z-.05,i===k?mustard:teal);
    if(i===k){
      B(a+.081,1.448,s+.991,c-.104,1.666,s+1.049,walnut);
      B(x-.219,1.478,s+1.047,x+.011,1.632,s+1.282,navy);
    }else{
      const p=c-.407;
      pole(p,1.025,s+.39,s+.99,.024,bronze,6);
      rod(v(p,1.025,s+.903),v(p,1.025,s+1.166),.226,daylight,9,.117);
      for(let n=0;n<3;n++)panel(a+.136+n*.113,a+.201+n*.113,1.651,s+.65,z-.374,cream);
    }
    B(a+.046,.908,s,c-.055,1.473,s+.343,walnut);
    B(a+.029,.851,s+.341,c-.024,1.512,s+.393,oak);
    if(i===k){
      B(x-.099,1.273,s+.391,x+.091,1.398,s+.823,tin);
      B(x-.314,1.186,s+.607,x+.33,1.318,s+.997,black);
      panel(x-.28,x+.294,1.18,s+.648,s+.952,slate);
    }else{
      for(const [n,m] of [mustard,navy,plum,spruce,cream].entries()){
        const u=a+.088+n*.071;
        B(u,.914,s+.391,u+.065,1.236,s+.707-(n%3)*.051,m);
      }
    }
  } else if ((i + j) % 3 === 0) {
    panel(a + 0.015, c - 0.016, 0.533, z - (z - s) * 0.583, z, cast);
    for (let n = 0; n < 6; n++) panel(a + 0.019, c - 0.026, 0.519, z - 0.109 - n * 0.128, z - 0.102 - n * 0.128, cream);
  } else {
    for (let n = 0; n < 4; n++) {
      const u = i % 2 ? a + 0.018 + n * 0.074 : c - 0.101 - n * 0.074;
      panel(u, u + 0.077, 0.517 + (n % 2) * 0.084, s, z, cream);
    }
    B(x - 0.336, 0.956, s, x + 0.337, 1.533, s + 0.254, walnut);
    if (!j) {
      pole(x, 1.109, s + 0.257, s + 0.57, 0.026, bronze, 5);
      rod(v(x, 1.109, s + 0.551), v(x, 1.109, s + 0.756), 0.176, cream, 7, 0.091);
    }
  }
  if (!j && style === 'bay' && type !== 'L' && type !== 'R') {
    // Angled ground-level projecting return, under a zinc bonnet.
    for (let sign of [-1, 1]) {
      const u = x + (c - x) * sign,
        v0 = x + (c - x) * 0.74 * sign;
      rod(v(u, -0.112, s), v(v0, -0.471, s), 0.069, cap, 4);
      rod(v(v0, -0.471, s), v(v0, -0.471, z), 0.044, cap, 4);
      rod(v(u, -0.112, z), v(v0, -0.471, z), 0.078, cap, 4);
      const p = v(u, -0.1, s),
        q = v(v0, -0.47, s);
      quad(p, q, q.add(Z.scale(z - s)), p.add(Z.scale(z - s)), windowGlass);
    }
    const d = (c - x) * 0.744;
    mould(x - d, x + d, -0.494, -0.416, s - 0.093, s + 0.019, cast);
    panel(x - d, x + d, -0.459, s, z, windowGlass);
    B(x - d - 0.091, -0.539, z, x + d + 0.094, 0.038, z + 0.118, cap);
    B(x - d - 0.056, -0.482, 0.124, x + d + 0.063, 0.063, s - 0.047, coat);
  }
}

// Grange house fronts face a staggered line. The Sullivan brick terrace
// has a longer swept eave. Front gardens follow the door and window axes
// rather than striding at fixed intervals across party walls.
const setbacks = {
  141447: { 37: 4.24, 39: 6.799, 41: 8.261, 43: 7.163, 45: 8.306 },
  140871: { 6: 7.744, 8: 7.344, 10: 7.201, 12: 6.46, 14: 7.696, 16: 6.97 },
};
const lawn = paint(0x72854b, 0.0217),
  bark = paint(0x654333, 0.0217),
  flags = paint(0xb4aba0, 0.0214);
function courtPlot(l, r, d, c, id, k, i) {
  const x = (l + r) / 2,
    grange = id === 141447,
    south = id === 140871;
  B(l, -d, 0.001, r, 0.014, 0.132, grange ? lawn : south ? bark : grey);
  if (c === 'R' || c === 'L') {
    if (grange && k >= 37) grangeWalk(l,r,d,k,i);
    const wide = c === 'L' ? 0.723 : 0.68;
    const count = Math.ceil(d / (grange ? 1.14 : 1.46));
    B(x - wide, -d, 0.113, x + wide, -0.03, 0.14, grey);
    for (let j = 0; j < count; j++) {
      const a = -d + (j * d) / count;
      roofPanel(x - wide + 0.013, x + wide - 0.014, a + 0.018, a + d / count - 0.012, 0.144, grange ? cast : flags);
    }
    if (grange || k === 14) {
      const p = c === 'L' ? x - wide + 0.064 : x + wide - 0.064;
      for (let j = 0; j < count * 2; j++)
        roofPanel(
          p - 0.061,
          p + 0.062,
          -d + (j * d) / (2 * count) + 0.011,
          -d + ((j + 1) * d) / (2 * count) - 0.018,
          0.148,
          brick,
        );
    }
    return;
  }
  const back = k === 12 || k === 39 || k === 45 || (!south && i < 4);
  if (!grange) roofPanel(l + 0.072, r - 0.066, -d + 0.097, -0.438, 0.135, south ? lawn : i === 4 ? flags : lawn);
  if ((grange && k === 41) || (south && k === 8) || (south && k === 12 && i === 0)) {
    const a = grange ? -0.856 : -1.525;
    bed(l + 0.214, a, 0.139, r - l - 0.482, 0.682);
  } else if (i === 0 || (k === 14 && i === 6) || (k === 10 && i === 1) || (k === 37 && i === 3)) {
    const y = back ? -1.12 : -d + 1.119;
    roofPanel(l + 0.063, r - 0.063, y - 0.493, y + 0.531, 0.139, bark);
    for (const [u, h] of [
      [-0.596, 0.361],
      [-0.297, 0.502],
      [0.093, 0.674],
      [0.271, 0.525],
      [0.627, 0.367],
    ]) {
      rod(v(x + u, y, 0.137), v(x + u * 1.14, y - 0.064, h), 0.201, moss, 7, 0.119);
      rod(v(x + u, y, 0.136), v(x + u * 0.96, y + 0.186, h * 0.889), 0.157, lawn, 6, 0.084);
    }
  } else if (grange || k === 12) {
    const a = back ? -0.889 : -d + 0.125;
    B(l + 0.154, a, 0.123, r - 0.167, a + 0.595, 0.197, grange ? rose : grey);
    roofPanel(l + 0.201, r - 0.212, a + 0.076, a + 0.546, 0.202, bark);
    for (const [u, h] of [
      [-0.457, 0.569],
      [-0.113, 0.403],
      [0.363, 0.612],
      [0.684, 0.392],
    ]) {
      rod(v(x + u, a + 0.327, 0.203), v(x + u + 0.104, a + 0.238, h), 0.076, moss, 5, 0.017);
      rod(
        v(x + u + 0.108, a + 0.246, h - 0.059),
        v(x + u + 0.102, a + 0.226, h + 0.097),
        0.043,
        grange ? milk : mustard,
        5,
        0.065,
      );
    }
  } else {
    for (const j of [0, 1, 2]) roofPanel(x - 0.296, x + 0.293, -0.973 - j * 0.732, -0.328 - j * 0.732, 0.142, cast);
  }
}
function terraceRoof(id, k, w, h, coat, cap) {
  if (id === 140871) {
    const top = h + (k === 12 ? 0.974 : k === 16 ? 0.543 : 0.787);
    const left = v(0, -0.219, h - 0.183),
      right = v(w, -0.219, h - 0.183),
      far = v(w, 1.084, top),
      near = v(0, 1.084, top);
    quad(left, right, far, near, k === 14 || k === 8 ? gunmetal : slate);
    quad(left, near, v(0, 1.084, h - 0.183), left, coat);
    quad(right, v(w, 1.084, h - 0.183), far, right, coat);
    quad(near, far, v(w, 1.149, h), v(0, 1.149, h), coat);
    mould(0, w, -0.288, 0.095, h - 0.295, h - 0.174, k === 12 ? cream : bronze);
    for (let x = 0.117; x < w - 0.019; x += 0.824) rod(v(x, -0.227, h - 0.16), v(x, 1.09, top + 0.012), 0.014, zinc, 4);
    if (k === 12 || k === 8 || k === 16)
      for (const x of k === 12 ? [1.41, 10.198, 17.93] : k === 8 ? [4.676] : [4.619, 13.615]) {
        mould(x - 0.717, x + 0.717, -0.053, 1.362, h - 0.038, h + 0.904, coat);
        mould(x - 0.792, x + 0.792, -0.176, 1.387, h + 0.898, h + 1.019, tin);
        mould(x - 0.488, x + 0.49, -0.119, 0.078, h + 0.071, h + 0.742, cream);
        for (const d of [-1, 1])
          panel(x + d * 0.211 - 0.181, x + d * 0.211 + 0.181, -0.125, h + 0.124, h + 0.695, slate);
      }
  } else if (id === 141447) {
    const top = h + (k === 39 || k === 41 ? 0.327 : 0.049);
    mould(0, w, -0.158, 0.067, h - 0.419, top, coat);
    mould(0, w, -0.241, 0.127, top - 0.035, top + 0.093, cap);
    for (let p = 0.097; p < w - 0.038; p += 0.335)
      mould(p - 0.043, p + 0.042, -0.195, -0.071, h - 0.269, h - 0.151, cream);
    if (k === 39 || k === 43 || k === 45) {
      const x = k === 45 ? w - 1.002 : 0.787;
      B(x - 0.187, 1.384, h - 0.057, x + 0.193, 1.94, h + 0.944, brick);
      mould(x - 0.226, x + 0.229, 1.34, 1.984, h + 0.942, h + 1.08, cast);
      for (const y of [1.537, 1.803]) pole(x, y, h + 1.059, h + 1.413, 0.107, redOak, 7);
    }
  }
}
export function courtHouse(id, k, w, h, exposure) {
  if(id===141451 && k===14){sullivanFront(w,h);return true;}
  if(sullivanOdd(id,k,w,h,setbacks[id]?.[k]))return true;
  if (napanee(id, k, w, h)) return true;
  const rec = styles[id];
  if (!rec) return false;
  const [coat, door, cap, levels, style, openings] = rec;
  const layout = openings[k];
  if (!layout) return false;
  const d = setbacks[id]?.[k];
  if (d) terraceRoof(id, k, w, h, coat, cap);
  const weights = Array.from(layout, (c) => (c === 'p' ? 3.124 : c === 'c' ? 2.896 : 1.973));
  const step = w / weights.reduce((a, b) => a + b, 0),
    dz = (h - 0.231) / levels;
  let l = 0;
  for (let i = 0; i < weights.length; i++) {
    const r = l + step * weights[i],
      c = layout[i],
      occluded = exposure(((l + r) * 0.5) / w);
    if (d) courtPlot(l, r, d, c, id, k, i);
    const sash =
      d && (id === 140871 || id === 141447)
        ? id === 141447
          ? k === 43 || (k === 39 && i === 0)
            ? 'bay'
            : 'gable'
          : k === 12 || k === 16
            ? 'flat'
            : k === 8
              ? 'canopy'
              : 'bay'
        : style;
    for (let j = 0; j < levels; j++) {
      const b = j * dz,
        t = b + dz;
      if (occluded > t - 0.181) panel(l, r, 0, b, t, coat);
      else if (!j && /[LR]/.test(c)) {
        const fix = doorRepairs[id + '/' + k]?.[i];
        const entry = (l,r) => {
          vestibule(l, r, t, coat, fix?.[0] || door, fix?.[1] || cap, style, c === 'L' ? -1 : 1, i + k);
          if (fix) repair(l, r, t, style, fix);
          courtEntrance(id,k,i,l,r,t);
        };
        if (id === 141026 && k === 4) {
          // Ln E Spadina N Phoebe, TCL 30074717. The 2025 ortho shows a
          // straight east eave. Recess only the two inferred porches so
          // their 1.27 m handrails and columns stay inside the wall line.
          // The existing courtyard pour continues below both recesses.
          const d = 1.33, a = l + .082, b = r - .082;
          panel(l,a,0,0,t,coat);
          panel(b,r,0,0,t,coat);
          quad(v(a,0), v(a,d), v(a,d,t), v(a,0,t), coat);
          quad(v(b,d), v(b,0), v(b,0,t), v(b,d,t), coat);
          roofPanel(a,b,d,0,t,cream);
          section(v(0,d), v(1,d), () => entry(a,b));
        } else entry(l,r);
        if(id===140162 && k===0){
          // Shallow panels between the public pavement and the single
          // riser. Keep the street side of the existing curb clear.
          const x=(l+r)/2;
          B(x-.745,-1.758,.104,x+.744,-.66,.152,cast);
          for(const dy of [-1.731,-1.23])
            roofPanel(x-.717,x+.718,dy,dy+.478,.156,i===1||i===7?grey:flags);
          roofPanel(x-.422,x+.42,-1.207,-.75,.162,i===3||i===9?slate:bark);
        }else if(id===140706 && k===15){
          // The three stoops open towards the internal court. Connect
          // them across the lawn within the narrow 140705 return.
          const x=(l+r)/2;
          B(x-.625,-3.245,.087,x+.625,-.667,.144,grey);
          for(let n=0;n<3;n++){
            const y=-3.22+n*.83;
            roofPanel(x-.595,x+.597,y,y+.794,.148,flags);
          }
          if(i===0){
            B(.04,-4.508,.082,w-.044,-3.246,.144,grey);
            for(let j=0;j<10;j++)roofPanel(.062+j*w/10,w*(j+1)/10-.061,-4.478,-3.281,.148,flags);
          }
        }
      } else {
        homeWindow(l, r, b, t, coat, cap, c, j, i + k, sash, id, k);
        if(id===141079&&k===2&&!j){
          const a=l+.25,c=r-.274;
          if(i===3){
            for(let u=a;u<c-.21;u+=.427)roofPanel(u,Math.min(u+.393,c),-.752,-.116,.154,grey);
          }else{
            B(a,-.74,.11,c,-.07,.26,cast);
            roofPanel(a+.056,c-.061,-.692,-.11,.264,brown);
            const mid=(a+c)/2;
            shrubLine(a+.073,mid-.036,-.414,.264,i===1?.421:.266,i===1);
            shrubLine(mid+.075,c-.064,-.34,.264,i===1?.196:.493,i!==1);
          }
        }
        if(id===140162&&k===0&&!j){
          const x=(l+r)*.5;
          // Narrow beds sit against the wall within the existing stoop
          // projection. Do not follow the doors out onto the public path.
          if(i===0||i===6||i===8){
            const a=i===6?x-.172:l+.393, c=i===0?x+.467:r-.294;
            B(a,-.583,.116,c,-.092,.258,i===0?grey:walnut);
            roofPanel(a+.042,c-.046,-.531,-.122,.261,brown);
            const cut=a+(c-a)*(i===0?.64:.356);
            shrubLine(a+.054,cut-.055,-.369,.261,i===8?.41:.277);
            shrubLine(cut+.03,c-.054,-.317,.261,i===0?.533:i===6?.319:.211,i===0);
          }else if(i===2||i===10){
            B(l+.198,-.174,.169,l+.335,.027,1.265,cast);
            mould(l+.162,l+.4,-.219,-.038,.696,1.084,gunmetal);
            panel(l+.18,l+.382,-.223,.743,1.021,tin);
            roundel(l+.279,-.225,.938,.047,iron,8);
          }
        }
      }
    }
    if ((id === 140789 || id === 140790) && k === 2 && /[LR]/.test(c)) {
      const x = (l + r) / 2,
        n = id === 140789 ? (c === 'L' ? '14' : '16') : c === 'L' ? '18' : '20';
      mould(x - 0.223, x + 0.223, -0.077, 0.029, 2.819, 3.032, door);
      letters(n, x, -0.086, 2.921, 0.344, 0.152, milk);
      roofPanel(x - 0.725, x + 0.725, -9.2, -0.287, 0.142, cast);
      for (const sign of [-1, 1]) {
        const q = x + sign * 0.907;
        B(q - 0.099, -5.731, 0.123, q + 0.099, -1.361, 0.428, coat);
        B(q - 0.134, -5.733, 0.416, q + 0.128, -1.309, 0.484, cap);
      }
    }
    const apex = d
      ? id === 141447 && ((k === 37 && i === 0) || (k === 41 && i === 1) || (k === 45 && i === 2))
      : i % 2 === 0;
    if (id!==141047 && style === 'gable' && apex && (id !== 140790 || k === 2)) {
      const right = Math.min(w, r + (weights[i + 1] || 0) * step),
        mid = (l + right) / 2;
      const u = v(l, -0.186, h - 0.114),
        p = v(mid, -0.197, h + 1.423),
        q = v(right, -0.186, h - 0.114),
        run = Y.scale(4.715);
      quad(u, q, p, p, coat);
      quad(u, p, p.add(run), u.add(run), slate);
      quad(p, q, q.add(run), p.add(run), slate);
      for (let t of [u, q]) rod(t, p, 0.091, cap, 4);
      roundel(mid, -0.217, h + 0.409, 0.231, cream, 11);
      roundel(mid, -0.224, h + 0.41, 0.175, gunmetal, 10);
      B(mid + 1.123, 2.534, h - 0.032, mid + 1.544, 3.002, h + 1.768, coat);
      B(mid + 1.084, 2.469, h + 1.714, mid + 1.586, 3.043, h + 1.839, cast);
    }
    if (style === 'gallery' && i % 3 === 1) {
      const a = Math.max(0, l - 0.832),
        b = Math.min(w, r + 0.82);
      for (let j = 1; j < levels; j++) {
        const z = j * dz;
        B(a, -0.738, z - 0.102, b, 0.112, z + 0.061, grey);
        rail(a, b, -0.698, z, 0.812, cap, 0.176);
      }
    }
    // 69 Grange: the north apron is predominantly paved in the
    // orthophoto. Keep the walk continuous across the three stoops.
    if(id===141047&&k===3){
      const x=(l+r)*.5;
      B(l+.001,-4.971,.087,r-.001,-.038,.141,grey);
      for(const y of [-4.945,-3.831,-2.65,-1.496]){
        const end=y===-4.945?-3.849:y===-3.831?-2.668:y===-2.65?-1.515:-.072;
        roofPanel(l+.012,r-.015,y,end,.144,i===0||i===3?cast:flags);
      }
      if(i===1||i===5){
        B(l+.133,-.67,.138,r-.181,-.077,.214,cast);
        roofPanel(l+.19,r-.236,-.615,-.108,.217,brown);
        shrubLine(l+.307,r-.336,-.398,.218,i===5?.199:.29,i===5);
      }else if(i===3){
        B(x-.338,-.731,.143,x+.337,-.121,.156,iron);
        for(let p=x-.289;p<x+.316;p+=.072)roofPanel(p,p+.024,-.678,-.164,.159,grey);
      }else{
        roofPanel(x-.546,x+.546,-2.037,-1.233,.152,slate);
        for(const u of [l+.066,r-.099])roofPanel(u,u+.038,-3.795,-.082,.149,brown);
      }
      B(l+.001,-5.108,.088,r-.001,-4.972,.154,cream);
    }
    if(id===140706&&k===15&&i%2){
      // Leave the centre court as turf. Stagger beds away from the
      // existing paths and collect runoff in the lower middle bay.
      const a=l+.178,c=r-.169;
      mould(a,c,-.161,.012,.116,.299,brown);
      if(i===3){
        B(a+.281,-.84,.089,c-.29,-.209,.156,cast);
        for(let p=a+.337;p<c-.351;p+=.077)roofPanel(p,p+.039,-.777,-.233,.161,iron);
        pole(a+.054,-.194,.17,h-.27,.067,zinc,7);
        rod(v(a+.054,-.194,.224),v(a+.333,-.513,.193),.069,zinc,7);
      }else{
        const start=i===1?-1.243:-.904,stop=i===1?c-.222:c-.488;
        B(a,start,.114,stop,-.201,.183,brown);
        B(a-.055,start-.063,.118,stop+.053,start,.22,oak);
        for(const p of [a-.048,stop])B(p,start,.113,p+.047,-.175,.216,oak);
        shrubLine(a+.151,stop-.166,-.508,.183,i===1?.379:.224,i===5);
        if(i===1)shrubLine(a+.502,stop-.074,-.965,.183,.19);
      }
    }
    // Drain the same gutter at the north end, clear of the first door.
    if (i % 4 === 0 && w > 2.911)
      scupper(id === 141026 && k === 4 ? w - 0.109 : l + 0.109, -0.126, h, tin);
    if (i === 1 && weights.length > 4) utility(l - 0.074, -0.212, 0.916, 0.783);
    l = r;
  }
  panel(0, w, 0, h - 0.23, h, coat);
  mould(0.002, w - 0.002, -0.101, 0.139, h - 0.206, h - 0.073, cap);
  mould(0.001, w - 0.001, -0.127, 0.17, h - 0.063, h + 0.053, gunmetal);
  return true;
}
// Door-by-door repairs on the directly viewed walks. Individual paint,
// stained transoms and wood profiles are interpretations on the surveyed lots.
const doorRepairs = {
  '141447/3': { 0: [plum, cream, 'fan'] },
  '141447/13': { 1: [spruce, tin, 'screen'] },
  '141447/23': { 0: [walnut, cast, 'canopy'] },
  '141447/25': { 1: [teal, tin, 'fan'] },
  '141447/27': { 0: [cadet, cream, 'screen'] },
  '141447/39': { 1: [walnut, bronze, 'fan'], 2: [plum, cream, 'canopy'] },
  '141447/41': { 0: [teal, cream, 'fan'] },
  '141447/43': { 0: [navy, tin, 'screen'] },
  '141447/45': { 2: [spruce, cream, 'canopy'], 3: [walnut, bronze, 'fan'] },
  '140871/4': { 1: [cadet, cream, 'screen'] },
  '140871/6': { 1: [navy, cream, 'canopy'] },
  '140871/8': { 1: [teal, tin, 'fan'], 3: [mustard, cream, 'screen'] },
  '140871/10': { 0: [walnut, tin, 'screen'], 3: [spruce, bronze, 'canopy'] },
  '140871/14': { 2: [spruce, bronze, 'fan'], 3: [walnut, cream, 'screen'] },
  '140871/16': { 1: [plum, cream, 'canopy'], 4: [navy, cream, 'fan'], 6: [walnut, tin, 'screen'] },
  '140871/18': { 0: [teal, tin, 'screen'], 2: [spruce, bronze, 'canopy'] },
  '140871/24': { 0: [cadet, cream, 'screen'] },
  '140871/28': { 0: [spruce, tin, 'canopy'], 2: [plum, cream, 'fan'] },
  '140871/34': { 0: [teal, bronze, 'fan'], 2: [navy, cream, 'screen'] },
  '140871/40': { 0: [walnut, cream, 'screen'] },
  '141451/5': { 0: [teal, tin, 'fan'] },
  '141451/9': { 1: [plum, tin, 'screen'] },
  '141451/20': { 0: [walnut, cream, 'screen'] },
  '141451/26': { 0: [spruce, bronze, 'fan'] },
  '141451/28': { 0: [navy, tin, 'canopy'] },
  '141079/2': { 0: [spruce, cream, 'fan'], 2: [plum, redOak, 'canopy'], 4: [navy, tin, 'screen'] },
  '141447/37': { 1: [mustard, cast, 'canopy'], 2: [spruce, cream, 'fan'], 4: [plum, tin, 'screen'] },
  '141047/3': { 0: [cadet, cream, 'fan'], 2: [teal, bronze, 'screen'], 4: [walnut, milk, 'canopy'] },
  '140871/12': {
    1: [spruce, bronze, 'fan'],
    3: [navy, milk, 'screen'],
    5: [walnut, cream, 'canopy'],
    7: [plum, cast, 'screen'],
  },
  '140162/0': {
    1: [teal, cream, 'canopy'],
    3: [plum, bronze, 'screen'],
    4: [spruce, milk, 'fan'],
    7: [walnut, cast, 'canopy'],
    9: [navy, tin, 'screen'],
    11: [plum, cream, 'fan'],
  },
  '141097/3': { 1: [plum, bronze, 'fan'] },
  '141418/9': { 1: [walnut, cream, 'screen'], 4: [teal, cast, 'fan'], 6: [navy, tin, 'canopy'] },
  '140706/15': { 0: [plum, cast, 'canopy'], 2: [teal, cream, 'screen'], 4: [navy, bronze, 'fan'] },
};
function repair(l, r, height, style, d) {
  const [paint, trim, feature] = d;
  const s = style === 'gable' ? 0.598 : style === 'bay' ? 0.481 : 0.262,
    t = Math.min(height - 0.157, s + 2.184);
  const x = (l + r) / 2,
    y = style === 'gallery' ? 0.628 : 0.348,
    a = x - 0.533,
    b = x + 0.533;
  if (feature === 'fan') {
    mould(a, b, y - 0.069, y + 0.041, t - 0.493, t - 0.441, trim);
    for (let n = -3; n <= 3; n++)
      rod(v(x, y - 0.047, t - 0.442), v(x + n * 0.151, y - 0.041, t - 0.108), 0.013, trim, 5);
    for (let p of [a, b])
      for (let q of [s + 0.042, s + 0.718, t - 0.161])
        mould(p - 0.081, p + 0.079, y - 0.1, y + 0.041, q, q + 0.068, trim);
    roundel(x, y - 0.083, t - 0.357, 0.078, brass, 9);
  } else if (feature === 'canopy') {
    const wide = style === 'gable' || style === 'bay',
      front = wide ? -1.301 : -0.627;
    for (let p of [l + 0.087, r - 0.091]) {
      rod(v(p, front, t - 0.507), v(p, front + 0.467, t + 0.046), 0.054, trim, 5);
      mould(p - 0.089, p + 0.088, front, front + 0.123, t - 0.231, t + 0.086, trim);
    }
    mould(l + 0.044, r - 0.037, front - 0.069, front + 0.133, t - 0.137, t + 0.051, paint);
    for (let p = l + 0.102; p < r - 0.071; p += 0.135)
      mould(p - 0.031, p + 0.032, front - 0.083, front + 0.119, t - 0.189, t - 0.12, trim);
  } else {
    surround(a, b, s + 0.026, t - 0.043, y - 0.211, y - 0.164, trim, 0.042);
    panel(a, b, y - 0.183, s + 0.054, t - 0.077, windowGlass);
    for (let p of [s + 0.162, s + 0.811, t - 0.283]) mould(a, b, y - 0.22, y - 0.143, p, p + 0.053, paint);
    for (let j = -2; j <= 2; j++)
      mould(x + j * 0.162 - 0.024, x + j * 0.162 + 0.024, y - 0.228, y - 0.156, s + 0.195, s + 0.811, trim);
    pole(a + 0.11, y - 0.27, s + 0.839, s + 1.122, 0.022, brass, 6);
  }
}
