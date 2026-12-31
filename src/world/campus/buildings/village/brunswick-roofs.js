import {ShapeUtils,Vector2} from 'three';
import {B,v,tri,quad,rod,Front,metal,zinc,ash,limestone,light,bronze,reveal} from '../park-east/common.js';
import {opening} from '../survey/lab-fittings.js';
import {courses,ivory,pine} from './brunswick-masonry.js';

// Original rings include the kitchen wings, steps between attached
// houses and the sides of the polygonal bay windows. Intersect each
// triangle with the surveyed ridge and the edge of the back slope, so
// the roof meets the wall even on a slanted or clipped edge.
function profile(p,lot){
  const [side,drop,run,rise,back]=lot.pitch;
  const d=({east:q=>p.right-q.x,west:q=>q.x-p.left,north:q=>p.top-q.y,south:q=>q.y-p.bottom})[side];
  const z=p.height-drop;
  const t=q=>d(q);
  const surface=q=>z+Math.max(0,rise*Math.min(t(q)/run,(back-t(q))/(back-run)));
  const slices=rise?[run,back]:[];
  return {surface,z,t,slices};
}
function span(a,b,t,cut){
  return a.add(b.sub(a).scale((cut-t(a))/(t(b)-t(a))));
}
function clipped(poly,threshold,t,below){
  const good=q=>below?t(q)<=threshold:t(q)>=threshold;
  const pts=[];
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length];
    if(good(a))pts.push(a);
    if(good(a)!==good(b))pts.push(span(a,b,t,threshold));
  }
  return pts;
}
function face(a,b,c,m){
  if(b.sub(a).cross(c.sub(a)).len()>1e-7)tri(a,b,c,m);
}
export function foldedCap(p,lot){
  const {surface,t,slices}=profile(p,lot);
  const lift=q=>v(q.x,q.y,surface(q));
  for(const indices of ShapeUtils.triangulateShape(p.p.map(q=>new Vector2(q.x,q.y)),[])){
    const draw=part=>{
      const nodes=part.map(lift);
      for(let k=2;k<nodes.length;k++)face(nodes[0],nodes[k-1],nodes[k],lot.roof);
    };
    let piece=indices.map(i=>p.p[i]);
    for(const cut of slices){
      draw(clipped(piece,cut,t,true));
      piece=clipped(piece,cut,t,false);
    }
    draw(piece);
  }
}
export function terrace(f,p,i,base,lot){
  const {surface,z,t,slices}=profile(p,lot);
  const w=f.width,a=f.o,b=f.at(w,0),edges=[a,b];
  const mat=lot.colour[i]||lot.skin;
  if(z>base)courses(f,base||-.086,z,lot.floors,mat,lot.windows[i],lot.frame,!lot.street.has(i));
  for(const cut of slices)if((cut-t(a))*(cut-t(b))<0)edges.push(span(a,b,t,cut));
  edges.sort((l,r)=>l.sub(a).len()-r.sub(a).len());
  for(let j=1;j<edges.length;j++){
    let l=edges[j-1],r=edges[j];
    const low=Math.max(base,z);
    if(surface(l)<low&&surface(r)<low)continue;
    if((surface(l)-low)*(surface(r)-low)<0){
      const q=span(l,r,surface,low);
      if(surface(l)<low)l=q;else r=q;
    }
    const la=v(l.x,l.y,low),ra=v(r.x,r.y,low),lh=v(l.x,l.y,surface(l)),rh=v(r.x,r.y,surface(r));
    face(ra,la,lh,mat);
    face(ra,lh,rh,mat);
    if(lh.sub(rh).len()>.28){
      const q=f.n.scale(.118),up=v(0,0,.042),down=v(0,0,-.098);
      quad(lh.add(up),rh.add(up),rh.add(q),lh.add(q),metal);
      quad(rh.add(q).add(down),lh.add(q).add(down),lh.add(q),rh.add(q),lot.frame);
      quad(lh.add(down),lh.add(q).add(down),rh.add(q).add(down),rh.add(down),ash);
    }
  }
  if(lot.street.has(i)&&w>1.076){
    const x=.113;
    if(lot.drain.has(i)){
      rod(f.at(x,.321,.103),f.at(x,surface(a)+.011,.103),.046,zinc,6);
      rod(f.at(x,.326,.103),f.at(x,.183,.301),.042,zinc,6);
    }
    if(!slices.length){
      f.ledge(0,w,z-.289,z-.118,-.047,.159,lot.frame);
      for(let j=.164;j<w-.09;j+=.445)f.ledge(j-.056,j+.056,z-.409,z-.208,-.041,.117,light);
    }
  }
}
function rake(f,x,z,r,h,d,width,mat){
  const a=f.at(x,z,d),b=f.at(r,h,d);
  const l=b.sub(a).cross(f.n).unit().scale(width);
  const depth=f.n.scale(-.102);
  quad(a,b,b.add(l),a.add(l),mat);
  quad(a,b,b.add(depth),a.add(depth),mat);
  quad(a.add(l),b.add(l),b.add(l).add(depth),a.add(l).add(depth),mat);
}
// Street dormers and cross gables have a separate pair of roof planes.
// The ridge runs back into the through-roof at the street's real pitch.
function gable(f,x,width,rise,h,lot,offset){
  const d=.173+offset;
  const g=new Front(f.at(x-width/2,0,d),f.at(x+width/2,0,d)),w=g.width,c=w/2;
  const spring=h+Math.min(.91,rise*.362),peak=h+rise;
  const lintel=spring+.2;
  const l=c-Math.min(.446,w*.178),r=2*c-l;
  const back=-lot.pitch[2]-.16-offset;
  const lightTop=Math.min(spring,lintel-.246),lightBase=h+.071;
  const fascia=lot.frame;
  opening(g,0,w,h-.091,spring,l,r,lightBase,lightTop,lot.skin);
  reveal(g,l,r,lightBase,lightTop,{plane:-.141,depth:.744,frame:fascia,divisions:w>3.56?2:1,blind:false,sill:false});
  g.ledge(l-.089,r+.089,lightBase-.076,lightBase,-.142,.109,limestone);
  face(g.at(w,spring),g.at(0,spring),g.at(c,peak),fascia);
  g.ledge(.011,w-.011,spring-.087,spring+.037,-.024,.132,light);
  for(const [u,b] of [[-.182,0],[w+.182,w]]){
    const v0=g.at(u,spring-.086,.23),v1=g.at(c,peak+.093,.23);
    const t0=g.at(u,spring-.086,back),t1=g.at(c,peak+.093,back);
    if(!b)quad(v1,v0,t0,t1,lot.roof);else quad(v0,v1,t1,t0,lot.roof);
    const e=g.at(b,spring),k=g.at(b,spring,back);
    if(!b)quad(e,k,g.at(b,h,back),g.at(b,h),lot.skin);
    else quad(k,e,g.at(b,h),g.at(b,h,back),lot.skin);
    rake(g,u,spring-.125,c,peak+.077,.245,b?.133:-.133,ivory);
    rake(g,b+.048*(b?-1:1),spring-.139,c,peak-.182,.052,b?.063:-.063,lot.frame===ivory?pine:ivory);
  }
  face(g.at(0,spring,back),g.at(w,spring,back),g.at(c,peak,back),lot.skin);
  quad(g.at(0,h,back),g.at(w,h,back),g.at(w,spring,back),g.at(0,spring,back),lot.skin);
  for(let i=0;i<7;i++){
    const a=Math.PI*(.074+i*.141);
    rod(g.at(c,spring+.094,.122),g.at(c+Math.cos(a)*Math.min(.572,c*.49),spring+.116+.427*Math.sin(a),.122),.017,ivory,4);
  }
  g.ledge(c-.041,c+.041,peak-.336,peak+.149,.073,.185,fascia);
}
export function trimRoof(p,lot){
  const {surface,z}=profile(p,lot);
  const axis=i=>new Front(p.p[i],p.p[(i+1)%p.p.length]);
  for(const [i,x,w,r,offset=0] of lot.gables)gable(axis(i),x,w,r,z,lot,offset);
  for(const [i,x,d,run=.61] of lot.stacks){
    const f=axis(i),h=surface(f.at(x,0,-d))+.956;
    f.ledge(x-run/2,x+run/2,h-1.582,h,-d-.244,-d+.244,lot.skin);
    // Close the fourth side of the stack. Front.ledge emits the other three.
    const rev=new Front(f.at(x+run/2,0,-d-.244),f.at(x-run/2,0,-d-.244));
    rev.panel(0,run,h-1.582,h,0,lot.skin);
    for(const y of [h-.228,h-.103])f.ledge(x-run/2-.068,x+run/2+.068,y,y+.09,-d-.288,-d+.288,limestone);
    for(const a of [x-run*.235,x+run*.235])rod(f.at(a,h,-d),f.at(a,h+.194,-d),.083,bronze,7);
  }
  for(const [i,c,d,w,depth] of lot.lights){
    const f=axis(i),h=surface(f.at(c,0,-d));
    f.ledge(c-w/2,c+w/2,h-.044,h+.136,-d-depth/2,-d+depth/2,metal);
    for(let x=c-w/2+.044;x<c+w/2-.254;x+=.614)
      f.ledge(x,Math.min(c+w/2-.056,x+.573),h+.13,h+.181,-d-depth/2+.042,-d+depth/2-.046,zinc);
  }
}

