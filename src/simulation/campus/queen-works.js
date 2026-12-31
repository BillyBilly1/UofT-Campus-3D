// The two Ontario Line work areas are separate. Their centre lines use
// the road survey at each end. Keep the north/south Yonge crossing open.
import {intersections,armY} from './yonge-profile.js';

const j=intersections.find(o=>o.y===-1443.39);
const first=11.65, rim=4.16;
export const queenWorks=j.arms.map(a=>{
  const at=(d,b=0)=>[j.x+a.s*d,armY(j,a,a.s*d)+b];
  const cross=at(first);
  const edge=(side,d)=>at(d,rim*side);
  const fence=[
    at(first-.41,-rim-.126),at(a.length,-rim-.126),
    at(a.length,rim+.126),at(first-.41,rim+.126)
  ];
  const drums=[];
  for(const k of [-1,1])for(let i=0;i<3;i++)drums.push(at(10.3,k*(1.61+i*1.37)));
  const count=Math.ceil((a.length-first)/2.42);
  const walls=[-1,1].map(side=>{
    const [x,y]=edge(side,first),[u,t]=edge(side,a.length);
    const width=Math.hypot(u-x,t-y);
    const dir=[(u-x)*a.s/width,(t-y)*a.s/width];
    return {side,centre:[(x+u)/2,(y+t)/2],width,dir};
  });
  return {s:a.s,cross,fence,drums,walls,count};
});
