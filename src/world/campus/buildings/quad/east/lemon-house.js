// 514 and 516 Yonge. The folded metal overcladding conceals a pair
// of 19th-century house fronts. Six independent, tall window slots and
// two three-light dormers have different depths. City statement
// 239495, photographs 6 and 20 and Historic Yonge plate 118.
import { B,M,v,X,panel,quad,tri,face,group,lead,zinc,iron } from '../../axis-north/fabric.js';
import { roomLight,sash,elevation } from './assembly.js';
import { dining,centuryFlat,slats } from './suites.js';
import { glass,back } from './st-luke-craft.js';
import { lemonEnds } from './lemon-site.js';
const folded=new M(0x493e3f,.354),foldShadow=new M(0x332e32,.382),paint=new M(0x534648,.373);
const flint=new M(0x675757,.369),bronze=new M(0x392f31,.441),glassCap=new M(0xa49985,.436);
const linen=new M(0xdad5c6,.0212),lintel=new M(0x827776,.0216);
const grey=new M(0x9f9080,.376),frost=new M(0xf2e6c8,1.192);
const single=sash([],bronze,[],[0,.045,.947]),triple=sash([.328,.666],folded,[],[1,.052,.941]);
// Roll-formed standing ribs. Each fold returns to the next sheet pan.
// Near-meter observers see chamfered flanks. The far instance keeps
// the valley line and the full slope in the static wall.
const pitch=.1358,rake=.296;
function standingSeam(slope){
  return fine=>{
    const u=v(0,slope,1),a=v(-.046,0),b=v(-.026,-.047),c=v(.028,-.047),d=v(.046,0);
    if(!fine){face(v(-.019,-.012),X.scale(.038),u,folded);return;}
    quad(a,b,b.add(u),a.add(u),foldShadow);
    quad(b,c,c.add(u),b.add(u),paint);
    quad(c,d,d.add(u),c.add(u),flint);
    quad(a,d,c,b,lead);
  };
}
const straight=standingSeam(0);
const eaves=7.732,upper=11.259;
const runs=new Map();
function foldedRun(fit,a,b,z,h,top=false){
  if(b-a<.005||h-z<.01)return;
  const y=top?(z-eaves)*rake:0;
  const dy=top?(h-z)*rake:0;
  face(v(a,y,z),X.scale(b-a),v(0,dy,h-z),folded);
  // The prototype's plan axes share a scale. Its length in z is independent.
  let frame=straight;
  if(top){
    if(!runs.has(dy))runs.set(dy,standingSeam(dy));
    frame=runs.get(dy);
  }
  for(let j=Math.ceil((a-.03)/pitch);j*pitch+.077<b;j++)
    fit(frame,j*pitch+.039,y-.004,z,1,h-z,48);
}
function hood(x,l,r,z){
  const n=22,rad=1.297,sag=.414;
  const front=-.343,back=.793;
  function at(i,y,d=0){
    const t=Math.PI-i*Math.PI/n;
    return v(x+(rad+d)*Math.cos(t),y,z+(sag+d)*Math.sin(t));
  }
  for(let j=0;j<n;j++){
    const a=at(j,front),b=at(j+1,front),p=at(j,back),q=at(j+1,back);
    quad(a,b,q,p,foldShadow);
    tri(v(x,front,z),b,a,folded);
    quad(at(j,front-.053,-.032),at(j+1,front-.053,-.032),
      at(j+1,front-.053,.016),at(j,front-.053,.016),flint);
    quad(at(j,front-.053,.016),at(j+1,front-.053,.016),b,a,lead);
  }
  B(x-rad,front-.027,z-.075,x+rad,back,z+.013,foldShadow);
  B(l-.089,-.245,z-.116,r+.089,.663,z-.051,paint);
  for(const s of [l-.064,r+.064]){
    B(s-.034,-.22,eaves+.133,s+.034,.599,z-.066,foldShadow);
    B(s-.018,-.245,eaves+.188,s+.018,-.214,z-.111,flint);
  }
}
function dormer(x,fit,north){
  const l=x-1.023,r=x+1.023,z=eaves+.25,t=9.684;
  const up=(t-eaves)*rake;
  roomLight(fit,l,r,z,t,{frame:triple,contents:north?dining:centuryFlat,back,glass,depth:2.188,
    trim:folded,set:.176},-.142);
  B(l-.106,-.244,eaves+.106,r+.105,.182,z-.014,flint);
  for(const [d,u]of [[l,-.113],[r,.113]]){
    quad(v(d+u,-.172,z),v(d+u,.152,z),v(d+u,up+.026,t),v(d+u,-.172,t),foldShadow);
    B(d-.083,-.203,z,d+.082,.212,t+.056,folded);
    for(let j=0;j<4;j++){
      const y=.06+j*.134;
      B(d+u-.016,y,z+y/rake-.193,d+u+.015,y+.017,t+.049,paint);
    }
  }
  hood(x,l,r,t+.094);
}
function front(w,fit){
  const base=4.342,z=4.677,t=6.85;
  // Left run has smoke film. The right-hand sash group is behind
  // white roller blinds in the 2021 and 2024 public views.
  const lights=[1.255,2.182,3.105,5.556,6.541,7.557];
  foldedRun(fit,.014,w-.025,base,z);
  foldedRun(fit,.014,w-.025,t,eaves);
  let next=.007;
  for(const [i,x]of lights.entries()){
    const s=i<3?.349:.373,l=x-s,r=x+s;
    foldedRun(fit,next,l,z,t);
    roomLight(fit,l,r,z,t,{frame:single,contents:i<3?dining:slats,depth:1.85,
      set:.136,glass,back,trim:foldShadow});
    if(i>=3){
      panel(l+.029,r-.029,.226,z+.023,t-.031,linen);
      B(l+.022,.193,z+.045,r-.02,.242,z+.074,grey);
    }
    for(const q of [l,r])B(q-.053,-.089,z-.078,q+.053,.174,t+.056,paint);
    B(l-.026,-.141,z-.131,r+.053,.194,z+.015,foldShadow);
    B(l-.054,-.073,t-.023,r+.057,.171,t+.066,foldShadow);
    next=r;
  }
  foldedRun(fit,next,w-.013,z,t);
  B(0,-.138,eaves-.261,w,.213,eaves-.097,foldShadow);
  B(-.016,-.289,eaves-.141,w+.018,.198,eaves+.146,paint);
  B(-.049,-.324,eaves+.11,w+.047,.29,eaves+.173,flint);
  B(4.025,-.117,7.237,4.636,.009,7.298,bronze);
  B(4.262,-.265,7.177,4.365,-.052,7.287,iron);
  for(const x of [4.17,4.457]){
    B(x-.135,-.321,7.041,x+.136,-.161,7.323,glassCap);
    B(x-.108,-.335,7.072,x+.109,-.303,7.302,frost);
    for(const u of [x-.082,x,x+.082])B(u-.008,-.348,7.052,u+.009,-.324,7.31,grey);
  }
  foldedRun(fit,.067,w-.058,eaves,7.951,true);
  foldedRun(fit,.068,w-.066,9.718,upper,true);
  const centres=[2.181,6.504];
  let a=.055;
  for(const x of centres){
    foldedRun(fit,a,x-1.061,7.946,9.727,true);
    dormer(x,fit,x>4);
    a=x+1.059;
  }
  foldedRun(fit,a,w-.069,7.946,9.727,true);
  const y=(upper-eaves)*rake;
  B(-.024,y-.127,upper-.089,w+.019,y+.269,upper+.052,lead);
  B(-.042,y-.148,upper+.034,w+.055,y+.308,upper+.109,zinc);
  for(const x of [.074,w-.097]){
    const floor=v(0,-.124,eaves),top=v(0,y-.143,upper+.205);
    const p=floor.add(X.scale(x-.102)),q=top.add(X.scale(x-.102));
    quad(p,p.add(X.scale(.201)),q.add(X.scale(.201)),q,lintel);
    for(const u of [x-.101,x+.101]){
      const c=v(u,-.124,eaves),d=v(u,y-.143,upper+.206);
      quad(c,v(u,1.096,eaves),v(u,1.096,upper+.206),d,grey);
    }
    B(x-.109,y-.197,upper+.105,x+.111,y+.21,upper+.218,lintel);
  }
}
export function lemonHouse(){
  group('央街双山花坡顶旧宅 · Paired dormers, 514 and 516 Yonge');
  elevation(...lemonEnds,front);
}
