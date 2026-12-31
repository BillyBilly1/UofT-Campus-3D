import {catwalkDrive,dundasReturns} from './dundas-edge-court.js';
import { walesEnd } from './wales.js';
import { augustaReturn } from './market-returns.js';
// One render group per measured footprint. Street windows below use
// individual tenant interiors rather than the context elevation pass.
import { mrkt, cornerShops, augustaCrossing } from './market-row-augusta.js';
import { ShapeUtils, Vector2 } from 'three';
import { group } from '../../../engine/geometry/context.js';
import {
  B,
  v,
  section,
  panel,
  roofPanel,
  quad,
  rod,
  pole,
  letters,
  cast,
  cream,
  slate,
  iron,
  tin,
  oak,
  zinc,
} from './kit.js';
import { paint, redOak, black, utility, scupper, mould } from './joinery.js';
import { rowLotsById, kCurb, northLip, riseRun } from './market-row-site.js';
import { warm, stucco, light, trim, soot, clay, green, night, felt } from './market-row-detail.js';
import { detail } from './edge-fronts.js';
import { eastShops, archBarriers } from './market-row-shops.js';
import { westShops } from './market-row-west.js';
import { kensingtonHouses } from './market-row-kensington.js';
const membrane = paint(0x706962, 0.135),
  gravel = paint(0x958a7a, 0.142),
  chalk = paint(0xb2a998, 0.0214),
  curb = paint(0xbcb6a8, 0.0214),
  paver = paint(0xb2a899, 0.0214),
  gap = paint(0x776e60, 0.0214),
  ash = paint(0x7c766c, 0.0213),
  stripe = paint(0xe7ddc1, 0.0213);
function cap(r, h, m) {
  const pts = r.map(([x, y]) => new Vector2(x, y));
  for (const [i, j, k] of ShapeUtils.triangulateShape(pts, [])) {
    const d = v(...r[k], h);
    quad(v(...r[i], h), v(...r[j], h), d, d, m);
  }
}
function stack(x, y, z, s, m = clay) {
  B(x - 0.241, y - 0.172, z - 0.021, x + 0.241, y + 0.174, z + s, m);
  for (const t of [s - 0.196, s - 0.118, s - 0.041])
    B(x - 0.296, y - 0.192, z + t, x + 0.302, y + 0.204, z + t + 0.081, t === s - 0.041 ? cast : m);
  for (const u of [x - 0.119, x + 0.128]) pole(u, y, z + s, z + s + 0.237, 0.083, iron, 7);
}
function exhaust(x, y, z, s) {
  B(x - s, y - 0.746, z, x + s, y + 0.749, z + 0.137, iron);
  B(x - s + 0.081, y - 0.638, z + 0.137, x + s - 0.078, y + 0.625, z + 0.772, zinc);
  for (let j = 0; j < 7; j++)
    panel(x - s + 0.15, x + s - 0.147, y - 0.648, z + 0.207 + j * 0.067, z + 0.24 + j * 0.067, slate);
  pole(x, y, z + 0.768, z + 0.829, 0.366, night, 12);
  for (let j = -3; j <= 3; j++)
    B(x - 0.304, y + j * 0.079, z + 0.827, x + 0.308, y + 0.015 + j * 0.079, z + 0.848, tin);
}
const top = (id, k, h) =>
  id === 140598 && k >= 7 && k <= 16
    ? 6.314
    : id === 140113 && k > 4
      ? 6.817
      : id === 140161
        ? k >= 8 || k === 0
          ? 7.14
          : 7.669
        : id === 140335
          ? 6.976
          : id === 140215
            ? 6.942
            : h;
function roof(id, r, h) {
  if (id === 140113) {
    cap([...r.slice(0, 6), r[22]], h, membrane);
    cap(r.slice(5), 6.817, gravel);
    section(v(...r[5]), v(...r[22]), (w) => panel(0, w, 0, 6.81, h, rust));
    stack(-242.734, 3.109, h, 0.931, rust);
    stack(-251.296, 15.08, 6.817, 1.166);
    exhaust(-247.917, 33.799, 6.817, 0.847);
  } else if (id === 140161) {
    cap(r.slice(1, 9), 7.669, membrane);
    cap([r[1], ...r.slice(8), r[0]], 7.14, gravel);
    section(v(...r[8]), v(...r[1]), (w) => panel(0, w, 0, 7.132, 7.669, clay));
    stack(-231.058, 9.419, 7.669, 1.017);
    exhaust(-217.719, 19.237, 7.14, 1.129);
    stack(-228.195, 14.451, 7.669, 0.854);
  } else {
    const z = top(id, 0, h);
    // The high wing of 8–10 Kensington crosses to the opposite wall,
    // not diagonally to the street corner. Use the same joint for
    // both roofs and for the alley return above the existing cornice.
    const roofJoint=id===140598?[r[7][0],r[17][1]+(r[7][0]-r[17][0])*(r[18][1]-r[17][1])/(r[18][0]-r[17][0])]:null;
    cap(id === 140598 ? [...r.slice(0, 8), roofJoint, ...r.slice(18)] : r, z, id === 140157 || id === 140142 ? gravel : membrane);
    switch (id) {
      case 140157:
        stack(-176.936, 24.731, z, 0.927, soot);
        exhaust(-176.146, 12.204, z, 0.857);
        exhaust(-169.612, 25.683, z, 0.791);
        for (const x of [-177.245, -171.348, -167.771]) {
          B(x, 4.43, z, x + 0.792, 5.724, z + 0.157, slate);
          B(x + 0.066, 4.494, z + 0.148, x + 0.73, 5.673, z + 0.203, zinc);
        }
        break;
      case 140165:
        stack(-179.741, 9.886, z, 0.888);
        stack(-188.439, 28.197, z, 0.661);
        exhaust(-184.416, 14.303, z, 0.917);
        break;
      case 140142:
        stack(-205.915, 10.328, z, 0.951);
        stack(-194.966, 22.013, z, 0.766, soot);
        exhaust(-202.864, 12.645, z, 0.853);
        for (const [x, w] of [
          [-212.379, 5.611],
          [-206.397, 5.338],
          [-201.034, 5.078],
          [-195.91, 4.998],
        ]) {
          const a = x + w * 0.5;
          quad(v(x, 1.676, z), v(a, 1.676, z + 0.638), v(a, 14.331, z + 0.638), v(x, 14.331, z), felt);
          quad(v(a, 1.676, z + 0.638), v(x + w, 1.676, z), v(x + w, 14.331, z), v(a, 14.331, z + 0.638), felt);
          for (const y of [1.676, 14.331]) {
            const p = [v(x, y, z), v(x + w, y, z), v(a, y, z + 0.638)];
            if (y > 2) p.reverse();
            quad(...p, p[2], clay);
          }
        }
        break;
      case 140598:
        // The massing number describes the back addition. Two occupied
        // attic windows in the HCD photograph stand above its 5.11 m roof.
        cap([...r.slice(7, 18),roofJoint], 6.314, membrane);
        section(v(...roofJoint), v(...r[7]), (w) => panel(0, w, 0, z, 6.314, clay));
        section(v(...r[17]), v(...roofJoint), (w) => {
          panel(0,w,0,z,6.314,paint(detail[id][1],.0215));
          B(.008,-.106,6.223,w-.009,.063,6.347,tin);
        });
        stack(-181.513, 54.742, z, 1.948);
        stack(-168.381, 61.583, 6.314, 1.731);
        break;
      case 140335:
        stack(-176.29, 37.363, z, 1.152);
        break;
      case 140215:
        stack(-175.581, 49.133, z, 0.844);
        stack(-182.161, 42.129, z, 0.677);
        break;
    }
  }
}
const rust = paint(0x9b452f, 0.0215);
function backDoor(l, r, skin, c) {
  panel(l, r, 0, 0, 0.151, skin);
  panel(l, r, 0, 2.318, c, skin);
  B(l, -0.057, 0.149, l + 0.099, 0.101, 2.332, iron);
  B(r - 0.099, -0.057, 0.149, r, 0.101, 2.332, iron);
  B(l + 0.093, 0.045, 0.146, r - 0.093, 0.163, 2.335, green);
  for (let j = 0; j < 3; j++) mould(l + 0.169, r - 0.166, 0.021, 0.058, 0.29 + j * 0.406, 0.607 + j * 0.406, night);
  for (let j = 0; j < 6; j++) B(l + 0.198, 0.015, 1.691 + j * 0.067, r - 0.175, 0.041, 1.732 + j * 0.067, iron);
  pole(r - 0.284, 0.001, 0.958, 1.301, 0.02, tin, 6);
  B(l - 0.126, -0.371, 2.386, r + 0.127, 0.031, 2.471, zinc);
}
function rear(id, k, w, h, m) {
  // The narrow walls between touching properties are fire walls. Open
  // only the street, side passage and lane-facing walls, per footprint.
  const exposed = {
    140157: [5],
    140165: [3],
    140142: [0, 9, 10, 11, 13, 15],
    140161: [0, 3, 4, 10, 11],
    140113: [3, 5, 8, 9, 10, 12, 15, 16],
    140598: [0, 2, 5, 17, 18, 21],
    140215: [0, 3, 9, 11],
    140335: [1, 5, 9],
  };
  if (!exposed[id].includes(k) || w < 2.47) {
    panel(0, w, 0, 0.003, h, m);
    if (w > 0.64) B(0.01, -0.041, h - 0.048, w - 0.012, 0.054, h + 0.029, zinc);
    return;
  }
  const service =
    (id === 140161 && k === 4) ||
    (id === 140142 && k === 0) ||
    (id === 140113 && k === 5) ||
    (id === 140157 && k === 5) ||
    (id === 140215 && k === 9) ||
    (id === 140165 && k === 3);
  const belt = service ? 1.428 : 0;
  if (service) {
    backDoor(0, belt, m, 3.464);
    panel(0, belt, 0, 3.464, h, m);
    utility(1.793, -0.221, 0.918, 0.735);
    scupper(w - 0.112, -0.121, h, tin);
  }
  const n = Math.max(1, Math.round((w - belt) / 3.827));
  const lane = (id === 140161 && k === 10) || (id === 140113 && k === 5) || (id === 140142 && k === 0);
  const split = h > 9 ? 3.478 : 3.286;
  for (let i = 0; i < n; i++) {
    const l = belt + ((w - belt) * i) / n,
      r = belt + ((w - belt) * (i + 1)) / n;
    if (id===140113 && k===3) {
      // This is the brick return by the gallery fire escape. The former
      // side room crossed the full-height rear wall of the W entrance.
      panel(l,r,0,0,split,m);
      B(l+.462,-.139,.092,l+.736,.056,split,clay);
      B(r-.773,-.112,.064,r-.414,.029,split,rust);
      for(let j=0;j<11;j++)
        panel(l+.806,r-.839,-.007,.316+j*.251,.33+j*.251,clay);
      utility(r-1.121,-.14,1.061,.763);
      scupper(r-.152,-.106,split,zinc);
    }
    else if (lane || k === 15 || k === 12 || (service && i === 0)) panel(l, r, 0, 0, split, m);
    else light(l, r, 0, split, 1.337, 2.763, m, iron, i === 0 ? 'shade' : 'office', 0, 2, 0.241);
    if (lane && i !== 1 && i !== n - 2) panel(l, r, 0, split, h, m);
    else {
      const mid = h > 9 ? 6.253 : h;
      light(
        l,
        r,
        split,
        mid,
        split + 0.831,
        mid - 0.623,
        m,
        trim,
        i === n - 1 ? 'box' : 'shade',
        id === 140113 ? 0.146 : 0,
        1,
        0.291,
      );
      if (h > 9) light(l, r, mid, h, mid + 0.762, h - 0.794, m, green, 'warm', 0.132);
    }
  }
  B(0.028, -0.109, h - 0.091, w - 0.027, 0.093, h + 0.021, tin);
  if (id === 140113 && k === 3) {
    // Steel fire stair between the gallery and the traveller's house.
    for (const x of [0.544, 4.36]) pole(x, -1.173, 0.147, 7.142, 0.068, iron, 6);
    for (let i = 0; i < 2; i++) {
      const h = 3.386 + i * 2.95;
      B(0.519, -1.23, h - 0.107, 4.428, 0.055, h, iron);
      for (const t of [0.113, 0.562, 1.027]) B(0.512, -1.241, h + t, 4.44, -1.161, h + t + 0.046, iron);
      for (let j = 0; j < 14; j++) {
        const a = i ? 1.199 + j * 0.199 : 3.824 - j * 0.199;
        B(a, -1.134, h + 0.083 + j * 0.211, a + 0.217, -0.272, h + 0.15 + j * 0.211, iron);
      }
    }
  }
}
export function marketRow(id, h, r) {
  const [, color, , cn, en] = detail[id],
    m = paint(color, 0.0215);
  group('登打士西街 · ' + cn + ' / ' + en);
  if (id === 140665) return mrkt(r, cap);
  roof(id, r, h);
  if (id === 140593) return cornerShops(r, h);
  if (id === 140157) archBarriers();
  for (let k = 0; k < r.length; k++)
    section(v(...r[k]), v(...r[(k + 1) % r.length]), (w) => {
      const z = top(id, k, h);
      if (eastShops(id, k, w, z) !== false) return;
      if (westShops(id, k, w, z) !== false) return;
      if (kensingtonHouses(id, k, w, z) !== false) return;
      rear(id, k, w, z, m);
    });
}
function drains(a) {
  B(a - 0.397, northLip - 0.418, 0.002, a + 0.359, northLip - 0.022, 0.012, iron);
  for (let j = 0; j < 12; j++)
    B(a - 0.371 + j * 0.059, northLip - 0.403, 0.01, a - 0.352 + j * 0.059, northLip - 0.034, 0.018, tin);
}
export function marketRowWalk() {
  group('登打士西街 · 肯辛顿与奥古斯塔北步道 / Kensington and Augusta approaches');
  augustaCrossing();
  const a = -258.294,
    b = kCurb,
    c = northLip,
    d = c + riseRun,
    x = b - riseRun;
  // Paving levels and the two beveled returns match marketRowGrade.
  quad(v(a, c, 0.001), v(x, c, 0.001), v(x, d, 0.145), v(a, d, 0.145), curb);
  quad(v(x, d, 0.145), v(b, c, 0.001), v(b, 4.023, 0.001), v(x, 4.023, 0.145), curb);
  quad(v(x, c, 0.001), v(b, c, 0.001), v(x, d, 0.145), v(x, d, 0.145), curb);
  const n = 57;
  for (let j = 0; j < n; j++) {
    const l = a + ((x - a) * j) / n,
      r = a + ((x - a) * (j + 1)) / n;
    const end = 4.022;
    for (const [p, q] of [
      [d, -0.649],
      [-0.649, 0.487],
      [0.487, 2.267],
      [2.267, end],
    ]) {
      roofPanel(l, r, p, q, 0.145, paver);
      roofPanel(l, l + 0.011, p, q, 0.146, gap);
      roofPanel(l + 0.011, r, p, p + 0.009, 0.146, gap);
    }
  }
  for (const u of [-251.517, -237.217, -224.168, -201.6, -182.607, -165.855]) drains(u);
  // Recesses, hotel landings and rear service lanes.
  for (const [l, r, end] of [
    [-257.18, -252.321, 25.313],
    [-237.67, -230.346, 19.55],
    [-216.732, -210.184, 19.197],
    [-193, -190.337, 24.367],
  ])
    roofPanel(l, r, 4.016, end, 0.141, ash);
  const dy = (64.7 - 4.022) / 37;
  for (let j = 0; j < 37; j++) {
    const y = 4.022 + j * dy;
    roofPanel(-171.53, -161.374, y, y + dy, 0.144, paver);
    roofPanel(-171.53, -161.374, y, y + 0.011, 0.1457, gap);
    for (const q of [-167.273, -165.321, -163.29]) roofPanel(q, q + 0.011, y + 0.011, y + dy, 0.1457, gap);
  }
  // The existing Kensington road ribbon begins at local Y=4.01.
  roofPanel(-161.374, -159.178, 4.022, 4.059, 0.145, curb);
  for (let j = 0; j < 6; j++) {
    const u = -158.832 + j * 1.033;
    roofPanel(u, u + 0.533, 0.14, 2.183, 0.011, stripe);
  }
  // The red paling beside the gallery uncovers the lane rather than
  // closing the pavement. The narrow service gate is set behind it.
  B(-235.823, 1.037, 0.141, -233.526, 1.128, 1.986, redOak);
  for (let x = -235.817; x < -233.61; x += 0.119) B(x, 0.995, 0.173, x + 0.097, 1.137, 2.013, clay);
  for (const x of [-235.831, -233.518]) B(x - 0.066, 0.965, 0.128, x + 0.066, 1.187, 2.087, iron);
  // Augusta returns to the first side lane. The masonry of the gallery
  // gives way to raised rowhouses and the two converted shop fronts.
  for (let i = 0; i < 14; i++) {
    const y = 4.022 + i * 1.525;
    roofPanel(-257.186, -252.281, y, y + 1.525, 0.145, paver);
    roofPanel(-257.186, -252.281, y, y + 0.011, 0.147, gap);
  }
  for (const x of [-256.477, -254.943, -253.496]) {
    for (let i = 0; i < 14; i++) {
      const y = 4.022 + i * 1.525;
      roofPanel(x, x + 0.011, Math.max(y + 0.011,4.092), Math.min(y + 1.525,25.29), 0.146, gap);
    }
  }
  B(-258.458, -1.874, 0.006, -258.294, 38.433, 0.143, curb);
  roofPanel(-258.335, -257.173, 4.018, 38.455, 0.142, paver);
  roofPanel(-271.411, -258.451, -1.862, 38.483, 0.003, ash);
  roofPanel(-271.391, -269.087, -1.861, 38.478, 0.143, paver);
  B(-269.184, -1.854, 0.004, -269.04, 38.452, 0.144, curb);

  // Put the north limit beyond 149 and the western limit at the
  // surveyed shop fronts. Extend under the north bevel and glass.
  roofPanel(-274.083,-269.153,25.962,38.473,.14,paver);
  roofPanel(-257.235,-252.733,25.25,38.446,.138,paver);
  for(let y=25.371;y<38.37;y+=1.531){
    roofPanel(-258.28,-257.317,y,y+.018,.144,gap);
    roofPanel(-273.85,-269.277,y,y+.018,.146,gap);
  }
  for(const y of [26.32,31.131]){
    B(-258.267,y,.137,-258.06,y+.297,.17,cast);
    for(let k=0;k<4;k++)B(-258.248,y+.04+k*.058,.169,-258.103,y+.066+k*.058,.176,iron);
  }
  const orange=paint(0xdf6428,.211);
  function guard(x,y,u,t,shopRail=false,firstFoot=.17){
    section(v(x,y),v(u,t),w=>{
      const n=Math.ceil(w/3.264);
      for(let j=0;j<n;j++){
        const a=j*w/n,b=(j+1)*w/n;
        if(shopRail){
          // Continuous crowd rail at the same closed west edge, outside
          // the walkable limit of the shop aprons. Supports sit on the
          // 0.145 / 0.140 m paving, clear sightlines between the rails.
          for(const q of [a+.17,b-.17]){
            B(q-.032,-.046,.179,q+.034,.044,1.082,iron);
            B(q-.064,-.186,.137,q+.068,.178,.213,slate);
            B(q-.04,-.053,.793,q+.045,.058,.924,orange);
          }
          for(const z of [.283,.649,1.018]){
            B(a+.021,-.034,z,b-.018,.032,z+(z>1?.061:.042),z>1?cream:iron);
            if(z>1)for(const q of [a+.283,b-.451])B(q,-.043,z-.004,q+.171,.039,z+.065,orange);
          }
          continue;
        }
        for(const q of [j ? a+.17 : firstFoot,b-.17]){
          B(q-.043,-.054,.006,q+.045,.071,1.071,iron);
          B(q-.058,-.254,.006,q+.062,.241,.094,slate);
        }
        for(const z of [.383,.791]){
          B(a+.021,-.074,z,b-.018,.056,z+.237,cream);
          for(let d=a+.075;d<b-.465;d+=.57)
            quad(v(d,-.081,z+.009),v(d+.199,-.081,z+.009),v(d+.414,-.081,z+.226),v(d+.215,-.081,z+.226),orange);
        }
      }
    });
  }
  guard(-274.007,38.246,-252.917,38.246);
  guard(-273.918,23.293,-273.918,38.272,true);
  guard(-253.639,-1.972,-273.994,-1.972);
  guard(-274.007,-2.006,-274.007,1.379,false,.42);

  // Service court and walk between No. 584 and the older party wall.
  for (const [a, b, c, d] of [
    [-253.74, 7.353, -166.239, 25.512],
    [-253.44, 25.512, -167.779, 38.726],
    [-196.87, 38.726, -169.76, 62.64],
  ])
    roofPanel(a, c, b, d, 0.135, ash);
  for (const x of [-234.542, -233.193, -213.419, -212.87]) roofPanel(x, x + 0.067, 3.711, 19.126, 0.143, gap);
  for (const y of [3.913, 7.125, 12.984, 17.359]) {
    B(-234.587, y, 0.138, -234.122, y + 0.406, 0.156, iron);
    for (let i = 0; i < 5; i++) B(-234.564, y + 0.055 + i * 0.066, 0.154, -234.138, y + 0.073 + i * 0.066, 0.165, tin);
  }
  catwalkDrive();
  augustaReturn(exhaust,stack);
  walesEnd(cap,stack,exhaust);
  dundasReturns();
}
