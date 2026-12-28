// 3.24, walking east. The raised planter wall ends just before the
// six handrails. Metal returns at both ends turn toward the lower step.
import { M,B,v,rod,pole,letters,segment,quad } from '../../park-east/common.js';
import { wellesley56 as q,flightTop as h,southEdge,eastEdge,bayStairs,courtEnd,columns,rows } from '../../../../../simulation/campus/quad-wellesley.js';
import { tooth,grain,precast,dark,rubber,aluminium,fixture } from './bay-office.js';
const pink=new M(0xa47670,.0214),joint=new M(0x704e4a,.0214),nosings=new M(0xc9a798,.0214),
  granite=new M(0x956f64,.0216),paving=new M(0xac9587,.0216),steel=new M(0xb1afaa,.63),
  leaf=new M(0x4c6838,.0217),young=new M(0x849645,.0217),flower=new M(0xb93453,.0217),
  grey=new M(0x968372,.0216),lamp=new M(0xd5c9ac,1.03);
function handrail(x,y,east){
  const at=(k,z)=>east?v(x-k*q.tread,y,z):v(x,y+k*q.tread,z);
  const run=(a,b)=>rod(at(...a),at(...b),.034,steel,7);
  for(const i of [.45,5.5,11.385]){
    const z=q.base+q.rise*Math.min(q.count,Math.ceil(i));
    pole(at(i,0).x,at(i,0).y,z-.018,z+.036,.088,steel,8);
    run([i,z],[i,h+.938-q.rise*Math.max(0,q.count-i-.47)]);
  }
  const path=[[.45,q.base+1.039],[.45,q.base+1.103],[.54,q.base+1.151],[9.24,h+.917],[9.62,h+.951],[11.08,h+.951],[11.29,h+.933],[11.385,h+.872]];
  for(let i=1;i<path.length;i++)run(path[i-1],path[i]);
}
function stairs(east){
  const f=east?segment([bayStairs.start,courtEnd],[bayStairs.start,9.03]):segment([29.29,q.start],[12.667,q.start]);
  for(let k=0;k<q.count;k++){
    const z=q.base+(k+1)*q.rise,d=-k*q.tread;
    f.ledge(0,f.width,-.137,z,d-q.tread,d,pink);
    f.panel(.014,f.width-.013,z-.036,z-.024,d+.002,joint);
    for(const x of [.013,.054,.095])f.ledge(.012,f.width-.012,z-.004,z+.004,d-x-.018,d-x,nosings);
    for(let i=1;i<=7;i++)f.ledge(i*f.width/8-.004,i*f.width/8+.004,z-.161,z+.006,d-q.tread+.002,d+.006,joint);
  }
  for(const k of (east?bayStairs:q).rails)handrail(east?bayStairs.start:k,east?k:q.start,east);
}
function planter(fine){
  B(-.537,-.295,0,.537,.295,.719,dark);
  B(-.556,-.314,.658,.556,.314,.735,rubber);
  for(let k=0;k<5;k++)pole((k-2)*.181,0,.719,.921,.202,leaf,6,.157);
  if(!fine)return;
  for(let i=0;i<13;i++){
    const t=2*Math.PI*i/13,x=.424*Math.cos(t),y=.224*Math.sin(t);
    const a=v(x*.73,y*.64,.831),b=v(x*1.454,y*1.768,.677+.081*Math.cos(t*3));
    const c=v(x-.074*Math.sin(t),y+.068*Math.cos(t),1.007),d=v(x+.085*Math.sin(t),y-.096*Math.cos(t),.954);
    quad(a,c,b,d,young);quad(d,b,c,a,leaf);
    pole(x,y,.901,1.012+.052*Math.sin(t*3),.061,flower,5,.035);
  }
}
export function gardenOrders(){
  for(const x of [1.718,3.29,6.197,8.515,10.74,11.868])fixture(planter,x,-4.388,h,0,1.012,1.026,34);
  for(let k=0;k<5;k++)fixture(planter,28.357,2.408+k*1.132,h,Math.PI*.5,.936,1.068,34);
}
function fence(f,vertical){
  const w=f.width,n=Math.ceil(w/1.617);
  for(let j=0;j<=n;j++)rod(f.at(w*j/n,h),f.at(w*j/n,h+1.108),.031,steel,6);
  for(const z of [.486,1.09])rod(f.at(0,h+z),f.at(w,h+z),.034,steel,7);
  if(vertical)for(let j=1;j<72;j++)rod(f.at(w*j/72,h+.045),f.at(w*j/72,h+1.084),.014,steel,5);
}
function address(){
  const f=segment([12.667,q.start],[.032,q.start]);
  f.ledge(0,f.width,-.15,h-.018,-3.681,-.069,joint);
  for(let i=0;i<8;i++){
    const a=f.width*i/8,b=f.width*(i+1)/8;
    f.ledge(a+.005,b-.005,-.156,h-.426,-.221,-.005,granite);
    f.ledge(a+.004,b-.004,h-.398,h,-.393,.032,granite);
  }
  letters(f,'56 WELLESLEY ST W',2.537,h-.321,4.676,.246,.051,rubber);
  for(const x of [1.12,6.19,11.346]){
    f.ledge(x-.194,x+.191,.677,.923,-.052,.026,steel);
    f.panel(x-.159,x+.158,.698,.904,.029,dark);
    for(let k=0;k<4;k++)f.ledge(x-.141,x+.141,.716+.045*k,.725+.045*k,.026,.041,aluminium);
  }
  fence(segment([12.548,q.start+.184],[.146,q.start+.184]));
  fence(segment([.139,q.start+.187],[.139,.172]),true);
  fence(segment([29.173,9.021],[29.173,southEdge+.066]),true);
  B(29.054,southEdge,-.118,29.326,9.037,h+.014,granite);
  B(eastEdge,courtEnd-.118,.049,bayStairs.start,courtEnd+.121,h+.057,granite);
  fence(segment([24.746,courtEnd],[bayStairs.start,courtEnd]),true);
}
function bayWalk(){
  // A continuous sidewalk to the older Bay paving and the garage.
  const chalk=new M(0xacaaa6,.0214),seam=new M(0x7b7572,.0214);
  B(28.892,-5.53,-.136,32.779,59.187,.179,chalk);
  B(27.836,courtEnd,-.133,28.907,51.691,.177,chalk);
  for(let i=1;i<39;i++){
    const y=-5.517+i*1.658;
    B(y<9.03?29.243:y<courtEnd?30.403:y<51.67?28.069:28.892,y,.17,32.777,y+.012,.181,seam);
  }
  B(31.668,-5.481,.173,31.679,59.164,.181,seam);
  B(28.974,-5.164,.176,29.311,-4.137,.201,dark);
  for(let j=0;j<13;j++)B(28.987,-5.143+j*.079,.191,29.303,-5.127+j*.079,.208,aluminium);
}
export function terrace(){
  bayWalk();
  B(.039,southEdge,-.132,eastEdge,courtEnd,h-.035,joint);
  B(.036,southEdge,-.134,29.29,9.031,h-.004,paving);
  B(24.518,9.018,-.095,eastEdge,courtEnd,h-.004,paving);
  B(.041,q.start,-.11,12.667,southEdge,h-.003,paving);
  for(let j=0;j<20;j++)B(.144+j*1.489,southEdge,h-.016,.156+j*1.489,2.856,h,grey);
  for(let j=0;j<16;j++)B(24.76,southEdge+j*1.546,h-.019,27.008,southEdge+j*1.546+.014,h,grey);
  stairs(false);stairs(true);address();
  for(const y of rows)for(const x of columns){
    if(y>1&&y<50&&x>1&&x<27)continue;
    const z=y>courtEnd?.105:h-.073;
    B(x-.441,y-.432,z,x+.437,y+.428,7.528,grain);
    for(const s of [-1,1]){
      B(x-.51,y+s*.398-.087,z,x+.51,y+s*.398+.085,7.523,precast);
      B(x+s*.395-.094,y-.514,z,x+s*.395+.089,y+.514,7.522,tooth);
      B(x+s*.171-.092,y-.475,z,x+s*.171+.087,y+.472,7.52,precast);
    }
  }
  for(let i=0;i<18;i++)B(.179+i*1.533,.102,7.44,.209+i*1.533,2.654,7.511,dark);
  for(const x of [3.472,7.721,11.879,16.02,21.962,25.161])pole(x,1.54,7.421,7.512,.136,lamp,9);
}
