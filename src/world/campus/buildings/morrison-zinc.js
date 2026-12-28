// Morrison Hall, Zeidler. Wrapping zinc piers climb beside recessed
// paired lights, becoming free-standing fins at each change of setback.
// Keep the five two-level common rooms behind the St George oriel.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, pole, rod } from '../core/geometry.js';
import { Front } from './context-skin.js';
import { Dice, emitter } from './design.js';
import { glazing, upperPane, shopPane } from './interiors.js';

export const zinc = new M(0x90979b,0.436);
export const lead = new M(0x535a60,0.374);
export const graphite = new M(0x393e47,0.367);
const reveal = new M(0x232a32,0.218);
const flash = new M(0x717c80,0.512);
const sheet = new M(0x454b54,0.396);
const rail = new M(0x696d6e,0.454);
const oak = new M(0x956e4c,0.0218);
const linen = new M(0xb3a796,0.166);
const concrete = new M(0x8e8982,0.0213);
const lamp = new M(0xffe2bc,1.373);
const warm = new M(0x846c54,0.37946);
const cool = new M(0x595a5e,0.208);
const pane=glazing(upperPane),clear=glazing(shopPane);
const v=(x,y,z=0)=>new V(x,y,z),pair=[-1,1];
const levels=10,base=7.373,ledge=36.31,cap=39.39,pitch=(ledge-base)/levels;

// Thin folds return the bright face into a recessed, shaded vertical
// reveal. Minor colour drift runs by sheet instead of by whole pier.
export function zincPier(w,a,b,z,h,d=0.298,back=-0.723){
  const p=w.at(a,z);
  const rng=new Dice(Math.round(7327*p.x+789*p.y+129*p.z));
  const n=Math.max(2,Math.round((h-z)/0.478));
  w.ledge(a,b,z,h,back,d-0.027,lead);
  for(const t of [a+0.017,b-0.017]){
    w.ledge(t-0.032,t+0.032,z,h,back,d+0.036,flash);
    w.panel(t-0.024,t-0.012,z,h,d+0.039,zinc);
  }
  for(let i=0;i<n;i++){
    const l=z+i*(h-z)/n,r=z+(i+1)*(h-z)/n;
    w.panel(a+0.039,b-0.039,l+0.014,r-0.006,d,new M(rng.tint(0x949da1,0.048),0.435));
    w.panel(a+0.037,b-0.041,l+0.004,l+0.014,d+0.002,graphite);
  }
  w.ledge(a-0.052,b+0.052,h-0.074,h+0.031,back,d+0.113,zinc);
  w.ledge(a-0.044,b+0.044,h-0.092,h-0.073,d+0.06,d+0.123,graphite);
}

// A deep light well with closing jambs, an adjustable shade and a
// writing surface. All four sides receive real transparent panes.
export function studio(w,l,b,z,h,d,rng,split=false,depth=1.178){
  const r=b-l,mid=(b+l)*0.5;
  const inner=d-depth;
  const lit=rng.sample()<0.258;
  w.panel(l,b,z,h,inner,lit?warm:cool);
  for(const x of [l,b]){
    w.ledge(x-0.044,x+0.044,z,h,inner,d+0.137,graphite);
    w.panel(x-0.032,x-0.016,z+0.03,h-0.03,d+0.139,flash);
  }
  for(const y of [z,h])w.ledge(l,b,y-0.047,y+0.047,inner,d+0.111,graphite);
  w.ledge(l-0.042,b+0.042,z-0.073,z-0.021,d+0.013,d+0.158,lead);
  w.ledge(l+0.061,b-0.061,z+0.067,z+0.13,inner+0.087,d-0.257,oak);
  const x=l+0.073+rng.sample(0,Math.max(0,r-0.896));
  if(rng.sample()<0.58){
    w.ledge(x+0.094,x+0.379,z+0.125,z+0.156,inner+0.176,d-0.362,graphite);
    w.ledge(x+0.206,x+0.268,z+0.148,z+0.317,inner+0.269,inner+0.398,graphite);
    w.ledge(x,x+0.481,z+0.269,z+0.565,inner+0.273,inner+0.361,reveal);
  }else{
    for(let i=0;i<4;i++){
      const t=x+i*0.077;
      w.ledge(t,t+0.072,z+0.127,z+rng.sample(0.325,0.478),inner+0.232,inner+0.46,new M(rng.pick([0x754737,0x565f61,0x9e957e,0x615449]),0.184));
    }
  }
  if(lit)w.ledge(mid-0.252,mid+0.252,h-0.159,h-0.105,inner+0.156,inner+0.415,lamp);
  if(rng.sample()<0.68){
    const a=z+rng.sample(0.054,0.893)*(h-z);
    const b0=split&&rng.sample()<0.518?mid:b;
    w.panel(l,b0,a,h,d-0.187,new M(rng.pick([0x797571,0x8f8a84,0x64605a,0x989690]),0.173));
    w.ledge(l,b0,a-0.023,a+0.011,d-0.22,d-0.155,graphite);
  }
  w.panel(l,b,z,h,d,pane);
  if(split)w.ledge(mid-0.034,mid+0.034,z,h,d-0.079,d+0.093,graphite);
}

function shaft(w,l,b,z,h,d,rng,split){
  w.ledge(l,b,z,z+0.718,d-0.666,d+0.077,sheet);
  w.ledge(l,b,h-0.219,h,d-0.735,d+0.058,sheet);
  w.panel(l+0.034,b-0.022,z+0.066,z+0.635,d+0.082,lead);
  w.ledge(l,b,z+0.011,z+0.036,d+0.047,d+0.118,reveal);
  if(split)w.ledge((l+b)/2-0.027,(l+b)/2+0.026,z,z+0.662,d,d+0.093,graphite);
  studio(w,l+0.032,b-0.032,z+0.708,h-0.221,d,rng,split);
}

// Two paired stacks in the middle and wider corner windows. The vents
// project every other floor, casting a real shadow across the sash.
function endWall(w){
  const rng=new Dice(17763+Math.round(w.o.y*100));
  const W=w.width;
  const piers=[[0,0.647],[3.506,4.354],[5.75,7.812],[9.092,9.553],[10.837,12.905],[14.308,15.201],[W-0.689,W]];
  for(const [i,p] of piers.entries()){
    const [a,b]=p;
    const h=i===0||i===6?33.599:i===1||i===5?36.512:39.687;
    zincPier(w,a,b,base,h,i%2===0?0.361:0.266,-1.859);
    if(i===piers.length-1)break;
    const t=piers[i+1][0],split=i===0||i===5;
    for(let j=0;j<levels;j++){
      const z=base+j*pitch;
      shaft(w,b,t,z,z+pitch,j===9&&split?-0.962:-0.049,rng,split);
      if((i===2||i===3)&&j%2===1) {
        const u=z+0.194;
        w.ledge(b+0.014,t-0.018,u-0.094,u+0.469,0.022,0.156,reveal);
        for(let k=0;k<5;k++)w.ledge(b+0.019,t-0.022,u+k*0.107,u+0.043+k*0.107,0.116,0.331,graphite);
        for(const x of [b+0.029,t-0.038])w.ledge(x-0.027,x+0.031,u-0.044,u+0.45,0.104,0.361,lead);
      }
    }
    shaft(w,b,t,ledge,cap,-1.242,rng,split);
  }
  w.ledge(0,W,base-0.181,base+0.023,-1.889,0.361,lead);
  w.ledge(0,W,33.349,33.457,-2.147,0.279,flash);
  w.ledge(0,W,ledge-0.066,ledge+0.091,-2.087,0.219,zinc);
  w.ledge(0,W,cap-0.032,cap+0.108,-2.024,-1.172,zinc);
}

// Outer wings on the St George face and both returns on the quad side.
// Narrow folded arrises read as a separate layer even across the street.
function sideWall(w,east){
  const width=w.width,mid=width*0.5;
  const rng=new Dice(east?48318:51974);
  for(const side of pair){
    const a=side<0?0:mid+3.306,b=side<0?mid-3.306:width;
    const s=side<0?a+0.927:b-2.558;
    zincPier(w,a,s,base,36.413,0.234,-2.891);
    zincPier(w,s+1.631,b,base,east?36.625:36.412,0.167,-2.872);
    for(let i=0;i<levels;i++){
      const z=base+i*pitch;
      shaft(w,s,s+1.631,z,z+pitch,-0.105,rng,false);
    }
    w.ledge(a,b,36.231,36.392,-3.226,0.261,zinc);
    shaft(w,a+0.031,b-0.029,ledge,cap,-2.317,rng,true);
    w.ledge(a,b,cap-0.039,cap+0.076,-3.255,-2.231,lead);
  }
  for(const x of [mid-3.312,mid+3.312])w.ledge(x-0.08,x+0.083,base,cap,-3.212,0.214,graphite);
  if(east){
    for(let i=0;i<levels+1;i++){
      const z=base+i*pitch,h=i===levels?cap:z+pitch;
      for(let j=0;j<3;j++){
        const a=mid-3.306+j*2.204;
        shaft(w,a,a+2.204,z,h,-0.126,rng,true);
      }
      w.ledge(mid-3.298,mid+3.299,z+0.42,z+0.541,-0.216,i%2?0.263:0.135,flash);
    }
    for(let j=-2;j<=2;j+=2)zincPier(w,mid+j*1.071-0.365,mid+j*1.071+0.365,base,cap+0.25,0.527,-0.973);
    w.ledge(mid-3.353,mid+3.353,cap-0.063,cap+0.122,-2.741,0.38,graphite);
  }else{
    w.ledge(mid-3.301,mid+3.301,ledge,cap,-2.61,-0.056,graphite);
    for(let j=0;j<19;j++){
      const z=ledge+0.206+0.146*j;
      w.ledge(mid-3.178,mid+3.178,z,z+0.055,-0.064,0.151,lead);
    }
    w.ledge(mid-3.36,mid+3.36,cap-0.061,cap+0.121,-2.723,0.161,flash);
  }
}

// Reflected curtain wall frames cover only the perimeter. The guard,
// mezzanine, stairs and kitchen island continue behind the clear parts.
function commonRooms(){
  const x=479.382,l=102.897,b=109.505;
  const w=new Front(v(x,l),v(x,b)), width=w.width;
  const n=5, low=4.559,p=(ledge-low)/11;
  const border=0.043;
  for(let i=0;i<=n;i++){
    const u=width*i/n;
    w.ledge(u-border,u+border,low,ledge,-0.169,0.143,graphite);
    w.panel(u-0.014,u+0.014,low,ledge,0.147,lead);
  }
  for(let i=0;i<11;i++){
    const z=low+i*p;
    const full=i===0||i%2===1;
    const h=full?0.561:0.169;
    for(let j=0;j<n;j++){
      const a=j*width/n+border, e=(j+1)*width/n-border;
      w.panel(a,e,z+h,z+p-0.048,0,i<=2?clear:pane);
      w.ledge(a,e,z,z+h,-0.227,0.036,sheet);
      if(full)w.panel(a+0.011,e-0.013,z+0.053,z+h-0.046,0.038,lead);
    }
    for(const t of [z-0.044,z+h-0.012])w.ledge(0,width,t,t+0.072,-0.119,0.099,graphite);
    for(const [y,sign] of [[l,-1],[b,1]]){
      const pos=u=>v(x+u,y);
      const side=new Front(pos(sign<0?1.438:0),pos(sign<0?0:1.438));
      side.ledge(0,side.width,z-0.046,z+h+0.053,-0.069,0.065,graphite);
      side.panel(0,side.width,z+h+0.049,z+p-0.037,0,i<=2?clear:pane);
      side.ledge(1.361,1.443,z-0.016,z+p,-0.073,0.079,graphite);
    }
  }
  for(const s of pair){
    const y=s<0?l:b;
    B(480.772,y-0.072,low,484.103,y+0.072,ledge,graphite);
  }
  w.ledge(-0.086,width+0.086,ledge-0.081,ledge+0.088,-3.484,0.182,lead);
  w.ledge(0,width,low,low+0.184,-4.384,0.052,graphite);
  const rng=new Dice(12813);
  for (let j=0;j<=5;j++){
    const z=low+(j?2*j-1:0)*p,h=z+(j?2:1)*p;
    w.panel(0,width,z,h,-4.572,j%3===0?warm:cool);
    B(x,l,z,x+4.726,b,z+0.173,concrete);
    B(x,l,h-0.101,x+4.577,b,h,new M(0x8b806f,0.184));
    if(j){
      const m=z+p;
      // An actual opening over the window-side table, with the stair
      // climbing the short wall to the rear edge of the mezzanine.
      B(x+2.126,l+1.157,m-0.085,x+4.64,b,m+0.087,concrete);
      B(x+2.118,l+1.157,m,x+2.179,b,m+0.914,pane);
      B(x+2.084,l+1.121,m+0.916,x+2.182,b,m+0.968,rail);
      for(let i=0;i<5;i++){
        const y=l+1.198+i*1.304;
        B(x+2.08,y-0.024,m,x+2.172,y+0.022,m+0.937,rail);
      }
      for(let i=0;i<16;i++){
        const u=x+0.243*i+0.48;
        B(u,l+0.017,z+0.129+i*p/16,u+0.254,l+1.174,z+0.212+i*p/16,oak);
      }
      rod(v(x+0.499,l+1.167,z+0.995),v(x+4.411,l+1.167,m+1.015),0.037,rail,7);
      for(let k=0;k<4;k++){
        const u=x+0.498+1.197*k;
        pole(u,l+1.167,z+0.213+1.197*k*p/3.912,z+0.988+1.197*k*p/3.912,0.024,rail,5);
      }
      for(let i=0;i<7;i++){
        const y=l+1.351+i*0.695;
        B(x+3.667,y,m+0.164,x+4.451,y+0.681,m+0.938,oak);
        B(x+3.668,y,m+1.646,x+4.478,y+0.671,m+2.328,linen);
        B(x+3.61,y+0.052,m+1.751,x+3.684,y+0.084,m+1.977,rail);
      }
      B(x+3.517,l+1.297,m+0.926,x+4.534,b-0.154,m+1.028,graphite);
    }
    for(let k=0;k<2;k++){
      const d=x+0.748+1.14*k;
      B(d,l+2.107,h-0.395,d+0.089,b-0.414,h-0.336,lamp);
    }
    for(let i=0;i<3;i++){
      const y=l+2.197+i*1.537;
      B(x+0.672,y-0.51,z+0.819,x+1.63,y+0.495,z+0.889,oak);
      B(x+1.012,y-0.079,z+0.153,x+1.196,y+0.098,z+0.84,graphite);
      for(const s of pair){
        const u=y+s*0.564;
        const cloth=new M(rng.pick([0x8a3435,0x516571,0x485352,0x958b69]),0.234);
        B(x+0.841,u-0.242,z+0.537,x+1.384,u+0.235,z+0.624,cloth);
        B(x+0.841,u+0.192*s-0.026,z+0.552,x+1.384,u+0.192*s+0.026,z+1.083,cloth);
        for(const f of pair)B(x+1.099+f*0.221,u-0.026,z+0.139,x+1.132+f*0.221,u+0.037,z+0.58,graphite);
      }
    }
    if(j%2===0)emitter(v(x+1.684,l+3.715,h-0.546),4.442,2.342,0xffe0b2,2);
  }
}

function plantRoof(){
  const h=cap+0.079;
  const left=485.821,right=498.408,near=101.287,far=111.634;
  B(482.868,98.148,cap-0.118,502.198,114.516,h,concrete);
  for(let i=0;i<17;i++){
    const x=483.343+1.143*i;
    B(x-0.013,98.264,h-0.014,x+0.012,114.423,h+0.014,lead);
  }
  for(const x of [482.984,502.132])B(x-0.095,98.157,h-0.067,x+0.091,114.512,h+0.144,lead);
  for(const y of [98.239,114.436])B(482.876,y-0.08,h-0.046,502.221,y+0.087,h+0.133,lead);
  const walls=[[left,near,left,far],[left,far,right,far],[right,far,right,near],[right,near,left,near]];
  const H=44.362;
  for(const [i,[x,y,u,t]] of walls.entries()){
    const w=new Front(v(x,y),v(u,t)),d=w.width;
    zincPier(w,0,d,h-0.049,H,0.096,-0.267);
    const a=i%2?1.441:2.418,b=d-a;
    if(i===2){
      for(let j=1;j<6;j++){
        const z=h+(H-h)*j/6;
        w.ledge(0.081,d-0.082,z-0.015,z+0.022,0.091,0.124,lead);
      }
      continue;
    }
    w.ledge(a,b,h+0.322,H-0.296,0.082,0.157,reveal);
    for(let j=0;j<28;j++){
      const z=h+0.387+0.147*j;
      w.ledge(a,b,z,z+0.056,0.134,0.317,graphite);
    }
    for(let j=0;j<7;j++){
      const t=a+(b-a)*j/6;
      w.ledge(t-0.039,t+0.043,h+0.312,H-0.261,0.103,0.326,lead);
    }
  }
  B(left-0.016,near-0.046,H-0.237,right+0.036,far+0.081,H-0.056,concrete);
  for(let i=0;i<10;i++){
    B(left+0.233+i*1.214,near,H-0.066,left+0.261+i*1.214,far,H-0.044,lead);
  }
  for(let j=0;j<2;j++){
    const x=487.747+3.001*j,y=109.428;
    B(x-0.752,y-0.742,H-0.085,x+0.756,y+0.746,H+0.173,graphite);
    B(x-0.792,y-0.815,H+0.146,x+0.8,y+0.846,H+0.229,zinc);
    B(x-0.706,y-0.719,H+0.21,x+0.718,y+0.712,H+0.24,lead);
  }
  // Screened return duct and two service valves visible in plan.
  B(494.156,102.503,H-0.147,495.389,107.388,H+0.271,zinc);
  B(494.15,107.247,H-0.115,497.329,108.299,H+0.269,zinc);
  for(let j=0;j<6;j++){
    const y=102.731+j*0.842;
    B(494.13,y-0.026,H-0.074,495.404,y+0.029,H+0.298,lead);
  }
  for(const x of [489.705,492.893]){
    B(x-0.395,103.094,H-0.066,x+0.411,103.906,H+0.076,lead);
    pole(x,103.504,H+0.046,H+0.353,0.267,graphite);
    rod(v(x,103.504,H+0.341),v(x,103.504,H+0.513),0.391,zinc,12,0.062);
  }
}

export function morrisonHigh(){
  const faces=[
    new Front(v(480.749,98.217),v(480.749,114.183)),
    new Front(v(483.031,116.183),v(501.789,116.183)),
    new Front(v(504.082,114.183),v(504.082,98.217)),
    new Front(v(501.789,96.947),v(483.031,96.947)),
  ];
  B(485.156,99.768,base+0.328,499.71,113.13,ledge,graphite);
  B(483.049,97.115,base-0.298,501.749,116.116,base+0.038,lead);
  B(480.759,98.261,base-0.227,503.935,114.141,base+0.024,graphite);
  for (const [i,w] of faces.entries()){
    if(i%2)endWall(w);
    else sideWall(w,i===2);
    const next=faces[(i+1)%4];
    const wing=new Front(w.at(w.width,0),next.at(0,0));
    const W=wing.width;
    const rng=new Dice(i+58073);
    for(let j=0;j<levels;j++){
      const z=base+j*pitch;
      shaft(wing,0,W,z,z+pitch,-0.11,rng,true);
    }
    // Close the splay below and above the corner sash.
    wing.ledge(0,W,ledge-0.097,ledge+0.138,-2.525,0.178,lead);
    wing.ledge(0,W,base-0.239,base+0.03,-1.686,0.12,graphite);
    wing.ledge(0,W,ledge,cap,-3.289,-1.719,zinc);
  }
  commonRooms();
  plantRoof();
}
