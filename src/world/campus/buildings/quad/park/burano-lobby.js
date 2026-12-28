// The residential entry is one bay north of the Nando’s frontage. The
// textured sidelight, two leaves and two clear plates are all set behind
// the buff brick walls, as in the close residential entry photographs.
import {
  M,v,Z,rod,quad,letters,aluminium,metal,zinc,brass,segment,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { buff,grey,terra,pane,courses,sconce,milk,grout,sand,oak,cap } from './mclaughlin-door.js';

const dark=new M(0x262829,.32),warm=new M(0xc99354,.0218),
  inner=new M(0x926c4e,.37938),cream=new M(0xd8bb86,.0214),
  paper=new M(0xedebe5,.38),warning=new M(0xac2f2e,.35),
  frit=new M(0x80afad,.42),vein=new M(0x568080,.47),
  bowl=new M(0x3d393b,.0214),tuft=new M(0x64743b,.0217);
function planter(f,u,d) {
  const p=f.at(u,.147,d);
  rod(p,p.add(Z.scale(.628)),.223,bowl,11,.279);
  rod(p.add(Z.scale(.613)),p.add(Z.scale(.653)),.286,bowl,11);
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5,c=Math.cos(a),s=Math.sin(a),r=j%2?.351:.524;
    const at=(d,h)=>p.add(v(d*c,d*s,h));
    const h=j%2?1.14:1.337;
    rod(at(.075,.631),at(.206,h),.025,tuft,4,.047);
    rod(at(.206,h),at(r,h-.166),.071,tuft,4,.013);
  }
  block(p.x-.19,p.y-.195,p.x+.19,p.y+.195);
}
function inset(f,l,r) {
  // Three walls of the foyer, including the warm timber screen set
  // behind the second pair of doors and the lit reveal above the desk.
  f.ledge(l,r,.122,.162,-7.438,-.042,cap);
  f.ledge(l,r,3.29,3.401,-7.428,-1.364,grey);
  for(const a of [l+.019,r-.017])f.ledge(a-.048,a+.048,.165,3.831,-7.598,-.929,terra);
  f.panel(l,r,.16,3.5,-7.414,inner);
  for(let j=0;j<20;j++) {
    const a=l+(r-l)*j/20;
    f.ledge(a,a+.096,.163,3.38,-7.427,-7.223,warm);
  }
  f.ledge(l+.26,l+2.279,.171,1.026,-6.359,-5.481,oak);
  f.ledge(l+.209,l+2.36,1.021,1.136,-6.413,-5.424,cream);
  f.panel(l+.684,l+1.604,1.136,1.588,-5.938,dark);
  f.panel(l,r,.163,3.43,-4.155,pane);
  for(const a of [l+.029,l+1.899,l+2.943,r-1.109,r-.126])
    f.ledge(a-.03,a+.03,.156,3.319,-4.237,-4.09,aluminium);
  for(const y of [-2.046,-4.093,-6.997]){
    f.ledge(l+.11,r-.11,3.224,3.293,y-.168,y,milk);
    for(const a of [l+.193,r-.196])f.ledge(a-.067,a+.071,2.719,3.232,y-.163,y,brass);
  }
  emitter(f.at((l+r)/2,3.106,-2.869),7.332,23,0xffd095);
}
export function lobby(f) {
  const x=f.width*.5,l=x-2.786,r=x+2.796,c=x+.614,d=-.952;
  inset(f,l,r);
  f.panel(l,r,.158,3.944,d,pane);
  f.ledge(c+1.086,r,.168,3.944,-1.258,-1.11,frit);
  // Kiln-fired ceramic pattern over the southern light.
  for(let j=0;j<25;j++) {
    const h=.211+j*.137;
    for(let k=0;k<5;k++) {
      const a=c+1.131+k*.127+(j%2)*.037;
      f.panel(a,a+.027,h,h+.035,-1.092,vein);
    }
  }
  for(const a of [l+.031,l+1.21,c-1.042,c+1.043,r-.031])
    f.ledge(a-.03,a+.03,.155,3.835,d-.098,d+.042,dark);
  for(const u of [c-1.018,c,c+1.009])
    f.ledge(u-.033,u+.032,.168,2.634,d-.066,d+.056,aluminium);
  f.ledge(c-1.073,c+1.058,2.59,2.728,d-.136,d+.123,aluminium);
  f.ledge(c-1.071,c+1.064,2.727,2.781,d-.092,d+.073,dark);
  f.ledge(c-1.079,c+1.061,.162,.237,d-.105,d+.101,aluminium);
  f.ledge(l,r,3.758,3.852,d-.055,d+.081,metal);
  letters(f,'832',c,2.915,.706,.289,d+.03,dark);
  for(const s of [-1,1]) {
    const a=c+.124*s;
    for(const h of [.412,1.653])
      rod(f.at(a,h,d),f.at(a,h,d+.128),.019,aluminium,8);
    rod(f.at(a,.26,d+.111),f.at(a,1.774,d+.111),.023,aluminium,8);
    const outer=s<0?l:r,edge=s<0?.433:f.width-.438;
    const b=Math.min(edge,outer),t=Math.max(edge,outer);
    f.ledge(b,t,.148,.428,-.985,.061,grey);
    f.ledge(b,t,.428,3.931,-1.027,.015,terra);
    courses(f,b,t,.439,3.819,.025,.428,.16);
    const fix=f.at(outer,0,.014),room=f.at(outer,0,-.942);
    const ret=s<0?segment([room.x,room.y],[fix.x,fix.y]):segment([fix.x,fix.y],[room.x,room.y]);
    courses(ret,0,ret.width,.428,3.826,.012,.398,.15);
    ret.ledge(.317,.675,1.233,1.811,-.014,.018,paper);
    ret.panel(.342,.649,1.649,1.776,.027,warning);
    ret.panel(.402,.586,1.473,1.577,.029,warning);
    for(let i=0;i<4;i++)ret.panel(.353,.623,1.261+i*.045,1.275+i*.045,.031,zinc);
    sconce(f,s<0?.642:f.width-.645,2.994,.209,.211);
  }
  f.ledge(0,f.width,3.818,4.473,-.984,.019,buff);
  courses(f,.443,f.width-.443,3.872,4.473,.033,1.295,.371);
  f.ledge(l,r,3.763,3.834,-.966,.018,cap);
  f.ledge(l-.032,r+.036,3.813,3.952,-.043,.05,metal);
  for(let i=0;i<4;i++) {
    const p=f.at(l+.682+i*1.408,3.739,-.474);
    rod(p,p.add(Z.scale(.039)),.088,zinc,8);
    rod(p.add(Z.scale(-.02)),p.add(Z.scale(.008)),.067,milk,8);
  }
  letters(f,'832',.652,1.962,.641,.197,.263,dark);
  f.ledge(r-.614,r-.46,.157,1.256,-.349,-.167,zinc);
  f.ledge(r-.633,r-.421,1.173,1.304,-.346,-.145,aluminium);
  f.panel(r-.601,r-.458,1.191,1.281,-.133,dark);
  f.panel(r-.582,r-.552,1.242,1.275,-.126,milk);
  const p=f.at(r-.534,.155,-.201);
  block(p.x-.08,p.y-.089,p.x+.081,p.y+.091);
  planter(f,r-.258,-.55);
  planter(f,l+.266,-.524);
}
