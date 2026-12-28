// The pale brick podium shares its north face with the pedestrian
// walkway scene. Keep those measured wells and window stays. Resolve
// the upper zinc band, glazed return and service court as real rooms.
import { M,block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { faceBrick } from '../../../engine/materials/masonry.js';
import { B,pole,rod } from '../core/geometry.js';
import { Front } from './context-skin.js';
import { Dice } from './design.js';
import { glazing,shopPane,upperPane } from './interiors.js';
import { zincPier,studio,graphite,lead,zinc } from './morrison-zinc.js';

const l=505.046,r=544.082;
const south=104.842,north=117.347;
const light=new M(0xc6ae7f,faceBrick),gold=new M(0xb3996f,faceBrick);
const stone=new M(0xb3a28a,0.0212),trim=new M(0x877962,0.0212);
const concrete=new M(0xa19a8e,0.0213),membrane=new M(0x807e79,0.219);
const dark=new M(0x22282f,0.23), steel=new M(0x9ea6a8,0.42);
const oak=new M(0x9f7451,0.0218),desk=new M(0xad865f,0.0218);
const pane=glazing(upperPane),clear=glazing(shopPane);
const v=(x,y,z=0)=>new V(x,y,z);

// The street author's Wall uses inward depths. A Front for the upper
// metal panels has the opposite convention, positive out to the lane.
export function gardenBay(f,a,b,top,i){
  const x=(a+b)*0.5+0.43;
  const bottom=3.503,h=7.183;
  for(const [l,r,z,t] of [[a,x-0.676,bottom,h],[x+0.675,b,bottom,h],[x-0.676,x+0.675,bottom,5.135],[x-0.676,x+0.675,6.941,h]]){
    f.part(l,r,0.027,1.182,z,t,light);
    f.bond(l,r,z+0.01,t,-0.005,0xd8bb8e,0.223,0.079);
    f.panel(l,r,0.0018,z,t,trim);
  }
  f.part(a,b,-0.024,1.266,h,Math.min(7.235,top),zinc);
  if(top<8) {
    f.part(a,b,0.034,1.464,h+0.052,top,light);
    return;
  }
  atticBay(new Front(v(a,north),v(b,north)),new Dice(12832+107*i));
}

export function windowRoom(f,l,r,z,h,upper,i){
  const d=upper?1.277:1.106;
  const y=(l+r)/2;
  const rng=new Dice(Math.round(117387*l));
  f.panel(l,r,d,z,h,new M(rng.pick([0x62544c,0x797268,0x565359,0x564639]),(i+1)%3===0?0.37953:0.186));
  for(const x of [l,r])f.part(x-0.031,x+0.031,0.018,d,z,h,lead);
  f.part(l,r,0.061,d,z-0.018,z+0.029,trim);
  f.part(l,r,0.045,d,h-0.028,h+0.014,concrete);
  f.part(l+0.107,r-0.092,0.39,d-0.041,z+0.166,z+0.234,desk);
  for(let k=0;k<4;k++){
    const x=l+0.173+0.088*k;
    f.part(x,x+0.079,0.523,0.811,z+0.234,z+rng.sample(0.397,0.615),new M(rng.pick([0x4c5759,0x7a523d,0x917c6a,0x786453]),0.194));
  }
  if(r-l>1.142){
    f.part(y+0.032,y+0.385,0.67,0.713,z+0.307,z+0.554,graphite);
    f.part(y+0.183,y+0.227,0.673,0.766,z+0.219,z+0.362,lead);
  }
  if(upper&&i%3){
    f.panel(l,r,0.246,h-rng.sample(0.231,0.637),h,new M(0x8a8377,0.173));
  }
}

function atticBay(w,rng){
  const W=w.width;
  const z=7.244,top=10.508,x1=W*0.233,x2=W*0.698;
  for(const [a,b] of [[0,x1-0.586],[x1+0.586,x2-0.586],[x2+0.586,W]]){
    zincPier(w,a,b,z,top,0.057,-1.121);
  }
  for(const x of [x1,x2]){
    w.ledge(x-0.586,x+0.586,z,z+0.229,-0.691,0.071,graphite);
    w.ledge(x-0.586,x+0.586,top-0.431,top,-1.107,0.105,zinc);
    studio(w,x-0.579,x+0.579,z+0.225,top-0.417,-0.128,rng,false,1.396);
    w.ledge(x-0.579,x+0.579,z+0.868,z+0.921,-0.166,-0.065,graphite);
  }
  w.ledge(-0.033,0.135,z-0.031,top+0.093,-0.154,0.146,steel);
}

// The east end has an outer glazed stair. From the back campus one
// sees through to the change in level, including the underside of each run.
function stairReturn(){
  const y=south+0.294,W=north-y-0.886;
  const w=new Front(v(r,y+W),v(r,y));
  const rng=new Dice(46391);
  w.ledge(0,W,0.066,0.516,-1.44,0.027,stone);
  w.ledge(W-0.488,W+0.374,0.065,10.502,-0.861,0.044,light);
  w.ledge(0,0.562,0.058,10.519,-1.448,0.064,light);
  w.panel(0.558,W-0.466,0.451,10.469,-3.345,gold);
  for(let j=0;j<3;j++){
    const z=[0.504,3.651,7.183][j],h=[3.651,7.183,10.506][j];
    w.ledge(0.553,W-0.473,h-0.328,h,-0.491,0.079,graphite);
    w.ledge(0.551,W-0.477,z,z+0.091,-1.018,0.127,lead);
    w.panel(0.552,W-0.475,z+0.067,h-0.31,0,j===0?clear:pane);
    w.ledge(0.55,W-0.472,z+0.743,z+0.801,-0.036,0.082,lead);
    w.ledge(0.574,W-0.493,h-0.103,h-0.026,0.074,0.183,zinc);
    const d=(h-z)/2;
    for(let flight=0;flight<2;flight++){
      const low=z+flight*d;
      const a=y+2.728,b=y+6.473,span=(b-a)/11;
      const x=r-1.652-flight*1.293;
      const at=t=>flight?b-t*(b-a):a+t*(b-a);
      for(let i=0;i<11;i++){
        const u=at(i/11),c=low+(i+1)*d/11;
        B(x,u-(flight?span:0),c-0.179,x+1.214,u+(flight?0:span),c,concrete);
        if(i%2===0){
          pole(x+1.126,u,c-0.084,c+0.867,0.018,lead,5);
        }
      }
      rod(v(x+1.126,at(0),low+0.998),v(x+1.126,at(1),low+d+0.998),0.03,steel,6);
      if(flight===0)B(x-1.316,b-0.05,low+d-0.184,x+1.343,b+1.384,low+d,concrete);
      else B(x,a-1.557,h-0.199,x+2.542,a+0.052,h,concrete);
    }
    B(r-3.118,y+8.153,z+0.109,r-0.31,y+8.252,h,lead);
    B(r-3.101,y+8.301,h-0.351,r-0.508,y+10.729,h,concrete);
    B(r-1.922,y+8.723,h-0.412,r-1.826,y+10.348,h-0.319,new M(0xffefcc,rng.pick([1.291,1.593,1.482])));
  }
  for(let i=0;i<=7;i++){
    const a=0.553+i*(W-1.034)/7;
    w.ledge(a-0.05,a+0.048,0.447,10.517,-0.172,0.139,graphite);
    w.panel(a-0.036,a-0.011,0.589,10.506,0.142,lead);
  }
  for(const a of [0.341,W-0.303])w.ledge(a-0.137,a+0.146,0.122,10.65,-1.604,0.233,zinc);
  w.ledge(0,W+0.448,10.427,10.628,-3.656,0.227,lead);
}

// Service windows, three articulated access doors and adjustable
// exterior shades sit opposite the lower dining hall wall.
function service(){
  const W=r-l,w=new Front(v(r,south),v(l,south));
  const pitch=W/6;
  const rng=new Dice(371381);
  for(let j=0;j<6;j++){
    const a=j*pitch,b=(j+1)*pitch,m=(a+b)/2;
    const shutter=j===4, door=j===1||j===5;
    const hw=shutter?2.239:door?1.074:1.861;
    const c=m+(door?0.381:0);
    const h=shutter?3.997:3.227, z=door||shutter?0.145:1.036;
    for(const [t,u,p,q] of [[a,c-hw,0.05,4.383],[c+hw,b,0.05,4.383],[c-hw,c+hw,0.05,z],[c-hw,c+hw,h,4.383]]){
      w.ledge(t,u,p,q,-0.835,0.006,light);
    }
    if(door||shutter){
      w.ledge(c-hw,c+hw,z,h,-0.548,-0.174,graphite);
      if(shutter){
        for(let k=0;k<21;k++){
          const y=z+0.045+k*0.179;
          w.ledge(c-hw+0.058,c+hw-0.058,y,y+0.167,-0.18,-0.117,lead);
          w.panel(c-hw+0.073,c+hw-0.073,y+0.141,y+0.156,-0.112,zinc);
        }
        for(const t of [c-hw-0.327,c+hw+0.322]){
          const p=w.at(t,0,0.616);
          B(p.x-0.156,p.y-0.128,0.101,p.x+0.156,p.y+0.128,0.233,graphite);
          pole(p.x,p.y,0.173,1.358,0.087,new M(0xd79834,0.253),9);
          pole(p.x,p.y,1.253,1.309,0.091,graphite,9);
          block(p.x-0.111,p.y-0.111,p.x+0.111,p.y+0.111);
        }
      }else{
        for(const d of [-0.5,0.5]){
          const t=c+d*hw;
          w.ledge(t-hw*0.48,t+hw*0.48,z+0.055,h-0.477,-0.222,-0.136,lead);
          for(const u of [t-0.364,t+0.364])w.ledge(u-0.019,u+0.021,z+0.117,h-0.585,-0.167,-0.095,graphite);
          w.ledge(t-0.439,t+0.431,1.104,1.176,-0.161,-0.019,steel);
        }
      }
      w.ledge(c-hw-0.31,c+hw+0.314,h+0.017,h+0.174,-0.19,1.232,lead);
      w.ledge(c-hw-0.305,c+hw+0.314,h+0.146,h+0.211,-0.19,1.243,zinc);
      w.ledge(c-0.285,c+0.285,h-0.019,h+0.023,0.537,0.692,new M(0xffe7bc,1.351));
    }else{
      studio(w,c-hw,c+hw,z,h,-0.129,rng,true,1.421);
      w.ledge(c-hw,c+hw,z+1.601,z+1.666,-0.18,-0.022,lead);
    }
    const x=a+pitch*0.571;
    for(const [t,u,base,high] of [[a,x-0.768,4.381,7.237],[x+0.768,b,4.381,7.237],[x-0.768,x+0.768,4.381,5.109],[x-0.768,x+0.768,6.821,7.237]]){
      w.ledge(t,u,base,high,-0.62,0.006,gold);
    }
    studio(w,x-0.762,x+0.762,5.114,6.819,-0.054,rng,false,1.717);
    w.ledge(a,b,7.148,7.247,-0.626,0.134,lead);
    w.ledge(a,b,0.061,z<0.8?0.148:0.463,-0.734,0.073,trim);
    w.ledge(a+0.184,a+0.306,0.143,7.178,-0.052,0.143,graphite);
    for(let i=0;i<8;i++)w.ledge(a+0.136,a+0.353,0.56+i*0.919,0.605+i*0.919,0.013,0.175,zinc);
    atticBay(new Front(w.at(a,0),w.at(b,0)),rng);
  }
}

// Behind the street gate the north and south brick bases are separated
// by the actual loading lane, with a canopy against the tower foot.
function westEnd(){
  const a=480.716,b=505.017;
  B(489.179,103.019,0.075,l-0.011,111.889,7.39,gold);
  B(502.661,102.713,0.133,l,114.688,7.44,light);
  B(504.812,104.844,0.126,l+0.031,116.158,10.488,light);
  const w=new Front(v(507.457,102.931),v(507.457,89.923));
  // Wall stands slightly inside the edge of the existing loading bay.
  const y=0.209;
  for(const [u,t] of [[0.191,2.866],[3.071,7.35],[7.678,11.993]]){
    w.ledge(u,t,0.29,4.839,-0.039,y,dark);
    w.ledge(u-0.116,t+0.11,4.841,4.997,-0.062,1.081,lead);
    if(u<1){
      for(let k=0;k<2;k++) {
        const x=u+0.068+k*1.271;
        w.ledge(x,x+1.243,0.336,3.237,0.147,0.277,graphite);
        w.ledge(x+0.092,x+1.15,1.164,1.236,0.272,0.38,steel);
      }
    }else{
      for(let j=0;j<25;j++){
        const z=0.367+j*0.173;
        w.ledge(u+0.131,t-0.108,z,z+0.165,0.114,0.267,lead);
        w.panel(u+0.171,t-0.136,z+0.011,z+0.026,0.273,zinc);
      }
    }
    w.ledge(u,t,5.323,6.775,-0.052,0.053,dark);
    for(let j=0;j<15;j++){
      const h=5.398+j*0.088;
      w.ledge(u,t,h,h+0.043,0.02,0.115,graphite);
    }
  }
  B(480.777,89.884,7.288,507.549,102.968,7.438,membrane);
  B(a,89.691,7.307,507.661,89.883,7.56,lead);
  B(507.365,89.79,7.311,507.618,103.078,7.61,zinc);
  B(a,109.529,7.316,b,116.931,7.403,membrane);
  B(483.192,102.887,7.311,506.806,109.562,7.386,membrane);
  B(500.941,102.877,7.319,505.043,116.438,7.427,membrane);
  for(let i=0;i<16;i++){
    const x=481.426+1.615*i;
    B(x-0.028,89.989,7.416,x+0.021,96.913,7.452,lead);
  }
  for(let i=0;i<4;i++){
    const x=498.41+1.848*i;
    B(x-0.576,92.279,7.392,x+0.57,93.783,7.644,graphite);
    B(x-0.498,92.334,7.566,x+0.502,93.737,8.045,lead);
    for(let j=0;j<5;j++)B(x-0.544,92.302,7.683+j*0.073,x+0.536,92.384,7.716+j*0.073,dark);
    B(x-0.633,92.226,8.036,x+0.616,93.857,8.124,zinc);
  }
}

function terrace(){
  const h=10.524;
  B(l-0.131,south+0.083,h-0.185,r-0.022,north-0.032,h,membrane);
  for(const y of [south+0.121,north-0.114]){
    B(l-0.052,y-0.093,h-0.016,r+0.107,y+0.088,h+0.186,lead);
    B(l-0.112,y-0.132,h+0.164,r+0.144,y+0.127,h+0.233,zinc);
  }
  for(const x of [l-0.045,r-0.075]){
    B(x-0.095,south-0.001,h-0.064,x+0.097,north+0.026,h+0.192,lead);
    B(x-0.131,south-0.012,h+0.177,x+0.132,north+0.04,h+0.246,zinc);
  }
  for(let j=0;j<31;j++){
    const x=l+0.61+j*1.249;
    B(x-0.011,south+0.228,h-0.008,x+0.011,north-0.179,h+0.009,new M(0x626361,0.196));
  }
  for(let i=0;i<4;i++){
    const x=509.882+9.439*i;
    B(x-0.241,107.756,h,x+0.251,108.249,h+0.07,graphite);
    pole(x,108,h+0.024,h+0.357,0.155,lead,8);
    rod(v(x,108,h+0.369),v(x,108,h+0.461),0.217,zinc,10,0.051);
  }
  for(const x of [507.321,539.43]){
    const y=x<524?108.115:109.667;
    B(x-0.977,y-0.692,h-0.022,x+0.979,y+0.707,h+0.201,graphite);
    B(x-0.928,y-0.654,h+0.172,x+0.928,y+0.658,h+0.321,steel);
    for(let j=-3;j<4;j++)B(x+j*0.243-0.011,y-0.678,h+0.307,x+j*0.243+0.016,y+0.684,h+0.353,lead);
  }
}
export function podium(){
  service();
  stairReturn();
  westEnd();
  terrace();
  B(l+0.197,south+1.889,0.046,r-3.464,north-1.697,10.347,concrete);
  block(l,south,r,north-0.13);
}
