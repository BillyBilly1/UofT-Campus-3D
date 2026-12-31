import {yardEdges} from '../spadina-north/annex-yards.js';
import { parlour, returnDepth, openingStyle, livingBay, houseHardware } from '../spadina-north/room-fittings.js';
import { walmerLight } from './north-infill.js';
import { historicalPorch, northReturnBeds } from '../spadina-north/court-entries.js';
import { dupontRecess } from '../spadina-north/paired-vestibules.js';
import { dualFront } from './perimeter-detail.js';
import { northWalmer, blueBrick } from '../spadina-north/walmer-history.js';
import { dividedEntry, coveredPair } from '../spadina-north/spadina-semis.js';
import { dupontJoinery } from './spadina-stoops.js';
import { connection, reach } from '../spadina-north/walks.js';
import { apron, bracket, coursedPlinth } from '../spadina-north/joinery.js';
import { Z, entrance, gable, sash, oriel } from '../spadina-north/parts.js';
import { pitched } from '../spadina-north/roofs.js';
import { frontBed } from '../spadina-north/verandah.js';
import { residence } from '../spadina-north/houses.js';
import { madison as hcd } from '../spadina-north/madison.js';
// Street-facing returns are explicitly selected from the survey. A code
// addresses ONE facet, not one house. A stepped bay and a recessed porch
// frequently stand on separate wall planes of the same semi-detached pair.
// p porch, d door, b three-sided bay, a segmental head, t triplet, s sash.
import {
  B,
  M,
  v,
  quad,
  rod,
  group,
  panel,
  plate,
  perimeter,
  label,
  plant,
  iron,
  ink,
  stone,
  cream,
  chalk,
  slate,
  oak,
  bronze,
  lead,
  concrete,
  clay,
  lamp,
  pair,
} from '../buildings/axis-north/fabric.js';
import { facades, stepDepth } from './plan.js';
import { lots } from './lots.js';
import {
  strawberry,
  plum,
  ochre,
  sandBrick,
  coal,
  shale,
  olive,
  roof,
  limestone,
  tar,
  turf,
  lightwell,
  stack,
  dormer,
  rear,
} from './details.js';

const pine = new M(0x294837, 0.27),
  brick = new M(0x9c543f, 0.0215),
  cinnamon = new M(0x8c543e, 0.0215),
  charcoal = new M(0x4a4c54, 0.31),
  umber = new M(0x60423a, 0.0215),
  grey = new M(0x948b7f, 0.0215);
// OID, civic number(s), wall, trim, storeys,
// roof eave rectangle and ridge rise, dormer index. Indexed front bays are in plan.js.
const spadina = [
  [359820, '160–162', plum, cream, 3, [93, 1460.3, 110.21, 1471.91, 2.31], 10],
  [357611, '164–166A', grey, slate, 4, null],
  [357603, '168–170', brick, chalk, 2, null],
  [357644, '172–174', strawberry, limestone, 2, [100.81, 1505.32, 112.92, 1518.72, 2.39], 0],
  [359821, '176–178', ochre, cream, 2, [97.17, 1520.53, 110.66, 1533.61, 2.894], 7],
  [357700, '180–182', umber, olive, 2, [100.13, 1535.72, 110.75, 1549.8, 2.714], 11],
  [357727, '184–186', plum, chalk, 2, [100.94, 1551.49, 111.15, 1565.27, 2.62], 7],
  [357072, '201–203', brick, olive, 2, [138.24, 1461.17, 156.97, 1471.16, 2.38], 1],
  [357056, '205–209', cinnamon, cream, 2, [136.59, 1474.52, 151.97, 1488.41, 3.16], 10],
  [357101, '211–215', plum, limestone, 3, [138.51, 1490.12, 153.11, 1502.39, 2.35], 9],
  [359817, '217–219', strawberry, pine, 2, [138.89, 1505.07, 151.49, 1518.92, 2.265], 2],
  [357109, '221–223', clay, chalk, 2, [138.94, 1520.19, 152.02, 1534.53, 2.901], 11],
  [357194, '225–227', brick, cream, 2, [138.752, 1536.2, 148.729, 1549.76, 2.182], 7],
  [358474, '196–198', ochre, ink, 2, [104.97, 1702.02, 113.54, 1710.76, 1.926]],
  [356330, '200–202', plum, cream, 2, [100.72, 1715.04, 114.65, 1720.93, 2.016]],
  [356326, '204–206', brick, chalk, 2, [101.27, 1724.73, 114.63, 1729.38, 1.993]],
];
const walmer = [
  [357783, '159–161', cinnamon, stone, 2, [45, 1459.79, 56.34, 1467.96, 2.318], 3],
  [357737, '163', brick, chalk, 2, [48.16, 1469.99, 62.19, 1479.31, 2.213]],
  [357805, '167', strawberry, chalk, 2, [48.57, 1483.26, 62.91, 1491.21, 3.027], 1],
  [357954, '169', blueBrick, charcoal, 2, [45.65, 1492.29, 56.41, 1499.34, 2.089]],
  [357903, '171', brick, olive, 2, [45.43, 1501.82, 56.54, 1509.19, 2.627]],
  [357876, '173', cinnamon, limestone, 2, [45.42, 1510.53, 58.02, 1517.73, 2.361]],
  [357970, '175', plum, chalk, 2, [45.29, 1518.76, 56.34, 1525.94, 2.279], 0],
  [359822, '177', brick, cream, 2, [44.95, 1527.57, 56.62, 1534.73, 2.838]],
  [357724, '179–181', clay, ink, 2, [45.56, 1536.43, 55.03, 1549.93, 2.58], 11],
  [357718, '183–185', umber, cream, 2, [45.6, 1552.04, 55.06, 1565.19, 2.339], 6],
];
const madison = [
  [357151, '162', brick, cream, 2, [191.78, 1461.12, 204.15, 1472.66, 2.051], 7],
  [357349, '164', strawberry, olive, 2, [196.96, 1476.83, 202.44, 1486.14, 2.847]],
  [357168, '166–168', sandBrick, ink, 3, null],
  [357398, '170', brick, chalk, 2, [194.1, 1504.82, 207.99, 1510.9, 2.719], 8],
  [357399, '172', plum, limestone, 2, [193.93, 1512.6, 208.13, 1518.95, 2.474], 5],
  [357125, '174–176', ochre, olive, 2, [194.39, 1520.09, 205.96, 1533.76, 2.603], 14],
  [357207, '178–180', clay, cream, 2, [196.61, 1535.91, 207.15, 1549.39, 2.596], 12],
  [357118, '182–184', plum, cream, 2, [196.85, 1551.05, 207.2, 1565.19, 1.939]],
];
const dupont = [[359818, '245–241', cinnamon, chalk, 2, [167, 1551.49, 180.63, 1561.26, 2.647], 9]];

function entry(a, b, z, t, wall, frame, deep, number, small, facet) {
  const x = (a + b) / 2,
    r = Math.min((b - a) * 0.372, 0.674),
    w = Math.min((b - a) * 0.454, 1.064),
    d = stepDepth(deep, small),
    head = Math.min(z + 2.396, t - 0.114);
  panel(a, x - r, 0, z, t, wall);
  panel(x + r, b, 0, z, t, wall);
  panel(x - r, x + r, 0, head, t, wall);
  const pairFront = facet.id === 357072 || facet.id === 357700;
  const detailed =
    historicalPorch(facet.id, x, r, z, head, number) || dupontRecess(facet, x, r, z, head, number, deep);
  if (pairFront) dividedEntry(facet.id, x, r, z, head - z, number, deep);
  else if (!detailed) entrance(x, 0, z, r * 2, head - z, deep ? pine : oak, '', [357603,357194].includes(facet.id)?+number:0);
  for (const a of [x - r, x + r]) {
    B(a - 0.084, -0.099, z, a + 0.084, 0.113, head + 0.023, frame);
    B(a - 0.109, -0.114, z, a + 0.109, 0.152, z + 0.224, limestone);
    B(a - 0.107, -0.145, head - 0.157, a + 0.107, 0.129, head, frame);
  }
  B(x - r - 0.132, -0.169, head - 0.038, x + r + 0.132, 0.133, head + 0.062, limestone);
  if (number && !pairFront && !detailed) {
    B(x - r - 0.196, facet.id===357737?-.127:-0.044, z + 1.217, x - r + 0.109, -0.007, z + 1.431, iron);
    label(number, x - r - 0.041, facet.id===357737?-.139:-0.057, z + 1.271, 0.28, 0.09, chalk);
  }
  if (facet.id === 357644 && facet.i === 0) {
    // Less than one metre to the pedestrian strip. The paired stoop is
    // recessed into the adjacent facet; this leaf gets just a stone sill.
    B(x - w, -0.354, 0.121, x + w, 0.091, z, limestone);
    B(x - w - 0.031, -0.38, 0.272, x + w + 0.031, 0.117, z + 0.016, stone);
    B(x - w - 0.115, -0.385, head + 0.07, x + w + 0.115, 0.092, head + 0.212, frame);
    connection(facet.id, facet.a, facet.k, x, 1.782, 0.311, 0.183);
    return;
  }
  B(x - w, -d, 0.11, x + w, 0.098, z, limestone);
  const count = small ? 3 : 4;
  connection(facet.id, facet.a, facet.k, x, w * 1.789, d + count * 0.263 - 0.044, 0.183);
  for (let j = 0; j < count; j++) {
    const y = -d - 0.263 * (j + 1),
      h = z - ((j + 1) * (z - 0.137)) / (count + 1);
    B(x - w, y, 0.103, x + w, y + 0.267, h, concrete);
    panel(x - w, x + w, y - 0.006, h - 0.054, h - 0.004, stone);
  }
  for (const s of pair) {
    const u = x + s * (w - 0.073);
    B(u - 0.021, -d - 0.254 * count, 0.151, u + 0.021, -d - 0.254 * count + 0.059, 1.141, iron);
    B(u - 0.025, -d, z, u + 0.025, -d + 0.047, z + 0.895, iron);
    rod(v(u, -d - 0.254 * count, 1.12), v(u, -d, z + 0.895), 0.032, iron, 5);
  }
  houseHardware(facet.id,x,r,z,head,number);
  if([357700,357072,359820,356330].includes(facet.id)){
    for(const s of pair){
      const f=x+s*(w-.073);
      B(f-.044,-d,z+.859,f+.044,.023,z+.912,iron);
      B(f-.064,-d-.043,z-.006,f+.064,-d+.081,z+.082,stone);
    }
  }
  if (deep && pairFront) return coveredPair(facet.id, x, w, z, t, d, wall, frame);
  if (deep && facet.id !== 357954 && facet.id !== 359822 && facet.id !== 357970) {
    for (const s of pair) {
      const u = x + s * (w - 0.097);
      B(u - 0.104, -d, z, u + 0.104, -d + 0.203, z + 0.573, wall);
      B(u - 0.123, -d - 0.012, z + 0.567, u + 0.123, -d + 0.211, z + 0.669, frame);
      B(u - 0.057, -d + 0.031, z + 0.662, u + 0.057, -d + 0.159, t - 0.183, frame);
      B(u - 0.126, -d - 0.026, t - 0.261, u + 0.126, -d + 0.208, t - 0.164, frame);
      rod(v(u, -d + 0.081, t - 0.564), v(u - 0.306 * s, -d + 0.081, t - 0.167), 0.039, frame, 4);
    }
    B(x - w - 0.086, -d - 0.18, t - 0.173, x + w + 0.086, 0.021, t - 0.058, frame);
    quad(
      v(x - w - 0.144, -d - 0.207, t - 0.052),
      v(x + w + 0.144, -d - 0.207, t - 0.052),
      v(x + w + 0.144, 0, t + 0.339),
      v(x - w - 0.144, 0, t + 0.339),
      roof,
    );
    B(x - 0.089, -0.47, t - 0.286, x + 0.089, -0.359, t - 0.162, lamp);
  }
}
function elevation(w, h, code, wall, trim, n, number, street, dorm, facet) {
  let index = 0;
  const z = facet.id === 357644 && facet.i === 0 ? 0.306 : street ? 0.731 : 0.846,
    dh = (h - z) / n;
  B(0, -0.073, 0.092, w, 0.152, z, stone);
  B(0, -0.118, z - 0.124, w, 0.072, z, limestone);
  dualFront(facet.id, facet.i, w, code, z, dh, trim, wall);
  northWalmer(facet.id, facet.i, w, z, h, wall);
  if (facet.id === 357954 && facet.i === 0) return;
  dupontJoinery(facet, code, w, z, dh, trim);
  if (z > 0.5) coursedPlinth(0, w, -0.082, 0.153, z - 0.127, stone, 2, 0.847);
  for (let i = 0; i < code.length; i++) {
    const a = (w * i) / code.length,
      b = (w * (i + 1)) / code.length,
      x = (a + b) / 2,
      c = code[i];
    const deep = reach(facet.a.add(facet.u.scale(x)), facet.k, 13);
    if (deep && c !== 'p' && c !== 'd') frontBed(facet, a, b, deep.d, trim, facet.k, facet.u);
    for (let j = 0; j < n; j++) {
      const l = z + j * dh,
        t = l + dh;
      if (!j && (c === 'd' || c === 'p')) {
        entry(a, b, l, t, wall, trim, c === 'p', number[index++], street, facet);
        continue;
      }
      if ((c === 'b' || (facet.id === 359822 && c === 't' && j === 1)) && j < 2 && b - a > 2.112) {
        const r = Math.min((b - a) * 0.414, 1.606);
        panel(a, x - r, 0, l, t, wall);
        panel(x + r, b, 0, l, t, wall);
        panel(x - r, x + r, 0, l, l + 0.377, wall);
        panel(x - r, x + r, 0, t - 0.443, t, wall);
        const depth = street ? 0.416 : 0.761;
        const type=openingStyle(facet.id,facet.i,i,j);
        const room=type?(returnDepth(facet.id,type,j)??(j?1.51:1.864)):0;
        oriel(x, 0, l + 0.377, t - 0.443, r, depth, trim,room);
        livingBay(type,x,0,l+.377,t-.443,r,depth,trim,room);
        apron(x, r, depth, j ? l - 0.443 : 0.136, l + 0.377, j ? wall : stone, trim);
        if (j === 1) apron(x, r, depth, t - 0.443, t, wall, trim);
        B(x - r - 0.093, -(street ? 0.51 : 0.864), t - 0.483, x + r + 0.093, 0.068, t - 0.32, trim);
        continue;
      }
      const width = c === 't' ? 2.12 : c === 'p' ? 1.558 : c === 'd' ? 0.942 : c === 's' ? 1.131 : 1.413;
      if (
        !j &&
        walmerLight(
          facet.id,
          facet.i,
          a,
          b,
          l,
          t,
          width,
          l + dh * 0.198,
          t - dh * 0.203,
          wall,
          c === 't' ? 3 : c === 'a' ? 2 : 1,
        )
      ) {
        if (c === 'a') {
          const r = Math.min(width / 2, (b - a) * 0.425);
          B(
            x - r - 0.081,
            -0.114,
            t - dh * 0.203 + 0.022,
            x + r + 0.082,
            0.057,
            t - dh * 0.203 + 0.104,
            trim,
          );
        }
        continue;
      }
      const style=openingStyle(facet.id,facet.i,i,j),d=returnDepth(facet.id,style,j);
      lightwell(
        a,
        b,
        l,
        t,
        wall,
        width,
        l + dh * 0.198,
        t - dh * 0.203,
        trim,
        c === 't' ? 3 : c === 'a' || c === 'p' ? 2 : 1,
        j === 0 ? 2 : 1,
        d,
      );
      if(style){
        const r=Math.min(width*.5,(b-a)*.425),base=l+dh*.198;
        parlour(facet.id,style,x-r,x+r,base,t-dh*.203,d??Math.min(1.26,r*1.55));
        if(!j&&[357737,357700,357611,357072,357603].includes(facet.id)){
          B(x-r-.115,-.165,base-.146,x+r+.114,-.031,base-.094,limestone);
          for(const q of [x-r-.079,x+r+.079]){
            B(q-.045,-.082,base+.097,q+.045,-.024,base+.192,iron);
            B(q-.045,-.082,t-dh*.203-.191,q+.045,-.024,t-dh*.203-.096,iron);
          }
        }
      }
      if (c === 'a' && !j) {
        const r = Math.min(width / 2, (b - a) * 0.423);
        for (let k = 0; k < 9; k++) {
          const at = (i, off) =>
            v(
              x + Math.cos((Math.PI * i) / 9) * (r + off),
              -0.099,
              t - dh * 0.209 + 0.124 + Math.sin((Math.PI * i) / 9) * (0.231 + off),
            );
          quad(at(k, 0), at(k, 0.117), at(k + 1, 0.117), at(k + 1, 0), k === 4 ? cream : limestone);
        }
      }
    }
  }
  B(-0.044, -0.144, h - 0.338, w + 0.042, 0.079, h - 0.194, trim);
  B(-0.083, -0.208, h - 0.19, w + 0.081, 0.118, h - 0.081, lead);
  for (let x = 0.204; x < w - 0.12; x += 0.681)
    B(x - 0.063, -0.191, h - 0.452, x + 0.064, 0.063, h - 0.21, trim);
  if (dorm && w > 1.326) {
    const width = Math.min(w * 0.952, 4.461);
    gable(w * 0.5, -0.048, h - 0.045, width, width * 0.558, 3.232, wall, roof, trim);
  }
  for (const x of [0.214, w - 0.217]) bracket(x, 0, h - 0.304, 0.131, 0.256, trim);
}
function parcel([id, address, wall, trim, n, shape, dorm], name) {
  const [mean, ring] = lots[id],
    h = shape ? mean - shape[4] * 0.362 : mean;
  group('杜邦住宅 · ' + address + ' ' + name);
  northReturnBeds(id);yardEdges(id);
  if (hcd[id]) return residence([id, mean, address + ' ' + name, ring]);
  const no = address.split('–');
  if (id === 357056) no.splice(1, 0, '207');
  if (id === 357101) no.splice(1, 0, '213');
  if (id === 359818) no.splice(1, 0, '243');
  const doors = [];
  for (const [idx, pattern] of Object.entries(facades[id])) {
    const start = v(...ring[idx]),
      v1 = v(...ring[(+idx + 1) % ring.length]),
      dir = v1.sub(start);
    for (const [j, c] of [...pattern].entries())
      if (c === 'd' || c === 'p') {
        const pos = start.add(dir.scale((j + 0.5) / pattern.length));
        doors.push({ idx: +idx, j, key: id === 359818 ? pos.x : pos.y });
      }
  }
  doors.sort((a, b) => a.key - b.key).forEach((r, j) => (r.address = no[id === 357109 ? j - 1 : j] ?? ''));
  perimeter(ring, (w, i) => {
    const pattern = facades[id][i];
    if (pattern) {
      const a = v(...ring[i]),
        u = v(...ring[(i + 1) % ring.length])
          .sub(a)
          .unit(),
        k = Z.cross(u);
      elevation(
        w,
        h,
        pattern,
        wall,
        trim,
        n,
        doors
          .filter((a) => a.idx === i)
          .sort((a, b) => a.j - b.j)
          .map((a) => a.address),
        id === 356326 || id === 356330 || id === 358474,
        dorm === i,
        { id, a, u, k, i },
      );
    } else {
      rear(w, h, wall, n);
      if (w > 1.11) B(0, -0.071, h - 0.136, w, 0.021, h + 0.026, lead);
    }
  });
  plate(ring, h, tar);
  if (shape) {
    pitched(
      id,
      ring,
      h,
      shape[4],
      wall === plum || wall === clay || wall === brick ? shale : roof,
      wall,
      trim,
    );
  } else {
    const min = Math.min(...ring.map(([x]) => x)),
      lo = Math.min(...ring.map(([, y]) => y));
    plant(min + 6.1, lo + 5.44, h, 2.121, 1.77, 0.72);
    stack(min + 8.101, lo + 4.03, h + 0.884, wall);
  }
}
function garden() {
  group('杜邦街以南花园与后巷 · Dupont gardens and lanes');
  // The original service strip behind 186 Spadina opens on Dupont.
  B(64.2, 1460, 0.068, 94.14, 1557.73, 0.15, turf);
  B(161.18, 1460, 0.071, 188.27, 1545.54, 0.151, turf);
  // The depressed driveway belongs to the Dupont curb generator.
  // End the two parking sheets on either side, clear of its sloped wings.
  B(74.76, 1460, 0.116, 79.093, 1564.9, 0.162, tar);
  B(57.42, 1557.83, 0.109, 74.76, 1564.94, 0.158, tar);
  B(79.093, 1557.83, 0.109, 98.37, 1564.79, 0.158, tar);
  const tie=(x,z)=>v(x, x<75.81 ? 1564.94+(75.81-x)*.04081 : 1564.94-(x-75.81)*.005766,z);
  for(const [l,r,base,z] of [[57.42,74.76,1564.94,.158],[74.76,75.81,1564.9,.162],
    [75.81,79.093,1564.9,.162],[79.093,98.37,1564.79,.158]])
    quad(v(l,base,z),v(r,base,z),tie(r,z),tie(l,z),tar);
  for (let x = 59.2; x < 95.71; x += 2.809) {
    if(x+.076>74.76 && x<79.093) continue;
    B(x, 1558.114, 0.158, x + 0.076, 1562.66, 0.169, cream);
  }
  // Meet the southeast corner of the tiled station court in sites.js.
  B(155.46, 1547.02, 0.093, 166.48, 1550.28, 0.151, turf);
  B(156.39, 1550.28, 0.093, 166.48, 1564.61, 0.151, turf);
  B(182.52, 1545.94, 0.095, 189.21, 1565.71, 0.15, turf);
  for (const [x, start, stop] of [
    [72.42, 1461, 1492],
    [79.42, 1491.19, 1517.42],
    [73.22, 1522.3, 1553.29],
    [162.02, 1474.41, 1501.27],
    [187.76, 1490.24, 1518.28],
  ]) {
    B(x, start, 0.163, x + 0.102, stop, 1.2, oak);
    for (let y = start; y < stop; y += 2.226) B(x - 0.04, y, 0.155, x + 0.157, y + 0.131, 1.31, bronze);
  }
}
export function houses() {
  for (const row of spadina) parcel(row, 'Spadina Road');
  for (const row of walmer) parcel(row, 'Walmer Road');
  for (const row of madison) parcel(row, 'Madison Avenue');
  for (const row of dupont) parcel(row, 'Dupont Street');
  garden();
}

export { houses as previewSelection };
