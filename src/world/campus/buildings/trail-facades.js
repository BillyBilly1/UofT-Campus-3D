import {collegeService} from '../spadina-west/college-west.js';
import {oldSussex} from '../spadina-west/oak.js';
import { surveyedElevation } from './quad/index.js';
import { parkCivic } from './park-east/mask.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { B, face, quad } from '../core/geometry.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { tri, prototype } from './botany.js';
import { northWall } from './circle-north-mask.js';
import { libraryLot } from './gerstein-mask.js';
import { quarryField } from './trail-stone.js';
import { replace } from '../landscape/garden-mike.js';
import { Tree } from '../landscape/grove.js';
import { place } from './design.js';
import { casement, portals, glazedDoor, wallPocket } from './trail-frontage.js';

// A small group of window modules serves the longer street elevations. Only
// transforms are repeated. Arches, stone and the copper roofline keep their
// silhouettes; stop drawing the inner casements at the far distance.
export class trailsBay {
  constructor(p = new V(), angle = 0, width = 0, storey = 0, family = 0, count = 0, levels = 0, inset = 0) {
    this.p = p;
    this.angle = angle;
    this.width = width;
    this.storey = storey;
    this.family = family;
    this.count = count;
    this.levels = levels;
    this.inset = inset;
  }
}

export const trailsPanels = [];

export const tones = [0x8f4937, 0xb68554, 0x9e896d, 0x82483c, 0x827e72, 0xbbae92];

export function cladding(k) {
  return new M(tones[k] | 0, k == 2 ? 0.0216 : k == 4 || k == 5 ? 0.0214 : 0.0215);
}

export function coursing(k, amount, floors, near, inset = 0) {
  let gothic = k == 2,
    brick = k == 0 || k == 3,
    glass = k == 4;
  let band = new M(gothic ? 0xb7a486 : brick ? 0xb69570 : 0xc0b29f, 0.0212),
    sash = new M(k == 3 ? 0xc5bca7 : 0x504a42, 0.27);
  let deep = new M(0x302e2d, 0.11),
    limestone = new M(0xc0ae90, 0.0212);
  let stride = 3.03;
  const skin = cladding(k);
  for (let j = 0; j < floors; j++) {
    let z = j * 3.78;
    if (near) {
      B(0, -0.114, z + 3.603, amount * stride, 0.021, z + 3.718, brick ? new M(0x914b37, 0.0215) : duplicate(band));
      if (!brick) {
        B(0, -0.091, z + 3.726, amount * stride, 0.012, z + 3.749, new M(0x675e51));
      }
    } else {
      face(
        new V(0, -0.114, z + 3.603),
        X.scale(amount * stride),
        Z.scale(0.115),
        brick ? new M(0x914b37, 0.0215) : duplicate(band),
      );
    }
    for (let i = 0; i < amount; i++) {
      let o = new V((i + 0.5) * stride, 0, z);
      let r = glass ? 1.397 : k == 5 ? 1.09 : k == 1 ? 0.876 : gothic ? 0.83 : 0.758;
      let a = o.x - r,
        b = o.x + r,
        u = z + (glass ? 0.45 : 0.837),
        v = z + (gothic ? 2.803 : 3.075);
      let hash =
        Math.imul(
          ((((Math.imul((i + 9 + inset * 17) >>> 0, 26839) >>> 0) ^ (Math.imul((j + 82) >>> 0, 7411) >>> 0)) >>> 0) ^
            (Math.imul((k + 89) >>> 0, 5443) >>> 0)) >>>
            0,
          2654435761,
        ) >>> 0;
      let tint = new M(
        [0x393f41, 0x333c42, 0x4d524e, 0x38444b, 0x3e4140, 0x525553][(hash >>> 10) % 6],
        0.3791 + 0.00001 * ((hash >>> 19) % 64),
      );
      if (inset) {
        casement(o, r, u, v, skin, tint, k, hash, near);
      } else {
        face(new V(a, -0.012, u), X.scale(2 * r), Z.scale(v - u), tint);
      }
      const shadeOffset = inset ? .241 : 0;
      if (hash % 7 == 1 || hash % 9 == 0 || (!gothic && hash % 4 == 2)) {
        let shade = new M((hash & 1) >>> 0 ? 0x837968 : 0x707268, 0.0218);
        let f = ((hash >>> 9) % 6) * 0.081 + 0.114;
        let l = a + 0.105,
          h = b - 0.105,
          bottom = v - f * (v - u);
        face(new V(l, shadeOffset - 0.028, bottom), X.scale(h - l), Z.scale(v - bottom), duplicate(shade));
        face(new V(l, shadeOffset - 0.039, bottom), X.scale(h - l), Z.scale(0.035), duplicate(deep));
        if (near) {
          for (let z1 = bottom + 0.078; z1 < v - 0.04; z1 += 0.089) {
            face(new V(l, shadeOffset - 0.037, z1), X.scale(h - l), new V(0, 0.009, 0.024), new M(0xb6ae9e, 0.18));
          }
        }
      }
      if (gothic) {
        for (let q = 0; q < 2; q++) {
          let x = a + r * (q + 0.5);
          if (!near) {
            let base = new V(x, -0.018, v - 0.006);
            for (let side of [-1, 1]) {
              let p = base.add(X.scale(side * r * 0.473)),
                q = base.add(X.scale(side * r * 0.319)).add(Z.scale(0.304)),
                t = base.add(Z.scale(0.535));
              if (side == 1) {
                quad(base.clone(), p.clone(), q.clone(), t.clone(), tint);
              } else {
                quad(base.clone(), t.clone(), q.clone(), p.clone(), tint);
              }
            }
            continue;
          }
          for (let l = 0; l < 10; l++) {
            let edge = (s, d, pad) => {
              let t = s * 0.2 - 1;
              return new V(x + t * (0.473 * r + pad), d, v + (0.535 + pad) * Math.sqrt(Math.max(0, 1 - Math.abs(t))));
            };
            let A = edge(l, -0.018, 0),
              B1 = edge(l + 1, -0.018, 0);
            tri(B1.clone(), A.clone(), new V(x, -0.018, v - 0.01), tint);
            quad(edge(l, -0.175, 0), edge(l + 1, -0.175, 0), B1.clone(), A.clone(), duplicate(deep));
            quad(
              edge(l, -0.175, 0),
              edge(l + 1, -0.175, 0),
              edge(l + 1, -0.175, 0.113),
              edge(l, -0.175, 0.113),
              duplicate(band),
            );
          }
        }
      }
      if (!near) {
        face(new V(a - 0.111, -0.234, u - 0.146), X.scale(2 * r + 0.222), Z.scale(0.157), duplicate(band));
        face(new V(a - 0.113, -0.197, u - 0.185), X.scale(2 * r + 0.226), Z.scale(0.034), duplicate(deep));
        face(new V(o.x - 0.045, -0.103, u), X.scale(0.09), Z.scale(v - u), duplicate(gothic ? limestone : sash));
        face(new V(a + 0.068, -0.071, u + 0.636 * (v - u)), X.scale(2 * r - 0.137), Z.scale(0.049), duplicate(sash));
        if (!gothic) {
          face(
            new V(a - 0.089, -0.142, v - 0.014),
            X.scale(2 * r + 0.178),
            Z.scale(0.142),
            duplicate(brick ? limestone : band),
          );
        }
        continue;
      }
      for (let s of [-1, 1]) {
        let b = o.x + r * s;
        B(b - 0.074, -0.15, u - 0.016, b + 0.071, 0.008, v + 0.019, gothic ? duplicate(limestone) : cladding(k));
        B(b - 0.043 - s * 0.098, -0.093, u, b + 0.043 - s * 0.098, -0.004, v, duplicate(sash));
      }
      B(a - 0.111, -0.234, u - 0.146, b + 0.111, 0.016, u + 0.011, duplicate(band));
      B(a - 0.113, -0.197, u - 0.185, b + 0.113, 0.014, u - 0.151, duplicate(deep));
      if (!gothic) {
        B(a - 0.089, -0.142, v - 0.014, b + 0.089, 0.013, v + 0.128, duplicate(brick ? limestone : band));
        B(a, -0.072, v - 0.104, b, -0.007, v - 0.019, duplicate(sash));
      }
      B(o.x - 0.045, -0.103, u, o.x + 0.045, -0.016, v, duplicate(gothic ? limestone : sash));
      B(a + 0.068, -0.071, u + 0.636 * (v - u), b - 0.069, -0.005, u + 0.636 * (v - u) + 0.049, duplicate(sash));
      if (gothic || brick) {
        for (let t of [-0.49, 0.49]) {
          B(o.x + t * r - 0.013, -0.049, u, o.x + t * r + 0.013, -0.019, v, duplicate(sash));
        }
        for (let t of [0.316, 0.838]) {
          B(a, -0.056, u + t * (v - u), b, -0.02, u + t * (v - u) + 0.018, duplicate(sash));
        }
      }
      let drip = new V(a - 0.085, -0.25, u + 0.016);
      face(drip.clone(), X.scale(2 * r + 0.17), new V(0, 0.135, 0.027), new M(0x897d70, 0.29));
      face(drip.sub(Z.scale(0.026)), X.scale(2 * r + 0.17), Z.scale(0.026), duplicate(deep));
      for (let x of [a + 0.174, b - 0.249]) {
        B(x, -0.244, u - 0.047, x + 0.081, -0.23, u - 0.024, duplicate(deep));
      }
      if (brick || gothic) {
        for (let s of [-1, 1]) {
          let x = o.x + s * (r - 0.108);
          B(x - 0.048, -0.173, u - 0.26, x + 0.047, -0.04, u - 0.166, duplicate(limestone));
          B(x - 0.062, -0.198, u - 0.209, x + 0.061, -0.023, u - 0.172, duplicate(band));
        }
      } else {
        if (hash % 8 == 4) {
          let t = u + 0.57;
          B(a + 0.149, -0.088, u + 0.089, o.x - 0.063, -0.039, t, duplicate(deep));
          for (let s = 0; s < 6; s++) {
            face(
              new V(a + 0.164, -0.121, u + 0.113 + s * 0.075),
              X.scale(r - 0.241),
              new V(0, 0.036, 0.054),
              new M(0x898887, 0.39),
            );
          }
        }
      }
    }
  }
}

// The municipal shell and the individual elevations share these polygons.
// Reserve whole lots here so that reveal tests and full builds agree.
const southLots = new Set([
  138687, 138688, 138689, 138690, 138691, 138692, 138693, 138694,
  138701, 138702, 138705, 138707,
]);
export function trailsWall(a, b, z, h, family, fidelity, oid, frontage) {
  let d = b.sub(a).len(),
    rise = h - z;
  if (d < 0.01 || rise < 0.012) {
    return;
  }
  let u = b.sub(a).unit(),
    n = u.cross(Z);
  if(oldSussex.has(oid)||collegeService(a,b,z,h,oid))return;
  if (surveyedElevation(a, b, z, h, family, fidelity, oid, frontage)) return;
  if (parkCivic(oid)) return;
  if (southLots.has(oid) || (oid === 138699 && n.y > 0.8 && a.y > -187)) return;
  if(oid>=139735 && oid<=139737) return;
  if (northWall(oid, a, b)) return;
  if (libraryLot(oid) || (oid >= 138620 && oid <= 138624) || oid === 138632) return;
  const uc = oid >= 138596 && oid <= 138609;
  const wall = uc ? duplicate(quarryField) : cladding(family);
  const base = a.add(Z.scale(z));
  const solid = () => face(base, b.sub(a), Z.scale(rise), wall);
  if (
    uc &&
    (oid == 138596 || oid == 138605 || oid == 138602 || oid == 138599 || oid == 138598 || Math.max(a.y, b.y) < 8.2)
  ) {
    return solid();
  }
  // The overlapping UC rings and the interior mechanical cores described
  // a second skin behind Bissell House, Laidlaw and the west kitchen. Keep
  // the hall partitions and the concealed cores as masonry. The survey
  // solids for collision do not depend on rendering a second set of lights.
  if (oid===138601||oid===138604||oid===138597||oid===138607) return solid();
  if (oid===138600||oid===138606) return;
  if (oid===138608 || oid===138609) {
    if ([a,b].every(p=>p.x>=636.71&&p.x<646.68&&p.y<17.34)) return solid();
    if ([a,b].every(p=>p.x>=605.94&&p.x<673&&p.y>17.52&&p.y<65.63)) return;
    if (Math.min(a.y,b.y)>72.61 && Math.max(a.x,b.x)<610.62) return;
    if (Math.max(a.x,b.x)<610.62 && Math.min(a.y,b.y)>59) return;
    if (Math.min(a.x,b.x)>=604 && Math.max(a.x,b.x)<606.1 && Math.min(a.y,b.y)>28) return;
    return solid();
  }
  if (oid == 137804) return solid();
  if (uc && ((n.x > 0.94 && a.x > 678 && a.y >= 17) || (n.y > 0.9 && a.x > 610 && a.y > 79))) {
    return solid();
  }
  // Strachan Hall. The old 4.81 m and 12.16 m shells used the same
  // oblique wall through all six windows. The oriel was also a metre
  // narrower at the foot. The dining module supplies the complete
  // replacement wall and its two returns, including the door and reveals.
  // T138553 repeats T138551 up to 10.70 m, including the oriel cheeks.
  if ((oid === 138551 || oid === 138553) && [a,b].every(p => p.x >= 688.07 && p.x <= 692.42 &&
      p.y >= 305.18 && p.y <= 340.26)) return;
  // The chapel supplies the masonry, openings and two roof steps here.
  if (oid === 138549 || ((oid === 138551 || oid === 138553) &&
    [a,b].every(q => q.x >= 666.57 && q.x <= 672.23 && q.y >= 249.33 && q.y <= 263.59))) return;
  if (oid >= 138550 && oid <= 138553) {
    return solid();
  }
  // The five Old Vic volumes now have recessed openings on all sides.
  if (oid >= 139269 && oid <= 139273) return;
  if (oid >= 139261 && oid <= 139268) return;
  // The south gable and east threshold of St Basil have deep openings.
  if (oid===139198 || (oid===139199&&(Math.abs(a.x-1240.95)<.04||Math.abs(a.x-1257.86)<.04)))return;
  if ((oid >= 139197 && oid <= 139199) || (oid >= 139202 && oid <= 139206)) {
    solid();
    replace(a.clone(), b.clone(), z, h, oid);
    return;
  }
  if (d < 1.01 || rise < 1.25) {
    return solid();
  }
  let step = family == 4 ? 3.92 : family == 2 ? 4.57 : 3.587;
  let count = clamp(Math.trunc(Math.round(d / (family == 4 ? 3.11 : family == 2 ? 3.71 : 3.39))), 1, 57);
  let levels = clamp(Math.trunc(Math.round((rise - 0.361) / step)), 1, 36);
  const scale = d / count;
  const dy = (rise - .218) / levels;
  const batch = levels > 7 ? 3 : levels >= 2 ? 2 : 1;
  const pocket = frontage?.points?.length ? 1 : batch;
  const depth = scale * 1.109 / 3.03;
  const canInset = z < .21 && scale >= 1.98 && scale <= 5.4 && dy >= 2.85 &&
    frontage?.free(d, depth, z + pocket*dy);
  const doors = canInset ? portals(frontage.points,scale,count) : [];
  if(canInset) {
    wallPocket(base,b.sub(a),n.scale(-depth),Z.scale(dy*pocket),rise-dy*pocket,wall);
  } else solid();
  if (fidelity && d > 1.98) {
    let ledge = (low, top, depth, paint, start = 0, end = d) => {
      if (end-start < .035) return;
      let root = a.add(u.scale(start)).add(n.scale(depth)).add(Z.scale(low)),
        t = Z.scale(top - low);
      const span = u.scale(end-start);
      face(root, span, t, paint);
      face(root.add(t), span, n.scale(-depth), paint);
      if (low > 0.37) face(root,n.scale(-depth),span,new M(0x685d50));
      face(root,t,n.scale(-depth),paint);
      face(root.add(span),n.scale(-depth),t,paint);
    };
    ledge(h - 0.162, h + 0.118, 0.22, new M(0xb7a88f, 0.0212));
    if (z < 0.21) {
      let left=0;
      const plinth = new M(0x8c8173, .0212);
      for (const door of doors) {
        ledge(z,.497,.108,plinth,left,door.left);
        left=door.right;
      }
      ledge(z,.497,.108,plinth,left,d);
    }
  }
  if (d < 1.61 || rise < 2.55) return;

  const angle = Math.atan2(u.y,u.x);
  const panels = (first,last,j,num,inset) => {
    for(let i=first;i<last;) {
      const c=last-i>=6?6:last-i>=3?3:1;
      // Small alternating modules keep repeated one-bay returns from all
      // having the same books and blinds. Larger modules already vary.
      const variant = inset ? 1 + (c===1 ? (Math.round(a.x*23+a.y*7+i) & 1) : 0) : 0;
      trailsPanels.push(new trailsBay(base.add(u.scale(scale*i)).add(Z.scale(dy*j)),angle,scale,dy,family,c,num,variant));
      i+=c;
    }
  };
  if (canInset) {
    let i=0;
    for(const door of doors) {
      panels(i,door.start,0,pocket,true);
      place(a,u,()=>glazedDoor(door,z,dy,depth-.032,family,wall));
      i=door.end;
    }
    panels(i,count,0,pocket,true);
  }
  for(let j=canInset?pocket:0;j<levels;j+=batch) panels(0,count,j,Math.min(batch,levels-j),false);
}

export function placeFacades(g) {
  let stock = Object.create(null);
  for (let b of trailsPanels) {
    let key = b.inset * 1000 + b.family * 100 + b.count * 10 + b.levels;
    let it = stock[key];
    if (it === undefined) {
      let idx = prototype(g, (near) => {
        coursing(b.family, b.count, b.levels, near, b.inset);
      });
      it = stock[key] = idx;
    }
    g.placements.push(new Tree(it, b.p.clone(), b.angle, b.width / 3.03, b.storey / 3.78, 74, true));
  }
  trailsPanels.length = 0;
}
