import { apron } from '../spadina-north/ground.js';
import {courtWalk,liftLink} from './madison-garden.js';
import {yardEdges} from '../spadina-north/annex-yards.js';
import { furnish } from '../spadina-north/room-fittings.js';
import { apartmentRoom, courtPortal } from './north-infill.js';
import { madisonVerge, madisonEntrance, chalkPanel, groundBrick } from './madison-verge.js';
import { stacked } from './sales-floor.js';
import { castleFront } from './castle.js';
import { connection } from '../spadina-north/walks.js';
import { Z, sash } from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
// Beyond the rail cut: Castle Hill's garden-fronted houses, and the four
// measured height zones of the U-shaped Madison View court to their east.
import {
  B,
  M,
  v,
  quad,
  group,
  panel,
  plate,
  perimeter,
  span,
  door,
  canopy,
  emitter,
  label,
  plant,
  face,
  iron,
  ink,
  zinc,
  stone,
  cream,
  chalk,
  ash,
  fern,
  oak,
  lead,
  concrete,
  pair,
} from '../buildings/axis-north/fabric.js';
import { lots } from './lots.js';
import { terraces } from './plan.js';
import { coal, tar, stucco, turf, lightwell, rear } from './details.js';

const pale = new M(0xc5b7a1, 0.0216),
  anvil = new M(0x60423a, 0.0215),
  peat = new M(0x503b38, 0.0215),
  ivory = new M(0xe0d6c0, 0.0212),
  chalkStone = new M(0xcdbfae, 0.0214),
  glass = new M(0x7baea9, -8),
  green = new M(0x4a743e, 0.0217);
function balcony(a, b, z, m, d = 1.019) {
  B(a, -d, z - 0.142, b, 0.056, z, concrete);
  for (let j = 0; j <= 4; j++) {
    const x = a + ((b - a) * j) / 4;
    B(x - 0.023, -d, z, x + 0.023, -d + 0.052, z + 1.012, m);
  }
  B(a - 0.031, -d - 0.023, z + 1.01, b + 0.031, -d + 0.062, z + 1.067, m);
  B(a, -d, z + 0.129, b, -d + 0.035, z + 0.191, m);
  for (const x of [a, b]) {
    B(x - 0.022, -d, z + 1.013, x + 0.023, 0.033, z + 1.067, m);
    quad(v(x, 0, z + 0.165), v(x, -d, z + 0.165), v(x, -d, z + 1.014), v(x, 0, z + 1.014), glass);
  }
  panel(a, b, -d + 0.042, z + 0.166, z + 1.012, glass);
}
const metal = new M(0x67696b, 0.33),
  cinnabar = new M(0xc55f34, 0.3),
  warmGrey = new M(0xa49d95, 0.33);
function apartment(w, h, n, count, wall, deck, entry, id, p, i) {
  const pitch = w / count,
    dh = h / n;
  for (let j = 0; j < count; j++) {
    const a = j * pitch,
      b = a + pitch;
    for (let k = 0; k < n; k++) {
      const z = k * dh,
        t = z + dh;
      const courtyard = id === 360367 && i === 1;
      const fitted = id === 360367 || (id === 360369 && i === 5);
      if (courtyard && j === 4 && !k) {
        courtPortal(a, b, t);
      } else if (j === entry && !k) {
        const origin = v(...p[i]),
          dir = v(...p[(i + 1) % p.length])
            .sub(origin)
            .unit(),
          into = Z.cross(dir);
        connection(id, origin, into, a + pitch * 0.5, Math.min(2.88, pitch - 0.059), -0.061, 0.189);
        if(id===360369){
          madisonEntrance(a,b,t);
          emitter(v((a+b)*.5,-.463,2.57),4.86,18,0xffdfb3,2);
          continue;
        }
        for (const s of [-1, 1]) {
          const x = a + pitch * 0.5 + s * (pitch / 2 - 0.101);
          B(x - 0.12, -1.204, 0.101, x + 0.12, 0.119, t - 0.12, metal);
          B(x - 0.133, -1.213, 0.146, x + 0.133, -1.192, 0.416, zinc);
        }
        B(a - 0.619, -1.769, t - 0.063, b + 0.619, 0.029, t + 0.091, cinnabar);
        B(a - 0.537, -1.731, t - 0.131, b + 0.537, -1.621, t - 0.042, zinc);
        B(a + 0.058, -0.128, 1.127, a + 0.362, 0.019, 1.624, iron);
        for (let j = 0; j < 7; j++)
          panel(a + 0.106, a + 0.309, -0.131, 1.191 + j * 0.049, 1.203 + j * 0.049, zinc);
        door(a + pitch / 2, 0.105, 0.157, Math.min(pitch - 0.27, 2.02), 2.288, ink);
        const dx = Math.min((pitch - 0.27) * 0.5, 1.01);
        panel(a, a + pitch * 0.5 - dx, 0, 0.112, 2.45, wall);
        panel(a + pitch * 0.5 + dx, b, 0, 0.112, 2.45, wall);
        B(a, -0.075, 2.45, b, 0.194, t, iron);
        B(a + 0.182, 1.838, 0.17, b - 0.18, 2.318, 0.931, oak);
        B(a + 0.114, 1.771, 0.924, b - 0.126, 2.459, 1.013, stone);
        for (const u of [a + pitch * 0.468, a + pitch * 0.532])
          B(u - 0.018, -0.076, 0.866, u + 0.018, 0.144, 1.587, zinc);
        panel(a, b, 2.47, 0.12, t, ash);
        B(a, 0.078, 0.109, b, 2.48, 0.164, stone);
        // Ceiling and inward-facing reveals close the glass entry.
        const left = a + pitch / 2 - dx,
          right = a + pitch / 2 + dx;
        quad(v(left, 0, 0.14), v(left, 2.47, 0.14), v(left, 2.47, 2.45), v(left, 0, 2.45), cream);
        quad(v(right, 0, 0.14), v(right, 0, 2.45), v(right, 2.47, 2.45), v(right, 2.47, 0.14), cream);
        quad(v(left, 0, 2.45), v(left, 2.47, 2.45), v(right, 2.47, 2.45), v(right, 0, 2.45), cream);
        label('428', a + pitch * 0.5, -0.09, 2.549, 0.805, 0.207, chalk);
        canopy(a - 0.471, b + 0.471, -0.144, 2.864, 1.23);
        emitter(v(a + pitch * 0.5, -0.179, 2.65), 4.86, 18, 0xffdfb3, 2);
      } else {
        const porch = deck.includes(j) && k > 0 && k < n - 1;
        const east = id === 360369 && i === 5;
        const patio = east && !k && (j === 3 || j === 7);
        const accent = east && (k ? [1, 4, 7, 10, 13] : [1, 7, 13]).includes(j);
        const skin = east ? (k ? chalkPanel : groundBrick) : !k ? metal : accent ? warmGrey : wall;
        const l = a + pitch * (porch ? 0.087 : 0.145),
          r = b - pitch * (porch ? 0.087 : 0.145);
        const lo = z + (porch ? 0.107 : patio ? 0.214 : east && !k && j < 3 ? 0.382 : 0.574);
        panel(a, l, 0, z, t, skin);
        panel(r, b, 0, z, t, skin);
        panel(l, r, 0, z, lo, skin);
        panel(l, r, 0, t - 0.365, t, skin);
        if (fitted && !k) apartmentRoom(id, i, j, l, r, lo, t - 0.365);
        else if(east && (k===1||k===2) && !(k===1&&accent)){
          const style=(k===1?'TNHLRBVSNCLTBHV':'RSLNVHBTSCBVSRL')[j];
          const depth={T:1.79,N:1.816,H:1.57,L:1.381,R:1.371,B:1.884,V:1.406,S:1.53,C:1.49}[style];
          sash(l,r,0,lo,t-.365,pitch>3.63?3:2,ink,porch,depth);
          furnish(style,l,r,0,lo,t-.365,depth);
        }else sash(l, r, 0, lo, t - 0.365, pitch > 3.63 ? 3 : 2, ink, !k || porch);
        if(id===360369&&!k&&!east)
          furnish((i===3?'NTBVLRBHTCRV':'BTS')[j],l,r,0,lo,t-.365,1.24);
        if(east&&k){
          // Face-panel joints stop short of the actual window reveals.
          for(const x of [a+.136,b-.142])panel(x,x+.017,-.006,z+.02,t-.191,zinc);
          if(!porch)panel(a,b,-.007,z+.196,z+.211,zinc);
        }
        if (east && !k) {
          if (patio) {
            const a = l + (r - l) / 3;
            B(a - 0.029, -0.091, lo, a + 0.023, 0.188, 2.489, ink);
            B(a - 0.119, -0.111, 0.968, a - 0.073, 0.093, 1.279, zinc);
            B(l - 0.091, -0.248, 0.171, r + 0.076, 0.143, 0.227, concrete);
          } else if (j === 0 || j === 2 || j === 4 || j === 8 || j === 9) {
            const xx = j === 0 || j === 4 || j === 9 ? r - 0.241 : l + 0.271;
            B(xx - 0.131, -0.178, 0.17, xx + 0.112, 0.137, 2.624, metal);
            for (const q of [1.376, 1.495, 1.614, 1.733])
              B(xx - 0.089, -0.216, q, xx + 0.079, -0.171, q + 0.022, zinc);
          }
        }
        if (accent || porch || !k) {
          const tint = east ? ink : accent ? cinnabar : !k ? metal : zinc;
          const ln = accent ? 0.194 : 0.11;
          for (const x of [l - 0.065, r + 0.065])
            B(x - 0.073, -ln, lo - 0.115, x + 0.073, 0.042, t - 0.274, tint);
          B(l - 0.154, -ln, t - 0.384, r + 0.154, 0.059, t - 0.273, tint);
          if (accent) B(l - 0.146, -0.187, lo - 0.224, r + 0.146, 0.073, lo - 0.089, east?oak:tint);
        }
        if ((!k && !fitted) || (accent && k === 1)) stacked(l, r, lo, t - 0.365, id === 360369 && i === 5);
        if (courtyard && !k && (j === 0 || j === 2 || j === 5)) {
          B(a + 0.465, -0.891, 0.097, b - 0.389, -0.239, 0.372, concrete);
          B(a + 0.519, -0.845, 0.343, b - 0.445, -0.306, 0.402, peat);
          const q = v(...p[i]).add(
            v(...p[i + 1])
              .sub(v(...p[i]))
              .unit()
              .scale((a + b) * 0.5),
          );
          shrub(
            q.x + 0.571,
            q.y,
            j === 0 ? species.Yew : j === 2 ? species.Spirea : species.Hosta,
            1.51,
            0.907,
            0.402,
            j === 2 ? 1.364 : 0.92,
          );
        }
        if (
          !k &&
          i !== 3 &&
          !(id === 360369 && i === 5) &&
          !courtyard &&
          (id !== 360367 || j === 1 || j === 5 || j === 7)
        ) {
          const x = (a + b) / 2;
          B(a + 0.27, -0.971, 0.117, b - 0.27, -0.201, 0.347, concrete);
          const o = v(...p[i]),
            u = v(...p[(i + 1) % p.length])
              .sub(o)
              .unit(),
            d = Z.cross(u);
          const q = o.add(u.scale(x)).sub(d.scale(0.577));
          shrub(q.x, q.y, species.Spirea, 1.46, 0.92, 0.344);
        }
        B(l - 0.06, -0.057, lo - 0.093, r + 0.052, 0.06, lo, iron);
        if (porch) balcony(a + 0.27, b - 0.27, z + 0.071, ivory);
      }
    }
  }
  B(-0.027, -0.115, h - 0.372, w + 0.059, 0.116, h - 0.269, lead);
  if (i !== 3) {
    for (let j = 0; j <= count; j++) {
      const x = (w * j) / count;
      B(x - 0.076, -0.084, 0.123, x + 0.068, 0.026, h - 0.212, id===360369&&i===5?zinc:metal);
    }
    for (let j = 1; j <= n; j++) {
      const z = (j * h) / n;
      const east=id===360369&&i===5;
      B(-0.033, -0.153, z - 0.174, w + 0.033, 0.072, z + 0.016, east?chalkPanel:j === 1 || j === n ? zinc : metal);
      if(east&&(j===1||j===3||j===5))B(0,-.178,z-.183,w,-.148,z-.051,oak);
    }
  }
}
function madison() {
  const info = [
    [360366, '428 Macpherson / west', 4, warmGrey],
    [360367, '200 Madison / west setback', 5, peat],
    [360369, '420 Macpherson / east', 6, metal],
    [360368, '200 Madison / lift and link', 6, coal],
  ];
  for (const [id, name, floors, m] of info) {
    const [h, p] = lots[id];
    group('麦迪逊庭院 · Madison View / ' + name);
    if (id === 360369) madisonVerge();
    perimeter(p, (w, i) => {
      const work = (count, decks = [], entry = -1) => apartment(w, h, floors, count, m, decks, entry, id, p, i);
      if (id === 360366 && i === 0) work(3, [0, 1], 2);
      else if (id === 360366 && i === 3) work(6, [1, 4]);
      else if (id === 360366 && i === 1) work(6);
      else if (id === 360367 && i === 7) work(9, [0, 3, 6]);
      else if (id === 360367 && i === 1) work(6);
      else if (id === 360369 && i === 3) work(12, []);
      else if (id === 360369 && i === 4) work(3, [0, 2]);
      else if (id === 360369 && i === 5) work(15, [0, 3, 5, 8, 12, 14], 12);
      else if (id === 360368 && i === 0) liftLink(w,h);
      else if (w > 8 && i !== 0) rear(w, h, m, floors);
      else panel(0, w, 0, 0.112, h, m);
      B(0, -0.107, h - 0.103, w, 0.117, h + 0.167, ivory);
    });
    plate(p, h, chalkStone);
  }
  group('麦迪逊院桥与花园 · Madison View courtyard');
  for (const z of [3.15, 6.09, 9.042, 11.951]) {
    B(190.29, 1730.83, z - 0.227, 201.65, 1733.073, z, chalkStone);
    for (const y of [1730.89, 1733.039]) {
      panel(190.4, 201.55, y, z + 0.093, z + 1.069, glass);
      B(190.41, y - 0.034, z + 1.067, 201.54, y + 0.033, z + 1.122, ink);
      for (let k = 0; k <= 8; k++)
        B(190.46 + 1.362 * k, y - 0.028, z, 190.515 + 1.362 * k, y + 0.029, z + 1.08, zinc);
    }
  }
  courtWalk();
  // The orthophoto shows a pair of green roof bands, on the east wing only.
  for (const [a, b] of [
    [202.91, 206.27],
    [208.57, 212.378],
  ]) {
    B(a, 1703.51, 17.601, b, 1745.57, 17.711, turf);
    for (let y = 1707; y < 1745; y += 4.262) B(a, y, 17.71, b, y + 0.13, 17.723, concrete);
  }
  plant(181.16, 1730.37, 14.8, 5.031, 5.1, 1.017);
  plant(186.792, 1738.63, 14.8, 1.691, 4.677, 0.886);
  for (let i = 0; i < 4; i++) B(180.18, 1707.02 + i * 4.173, 12.016, 187.5, 1707.94 + i * 4.173, 12.137, turf);
  B(161.42, 1700.93, 0.107, 176.8, 1757.19, 0.157, tar);
  for (let j = 0; j <= 16; j++)
    for (const x of [161.79, 171.09])
      B(x, 1703.11 + j * 2.841, 0.158, x + 5.398, 1703.196 + j * 2.841, 0.166, ivory);
}
// The terraced fronts face the parks. Garage doors are deliberately on
// the inward-facing lanes. Numbering follows the One Address ordering.
function lane(w, units, h, m) {
  const head = 2.614;
  for (let j = 0; j < units; j++) {
    const a = (w * j) / units,
      b = (w * (j + 1)) / units;
    panel(a, b, 0, 0.09, head, m);
    B(a + 0.201, -0.051, 0.133, b - 0.201, 0.039, head - 0.227, lead);
    for (let k = 0; k < 6; k++) panel(a + 0.271, b - 0.271, -0.057, 0.19 + k * 0.344, 0.509 + k * 0.344, ash);
    for (let i = 0; i < 2; i++)
      lightwell(
        a + ((b - a) * i) / 2,
        a + ((b - a) * (i + 1)) / 2,
        head,
        h,
        m,
        1.114,
        head + 1.927,
        head + 3.661,
        ink,
        2,
        0,
      );
  }
}
function castleHill() {
  const parts = [
    [lots[358511][1], 11.3, '201–205 Walmer', 0, 8, 3, 205, -2],
    [terraces[0], 10.508, '207–213 Walmer', 3, 1, 4, 213, -2],
    [terraces[1], 10.741, '215–221 Walmer', 7, 1, 2, 217, -2],
    [terraces[2], 10.813, '223–225 Walmer', 3, 1, 2, 225, -2],
    [lots[356164][1], 9.95, '490–494 Macpherson', 1, 3, 3, 494, -2],
    [terraces[3], 10.17, '226–232 Spadina', 1, 3, 4, 226, 2],
    [terraces[4], 10.17, '234–240 Spadina', 1, 3, 4, 234, 2],
  ];
  for (const [p, h, name, main, rearFace, n, no, step] of parts) {
    group('城堡山联排住宅 · Castle Hill / ' + name);
    if(p===terraces[0]) yardEdges(358507);
    perimeter(p, (w, i) => {
      if (i === main) castleFront(p, i, w, name, no, step, n, h);
      else if (p === terraces[1] && i === 5) castleFront(p, i, w, name, 221, -2, 2, h);
      else if (i === rearFace && w > 5.8) lane(w, n, h, stucco);
      else if (p === lots[358511][1] && i >= 2 && i <= 4) {
        for (let k = 0; k < 3; k++)
          lightwell(
            0,
            w,
            (k * h) / 3,
            ((k + 1) * h) / 3,
            pale,
            1.519,
            (k * h) / 3 + 0.671,
            ((k + 1) * h) / 3 - 0.659,
            ink,
            2,
            1,
          );
      } else if (p === lots[358511][1] && i === 6) {
        for (let f = 0; f < 3; f++)
          for (let m = 0; m < 4; m++)
            lightwell(
              (w * m) / 4,
              (w * (m + 1)) / 4,
              0.11 + (f * h) / 3,
              ((f + 1) * h) / 3,
              pale,
              1.48,
              (f * h) / 3 + 0.771,
              ((f + 1) * h) / 3 - 0.481,
              ink,
              2,
              2,
            );
      } else if (p===terraces[1]&&i===6) {
        // Four metre turn between the two pairs on Walmer. Preserve
        // aperture centres and avoid entering either front bay.
        const dh=(h-.11)/3;
        for(let f=0;f<3;f++){
          const low=.11+f*dh,lo=low+dh*.32,top=low+dh*.79;
          const dep=[1.346,1.58,1.303][f];
          lightwell(0,w,low,low+dh,stucco,1.22,lo,top,iron,1,2,dep);
          furnish('NLB'[f],w/2-.61,w/2+.61,0,lo,top,dep);
        }
      } else rear(w, h, stucco, 3);
      B(-0.029, -0.157, h - 0.117, w + 0.031, 0.22, h + 0.098, ivory);
    });
    plate(p, h, ash);
    const xs = p.map((k) => k[0]),
      ys = p.map((k) => k[1]),
      l = Math.min(...xs),
      b = Math.min(...ys),
      r = Math.max(...xs),
      t = Math.max(...ys);
    const spadina = p === terraces[3] || p === terraces[4],
      a = spadina ? l + 6.51 : l + 4.271;
    B(a, b + 1.46, h, a + 6.617, t - 1.317, h + 2.279, pale);
    B(a - 0.092, b + 1.36, h + 2.272, a + 6.704, t - 1.205, h + 2.46, ivory);
    for (let y = b + 2.467; y < t - 2; y += 4.57) {
      B(a + 2.18, y, h + 2.44, a + 3.43, y + 1.261, h + 2.762, lead);
      B(a + 2.274, y + 0.113, h + 2.759, a + 3.331, y + 1.179, h + 2.811, zinc);
    }
  }
  group('城堡山车库巷 · Castle Hill mews');
  // Keep the soil between garages 3965147, 3965143 and 3965137.
  // EOR 1399 owns the whole lane, up to the garage thresholds.
  apron(70.02, 73.895, 1701.52, 1731.04, 0.163, tar);
  apron(62.31, 73.895, 1731.04, 1768.11, 0.163, tar);
  apron(73.827, 94.68, 1726.92, 1733.412, 0.164, tar);
  B(100.389, 1733.54, 0.091, 117.183, 1768.08, 0.158, turf);
  B(101.021, 1733.52, 0.158, 102.88, 1767.88, 0.169, cream);
  // Eight different step axes connect to Spadina through connection().
  // Use those actual walks for the eight joints. A free-running seven
  // axis grid used to run through the fences and beds at 226–240.
  for (const [y, w, hand] of [[1733.6,18.3,'LRRL'],[1752.05,19.05,'RLRL']])
    for(let j=0;j<hand.length;j++) {
      const c=y+(j+(hand[j]==='R'?.775:.225))*w/4;
      for(const x of [103.363,104.294,105.592]) B(x,c-.719,.177,x+.021,c+.719,.186,chalkStone);
    }
}
function parkette() {
  group('麦克弗森步道与共享单车站 · Macpherson / Spadina approach');
  B(132.29, 1697.93, 0.091, 161.22, 1766, 0.153, turf);
  span([132.92, 1697.06], [155.91, 1764.66], (w) => {
    B(0, -1.27, 0.138, w, 1.27, 0.182, cream);
    for (let x = 2; x < w; x += 2.849) B(x, -1.27, 0.182, x + 0.028, 1.27, 0.19, stone);
  });
  B(139.92, 1696.31, 0.106, 151.83, 1697.376, 0.206, concrete);
  for (let k = 0; k < 15; k++) {
    const x = 140.238 + k * 0.73;
    B(x - 0.066, 1696.47, 0.197, x + 0.102, 1697.19, 0.62, iron);
    B(x - 0.103, 1696.597, 0.476, x + 0.126, 1697.06, 0.927, ink);
    B(x - 0.091, 1696.609, 0.923, x + 0.113, 1697.048, 0.989, fern);
  }
  B(151.577, 1696.5, 0.159, 152.213, 1696.72, 2.132, ink);
  panel(151.613, 152.167, 1696.493, 0.874, 1.601, ash);
  panel(151.613, 152.167, 1696.493, 1.652, 2.09, green);
  label('BIKE', 151.889, 1696.482, 1.809, 0.474, 0.128, ivory);
  for (const [x, y] of [
    [138.72, 1712.12],
    [146.19, 1734.06],
    [109.423, 1749.88],
  ]) {
    B(x - 0.84, y, 0.205, x + 0.84, y + 0.429, 0.439, concrete);
    for (let i = 0; i < 4; i++) B(x - 0.97, y + 0.105 * i, 0.438, x + 0.97, y + 0.105 * i + 0.096, 0.491, oak);
    for (let i = 0; i < 3; i++)
      B(x - 0.97, y + 0.411, 0.583 + 0.111 * i, x + 0.97, y + 0.483, 0.684 + 0.111 * i, oak);
    for (const d of pair) B(x + d * 0.683, y + 0.466, 0.119, x + d * 0.683 + 0.064, y + 0.536, 0.955, iron);
  }
}
export function macpherson() {
  madison();
  castleHill();
  parkette();
}

export { macpherson as previewSelection };
