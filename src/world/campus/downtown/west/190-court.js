// 190 John. The terrace is a real change of level over a garage, with
// an entry from the lower passage next to Cayley Lane. Heights are from
// the filtered 2023 returns on either side of each wall.
import {ShapeUtils,Vector2} from 'three';
import {M,B,Z,v,tri,quad,div,rod,rodZ,beam,span,plate,pi,tau} from './craft.js';
import {Tree} from '../../landscape/grove.js';
import {Plane,Linden,Oak} from '../../landscape/tree-sites.js';
import {within} from './block-plan.js';
import {aptTrees,aptUV,aptLot,aptTreePoint,aptYardTrees,aptPaving,
  aptYardSurface as garden,aprons,yardStair,yardDeck,yardBeds,planterHeight} from './190-plan.js';
import * as c from './190-kit.js';

const drive=new M(0x908a80,.0213),joint=new M(0x5e5347,.0213),stucco=new M(0xa49380,.0213),
  oldSand=new M(0x94795f,.0212),cast=new M(0xb49880,.0214),panel=new M(0x999289,.0212),
  weathered=new M(0x927e67,.0214),chalk=new M(0xbeb1a2,.0214),soil=new M(0x533f2f,.0213),
  cover=new M(0x93866e,.0213),grit=new M(0x74716a,.0213),dark=new M(0x48423b,.37);
const leaves=[0x607038,0x485b2c,0x72803e,0x3f4f2b,0x556c37,0x647f44].map(k=>new M(k,.0217));
const brick=[0xb78868,0xc18f70,0xb27f60,0xb28269,0xbc896c,0xbb8b6c].map(k=>new M(k,.0212));
const top=(p,d=0)=>v(...p,garden(...p)+d);
function clip(poly,axis,e,dir){
  const out=[];
  for(let j=0;j<poly.length;j++){
    const p=poly[j],q=poly[(j+1)%poly.length],a=(p[axis]-e)*dir,b=(q[axis]-e)*dir;
    if(a>=-1e-8)out.push(p);
    if(a*b<0&&Math.abs(a)>1e-8&&Math.abs(b)>1e-8)
      out.push([div(a,a-b,p[0],q[0]),div(a,a-b,p[1],q[1])]);
  }
  return out;
}
function surface(p,z,mat){
  const contours=p.map(([x,y])=>new Vector2(x,y));
  const verts=p.map(([u,t])=>v(u,t,z(u,t)));
  for(const [a,b,c]of ShapeUtils.triangulateShape(contours,[]))tri(verts[a],verts[b],verts[c],mat);
}
// Split at each break in grade so that the stairs and garage landing
// match the walking surface across their entire widths.
function grid(p,us,ts,fn){
  for(let i=1;i<us.length;i++){
    const a=us[i-1],b=us[i];
    const strip=clip(clip(p,0,a,1),0,b,-1);
    if(strip.length<3)continue;
    for(let j=1;j<ts.length;j++){
      const d=ts[j-1],e=ts[j];
      const q=clip(clip(strip,1,d,1),1,e,-1);
      if(q.length>2)fn(q,a,b,d,e,i,j);
    }
  }
}
function paving(){
  const [l,r,t,g]=aprons;
  const parcel=aptLot.map(p=>aptUV(...p));
  grid(parcel,[-1,0,l,r,8.633,9.169,11.563,12.135,28.49,29.801,32],
    [-1,0,.701,2.045,t,2.445,5.262,g,12.573,30.941,33],(q,a,b,d,e)=>{
      if(a>=l&&b<=r&&d>=t&&e<=g)return;
      if(a>=28.49&&b<=29.801&&d>=2.445&&e<=5.262){
        // The two pavement ramps meet on a diagonal. Split the cell
        // along the equal-height line rather than a triangulator choice.
        const z=[v(a,d,.215),v(b,d,.215),v(b,e,.215),v(a,e,.139)];
        tri(z[0],z[1],z[2],panel);tri(z[0],z[2],z[3],panel);
      }else surface(q,aptPaving,a<0||d>30.941?grit:e<=2.445?panel:drive);
    });
  for(const x of [.26,2.271,4.314,6.53,8.624,10.331,12.125,14.049,16.019,17.916,
    19.838,21.778,23.518,25.44,27.22,29.06]){
    B(x-.007,-.094,.212,x+.006,x<6.6?2.32:.685,.218,grit);
  }
  for(const t of [3.873,8.421,12.101,17.687,23.52,28.298])
    B(30.405,t-.005,.211,30.618,t+.007,.218,grit);
}
function terrace(){
  const us=[0,4.352,18.296,19],ts=[12,25.91,30.15,31];
  grid(yardDeck,us,ts,q=>surface(q,garden,oldSand));
  for(let i=0;i<yardDeck.length;i++){
    const p=yardDeck[i],q=yardDeck[(i+1)%yardDeck.length];
    const a=top(p),b=top(q),u=v(...p,.083),t=v(...q,.083);
    quad(u,t,b,a,stucco);
    if(i===6)continue;
    const rim=Z.cross(b.sub(a)).unit().scale(.044).sub(Z.scale(.047));
    beam(a.add(rim),b.add(rim),.102,.086,weathered,Z);
    if(i===4||i===5||i===7||i===10){
      const n=Math.ceil(b.sub(a).len()/1.797);
      for(let j=1;j<n;j++){
        const x=a.add(b.sub(a).scale(j/n));
        rod(v(x.x,x.y,.151),x.sub(Z.scale(.092)),.01,joint,5);
      }
    }
  }
  // Saw-cut red and tan pavers in the open court. Limit this surface
  // to the measured deck to keep the loose strips and lower stair clear.
  for(let j=0;j<35;j++){
    let a=12.573+j*.517,b=a+.509;
    if(a>=30.264)break;
    let low=clip(clip(yardDeck,1,a,1),1,b,-1);
    if(low.length<3)continue;
    for(let i=0;i<20;i++){
      const l=-.18+i*.997+(j%2)*.493,r=l+.986;
      const t=clip(clip(low,0,l,1),0,r,-1);
      if(t.length<3)continue;
      const mx=(l+r)/2,my=(a+b)/2;
      if(yardBeds.some(p=>within(p,mx,my)&&within(p,l,a)&&within(p,r,b)))continue;
      const k=(17*i+7*j+Math.floor((i+j)/2))%brick.length;
      surface(t,(u,y)=>garden(u,y)+.006,brick[k]);
    }
  }
}

function gardenStair(){
  const {edge,bottom,tread,rise}=yardStair;
  for(let i=0;i<5;i++){
    const y=edge+i*tread,h=garden(2.13,edge)-(i+1)*rise;
    B(1.263,y,.104,2.594,y+tread,h,cast);
    B(1.264,y+tread-.057,h-.032,2.591,y+tread+.009,h+.002,chalk);
    B(1.314,y+tread-.095,h-.009,2.563,y+tread-.089,h+.002,joint);
    B(1.314,y+tread-.111,h-.008,2.563,y+tread-.105,h+.002,joint);
  }
  const z=t=>garden(2,edge)-Math.max(0,Math.min(6,(t-edge)/tread+1))*rise;
  for(const [u,f0]of [[1.268,22.763],[2.553,23.58]]){
    const high=edge-tread,low=bottom;
    B(u-.046,f0,.107,u+.039,high,1.307,weathered);
    quad(v(u-.047,high,.123),v(u-.047,low,.123),v(u-.047,low,.251),v(u-.047,high,1.307),weathered);
    quad(v(u+.035,high,1.307),v(u+.035,low,.251),v(u+.035,low,.123),v(u+.035,high,.123),weathered);
    quad(v(u-.047,high,1.307),v(u+.035,high,1.307),v(u+.035,low,.251),v(u-.047,low,.251),weathered);
    B(u-.047,low-.011,.113,u+.036,low+.019,.259,weathered);
    const breaks=[f0+.038,high-.003,low];
    for(let j=1;j<breaks.length;j++){
      const a=breaks[j-1],b=breaks[j],count=Math.ceil((b-a)/.122);
      for(const d of [.222,1.052])rod(v(u,a,z(a)+d),v(u,b,z(b)+d),.022,dark,9);
      for(let k=j===1?0:1;k<=count;k++){
        const t=div(k,count,a,b),big=k===0||k===count||k===Math.floor(count*.5);
        rodZ(u,t,z(t)+(big?.095:.212),z(t)+1.059,big?.022:.01,dark,big?8:5);
      }
    }
    rodZ(u,low,.237,.477,.028,dark,9);
  }
  c.rail([1.286,22.793],[1.791,22.352],1.195);
  c.rail([.603,12.668],[.603,14.491],1.195);
  c.rail([16.83,30.191],[18.377,30.191],1.079);
}
function fern(u,t,z,h,k){
  const base=v(u,t,z-.005);
  const head=v(u+.044*Math.cos(k),t+.057*Math.sin(k),z+h*.633);
  rod(base,head,.009,c.oldWood,6,.004);
  for(let j=0;j<8;j++){
    const yaw=j*2.448+k,r=.058+.016*((j+k)%5);
    const d=v(Math.cos(yaw),Math.sin(yaw),0).scale(r);
    const s=Z.cross(d).scale(.224);
    const start=base.add(head.sub(base).scale(.35+.085*j));
    const m=start.add(d.scale(.64)).add(Z.scale(h*.12));
    const point=start.add(d).add(Z.scale(h*(j>4?.12:.054)));
    const p=m.add(s),q=m.sub(s),tip=m.add(Z.scale(.011));
    tri(start,q,tip,leaves[(j+k)%6]);
    tri(start,tip,p,leaves[(j+k+1)%6]);
    tri(tip,q,point,leaves[(j+k+4)%6]);
    tri(tip,point,p,leaves[(j+k+3)%6]);
  }
}
function planting(p,j){
  const h=planterHeight[j],topZ=(u,t)=>garden(u,t)+h;
  // Mitre the cast coping into the measured outside edge. A beam
  // centred on that edge intruded up to 67 mm into the footpath.
  const norm=(a,b)=>{
    const x=a[1]-b[1],y=b[0]-a[0];
    return v(x,y,0).unit();
  };
  const inner=p.map((a,i)=>{
    const near=norm(p[(i-1+p.length)%p.length],a),far=norm(a,p[(i+1)%p.length]);
    const ds=near.add(far);
    return top(a,h).add(ds.scale(.134/Math.max(.42,near.x*ds.x+near.y*ds.y)));
  });
  surface(p,topZ,soil);
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length],q=top(a,h),f=top(b,h);
    const to=top(a,-.013),at=top(b,-.013);
    quad(to,at,f,q,j===3?weathered:cast);
    const s=inner[i],t=inner[(i+1)%p.length],up=Z.scale(.034),edge=j===3?c.oldWood:chalk;
    quad(q.add(up),f.add(up),t.add(up),s.add(up),edge);
    quad(q,f,f.add(up),q.add(up),edge);
    quad(t,s,s.add(up),t.add(up),edge);
    const n=Math.ceil(f.sub(q).len()/1.47);
    for(let x=1;x<n;x++){
      const m=to.add(at.sub(to).scale(x/n));
      rod(m,m.add(Z.scale(h-.038)),.008,joint,6);
    }
    if(i===0&&j===3){
      for(let k=0;k<3;k++){
        const o=norm(a,b).scale(.039+k*.078);
        beam(q.add(o),f.add(o),.089,.069,c.wood,Z);
      }
    }
  }
  const xs=p.map(a=>a[0]),ts=p.map(a=>a[1]);
  for(let x=Math.min(...xs)+.163,i=0;x<Math.max(...xs);x+=.313,i++){
    for(let y=Math.min(...ts)+.144,k=0;y<Math.max(...ts);y+=.353,k++){
      const a=x+.063*Math.cos(x*6+y*45),b=y+.104*Math.sin(y*4+x*24);
      if(!within(p,a,b)||!within(p,a-.096,b)||!within(p,a+.096,b)||
          !within(p,a,b-.096)||!within(p,a,b+.096))continue;
      const id=(i*7+j*15+k*17)%131;
      if(id%5===1||aptTreePoint.some(([s,t])=>Math.hypot(a-s,b-t)<.264))continue;
      fern(a,b,topZ(a,b),.189+.125*Math.sin(3*a+5*b)+.064*(id%4),id);
    }
  }
}
function roots(){
  const [u,t]=aptTreePoint[1],z=garden(u,t);
  for(let j=0;j<24;j++){
    const p=(i,r,h)=>v(u+Math.cos(i*tau/24)*r,t+Math.sin(i*tau/24)*r,z+h);
    tri(v(u,t,z+.022),p(j,.511,.022),p(j+1,.511,.022),soil);
    quad(p(j,.511,.022),p(j,.578,.024),p(j+1,.578,.024),p(j+1,.511,.022),weathered);
    quad(p(j,.578,.001),p(j+1,.578,.001),p(j+1,.578,.024),p(j,.578,.024),joint);
  }
}
export function aptCourt(){
  c.aptGroup('Stephanie paving and garage apron',paving);
  c.aptGroup('elevated garden and stair to Cayley Lane',()=>{
    terrace();gardenStair();roots();
  });
  c.aptGroup('terrace planting and seating lip',()=>yardBeds.forEach(planting));
}
export function trees190(grove){
  for(let i=0;i<aptTrees.length;i++){
    const [x,y,h]=aptTrees[i],z=aptYardTrees[i];
    const [type,nominal,scale]=[[Linden,14.6,.407],[Oak,15.5,.728],[Plane,15.1,.679],[Linden,14.6,.64]][i];
    grove.placements.push(new Tree(type,v(x,y,z-.027),.591+i*2.747,scale,h/nominal,57));
  }
}
