// The survey steps the Willcocks strip by 62 cm at X 288.98.
// VID_20260517_113823_008 115–127s shows precast trim, deep shadow and a low timber rail.
// The furniture further inside the rooms cannot be resolved from the street.
import {
  B,
  lit,
  oak,
  stone,
  paint,
  ink,
  zinc,
  iron,
  pewter,
  M,
  panel,
  rod,
  v,
} from '../spadina-link/detail.js';
const lining = new M(0xa79c87, 0.0214),
  brick = new M(0x8e5341, 0.0215),
  shadow = new M(0x5b483c, 0.0218);
export function wetmoreLounge(f, trim) {
  B(282.288, 22.16, 0.15, 294.137, 25.976, 0.42, trim);
  B(282.288, 22.13, 2.987, 294.137, 26.024, 3.098, trim);
  B(282.303, 22.118, 2.945, 294.132, 22.184, 3.063, stone);
  B(282.299, 25.96, 0.416, 294.131, 26.008, 3.03, lining);
  B(293.896, 22.179, 0.14, 294.149, 26.017, 3.199, trim);
  for (let j = 0; j < 4; j++) {
    const x = 282.297 + j * 2.938,
      d = j < 2 ? 0.59 : 0.051,
      l = x + 0.215,
      r = x + 2.648;
    f.col(x, -0.136, 0.181, 3.327, 0.231, 0.746, trim, 2);
    B(x + 0.092, 22.28, 0.42, l, 26.01, 3.005, lining);
    B(r, 22.28, 0.42, x + 2.94, 26.01, 3.02, brick);
    B(l, 22.211, 0.412, r, 22.786 + d, 0.647, trim);
    B(l - 0.07, 22.168, 0.588, r + 0.07, 22.362 + d, 0.651, stone);
    f.glass(l, r, d, 0.648, 2.977, 2, 0.058, 0x3a3534);
    f.part(l, r, d - 0.085, d + 0.083, 2.283, 2.373, iron);
    f.part(l, r, d - 0.068, d + 0.066, 0.665, 0.798, shadow);
    for (let x0 of [l, r - 0.06]) f.part(x0, x0 + 0.06, d - 0.075, d + 0.03, 0.662, 2.978, ink);
    f.part(l + 0.328, r - 0.294, 1.267, 1.428, 2.861, 2.919, lit.white);
    // Recess the rail into each of the four separate wells. Retain the
    // filmed Willcocks glass and precast returns, including the 62 cm step.
    const curtain = [1.584, 0.29, 0.872, 1.93][j];
    const rail=22.329+d+.192;
    B(l+.098,rail,.864,r-.079,rail+.096,.944,oak);
    for(const p of [l+.143,r-.131])B(p-.034,rail+.02,.648,p+.034,rail+.106,.866,iron);
    if(j===1||j===2){
      const u=j===1?r-.354:l+.952;
      B(u,23.67,.425,u+.074,25.939,2.649,j===1?oak:pewter);
      for(const h of [.756,1.316,1.871]){
        const a=j===1?u-.429:u+.077;
        B(a,23.722,h,a+.429,24.13,h+.052,shadow);
        for(let i=0;i<(j===1?4:2);i++){
          const x=a+.026+.087*i;
          B(x,23.756,h+.052,x+.078,23.963,h+.269+.079*(i%2),[paint.blue,paint.ivory,paint.maroon,iron][i]);
        }
      }
    }else{
      const q=j===0?r-.354:l+.38;
      B(q-.193,24.099,.421,q+.189,24.534,1.083,oak);
      rod(v(q,24.313,1.083),v(q,24.313,1.692),.031,iron,6);
      rod(v(q,24.313,1.565),v(q,24.313,1.872),.178,paint.cream,9,.126);
    }
    for (let i = 0; i < Math.ceil(curtain / 0.076); i++) {
      const u = j % 2 ? r - 0.078 * (i + 1) : l + 0.078 * i;
      f.part(u, u + 0.078, d + (i % 2 ? 0.425 : 0.454), d + 0.494, 0.694, 2.829, i % 2 ? lining : paint.ivory);
    }
    f.part(l, r, d + 0.308, d + 0.517, 2.827, 2.893, iron);
    if (j === 1 || j === 2) {
      const u = j === 1 ? l + 0.194 : l + 1.054;
      B(u, 23.963, 1.117, u + 1.206, 24.679, 1.184, oak);
      for (let p of [u + 0.08, u + 1.086]) B(p, 24.061, 0.419, p + 0.049, 24.601, 1.118, iron);
      B(u + 0.567, 24.385, 1.167, u + 0.607, 24.45, 1.468, zinc);
      B(u + 0.302, 24.36, 1.298, u + 0.87, 24.464, 1.674, ink);
      panel(u + 0.321, u + 0.853, 24.351, 1.314, 1.653, j === 1 ? paint.blue : paint.gray);
      B(u + 0.387, 24.121, 1.177, u + 0.783, 24.294, 1.209, pewter);
      B(l + 0.304, 25.886, 1.068, r - 0.311, 25.955, 2.345, shadow);
      for (let i = 0; i < 3; i++)
        panel(
          l + 0.431 + i * 0.519,
          l + 0.851 + i * 0.519,
          25.879,
          1.457 + i * 0.09,
          2.031 + i * 0.09,
          i === 1 ? paint.cream : paint.white,
        );
    } else {
      const u = j === 0 ? r - 1.628 : l + 0.102;
      B(u, 24.216, 0.436, u + 1.519, 25.116, 0.786, shadow);
      B(u, 24.146, 0.741, u + 1.519, 25.106, 0.912, paint.maroon);
      B(u, 24.995, 0.885, u + 1.519, 25.193, 1.35, paint.maroon);
      B(u + 0.234, 23.738, 0.936, u + 1.275, 24.072, 0.98, oak);
      for (let p of [u + 0.324, u + 1.191]) rod(v(p, 23.928, 0.421), v(p, 23.928, 0.944), 0.033, zinc, 6);
    }
  }
}
