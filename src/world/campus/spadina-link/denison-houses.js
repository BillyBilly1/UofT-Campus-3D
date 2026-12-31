// 12–20 Denison Square. City of Toronto 2025 massing and HCD volume 2,
// pp. 92–94 (historic front photographs). Individual sills, porch depths,
// paint, stair rises and rear lights are estimates. Outside the walk area.
import {B,v,place,panel,rod,sash,roofPlate,span,quad,tri,under,
  ledge,door,gable,wall,paint,iron,cream,stone,limestone,tar,lead,maple,brass,
  pipe,glass,lit} from './market-joinery.js';

function stair(c,d,z,w,m){
  const n=4;
  for(let j=0;j<n;j++){
    const at=d+.268*j,t=z-(z-.135)*j/n;
    B(c-w/2,-at-.268,.019,c+w/2,-at+.006,t-.041,stone);
    B(c-w/2-.016,-at-.292,t-.045,c+w/2+.016,-at+.004,t,m);
  }
  for(const s of [-1,1]){
    const x=c+s*(w/2-.045);
    for(const j of [0,n-1]){
      const t=z-(z-.135)*j/n;
      pipe(x,-d-.177-j*.268,t,t+.862,.022,iron,6);
    }
    rod(v(x,-d-.177,z+.862),v(x,-d-.177-.268*(n-1),z+.862-(z-.135)*(n-1)/n),.022,iron,6);
  }
}
function entry(a,b,c,t,d,h,finish,frame,leaf){
  panel(a,c-.591,0,0,t,finish);
  panel(c+.591,b,0,0,t,finish);
  panel(c-.591,c+.591,0,0,h,stone);
  place(v(0,0,h-.11),v(1,0,0),()=>door({a:c-.591,b:c+.591,d:.394,no:''},t-h+.11,frame,true,leaf));
  B(a,-d,.077,b,.018,h,stone);
  stair(c,d,h,1.302,frame);
  B(c-.361,.817,h,c+.379,1.827,h+.061,maple);
  B(c-.233,1.613,t-.359,c+.237,1.932,t-.284,lit.gold);
  for(const x of [c-.191,c+.191])pipe(x,1.721,t-.285,t,.015,brass,5);
}
function railing(a,b,d,h,m){
  B(a,d,h+.827,b,d+.086,h+.908,m);
  B(a,d,h+.113,b,d+.078,h+.165,m);
  const n=Math.max(2,Math.round((b-a)/.151));
  for(let j=0;j<=n;j++){
    const x=a+.025+(b-a-.05)*j/n;
    B(x-.019,d+.021,h,x+.019,d+.063,h+.872,m);
  }
}
function bracketedPeak(a,b,z,rise,m,edge){
  gable(a,b,z,rise,m,edge,'loft',5.862);
  for(const s of [-1,1]){
    const x=s<0?a+.061:b-.061;
    B(x-.078,-.268,z-.404,x+.078,.021,z+.091,edge);
    rod(v(x,-.217,z-.347),v(x+s*.365,-.222,z+.031),.053,edge,6);
    B(x-.098,-.308,z-.044,x+.1,.054,z+.089,edge);
  }
}
// The 12/14 envelope is one straight survey edge. Both two-storey bays
// have their own angled reveals and a fill behind the plane of the gable.
function brickBay(a,b,h,frame){
  const plan=[[a,0],[a+.917,-.619],[b-.917,-.619],[b,0]];
  for(let i=0;i<3;i++)span(plan[i],plan[i+1],w=>{
    for(const [z,t]of [[0,3.251],[3.251,h]]){
      sash(0,w,z,t,wall.brick,'a',frame,wall.honey);
      for(const u of [.031,w-.132])B(u,-.066,t-.587,u+.092,.042,t-.431,wall.sand);
    }
    ledge(.002,w-.002,.081,2.777,.093,wall.honey);
    ledge(.003,w-.003,.097,5.319,.096,wall.sand);
  });
  roofPlate(plan,h,tar);
  roofPlate(plan,.084,stone,true);
  bracketedPeak(a+.068,b-.068,h,2.339,wall.rust,frame);
}
function twin(w,h){
  const c=w*.5,a=3.49,b=w-3.49,d=1.482;
  brickBay(0,a,h,cream);
  brickBay(b,w,h,paint.bottle);
  for(const [l,r,x,leaf]of [[a,c,c-.925,paint.indigo],[c,b,c+.915,paint.bottle]]){
    entry(l,r,x,3.261,d,.733,wall.brick,cream,leaf);
    sash(l,r,3.261,h,wall.brick,'a',cream,wall.honey);
    railing(x<c?l:x+.692,x<c?x-.692:r,-d+.028,.733,cream);
  }
  for(const x of [a+.063,c,b-.067]){
    B(x-.067,-d+.081,.728,x+.067,-d+.213,3.348,cream);
    B(x-.109,-d+.04,3.079,x+.109,-d+.236,3.202,wall.honey);
  }
  B(a-.159,-d-.216,3.155,b+.163,.041,3.284,wall.ox);
  const A=v(a-.161,-d-.218,3.28),C=v(b+.171,-d-.218,3.28);
  const D=v(a+.379,.052,3.755),E=v(b-.415,.052,3.755);
  quad(A,C,E,D,wall.ox);
  tri(A,D,v(a+.379,.052,3.125),wall.ox);
  tri(C,v(b-.415,.052,3.125),E,wall.ox);
  B(a+.359,.004,3.174,b-.379,.097,3.754,wall.ox);
  // Front and rear pitches meet between the two cross gables.
  quad(v(.13,.107,h),v(w-.14,.107,h),v(w-.14,4.961,h+1.217),v(.13,4.961,h+1.217),wall.ox);
  quad(v(.13,4.961,h+1.217),v(w-.14,4.961,h+1.217),v(w-.14,9.413,h),v(.13,9.413,h),wall.ox);
  for(const x of [.13,w-.14]){
    const p=v(x,.107,h),q=v(x,9.413,h),t=v(x,4.961,h+1.217);
    tri(x<1?q:p,x<1?p:q,t,wall.brick);
  }
}
function brickAndTimber(i,w,h){
  if(i===5){
    for(const [z,t]of [[0,3.205],[3.205,h]]){
      sash(0,w/2,z,t,wall.rust,'a',cream,wall.ox);
      sash(w/2,w,z,t,wall.rust,'a',cream,wall.ox);
    }
    // 18 has a recessed open balcony under the small gable.
    B(.058,-.482,h-.133,w-.058,.028,h+.014,stone);
    panel(.168,w-.169,.421,h,h+.981,wall.ox);
    panel(.413,w-.386,.391,h+.087,h+.841,glass);
    for(const x of [.138,w-.143]){
      B(x-.081,-.454,h,x+.081,.446,h+1.111,cream);
    }
    B(.032,-.462,h+1.034,w-.051,.441,h+1.143,cream);
    railing(.129,w-.133,-.443,h,wall.honey);
    B(.093,.427,h,w-.089,4.914,h+1.131,wall.brick);
    gable(.083,w-.083,h+1.131,1.078,wall.brick,cream,'plain',4.923);
    return;
  }
  if(i===7){
    const c=w/2;
    entry(0,c,c*.53,3.241,1.211,.752,wall.rust,cream,wall.sand);
    entry(c,w,c*1.414,3.241,1.211,.752,paint.bottle,paint.bottle,wall.rust);
    sash(0,c,3.241,h,wall.rust,'w',cream);
    sash(c,w,3.241,h,wall.pale,'w',cream);
    B(0,-1.321,3.077,w,.108,3.236,lead);
    railing(.056,w-.043,-1.314,3.234,cream);
    for(const x of [.079,c,w-.091])B(x-.054,-1.208,.749,x+.054,-1.106,3.253,cream);
    gable(.077,c-.073,h,1.154,wall.rust,cream,'loft',3.388);
    return;
  }
  sash(0,w,0,3.221,wall.pale,'t',paint.bottle,stone);
  sash(0,w,3.221,h,wall.pale,'t',cream);
  bracketedPeak(.044,w-.067,h,2.391,wall.pale,cream);
  for(const x of [.062,w-.089]){
    for(let j=0;j<22;j++)B(x-.031,-.027,3.346+j*.101,x+.052,.014,3.389+j*.101,cream);
  }
}
function twenty(i,w,h){
  if(i===7){
    sash(0,w,0,3.166,wall.brick,'r',cream,stone);
    sash(0,w,3.166,h,wall.brick,'t',cream);
    for(const x of [.057,w-.092])for(let j=0;j<7;j++)
      B(x-.071,-.093,.032+j*.243,x+.076,.029,.24+j*.243,stone);
    bracketedPeak(.015,w-.022,h,2.372,wall.brick,wall.honey);
    return;
  }
  entry(0,w,w*.51,3.197,.628,.738,wall.brick,stone,paint.spruce);
  sash(0,w,3.197,h,wall.brick,'r',cream,wall.honey);
  const arch=(j,r)=>v(w*.51-r*Math.cos(j*Math.PI/13),-.18,2.279+r*Math.sin(j*Math.PI/13));
  for(let j=0;j<13;j++)quad(arch(j,.646),arch(j+1,.646),arch(j+1,.835),arch(j,.835),j%2?stone:limestone);
  for(const x of [w*.51-.741,w*.51+.741])B(x-.106,-.19,.737,x+.106,.041,2.308,stone);
  B(.021,-.171,2.974,w-.017,.04,3.13,wall.ox);
}
export function denisonFront(id,i,w,h){
  if(id===140553&&i===3) twin(w,h);
  else if(id===140555&&(i===5||i===7||i===9))brickAndTimber(i,w,h);
  else if(id===140551&&(i===7||i===9))twenty(i,w,h);
  else return false;
  return true;
}
