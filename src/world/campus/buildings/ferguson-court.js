// North side of the dining hall. The 2024 municipal ortho resolves
// the shallow L, the two light wells and a long roof duct on the west.
// The pattern of openings below the parapet is inferred. All returns
// are built in section so that the two low faces keep separate depths.
import { M,block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { faceBrick, exposedAggregate } from '../../../engine/materials/masonry.js';
import { B,rod,pole,tile } from '../core/geometry.js';
import { Front } from './context-skin.js';
import { Dice } from './design.js';
import { glazing,upperPane,shopPane } from './interiors.js';

const edge=97.879;
const end=542.065;
const top=6.528;
const v=(x,y,z=0)=>new V(x,y,z);
const brick=new M(0xbb9e76,faceBrick), buff=new M(0xac956f,faceBrick);
const cream=new M(0xc2b59f,0.0216);
const ledge=new M(0x948b7d,0.0212),sill=new M(0x726858,0.0213);
const seal=new M(0x2e353a,0.191), brass=new M(0xb79667,0.573);
const steel=new M(0x878d8d,0.543), bead=new M(0x434f52,0.378);
const green=new M(0x42625d,0.354),cap=new M(0x6c9187,0.392);
const light=new M(0xffdda5,1.674);
const glass=glazing(upperPane),entry=glazing(shopPane);
const pair=[-1,1];

function highLight(w,l,r,base,h,vent,rng) {
  w.ledge(l-0.116,r+0.118,base-0.139,base,-0.312,0.157,cream);
  w.ledge(l-0.111,r+0.096,h,h+0.18,-0.47,0.055,buff);
  const mid=(l+r)/2;
  w.panel(l,r,base,h,-1.537,new M(0x595346,rng.sample()>0.61?0.37952:0.192));
  for(const x of [l,r])w.ledge(x-0.044,x+0.044,base,h,-1.546,-0.024,bead);
  for(const z of [base,h])w.ledge(l,r,z-0.036,z+0.034,-1.552,-0.019,seal);
  if(vent){
    const p=(h-base)/12;
    for(let j=0;j<12;j++){
      w.ledge(l,r,base+p*j+0.011,base+p*j+0.064,-0.201,0.073,green);
      w.panel(l+0.027,r-0.029,base+p*j+0.056,base+p*j+0.067,0.078,cap);
    }
  }else{
    w.panel(l,r,base,h,-0.125,glass);
    w.ledge(l,r,base+0.761,base+0.817,-0.148,-0.039,green);
    w.ledge(l+0.07,r-0.07,h-0.201,h-0.139,-1.014,-0.894,light);
    for(let j=0;j<4;j++){
      const x=l+0.102+j*0.331;
      w.ledge(x,x+0.24,base,base+rng.sample(0.089,0.373),-1.159,-0.773,steel);
    }
  }
  w.ledge(mid-0.034,mid+0.034,base,h,-0.236,0.076,bead);
}

function kitchenDoor(w,m){
  const h=3.366;
  w.panel(m-1.073,m+1.073,0.109,h,-1.671,new M(0x54504b,0.217));
  w.ledge(m-1.087,m+1.086,h-0.11,h,-1.711,0.029,seal);
  w.ledge(m-1.087,m+1.086,0.096,0.197,-1.666,0.143,ledge);
  for(const s of pair){
    const u=m+s*0.517;
    w.ledge(u-0.516,u+0.516,0.198,1.196,-0.28,-0.109,green);
    w.ledge(u-0.516,u+0.516,2.421,h-0.108,-0.28,-0.109,green);
    for(const j of pair){
      const x=u+j*0.417;
      w.ledge(x-0.099,x+0.099,1.194,2.422,-0.288,-0.113,green);
      w.ledge(x-0.061,x+0.058,0.371,1.031,-0.159,-0.079,cap);
    }
    w.panel(u-0.323,u+0.323,1.197,2.421,-0.221,entry);
    w.ledge(u-0.475,u+0.475,0.204,0.365,-0.139,-0.096,steel);
    const a=m+s*1.049;
    w.ledge(a-0.049,a+0.051,0.172,3.344,-1.714,0.113,bead);
    const x=m+s*0.119;
    rod(w.at(x,0.956,0.011),w.at(x,1.489,0.011),0.024,brass,7);
    for(const z of [0.972,1.465])w.ledge(x-0.034,x+0.036,z-0.032,z+0.032,-0.15,0.022,brass);
    rod(w.at(a,4.078,0.073),w.at(a,3.439,0.879),0.018,bead,6);
  }
  w.ledge(m-1.229,m+1.224,3.378,3.524,-0.196,0.941,green);
  w.ledge(m-1.254,m+1.244,3.517,3.551,-0.187,0.961,cap);
  w.ledge(m-0.613,m+0.619,3.337,3.391,0.354,0.53,light);
}

function wall(w,count,side){
  const pitch=w.width/count;
  const rng=new Dice(side?52639:75193);
  for(let j=0;j<count;j++){
    const a=pitch*j,b=a+pitch,m=(a+b)*0.5;
    const doorway=side?j===0:j===1||j===7;
    const vent=!side&&[0,3,4,8].includes(j);
    const s=vent?0.888:1.166;
    const z=side?3.896:4.071;
    const h=side?5.554:5.317;
    const panel=(l,r,base,high)=>w.ledge(l,r,base,high,-1.847,0,j%3===0?brick:buff);
    if(doorway){
      panel(a,m-1.054,0.096,3.372);
      panel(m+1.054,b,0.096,3.372);
      panel(m-1.054,m+1.054,3.366,z);
      kitchenDoor(w,m);
    }else{
      panel(a,b,0.091,z);
      w.ledge(a,b,0.086,0.536,-0.13,0.041,ledge);
      w.ledge(a,b,0.522,0.571,0.028,0.096,cream);
    }
    if(doorway){
      panel(a,m-1.054,3.372,z);
      panel(m+1.054,b,3.372,z);
    }
    panel(a,m-s,z,h); panel(m+s,b,z,h); panel(a,b,h,top);
    highLight(w,m-s,m+s,z,h,vent,rng);
    w.ledge(a-0.124,a+0.124,0.148,top-0.122,-0.186,0.085,brick);
    if(j===0||j===count-2||(!side&&j===5)){
      rod(w.at(a,0.466,0.183),w.at(a,top,0.183),0.064,green,9);
      rod(w.at(a,0.493,0.183),w.at(a,0.232,0.312),0.064,cap,8);
      for(const k of [0.53,1.322,3.683,5.782]){
        w.ledge(a-0.06,a+0.06,k-0.027,k+0.031,0.022,0.177,green);
        rod(w.at(a,k,0.182),w.at(a,k+0.059,0.182),0.076,cap,8);
      }
    }
    if(!side&&j===2){
      w.ledge(a+0.348,a+0.933,1.421,1.963,-0.046,0.212,seal);
      for(let k=0;k<9;k++)w.ledge(a+0.371,a+0.913,1.438+k*0.055,1.474+k*0.055,0.144,0.245,steel);
    }
  }
  w.ledge(0,w.width,top-0.374,top-0.211,-0.254,0.099,cream);
  w.ledge(-0.044,w.width+0.047,top-0.074,top+0.224,-0.218,0.121,green);
  w.ledge(-0.062,w.width+0.064,top+0.211,top+0.273,-0.261,0.157,cap);
}

function ductRoof(l,south){
  const h=top+0.022;
  B(l,south,top-0.238,end-0.027,edge-0.053,h,tile('grit',2.164,0xa2998c));
  for(let j=1;j<=13;j++){
    const x=l+2.409*j;
    B(x-0.014,south,top,x+0.015,edge-0.198,h+0.011,sill);
  }
  // Gridded pavers hug the parapet, west of the first two roof vents.
  for(let i=0;i<51;i++){
    const x=l+0.106+i*0.666;
    B(x,edge-0.947,h,x+0.652,edge-0.263,h+0.039,ledge);
  }
  for(const x of [530.031,538.948]){
    const y=96.312;
    B(x-0.681,y-0.892,h,x+0.679,y+0.884,h+0.286,seal);
    B(x-0.612,y-0.81,h+0.253,x+0.621,y+0.819,h+0.593,steel);
    for(const s of pair){
      for(let k=0;k<4;k++)B(x-0.587,y+s*0.79-0.071,h+0.293+k*0.071,x+0.597,y+s*0.79+0.069,h+0.335+k*0.071,bead);
    }
    B(x-0.693,y-0.931,h+0.572,x+0.703,y+0.937,h+0.659,steel);
  }
  const line=[[506.48,90.823],[506.48,94.628],[518.196,94.628],[518.196,96.165],[523.466,96.165]];
  for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[c,d]=line[i],s=i===2?0.69:0.48;
    const z=h+0.361;
    B(a-s,b-s,z,c+s,d+s,z+0.811,steel);
    const n=Math.ceil((c-a+d-b)/1.187);
    for(let k=0;k<n;k++){
      const x=a+(c-a)*k/n,y=b+(d-b)*k/n;
      B(x-(c===a?s+0.021:0.021),y-(d===b?s+0.021:0.021),z-0.019,
        x+(c===a?s+0.021:0.021),y+(d===b?s+0.021:0.021),z+0.849,bead);
      if(k%2===0)B(x-0.187,y-0.167,h-0.079,x+0.179,y+0.173,z,bead);
    }
  }
  B(523.264,95.564,h,524.132,96.771,h+1.184,bead);
  for(let i=0;i<3;i++){
    const x=518.93+i*1.849;
    B(x-0.344,95.142,h,x+0.334,95.995,h+0.778,steel);
  }
  for(const x of [514.65,526.818,535.404]){
    pole(x,92.428,h,h+0.223,0.126,bead,8);
    rod(v(x,92.428,h+0.197),v(x,92.428,h+0.326),0.221,steel,9,0.139);
  }
}

export function diningAnnex(x,y,eaves){
  // An enclosed link sets the service wall back from the end gable.
  B(x,y-0.419,0.065,end+0.232,y,eaves,brick);
  B(x,y-0.005,0.091,end-1.827,edge-1.816,top,brick);
  B(x,y-0.012,7.321,end,y+0.178,7.513,cream);
  B(x,y-0.026,7.493,end,y+0.199,7.695,green);
  // Butt the long wall against a solid corner pier. Neither return
  // should enter the adjoining door opening or its glazed transom.
  wall(new Front(v(x,edge),v(end-1.852,edge)),9,false);
  B(end-1.859,edge-0.206,0.072,end,edge,top,brick);
  B(end-1.897,edge-0.324,top-0.374,end+0.079,edge+0.096,top-0.211,cream);
  B(end-1.89,edge-0.241,top-0.074,end+0.074,edge+0.121,top+0.224,green);
  B(end-1.891,edge-0.254,top+0.211,end+0.124,edge+0.153,top+0.273,cap);
  wall(new Front(v(end,edge),v(end,y)),2,true);
  ductRoof(x,y);
  block(x,y-0.059,end+0.068,edge+0.143);
  serviceLane(x);
}

// Blacktop occupies the lane on the city orthophoto. Two lighter edge
// strips run under the downpipes. Joint spacing, gully castings and the
// arrangement of the brick saw-cuts are inferred at pedestrian scale.
function serviceLane(x) {
  const gravel=new M(0x787572,0.0213);
  const screed=new M(0x887f71,exposedAggregate);
  const tiles=[0x8e8377,0xa29581,0xa69883,0x91816f,0x89786d].map(c=>new M(c,exposedAggregate));
  const rng=new Dice(732645);
  B(x,edge+0.004,0.013,549.764,104.973,0.141,gravel);
  B(end,89.941,0.013,545.476,edge,0.145,gravel);
  const length=545.446-x;
  const curb=(l,r,y,d,n)=>{
    B(l,y,0.104,r,y+d,0.146,sill);
    for(let j=0;j<n;j++){
      const a=l+(r-l)*j/n;
      const b=l+(r-l)*(j+1)/n;
      B(a+0.006,y,0.143,b-0.007,y+d,0.165,rng.pick(tiles));
    }
  };
  curb(x,x+length,104.473,0.487,41);
  curb(x,end+0.963,edge,0.472,39);
  curb(x,end+0.963,edge+0.483,0.163,51);
  const east=edge-89.967;
  for(let j=0;j<9;j++)
    B(end,edge-(j+1)*east/9+0.007,0.127,end+0.953,edge-j*east/9-0.008,0.161,rng.pick(tiles));
  for(const dx of [1.708,7.464,12.589,17.627,23.364,29.737,34.633]){
    const u=x+dx;
    const y=edge+0.992;
    B(u-0.368,y-0.31,0.127,u+0.368,y+0.31,0.147,screed);
    B(u-0.296,y-0.243,0.136,u+0.296,y+0.243,0.152,seal);
    for(let i=0;i<13;i++){
      const q=u-0.283+i*0.045;
      B(q,y-0.228,0.148,q+0.019,y+0.229,0.16,bead);
    }
    B(u-0.292,y-0.018,0.151,u+0.29,y+0.019,0.162,bead);
    for(const t of pair)B(u-0.301,y+t*0.247-0.019,0.149,u+0.301,y+t*0.247+0.019,0.162,steel);
  }
  for(const u of [514.54,533.41,542.712]){
    const y=100.742;
    pole(u,y,0.107,0.149,0.473,bead,20);
    pole(u,y,0.149,0.153,0.447,seal,20);
    pole(u,y,0.153,0.157,0.393,steel,20);
    for(let i=-6;i<=6;i++){
      const a=Math.sqrt(0.364**2-(0.055*i)**2);
      B(u-a,y+0.055*i-0.012,0.155,u+a,y+0.055*i+0.011,0.163,bead);
    }
  }
  // Five planting beds visible from the study rooms above the court.
  for(const x of [510.198,516.084,520.736,527.392,532.174]){
    const y=102.493;
    for(const sign of pair) {
      curb(x-0.959,x+0.956,y+sign*0.828-0.073,0.146,5);
      for(let j=0;j<4;j++) {
        const a=y-0.744+j*0.372;
        B(x+sign*0.871-0.079,a+0.006,0.142,x+sign*0.871+0.079,a+0.363,0.171,ledge);
      }
    }
    B(x-0.789,y-0.728,0.129,x+0.781,y+0.741,0.166,seal);
    B(x-0.701,y-0.669,0.147,x+0.696,y+0.663,0.177,new M(0x625446,0.175));
    for(let j=-7;j<8;j++){
      B(x+j*0.094-0.014,y-0.717,0.162,x+j*0.094+0.013,y-0.291,0.186,bead);
      B(x+j*0.094-0.014,y+0.302,0.162,x+j*0.094+0.013,y+0.71,0.186,bead);
    }
  }
}
