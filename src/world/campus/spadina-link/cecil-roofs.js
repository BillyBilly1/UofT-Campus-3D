// City of Toronto 2025 orthophoto: the grey west pairs, narrow darker
// centre and green east pair have separate return roofs. Ridge heights,
// valley depths, stack sizes and slate shades are inferred. All patches
// are clipped into the SAME municipal contour; no flat roof below them.
import {ShapeUtils,Vector2} from 'three';
import {v,tri,quad,B,M,lead,rod,wall,limestone,pipe} from './detail.js';
const slate=[0x828282,0x5b5855,0xa4a09b,0x57585c,0x53565b,0x44474b,0x687762].map(c=>new M(c,.217));
const plots=[215.7,221.6,226.11,238.575,246.53,256.23,266.18,278.45];
// Front ridges run east-west. Subdivide the transverse pitches into
// facets along the back returns and end them in small hips above the lane.
const returns=[
  [217.35,222.17,-629.35,1.28],[222.17,230.27,-630.13,1.248],
  [232.491,237.421,-630.46,.314],[237.421,240.141,-627.874,1.117],
  [241.338,245.229,-629.919,1.621],[246.372,251.304,-635.267,.422],
  [251.304,256.96,-631.905,1.688],[256.96,264.94,-632.1,1.763],
  [265.91,273.475,-631.964,1.707],[273.475,277.497,-634.899,.642]
];
const cuts=[...new Set([...plots,...returns.flatMap(([a,b])=>[a,(a+b)/2,b])])].sort((a,b)=>a-b);
const ridge=-618.953,apron=ridge-5.9075;
const sortedY=[ridge+5.9075,ridge,apron,...returns.flatMap(([, ,y])=>[y,y+1.577])];
function height(x,y){
  const main=2.69*Math.max(0,1-Math.abs(y-ridge)/5.9075);
  let extra=0;
  for(const [a,b,end,h]of returns)if(x>a&&x<b){
    const t=Math.min((x-a)/(b-a)*2,(b-x)/(b-a)*2,(y-end)/1.577,(ridge-y)/2.931,1);
    extra=Math.max(extra,h*t);
  }
  return Math.max(main,extra);
}
function split(r,axis,k){
  const l=[],h=[];
  for(let i=0;i<r.length;i++){
    const a=r[i],b=r[(i+1)%r.length],x=a[axis]-k,y=b[axis]-k;
    if(x<=1e-9)l.push(a);
    if(x>=-1e-9)h.push(a);
    if(x*y<0&&Math.min(Math.abs(x),Math.abs(y))>1e-9){
      const p=a.map((q,d)=>q+(b[d]-q)*x/(x-y));
      l.push(p);h.push(p);
    }
  }
  return [l,h].filter(c=>c.length>=3);
}
export function cecilRoof(r,z,trim){
  const at=([x,y])=>v(x,y,z+.009+height(x,y));
  const faces=ShapeUtils.triangulateShape(r.map(p=>new Vector2(...p)),[]);
  const lines=[...cuts.map(k=>[0,k]),...sortedY.map(k=>[1,k])];
  for(const f of faces){
    let pieces=[f.map(i=>r[i])];
    for(const [axis,k]of lines)pieces=pieces.flatMap(p=>split(p,axis,k));
    for(const p of pieces){
      const cx=p.reduce((n,[x])=>n+x,0)/p.length;
      const m=slate[plots.findIndex(x=>x>cx)-1];
      for(let j=2;j<p.length;j++){
        const a=at(p[0]),b=at(p[j-1]),c=at(p[j]);
        if(b.sub(a).cross(c.sub(a)).len()>1e-8)tri(a,b,c,m);
      }
    }
  }
  r.forEach((a,i)=>{
    const b=r[(i+1)%r.length],ts=[0,1];
    for(const [axis,k]of lines){
      const t=(k-a[axis])/(b[axis]-a[axis]);
      if(t>0&&t<1)ts.push(t);
    }
    const edge=ts.sort((a,b)=>a-b).map(t=>at([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]));
    for(let j=1;j<edge.length;j++){
      const p=edge[j-1],q=edge[j];
      if(q.sub(p).len()<1e-6)continue;
      quad(v(p.x,p.y,z-.002),v(q.x,q.y,z-.002),q,p,wall.brick);
      if(q.sub(p).len()>.038)rod(p,q,.062,trim,5);
    }
  });
  for(const [a,b]of plots.slice(1).map((x,i)=>[plots[i]+.163,x-.176]))
    rod(at([a,ridge]),at([b,ridge]),.082,lead,6);
  for(const [x,y,w]of [[222.57,-619.98,.292],[245.201,-620.04,.253],[251.696,-621.755,.263],[254.638,-618.46,.281],[266.15,-619.479,.353]]){
    const h=z+height(x,y)+.932;
    B(x-w,y-.283,z,x+w,y+.27,h,wall.brown);
    B(x-w-.044,y-.317,h-.101,x+w+.041,y+.31,h+.042,limestone);
    for(const u of [x-.116,x+.116])pipe(u,y,h+.037,h+.231,.086,wall.ox,7);
  }
}
