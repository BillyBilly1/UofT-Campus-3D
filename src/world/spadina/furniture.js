import { block, group, M } from '../../engine/geometry/context.js';
import { V } from '../../engine/geometry/math.js';
import { sectionAt, joinHeight } from '../../simulation/spadina.js';
import { X, Y, Z } from '../../simulation/chinatown/coordinates.js';
import { place, emitter } from '../campus/buildings/design.js';
import { postAndRing, streetBin } from '../campus/buildings/cycling.js';
import { mast, lampPost } from '../campus/streets/axis/fixtures.js';
import { seat, transit, mail } from '../campus/streets/bloor-furniture.js';
import { hydrant } from '../campus/streets/curbside.js';
import { inscription } from '../chinatown/buildings/dundas-inscriptions.js';
import { B, quad, rod, pole } from '../chinatown/core/geometry.js';
import { southParked } from '../campus/buildings/assets.js';
import { trim } from './road-ribbons.js';
import { packedTop } from './court-boundaries.js';
import { east,north } from '../../simulation/spadina-origin.js';
import { southPaintMasks, stay } from './rail.js';
const white = new M(0xe4e0d9, 0.13),
  navy = new M(0x22476c, 0.31),
  zinc = new M(0x747775, 0.41);
const dark = new M(0x454a48, 0.42),
  steel = new M(0xabb0ac, 0.54),
  shell = new M(0x393c39, 0.26);
const sides = [-1, 1];
const v = (x, y, z) => new V(x, y, z);
// The approach to Bloor crosses the end of the 18.3 cm grade change.
// Split the shaft there, and tile the head without coplanar overlaps.
function arrow(road, py, s) {
  const head=py-s*1.65;
  const pt=(d,x) => {
    const y=head+s*d;
    return v(sectionAt(road,y)[0]-s*1.84+x,y,.008+.183*joinHeight(road,y));
  };
  const strip=(a,b,l,h,L,H) => {
    const row=[pt(a,l),pt(a,h),pt(b,H),pt(b,L)];
    if(s<0)row.reverse();
    quad(...row,white);
  };
  const end=(road.start+15-head)*s;
  const knots=end>.88 && end<3.3 ? [.88,end,3.3] : [.88,3.3];
  for(let i=1;i<knots.length;i++)
    strip(knots[i-1],knots[i],-.091,.091,-.091,.091);
  strip(0,.47,-.044,.044,-.28,.28);
  strip(.47,.88,-.28,-.091,-.46,-.35);
  strip(.47,.88,.091,.28,.35,.46);
  strip(.47,.88,-.091,.091,-.091,.091);
}
function sign(x, y, s, name) {
  pole(x, y, 0.134, 3.76, 0.048, zinc, 8);
  for (const side of sides)
    place(v(x, y, 0.15), X.scale(side), () => {
      const w = 0.067 * name.length + 0.14;
      B(-w, -0.083, 3.01, w, -0.045, 3.408, white);
      B(0.023 - w, -0.087, 3.031, w - 0.023, -0.083, 3.387, navy);
      inscription(name, 0.091 - w, -0.099, 3.124, 2 * w - 0.182, 0.177, white);
    });
  place(v(x, y, 0.15), Y.scale(s), () => {
    B(-0.432, -0.076, 2.56, 0.432, -0.043, 2.898, white);
    B(-0.363, -0.079, 2.68, 0.202, -0.078, 2.761, shell);
    for (const dz of sides) rod(v(0.092, -0.086, 2.721 + dz * 0.111), v(0.34, -0.086, 2.721), 0.029, shell, 5);
  });
  block(x - 0.055, y - 0.055, x + 0.055, y + 0.055);
}
export function approachBars(road,j,campus,s,visit) {
  const [, r] = sectionAt(road,j.t);
  const arm=sign=>(sign>0?j.high:j.low)||[j.t-j.r,j.t+j.r];
  // Do not paint a stop line, crosswalk or turn arrow for a missing
  // approach (e.g. north of Davenport). Follow the road's changing width.
  const idx = s > 0 ? 1 : 0;
  const lo = arm(-1)[idx], hi = arm(1)[idx];
  if (Math.min(lo,hi)-4.4 < road.start || Math.max(lo,hi)+4.4 > road.end) return;
  const at = (f,d) => {
    const t = lo + (hi-lo)*(.5+.5*f) + s*d;
    if (j.name==='St Andrew St') {
      // Use one straight edge across a complete paint row. Independently
      // sampling a varying width for every bar produces almost coincident
      // cut lines across the wide concrete panel.
      const [a,u]=sectionAt(road,lo+s*d), [b,vv]=sectionAt(road,hi+s*d);
      return v(a-u+(b+vv-a+u)*(.5+.5*f),t,.008);
    }
    const [c,w] = sectionAt(road,t);
    return v(c + w*f,t,.008);
  };
  const band = (l,h,p,q) => {
    const row = [at(l,p),at(h,p),at(h,q),at(l,q)];
    if (s < 0) row.reverse();
    visit(row,white);
  };
  for (let q = -r + .22; q < r - .6; q += .894) {
    if (!campus && j.name!=='St Andrew St' && q < 3.6 && q+.399 > -3.6) continue;
    band(q/r,(q+.399)/r,.61,3.25);
  }
  const a = -s*(campus?.21:5.62)/r, d = -s*(r-.16)/r;
  band(Math.min(a,d),Math.max(a,d),3.956,4.344);
  return at;
}
export function crossing(road, j, campus, reserved) {
  const { t: y, r: b, name } = j;
  const [, r] = sectionAt(road, y);
  const queen = name === 'Queen St W';
  const masks=reserved ?? (campus ? [] : southPaintMasks(j));
  const paint=row=>trim(row,masks,([a,b,c,d])=>{
    if(c!==d || (reserved ? packedTop(a,b,c) : packedTop(a,b,c,east,north)))quad(a,b,c,d,white);
  });
  const printed = name.toUpperCase();
  const signals = name==='St Andrew St' || name==='Nassau St' || (campus ? name !== 'Kendal Ave' : queen || name === 'Sullivan St' || name === 'Richmond St W');
  group((campus ? 'Annex' : 'Spadina South') + ' / ' + name + ' crossing and signs');
  // Project separately onto the two kerbs. The median-side and
  // sidewalk-side endpoints of a skew crossing can be metres apart.
  const arm = s => (s > 0 ? j.high : j.low) || [y-b, y+b];
  const limits = sign => arm(sign)[sign > 0 ? 1 : 0];
  const curb = (s,t,d) => {
    const [c,w] = sectionAt(road,t);
    return c + s * (w+d);
  };
  function sideBars(s, zebra) {
    const [a,b] = arm(s);
    const cross = (f,d) => {
      const t = a + f * (b-a);
      const u = curb(s,t,d);
      const [c,w] = sectionAt({points:j.profile},u);
      return v(u,c+(2*f-1)*w,.009);
    };
    const bar = (l,h,p,q) => {
      const row = [cross(l,p),cross(l,q),cross(h,q),cross(h,p)];
      if (s < 0) row.reverse();
      paint(row);
    };
    if (!zebra) return bar(.04,.96,1.16,1.41);
    const n = Math.max(2,Math.round((b-a)/.875));
    // Richmond's east arm has a broad zebra and one westbound
    // stop line. Leave the green lead-in east of both paint bands.
    const richmond = name==='Richmond St W' && s>0;
    for(let i=0;i<n;i++) bar((i+.25)/n,(i+.72)/n,.32,richmond ? 5.3 : 2.75);
    if (richmond) bar(.04,.96,5.63,5.97);
  }
  if (!signals) {
    const s = j.right ? 1 : -1;
    const t = limits(s) + s * 2.4;
    sign(curb(s,t,.86), t, s, printed);
    sideBars(s,false);
    return;
  }
  for (const s of sides) {
    for (const q of sides) {
      const t = arm(s)[q > 0 ? 1 : 0] + q * 2.37;
      const u = curb(s,t,1.17);
      if (s === q) mast(u, t, X.scale(s), -1, printed, true, 0.1);
      else mast(u, t, Y.scale(s), 1, campus ? 'SPADINA RD' : 'SPADINA AVE', false, 0);
      block(u-.125,t-.125,u+.125,t+.125);
    }
    if (s > 0 ? j.right : j.left) sideBars(s,true);

    const at = approachBars(road,j,campus,s,paint);
    if (!at) continue;
    if (campus && name !== 'MacPherson Ave') {
      const py = at(-s*1.84/r,11.75).y;
      if (py-1.65 < road.start || py+1.65 > road.end) continue;
      arrow(road,py,s);
    }
  }
}
// Tapered poles with cable saddles, high pressure head and the lower
// pedestrian light on the building side of the contact-wire support.
export function hanger(x, y, s) {
  const foot = v(x, y, 0.14),
    arm = v(x - s * 2.67, y, 8.58);
  rod(foot, v(x, y, 8.66), 0.118, dark, 10, 0.081);
  pole(x, y, 0, 0.72, 0.191, shell, 10);
  for (const z of [0.21, 0.711, 1.24, 3.63, 6.95, 7.83, 8.54])
    pole(x, y, z, z + 0.068, z < 0.75 ? 0.202 : 0.135, zinc, 9);
  rod(v(x, y, 7.69), arm, 0.055, steel, 7);
  rod(v(x, y, 8.53), arm, 0.038, zinc, 6);
  B(arm.x - 0.4, y - 0.171, 8.433, arm.x + 0.4, y + 0.171, 8.6, dark);
  B(arm.x - 0.344, y - 0.134, 8.385, arm.x + 0.344, y + 0.134, 8.436, new M(0xffe8c1, 1.54));
  rod(v(x, y, 4.31), v(x + s * 0.919, y, 4.65), 0.046, zinc, 7);
  pole(x + s * 0.919, y, 4.37, 4.664, 0.149, new M(0xffd89e, 1.31), 9);
  pole(x + s * 0.919, y, 4.633, 4.702, 0.242, dark, 9);
  emitter(v(arm.x, y, 8.36), 15, 99, 0xffe3bf, 2);
}
const southMasts = [
  -118, -146, -168, -193.6, -219, -233.48, -255.25, -277, -303.66, -327, -350, -375, -396, -420, -444, -466, -482, -500,
  -521, -544, -562, -582, -608, -635, -659, -676,
];
const northMasts = [
  761.6, 786, 816.25, 844.15, 870.61, 908.12, 938.46, 971, 1004.3, 1036.6, 1071, 1103.7, 1139.5, 1171, 1201.5, 1235.48,
  1253, 1279, 1312, 1342, 1374.25, 1405, 1437, 1466.5, 1499, 1529, 1548, 1592.5, 1610, 1674, 1712, 1742, 1773, 1803,
  1834, 1857,
];
function lights(road, campus) {
  const rows = campus ? northMasts : southMasts;
  for (const [i, y] of rows.entries()) {
    if (i % 3 === 0) group((campus ? 'Annex' : 'Spadina South') + ' / luminaires and supports ' + y);
    const [c, r] = sectionAt(road, y);
    for (const s of sides) {
      if (campus && ((i % 2 === 0 ? 1 : -1) !== s || (s < 0 && y >= 1585 && y < 1627))) continue;
      const x = c + s * (r + 0.748);
      if (campus) lampPost(x, y, s, true);
      else hanger(x, y, s);
      block(x - 0.155, y - 0.155, x + 0.155, y + 0.155);
    }
    if (!campus) stay(y, c - r - 0.748, c + r + 0.748);
  }
}
const bikes = [
  [9.92, -296.27],
  [11.71, -314.61],
  [10.17, -284.45],
  [10.37, -275.11],
  [10.73, -100.62],
  [11.3, -153.21],
  [9.61, -175.22],
  [10.61, -217.42],
  [-19.38, -363.05],
  [-19.1, -106.48],
  [-19.79, -172.83],
  [-20.52, -320.21],
  [8.78, -305.72],
  [-20.35, -190.09],
];
const service = [
  [134.39, 875.9],
  [113.32, 906.33],
  [132, 1058.24],
  [109.97, 1067.97],
  [111.05, 1218.87],
  [132.42, 1229.45],
];
export function civic(road, campus, surveyed) {
  group((campus ? 'Annex' : 'Spadina South') + ' / TTC, ring posts, hydrants and bins');
  const items = surveyed ?? (campus
    ? {
        transit: service,
        hydrant: [
          [115.79, 1450.19],
          [116.11, 1555.66],
        ],
        seat: [
          [113.42, 812.96],
          [131.45, 1029.46],
        ],
        bins: [
          [131.41, 875.1],
          [114.72, 905.41],
          [116.51, 1283.4],
        ],
      }
    : {
        bikes,
        mail: [[9.24, -330.6]],
        bins: [
          [-0.06, -461.86],
          [11.41, -324.66],
          [-9.61, -227.42],
          [0.02, -224.33],
        ],
        hydrant: [
          [-20.7, -458.5],
          [12.55, -448.79],
          [-20.27, -384.81],
          [9.69, -183.27],
          [-19.31, -137.11],
        ],
      });
  for (const [kind, sites] of Object.entries(items))
    for (const [raw, y] of sites) {
      const [c, r] = sectionAt(road, y),
        s = raw > c ? 1 : -1;
      const island = kind === 'bins' && !campus && Math.abs(raw - c) < 6;
      const x = island ? raw : c + s * Math.min(Math.max(Math.abs(raw - c), r + 0.63), r + (campus ? 1.14 : 2.25));
      const pt = v(x, y, island ? 0.178 : 0.145),
        dir = Y.scale(-s);
      if (kind === 'bikes') postAndRing(pt, dir);
      else if (kind === 'bins') streetBin(pt, dir);
      else if (kind === 'hydrant') hydrant(x, y, s < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, false, pt.z);
      else place(pt, dir, () => (kind === 'mail' ? mail(true) : kind === 'transit' ? transit(false) : seat()));
      const [w, h] =
        kind === 'transit'
          ? [0.06, 0.06]
          : kind === 'bikes'
            ? [0.06, 0.265]
            : kind === 'seat'
              ? [0.249, 0.986]
              : [0.28, 0.465];
      if (kind !== 'hydrant') block(x - w, y - h, x + w, y + h);
    }
}
// Campus shares existing paint/mesh pairs with Bloor. The smaller
// Chinatown fleet needs only two sedan and two SUV prototypes.
const campusFleet = [0x474b54, 0x6a2924, 0x2b3942, 0x343336, 0xdcd8ce, 0xd9d8ce, 0x535656, 0x474b54, 0xadafae];
const chinaFleet = [0x474b54, 0x6a2924, 0x474b54, 0x343336, 0xd9d8ce, 0xd9d8ce, 0x343336, 0x474b54, 0xd9d8ce];
export function parking(road, campus, surveyed) {
  const colours = campus ? campusFleet : chinaFleet;
  // Individual curb spaces selected on the orthophoto, no procedural infill.
  const positions = surveyed || (campus
    ? [
        [812, -1, 3],
        [830, -1, 8],
        [853, 1, 1],
        [926, 1, 3],
        [942, 1, 5],
        [1102, -1, 4],
        [1179, 1, 2],
        [1211, -1, 0],
        [1306, 1, 7],
        [1332, 1, 5],
        [1428, -1, 4],
        [1501, 1, 6],
        [1731, -1, 7],
      ]
    : [
        [-153, 1, 1],
        [-162, 1, 8],
        [-208, 1, 2],
        [-261, 1, 4],
        [-280, -1, 6],
        [-299, -1, 0],
        [-321, -1, 5],
        [-359, -1, 8],
        [-408, -1, 4],
        [-429, -1, 2],
        [-522, 1, 5],
      ]);
  // Parked cars at the two T-junctions. The model's standard bounds
  // are unrotated, so record each space in world coordinates.
  const curbSpaces = surveyed ? [] : campus
    ? [
        [-39.1, 876.66, 4],
        [-48.6, 876.78, 1],
        [-60.9, 876.81, 3],
        [-73.45, 876.94, 5],
        [-79.5, 876.97, 2],
      ]
    : [
        [-109.8, -287.28, 1],
        [-116.7, -287.3, 3],
        [-123.5, -287.3, 8],
        [-151.2, -287.33, 6],
      ];
  if(!surveyed)group(
    campus ? '洛瑟大道教堂旁停车位 · Lowther at Walmer parking' : '卡梅伦街保罗巷停车位 · Paul Lane Gardens parking',
  );
  for (const [x, y, tone] of curbSpaces) {
    southParked(v(x, y, 0.006), Math.PI, colours[tone], 60);
    block(x - 2.39, y - 1.05, x + 2.39, y + 1.05);
  }
  for (const [y, s, tone] of positions) {
    group(
      (campus ? '士巴丹拿路沿街停车位 · Spadina Road parking ' : '士巴丹拿大道沿街停车位 · Spadina Avenue parking ') +
        y,
    );
    const [c, r] = sectionAt(road, y),
      x = c + s * (r - 1.37);
    southParked(v(x, y, 0.006), (Math.PI / 2) * s, colours[tone], 60);
    block(x - 1.05, y - 2.39, x + 1.05, y + 2.39);
  }
}
export function furnishings(roads, campus) {
  const road = roads[0];
  for (const j of road.cuts) if (j.w) crossing(road, j, campus);
  if (campus) crossing(road, { t: 772.47, r: 1.12, name: 'SPADINA RD' }, true);
  lights(road, campus);
  civic(road, campus);
  parking(road, campus);
}
