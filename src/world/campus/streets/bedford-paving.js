// Paving behind St George station and along the Bloor service lane.
// Toronto Parking Lots 193, 11784, 12517, 12527 and EOR 6412 / 6325.
// The forks at the west end and the gate on the east barrier are distinct.
// Survey polygons and elevations are shared with the survey and player.
import {ShapeUtils,Vector2} from 'three';
import {v,quad,tri,rod,M} from '../buildings/bloor/detail.js';
import {block} from '../../../engine/geometry/context.js';
import {accessGrade} from '../../../simulation/campus/bedford-aisle.js';
import {bedfordCourts} from './bedford-courts.js';
import {mask,outside} from './axis/joins.js';

const lane=new M(0x5b5856,.0214), tar=new M(0x575555,.0213);
const apron=new M(0x827e77,.0214),stone=new M(0xb4afa6,.0214);
const curb=new M(0x86817b,.0214), joints=new M(0x6c6660,.0214);
const stripe=new M(0xe2e0d7,.121), steel=new M(0x686964,.37);
const finishes={station:lane,front:apron,entry:stone,edge:stone,divider:curb,
  rim:curb,path:stone,footgate:apron,gate:tar,aisle:tar,east:tar,return:tar,
  slope:tar,outlet:tar};
function rises(name,points){
  return name==='station'&&points.every(([,y])=>y>=763.538);
}
const faces=bedfordCourts.map(([name,height,points])=>{
  const ramp=rises(name,points);
  const top=points.map(([x,y])=>v(x,y,ramp&&y>765?.177:height??accessGrade(y)));
  const cells=ShapeUtils.triangulateShape(points.map(([x,y])=>new Vector2(x,y)),[]);
  const hi=Math.max(...points.map(p=>p[1]));
  const lo=Math.min(...points.map(p=>p[1]));
  return {name,top,lo,hi,cells,ramp};
});
// Normalise directed edges before clipping the common grass and path.
// The main lot is concave, so passing its outline to a convex clipper
// would leave the pavement and verge in the wrong arms of its entrance.
const cuts=faces.filter(f=>f.hi>749.72&&f.top.every(p=>p.x<718))
  .flatMap(({top,cells})=>cells.map(([i,j,k])=>mask([top[i],top[j],top[k]])));
const approach=faces.find(f=>f.ramp);
const entry=[mask(approach.top[0].sub(approach.top[1]).cross(approach.top[2].sub(approach.top[1])).z<=0?
    approach.top:approach.top.slice().reverse())];
export function arthurVerge(grass){
  outside([v(225.15,749.72,.082),v(717.108,749.72,.082),
    v(717.108,828.13,.082),v(225.15,828.13,.082)],grass,cuts);
}
export function arthurWalk(l,r,y,z,mat){
  const t=y===763.538?765.779:y+2.234;
  outside([v(l,y,z),v(r,y,z),v(r,t,z),v(l,t,z)],mat,entry);
}
function pavement(){
  for(const {name,top,cells,ramp} of faces){
    const m=finishes[name];
    for(const [i,j,k] of cells)tri(top[i],top[j],top[k],m);
    if(name!=='divider'&&name!=='rim'&&name!=='path'&&!ramp)continue;
    // Only the retaining faces rise above the adjacent paving.
    const area=top.reduce((s,p,i)=>{
      const q=top[(i+1)%top.length];
      return s+p.x*q.y-p.y*q.x;
    },0);
    for(let i=0;i<top.length;i++){
      let a=top[i],b=top[(i+1)%top.length];
      if(area<0)[a,b]=[b,a];
      if(ramp){
        if(Math.abs(a.y-b.y)<.01)continue;
        quad(a,b,v(b.x,b.y,.202),v(a.x,a.y,.202),joints);
        continue;
      }
      const h=name==='path'&&Math.min(a.y,b.y)>755?.112:.149;
      quad(v(a.x,a.y,h),v(b.x,b.y,h),b,a,joints);
    }
  }
}
// Stall rows follow the oblique property lines in the 2025 orthophotos.
// The measured drive between the medians and the accessible hatches stays
// empty. No changes to vehicle, tram or character generation.
function stripes(){
  function line(x,y,a,b,t=.078){
    const k=.5*t/Math.hypot(a-x,b-y),dx=(y-b)*k,dy=(a-x)*k;
    quad(v(x-dx,y-dy,.154),v(a-dx,b-dy,.154),
      v(a+dx,b+dy,.154),v(x+dx,y+dy,.154),stripe);
  }
  function row(x,y,a,b,n,length){
    const l=Math.hypot(a-x,b-y),u=(y-b)/l*length,w=(a-x)/l*length;
    for(let j=0;j<=n;j++){
      const p=x+(a-x)*j/n,q=y+(b-y)*j/n;
      line(p,q,p+u,q+w);
    }
  }
  row(710.468,724.014,716.294,724.067,2,2.836);
  row(719.09,730.17,729.831,730.24,3,-5.23);
  for (const [x,y] of [[711.418,725.997],[712.577,726.213],[715.2,726.199]])
    line(x-.417,y-.59,x+.417,y+.59,.088);
  row(783.16,707.927,854.111,707.146,27,5.05);
  row(778.055,726.102,808.831,725.063,12,-4.925);
  row(809.295,724.994,839.033,722.789,12,-4.963);
  row(839.223,722.749,862.31,722.478,9,-4.945);
}
function barrier(){
  // The rail separates the lot from the lower curved access on its south
  // and east sides. Keep a pedestrian break at y 712.002 to 714.143. The offset
  // of the steel from the street edge is inferred. All posts remain solid.
  const runs=[
    [[842.46,706.564],[852.329,706.386],[858.92,706.318],[862.563,706.536],
      [864.66,707.232],[866.317,708.498],[867.517,709.971],[868.545,711.88]],
    [[868.854,714.251],[869.243,718.313],[869.48,721.211]]
  ];
  for(const run of runs){
    for(let i=1;i<run.length;i++){
      const [x,y]=run[i-1],[a,b]=run[i];
      const n=Math.ceil(Math.hypot(a-x,b-y)/2.38);
      for(let j=i===1?0:1;j<=n;j++){
        const p=x+(a-x)*j/n,q=y+(b-y)*j/n;
        rod(v(p,q,.178),v(p,q,.741),.041,steel,8);
        block(p-.043,q-.043,p+.043,q+.043);
      }
      rod(v(x,y,.69),v(a,b,.69),.057,steel,8);
      const count=Math.ceil(Math.hypot(a-x,b-y)/.28);
      for(let j=1;j<=count;j++){
        const u=x+(a-x)*(j-.5)/count,t=y+(b-y)*(j-.5)/count;
        const w=Math.abs(a-x)/(2*count)+.052,h=Math.abs(b-y)/(2*count)+.052;
        block(u-w,t-h,u+w,t+h);
      }
    }
  }
}
export function bedfordPaving(){
  pavement();
  stripes();
  barrier();
}
