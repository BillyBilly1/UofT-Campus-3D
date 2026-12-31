// 190 John, lower drive. A TCHC design brief specifies one underground
// level accessed off John. The outer piers, overhang and approach line are
// surveyed. The covered section is reconstructed behind the last visible
// street return, with the shutter kept shut at the end of the visible ramp.
import {M,B,v,X,Y,Z,pi,tau,div,quad,tri,rod,rodZ,panel,beam,emitter,span,alloy} from './craft.js';
import {aprons,aptRamp,gradeAtGate,pillars190,aptPaving} from './190-plan.js';
import * as c from './190-kit.js';

const [left,right,start,gate]=aprons;
const asphalt=new M(0x69655e,.0213),grout=new M(0x48443e,.0214),
 zinc=new M(0x7a8584,.54),rim=new M(0x959998,.44),casing=new M(0xc4c5c2,.38),
 cover=new M(0x535757,.531),baffle=new M(0x373a3b,.42),guard=new M(0x1e2322,.38),
 signal=new M(0xc98b41,.31),silver=new M(0xafbdc0,.635),reflector=new M(0x718184,.73),
 primer=new M(0xa79f87,.0214),wall=new M(0x918b80,.0214),soffit=new M(0xd1c3ae,.0212);
const at=(u,t,d=0)=>v(u,t,aptRamp(t)+d);

function tread(){
  quad(at(left,start),at(right,start),at(right,gate),at(left,gate),asphalt);
  // Cast with two staggered runs of shallow grooves. The lower drain
  // follows the slope. Its grate is recessed into an inset frame.
  for(let k=0;k<46;k++){
    const t=div(k,46,start+.184,gate-.527);
    for(let i=0;i<2;i++){
      const x=div(i,2,left+.107,right-.107),y=div(i+1,2,left+.107,right-.107);
      const a=i?t+.076:t,b=i?t:t+.076;
      const m=i?x+.011:x,n=i?y:y-.011;
      quad(at(m,a,.003),at(n,b,.003),at(n,b+.016,.003),at(m,a+.016,.003),grout);
      quad(at(m,a+.018,.004),at(n,b+.018,.004),at(n,b+.027,.004),at(m,a+.027,.004),primer);
    }
  }
  const d=gate-.719,e=d+.258;
  quad(at(left+.021,d,.007),at(right-.021,d,.007),at(right-.021,e,.007),at(left+.021,e,.007),baffle);
  for(const t of [d,d+.135,e])
    beam(at(left+.019,t,.009),at(right-.019,t,.009),.014,.024,cover,Z);
  for(let x=left+.074;x<right-.067;x+=.069){
    beam(at(x,d,.015),at(x,e,.015),.009,.027,rim,Z);
  }
  for(let [x,a]of [[left,.064],[right,-.064]]){
    const p=at(x,start),q=at(x,gate),u=at(x+a,start),t=at(x+a,gate);
    const s=Z.scale(.092);
    if(a>0){
      quad(p.add(s),u.add(s),t.add(s),q.add(s),c.dull);quad(u,t,t.add(s),u.add(s),grout);
    }else{
      quad(u.add(s),p.add(s),q.add(s),t.add(s),c.dull);quad(t,u,u.add(s),t.add(s),grout);
    }
  }
}
function retaining(){
  // Keep the 1.38 m gap between the south post and the return, as
  // distinct from the narrow, roofed service slot behind it.
  for(const [u,t,a,b]of pillars190){
    B(u,t,.077,a,b,3.073,c.brick);
    B(u-.004,t-.005,.073,a+.004,b+.004,.426,c.tower);
    B(u-.007,t-.009,.425,a+.007,b+.008,.474,c.pale);
  }
  B(.001,2.045,gradeAtGate-.155,left,12.573,3.122,c.brick);
  B(.411,2.292,gradeAtGate-.141,left-.003,12.559,2.724,wall);
  B(right,7.45,gradeAtGate-.154,6.425,12.573,3.132,wall);
  for(const [a,b]of [[2.241,2.465],[3.13,4.93],[5.595,7.45]]){
    B(right,a,gradeAtGate-.133,6.304,b,.548,c.tower);
    B(right-.012,a,.539,6.336,b,.617,c.pale);
    c.rail([6.146,a+.024],[6.146,b-.024],.617,.961,Math.ceil(b-a));
  }
  for(const [a,b]of [[2.465,3.13],[4.93,5.595]])B(right,a,gradeAtGate-.147,6.58,b,.092,c.tower);
  // Paint and joint lines inside both kerbs are aligned with the drive.
  for(let [u,sign]of [[left,1],[right,-1]]){
    const x=u+sign*.004;
    for(let i=0;i<2;i++){
      const h=.151+i*.127;
      const m=at(x,start,h),n=at(x,gate,h),s=Z.scale(.068);
      if(sign>0)quad(m,n,n.add(s),m.add(s),i?primer:signal);
      else quad(n,m,m.add(s),n.add(s),i?primer:signal);
    }
    for(const t of [2.422,4.107,5.448,7.683,9.862,11.881]){
      const a=aptRamp(t),b=u===right&&t<7.4?.523:2.669;
      B(u-.006,t-.007,a,u+.005,t+.008,b,grout);
    }
  }
  // Ceiling and fascia at the John return. The small plates, exposed
  // white conduit and surveillance unit are legible in the street view.
  B(.061,.015,2.82,8.645,12.592,3.173,c.ceil);
  B(.578,.001,2.786,6.098,.957,2.844,soffit);
  B(.58,.018,2.798,5.991,.247,3.202,c.brick);
  c.soldiers(.021,6.211,2.821,3.013,-.014);
  B(.018,-.009,3.012,6.193,.139,3.224,c.row);
  for(let x of [1.701,3.429,5.157,6.885])
    B(x-.008,.988,2.814,x+.008,11.944,2.847,primer);
  for(const t of [2.316,5.446,8.576,11.707]){
    B(.51,t-.016,2.811,8.64,t+.011,2.844,primer);
    B(.505,t-.202,2.638,6.158,t+.181,2.821,c.ceil);
    c.lamp(3.247,t,2.635);
  }
  emitter(v(3.224,3.689,2.455),4.816,.323,0xffe3c4);
  emitter(v(3.223,9.014,2.33),4.281,.236,0xffe5cb);
  for(let x of [.862,1.055]){
    rod(v(x,.219,2.586),v(x,11.928,2.586),.027,zinc,8);
    for(const t of [.44,3.667,6.469,9.883]){
      rodZ(x,t,2.568,2.846,.009,c.gun,6);
      rod(v(x,t-.031,2.586),v(x,t+.031,2.586),.037,alloy,8);
    }
  }
}
function roundPlate(){
  // The photo shows the pale reverse of a small circular fixture under
  // the overhang. Its use is not established by that view alone.
  const centre=v(.855,.401,2.337),normal=v(.735,-.654,.181).unit();
  const ax=Z.cross(normal).unit(),up=normal.cross(ax).unit();
  rod(v(.479,.45,2.239),centre,.026,zinc,9);
  B(.551,.287,2.16,.607,.531,2.361,zinc);
  const r=.228;
  const point=(i,d,depth)=>centre.add(ax.scale(Math.cos(i*tau/24)*d))
    .add(up.scale(Math.sin(i*tau/24)*d)).add(normal.scale(depth));
  for(let i=0;i<24;i++){
    tri(point(i,r,.018),point(i+1,r,.018),point(i,0,.054),reflector);
    tri(point(i+1,r,-.017),point(i,r,-.017),point(i,0,-.047),casing);
    quad(point(i+1,r,.018),point(i,r,.018),point(i,r,-.017),point(i+1,r,-.017),silver);
  }
}
function shutter(){
  const top=1.829,h=gradeAtGate;
  B(left-.01,gate,h-.12,right+.019,12.573,2.861,baffle);
  B(left+.193,gate-.037,h+.019,right-.169,gate+.011,top,zinc);
  for(const x of [left+.125,right-.133]){
    B(x-.076,gate-.113,h-.016,x+.082,gate+.053,top+.147,guard);
    B(x-.058,gate-.129,h-.008,x+.073,gate-.096,top+.101,cover);
    for(let z=h+.15;z<top;z+=.467){
      rod(v(x,gate-.133,z),v(x,gate-.147,z),.024,rim,7);
    }
  }
  for(let i=0;i<26;i++){
    const z=div(i,26,h+.101,top-.021),q=div(i+1,26,h+.101,top-.021);
    B(left+.195,gate-.061,z,right-.189,gate-.031,z+.027,i%2?cover:rim);
    panel(left+.213,right-.202,gate-.071,q-.012,q,cover);
    if(i>=12&&i<16){
      for(let k=0;k<13;k++){
        const a=div(k,13,left+.284,right-.244),b=div(k+1,13,left+.284,right-.244);
        panel(a+.036,b-.036,gate-.063,z+.037,q-.02,baffle);
      }
    }
  }
  B(left+.161,gate-.083,h+.006,right-.151,gate-.023,h+.115,guard);
  B(left+.026,gate-.311,top-.012,right-.029,gate+.09,top+.362,zinc);
  B(left+.038,gate-.326,top-.015,right-.023,gate-.298,top+.027,baffle);
  for(let i=0;i<3;i++){
    const x=left+.414+i*1.595;
    B(x,gate-.093,top+.438,x+1.332,gate+.011,top+.787,cover);
    for(let j=0;j<7;j++)B(x+.041,gate-.129,top+.477+j*.041,x+1.29,gate-.082,top+.492+j*.041,zinc);
  }
}
export function housingGarage(){
  c.aptGroup('John vehicle entrance and sloping drive',()=>{
    tread();retaining();roundPlate();shutter();
  });
}
