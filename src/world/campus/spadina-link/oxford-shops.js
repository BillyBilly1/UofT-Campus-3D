// 438 Spadina at Oxford. The 2021 corner sightline establishes a
// curved number plate, red-on-white signs, small flags, luggage and
// a cart. Placement and rack inventory are interpreted. City edge 6
// remains the actual door, not one of the glazed bevels.
import {v,B,panel,quad,tri,cream,paint,iron,arc,pipe,ellipse,rod,line,brass,zinc,limestone} from './detail.js';
function leaf(x,y,z,k){
  const outline=[[0,.57],[.134,.273],[.301,.363],[.218,.022],[.416,.261],[.461,.099],[.564,.11],
    [.512,-.071],[.554,-.119],[.209,-.303],[.238,-.394],[.024,-.353],[.023,-.542]];
  for(const s of [-1,1]){
    const project=([u,h])=>v(x+s*u*k,y,z+h*k);
    const c=v(x,y,z-.13*k);
    for(let j=0;j<outline.length-1;j++){
      const [a,b]=[project(outline[j]),project(outline[j+1])];
      if(s<0)tri(c,a,b,paint.red);else tri(c,b,a,paint.red);
    }
  }
}
export function pinnedFlags(l,r,y,z,count){
  rod(v(l,y,z),v(r,y,z),.012,iron,6);
  for(let j=0;j<count;j++){
    const x=l+(j+.5)*(r-l)/count;
    const h=.226+.017*(j%2),b=z-h;
    panel(x-.179,x+.179,y-.003,b,z,paint.white);
    for(const a of [x-.179,x+.104])panel(a,a+.075,y-.007,b,z,paint.red);
    leaf(x,y-.009,z-.125,.157);
  }
}
export function luggageCart(w){
  // Two trolley axles, hub faces, a pull hoop and telescoping
  // case handles. Collision envelope registered on edge 3.
  const x=w*.5;
  B(x-.722,-.967,.344,x+.716,-.286,.426,iron);
  for(const q of [x-.581,x+.573]){
    rod(v(q,-.952,.267),v(q,-.302,.267),.024,iron,6);
    for(const y of [-.93,-.348]){
      rod(v(q,y-.038,.262),v(q,y+.041,.262),.113,iron,9);
      ellipse(q,y-.045,.262,.11,.11,zinc,8);
    }
    for(const y of [-.912,-.327])B(q-.017,y-.019,.242,q+.016,y+.02,.371,zinc);
  }
  for(const y of [-.871,-.382])rod(v(x-.692,y,.377),v(x-.751,y,1.128),.021,iron,6);
  rod(v(x-.751,-.892,1.128),v(x-.751,-.358,1.128),.023,zinc,7);
  for(const [i,[p,h,m]]of [[x-.421,1.029,paint.indigo],[x+.007,1.197,paint.aqua],[x+.45,.957,paint.wine]].entries()){
    const y=-.882+.033*i;
    B(p-.179,y,.427,p+.179,-.371,h,m);
    for(let j=0;j<5;j++){
      const k=p-.142+.069*j;
      B(k-.01,y-.016,.498,k+.013,y+.02,h-.083,i===1?zinc:m);
    }
    for(const u of [p-.097,p+.097])pipe(u,-.486,h,h+.177+.034*i,.015,zinc,6);
    B(p-.117,-.507,h+.158+.034*i,p+.117,-.458,h+.213+.034*i,iron);
    B(p-.179,y-.032,.444,p+.179,y-.007,.489,iron);
  }
}
export function angledDisplay(i,w){
  const l=.176,r=w-.177,x=w*.5;
  for(let u=l+.082;u<r;u+=.157)B(u-.009,.083,.699,u+.009,.103,2.614,iron);
  for(const z of [.77,1.617,2.497])B(l,.067,z,r,.092,z+.027,zinc);
  B(.012,-.181,3.072,w-.012,.027,3.558,paint.red);
  for(const z of [3.072,3.514])B(.011,-.188,z,w-.011,-.145,z+.043,paint.white);
  if(i===4){
    panel(x-.23,x+.23,-.185,3.144,3.471,paint.white);
    leaf(x,-.19,3.299,.221);
    for(const a of [x-.352,x+.237])panel(a,a+.114,-.189,3.144,3.471,paint.scarlet);
  }else line(i===5?'SAHAR':'LUGGAGE',x,-.197,3.276,w-.254,.202,cream,1,.019);
  pinnedFlags(.101,w-.102,-.138,3.072,i===4?2:4);
  if(i===3)luggageCart(w);
  if(i!==5)return;
  B(.199,-.114,2.558,w-.202,.079,2.602,brass);
  for(const [j,p]of [.473,.948,1.433].entries()){
    const h=2.221+.086*(j%2),m=[paint.mango,paint.bottle,paint.rose][j];
    pipe(p,-.105,h+.1,2.574,.009,brass,5);
    arc(p,-.113,h,.125,.141,.014,iron,8);
    B(p-.168,-.182,h-.256,p+.172,-.056,h,m);
    B(p-.175,-.197,h-.119,p+.175,-.129,h+.022,m);
    B(p-.037,-.212,h-.151,p+.041,-.187,h-.081,brass);
  }
}
export function canopy438(){
  // Use a continuous curved strip registered to the two measured
  // junctions. Each cap and return shares vertices with the front.
  const x=123.539,y=-514.008;
  const point=(i,r,z)=>{
    const a=-1.571+1.49*i/20;
    return v(x+r*Math.cos(a),y+r*Math.sin(a),z);
  };
  for(const i of [0,20]){
    const p=point(i,3.712,0);
    pipe(p.x,p.y,.133,4.093,.207,paint.white,13);
    for(const z of [.156,3.523,3.972])pipe(p.x,p.y,z,z+.111,.242,limestone,13);
  }
  for(let i=0;i<20;i++){
    const p=(r,z)=>point(i,r,z),q=(r,z)=>point(i+1,r,z);
    for(const [z,h,m]of [[3.575,3.653,paint.red],[3.653,4.137,paint.white],[4.137,4.201,paint.scarlet]])
      quad(p(3.946,z),q(3.946,z),q(3.946,h),p(3.946,h),m);
    quad(p(3.946,4.201),q(3.946,4.201),q(3.331,4.201),p(3.331,4.201),zinc);
    quad(p(3.331,3.575),q(3.331,3.575),q(3.946,3.575),p(3.946,3.575),cream);
  }
  for(const i of [0,20]){
    const [a,b]=i?[3.946,3.331]:[3.331,3.946];
    quad(point(i,a,3.575),point(i,b,3.575),point(i,b,4.201),point(i,a,4.201),cream);
  }
}
