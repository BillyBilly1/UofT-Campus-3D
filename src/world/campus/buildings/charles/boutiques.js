import { garment, folds, shoe, camel, blush, plum, jean } from '../bloor-mink/merchandise.js';
// Bloor south side between the Colonnade garage and St Thomas Street.
// The 111 footprint is in the street survey only (OSM way 204487086).
// The two display floors and a setback service storey are photo estimates.
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  quad,
  tri,
  panel,
  group,
  glazing,
  brass,
  lead,
  cream,
  inscription,
  lights,
  perimeter,
  crown,
  door,
  bronze,
  charcoal as ink,
} from './parts.js';
import { emitter } from '../design.js';
const chalk = new M(0xe3dcd0, 0.0214),
  limestone = new M(0xc4b6a1, 0.0214),
  wine = new M(0x732933, 0.451),
  berry = new M(0x813039, 0.46),
  garnet = new M(0x4e2026, 0.49),
  copper = new M(0xb58854, 0.39),
  concrete = new M(0x898887, 0.0214),
  gold = new M(0xf4cf8b, 1.24),
  warm = new M(0xffdda6, 1.67),
  green = new M(0x1b9063, 1.32),
  scarlet = new M(0xb72222, 1.32);
const pair = [-1, 1];
function watch(x,y,z,r,dial,strap){
  const c=v(x,y,z);
  for(const s of pair){
    const a=x-r*.354,b=x+r*.354;
    B(a,y+.013,z+r*(s<0?-1.71:.79),b,y+.068,z+r*(s<0?-.79:1.71),strap);
    for(let j=0;j<4;j++) {
      const t=z+s*r*(.921+j*.214);
      B(a,y-.014,t-r*.042,b,y+.015,t+r*.042,copper);
    }
  }
  rod(c,c.sub(Y.scale(.044)),r,brass,20);
  rod(c.sub(Y.scale(.044)),c.sub(Y.scale(.057)),r*.848,dial,20);
  const p=(i,k)=>v(x+r*k*Math.sin(i*Math.PI/6),y-.065,z+r*k*Math.cos(i*Math.PI/6));
  for(let j=0;j<12;j++)rod(p(j,.671),p(j,.808),.004,cream,4);
  for(const [i,k]of [[10,.498],[2,.728],[6,.719]])rod(p(i,0),p(i,k),i===6?.002:.004,i===6?berry:warm,4);
  rod(v(x+r*.97,y-.018,z),v(x+r*1.168,y-.018,z),r*.092,copper,6);
}
function watchDisplay(c,r,name){
  const width=Math.min(.497,r*.774),mat=name==='ROLEX'?green:name==='TUDOR'||name==='OMEGA'?scarlet:bronze;
  const dial=name==='TUDOR'?ink:name==='ROLEX'?bronze:name==='OMEGA'?wine:chalk;
  const accents=name==='OMEGA'?warm:gold;
  B(c-width,.642,.482,c+width,1.573,.999,bronze);
  B(c-width-.029,.616,.988,c+width+.029,1.606,1.072,copper);
  B(c-width,.631,1.073,c+width,1.602,1.101,cream);
  const positions=name==='ROLEX'?[[-.274,1.382],[.263,1.512]]:name==='TUDOR'?[[0,1.511]]:[[-.286,1.289],[0,1.562],[.286,1.289]];
  for(const [dx,z]of positions){
    const x=c+dx*width*1.956;
    B(x-.068,1.048,1.102,x+.068,1.254,z+.047,ink);
    watch(x,.986,z,name==='TUDOR'?.117:.093,dial,name==='TUDOR'?ink:copper);
  }
  panel(c-width,c+width,.627,1.101,1.869,glazing(-8));
  B(c-width,.623,1.856,c+width,1.522,1.873,glazing(-8));
  for(const s of pair) B(c+s*width-.011,.609,1.101,c+s*width+.011,.642,1.873,copper);
  const w=r*.812;
  B(c-w,2.366,.543,c+w,2.567,3.224,ink);
  B(c-w*.964,2.322,1.613,c+w*.964,2.393,3.19,mat);
  for(const k of pair)B(c+w*k-.016,2.293,.66,c+w*k+.016,2.337,3.122,accents);
  if(name==='TUDOR'){
    for(const s of pair) {
      const a=v(c+.265*s,2.227,2.706),b=v(c+.228*s,2.227,2.383);
      rod(a,b,.024,cream,5);rod(b,v(c,2.227,2.178),.024,cream,5);
      rod(v(c,2.227,2.644),a,.024,cream,5);
    }
  }else if(name==='OMEGA'){
    const p=t=>v(c+.27*Math.sin(t*.36),2.193,2.538+.261*Math.cos(t*.36));
    for(let j=-7;j<7;j++)rod(p(j),p(j+1),.033,cream,5);
    for(const t of pair)rod(p(7*t),v(c+.316*t,2.194,2.329),.033,cream,5);
  }else {
    for(let k=-2;k<=2;k++) {
      const h=2.731-.061*Math.abs(k);
      rod(v(c+k*.047,2.221,2.242),v(c+k*.107,2.221,h),.027,brass,6);
      rod(v(c+k*.107,2.215,h),v(c+k*.107,2.189,h),.048,brass,7);
    }
  }
  if(name)inscription(name,c-w*.83,2.249,1.847,w*1.66,name.length>7?.104:.131,cream);
}
function oxblood(a, b, z, h) {
  B(a, 0, z, b, 0.387, h, garnet);
  const cols = Math.ceil((b - a) / 0.249),
    rows = Math.ceil((h - z) / 0.388);
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = a + ((b - a) * i) / cols,
        y = z + ((h - z) * j) / rows;
      panel(
        x + 0.004,
        x + (b - a) / cols - 0.004,
        -0.029,
        y + 0.003,
        y + (h - z) / rows - 0.003,
        (i * 13 + j * 7) % 11 < 2 ? berry : wine,
      );
    }
}
function colonnadeEnd(w) {
  const left = 2.783,
    right = w - 0.25,
    entry = 4.192;
  oxblood(0, left, 0.186, 4.098);
  oxblood(right, w, 0.178, 4.111);
  oxblood(0, w, 4.066, 5.657);
  oxblood(0, 0.271, 5.657, 8.958);
  oxblood(w - 2.781, w, 5.657, 8.958);
  oxblood(0, w, 8.958, 9.751);
  for (const level of [0, 1]) {
    const l = level ? 0.271 : left,
      r = level ? w - 2.78 : right,
      z = level ? 5.659 : 0.189,
      h = level ? 8.947 : 4.077;
    B(l, -0.029, z - 0.077, r, 4.814, z + 0.041, limestone);
    B(l, 0.018, h - 0.031, r, 4.806, h + 0.046, chalk);
    panel(l, r, 4.804, z, h, level ? chalk : limestone);
    for (const s of [l, r]) B(s - 0.043, 0.112, z, s + 0.044, 4.814, h, wine);
    const a = level ? l : entry + 0.73;
    if (!level) {
      door((a + l) * 0.5, 1.41, z, a - l - 0.081, 3.31, copper);
      B(l, 1.36, 3.5, a, 1.616, h, bronze);
      B(a - 0.058, -0.029, z, a + 0.06, 1.494, h, copper);
      B(l - 0.011, -0.086, z, l + 0.122, 1.47, h, copper);
    }
    panel(a, r, 0.046, z + 0.04, h, glazing(-6));
    B(a + 0.08, 0.441, h - 0.072, r - 0.096, 0.524, h - 0.012, warm);
    for (let i = 0; i <= 3; i++) {
      const x = a + ((r - a) * i) / 3;
      B(x - 0.031, -0.028, z, x + 0.026, 0.086, h, copper);
    }
    // No people or mannequins. Timber shelves and folded fabric remain
    // visible behind both levels of glass even when the lights are off.
    for (let j = 0; j < 3; j++) {
      const c = a + ((r - a) * (j + 0.5)) / 3;
      B(c - 0.427, 1.003, z + 0.03, c + 0.428, 1.987, z + 0.62, chalk);
      if (j === level) {
        folds(c, 1.317, z + 0.62, [camel, cream, blush, plum, bronze]);
        folds(c, 1.694, z + 0.62, [jean, bronze, camel, chalk]);
      } else {
        garment(c, 1.536, z + 0.62, [camel, chalk, berry][j], level ? 'coat' : 'shirt', 1.123);
        shoe(c, 1.163, z + 0.62, bronze, 'low');
      }
      B(c - 0.514, 2.722, z + 0.081, c + 0.547, 2.912, h - 0.123, [copper, chalk, berry][j]);
      B(c - 0.326, 0.618, h - 0.088, c + 0.326, 1.496, h, warm);
    }
    emitter(v(w * 0.535, 1.753, h - 0.214), 5.2, 128, 0xffdaa3);
  }
  for (const [x, z] of [
    [0.464, 3.214],
    [w - 2.413, 7.466],
  ]) {
    inscription('LORO PIANA', x, -0.09, z, 2.06, 0.252, gold);
    for (const s of pair) {
      rod(v(x + 0.237, -0.089, z + 0.408), v(x + 0.236 + s * 0.137, -0.096, z + 0.568), 0.018, gold, 5);
    }
  }
  B(-0.08, -0.16, 9.582, w + 0.08, 0.393, 9.654, copper);
}
export function bloor111() {
  group('布洛尔西街一一一号 · 111 Bloor West / oxblood tile and two display levels');
  const p = [
    [1141.56, 589.83],
    [1151.18, 590.13],
    [1150.27, 617.21],
    [1140.64, 616.91],
  ];
  perimeter(p, (w, i) => {
    if (i === 2) return colonnadeEnd(w);
    if (i === 0) {
      panel(0, w, 0, 0.081, 9.694, concrete);
      B(0.611, -0.08, 0.132, 3.262, 0.065, 3.188, lead);
      for (let k = 0; k < 17; k++) panel(0.696, 3.185, -0.099, 0.228 + 0.166 * k, 0.261 + 0.166 * k, limestone);
      B(0.467, -0.536, 3.21, 3.394, 0.212, 3.367, bronze);
      for (let j = 0; j < 3; j++) lights(1.18 + j * 2.58, 2.953 + j * 2.58, 5.488, 7.813, 2, lead, -0.339, 0.51);
      return;
    }
    const a = i === 1 ? w - 3.538 : 0;
    panel(i === 1 ? 0 : 3.539, i === 1 ? a : w, 0, 0.092, 9.815, concrete);
    oxblood(a, a + 3.539, 0.169, 9.679);
    for (let j = 0; j < 6; j++) {
      const x = (i === 1 ? 0 : 3.539) + 3.825 * j;
      B(x, -0.056, 0.133, x + 0.089, 0.129, 9.772, limestone);
    }
    B(0.037, -0.092, 9.624, w + 0.07, 0.273, 9.833, lead);
  });
  crown(p, 9.775, lead, 0.246);
  const pent = [
    [1142.04, 590.31],
    [1150.76, 590.62],
    [1150.234, 606.493],
    [1141.614, 606.234],
  ];
  perimeter(pent, (w) => {
    panel(0, w, 0, 9.652, 12.84, ink);
    for (let j = 0; j < 9; j++) panel(0.517, w - 0.517, -0.081, 10.17 + j * 0.195, 10.252 + j * 0.195, concrete);
  });
  crown(pent, 12.971, lead);
  // Follow the slight rotation of the party walls. Preserve the public
  // passage east of the building and the narrow gap to the Colonnade.
  for (let i = 0; i < 27; i++) {
    const x = 1141.567 - i * 0.034,
      y = 590.044 + i;
    block(x, y, x + 9.532, y + 1.044);
  }
}
// A rounded reveal is cut through the cast-stone surround. Backing, lights
// and watch stands are behind the panes, with side returns at each radius.
function capsule(a, b, entry, name = '') {
  const c = (a + b) * 0.5,
    r = (b - a) * 0.378,
    corner = Math.min(0.625, r * 0.86);
  const lo = entry ? 0.174 : 0.469,
    hi = entry ? 3.935 : 3.621;
  const left = c - r,
    right = c + r;
  const frame = new M(0xbfae95, 0.36);
  function at(x, z, d) {
    return v(x, d, z);
  }
  B(a, -0.248, 0.164, left, 0.397, 5.004, chalk);
  B(right, -0.246, 0.164, b, 0.398, 5.004, chalk);
  B(left, -0.249, hi, right, 0.412, 5.004, chalk);
  if (!entry) B(left, -0.249, 0.128, right, 0.412, lo, chalk);
  for (const s of pair)
    for (const k of pair) {
      if (entry && k < 0) continue;
      const x = c + s * (r - corner),
        z = k > 0 ? hi - corner : lo + corner;
      const p = (i, d) =>
        at(x + s * corner * Math.cos((i * Math.PI) / 16), z + k * corner * Math.sin((i * Math.PI) / 16), d);
      const pivot = at(c + s * r, z + k * corner, -0.251);
      for (let i = 0; i < 8; i++) {
        const u = p(i, -0.251),
          q = p(i + 1, -0.251);
        if (s * k > 0) tri(pivot, q, u, chalk);
        else tri(pivot, u, q, chalk);
        const d = [u, q, p(i + 1, 0.402), p(i, 0.402)];
        quad(...(s * k > 0 ? d.reverse() : d), limestone);
        rod(p(i, 0.302), p(i + 1, 0.302), 0.032, frame, 5);
      }
    }
  const z = entry ? 0.187 : lo;
  B(left, 0.298, z - 0.025, right, 3.196, z + 0.023, limestone);
  B(left, 0.17, hi - 0.029, right, 3.211, hi + 0.03, cream);
  B(left, 3.188, z, right, 3.308, hi, limestone);
  for (const t of [left, right]) B(t - 0.032, 0.29, z, t + 0.032, 3.313, hi, bronze);
  if (entry) {
    door(c, 1.164, z, r * 1.94, 3.263, brass);
    panel(left, right, 1.179, 3.442, hi, glazing());
    for (let i = 0; i < 4; i++)
      B(left + 0.166, 0.014 + i * 0.342, hi - 0.034, right - 0.166, 0.076 + i * 0.342, hi + 0.03, warm);
    emitter(v(c, 0.442, 3.564), 4.488, 79, 0xffd39a);
  } else {
    panel(left, right, 0.328, z, hi, glazing());
    watchDisplay(c, r, name);
    B(left + 0.069, 0.422, hi - 0.101, right - 0.069, 1.912, hi - 0.067, warm);
    B(left + 0.205, -0.418, 4.015, right - 0.205, -0.249, 4.174, gold);
    for (const side of pair) {
      const x = c + side * (r + 0.163);
      B(x - 0.052, -0.383, 0.214, x + 0.052, -0.261, 0.288, warm);
    }
    B(left + 0.155, 0.433, hi - 0.173, right - 0.155, 0.51, hi - 0.097, warm);
    for (const sign of pair) {
      const x = c + sign * (r - 0.166);
      B(x - 0.018, 0.48, 0.733, x + 0.018, 0.517, 3.263, copper);
    }
  }
}
// The St Thomas return has alternating folds and flares between the
// shopfronts. Vary the section vertically rather than stamping a stripe.
function flutes(a, b) {
  const n = 32,
    h = 12;
  for (let j = 0; j < h; j++) {
    const t = (k, i) => {
      const f = k / h,
        u = i / n,
        z = 0.173 + 4.844 * f;
      const x = a + (b - a) * (u + 0.053 * Math.sin(u * Math.PI * 4) * Math.cos(Math.PI * f * 1.617));
      return v(x, -0.138 - (i % 2) * 0.107, z);
    };
    for (let i = 0; i < n; i++) quad(t(j, i), t(j, i + 1), t(j + 1, i + 1), t(j + 1, i), i % 2 ? chalk : limestone);
  }
}
function watchWall(a, b, name, layout, label) {
  const scale = (b - a) / layout.length;
  let start = -1;
  for (let i = 0; i < layout.length; i++) {
    const l = a + i * scale,
      r = l + scale;
    if (layout[i] === 'e' && start < 0) start = l;
    if (layout[i] === 'e' && layout[i + 1] === 'e') continue;
    const entry = start >= 0;
    capsule(entry ? start : l, r, entry, name);
    B(r - 0.029, -0.292, 0.159, r + 0.027, 0.013, 5.062, limestone);
    if (entry) {
      const c = (start + r) * 0.5;
      const width = name.length > 8 ? 3.278 : 1.17;
      inscription(name, c - width * 0.5, -0.321, 4.211, width, 0.228, label);
      if (name === 'ROLEX') {
        for (let k = -2; k <= 2; k++) {
          const h = 4.82 - 0.054 * Math.abs(k);
          rod(v(c + k * 0.041, -0.38, 4.515), v(c + k * 0.093, -0.383, h), 0.031, brass, 6);
        }
      }
    }
    start = -1;
  }
}
export function bloorWatchFront(w) {
  watchWall(0, 13.412, 'ROLEX', 'wweewww', green);
  flutes(13.412, 14.771);
  door(16.003, 0.671, 0.18, 2.297, 3.654, bronze);
  panel(14.782, 17.262, 0.688, 3.8, 5.004, glazing());
  B(14.777, -0.254, 3.844, 17.284, 0.716, 5.02, bronze);
  inscription('101', 15.579, -0.286, 4.111, 0.968, 0.407, gold);
  watchWall(17.28, 24.693, 'TUDOR', 'wew', scarlet);
  watchWall(24.693, w, 'ROYAL DE VERSAILLES', 'wweeww', bronze);
}
export function stThomasReturn(w) {
  flutes(0, 3.618);
  watchWall(3.618, 11.034, 'OMEGA', 'wew', scarlet);
  flutes(11.034, 18.717);
  capsule(18.717, 20.837, false);
  capsule(20.837, 22.997, false);
  flutes(22.997, w);
}
