import { approach } from './library-apron.js';
import { stacks,readingRoom } from './library-walls.js';
import { plantDeck } from './library-plant.js';
import { shield, oak, northCarvings } from './relief.js';
import { V } from '../../../../engine/geometry/math.js';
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
  row,rough,
  shaft,
  cornice,
  gable,
  arch,
  mould,
  balustrade,
} from './stone.js';

function portal() {
  const y = -1.62,
    z = landing(north);
  // Match the local origin of legislativeSteps with the curved side ramps.
  place(new V(0,119.92-north.edge),new V(1,0),()=>steps(north,false));
  approach();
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
  northCarvings(y);
  for(const d of [.314,.75,1.489])mould(0,y+d,3.14,2.024,.153,.23,false,23,[trim]);
  for(const s of sides){
    const a=s*4.793;
    for(const u of sides){
      const k=a+u*.729;
      B(k-.063,y+.133,1.092,k+.064,y+.264,2.514,iron);
    }
    B(a-.774,y+.152,2.19,a+.774,y+.298,2.272,iron);
    B(a-.045,y+.155,1.092,a+.042,y+.264,2.238,iron);
    const l=s<0?-6.467:0,r=s<0?0:6.467;
    rough(l,r,y,4.362,6.813,(a,b,h)=>{
      const d=Math.min(Math.abs(a),Math.abs(b));
      return d*d+(h-3.139)**2>14.473;
    });
    B(s*3.05-.303,y-.464,3.108,s*3.05+.303,y-.167,3.341,trim);
    for(let j=-1;j<=1;j++)pole(s*3.04+j*.123,y-.769,3.331,4.324,.027,iron,5);
    pole(s*3.04,y-.557,4.62,4.676,.061,iron,7);
  }
  B(-2.88, y - 0.15, 6.92, 2.88, 1.41, 7.35, brown);
  for (let i = -2; i <= 2; i++) shaft(i * 1.214, y + 0.13, 7.35, 8.71, 0.234);
  cornice(-3.04, 3.04, y, 8.98);
  B(-3.04, y, 8.87, 3.04, 1.85, 9.19, trim);
}

function northFace() {
  portal();
  const y = 1.59;
  row(-6.47,6.47,y,6.81,9.257,3,1.396,6.93,8.57,false,brown);
  for(let j=-1;j<=1;j++){
    const x=j*4.31,a=x-2.155,b=x+2.155;
    bay(a,b,y,9.257,13.912,3.048,9.498,12.976,false,brown,3);
    bay(a,b,y,13.912,19.912,3.048,14.522,17.87,false,brown,3);
    mould(x,y,17.888,1.606,.224,.236,false,18,[brown,trim]);
    mould(x,y,17.888,1.837,.177,.331,false,18,[cut,trim]);
    for(let i=-3;i<=3;i++){
      const t=1.528*Math.sin(i*Math.PI/7),h=Math.sqrt(1.552**2-t*t);
      B(x+t-.022,y-.071,17.935,x+t+.022,y-.024,17.962+h,shadow);
    }
    elevation(x,y,0,()=>mouldPanel(0,13.735,3.213));
    for(const h of [9.353,13.018,14.284,17.818])B(a+.469,y-.278,h,b-.47,y+.082,h+.132,trim);
  }
  for(let j=-1.5;j<=1.5;j++){
    for(const s of sides)shaft(j*4.31+s*.22,y-.218,9.13,17.967,.23);
  }
  cornice(-6.54,6.54,y,19.969);
  B(-6.511,y,19.961,6.51,y+1.137,20.864,brown);
  gable(0,y,20.712,6.51,22.623,1.136);
  for(let i=-4;i<=4;i++){
    const h=21.624-.311*Math.abs(i),x=i*1.154;
    B(x-.387,y-.091,20.016,x+.389,y-.037,h,shadow);
    mould(x,y-.077,h,.39,.103,.132,false,12,[trim]);
    for(const s of sides)B(x+s*.45-.052,y-.195,20.073,x+s*.45+.052,y-.041,h,trim);
  }
  for(const [x,t] of [[-5.963,21.476],[5.963,21.476],[0,22.933]]){
    B(x-.561,y-.138,t-1.101,x+.561,y+1.246,t,brown);
    B(x-.667,y-.212,t-.122,x+.669,y+1.323,t+.116,cut);
    B(x-.696,y-.236,t+.107,x+.703,y+1.347,t+.17,lead);
  }
  for(const s of sides){
    B(3.922*s-2.131,y-.49,8.799,3.922*s+2.131,y+.118,8.977,cut);
    for(let j=-3;j<=3;j++){
      const x=3.922*s+.55*j;
      mould(x,y-.185,9.064,.165,.063,.195,true,10,[trim]);
    }
    B(3.922*s-2.149,y-.514,9.171,3.922*s+2.149,y+.061,9.263,cut);
    const u=6.511*s;
    B(u-.284,-.083,0,u+.284,y+.112,20.683,brown);
    rough(u-.283,u+.284,-.085,2.225,19.511);
    elevation(s*11.488,0,0,()=>readingRoom(-5.028,5.028,3,false,true));
    B(s*11.491-5.063,-.051,19.813,s*11.491+5.068,1.057,20.856,brown);
    for(const j of sides){
      const x=11.509*s+4.766*j;
      B(x-.298,-.166,19.546,x+.31,.883,21.171,brown);
      B(x-.361,-.265,21.049,x+.386,.982,21.374,trim);
      B(x-.383,-.279,21.36,x+.409,1.012,21.443,lead);
    }
  }
}

export function library(){
  elevation(-.49,119.92,2,northFace);
  stacks();
  plantDeck();
}
