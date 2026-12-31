// Parts of a frontage. The parcel drawing chooses every opening, bay,
// bracket, flight and roof plane. No unit spacing is inferred from length.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, pole, rod } from '../../core/geometry.js';
import { place } from '../design.js';
import { wall, cut, entry, guard, intake, downlight, sign } from '../robarts/huron-detail.js';
import { stroke, arch } from '../circle-west-masonry.js';
export {M,B,quad,pole,rod,place,wall,cut,entry,guard,intake,downlight,sign,stroke,arch};
export const p=(x,y,z=0)=>new V(x,y,z), sides=[-1,1];
const brick=c=>new M(c,.0215),wood=c=>new M(c,.0218);
export const red=brick(0x9c5139),clay=brick(0xb36145),umber=brick(0x733c32),yellow=brick(0xb39970),rose=brick(0x924637);
export const slate=wood(0x535056),coal=wood(0x3b3d43),cedar=wood(0x725345),cream=wood(0xe5d8be),white=wood(0xe9e8da);
export const pine=wood(0x294a40),sage=wood(0x677364),oak=wood(0x75402b),blue=wood(0x3c4c5d),ox=wood(0x6e2930);
export const iron=new M(0x262525,.371),zinc=new M(0x797976,.34),sand=new M(0xc8ad84,.0212),stone=new M(0x95897a,.0216);
export const concrete=new M(0xb4ada2,.0214),tar=new M(0x656268,.148),brass=new M(0xad8945,.462);
export const plaster=new M(0xd5c9af,.0216),brown=new M(0x68463d,.0215),gold=new M(0xc18b42,.219);
export const v=(x,w,l,h,trim=white,opt)=>cut(x,w,l,h,{depth:.157,trim,sill:stone,room:1.209,...opt});
export const head=(x,w,b,h,frame=white,cap=sand)=>v(x,w,b,h,frame,{head:cap,split:b+(h-b)*.556});
export function band(a,b,h,d,m,y=0){
  B(a,y-d,h,b,y+.063,h+.126,m);
  B(a-.023,y-d-.051,h+.125,b+.023,y+.018,h+.171,m);
}
export function pipe(x,z,m=zinc,y=-.089){
  pole(x,y,.169,z,.048,m,7);
  for(let i=.59;i<z;i+=2.161)pole(x,y,i,i+.058,.069,m,7);
}
export function corbel(x,y,z,m,d=.483) {
  B(x-.066,y-d,z-.091,x+.067,y+.05,z+.079,m);
  B(x-.049,y-.061,z-.474,x+.05,y+.05,z-.089,m);
  rod(p(x,y-.06,z-.396),p(x,y-d+.09,z-.077),.052,m,5);
  B(x-.102,y-.126,z-.482,x+.101,y+.083,z-.428,m);
}
// Gothic timber cut-outs, drip edges, rakes and the gable roof behind.
export function peak(x,w,z,rise,d,frame,face,shingles,detail='drop',y=-.082) {
  const r=w/2,t=z+rise,f=y-.273;
  const a=p(x-r,f,z),b=p(x+r,f,z),tip=p(x,f,t),D=p(0,d+.269,0);
  quad(a,b,tip,tip,face);
  quad(a,tip,tip.add(D),a.add(D),shingles);
  quad(tip,b,b.add(D),tip.add(D),shingles);
  quad(a.add(D),tip.add(D),b.add(D),b.add(D),shingles);
  quad(a,b,b.add(D),a.add(D),frame);
  for(const s of sides){
    const u=x+s*r;
    stroke(u,f-.087,z-.052,x,t,.146,frame,.214);
    stroke(u,f-.118,z+.039,x,t+.079,.054,shingles,.242);
    stroke(u-.145*s,f-.074,z-.014,x,t-.177,.056,frame,.149);
    B(u-.042,f-.052,z-.117,u+.048,f+d+.268,z+.036,frame);
    corbel(x+s*(r-.231),y,z-.029,frame,.346);
    if(detail!=='plain'){
      stroke(x,f-.094,z+rise*.153,x+s*r*.637,z+rise*.248,.041,frame,.054);
      for(let j=1;j<=5;j++){
        const dx=j*.106*r;
        B(x+s*dx-.018,f-.073,z+rise*.205,x+s*dx+.019,f+.031,t-rise*j*.106-.122,frame);
      }
      rod(p(u,f-.019,z),p(u-s*.047,f-.026,z-.33),.035,frame,6,.015);
    }
  }
  if(detail==='vent'){
    intake(x,f-.022,z+.161,w*.212,rise*.289,frame);
  }else if(detail!=='plain'){
    pole(x,f-.105,z+rise*.058,t+.178,.042,frame,7);
    rod(p(x,f-.105,z+.111),p(x,f-.105,z-.213),.089,frame,7,.017);
  }
  rod(tip,tip.add(D),.069,shingles,6);
}
export function frontBay(x,w,l,h,frame,base,d=.512){
  const r=w/2,m=r*.631;
  const line=[[-r,0],[-m,-d],[m,-d],[r,0]];
  for(let i=0;i<3;i++){
    const a=p(...line[i]),b=p(...line[i+1]),run=b.sub(a),s=.5*run.len();
    place(p(x,0).add(a.add(b).scale(.5)),run.unit(),()=>{
      B(-s,-.038,l,s,.058,l+.149,frame);
      B(-s,-.038,h-.156,s,.058,h,frame);
      for(const t of sides)B(t*s-.039,-.067,l,t*s+.039,.037,h,frame);
      B(-s,-.039,l+(h-l)*.573,s,.032,l+(h-l)*.573+.053,frame);
      quad(p(-s,0,l+.129),p(s,0,l+.129),p(s,0,h-.126),p(-s,0,h-.126),new M(0x97a8ad,l<4?-6:-7));
      if(i===1&&w>2.2)B(-.031,-.061,l,.031,.043,h,frame);
    });
  }
  for(const z of [l,h]){
    quad(p(x-r,0,z),p(x-m,-d,z),p(x+m,-d,z),p(x+r,0,z),base);
    B(x-r,-d-.066,z-.09,x+r,.149,z+.065,base);
  }
  if(l>3)for(const s of sides)corbel(x+s*w*.297,.036,l-.065,base,d+.121);
}
export function chimney(x,y,z,h,m=red) {
  B(x-.318,y-.427,z,x+.318,y+.427,h,m);
  for(const t of [h-.318,h-.194,h-.044])B(x-.381,y-.48,t,x+.39,y+.472,t+.079,t===h-.044?stone:m);
  for(const a of [-.207,.207]){
    pole(x,y+a,h,h+.281,.133,clay,8);
    pole(x,y+a,h+.275,h+.315,.154,brown,8);
  }
}
export function skylight(x,y,z,w=1.264,d=1.124) {
  B(x-w*.5,y-d*.5,z,x+w*.5,y+d*.5,z+.186,zinc);
  B(x-w*.438,y-d*.423,z+.184,x+w*.438,y+d*.423,z+.223,new M(0x90a1aa,-7));
  B(x-.03,y-d*.46,z+.208,x+.03,y+d*.46,z+.249,zinc);
}
export function boxVent(x,y,z,r=.437) {
  B(x-r,y-r,z-.036,x+r,y+r,z+.681,zinc);
  pole(x,y,z+.679,z+.723,r*.757,iron,10);
  for(let k=-2;k<=2;k++)B(x-r*.711,y+k*.102,z+.719,x+r*.712,y+k*.102+.024,z+.745,zinc);
}
export function roofRun(x,crest,b,y,u,z,rise,m=slate) {
  const a=p(x,y,z),c=p(crest,y,z+rise),d=p(b,y,z),back=p(0,u-y,0);
  quad(a,c,c.add(back),a.add(back),m);
  quad(c,d,d.add(back),c.add(back),m);
  quad(a,d,c,c,m);
  quad(a.add(back),c.add(back),d.add(back),d.add(back),m);
  rod(c,c.add(back),.076,m,6);
}
export function roofCross(y,crest,t,x,b,z,rise,m=slate){
  const a=p(x,y,z),c=p(x,crest,z+rise),d=p(x,t,z),back=p(b-x,0,0);
  quad(a,c,c.add(back),a.add(back),m);quad(c,d,d.add(back),c.add(back),m);
  quad(a,d,c,c,m);quad(a.add(back),c.add(back),d.add(back),d.add(back),m);
  rod(c,c.add(back),.076,m,6);
}
export function solar(x,y,z,n,span=1.323){
  const pv=new M(0x394553,.371);
  for(let i=0;i<n;i++){
    const u=x+i*(span+.082);
    B(u,y,z,u+span,y+2.083,z+.103,zinc);
    B(u+.023,y+.018,z+.103,u+span-.027,y+2.048,z+.124,pv);
    for(let j=1;j<5;j++)B(u,y+.414*j,z+.122,u+span,y+.414*j+.015,z+.131,slate);
  }
}
export function deck(x,y,w,d,z,m=cedar){
  B(x,y,z,x+w,y+d,z+.108,m);
  for(let j=0;j<d-.084;j+=.202)B(x,y+.043+j,z+.106,x+w,y+.057+j,z+.118,brown);
  guard(x,x+w,y,z+.108,.987,iron,.194);
  guard(x,x+w,y+d,z+.107,.985,iron,.194);
  for(const u of [x,x+w])place(p(u,y),p(0,1),()=>guard(0,d,0,z+.107,.979,iron,.194));
}
// Floor profiles for the independently measured shop and house portals.
// Only the tread dimensions and wall origin are copied into the walk grid.
export const flights=[];
function porch(f,u,number,w,n,col,frame,depth,roof,top,run) {
  const t=.134,rise=.164,l=u-w/2,r=u+w/2,front=depth+n*run;
  if(n>0) {
    const o=f.at(f.width-u,0);
    flights.push([number,o.x,o.y,-f.u.x,-f.u.y,w,n,depth,run]);
    for(let j=0;j<n;j++){
      const a=-front+j*run,z=t+rise*(j+1);
      B(l,a,-.086,r,j===n-1?.241:a+run,z,concrete);
      B(l-.027,a-.017,z-.048,r+.027,a+.076,z+.002,stone);
    }
    for(const x of [l+.052,r-.052]){
      const q=j=>p(x,-front+(j+.499)*run,t+(j+1)*rise+.864);
      if(n>1)rod(q(0),q(n-1),.026,iron,6);
      rod(q(n-1),p(x,-.081,top+.864),.026,iron,6);
      for(let j=0;j<n;j++)pole(x,q(j).y,t+(j+1)*rise,q(j).z,.019,iron,6);
      pole(x,-.112,top,top+.864,.022,iron,6);
    }
  }
  if(roof){
    const e=top+2.713;
    for(const x of [l+.078,r-.078]){
      B(x-.129,-depth-.119,top-.037,x+.133,-depth+.132,top+.659,col);
      B(x-.157,-depth-.141,top+.641,x+.151,-depth+.143,top+.732,stone);
      pole(x,-depth,top+.718,e,.081,frame,8);
      for(const z of [top+.723,e-.168])B(x-.114,-depth-.114,z,x+.117,-depth+.116,z+.131,frame);
    }
    B(l-.109,-depth-.217,e,r+.103,.073,e+.174,frame);
    B(l-.141,-depth-.284,e+.171,r+.136,.096,e+.242,slate);
    if(roof==='lattice')for(let j=1;j<=8;j++){
      const x=l+w*j/9;
      B(x-.023,-depth-.073,e-.254,x+.026,-depth-.031,e,frame);
    }
    downlight(u,-depth*.641,e,2.744,1.496);
  }
  B(u-.221,-.087,top+2.368,u+.216,.041,top+2.593,col);
  sign(String(number),u,-.106,top+2.412,.327,.118,cream);
}
// Opening primitives share only reveal and joinery conventions. The
// address drawing provides the position on each measured wall.
export class Face {
  constructor(f,plan,i,z,h){
    this.f=f;this.plan=plan;this.i=i;this.z=z;this.h=h;this.w=f.width;
    this.m=red;this.holes=[];this.origin=f.at(f.width,0);
  }
  win(x,w,l,h,trim=white,opt) {
    if(l<this.z||h>this.h||w<.14)return;
    this.holes.push(v(x,w,l,h,trim,opt));
  }
  fan(x,w,frame=cream,b=.977,t=3.226,r=.254) {
    this.win(x,w,b,t,frame,{rise:r,arch:sand,count:w>1.4?2:1,split:t-.368});
    B(x-.069,-.121,t+r-.046,x+.069,.016,t+r+.168,sand);
  }
  upper(x,w=1.042,frame=white,b=4.36,t=6.292){
    this.win(x,w,b,t,frame,{head:sand,split:b+(t-b)*.467});
  }
  bow(x,w,b,t,frame=white,base=cream,d=.49){
    this.holes.push(v(x,w,b,t,frame,{sill:false,depth:.162,room:1.212,empty:true}));
    frontBay(x,w,b,t,frame,base,d);
    B(x-w*.5,.02,b,x+w*.5,1.312,b+.071,oak);
    B(x-w*.5,.02,t-.081,x+w*.5,1.317,t,cream);
    B(x-w*.5-.024,1.311,b,x+w*.5+.024,1.393,t,plaster);
    for(const s of sides)B(x+s*w*.5-.027,.006,b,x+s*w*.5+.029,1.318,t,stone);
    B(x-w*.286,.734,b+.071,x+w*.302,1.097,b+.497,oak);
  }
  door(x,no,n=4,w=1.464,col=oak,frame=cream,roof=true,depth=.653,run=.268){
    const top=.134+n*.164;
    const span=Math.min(w-.158,1.061);
    this.holes.push(entry(x,span,top,top+2.348,{wood:true,trim:col,depth:.224,split:top+2.018}));
    porch(this.f,x,no,w,n,col,frame,depth,roof,top,run);
  }
  finish() {
    wall(0,this.w,this.z-.057,this.h,this.m,this.holes,this.plan.id+this.i);
  }
  crown(frame=cream,depth=.195){
    band(0,this.w,this.h-.169,depth,frame);
  }
}
// Side returns and party walls stay closed where the adjoining building
// clips the opening. Only the specified lane elevations have service doors.
export function tail(F,wallColour,uppers=[],lower=[],door,stack){
  F.m=wallColour;
  const {w,h,z}=F;
  if(z<4.317&&h>5.786)for(const u of uppers){
    const x=u<0?w+u:u;
    F.win(x,.843,4.241,Math.min(5.996,h-.451),cream,{split:5.181,head:stone,room:.879});
  }
  if(z<1.07)for(const u of lower){
    const x=u<0?w+u:u;
    F.win(x,1.029,1.093,2.861,cream,{split:2.096,room:.919});
  }
  if(door!==undefined&&z<.06)F.holes.push(entry(door<0?w+door:door,1.004,.189,2.412,{trim:pine,wood:true,room:.963}));
  if(stack&&z<.18)pipe(stack<0?w+stack:stack,h-.069);
  if(w>1.131&&z<.093)B(0,-.031,.071,w,.028,.156,stone);
  if(h-z>.234)B(.001,-.082,h-.158,w-.001,.046,h+.036,tar);
}
