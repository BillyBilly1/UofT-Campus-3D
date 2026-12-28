// Views through the tall Ferguson Hall sashes. Photo references are
// the UC dining banner and the Arts & Science virtual tour interior.
// The occupied spaces are kept empty of people per the world settings.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X,Y,Z } from '../../../simulation/campus/coordinates.js';
import { B, rod, pole, ring, front } from '../core/geometry.js';
import { Dice, emitter } from './design.js';

const pi=Math.PI;
const pair=[-1,1];
const v=(x,y,z)=>new V(x,y,z);
const oak=new M(0x8a5736,0.0218),edge=new M(0x583524,0.0218);
const trim=new M(0xab7954,0.0218), sill=new M(0xd3bf9d,0.0212);
const plaster=new M(0xd5caba,0.173), rug=new M(0x776c56,0.178);
const metal=new M(0x403c34,0.498),brass=new M(0xc19451,0.634);
const bulb=new M(0xffe7c2,1.591);
const dark=new M(0x382820,0.0218);

function chandelier(x,y,z){
  pole(x,y,z-0.067,z,0.214,sill,12);
  pole(x,y,z-1.275,z,0.019,brass,6);
  for (const [d,r,h] of [[1.054,0.136,0.147],[1.192,0.096,0.289],[1.466,0.213,0.099],[1.56,0.078,0.176]])
    pole(x,y,z-d-h,z-d,r,brass,9);
  const p=(i,r,d)=>v(x+Math.cos(i*pi/4)*r,y+Math.sin(i*pi/4)*r,z-d);
  for(let i=0;i<8;i++){
    const a=p(i,0.646,1.393);
    rod(p(i,0.11,1.453),p(i,0.455,1.617),0.021,brass,5);
    rod(p(i,0.455,1.617),a,0.021,brass,5);
    rod(a,a.add(Z.scale(0.047)),0.11,brass,7,0.129);
    rod(a.add(Z.scale(0.036)),a.add(Z.scale(0.189)),0.041,bulb,6,0.032);
    if(i%2===0)rod(a,p(i,0.118,1.029),0.017,brass,4);
  }
  emitter(v(x,y,z-1.051),5.177,3.991,0xffdda5,2);
}

// Backs turn with the chairs. The cut-outs between rails keep the line
// of the tables visible through successive rows of seating.
function seat(x,y,z,dir,push){
  const cy=y+dir*push;
  const back=cy+dir*0.198;
  B(x-0.202,cy-0.214,z+0.399,x+0.202,cy+0.216,z+0.458,edge);
  for (const s of pair){
    const a=x+s*0.173;
    B(a-0.02,back-0.024,z,a+0.02,back+0.024,z+0.898,oak);
    const u=cy-dir*0.176;
    B(a-0.018,u-0.018,z,a+0.018,u+0.018,z+0.423,oak);
  }
  B(x-0.196,back-0.025,z+0.747,x+0.196,back+0.025,z+0.914,oak);
  for(const t of [-1,0,1])B(x+t*0.086-0.013,back-0.016,z+0.445,x+t*0.086+0.013,back+0.016,z+0.771,oak);
}
function table(x,y,z,rng){
  B(x-1.065,y-0.469,z+0.696,x+1.065,y+0.469,z+0.751,edge);
  B(x-1.063,y-0.468,z+0.746,x+1.063,y+0.468,z+0.766,new M(rng.tint(0xb3885f,0.097),0.0218));
  for(const s of pair){
    const a=x+s*0.784;
    B(a-0.046,y-0.041,z,a+0.046,y+0.041,z+0.712,metal);
    B(a-0.062,y-0.411,z,a+0.062,y+0.411,z+0.049,metal);
    for (let i=-1;i<=1;i++)seat(x+i*0.684,y,z,s,rng.sample(0.565,0.784));
  }
}
export function greatRoom(l,r,a,b,floor,h){
  const rng=new Dice(888515);
  const y=b-0.436,c=(a+b)/2,n=13,dx=(r-l-0.892)/n;
  const z=h-0.492;
  B(l+0.019,a+0.431,z,r-0.431,b-0.384,h-0.213,plaster);
  B(l+0.016,a+0.424,floor-0.021,r-0.393,b-0.431,floor+0.026,rug);
  for(const [level,d,m] of [[floor,0.143,edge],[1.421,0.112,trim],[z-0.372,0.195,trim],[z-0.252,0.277,sill],[z-0.139,0.365,plaster]]){
    B(l+0.024,y-d,level,r-0.431,y+0.021,level+0.131,m);
    B(l+0.017,a+0.411,level,l+d,y+0.018,level+0.128,m);
    if(level>z-0.411)B(l+0.013,a+0.226,level,r-0.331,a+0.43+d,level+0.129,m);
  }
  for(let i=0;i<n;i++){
    const x=l+0.435+dx*i;
    B(x,y-0.071,floor+0.026,x+dx,y+0.042,z-0.346,new M(rng.tint(0x996644,0.087),0.0218));
    for(const u of [x+0.054,x+dx-0.079]) B(u-0.072,y-0.184,floor,u+0.072,y-0.047,z-0.299,trim);
    const door=(i===1||i===6||i===11);
    const m=x+dx/2;
    B(m-0.963,y-0.147,door?floor:1.841,m+0.963,y-0.068,4.57,edge);
    B(m-0.899,y-0.153,door?floor:1.928,m+0.899,y-0.119,4.495,door?dark:oak);
    if(door){
      for(const h of [3.761,3.866,4.634])B(m-1.086,y-0.243,h,m+1.086,y-0.072,h+0.096,trim);
      B(m-0.041,y-0.189,floor,m+0.041,y-0.143,3.768,trim);
      front(m,y-0.198,3.913,1.716,0.529,new M(0x7b654c,0.37941));
    }
    B(x+0.236,y-0.136,4.966,x+dx-0.241,y-0.063,z-0.686,trim);
    B(x+0.284,y-0.147,5.021,x+dx-0.284,y-0.121,z-0.736,oak);
  }
  for(let j=0;j<5;j++){
    const x=l+5.681+(r-l-5.681)*(j+0.5)/5;
    for (const s of pair) {
      B(x+1.884*s-0.684,a+0.379,floor,x+1.884*s+0.684,a+0.501,z-0.341,oak);
      B(x+1.483*s-0.114,a+0.404,floor,x+1.483*s+0.114,a+0.597,z-0.31,trim);
      B(x+1.332*s-0.053,a+0.419,levelSeat,x+1.332*s+0.053,a+0.524,6.573,edge);
    }
    B(x-1.416,a+0.421,floor,x+1.416,a+0.499,1.378,oak);
  }
  for(let j=-2;j<=2;j++){
    const mid=c+j*2.184;
    B(l+0.017,mid-1.087,floor,l+0.175,mid+1.087,z-0.275,oak);
    for (const s of pair)B(l+0.162,mid+1.007*s-0.052,floor,l+0.282,mid+1.007*s+0.052,z-0.218,trim);
  }
  for(let i=0;i<4;i++)for(const s of pair){
    const x=l+5.672+i*8.328,y=c+s*2.986;
    for (const t of pair){
      B(x-1.394,y+t*0.953-0.036,z-0.034,x+1.394,y+t*0.953+0.036,z+0.041,sill);
      B(x+t*1.355-0.039,y-0.952,z-0.038,x+t*1.355+0.039,y+0.952,z+0.052,sill);
    }
    chandelier(x,y,z);
  }
  for(let i=0;i<4;i++){
    const x=l+6.448+i*7.695;
    ring(v(x,c,z-0.043),X,Y,0.336,0.045,sill,16);
    pole(x,c,z-0.061,z-0.018,0.289,edge,16);
  }
  for(let j=-1;j<=1;j++){
    for(let i=0;i<7;i++)table(l+6.132+3.781*i,c+3.118*j+rng.sample(-0.084,0.084),floor+0.022,rng);
  }
}
const levelSeat=1.348;
