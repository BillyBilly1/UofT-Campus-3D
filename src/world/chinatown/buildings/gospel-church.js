// #164 04:03–04:15. 450 Dundas has the painted red doorway. The
// neighbouring 444 vestibule sits behind its own ceramic landing and rail.
// Width of the exposed 444 bay and its internal layout are approximations.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, rod, face, pole } from '../core/geometry.js';
import { brick, section, concrete } from './china-blocks.js';
import { inscription } from './dundas-inscriptions.js';
import { glazing } from './interiors.js';

const cream = new M(0xc6b5a2,0.0214);
const red = brick(0x8b3938);
const painted = new M(0x863631,0.23);
const iron = new M(0x322e30,0.3);
const steel = new M(0xa6a29b,0.52);
const grout = concrete(0x735649);
const ochre = concrete(0xa25e4a);
const lamp = new M(0xebd499,1.74);

function downlight(x,y,z) {
  pole(x,y,z-0.028,z,0.113,iron,14);
  pole(x,y,z-0.034,z-0.021,0.079,lamp,13);
}

function notice(x,y,z,w,h) {
  B(x,y,z,x+w,y+0.015,z+h,new M(0xd7d4cb));
  B(x+w*0.11,y-0.008,z+h*0.8,x+w*0.87,y,z+h*0.886,new M(0x395963));
  for(let j=0;j<6;j++) {
    const low=z+h*(0.13+j*0.093);
    B(x+w*0.11,y-0.005,low,x+w*(j%3===1 ? 0.67 : 0.907),y,low+0.007,new M(0x505551));
  }
}

export function churchDoor() {
  const l=8.9,r=11.58;
  B(l-0.078,-0.024,0.012,l,1.51,3.45,red);
  B(r,-0.024,0.012,r+0.114,1.51,3.45,red);
  B(l,-0.024,3.417,r,2.84,4.308,brick(0x865543));
  B(l,0.016,3.371,r,1.194,3.44,cream);
  for(let i=0;i<3;i++) {
    const h=0.295+0.15*i, y=i*0.27;
    const d=i===2?0.514:0.27;
    B(l,y,0.104,r,y+d,h-0.008,grout);
    for(let j=0;j<10;j++) {
      const a=l+0.268*j;
      B(a+0.002,y+0.003,h-0.012,a+0.265,y+d-0.004,h,j%4?ochre:concrete(0x984d3b));
      B(a+0.002,y-0.005,h-0.141,a+0.265,y+0.018,h-0.01,ochre);
    }
    B(l,y+0.012,h,r,y+0.044,h+0.006,new M(0xb68668));
  }
  // Lead the stair handrail into the return, away from the centre line.
  rod(new V(l+0.114,0.01,1.217),new V(l+0.114,0.552,1.52),0.023,steel,9);
  for (const [y,z,h] of [[0.01,0.283,1.217],[0.552,0.592,1.52]])pole(l+0.114,y,z,h,0.023,steel,9);
  B(l+0.012,2.573,0.588,r-0.012,2.62,3.468,new M(0x393331));
  B(l,1.001,0.554,r,2.616,0.595,grout);
  B(l,1.043,0.588,l+0.104,2.621,3.468,iron);
  B(r-0.121,1.043,0.588,r,2.621,3.468,iron);
  B(l,1.043,2.883,r,1.182,3.468,iron);
  B(l+0.538,1.725,0.609,l+0.598,2.163,1.827,new M(0x816345));
  B(l+0.581,1.879,3.327,r-0.754,2.012,3.375,lamp);
  for(let j=0;j<2;j++){
    const x=l+0.104+j*1.241;
    B(x,0.997,0.612,x+0.531,1.049,2.884,painted);
    B(x+0.738,0.997,0.612,x+1.226,1.049,2.884,painted);
    B(x+0.531,0.997,0.612,x+0.738,1.049,1.211,painted);
    B(x+0.531,0.997,2.605,x+0.738,1.049,2.884,painted);
    for(const off of [0.525,0.726])B(x+off,0.981,1.198,x+off+0.021,1.083,2.624,iron);
    for(const h of [1.192,2.603])B(x+0.525,0.981,h,x+0.747,1.083,h+0.021,iron);
    face(new V(x+0.539,1.027,1.21),X.scale(0.199),Z.scale(1.396),glazing());
    const u=x+(j?0.093:1.143);
    B(u-0.033,0.965,1.417,u+0.034,1,1.819,steel);
    pole(u,0.889,1.461,1.778,0.017,steel,8);
    for(const h of [1.461,1.778])rod(new V(u,0.889,h),new V(u,0.988,h),0.017,steel,8);
  }
  B(l+0.098,1.01,2.946,r-0.097,1.051,3.327,new M(0x494042,0.37919));
  face(new V(l+0.089,0.986,2.935),X.scale(r-l-0.178),Z.scale(0.399),glazing());
  inscription('450',9.961,0.952,3.063,0.542,0.163,cream);
  for (let i=0;i<2;i++)downlight(l+0.73+i*1.28,0.449,3.371);
  const pipe=l-0.258;
  pole(pipe,-0.128,0.14,0.941,0.046,iron,9);
  pole(pipe,-0.128,0.866,1.047,0.087,new M(0x59705c,0.23),9);
  rod(new V(pipe,-0.128,0.839),new V(pipe,0.069,0.839),0.048,steel,9);
  B(l-0.522,-0.068,1.128,l-0.084,-0.04,1.388,new M(0xc1373b));
  B(l-0.473,-0.071,1.244,l-0.152,-0.064,1.273,new M(0xead8c3));
}

function annex(w) {
  // Correct for the angle at the junction. The near wall turns 8.6°,
  // then the deep side walls run north on the measured property lines.
  const slope=0.56/3.71;
  const d=0.97;
  B(0,-0.013,0.083,0.19,3.9,7.51,brick(0x843e30));
  B(w-0.159,-0.018,0.087,w,1.222,7.51,brick(0x804434));
  for (const x of [0.196,w-0.232]) B(x,-0.073,0.119,x+0.064,1.062,3.165,cream);
  B(0,-0.016,3.109,w,2.114,4.153,cream);
  B(0,-0.015,6.626,w,2.063,7.537,brick(0x814331));
  B(0,-0.111,7.443,w,2.016,7.603,iron);
  B(0,1.769,0.121,w-1.769*slope,1.923,7.529,new M(0x5c5146));
  B(0,0.152,4.031,w-0.249,1.971,4.199,cream);
  for(let j=0;j<4;j++){
    const dx=(w-0.338)/4, x=0.166+j*dx;
    B(x,-0.036,4.073,x+0.062,0.162,6.671,iron);
    face(new V(x+0.035,0.042,4.127),X.scale(dx-0.026),Z.scale(2.527),glazing(-7));
    B(x+0.062,0.34,5.783+0.219*Math.sin(j*2.9),x+dx,0.359,6.673,new M(0x786e67));
    B(x+0.051,0.731,4.165,x+dx,1.054,4.754,new M(0x443932));
    for(let k=0;k<6;k++) {
      const x0=x+0.067+k*0.109;
      B(x0,0.78,4.752,x0+0.092,0.956,4.992+0.047*(k%3),new M([0x6e4c4a,0x967b5a,0x776b5e][(j+k)%3]));
    }
  }
  B(0.09,0.009,0.096,w-0.098,d+0.382,0.327,cream);
  for(let j=0;j<14;j++){
    const dx=(w-0.447)/14, x=0.203+j*dx;
    for(let k=0;k<4;k++)B(x,0.09+k*0.23,0.326,x+dx-0.005,0.314+k*0.23,0.34,ochre);
  }
  const dx=(w-0.464)/4;
  for(let j=0;j<4;j++) {
    const a=0.232+dx*j;
    B(a,d-0.059,0.331,a+0.061,d+0.091,3.083,iron);
    if (j===0 || j===3) {
      const x=a+(j===0 ? dx-0.091 : 0.107);
      pole(x,d-0.103,1.18,1.594,0.018,iron,8);
      for (const z of [1.18,1.594]) rod(new V(x,d-0.103,z),new V(x,d+0.011,z),0.017,iron,7);
    } else {
      for(let i=0;i<16;i++) {
        const u=a+0.056+(dx-0.059)*i/16;
        face(new V(u,d+0.183,0.43),new V(dx/16,0.026,0),Z.scale(2.035),new M(i%3?0x958c80:0xb1a693,0.0218));
      }
    }
    face(new V(a+0.026,d,0.362),X.scale(dx-0.028),Z.scale(2.681),glazing());
  }
  B(w-0.292,d-0.059,0.331,w-0.222,d+0.091,3.083,iron);
  for(const z of [0.344,2.432,3.031]) B(0.227,d-0.053,z,w-0.226,d+0.043,z+0.078,iron);
  for (let i=0;i<4;i++) {
    const x=0.311+i*(w-0.622)/3;
    pole(x,0.066,0.321,1.129,0.021,steel,9);
    pole(x,0.066,0.321,0.36,0.056,steel,10);
  }
  rod(new V(0.227,0.066,1.128),new V(w-0.227,0.066,1.128),0.022,steel,10);
  rod(new V(0.227,0.066,1.128),new V(0.227,0.952,1.128),0.022,steel,10);
  for (const x of [0.891,w-0.876])downlight(x,0.38,3.109);
  notice(1.182,d-0.018,1.517,0.355,0.248);
  notice(1.449,d-0.025,0.574,0.319,0.526);
  notice(2.093,d-0.021,1.13,0.297,0.429);
  inscription('444',w*0.5-0.098,d-0.069,2.446,0.196,0.058,cream);
  B(0.073,-0.211,3.062,w-0.037,0.023,4.138,iron);
  B(0.139,-0.227,3.112,w-0.087,-0.204,4.094,new M(0xf2ecdf,1.342));
  inscription('多倫多華人福音堂',0.254,-0.24,3.559,w-0.492,0.396,new M(0xa13348,0.16));
  inscription('CHINESE GOSPEL CHURCH OF TORONTO',0.209,-0.239,3.21,w-0.387,0.209,iron);
  rod(new V(0.083,-0.061,4.584),new V(0.093,-0.209,4.536),0.071,new M(0xcecccc),10);
  rod(new V(0.093,-0.209,4.536),new V(0.092,-0.229,4.524),0.048,iron,10);
}

export function gospelChurch() {
  section(new V(176.79,5.58),new V(180.5,5.02),annex);
  B(176.709,7.219,0.039,180.5,29.59,7.481,brick(0x754438));
  B(176.712,7.194,7.474,180.5,29.64,7.577,new M(0x514f4a));
  // Horizontal collision stays aligned to the active door opening. The
  // remaining thresholds and sealed glass are separate from the rail.
  block(164.23,5.51,173.13,29.54);
  block(173.13,6.57,175.81,29.54);
  block(175.81,5.563,176.79,29.59);
  block(176.79,6.493,180.5,29.59);
  for(let i=0;i<10;i++){
    const x=176.79+0.371*i, y=5.58-0.056*(i+1);
    block(x,y+0.905,x+0.371,6.547);
    if(i>0&&i<9)block(x,y+0.048,x+0.371,y+0.139);
  }
  block(176.79,5.51,177.05,6.562);
  block(180.218,4.982,180.51,6.127);
  // The next block shares the measured flights of 75–81 Huron.
}
