import { inscription } from './bloor/detail.js';
import { group, M, block, scene } from '../../../engine/geometry/context.js';
import { Dice, place, label } from './design.js';
import { B, face, pole, PI, quad, rod } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X as _X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { glazing, upperPane, shopPane, railPane } from './interiors.js';
import { foyer, curtain } from './portals.js';
import { brass } from './landmarks.js';

// 230 College. Local X runs left to right when viewed from outdoors.
// The 1909 carved portal faces College. The accessible porch faces Huron.
export function studentCommons() {
  group('230 College / student commons, paired sash, porch and carved south entry');
  let brick = new M(0xa75841, 0.0215),
    brick2 = new M(0x994735, 0.0215),
    brick3 = new M(0x864134, 0.0215);
  let ash = new M(0xc8b9a0, 0.0216),
    lead = new M(0x343940, 0.34),
    milk = new M(0xe4daca, 0.0216);
  let black = new M(0x242629, 0.33),
    light = new M(0xffebcc, 1.67);
  const directory=(x,y)=>{
    for(const s of [-1,1]){
      pole(x+s*0.588,y,0.157,2.112,0.037,black,8);
      pole(x+s*0.588,y,0.108,0.236,0.137,milk,12);
    }
    B(x-0.572,y-0.057,0.579,x+0.572,y+0.056,2.112,milk);
    for(const z of [0.871,1.751])B(x-0.581,y-0.084,z,x+0.581,y-0.052,z+0.036,lead);
    inscription('U OF T',x-0.474,y-0.087,1.844,0.529,0.081,lead);
    inscription('STUDENT',x-0.472,y-0.087,1.48,0.591,0.086,lead);
    inscription('COMMONS',x-0.469,y-0.087,1.332,0.674,0.09,lead);
    inscription('230 COLLEGE ST',x-0.47,y-0.087,0.674,0.923,0.084,lead);
  };
  let elevation = (count, half, west) => {
    let random = new Dice(west ? 6791 : 173);
    let pitch = (2 * half - 0.871) / count;
    let r = pitch * 0.5;
    let sash = (x, w, a, b, n, type) => {
      let u = x - w * 0.5,
        v = x + w * 0.5;
      let d = random.sample(1.128, 2.076);
      B(u, d, a, v, d + 0.172, b, new M(random.pick([0x575853, 0x565a5f, 0x53483e, 0x73726f])));
      B(u, 0.109, a, v, d, a + 0.044, new M(0xa99985, 0.32));
      B(u, 0.096, b - 0.052, v, d, b, new M(0xbeb4a2));
      face(new V(u, 0.124, a), _X.scale(w), Z.scale(b - a), glazing(upperPane));
      for (let j = 0; j <= n; j++) {
        let t = u + (w * j) / n;
        B(t - 0.028, 0.041, a, t + 0.028, 0.178, b, duplicate(black));
        if (j < n && type == 2) {
          B(t + 0.061, 0.052, a + 0.114, t + w / n - 0.061, 0.162, a + 0.154, duplicate(lead));
        }
      }
      for (let z of [a, b - 0.067]) {
        B(u, 0.05, z, v, 0.189, z + 0.067, duplicate(lead));
      }
      if (type == 2) {
        let m = b - (b - a) * 0.327;
        B(u, 0.043, m, v, 0.171, m + 0.073, duplicate(black));
        if (random.sample() < 0.471) {
          B(u, 0.351, m - 0.239 - 0.521 * random.sample(), v, 0.395, b, new M(0xbfb7a8));
        }
        if (random.sample() < 0.713) {
          B(u + 0.216, d - 0.874, b - 0.294, v - 0.393, d - 0.782, b - 0.263, duplicate(light));
        }
      }
      B(u - 0.08, -0.149, a - 0.121, v + 0.08, 0.252, a, duplicate(ash));
      if (type == 1) {
        for (let j = -3; j <= 3; j++) {
          let t = x + 0.146 * j;
          B(t - 0.069, -0.036, b, t + 0.069, 0.033, b + 0.244, duplicate(j % 3 ? brick2 : brick));
        }
      }
    };
    for (let i = 0; i < count; i++) {
      let x = (i - (count - 1) * 0.5) * pitch,
        a = x - r,
        b = x + r;
      let entrance = i == Math.trunc(count / 2);
      let porch = west && entrance;
      let glazed = !west && i == count - 1;
      if (!porch && !glazed) {
        if (!entrance) {
          B(a, -0.106, -0.089, b, 0.526, 0.294, duplicate(ash));
          B(a, -0.037, 0.294, b, 0.456, 2.597, duplicate(brick3));
          let w = 1.724;
          B(x - w * 0.5 - 0.064, -0.136, 0.331, x + w * 0.5 + 0.064, -0.045, 1.961, duplicate(black));
          face(new V(x - w * 0.5, -0.144, 0.409), _X.scale(w), Z.scale(1.47), glazing(upperPane));
          B(x - 0.026, -0.168, 0.408, x + 0.026, -0.139, 1.918, duplicate(lead));
          for (let j = 0; j < 7; j++) {
            let z = 0.422 + j * 0.286;
            for (let s of [-1, 1]) {
              B(x + s * 0.934, -0.071, z, x + s * r, 0.013, z + 0.031, duplicate(brick2));
            }
          }
        }
        for (let row = 0; row < 2; row++) {
          if (!row && entrance) {
            continue;
          }
          let aZ = 2.61 + row * 2.316,
            lo = aZ + 0.278,
            hi = aZ + (row ? 1.634 : 1.912);
          B(a, -0.014, aZ, b, 1.842, lo, duplicate(brick));
          B(a, -0.014, hi, b, 1.842, aZ + 2.316, duplicate(brick));
          let n = entrance ? 3 : 2;
          let w = entrance ? 0.614 : 0.893;
          let right = a;
          for (let j = 0; j < n; j++) {
            let center = x + (j - (n - 1) * 0.5) * (entrance ? 0.855 : 1.401);
            B(right, -0.014, lo, center - w * 0.5, 1.892, hi, duplicate(brick));
            sash(center, w, lo, hi, 1, 1);
            right = center + w * 0.5;
          }
          B(right, -0.014, lo, b, 1.892, hi, duplicate(brick));
        }
        B(a, -0.198, 2.369, b, 0.312, 2.682, duplicate(ash));
      }
      if (!porch && !glazed) {
        B(a, -0.216, 7.148, b, 0.305, 7.416, duplicate(ash));
      }
      if (!porch && !glazed) {
        B(a, -0.234, 7.423, b, 0.319, 7.531, duplicate(milk));
      }
      for (let row = 0; row < 3; row++) {
        let z = 7.525 + row * 3.949;
        let edge = glazed ? 0.589 : 0.417;
        let cut = porch && row == 0;
        if (!cut) {
          B(a, -0.044, z, b, 0.38, z + 0.561, duplicate(brick));
          B(a, -0.044, z + 3.347, b, 0.38, z + 3.949, duplicate(brick2));
          let left = x - r + edge,
            right = x + r - edge;
          if (row == 2) {
            for (let q of [-1, 1]) {
              let t = x + q * (r - edge) * 0.546;
              sash(t, (r - edge) * 0.908, z + 0.561, z + 3.347, 1, 2);
            }
            B(x - (r - edge) * 0.092, -0.049, z + 0.559, x + (r - edge) * 0.092, 0.461, z + 3.349, duplicate(brick));
          } else {
            sash(x, right - left, z + 0.561, z + 3.347, 3, 2);
          }
          B(left, -0.127, z + 3.347, right, 0.24, z + 3.509, duplicate(ash));
        }
        for (let t of [a, b]) {
          if (t == a || i == count - 1) {
            B(t - edge, -0.223, z, t + edge, 1.861, z + 3.952, duplicate(brick));
            B(t - edge - 0.056, -0.279, z, t + edge + 0.056, 0.27, z + 0.194, duplicate(ash));
            B(t - edge - 0.016, -0.268, z + 3.747, t + edge + 0.016, 0.233, z + 3.927, duplicate(brick2));
          }
        }
      }
      for (let s of [-1, 1]) {
        if (i == (s > 0 ? count - 1 : 0)) {
          B(half * s, -0.067, -0.084, (half - 0.479) * s, 0.515, 7.247, duplicate(brick));
        }
      }
      if (glazed) {
        B(a, 1.62, 0.038, b, 1.89, 7.541, new M(0x716851));
        for (let k = 0; k < 4; k++) {
          let t = a + pitch * k * 0.25;
          face(new V(t, -0.138, 0.134), _X.scale(pitch).scale(0.25), Z.scale(7.402), glazing(shopPane));
          B(t, -0.246, 0.102, t + 0.079, 0.312, 7.573, duplicate(lead));
        }
        for (let z of [0.19, 2.363, 4.914, 7.311]) {
          B(a, -0.196, z, b, 0.331, z + 0.103, duplicate(lead));
        }
      }
    }
    for (let z of [19.058, 19.349, 19.526]) {
      B(-half - 0.123, -0.352, z, half + 0.123, 0.423, z + 0.119, duplicate(z > 19.5 ? lead : ash));
    }
    for (let s of [-1, 1]) {
      let x = (half - 0.284) * s;
      pole(x, -0.281, 0.217, 19.521, 0.074, new M(0x534a40));
      for (let z = 0.634; z < 19; z += 2.584) {
        B(x - 0.098, -0.376, z, x + 0.098, -0.026, z + 0.042, duplicate(lead));
      }
    }
  };
  place(new V(313.14, -356.69, 0), new V(-0.00552, -0.9999848, 0), () => {
    elevation(11, 21.755, true);
    let r = 2.812;
    B(-r, -1.598, 2.2, r, 0.362, 2.948, duplicate(milk));
    B(-r, -1.619, 2.942, r, 0.37, 2.999, duplicate(lead));
    for (let s of [-1, 1]) {
      B(s * r, -1.599, -0.048, s * 1.804, 0.395, 2.236, duplicate(milk));
      B(s * r, -0.187, 2.331, s * 1.455, 2.13, 11.474, duplicate(brick));
      face(new V(s * r, -1.515, 2.902), Y.scale(1.94), Z.scale(7.551), glazing(shopPane));
    }
    foyer(1.839, 0.161, 2.238, 3.612);
    for (let j = -2; j < 2; j++) {
      curtain(0.889 * j, 0.889, -0.396, 0.161, 2.228, duplicate(milk), Math.abs(j + 0.5) < 1, j % 2);
    }
    for (let i = -3; i < 3; i++) {
      let t = (r * i) / 3;
      face(new V(t, -1.512, 2.97), _X.scale(r / 3), Z.scale(7.591), glazing(shopPane));
      B(t - 0.017, -1.551, 2.963, t + 0.017, -1.437, 10.564, duplicate(lead));
    }
    for (let j = 0; j < 2; j++) {
      let z = 2.961 + j * 3.736;
      B(-r, -1.463, z, r, 2.429, z + 0.179, new M(0x93887c));
      B(-r, -1.453, z + 3.291, r, 2.493, z + 3.701, new M(0xc5c3b9));
      B(-r, 2.451, z, r, 2.56, z + 3.702, new M(0xab9176, -1.42));
      for (let s of [-1, 1]) {
        B(s * 1.833 - 0.169, -1.087, z + 0.16, s * 1.833 + 0.169, 0.58, z + 3.44, new M(0xbdb7aa));
        B(s * 1.013 - 0.525, -0.797, z + 3.197, s * 1.013 + 0.525, -0.708, z + 3.273, duplicate(light));
        B(s * 0.912 - 0.381, -1.061, z + 0.46, s * 0.912 + 0.381, -0.315, z + 0.678, new M(0x43596d));
        B(s * 0.912 - 0.38, -0.315, z + 0.46, s * 0.912 + 0.381, -0.226, z + 1.124, new M(0x495967));
        for (let t of [-0.996, -0.376]) {
          B(s * 0.912 - 0.262, t, z + 0.18, s * 0.912 + 0.262, t + 0.048, z + 0.467, duplicate(lead));
        }
      }
      pole(0, -0.821, z + 0.21, z + 0.836, 0.039, duplicate(lead));
      pole(0, -0.821, z + 0.829, z + 0.889, 0.372, new M(0xba8a62), 14);
    }
    B(-r, -1.682, 10.502, r, 0.661, 10.668, duplicate(milk));
    B(-r, -0.189, 10.653, r, 0.413, 11.488, duplicate(brick));
    B(-2.899, -6.19, -0.105, 2.899, 0.14, 0.159, new M(0xaaa59b, 0.0214));
    for (let j = 0; j < 10; j++) {
      B(-2.86, -1.872 - j * 0.467, 0.151, 2.86, -1.851 - j * 0.467, 0.161, new M(0x7b756c));
    }
    for(const s of [-1,1]){
      const x=s*1.798;
      quad(new V(x,-1.585,0.15),new V(x*0.96,-0.409,0.15),new V(x*0.96,-0.409,2.212),new V(x,-1.585,2.212),milk);
      B(s*2.589-0.06,-1.641,0.139,s*2.592+0.059,-1.587,2.187,ash);
    }
    // Rotate the two complete lines on the west jamb to read upwards.
    for(const [i,txt] of ['UNIVERSITY','OF TORONTO'].entries()){
      const x=-2.17+i*0.191;
      const first=scene.v.length;
      inscription(txt,0,0,0,1.605,0.132,lead);
      for(let k=first;k<scene.v.length;k++){
        const v=scene.v[k],p=v.p,n=v.n;
        v.p=new V(x-p.z,-1.686+p.y,0.418+p.x);
        v.n=new V(-n.z,n.y,n.x);
      }
    }
    B(2.042,-2.021,0.149,2.173,-1.929,1.389,black);
    B(2.028,-2.036,1.178,2.188,-1.975,1.376,lead);
    B(2.064,-2.04,1.219,2.152,-2.032,1.342,milk);
    for(const u of [-1.235,1.235])pole(u,-1.271,2.194,2.233,0.101,light,12);
    directory(3.891,-1.4);
  });
  block(311.51, -359.59, 313.44, -353.79);
  block(311.6, -361.23, 312.32, -359.97);
  place(new V(328.965, -378.53, 0), new V(0.999984, -0.005644, 0), () => {
    elevation(7, 15.959, false);
    B(-2.365, -0.188, 0.073, 2.35, 1.492, 1.193, duplicate(brick2));
    B(-2.292, 0.119, 1.194, 2.314, 0.29, 5.223, new M(0x24211c));
    for (let s of [-1, 1]) {
      B(1.163 * s, -0.231, 1.179, 2.24 * s, 1.031, 4.877, duplicate(brick));
      B(0.937 * s, -0.536, 1.131, 1.721 * s, 0.265, 2.634, duplicate(ash));
      for (let x of [1.11, 1.504]) {
        B((x - 0.036) * s, -0.594, 1.366, (x + 0.036) * s, -0.513, 2.498, new M(0xaa947a));
        B((x - 0.068) * s, -0.617, 2.265, (x + 0.068) * s, -0.499, 2.528, duplicate(milk));
      }
      B(0.863 * s, -0.691, 2.536, 1.831 * s, 0.131, 2.755, duplicate(ash));
      B(0.017 * s, -0.187, 1.119, 0.885 * s, 0.001, 2.457, new M(0x533d28));
      B(0.116 * s, -0.201, 1.294, 0.776 * s, -0.173, 2.323, new M(0x242727));
      pole(0.219 * s, -0.265, 1.547, 2.113, 0.027, duplicate(brass));
    }
    for (let j = 0; j < 19; j++) {
      let p = (a, r, y) => {
        return new V(r * Math.cos(a), y, 2.743 + r * Math.sin(a));
      };
      let a = ((j + 0.018) * PI) / 19,
        b = ((j + 0.982) * PI) / 19;
      let o = p(0, 0, -0.223);
      quad(o.clone(), p(a, 0.932, -0.223), p(b, 0.932, -0.223), o.clone(), new M(0x32302b));
      for (let band of [
        [0.871, 1.034, -0.391],
        [1.033, 1.298, -0.512],
        [1.298, 1.638, -0.609],
        [1.639, 1.796, -0.696],
      ]) {
        let [r, t, y] = band;
        if (r > 1.2 && r < 1.4 && j % 2) {
          y -= 0.062;
        }
        let l = p(a, r, y),
          h = p(b, r, y),
          u = p(a, t, y),
          v = p(b, t, y);
        quad(l.clone(), u.clone(), v.clone(), h.clone(), duplicate(j == 9 ? milk : ash));
        for (let pair of [
          [l, h],
          [u, v],
          [l, u],
          [h, v],
        ]) {
          let x = pair[0].clone(),
            q = pair[1].clone();
          quad(x.clone(), q.clone(), q.add(Y.scale(0.159 - y)), x.add(Y.scale(0.159 - y)), duplicate(ash));
        }
      }
    }
    B(-1.991, -0.556, 4.584, 1.991, 0.271, 4.739, duplicate(ash));
    B(-1.352, -0.521, 4.722, 1.352, 0.142, 5.217, duplicate(milk));
    B(-1.447, -0.632, 5.162, 1.447, 0.183, 5.29, duplicate(ash));
    B(-1.975, -2.471, -0.1, 2.039, 0.163, 1.197, duplicate(ash));
    for (let j = 0; j < 7; j++) {
      B(-4.574 + j * 0.383, -2.428, 0.011, -1.942, -0.081, 0.246 + j * 0.141, duplicate(ash));
    }
    for (let y of [-2.377, -0.409]) {
      for (let x of [-4.381, -3.272, -2.147, -1.367, 1.869]) {
        let z = Math.min(1.198, 0.213 + 0.396 * (x + 4.551));
        pole(x, y, z - 0.088, z + 1.008, 0.023, duplicate(lead), 9);
      }
      for (let h of [0.694, 0.958]) {
        rod(new V(-4.631, y, 0.219 + h), new V(-2.09, y, 1.191 + h), 0.031, duplicate(lead));
        rod(new V(-2.09, y, 1.191 + h), new V(1.907, y, 1.191 + h), 0.031, duplicate(lead));
      }
    }
    B(-2.476, -2.567, 0.119, 2.269, -2.376, 1.212, duplicate(ash));
    for(let k=0;k<4;k++){
      const t=-2.017+k*0.976;
      face(new V(t,-2.429,1.194),_X.scale(0.958),Z.scale(0.934),glazing(railPane));
    }
    B(-2.461,-2.749,0.127,2.261,-2.568,0.318,duplicate(milk));
    B(-2.575,-2.573,1.181,2.359,-2.296,1.269,duplicate(milk));
    B(-2.446,-3.087,0.383,2.225,-2.543,0.464,duplicate(milk));
    for(const u of [-2.109,-0.707,0.693,1.958])B(u-0.047,-2.97,0.139,u+0.047,-2.531,0.386,lead);
    directory(3.418,-2.313);
    label('UNIVERSITY OF TORONTO', new V(-0.55, -2.582, 0.864), _X.clone(), 2.603, 0.126, 0.021, new M(0x62594c));
    label('STUDENT COMMONS', new V(-0.081, -2.582, 0.591), _X.clone(), 3.652, 0.221, 0.031, new M(0x726450));
    for (let x of [-2.979, 2.988]) {
      rod(new V(x, -0.025, 2.17), new V(x, -0.523, 2.262), 0.043, duplicate(black));
      pole(x, -0.523, 2.219, 2.46, 0.067, duplicate(lead));
      for (let k = -4; k < 4; k++) {
        let a = (k * PI) / 8,
          b = ((k + 1) * PI) / 8;
        rod(
          new V(x, -0.523, 2.57 + 0.189 * Math.sin(a)),
          new V(x, -0.523, 2.57 + 0.189 * Math.sin(b)),
          0.181 * Math.max(0.001, Math.cos(a)),
          new M(0xffedcc, 1.39),
          12,
          0.18 * Math.max(0.001, Math.cos(b)),
        );
      }
    }
    B(-5.115, -4.116, -0.105, 2.633, -0.034, 0.148, new M(0xb5aea0, 0.0214));
  });
  block(331.743,-381.03,333.01,-380.771);
  block(324.318, -381.03, 331.261, -378.41);
}
