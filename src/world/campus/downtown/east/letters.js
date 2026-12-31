// Physical freestanding letters at the north edge of the reflecting pool.
// The event wraps change over time. The side artwork here is an original
// colour study with no imported image and no claim to reproduce one wrap.
import { ShapeUtils, Vector2 } from 'three';
import {
  group, M, tri, quad, tube, v, B, TAU, emitter, slab, ccw, sides, disk, bay, near, between,
  steel, gasket, aluminium, nickel, warm, concrete, sand, white, led, span, brass, rod,
} from './construction.js';
import { plaza, signBounds } from './civic-plan.js';

const palette=[0x992644,0x18497e,0x25847f,0xe5a22f,0xa23c2c,0x413b65,0x568a5a,0x472f40,0xd5772f,0x191e27].map(c=>new M(c,.24));
const casing=new M(0x212932,.33),glow=new M(0xf2f3fa,1.78),
  stem=new M(0xefdcbc,1.73),scarlet=new M(0xb42825,1.47),
  ochre=new M(0xf4c34b,1.52),light=new M(0xf8f2df,1.56),dark=new M(0x282525,.31),
  base=new M(0xbbafa0,.0214), bronze=new M(0x645850,.33),
  marine=new M(0x12708a,1.38),jade=new M(0x338040,1.36);
const sill=plaza+.503;
function sheet(outline,holes,y,paint,reverse=false){
  const [o,...h]=[outline,...holes].map(r=>r.map(([x,z])=>new Vector2(x,z)));
  const cells=ShapeUtils.triangulateShape(o,h),p=[o,...h].flat().map(a=>v(a.x,y,a.y));
  for(const [a,b,c] of cells) tri(p[a],p[reverse?c:b],p[reverse?b:c],paint);
}
function wrap(outline,holes,id,face=glow,depth=1.093) {
  const out=ccw(outline),cuts=holes.map(h=>ccw(h).reverse());
  sheet(out,cuts,0,face);
  sheet(out,cuts,depth,face,true);
  let seed=id*241;
  for(const p of [out,...cuts])sides(p,(a,b)=>{
    const count=Math.max(1,Math.ceil(near(a,b)/.237));
    const point=([x,z],y)=>v(x,y,z);
    const edge=(u,t,f,l,m)=>quad(point(u,f),point(u,l),point(t,l),point(t,f),m);
    edge(a,b,0,.045,casing);
    edge(a,b,depth-.043,depth,casing);
    tube(point(a,-.004),point(b,-.004),.019,casing,5);
    tube(point(a,depth+.001),point(b,depth+.001),.017,casing,5);
    for(let i=0;i<count;i++){
      const u=between(a,b,i/count),t=between(a,b,(i+1)/count);
      const k=(id*3+Math.floor(seed/6))%palette.length,g=Math.floor(seed/4);
      const begin=.045,end=depth-.043;
      const wave=m=>.457+.191*Math.sin((seed+m)*.639+id);
      const x=wave(0),y=wave(1);
      const c=point(u,x),d=point(t,y);
      quad(point(u,begin),c,d,point(t,begin),palette[k]);
      quad(c,point(u,end),point(t,end),d,palette[(k+4)%palette.length]);
      const p=between(u,t,.5),w=(x+y)*.5;
      const l=point(p,w-.114),r=point(p,w+.114);
      quad(c,r,d,l,palette[g%palette.length]);
      seed++;
    }
  });
}
function arc(x,z,w,h,a,b,n=16) {
  return Array.from({length:n+1},(_,i)=>{
    const t=(a+(b-a)*i/n)*TAU;
    return [x+w*Math.cos(t),z+h*Math.sin(t)];
  });
}
function tee(id){
  wrap([[-1.41,3],[1.41,3],[1.41,2.407],[.344,2.407],[.344,0],[-.344,0],[-.344,2.407],[-1.41,2.407]],[],id);
}
function circle(id){
  const out=disk(0,1.5,1.608,52,1.5).map(([x,z])=>[x,Math.max(0,z-.018)]),
    hole=disk(0,1.502,.974,44,.943);
  wrap(out,[hole],id);
  if(id!==7)return;
  // Roundel on the last O. Small coloured elements sit behind a raised
  // metal rim. These retain the visible geometry without reusing a print.
  for(const [i,r] of [1,.941,.89,.808,.733,.656].entries()){
    const m=[casing,light,marine,scarlet,light,marine][i];
    const p=disk(0,1.5,r,48,r*.975);
    sheet(p,[],-.004*(i+1),m);
  }
  sheet(disk(0,1.5,.893,48,.868),[],1.069,white,true);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    const at=(r,t)=>[r*Math.cos(a+t),1.5+r*Math.sin(a+t)];
    sheet([at(.19,-.17),at(.56,0),at(.19,.17)],[],-.035,i%2?scarlet:ochre);
    sheet(disk(...at(.614,0),.029,8),[],-.046,light);
  }
  for(let i=0;i<6;i++){
    const a=TAU*i/6+Math.PI/6;
    sheet(disk(.213*Math.cos(a),1.5+.34*Math.sin(a),.078,8,.112),[],-.052,jade);
  }
  sheet(disk(0,1.5,.204,24,.326),[],-.055,jade);
  sheet(disk(0,1.5,.148,6,.197),[],-.059,ochre);
}
function letterR(){
  const edge=[[-1.315,0],[-1.315,3],...arc(.026,2.093,1.116,.907,.25,-.197,22),
    [1.421,0],[.636,0],[-.244,1.108],[-.626,1.108],[-.626,0]];
  const counter=[[-.626,2.434],...arc(.029,2.066,.481,.368,.25,-.25,16),[-.626,1.698]];
  wrap(edge,[counter],3);
}
function letterN(){
  wrap([[-1.39,0],[-1.39,3],[-.704,3],[.705,1.092],[.705,3],[1.39,3],[1.39,0],[.742,0],[-.723,1.935],[-.723,0]],[],5);
}
function medicineWheel(){
  const out=disk(0,1.498,1.5,48).map(([x,z])=>[x,Math.max(0,z-.018)]);
  wrap(out,[],0,casing);
  const q=[ochre,light,dark,scarlet];
  for(let j=0;j<4;j++){
    const sweep=arc(0,1.498,1.44,1.44,(j-.5)/4+.003,(j+.5)/4-.003,12);
    const p=[[0,1.498],...sweep];
    sheet(p,[],-.029,q[j]);
    sheet(p,[],1.115,q[j],true);
    const pt=sweep[0];tube(v(0,-.033,1.498),v(pt[0],-.033,pt[1]),.023,nickel,6);
  }
}
export const mapleOutline=[[-.953,0],[-.873,.347],[-1.738,1.189],[-1.429,1.292],[-1.56,1.933],[-.98,1.802],
  [-.88,2.076],[-.511,1.62],[-.704,2.621],[-.322,2.45],[0,3.07],[.322,2.45],[.704,2.621],[.511,1.62],
  [.88,2.076],[.98,1.802],[1.56,1.933],[1.429,1.292],[1.738,1.189],[.873,.347],[.953,0]];
function leaf(){
  wrap(mapleOutline,[],8,stem);
  for(const s of [-1,1])tube(v(s*.22,-.033,.011),v(s*.671,-.033,2.593),.021,bronze,6);
}
export function torontoSign(){
  group('Nathan Phillips Square • freestanding TORONTO, Medicine Wheel and maple leaf');
  const [x,y,u,t]=signBounds,w=u-x;
  B(x+.147,y+.119,plaza,x+w-.142,t-.131,sill-.37,casing);
  B(x,y,plaza+.097,u,t,sill,sand);
  B(x-.008,y-.006,sill-.067,u+.008,t+.007,sill,base);
  for(let i=0;i<16;i++) {
    const l=x+w*(i+.5)/16;
    B(l-.008,y-.006,plaza+.106,l+.008,y+.012,sill-.013,bronze);
    B(l-.009,t-.013,plaza+.106,l+.009,t+.008,sill-.012,bronze);
  }
  const order=[medicineWheel,tee,circle,letterR,circle,letterN,tee,circle,leaf];
  const widths=[3,2.82,3.216,2.736,3.216,2.78,2.82,3.216,3.476];
  const gap=(w-.68-widths.reduce((a,b)=>a+b))/8;
  let l=x+.34;
  for(let i=0;i<order.length;i++){
    const c=l+widths[i]*.5;
    span([c,y+.39,sill],[c+1,y+.39,sill],()=>order[i](i));
    const r=(i%2===0&&i<8)?.316:.244;
    B(c-r,y+.468,sill,c+r,y+1.379,sill+.022,gasket);
    l+=widths[i]+gap;
  }
  for(const [j,x] of [1236.74,1242.22,1247.77,1253.22,1258.74,1264.26].entries()){
    emitter(v(x,y-.16,sill+.813),3.93,1.18,[0xffc486,0xcee8ff,0xddf3ff,0xeef4ff,0xbbebff,0xffceb9][j]);
  }
}
