// Samuel Bennett House, principal (north) elevation. The recessed
// porch and west service return precede the proposed extension.
import { B, M, V, group, turn, red, line, stroke, quad } from '../../robarts/sussex-detail.js';
import { zinc, bed, downlight } from '../../robarts/huron-detail.js';
import { sash, houseWall, treads, triangle, hip, pipe, meter, cedar, tar, sheet, drip } from './fabric.js';
import { white, cream, slate, umber, hung, frontDoor, numbered, serviceWall, rearDoor, utility } from './washington-parts.js';
import { stack, glassCap } from './washington-roof.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
const paint=red(0x949da1), side=red(0x898581), barge=new M(0xd4aa70,0.0218), doorPaint=new M(0x40454b,0.0218);
function veranda(f){
  treads(f,umber,cedar,false);
  for(let i=0;i<14;i++)B(0.37,-1.86+i*0.132,0.989,8.17,-1.853+i*0.132,0.995,umber);
  for(const x of [0.57,1.19,3.08,5.45,7.97]){
    B(x-0.183,-1.851,0.08,x+0.183,-1.49,1.916,paint);
    B(x-0.218,-1.897,1.916,x+0.218,-1.461,1.989,white);
    B(x-0.075,-1.76,1.988,x+0.075,-1.61,3.78,doorPaint);
    for(const z of [2.01,3.59,3.67])B(x-0.103,-1.79,z,x+0.103,-1.59,z+0.067,cream);
  }
  for(const [a,b] of [[0.57,1.19],[3.08,7.97]]){
    B(a,-1.695,1.144,b,-1.57,1.894,cream);
    for(let x=a;x<b;x+=0.131)B(x,-1.707,1.152,x+0.012,-1.694,1.893,side);
    B(a,-1.757,1.893,b,-1.554,1.951,umber);
  }
  for(const x of [0.583,7.97]){
    B(x-0.049,-1.68,1.14,x+0.049,0,1.896,cream);
    B(x-0.081,-1.68,1.896,x+0.081,0,1.956,umber);
  }
  for(const z of [3.71,3.83,3.92])drip(0.151,8.345,-1.66,z,0.32,0.097,white);
  hip(0.066,8.46,-2.09,0.046,4.11,4.806,1.338,7.223,-0.14,0,slate,slate,white);
  for(const x of [2.097,6.2])downlight(x,-0.81,3.954,2.44,2.3);
  for(const x of [0.327,8.17])pipe(x,-1.771,0.161,4.056,white);
}
function ridge(){
  // Intersecting gables. Cut the two valleys into the front slope so
  // the attic opening has no hidden roof plane through it.
  const v=(x,y,z)=>new V(x,y,z),a=v(-0.16,-0.21,5.01),b=v(8.57,-0.21,5.01),
    c=v(8.57,4.22,8.61),d=v(-0.16,4.22,8.61),p=v(1.91,-0.21,5.01),q=v(6.41,-0.21,5.01),
    tip=v(4.16,-0.21,8.61),t=v(4.16,4.22,8.61);
  for(const panel of [[a,p,t,d],[q,b,c,t],[p,tip,t,t],[tip,q,t,t],
    [d,c,v(8.57,8.65,5.01),v(-0.16,8.65,5.01)]]){
    const [l,r,u,w]=panel;
    quad(l,r,u,w,slate);
    for(let i=1;i<22;i++){
      const mix=(a,b)=>a.add(b.sub(a).scale(i/22));
      const j=mix(l,w),k=mix(r,u);
      line(j.x,j.y,j.z+0.003,k.x,k.y,k.z+0.003,0.014,zinc,4);
    }
  }
  for(const [s,e] of [[p,t],[q,t],[d,c],[tip,t]])line(s.x,s.y,s.z,e.x,e.y,e.z,0.069,zinc);
  for(const x of [1.91,6.41]){
    stroke(x,-0.263,5.01,4.16,8.61,0.204,barge,0.281);
    stroke(x,-0.297,4.91,4.16,8.51,0.06,cream,0.054);
  }
  for(const [x,h] of [[0,3],[8.39,1]])turn(x,h===3?8.44:0,h,()=>{
    for(const u of [-0.16,8.63])stroke(u,-0.186,5.007,4.219,8.608,0.164,white,0.225);
  });
}
export function glenCottage(){
  group('格伦莫里斯街15号 · 15 Glen Morris / Samuel Bennett House, cross gable and veranda');
  const f=westPorches.glen15;
  turn(f.x,f.y,2,()=>{
    const door=frontDoor(2.12,1.18,f.top,doorPaint,white,false);
    houseWall(0,8.39,0.04,5.02,paint,[door,hung(4.27,1.021,1.78,3.462,'slat'),
      hung(6.64,1.048,1.716,3.477,'parted')],1501);
    numbered(door,15,1,1);
    houseWall(3.16,5.16,5.02,6.901,paint,[sash(4.16,1.079,5.091,1.717,2,white,{drape:'curtain',rise:0.08})],1515);
    for(const [a,b,c] of [[1.91,3.16,3.16],[5.16,6.41,5.16]])
      quad(new V(a,0,5.012),new V(b,0,5.012),new V(c,0,6.902),new V(c,0,6.902),paint);
    triangle(4.16,0,6.899,1.014,1.71,paint);
    for(const x of [0.14,8.27])pipe(x,0,0.159,4.973,white);
    veranda(f);
    turn(8.39,0,1,()=>{
      serviceWall(0,8.44,5.02,side,[utility(2.89),utility(6.54,0.89)],1516);
      houseWall(2.09,6.35,5.02,6.79,side,[sash(3.21,0.897,5.09,1.549),sash(5.224,0.888,5.09,1.549)],1517);
      for(const [a,b,c] of [[0,2.09,2.09],[6.35,8.44,6.35]])
        quad(new V(a,0,5),new V(b,0,5),new V(c,0,6.795),new V(c,0,6.795),side);
      triangle(4.22,0,6.789,2.18,1.821,side);
      meter(1.17,0,0.825);pipe(0.24,0,0.173,5.035,white);
      for(const z of [1.17,1.39])line(1,-0.098,z,7.61,-0.098,z,0.027,zinc);
    });
    turn(0,8.44,3,()=>{
      serviceWall(0,8.44,5.02,paint,[utility(1.62),utility(5.38)],1518);
      triangle(4.22,0,5.01,4.32,3.601,paint);
    });
    turn(8.39,8.44,2,()=>serviceWall(0,8.39,5.039,paint,[utility(6.9)],1519));
    ridge();
    // Lower kitchen and narrower service tail.
    for(const [x,y,dir,w] of [[0,9.51,3,1.07],[8.39,8.44,1,1.07],[4.53,9.51,2,4.53],
      [4.53,16.38,3,6.87],[8.39,9.51,1,6.87],[8.39,16.38,2,3.86]])
      turn(x,y,dir,()=>serviceWall(0,w,3.63,side,w<2?[]:dir===2?[rearDoor(1.03),utility(2.825)]:[utility(2.04),utility(4.944)],1520+dir));
    sheet(0,8.44,8.41,9.61,3.695,tar);
    sheet(4.41,8.5,9.61,16.49,3.695,tar);
    stack(6.974,4.964,7.42,9.07,side,0.594,0.768);
    glassCap(5.985,12.41,1.04,1.821,3.692);
    B(1.19,-6.19,0.05,3.07,-3,0.166,cream);
    for(const x of [4.14,6.02])bed(x,-4.59,x+1.71,-2.36,0.246,0.583,50+x);
  });
}
