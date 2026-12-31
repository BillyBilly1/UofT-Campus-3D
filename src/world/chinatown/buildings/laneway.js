import { replacedAxisContext } from './axis-context.js';
import { arcyReturn } from "../spadina-south/darcy-75.js";
import { mccaulLofts } from './mccaul-193.js';
import { alignDundas, kensingtonEnd } from '../spadina-south/dundas-west.js';
import { courtFront } from '../spadina-south/darcy-houses.js';
import { dragonWest } from '../spadina-south/dragon-condos.js';
import {northShop} from './spadina-north-door.js';
import { dragonSpadina } from './dragon-city.js';
import { V } from '../../../engine/geometry/math.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, face, pole, rod, quad } from '../core/geometry.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { litSection as section, lamp as emitLight } from '../streets/furnishings/lighting.js';
import { brick, concrete } from './china-blocks.js';
import { rainpipe, serviceDoor } from './china-return.js';
import { roof, frontage } from './laneway-envelope.js';

const soot = new M(0x383632, 0.18);
const metal = new M(0x898982, 0.357);
const lintel = new M(0xbaab94, 0.0212);
const aluminium = new M(0xb3b2aa, 0.428);
const zinc = new M(0x626463, 0.38);
const lead = new M(0x4c5051, 0.31);
const lamp = new M(0xf7ebca, 1.42);
const plinth = concrete(0x7a736a);
const paints = [0x743e32, 0x3c514a, 0x45515d, 0x857663, 0x6d6559, 0x66514a, 0x97775b];
const cloth = [0x735941, 0x7e473b, 0x725341, 0x38604e, 0x4b5062, 0x765442];
const trim = [0x58483d, 0xb6ad9d, 0x4f4942, 0xd0c4ae, 0x413d37];

function electrical(x, seed) {
  // Cast service box, two conduit risers, isolator and reader.
  B(x - 0.174, -0.133, 1.191, x + 0.221, 0.026, 1.703, zinc);
  B(x - 0.157, -0.154, 1.224, x + 0.201, -0.112, 1.687, metal);
  B(x - 0.082, -0.162, 1.272, x + 0.046, -0.134, 1.321, new M(seed % 2 ? 0xd9b354 : 0xa4946e));
  B(x + 0.118, -0.18, 1.275, x + 0.152, -0.146, 1.38, lead);
  for (let i = 0; i < 2; i++) {
    const t = x - 0.082 + 0.194 * i;
    pole(t, -0.064, 0.221, 3.064, 0.029, metal, 6);
    for (const z of [0.523, 1.832, 2.794]) B(t - 0.043, -0.096, z, t + 0.043, 0.019, z + 0.038, lead);
  }
  rod(new V(x + 0.061, -0.221, 1.509), new V(x + 0.061, -0.146, 1.509), 0.089, lead, 10);
  rod(new V(x + 0.061, -0.231, 1.509), new V(x + 0.061, -0.216, 1.509), 0.061, aluminium, 10);
}

// A sectional loading door has solid slats with projecting side runners
// and a drain lip. Keep everything within the surveyed backing wall.
function shutter(l, r, high, seed) {
  const rail = new M(seed % 2 ? 0x696965 : 0x5d625d, 0.29);
  B(l - 0.082, -0.077, 0.093, r + 0.082, 0.031, high + 0.034, soot);
  const count = Math.ceil((high - 0.114) / 0.139);
  const rise = (high - 0.114) / count;
  for (let i = 0; i < count; i++) {
    const z = 0.114 + i * rise;
    face(new V(l, -0.108, z), X.scale(r - l), Z.scale(rise - 0.011), rail);
    face(new V(l, -0.11, z + rise - 0.011), X.scale(r - l), new V(0, 0.031, 0.009), metal);
  }
  for (const x of [l, r]) {
    B(x - 0.047, -0.147, 0.092, x + 0.047, -0.013, high + 0.091, zinc);
    B(x - 0.048, -0.159, 0.097, x + 0.048, -0.128, 0.365, new M(0xbca365));
    for (const z of [0.408, 1.11, 1.952]) B(x - 0.014, -0.158, z, x + 0.016, -0.146, z + 0.029, aluminium);
  }
  B(l - 0.112, -0.287, high - 0.038, r + 0.112, 0.052, high + 0.191, zinc);
  B(l - 0.096, -0.301, high + 0.122, r + 0.096, 0.046, high + 0.182, metal);
  const c = (l + r) / 2;
  B(c - 0.178, -0.142, 0.297, c + 0.178, -0.087, 0.365, soot);
  B(c - 0.134, -0.167, 0.351, c + 0.134, -0.115, 0.399, metal);
  B(l - 0.124, -0.193, 0.066, r + 0.124, 0.121, 0.139, plinth);
}

function rack(x, z, d, seed) {
  const colors = [0x705443, 0x886454, 0xa68966, 0x8b7757, 0x84694d];
  face(new V(x, d, z), X.scale(0.723), Z.scale(0.041), lead);
  face(new V(x, d, z + 0.041), X.scale(0.723), Y.scale(0.25), zinc);
  for (let i = 0; i < 3; i++) {
    const l = x + 0.014 + 0.236 * i,
      h = z + 0.218 + ((seed + i) % 3) * 0.056;
    const carton = new M(colors[(seed + 2 * i) % 5]);
    face(new V(l, d + 0.023, z + 0.043), X.scale(0.217), Z.scale(h - z - 0.043), carton);
    face(new V(l + 0.217, d + 0.023, z + 0.043), Y.scale(0.204), Z.scale(h - z - 0.043), carton);
    face(new V(l + 0.039, d + 0.017, z + 0.12), X.scale(0.088), Z.scale(0.041), lintel);
  }
}

function awning(l, r, z, seed) {
  const fabric = new M(cloth[seed % cloth.length], 0.169);
  const left = new V(l, -0.067, z);
  const angle = new V(0, -0.667, -0.268);
  const span = X.scale(r - l);
  face(left, angle, span, fabric);
  face(left.add(angle).sub(Z.scale(0.146)), span, Z.scale(0.147), fabric);
  face(left.add(angle).sub(Z.scale(0.148)), span, Z.scale(0.022), lintel);
  for (const x of [l + 0.092, r - 0.092]) {
    rod(new V(x, -0.719, z - 0.26), new V(x, -0.044, z - 0.644), 0.017, metal, 5);
  }
  B(l - 0.057, -0.128, z - 0.041, r + 0.057, 0.044, z + 0.054, lead);
}

function display(a, b, base, top, seed) {
  const c = (a + b) / 2;
  if (seed % 4 === 0) {
    for (let j = 0; j < 3; j++) rack(a + 0.071, base + 0.053 + j * 0.438, 0.352, seed + j);
    return;
  }
  if (seed % 4 === 1) {
    const wood = new M(0x8d6345, 0.221);
    B(a + 0.127, 0.286, base + 0.173, b - 0.119, 0.732, base + 0.238, wood);
    B(a + 0.193, 0.321, base, a + 0.268, 0.708, base + 0.173, lead);
    B(b - 0.278, 0.321, base, b - 0.198, 0.708, base + 0.173, lead);
    B(c - 0.133, 0.427, base + 0.239, c + 0.133, 0.552, base + 0.366, lintel);
    face(new V(c - 0.34, 0.586, base + 0.487), X.scale(0.674), Z.scale(0.687), new M(cloth[seed % 6]));
    for (let i = 0; i < 4; i++)
      face(new V(c - 0.245, 0.578, base + 0.573 + i * 0.14), X.scale(i % 2 ? 0.41 : 0.263), Z.scale(0.039), lintel);
    return;
  }
  if (seed % 4 === 2) {
    for (let j = 0; j < 2; j++) {
      const z = base + 0.092 + j * 0.478;
      B(a + 0.038, 0.276, z, b - 0.051, 0.723, z + 0.05, zinc);
      for (let i = 0; i < 5; i++) {
        const x = a + 0.161 + (i * (b - a - 0.354)) / 4,
          t = z + 0.257 + ((i + j) % 3) * 0.061;
        const paint = new M(cloth[(seed + i + 3 * j) % 6]);
        B(x - 0.076, 0.345, z + 0.049, x + 0.079, 0.507, t, paint);
        face(new V(x - 0.063, 0.338, t - 0.117), X.scale(0.121), Z.scale(0.064), lintel);
      }
    }
    return;
  }
  for (let i = 0; i < 6; i++) {
    const x = a + 0.109 + (i * (b - a - 0.219)) / 6;
    face(
      new V(x, 0.653, base + 0.024),
      X.scale((b - a - 0.196) / 6),
      new V(0, 0.074, top - base - 0.044),
      new M(i % 2 ? 0x958773 : 0xb5aa8d),
    );
  }
  B(c - 0.27, 0.292, base + 0.102, c + 0.251, 0.518, base + 0.166, new M(cloth[seed % 6]));
}

function shopDoor(l, r, h, skin, seed, open) {
  const x = (l + r) * 0.5;
  const a = x - 0.871,
    b = x + 0.871;
  if (!open) return utilityBay(l, r, 0, h, skin, seed, false);
  face(new V(l, 0, 0), X.scale(a - l), Z.scale(h), skin);
  face(new V(b, 0, 0), X.scale(r - b), Z.scale(h), skin);
  face(new V(a, 0, 2.604), X.scale(b - a), Z.scale(h - 2.604), skin);
  face(new V(a, 0.859, 0.142), X.scale(b - a), Z.scale(2.47), new M(0x5f5342, 0.37924));
  for (const t of [a, b]) B(t - 0.033, -0.08, 0.13, t + 0.031, 0.872, 2.656, zinc);
  B(a, -0.122, 0.046, b, 0.877, 0.165, plinth);
  B(a, -0.061, 2.545, b, 0.876, 2.627, zinc);
  face(new V(a, 0.018, 0.148), X.scale(b - a), Z.scale(2.439), glazing());
  for (const t of [a + 0.056, x, b - 0.056]) B(t - 0.035, -0.069, 0.161, t + 0.035, 0.071, 2.555, lead);
  for (const z of [0.164, 1.052, 2.257]) B(a, -0.054, z, b, 0.057, z + 0.059, lead);
  for (const t of [x - 0.128, x + 0.128]) B(t - 0.019, -0.119, 0.823, t + 0.017, -0.055, 1.381, aluminium);
  face(new V(x + 0.296, -0.031, 1.348), X.scale(0.321), Z.scale(0.398), lintel);
  for (let i = 0; i < 4; i++) face(new V(x + 0.342, -0.038, 1.429 + i * 0.061), X.scale(0.229), Z.scale(0.023), lead);
  B(l + 0.071, -0.297, 2.628, r - 0.071, 0.083, Math.min(h - 0.112, 3.124), new M(cloth[seed % 6]));
  B(a + 0.167, -0.238, 2.612, b - 0.167, -0.136, 2.639, lamp);
}

function ventBay(w, h, m) {
  face(new V(), X.scale(w), Z.scale(h), m);
  if (h < 3.36) return;
  const x = w * 0.5,
    z = Math.min(3.36, h - 0.862);
  B(x - 0.33, -0.063, z, x + 0.33, 0.084, z + 0.512, soot);
  for (let i = 0; i < 6; i++)
    face(new V(x - 0.309, -0.113, z + 0.022 + i * 0.078), X.scale(0.618), new V(0, 0.046, 0.074), metal);
  if (h > 5.1) rainpipe(w - 0.206, h - 0.198, 0.382);
  B(0, -0.097, h - 0.112, w, 0.034, h + 0.026, zinc);
}

function windowCell(l, r, z, h, skin, seed, depth, store, upstairs, warehouse,serviceRoom=-1) {
  const center = (l + r) * 0.5;
  const radius = (r - l) * (store ? 0.422 : warehouse ? 0.242 : 0.243 + 0.034 * (seed % 4));
  const a = center - radius,
    b = center + radius;
  const base = store ? z + 0.541 : z + h * 0.273,
    top = z + h * (store ? 0.811 : 0.799);
  const frame = new M(trim[seed % trim.length], 0.274);
  const glass = glazing(store ? shopPane : upperPane);
  const tint = new M([0x414345, 0x52514a, 0x40464a, 0x514b44][seed % 4], 0.3791 + 0.00001 * (seed % 64));
  if (depth) {
    face(new V(l, 0, z), X.scale(a - l), Z.scale(h), skin);
    face(new V(b, 0, z), X.scale(r - b), Z.scale(h), skin);
    face(new V(a, 0, z), X.scale(b - a), Z.scale(base - z), skin);
    face(new V(a, 0, top), X.scale(b - a), Z.scale(z + h - top), skin);
    face(new V(a, 0, base), Y.scale(depth), Z.scale(top - base), plinth);
    face(new V(b, 0, base), Z.scale(top - base), Y.scale(depth), plinth);
    face(new V(a, 0, base), X.scale(b - a), Y.scale(depth), lintel);
    face(new V(a, 0, top), Y.scale(depth), X.scale(b - a), soot);
    face(new V(a, depth, base), X.scale(b - a), Z.scale(top - base), tint);
    face(new V(a, 0.038, base), X.scale(b - a), Z.scale(top - base), glass);
    if (store || (warehouse && seed % 3 === 1)) {
      display(a, b, base, top, seed);
    } else if (serviceRoom>=0 && !upstairs && serviceRoom!==1 && serviceRoom!==7){
      // Cut the lower blind short in the occupied service bays.
      const low=top-(serviceRoom===3?.382:.164);
      face(new V(a,.217,low),X.scale(b-a),Z.scale(top-low),lintel);
      B(a+.009,.191,low-.024,b-.013,.26,low+.016,zinc);
    } else if (seed % 3 !== 1) {
      const low = top - (top - base) * (0.173 + 0.123 * (seed % 5));
      face(new V(a, 0.203, low), X.scale(b - a), Z.scale(top - low), new M(seed % 3 === 0 ? 0xab9d81 : 0x9d9587, 0.21));
      face(new V(a, 0.178, low), X.scale(b - a), Z.scale(0.038), lead);
      for (let i = low + 0.099; i < top - 0.05; i += 0.099)
        face(new V(a, 0.194, i), X.scale(b - a), new V(0, 0.008, 0.016), lintel);
    } else {
      for (let i = 0; i < 4; i++) {
        face(
          new V(b - 0.391 + i * 0.086, i % 2 ? 0.286 : 0.214, base + 0.047),
          new V(0.086, i % 2 ? -0.072 : 0.072, 0),
          Z.scale(top - base - 0.047),
          i % 2 ? lintel : plinth,
        );
      }
    }
    if(serviceRoom>=0&&!store&&depth>.68&&b-a>1.02){
      const right=serviceRoom===1||serviceRoom===4;
      const p=right?b-.218:a+.212;
      B(p-.074,.432,base,p+.073,depth,top,right?zinc:soot);
      B(a+.048,.561,base,b-.062,depth,base+.27,right?lead:lintel);
      if(serviceRoom===2||serviceRoom===5){
        B(center-.262,.427,base+.263,center+.242,.742,base+.694,metal);
        B(center-.177,.421,base+.462,center+.117,.438,base+.524,soot);
      }
      if(!upstairs){
        const u=right?a+.279:b-.254;
        B(u-.147,.431,base+.262,u+.154,.647,base+.873,aluminium);
        B(u-.128,.417,base+.384,u+.139,.449,base+.762,plinth);
        for(const z of [.538,.731])B(u-.058,.391,base+z,u+.072,.437,base+z+.022,zinc);
        B(a+.126,.476,top-.178,b-.142,depth,top-.126,zinc);
        B(a+.172,.491,top-.209,b-.188,.602,top-.175,lamp);
      }
      if(upstairs&&serviceRoom>=4){
        const p=serviceRoom===4?b-.422:a+.393;
        B(p-.137,.386,base+.267,p+.146,.69,top-.201,zinc);
        for(let y=base+.38;y<top-.49;y+=.32)
          B(p-.116,.371,y,p+.127,.391,y+.213,soot);
      }else if(!upstairs&&serviceRoom!==2&&serviceRoom!==5){
        const q=right?center+.109:center-.142;
        B(q-.259,.559,base+.261,q+.261,.81,base+.771,soot);
        B(q-.228,.552,base+.337,q+.226,.578,base+.71,metal);
        B(q-.233,.491,base+.764,q+.24,.836,base+.821,lintel);
        B(q-.159,.567,base+.819,q+.083,.729,base+.897,zinc);
        if(serviceRoom===3||serviceRoom===6){
          B(q-.042,.554,base+.897,q+.081,.706,base+1.189,aluminium);
          B(q-.009,.581,base+1.174,q+.043,.663,base+1.304,lead);
        }
      }
      if(!upstairs&&serviceRoom===1){
        B(l+.087,-.102,1.071,l+.407,.037,1.594,metal);
        B(l+.14,-.129,1.312,l+.34,-.094,1.537,soot);
        pole(l+.159,-.063,1.542,h-.092,.019,zinc,5);
      }
    }
    if (store) {
      face(new V(a + 0.085, 0.339, top - 0.164), Y.scale(0.201), X.scale(b - a - 0.17), lamp);
      B(a + 0.053, -0.081, base + 0.23, b - 0.053, -0.047, base + 0.32, new M(cloth[seed % cloth.length]));
      if (seed % 3) awning(l + 0.094, r - 0.094, top + 0.212, seed);
      else {
        B(l + 0.077, -0.227, top + 0.098, r - 0.077, 0.036, top + 0.446, new M(cloth[seed % 6]));
        B(l + 0.063, -0.267, top + 0.444, r - 0.063, 0.061, top + 0.507, metal);
      }
    }
  } else {
    face(new V(l, 0, z), X.scale(r - l), Z.scale(h), skin);
    face(new V(a, -0.028, base), X.scale(b - a), Z.scale(top - base), tint);
  }
  const y = depth ? -0.013 : -0.052;
  for (const x of [a, b, center]) B(x - 0.031, y - 0.061, base, x + 0.031, 0.053, top, frame);
  const t = top - (top - base) * (seed % 3 === 2 ? 0.329 : 0.451);
  B(a, y - 0.047, t, b, 0.056, t + 0.043, frame);
  B(a - 0.104, -0.142, base - 0.086, b + 0.104, 0.084, base + 0.023, lintel);
  B(a - 0.108, -0.083, top - 0.021, b + 0.108, 0.027, top + 0.107, warehouse ? skin : lintel);
  if ((warehouse && seed % 3 === 1) || (!upstairs && !store && seed % 4 !== 0)) {
    // Painted iron security bars with two anchor rails.
    const span = b - a - 0.19;
    const count = Math.max(2, Math.ceil(span / 0.179));
    for (let i = 0; i <= count; i++) {
      const x = a + 0.095 + (i * span) / count;
      face(new V(x, -0.11, base + 0.036), X.scale(0.022), Z.scale(top - base - 0.039), lead);
    }
    for (const z of [base + 0.163, top - 0.163]) B(a - 0.043, -0.127, z, b + 0.043, -0.077, z + 0.029, lead);
  }
}

function utilityBay(l, r, z, h, skin, seed, wide,id) {
  face(new V(l, 0, z), X.scale(r - l), Z.scale(h), skin);
  const x = (l + r) / 2;
  if (wide) shutter(l + 0.327, r - 0.327, Math.min(3.618, h - 0.276), seed);
  else {
    serviceDoor(x - 0.546, id===141343?0x445661:paints[seed % paints.length]);
    if(id===141343||id===141354){
      for(const p of [x-.624,x+.58])B(p,-.129,.179,p+.049,.021,2.509,zinc);
      B(x-.542,-.112,.283,x+.559,-.083,.428,aluminium);
      if(id===141343){
        B(x-.168,-.123,1.291,x+.263,-.082,2.013,zinc);
        B(x-.129,-.131,1.333,x+.225,-.117,1.967,soot);
        B(x-.127,-.137,1.592,x+.228,-.114,1.621,metal);
      }else{
        B(x-.741,-.306,2.443,x+.795,.121,2.543,soot);
        for(const p of [x-.693,x+.706])B(p,-.229,2.204,p+.042,.024,2.466,zinc);
      }
    }
    if (r - l > 2.42 && h > 3.078 && seed % 3 !== 0) electrical(r - 0.349, seed);
  }
  const top = Math.min(h - 0.127, wide ? 3.954 : 2.817);
  B(x - 0.168, -0.125, top - 0.048, x + 0.168, 0.067, top + 0.071, lead);
  B(x - 0.151, -0.13, top - 0.041, x + 0.151, -0.044, top + 0.013, lamp);
  emitLight(x, -0.161, top - 0.097, 4.78, 3.89, 0xffd9af);
}

function loadingFront(site, w, skin, k) {
  const { height, id } = site;
  const { covered, pocket, road } = k;
  const warehouse =
    !road && (height < 5.86 || [141335, 141336, 141323, 141324, 141330, 140870, 140897, 141317].includes(id));
  const floors =
    id === 141317 ? 4 : id === 140619 ? 2 : Math.max(1, Math.round((height - 0.248) / (warehouse ? 3.653 : 3.397)));
  const columns = Math.max(
    1,
    Math.round(w / (id === 141317 && road ? 2.288 : warehouse ? 3.816 : 2.874 + (id % 4) * 0.244)),
  );
  const span = w / columns;
  // A real shopfront keeps a full transom above a standard pedestrian door.
  const ground = floors === 1 ? height : Math.min(height - (floors - 1) * 2.621, Math.max(3.2, height / floors + 0.32));
  const rise = (height - ground) / Math.max(1, floors - 1);
  const entrance = Math.min(columns - 1, Math.floor(columns * (((id % 5) + 1) / 7)));
  const seed = (id * 13 + Math.round(Math.abs(k.midpoint.x + k.midpoint.y) * 3)) >>> 0;
  for (let i = 0; i < columns; i++) {
    const l = i * span,
      r = l + span,
      station = (i + 0.5) / columns;
    const neighbour = covered(station);
    const indent = neighbour < 0.16 && pocket(station, 0.438 * span, 0.879) ? 0.874 : 0;
    for (let j = 0; j < floors; j++) {
      const z = j === 0 ? 0 : ground + rise * (j - 1),
        h = j === 0 ? ground : rise;
      const v = seed + i * 7 + j * 11;
      if (neighbour > z + 0.216 || h < 2.431) {
        face(new V(l, 0, z), X.scale(span), Z.scale(h), skin);
      } else if (j === 0 && (i === entrance || (warehouse && i % 4 === 2)) && h > 2.879) {
        if (road && span > 2.158) shopDoor(l, r, h, skin, v, indent);
        else utilityBay(l, r, z, h, skin, v, warehouse && span > 2.864 && i % 3 !== 0,id);
      } else {
        windowCell(l,r,z,h,skin,v,indent,j===0&&road,j>0,warehouse,id===141354&&j<2?i:-1);
        if (j === 0) B(l, -0.047, 0.021, r, 0.026, 0.367, plinth);
      }
    }
    if (neighbour < 0.22 && i % 3 === 2) {
      const x = l + 0.019;
      B(x - 0.071, -0.083, 0.215, x + 0.086, 0.026, height - 0.047, skin);
      B(x - 0.095, -0.119, 0.073, x + 0.115, 0.046, 0.482, plinth);
    }
  }
  if (w > 3.76 && covered(0.986) < 0.25) rainpipe(w - 0.157, height - 0.126, 0.39);
  if (height > 4.124) {
    const h = floors === 1 ? height - 0.246 : ground - 0.128;
    B(0, -0.076, h, w, 0.028, h + 0.116, warehouse ? skin : lintel);
    face(new V(0.022, -0.086, h - 0.038), X.scale(w - 0.048), Z.scale(0.031), soot);
  }
  B(0.004, -0.128, height - 0.161, w - 0.003, 0.167, height - 0.027, lintel);
  B(0.003, -0.146, height - 0.044, w - 0.004, 0.183, height + 0.036, zinc);
}

// At skyline distances broad slab lines and the continuous glass between
// them are more important than sub-pixel hardware. This covers all faces,
// including side walls which are not oriented towards either intersection.
function upperStoreys(site, w, skin, k) {
  const { id, height: h } = site;
  const rich = k.distance < 55;
  const tower = h > 17;
  const span = Math.max(1, Math.round(w / (tower ? 3.096 : 2.806)));
  const floors = Math.max(1, Math.round((h - 0.361) / (tower ? 3.436 : 3.145)));
  const step = (h - 0.143) / floors;
  const seed = id + Math.round(Math.abs(k.midpoint.x - k.midpoint.y));
  face(new V(), X.scale(w), Z.scale(h), skin);
  if (k.covered(0.5) >= h && k.covered(0.13) >= h && k.covered(0.87) >= h) return;
  if (tower) {
    for (let i = 0; i <= span; i++) {
      const x = (i * (w - 0.102)) / span;
      face(new V(x, -0.131, 0.058), X.scale(0.102), Z.scale(h - 0.131), lead);
    }
    for (let j = 0; j < floors; j++) {
      const z = step * j;
      face(new V(0, -0.081, z + step - 0.773), X.scale(w), Z.scale(0.627), new M(0xb1aaa0));
      if (rich) {
        face(new V(0, -0.132, z + step - 0.218), X.scale(w), Z.scale(0.085), metal);
        for (let i = 0; i < span; i++) {
          const x = (w * i) / span;
          face(
            new V(x + 0.122, -0.038, z + 0.589),
            X.scale(w / span - 0.254),
            Z.scale(step - 1.427),
            new M(
              [0x4a5c66, 0x50595d, 0x404a4c, 0x56676f][(seed + j + i) % 4],
              0.3791 + ((seed + i * j) % 64) * 0.00001,
            ),
          );
        }
      }
    }
    face(new V(0, -0.158, h - 0.882), X.scale(w), Z.scale(0.878), aluminium);
    return;
  }
  for (let j = 0; j < floors; j++) {
    for (let i = 0; i < span; i++) {
      const station = (i + 0.5) / span;
      if (k.covered(station) > step * j + 0.063) continue;
      const door = j === 0 && i === seed % span && step > 2.582;
      const l = (w * (i + 0.196)) / span,
        r = (w * (i + 0.766)) / span;
      const z = door ? 0.171 : step * (j + 0.222);
      const t = step * (j + 0.824);
      const v = seed + j * 17 + i * 29;
      const tint = new M(
        door ? 0x53463b : [0x3d4950, 0x475556, 0x42403b, 0x4f5957][v % 4],
        0.3791 + (v % 64) * 0.00001,
      );
      face(new V(l, -0.047, z), X.scale(r - l), Z.scale(t - z), tint);
      face(new V(l - 0.094, -0.111, z - 0.048), X.scale(r - l + 0.188), Z.scale(0.099), lintel);
      if (rich) {
        const c = (l + r) / 2;
        face(new V(c - 0.024, -0.091, z), X.scale(0.048), Z.scale(t - z), lead);
        face(new V(l - 0.073, -0.094, t), X.scale(r - l + 0.146), Z.scale(0.127), lintel);
        face(new V(l, -0.076, t - 0.441), X.scale(r - l), Z.scale(0.037), lead);
        if (door) B(l - 0.13, -0.449, t + 0.114, r + 0.124, 0.046, t + 0.237, zinc);
      }
    }
  }
  if (rich) B(0.008, -0.128, h - 0.12, w - 0.009, 0.036, h + 0.037, zinc);
}

export function lanewayBlock(site, sites) {
  // Keep the source sites in the adjacency table and the colour stream.
  // The measured podium replaces the old solid at the RCMI entrance,
  // eastern court stair at 361 University and 525 University soffit.
  if (replacedAxisContext(site, scene.campusContext)) return;
  if (site.id >= 141764 && site.id <= 141768) return mccaulLofts(site);
  site = alignDundas(site);
  const { id, height, ring, paint } = site;
  const high = height > 17;
  const colors = [0x986449, 0x8b5542, 0xbe986d, 0x775244, 0xaa734e, 0x965d4e, 0x8f4b37, 0x9c8875, 0xa4886a];
  const special = {
    140671: 0x9f7869,
    141317: 0xaf825d,
    141330: 0x817c73,
    141323: 0x8d705c,
    141318: 0x935747,
    141325: 0x815445,
    141302: 0xb28c67,
  };
  const facade = height < 5 ? concrete(special[id] || 0x988e80) : brick(special[id] || colors[id % colors.length]);
  const skin = high && site.near > 22 ? paint || new M(0x687883, 0.358) : facade;
  roof(site);
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i],
      b = ring[(i + 1) % ring.length];
    const d = b.sub(a).len();
    if (d < 0.005) continue;
    // Short returns beside the one-storey additions on Kensington.
    if ((+id===140130 && [0,1,22].includes(i)) || (+id===140624 && [0,1,2,3,18,19,20].includes(i))) {
      face(a,b.sub(a),Z.scale(+id===140130?3.86:3.725),skin);
      continue;
    }
    if (d < 1.57 || height < 2.664) {
      face(a, b.sub(a), Z.scale(height), skin);
      continue;
    }
    const k = frontage(site, sites, a, b);
    section(a, b, (w) => {
      if (+id === 141296 && arcyReturn(i,w,height,k,skin)) return;
      if (kensingtonEnd(site,k,w,height) || dragonWest(+id,i,d,height) || courtFront(+id,i,w,height,k)) return;
      if ((id === 140619 || id === 140647) && k.normal.x > .99 && k.midpoint.x > -26) northShop(id,w,height,skin);
      else if (id === 140671 && k.normal.x > 0.98 && k.midpoint.x > -26) dragonSpadina(w);
      else if (k.distance < 16 && w > 2.148 && height < 32) {
        loadingFront(site, w, skin, k);
        if (id === 141317 && k.normal.x < -0.92) {
          for (let j = 0; j < Math.ceil(w / 1.126); j++) {
            const x = (w * j) / Math.ceil(w / 1.126);
            B(x - 0.04, -0.214, 3.136, x + 0.04, 0.031, height + 0.089, new M(0xa39c88, 0.373));
          }
          B(0, -0.216, 3.181, w, 0.026, 3.643, new M(0xbf9345, 0.185));
        }
      } else if (k.distance < 16 && w <= 2.148 && k.covered(0.5) < 0.27) ventBay(w, height, skin);
      else upperStoreys(site, w, skin, k);
    });
  }
}
