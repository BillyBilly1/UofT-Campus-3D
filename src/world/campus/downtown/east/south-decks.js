import { ShapeUtils,Vector2 } from 'three';
import {
  v,B,M,quad,tri,ccw,plate,slab,curtain,bay,near,between,tube,strip,sides,
  group,steel,nickel,led,white,gasket,aluminium,emitter,
} from './construction.js';
import {
  north,crossTop,queenEnd,deckAt,wells,guards,flights,fixedFlight,finish,central,breakpoints,
  crossArm,queenArm,cross,entryQueen,centreQueen,northStep,arrival,queenApron,
} from './south-plan.js';
import {hubs} from './rotunda-plan.js';
import {escalator} from './eaton-floors.js';
import {queenDoors,northSill,deck,tecFloor} from './bridge-plan.js';
import {ring,inside,closeTo} from './navigation.js';

export const terrazzo=new M(0xc7c3b9,.0216),coolFloor=new M(0xb7b6b2,.0214),lip=new M(0x9b9a94,.38),
  soft=new M(0xe6e1d6,.348),joint=new M(0x737575,.299),dark=new M(0x444445,.339),
  wall=new M(0xa6a6a0,.316),bright=new M(0xeee4d7,.449),silver=new M(0xadaaa1,.441),
  rail=new M(0x7c8487,.477),laminated=new M(0xa9bcc2,-8.396),shadow=new M(0x3b3837,.427),
  wood=new M(0x815a37,.0218),rubber=new M(0x2f3030,.38);
const lining=[coolFloor,terrazzo,new M(0xd4cfc4,.0213)];
const level=(p,i,t=0)=>v(p[0],p[1],deckAt(i,p[1])+t);
export function clip(poly,fn){
  const out=[];
  const add=p=>{if(!out.length||near(out.at(-1),p)>.0003)out.push(p)};
  sides(poly,(a,b)=>{
    const x=fn(a),y=fn(b);
    if(x>=0)add(a);
    if(x*y<-.00000001)add(between(a,b,x/(x-y)));
  });
  if(out.length>1&&near(out[0],out.at(-1))<.0003)out.pop();
  return out;
}
export function shapePlate(outer,holes,at,m,down=false,bands=[]){
  // The visible plate and its soffit share edges with every oblique
  // and filleted well. Split along every genuine change of slope.
  const [base,...voids]=[outer,...holes].map(r=>r.map(([x,y])=>new Vector2(x,y)));
  const triangles=ShapeUtils.triangulateShape(base,voids);
  const p=[base,...voids].flat().map(({x,y})=>[x,y]);
  for(const t of triangles){
    const poly=t.map(i=>p[i]);
    const Y=poly.map(t=>t[1]),b=Math.min(...Y),h=Math.max(...Y);
    let rest=poly;
    const emit=ring=>{
      for(let k=2;k<ring.length;k++){
        const a=ring[0],q=ring[k-1],c=ring[k];
        if(Math.abs((q[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(q[1]-a[1]))<.00002)continue;
        tri(at(a),at(down?c:q),at(down?q:c),m);
      }
    };
    for(const y of bands){
      if(y>=h-.0004||y<=b+.0004)continue;
      emit(clip(rest,p=>p[1]-y));
      rest=clip(rest,p=>y-p[1]);
    }
    emit(rest);
  }
}
function plateRing(i){
  // Gallery corridor widens immediately south of the western corner
  // of 250 Yonge, where the two cross-ribs hinge.
  const [l,b,r,t]=central;
  const p=ring(central);
  if(i!==2)return p;
  const x=queenDoors[0];
  return [[l,b],[x-2.114,b],[x-2.114,northSill],[x+2.114,northSill],[x+2.114,b],[r,b],[r,t],[l,t]];
}
function body(i){
  const p=plateRing(i),cuts=wells.filter(w=>w.i===i).map(w=>w.cut);
  const d=i===2?.419:i===1?.418:.283;
  shapePlate(p,cuts,q=>level(q,i),lining[i],false,breakpoints);
  shapePlate(p,cuts,q=>level(q,i,-d),soft,true,breakpoints);
  const side=(a,b)=>{
    const dist=near(a,b);if(dist<.001)return;
    const n=Math.ceil(dist/14);
    const marks=[a,...Array.from({length:n-1},(_,k)=>between(a,b,(k+1)/n)),b];
    if((a[1]-crossTop)*(b[1]-crossTop)<0)marks.push(between(a,b,(crossTop-a[1])/(b[1]-a[1])));
    marks.sort((x,y)=>near(a,x)-near(a,y));
    for(let k=1;k<marks.length;k++){
      const l=marks[k-1],r=marks[k];
      if(near(l,r)<.001)continue;
      quad(level(l,i,-d),level(r,i,-d),level(r,i),level(l,i),lip);
    }
  };
  sides(p,side);
  for(const q of cuts)sides(q,(a,b)=>side(b,a));
  if(i!==2)slab(ring([1508.82,north,1528.71,northStep]),deckAt(i,north)-d,deckAt(i,north),lining[i],lip,soft);
  if(i===0){
    sides(p,(a,b)=>curtain(a,b,-12.06,-10.441,shadow));
    sides(p,(a,b)=>{
      const n=Math.ceil(near(a,b)/15);
      for(let k=0;k<n;k++){
        const u=between(a,b,k/n),t=between(a,b,(k+1)/n);
        quad(v(...u,-10.449),v(...t,-10.449),level(t,i,-d),level(u,i,-d),shadow);
      }
    });
  }
}
function clear(i,x,y,r){
  if(i===0)return true;
  if(i===2&&y< northSill+.29&&Math.abs(x-queenDoors[0])<2.19+r)return false;
  for(const w of wells){
    if(w.i!==i)continue;
    const a=w.cut[0];if(Math.abs(x-a[0])>28||Math.abs(y-a[1])>64)continue;
    if(inside(x,y,w.cut)||closeTo(x,y,w.cut,r))return false;
  }
  return true;
}
function tiled(i){
  const z=(x,y,h)=>v(x,y,deckAt(i,y)+h);
  const n=19,dx=24/n;
  for(let y=north;y>queenEnd+.001;){
    const t=y;
    y=Math.max(queenEnd,Math.abs(t-crossTop)<1e-5?crossTop-1.192:
         t>crossTop?Math.max(crossTop,t-1.184):t-1.192);
    if(t-y<.018)continue;
    for(let j=0;j<n;j++){
      const x=central[0]+j*dx,u=x+dx;
      if(!clear(i,(x+u)/2,(y+t)/2,.937))continue;
      if(i===1&&y< -1306.624&&t> -1377.4)continue;
      const m=j===3||j===15?dark:joint;
      const k=j===3||j===15?.152:.012;
      quad(z(x,y,.006),z(x+k,y,.006),z(x+k,t,.006),z(x,t,.006),m);
      quad(z(x+k,y,.007),z(u,y,.007),z(u,y+.012,.007),z(x+k,y+.012,.007),joint);
    }
  }
}
function trim(i,a,b){
  const d=near(a,b);if(d<.005)return;
  if((a[1]-crossTop)*(b[1]-crossTop)<-.00001){
    const c=between(a,b,(crossTop-a[1])/(b[1]-a[1]));trim(i,a,c);trim(i,c,b);return;
  }
  const t=[deckAt(i,a[1]),deckAt(i,b[1])],at=z=>t.map(h=>h+z);
  strip([a,b],.047,-.131,at(-.097),at(.114),rail);
  strip([a,b],.053,-.06,at(1.069),at(1.13),silver);
  strip([a,b],.031,-.039,at(1.125),at(1.155),steel);
  strip([a,b],-.126,-.299,at(.002),at(.013),dark);
  const count=Math.ceil(d/1.383);
  for(let j=0;j<count;j++){
    const p=between(a,b,j/count),q=between(a,b,(j+1)/count);
    quad(level(p,i,.093),level(q,i,.093),level(q,i,1.081),level(p,i,1.081),laminated);
    quad(level(p,i,1.081),level(q,i,1.081),level(q,i,.093),level(p,i,.093),laminated);
    tube(level(p,i,.088),level(p,i,1.096),.019,aluminium,5);
    tube(level(p,i,.212),level(p,i,.271),.039,silver,7);
  }
}
function soffit(i){
  const top=i===1?-.436:-.438;
  for(let j=0;j<38;j++){
    const y=north-2.381-j*4.887;
    for(let k=0;k<5;k++){
      const x=1511.18+k*4.651;
      if(!clear(i,x,y,1.381))continue;
      const z=deckAt(i,y)+top;
      B(x-.803,y-.186,z-.103,x+.812,y+.191,z+.063,wall);
      B(x-.729,y-.117,z-.132,x+.735,y+.108,z-.085,led);
      if((j+2*k)%7===1)emitter(v(x,y,z-.446),6.087,4.226,0xffedd4,4);
    }
  }
}
function neck(){
  // Round the descent to Queen Street without closing the street-level
  // approach beneath it. Taper the solid cheeks to the landing.
  const [x,y]=queenDoors,z=deck(y);
  for(const d of [-1,1]){
    const a=x+d*2.141;
    const A=v(a,y,z-.021),C=v(a,northSill,deck(northSill)-.021);
    quad(A,C,v(C.x,C.y,tecFloor-.419),v(A.x,A.y,tecFloor-.419),lip);
    const p=v(a,y+.285,deck(y+.285)+.913),q=v(a,northSill,tecFloor+.925);
    tube(p,q,.026,steel,8);
    const lo=[deck(y+.263),tecFloor];
    const hi=lo.map(q=>q+.925);
    strip([[a,y+.263],[a,northSill]],.027,-.026,lo,hi,laminated,silver,steel);
    for(let k=0;k<6;k++){
      const b=y+.296+(northSill-y-.296)*k/5;
      tube(v(a,b,deck(b)),v(a,b,deck(b)+.92),.018,silver,5);
    }
  }
  quad(v(x-2.141,y,tecFloor-.419),v(x-2.141,northSill,tecFloor-.419),v(x+2.141,northSill,tecFloor-.419),v(x+2.141,y,tecFloor-.419),soft);
  const l=arrival[0],r=arrival[2];
  strip([[l,-1427],[l,queenEnd]],0,l-r,[.159,.183],[queenApron(-1427),queenFloorHeight()],terrazzo,lip,wall);
  B(1508.82,queenEnd-.487,.092,1513.041,queenEnd,.217,wall);
  B(1532.747,-1427,.091,1533.08,queenEnd,.215,wall);
}
function queenFloorHeight(){return finish[1]}
function centralStair(a,b,w,n,z,h){
  const f=bay(a,b),L=f.n,d=L/n,r=(h-z)/n;
  strip([a,b],w*.5,-w*.5,[z-.324,h-.324],[z+.013,h+.013],soft,bright,bright);
  for(let j=0;j<n;j++){
    const l=j*d,k=(j+1)*d,u=z+r*(j+1);
    f.box(l,-w*.5,u-r-.083,k,w*.5,u,lining[2]);
    f.box(l-.017,-w*.5,u-.061,l+.047,w*.5,u+.009,lip);
    f.box(l+.018,-w*.488,u+.002,l+.071,w*.488,u+.013,dark);
    f.box(l+.071,-w*.488,u-.072,l+.192,w*.488,u+.006,bright);
  }
  for(const s of [-1,1]){
    const y=s*(w*.5-.079);
    strip([a,b],y+.025,y-.025,[z,h],[z+1.077,h+1.077],laminated);
    for(let k=0;k<=5;k++){
      const x=k*L/5,u=z+(h-z)*k/5;
      tube(f.p(x,y,u),f.p(x,y,u+1.083),.022,steel,8);
      tube(f.p(x,y,u+.867),f.p(x,y-s*.063,u+.879),.016,aluminium,7);
    }
    tube(f.p(0,y,z+1.079),f.p(L,y,h+1.079),.028,silver,9);
    tube(f.p(-.117,y-s*.068,z+.913),f.p(L+.093,y-s*.068,h+.918),.027,steel,9);
  }
}
export function southDecks(){
  group('CF south galleria • three connected public decks');
  for(let i=0;i<3;i++){body(i);tiled(i);if(i)soffit(i)}
  slab(ring(crossArm),finish[2]-.391,finish[2],lining[2],lip,bright);
  slab(ring(queenArm),finish[1]-.143,finish[1],lining[1],lip,bright);
  neck();
  group('CF south galleria • paired transfer banks, stairs and upper crossovers');
  for(const [i,a,b]of guards)trim(i,a,b);
  for(const [i,step] of flights.entries())(i===fixedFlight?centralStair:escalator)(...step);
}

