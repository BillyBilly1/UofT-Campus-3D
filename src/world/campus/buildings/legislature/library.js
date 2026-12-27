import { shield, oak } from './relief.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { north, landing } from '../../../../simulation/campus/legislature.js';
import { B, pole, rod } from '../../core/geometry.js';
import { emitter, place } from '../design.js';
import { steps, vestibule } from './porch.js';
import { mouldPanel } from './wings.js';
import {
  lead,
  brown,
  trim,
  cut,
  shadow,
  iron,
  warm,
  sides,
  elevation,
  panel,
  bay,
  row,
  shaft,
  cornice,
  gable,
  arch,
  mould,
  balustrade,
} from './stone.js';

function libraryWall(a, b, n) {
  row(a, b, 0, -0.13, 5.86, n, 1.29, 0.98, 4.53, false, brown);
  row(a, b, 0, 5.86, 10.61, n, 1.58, 6.83, 9.61, false, brown, 2);
  row(a, b, 0, 10.61, 17.43, n, 1.62, 11.51, 16.13, false, brown, 2);
  row(a, b, 0, 17.43, 25.03, n, 1.62, 18.91, 24.13, true, brown, 2);
  for (let j = 0; j < n; j++) {
    const x = a + ((b - a) * (j + 0.5)) / n;
    mouldPanel(x, 17.51, 1.93);
    for (const s of sides) B(x + s * 1.044 - 0.097, -0.141, 11.09, x + s * 1.044 + 0.097, 0.02, 23.36, trim);
  }
  for (const z of [5.79, 10.67, 24.89]) cornice(a, b, 0, z);
  const count = Math.ceil((b - a) / 0.349);
  for (let j = 0; j < count; j++) {
    const x = a + ((b - a) * (j + 0.5)) / count;
    B(x - 0.08, -0.269, 24.34, x + 0.08, 0.02, 24.63, cut);
  }
}

function portal() {
  const y = -1.62,
    z = landing(north);
  // Match the local origin of legislativeSteps at v=123.24.
  place(new V(0,119.92-north.edge),new V(1,0),()=>steps(north));
  for (const [x, r, spring] of [
    [0, 2.14, 3.14],
    [-4.79, 0.85, 2.48],
    [4.79, 0.85, 2.48],
  ]) {
    arch(x, y, spring, r, 6.8, 3.21, brown);
    mould(x, y, spring, r, 0.29, 0.313);
    mould(x, y, spring, r + 0.29, x === 0 ? 1.34 : 0.485, 0.162);
    mould(x, y, spring, r + (x === 0 ? 1.62 : 0.77), 0.148, 0.347, false, 17, [cut]);
  }
  for (const s of sides) {
    const u = s * 3.04;
    B(u - 0.9, y, 0.02, u + 0.9, 1.58, 6.8, brown);
    B(s * 6.07 - 0.43, y, 0.02, s * 6.07 + 0.43, 1.58, 6.8, brown);
    B(u - 0.97, y - 0.24, 2.84, u + 0.97, 1.58, 3.14, trim);
    B(s * 4.8 - 0.94, y, 0.06, s * 4.8 + 0.94, 1.57, z + 0.05, trim);
    B(u - 0.146, y - 0.404, 3.27, u + 0.146, y, 4.4, iron);
    pole(u, y - 0.557, 3.31, 4.31, 0.228, warm, 6);
    for (const h of [3.25, 4.31]) pole(u, y - 0.554, h, h + 0.096, 0.29, iron, 6);
    emitter(new V(u, y - 0.855, 3.92), 7.6, 14, 0xffbf81);
    balustrade(s < 0 ? -6.41 : 2.76, s < 0 ? -2.76 : 6.41, y + 0.15, 6.91);
  }
  B(-6.54, y, 6.8, 6.54, 1.66, 6.94, trim);
  vestibule(6.5, 1.59, z, 6.81);
  oak(z,1.59);
  shield(y);
  for(const d of [.314,.75,1.489])mould(0,y+d,3.14,2.024,.153,.23,false,23,[trim]);
  for(const s of sides){
    const x=s*4.878;
    B(x-1.03,y-.059,4.386,x+1.03,y+.106,5.358,shadow);
    for(let k=-5;k<=5;k++)for(const j of sides){
     const p=new V(x+k*.162,y-.106,4.52);
     rod(p,p.add(new V(.214*j,0,.719)),.033,trim,5);
    }
    for(const z of [4.394,5.256])B(x-1.097,y-.166,z,x+1.097,y+.018,z+.127,cut);
    B(s*3.05-.303,y-.464,3.108,s*3.05+.303,y-.167,3.341,trim);
    for(let j=-1;j<=1;j++)pole(s*3.04+j*.123,y-.769,3.331,4.324,.027,iron,5);
    pole(s*3.04,y-.557,4.418,4.71,.277,iron,7,.058);
  }
  B(-2.88, y - 0.15, 6.92, 2.88, 1.41, 7.35, brown);
  for (let i = -2; i <= 2; i++) shaft(i * 1.214, y + 0.13, 7.35, 8.71, 0.234);
  cornice(-3.04, 3.04, y, 8.98);
  B(-3.04, y, 8.87, 3.04, 1.85, 9.19, trim);
}

function northFace() {
  portal();
  const y = 1.59;
  row(-6.47, 6.47, y, 6.81, 10.71, 3, 2.17, 7.48, 9.95, false, brown, 2);
  for (let j = -1; j <= 1; j++) {
    const x = j * 4.31,
      a = x - 2.155,
      b = x + 2.155;
    bay(a, b, y, 10.71, 17.18, 3.11, 11.44, 16.04, false, brown, 3);
    bay(a, b, y, 17.18, 25.64, 3.11, 18.24, 24.74, true, brown, 3);
    mould(x, y, 23.185, 1.841, 0.295, 0.243);
    elevation(x, y, 0, () => mouldPanel(0, 17.14, 3.26));
  }
  for (let j = -1.5; j <= 1.5; j++) {
    for (const s of sides) shaft(j * 4.31 + s * 0.221, y - 0.218, 11.06, 23.27, 0.224);
  }
  cornice(-6.54, 6.54, y, 25.68);
  row(-6.51, 6.51, y, 25.71, 27.55, 8, 1.01, 25.89, 27.28, true, brown);
  gable(0, y, 27.54, 6.51, 29.33, 1.13);
  B(-1.041,1.628,27.539,1.041,3.136,29.865,brown);
  B(-1.116,1.527,29.874,1.116,3.224,30.083,cut);
  for(const s of sides){
    B(3.922*s-2.131,y-.49,10.319,3.922*s+2.131,y+.118,10.517,cut);
    for(let j=-3;j<=3;j++){
      const x=3.922*s+.55*j;
      mould(x,y-.185,10.889,.188,.069,.195,true,10,[trim]);
    }
    B(3.922*s-2.149,y-.514,11.146,3.922*s+2.149,y+.061,11.27,cut);
  }
  for (const s of sides) {
    B(s * 6.51 - 0.254, 0, 6.8, s * 6.51 + 0.254, y + 0.12, 27.83, brown);
    elevation(s * 11.41, 0, 0, () => libraryWall(-5.04, 5.04, 3));
    B(s * 11.4 - 5.09, -0.139, 24.86, s * 11.4 + 5.09, 2.11, 25.51, brown);
  }
}

export function library() {
  elevation(-0.49, 119.92, 2, northFace);
  for (const s of sides) {
    const a = s < 0 ? -16.5 : 3.37,
      b = s < 0 ? -3.37 : 16.06;
    elevation((a + b) / 2, 73.88, 0, () => libraryWall((a - b) / 2, (b - a) / 2, 4));
    const edge = s < 0 ? -16.5 : 16.06,
      wall = s < 0 ? -19.24 : 18.99;
    elevation(edge, s < 0 ? 83.02 : 73.88, s < 0 ? 3 : 1, () => libraryWall(0, 9.14, 3));
    elevation(Math.min(edge, wall), 83.02, 0, () => libraryWall(0, Math.abs(edge - wall), 1));
    const out = s < 0 ? -17 : 16;
    elevation(wall, s < 0 ? 117.91 : 83.02, s < 0 ? 3 : 1, () => {
      libraryWall(0, 34.89, 10);
      B(0, 0, 24.88, 34.89, 0.46, 25.72, brown);
    });
    elevation(Math.max(out, wall), 117.91, 2, () => panel(0, Math.abs(out - wall) + 0.15, 0, -0.13, 25.14, brown));
    elevation(out, s < 0 ? 119.92 : 117.91, s < 0 ? 3 : 1, () => panel(0, 2.01, 0, -0.13, 25.14, brown));
    // Half-round projecting stacks on both sides of the library.
    for (let i = 0; i < 5; i++) {
      const t = ((i - 2) * Math.PI) / 5,
        u = new V(s * Math.cos(t), Math.sin(t));
      place(new V(wall, 95.31).add(u.scale(4.69)), Z.cross(u), () => libraryWall(-1.526, 1.526, 1));
    }
    pole(wall, 95.31, 24.91, 25.29, 5.13, lead, 20);
    B(wall - 0.36, 83.02, 24.84, wall + 0.36, 117.91, 25.52, brown);
  }
  panel(-3.37, 3.37, 73.88, 21.65, 25.18, brown);
  B(-16.51, 73.84, 24.97, 16.12, 118.39, 25.18, lead);
  B(-19.29, 82.99, 24.97, 19.03, 117.97, 25.17, lead);
  B(-16.99, 117.88, 24.99, 16.01, 120, 25.24, shadow);
  B(-3.82, 78.2, 25.17, 3.87, 112.08, 27.22, shadow);
  B(-4.04, 78, 27.22, 4.09, 112.21, 27.41, lead);
  for (let j = 0; j < 24; j++) B(-3.75, 78.39 + j * 1.392, 27.4, 3.77, 79.67 + j * 1.392, 27.55, iron);
}
