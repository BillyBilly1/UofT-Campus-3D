// 31 Sussex. HPS figure 12. The only surviving slate tower. The flaring
// profile is carved by four projecting pediments. Each of the four hip
// rolls meets the next exactly at a corner of the closed metal cap.
import { B,V,M,X,Y,Z,face,turn,line,stroke,quad } from '../../robarts/sussex-detail.js';
import { iron,zinc } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,triangle,sash } from './fabric.js';
import { black,timber } from './sussex-chaine.js';

const charcoal=new M(0x373639,0.284),washed=new M(0x696866,0.173);
const sheet=new M(0x524f51,0.251),grey=new M(0x62615d,0.178);
const base=8.969,top=11.453,cap=11.526,c=1.431,d=2*c;
const lip=0.669,inner=c-lip,dormer=0.557;
const path=[
  [-0.323,0],[-0.207,0.131],[-0.101,0.263],[-0.012,0.394],[0.058,0.497],
  [0.129,0.623],[0.196,0.766],[0.252,0.933],[0.299,1.098],[0.338,1.267],
  [0.384,1.449],[0.43,1.646],[0.466,1.847],[0.493,2.061],[0.517,2.271],[0.532,top-base],
];
function slates(l,r,y,z,L,R,Y1,t,index){
  const n=Math.max(1,Math.round((r-l)/0.197));
  const low=(q,o=0)=>new V(l+(r-l)*q,y-o,base+z),high=(q,o=0)=>new V(L+(R-L)*q,Y1-o,base+t);
  const fish=index>=4&&index<11;
  const paint=fish&&(index===5||index===9)?grey:fish?washed:sheet;
  quad(low(0),low(1),high(1),high(0),black);
  for(let j=0;j<n;j++){
    const a=(j+0.029)/n,b=(j+0.968)/n;
    const u=low(a,0.014),v=low(b,0.014),p=high(a,0.012),q=high(b,0.012);
    if(fish) {
      const m=low((a+b)*0.5,0.039).sub(Z.scale(0.036));
      const A=u.add(new V(0,0.017,0.043)),B=v.add(new V(0,0.017,0.043));
      quad(A,B,q,p,paint);quad(A,m,B,B,paint);
    } else quad(u,v,q,p,paint);
  }
}
function slope(){
  for(let j=1;j<path.length;j++){
    const [y,z]=path[j-1],[v,t]=path[j];
    slates(y,c-dormer,y,z,v,c-dormer,v,t,j);
    slates(c+dormer,d-y,y,z,c+dormer,d-v,v,t,j);
    line(y,y,z+base,v,v,t+base,0.027,charcoal,5);
  }
  B(0.479,0.421,top-0.093,d-0.479,0.631,top+0.012,charcoal);
  B(0.431,0.397,top-0.043,d-0.432,0.625,top+0.041,black);
}
// The projecting sash stays square inside the broken pediment. Three
// tapered drops and two short returns hold the paired rake mouldings.
function dormerWindow(seed){
  const a=c-dormer,b=c+dormer,y=-0.327,h=10.944,peak=11.292;
  const light=sash(c,0.912,9.064,1.724,1,timber,{split:9.921,depth:0.109,room:0.845,fine:true});
  wall(a,b,base-0.032,h,timber,[light],seed,y);
  for(const x of [a,b]){
    B(x-0.034,y+0.021,base-0.001,x+0.041,0.566,h,charcoal);
    B(x-0.059,y-0.057,base+0.003,x+0.061,y+0.073,h+0.039,timber);
    B(x-0.082,y-0.081,h-0.317,x+0.083,y+0.122,h-0.257,black);
    B(x-0.079,y-0.173,h-0.158,x+0.081,y+0.136,h-0.059,black);
    line(x,y-0.083,h-0.257,x,y-0.177,h-0.078,0.053,charcoal,5);
    for(let j=4;j<14;j++){
      const [v,z]=path[j];
      B(x-0.041,y+0.039,z+base-0.026,x+0.046,v+0.049,z+base,black);
    }
  }
  // Close the gap between the short rear of the dormer roof and cap.
  B(a+0.003,0.448,h-0.067,b-0.002,0.544,top-0.037,charcoal);
  const r=0.761,u=y-0.216;
  for(const k of directions){
    const foot=c+k*r;
    const a=new V(foot,u,h),b=new V(c,u,peak);
    const deep=Y.scale(1.121);
    if(k<0)quad(a,b,b.add(deep),a.add(deep),charcoal);
    else quad(b,a,a.add(deep),b.add(deep),charcoal);
    stroke(foot,u,h,c,peak,0.127,timber,1.123);
    stroke(foot,u-0.024,h+0.077,c,peak+0.077,0.036,black,1.154);
    B(c+k*0.519-0.033,u-0.022,h-0.173,c+k*0.519+0.034,u+0.116,h+0.033,black);
  }
  triangle(c,u+0.049,h-0.081,r-0.067,peak-h,timber);
  B(c-0.045,u-0.057,h-0.027,c+0.044,u+0.04,peak-0.074,charcoal);
  B(c-0.058,u-0.063,h-0.017,c+0.053,u+0.049,h+0.043,black);
}
function crest(){
  // Continuous bottom rail, pierced lozenges, crosses and four tall
  // acanthus finials. Calibrated from the north and north-west photos.
  const y=inner+0.028,n=4,step=2*lip/n;
  line(inner,y,cap+0.047,d-inner,y,cap+0.047,0.017,black,6);
  for(let i=0;i<n;i++){
    const x=inner+(i+0.5)*step;
    for(const k of directions) {
      line(x,y,cap+0.061,x+k*0.127,y,cap+0.178,0.012,iron,4);
      line(x+k*0.127,y,cap+0.177,x,y,cap+0.291,0.012,iron,4);
      line(x+k*0.045,y,cap+0.158,x,y,cap+0.223,0.011,iron,4);
    }
    line(x,y,cap+0.226,x,y,cap+0.372,0.014,iron,5);
    line(x-0.044,y,cap+0.311,x+0.044,y,cap+0.311,0.015,iron,5);
  }
  line(inner,y,cap-0.027,inner,y,cap+0.719,0.022,black,6,0.012);
  line(inner,y,cap+0.593,inner,y,cap+0.787,0.049,black,6,0.006);
  for(const k of directions) {
    const loop=[[0.016,0.219],[0.065,0.367],[0.137,0.41],[0.169,0.331],[0.102,0.318]];
    for(let i=1;i<loop.length;i++){
      const [p,z]=loop[i-1],[q,h]=loop[i];
      line(inner+k*p,y,cap+z,inner+k*q,y,cap+h,0.014,black,4);
    }
    line(inner,y,cap+0.451,inner+0.157*k,y,cap+0.548,0.024,black,5,0.012);
    line(inner,y,cap+0.409,inner,y+0.107*k,cap+0.584,0.024,black,5,0.009);
  }
}
export function towerRoof(){
  const faces=[[0,0,0],[d,0,1],[d,d,2],[0,d,3]];
  for(const [x,y,k] of faces)turn(x,y,k,()=>{
    slope();
    dormerWindow(31072+k);
    crest();
  });
  B(0.45,0.45,top-0.062,d-0.45,d-0.45,top+0.012,black);
  B(0.497,0.494,top,d-0.491,d-0.499,cap,sheet);
  line(1.328,1.629,cap,1.328,1.629,cap+0.164,0.107,zinc,8);
  line(1.328,1.629,cap+0.164,1.328,1.629,cap+0.201,0.127,iron,8);
}
