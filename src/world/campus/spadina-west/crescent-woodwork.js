// Historic parcel groups from the Harbord Village district plans. These
// are period reconstructions, not a survey of today's individual fittings.
import { M } from '../../../engine/geometry/context.js';
import { rod, quad } from '../core/geometry.js';
import { bracket, vergeBoard } from '../buildings/house-roofs.js';

const iron=new M(0x353637,.31), limestone=new M(0xb4a48d);
const flashing=new M(0x484646,.21), cream=new M(0xdac7aa);
const terra=new M(0x874537), ochre=new M(0xb58850);
// Gable rise, bay depth, entrance treatment and exposed brick. 596–600
// share a roofline. Keep Crabb's paired 582/584 symmetrical.
const survey={
  568:[3.14,.94,'balcony','wine'],570:[3.14,.94,'balcony','wine'],
  572:[2.6,.68,'hood','terracotta'],574:[2.6,.68,'hood','terracotta'],
  580:[3.27,.86,'oak','terracotta'],
  582:[3.02,.87,'arch','wine'],584:[3.02,.87,'arch','wine'],
  586:[2.44,.74,'hood','wine'],588:[2.78,.92,'gallery','terracotta'],
  590:[3.18,1.04,'arch','wine'],
  596:[3.04,.755,'terrace','terracotta'],598:[3.04,.755,'terrace','terracotta'],600:[3.04,.755,'terrace','terracotta'],
  602:[2.71,.87,'arch','wine'],604:[2.71,.87,'arch','wine'],
  606:[2.37,.72,'oak','terracotta'],608:[3.17,.95,'arch','wine']
};
export const crescentHouse=number=>survey[number];

export function streetDetails(w,number,portal,left,right,s,e,floor,trim){
  const [rise,d,style]=survey[number];
  const x=portal,c=(left+right)/2,peak=e+.91*rise;
  const wood=new M(trim),accent=number===588||number===608?ochre:cream;
  const recess=style==='terrace',covered=style==='gallery'||style==='oak';
  // Recesses along the cheek wall, inspection hatch, step handrails.
  const hand=style==='oak'?wood:iron;
  const apron=covered?1.37:1.076;
  for (const sign of [-1,1]){
    const u=x+.686*sign;
    const begin=style==='arch'?.615:.134;
    const end=apron-.048;
    rod(w.at(u,begin,1.677-.58*begin),w.at(u,end,1.677-.58*end),.029,hand,6);
    for(let k=0;k<=3;k++){
      const t=begin+(end-begin)*k/3;
      w.slab(u-.014,u+.014,t-.015,t+.015,Math.max(.135,.665-.55*t),1.671-.58*t,hand);
    }
    if(style==='arch')continue;
    const p=x+sign*(recess?.678:.774);
    if(covered||style==='balcony'){
      const front=apron-.107;
      w.slab(p-.107,p+.107,front-.112,front+.112,.122,.923,limestone);
      w.slab(p-.137,p+.137,front-.145,front+.145,.892,1.006,cream);
      w.slab(p-.071,p+.071,front-.078,front+.078,1.001,3.626,wood);
      for(const z of [1.02,1.19,3.12,3.34,3.474])
        w.slab(p-.098,p+.098,front-.096,front+.096,z,z+.079,accent);
      rod(w.at(p,front,3.014),w.at(p-.396*sign,front,3.53),.046,wood,5);
      rod(w.at(p,front,3.014),w.at(p,front-.604,3.53),.046,wood,5);
    }else{
      bracket(w,p,.018,3.466,.95,trim,!recess);
      rod(w.at(p,.076,2.84),w.at(p,.614,3.471),.05,wood,5);
    }
  }
  if(style!=='arch'){
    const r=recess?.825:.965, top=covered?apron+.08:style==='balcony'?1.117:.78;
    w.slab(x-r,x+r,-.047,top,3.464,3.624,wood);
    w.slab(x-r-.022,x+r+.022,top-.081,top+.031,3.576,3.661,accent);
    if(style==='balcony'||style==='gallery'){
      w.slab(x-r,x+r,-.067,top+.045,3.653,3.726,flashing);
      const z=style==='gallery'?4.56:4.692;
      w.slab(x-r,x+r,top-.113,top-.016,z,z+.081,wood);
      w.slab(x-r,x+r,top-.119,top-.009,3.847,3.935,wood);
      for(let j=0;j<=14;j++){
        const u=x-r+.043+(2*r-.086)*j/14;
        w.slab(u-.018,u+.018,top-.085,top-.044,3.724,z,accent);
      }
      for(const u of [x-r+.038,x+r-.038]){
        w.slab(u-.054,u+.054,top-.114,top-.011,3.716,z+.155,wood);
        w.slab(u-.071,u+.071,top-.14,top+.013,z+.109,z+.178,accent);
        w.slab(u-.042,u+.042,0,top-.061,z,z+.081,wood);
        for(let j=1;j<=7;j++)w.slab(u-.014,u+.014,j*top/8-.013,j*top/8+.013,3.719,z,wood);
      }
    }else{
      quad(w.at(x-r-.058,top+.11,3.664),w.at(x+r+.058,top+.11,3.664),
           w.at(x+r+.058,-.02,4.067),w.at(x-r-.058,-.02,4.067),flashing);
      w.slab(x-r-.058,x+r+.058,top-.052,top+.11,3.638,3.676,flashing);
      if(!recess)for(let j=-5;j<=5;j++)
        w.slab(x+j*.159-.037,x+j*.159+.037,top-.073,top+.019,3.388,3.492,wood);
    }
  }
  // Water table, alternating cut-stone jambs and inset masonry panels.
  const a=left+.216,b=right-.216;
  const limestoneBand=number===590||number===608||number===580;
  if(limestoneBand||style==='balcony'){
    w.slab(left-.042,right+.042,d+.072,d+.144,floor-.089,floor+.084,limestone);
    for(const u of [left+.111,right-.111]){
      for(const z of [1.026,1.263,3.401,floor+.45,floor+.68,e-.78,e-.554])
        w.slab(u-.137,u+.137,d-.04,d+.111,z,z+.121,limestone);
    }
  }else{
    for(let z of [1.094,floor+.18])for(let j=0;j<8;j++){
      const u=a+(b-a)*j/8;
      w.slab(u,u+(b-a)*.12,d-.003,d+.042,z,z+.103,j%2?terra:ochre);
    }
  }
  // Paired consoles and a projecting rake return at the gable spring.
  for(const sign of [-1,1]){
    const u=c+sign*(s-.27);
    bracket(w,u,d+.002,e-.094,.653,trim,style==='arch'||covered);
    if(!recess)vergeBoard(w,c+s*sign,e-.051,c,peak-.031,d+.257,.041,accent.col);
  }
  if(recess||covered||style==='arch'||number===590){
    const tie=peak-.71,span=s*.71/(rise*.91);
    w.slab(c-span,c+span,d+.168,d+.246,tie-.079,tie,wood);
    w.slab(c-.046,c+.046,d+.16,d+.267,tie-.167,peak+.194,wood);
    w.slab(c-.073,c+.073,d+.153,d+.274,peak+.068,peak+.138,accent);
    for(const sign of [-1,1]){
      rod(w.at(c,d+.224,tie),w.at(c+sign*span*.5,d+.224,tie+.339),.024,accent,5);
      if(covered)for(let j=0;j<5;j++){
        const t=(j+1)/10;
        const p=c+sign*s*(1-t);
        w.slab(p-.025,p+.025,d+.172,d+.228,e-.12+t*rise*.91-.198,e-.074+t*rise*.91,wood);
      }
    }
  }
  if(number===588||number===590||number===608||number===580){
    // Segmented attic fan with a deep stone hood.
    const z=e+rise*.49+.123;
    for(let i=0;i<12;i++){
      const p=i*Math.PI/12,q=(i+1)*Math.PI/12;
      const at=(a,r)=>w.at(c+r*Math.cos(a),d+.164,z+r*.639*Math.sin(a));
      quad(at(p,.465),at(q,.465),at(q,.339),at(p,.339),i===5||i===6?cream:limestone);
    }
  }
  // Stacked panes and sill apron on the attic sash.
  w.slab(c-.02,c+.02,d+.098,d+.137,e+.231,e+rise*.49-.025,wood);
  w.slab(c-.447,c+.447,d+.013,d+.153,e+.093,e+.141,accent);
}
