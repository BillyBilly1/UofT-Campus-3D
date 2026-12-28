// Rear face of the projecting west gable. Preserve the external footprint
// of the 16.141 m range. In the quad, the side wings face north on a
// different line. All window depths stop before the surveyed stone core.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, rod } from '../core/geometry.js';
import { Dice, place } from './design.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { finial, quarryGable } from './trail-stone.js';
import { stonework, opening, patina, grey, ash as limestone, bed } from './trinity/stone.js';

const field = grey, ash = limestone;
const string = bed, sill = new M(0xbcb5a5,.0212);
const shadow = new M(0x484139,.217), lead = new M(0x645f58,.295);
const bronze = new M(0x463d37,.332), oak = new M(0x7e5940,.0218);
const interiors = [0x574e47,0x4a433a,0x554c42,0x4a4140,0x453f38,0x4b493f,0x514e4b];

// Group the stone mullions slightly in front of the bronze casements. A
// single pane for each group avoids double blending at the frame edges.
function stoneWindow(c,half,z,h,divisions,depth,seed) {
  const l=c-half, r=c+half, span=2*half/divisions, d=-.096;
  const back=depth;
  const rng=new Dice(seed);
  const paper=new M(0xb4a895,.16);
  B(l-.094,-.137,z-.075,l+.049,back+.021,h+.091,ash);
  B(r-.049,-.137,z-.075,r+.094,back+.021,h+.091,ash);
  B(l,-.102,z-.096,r,back+.023,z+.044,string);
  B(l,-.061,h-.035,r,back+.023,h+.097,ash);
  face(new V(l,back,z),X.scale(r-l),Z.scale(h-z),new M(rng.pick(interiors),.15));
  face(new V(l,d,z),X.scale(r-l),Z.scale(h-z),glazing(z<4?shopPane:upperPane));
  for(let k=0;k<divisions;k++) {
    const a=l+k*span,b=a+span,m=(a+b)*.5;
    if(k>0) {
      B(a-.057,-.197,z-.078,a+.057,.024,h+.117,ash);
      B(a-.036,-.211,z-.033,a+.036,-.194,h+.067,sill);
    }
    B(a+.033,-.142,z+.089,b-.033,d+.018,z+.124,bronze);
    B(a+.019,-.139,h-.314,b-.014,d+.018,h-.288,bronze);
    B(m-.011,-.128,z+.035,m+.011,d+.008,h-.049,lead);
    if(rng.sample()<.382) {
      const bottom=h-(h-z)*rng.sample(.17,.69);
      face(new V(a+.054,.061,bottom),X.scale(span-.108),Z.scale(h-bottom),
        new M(rng.pick([0x928579,0x756958,0x6e665e,0x9a917d]),.14));
      B(a+.049,.041,bottom-.014,b-.049,.078,bottom+.015,bronze);
    }
    if(h-z>1.36 && k===seed%divisions) {
      const x=a+.124, v=z+.153;
      B(a+.042,back*.39,v-.042,b-.026,back-.006,v,oak);
      for(let j=0;j<5;j++) {
        const u=x+.054*j;
        const top=v+rng.sample(.171,.264);
        B(u,back*.57,v,u+.048,back-.023,top,new M(rng.pick([0x5c3130,0x746145,0x3a4a5d,0x434f43]),.122));
        B(u+.007,back*.56,v+.062,u+.041,back*.64,v+.074,paper);
      }
    }
  }
  for(const s of [-1,1]) {
    const t=c+s*half;
    B(t-.084,-.216,z-.061,t+.084,-.056,h+.091,ash);
    B(t-.049,-.223,z+.021,t+.049,-.203,h+.04,sill);
  }
  for(const v of [h+.025,z-.147]) {
    B(l-.154,-.231,v,r+.157,.096,v+.121,ash);
    B(l-.173,-.264,v+.119,r+.177,.041,v+.158,sill);
    B(l-.128,-.193,v-.024,r+.136,.019,v+.009,string);
  }
  if(h-z>1.3) {
    const v=h-.567;
    B(l,-.147,v,r,-.087,v+.051,bronze);
    if(seed%4===1)B(c-.24,back*.42,h-.152,c+.24,back*.71,h-.087,new M(0xffe3af,1.36));
  }
}

function wing(width,n,seed,rear=false,nook=false) {
  const stride=width/n;
  const depth=rear?.65:nook?.268:.312;
  const height=rear?14.279:12.715;
  const lights=[];
  for(let i=0;i<n;i++) {
    const c=(i+.5)*stride;
    const half=Math.min(stride*.317,1.327);
    for(let k=0;k<3;k++) {
      const z=2.061+3.363*k,h=z+2.205;
      const key=seed+i*5641+k*51673;
      lights.push(opening(c,half,z,h,half>1.05?3:2));
      stoneWindow(c,half,z,h,half>1.05?3:2,depth,key+9713);
    }
  }
  // Keep the original glazing and room depths, but follow the same
  // fractured beds as the adjoining north-facing section of the quad.
  stonework(0,width,.063,height,seed,lights,true,.094);
  B(-.04,-.26,height-.067,width+.039,.142,height+.013,patina);
  for(let x=.219;x<width-.02;x+=.637) {
    B(x-.066,-.234,height-.458,x+.066,.049,height-.218,bed);
    B(x-.082,-.259,height-.353,x+.082,.051,height-.223,ash);
  }
  for(const v of [.392,1.473,11.791,rear?13.971:12.346]){
    B(-.034,-.139,v,width+.031,.041,v+.185,string);
    B(-.062,-.196,v+.166,width+.061,.072,v+.267,ash);
    B(-.073,-.222,v+.244,width+.068,.027,v+.287,sill);
  }
  for(const p of [.147,width-.148]){
    B(p-.105,-.158,.194,p+.109,.082,height-.178,string);
    for(const z of [.315,1.45,5.113,8.477,11.713])B(p-.127,-.201,z,p+.129,.014,z+.197,ash);
  }
}

// One centred attic light in the gable, separate from the east wing
// dormer. Never send a shared dormer through the back of the gable wall.
function attic(c) {
  const base=12.457, top=13.744;
  B(c-1.198,-.39,12.123,c+1.198,-.018,base,string);
  B(c-1.175,-.379,base,c-.884,-.003,top,field);
  B(c+.884,-.379,base,c+1.175,-.003,top,field);
  B(c-1.163,-.371,top,c+1.163,-.014,14.028,ash);
  B(c-1.227,-.462,12.209,c+1.227,-.142,12.317,sill);
  place(new V(c,-.368),X,()=> stoneWindow(0,.919,base,top,3,.244,6591));
  quarryGable(c,-.508,2.479,.672,13.984,15.141,field);
  finial(c,-.451,15.016,.664);
}

function westBay() {
  const a=8.763*.5;
  wing(2*a,2,6182,true);
  attic(a);
  for(const s of [-1,1]) {
    const x=a+s*a;
    const u=x+s*.011, v=x-s*.183;
    B(u,-.071,.084,v,.992,14.274,field);
    B(u,-.199,14.107,v,.587,14.296,string);
    rod(new V(x,-.12,14.276),new V(a,-.12,18.575),.123,ash,7);
    rod(new V(x,.043,14.309),new V(a,.043,18.593),.132,lead,6);
    B(x-.116,-.241,.079,x+.123,.137,14.355,ash);
    for(const z of [.463,1.421,5.162,8.549,11.733,14.131])
      B(x-.154,-.276,z,x+.155,.184,z+.188,sill);
  }
  finial(a,-.079,18.517,1.141);
}

function dormer(x) {
  place(new V(x,-.264),X,()=>{
    B(-.994,-.079,12.606,.997,2.831,12.942,string);
    B(-.987,-.047,12.942,-.638,2.831,14.528,field);
    B(.651,-.047,12.942,.987,2.831,14.528,field);
    B(-.669,.318,12.942,.671,2.845,14.536,field);
    B(-.987,-.043,14.238,.985,.406,14.538,field);
    stoneWindow(0,.654,12.887,14.237,2,.212,6169);
    quarryGable(0,-.174,2.216,3.28,14.477,15.561,field);
    finial(0,-.211,15.427,.746);
  });
}

export function trinityWestCourt() {
  // The former five-bay wall passed through all three floors on the back
  // of the tower. Terminate each side at its real return.
  const centre=697.341, left=centre-8.763/2,right=centre+8.763/2;
  place(new V(right,288.411),X.scale(-1),westBay);
  place(new V(710.615,287.939),X.scale(-1),()=>{
    wing(710.615-right,2,2078);
    dormer(5.638);
    B(-.004,.018,.097,.196,.474,12.711,field);
  });
  place(new V(left,287.939),X.scale(-1),()=>{
    wing(left-689.685,1,2149);
    B(left-689.759,.082,.094,left-689.56,.475,12.717,field);
  });
}

// Thin returns follow the recessed west service court. Keep the surveyed
// recess open, and bring the flanking stone work back to it on both sides.
export function trinityWestReturns() {
  for(const [x,y,axis,w,n,key] of [
    [684.17,292.305,Y,9.391,3,6311],
    [689.237,292.421,X.scale(-1),5.210,2,6302],
    [684.135,301.503,X,2.457,1,6293],
    [686.946,301.397,Y,2.138,1,6278],
    [686.731,303.422,X,2.575,1,6254],
  ])place(new V(x,y),axis,()=>{
    wing(w,n,key,false,true);
    for(const p of [0,w])B(p-.073,.017,.063,p+.074,.364,12.735,field);
  });
  // Each strip of flashing follows its own ledge. A rectangular lid
  // across this concave run was visible above the dining porch.
  for (const [x,y,u,t] of [
    [683.842,292.216,684.331,301.688],
    [684.331,291.984,689.242,292.544],
    [684.331,301.381,687.053,303.644],
    [687.053,303.332,689.721,303.789],
  ]) B(x,y,12.607,u,t,12.727,lead);
  // Narrow return behind the projecting rooms on the court.
  place(new V(689.237,295.148),Y.scale(-1),()=>wing(2.74,1,6308,false,true));
  place(new V(690.049,295.151),X.scale(-1),()=>{
    stonework(0,.812,.063,12.721,6310,[],true,.094);
    B(-.06,-.168,12.554,.876,.139,12.729,patina);
  });
}
