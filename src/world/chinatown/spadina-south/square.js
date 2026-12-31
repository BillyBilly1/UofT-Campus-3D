// 38 Cameron / SQ. The survey splits its 14-storey principal tower,
// white lower stepped volumes, three inset plinths and mechanicals.
// Reference: City of Toronto, Green Standard Tier 2, 38 Cameron Street.
// Composition and type of projecting box terraces from the municipal view.
// Balcony placement and ground-floor subdivisions beyond it are estimates.
import {
  B,
  v,
  panel,
  rod,
  pole,
  letters,
  roofPanel,
  quad,
  tin,
  zinc,
  cream,
  glass,
  cast,
  windowGlass,
  balconyGlass,
  slate,
  iron,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  gunmetal,
  milk,
  redOak,
  limestone,
  chalk,
  mould,
  surround,
  chamber,
  springDoor,
  utility,
  scupper,
} from './joinery.js';
import { ventilator, stool, desk } from './lofts.js';
import { florist } from './fittings.js';
import { booth } from './display.js';

const white = paint(0xe3dfd7, 0.0214),
  linen = paint(0xd4d1c8, 0.0214),
  concrete = paint(0xa49d92, 0.0214),
  dark = paint(0x363436, 0.33),
  bronze = paint(0x686157, 0.46),
  saffron = paint(0xb99357, 0.0218),
  moss = paint(0x627540, -0.71),
  sage = paint(0x4c663c, -0.71),
  sedum = paint(0x657447, 0.0217);
const tones = [0x534c43, 0x877060, 0x594f48, 0x7c726b].map((n, i) => paint(n, 0.3791 + 0.000124 * i));
// Front and rear order follows the ring edges. Consecutive floors share
// a datum even where a lower survey volume covers the first 4.35 metres.
// P = projecting frame, R = inset terrace, W = punched and G = large glass.
const sets = {
  140782: [4, 4.35, { 5: ['WPG', 'GWR', 'RPW', 'GPG'], 6: ['WGP', 'PRG', 'GWP', 'RWP'], 15: ['WG', 'PR', 'GP'] }],
  140781: [5, 4.35, { 4: ['RGP', 'PWR', 'GGP', 'WPG', 'GRW'] }],
  140783: [
    8,
    4.35,
    {
      9: ['W', 'G', 'G', 'P', 'W', 'G', 'G', 'R'],
      10: ['PPW', 'WGG', 'GPW', 'PWW', 'WRP'],
      4: ['WGWP', 'PGRW', 'RPGP', 'GWWR'],
    },
  ],
  140786: [
    12,
    4.35,
    { 2: ['GP', 'WG', 'RP', 'GG', 'PW', 'WG', 'GP', 'RG', 'WG', 'PG', 'GR', 'WW'], 3: ['GG', 'RW', 'GP', 'PR'] },
  ],
  140787: [
    13,
    4.35,
    {
      0: ['RPW', 'GPG', 'WWP', 'PRG'],
      4: ['GWPR', 'PGRG', 'WPGP', 'RGWG'],
      16: [
        'GWPWRG',
        'WGRWPG',
        'PRGWWG',
        'GWRPGP',
        'RGWPGG',
        'GPGWRP',
        'WWPPGR',
        'PGGRWW',
        'WGPWRG',
        'GRWPWG',
        'PGWGRP',
        'WGPWRG',
        'GGPGWG',
      ],
      19: ['RWP', 'WGP', 'PRG', 'GGP', 'WGW', 'PWG'],
    },
  ],
  140770: [10, 4.35, { 16: ['GPW', 'WPG', 'PGR', 'GWW', 'WGP', 'GPR', 'RGW', 'PWG', 'WGP', 'RGW'] }],
  140775: [
    7,
    4.35,
    {
      1: ['WGPGG', 'PRWGG', 'WWRPG', 'GPRGP'],
      6: ['WGPWGP', 'GRGWWP', 'PWWRGG', 'GPGWRG'],
      10: ['PR', 'GW', 'WG', 'GP', 'WG'],
      14: ['G', 'W', 'P', 'G'],
    },
  ],
  140765: [4, 4.35, { 4: ['G', 'P', 'G', 'W'], 1: ['GPPG', 'PPGW', 'GWGP', 'RPGG'] }],
  140764: [3, 4.35, { 3: ['WGPWG', 'PRWGP', 'GPGWG'], 4: ['W', 'P', 'R'] }],
};
function bay(l, r, z, t, code, i, j, precise) {
  const w = r - l,
    x = (l + r) / 2;
  const push = code === 'P',
    inset = code === 'R',
    wide = code === 'G';
  const edge = push ? 0.203 : inset ? 0.241 : wide ? w * 0.099 : w * 0.228;
  const a = l + edge,
    b = r - edge;
  const s = z + (push || inset ? 0.197 : wide ? 0.451 : 0.692),
    head = t - (wide ? 0.371 : 0.293);
  const d = inset ? 1.173 : 0.202;
  panel(l, r, 0, z, s, white);
  panel(l, r, 0, head, t, white);
  panel(l, a, 0, s, head, white);
  panel(b, r, 0, s, head, white);
  chamber(a, b, s, head, 0, d + 1.491, concrete, tones[(i + j) % 4], linen);
  panel(a, b, d, s, head, windowGlass);
  if (precise) surround(a + 0.029, b - 0.029, s + 0.032, head - 0.033, d - 0.067, d + 0.008, dark, 0.033);
  const q = push || inset ? 3 : 2;
  for (let k = 1; k < q; k++) {
    const u = a + ((b - a) * k) / q;
    mould(u - 0.023, u + 0.021, d - 0.062, d + 0.009, s, head, dark);
  }
  mould(a, b, d - 0.057, d + 0.006, head - 0.397, head - 0.358, dark);
  panel(l + 0.004, l + 0.021, -0.006, z, t, concrete);
  panel(l, r, -0.005, z + 0.231, z + 0.249, concrete);
  panel(l + 0.049, r - 0.051, -0.006, t - 0.196, t - 0.186, concrete);
  for (let k = 0; k < 3; k++) {
    const v = (j + i) % 2 === 0 ? a + 0.046 + k * 0.104 : b - 0.149 - k * 0.104;
    panel(v, v + 0.106, d + 0.151 + 0.047 * (k % 2), s, head, cream);
  }
  if (!push && !inset) {
    if (precise) {
      const cut = (i + 2 * j) % 4;
      if (cut === 2) {
        panel(a + 0.035, b - 0.041, d + 0.321, head - 0.881, head, cast);
        mould(a + 0.028, b - 0.05, d + 0.29, d + 0.365, head - 0.931, head - 0.882, tin);
      } else {
        B(a + 0.144, d + 0.698, s, b - 0.146, d + 1.129, s + 0.216, cut ? redOak : oak);
        pole(x, d + 0.936, s + 0.201, s + 0.596, 0.028, bronze, 5);
        rod(v(x, d + 0.936, s + 0.564), v(x, d + 0.936, s + 0.793), 0.164, milk, 6, 0.092);
      }
    }
    return;
  }
  // Hollow projecting modules, side returns, soffits, glazing and metal caps.
  const y = push ? -(1.071 + (i % 2) * 0.157) : -0.102;
  if (push) {
    B(l + 0.013, y, z - 0.054, l + 0.202, 0.062, t - 0.051, linen);
    B(r - 0.203, y, z - 0.054, r - 0.014, 0.066, t - 0.051, white);
    B(l + 0.184, y, t - 0.246, r - 0.196, 0.068, t - 0.05, white);
    panel(l + 0.207, r - 0.211, -0.025, t - 0.281, t - 0.212, dark);
    for (const u of [l + 0.106, r - 0.109]) panel(u - 0.008, u + 0.011, y - 0.006, z + 0.07, t - 0.093, concrete);
    if (j % 3 === 2) B(l + 0.199, y + 0.183, s, l + 0.233, 0.094, head, saffron);
  }
  B(l + 0.014, y - 0.019, z - 0.041, r - 0.014, 0.075, z + 0.189, white);
  panel(a, b, y + 0.041, s, s + 0.993, balconyGlass);
  mould(a, b, y + 0.029, y + 0.081, s + 0.963, s + 1.016, bronze);
  for (let k = 1; k < 3; k++) {
    const p = a + ((b - a) * k) / 3;
    mould(p - 0.012, p + 0.012, y + 0.036, y + 0.083, s, s + 0.989, bronze);
  }
  if (precise && (i + j) % 3 === 1) {
    B(a + 0.126, y + 0.177, s, a + 0.992, y + 0.524, s + 0.429, concrete);
    for (const u of [a + 0.29, a + 0.564, a + 0.818])
      rod(v(u, y + 0.352, s + 0.423), v(u - 0.045, y + 0.366, s + 0.688), 0.165, sage, 6, 0.09);
  }
}
function planting(l, r, y) {
  if (r - l < 0.672) return;
  B(l, y, 0.135, r, y + 0.662, 0.553, concrete);
  B(l - 0.018, y - 0.021, 0.531, r + 0.021, y + 0.683, 0.587, white);
  B(l + 0.049, y + 0.035, 0.583, r - 0.051, y + 0.608, 0.624, dark);
  for (let u = l + 0.241; u < r - 0.127; u += 0.391) {
    rod(v(u, y + 0.351, 0.602), v(u + 0.057, y + 0.294, 0.834), 0.254, moss, 6, 0.179);
    rod(v(u, y + 0.278, 0.583), v(u - 0.038, y + 0.296, 0.759), 0.197, sage, 5, 0.136);
  }
}
function podium(l, r, h, style, returnBay=false) {
  const entry = style === 'lobby',
    flat = style === 'apt',
    deskArea = style === 'study',
    exit = style === 'exit';
  const w = r - l,
    a = l + 0.166,
    b = r - 0.171,
    x = (l + r) / 2;
  const t = h - 0.521;
  panel(l, r, 0, t, h, white);
  if (style === 'utility') {
    panel(l, r, 0, 0, t, concrete);
    mould(a, b, -0.086, 0.022, 0.311, t - 0.158, iron);
    for (let i = 0.391; i < t - 0.224; i += 0.158) mould(a + 0.029, b - 0.022, -0.124, -0.069, i, i + 0.062, bronze);
    mould(x - 0.033, x + 0.033, -0.128, -0.055, 0.291, t - 0.156, dark);
    return;
  }
  const d = entry ? 0.721 : exit ? 0.482 : 0.251;
  const s = entry || exit ? 0.173 : flat ? 0.464 : 0.256;
  panel(l, a, 0, 0.109, t, linen);
  panel(b, r, 0, 0.109, t, linen);
  panel(a, b, 0, 0.087, s, concrete);
  chamber(a, b, s, t, 0, entry ? 3.821 : 2.97, cast, entry ? limestone : tones[1], linen);
  const head = t - 0.799;
  if (entry || exit) {
    const span = entry ? 1.068 : 0.589;
    springDoor(x - span, x + span, d, s, head, dark, entry ? '38' : '', entry);
    for (const [u, v] of [
      [a, x - span],
      [x + span, b],
    ]) {
      panel(u, v, d, s, head, glass);
      surround(u + 0.028, v - 0.028, s + 0.021, head - 0.016, d - 0.082, d + 0.015, dark, 0.032);
    }
    panel(a, b, d, head, t, glass);
    mould(a, b, d - 0.092, d + 0.072, head - 0.026, head + 0.063, bronze);
    if (entry) {
      const edge = (i, z) => v(a - 0.44 + ((b - a + 0.88) * i) / 15, -1.714 - 0.788 * Math.sin((Math.PI * i) / 15), z);
      for (let i = 0; i < 15; i++) {
        const A = edge(i, head + 0.089),
          B1 = edge(i + 1, head + 0.089),
          C = edge(i + 1, head + 0.417),
          D = edge(i, head + 0.417);
        const atRear = (p) => v(p.x, 0.204, p.z);
        quad(A, B1, C, D, dark);
        quad(A, atRear(A), atRear(B1), B1, gunmetal);
        quad(D, C, atRear(C), atRear(D), zinc);
        rod(A, B1, 0.032, bronze, 5);
        rod(C, D, 0.021, tin, 5);
        if (i === 0) quad(A, D, atRear(D), atRear(A), dark);
        if (i === 14) quad(B1, atRear(B1), atRear(C), C, dark);
      }
      for (const p of [a + 0.386, x, b - 0.385]) pole(p, -1.336, head + 0.073, head + 0.091, 0.109, daylight, 9);
      mould(b + 0.301, b + 0.688, -0.191, 0.012, 0.728, 1.551, iron);
      for (let j = 0; j < 4; j++)
        mould(b + 0.368, b + 0.623, -0.201, -0.192, 0.835 + 0.143 * j, 0.902 + 0.143 * j, tin);
      B(a + 0.162, 2.631, 0.144, b - 0.651, 3.086, 1.133, redOak);
      B(a + 0.131, 2.599, 1.121, b - 0.628, 3.103, 1.178, chalk);
      letters('SQ', x, 3.782, 2.013, 1.143, 0.543, bronze, 3, 0.024);
      florist(b - 0.415, 2.073, 0.161, 6, true);
      for (let u = a + 0.119; u < b - 0.26; u += 0.529) B(u, 0.993, 3.078, u + 0.013, 1.613, 3.662, tin);
    } else {
      B(a + 0.12, 2.761, 0.161, b - 0.117, 2.911, 2.444, bronze);
      utility(l + 0.173, -0.174, 1.021, 0.619);
    }
  } else {
    panel(a, b, d, s, t, glass);
    const n = Math.max(2, Math.round(w / 1.028));
    for (let j = 0; j <= n; j++) {
      const p = a + ((b - a) * j) / n;
      mould(p - 0.044, p + 0.04, d - 0.151, d + 0.017, s, t, dark);
      if (flat && j < n) {
        const cut = 0.374 + [0.279, 0.726, 0.936][j % 3];
        panel(p + 0.016, p + (b - a) / n - 0.018, 0.487, t - cut, t, cream);
        mould(p + 0.013, p + (b - a) / n - 0.016, 0.433, 0.491, t - cut - 0.031, t - cut, zinc);
      }
    }
    mould(a, b, d - 0.108, d + 0.038, head - 0.046, head + 0.035, dark);
    mould(a, b, d - 0.082, d + 0.034, s + 0.474, s + 0.519, dark);
    if (deskArea) {
      desk(x, 1.268, s, Math.min(w - 0.61, 1.957), 'archive');
      stool(x, 2.157, s, oak);
      B(a + 0.218, 0.899, t - 0.418, b - 0.231, 1.104, t - 0.331, daylight);
    } else {
      if(returnBay===3){
        // Recessed northern glass of the stepped corner, OID 140765.
        // Low sideboard with a lit return, clear of the forward booth.
        B(a+.088,2.734,s,b-.056,2.919,t-.261,bronze);
        B(a+.092,2.126,s,x+.263,2.802,s+.755,redOak);
        B(a+.081,2.107,s+.75,x+.292,2.823,s+.82,chalk);
        for(const q of [x-.773,x-.223]){
          B(q-.204,2.222,s+.818,q+.208,2.478,s+.892,oak);
          B(q-.188,2.229,s+.891,q+.16,2.467,s+.958,q<x-.41?linen:saffron);
        }
        B(x+.334,2.626,1.062,b-.261,2.76,2.372,slate);
        panel(x+.396,b-.32,2.622,1.123,2.321,linen);
        panel(x+.411,b-.571,2.618,1.72,2.296,saffron);
        panel(x+.551,b-.398,2.614,1.324,1.67,redOak);
        pole(x-.68,2.339,2.29,t,.022,iron,5);
        rod(v(x-.68,2.339,2.193),v(x-.68,2.339,2.437),.213,daylight,9,.178);
      }else if(returnBay===2){
        // 140764 has a tall eastward two-light return and a wider
        // south run. Lower the reading lamp into the view from the walk.
        B(a+.102,2.691,s,b-.121,2.857,2.819,dark);
        B(x+.052,2.509,s,b-.134,2.714,2.717,redOak);
        for(const h of [.989,1.591,2.243]){
          B(x+.061,2.239,h,b-.12,2.556,h+.061,oak);
          const u=x+.21;
          if(h>2){
            B(u,2.301,h+.061,u+.302,2.483,h+.249,saffron);
          }else for(const [n,m] of [concrete,slate,saffron,bronze,linen].entries()){
            const p=u+.089*n;
            B(p,2.334,h+.058,p+.081,2.531,h+.372-.033*(n%3),m);
          }
        }
        const p=a+(x-a)*.539;
        pole(p,.902,1.897,t,.018,bronze,5);
        rod(v(p,.902,1.781),v(p,.902,2.143),.304,daylight,11,.138);
        panel(a+.182,x-.141,2.688,1.058,2.417,saffron);
        panel(a+.253,x-.249,2.683,1.172,2.174,linen);
        panel(a+.27,x-.247,2.675,1.796,2.049,redOak);
      }else if(returnBay){
        const split=x+.166;
        B(a+.136,2.467,s,split,2.891,2.56,redOak);
        for(const y of [1.046,1.592,2.161]){
          B(a+.126,2.225,y,split,2.564,y+.048,oak);
          for(let k=0;k<(y>2?2:4);k++){
            const p=a+.197+k*(split-a-.212)/4;
            B(p,2.297,y+.048,p+.122,2.461,y+(k===1?.394:.289),[saffron,slate,cream,bronze][k]);
          }
        }
        B(split+.126,2.816,1.193,b-.113,2.935,2.415,dark);
        panel(split+.178,b-.176,2.813,1.252,2.362,saffron);
        B(split+.193,1.11,s,split+.231,1.258,2.216,tin);
        rod(v(split+.212,1.184,1.929),v(split+.212,1.184,2.241),.206,cream,8,.112);
      }
      booth(x, 1.398, s, b - a - 0.29, flat ? bronze : oak, oak);
      pole(x, 0.996, s, s + 0.482, 0.048, iron, 6);
      pole(x, 0.996, s + 0.477, s + 0.544, 0.394, chalk, 10);
      if (w > 2.754) florist(b - 0.381, 0.872, s, 5, true);
    }
  }
  for (const u of [l + 0.077, r - 0.08]) mould(u - 0.074, u + 0.074, -0.112, 0.073, 0.118, t, white);
  mould(l, r, -0.147, 0.049, t - 0.078, t + 0.109, white);
  mould(l, r, -0.105, 0.016, h - 0.045, h + 0.086, linen);
}
// Sight lines along Cameron. Lower eastern projections are separate OIDs.
const plinths = {
  '140780/2': ['apt', 'apt', 'study'],
  '140785/2': ['apt', 'study', 'lounge', 'lobby', 'lounge', 'apt'],
  '140776/2': ['utility', 'study', 'apt', 'apt', 'lounge', 'exit', 'study', 'apt'],
  '140776/4': ['utility'],
};
export function square(id, k, w, h, exposure) {
  const plinth = plinths[id + '/' + k];
  if (plinth) {
    const units = plinth.map((s) => (s === 'lobby' ? 1.47 : s === 'exit' ? 0.833 : 1));
    const step = w / units.reduce((a, b) => a + b);
    let l = 0;
    for (let i = 0; i < units.length; i++) {
      const r = l + step * units[i];
      podium(l, r, h, plinth[i]);
      if (plinth[i] === 'apt' || (plinth[i] === 'lounge' && id === 140785)) planting(l + 0.354, r - 0.334, -2.052);
      if (plinth[i] === 'lobby') {
        // The address is set into two plaque recesses at the end of the garden.
        const left = l - step - 0.429,
          right = l - 0.347;
        B(left, -2.444, 0.136, right, -2.072, 1.059, limestone);
        B(left - 0.015, -2.473, 1.051, right + 0.02, -2.079, 1.099, chalk);
        for (const p of [left + 0.623, right - 0.618]) {
          mould(p - 0.53, p + 0.536, -2.481, -2.397, 0.392, 1.004, concrete);
          mould(p - 0.516, p + 0.52, -2.493, -2.436, 0.403, 0.989, white);
        }
        letters('SQ', left + 0.626, -2.525, 0.799, 0.817, 0.211, bronze, 1, 0.031);
        letters('TRIDEL', left + 0.626, -2.521, 0.526, 0.426, 0.071, dark, 1, 0.017);
        letters('38', right - 0.613, -2.532, 0.797, 0.795, 0.247, bronze, 1, 0.036);
        letters('CAMERON', right - 0.613, -2.524, 0.536, 0.806, 0.095, dark, 1, 0.028);
        for (let p = l - step + 0.216; p < l - 0.194; p += 0.102) {
          const y = 0.111 - 0.193 * Math.sin(((p - l + step) * Math.PI) / step);
          mould(p, p + 0.041, y - 0.037, y + 0.01, 0.33, 3.645, white);
        }
        B(l - 0.238, -5.145, 0.122, r + 0.234, 0.695, 0.161, cast);
        for (let y = -4.842; y < -0.248; y += 0.82) roofPanel(l - 0.24, r + 0.235, y, y + 0.021, 0.165, concrete);
      }
      l = r;
    }
    roofPanel(0, w, -3.27, 0.015, 0.134, cast);
    for (let q = 1.354; q < w; q += 1.831) roofPanel(q, q + 0.018, -3.268, -0.036, 0.138, concrete);
    return true;
  }
  const tower = sets[id];
  if (!tower || w < 2.981) return false;
  const [n, bottom, patterns] = tower;
  const layout = patterns[k];
  const cols = layout ? layout[0].length : Math.max(1, Math.round(w / 3.817));
  const step = w / cols,
    dz = (h - bottom - 0.083) / n;
  for (let i = 0; i < cols; i++) {
    const l = i * step,
      r = l + step;
    const exposed = exposure((i + 0.5) / cols);
    if (exposed >= bottom - 0.04) panel(l, r, 0, 0, bottom, concrete);
    else if (k === 6 && id === 140782 && i === 1) podium(l, r, bottom, 'utility');
    else if (step < 2.562) panel(l, r, 0, 0, bottom, dark);
    else
      podium(
        l,
        r,
        bottom,
        (id === 140783 && k === 9) || (id === 140782 && k === 5 && i === 0) || (id === 140787 && k === 16 && i === 0)
          ? 'exit'
          : layout
            ? 'lounge'
            : 'apt',
        id===140764 ? (i%2===1 ? 1 : 2) : id===140765&&k===4 ? 3 : 0,
      );
    for (let j = 0; j < n; j++) {
      const z = bottom + dz * j,
        t = z + dz;
      if (exposed > t - 0.166 || dz < 2.335 || step < 1.61) panel(l, r, 0, z, t, white);
      else {
        const code = layout ? layout[j % layout.length][i] : 'W';
        bay(l, r, z, t, code ?? 'G', i, j, !!layout);
      }
    }
  }
  panel(0, w, 0, h - 0.086, h, linen);
  mould(0, w, -0.088, 0.071, h - 0.078, h + 0.097, tin);
  return true;
}
export function squareRoof(id, h) {
  if (id === 140787) {
    B(-132.61, -365.17, h, -110.21, -347.13, h + 0.106, sedum);
    B(-133.04, -348.62, h, -119.96, -341.41, h + 0.127, sedum);
    for (const x of [-130.51, -112.14]) B(x, -364.13, h + 0.089, x + 0.638, -348.2, h + 0.154, cream);
    for (const y of [-363.27, -350.44]) B(-129.87, y, h + 0.095, -112.11, y + 0.586, h + 0.16, cream);
    B(-131.72, -348.13, h + 0.122, -126.63, -342.47, h + 0.278, white);
    ventilator(-129.23, -344.87, h + 0.286, 3.372, 3.034, zinc);
  } else if (id === 140775) {
    for (let x of [-126.12, -121.72, -117.36]) B(x, -396.43, h + 0.031, x + 3.943, -383.88, h + 0.149, sedum);
    B(-111.91, -396.84, h, -108.75, -389.18, h + 0.165, cast);
    for (let y of [-395.45, -393.12, -390.92]) ventilator(-110.21, y, h + 0.17, 1.833, 1.479);
  } else if (id === 140782) {
    for (const x of [-132.89, -124.81, -116.66]) {
      B(x, -329.01, h + 0.038, x + 2.56, -323.68, h + 0.164, concrete);
      B(x + 0.131, -328.85, h + 0.146, x + 2.41, -323.81, h + 0.209, sedum);
      for (const y of [-327.37, -325.74]) B(x + 0.83, y, h + 0.176, x + 1.63, y + 0.873, h + 0.612, oak);
    }
  } else if (id === 140788) {
    B(-124.14, -361.24, h, -118.54, -350.02, h + 0.124, white);
    for (const y of [-359.72, -356.93, -354.11]) ventilator(-122.86, y, h + 0.131, 1.4, 1.658, tin);
  } else return false;
  return true;
}
