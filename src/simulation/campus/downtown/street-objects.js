import { treeBed } from './tree-beds.js';
import { tramMasts } from '../../../world/campus/downtown/streets/track-masts.js';
import { DistrictIndex } from './spatial.js';
import { streetSurface } from './surfaces.js';
import { fixtureFoot,jamesCourt } from './fixtures.js';
import { stop,panels,furniture,treeFoot,westTree } from './soho.js';
import { groves } from '../../../world/campus/downtown/streets/groves.js';
import { stations } from '../../../world/campus/downtown/streets/stations.js';

// Poles and rings can be passed on either side. A transit shelter is three
// separate narrow walls and a seat, leaving both halves of its front open.
function create(){
  const index=new DistrictIndex();
  for(const [kind,[x,y,dx,dy,style,model]] of [...stations,...furniture,['oak',[...westTree,1,0]],['soho',[stop.x,stop.y,stop.dx,stop.dy]]]){
    const base=fixtureFoot(x,y);
    const height=({ring:1.026,rack:.987,hydrant:1.165,bin:1.136,bench:.937,pillar:2.56,notice:2.34,
                   ad:2.58,news:1.285,shelter:2.659})[kind]??9;
    const shape={kind,base:base-.08,top:base+height+.035};
    function rect(l,b,r,t){
      const at=(u,d)=>[x+dx*u-dy*d,y+dy*u+dx*d];
      index.polygon([[at(l,b),at(r,b),at(r,t),at(l,t)]],shape,.251);
    }
    if(kind==='light'&&jamesCourt(x,y)){
      // The eight-sided base ring is wider than the upper shaft.
      const ring=Array.from({length:8},(_,k)=>{
        const u=.188*Math.cos(Math.PI*k/4),d=.188*Math.sin(Math.PI*k/4);
        return [x+dx*u-dy*d,y+dy*u+dx*d];
      });
      index.polygon([ring],shape,.251);
    }else if(kind==='soho')for(const p of panels)rect(...p);
    else if(kind==='shelter'){
      const w=/long|double|large|expanded/i.test(model)?2.693:1.997;
      rect(-w,.522,w,.626);
      rect(-.91,.013,.91,.409);
      for(const s of [-1,1])rect(s*w-.043,-.514,s*w+.043,.59);
    }else{
      const [w,t]=({
        ring:[.224,.042],rack:[.91,.158],hydrant:[.21,.17],bin:[.461,.283],
        bench:[.982,.315],pillar:[.477,.114],notice:[.293,.11],
        ad:[.66,.115],news:[.66,.115],signal:[.112,.11],dual:[.112,.11]
      })[kind]||[.123,.123];
      rect(-w,-t,w,t);
    }
  }
  // Flush openings leave room around the trunk. A standing concrete
  // container has a second footprint only up to its coping.
  for(const [x,y,dx,dy,,dbh,height,env] of groves){
    if(env==='Tree Container'){
      const bed=treeBed(x,y,dbh,env);
      if(bed?.planter){
        const {l,w,z,t}=bed;
        const ring=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,k])=>{
          const u=s*(l+.035),v=k*(w+.038);
          return [x+dx*u-dy*v,y+dy*u+dx*v];
        });
        index.polygon([ring],{kind:'planter',base:z-.125,top:t+.018},.248);
      }
    }
    const base=treeFoot(x,y)??streetSurface(x,y)??.137;
    const r=Math.min(.426,Math.max(.051,dbh>0?dbh*.005:.122));
    const footprint=[];
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5;
      footprint.push([x+r*Math.cos(a),y+r*Math.sin(a)]);
    }
    index.polygon([footprint],{kind:'tree',base:base-.13,top:base+Math.max(2.82,height)},.248);
  }
  for(const [id,x,y,role] of tramMasts){
    const r=role&2?.141:.194;
    const base=Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]);
    index.polygon([base],{kind:"tram",id,base:.068,top:8.391},.245);
  }
  return index;
}
let objects;
export function streetBlocked(x,y,previous){
  return (objects??=create()).intersects(x,y,.229,previous);
}
