// Fittings visible through the arcades, in metres behind the retail glazing.
// Cabinets and equipment are reconstructions of the trade, not floor surveys.
import { honedMarble, exposedAggregate } from '../../../../../engine/materials/masonry.js';
import {
  B, M, v, X, Y, Z, rod, face, panel, glazing, grille, emitter, lamp,
  ash, brass, cream, charcoal, lead, iron, zinc, oak, bronze, pair,
} from '../../axis-north/fabric.js';
import { label, enamel, ivory, saffron } from '../../yonge-mid/finishes.js';

const stone = new M(0xb4a296,exposedAggregate), polished = new M(0x837068,honedMarble);
const ink = new M(0x212326,0.34), panelOak = new M(0xb8804d,0.0218);
const cyan = new M(0x009fcd,0.29), paper = new M(0xf6f1dc,0.22);
const afterglow = new M(0xf9ce93,1.274), leaf = new M(0x34553d,0.0212);

// Concrete and granite have separate setting joints. The lateral runoff
// grate and curb-side band stay flush with the existing 0.18 m public walk.
export function forecourt(w,depth,recess,step,dark=false) {
  const a=-depth,y=recess, z=0.201;
  B(0,a,0.171,w,y,z,dark?polished:stone);
  const border=dark?0.276:0.244, gap=0.016;
  const along=(u,t,d,h,col)=>face(v(u,t,h),X.scale(d),Y.scale(gap),col);
  const across=(u,t,d,h,col)=>face(v(u,t,h),X.scale(gap),Y.scale(d),col);
  for(const q of [a+0.11,a+border+0.11])along(0,q,w,0.206,lead);
  for(let t=a+border+0.11+step;t<y-0.064;t+=step)along(0,t,w,0.204,ash);
  const n=Math.round(w/step);
  for(let i=0;i<n;i++)across(i*w/n,a,y-a,0.205,ash);
  face(v(0,a+0.114,0.203),X.scale(w),Y.scale(border-0.015),dark?ash:polished);
  if(depth>3.2) {
    const u=0.362*w;
    face(v(u,a+0.426,0.206),X.scale(1.196),Y.scale(0.367),iron);
    for(let i=0;i<22;i++)across(u+0.042+i*0.052,a+0.438,0.351,0.209,zinc);
  }
}
export function mat(x,y,w=1.97) {
  B(x-0.5*w,y-0.84,0.19,x+0.5*w,y-0.05,0.224,lead);
  for(let j=0;j<8;j++)face(v(x-w/2+0.083,y-0.77+j*0.09,0.226),X.scale(w-0.166),Y.scale(0.053),charcoal);
  B(x-w/2,y-0.051,0.193,x+w/2,y+0.065,0.236,zinc);
}
export function pendant(x,y,t,h,body=ink) {
  rod(v(x,y,t),v(x,y,h),0.014,ink,5);
  rod(v(x,y,t-0.291),v(x,y,t+0.028),0.218,body,10,0.062);
  rod(v(x,y,t-0.296),v(x,y,t-0.273),0.194,lamp,10);
  rod(v(x,y,t-0.35),v(x,y,t-0.273),0.084,afterglow,8);
}
export function cashier(x,y,z) {
  B(x-0.211,y,z,x+0.228,y+0.217,z+0.056,iron);
  B(x-0.041,y+0.073,z+0.046,x+0.041,y+0.174,z+0.397,zinc);
  B(x-0.248,y+0.042,z+0.164,x+0.248,y+0.179,z+0.48,ink);
  panel(x-0.207,x+0.204,y+0.032,z+0.209,z+0.437,cyan);
  B(x+0.34,y-0.113,z,x+0.481,y+0.078,z+0.087,ink);
}
export function stool(x,y,height,finish,back=false) {
  rod(v(x,y,0.216),v(x,y,0.254),0.207,iron,8);
  rod(v(x,y,0.253),v(x,y,height),0.039,zinc,7);
  if(height>0.87) {
    B(x-0.192,y-0.046,0.48,x+0.192,y+0.026,0.513,zinc);
    B(x-0.157,y-0.031,0.487,x-0.129,y+0.172,0.511,zinc);
    B(x+0.14,y-0.031,0.487,x+0.171,y+0.172,0.511,zinc);
  }
  B(x-0.194,y-0.192,height,x+0.194,y+0.192,height+0.081,finish);
  if(back) {
    for(const u of [x-0.167,x+0.167])B(u-0.018,y-0.201,height,u+0.018,y-0.167,height+0.424,iron);
    B(x-0.191,y-0.219,height+0.24,x+0.191,y-0.182,height+0.491,finish);
  }
}
function counterRail(a,b,y,n,finish) {
  B(a,y,1.141,b,y+0.389,1.226,panelOak);
  for(const x of [a+0.166,b-0.166]) {
    B(x-0.039,y+0.048,0.192,x+0.039,y+0.377,1.147,iron);
    B(x-0.087,y+0.031,0.206,x+0.087,y+0.406,0.246,zinc);
  }
  for(let i=0;i<n;i++)stool(a+(i+0.5)*(b-a)/n,y+0.687,0.879,finish,true);
}
export function lightMenu(a,b,y,z,header,paint) {
  const w=b-a;
  B(a,y,z,b,y+0.089,z+0.998,ink);
  panel(a+0.048,b-0.048,y-0.011,z+0.052,z+0.947,paper);
  panel(a+0.048,b-0.048,y-0.019,z+0.716,z+0.948,paint);
  label(header,(a+b)*0.5,y-0.023,z+0.752,w-0.177,0.154,ivory);
  for(let i=0;i<3;i++) {
    const h=z+0.147+i*0.193;
    panel(a+w*0.243,b-w*0.33,y-0.026,h,h+0.044,ink);
    panel(a+w*0.243,b-w*0.449,y-0.019,h-0.073,h-0.047,lead);
    panel(b-w*0.241,b-w*0.091,y-0.023,h,h+0.058,paint);
    rod(v(a+w*0.142,y-0.013,h),v(a+w*0.142,y-0.036,h),0.064,[oak,leaf,paint][i],7);
  }
}
function houseBanner(x,y,tint) {
  B(x-0.404,y,0.377,x+0.407,y+0.04,1.452,ink);
  panel(x-0.37,x+0.371,y-0.018,0.461,1.413,tint);
  rod(v(x,y-0.029,1.029),v(x,y-0.054,1.029),0.289,paper,14);
  rod(v(x,y-0.054,1.029),v(x,y-0.072,1.029),0.248,oak,12);
  for(const [u,t,m] of [[-0.121,0.085,leaf],[0.107,0.074,enamel.amber],[0.041,-0.109,cream]])
    rod(v(x+u,y-0.077,1.029+t),v(x+u,y-0.097,1.029+t),0.095,m,8);
  panel(x-0.333,x+0.336,y-0.037,0.512,0.563,cream);
}
export function subway(a,b,y) {
  const x=(a+b)*0.5;
  counterRail(a+0.213,b-0.218,y-0.061,4,enamel.green);
  B(a+0.071,y+1.746,0.19,b+1.656,y+2.541,1.017,enamel.pine);
  B(a+0.025,y+1.704,1.009,b+1.708,y+2.561,1.102,silverRail);
  panel(a+0.117,b-0.233,y+1.696,1.125,1.634,glazing());
  for(let i=0;i<=3;i++) {
    const t=a+0.119+i*(b-a-0.352)/3;
    B(t-0.019,y+1.677,1.068,t+0.019,y+1.74,1.655,iron);
  }
  B(a+0.018,y+1.697,1.61,b-0.219,y+1.748,1.661,zinc);
  for(let i=0;i<8;i++){
    const u=a+0.327+i*(b-a-0.451)/8;
    B(u,y+1.82,1.112,u+0.271,y+2.186,1.197,[leaf,oak,enamel.amber,enamel.red][i%4]);
  }
  cashier(b+0.63,y+1.853,1.103);
  for(let i=0;i<3;i++) {
    const t=a+0.149+i*(b-a+0.623)/3;
    lightMenu(t,t+(b-a+0.498)/3,y+2.9,1.911,['SUBS','WRAPS','DRINKS'][i],enamel.green);
    pendant(a+(i+0.5)*(b-a)/3,y+0.407,2.827,3.488,i===1?enamel.green:enamel.amber);
  }
  emitter(v(x,y+1.091,2.494),3.619,1.107,0xffe0ad);
}
const silverRail=new M(0xb6b8b6,0.36);
export function sunny(a,b,y) {
  const x=(a+b)/2;
  B(a+0.243,y+1.491,0.171,b-0.179,y+2.32,1.114,cream);
  for(let j=0;j<4;j++)panel(a+0.332+j*0.65,a+0.869+j*0.65,y+1.479,0.288,1.022,panelOak);
  B(a+0.144,y+1.465,1.08,b-0.108,y+2.377,1.171,panelOak);
  cashier(a+0.741,y+1.493,1.171);
  B(b-0.865,y+1.573,1.156,b-0.276,y+2.071,1.711,zinc);
  lightMenu(a+0.297,x-0.039,y+2.925,1.864,'EGG ROLLS',enamel.orange);
  lightMenu(x+0.011,b-0.267,y+2.925,1.864,'TEA',enamel.amber);
  B(a+0.16,y+0.096,0.243,a+1.596,y+0.862,0.347,oak);
  B(a+0.205,y+0.122,0.937,a+1.611,y+0.928,1.026,panelOak);
  for(const t of [a+0.344,a+1.464])B(t-0.048,y+0.23,0.329,t+0.063,y+0.776,0.961,lead);
  stool(a+0.556,y+1.076,0.658,enamel.orange,true);
  stool(a+1.344,y+1.077,0.658,enamel.orange,true);
  houseBanner(b-0.541,y-0.248,enamel.amber);
  for(const u of [a+0.603,b-0.703])pendant(u,y+0.643,2.728,3.413,enamel.cream);
  emitter(v(x,y+0.77,2.411),3.711,1.031,0xffd291);
}
export function chickenRice(a,b,y) {
  const x=(a+b)/2;
  B(a+0.198,y+1.622,0.207,b+0.914,y+2.34,1.042,oak);
  B(a+0.135,y+1.577,1.031,b+0.984,y+2.412,1.121,cream);
  cashier(b-0.275,y+1.614,1.123);
  for(let j=0;j<3;j++) {
    const u=a+0.168+j*1.242;
    lightMenu(u,u+1.201,y+2.899,1.977,['CHICKEN','RICE','DRINKS'][j],enamel.orange);
  }
  B(a+0.187,y+1.583,1.152,x+0.202,y+2.264,1.224,zinc);
  for(const t of [a+0.22,x+0.146])B(t-0.022,y+1.611,1.189,t+0.022,y+1.673,1.989,silverRail);
  panel(a+0.231,x+0.149,y+1.642,1.245,1.937,glazing());
  B(a+0.195,y+1.608,1.933,x+0.175,y+2.156,1.991,ink);
  counterRail(a+0.142,b-0.151,y+0.072,3,oak);
  for(const u of [a+0.64,b-0.683])pendant(u,y+0.377,2.774,3.721,enamel.orange);
  houseBanner(b+1.969,y-0.276,new M(0x7ea03d,0.308));
  for(const [u,t]of [[-0.126,0.061],[0.017,0.124],[0.153,0.055]]) {
    const p=v(b+1.969+u,y-0.376,1.039+t);
    rod(p,p.add(Y.scale(-0.016)),0.06,paper,9);
    rod(p.add(Y.scale(-0.017)),p.add(Y.scale(-0.023)),0.039,enamel.wine,7);
  }
  emitter(v(x,y+1.169,2.444),3.68,1.103,0xffdaa2);
}
export function digital(a,b,y) {
  // A roll-fed plotter, bypass feeder, four toner trays and a bound sample
  // rack are visible in separate panes. L3's mark is orange over cyan.
  const w=b-a, x=a+w*0.407;
  for (const t of [x-0.885,x+0.885]) {
    B(t-0.056,y+0.281,0.216,t+0.056,y+0.411,1.114,lead);
    B(t-0.086,y-0.038,0.191,t+0.083,y+0.705,0.289,iron);
  }
  B(x-1.143,y+0.049,0.927,x+1.144,y+0.702,1.397,paper);
  B(x-1.156,y+0.022,1.313,x+1.142,y+0.651,1.442,zinc);
  panel(x-1.011,x+1.019,y+0.021,1.041,1.247,ink);
  rod(v(x-1.007,y+0.016,1.137),v(x+1.012,y+0.016,1.137),0.053,lead,7);
  const colors=[cyan,enamel.pink,enamel.gold,ink];
  for(let j=0;j<4;j++) {
    const l=x-0.756+0.379*j;
    face(v(l,y+0.028,0.471),X.scale(0.378),v(0,-0.117,0.643),colors[j]);
    panel(l,l+0.378,y+0.028,0.446,0.489,paper);
  }
  const t=b-0.714;
  B(t-0.457,y+0.771,0.217,t+0.395,y+1.509,1.421,paper);
  for(let i=0;i<4;i++) {
    const h=0.287+i*0.197;
    B(t-0.427,y+0.731,h,t+0.364,y+0.778,h+0.146,paper);
    B(t-0.212,y+0.689,h+0.064,t+0.173,y+0.753,h+0.126,zinc);
  }
  B(t-0.461,y+0.711,1.204,t+0.396,y+1.498,1.303,ink);
  B(t-0.353,y+0.788,1.39,t+0.347,y+1.358,1.511,zinc);
  B(t-0.344,y+0.753,1.468,t+0.317,y+1.38,1.624,paper);
  for(let j=0;j<6;j++) {
    const u=a+0.318+j*0.572;
    B(u-0.256,y+2.884,1.672,u+0.236,y+2.925,2.476,paper);
    panel(u-0.214,u+0.203,y+2.862,2.032,2.401,colors[j%4]);
    for(const h of [1.82,1.903])panel(u-0.211,u+0.184,y+2.873,h,h+0.033,ink);
  }
  B(b-0.856,y-0.326,1.351,b-0.071,y-0.279,2.314,ink);
  const logo=b-0.462;
  panel(logo-0.368,logo+0.369,y-0.339,1.822,2.29,enamel.orange);
  panel(logo-0.369,logo+0.369,y-0.339,1.385,1.821,cyan);
  label('L3',logo,y-0.354,1.917,0.586,0.301,ivory,0.086);
  label('DIGITAL',logo,y-0.354,1.639,0.68,0.126,ivory);
  label('PRINT',logo,y-0.354,1.457,0.57,0.145,enamel.gold);
  B(a+0.272,y+1.198,3.008,b-0.185,y+1.387,3.101,ivory);
  emitter(v((a+b)*0.5,y+0.421,2.584),4.064,1.182,0xffefcd);
}
export function concierge(x,y,right,deep) {
  // Timber reception desk, a limestone counter and glass message cases.
  const dir=right?1:-1;
  const c=x+dir*2.661, d=y+deep;
  B(c-1.043,d,0.192,c+1.044,d+0.734,1.187,oak);
  B(c-1.145,d-0.082,1.18,c+1.146,d+0.803,1.278,cream);
  for(let j=0;j<17;j++)panel(c-0.987+j*0.117,c-0.954+j*0.117,d-0.011,0.319,1.139,bronze);
  B(c-0.914,d-0.024,0.299,c+0.916,d+0.022,0.338,afterglow);
  cashier(c,d+0.016,1.279);
  pendant(c,d+0.133,2.766,3.526,brass);
  const q=x-dir*2.561;
  B(q-0.998,d+0.024,0.217,q+0.923,d+0.714,0.642,bronze);
  B(q-1.013,d+0.011,0.606,q+0.94,d+0.68,0.749,polished);
  B(q-1.012,d+0.578,0.708,q+0.944,d+0.728,1.226,polished);
  B(q-0.995,d+0.712,1.507,q+0.882,d+0.842,2.634,ink);
  for(let k=0;k<4;k++)for(let j=0;j<3;j++) {
    const u=q-0.895+0.419*k,h=1.617+0.311*j;
    B(u,d+0.684,h,u+0.383,d+0.71,h+0.279,zinc);
    B(u+0.17,d+0.672,h+0.188,u+0.354,d+0.684,h+0.261,paper);
  }
  panel(q-0.971,q+0.862,d+0.658,1.523,2.627,glazing());
  emitter(v(c,d-0.533,2.413),3.51,0.904,0xffdcad);
}
export function planter(u,t,w,finish) {
  B(u-w/2,t-0.283,0.194,u+w/2,t+0.309,0.622,finish);
  B(u-w/2-0.044,t-0.322,0.612,u+w/2+0.046,t+0.342,0.69,stone);
  B(u-w/2+0.069,t-0.266,0.688,u+w/2-0.068,t+0.294,0.736,bronze);
  const n=Math.max(2,Math.round(w/0.441));
  for(let j=0;j<n;j++) {
    const x=u+(j+0.5)*w/n-w/2;
    rod(v(x,t,0.707),v(x,t,0.993),0.164,leaf,7,0.221);
    rod(v(x,t,0.991),v(x,t,1.228),0.221,leaf,7,0.051);
  }
}
