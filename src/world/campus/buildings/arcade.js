import { group, M, block } from '../../../engine/geometry/context.js';
import { B, pole, quad, rod } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { walk13 } from '../../../simulation/campus/koffler-apron.js';
import { mask, outside } from '../streets/axis/joins.js';
import { wall, sign } from './west/details.js';
import { label, Dice } from './design.js';
import { Y } from '../../../simulation/campus/coordinates.js';

// At Bancroft both massing records cross the street above pedestrian level.
// The bridge and soffit belong to the building, the paving runs through it.
export function passage() {
  group('Bancroft / covered passage at Huron, public brick way');
  let ash = new M(0xc5ad87, 0.0216),
    white = new M(0xd9ceba, 0.0214),
    steel = new M(0x878681, 0.46),
    frame = new M(0x484d48, 0.29);
  let w = 3.391,
    z = 4.346;
  for (let s of [-1, 1]) {
    let y = -99.151 + w * s;
    // There are two open shoulders beside the brick carriageway. The
    // colonnade widens at each end, revealing the lateral bike parking.
    const bands=[[291.694,292.691],[297.781,298.869],[304.073,305.09],[307.526,308.781]];
    for(const [a,b] of bands){
      B(a,y-s*0.106,-0.094,b,y+s*0.956,z,ash);
      B(a-0.03,y-s*0.129,0.024,b+0.031,y+s*0.989,0.752,new M(0x897d6d,0.0214));
      block(a,y-s*0.127,b,y+s*0.985);
      for(let j=0;j<10;j++)
        B(a,y-s*0.11,0.798+j*0.344,b,y-s*0.105,0.813+j*0.344,new M(0x89786a,0.0212));
    }
    B(291.683,y-s*0.101,3.546,309.303,y+s*1.318,z,ash);
    B(291.714,y-s*0.123,3.501,309.316,y+s*0.954,3.701,white);
    const k=s>0?3.91:3.52;
    B(293.031,y+k*s,-0.133,307.918,y+(k+0.247)*s,z,ash);
    block(293.018,y+k*s,308.032,y+(k+0.216)*s);
    B(291.62,y+s*0.098,0,308.541,y+k*s,0.139,new M(0x978375,0.0214));
    for(const x of [293.71,298.326,304.56]){
      B(x-0.127,y-s*0.16,3.812,x+0.118,y,4.042,frame);
      B(x-0.087,y-s*0.176,3.853,x+0.091,y-s*0.145,3.977,new M(0xffe6c9,1.34));
    }
    for(let j=0;j<4;j++){
      const x=293.54+j*1.153;
      const v=y+s*1.015;
      pole(x,v+0.423*s,0.135,1.133,0.034,steel,8);
      const pt=a=>new V(x,v+(0.423+0.375*Math.cos(a))*s,0.674+0.375*Math.sin(a));
      for(let l=0;l<16;l++)rod(pt(l*Math.PI/8),pt((l+1)*Math.PI/8),0.023,steel,6);
      block(x-0.03,v,x+0.03,v+0.844*s);
    }
    let b = s > 0 ? -89.795 : -106.845;
    B(291.707, y, -0.098, 293.124, b, z, duplicate(ash));
    B(291.621, y, 0.036, 292.02, y + 0.582 * s, z, duplicate(white));
    let e = s > 0 ? -91.815 : -103.479;
    B(307.891, y, -0.026, 309.292, e, z, duplicate(ash));
    B(309.127, y, 0.123, 309.443, y + 0.364 * s, z, duplicate(ash));
  }
  // Small two-colour pedestrian priority plates on the inside piers.
  // #166 (269 s) and #186 (815 s) look along opposite shoulders.
  const red=new M(0xad322c,0.0219),ivory=new M(0xe8e5da,0.0219);
  for(const y of [-102.939,-95.356]){
    for(const [x,d] of [[298.869,1],[304.073,-1]]){
      const f=wall(x,y+d*0.451,x,y-d*0.451);
      f.ledge(0.062,0.84,1.623,2.272,0.002,0.029,ivory);
      const P=(a,b,z)=>f.at(a,b,z);
      for(const [r,h,m] of [[0.189,0.035,red],[0.117,0.039,ivory]]){
        quad(P(0.624-r,2.074+r*0.773,h),P(0.624+r,2.074+r*0.773,h),
          P(0.624,2.074-r,h),P(0.624,2.074-r,h),m);
      }
      // Walking symbol on the right of the triangle.
      for(const [a,b,u,v] of [[0.242,2.144,0.263,2.011],[0.235,2.12,0.136,2.027],
          [0.237,2.121,0.357,2.027],[0.269,2.022,0.167,1.91],[0.256,2.032,0.337,1.901]])
        rod(P(a,b,0.047),P(u,v,0.047),0.021,frame,5);
      rod(P(0.242,2.19,0.036),P(0.242,2.19,0.059),0.035,frame,8);
      sign(f,'TO PEDESTRIANS',0.451,1.754,0.693,0.083,0.036,frame);
    }
  }
  B(291.676, -106.86, z - 0.026, 309.345, -91.769, z + 0.314, duplicate(white));
  for(const x of [293.519,300.199,306.642]){
    B(x-0.168,-99.291,z-0.057,x+0.168,-99.026,z,frame);
    B(x-0.119,-99.264,z-0.071,x+0.119,-99.049,z-0.046,new M(0xffe2bc,1.51));
  }
  for (let x of [290.99, 310.12]) {
    for (let t of [-2.735, 2.735]) {
      let y = -99.18 + t;
      pole(x, y, 0.017, 0.988, 0.106, new M(0xe9ae34,0.26), 10);
      pole(x, y, 0.763, 0.842, 0.089, new M(0xe7bc54, 0.28), 10);
      block(x - 0.083, y - 0.083, x + 0.083, y + 0.083);
    }
  }
  const {slope,end,south,north}=walk13;
  const ramp=mask([new V(slope,south),new V(end,south),new V(end,north),new V(slope,north)]);
  let dye = new Dice(871912);
  let L = 111.648,
    H = 3.204,
    unit = 0.10516;
  let vertex = (a, b) => {
    return new V(slope + a, -99.637 + b + .00505 * a, walk13.toe);
  };
  for (let i = -23; i < 786; i++) {
    for (let j = i - 49; j < i + 49; j++) {
      let k = (i - j + 512) % 4;
      if (k != 0 && k != 3) {
        continue;
      }
      let x = (i + j) * unit * 0.70710678,
        y = (i - j) * unit * 0.70710678;
      if (x < -0.331 || x > L || Math.abs(y) > H + 0.331) {
        continue;
      }
      let u = (unit * (k == 0 ? 2 : 1) - 0.0052) * 0.70710678,
        v = (unit * (k == 0 ? 1 : 2) - 0.0052) * 0.70710678;
      let p = (x, y) => {
        return vertex(clamp(x, 0.0, L), clamp(y, -H, H));
      };
      let a = p(x, y),
        b = p(x + v, y - v),
        c = p(x + v + u, y - v + u),
        d = p(x + u, y + u);
      if (c.x - a.x < 0.004 || d.y - b.y < 0.004) {
        continue;
      }
      let col = dye.tint(dye.pick([0x9a8372, 0x957d6c, 0x927e71, 0x9f8c79, 0x977e6b]), 0.069);
      // Clip after tint selection so every subsequent brick keeps its
      // original finish. The road bed continues under the ramp.
      if(a.x<end&&d.y>south&&b.y<north){
        const mat=new M(col,.0214);
        if(b.sub(a).cross(c.sub(a)).z>=.000003)outside([a,b,c,c],mat,[ramp]);
        if(c.sub(a).cross(d.sub(a)).z>=.000003)outside([a,c,d,d],mat,[ramp]);
        continue;
      }
      if (b.sub(a).cross(c.sub(a)).z < 0.000003) {
        quad(a.clone(), c.clone(), d.clone(), d.clone(), new M(col, 0.0214));
      } else {
        if (c.sub(a).cross(d.sub(a)).z < 0.000003) {
          quad(a.clone(), b.clone(), c.clone(), c.clone(), new M(col, 0.0214));
        } else {
          quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(col, 0.0214));
        }
      }
    }
  }
}
