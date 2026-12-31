// OSM 263299833 is the private approach to the park. It ends north
// of the through laneway 83331100 (Toronto Lane Edge 27326).
import {branchSections} from './axis-joins.js';

const join=[1636.43,-573.8], gate=[1636.01,-601.68];
const through=[
  [1615.17,-514.25],[1617.64,-566.72],[1624.7,-572.65],join,[1696.4,-572.8],
];
export const sheardWidth=2.76;
export const laneWest=1642.77, laneEast=1646.65;
const w=sheardWidth;
const main=branchSections([['McGill',w,through]])[0].spans;
export const drive=branchSections([['McGill service',w,[join,gate]]])[0].spans[0];
export const sheardArms=[...main,drive];
const cross=(u,t)=>u.x*t.y-u.y*t.x;
export function corner(s,d,z){
  const arm=main[s<0?2:3],a=arm.p(0,-d,z),u=arm.p(arm.length,-d,z).sub(a);
  const b=drive.p(0,s*d,z),t=drive.p(drive.length,s*d,z).sub(b);
  return a.add(u.scale(cross(b.sub(a),t)/cross(u,t)));
}
export function apronPoint(x,d,z){
  const arm=main[3],a=arm.p(0,-d,z),u=arm.p(arm.length,-d,z).sub(a);
  return a.add(u.scale((x-a.x)/u.x));
}
export function sectionPoint(i,at,d,z){
  if(i===4&&!at)return corner(Math.sign(d),Math.abs(d),z);
  if(d<0&&i===2&&at)return corner(-1,-d,z);
  if(d<0&&i===3&&!at)return corner(1,-d,z);
  const arm=sheardArms[i];
  return arm.p(at*arm.length,d,z);
}
export const apron=(()=>{
  const p=(k,s)=>drive.p(drive.length+k,s*4.58,.261);
  return [p(0,-1),p(3.96,-1),p(3.96,1),p(0,1)];
})();

// Compile each clipped cross section once, not at every player step.
// Keep the asymmetric T shoulders and the taper at the public lane.
const bands=[];
function add(points,z){
  const u=points.map(p=>p.x),v=points.map(p=>p.y);
  bands.push({z,l:Math.min(...u),r:Math.max(...u),b:Math.min(...v),t:Math.max(...v),
    edges:points.map((p,i)=>{
      const q=points[(i+1)%points.length];
      return [p.x,p.y,q.x-p.x,q.y-p.y];
    })});
}
add([corner(-1,w,0),corner(1,w,0),main[3].p(0,w,0)],.212);
for(let i=0;i<sheardArms.length;i++){
  const p=(at,d)=>sectionPoint(i,at,d,0);
  const band=(a,b,z)=>add([p(0,a),p(1,a),p(1,b),p(0,b)],z);
  band(-w,w,.212);
  band(-2.941,-w,.281);
  band(w,2.941,.281);
  band(-4.58,-2.941,.261);
  band(2.941,4.58,.261);
}
add(apron,.261);
const outer=apronPoint(laneWest,4.58,0).y,inner=apronPoint(laneWest,w,0).y;
const slope=(apronPoint(laneEast,w,0).y-inner)/(laneEast-laneWest);
export function sheardLevel(x,y){
  if(x<1610||x>1697||y< -606||y> -514)return;
  if(x>=laneWest&&x<=laneEast){
    const h=y-slope*(x-laneWest);
    if(h>=outer&&h<=inner)return .201+.011*(h-outer)/(inner-outer);
  }
  next:for(const band of bands){
    if(x<band.l||x>band.r||y<band.b||y>band.t)continue;
    for(const [a,b,dx,dy] of band.edges)
      if(dx*(y-b)-dy*(x-a)< -1e-8)continue next;
    return band.z;
  }
}
