import {hudsonGallery, junctionY} from './hbc-gallery.js';
// Queen Street W. The Rudy Adlaf Bridge replaces the earlier 1978 span.
// References: Zeidler & WilkinsonEyre as-built photographs, the PCL
// cladding schedule and Toronto Council 2016 attachment B, sheets A403–4.
// Sections are derived in metres and joined on a skew axis. No facsimile
// of the etched artwork is used. The etched finish is a material study.
import {
  B,M,v,group,quad,tri,bay,span,tube,rod,pole,type,plate,strip,slab,
  nickel,steel,aluminium,bronze,gasket,led,warm,soffit,concrete,emitter,
} from './construction.js';
import {
  hudson,queenDoors,run,expansion,centreline,deck,section,hudsonFloor,
  tecFloor,queenFloor,northSill,southSill,harbour,
} from './bridge-plan.js';
const south=hudson[1],north=queenDoors[1];
const crystal=new M(0xa2bac8,-8.365),pale=new M(0xc9d9dd,-8.365),
  guard=new M(0xbed3d9,-8.365), polished=new M(0x8f9497,.532),
  oxide=new M(0x67443a,.442),steelWeb=new M(0x464547,.49),
  exposed=new M(0xb9b4af,.472),profile=new M(0xd9d6ce,.441),
  panel=new M(0xc7c7c3,.44),frosted=new M(0xc6d8e4,1.217),
  liner=new M(0xbbbebd,.321),matte=new M(0x242628,.408),
  patina=[0x846454,0x735448,0x7b5742,0x806052,0x785846,0x826758].map(c=>new M(c,.471)),
  slate=[0x777b7e,0x7b7f81,0x797c7e,0x808284].map(c=>new M(c,.0215)),
  granite=new M(0x96918b,.0213),alabaster=new M(0xd8c8ad,.0212),
  terrazzo=new M(0xd3c9b7,.0214),accent=new M(0x8b7760,.0212),
  whiteFrit=new M(0xd7d8d3,.692),lightBand=new M(0xd3ecfb,1.185);
const blend=(a,b,t)=>a+(b-a)*t;
const limit=t=>Math.min(1,Math.max(0,t));
// Fit to section mark elevations and the 2023 surface returns. Only
// the street crown and kerb clearances are dimensioned on the drawings.
const base=[
  [south,4.766,.129],[-1449.771,5.238,.056],
  [-1443.93,5.38,0],[-1437.632,5.212,-.049],
  [-1430.321,4.733,-.079],[north,4.132,-.088],
];
const crown=[
  [south,9.802,.067],[-1450.197,10.076,.042],
  [-1444.335,10.214,.023],[-1437.342,10.347,.015],
  [-1432.633,10.418,0],[north,10.142,-.048],
];
// Edge connectivity is preserved from one end to the other. Five
// lower facets shift toward the soffit while the western side flattens.
// Varying the section itself keeps the floor and public headroom level.
const decagon=[
  [-.873,0],[.873,0],[2.337,.085],[2.91,.421],[2.313,.779],
  [.873,1],[-.873,1],[-2.313,.779],[-2.91,.421],[-2.337,.085],
];
const rectangle=[
  [.037,0],[2.575,0],[2.575,.214],[2.575,.731],[2.575,1],
  [0,1],[-2.575,1],[-2.575,.073],[-2.575,0],[-1.574,0],
];
export function skin(y,i,inset=0){
  const k=limit((y-south-.725)/(run-1.425));
  const s=decagon[i%10],t=rectangle[i%10];
  const x=blend(s[0],t[0],k),f=blend(s[1],t[1],k);
  const z=section(y,base),h=section(y,crown);
  // Along the skew cut the 4.2 m clear width reads slightly wider.
  return v(centreline(y)+x*(expansion-inset/2.63),y,blend(z+inset,h-inset,f));
}
const slice=(a,b,t)=>v(blend(a.x,b.x,t),blend(a.y,b.y,t),blend(a.z,b.z,t));
const coloured=(m,j)=>m?patina[(m*7+j*11)%patina.length]:(j===0||j===1||j===9?frosted:crystal);
function ringBand(a,b,index,collar=false) {
  // Each glass/bronze panel has its own corner positions. Tessellate
  // in the axial direction to capture camber without coplanar overlaps.
  const solid=index>0;
  for(let j=0;j<10;j++){
    const material=coloured(index,j),metal=j===0||j===1||j===9;
    const finish=solid?profile:metal?lightBand:collar?pale:crystal;
    const point=(y,t,dist)=>slice(skin(y,j,dist),skin(y,j+1,dist),t);
    for(let k=0;k<3;k++){
      const l=blend(a,b,k/3),r=blend(a,b,(k+1)/3);
      const outside=(u,d=0)=>point(u,d,0);
      const inside=(u,d=0)=>point(u,d,solid?.169:.026);
      quad(outside(l),outside(r),outside(r,1),outside(l,1),material);
      quad(inside(l),inside(l,1),inside(r,1),inside(r),finish);
      tube(outside(l),outside(r),.013,gasket,5);
      tube(inside(l),inside(r),.011,solid?gasket:nickel,5);
      if(solid) {
        for(const t of (metal?[.029,.055,.081,.916,.942,.968]:[.055,.933])){
          const p=(y,u)=>point(y,t+u,-.004);
          quad(p(l,0),p(r,0),p(r,.009),p(l,.009),oxide);
        }
      }
    }
    for(const t of [a,b]){
      const p=skin(t,j),q=skin(t,j+1);
      const u=skin(t,j,.173),w=skin(t,j+1,.173);
      if(solid){
        const m=index%3===1?steelWeb:polished;
        if(t===a)quad(p,q,w,u,m);else quad(q,p,u,w,m);
        tube(u,w,.017,steelWeb,5);
      }
      if(t===a||t===north)tube(p,q,.017,solid?oxide:gasket,5);
    }
  }
}
function cladding(){
  group('Queen West • Rudy Adlaf Bridge / tapered bronze bays and glazed collars');
  // The bronze bands get finer toward the north while the glass widens.
  // Nineteen opaque rings with ten perimeter patches each. Two end
  // collars and the nineteen interleaved clear strips complete the skin.
  const a=south+.725,b=north-.7;
  ringBand(south,a,0,true);
  for(let j=0;j<19;j++){
    const l=blend(a,b,j/19),r=blend(a,b,(j+1)/19);
    const t=blend(l,r,.682-.573*(j/18));
    ringBand(l,t,j+1);
    ringBand(t,r,0);
  }
  ringBand(b,north,0,true);
}
function surface(y,x,z) {
  const w=y>=south&&y<=north?expansion:1;
  return v(centreline(y)+w*x,y,deck(y)+z);
}
function deckModel(){
  group('Rudy Adlaf Bridge • cambered box girder, drain grilles and illuminated handrails');
  const course=(a,b,count,bridge)=>{
    for(let j=0;j<count;j++){
      const l=blend(a,b,j/count),r=blend(a,b,(j+1)/count);
      const p=(x,z)=>surface(l,x,z),q=(x,z)=>surface(r,x,z);
      const bed=(x,y,z,m)=>quad(p(x,z),p(y,z),q(y,z),q(x,z),m);
      const wall=(x,z,h,m)=>quad(p(x,z),q(x,z),q(x,h),p(x,h),m);
      const side=(x,y,z,h,m)=>quad(p(x,z),q(x,z),q(y,h),p(y,h),m);
      bed(-2.097,2.097,-.009,bridge?matte:accent);
      bed(2.104,-2.104,-.062,exposed);
      for(let i=0;i<5;i++){
        const u=(i-2)*.7832;
        const t=l+.004,k=r-.004;
        quad(surface(t,u-.388,0),surface(t,u+.388,0),
          surface(k,u+.388,0),surface(k,u-.388,0),
          bridge?slate[(j*7+i*3)%4]:granite);
      }
      if(!bridge) {
        bed(1.956,2.114,0,slate[0]);
        bed(-2.114,-1.956,0,slate[0]);
        continue;
      }
      for(const d of [-1,1]){
        // Vertical sides of the closed box and tapered transverse arms.
        wall(d*1.473,d===1?-.85:-.058,d===1?-.058:-.85,steelWeb);
        side(d*1.469,d*2.113,-.29,-.069,d===1?exposed:nickel);
        wall(d*2.11,d===1?-.113:.054,d===1?.054:-.113,polished);
        if(j%2===0){
          const A=p(d*1.476,-.264),B=p(d*2.065,-.065);
          tube(A,B,.032,steel,5);
        }
        // Side drain, fine slots, continuous nosing light and glass
        // balustrade. No solid handrail ends jut into the clear route.
        bed(d===1?1.96:-2.061,d===1?2.061:-1.96,.001,steel);
        for(let k=0;k<10;k++) {
          const t=blend(l,r,(k+.182)/10),s=blend(l,r,(k+.537)/10);
          const u=d===1?1.977:-2.042,w=d===1?2.042:-1.977;
          quad(surface(t,u,.004),surface(t,w,.004),surface(s,w,.004),surface(s,u,.004),gasket);
        }
        const x=d*2.102;
        wall(x,-.038,.894,guard);wall(x,.894,-.038,guard);
        wall(d*2.073,.088,.031,led);wall(d*2.073,.031,.088,led);
        tube(p(x,.118),q(x,.118),.014,polished,6);
        tube(p(x,.898),q(x,.898),.015,aluminium,7);
        tube(p(x,.197),q(x,.197),.011,aluminium,6);
        tube(p(x,.15),q(x,.15),.008,led,6);
        tube(p(d*1.998,.84),q(d*1.998,.84),.036,polished,8);
        if(j%2===0){
          tube(p(x,.112),p(x,.89),.008,nickel,5);
          tube(p(x,.724),p(d*2.001,.794),.014,steel,6);
          tube(p(d*2.001,.786),p(d*2.001,.842),.017,steel,6);
        }
      }
      bed(1.477,-1.477,-.846,steelWeb);
      if(j%2===0)emitter(p(j%4?1.923:-1.923,.311),3.772,2.962,0xd3e4ff,4);
      if(j%12===6)emitter(p(0,2.788),5.037,4.68,0xe0eafa,4);
    }
  };
  course(south,north,47,true);
  course(harbour,south,19,false);
  course(north,northSill,11,false);
}
function bayCollar(){
  group('176 Yonge • retained terracotta arch and upper gallery reveal');
  const [x,y]=hudson,b=-1453.56;
  // Keep the original lower shop openings intact. Only one of the
  // sixteen terra-cotta bays receives the new upper collar.
  const l=1515.05,r=1521.225,h=11.222;
  const outer=2.498,inner=2.232,base=7.457;
  B(l,b-.477,5.89,x-inner,b+.162,h,accent);
  B(x+inner,b-.477,5.89,r,b+.169,h,accent);
  B(l-.027,b-.328,5.84,x-inner+.134,b+.246,7.462,alabaster);
  B(x+inner-.134,b-.328,5.84,r+.029,b+.246,7.462,alabaster);
  B(l-.013,b-.204,10.602,r+.013,b+.193,h+.021,alabaster);
  const at=(i,R,q)=>v(x+R*Math.cos(Math.PI*i),q,base+R*Math.sin(Math.PI*i));
  for(let j=0;j<34;j++){
    const a=j/34,c=(j+1)/34;
    const A=at(a,inner,b+.103),C=at(c,inner,b+.103);
    const P=at(a,inner,b-.407),Q=at(c,inner,b-.407);
    const U=at(a,outer,b+.212),V=at(c,outer,b+.212);
    quad(A,C,Q,P,accent);
    quad(C,A,U,V,j%3?alabaster:terrazzo);
    quad(C,v(C.x,b+.037,10.716),v(A.x,b+.037,10.716),A,accent);
    quad(U,V,at(c,outer,b-.016),at(a,outer,b-.016),granite);
    for(const R of [2.248,2.324,2.487])tube(at(a,R,b+.221),at(c,R,b+.221),.031,alabaster,6);
    if(j%2===0)tube(A,U,.008,granite,5);
  }
  // Dark expansion joint, separate glazed closure and arch flashings.
  const f=deck(y);
  for(const d of [-1,1]){
    const u=x+d*2.099;
    B(u-.041,y-.049,f-.019,u+.037,y+.107,f+2.882,steelWeb);
    B(u-.031,y-.071,f+2.89,u+.037,y+.105,9.514,polished);
    B(u-.047,y-.056,f+.707,u+.039,y+.121,f+.846,aluminium);
  }
  B(x-2.13,y-.028,9.11,x+2.13,y+.093,9.577,steelWeb);
  B(x-2.142,y-.052,9.115,x+2.143,y+.119,9.164,aluminium);
  B(x-2.138,y-.054,9.081,x+2.138,y+.082,9.118,lightBand);
  B(x-2.201,y-.028,5.916,x+2.201,b+.198,6.101,polished);
}
function storeLane(){
  group('Rudy Adlaf Bridge • passage through the closed department store');
  const x=hudson[0],t=southSill,z=hudsonFloor;
  // Temporary return follows the publicly mapped axis w743537922.
  // The west wall is interrupted at the accessible cross-corridor.
  const grey=new M(0x9d9891,.0216),panels=new M(0xbaa891,.334);
  for(const sign of [-1,1]){
    const side=x+sign*2.157;
    const a=sign<0?junctionY:south,b=sign<0?south:harbour;
    const f=bay([side,a],[side,b]),w=f.n/11;
    f.box(0,-.025,z-.12,f.n,.116,z+3.463,grey);
    for(let j=0;j<11;j++){
      const l=w*j,r=w*(j+1),y=a+(b-a)*(j+.5)/11;
      f.box(l+.008,-.067,z-.069,r-.011,-.016,z+3.187,j%3?panels:granite);
      f.box(l,-.086,deck(y)-.055,r,-.053,deck(y)+.18,steelWeb);
      f.box(l+.004,-.083,z+2.94,r,-.051,z+2.992,polished);
      if(j===4||j===8){
        f.box(l+.029,-.088,z+.323,r-.039,-.042,z+2.739,matte);
        f.front(l+.043,r-.054,-.09,z+.413,z+2.705,crystal);
      }
    }
  }
  B(x-2.198,harbour-.04,z+3.435,x+2.209,south+.053,z+3.556,soffit);
  for(let i=0;i<8;i++){
    const y=harbour+.472+i*1.497;
    B(x-2.134,y-.044,z+3.359,x+2.132,y+.084,z+3.451,gasket);
    for(const s of [-1,1]){
      B(x+s*.938-.799,y-.039,z+3.339,x+s*.938+.785,y+.054,z+3.364,warm);
    }
    if(i%3===1)emitter(v(x,y,z+2.857),4.333,6.72,0xffe1b0,3);
  }
  hudsonGallery();
  B(x-2.16,harbour-.024,z-.096,x+2.162,harbour+.077,z+3.483,grey);
  B(x-2.044,harbour+.031,z+.118,x+2.047,harbour+.116,z+2.847,panels);
  for(let k=0;k<7;k++)B(x-1.985+k*.663,harbour+.078,z+.124,x-1.972+k*.663,harbour+.122,z+2.818,granite);
}
function northCollar(){
  group('Queen entrance • upper bridge portal and expansion joint');
  const [x,y]=queenDoors,z=deck(y);
  const steel=new M(0x303437,.441);
  const top=z+3.912;
  for(const s of [-1,1]){
    const u=x+s*2.229;
    B(u-.129,y-.107,z-.11,u+.133,y+.329,top,steel);
    B(u-.107,y-.114,z+.036,u+.111,y-.093,top-.016,steelWeb);
    B(u-.082,y+.329,z+.029,u+.087,y+.353,top-.024,polished);
    const q=x+s*2.139;
    B(q-.013,y-.067,z+.031,q+.014,y+.318,top-.018,profile);
    // Track and high lintel for the fire shutter above each reveal.
    B(u-.047,y+.359,z+.044,u+.036,y+.411,top-.056,steelWeb);
  }
  B(x-2.37,y-.082,top-.412,x+2.37,y+.354,top+.061,steel);
  B(x-2.379,y-.104,top-.371,x+2.366,y+.371,top-.34,steelWeb);
  B(x-2.191,y-.013,top-.469,x+2.195,y+.362,top-.408,gasket);
  for(let j=0;j<3;j++){
    const X=x+(j-1)*1.302;
    B(X-.58,y+.151,top-.484,X+.582,y+.279,top-.461,led);
    B(X-.59,y+.138,top-.463,X+.592,y+.293,top-.426,polished);
  }
  B(x-2.063,y-.249,z-.084,x+2.063,y+.328,z-.006,aluminium);
  B(x-2.086,y-.021,z-.005,x+2.081,y+.012,z+.005,gasket);
  B(x-2.373,y+.003,top+.043,x+2.359,y+.234,10.137,smokeCap);
  emitter(v(x,y+.518,top-.592),4.336,4.813,0xfff0dc,4);
}
const smokeCap=new M(0x677177,-7.082);
export function adlaf(){
  cladding();deckModel();bayCollar();storeLane();northCollar();
}
