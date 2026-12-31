import { group, M } from '../../../engine/geometry/context.js';
import { ramps } from '../../../simulation/campus/plan.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, Dice } from './design.js';
import { B, pole, PI, quad, rod, iron2, face } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { edge } from '../../../simulation/campus/paths.js';
import { ribbon } from '../core/runoff.js';
import { offcut } from './debris.js';

// Small street components are in local metres. No bitmaps or text decals.
export function tactile() {
  group('Intersection / lowered tactile plates and truncated domes');
  for (let e of ramps) {
    let p = new V(e[0], e[1], 0.0234),
      t = new V(e[2], e[3], 0);
    place(p.clone(), t.clone(), () => {
      for (let s of [1, -1]) {
        B(0.638 * s, 0.159, 0.0, 0.003 * s, 0.672, 0.006, new M(0x884537, 0.0219));
        for (let a of [0.042, 0.592]) {
          for (let b of [0.2, 0.626]) {
            pole(a * s, b, 0.005, 0.009, 0.011, new M(0xb7a488), 6);
          }
        }
        for (let i = 0; i < 8; i++) {
          for (let k = 0; k < 7; k++) {
            let c = new V(s * (0.067 + i * 0.072), 0.217 + 0.066 * k, 0.006);
            let dot = (j) => {
              return new V(Math.cos(j * PI * 0.33333333), Math.sin(j * PI * 0.33333333), 0);
            };
            for (let j = 0; j < 6; j++) {
              let u = dot(j),
                v = dot(j + 1);
              quad(
                c.add(u.scale(0.016)),
                c.add(v.scale(0.016)),
                c.add(v.scale(0.009)).add(Z.scale(0.006)),
                c.add(u.scale(0.009)).add(Z.scale(0.006)),
                new M(0xa15840),
              );
            }
            rod(c.add(Z.scale(0.005)), c.add(Z.scale(0.006)), 0.009, new M(0xb46851), 5);
          }
        }
      }
    });
  }
}

export function waterPlug(p, dir) {
  place(new V(p.x, p.y, 0.157), dir.clone(), () => {
    let enamel = new M(0xb52f25, 0.0219),
      casting = new M(0x7c211c, 0.0219),
      fitting = new M(0xae9b76, 0.44);
    pole(0, 0, -0.031, 0.057, 0.217, new M(0x60605c), 18);
    pole(0, 0, 0.051, 0.157, 0.185, duplicate(casting), 16);
    pole(0, 0, 0.155, 0.763, 0.129, duplicate(enamel), 20);
    for (let z of [0.114, 0.166, 0.653, 0.727]) {
      pole(0, 0, z, z + 0.038, 0.174, duplicate(enamel), 20);
      for (let i = 0; i < 7; i++) {
        pole(
          0.153 * Math.cos((i * 2 * PI) / 7),
          0.153 * Math.sin((i * 2 * PI) / 7),
          z + 0.037,
          z + 0.049,
          0.017,
          duplicate(fitting),
          6,
        );
      }
    }
    pole(0, 0, 0.527, 0.641, 0.133, new M(0xd7d0b5), 18);
    rod(new V(0, 0, 0.751), new V(0, 0, 0.827), 0.157, duplicate(enamel), 20, 0.111);
    rod(new V(0, 0, 0.827), new V(0, 0, 0.857), 0.111, duplicate(enamel), 20, 0.067);
    pole(0, 0, 0.857, 0.914, 0.043, duplicate(fitting), 5);
    for (let d of [X.clone(), X.scale(-1), Y.scale(-1)]) {
      let c = Z.scale(0.396);
      let r = d.y < 0 ? 0.116 : 0.074;
      rod(c.add(d.scale(0.067)), c.add(d.scale(0.204)), r, duplicate(casting), 14);
      rod(c.add(d.scale(0.183)), c.add(d.scale(0.24)), r + 0.016, duplicate(enamel), 14);
      rod(c.add(d.scale(0.239)), c.add(d.scale(0.261)), r, duplicate(casting), 12, r * 0.68);
      rod(c.add(d.scale(0.256)), c.add(d.scale(0.299)), r * 0.47, duplicate(fitting), 5);
      if (d.y < 0) {
        continue;
      }
      let pt = (k) => {
        let t = k / 11;
        return c
          .add(d.scale(0.249 - 0.141 * t))
          .sub(Y.scale(0.04 + 0.114 * t))
          .sub(Z.scale(0.06 + 0.178 * Math.sin(t * PI)));
      };
      for (let k = 0; k < 11; k++) {
        rod(pt(k), pt(k + 1), 0.0074, new M(iron2), 5);
      }
    }
  });
}

export function pedestrian(east) {
  for (let s of [-1, 1]) {
    B(s * 0.164, -0.384, 3.548, s * 0.204, 0.25, 4.043, new M(0x383939));
    B(s * 0.201, -0.355, 3.574, s * 0.209, 0.218, 4.018, new M(0x191d20));
    B(s * 0.189, -0.386, 4.014, s * 0.341, 0.25, 4.05, new M(0x303031));
    for (let y of [-0.37, 0.233]) {
      B(s * 0.195, y - 0.013, 3.576, s * 0.308, y + 0.013, 4.019, new M(0x2c3031));
    }
    for (let walk of [true, false]) {
      let phase = (east ? -4.2 : -4.22) - (walk ? 0 : 0.01);
      let p = new V(s * 0.213, -0.071 + s * (walk ? -0.14 : 0.14), 3.749),
        u = Y.scale(s);
      let line = (x, z, q, t, r = 0.014) => {
        rod(
          p.add(u.scale(x)).add(Z.scale(z)),
          p.add(u.scale(q)).add(Z.scale(t)),
          r,
          new M(walk ? 0xf1f5ea : 0xfa5928, phase),
          6,
        );
      };
      if (walk) {
        line(0.029, 0.154, 0.029, 0.174, 0.03);
        line(0.017, 0.12, -0.028, 0.018, 0.029);
        line(0.016, 0.117, 0.071, 0.088);
        line(0.071, 0.088, 0.106, 0.024);
        line(0.009, 0.103, -0.067, 0.066);
        line(-0.067, 0.066, -0.091, 0.013);
        line(-0.016, 0.021, 0.044, -0.034, 0.019);
        line(0.044, -0.034, 0.078, -0.119, 0.017);
        line(-0.016, 0.021, -0.069, -0.048, 0.019);
        line(-0.069, -0.048, -0.112, -0.103, 0.017);
      } else {
        for (let i = -2; i <= 2; i++) {
          line(i * 0.024, -0.043, i * 0.023, 0.061, 0.016);
        }
        for (let i = 0; i < 4; i++) {
          line(-0.048 + i * 0.033, 0.049, -0.051 + i * 0.033, 0.179 - 0.02 * Math.abs(i - 1), 0.012);
        }
        line(-0.049, 0.009, -0.103, 0.091, 0.018);
        line(-0.031, -0.046, 0.035, -0.046, 0.028);
      }
    }
  }
}

export function southDrain(p, dir) {
  place(p.clone(), dir.clone(), () => {
    let grill = new M(0x484646, 0.0219);
    B(-0.389, -0.234, -0.016, 0.389, 0.236, 0.002, duplicate(grill));
    B(-0.354, -0.209, 0.001, 0.354, 0.209, 0.0035, new M(0x242325));
    for (let i = -6; i < 7; i++) {
      B(i * 0.054 - 0.013, -0.21, 0.003, i * 0.054 + 0.013, 0.209, 0.009, duplicate(grill));
    }
    for (let a of [-0.106, 0.101]) {
      B(-0.354, a - 0.011, 0.008, 0.354, a + 0.011, 0.011, duplicate(grill));
    }
    for (let i of [-1, 1]) {
      for (let j of [-1, 1]) {
        pole(i * 0.368, j * 0.201, 0.002, 0.006, 0.013, new M(0x82786a), 6);
      }
    }
  });
}

// First pass partitions the surveyed road. The furniture pass keeps the
// same local random sequence but emits only the drains and surface detail.
export function asphalt(a, u, n, len, r, kind, inlay) {
  let rng = new Dice(((Math.abs(Math.trunc(a.x * 4282 + a.y * 12087)) >>> 0) | 1) >>> 0);
  const chip=inlay ? ()=>{} : face;
  let at = (q, t, z = 0.0216) => {
    return a.add(u.scale(q)).add(n.scale(t)).add(Z.scale(z));
  };
  for (let s of [-1, 1]) {
    if (kind == 7 || kind == 12) {
      continue;
    }
    for (let q = 0.19; q < len - 0.71; q += 2.79) {
      let p = at(q, s * (r - 0.237));
      if (edge(p.x, p.y, kind) < 3.73) {
        continue;
      }
      let b = at(Math.min(q + 2.773, len), s * (r - 0.237));
      if (edge(b.x, b.y, kind) < 0.05) {
        continue;
      }
      const gutter = new M(rng.pick([0x8b867e, 0x837e77, 0x857f7a, 0x89847e]), .0214);
      if (inlay) {
        // Keep the surveyed outer line. Meet the 31 mm seal edge to edge.
        const shift=n.scale(s*.0075), inner=n.scale(s*.221);
        inlay.strip(p.sub(inner),b.sub(inner),.031,new M(0x524c47),0);
        inlay.strip(p.add(shift),b.add(shift),.426,gutter,1);
      }
      for (let i = 0; i < 9; i++) {
        let f = p
          .add(u.scale(rng.sample(0.0, Math.min(2.77, len - q))))
          .add(n.scale(s * rng.sample(0.092, 0.213)))
          .add(Z.scale(0.0007));
        chip(
          f.clone(),
          u.scale(rng.sample(0.014, 0.114)),
          n.scale(rng.sample(0.012, 0.026)),
          new M(rng.pick([0x534940, 0x585454, 0x61564b, 0x443a32])),
        );
      }
    }
    for (let q = 5.371; q < len - 1; q += rng.sample(14, 27)) {
      let p = at(q, s * (r - 0.289), 0.0223);
      if (edge(p.x, p.y, kind) < 4.374) {
        continue;
      }
      if(!inlay)southDrain(p.clone(), u.clone());
      if (!inlay && kind < 2) {
        let low = p.sub(n.scale(0.16 * s)).add(Z.scale(0.0042));
        ribbon(low.sub(u.scale(Math.min(q, 4.81))), low.sub(u.scale(0.32)), 0.272, (q * 23) >>> 0, 0.018);
        if (len - q > 1) {
          ribbon(low.add(u.scale(0.34)), low.add(u.scale(Math.min(len - q, 2.93))), 0.193, (q * 91) >>> 0, 0.012);
        }
      }
      for (let i = 0; i < 9; i++) {
        let d = p
          .add(u.scale(rng.sample(-0.499, 0.657)))
          .add(n.scale(s * rng.sample(0.12, 0.245)))
          .add(Z.scale(0.009));
        const seed=rng.next()%16028;
        if(!inlay)offcut(d.clone(),seed);
      }
    }
    for (let q = rng.sample(3, 9); q < len - 4; q += rng.sample(5, 17)) {
      let t = s * rng.sample(kind < 2 ? 4 : 0.41, r - 0.981);
      let p = at(q, t);
      if (edge(p.x, p.y, kind) < 5.4) {
        continue;
      }
      if (rng.sample() < 0.34) {
        let w = rng.sample(0.413, 1.36),
          l = rng.sample(1.11, 4.481);
        const fill=new M(rng.pick([0x56575b, 0x666262, 0x59585b]), .0213);
        if(inlay){
          // The tar perimeter is the difference of two rectangles. Its
          // centre belongs to the repair, not to a hidden second plane.
          inlay.strip(p.add(u.scale(.031)),p.add(u.scale(l-.029)),w,fill,3);
          inlay.strip(p,p.add(u.scale(l)),w+.06,new M(0x444345,.0213),4);
        }
      } else {
        let tail = p;
        let cnt = Math.trunc(rng.sample(6, 18));
        for (let i = 0; i < cnt; i++) {
          let tip = tail.add(u.scale(rng.sample(0.058, 0.247))).add(n.scale(rng.sample(-0.097, 0.104)));
          const width=rng.sample(.009,.024);
          if(inlay)inlay.strip(tail,tip,width,new M(0x474446,.0213),2);
          if (i == 4 || i == 9) {
            if(inlay)inlay.strip(tail,tail.add(u.scale(.069)).add(n.scale(s*.093)),.01,new M(0x494848,.0213),2);
          }
          tail = tip;
        }
      }
    }
  }
}
