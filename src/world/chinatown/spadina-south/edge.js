import {yardCover} from './yard-cover.js';
import {fashionHead} from './fashion-window.js';
import {fabrikPlant} from './richmond-plant.js';
import {studio401,studioGlass} from './richmond-gallery.js';
import {rowLotsById} from './market-row-site.js';
import {marketRow, marketRowWalk} from './market-row.js';
import {sqFacade} from './sq-terraces.js';
import {richmondHeritage} from './richmond-heritage.js';
import {richmondBlock,richmondCourt,richmondRoof,qrcTop} from './richmond-centre.js';
import {sohoFront,sohoGardens} from './soho-gardens.js';
import {huronReturn,huronYard} from './huron-sullivan.js';
import {augustaHouse,villaRoof} from './augusta-houses.js';
import {westCourts} from './dundas-courts.js';
import {westCourtyards} from './vanauley-walk.js';
import {textileStreet} from './queen-textiles.js';
import {sullivanEast} from './sullivan-east.js';
import { westShop } from './queen-west-glazing.js';
import { elder, elderCourt, elderRoof } from './elder.js';
import { reading, southReading, readingLane } from './reading.js';
import { fabrik } from './fabrik.js';
import { districtBase } from './district-lofts.js';
import { rear, westRoof } from './returns.js';
import { outerShops } from './outer-shops.js';
import { courtHouse } from './courts.js';
import { chamber, curved, mould, sill as ledge, paint } from './joinery.js';
import { ShapeUtils, Vector2 } from 'three';
import { group } from '../../../engine/geometry/context.js';
import {
  M,
  B,
  v,
  X,
  Y,
  Z,
  face,
  panel,
  quad,
  roofPanel,
  pole,
  rod,
  section,
  cast,
  tin,
  zinc,
  cream,
  iron,
  slate,
  oak,
  daylight,
  windowGlass,
  glass,
  letters,
} from './kit.js';
import { lots } from './plan.js';
import { shops } from './retail.js';
import { edgeLots } from './edge-plan.js';
import { street, shopsBySide, detail } from './edge-fronts.js';
export { edgeTrees, edgeRings } from './edge-plan.js';

const roof = new M(0x79736d, 0.141),
  membrane = new M(0xbbb6ae, 0.136),
  slateRoof = new M(0x7f5847, 0.145);
const rooms = [0x3f4851, 0x4b5458, 0x474748, 0x554e46].map((c) => new M(c, 0.3792));
const paving = new M(0xb5aba1, 0.0214),
  garden = new M(0x75864d, 0.0217);
const neighbours = [...edgeLots, ...lots.filter((a) => !a[2]).map(([i, h, , r]) => [i, h, r])].map(([i, h, r]) => {
  const x = r.map((a) => a[0]),
    y = r.map((a) => a[1]);
  return [i, h, r, Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)];
});
// Exclude hidden windows on party walls, retaining their full retaining face.
function abutment(id, x, y) {
  let top = 0;
  for (const [i, h, r, l, t, b, u] of neighbours) {
    if (id === i || h <= top || x < l || x > t || y < b || y > u) continue;
    let inner = false;
    for (let a = 0, j = r.length - 1; a < r.length; j = a++) {
      const [p, q] = r[a],
        [m, n] = r[j];
      if (q > y !== n > y && x < ((m - p) * (y - q)) / (n - q) + p) inner = !inner;
    }
    if (inner) top = h;
  }
  return top;
}
function gardenStreet() {
  group('菲比街北 前庭步道 · Phoebe north / front walks');
  for (const [left, right] of [
    [55.7, 66],
    [69.14, 151.62],
    [164.16, 236.95],
  ]) {
    const y = left < 100 ? -323.32 : -322.39;
    yardCover(left, -331.9, 0.101, right, y, 0.129, garden);
    const pitch = left < 100 ? 5.23 : 4.78;
    for (let x = left + 2.1; x < right - 1.4; x += pitch) {
      B(x, -332.97, 0.101, x + 1.17, y + 2.02, 0.136, paving);
      B(x - 0.17, -325.3, 0.126, x - 0.047, -323, 0.371, cast);
      for (let z of [0.416, 0.592]) rod(v(x - 0.109, -325.19, z), v(x - 0.109, -323.17, z), 0.033, iron, 5);
      for (let y of [-325.19, -323.17]) pole(x - 0.109, y, 0.36, 0.63, 0.045, iron, 5);
    }
  }
  group('菲比街南 工厂旧址前院 · Phoebe / former carriage works');
  for (const [x, y, r, t] of [
    [151.4, -377.63, 167.5, -347.49],
    [168.11, -386.36, 208.62, -379.26],
  ]) {
    B(x, y, 0.107, r, t, 0.13, garden);
    B(x, y, 0.126, r, y + 0.08, 0.193, cast);
  }
  elderCourt();
}
function fireEscape(side, h) {
  const x = side * 0.334;
  for (let j = 1; j < 6; j++) {
    const z = 4.06 + ((h - 4.23) * (j - 1)) / 6;
    const rise = (h - 4.23) / 6;
    B(x, -1.1, z - 0.117, x + 4.76, 0.013, z, iron);
    for (let i = 0; i < 6; i++) pole(x + i * 0.95, -1.04, z, z + 0.949, 0.029, iron, 4);
    for (let k of [0.41, 0.949]) rod(v(x, -1.04, z + k), v(x + 4.76, -1.04, z + k), 0.028, iron, 4);
    const s = j % 2 === 1 ? 1 : -1;
    for (let i = 0; i < 13; i++) {
      const u = x + 2.38 + s * (i - 6) * 0.248;
      B(u - 0.123, -0.954, z + (rise * i) / 13, u + 0.123, -0.108, z + (rise * i) / 13 + 0.049, tin);
    }
    for (let y of [-0.95, -0.134])
      rod(v(x + 2.38 - s * 1.66, y, z + 0.75), v(x + 2.38 + s * 1.66, y, z + rise + 0.75), 0.025, iron, 4);
  }
}
function rooftop(id, h, r, style) {
  if (id === 137123) return qrcTop(r, h);
  richmondRoof(id, h);
  // The white shop at 499 has a lower Queen cornice. Its setback
  // across the frontage starts on k5, well ahead of the rooftop plant.
  if (id === 136553) {
    const [a, b] = [r[5], r[6]];
    const s = 5.962 / Math.hypot(b[0] - a[0], b[1] - a[1]);
    const x = a[0] + (b[0] - a[0]) * s,
      y = a[1] + (b[1] - a[1]) * s;
    r = [...r.slice(0, 5), [a[0] + 0.005, a[1] - 3.401], [x + 0.011, y - 3.401], [x, y], b];
  }
  const tris = ShapeUtils.triangulateShape(
    r.map((a) => new Vector2(...a)),
    [],
  );
  let radius = 0,
    center;
  const cap = ['mill', 'glass', 'school', 'fashion'].includes(style) ? membrane : id === 137026 ? slateRoof : roof;
  for (const [i, j, k] of tris) {
    const a = v(...r[i], h),
      b = v(...r[j], h),
      c = v(...r[k], h);
    quad(a, b, c, c, cap);
    const l = a.sub(b).len(),
      t = b.sub(c).len(),
      e = c.sub(a).len();
    const f = b.sub(a).cross(c.sub(a)).z / (l + t + e);
    if (f > radius) {
      center = a
        .scale(t)
        .add(b.scale(e))
        .add(c.scale(l))
        .scale(1 / (l + t + e));
      radius = f;
    }
  }
  if(id===140760){villaRoof(h);return;}
  if([136497,136466,137003,136613,136456,136440,136558,136559,137121,137122,137123,137124,141409,141418,141032,141443,141442,141440,141434,140893,141029].includes(id))return;
  if(id===137508||id===137502||id===141449||id===141450)return;
  if (fabrikPlant(id,h) || elderRoof(id, h)) return;
  if (westRoof(id, h)) return;
  if (id === 137026) {
    const a = v(16.98, -556.34, h),
      b = v(44.72, -556.65, h),
      c = v(44.72, -545.8, h),
      d = v(16.95, -542.94, h);
    const near = v(17, -549.46, h + 1.49),
      far = v(44.7, -550.54, h + 1.49);
    quad(a, b, far, near, slateRoof);
    quad(near, far, c, d, slateRoof);
    quad(d, a, near, near, new M(0xb5916d, 0.0215));
    quad(b, c, far, far, slate);
    rod(near, far, 0.085, tin, 5);
    return;
  }
  if (id === 141695) {
    B(194.53, -461.98, h - 0.02, 228.4, -421.52, 15.2, slate);
    B(194.54, -461.86, 15.2, 228.2, -421.7, 15.31, garden);
    B(194.6, -442.59, 15.29, 219.84, -424.35, 18.45, tin);
    B(194.62, -442.52, 18.45, 219.78, -424.46, 18.59, membrane);
    B(194.92, -471.94, h + 0.03, 217.86, -463.16, h + 0.21, garden);
    for (let x = 195.34; x < 227.6; x += 1.84) panel(x, x + 1.77, -461.99, 11.38, 15.14, rooms[0]);
  }
  if (id === 137079) {
    B(79.41, -624, h + 0.03, 143.7, -608.47, h + 0.13, garden);
    for (let j = 0; j < 4; j++) B(81.71, -623 + j * 3.69, h + 0.115, 140.5, -622.24 + j * 3.69, h + 0.214, oak);
  }
  if (id === 136556 || id === 137013) {
    const left = id === 136556 ? -45.1 : 23.38,
      y = id === 136556 ? -634.7 : -656.33;
    for (let j = 0; j < 3; j++) {
      const x = left + j * 4.44;
      B(x, y, h - 0.03, x + 3.41, y + 6.6, h + 0.51, iron);
      for (let t = 0; t < 7; t++)
        quad(
          v(x, y + t * 0.927, h + 0.51),
          v(x + 3.36, y + t * 0.927, h + 0.51),
          v(x + 3.36, y + t * 0.927 + 0.9, h + 0.714),
          v(x, y + t * 0.927 + 0.9, h + 0.714),
          new M(0x43576a, 0.43),
        );
    }
  }
  if (radius < 1.1) return;
  const { x, y } = center,
    s = Math.min(radius * 0.64, style === 'row' ? 0.34 : 1.81);
  B(x - s, y - 0.62 * s, h - 0.021, x + s, y + 0.62 * s, h + 0.832, style === 'row' ? slate : tin);
  for (let j = 0; j < 3; j++)
    panel(x - s + 0.08, x + s - 0.08, y - 0.621 * s - 0.015, h + 0.27 + 0.131 * j, h + 0.333 + 0.131 * j, iron);
  B(x - s - 0.04, y - 0.62 * s - 0.044, h + 0.831, x + s + 0.04, y + 0.62 * s + 0.041, h + 0.926, slate);
  pole(x, y, h + 0.916, h + 1.11, 0.44 * s, iron, 7);
}
// Each visible glass ribbon has returns and a separate rear, floor and lintel.
// Merge the spandrels between abutting walls within the same exposed storey.
function returns(w, h, levels, bays, style, skin, exposure) {
  const band = style === 'glass',
    pitch = w / bays,
    floor = h / levels;
  const gaps = Array.from({ length: bays }, (_, i) => exposure((i + 0.5) / bays));
  const margin = pitch * (band ? 0.056 : style === 'sash' || style === 'row' ? 0.212 : 0.14);
  const rise = band ? 0.114 : 0.21;
  if (gaps.every((y) => y > h - 0.46) || w < 1.49 || style === 'park') {
    panel(0, w, 0, 0, h, skin);
    return;
  }
  for (let j = 0; j < levels; j++) {
    const b = j * floor,
      t = b + floor;
    if (gaps.every((y) => y > t - 0.38)) {
      panel(0, w, 0, b, t, skin);
      continue;
    }
    const sill = b + floor * rise,
      head = t - floor * (band ? 0.076 : 0.16);
    panel(0, w, 0, b, sill, skin);
    panel(0, w, 0, head, t, band ? iron : skin);
    let first;
    for (let i = 0; i <= bays; i++) {
      if (i < bays && gaps[i] < head) {
        first ??= i;
        continue;
      }
      if (first !== undefined) {
        const l = first * pitch,
          r = i * pitch;
        const depth = band ? 1.861 : 1.298;
        chamber(l, r, sill, head, 0, depth, cast, rooms[(j + first) % 4], zinc, slate);
        panel(l, r, 0.167, sill, head, windowGlass);
        mould(l, r, 0.091, 0.183, head - 0.476, head - 0.429, band ? tin : iron);
        mould(l, r, -0.082, 0.178, sill - 0.084, sill + 0.019, band ? zinc : cast);
        if (!band) mould(l, r, -0.037, 0.056, head, head + 0.092, cast);
        panel(l, l + margin, 0, sill, head, skin);
        panel(r - margin, r, 0, sill, head, skin);
        for (let q = first; q < i; q++) {
          const x = q * pitch,
            m = x + pitch * 0.5;
          if (q > first) panel(x - margin, x + margin, 0, sill, head, skin);
          const a = x + margin,
            b = x + pitch - margin;
          if (margin > 0.082) {
            face(v(a, 0, sill), Y.scale(0.167), Z.scale(head - sill), skin);
            face(v(b, 0.167, sill), Y.scale(-0.167), Z.scale(head - sill), skin);
          }
          mould(m - 0.021, m + 0.021, 0.106, 0.176, sill, head, band ? zinc : iron);
          const blind = [0.119, 0.23, 0.51, 0.16, 0.077][(j + 2 * q) % 5];
          panel(a + 0.041, b - 0.06, 0.586, head - (head - sill) * blind, head, (j + q) % 2 ? tin : cast);
          if ((j + q) % 4 === 2 && pitch > 2) {
            mould(m - 0.437, m + 0.427, 0.853, 1.154, sill, sill + 0.345, oak);
            panel(m - 0.357, m + 0.376, 0.839, sill + 0.131, sill + 0.156, zinc);
            panel(a + 0.094, b - 0.113, 1.056, head - 0.322, head - 0.237, daylight);
          }
          if (q > first && q % 2 === 0) face(v(x, 0.162, sill), Y.scale(depth - 0.162), Z.scale(head - sill), slate);
        }
        first = undefined;
      }
      if (i < bays) panel(i * pitch, (i + 1) * pitch, 0, sill, head, skin);
    }
  }
}
function windows(w, h, start, n, bays, style, skin, exposure, high, artsCentre = false,lotLane=false,bulwerNine=false,fashion130=false) {
  if (!high) return returns(w, h, n, bays, style, skin, exposure);

  if (!n) return;
  const floor = (h - start) / n;
  const pitch = w / bays,
    vertical = style === 'fashion',
    band = style === 'glass',
    row = style === 'row' || style === 'court';
  const workshop = ['mill', 'works', 'school'].includes(style);
  for (let i = 0; i < bays; i++) {
    const l = i * pitch,
      r = l + pitch,
      x = (l + r) / 2;
    const behind = exposure((i + 0.5) / bays);
    const margin = pitch * (row ? 0.232 : band ? 0.064 : vertical ? 0.114 : workshop ? 0.136 : 0.219);
    const a = l + margin,
      b = r - margin;
    if (behind >= h - 0.17 || pitch < 1.22 || floor < 1.95 || style === 'park') {
      panel(l, r, 0, start, h, skin);
      continue;
    }
    if (vertical && high) {
      B(l - 0.13, -0.23, start, l + 0.13, 0.03, h + 0.291, skin);
      for (const s of [-0.08, 0.08]) panel(l + s - 0.026, l + s + 0.026, -0.238, start + 0.08, h + 0.187, cast);
      quad(
        v(l - 0.164, -0.241, h + 0.23),
        v(l + 0.164, -0.241, h + 0.23),
        v(l, -0.241, h + 0.573),
        v(l, -0.241, h + 0.573),
        cream,
      );
    }
    for (let j = 0; j < n; j++) {
      const z = start + j * floor,
        t = z + floor;
      if (behind > t - 0.31) {
        panel(l, r, 0, z, t, skin);
        continue;
      }
      const door = row && high && j === 0 && i % 2 === 0;
      const sill = door ? 0.183 : z + floor * (band ? 0.117 : workshop ? 0.208 : 0.239);
      const isArch=fashion130&&!j;
      const top = t - floor * (isArch ? .292 : vertical ? 0.183 : band ? 0.069 : 0.164);
      const trim = vertical ? cream : workshop ? cast : tin;
      const deep = workshop ? 1.864 : 1.514;
      panel(l, r, 0, z, sill, skin);
      panel(l, a, 0, sill, top, skin);
      panel(b, r, 0, sill, top, skin);
      if(isArch){
        panel(l,a,0,top,t,skin);
        panel(b,r,0,top,t,skin);
        fashionHead(a,b,top,t,deep,skin,rooms[i%4]);
      }else panel(l, r, 0, top, t, band ? iron : skin);
      face(v(a, 0, sill), Y.scale(deep), Z.scale(top - sill), skin);
      face(v(b, deep, sill), Y.scale(-deep), Z.scale(top - sill), skin);
      roofPanel(a, b, 0, deep, sill, trim);
      if(isArch){
        face(v(a,0,top),Y.scale(deep),Z.scale(t-top),skin);
        face(v(b,deep,top),Y.scale(-deep),Z.scale(t-top),skin);
      }else face(v(a, deep, top), X.scale(b - a), Y.scale(-deep), slate);
      const room = rooms[(j + i) % 4];
      panel(a, b, deep, sill, top, room);
      if (door) {
        const trim = [oak, iron, slate][i % 3];
        mould(a, b, 0.056, 0.212, 0.151, 0.97, trim);
        mould(a, a + 0.116, 0.056, 0.212, 0.951, top, trim);
        mould(b - 0.116, b, 0.056, 0.212, 0.951, top, trim);
        panel(a + 0.113, b - 0.113, 0.153, 0.955, top, windowGlass);
        mould(a, b, 0.064, 0.217, top - 0.133, top, trim);
        B(x + 0.296, 0.023, 0.921, x + 0.371, 0.07, 1.056, tin);
        B(x - 0.838, -0.756, 0.134, x + 0.838, 0.051, 0.231, cast);
        B(x - 0.872, -0.634, 2.447, x + 0.872, 0.053, 2.538, slate);
        continue;
      }
      if (artsCentre) {
        studioGlass(a,b,sill,top,i,j);
        curved(a-.064,b+.064,top-.137,.139,-.074,.091,.148,skin,cast,11);
        for(const ratio of [.284,.512]){
          const p=sill+(top-sill)*ratio;
          B(a,.019,p-.018,b,.113,p+.017,iron);
        }
        for(const ratio of [.125,.375,.625,.875]){
          const x=a+(b-a)*ratio;
          B(x-.013,.042,sill,x+.013,.101,top-.504,iron);
        }
      }
      else if (high || band) panel(a, b, 0.094, sill, top, windowGlass);
      const bars = (vertical || workshop) && high ? 3 : 1;
      for (let k = 1; k <= bars; k++) {
        const p = a + (k * (b - a)) / (bars + 1);
        mould(p - 0.032, p + 0.032, 0.012, 0.113, sill, top, iron);
      }
      mould(a, b, 0.015, 0.102, top - 0.509, top - 0.459, iron);
      ledge(a, b, sill, vertical ? cream : cast, 0.162);
      if(bulwerNine){
        // Over the central service entry on Bulwer. Do not subdivide
        // the lower roll-up or infer additional street entrances.
        const trim=i<=2?oak:i>=6?cast:iron;
        if(i===0||i===3||i===4||i===7){
          const drop=i===3?.719:i===7?.981:i===4?.219:.498;
          panel(a+.022,b-.017,.446,top-drop,top,i===3||i===7?cream:slate);
          B(a+.023,.41,top-drop-.031,b-.018,.48,top-drop+.008,iron);
        }
        if(i===2||i===5||i===8){
          const q=i===2?x+.117:x-.121;
          B(q-.093,.669,sill,q+.104,1.465,top,trim);
          panel(q+.112,b-.042,1.434,sill+.292,top-.262,i===5?oak:cream);
          B(a+.042,.845,sill,q-.082,1.388,sill+.375,slate);
        }else{
          B(a+.076,.763,sill,b-.099,1.302,sill+.268,trim);
          if(i===1||i===6){
            const q=a+.303;
            pole(q,1.043,sill+.267,sill+.917,.021,zinc,6);
            rod(v(q,1.043,sill+.824),v(q,1.043,sill+1.061),.189,daylight,8,.092);
          }else if(i===4)B(x-.329,.989,sill+.264,x+.344,1.218,sill+.693,slate);
        }
      }else if(lotLane&&(j===3||j===4)){
        // The alley reveals the shallow ends of the live/work units
        // above the loading bays. Use separate offsets for each suite.
        const open=(j===3?[1,2,5,6,7,11,12,14]:[0,2,3,6,8,9,10,13]).includes(i);
        const p=a+pitch*(open?.492:j===3?.314:.632);
        B(p-.053,.525,sill,p+.057,1.511,top,open?iron:oak);
        if(open){
          B(p+.077,1.193,sill,b-.082,1.471,sill+.714,j===4?oak:cast);
          panel(a+.033,p-.058,.566,top-.357,top,cream);
        }else{
          panel(a+.032,p-.07,.642,sill+.541,top,cast);
          panel(p+.071,b-.052,1.484,sill+.092,top-.073,slate);
        }
      }else if(lotLane&&j<3){
        const div=i===1||i===3||i===7||i===10||i===13;
        const p=div?a+.32*pitch:b-.269*pitch;
        B(p-.047,.66,sill,p+.056,1.517,top,div?oak:cast);
        if(div){
          panel(a+.054,p-.048,1.48,sill+.286,top-.177,slate);
          if((i===3||i===10||i===13)&&j<2){
            const u=p+.674;
            B(u-.391,.952,sill+(j===1?.264:.457),u+.391,1.337,sill+1.171,j===1?cream:oak);
            for(let k=0;k<3;k++)
              panel(u-.354,u+.353,.946,sill+.541+k*.192,sill+.701+k*.192,iron);
            B(u-.087,1.163,sill+1.163,u+.083,1.238,sill+1.438,zinc);
            B(u-.301,1.099,sill+1.363,u+.304,1.219,sill+1.694,slate);
          }
          B(p+.084,.797,sill,b-.039,1.512,sill+(j===1?.266:.459),j===2?cast:slate);
        }else{
          const drop=i===2||i===8?.674:j===1?.261:.492;
          panel(a+.016,p-.011,.446,top-(top-sill)*drop,top,cream);
          panel(p+.064,b-.034,1.489,sill+.373,top-.126,oak);
        }
      }else if(artsCentre) studio401(a,b,sill,top,i,j);
      else if (workshop || band) {
        const cut = 0.261 + [0.123, 0.417, 0.098, 0.254, 0.513][(i + j * 2) % 5];
        panel(a + 0.034, b - 0.066, 0.475, top - cut, top, cream);
        mould(a + 0.03, b - 0.034, 0.431, 0.519, top - cut - 0.022, top - cut + 0.017, tin);
        mould(a + 0.082, b - 0.081, 0.893, 1.276, sill, sill + 0.183, oak);
        if (i % 2 === j % 2 && b - a > 1.22) {
          B(x - 0.337, 0.992, sill + 0.165, x + 0.331, 1.107, sill + 0.675, iron);
          panel(x - 0.311, x + 0.309, 0.976, sill + 0.192, sill + 0.638, paint(0x546a76, 0.41));
        }
        B(a + 0.151, 0.657, top - 0.286, b - 0.159, 0.816, top - 0.224, daylight);
      } else if (top - sill > 0.78) {
        for (let j = 0; j < 3; j++) {
          const u = i % 2 ? a + 0.051 + j * 0.084 : b - 0.129 - j * 0.084;
          panel(u, u + 0.082, 0.492 + 0.043 * (j % 2), sill, top, cream);
        }
        mould(x - 0.24, x + 0.231, 0.724, 1.118, sill, sill + 0.161, oak);
        pole(x, 1.018, sill + 0.157, sill + 0.492, 0.146, iron, 7);
      }
      if (high || workshop) panel(a - 0.061, b + 0.061, -0.057, sill - 0.105, sill, trim);
      if (high && workshop) panel(a, b, 0.043, sill + 0.422, sill + 0.451, iron);
      if (high && vertical) panel(a - 0.046, b + 0.046, -0.086, top, top + 0.107, cream);
    }
    if (style === 'row' && high && i % 2 === 0 && i + 1 < bays) {
      const a = v(l, -0.027, h - 0.012),
        b = v(r + pitch, -0.027, h - 0.012),
        c = v(r, -0.029, h + 1.455);
      const beam = Y.scale(5.619);
      quad(a, b, c, c, skin);
      quad(a, c, c.add(beam), a.add(beam), slateRoof);
      quad(c, b, b.add(beam), c.add(beam), slateRoof);
      rod(a, c, 0.054, cream, 4);
      rod(b, c, 0.054, cream, 4);
      B(r - 0.581, 2.61, h, r - 0.302, 3.19, h + 2.11, skin);
    }
  }
}
function parcel([id, h, r]) {
  const [levels, color, style, cn, en] = detail[id],
    skin = new M(color, ['school', 'glass', 'park'].includes(style) ? 0.0214 : 0.0215);
  group((cn ? '士巴丹拿南侧 ' + cn : '皇后西街外侧 ' + id) + ' · ' + (en || 'Queen West surrounding block ' + id));
  rooftop(id, h, r, style);
  if (id === 136623) southWing();
  for (let k = 0; k < r.length; k++) {
    const a = v(...r[k]),
      b = v(...r[(k + 1) % r.length]);
    const axis = b.sub(a),
      w = axis.len();
    if (w < 0.003) continue;
    const normal = axis.cross(Z).unit();
    const exposure = (f) => {
      const p = a.add(axis.scale(f)).add(normal.scale(0.326));
      return abutment(id, p.x, p.y);
    };
    section(a, b, (w) => {
      if(richmondHeritage(id,k,w,h)||richmondBlock(id,k,w,h)||sohoFront(id,k,w,h))return;
      if(huronReturn(id,k,w,h))return;
      if(augustaHouse(id,k,w,h)||westCourts(id,k,w,h)||sqFacade(id,k,w,h))return;
      if (textileStreet(id,k,w,h)||sullivanEast(id,k,w,h))return;
      if (westShop(id, k, w, h)) return;
      if ((id === 141414 || id === 141415) && elder(id, k, w, h)) return;
      if (id === 136623 && k === 0) return reading(w, h);
      if (id === 136623 && k === 1) return readingLane(w, h);
      if (fabrik(id, k, w, h)) return;
      if (courtHouse(id, k, w, h, exposure)) return;
      if (rear(id, k, w, h, exposure)) return;
      const key = id + '/' + k;
      const store = street[key],
        light = shopsBySide[key];
      const lower = !store && !light && districtBase(id, k, w, h / levels, skin);
      const front = store || light;
      const highlight =
        front ||
        (style === 'court' &&
          w > 2.8 &&
          (id === 140763
            ? normal.x < -0.8
            : id === 140710 || id === 140706
              ? normal.y < -0.8
              : id === 140705
                ? normal.x > 0.8
                : normal.y > 0.8)) ||
        (id === 140332 && (normal.y < -0.8 || normal.x > 0.8)) ||
        (id === 140876 && normal.y < -0.7) ||
        (id === 137079 && k === 19);
      const start = front
        ? levels === 1
          ? h
          : style === 'fashion'
            ? 4.168
            : style === 'mill'
              ? 3.909
              : Math.min(3.73, h - 0.224)
        : 0;
      if (store) shops(w, start, store, id, skin);
      const full = light && outerShops(key, w, start, light, h, skin);
      if (front) {
        const setBack = normal.y < -0.8 && a.y > -475 && a.y < -463 ? 7.45 : id === 137036 && k === 2 ? 8.04 : 1.33;
        B(0, -setBack, 0.113, w, 0.117, 0.138, paving);
        for (let u = 1.96; u < w; u += 1.96) roofPanel(u - 0.012, u + 0.012, -setBack, 0, 0.14, cast);
      }
      if (full) return;
      const pitch =
        style === 'glass' ? 3.61 : style === 'court' ? 2.55 : style === 'row' ? 2.43 : style === 'sash' ? 2.85 : 4.12;
      const count = store ? { 137026: 4, 137007: 8, 136556: 7, 137013: 7 }[id] : Math.max(1, Math.round(w / pitch));
      windows(
        w,
        h,
        lower ? h / levels : start,
        levels - (front || lower ? 1 : 0),
        count,
        style,
        skin,
        exposure,
        highlight || lower,
        id === 137079 && k === 19,
        id === 136986 && k === 0,
        id === 141422 && k === 7,
        id===136556&&k===1,
      );
      if (w < 0.42) return;
      if (id === 137013 && k === 2) fireEscape(w, h);
      if (id === 137079 && k === 19) {
        B(w - 15.07, -0.944, 3.268, w - 8.51, -0.02, 3.959, iron);
        letters('401 RICHMOND', w - 11.79, -0.957, 3.611, 5.149, 0.409, cream);
      }
      if (id === 137026 && k === 5) letters('161', w * 0.5, -0.157, h - 0.347, 1.438, 0.412, iron);
      if (highlight || style === 'mill') {
        B(0.01, -0.127, h - 0.196, w - 0.01, 0.116, h + 0.013, style === 'strip' ? slate : cast);
        B(0.009, -0.204, h - 0.028, w - 0.009, 0.178, h + 0.046, tin);
        if (style === 'fashion') {
          B(0.01, -0.15, h - 0.675, w - 0.01, 0.012, h - 0.472, cream);
          for (let p = 0.126; p < w; p += 0.295) B(p - 0.061, -0.201, h - 0.487, p + 0.061, -0.12, h - 0.254, skin);
        }
      } else panel(0, w, -0.041, h - 0.114, h, tin);
    });
  }
}
export function queenEdges() {
  for (const lot of edgeLots) {
    if(rowLotsById.has(lot[0])) marketRow(...lot);
    else parcel(lot);
  }
  marketRowWalk();
  gardenStreet();
  westCourtyards();
  huronYard();
  richmondCourt();
  sohoGardens();
}

// Municipal 3D Massing OID 136621 and 136622 have the same geometry.
// The southern wing shares a party wall and render group with 136623.
// The new Spadina pavement extends to -714 and meets these thresholds.
function southWing() {
  const r = [
    [-22.56, -713.25],
    [-22.32, -686.64],
    [-31.65, -686.59],
    [-31.66, -688.12],
    [-66.9, -687.86],
    [-67.12, -712.93],
  ];
  const h = 26.16,
    skin = paint(0xb07950, 0.0215);
  rooftop(136621, h, r, 'mill');
  for (let k = 0; k < r.length; k++) {
    if (k === 1) continue;
    section(v(...r[k]), v(...r[(k + 1) % r.length]), (w) => {
      if (k === 0) {
        southReading(w, h);
      } else if (w > 3) windows(w, h, 0, 7, Math.max(1, Math.round(w / 4.34)), 'mill', skin, () => 0, false);
      else panel(0, w, 0, 0, h, skin);
    });
  }
}
