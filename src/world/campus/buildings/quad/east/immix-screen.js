// IMMIX has three types of guard. The long white bands carry a faint
// branch pattern. The short stack above the bell has plain glass and
// the two exposed amenity decks use clear panels. On the flanks only
// the vertical transoms, seals, brackets and furnishings are instanced.
import { B,M,X,Y,Z,v,quad,face,panel,rod,glazing,lead,iron,ash,zinc,cream } from '../../axis-north/fabric.js';
import { vision,spandrel } from '../../../../../engine/materials/solar-control.js';
import { roomLight,sash,living,study,room } from './assembly.js';
import { studio,slats,dining } from './suites.js';
const board=new M(0x35373a,.38),pale=new M(0xb7bab7,.43),shadow=new M(0x464748,.391);
const black=new M(0x25272b,.386),hood=new M(0x434342,.377),ivory=new M(0xc0baa9,.0214);
const white=new M(0xd2d4d2,.424),stipple=new M(0xa3abae,.396),bright=new M(0xe1ded7,.447);
const lap=new M(0x888b89,.421),fluid=new M(0xb6bfc3,-8),bead=new M(0xc2c8cb,.431);
const opal=new M(0xb7c2c5,spandrel),ashGlass=new M(0x657079,spandrel);
const tint=new M(0x92a1a2,vision),clear=glazing(-7);
const linen=new M(0xd4c9b4,.0212),timber=new M(0x92775d,.0218),silver=new M(0xa6a8a6,.461);
const cobalt=new M(0x313b45,.0212),gold=new M(0x9f825d,.443);
function prep(fine){
  // Pale peninsula and the two dark stools from the model apartment.
  panel(-.764,.818,.836,.432,.516,linen);
  panel(-.616,.696,1.116,.463,1.743,ivory);
  if(!fine)return;
  B(-.784,.562,.439,.746,1.046,.519,linen);
  B(-.682,.703,.024,.639,1.017,.482,pale);
  for(const x of [-.419,.297]){
    B(x-.132,.219,.37,x+.136,.573,.424,board);
    B(x-.132,.19,.412,x+.136,.229,.671,black);
    for(const a of [x-.098,x+.087])B(a,.28,.04,a+.039,.433,.407,iron);
  }
  for(const x of [-.771,-.31,.161])B(x,1.086,1.182,x+.43,1.291,1.708,linen);
  B(.133,.858,.498,.176,.925,.821,zinc);
  B(.134,.794,.785,.284,.928,.817,lead);
  B(-.419,.783,.532,-.211,.919,.711,white);
}
function lounge(fine){
  panel(-.798,.508,.853,.064,.61,cobalt);
  panel(.594,.666,.554,.086,1.233,gold);
  panel(.41,.815,.478,.843,1.224,linen);
  if(!fine)return;
  B(-.819,.587,.062,.476,1.241,.341,cobalt);
  B(-.829,1.048,.331,.489,1.311,.612,cobalt);
  for(const x of [-.818,.384])B(x,.588,.284,x+.103,1.187,.469,linen);
  B(.572,.489,.053,.624,.566,1.107,gold);
  B(.397,.395,.978,.783,.776,1.247,linen);
  B(-.387,.221,.203,.312,.634,.254,timber);
  B(-.141,.291,.037,.036,.419,.224,black);
  for(const x of [-.923,-.835,-.744])face(v(x,.112,.021),v(.058,.092,0),Z.scale(1.873),linen);
}
const full=sash([.299,.639],board,[.817],[1,.019,.806]);
const short=sash([.479],black,[.82],[0,.214,.812]);
const narrow=sash([],black,[.812]);
const slider=sash([.24,.482,.75],shadow,[.858],[1,.031,.849]);
const xFrame=sash([.329,.681],board,[.305],[1,.319,.976]);
export const suites={
  den:{frame:short,contents:studio,back:study,glass:tint},
  dining:{frame:full,contents:dining,back:living,glass:clear},
  main:{frame:slider,contents:lounge,back:living,glass:fluid},
  bed:{frame:full,contents:slats,back:room,glass:tint},
  kitchen:{frame:full,contents:prep,back:living,glass:clear},
  corner:{frame:narrow,back:study,glass:tint},
  joint:{frame:xFrame,back:room,contents:slats,glass:tint},
};
function bolted(decor){
  return fine=>{
    for(const x of [0,1,2,3]){
      panel(x-.006,x+.008,-.019,-.18,1.102,lap);
      if(!fine)continue;
      for(const z of [-.113,.016,.972]){
        B(x-.021,-.029,z-.029,x+.019,.031,z+.026,board);
        B(x-.008,-.037,z-.011,x+.011,-.019,z+.013,silver);
      }
    }
    if(!fine||!decor)return;
    // Broken silver strokes stay within a single laminated piece.
    // Each seam is a real gap with restrained, satin-etched backing.
    for(const [x,z,u,h,w]of [[.039,.141,.49,.72,.016],[.491,.71,.628,1.059,.012],
      [.341,.535,.7,.272,.011],[.651,.182,.93,.599,.013],[.814,.421,.899,.397,.009],
      [1.064,.847,1.441,.632,.011],[1.217,.756,1.438,1.059,.017],[1.347,.247,1.746,.986,.022],
      [1.373,.283,1.822,.38,.014],[1.583,.72,1.812,.662,.01],[1.971,.109,1.788,.274,.014],
      [2.024,.244,2.471,.946,.016],[2.123,.396,2.597,.458,.022],[2.353,.753,2.199,.844,.011],
      [2.614,.291,2.945,.642,.009],[2.801,.488,2.628,.901,.022],[2.492,.403,2.26,.217,.012]])
      quad(v(x,-.013,z),v(u,-.012,h),v(u+.004,-.013,h+.004),v(x+w,-.013,z+.008),stipple);
  };
}
const etched=bolted(true),plain=bolted(false);
export function ribbonRail(fit,a,b,y,z,detail){
  const n=Math.max(1,Math.round((b-a)/4.641));
  const w=(b-a)/n;
  panel(a,b,y+.029,z-.167,z+1.089,white);
  panel(a,b,y+.012,z-.177,z+1.073,detail?opal:fluid);
  for(let j=0;j<n;j++)fit(detail?etched:plain,a+w*j,y,z,w/3,1,59);
  B(a,y-.021,z+1.058,b,y+.079,z+1.12,bright);
  panel(a,b,y-.018,z-.214,z-.141,board);
}
function divide(x,y,z,t){
  B(x-.042,y+.38,z+.12,x+.036,y+1.594,t-.11,board);
  face(v(x-.048,y+.475,z+.288),Y.scale(.961),Z.scale(1.824),ashGlass);
  face(v(x+.048,y+.475,z+.288),Z.scale(1.824),Y.scale(.961),ashGlass);
}
export function strip(fit,a,b,edges,plan,d,detail=true,dividerIndices=[]){
  // d = outer balcony to glazing line. A flush wall has d = 0.
  const lo=edges[0],hi=edges.at(-1),tot=plan.reduce((s,[w])=>s+w,0),scale=(b-a)/tot;
  let end=a;
  for(const [i,[nominal,kind]]of plan.entries()){
    const width=nominal*scale,u=end+width;
    const section=suites[kind],l=end+.058,r=u-.046;
    panel(end,l,d,lo,hi,board);
    panel(r,u,d,lo,hi,board);
    if(kind==='joint')B(end-.021,d-.136,lo,end+.108,d+.147,hi,black);
    for(let j=1;j<edges.length;j++){
      const z=edges[j-1],t=edges[j],bottom=z+(d?.193:.334),top=t-.297;
      panel(l,r,d,z,bottom,board);
      roomLight(fit,l,r,bottom,top,{...section,trim:shadow,set:.129,depth:2.214,
        frameRange:61,contentsRange:48},d);
      panel(l,r,d,top,t,hood);
      if(d&&dividerIndices.includes(i))divide(end,0,z,t);
    }
    end=u;
  }
  if(d){
    for(const z of edges){
      B(a,.012,z-.186,b,d+.221,z+.092,ivory);
      if(z!==hi)ribbonRail(fit,a,b,0,z,detail);
    }
  }else{
    for(const z of edges.slice(1,-1))panel(a,b,-.021,z-.214,z+.112,ashGlass);
  }
}
export function reveal(fit,x,d,z,t,inside=true,cladding=board){
  // Balcony return or wall at the end of a stack.
  face(v(x,0,z),inside?Y.scale(d):Z.scale(t-z),inside?Z.scale(t-z):Y.scale(d),cladding);
  B(x-.062,-.054,z,x+.062,.043,t,black);
}
export function fixCorner(fit,x,d,edges,sign=1){
  const lo=edges[0],hi=edges.at(-1);
  B(x-.064,d-.109,lo,x+.074,d+.088,hi,board);
  for(const z of edges.slice(0,-1)){
    face(v(x,.041,z-.148),Y.scale(d),Z.scale(1.232),white);
    face(v(x+.016*sign,.052,z-.139),Z.scale(1.23),Y.scale(d),opal);
    B(x-.029,.037,z+1.053,x+.038,d+.014,z+1.118,bright);
  }
}
