import { vestibule, lowRoom } from './lobby-depth.js';
import { furnish, volumes } from './room-fittings.js';
import { vincennes } from './walmer-towers.js';
import { forecourt } from './forecourts.js';
// Different floor plates for the slab blocks, Charles/Bernard setbacks and
// public institutions. The point towers share only window units and railings.
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  perimeter,
  quad,
  panel,
  crown,
  glazing,
  inscription,
  lights,
  roofUnit,
  white,
  stone,
  concrete,
  bark,
  soot,
  clay,
  ochre,
  iron,
  zinc,
  chalk,
  band,
  cream,
  lead,
  bronze,
  navy,
  lamp,
  oak,
  moss,
  sill,
  curtain,
  entrance,
  stoop,
  room,
  screen,
  rod,
  canopy,
  gardenPlaque,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
const alabaster = new M(0xe3e1d6, 0.0214),
  graphite = new M(0x35383b, 0.415),
  paleBlue = new M(0x6e8b91, 0.44),
  rust = new M(0x9a543f, 0.0215),
  oat = new M(0xd4be96, 0.0215),
  ochreTile = new M(0x966f4a, 0.29);

// Elevation schedule: wall paint, stair frames, floors and nominal mullion pitch,
// entrance edge, balcony edges, podium/roof variants.
const blocks = {
  359917: [rust, graphite, 5, 3.2, 16, [14, 18], 'wigwamen'],
  357485: [soot, bronze, 5, 2.99, 1, [], 'office'],
  359912: [clay, iron, 3, 3.42, 2, [], 'theatre'],
  360456: [oat, white, 15, 3.29, 11, [2, 8], 'vincennes'],
  360449: [rust, graphite, 4, 4.8, 14, [], 'podium'],
  360491: [bark, cream, 10, 3.28, 0, [0, 3, 7, 10, 13, 17], 'crown'],
  360162: [graphite, paleBlue, 3, 2.6, 11, [], 'school'],
  357483: [buff(), bronze, 11, 3.64, 15, [9, 17, 6, 20], 'kendal'],
  359979: [stone, graphite, 11, 3.42, 1, [1, 3], 'terrace'],
  357484: [ochre, cream, 10, 3.36, 11, [6, 11, 16, 3], 'seventyFour'],
  360460: [rust, graphite, 4, 3.11, 31, [], 'twins'],
  356907: [ochreTile, bronze, 4, 3.61, 4, [], 'lodge'],
  359974: [alabaster, white, 21, 3.12, 2, [1, 3, 7], 'prii'],
};
// The folds in 66 Spadina's street wall have one- and two-bay faces.
// Preserve the surveyed setbacks and continuous balcony guards. Only
// the rooms behind individual panes and their screens are interpreted.
const kendal={
  6:['','S-L-V','RV-H-','-TL-S','H--SL','-RV-L','-H-S-','SV--H','L--S-','-RS-L','-L--R'],
  7:['','BN','TL','RV','-S','HL','RS','L-','-H','V-','S-'],
  9:['','T','V','S','R','H','-','S','L','-','V'],
  11:['','NT','RV','SL','BH','R-','VL','SH','L-','-H','VR'],
  13:['','B','L','H','V','S','-','L','R','V','S'],
  15:['BT','HL','NV','SV','RL','V-','-S','RS','LH','-V'],
  17:['','N','H','L','S','-','R','V','S','-','L'],
  19:['','TB','SR','NH','VS','LR','-V','SL','RH','-S','V-'],
  20:['','VL-BT','-S-NR','HLS--','-R-VH','SV-L-','T-H-S','-LR-S','V-S--','-RH-L','SL--V'],
};
function buff() {
  return new M(0xb6a685, 0.0215);
}
function balcony(a, b, z, depth, m, frame, opaque = false) {
  B(a, -depth, z - 0.114, b, 0.081, z + 0.051, m);
  B(a, -depth - 0.019, z + 1.049, b, -depth + 0.054, z + 1.117, frame);
  panel(a, b, -depth + 0.031, z + 0.095, z + 1.052, opaque ? alabaster : glazing(-8));
  for (const x of [a + 0.036, (a + b) * 0.5, b - 0.036]) {
    B(x - 0.027, -depth + 0.007, z + 0.049, x + 0.027, -depth + 0.069, z + 1.05, frame);
    if (x !== (a + b) * 0.5) B(x - 0.019, -depth, z + 1.062, x + 0.023, 0.052, z + 1.111, frame);
  }
}
function lobby(a, b, top, style, number) {
  const n = Math.max(2, Math.round((b - a) / 1.34)),
    x = (a + b) * 0.5;
  room(a, b, top, 3.73, style === 'theatre' ? bark : concrete);
  screen(a, b, top, n, Math.floor((n - 1) * 0.5), style === 'prii' ? white : iron, 0.157, 0.33);
  const fitted = ['kendal','terrace','podium','wigwamen'].includes(style);
  if (fitted) vestibule(a,b,top,style);
  if (style === 'kendal' || style === 'terrace') {
    const seventy = style === 'terrace',
      d = seventy ? 2.54 : 1.95;
    B(a - 0.11, -d, top - 0.34, b + 0.11, 0.08, top, white);
    B(a - 0.08, -d - 0.012, top - 0.225, b + 0.08, -d, top - 0.128, graphite);
    B(a + 0.28, -d - 0.015, top, b - 0.18, -d + 0.099, top + 0.026, zinc);
    inscription(seventy ? '70' : '66', a + 0.33, -d - 0.023, top + 0.01, 0.704, 0.455, white);
    for (const sign of [-1, 1]) {
      const u = x + sign * 1.93;
      B(u - 0.18, -1.14, top - 0.365, u + 0.18, -0.85, top - 0.34, lamp);
      B(u - 0.043, 0.02, 0.19, u + 0.043, 1.89, top - 0.346, graphite);
    }
    // The two stone plinths and their shallow bowls are separate,
    // world-registered fixtures in forecourts.js.
    screen(a + 0.5, b - 0.5, top - 0.296, 3, 1, iron, 1.68, 0.27);
    return;
  }
  B(a - 0.16, -1.42, top - 0.238, b + 0.16, 0.12, top + 0.021, style === 'prii' ? white : lead);
  B(a - 0.03, -1.2, top - 0.286, b + 0.03, -1.116, top - 0.234, lamp);
  if (number) {
    B(x - 0.484, -1.439, top - 0.329, x + 0.484, -1.381, top + 0.068, iron);
    inscription(number, x - 0.347, -1.455, top - 0.239, 0.697, 0.205, cream);
  }
  for (const i of [-1, 1])
    B(x + i * (b - a) * 0.39 - 0.092, 1.53, 0.171, x + i * (b - a) * 0.39 + 0.093, 1.776, top, stone);
  if (style === 'prii') {
    // Figure 53 of the Phase II survey shows the white closed end wall
    // above the vestibule. Keep this wall intact. The mailbox bank, seats
    // and terrazzo nosing behind the glazed screen are interpretations.
    const w = (b - a) / n;
    B(x - 0.033, 0.35, 0.232, x + 0.033, 0.509, 2.593, zinc);
    for (const sign of [-1, 1]) {
      const u = x + sign * 0.163;
      rod(v(u, 0.271, 0.912), v(u, 0.271, 1.862), 0.028, bronze, 8);
      for (const height of [0.985, 1.768]) rod(v(u, 0.252, height), v(u, 0.466, height), 0.023, zinc, 6);
      const p = x + sign * (w * 0.5 + 0.149);
      B(p - 0.071, -0.043, 1.23, p + 0.071, 0.196, 1.573, iron);
      for (let row = 0; row < 4; row++)
        for (let col = 0; col < 3; col++) {
          const left = p - 0.046 + col * 0.033;
          panel(left, left + 0.022, -0.048, 1.278 + row * 0.042, 1.301 + row * 0.042, zinc);
        }
      const q = x + sign * 1.487;
      B(q - 0.019, 0.186, 0.212, q + 0.019, 2.144, 2.878, glazing(-8));
      for (const z of [0.224, 2.837]) B(q - 0.055, 0.139, z, q + 0.055, 2.201, z + 0.078, zinc);
      B(q - 0.063, 2.121, 0.197, q + 0.063, 2.227, 2.904, iron);
      const seat = x + sign * 5.057;
      B(seat - 1.117, 1.291, 0.52, seat + 1.117, 1.974, 0.697, oak);
      B(seat - 1.117, 1.888, 0.696, seat + 1.117, 2.026, 1.224, bark);
      for (const u of [seat - 0.901, seat + 0.901]) B(u - 0.053, 1.313, 0.196, u + 0.053, 1.941, 0.52, iron);
      for (let i = 0; i < 3; i++) {
        const u = seat - 1.082 + i * 0.724;
        B(u, 1.244, 0.688, u + 0.711, 1.86, 0.802, ochreTile);
      }
    }
    B(x - 1.381, 0.68, 0.201, x + 1.381, 2.177, 0.221, graphite);
    B(x - 1.25, 3.377, 0.199, x + 1.25, 3.618, 2.723, bronze);
    for (let i = 0; i < 2; i++) {
      const u = x - 1.184 + i * 1.188;
      B(u, 3.328, 0.205, u + 1.157, 3.389, 2.635, zinc);
    }
    B(a + 0.227, 3.374, 0.284, x - 1.759, 3.618, 2.536, oak);
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 6; j++) {
        const u = a + 0.52 + i * 0.456,
          z = 0.57 + 0.281 * j;
        panel(u, u + 0.438, 3.365, z, z + 0.268, zinc);
        panel(u + 0.081, u + 0.364, 3.352, z + 0.16, z + 0.197, graphite);
        panel(u + 0.189, u + 0.234, 3.346, z + 0.059, z + 0.115, bronze);
      }
    for (let f = 0; f < 21; f++) {
      const p = x + 2.057 + f * 0.282;
      B(p, 3.154, 0.209, p + 0.134, 3.579, top - 0.107, oak);
    }
    for (const u of [x - 5.092, x + 5.152]) {
      rod(v(u, 1.725, 2.446), v(u, 1.725, top - 0.094), 0.017, iron, 5);
      rod(v(u, 1.725, 2.341), v(u, 1.725, 2.561), 0.42, lamp, 12, 0.124);
    }
    B(x - 0.566, -1.542, top + 0.066, x + 0.566, -1.366, top + 0.122, zinc);
    B(x - 0.512, -1.519, top + 0.041, x + 0.512, -1.46, top + 0.067, lamp);
    return;
  }
  if (fitted) return;
  B(a + 0.26, 2.56, 0.191, b - 0.38, 3.003, 1.182, oak);
  B(a + 0.204, 2.42, 1.17, b - 0.315, 3.113, 1.239, stone);
}
// Elliptical haunches flare from each vertical fin over the third storey
// of Uno Prii's white tower. Panels and guard frames are separate surfaces.
function prii(w, h) {
  const step = (h - 3.69) / 20,
    dx = w / 6;
  for (let i = 0; i <= 6; i++) {
    const x = i * dx;
    B(x - 0.087, -1.905, 3.59, x + 0.087, 0.014, h + 0.064, alabaster);
    if (i === 6) break;
    const u = x + dx * 0.5;
    for (let j = 0; j < 18; j++) {
      const y = -1.938;
      const pt = (t) => v(u + dx * 0.497 * Math.cos(Math.PI * t), y, 2.91 + 3.189 * Math.sin(Math.PI * t));
      const a = pt(j / 18),
        b = pt((j + 1) / 18);
      quad(b, a, v(a.x, y, 7.26), v(b.x, y, 7.26), alabaster);
      quad(a, b, b.add(v(0, 1.91, 0)), a.add(v(0, 1.91, 0)), concrete);
    }
    for (let j = 0; j < 20; j++) {
      const z = 3.69 + step * j;
      panel(x, x + dx, 0, z, z + 0.16, alabaster);
      panel(x, x + dx, 0, z + step - 0.287, z + step, alabaster);
      lights(x, x + dx, z + 0.16, z + step - 0.287, 4, cream, 0, 1.16);
      if (j === 0) continue;
      B(x, -1.643, z - 0.124, x + dx, 0.12, z + 0.057, alabaster);
      B(x, -1.667, z + 1.03, x + dx, -1.58, z + 1.099, white);
      panel(x, x + dx, -1.628, z + 0.066, z + 1.026, glazing(-8));
      for (let t = 0; t <= 6; t++) {
        const p = x + (dx * t) / 6;
        panel(p - 0.034, p + 0.034, -1.654, z + 0.047, z + 1.067, white);
      }
    }
  }
  curtain(0, w, 0, 0.173, 3.69, 18, 1, [], 2.41);
}
function school(w, h) {
  panel(0, w, 0, 9.99, h, graphite);
  for (let x = 0.037; x < w; x += 0.239) B(x, -0.057, 9.99, x + 0.042, 0.064, h, zinc);
  room(0, w, 3.36, 4, stone);
  screen(0, w, 3.36, 5, 3, graphite, 0.128, 0.47);
  stoop(w * 0.68, -1.02, 3.23, 1.01, 3, 0.658);

  B(-0.21, -0.852, 3.36, w + 0.36, 0.19, 3.64, graphite);
  place(v(0, -0.79), X, () => curtain(0, w, 0, 3.63, 10.03, 12, 2, [], 3.61));
  for (let x = 0; x < w + 0.006; x += w / 12) B(x - 0.041, -0.982, 3.612, x + 0.041, -0.746, 10.182, paleBlue);
  B(1.42, -1.614, 5.32, w + 0.27, -0.945, 5.464, cream);
  B(1.42, -1.614, 7.327, w + 0.27, -0.945, 7.458, cream);
  for (const u of [1.42, w + 0.13]) B(u, -1.614, 5.41, u + 0.137, -0.965, 7.327, white);
  B(0.01, -1.093, 2.64, w * 0.51, -0.914, 3.203, iron);
  inscription('JACKMAN ICS', 0.221, -1.114, 2.777, w * 0.45, 0.232, white);
}
function edge(w, i, z, h, n, wall, frame, pitch, entry, rails, style, number) {
  if (w < 1.64) {
    panel(0, w, 0, z, h, wall);
    return;
  }
  if (style === 'vincennes' && (i === 2 || i === 8)) return vincennes(w, z, h);
  if (style === 'fiftyGlazed' && i === 1) {
    curtain(0, w, 0, z, h, 24, 4, [], 1.46);
    for (let k = 0; k <= 4; k++)
      B(0, -0.136, z + (k * (h - z)) / 4 - 0.093, w, 0.12, z + (k * (h - z)) / 4 + 0.069, graphite);
    return;
  }
  if (style === 'podium' && i === 14) {
    const d = w / 11,
      step = (h - z) / 4;
    for (let k = 0; k < 11; k++) {
      const l = k * d,
        a = l + 0.345,
        b = l + d - 0.345;
      B(l, -0.174, z, a, 0.125, h, rust);
      B(b, -0.174, z, l + d, 0.125, h, rust);
      for (let j = 0; j < 4; j++) {
        const lo = z + j * step,
          t = lo + step;
        if (k === 5 && !j) {
          lobby(a, b, t, style, '50');
          continue;
        }
        B(a, -0.086, lo, b, 0.128, lo + 0.681, rust);
        B(a, -0.094, t - 0.32, b, 0.126, t, rust);
        const type=['','SVRLHVSRLVH','-HRSL-VR-SL','SL--RHSV--L'][j][k];
        const deep=j?1.542:k===2||k===8?2.306:1.877;
        lights(a, b, lo + 0.681, t - 0.32, 3, graphite, 0,deep);
        if (!j) lowRoom(a,b,lo+.681,t-.32,deep,style,k);
        else {
          furnish(type,a,b,0,lo+.681,t-.32,deep);
          // Interior night screens behind the front curtains at 50.
          // Leave a mixture of partly screened and unobstructed rooms.
          const shade=['','hb--sh-b-h-','-sh-ht--b-h','th--b-sh--t'][j][k];
          if(shade!=='-'){
            const dz=shade==='h'?1.164:shade==='b'?.766:shade==='s'?1.599:1.96;
            B(a+.036,.624,t-.337-dz,b-.026,.662,t-.327,shade==='s'?sill:shade==='b'?stone:bark);
            B(a+.021,.602,t-.359-dz,b-.019,.681,t-.312-dz,graphite);
            B(a+.019,1.403,lo+.688,b-.023,1.51,t-.321,shade==='s'?stone:soot);
          }
          if(shade==='-'){
            const q=a+(b-a)*(j===2?.68:.21);
            B(q-.037,.873,lo+.686,q+.034,1.277,lo+1.389,graphite);
            B(q-.225,.794,lo+1.338,q+.237,1.312,lo+1.416,sill);
            volumes(q-.191,.825,lo+1.416,.348);
          }
        }
        B(a, -0.19, lo + 0.615, b, 0.12, lo + 0.694, graphite);
        B(a, -0.085, t - 0.887, b, 0.086, t - 0.814, graphite);
      }
      if (k !== 5) {
        B(l, -1.24, 0.139, l + d, -1.044, 0.438, rust);
        B(l, -1.253, 1.211, l + d, -1.148, 1.266, iron);
        for (let x = l + 0.117; x < l + d; x += 0.169) B(x, -1.206, 0.429, x + 0.025, -1.173, 1.225, iron);
        B(l, -1.377, 0.121, l + 0.428, -0.943, 1.327, rust);
        B(l - 0.038, -1.412, 1.327, l + 0.466, -0.901, 1.428, sill);
      }
    }
    return;
  }
  if (style === 'school' && i === 11) {
    school(w, h);
    return;
  }
  if (style === 'prii') {
    if (i === 1) {
      prii(w, h);
      return;
    }
    if (i === 0 || i === 2) {
      panel(0, w, 0, 3.6, h, alabaster);
      for (let j = 0; j < 3; j++)
        B(0.08 + w * j * 0.49, -0.121, 3.42, 0.224 + w * j * 0.49, 0.16, h + 0.14, alabaster);
      if (i === 2) lobby(0, w, 3.6, style, '100');
      else panel(0, w, 0, z, 3.6, wall);
      return;
    }
  }
  const bays = Math.max(1, Math.round(w / pitch)),
    dx = w / bays;
  const first = entry === i && z < 0.55 ? Math.min(3.68, (h - z) / n + 0.43) : 0;
  const step = (h - z - first) / (n - (first ? 1 : 0)),
    railed = rails.includes(i);
  if (first) {
    const l = Math.max(0.17, (w - 5.43) * 0.5),
      r = w - l;
    lobby(l, r, z + first, style, number);
    for (const [a, b] of [
      [0, l],
      [r, w],
    ]) {
      if (b - a < 1.72) panel(a, b, 0, z, z + first, wall);
      else {
        panel(a, b, 0, z, z + 0.65, wall);
        panel(a, b, 0, z + first - 0.491, z + first, wall);
        const n = Math.ceil((b-a)/1.2);
        lights(a, b, z + 0.65, z + first - 0.491, n, frame, 0, 2.38);
        if (['kendal','terrace','wigwamen'].includes(style))
          for (let k=0;k<n;k+=2)
            lowRoom(a+(b-a)*k/n,a+(b-a)*Math.min(n,k+2)/n,z+.65,z+first-.491,2.38,style,k/2+(a===0?0:1));
      }
    }
  }
  const tight = ['twins', 'office', 'theatre', 'school', 'wigwamen'].includes(style);
  for (let j = 0; j < n - (first ? 1 : 0); j++) {
    const lo = z + first + j * step,
      hi = lo + step;
    const c = style === 'kendal' && !j && !first ? graphite : style === 'wigwamen' && j >= 2 ? graphite : wall;
    const a = lo + step * (railed ? 0.088 : tight ? 0.137 : 0.247),
      b = hi - step * (tight ? 0.104 : 0.178);
    panel(0, w, 0, lo, a, c);
    panel(0, w, 0, b, hi, c);
    for (let k = 0; k < bays; k++) {
      const left = k * dx,
        right = left + dx,
        r = dx * (railed ? 0.088 : tight ? 0.101 : 0.214);
      panel(left, left + r, 0, a, b, c);
      panel(right - r, right, 0, a, b, c);
      const type=style==='kendal'?kendal[i]?.[j]?.[k]:null;
      const kendalLow=style==='kendal'&&j===0&&lo<.31;
      const d=kendalLow?(i===6?1.723:i===20?1.482:1.334):type&&type!=='-'?(j<4?1.929:1.448):1.033;
      lights(left + r, right - r, a, b, tight ? 3 : 2, frame, 0,d);
      if(type&&type!=='-'){
        const l=left+r,u=right-r;
        furnish(type,l,u,0,a,b,d);
        if(j<4 && u-l>1.18){
          const q='VTB'.includes(type)?u-.136:l+.136;
          B(q-.038,.618,a,q+.038,d,b,cream);
          if('SLRVH'.includes(type)){
            B(l+.213,d-.362,a,u-.212,d,a+.339,oak);
            B(l+.182,d-.407,a+.339,u-.179,d,a+.389,concrete);
            if(type==='R'||type==='V')volumes(l+.248,d-.361,a+.389,.423);
          }
        }
      }
      if (j===0 && lo<.31 && ['wigwamen','terrace','kendal'].includes(style))
        lowRoom(left+r,right-r,a,b,kendalLow?d:1.033,style,k,i);
      if (tight) B(left + 0.05, -0.129, lo, left + 0.163, 0.068, hi, style === 'twins' ? cream : frame);
      if (railed && j + (first ? 1 : 0) > 0) {
        if (style === 'vincennes' && (k % 4 === 0 || k % 4 === 3)) continue;
        if(style==='terrace'&&i===1){
          if(!k){
            B(.014,-1.382,lo-.121,w-.013,.046,lo+.062,concrete);
            B(.026,-1.408,lo+.991,w-.024,-1.342,lo+1.099,graphite);
            panel(.013,w-.018,-1.367,lo+.053,lo+1.008,new M(0x233c52,-7));
            for(const x of [.047,w-.047])B(x-.035,-1.38,lo+.067,x+.034,.016,lo+1.103,navy);
          }
          for(const x of [left+.038,left+dx*.516])B(x-.024,-1.389,lo+.052,x+.024,-1.32,lo+1.058,navy);
          continue;
        }
        if (style === 'terrace' && k % 3 === 1) continue;
        balcony(left, right, lo, style === 'kendal' ? 1.13 : 1.382, concrete, frame, style === 'prii');
      }
    }
    if (
      style === 'seventyFour' ||
      style === 'theatre' ||
      style === 'office' ||
      style === 'twins' ||
      style === 'lodge'
    )
      B(0, -0.098, hi - 0.144, w, 0.079, hi, style === 'twins' ? band : frame);
  }
}
function highrise(p, options, z, h, number) {
  const [m, trim, n, pitch, entry, rails, style] = options;
  perimeter(p, (w, i) => edge(w, i, z, h, n, m, trim, pitch, entry, rails, style, number));
  crown(p, h, style === 'prii' ? white : lead, 0.151);
}
// 2025 Massing 360455 (25.10 m) overlays low parcel 360449 (5.60 m).
// The four-storey brick street wall is estimated from the operator gallery,
// https://www.50spadinaroad.com/gallery. Its setback follows the upper ring.
const upper50 = [
  [96.57, 920.82],
  [105.93, 920.79],
  [106.04, 966.12],
  [96.43, 966.09],
  [96.23, 965.72],
  [91.4, 965.72],
  [91.42, 966.6],
  [87.8, 966.61],
  [86.98, 948.29],
  [96.58, 948.31],
];
function twins(p) {
  // Two independent stepped volumes and a lower stair / lift link.
  for (const [a, b, h] of [
    [1144.02, 1168.76, 19.19],
    [1184.12, 1208.96, 18.42],
  ]) {
    highrise(
      [
        [90.71, a],
        [107.31, a],
        [107.38, b],
        [90.76, b],
      ],
      [graphite, cream, 2, 3.29, -1, [], 'office'],
      13.6,
      h,
      '',
    );
    roofUnit(97.47, (a + b) / 2, h, 5.17, 7.91, 1.16);
    for (let y = a + 0.62; y < b; y += 3.07) B(107.22, y, 13.53, 107.65, y + 0.14, h + 0.06, bronze);
  }
}
export function modern([id, h, name, p]) {
  const number = name.split(' ')[0].split('-')[0];
  if (id === 359917) h = 15.59; // photographed three-storey addition, absent in the 2025 base mass
  if (id === 360449) h = 13.22;
  if (id === 360460) h = 13.6;
  if (id === 359974) h = 60.19; // main stack below the 63.8 m elevator cap
  highrise(p, blocks[id], 0.103, h, number);
  forecourt(id, p, blocks[id][4]);
  if (id === 360449) {
    highrise(upper50, [graphite, zinc, 4, 3.39, -1, [], 'fiftyGlazed'], h, 25.12, '');

    roofUnit(101.4, 943.33, 25.13, 5.14, 11.7, 1.86);
  }
  if (id === 360460) twins(p);
  const roofs = {
    359917: [87.82, 782, 6.6, 3.35, 1.27],
    357485: [90.12, 855.82, 6.03, 7.09, 4.62],
    359912: [75.71, 880.82, 3.45, 2.91, 0.94],
    360456: [62.41, 929.56, 8.03, 6.11, 4.62],
    360491: [152, 951.7, 13.62, 7.23, 7.2],
    360162: [81.1, 984, 13.21, 8.78, 1.67],
    357483: [99, 1023.92, 4.12, 6.13, 5.17],
    359979: [97.23, 1083, 7.51, 20.61, 2.86],
    357484: [92.98, 1116.47, 13.96, 6.74, 5.5],
    356907: [157.3, 1204.6, 4.51, 8.56, 1.92],
    359974: [87.26, 1233.26, 7.86, 5.46, 3.61],
  };
  if (roofs[id]) {
    const [x, y, w, d, t] = roofs[id];
    if (t > 2.3) {
      B(x - w / 2, y - d / 2, h, x + w / 2, y + d / 2, h + t - 0.33, blocks[id][0]);
      B(
        x - w / 2 - 0.096,
        y - d / 2 - 0.097,
        h + t - 0.33,
        x + w / 2 + 0.076,
        y + d / 2 + 0.047,
        h + t,
        concrete,
      );
      for (let i = 0; i < 8; i++)
        B(
          x - w * 0.332,
          y - d * 0.5 - 0.071,
          h + 0.48 + i * 0.108,
          x + w * 0.336,
          y - d * 0.5 + 0.074,
          h + 0.526 + i * 0.108,
          lead,
        );
    } else roofUnit(x, y, h, w, d, t);
  }
  if (id === 357485) place(v(101.18, 852.37), Y, () => gardenPlaque(0, 0, 0.617, 3.05, 'COMMUNITY LIVING', navy));
  if (id === 359912)
    place(v(81.13, 886.37), X.scale(-1), () => {
      B(0.86, -0.54, 2.966, 7.7, 0.13, 3.581, lead);
      inscription('SPADINA THEATRE', 1.28, -0.562, 3.09, 5.97, 0.32, white);
      for (let j = 0; j < 3; j++) {
        const u = 8.28 + 1.53 * j;
        B(u, -0.112, 0.526, u + 1.31, 0.121, 2.53, graphite);
        panel(u + 0.074, u + 1.24, -0.129, 0.653, 2.41, [rust, navy, ochreTile][j]);
        inscription('AF', u + 0.188, -0.143, 1.494, 0.897, 0.534, cream);
      }
    });
  if (id === 360162) block(99.78, 993.21, 101.65, 996.45);
  if (id === 356907)
    place(v(140.23, 1195.53), Y.scale(-1), () => {
      // Rounded drop-off canopy on the inside of the L, carried on a pair of piers.
      rod(v(0, 0, 3.16), v(0, 0, 3.49), 3.19, chalk, 18);
      for (const x of [-1.84, 1.84]) rod(v(x, 0.28, 0.14), v(x, 0.28, 3.18), 0.122, concrete, 8);
      B(-2.06, 0, 3.17, 2.06, 8.7, 3.5, concrete);
    });
  if (id === 359974) {
    const z = h + 0.09;
    for (let j = 0; j < 28; j++) {
      const t = (Math.PI * j) / 14;
      place(v(87.29 + 5.93 * Math.cos(t), 1234.27 + 5.26 * Math.sin(t)), v(-Math.sin(t), Math.cos(t)), () => {
        B(-0.183, -0.183, z, 0.183, 0.176, z + 2.39, white);
        B(-0.73, -0.213, z + 2.39, 0.737, 0.214, z + 2.65, concrete);
      });
    }
  }
}
