import { collegeCondo, collegeSlab, collegePlant } from './survey/the-college.js';
import { mansionLots } from './survey/cawthra.js';
import { oneElevation, oneParcel, oneServices } from './survey/campus-one.js';
import {janissDatum} from '../spadina-west/janiss.js';
import {harbordMass} from '../spadina-west/harbord.js';
import {westElevation} from '../spadina-west/fronts.js';
import {linkClaims} from '../spadina-link/plan.js';
import { contextElevation, contextCap } from './quad/index.js';
import { bloorFront } from './bloor/sites.js';
import { charlesLot, museumLot, bloorEastLot, universityLot } from './charles/sites.js';
import { westWall, westRoof } from './west/index.js';
import { robartsLot } from './robarts/mask.js';
import { parkEnvelope } from './park-east/mask.js';
import { stationBase } from './site-ground.js';
import { districtWall, districtRoof } from './survey/streets.js';
import { bahenWall } from './bahen.js';
import { resize, V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { Tokens } from '../../../engine/geometry/input.js';
import { scene, M, group } from '../../../engine/geometry/context.js';
import { quad, B } from '../core/geometry.js';
import { close, Front, skinDot, contains, area as _area, Exposure } from './context-skin.js';
import { collegeFront } from './front.js';
import { graduateKnox, hoskin, avenues } from './context-south.js';
import { harbordBuild } from './context-harbord.js';
import { parking } from '../../../simulation/campus/context-traffic.js';
import { replaced } from './campus.js';
import { replaces, circleBuild } from './context-crescent.js';
import { whitneyBuild } from './context-whitney.js';
import { rearBuild } from '../landscape/context-garden.js';
import { robartsCloseCommon } from './north-robarts.js';
import { willParked } from './heritage-willcocks.js';
import { cycle } from '../../../simulation/campus/context-traffic.js';
import { aprons } from '../landscape/context-verges.js';
import { westWingBuild } from './context-wilson.js';
import { villageWall, villageRoof, villageCap } from './village/index.js';
import { theatreBuild } from './context-return.js';

export class Plan {
  constructor(id = 0, height = 0, left = 1e6, right = -1e6, bottom = 1e6, top = -1e6, p = []) {
    this.id = id;
    this.height = height;
    this.left = left;
    this.right = right;
    this.bottom = bottom;
    this.top = top;
    this.p = p;
  }
  read(inValue) {
    let n = 0;
    if (!inValue.good()) return false;
    if (
      !(((inValue, (this.id = inValue.next()), true), (this.height = inValue.next()), true),
      (n = inValue.next()),
      true) ||
      n < 3 ||
      n > 10000
    ) {
      return false;
    }
    resize(this.p, n, () => new V());
    for (let q of this.p) {
      if (!((inValue, (q.x = inValue.next()), true), (q.y = inValue.next()), true)) {
        throw new Error('Building outline incomplete');
      }
      this.left = Math.min(this.left, q.x);
      this.right = Math.max(this.right, q.x);
      this.bottom = Math.min(this.bottom, q.y);
      this.top = Math.max(this.top, q.y);
    }
    return true;
  }
}

export const site = [];

export function survey() {
  site.length = 0;
  let inValue = new Tokens(scene.sourceDir + '/context.txt');
  if (!inValue) {
    throw new Error('Missing Toronto context.txt');
  }
  while (inValue.good()) {
    let p = new Plan();
    if (!p.read(inValue)) {
      break;
    }
    // The 250 College entrance canopy is one level in the street photos.
    janissDatum(p);
    if (p.id === 138849) p.height = 17.79; // flues extend to the top of the recorded mass
    if (p.id === 138880) p.height = 4.56;
    if (p.id === 137786) p.height = 7.21;
    if (p.id === 138721) p.height = 9.19; // eaves beneath the gable
    if (p.id === 138756) p.height = 59.52; // roof datum below the two observing domes
    site.push(p);
  }
  if (!site.length) {
    throw new Error('Empty city model');
  }
}

// Ear clipping requires a counter-clockwise working polygon. Reverse the
// emitted triangles, not the working polygon, for an exposed underside.
export function cityscapeRoof(line, z, cap, underside = false) {
  for (let p of line) {
    p.z = z;
  }
  let cross = (a, b, c) => {
    return b.sub(a).cross(c.sub(a)).z;
  };
  let area = 0;
  for (let i = 0; i < line.length; i++) {
    area += line[i].cross(line[(i + 1) % line.length].clone()).z;
  }
  if (area < 0) {
    line.reverse();
  }
  while (line.length > 2) {
    let n = line.length;
    let cut = -1;
    for (let i = 0; i < n; i++) {
      let f = (i + n - 1) % n,
        l = (i + 1) % n;
      let a = line[f].clone(),
        b = line[i].clone(),
        c = line[l].clone();
      let det = cross(a.clone(), b.clone(), c.clone());
      if (Math.abs(det) < 0.00006) {
        cut = i;
        break;
      }
      if (det <= 0) {
        continue;
      }
      let inside = false;
      for (let j = 0; j < n; j++) {
        if (j != i && j != f && j != l) {
          let u = line[j].clone();
          if (
            cross(a.clone(), b.clone(), u.clone()) > 0 &&
            cross(b.clone(), c.clone(), u.clone()) > 0 &&
            cross(c.clone(), a.clone(), u.clone()) > 0
          ) {
            inside = true;
            break;
          }
        }
      }
      if (inside) {
        continue;
      }
      if (underside) quad(b, a, c, c.clone(), duplicate(cap));
      else quad(a, b, c, c.clone(), duplicate(cap));
      cut = i;
      break;
    }
    if (cut < 0) {
      break;
    }
    line.splice(cut, 1);
  }
}

export function mass(p, buildings, sun, visit) {
  // Survey 137794 is a suspended service wing. Its through-drive, roof,
  // utility rooms and steelwork are modelled together in streets/access.js.
  if (parkEnvelope(p.id)) return;
  if (harbordMass(p)) { visit?.('exposed'); return; }
  if (p.id === 137794) return;
  if (p.id >= 138616 && p.id <= 138618) return; // Macdonald-Mowat House in additions.js
  let adjacent = [];
  for (let b of buildings) {
    if (b != p && close(b, p)) {
      adjacent.push(b);
    }
  }
  for (let i = 0; i < p.p.length; i++) {
    let a = p.p[i].clone(),
      b = p.p[(i + 1) % p.p.length].clone();
    let width = b.sub(a).len();
    if (width < 0.004) {
      continue;
    }
    let wall = new Front(a.clone(), b.clone());
    let cuts = [0, width];
    for (let next of adjacent) {
      let shape = next.p;
      for (let k = 0; k < shape.length; k++) {
        let x = shape[k].sub(a),
          y = shape[(k + 1) % shape.length].sub(a);
        let u = skinDot(x.clone(), wall.n.clone()),
          v = skinDot(y.clone(), wall.n.clone());
        if (Math.abs(u) < 0.132) {
          cuts.push(clamp(skinDot(x.clone(), wall.u.clone()), 0, width));
        }
        if (Math.trunc(u > 0) != Math.trunc(v > 0)) {
          let crossing = x.add(y.sub(x).scale(u / (u - v)));
          cuts.push(clamp(skinDot(crossing.clone(), wall.u.clone()), 0, width));
        }
      }
    }
    cuts.sort((a, b) => a - b);
    let previous = 0,
      start = 0,
      base = -1;
    let emit = (end) => {
      if (end - start < 0.002 || base > p.height - 0.01) {
        return;
      }
      let left = a.add(wall.u.scale(start)),
        right = a.add(wall.u.scale(end));
      let f = new Front(left.clone(), right.clone());
      let dist = sun.view(left.clone(), right.clone(), f.n.clone(), p.height);
      let seed = ((Math.imul(p.id >>> 0, 1913) >>> 0) + i * 6271) >>> 0;
      visit?.('exposed');
      if (collegeSlab(f,p.id,base,p.height))return;
      if (oneElevation(f,p.id,base,p.height))return;
      if (westElevation(f,p.id,i,base,p.height))return;
      if (contextElevation(f, p.id, i, base, p.height, seed)) return;
      if (westWall(f, p.id, i, base, p.height, seed)) return;
      if (bahenWall(f, p.id, i, base, p.height)) return;
      if (districtWall(f, p.id, i, base, p.height)) return;
      // Keep the penthouse above the roof. The podium is in the surveyed
      // layer, so ordinary same-layer overlap detection misses it here.
      const floor = p.id === 139738 ? 39 : p.id === 139731 ? 19.415 : base;
      if (collegeFront(f, p.id, floor, p.height, seed)) {
        visit?.('collegeFront');
        return;
      }
      if (p.id >= 138620 && p.id <= 138624) {
        graduateKnox(f, p.id, base, p.height, dist, seed);
        return;
      }
      if (p.id == 137758) {
        hoskin(f, p.id, base, p.height, dist, seed);
        return;
      }
      if (villageWall(f, p, i, floor, p.height)) return;
      // Every exposed segment needs an author. Never substitute a random
      // wall when a parcel is split or when an owner stops matching.
      throw Error('No elevation for Campus parcel ' + p.id + ' at edge ' + i);
    };
    for (let cut of cuts) {
      if (cut - previous < 0.004) {
        continue;
      }
      let middle = a.add(wall.u.scale((cut + previous) * 0.5));
      let low = 0;
      for (let next of adjacent) {
        let out = contains(next, middle.add(wall.n.scale(0.077)));
        let inValue = contains(next, middle.sub(wall.n.scale(0.077)));
        if (out) {
          low = Math.max(low, next.height);
        } else {
          if (inValue && (next.height > p.height || (next.height == p.height && next.id < p.id))) {
            low = p.height;
          }
        }
      }
      if (base < 0) {
        base = low;
      }
      if (Math.abs(low - base) > 0.014) {
        emit(previous);
        start = previous;
        base = low;
      }
      previous = cut;
    }
    emit(width);
  }
  // Keep the authored cap, including small triangles at roof folds.
  // Reuse its original vertices for both the skyline and drone sweeps.
  const roofStart = scene.v.length;
  if (!contextCap(p, site, cityscapeRoof) && !westRoof(p, site, cityscapeRoof) && !villageCap(p, site, cityscapeRoof)) cityscapeRoof(duplicate(p.p), p.height, new M(0x6b6966, 0.09));
  if (scene.currentCity && scene.v.length > roofStart)
    (scene.currentCity.roofRuns ??= []).push([roofStart, scene.v.length]);
  districtRoof(p);
  villageRoof(p);
}

// Street elevations in axis-medical replace the solid site envelopes.
// Keep the surrounding hospital campus, including its rooftop equipment.
const hospitalReplacement=new Set([141759,141761,142408,142409,142410,142411,142412,142413,142414,142415,142416,142417,142418,142419]);
export function activePlans() {
  let active = [];
  for (let p of site) {
    if (linkClaims.has(p.id)) continue;
    // The engineering court uses one set of measured walls and authored
    // roof plants. Retain the rings in site for alignment and collisions.
    if (p.id === 140883 || p.id === 141140 || p.id === 141201) continue; // library and 197–199 College
    if (mansionLots.has(p.id) || p.id === 141170 || p.id === 141168) continue; // Cawthra and Design Haus
    if (p.id === 140920 || (p.id >= 141171 && p.id <= 141174)) continue; // Gage and Oddfellows
    if (p.id === 140899) continue; // Board of Education office and bridges
    if (p.id === 138625 || p.id === 138636 || p.id === 138637 || (p.id >= 138640 && p.id <= 138658)) continue;
    if ((p.id>=141652 && p.id<=141664)||hospitalReplacement.has(p.id)) continue;
    if (bloorFront(p.id) || universityLot(p.id) || robartsLot(p.id) || charlesLot(p.id) || museumLot(p.id) || bloorEastLot(p.id)) continue;
    if (p.right > -48 && p.left < 128 && p.top > -46 && p.bottom < 46) {
      continue;
    }
    switch (p.id) {
      case 138939:
      case 138942:
      case 138947:
      case 138946:
      case 137822:
      case 138231:
      case 137974:
      case 137900:
      case 138171:
      case 138201:
        continue;
    }
    if (p.id >= 137669 && p.id <= 137673) {
      continue;
    }
    if (replaced(p.id)) {
      continue;
    }
    switch (p.id) {
      case 137696:
      case 137741:
      case 137744:
      case 137799:
      case 137804:
      case 138330:
      case 138332:
      case 138526:
      case 138527:
      case 138528:
      case 138529:
      case 138530:
      case 138531:
      case 138532:
      // Both rings of 138542 and the two smaller roofs share one cut
      // over the Massey College quadrangle in additions.js.
      case 138540:
      case 138542:
      case 138541:
      case 138543:
      case 138545:
      case 138546:
      case 138550:
      case 138551:
      case 138552:
      case 138553:
      case 138559:
      case 138563:
      case 138578:
      case 138589:
      case 138593:
      case 138594:
      case 138633:
      case 138634:
      case 138635:
      case 138638:
      case 138639:
      case 138659:
      case 138663:
      case 138665:
      case 138667:
      case 138668:
      case 138669:
      case 138673:
      case 138674:
      case 138675:
      case 138679:
      case 138680:
      case 138681:
      case 138685:
      case 138687:
      case 138688:
      case 138690:
      case 138693:
      case 138694:
      case 138695:
      case 138696:
      case 138697:
      case 138698:
      case 138699:
      case 138700:
      case 138701:
      case 138704:
      case 138705:
      case 138706:
      case 138708:
      case 138709:
      case 138711:
      case 138712:
      case 138714:
      case 138715:
      case 138716:
      case 138718:
      case 138821:
      case 139165:
      case 139213:
      case 139231:
      case 139246:
      case 139247:
      case 139248:
      case 139249:
      case 139250:
      case 139251:
      case 139252:
      case 139279:
      case 139282:
      case 139285:
      case 139287:
      case 139288:
      case 139307:
      case 139309:
      case 139332:
      case 139333:
      case 139354:
      case 139355:
      case 139687:
      case 139688:
      case 139693:
      case 139694:
      case 139695:
      case 139696:
      case 139697:
      case 139698:
      case 139699:
      case 139700:
      case 139701:
      case 139702:
      case 139703:
      case 139704:
      case 139705:
      case 139706:
      // Tower drip ledges and covered portals, now part of myhalEnvelope().
      case 139733:
      case 139734:
      // The complete envelopes and entries are built in circle-west.js.
      case 137752:
      case 138615:
      case 138619:
      case 138626:
      case 139735:
      case 139736:
      case 139737:
      case 139762:
      case 139765:
      case 139770:
      case 139771:
      case 139772:
      case 139773:
      case 139774:
      case 139775:
      case 139776:
      case 139777:
      case 140866:
      case 140980:
      case 141191:
      case 141202:
      case 141667:
      case 141747:
        continue;
      default:
        break;
    }
    if (
      (p.id >= 138620 && p.id <= 138624) ||
      p.id == 138746 ||
      p.id == 138752 ||
      p.id == 138815 ||
      p.id == 138588 ||
      p.id == 138590 ||
      (p.id >= 138595 && p.id <= 138609) ||
      (p.id >= 138627 && p.id <= 138632)
    ) {
      continue;
    }
    if (replaces(p.id) || _area(p) >= -0.001) {
      continue;
    }
    active.push(p);
  }
  return active;
}

export function context() {
  group('Horizon / Toronto municipal massing');
  const active = activePlans();
  let views = new Exposure(active);
  for (let lot of active) {
    if (lot.id != 138611 || lot.p.length != 24) {
      if(!oneParcel(lot.id) && !collegeCondo(lot.id))mass(lot, active, views);
    }
  }
  for (let lot of active) {
    if (lot.id == 138611 && lot.p.length == 24) {
      whitneyBuild(lot);
    }
  }
  group('CampusOne / glazed spine, stepped brick bookends and College entrance');
  for(const lot of active)if(oneParcel(lot.id))mass(lot,active,views);
  oneServices();
  group('学院街297号住宅退台与彩色阳台 · The College / stepped slabs and glazed west balconies');
  for(const lot of active)if(collegeCondo(lot.id))mass(lot,active,views);
  collegePlant();
  group('Horizon / Toronto service yards and returns');
  rearBuild();
  parking();
  harbordBuild();
  robartsCloseCommon();
  willParked(cycle);
  circleBuild();
  aprons();
  avenues();
  westWingBuild();
  theatreBuild();
  perimeterSlab();
}

// The slab shares the final context group so existing group IDs stay
// stable. A full geometry verification must replay it after the theatre.
export function perimeterSlab() {
  const backing = new M(0x716b65);
  // Retain the full perimeter slab. Its inner area has a cut top face
  // to leave headroom over the two stair flights and the station hall.
  stationBase(-1000, -850, 924, 850, -0.828, backing);
  B(924, -850, -1.62, 1112, -380, -0.828, backing);
  B(924, 654, -1.62, 1112, 850, -0.828, backing);
  B(1112, -850, -1.62, 1300, -206, -0.828, backing);
  stationBase(1112, -206, 1176, 0, -0.828, backing);
  B(1176, -206, -1.62, 1300, 0, -0.828, backing);
  B(1112, 0, -1.62, 1300, 850, -0.828, backing);
  stationBase(924, -380, 1112, 654, -0.828, backing);
}
