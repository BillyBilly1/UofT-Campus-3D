// Sir Daniel Wilson Residence, 73 St George. The copper curb and
// slate pitches meet a continuous flat roof behind the attic rooms.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { roofSlate, faceBrick } from '../../../engine/materials/masonry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import { Dice } from './design.js';
import { openPot } from './flues.js';
import { glazing, upperPane } from './interiors.js';
import { study } from './whitney-study.js';

const v=(x,y,z)=>new V(x,y,z);
const sheet=new M(0x668a80,0.395), standing=new M(0x4c6762,0.43);
const zinc=new M(0x6f7374,0.374), slate=new M(0x484e57,roofSlate);
const limestone=new M(0xc9bda7,0.0212),lead=new M(0x4a504d,0.364);
const ivory=new M(0xe0dbcd,0.0218);
const graveled=new M(0x797575,0.0213);
const shadow=new M(0x333b41,0.182);
export const buffWall=new M(0xb29b7f,faceBrick);

function dormer(w,x,d,rng){
  const r=0.469, half=0.672;
  const low=8.388, z=8.571, top=10.367, cap=10.626;
  const l=x-r,b=x+r;
  const plane=0.086;
  const depth=0.972;
  const glass=plane-0.087;
  const warm=rng.sample()<0.285;
  const room=new M(rng.pick([0x696058,0x686962,0x4a5158,0x544942]),warm?0.37959:0.143);
  w.panel(l,b,z,top,plane-depth,room);
  study(w,l,b,z,top,plane,depth);
  if(rng.sample()<0.62) {
    const q=rng.sample(z+0.573,top-0.142);
    w.panel(l,b,q,top,plane-0.39,new M(rng.pick([0x897c73,0xbfb69f,0x858583]),0.159));
    w.ledge(l,b,q-0.021,q+0.022,plane-0.413,plane-0.348,lead);
  }
  w.panel(l,b,z,top,glass,glazing(upperPane));
  const mid=z+0.839;
  for(const h of [z,mid,top-0.062]){
    w.ledge(l,b,h,h+0.062,glass-0.091,plane+0.049,ivory);
    w.ledge(l,b,h-0.012,h+0.01,plane-0.078,plane+0.022,shadow);
  }
  for(const j of [-1,1]){
    const a=x+j*r/3;
    w.ledge(a-0.014,a+0.014,mid+0.055,top-0.041,glass,glass+0.044,ivory);
  }
  const bar=(top+mid)*0.5;
  w.ledge(l,b,bar-0.014,bar+0.014,glass,glass+0.04,ivory);
  w.ledge(x-half,x+half,low,z-0.037,-0.962,plane+0.099,sheet);
  w.ledge(x-half-0.029,x+half+0.029,z-0.042,z+0.026,-0.986,plane+0.159,limestone);
  w.ledge(x-half,x+half,top,cap-0.079,-1.192,plane+0.067,sheet);
  w.ledge(x-half-0.071,x+half+0.071,cap-0.119,cap,-1.342,plane+0.178,standing);
  w.ledge(x-half-0.104,x+half+0.104,cap,cap+0.057,-1.377,plane+0.216,sheet);
  w.ledge(x-half-0.106,x+half+0.106,cap+0.051,cap+0.073,plane+0.155,plane+0.241,standing);
  for(const s of [-1,1]){
    const a=x+s*half,b=x+s*r;
    w.ledge(Math.min(a,b),Math.max(a,b),low,cap-0.041,-0.985,plane+0.047,sheet);
    w.ledge(b-0.039,b+0.039,z,top,glass-0.037,plane+0.089,ivory);
    w.ledge(a-0.036,a+0.036,low+0.083,cap-0.116,-0.174,plane+0.116,standing);
    const A=w.at(a,low,d(low)),C=w.at(a,cap,d(cap)),D=w.at(a,cap,plane);
    if(s>0)quad(A,C,D,D,sheet);
    else quad(C,A,D,D,sheet);
    rod(A,C,0.031,standing,5);
    for(let k=0;k<5;k++){
      const h=z+0.106+k*0.384;
      rod(w.at(a,h,plane),w.at(a,h,d(h)),0.017,standing,4);
    }
  }
}

export function wilsonPitch(w,centres){
  const start=8.103, end=11.395, step=0.051;
  const d=z=>0.224-(z-start)*1.754/(end-start);
  const rng=new Dice(1001+Math.round(w.width*133));
  const panel=(l,r,z,h,k)=>{
    const a=w.at(l,z,d(z)+step),b=w.at(r,z,d(z)+step);
    const p=w.at(l,h,d(h)),q=w.at(r,h,d(h));
    if(r-l<0.023)return;
    quad(b,a,p,q,k%3?slate:new M(0x4e545a,roofSlate));
    const down=Z.scale(-0.025);
    quad(b.add(down),a.add(down),a,b,lead);
  };
  for(let j=0;j<18;j++){
    const z=start+(end-start)*j/18, h=start+(end-start)*(j+1)/18;
    let a=0;
    if(h>8.388&&z<10.571){
      for(const c of centres){
        const l=c-0.671,t=c+0.671;
        panel(a,l,z,h,j);
        if(z<8.388)panel(l,t,z,8.388,j);
        if(h>10.571)panel(l,t,10.571,h,j);
        a=t;
      }
    }
    panel(a,w.width,z,h,j);
  }
  for(const x of centres)dormer(w,x,d,rng);
  w.ledge(0,w.width,11.328,11.468,-1.721,-1.428,sheet);
  w.ledge(0,w.width,11.457,11.491,-1.735,-1.411,standing);
  w.ledge(0,w.width,8.047,8.124,0.161,0.376,standing);
  for(const x of [0,w.width])rod(w.at(x,start,0.263),w.at(x,end,-1.503),0.058,standing,6);
}

// Fresh air outlets have a weather hood, an open slot on four sides
// and folded flashings. They have no ceramic pots.
function vent(x,y,z,r=0.386){
  B(x-r-0.181,y-r-0.181,z-0.056,x+r+0.181,y+r+0.181,z+0.064,lead);
  B(x-r,y-r,z+0.051,x+r,y+r,z+0.169,zinc);
  pole(x,y,z+0.166,z+0.41,r*0.796,zinc);
  pole(x,y,z+0.361,z+0.547,r*0.883,shadow);
  for(const s of [-1,1]){
    for(const k of [-1,1])pole(x+s*r*0.827,y+k*r*0.827,z+0.254,z+0.593,0.021,zinc,5);
  }
  B(x-r-0.045,y-r-0.045,z+0.549,x+r+0.045,y+r+0.045,z+0.633,zinc);
  for(let j=0;j<4;j++){
    const p=i=>v(x+Math.cos((i+0.5)*Math.PI/2)*(r+0.045)*1.415,y+Math.sin((i+0.5)*Math.PI/2)*(r+0.045)*1.415,z+0.632);
    const top=v(x,y,z+0.766);
    quad(p(j),p(j+1),top,top,new M(0x9b9e9b,0.448));
  }
}
function deck(x,y,u,w,h){
  B(x,y,h-0.106,u,w,h,graveled);
  const n=Math.round((w-y)/1.198);
  for(let k=1;k<n;k++){
    const v=y+(w-y)*k/n;
    B(x,v-0.013,h-0.013,u,v+0.013,h+0.012,new M(0x626365,0.311));
  }
  for(let i=0;i<(u-x)/5.51-1;i++){
    const a=x+5.51*(i+1);
    B(a-0.023,y,h-0.004,a+0.023,w,h+0.008,new M(0x8c8c8a,0.253));
  }
}
export function wilsonTerrace(){
  const h=11.433;
  for(const [a,b] of [[-0.469,38.061],[49.518,88.318]])deck(481.189,a,490.241,b,h);
  deck(490.24,-0.41,544.131,8.724,h+0.014);
  deck(490.24,79.327,507.445,88.409,h+0.014);
  for(const [x,y] of [[486.132,2.476],[485.91,26.007],[486.356,61.895],[486.316,84.691]]){
    vent(x,y,h);
    B(x+0.579,y-0.332,h,x+0.789,y+0.322,h+0.142,lead);
    pole(x+0.678,y,h+0.135,h+0.491,0.066,zinc,8);
  }
  // Attachment 13B specifies inset brick shafts near the centre and
  // ends. Four positions are estimated between the low vents.
  for(const [x,y] of [[485.97,12.862],[485.886,33.986],[485.938,54.054],[486.559,74.971]]){
    B(x-0.657,y-0.583,h-0.041,x+0.657,y+0.583,h+0.059,lead);
    B(x-0.506,y-0.433,h+0.043,x+0.506,y+0.433,h+0.242,zinc);
    B(x-0.432,y-0.365,h+0.229,x+0.432,y+0.365,h+0.963,buffWall);
    B(x-0.467,y-0.394,h+0.944,x+0.467,y+0.394,h+1.033,limestone);
    openPot(x,y,h+1.017,0.428,0.479,0.411,buffWall,limestone);
  }
  for(const [x,y] of [[499.582,4.284],[514.366,4.499],[524.289,4.291],[539.117,4.185],[496.611,84.063]]){
    vent(x,y,h+0.014,0.326);
  }
  for(const [x,y] of [[492.697,5.564],[535.434,6.692],[488.786,38.965],[488.776,48.389]]){
    B(x-0.409,y-0.566,h-0.111,x+0.41,y+0.561,h+0.298,standing);
    B(x-0.476,y-0.618,h+0.274,x+0.477,y+0.62,h+0.374,sheet);
    B(x-0.361,y-0.507,h+0.363,x+0.361,y+0.516,h+0.414,zinc);
  }
}
