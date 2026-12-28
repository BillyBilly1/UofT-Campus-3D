// Varsity Pavilion. Aluminium panel returns, facade joints, stadium gates
// and column heads are dimensioned from the track and entrance photos.
import { M,B,v,X,Y,Z,rod,quad,place,pair,panel,emitter } from '../bloor/detail.js';
import { plate,segment } from '../park-east/common.js';
import { boardForm,faceBrick,exposedAggregate } from '../../../../engine/materials/masonry.js';
import { fit } from '../quad/core/fittings.js';
import { beam } from '../varsity-materials.js';

export const masonry=new M(0x963c2d,faceBrick),redBrick=new M(0x9e4734,faceBrick),
  cast=new M(0xbcb7ac,boardForm), base=new M(0x9d9b92,boardForm), stone=new M(0xbdb6aa,exposedAggregate),
  joint=new M(0x655f5a,.28), concrete=new M(0x9f998f,.0214), membrane=new M(0xa29d96,.0213),
  white=new M(0xcacaca,.431), zinc=new M(0x686e76,.476),steel=new M(0x7c7e84,.492),
  frame=new M(0xbdc2c4,.487),inox=new M(0xd1d3cf,.539),panels=new M(0xbec1c4,.436),
  lead=new M(0x404853,.419), navy=new M(0x1a2b52,.32),blue=new M(0x21398a,.438),chip=new M(0x343641,.414),
  black=new M(0x1c1e24,.354), cavity=new M(0x303030,.0213),chalk=new M(0xe1dfd6,.326),
  vision=new M(0xabbcc3,-7),clear=new M(0xc4d4d8,-6),railGlass=new M(0xb3ced3,-8), tube=new M(0xffefdc,1.483);
export function facade(a,b,build){
  const d=v(...b).sub(v(...a));
  place(v(...a),d.unit(),()=>build(d.len()));
}
export function slab(p,z,h,m,side=m){
  plate(p,z,m,true);
  plate(p,h,m);
  for(let i=0;i<p.length;i++){
    const f=segment(p[i],p[(i+1)%p.length]);
    f.panel(0,f.width,z,h,0,side);
  }
}
export function perimeter(p,z,h,d,w,m) {
  for(let i=0;i<p.length;i++){
    const f=segment(p[i],p[(i+1)%p.length]);
    f.ledge(-w/3,f.width+w/3,z,h,d-w,d,m);
  }
}
function strip(fine){
  B(-.569,-.114,-.058,.569,.114,.038,zinc);
  B(-.514,-.086,-.093,.514,.086,-.052,tube);
  if(fine){
    for(const k of pair){
      B(-.567,k*.092-.014,-.103,.567,k*.092+.014,.026,steel);
      B(k*.512-.023,-.095,-.099,k*.512+.024,.096,.037,frame);
    }
  }
}
export function downlight(x,y,z,lit=true,yaw=0){
  fit(strip,v(x,y,z),yaw,1,1,32);
  if(lit)emitter(v(x,y,z-.157),6.783,18.4,0xffe5bc,3);
}
function cap(fine){
  rod(v(0,0,-.166),v(0,0,-.019),.264,cast,12,.289);
  B(-.253,-.24,-.041,.253,.24,.046,steel);
  if(fine)for(const s of pair)for(const t of pair){
    const a=v(.209*s,.193*t,.037);
    rod(a,a.add(Z.scale(.049)),.018,lead,6);
  }
}
export function col(x,y,z,r=.233){
  rod(v(x,y,.065),v(x,y,z-.117),r,cast,18);
  rod(v(x,y,.125),v(x,y,.265),r+.032,base,16);
  rod(v(x,y,.246),v(x,y,.27),r+.034,steel,16);
  fit(cap,v(x,y,z),0,r/.232,1,31);
}
function infill(fine) {
  // One typical two-metre welded panel. Both LODs remain perforated.
  const n=fine?16:12;
  for(let i=0;i<n;i++){
    const x=2*(i+.5)/n;
    B(x-.012,-.012,.194,x+.012,.012,1.616,black);
    if(fine)B(x-.009,-.017,.239,x+.009,-.011,.304,zinc);
  }
}
export function fencing(a,b,gate=false) {
  const u=v(...a),t=v(...b).sub(u),n=Math.max(1,Math.round(t.len()/2.09)),width=t.len()/n;
  const d=t.unit(),yaw=Math.atan2(d.y,d.x);
  for(let i=0;i<=n;i++){
    const p=u.add(d.scale(width*i));
    B(p.x-.037,p.y-.037,.114,p.x+.037,p.y+.037,1.719,black);
    B(p.x-.054,p.y-.054,1.682,p.x+.054,p.y+.054,1.741,lead);
    B(p.x-.091,p.y-.091,.152,p.x+.091,p.y+.091,.218,lead);
    if(i===n)continue;
    fit(infill,p,yaw,width/2,1,33);
    const q=p.add(d.scale(width));
    for(const z of [.303,1.513,1.621])beam(p.add(Z.scale(z)),q.add(Z.scale(z)),.054,.058,black);
    if(gate){
      beam(p.add(Z.scale(.347)),q.add(Z.scale(1.488)),.045,.046,lead);
      for(const z of [.33,.775,1.189])rod(p.add(Z.scale(z)),p.add(Z.scale(z+.132)),.057,steel,7);
    }
  }
}
