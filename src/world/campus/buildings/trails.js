import { bloorTrees } from '../streets/bloor-furniture.js';
import { streetTrees } from './charles/streets.js';
import { planting as trinityPlanting } from './trinity/grounds.js';
import { parkFlowers } from '../landscape/queens/gardens.js';
import { robartsLot, robartsRoof } from './robarts/mask.js';
import { civicRoof } from './park-east/mask.js';
import { lawTrees } from './park-west/music-yard.js';
import { yorkTrees } from './yorkville/sidewalk.js';
import { yorkvilleLot } from './yorkville/sites.js';
import { quadrangleTrees } from './circle-north-trees.js';
import { northStair } from '../../../simulation/campus/circle-north.js';
import { northRoof } from './circle-north-mask.js';
import { circleWestRoof } from './circle-west.js';
import { libraryRoof } from './gerstein-mask.js';
import { selectProject, surveyedBuildings } from './survey/buildings.js';
import { M, group as _group, scene } from '../../../engine/geometry/context.js';
import { objects, load, terrace, ObjectValue } from '../../../simulation/campus/trail-grade.js';
import { myhalRoof } from './myhal-envelope.js';
import { trailsPanels, trailsWall, placeFacades } from './trail-facades.js';
import { frontageIndex } from './trail-frontage.js';
import { Data } from '../../../engine/geometry/input.js';
import { V, resize } from '../../../engine/geometry/math.js';
import { oldEdging, rebuilt } from '../../../simulation/campus/site-levels.js';
import { serviceLocal, southStair } from '../../../simulation/campus/quad-planetarium.js';
import { cutEmit, cutShaft } from './site-ground.js';
import { tri, repairInstances } from './botany.js';
import { quad, face, rod } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { southStrip } from './campus.js';
import { customSteps } from '../landscape/garden-law.js';
import { plazaEdge } from './trail-plaza.js';
import { streetDetails } from '../streets/streetscape.js';
import { detailWilson, detailGarden } from './campus-detail.js';
import { ravineWalk } from '../landscape/garden-walk.js';
import { roofs } from '../landscape/garden-mike.js';
import { sunWalk } from './trail-miller.js';
import { landmarks } from './trail-monuments.js';
import { stadiumSeats } from './trail-varsity.js';
import { claddingVines } from './trail-ivy.js';
import { furniture } from './trail-furniture.js';

// Steps in the survey are schematic strips. Each listed flight now has
// modelled treads and a corresponding walking grade on the same alignment.
const rebuiltFlights = [
  [432.06, 331.74], [398.58, 243.12], [434.83, 256.38], // Bissell and Fisher
  [737.62, -102.82], [834.64, -124.65], [721.89, -172.17],
  [897.5,457.62], // ROM south passage, lowered to the surveyed service lane
  [545.87, -90.62], [472.32, -91.06], [815.75, -231.08],
];

// UTW4 keeps the edges of the original 2.08 m flight in a separate
// vertical kerb layer. They survive a planar cut and would float about
// one metre above both the lower court and the first six treads.
function replacedEdge(p){
  if(p.x<897.2 || p.x>910.35 || p.y<455.41 || p.y>460.95)return false;
  const [u,d]=serviceLocal(p.x,p.y);
  return u>=southStair.west-.01 && u<=southStair.east && d>=southStair.south && d<=southStair.north;
}

export function trailsPigment(kind) {
  switch (kind) {
    case 0:
      return new M(0x69686a, 0.0213);
    case 1:
      return new M(0xb2a598, 0.0221);
    case 2:
      return new M(0x797a7f, 0.0222);
    case 3:
      return new M(0x995945, 0.0223);
    case 4:
      return new M(0xb5afa3, 0.0224);
    case 5:
      return new M(0xa39478, 0.0225);
    case 6:
      return new M(0xaaa596, 0.0214);
    case 7:
      return new M(0x667742, 0.0217);
    case 8:
      return new M(0x888577, 0.0214);
    case 9:
      return new M(0x665f56, 0.12);
    case 10:
      return new M(0xcfc7b7, 0.0214);
    case 12:
      return new M(0x585a5c, 0.0223);
    case 11:
      return new M(0x807d66, 0.0217);
    case 13:
      return new M(0xacaa9e, 0.0224);
    case 14:
      return new M(0xaaa391, 0.0214);
    default:
      return new M(0x8e887e, 0.0214);
  }
}

// Both survey shells step forward under the Hoskin transoms. Recess
// their two upper diaphragms with the wall. Moving just the wall leaves
// two horizontal cuts at 10.70 and 12.16 m across the leaded lights.
// Only the rendered backing moves. The gate and ground survey stay put.
function hoskinBacking(point) {
  if (point.y >= 271.41 && point.y <= 271.5 && point.x > 710.84 && point.x < 721.14) {
    point.y += 0.557;
  }
  return point;
}

export function trailsBuild() {
  _group('UTSG / public path network, court joints and planted verges');
  const namedWalls = [];
  objects.length = 0;
  trailsPanels.length = 0;
  load(scene.sourceDir);
  let inValue = new Data(scene.sourceDir + '/campus.gz', 'UTW4');
  for (;;) {
    let k = inValue.u8();
    if (!k) {
      break;
    }
    let count = inValue.i32();
    if (count < 0 || count > 1000000) {
      throw new Error('bad campus block');
    }
    if (k == 1) {
      let num = inValue.i32(),
        surface = inValue.i32();
      let z = inValue.f32();
      let paint = trailsPigment(surface);
      if (num < 0 || num > 500000) {
        throw new Error('bad campus polygon');
      }
      let points = Array.from({ length: num }, () => new V());
      for (let p of points) {
        p.x = inValue.i32() * 0.01;
        p.y = inValue.i32() * 0.01;
        p.z = surface == 13 ? terrace(p.x, p.y) : z;
        if (surface === 9 && (Math.abs(z - 12.16) < 0.001 || Math.abs(z - 10.7) < 0.001)) hoskinBacking(p);
      }
      for (let i = 0; i < count; i++) {
        let a = points[inValue.u32()].clone(),
          b = points[inValue.u32()].clone(),
          c = points[inValue.u32()].clone();
        let area = b.sub(a).cross(c.sub(a)).z;
        if (Math.abs(area) < 0.000005) {
          continue;
        }
        if (Math.trunc(area < 0) != Math.trunc(surface == 14)) {
          [b, c] = [c, b];
        }
        if (surface === 9 && (
          civicRoof(a, b, c, z) || robartsRoof(a, b, c, z) || libraryRoof(a, b, c, z) || northRoof(a, b, c, z) || circleWestRoof(a, b, c, z)
        )) continue;
        if(surface===9&&myhalRoof(a,b,c,z,paint))continue;
        if (surface === 11 && z <= -0.16) {
          cutShaft(a, b, c, paint);
        } else if (z < 0.29 && z > -0.16) {
          if (
            surface == 6 &&
            Math.min(a.x, b.x, c.x) > 790 &&
            Math.max(a.x, b.x, c.x) < 809 &&
            Math.min(a.y, b.y, c.y) > 262 &&
            Math.max(a.y, b.y, c.y) < 274
          ) {
            continue;
          }
          if (surface == 8 && oldEdging(a.clone()) && oldEdging(b.clone()) && oldEdging(c.clone())) {
            continue;
          }
          cutEmit(a.clone(), b.clone(), c.clone(), paint);
        } else {
          tri(a.clone(), b.clone(), c.clone(), paint);
        }
      }
    } else {
      if (k == 2 || k == 4) {
        for (let i = 0; i < count; i++) {
          let v = inValue.floats(4);
          let z = k == 2 ? 0.166 : 0.1304;
          let a = new V(v[0], v[1], z),
            b = new V(v[2], v[3], z);
          if (k === 2 && replacedEdge(a) && replacedEdge(b)) continue;
          if (k == 2 && oldEdging(a.clone()) && oldEdging(b.clone())) {
            continue;
          }
          if (rebuilt(a.clone()) && rebuilt(b.clone())) {
            continue;
          }
          if (Math.trunc(rebuilt(a.clone())) != Math.trunc(rebuilt(b.clone()))) {
            let first = rebuilt(a.clone());
            let l = a.clone(),
              h = b.clone();
            for (let q = 0; q < 18; ++q) {
              let p = l.add(h).scale(0.5);
              if (Math.trunc(rebuilt(p.clone())) == Math.trunc(first)) {
                l = p;
              } else {
                h = p;
              }
            }
            if (first) {
              a = h;
            } else {
              b = l;
            }
          }
          if (k == 2) {
            quad(a.clone(), b.clone(), b.sub(Z.scale(0.303)), a.sub(Z.scale(0.303)), new M(0x807569));
          } else {
            southStrip(a.clone(), b.clone(), 0.103, new M(0xd2aa52));
          }
        }
      } else {
        if (k == 3) {
          for (let i = 0; i < count; i++) {
            let r = inValue.floats(3);
            let u = new V(Math.cos(r[2]), Math.sin(r[2]), 0),
              n = Z.cross(u);
            if (rebuilt(new V(r[0], r[1]))) {
              continue;
            }
            face(
              new V(r[0], r[1], 0.1308).sub(u.scale(0.223)).sub(n.scale(1.412)),
              u.scale(0.442),
              n.scale(2.824),
              new M(0xc8c7be, 0.0214),
            );
          }
        } else {
          if (k == 5) {
            for (let i = 0; i < count; i++) {
              let r = inValue.floats(5);
              let a = new V(r[0], r[1], 0.166),
                b = new V(r[2], r[3], 0.166);
              let u = b.sub(a).unit(),
                n = Z.cross(u);
              let d = b.sub(a).len();
              let steps = Math.trunc(Math.ceil(d / 0.418));
              let w = r[4];
              if (rebuiltFlights.some(([x, y]) => Math.hypot(a.x - x, a.y - y) < 0.02)) continue;
              if (northStair(a) || customSteps(a.clone(), b.clone())) {
                continue;
              }
              for (let j = 0; j < steps; j++) {
                let z = Math.min(2, j + 1, steps - j) * 0.058;
                let root = a
                  .add(u.scale((d * j) / steps))
                  .add(Z.scale(z))
                  .sub(n.scale(w * 0.5));
                face(root.clone(), u.scale(d / steps), n.scale(w), new M(j & 1 ? 0xa19c95 : 0xa8a398, 0.0214));
                face(root.clone(), n.scale(w), Z.scale(-z - 0.006), new M(0x716b63));
                face(root.add(u.scale(d / steps)), n.scale(w), Z.scale(-z - 0.006), new M(0x786f64));
                for (let s of [0, 1]) {
                  face(root.add(n.scale(w * s)), u.scale(d / steps), Z.scale(-z - 0.012), new M(0x7b756e));
                }
                face(root.add(Z.scale(0.002)), u.scale(0.036), n.scale(w), new M(0xc6beaa));
              }
              if (d < 1.32 || w < 1.72) {
                continue;
              }
              for (let s of [-1, 1]) {
                let side = s * (w * 0.5 - 0.049);
                let q = a.add(n.scale(side)).add(Z.scale(1.012)),
                  f = b.add(n.scale(side)).add(Z.scale(1.012));
                rod(q.clone(), f.clone(), 0.027, new M(0x565652, 0.36), 7);
                for (let j = 0, N = Math.max(1, Math.trunc(Math.ceil(d / 1.45))); j <= N; j++) {
                  let p = q.add(f.sub(q).scale(j / N));
                  rod(p.clone(), p.sub(Z.scale(1.05)), 0.027, new M(0x515353), 7);
                }
              }
            }
          } else {
            if (k == 6) {
              _group('UTSG / buildings along secondary campus walks');
              const walls = Array.from({length:count},()=>inValue.floats(9));
              const frontage = frontageIndex(walls);
              for (const r of walls) {
                // 138541 is the elevated screen over Massey's open gate.
                if (r[8] === 138541 || robartsLot(r[8]) || yorkvilleLot(r[8])) continue;
                if (selectProject(r)) {
                  namedWalls.push(r);
                  continue;
                }
                const a = new V(r[0], r[1], 0), b = new V(r[2], r[3], 0);
                if ((r[8] === 138551 || r[8] === 138553) && r[4] > 4) {
                  hoskinBacking(a);
                  hoskinBacking(b);
                }
                trailsWall(
                  a,
                  b,
                  r[4],
                  r[5],
                  Math.trunc(r[6]),
                  Math.trunc(r[7]),
                  Math.trunc(r[8]),
                  frontage(r),
                );
              }
            } else {
              if (k == 8 || k == 9) {
                for (let i = 0; i < count; i++) {
                  let q = inValue.floats(4);
                  let a = new V(q[0], q[1], 0),
                    b = new V(q[2], q[3], 0);
                  plazaEdge(a.clone(), b.clone(), k == 8, i);
                }
              } else {
                if (k == 7) {
                  resize(objects, count, () => new ObjectValue());
                  if (count) {
                    for (let j = 0; j < count; j++) objects[j] = new ObjectValue(...inValue.floats(7));
                  }
                } else {
                  throw new Error('Unrecognized outdoor object group');
                }
              }
            }
          }
        }
      }
    }
  }
  streetDetails();
  detailWilson();
  detailGarden();
  ravineWalk();
  roofs();
  sunWalk();
  landmarks();
  surveyedBuildings(namedWalls, frontageIndex(namedWalls));
}

export function finish(g) {
  let prev = scene.joint;
  scene.joint = 0;
  placeFacades(g);
  stadiumSeats(g);
  claddingVines(g);
  furniture(g);
  quadrangleTrees(g);
  yorkTrees(g);
  lawTrees(g);
  parkFlowers(g);
  streetTrees(g);
  trinityPlanting(g);
  bloorTrees(g);
  repairInstances(g);
  scene.joint = prev;
}
