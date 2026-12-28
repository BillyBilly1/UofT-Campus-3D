// 655 Spadina. West elevation and chamfer from SimonP's view from
// Glen Morris. Black door, transom, signpost, lamps and stepped arch
// from the Jackman Law photograph of Downtown Legal Services.
import { B,M,turn,red,arch,line,stroke } from '../../robarts/sussex-detail.js';
import { cut,entry,sign,guard,downlight,bed,iron,zinc } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,segment,drip,treads,wedge,sideGuard,cellar } from './fabric.js';
import { white,rain } from './washington-parts.js';
import { archRing,boxCooler } from './sussex-leads.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
export const f=westPorches.fasken;
export const brick=red(0xa95437), orange=red(0xb85e3d), archClay=red(0x924833);
export const jamb=new M(0x393534,0.0218), black=new M(0x242428,0.0218);
export const pink=new M(0xc29278,0.0212), sandstone=new M(0xad8874,0.0214);
const mortar=new M(0xc19b80,0.0212), blue=new M(0x213a61,0.153), card=new M(0xe5e6df,0.179);
const glass=new M(0xe1e0ce,1.156);
export const cornice=7.976, span=12.662;
export const cutLine=[[9.527,0],[9.984,-0.621],[10.769,-1.174],[11.294,-1.112],
  [12.956,0.546],[13.738,1.578],[13.123,2.719],[span,3.123]];
export function foot(a,b){
  const n=Math.max(1,Math.ceil((b-a)/0.763));
  for(let i=0;i<3;i++){
    const z=0.079+i*0.272;
    for(let j=0;j<n+i%2;j++){
      const s=(b-a)/n,l=a+Math.max(0,(j-0.5*(i%2))*s),r=Math.min(b,l+s-(j===0&&i%2?0.5*s:0));
      if(r>l+0.024)B(l+0.008,-0.063,z,r-0.009,0.082,z+0.26,(j+i)%3?sandstone:pink);
    }
  }
  drip(a,b,0,0.895,0.087,0.114,pink);
}
function soldiers(a,b,z){
  const n=Math.ceil((b-a)/0.108);
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n;
    B(x+0.006,-0.029,z,x+(b-a)/n-0.005,0.026,z+0.219,i%3?orange:archClay);
  }
}
function archHead(g){
  archRing(g.x,g.r,g.z,g.rise,0.182,orange,mortar,false);
  drip(g.x-g.r-0.054,g.x+g.r+0.054,0,g.low-0.127,0.147,0.061,sandstone);
}
export function unit(c,w,tall=false){
  const cutout=cut(c,w,tall?5.146:1.763,tall?6.878:3.717,{trim:black,split:tall?5.919:2.729,
    rise:w>1?0.59:0.359,depth:0.182,use:'study',room:2.459,drape:tall?null:'slat'});
  return cutout;
}
function blackWindow(c,bottom,top,w,drape){
  return cut(c,w,bottom,top,{trim:black,split:0,depth:0.159,drape,room:2.311,use:'study',bar:0.049});
}
function divider(x,z,h){
  B(x-0.036,0.092,z,x+0.036,0.174,h,black);
  B(x-0.021,0.066,z,x+0.022,0.136,h,jamb);
}
function leaded(c,w,h,z){
  for(const k of directions){
    const x=c+k*(w/2-0.282);
    divider(x,z,h);
    for(const s of [0.321,0.689]){
      const t=z+s*(h-z);
      B(Math.min(x,c+k*w/2),0.107,t,Math.max(x,c+k*w/2),0.182,t+0.028,jamb);
    }
  }
}
function reveal(){
  const cx=5.219,r=1.175;
  const port=cut(cx,r*2,f.top,3.223,{rise:1.079});
  const upper=[unit(4.219,0.654,true),unit(5.262,0.663,true),unit(6.316,0.682,true)];
  const left=unit(1.779,1.933,true),lower=blackWindow(1.759,1.728,4.146,1.964,'slat');
  const right=blackWindow(8.069,1.721,4.15,1.799,'reed');
  wall(0,9.527,0.051,cornice,brick,[lower,left,{...port,empty:true},...upper,right],6553);
  for(const p of [left,...upper])archHead(p);
  for(const k of directions)divider(left.x+k*0.476,left.low,left.z);
  boxCooler(1.782,6.518,0.631,0.445);
  leaded(lower.x,1.964,4.146,1.728);leaded(right.x,1.799,4.15,1.721);
  for(const [a,b] of [[0,cx-r],[cx+r,9.527]]){
    foot(a,b);
    drip(a,b,0,1.411,0.048,0.071,archClay);
    drip(a,b,0,4.664,0.043,0.066,orange);
  }
  for(const p of [lower,right]){
    const a=p.x-p.r-0.137,b=p.x+p.r+0.137;
    B(a,-0.066,4.147,b,0.063,4.437,pink);
    drip(a,b,0,4.398,0.094,0.045,sandstone);
  }
  soldiers(0.682,2.903,4.527);soldiers(0.682,2.903,4.769);
  soldiers(0.668,2.944,7.607);
  arch(cx,-0.008,port.z,r,port.rise,0.228,f.rear+0.024,orange,false,16,brick);
  archRing(cx,r,port.z,port.rise,0.233,orange,mortar,false);
  wedge(cx,-0.118,4.257,0.103,0.185,0.414,sandstone,0.144);
  for(const k of directions){
    const u=cx+r*k;
    turn(u,k<0?0:f.rear,k<0?1:3,()=>wall(0,f.rear,f.top,port.z,brick));
    const x=u+k*0.196;
    B(x-0.224,-0.083,3.198,x+0.224,f.rear,3.306,pink);
    B(x-0.202,-0.048,3.11,x+0.193,f.rear,3.197,sandstone);
    const lamp=cx+k*0.903;
    line(lamp,1.043,3.029,lamp,0.874,3.029,0.141,glass,10);
    line(lamp,0.874,3.029,lamp,0.769,3.029,0.141,glass,10,0.024);
  }
  sign('655',6.692,-0.028,2.712,0.344,0.118,black);
  turn(0,f.rear,0,()=>{
    const leaf=entry(cx,1.094,f.top,3.863,{trim:black,wood:true,depth:0.147,split:3.353});
    const panes=[cx-0.757,cx+0.757].map(x=>cut(x,0.349,f.top+0.048,3.856,
      {trim:black,split:3.348,depth:0.141,use:'study'}));
    wall(cx-r,cx+r,f.top,4.386,brick,[...panes,leaf],6556);
    B(cx-0.294,0.068,1.863,cx+0.289,0.114,1.943,rain);
    B(cx-0.137,0.114,2.759,cx+0.143,0.121,3.011,card);
    for(let i=0;i<4;i++)B(cx-0.098,0.109,2.831+i*0.029,cx+0.097,0.114,2.838+i*0.029,blue);
    B(cx-1.178,-0.042,3.884,cx+1.179,0.024,4.228,mortar);
    for(let i=0;i<10;i++)B(cx-1.169+i*0.241,-0.057,3.888,cx-1.151+i*0.241,-0.006,4.206,sandstone);
    downlight(cx,-0.432,4.274,2.814,3.182);
  });
  B(2.867,-0.071,4.014,3.782,0.027,4.483,white);
  B(2.891,-0.088,4.131,3.758,-0.064,4.459,blue);
  sign('CLINICAL LEGAL',3.331,-0.098,4.321,0.731,0.087,white);
  sign('EDUCATION',3.331,-0.098,4.202,0.571,0.079,white);
}
function turret(){
  for(let i=1;i<cutLine.length;i++){
    const v=cutLine[i-1],q=cutLine[i];
    segment(...v,...q,w=>{
      const opening=i===2||i===4||i===6;
      const holes=[];
      const u=w/2,r=i===4?1.196:Math.min(w-0.228,0.651);
      if(opening){
        holes.push(blackWindow(u,1.739,4.121,r,i===4?'slat':'reed'),
          blackWindow(u,5.081,7.382,r,i===4?null:'parted'));
        if(i===4)holes.push(cellar(u,1.031,0.257,0.483,2,black));
      }
      wall(-0.004,w+0.004,0.042,cornice,orange,holes,6546+i);
      if(i!==4)foot(0,w);
      else{
        foot(0,u-0.547);foot(u+0.547,w);
        drip(u-0.591,u+0.591,0,0.784,0.106,0.19,pink);
        for(const t of [3.738,6.993]){
          B(u-r/2,0.097,t,u+r/2,0.196,t+0.052,jamb);
          boxCooler(u,t+0.016,0.633,0.372);
        }
      }
      for(const t of [4.118,7.381])B(-0.04,-0.076,t,w+0.038,0.087,t+0.257,pink);
      for(const z of [4.431,4.668])soldiers(0,w,z);
      drip(-0.039,w+0.041,0,7.746,0.134,0.146,jamb);
      B(-0.038,-0.106,7.875,w+0.048,0.047,cornice,black);
      if(opening)for(const z of [1.619,4.967])drip(u-r/2-0.062,u+r/2+0.064,0,z,0.142,0.095,sandstone);
    });
  }
}
function placard(){
  turn(9.643,-2.48,0,()=>{
    for(const k of directions)B(k*0.634-0.039,-0.043,0.116,k*0.634+0.039,0.059,2.229,rain);
    for(const [z,t] of [[0.372,0.571],[0.608,1.917],[1.949,2.292]]){
      B(-0.588,-0.066,z,0.588,0.053,t,card);
      B(-0.602,-0.081,z,0.602,0.058,z+0.023,zinc);
    }
    sign('UNIVERSITY OF',0,-0.084,2.165,0.582,0.052,blue);
    sign('TORONTO',0,-0.084,2.011,0.698,0.128,blue);
    sign('DOWNTOWN LEGAL SERVICES',0,-0.086,1.432,1.098,0.095,blue);
    sign('FACULTY OF LAW',0,-0.086,1.262,0.741,0.098,blue);
    sign('655 SPADINA AVE',0,-0.086,0.443,0.711,0.063,blue);
    stroke(0.094,-0.086,0.922,0.419,0.922,0.025,blue);
    for(const k of directions)stroke(0.419,-0.086,0.922,0.317,0.922+k*0.087,0.024,blue);
  });
}
function forecourt(){
  treads(f,jamb,jamb);
  B(f.a,f.front,0.111,f.b,0,f.top-0.126,brick);
  const [_,c,width]=f.flights[0];
  for(const [a,b] of [[f.a,c-width/2],[c+width/2,f.b]]){
    guard(a,b,f.front,f.top,0.844,jamb,0.103);
    B(a-0.054,f.front-0.063,f.top+0.78,b+0.056,f.front+0.062,f.top+0.897,black);
    for(const u of [a,b])B(u-0.074,f.front-0.075,f.top,u+0.071,f.front+0.076,f.top+0.926,jamb);
  }
  for(const x of [f.a,f.b])sideGuard(x,f.front,0,f.top,jamb,0.847);
  for(const [a,b] of [[0.283,2.663],[7.738,10.604]]){
    bed(a,-2.362,b,-0.563,0.243,0.602,a<3?237:241);
    for(let u=a;u<b;u+=0.108)B(u,-2.863,0.121,u+0.024,-2.845,0.833,iron);
    for(const z of [0.228,0.684])B(a,-2.877,z,b,-2.841,z+0.037,iron);
  }
  drive(c-width/2-0.161,-3.683,c+width/2+0.133,-2.143,0.154,1);
  placard();
}
export function faskenFront(){reveal();turret();forecourt();}
