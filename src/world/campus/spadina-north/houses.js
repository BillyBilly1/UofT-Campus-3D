import {front43,sage,court51} from './madison-court.js';
import {largeHead,localPorch,cellar,brickEntry} from './annex-fronts.js';
import {annexPorch,stonePath,roundLight,carvedHouse} from './annex-porches.js';
import {walmerPair} from './walmer-pair.js';
import { furnish, openingStyle, livingBay, houseHardware, returnDepth, parlour } from './room-fittings.js';
import {villaFrame,insideMadison,villaRoof,garden138} from './madison-villa.js';
import { surveyedFront, surveyedGarden, surveyedRoof } from './survey-houses.js';
import { eastReturn, easternWall, courtGarden } from './court-entries.js';
import {
  inventoryOpenings,
  madisonDoor,
  brickPorch,
  photoWall,
  pairedLight,
  madison181,
  inventoryYard,
} from './madison-return.js';
import { kendal4 } from './kendal4.js';
import { joinedDoors, sideRecess, bayGarden120 } from './paired-vestibules.js';
import { eastDeck } from './streetside.js';
import { inventoryWall } from './inventory-surrounds.js';
import { walmerEast } from './walmer-history.js';
import { scallops, leasedHouse } from './spadina-semis.js';
import { streetJoinery, townLights, townDoor } from './spadina-entries.js';
import { upperCode, courses, individualBed } from './madison-detail.js';
import { pairedEntry, lintel, carvedPanel } from './annex-trim.js';
import { institutions } from './institutions.js';
import { madison } from './madison.js';
import { verandah, balconies, steppedParapet, frontBed } from './verandah.js';
import { pitched } from './roofs.js';
import { connection, reach } from './walks.js';
import { apron, hood, fanlight, coursedPlinth } from './joinery.js';

import {
  B,
  X,
  Y,
  Z,
  v,
  span,
  place,
  quad,
  tri,
  panel,
  rod,
  plate,
  glazing,
  oriel,
  inscription,
  roofUnit,
  archCourse,
  sash,
  entrance,
  stoop,
  gable,
  gardenPlaque,
  lights,
  white,
  lead,
  iron,
  cream,
  timber,oak,
  concrete,
  stone,
  bronze,
  redbrick,
  shingles,
  roofBrown,
  copper,
  sill,
  band,
  navy,
  moss,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
import { elevations } from './elevations.js';

const dot = (a, b) => a.x * b.x + a.y * b.y;
const west = new Set([
  357542, 357470, 357474, 357467, 359908, 357643, 357645, 357641, 357749, 357638, 357918, 357892, 357640,
  359964, 359970, 357914, 357518, 357817, 357516, 359973, 359972, 359971, 359825, 357682, 359824, 357675,
  357512, 357497, 357502, 359819, 357569, 357610, 357602, 357665,
]);
const south = new Set([357145, 357367, 357370]);
const north = new Set([357802, 357819, 357933, 358027, 357996, 359909]);
function axis(id, p) {
  if (madison[id]) return Y.scale(p[0][0] > 220 ? -1 : 1);
  if (north.has(id)) return X.scale(-1);
  if (south.has(id)) return X;
  return Y.scale(west.has(id) || (p[0][0] > 126 && p[0][0] < 176) ? -1 : 1);
}
const isDoor = (c) => 'dpa'.includes(c);
// The position of a porch depends on the actual wall, not the parcel box.
function wallRuns(id, p) {
  const u = axis(id, p),
    k = Z.cross(u);
  const profile = p.map((a) => dot(v(...a), k)),
    near = Math.min(...profile);
  const runs = [];
  for (let j = 0; j < p.length; j++) {
    const a = v(...p[j]),
      d = v(...p[(j + 1) % p.length]).sub(a);
    if (dot(d, u) > 1.16 && dot(d.unit(), u) > 0.81 && dot(a, k) < near + 5.7)
      runs.push({ id,index: j, a, d, w: d.len(), sp: dot(a, u) });
  }
  runs.sort((a, b) => a.sp - b.sp);
  if (!runs.length) throw Error('Unresolved frontage ' + id);
  return { runs, u, k, near };
}
function distribute(runs, line) {
  const parts = line.split('/');
  if (parts.length === runs.length) {
    for (const [i, r] of runs.entries()) r.cells = parts[i];
    return;
  }
  const chars = parts.join(''),
    total = runs.reduce((s, r) => s + r.w, 0);
  let x = 0;
  for (const r of runs) {
    r.cells =
      chars.slice(Math.round((x * chars.length) / total), Math.round(((x + r.w) * chars.length) / total)) ||
      's';
    x += r.w;
  }
}
function turret(x, z, w, h, m, trim, roof) {
  const r = w * 0.46;
  rod(v(x, 0, 0.14), v(x, 0, z), r, m, 10);
  for (let j = 0; j < 5; j++) {
    const p = (i) => [x - r * Math.cos((i * Math.PI) / 5), -0.002 - r * Math.sin((i * Math.PI) / 5)];
    span(p(j), p(j + 1), (d) => {
      for (const a of [z, z + (h - z) * 0.5]) {
        const top = a + (h - z) * 0.5;
        panel(0, d, 0, a, a + 0.39, m);
        panel(0, d, 0, top - 0.48, top, m);
        if (j % 2 === 1) panel(0, d, 0, a + 0.39, top - 0.48, m);
        else lights(0, d, a + 0.39, top - 0.48, 1, trim, 0, 0.54);
        for (const l of [a + 0.37, top - 0.47]) B(-0.02, -0.085, l, d + 0.02, 0.082, l + 0.096, trim);
        B(-0.039, -0.024, a, 0.049, 0.105, top, m);
      }
    });
  }
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5;
    rod(v(x + r * Math.cos(a), r * Math.sin(a), h + 0.013), v(x, r * 0.001, h + 1.913), 0.026, lead, 4);
  }
  rod(v(x, 0, h - 0.21), v(x, 0, h), r + 0.18, trim, 10);
  rod(v(x, 0, h), v(x, 0, h + 1.87), r + 0.26, roof, 10, 0.046);
  rod(v(x, 0, h + 1.77), v(x, 0, h + 2.28), 0.047, lead, 5);
}
export function side(w, h, n, m, rear, street = false, trim = cream) {
  const pitch = (h - 0.6) / n,
    bays = street && w >= 1.54 ? Math.max(1, Math.round(w / 2.79)) : Math.floor(w / (rear ? 2.91 : 4.48));
  if (!bays) {
    panel(0, w, 0, 0.08, h, m);
    return;
  }
  panel(0, w, 0, 0.085, 0.6, band);
  for (let j = 0; j < n; j++) {
    const z = 0.6 + j * pitch;
    for (let i = 0; i < bays; i++) {
      const x = (w * (i + 0.5)) / bays,
        r = street ? Math.min(0.779, (w / bays) * 0.382) : rear ? 0.72 : 0.48,
        a = (i * w) / bays,
        b = ((i + 1) * w) / bays;
      const lo = z + 0.251 * pitch,
        hi = z + 0.802 * pitch;
      panel(a, x - r, 0, z, z + pitch, m);
      panel(x + r, b, 0, z, z + pitch, m);
      panel(x - r, x + r, 0, z, lo, m);
      panel(x - r, x + r, 0, hi, z + pitch, m);
      sash(x - r, x + r, 0, lo, hi, r > 0.644 ? 2 : 1, trim, street && !j);
      if (street) {
        if (!j) archCourse(x, -0.02, hi + 0.055, r + 0.031, 0.167, 0.117, sill, 7);
        else B(x - r - 0.119, -0.089, hi + 0.024, x + r + 0.119, 0.03, hi + 0.159, band);
      }
      B(x - r - 0.09, -0.118, lo - 0.087, x + r + 0.09, 0.08, lo, stone);
    }
  }
}
function porch(x, w, z, trim, roof, d) {
  const r = w * 0.47;
  B(x - r, -d, z + 2.42, x + r, 0.11, z + 2.55, trim);
  for (const u of [x - r + 0.091, x + r - 0.091]) {
    B(u - 0.07, -d + 0.063, z, u + 0.07, -d + 0.203, z + 2.44, trim);
    for (const a of [z, z + 2.28]) B(u - 0.119, -d + 0.02, a, u + 0.118, -d + 0.241, a + 0.14, trim);
    rod(v(u, -d + 0.123, z + 1.98), v(u, -d + 0.52, z + 2.431), 0.046, trim, 4);
  }
  quad(
    v(x - r - 0.11, -d - 0.14, z + 2.58),
    v(x + r + 0.11, -d - 0.14, z + 2.58),
    v(x + r + 0.11, 0.015, z + 2.96),
    v(x - r - 0.11, 0.015, z + 2.96),
    roof,
  );
  B(x - r - 0.11, -d - 0.15, z + 2.49, x + r + 0.11, -d - 0.087, z + 2.584, trim);
}
function courtDepth(p) {
  if (p.x > 177) return Math.max(1.09, 212 - p.x);
  if (p.x < 70) return Math.max(1.15, p.x - (p.y > 1049 ? 32.6 : p.y > 900 ? 12 : 5));
  if (p.x > 125) return Math.max(1.19, p.x - (p.y > 1266 ? 135.7 : 133.83));
  return Math.max(1.09, (p.y > 1266 ? 114.7 : 111.83) - p.x);
}
function front(id, r, h, n, m, trim, roof, no, rich) {
  if(id===359972)return walmerPair(r,h);
  const { a, d, w, cells } = r,
    dir = d.unit(),
    into = Z.cross(dir);
  const width = w / cells.length;
  if (id === 357190) return madison181(r, h);
  if ([357255, 357778, 357894].includes(id)) return surveyedFront(id, r, h);
  const note = madison[id]?.[6] ?? '',
    wrap = note.includes('verandah') || note.includes('portico') || note.includes('Tuscan');
  const mid = a.add(d.scale(0.5));
  const landing = reach(mid, into);
  const extent = Math.max(0.87, Math.min(landing?.d ?? courtDepth(mid), 12));
  const rise = Math.min(
    1.28,
    Math.max(0.32, (extent - 0.55) * 0.34),
    Math.max(0.48, (id === 357751 ? Math.max(3 * n + 0.56, h - Math.min(1.46, h * 0.127)) : h) / n - 2.53),
  );
  const step = (h - rise) / n;
  const toWorld = (x, y) => a.add(dir.scale(x)).add(into.scale(y));
  const obstacle = (x, y, u, t) => {
    const p = toWorld(x, y),
      q = toWorld(u, t);
    block(p.x, p.y, q.x, q.y);
  };
  // A separate turf box per wall facet produces diagonal gaps where
  // staggered bays meet. Use the continuous underlying ground here.
  const continuous=[357497,357502,357610,357602,357675,357569,359964,
    357407,357333,357751,357072,359820,357665,359857,359854,356992,357086,357207,357253,356981,359830,359848,359831,359826,359971,357091,359853,357172,357010,357189,357424,357168,357398].includes(id);
  // The street-wide turf is already present beneath these stepped
  // terraces. Preserve the fence/planting details independently.
  for (let b = 0; b < cells.length; b++) {
    const c = cells[b],
      x = (b + 0.5) * width,
      l = b * width,
      u = l + width;
    const rad = Math.min(width * 0.406, c === 's' || c === 'h' ? 0.573 : c === 'w' ? 0.917 : 1.21);
    const garage=id===357275&&r.ordinal===2;
    const terrace=id===356981&&((r.ordinal===2&&b<2)||r.ordinal===1);
    // 34 has a paved frontage with freestanding planters. The blind
    // curbside beds formerly crossed the paving behind the forecourt.
    if (!garage&&!terrace&&!(id===359831&&b===0)&&!(id===357638&&b===0)
        &&!isDoor(c)&&extent>3.6&&landing&&![357054,359841,359819,357091,357424,356968,359857].includes(id)) {
      if(id!==359898)frontBed(r, l, u, extent, trim, into, dir, note);
      if(!continuous) individualBed(id, r, l, u, extent, into, dir);
    }
    const bay = (c === 'b'||(id===356981&&r.ordinal===2&&b===3)) && width > 1.79,
      round = c === 'r' && width > 2.5;
    if(id===359971&&r.ordinal===1&&b>1)cellar(l,u,rise);
    else if(!garage) B(l, -0.049, 0.106, u, 0.08, rise, stone);
    if (round) {
      const radius = Math.min(3.28, width) * 0.46;
      // The round projection occupies only a fraction of the surveyed wall.
      // Take both cheeks back to the brickwork and close the room behind it.
      panel(l, x - radius, 0, rise, h, m);
      panel(x + radius, u, 0, rise, h, m);
      panel(x - radius, x + radius, 0.719, rise, h, bronze);
      for (const f of [-1, 1]) {
        const p = x + f * radius;
        quad(v(p, 0, rise), v(p, 0.719, rise), v(p, 0.719, h), v(p, 0, h), m);
        B(p - 0.047, -0.049, rise, p + 0.047, 0.092, h, trim);
      }
      turret(x, rise, Math.min(3.28, width), h, m, trim, roof);
      obstacle(x - rad, -rad, x + rad, -0.01);
      continue;
    }
    for (let j = 0; j < n; j++) {
      if(!j&&largeHead(id,r,b,rise,step,m))continue;
      if (inventoryOpenings(id, r, j, b, rise, step, m)) continue;
      if(id===359828&&r.ordinal===1&&j===1){
        roundLight(w,rise+step,h,m,trim);
        continue;
      }
      if (id === 357751 && j) {
        if (b === 0 && j === 1) townLights(w, rise + step, h);
        continue;
      }
      if (id === 360177 && j === 1 && r.index === 6) {
        if (b === 0) {
          const x = w * 0.5,
            lo = rise + step + 1.126,
            hi = h - 0.708,
            dx = 2.286;
          panel(0, x - dx, 0, rise + step, h, m);
          panel(x + dx, w, 0, rise + step, h, m);
          panel(x - dx, x + dx, 0, rise + step, lo, m);
          panel(x - dx, x + dx, 0, hi, h, m);
          oriel(x, 0, lo, hi, dx, 0.935, bronze);
          apron(x, dx, 0.935, rise + step + 0.856, lo, timber, bronze);
          apron(x, dx, 0.935, hi, h, timber, bronze);
        }
        continue;
      }
      const lo = rise + j * step,
        top = lo + step;
      if (!j && isDoor(c)) {
        const door = Math.min(1.29, width * 0.74),
          dw = id===359898?2.691:Math.min(width * 0.9, 2.12);
        const hd = Math.min(step - 0.28, 2.54),
          recess = Math.min(1.17, extent * 0.333);
        const count = id===359898?6:id===357996?4:Math.max(
          1,
          Math.min(Math.round((rise - 0.161) / 0.164), Math.floor((extent - recess) / 0.29)),
        );
        panel(l, x - door / 2, 0, rise, top, m);
        panel(x + door / 2, u, 0, rise, top, m);
        const arched = (id !== 357751 && c === 'a' && !brickPorch(id, r.ordinal)) || (id===356981&&r.ordinal===2);
        if (arched) fanlight(x, door * 0.5, rise + hd, id===359971?.307:.253, top, m, trim, id===359971?.544:id===356981?.624:.183, 5);
        else panel(x - door * 0.5, x + door * 0.5, 0, rise + hd, top, m);
        const number = id===357996?'':no.shift() || '';
        if(id===359971&&number==='105')brickEntry(x,door,rise,hd,number);
        else if (id === 357873) sideRecess(x, door, rise, hd);
        else if (id === 357154) joinedDoors(x, door, rise, hd, number);
        else if (id === 357021) leasedHouse(x, rise, door, hd, cells === 'bsp');
        else if (id === 357751) townDoor(x, rise, door, hd, number);
        else if (
          !madisonDoor(id, r, x, door * 0.5, rise, rise + hd, number) &&
          !eastReturn(id, r, x, door, rise, rise + hd, number, c) &&
          !pairedEntry(id, x, rise, door, hd, width, trim, number, note)
        )
          entrance(x, 0, rise, door, hd, trim, id===359853?'':number, id===357086 && number?Number(number):0);
        houseHardware(id,x,door*.5,rise,rise+hd,number);
        if(id===359857)court51(x,obstacle,a,into);
        else if([359898,357996,359830,359909,357337,356981,359828,357638,
          357819,357367,357291,356967,357641,357749,357918,
          359831,357518,359971,359824,357675,357091,357275,359853,357257,356968].includes(id)){
          stonePath(id,x,dw,recess,count,rise,obstacle,a,into);
        }else if(id===359908){
          // 53 Walmer. The round return and the adjacent square bay
          // share one stair. Two separate normal projections crossed on
          // the lawn, then reached the same sidewalk at different points.
          if(r.index===2){
            const u=x+.628,left=u-1.37,right=u+1.37;
            stoop(u,-recess,2.74,recess-.45,count,rise);
            B(left,-.45,.104,w,0,rise,stone);
            const c=right-w,dy=-c*(.4-.01*1.25/4.48)/(1.25+.4*.01/4.48);
            quad(v(w,-.45,rise),v(right,-.45,rise),v(right,dy,rise),v(w,0,rise),stone);
            quad(v(right,-.45,.104),v(right,dy,.104),v(right,dy,rise),v(right,-.45,rise),band);
            for (const q of [left+.08,right-.08])
              obstacle(q-.041,-recess-count*.288-.047,q+.041,-.185);
            connection(id,a,into,u,2.408,recess+count*.288-.035,.182);
          }
        }else{
          stoop(x, -recess, dw, recess, count, rise);
          obstacle(x - dw * 0.46, -recess - count * 0.285, x + dw * 0.46, 0.016);
          connection(id, a, into, x, dw * 0.942, recess + count * 0.288 - 0.035, 0.182);
        }
        if(id===356968)front43(x,rise,obstacle);
        else if (wrap && step > 2.61) {
          const left =
            b > 0 && !isDoor(cells[b - 1]) && !['b', 'r'].includes(cells[b - 1]) ? l - width * 0.866 : l;
          const right =
            b + 1 < cells.length && !isDoor(cells[b + 1]) && !['b', 'r'].includes(cells[b + 1])
              ? u + width * 0.866
              : u;
          verandah(x, left, right, rise, recess, step, trim, roof, note);
        } else if (
          id!==357996 && id!==356967 && c === 'p' &&
          step > 2.67 &&
          ![
            357088, 357610, 357638, 357502, 357569, 359909, 357542, 357045, 357751, 357605, 357894, 357255,
            357154, 357224, 357021, 357926, 357518, 357640, 359971, 359824, 357675,
          ].includes(id)
        )
          porch(x, Math.min(2.68, width), rise, trim, roof, recess);
        if (id === 360177 && c === 'a') {
          for (const side of [-1, 1]) {
            const a = x + side * 0.979;
            B(a - 0.141, -0.182, rise, a + 0.141, 0.038, rise + hd + 0.23, white);
            B(a - 0.202, -0.226, rise + hd + 0.17, a + 0.202, 0.104, rise + hd + 0.29, cream);
            rod(v(a, -0.183, rise + hd + 0.33), v(x, -0.183, rise + hd + 0.721), 0.074, white, 4);
          }
          B(x - door * 0.5, -0.036, rise, x + door * 0.5, 0.066, rise + 0.827, navy);
        }
        if (arched&&id!==359971) {
          archCourse(x, -0.018, rise + hd, door * 0.5 + 0.019, 0.268, 0.163, sill, 13);
          hood(
            x,
            -0.03,
            rise + hd,
            door * 0.5 + 0.182,
            0.431,
            [
              [0, 0.062],
              [0.021, 0.121, stone],
              [0.058, 0.123, cream],
              [0.093, 0.011, band],
            ],
            13,
          );
        }
        if (rich) {
          B(x + door * 0.491, -0.21, rise + 1.47, x + door * 0.539 + 0.12, 0, rise + 1.79, bronze);
          B(x + door * 0.5, -0.224, rise + 1.51, x + door * 0.5 + 0.138, -0.16, rise + 1.743, cream);
        }
        continue;
      }
      const finish =
        (!j && note.includes('stone base')) || (id === 356922 && mid.y < 1171.05 && mid.y > 1156.19)
          ? band
          : id === 357349 && j
            ? band
            : j > 0 && note.includes('stucco')
              ? cream
              : m;
      if (bay) {
        const dx = Math.min(width * 0.445, 1.51),
          depth = Math.min(dx * 0.618, 0.91);
        panel(l, x - dx, 0, lo, top, finish);
        panel(x + dx, u, 0, lo, top, finish);
        panel(x - dx, x + dx, 0, lo, lo + step * 0.197, finish);
        panel(x - dx, x + dx, 0, top - step * 0.161, top, finish);
        if (id === 357751) {
          const left = x - dx,
            right = x + dx;
          B(left, -depth, 0.155, right, 0.034, lo + step * 0.197, m);
          B(left, -depth, top - step * 0.161, right, 0.038, top, m);
          for (const u of [left, right]) B(u - 0.076, -depth, lo, u + 0.076, 0.052, top, m);
          sash(left + 0.053, right - 0.053, -depth, lo + step * 0.197, top - step * 0.161, 2, trim, true);
          furnish('T',left+.053,right-.053,-depth,lo+step*.197,top-step*.161,1.24);
          obstacle(x - dx * 0.72, -depth, x + dx * 0.72, 0);
          continue;
        }
        const bayTrim = id===356968?sage:id===359853||id===357638 ? lead : id === 357168 && b === 0 ? moss : trim;
        const style=openingStyle(id,r.ordinal,b,j);
        const room=id===357207?(j?1.566:b===0?2.136:1.872):style?(returnDepth(id,style,j)??(j?1.486:1.981)):0;
        oriel(x, 0, lo + step * 0.197, top - step * 0.161, dx, depth, bayTrim,room,id===356981||id===357638||id===356968||id===359824);
        if(id!==357168)livingBay(style,x,0,lo+step*.197,top-step*.161,dx,depth,bayTrim,room);
        if (id === 357168 || id === 357207)
          pairedLight(id, x, dx, depth, lo + step * 0.197, top - step * 0.161, b, j);
        apron(x, dx, depth, j ? lo - step * 0.161 : 0.151, lo + step * 0.197, id===356968?sage:id===359853?lead:j ? finish : band, bayTrim);
        if(id===359853){
          // The attic arch retains its original finish. Only the two
          // projecting storeys are wrapped in dark metal and flashings.
          for(const s of [-1,1]){
            const q=x+s*dx*.69;
            B(q-.062,-depth-.079,lo+.071,q+.062,-depth+.036,top,lead);
          }
          apron(x,dx+.017,depth+.022,top-.116,top,lead,iron);
        }
        if (id===357207 && !j) {
          // Carry the projecting stone drip across all three bay facets.
          const h=b===0?.394:.483;
          apron(x,dx+.012,depth+.019,h-.129,h,stone,band);
          const r=dx*.687;
          for(let k=0;k<6;k++){
            const s=x-r+r*k/3;
            B(s,-depth-.032,h+.091,s+r/3-.009,-depth+.018,h+.207,k%2?band:stone);
          }
        }
        carvedPanel(id, x, dx, depth, j ? lo - step * 0.161 : 0.151, lo + step * 0.197, bayTrim, note);
        if(id===356981&&!j){
          apron(x,dx+.018,depth+.026,top-step*.161,top,cream,stone);
          const y=-depth-.123;
          B(x-.139,y,top-step*.168,x+.139,y+.236,top-step*.056,sill);
          B(x-.171,y-.011,top-step*.071,x+.171,y+.271,top-step*.048,cream);
        }
        if (j === n - 1) apron(x, dx, depth, top - step * 0.161, top, id===359853 ? lead : finish, bayTrim);
        if (!j) obstacle(x - dx * 0.72, -depth, x + dx * 0.72, 0);
        continue;
      }
      {
        const c = j ? upperCode(id, r, b, cells[b]) : cells[b];
        const rad = Math.min(width * 0.406, c === 's' || c === 'h' ? 0.573 : c === 'w' ? 0.917 : 1.21);
        const z = lo + step * (j ? 0.211 : 0.183),
          t = lo + step * (c === 't' ? 0.868 : 0.793);
        panel(l, x - rad, 0, lo, top, finish);
        panel(x + rad, u, 0, lo, top, finish);
        panel(x - rad, x + rad, 0, lo, z, finish);
        const on86 = id === 359848 && !j;
        const lift = on86 ? 0.346 : 0.232;
        if (c === 'h') fanlight(x, rad, t, lift, top, finish, on86 ? cream : trim, 0.13, 3);
        else panel(x - rad, x + rad, 0, t, top, finish);
        const style=openingStyle(id,r.ordinal,b,j);
        const d=id===357091?(j?1.563:2.146):returnDepth(id,style,j)??(rich||!j?1.24:.72);
        sash(
          x - rad,
          x + rad,
          0,
          z,
          t,
          c === 't' ? 3 : c === 's' || c === 'h' ? 1 : 2,
          trim,
          rich || j === 0,
          d,
        );
        parlour(id,style,x-rad,x+rad,z,t,d);
        if(!j&&[356981,359854,357253,357337].includes(id)){
          B(x-rad-.076,-.19,z-.142,x+rad+.077,.049,z-.073,sill);
          for(let u=x-rad+.182;u<x+rad-.068;u+=.418)panel(u,u+.017,-.192,z-.139,z-.076,band);
        }
        if(id===359909) furnish(['B','N','T'][r.ordinal],x-rad,x+rad,0,z,t,1.24);
        if(id===357091||id===357275)insideMadison(id,r,b,j,x-rad,x+rad,z,t);
        lintel(id, x, rad, z, t, j, c, trim, note);
        if (note.includes('multipane') && rad > 0.678 && !(id === 356981 && (!j || r.ordinal !== 2))) {
          for (const f of [-0.589, 0, 0.589])
            panel(x + f * rad - 0.017, x + f * rad + 0.017, 0.034, z, t, trim);
          for (const f of [0.28, 0.734])
            panel(x - rad, x + rad, 0.033, z + f * (t - z), z + f * (t - z) + 0.033, trim);
        }
        if (c === 'h') {
          if (on86) archCourse(x, -0.094, t, rad + 0.009, lift + 0.005, 0.148, redbrick, 11);
          else archCourse(x, -0.04, t, rad + 0.025, lift, 0.137, sill, 9);
        } else if (rich && j === 0)
          for (const s of [-1, 1])
            B(x + s * rad - 0.047, -0.106, z, x + s * rad + 0.056, 0.031, t + 0.07, trim);
      }
    }
  }
  localPorch(id,r,rise,step,obstacle);
  annexPorch(id,r,rise,step,h,extent,obstacle);
  photoWall(id, r, rise, step, h);
  easternWall(id, r, rise, step);
  if (!(id===357275&&r.ordinal===2)&&![356981, 359848, 359826, 359857].includes(id)) inventoryWall(id, r, rise, step, h, trim);
  if(![359971,359824,357675].includes(id))eastDeck(id, r, rise, step, h, trim, m, extent);
  walmerEast(id, r, rise, step, h);
  streetJoinery(id, r, rise, step, extent, trim);
  if (id === 357751) return;
  if(id===357091)villaFrame(r,rise,step,h,m);
  else courses(id, r, h, rise, step, m, trim);
  if (note.includes('stone base'))
    B(-0.021, -0.108, rise + step - 0.162, w + 0.021, 0.051, rise + step - 0.058, sill);
  if (id === 359849 && r.cells === 'tw') balconies(w, h, n, step, trim);
  if (note.includes('stepped gable') && (r.cells === 'ab' || r.cells === 'b' || id === 357320))
    steppedParapet(w, h, m, trim);
  if (note.includes('stringcourses'))
    for (const z of [rise + 0.47, rise + step, rise + step + 0.306])
      B(-0.02, -0.087, z, w + 0.02, 0.042, z + 0.109, sill);
  B(-0.027, -0.149, h - 0.194, w + 0.027, 0.087, h - 0.02, trim);
  if (rich&&!(id===357275&&r.ordinal===2)) {
    if (rise > 0.53&&!(id===359971&&r.ordinal===1))
      coursedPlinth(
        0.003,
        w - 0.003,
        -0.066,
        0.134,
        rise - 0.032,
        band,
        Math.max(1, Math.round(rise / 0.312)),
      );
    B(0.005, -0.112, rise - 0.029, w - 0.005, 0.065, rise + 0.064, sill);
    for (let k = 0.21; k < w - 0.11; k += 0.45) B(k, -0.159, h - 0.31, k + 0.088, 0.039, h - 0.175, trim);
    rod(v(0.088, -0.133, 0.19), v(0.088, -0.133, h - 0.203), 0.04, bronze, 5);
  }
}
function crest(id, p, h, frame, roof, m, trim, marks) {
  const { runs, u } = frame;
  const low = Math.min(...p.map((a) => dot(v(...a), u))),
    high = Math.max(...p.map((a) => dot(v(...a), u)));
  const width = high - low,
    pitch = Math.max(1.53, Math.min(3.07, width * 0.277));
  if(id===356981){
    // The inventory pediment stands above a mostly flat roof. The city
    // ortho resolves the west duct run and the rear vents, not their heights.
    for(let i=0;i<p.length;i++)span(p[i],p[(i+1)%p.length],w=>{
      B(0,-.024,h-.075,w,.123,h+.184,m);
      B(-.022,-.06,h+.175,w+.019,.141,h+.231,lead);
    });
    roofUnit(193.121,932.21,h,2.874,1.603,.823);
    roofUnit(195.791,939.87,h,1.774,1.413,.754);
    for(const [x,y,r,t]of [[192.221,930.234,193.411,933.739],[192.324,933.73,195.533,934.441],
       [194.727,934.422,195.53,941.166],[195.507,940.42,196.108,941.151]]){
       B(x,y,h+.276,r,t,h+.746,stone);
       const n=Math.ceil(Math.max(r-x,t-y)/1.013);
       for(let k=0;k<n;k++){
         const a=x+(r-x<t-y?0:(k+.31)*(r-x)/n),b=y+(r-x<t-y?(k+.28)*(t-y)/n:0);
         B(a,b,h+.739,r-x<t-y?r:a+.036,r-x<t-y?b+.037:t,h+.772,lead);
         B(a+.093,b+.062,h,a+.206,b+.175,h+.293,lead);
       }
    }
    for(const [x,y,d]of [[198.943,936.665,.282],[198.129,934.425,.246],[192.876,937.523,.341]]){
      rod(v(x,y,h),v(x,y,h+.496),d,lead,12);
      rod(v(x,y,h+.479),v(x,y,h+.572),d+.061,cream,12);
    }
  }else pitched(id, p, h, pitch, roof, m, trim);
  const marksX = marks.map((q) => low + width * Math.abs(q));
  for (const [i, q] of marks.entries()) {
    const x = marksX[i],
      limit = Math.min(...marksX.filter((_, j) => j !== i).map((f) => Math.abs(f - x)));
    if(id===359824&&q>0){
      // The front gable at 117 spans the stepped pair. Clamping it to
      // the short 1.96 m facet discarded all three attic lights.
      const depth=.82,front=44.42;
      place(v(front,1318.77),Y.scale(-1),()=>{
        gable(2.69,-.049,h-.061,5.38,3.027,4.252,m,roof,trim,true,3);
        B(0,-.045,h-.195,1.96,depth+.034,h-.068,m);
        B(-.016,-.122,h-.106,1.96,depth+.039,h-.019,trim);
      });
      continue;
    }
    const score = (r) =>
      Math.max(0, Math.abs(x - (r.sp + r.w * 0.5)) - r.w * 0.37) + Math.max(0, 2.8 - r.w) * 0.36;
    const edge = runs.reduce((a, b) => (score(a) <= score(b) ? a : b));
    const w = Math.min(edge.w - 0.016, limit * (id===357665?.875:.955), q < 0 ? 2.15 : Math.min(width * 0.574, 5.29));
    const centre = Math.max(w * 0.5, Math.min(edge.w - w * 0.5, x - edge.sp));
    if (w < 0.884) continue;
    const note = madison[id]?.[6] ?? '';
    place(edge.a, edge.d.unit(), () => {
      if (q < 0) {
        const colour=id===357638?(i?lead:cream):trim;
        const b = h + 0.117,
          top = b + 1.31;
        const r = w * 0.366,
          a = centre - r,
          c = centre + r;
        for (const s of [-1, 1]) {
          const j = centre + s * w * 0.421;
          B(j - w * 0.079, 0.248, h - 0.061, j + w * 0.079, 2.491, top, trim);
        }
        B(a, 0.247, h - 0.085, c, 2.49, b + 0.118, trim);
        B(a, 0.247, top - 0.108, c, 2.49, top, trim);
        sash(a, c, 0.247, b + 0.118, top - 0.108, w > 1.751 ? 2 : 1, colour, true);
        gable(centre, 0.239, top - 0.016, w, 0.388 * w, 2.326, colour, roof, colour, false);
      } else {
        gable(
          centre,
          -0.046,
          h - 0.061,
          w,
          id===356981?1.521:Math.min(3.51, w * 0.621),
          Math.min(3.84, 1.317 + w * 0.518),
          id===359857?white:id===357337?iron:id===357996?cream:note.includes('stucco') ? sill : m,
          roof,
          id===359857?iron:trim,true,
        );
        carvedHouse(id,centre,w,h);
        if (id === 357021) scallops(centre, h - 0.061, w);
        if (id!==357337 && note.includes('timber gable') && w > 2.63) {
          const paint=id===359857?iron:trim;
          for (const s of [-1, 1])
            for (let i = 0; i < 3; i++) {
              const u = centre + s * w * (0.238 + 0.071 * i),
                t = h + w * 0.619 * (0.513 - i * 0.142);
              B(u - 0.041, -0.118, h - 0.047, u + 0.041, 0.032, t, paint);
            }
          B(centre - w * 0.443, -0.139, h + 0.033, centre + w * 0.443, 0.028, h + 0.154, paint);
        }
        if (note.includes('oculus')) {
          rod(v(centre, 0.026, h + 0.461 * w), v(centre, -0.144, h + 0.461 * w), 0.261, trim, 12);
          rod(v(centre, -0.133, h + 0.461 * w), v(centre, -0.153, h + 0.461 * w), 0.204, bronze, 12);
        }
      }
    });
  }
}
export function residence([id, height, name, p]) {
  inventoryYard(id);
  courtGarden(id);
  if (id === 358027) return kendal4(p, side);
  if (id === 357873) bayGarden120();
  const [m, trim, line, marks, floors] = madison[id]?.slice(1) ?? elevations[id];
  const frame = wallRuns(id, p);
  distribute(frame.runs, line);
  frame.runs.forEach((r, i) => (r.ordinal = i));
  const hasGables = !!marks.length,
    rich = !!madison[id] || name.includes('Spadina') || [357542, 357049, 357467].includes(id);
  const n = floors || (height > 11.33 ? 3 : 2),
    roof =
      id === 357021||id===357638||id===356968
        ? shingles
        : trim === bronze || m === redbrick
          ? roofBrown
          : trim === moss
            ? copper
            : shingles;
  const h = id===357091 ? 7.783 :
    id === 357255
      ? 8.198
      : id === 357778
        ? 8.496
        : id === 357894
          ? 9.663
          : hasGables
            ? Math.max(3 * n + 0.56, height - Math.min(1.46, height * 0.127))
            : height;
  const numbers = name
    .split(' ')[0]
    .split(/[-–]/)
    .filter((s) => /^\d/.test(s));
  if (id === 357003) numbers.splice(0, 4, '73', '75');
  if (id === 356922) numbers.splice(1, 0, '115', '117');
  if (id === 358052) numbers.splice(1, 0, '95', '97');
  if (id === 359815) numbers.splice(1, 0, '211', '213');
  if (frame.u.y < 0) numbers.reverse();
  for (const r of frame.runs) r.numbers = numbers.splice(0, [...r.cells].filter(isDoor).length);
  for (let j = 0; j < p.length; j++) {
    const r = frame.runs.find((a) => a.index === j);
    if (r) {
      const no = r.numbers;
      place(r.a, r.d.unit(), () => front(id, r, h, n, m, trim, roof, no, rich));
      surveyedGarden(id, r.ordinal);
    } else {
      const a = p[j],
        b = p[(j + 1) % p.length],
        d = v(...b).sub(v(...a));
      if(id===359971&&j===3){
        // The short return beside 105 must finish at its own corner.
        // A 1.24 m deep well intersected the recessed door leaf on
        // the perpendicular front wall.
        span(a,b,(w)=>{
          panel(0,w,0,.107,1.283,stone);
          const pitch=(h-.6)/n;
          for(let level=0;level<n;level++){
            const a=level?.368:.121,b=level?w-.368:.889;
            const lo=.6+(level+.251)*pitch,hi=.6+(level+.802)*pitch;
            const bottom=level?.6+level*pitch:1.283;
            panel(0,a,0,bottom,.6+(level+1)*pitch,m);
            panel(b,w,0,bottom,.6+(level+1)*pitch,m);
            panel(a,b,0,bottom,lo,m);
            panel(a,b,0,hi,.6+(level+1)*pitch,m);
            // A shallow light well, against the actual jamb return of
            // the deeper 105 entrance. Leave the glazing on both floors.
            sash(a,b,0,lo,hi,level?2:1,cream,true,level?.586:.202);
          }
          for(let j=0;j<19;j++){
            const z=1.298+j*.169;
            for(let k=0;k<7;k++){
              if(k<3&&z+.159>.6+.251*pitch&&z<.6+.802*pitch)continue;
              const u=k*w/7;
              B(u+.006,-.053,z,u+w/7-.005,.018,z+.153,(k+j)%3?oak:timber);
            }
          }
        });
        continue;
      }
      if (id === 359908 && j >= 3 && j <= 9) {
        // 53 Walmer: retain the existing round corner wall. The narrow
        // segments alternate fixed lights with masonry panels.
        span(a, b, (w) => {
          panel(0, w, 0, 0.108, 0.648, band);
          for (let k = 0; k < n; k++) {
            const z = 0.648 + (k * (h - 0.648)) / n,
              t = 0.648 + ((k + 1) * (h - 0.648)) / n;
            if (j % 2 === 1) {
              panel(0, w, 0, z, z + 0.518, m);
              panel(0, w, 0, t - 0.523, t, m);
              sash(0, w, 0, z + 0.518, t - 0.523, 1, trim, true);
            } else panel(0, w, 0, z, t, m);
            B(-0.042, -0.114, z - 0.077, w + 0.042, 0.073, z + 0.046, stone);
          }
          B(-0.112, -0.151, h - 0.185, w + 0.103, 0.066, h + 0.04, trim);
        });
        continue;
      }
      if (id === 357470 && j === 11) {
        place(v(...a), d.unit(), () =>
          front(id, { a: v(...a), d, w: d.len(), cells: 'whthw' }, h, n, m, trim, roof, [], true),
        );
        continue;
      }
      if (id === 359907 && [3, 4].includes(j)) {
        const num = j === 3 ? '116' : '114';
        place(v(...a), d.unit(), () =>
          front(id, { a: v(...a), d, w: d.len(), cells: 'p' }, h, n, m, white, roof, [num], true),
        );
        continue;
      }
      const street = !!reach(v(...a).add(d.scale(0.5)), Z.cross(d.unit()), 16);
      span(a, b, (w) => side(w, h, n, m, dot(d.unit(), frame.u) < -0.8, street, trim));
    }
  }
  plate(p, h, id===356981?stone:roof);
  if(id===357091){
    villaRoof(id,p,h,frame,m);
    garden138();
  }else if ([357255, 357778, 357894].includes(id)) surveyedRoof(id, p, h, m, frame);
  else if (id === 359909) {
    // 6A Kendal. The northern projection keeps its flat edge but the rear
    // hip and short ridge are visible on the 2025 aerial.
    pitched(id,p,h,1.817,shingles,m,iron);
    place(frame.runs[1].a,frame.runs[1].d.unit(),()=>{
      const x=2.395,w=2.167,z=h+.278,t=h+1.118;
      for(const q of [-1,1]){
        const u=x+q*.897;
        B(u-.174,.218,h-.036,u+.174,2.588,t,m);
      }
      B(x-.73,.216,h-.016,x+.73,2.501,z,m);
      sash(x-.728,x+.728,.217,z,t,3,iron,true,.92);
      gable(x,.197,t-.027,w,.58,2.338,m,shingles,cream,false);
    });
  } else if (hasGables) crest(id, p, h, frame, roof, m, trim, marks);
  else {
    for (let j = 0; j < p.length; j++)
      span(p[j], p[(j + 1) % p.length], (w) =>
        B(-0.012, -0.048, h - 0.13, w + 0.012, 0.104, h + 0.137, lead),
      );
    const x = p.reduce((s, a) => s + a[0], 0) / p.length,
      y = p.reduce((s, a) => s + a[1], 0) / p.length;
    roofUnit(x, y, h, 1.84, 1.23, 0.78);
  }
  institutions[id]?.(h);
  if (id === 360177)
    place(v(134.22, 841.58), Y.scale(-1), () => {
      gardenPlaque(1.516, 0, 0.51, 2.75, 'TADDLE CREEK', navy);
      inscription('MONTESSORI', 0.52, -0.097, 0.543, 1.97, 0.094, cream);
    });
  if (id === 359911)
    place(v(106.07, 873.26), Y, () => {
      B(0, -0.18, 0.164, 0.97, 0.035, 2.64, navy);
      inscription('AF', 0.086, -0.19, 1.756, 0.79, 0.64, white);
      inscription('ALLIANCE', 0.058, -0.191, 1.264, 0.851, 0.151, white);
      inscription('FRANCAISE', 0.053, -0.192, 1.044, 0.856, 0.15, white);
    });
  if (id === 357045)
    place(v(139.17, 1382.46), Y.scale(-1), () => {
      // Curved parapet and white-bordered triplet above the left bay.
      B(0.203, -0.12, h - 0.07, 5.17, 0.25, h + 1.63, m);
      for (let j = 0; j < 3; j++) {
        const x = 1.29 + 1.04 * j;
        B(x - 0.452, -0.19, h + 0.19, x + 0.452, -0.12, h + 1.32, cream);
        panel(x - 0.365, x + 0.365, -0.204, h + 0.284, h + 1.23, glazing(-7));
      }
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 16,
          b = ((i + 1) * Math.PI) / 16;
        const pt = (t) => v(2.634 + 1.362 * Math.cos(t), -0.137, h + 1.615 + 1.06 * Math.sin(t));
        tri(v(2.634, -0.137, h + 1.615), pt(a), pt(b), m);
        rod(pt(a), pt(b), 0.078, stone, 4);
      }
    });
}
