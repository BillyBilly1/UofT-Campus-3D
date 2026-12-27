import { Dice, hedge } from './design.js';
import { tile, PI, quad, rod, B } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { duplicate, clamp, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { reveal } from './reveals.js';
import { Front } from './context-skin.js';
import { graduateSash, graduateIron } from './context-graduate.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { george } from '../../../simulation/campus/plan.js';
import { roadZ, sidewalk, curb, whiteLine, harbordLevel } from './context-harbord.js';

// The upper part of Knox is a different survey polygon over its lower
// footprint. Skip the hidden parts and let the windows span the seam.
export function graduateKnox(w, id, low, h, dist, seed) {
  let W = w.width;
  if (id === 138622 || id === 138624) {
    // Survey layers 3902, 4012 and 4085 share these two endpoints.
    // Build the lower bay once in the south visitors entrance module.
    const mid = w.at(W / 2, 0);
    if (Math.abs(mid.x - 538.19) < 0.25 && Math.abs(mid.y + 131.69) < 0.18 && Math.abs(W - 12.32) < 0.3) {
      if (id === 138624 || h < 6.02) return;
      low = 6.011;
    }
  }
  let dice = new Dice(seed);
  let stone = tile('grit', 2.721, 0x928f85),
    pale = tile('grit', 1.831, 0xc1bcac),
    deep = new M(0x413d39, 0.124);
  w.panel(0, W, low - 0.062, h, 0, stone);
  if (W < 0.388) {
    return;
  }
  w.ledge(0, W, h - 0.204, h + 0.103, -0.006, 0.198, duplicate(pale));
  if (low < 0.166) {
    w.ledge(0, W, 0.139, 0.921, -0.018, 0.234, duplicate(pale));
  }
  let tower = id == 138623;
  for (let s of [0.984, 6.417, 11.331, 17.62]) {
    if (s >= low + 0.123 && s < h - 0.341) {
      w.ledge(0, W, s - 0.101, s + 0.064, 0, 0.139, duplicate(pale));
    }
  }
  if (W < 1.912) {
    return;
  }
  let n = Math.max(1, Math.trunc(Math.round(W / (tower ? 4.012 : 3.832))));
  let pitch = W / n;
  let lancet = (x, a, b, radius, panes) => {
    let c = b - radius * 0.997;
    if (a < low + 0.071 || b > h - 0.281) {
      return;
    }
    let arch = (m, r, z, top, d, material) => {
      let center = w.at(m, z, d);
      for (let side of [-1, 1]) {
        let p = w.at(m + r * side, z, d);
        for (let i = 1; i <= 3; i++) {
          let angle = (i * PI) / 9;
          let q = w.at(m + r * side * (2 * Math.cos(angle) - 1), z + (top - z) * 1.1547005 * Math.sin(angle), d);
          if (side < 0) {
            quad(p.clone(), q.clone(), center.clone(), center.clone(), duplicate(material));
          } else {
            quad(q.clone(), p.clone(), center.clone(), center.clone(), duplicate(material));
          }
          p = q;
        }
      }
    };
    w.panel(x - radius - 0.141, x + radius + 0.141, a - 0.096, c, 0.062, duplicate(pale));
    arch(x, radius + 0.141, c, b + 0.147, 0.062, duplicate(pale));
    w.ledge(x - radius - 0.157, x + radius + 0.157, a - 0.145, a - 0.022, -0.012, 0.257, duplicate(pale));
    w.panel(x - radius, x + radius, a, c, 0.08, duplicate(deep));
    arch(x, radius, c, b, 0.08, duplicate(deep));
    for (let j = 0; j < panes; j++) {
      let t = (2 * radius) / panes,
        m = x - radius + t * (j + 0.5);
      let r = t * 0.5 - 0.052;
      let tint =
        dice.sample() < 0.11
          ? new M(0xb49c73, -1.342)
          : new M(dice.pick([0x2d3435, 0x374449, 0x2b3b43, 0x48565b, 0x484f50]), 0.338);
      w.panel(m - r, m + r, a + 0.052, c - 0.19, 0.109, tint);
      arch(m, r, c - 0.192, c + 0.326, 0.109, tint);
      if (j > 0) {
        w.panel(m - r - 0.093, m - r - 0.008, a, c + 0.042, 0.159, duplicate(pale));
      }
    }
    if (panes == 3) {
      let r = radius * 0.227;
      for (let side of [-1, 1]) {
        w.line(x + side * 0.541 * radius, c + 0.181, x, c + 0.811 * radius, 0.127, 0.07 * side, duplicate(pale));
        w.line(
          x + side * 0.521 * radius,
          c + 0.188,
          x + side * 0.659 * radius,
          c + 0.461,
          0.126,
          -0.06 * side,
          duplicate(pale),
        );
      }
      arch(x, r * 0.473, c + 0.328, c + 0.581, 0.141, duplicate(pale));
      w.panel(x - radius, x + radius, a + 0.846, a + 0.912, 0.169, duplicate(pale));
    }
  };
  for (let i = 0; i <= n; i++) {
    let x = clamp(i * pitch, 0.235, W - 0.235);
    let depth = tower ? 0.734 : 0.433;
    if (i % 2 == 0 || i == n || tower) {
      w.ledge(x - 0.248, x + 0.248, low - 0.015, h - 1.084, -0.095, depth, stone);
      w.ledge(x - 0.274, x + 0.274, h - 1.155, h - 1.012, -0.099, depth + 0.086, duplicate(pale));
      if (low < 5.71) {
        w.ledge(x - 0.274, x + 0.274, 0.182, 5.783, 0.251, depth + 0.179, stone);
      }
    }
    if (i == n) {
      break;
    }
    let c = (i + 0.5) * pitch,
      r = Math.min(1.052, pitch * 0.347);
    lancet(c, 1.417, 5.918, r, 3);
    lancet(c, 7.072, 10.832, r, 3);
    if (tower) {
      lancet(c - 0.516, 12.427, 16.72, 0.395, 1);
      lancet(c + 0.516, 12.427, 16.72, 0.395, 1);
    }
  }
  if (tower) {
    let n = Math.trunc(Math.round(W / 1.262));
    for (let j = 0; j < n; j++) {
      let t = ((j + 0.5) * W) / n;
      w.ledge(t - 0.314, t + 0.314, h + 0.074, h + 0.679, -0.344, 0.163, stone);
      w.ledge(t - 0.353, t + 0.353, h + 0.644, h + 0.762, -0.378, 0.206, duplicate(pale));
    }
  }
}

export function graduateHuron(w, low, h, seed) {
  let W = w.width;
  const pre = new M(0xaaa49b, 0.0214), cast = new M(0xc4baaa, 0.0214);
  if (W < 1.45) w.panel(0, W, low - 0.044, h, 0, pre);
  if (W < 1.45) return;
  let dice = new Dice(seed);
  // McLennan / Burton Tower. #186, 670 and 710 seconds: four wide
  // double lights, narrow returns, light precast fins, dark spandrels.
  // Exposed wall runs keep the bands on every side. The survey views
  // determine the trim detail only. Real shadow boxes replace blue cards.
  const frame = new M(0x4c4846, .326), divider = new M(0x97928e,.388);
  const shadow = new M(0x373339,.162);
  let broad = W > 24.1;
  let n = broad ? 4 : Math.max(1, Math.trunc(Math.round(W / 5.734)));
  let inset = broad ? 1.667 : 0.268;
  let pitch = (W - 2 * inset) / n;
  for (let i = 0; i <= n; i++) {
    let x = inset + i * pitch;
    w.ledge(x - 0.268, x + 0.268, low - 0.018, h - 0.362, -0.046, 0.581, duplicate(cast));
  }
  let covered = low - .044;
  // #186 749–765 s. Four high lights at the base on Huron. These
  // extend into the spandrel of the first office floor.
  const tall = broad && w.n.x < -0.99 && low < 1;
  if (tall) {
    covered=4.726;
    w.panel(0,W,low-0.05,1.486,0,pre);
    for(let k=0;k<4;k++){
      const l=inset+pitch*k+0.264,r=inset+pitch*(k+1)-0.264;
      reveal(w,l,r,1.419,covered,{frame:divider,glass:glazing(-6),depth:2.85,divisions:4,transom:0.691,plane:-0.213,blind:false});
      w.ledge(l,r,4.127,4.206,-0.24,-0.061,divider);
      for(const v of [l,r])w.ledge(v-0.117,v+0.117,1.362,covered,-0.294,0.162,cast);
    }
    for(const a of [0,W-inset])w.panel(a,a+inset,1.447,covered,0,pre);
  }
  // MP south entrance photograph, classfind mp1. The first row at
  // terrace level has taller lights and less infill below the next sill.
  const terrace=broad && w.n.y < -0.99 && low < 1;
  for (let level = tall ? 1 : 0; level < 15; level++) {
    let z = (level * h) / 15;
    if (z < low - 0.065) {
      continue;
    }
    let a = z + 1.616,
      b = z + 3.119 + (terrace && level===0 ? 0.748 : 0);
    w.panel(0,W,covered,a,0,pre);
    covered = b;
    w.panel(0,W,a,b,-1.136,shadow);
    w.ledge(0.007, W - 0.007, a - 0.143, a + 0.011, -1.143, 0.299, cast);
    w.ledge(0, W, b - .039, b + .028,-1.142,.131,frame);
    if (broad) {
      w.ledge(0,.058,a,b,-1.141,.046,pre);
      w.ledge(W-.058,W,a,b,-1.141,.046,pre);
    }
    w.panel(0.017, W - 0.017, b + 0.035, b + 0.213, 0.117, new M(0x686c6d));
    let pair = (x, t, panes) => {
      if (t - x < 0.411) {
        return;
      }
      w.panel(x, t, tall && level===1?4.757:terrace && level===1?4.105:z + 0.401, a - 0.187, 0.105, new M(0x373236, 0.177));
      for (const side of [x,t]) {
        const u=Math.max(0,side-.085),v=Math.min(W,side+.085);
        w.ledge(u,v,a,b,-1.142,.14,frame);
      }
      // Split the two lights and return the closure behind the outer fin.
      if(panes===2) {
        w.panel(x-.351,x,a,b,.019,pre);
        w.panel(t,t+.351,a,b,.019,pre);
        w.ledge((x+t)/2-.055,(x+t)/2+.055,a,b,-.085,.193,divider);
      } else if (x<1) w.panel(t,t+.364,a,b,.018,pre);
      else w.panel(x-.364,x,a,b,.018,pre);
      w.panel(x,t,a,a+.058,.106,frame);
      w.panel(x,t,b-.086,b,.106,frame);
      const near=level<4;
      let unitLight = dice.sample() < 0.029;
      for (let j = 0; j < panes; j++) {
        let x0 = x + ((t - x) * j) / panes + 0.047,
          x1 = x + ((t - x) * (j + 1)) / panes - 0.047;
        let lit = unitLight || dice.sample() < 0.014;
        const backing = new M(dice.pick([0x495457,0x565b61,0x4c5056,0x565660,0x616364]),.128);
        w.panel(x0,x1,a,b,-1.101,lit ? new M(0xe4cd9e,-1.339) : backing);
        w.panel(x0, x1, a + 0.05, b - 0.077, 0.078, glazing(level===0 ? -6 : upperPane));
        if (!lit && dice.sample() < 0.65) {
          const drop = z + 3.119 - dice.sample(0.237, 1.396);
          w.panel(x0, x1, drop, b - 0.06, -.242, new M(0xadaea7,0.0218));
          w.panel(x0,x1,drop-.024,drop+.014,-.231,divider);
        }
        if (near) {
          w.ledge(x0+.047,x1-.047,a+.118,a+.183,-1.08,-.477,divider);
          w.panel(x0+.175,x0+.366,a+.184,a+.434,-.651,frame);
        }
        for(let k=1;k<5;k++) {
          const at=a+.058+k*(b-a-0.143)/5;
          w.panel(x0,x1,at-.009,at+.009,.092,divider);
        }
        if (j) {
          w.panel(x0 - 0.096, x0, terrace&&level===1?4.115:z + 0.412, a - 0.154, 0.13, new M(0x595855));
        }
      }
    };
    for (let col = 0; col < n; col++) {
      let x = inset + pitch * col + 0.351;
      pair(x, x + pitch - 0.702, 2);
    }
    if (broad) {
      pair(0.006, inset - 0.364, 1);
      pair(W - inset + 0.364, W - 0.006, 1);
    }
  }
  w.panel(0,W,covered,h,0,pre);
  w.ledge(0, W, h - 0.53, h + 0.043, -0.016, 0.516, new M(0x4c4e4f));
}

export function hoskin(w, id, low, h, range, seed) {
  let gate = id == 138540;
  let hall = id == 137758;
  let W = w.width;
  let clay = tile('wine', 3.161, hall ? 0xb49783 : 0xaa8f78);
  let cast = tile('grit', 2.163, 0xb2a588);
  w.panel(0, W, low - 0.064, h, 0, duplicate(clay));
  if (W < 1.074) {
    return;
  }
  let dice = new Dice(seed);
  w.ledge(0, W, h - 0.216, h + 0.063, -0.006, 0.15, duplicate(cast));
  if (gate) {
    w.ledge(-0.13, W + 0.13, h - 0.692, h - 0.211, -0.027, 0.639, new M(0x494640));
    w.panel(0.115, W - 0.115, low + 0.361, h - 0.758, 0.111, new M(0x2c393f));
    let n = Math.trunc(Math.ceil(W / 0.856));
    for (let i = 0; i <= n; i++) {
      let x = ((W - 0.119) * i) / n;
      w.ledge(x, x + 0.118, low, h - 0.663, 0.059, 0.366, duplicate(cast));
    }
    return;
  }
  if (low < 0.26) {
    w.ledge(0.016, W - 0.016, 0.107, 0.677, -0.04, 0.23, duplicate(cast));
  }
  if (W < 2.194) {
    return;
  }
  let n = Math.max(1, Math.trunc(Math.round(W / (hall ? 3.12 : 3.866))));
  let floors = hall ? 2 : 3;
  let pitch = W / n;
  for (let i = 0; i < n; i++) {
    let c = (i + 0.5) * pitch;
    let wide = !hall && i % 3 == 0;
    let r = Math.min(pitch * 0.362, wide ? 1.021 : 0.659);
    w.ledge(c - r - 0.129, c + r + 0.129, 0.642, h - 0.771, -0.13, 0.178, duplicate(cast));
    w.panel(c - r, c + r, 0.73, h - 0.914, 0.192, new M(0x302b26));
    for (let j = 0; j < floors; j++) {
      let z = (h * j) / floors + 0.991,
        b = Math.min((h * (j + 1)) / floors + 0.087, h - 0.959);
      let glass = new M(dice.pick([0x444747, 0x4d514f, 0x403936, 0x54595b, 0x394149]), 0.23);
      w.panel(
        c - r + 0.061,
        c + r - 0.056,
        z,
        b,
        0.208,
        dice.sample() < 0.104 ? new M(0xb1956e, -1.34) : duplicate(glass),
      );
      if (range < 96) {
        w.panel(c - r + 0.062, c + r - 0.062, z, b, 0.214, glazing(upperPane));
      }
      for (let s of [-1, 1]) {
        let x = c + s * r * 0.379;
        w.panel(x - 0.028, x + 0.028, z, b, 0.231, new M(0x584937));
      }
      w.ledge(c - r - 0.13, c + r + 0.13, z - 0.249, z - 0.119, 0.086, 0.424, duplicate(cast));
    }
    if (wide) {
      let x = c + r + 0.328;
      w.ledge(x - 0.162, x + 0.162, 0.771, h + 0.612, -0.073, 0.641, duplicate(clay));
      w.ledge(x - 0.183, x + 0.183, h + 0.611, h + 0.726, -0.116, 0.661, duplicate(cast));
    }
  }
}

export function southernWing() {
  let dice = new Dice(19156);
  let wing = (left, right, y, high, count) => {
    let w = new Front(new V(right, y, 0), new V(left, y, 0));
    let W = w.width;
    w.ledge(0.006, W - 0.006, 0.211, 0.884, -0.024, 0.066, new M(0x8c7e6d));
    w.ledge(0.005, W - 0.005, high - 0.189, high - 0.072, 0.011, 0.237, new M(0x767472));
    for (let i = 0; i < count; i++) {
      let x = (W * (i + 0.5)) / count;
      for (let z of [1.196, 4.52]) {
        graduateSash(w, x, z, z + 2.012, 1.123, dice);
      }
    }
    for (let x of [0.374, W - 0.231]) {
      let a = w.at(x, high - 0.17, 0.163),
        b = w.at(x, 0.456, 0.163);
      rod(a.clone(), b.clone(), 0.057, new M(0x545250), 7);
      rod(b.clone(), b.add(w.n.scale(0.214)).sub(Z.scale(0.113)), 0.056, new M(0x585250), 7);
    }
  };
  wing(483.492, 501.083, -25.122, 7.399, 5);
  wing(501.111, 509.609, -26.515, 8.067, 3);
  hedge(new V(483.114, -26.248, 0.187), new V(495.971, -26.248, 0.187), 0.973, 0.974, 0x495432, 11);
  B(511.917, -48.934, -0.019, 529.995, -30.544, 0.118, new M(0x496635, -0.693));
  B(509.581, -35.589, 0.073, 515.646, -24.519, 0.145, new M(0x4c6639, -0.693));
  B(510.233, -35.645, 0.127, 511.904, -26.539, 0.159, new M(0x8b8378));
  B(480.824, -33.522, 0.142, 509.89, -31.997, 0.211, new M(0xa7a095));
  B(480.824, -31.997, 0.148, 482.401, -26.464, 0.216, new M(0xaaa498));
  B(480.824, -26.464, 0.149, 484.565, -25.262, 0.217, new M(0xa79f94));
  B(508.36, -32.014, 0.157, 509.89, -26.389, 0.213, new M(0xaaa498));
  for (let x = 482.349; x < 509.882; x += 1.531) {
    B(x - 0.007, -33.518, 0.202, x + 0.007, -31.998, 0.215, new M(0x706961));
  }
  for (let x of [484.916, 497.827]) {
    for (let t of [x - 0.67, x + 0.67]) {
      B(t - 0.045, -30.99, 0.193, t + 0.045, -30.56, 0.617, duplicate(graduateIron));
      B(t - 0.033, -30.569, 0.529, t + 0.033, -30.508, 1.051, duplicate(graduateIron));
    }
    for (let i = 0; i < 4; i++) {
      let y = -31.051 + i * 0.143,
        z = 0.739 + i * 0.084;
      B(x - 0.934, y, 0.613, x + 0.934, y + 0.117, 0.669, new M(0x745239));
      B(x - 0.934, -30.611, z, x + 0.934, -30.559, z + 0.069, new M(0x806247));
    }
  }
}

export function avenues() {
  southernWing();
  return;

  let path = [
    new V(george, -127),
    new V(464.782, -190.209),
    new V(464.281, -224.916),
    new V(465.143, -331.792),
    new V(466.075, -340.505),
    new V(467.492, -351.048),
    new V(468.546, -358.877),
    new V(469.264, -362.424),
    new V(470.026, -366.191),
    new V(471.43, -370.517),
    new V(473.679, -375.852),
    new V(475.796, -379.933),
    new V(481.507, -389.694),
    new V(492.79, -399.733),
  ];
  let at = (i, x, z) => {
    let u = i == 0 ? X.clone() : Z.cross(path[Math.min(i + 1, path.length - 1)].sub(path[i - 1].clone())).unit();
    return path[i].add(u.scale(x)).add(Z.scale(z));
  };
  for (let i = 1; i < path.length; i++) {
    let pour = (left, right, z, m) => {
      quad(at(i - 1, left, z), at(i, left, z), at(i, right, z), at(i - 1, right, z), m);
    };
    pour(-6, 6, roadZ, tile('road', 3.4));
    for (let s of [-1, 1]) {
      pour(6 * s, 9.88 * s, 0.145, sidewalk());
      curb(at(i - 1, s * 6, 0.145), at(i, s * 6, 0.145));
      pour(s * 9.88, 26.71 * s, 0.097, new M(0x51682d, -0.693));
      pour(s * 4.15 - 0.049, s * 4.15 + 0.049, 0.0037, new M(whiteLine));
    }
  }
  harbordLevel(381.991, -412, 183.59, 22, -0.005, tile('road', 3.82));
  let p = at(1, -6.47, 0.129),
    q = p.add(Z.scale(6.718)),
    t = q.add(X.scale(9.02)).sub(Z.scale(0.249));
  rod(p.clone(), q.clone(), 0.098, new M(0x62615f), 6, 0.062);
  rod(q.clone(), t.clone(), 0.076, new M(0x66605b), 6, 0.063);
  for (let u of [3.46, 8.586]) {
    let k = t.sub(X.scale(u));
    B(k.x - 0.184, k.y - 0.191, k.z - 0.912, k.x + 0.184, k.y + 0.182, k.z - 0.057, new M(0xb79332));
    for (let i = 0; i < 3; i++) {
      let a = k.add(Y.scale(0.193)).sub(Z.scale(0.224 + 0.268 * i));
      rod(a.clone(), a.add(Y.scale(0.077)), 0.108, i == 2 ? new M(0x729f7b, -1.43) : new M(0x29281f, 0.18), 7);
    }
  }
  for (let i = 0; i < 8; i++) {
    let s = i % 2 ? 1 : -1;
    let a = new V((i > 1 ? 464.647 : 463.311) + 6.446 * s, -137.15 - i * 26.177, 0.142);
    let b = a.add(Z.scale(8.114)),
      c = b.sub(X.scale(2.773 * s)).add(Z.scale(0.752));
    rod(a.clone(), b.clone(), 0.086, new M(0x5f615e), 6, 0.061);
    rod(b.clone(), c.clone(), 0.053, new M(0x686964), 5, 0.034);
    B(c.x - 0.397, c.y - 0.181, c.z - 0.214, c.x + 0.397, c.y + 0.181, c.z + 0.057, new M(0x585958));
    B(c.x - 0.292, c.y - 0.139, c.z - 0.236, c.x + 0.292, c.y + 0.139, c.z - 0.211, new M(0xddc9a3, -1.34));
  }
}
