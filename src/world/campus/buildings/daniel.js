import { southElevation } from './circle-west-daniel.js';
import { passageWall, vault } from './daniel-passage.js';
import { Wall, Dice, place, slabs, hedge } from './design.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { soffit, campusBronze } from './college.js';
import { tile, quad, pole, cream, B } from '../core/geometry.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { V } from '../../../engine/geometry/math.js';
import { Front } from './context-skin.js';
import { buffWall, wilsonPitch, wilsonTerrace } from './wilson-roof.js';
import { clockTower, westGable, frontispiece } from './wilson-clock.js';
import { study } from './whitney-study.js';

export const centre = 43.8;

export const danielWest = new Wall(0, -1);

export const ashlar = 0xc5b5a2;

export const clay = 0xac9379;

export const offwhite = 0xdbd6c9;

export function danielLight(x, z, top, span, d, r) {
  let f = danielWest;
  let a = x - span * 0.5,
    b = a + span;
  const wall=new Front(new V(0,0),new V(1,0));
  const depth=1.137;
  study(wall,a,b,z,top,-d,depth);
  f.panel(a,b,d+depth,z,top,new M(0x65605b,Math.sin(x*22.13+z)>0.295?0.37941:0.153));
  // Sash jambs return behind the stamped-brick soldier course.
  for(const side of [-1,1]){
    const t=x+side*span/2;
    f.part(t-0.043,t+0.047,d+0.133,d+depth,z,top,new M(0x7e705f,0.0212));
  }
  f.part(a - 0.093, b + 0.093, d - 0.111, d + 0.276, z - 0.091, z + 0.014, new M(r.tint(ashlar, 0.074)));
  f.part(a - 0.048, b + 0.048, d - 0.071, d + 0.097, z - 0.119, z - 0.091, new M(0x948374));
  for (let k of [a, b]) {
    f.part(k - 0.036, k + 0.032, d + 0.016, d + 0.194, z, top, new M(0x8f785e));
  }
  for (let k = -5; k <= 5; k++) {
      let u = (span + 0.063) / 11;
      f.part(
        x + u * (k - 0.48),
        x + u * (k + 0.48),
        d + 0.004,
        d + 0.208,
        top,
        top + 0.212,
        new M(r.tint(0xab8e6e, 0.134)),
      );
  }
  f.glass(a, b, d + 0.155, z, top, 1, 0.058, offwhite, true);
  let m = (top + z) * 0.5;
  f.part(a + 0.046, b - 0.053, d + 0.09, d + 0.147, m - 0.024, m + 0.023, new M(offwhite));
  for (let k of [0.336, 0.665]) {
    f.part(a + span * k - 0.008, a + span * k + 0.008, d + 0.132, d + 0.152, m, top - 0.052, new M(offwhite));
  }
  f.part(a + 0.043, b - 0.043, d + 0.131, d + 0.146, (top + m) * 0.5 - 0.01, (top + m) * 0.5 + 0.013, new M(offwhite));
  let q = r.sample();
  let blind = r.pick([0x80725f, 0x796450, 0x554837, 0x7d7869, 0xac9883]);
  if (q < 0.75) {
    let stop = z + (top - z) * (0.2 + q);
    f.part(a, b, d + 0.28, d + 0.32, stop, top, new M(blind));
    f.part(a, b, d + 0.264, d + 0.325, stop - 0.021, stop + 0.014, new M(0x534d45));
  }
  if (q > 0.764) {
    soffit(f.p(x, 1.2, top - 0.109), 0.71, 0.238);
  }
}

export function facade(a, b, count, north) {
  let r = new Dice((34948 + ((50 + a) >>> 0)) >>> 0);
  let f = danielWest;
  let pitch = (b - a) / count;
  const attic=[];
  const entrance=north?count-4:6;
  const special=a+pitch*(entrance+0.5);
  // The part of this return facing the south lane now has glazing and rooms.
  f.part(north ? a : 0.441, b, 2.66, 10.859, 0.106, 8.13, new M(0x55483c));
  f.part(a, b, 0.016, 2.67, 0.06, 1.454, tile('buff', 2.4, 0xb4a396));
  f.bond(a, b, 0.245, 1.454, -0.013, 0x9e8267);
  f.part(a, b, -0.065, 2.67, 1.285, 1.365, new M(0x9b8067));
  for (let z of [3.357, 6.633]) {
    for(const [l,t] of [[a,special-0.729],[special+0.729,b]]){
      f.part(l, t, 0.017, 2.69, z, z + 1.438, tile('buff', 2.4, 0xc7b198));
      f.bond(l, t, z, z + 1.438, -0.013, clay);
      f.part(l, t, 0.217, 3.02, z + 0.525, z + 0.684, new M(0x9b8e82));
    }
    const [low,high] = z===3.357?[z,4.538]:[6.994,z+1.438];
    f.part(special-0.729,special+0.729,-0.183,2.69,low,high,buffWall);
  }
  for (let j = 0; j < count; j++) {
    let l = a + j * pitch,
      x = l + 0.5 * pitch,
      h = l + pitch;
    const door=j===entrance;
    for (let floor = 0; floor < 2; ++floor) {
      let z = floor ? 4.795 : 1.454,
        top = floor ? 6.633 : 3.357;
      if (door && floor) {
        z=4.538;
        top=6.994;
      }
      let radius = door ? floor ? 0.729:0.521 : 0.514;
      for (let side of [-1, 1]) {
        let u = x + side * pitch * 0.5,
          t = x + side * radius;
        f.part(u, t, 0.016, 1.028, z, top, new M(0x8f7860));
        f.bond(Math.min(u, t), Math.max(u, t), z, top, -0.013, clay);
      }
      if (door && floor == 0) {
        f.part(x - radius, x + radius, -0.018, 0.18, 0.392, top, new M(0x4a3e37));
        f.frame(x - 0.574, x + 0.574, -0.113, 0.091, 0.29, top, 0.078, new M(offwhite));
        for (let k = -1; k < 2; k++) {
          for (let i = 0; i < 4; ++i) {
            let shift = k * 0.302,
              zz = 0.57 + i * 0.637;
            f.frame(x + shift - 0.124, x + shift + 0.124, -0.058, -0.013, zz, zz + 0.552, 0.023, new M(0x251f1c));
          }
        }
        f.line(x + 0.39, -0.064, 1.35, x + 0.39, -0.185, 1.35, 0.035, new M(0xb5985f, 0.56));
        for (let i = 0; i < 3; i++) {
          f.part(x - 0.74, x + 0.74, -0.331 * (3 - i), 0.11, 0.212, 0.297 + i * 0.101, new M(ashlar));
        }
      } else {
        danielLight(x, z, top, radius * 2, door?-0.193:0, r);
      }
    }
    if (j % 2 == 0) {
      let u = l + 0.14;
      f.part(u - 0.041, u + 0.047, 0.059, 1.463, 1.368, 7.71, new M(0x716056));
    }
    if (j > 0 && j % 5 == 0) {
      f.line(l, -0.069, 0.275, l, -0.069, 7.924, 0.046, new M(0x715543, 0.314), 7);
    }
    if (j > 0 && j < count - 1) {
      attic.push(x-a);
    }
  }
  for (let [z, rad] of [
    [7.45, 0.051],
    [7.62, 0.134],
    [7.73, 0.107],
    [7.885, 0.227],
    [8.01, 0.264],
  ]) {
    f.part(a, b, -rad, 1, z, z + 0.158, new M(r.tint(0xc3ae90, 0.085)));
  }
  wilsonPitch(new Front(new V(a,0),new V(b,0)),attic);
  frontispiece(f,special);
  f.part(north ? a : 0.719,b,1.522,10.473,8.12,11.351,new M(0x626467,0.221));
  for (let x of [a + 0.239, b - 0.236]) {
    f.part(x - 0.228, x + 0.234, 0.009, !north && x < a + 1 ? 2.698 : 10.69, 0.186, 8.04, tile('buff', 2.41, 0xb29e8a));
  }
}

export function danielTower() {
  group('University College / Sir Daniel Wilson · arched passage');
  let f = danielWest;
  let c = centre,
    a = c - 5.77,
    b = c + 5.77;
  let r = new Dice(12488);
  for (let side of [-1, 1]) {
    let l = side < 0 ? a : c + 1.53,
      h = side < 0 ? c - 1.53 : b;
    passageWall(f, c, side, l, h);
    f.bond(l, h, 0.428, 0.935, -0.197, 0x92795f);
    f.part(l, h, -0.198, 0.018, 0.933, 1.044, new M(0xb39d84));
    f.bond(l, h, 1.071, 4.807, -0.178, clay, 0.222, 0.075);
    let x = c + side * 3.435;
    f.part(x - 0.582, x + 0.582, -0.216, 0.24, 0.635, 3.194, new M(0x312b29));
    f.frame(x - 0.644, x + 0.644, -0.272, 0.021, 0.636, 3.254, 0.066, new M(offwhite));
    for (let j = 0; j < 2; j++) {
      let shift = j ? 0.261 : -0.261;
      f.frame(x + shift - 0.218, x + shift + 0.218, -0.241, -0.218, 0.935, 2.914, 0.038, new M(0x211c1a));
    }
    f.line(x + 0.41, -0.246, 1.551, x + 0.41, -0.348, 1.551, 0.044, new M(0x9c8149, 0.61));
    f.part(x - 0.813, x + 0.813, -0.592, 0, 0.607, 0.661, new M(0xaf9e87));
    for (const t of [-1,1]) {
      for(const z of [0.886,1.514,2.254]){
        const m=x+t*0.247;
        f.part(m-0.17,m+0.17,-0.229,-0.213,z,z+0.507,new M(0x41332c,0.0218));
        f.frame(m-0.192,m+0.192,-0.254,-0.204,z-0.019,z+0.526,0.032,new M(0x211d1b,0.0218));
      }
    }
  }
  f.part(a, b, 3.12, 10.991, 4.81, 11.34, tile('buff', 2.06, 0xb7a18d));
  f.part(a, b, -0.162, 3.25, 4.81, 4.949, new M(clay));
  f.bond(a, b, 4.811, 4.949, -0.18, clay);
  for (let i = 0; i < 25; i++) {
    let t = i / 25,
      u = (i + 1) / 25;
    let soff = (t, d, r) => {
      let k = (t - 0.5) * 1.402;
      return f.p(c + (2.372 + r) * Math.sin(k), d, 1.973 + (2.372 + r) * Math.cos(k));
    };
    let p = soff(t, -0.18, 0),
      q = soff(u, -0.18, 0),
      h = soff(t, -0.18, 0.247),
      k = soff(u, -0.18, 0.247);
    quad(p.clone(), q.clone(), soff(u, 11.98, 0), soff(t, 11.98, 0), new M(0x77634e));
    // Looking east, local +Y points toward the street. Keep the vault
    // visible from below and return the archivolt towards that face.
    const brick=new M(r.tint(0xb29270,0.16),0.0212);
    const d=i===12?-0.282:-0.219;
    const foot=soff(t,d,0),toe=soff(u,d,0);
    const ring=soff(t,d,0.247),edge=soff(u,d,0.247);
    quad(toe,foot,ring,edge,brick);
    quad(foot,toe,q,p,brick);
    quad(ring,h,k,edge,brick);
    quad(k,h,f.p(h.x,-0.18,4.81),f.p(k.x,-0.18,4.81),buffWall);
    if(i===12){
      quad(foot,p,h,ring,brick);
      quad(q,toe,edge,k,brick);
    }
    quad(soff(t, 11.98, 0), soff(u, 11.98, 0), f.p(q.x, 11.98, 4.81), f.p(p.x, 11.98, 4.81), new M(0xa29077));
  }
  westGable(f,c,danielLight,r);
  vault(f, c);
  for (let d of [2.047, 5.96, 9.882]) {
    f.line(c, d, 3.891, c, d, 4.345, 0.017, new M(campusBronze));
    pole(c, -d, 3.863, 3.957, 0.192, new M(campusBronze));
    pole(c, -d, 3.644, 3.872, 0.119, new M(0xffc381, 2.35));
    pole(c, -d, 3.616, 3.665, 0.156, new M(campusBronze));
  }
  slabs(c - 1.542, c + 1.542, -12.1, -0.754, 0.635, 0.748, 0.866, 0x998d7e);
  f.part(c - 0.186, c + 0.186, -0.209, -0.17, 4.624, 4.811, new M(0x242526));
  f.text('73', c, -0.212, 4.712, 0.184, 0.129, 0.005, new M(cream));
}

export function danielLantern() {
  group('University College / patinated cupola');
  place(new V(0,0,0.652),X,()=>clockTower(centre));
}

export function danielBuild() {
  group('University College / Sir Daniel Wilson Residence · two dormitory wings');
  southElevation();
  wilsonTerrace();
  place(new V(479.732, 0, 0), Y.clone(), () => {
    facade(-2, 38.03, 14, false);
    facade(49.57, 89.82, 14, true);
    danielTower();
    danielLantern();
    let f = danielWest;
    // Leave the depth of the new rooms on the south side of the wing.
    f.part(0.441,9.129,10.855,63.302,0.128,8.11,buffWall);
    f.part(0.719,8.523,10.458,63.43,8.109,11.311,new M(0x625b52));
    f.part(78.997,89.931,10.856,27.691,0.144,8.097,buffWall);
  });
  block(479.46, 36.12, 491.714, centre - 1.53);
  block(479.46, centre + 1.53, 491.714, 51.16);
  block(479.716, 87.31, 491.714, 89.82);
  group('St George / University College courtyard');
  B(479.32, -2.04, 0.073, 506.32, 91.002, 0.21, new M(0x506736, -0.702));
  B(479.85, -11.02, 0.058, 529.41, -2.031, 0.14, tile('sidewalk', 2.638, 0xad9b85));
  for (let x of [501.98, 506.73, 511.984, 517.81]) {
    for (let s of [1, -1]) {
      let y = centre + s * 4.86;
      hedge(new V(x - 2.81, y, 0.613), new V(x + 2.013, y, 0.613), 1.8, 0.729, 0x466330, 39);
    }
  }
  group('St George / blue enamel identification');
  let s = new Wall(0, -1);
  place(new V(472.21, 34.7, 0), Y.clone(), () => {
    s.part(-0.644, 0.644, -0.037, 0.023, 0.715, 1.921, new M(0x142852, 0.283));
    s.text('73', 0.397, -0.039, 1.744, 0.154, 0.129, 0.003, new M(offwhite));
    s.text('St George St', 0.323, -0.039, 1.622, 0.3, 0.046, 0.003, new M(offwhite));
    s.text('University of', -0.343, -0.039, 1.808, 0.357, 0.04, 0.004, new M(offwhite));
    s.text('TORONTO', -0.342, -0.039, 1.747, 0.354, 0.048, 0.003, new M(offwhite));
    s.text('Sir Daniel Wilson', 0.051, -0.039, 1.332, 1.026, 0.083, 0.003, new M(offwhite));
    s.text('Residence', 0.238, -0.039, 1.216, 0.647, 0.083, 0.003, new M(offwhite));
    for (let h of [0.772, 1.877]) {
      for (let k of [-0.589, 0.589]) {
        s.line(k, -0.04, h, k, -0.045, h, 0.009, new M(0x9c998a, 0.45));
      }
    }
  });
}
