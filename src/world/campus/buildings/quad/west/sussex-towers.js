// The condenser banks at 50 Sussex. The older brown deck and the newer
// silver stacks have different levels, clearances and feed connections.
// All plan coordinates refer to the same leaf-off ortho and HRDEM strip.
import { B,V,M,X,Y,turn,quad,line,face } from '../../robarts/sussex-detail.js';
import { zinc,intake } from '../../robarts/huron-detail.js';
import { largeFans,northFans } from './sussex-fans.js';

const liner=new M(0x303435,0.231),mesh=new M(0x4e5152,0.229),rib=new M(0x525e61,0.341);
const bright=new M(0xc5c7be,0.352),tin=new M(0x929793,0.314),cap=new M(0xd4d6cf,0.328);
const shell=new M(0xa79f94,0.283),bank=new M(0x81796f,0.322),stain=new M(0x6b6156,0.261);
const pipe=new M(0x7397a4,0.326),pipeEdge=new M(0x98b6bc,0.367),base=new M(0x83766b,0.0214);
const end=new M(0x564440,0.272),hat=new M(0x8b7060,0.0218),step=new M(0x9b9a92,0.334);
const alloy=new M(0x646e72,0.318),rail=new M(0xc5c1b4,0.325),hatch=new M(0x8a867f,0.336);
const water=new M(0x445059,0.301);
function fanCasing(x,y,big){
  const r=big?2.518:1.736,z=big?16.072:16.329,h=big?17.726:17.175;
  const floor=big?16.503:16.391,n=big?36:28;
  // A hollow, flared bell. Separate inner and outer surfaces allow a view
  // past the blades to the motor bed and the two submerged tie bars.
  const section=[
    [r+0.217,z-0.032,shell],[r+0.123,z+0.182,big?bank:tin],[r+0.104,h-0.092,big?shell:bright],
    [r+0.162,h-0.066,bright],[r+0.162,h,cap],[r-0.024,h,bright],
    [r-0.024,h-0.097,alloy],[r,floor,liner],
  ];
  for(let j=0;j<n;j++){
    const t=j*2*Math.PI/n,u=(j+1)*2*Math.PI/n;
    const p=(a,i)=>new V(x+Math.cos(a)*section[i][0],y+Math.sin(a)*section[i][0],section[i][1]);
    for(let i=1;i<section.length;++i)quad(p(t,i-1),p(u,i-1),p(u,i),p(t,i),section[i][2]);
    if(!(j%(big?3:4))){
      const a=t+0.015,c=p(t,2).sub(p(t,1));
      const q=new V(Math.cos(t)*0.012,Math.sin(t)*0.012,0);
      face(p(t,1).add(q),p(a,1).sub(p(t,1)),c,alloy);
    }
  }
  line(x,y,z-0.044,x,y,floor,r+0.024,liner,n);
  for(let i=-5;i<=5;i++){
    const b=r*i/5.89,s=Math.sqrt(r*r-b*b)*0.994;
    face(new V(x-s,y+b-0.021,floor+0.008),X.scale(2*s),Y.scale(0.042),mesh);
  }
  const brace=big?0.544:0.337;
  for(const k of [-brace,brace]){
    const reach=Math.sqrt(r*r-k*k)+0.065;
    B(x+k-0.049,y-reach,floor+0.015,x+k+0.049,y+reach,floor+(big?0.174:0.103),rib);
    if(big)B(x+k-0.082,y-0.411,floor+0.171,x+k+0.082,y+0.411,floor+0.231,zinc);
  }
  if(big){
    B(x-r-0.086,y-0.109,h-0.107,x+r+0.086,y+0.109,h-0.028,bright);
    B(x-0.333,y-0.203,h-0.062,x+0.333,y+0.203,h+0.086,cap);
    line(x,y,h-0.334,x,y,h-0.042,0.138,alloy,10);
  }
}
function coolingWall(length,bottom,deck,bays,older){
  const pitch=length/bays;
  B(0,0,bottom-0.278,length,0.443,deck,older?bank:tin);
  for(let i=0;i<bays;i++){
    const a=i*pitch,b=a+pitch;
    B(a+0.034,-0.062,bottom+0.097,b-0.031,0.019,bottom+1.801,liner);
    for(let j=0;j<12;j++){
      const q=bottom+0.183+j*0.133;
      face(new V(a+0.038,-0.168,q),X.scale(pitch-0.066),new V(0,0.124,0.106),older?bank:alloy);
    }
    B(a+0.036,-0.038,bottom+1.927,b-0.038,0.036,deck-0.115,older?shell:bright);
    B(a-0.052,-0.177,bottom-0.115,a+0.047,0.113,deck+0.042,older?stain:rib);
    if(i%2===0){
      const x=a+0.151;
      B(x-0.119,-0.149,9.379,x+0.117,0.181,bottom-0.071,alloy);
      B(x-0.22,-0.22,9.379,x+0.23,0.253,9.731,base);
    }
  }
  for(const h of [bottom+0.071,bottom+1.883,deck-0.113])
    B(0,-0.156,h-0.067,length,0.121,h+0.063,older?bank:tin);
}
function bankBox(x,y,u,v,bottom,z,older){
  const w=u-x,d=v-y;
  B(x+0.286,y+0.307,bottom-0.273,u-0.276,v-0.303,z,older?shell:bright);
  turn(x,y,0,()=>coolingWall(w,bottom,z,older?5:4,older));
  turn(u,y,1,()=>coolingWall(d,bottom,z,older?8:4,older));
  turn(u,v,2,()=>coolingWall(w,bottom,z,older?5:4,older));
  turn(x,v,3,()=>coolingWall(d,bottom,z,older?8:4,older));
  for(const a of [x+0.264,u-0.269])B(a-0.061,y-0.073,z-0.051,a+0.059,v+0.083,z+0.106,older?bank:tin);
  for(const b of [y+0.217,v-0.193,(y+v)/2])B(x-0.037,b-0.051,z-0.048,u+0.041,b+0.056,z+0.086,older?bank:tin);
  const n=older?9:6;
  for(let i=1;i<n;i++)face(new V(x+i*w/n,y+0.112,z+0.012),X.scale(0.023),Y.scale(d-0.224),older?bank:tin);
}
function walk(x,y,u,v,z,long){
  B(x,y,z-0.187,u,v,z,step);
  const w=u-x,d=v-y;
  if(long){
    for(const q of [x,u])B(q-0.051,y,z-0.24,q+0.053,v,z+0.08,alloy);
  }else{
    for(const q of [y,v])B(x,q-0.05,z-0.24,u,q+0.051,z+0.077,alloy);
  }
  if(long)for(let q=y+0.128;q<v-0.01;q+=0.137)face(new V(x,q,z+0.007),X.scale(w),Y.scale(0.037),rib);
  else for(let q=x+0.127;q<u-0.01;q+=0.137)face(new V(q,y,z+0.007),X.scale(0.037),Y.scale(d),rib);
}
function guard(x,y,u,v,z){
  const n=Math.ceil(Math.hypot(x-u,y-v)/1.456);
  for(let i=0;i<=n;i++){
    const a=x+(u-x)*i/n,b=y+(v-y)*i/n;
    B(a-0.029,b-0.028,z-0.092,a+0.029,b+0.028,z+1.073,rail);
  }
  for(const q of [z+0.574,z+1.073])line(x,y,q,u,v,q,0.031,bright,6);
}
function ladder(x,y,z){
  for(const k of [-0.346,0.346]){
    B(x-0.027,y+k-0.043,9.372,x+0.028,y+k+0.043,z+1.106,rail);
    for(let h=9.854;h<z;h+=1.618)B(x-0.359,y+k-0.038,h,x+0.021,y+k+0.038,h+0.063,rib);
  }
  for(let h=z-0.111;h>9.532;h-=0.291)line(x,y-0.346,h,x,y+0.346,h,0.024,zinc,5);
}
function feed(x,y,z,target,r){
  const bend=0.472,meet=z-bend;
  line(x,y,9.318,x,y,meet+0.04,r,pipe,12);
  line(x,y,9.379,x,y,9.592,r+0.129,rib,12);
  for(let i=0;i<5;i++){
    const t=i*Math.PI/10,u=t+Math.PI/10;
    line(x+bend*(1-Math.cos(t)),y,meet+bend*Math.sin(t),
      x+bend*(1-Math.cos(u)),y,meet+bend*Math.sin(u),r,pipeEdge,10);
  }
  line(x+bend-0.03,y,z,target,y,z,r,pipe,12);
  for(const q of [x+bend+0.162,target-0.307])
    line(q-0.056,y,z,q+0.062,y,z,r+0.051,bright,12);
  for(const h of [10.011,meet-0.554])line(x,y,h-0.069,x,y,h+0.067,r+0.043,tin,12);
}
function southernBank(){
  const z=16.072;
  bankBox(187.17,404.937,198.08,419.623,10.961,z,true);
  for(const [x,y] of largeFans)fanCasing(x,y,true);
  for(const x of [188.518,196.337])B(x-0.097,405.074,z-0.026,x+0.096,419.467,z+0.064,bank);
  walk(196.532,405.097,197.917,419.537,z+0.093,true);
  guard(197.891,405.096,197.891,418.134,z+0.093);
  guard(196.549,405.117,197.904,405.117,z+0.093);
  walk(187.446,405.137,188.472,419.512,z+0.118,true);
  guard(187.471,405.146,187.471,419.513,z+0.118);
  guard(187.493,419.436,189.161,419.436,z+0.118);
  ladder(198.363,418.863,z+0.107);
  feed(185.879,408.234,14.946,187.736,0.194);
  feed(185.137,415.631,15.137,187.728,0.224);
  for(const y of [406.142,409.608,413.892,417.166]){
    B(186.744,y-0.074,13.113,187.219,y+0.08,13.221,alloy);
    B(186.873,y-0.104,14.077,187.214,y+0.101,14.254,alloy);
  }
  line(186.843,405.701,13.332,186.843,419.147,13.332,0.161,pipe,10);
}
function northBanks(){
  const z=16.329;
  bankBox(188.937,421.944,196.44,430.182,11.174,z,false);
  bankBox(188.937,432.14,196.44,440.18,11.339,z,false);
  for(const [x,y] of northFans)fanCasing(x,y,false);
  walk(196.509,421.783,197.526,440.287,z+0.011,true);
  guard(197.526,421.793,197.526,430.462,z);
  guard(197.526,431.873,197.526,440.269,z);
  guard(196.376,440.171,197.523,440.171,z);
  ladder(197.797,431.13,z+0.019);
  for(const y of [421.941,430.203,432.137,440.137])
    guard(189.058,y,196.231,y,z);
  for(const x of [189.382,195.909])B(x-0.076,421.901,z-0.058,x+0.077,440.195,z+0.176,alloy);
  walk(189.197,430.184,196.548,432.123,z+0.064,false);
  guard(189.188,430.182,189.188,432.115,z);
  walk(189.297,419.438,190.611,422.037,z-0.037,true);
  guard(189.302,419.453,189.302,421.937,z-0.037);
  guard(190.591,419.453,190.591,421.937,z-0.037);
  // Two unequal runs from the western service floor join a common header.
  feed(184.953,426.666,14.51,188.967,0.197);
  feed(186.698,436.213,14.492,188.958,0.197);
  line(188.241,422.18,14.517,188.241,440.039,14.517,0.212,pipeEdge,12);
  for(const [x,y] of northFans){
    line(188.231,y,14.52,189.272,y,14.52,0.174,pipe,10);
    line(188.242,y-0.271,14.515,188.242,y-0.152,14.515,0.241,bright,12);
    B(188.046,y-0.049,14.198,188.958,y+0.048,14.304,alloy);
  }
}
function deckService(){
  // Shallow equipment screens and raised covers visible around the
  // cooling banks on the roof. Heights are estimated below the louvres.
  B(201.357,405.83,9.368,202.597,408.938,11.039,tin);
  B(201.259,405.765,10.996,202.659,408.996,11.112,bright);
  B(202.336,405.851,9.337,204.118,406.685,10.043,hatch);
  B(202.367,405.774,9.98,204.166,406.768,10.168,rail);
  turn(201.351,408.822,3,()=>intake(1.493,0,9.72,2.513,0.873,rib));
  for(const [x,y] of [[203.384,407.537],[203.226,411.881],[183.638,440.885]]){
    line(x,y,9.379,x,y,9.671,0.341,rib,12);
    line(x,y,9.663,x,y,10.014,0.224,alloy,12);
    line(x,y,10.011,x,y,10.131,0.338,bright,12,0.101);
  }
  for(const [x,y,w,d,h] of [[200.926,430.419,3.083,2.337,11.294],[182.148,412.944,2.411,2.229,10.776]]){
    B(x,y,9.347,x+w,y+d,h,end);
    B(x-0.088,y-0.071,h-0.04,x+w+0.084,y+d+0.074,h+0.087,hat);
    for(let u=x+0.109;u<x+w;u+=0.419)B(u-0.02,y-0.091,h+0.077,u+0.019,y+d+0.098,h+0.137,bank);
    intake(x+0.693,y,9.634,0.857,0.619,tin);
  }
  for(const [x,y,d] of [[183.749,431.524,1.486],[184.699,412.994,2.098],[202.522,418.46,2.271],[202.368,425.464,2.019]]){
    B(x,y,9.335,x+1.277,y+d,10.107,alloy);
    B(x-0.026,y-0.046,10.061,x+1.303,y+d+0.038,10.161,step);
    B(x+0.106,y+0.13,10.15,x+1.153,y+d-0.126,10.201,water);
    for(let b=y+0.16;b<y+d-0.11;b+=0.176)B(x+0.084,b,10.192,x+1.176,b+0.059,10.243,bright);
  }
}
export function chillerDeck(){
  southernBank();
  northBanks();
  deckService();
}
