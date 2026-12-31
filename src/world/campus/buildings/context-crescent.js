import { danielsBank, studioLine } from '../../../simulation/campus/heritage-levels.js';
import { crescentLength, position, streetWidth } from '../../../simulation/campus/arc.js';
import { Dice } from './design.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { quad, rod, B, tile } from '../core/geometry.js';
import { M, group } from '../../../engine/geometry/context.js';
import { spadina } from '../../../simulation/campus/plan.js';
import { glazing, upperPane } from './interiors.js';

export function replaces(id) {
  return id >= 138892 && id <= 138911;
}

export function square(x) {
  return x * x;
}

export function northCourt(x, y) {
  return danielsBank(x, y);
}

// Cut the raised lawn back to the glazed studio at its exact plan
// perimeter. Clipping the original triangles preserves grade, winding and
// adjacent vertices even in the cross-slope at the two returns.
const retainingFaces = [
  (p) => 117.56 - p.x,
  (p) => p.x - 176.94,
  (p) => p.y - studioLine(p.x) + 0.033,
  (p) => -177.55 - p.y,
];
function trimBank(a, b, c, draw) {
  if (
    Math.min(a.y, b.y, c.y) > -164.45 ||
    Math.max(a.y, b.y, c.y) < -177.55 ||
    Math.max(a.x, b.x, c.x) < 117.56 ||
    Math.min(a.x, b.x, c.x) > 176.94
  )
    return draw(a, b, c);
  let poly = [a, b, c];
  for (const distance of retainingFaces) {
    const keep = [],
      inside = [];
    let u = poly.at(-1),
      h = distance(u);
    for (const v of poly) {
      const z = distance(v);
      if (h < 0 !== z < 0) {
        const crossing = u.add(v.sub(u).scale(h / (h - z)));
        keep.push(crossing);
        inside.push(crossing);
      }
      (z < 0 ? inside : keep).push(v);
      u = v;
      h = z;
    }
    for (let i = 2; i < keep.length; ++i) draw(keep[0], keep[i - 1], keep[i]);
    if (inside.length < 3) break;
    poly = inside;
  }
}

export function grounds() {
  for (let side of [-1, 1]) {
    let run = crescentLength(side);
    let count = Math.trunc(Math.ceil(run / 1.48));
    let strips = 52;
    let random = new Dice((7542 + side) >>> 0);
    let last = Array.from({ length: 53 }, () => new V()),
      verge = new V(),
      rear = new V();
    for (let j = 0; j <= count; j++) {
      let s = (run * j) / count;
      let edge = position(side, s, -1.65, 0.119);
      let outer = position(side, s, streetWidth(s) + 2.15, 0.126);
      let wall = outer.add(X.scale(side * 23));
      wall.z = 0.088;
      if (j) {
        // The surveyed Russell mouth crosses the west outer bank.
        // Intersect the shoulder with both returns, preserving its slope.
        const lawn=new M(0x556534,-.693);
        if(side>0||Math.min(verge.y,outer.y)>=-182.92||Math.max(verge.y,outer.y)<=-192.73){
          quad(verge.clone(),rear.clone(),wall.clone(),outer.clone(),lawn);
        }else for(const [y,k] of [[-182.92,1],[-192.73,-1]]){
          const left=(verge.y-y)*k>=0,right=(outer.y-y)*k>=0;
          if(!left&&!right)continue;
          const t=(y-verge.y)/(outer.y-verge.y);
          const a=verge.add(outer.sub(verge).scale(t)),b=rear.add(wall.sub(rear).scale(t));
          if(left)quad(verge.clone(),rear.clone(),b,a,lawn);
          else quad(a,b,wall.clone(),outer.clone(),lawn);
        }
      }
      verge = outer;
      rear = wall;
      let old = new V(),
        corner = new V();
      for (let k = 0; k <= strips; k++) {
        let t = k / strips;
        let p = edge.add(X.scale((spadina - edge.x) * t));
        p.z += northCourt(p.x, p.y) * Math.min(1, t * 5.6);
        if (j && k) {
          let a = corner.clone(),
            b = last[k].clone(),
            c = p.clone(),
            d = old.clone();
          let turf = new M(random.tint(k == 1 ? 0x636c39 : 0x4e622f, 0.052), -0.693);
          let patch = (x, y, z) => {
            let up = y.sub(x).cross(z.sub(x)).z;
            if (up > 0.000001) {
              quad(x.clone(), y.clone(), z.clone(), z.clone(), duplicate(turf));
            }
            if (up < -0.000001) {
              quad(x.clone(), z.clone(), y.clone(), y.clone(), duplicate(turf));
            }
          };
          trimBank(a, b, c, patch);
          trimBank(a, c, d, patch);
        }
        corner = last[k];
        last[k] = p;
        old = p;
      }
    }
    for (let k = 0; k < 17; k++) {
      let point = (index, lateral) => {
        let t = index / 17;
        let x = spadina + side * (2.74 + 17.13 * t + 2.85 * t * t + lateral);
        let y = -132.85 - 28.81 * t;
        let blend = clamp(t * 13, 0, 1);
        return new V(x, y, 0.212 + blend * -0.011 + northCourt(x, y));
      };
      let a = point(k, 0),
        b = point(k, 1.94),
        c = point(k + 1, 1.94),
        d = point(k + 1, 0);
      quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(0xaaa499, 0.0214));
      for (let pair of [
        [a, d],
        [b, c],
      ]) {
        quad(
          pair[0].clone(),
          pair[1].clone(),
          pair[1].sub(Z.scale(0.277)),
          pair[0].sub(Z.scale(0.277)),
          new M(0x91887d),
        );
        rod(pair[0].clone(), pair[1].clone(), 0.028, new M(0xbfb7a8), 5);
      }
      rod(a.clone(), b.clone(), 0.009, new M(0x827c74), 4);
      if (k > 0) {
        rod(b.clone(), b.add(Z.scale(0.913)), 0.023, new M(0x4a4941), 6);
        rod(b.add(Z.scale(0.913)), c.add(Z.scale(0.913)), 0.027, new M(0x575a56), 6);
        if (k == 16) {
          rod(c.clone(), c.add(Z.scale(0.913)), 0.023, new M(0x4a4941), 6);
        }
      }
    }
  }
  B(135.51, -166.38, 0.117, 153.89, -154.6, 0.149, tile('bed', 4.45, 0x988e80));
  for (let side of [-1, 1]) {
    let x = side < 0 ? 136.34 : 153.12;
    B(x - 0.19, -166.47, 0.097, x + 0.19, -154.72, 0.84, tile('grit', 2.2, 0x9f988f));
    B(x - 0.232, -166.41, 0.812, x + 0.232, -154.69, 0.912, new M(0xb7b0a8));
  }
}

export function pointed(centre, y, w, z, h, wall) {
  let left = new V(centre - 0.5 * w, y, z),
    right = new V(centre + 0.5 * w, y, z);
  let ridge = new V(centre, y, z + h);
  quad(left.clone(), right.clone(), ridge.clone(), ridge.clone(), new M(wall));
  for (let p of [left.clone(), right.clone()]) {
    rod(p.add(Y.scale(0.063)), ridge.add(Y.scale(0.063)), 0.094, new M(0xb3966c), 5);
  }
}

export function spire(x, y, base, height, width, main) {
  let stone = tile('buff', 2.25, 0xcbb498);
  let r = 0.5 * width;
  B(x - r, y - r, base, x + r, y + r, base + 0.584 * height, stone);
  for (let z of [0.096, 0.506, 0.584]) {
    let t = base + z * height;
    B(x - r - 0.112, y - r - 0.111, t - 0.176, x + r + 0.112, y + r + 0.111, t + 0.117, new M(0xcfbb9a));
  }
  for (let side of [-1, 1]) {
    let m = x + side * r * 0.396,
      a = base + 0.238 * height,
      b = base + 0.434 * height,
      j = r * 0.273;
    B(m - j, y + r - 0.059, a, m + j, y + r + 0.077, b, new M(0x2f3032));
    pointed(m, y + r + 0.08, j * 2, b, j * 1.94, 0x363331);
    B(m - 0.043, y + r + 0.042, a, m + 0.043, y + r + 0.127, b + 0.53 * j, new M(0xb0976d));
    for (let k = 1; k < 8; k++) {
      let t = a + ((b - a) * k) / 8;
      B(m - j, y + r + 0.05, t, m + j, y + r + 0.097, t + 0.061, new M(0x544942));
    }
    for (let i of [-1, 1]) {
      let a = new V(x + side * r * 0.931, y + i * r * 0.928, base - 0.11);
      rod(a.clone(), a.add(Z.scale(height * 0.639)), width * 0.074, stone, 6);
      rod(a.add(Z.scale(height * 0.63)), a.add(Z.scale(height * 0.763)), width * 0.091, new M(0x3e3c3a), 7, 0.014);
    }
  }
  let apex = base + height;
  rod(new V(x, y, base + 0.584 * height), new V(x, y, base + 0.64 * height), r * 1.223, new M(0x514b45), 8, r * 0.966);
  rod(new V(x, y, base + 0.638 * height), new V(x, y, apex), r * 0.973, new M(0x343235), 8, 0.028);
  if (main) {
    rod(new V(x, y, apex - 0.19), new V(x, y, apex + 1.219), 0.049, new M(0x453c35), 5, 0.031);
    rod(new V(x - 0.344, y, apex + 0.815), new V(x + 0.344, y, apex + 0.815), 0.037, new M(0x49423b), 5);
  }
}

export function knox() {
  let ashlar = tile('buff', 2.25, 0xd0bca0);
  B(116.41, -221.97, 0.1, 174.55, -202.85, 13.87, duplicate(ashlar));
  B(137.79, -221.99, 13.83, 153.18, -205.99, 18.6, duplicate(ashlar));
  for (let side of [-1, 1]) {
    let p = new V(116.22, -212.55 + side * 9.97, 13.86);
    quad(
      p.clone(),
      p.add(X.scale(58.51)),
      p
        .add(X.scale(58.51))
        .add(Y.scale(-side * 9.97))
        .add(Z.scale(5.37)),
      p.add(Y.scale(-side * 9.97)).add(Z.scale(5.37)),
      new M(0x48464a),
    );
  }
  for (let x of [120.62, 170.34]) {
    B(x - 4.166, -221.96, 0.115, x + 4.164, -186.75, 15.133, duplicate(ashlar));
    B(x - 4.293, -187.35, 14.712, x + 4.293, -186.681, 15.175, new M(0xbbac97));
    pointed(x, -186.716, 8.332, 15.132, 6.01, 0xb39a72);
    for (let d of [-1, 1]) {
      let p = new V(x, -186.51, 21.16);
      let q = new V(x + d * 4.462, -186.51, 15.039);
      quad(p.clone(), q.clone(), q.sub(Y.scale(35.92)), p.sub(Y.scale(35.92)), new M(0x4d4c4b));
    }
    for (let i = -1; i <= 1; i++) {
      let c = x + i * 2.24;
      B(c - 0.697, -186.793, 7.248, c + 0.697, -186.7, 12.88, new M(0x4f4742));
      pointed(c, -186.662, 1.394, 12.882, 1.446, 0x4f4742);
    }
  }
  spire(145.49, -221.16, 12.16, 25.54, 5.934, true);
  spire(145.455, -206.23, 15.15, 8.07, 5.92, false);
  spire(172.465, -199.91, 14.04, 12.26, 4.102, false);
}

export function circleStudio() {
  let dark = new M(0x343a40, 0.28),
    aluminium = new M(0x706f6d, 0.274),
    concrete = tile('grit', 2.2, 0x827f7d);
  let y = -165.365;
  B(118.413, -187.62, 0.117, 176.887, y - 6.273, 13.165, new M(0x534f4d));
  B(117.61, -186.56, 0.066, 125.886, y - 0.212, 13.722, duplicate(concrete));
  B(163.787, -187.46, 0.066, 177.196, y - 0.213, 13.167, duplicate(concrete));
  for (let z of [0.117, 4.346, 8.643]) {
    B(124.872, -178.54, z, 164.795, y - 0.171, z + 0.349, new M(0x918c85));
    B(125.36, y - 0.241, z - 0.077, 164.118, y + 0.014, z + 0.48, duplicate(dark));
  }
  B(125.512, y - 7.119, 12.62, 164.516, y - 5.914, 15.725, new M(0x575e63));
  for (let j = 0; j < 8; j++) {
    let x = 125.621 + j * 4.766;
    B(x, y - 5.74, 1.018, x + 4.57, y - 5.68, 12.817, new M(j % 3 ? 0x65503e : 0x73573d, j % 3 ? -1.41 : 0.137));
    B(x, y - 4.873, 10.141, x + 4.57, y - 4.76, 15.418, new M(0xa68965, j % 4 ? 1.434 : -1.432));
    B(x, y - 4.543, 8.927, x + 0.214, y - 4.443, 15.36, new M(0x695e54));
    for (let z of [3.752, 8.079, 12.49]) {
      B(x + 0.354, y - 4.61, z, x + 4.056, y - 4.37, z + 0.094, new M(0xffdda9, 1.442));
    }
  }
  class Fold {
    constructor(x = 0, y = 0, z = 0) {
      this.x = x;
      this.y = y;
      this.z = z;
    }
  }
  let profile = [
    new Fold(117.53, -164.31, 13.916),
    new Fold(125.229, -165.38, 19.27),
    new Fold(134.74, -165.18, 16.41),
    new Fold(143.26, -164.28, 19.04),
    new Fold(153.59, -165.14, 16.09),
    new Fold(163.976, -165.41, 19.443),
    new Fold(172.626, -163.78, 13.85),
    new Fold(177.307, -166.22, 16.17),
  ];
  let dice = new Dice(139693);
  for (let i = 1; i < profile.length; i++) {
    let a = profile[i - 1],
      b = profile[i];
    let glass = i >= 2 && i <= 5;
    let n = Math.max(2, Math.trunc(Math.round((b.x - a.x) / (glass ? 1.276 : 1.47))));
    let top = (t) => {
      return new V(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
    };
    let left = top(0),
      right = top(1);
    let a0 = left.clone(),
      b0 = right.clone();
    a0.y = b0.y = -187.83;
    a0.z = left.z * 0.66 + 5.4;
    b0.z = right.z * 0.66 + 5.4;
    quad(left.clone(), right.clone(), b0.clone(), a0.clone(), new M(0x4b5058));
    quad(left.clone(), right.clone(), right.sub(Z.scale(0.611)), left.sub(Z.scale(0.611)), new M(0x454849, 0.253));
    rod(left.clone(), right.clone(), 0.11, duplicate(aluminium), 6);
    for (let k = 0; k < n; k++) {
      let p = top(k / n),
        q = top((k + 1) / n);
      let u = p.clone(),
        v = q.clone();
      u.z = v.z = 0.187;
      if (glass) {
        quad(u.clone(), v.clone(), q.clone(), p.clone(), glazing(upperPane));
        B(p.x - 0.061, p.y - 0.13, 0.181, p.x + 0.061, p.y + 0.194, p.z - 0.146, duplicate(dark));
        B(p.x - 0.047, p.y + 0.116, 0.144, p.x + 0.047, p.y + 0.511, 8.974, duplicate(dark));
        for (let z of [0.221, 4.346, 8.643]) {
          let a = new V(p.x, p.y + 0.054, z),
            b = new V(q.x, q.y + 0.054, z);
          quad(a.clone(), b.clone(), b.add(Z.scale(0.393)), a.add(Z.scale(0.393)), duplicate(dark));
          quad(a.clone(), b.clone(), b.sub(Y.scale(1.479)), a.sub(Y.scale(1.479)), duplicate(concrete));
        }
        for (let z of [2.917, 7.379, 10.917, 13.34, 15.586]) {
          if (z > Math.min(p.z, q.z) - 0.368) {
            continue;
          }
          rod(new V(p.x, p.y + 0.019, z), new V(q.x, q.y + 0.019, z), 0.046, duplicate(dark), 5);
        }
        if (k % 2 == 0) {
          rod(p.sub(Y.scale(0.212)).sub(Z.scale(0.409)), new V(q.x, q.y - 1.33, 10.04), 0.086, duplicate(aluminium), 5);
        }
      } else {
        let cement = tile('grit', 2.2, dice.tint(0x777673, 0.071));
        quad(u.clone(), v.clone(), q.clone(), p.clone(), duplicate(cement));
        let a = p.add(Y.scale(0.427));
        quad(u.clone(), p.clone(), a.clone(), u.add(Y.scale(0.179)), duplicate(aluminium));
        quad(u.clone(), p.clone(), p.sub(Y.scale(0.571)), u.sub(Y.scale(0.442)), new M(0x282e32));
        B(p.x - 0.062, p.y - 0.063, 0.174, p.x + 0.062, p.y + 0.228, p.z - 0.04, duplicate(dark));
      }
    }
  }
}

export function circleBuild() {
  group('Spadina Crescent / Daniels studios and Knox tower');
  grounds();
}
