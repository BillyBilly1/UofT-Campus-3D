// Oak House, OSM 1383202632 and 1383202633. The old survey still carries
// two copies of the Funston store and a two-storey rear building. They
// predate the residence. Upper setbacks and the bay sections are estimated
// from the architect's elevations and the post-construction east view.
import {B,v,paint,cream,wall,ink,brass,stone,lead,
  zinc,plate,rect,group,panel,side,span,perimeter,plant,room,door,pane,
  line,flood,pavement,curtain,ash,emitter,pair} from '../spadina-link/detail.js';
import {sash} from '../spadina-link/upper.js';
export const oldSussex = new Set([137817,138467,138468,138469,138470]);
const brickwork=wall.red;
function stringcourse(a,b,h,d) {
  B(a,-d,h-.165,b,.092,h+.012,cream);
  B(a,-d-.016,h-.203,b,.02,h-.164,stone);
  B(a,-d-.036,h+.014,b,.093,h+.044,lead);
}
// Individual paired dormitory windows with an opaque metal panel between
// lights. An inset lining avoids the double planes of the old survey lots.
function residence(w,n,z,h,floors,kind){
  const dx=w/n,dz=(h-z)/floors;
  for(let i=0;i<n;i++){
    const a=i*dx,b=a+dx,x=(a+b)*.5,half=Math.min(dx*.302,1.016);
    const l=x-half,r=x+half;
    const brick=kind===2?wall.ox:kind===0?wall.rust:wall.clay;
    panel(a,l,0,z,h,brick);panel(r,b,0,z,h,brick);
    for(const u of [l,r]) {
      side(u,-.007,.221,z,h,brick);
      B(u-.038,-.049,z,u+.038,.088,h,stone);
    }
    for(let j=0;j<floors;j++){
      const s=z+dz*j,t=s+dz;
      panel(l,r,.118,s,s+.52,paint.charcoal);
      panel(l,r,.113,t-.184,t,paint.ink);
      pane(l,r,s+.52,t-.184,2,ink,.05,i+j,1.52,.355);
      B(l-.034,-.082,s+.483,r+.034,.165,s+.543,zinc);
      if(j<3) {
        B(l+.06,.508,s+.597,l+.23,.695,t-.266,cream);
        B(r-.18,.551,s+.635,r-.05,.76,t-.221,cream);
        panel(l+.211,r-.245,.993,s+1.353,s+1.491,brass);
      }
    }
  }
  for(let k=1;k<=floors;k++)if(k%3===0||k===floors)stringcourse(-.031,w+.031,z+k*dz,.132);
}
function tower(name,r,z,h,levels,counts,k) {
  group('Oak House / '+name);
  perimeter(r,(w,i)=>residence(w,counts[i],z,h,levels,k));
  plate(r,h,ash);
  perimeter(r,w=>{
    B(0,-.07,h,w,.224,h+.56,wall.ox);
    B(-.052,-.107,h+.557,w+.052,.29,h+.61,zinc);
  });
}
function storefront(w,n,name){
  const pitch=w/n;
  for(let i=0;i<n;i++){
    const a=i*pitch,b=a+pitch;
    sash(a,b,4.107,7.153,brickwork,'a',cream,stone);
    sash(a,b,7.153,10.419,wall.rust,'a',cream,cream);
    for(const z of [5.885,8.942]) for(const s of pair)
      B((a+b)/2+s*.722-.095,-.117,z,(a+b)/2+s*.722+.095,.012,z+.155,cream);
  }
  for(const [z,d] of [[4.04,.192],[7.21,.103],[10.31,.249],[10.607,.332]])stringcourse(0,w,z,d);
  for(let j=.167;j<w-.1;j+=.227)B(j,-.214,10.314,j+.12,.02,10.49,brickwork);
  for(let j=0;j<=n;j++){
    const x=j*pitch;
    B(x-.126,-.189,.125,x+.126,.139,3.919,wall.brown);
    for(const z of [.22,.547,3.18,3.434])B(x-.186,-.233,z,x+.186,.154,z+.109,stone);
  }
  room(.12,w-.12,3.955,name,'desk',wall.brown,paint.bottle,n*2,1,paint.ivory,0,.243,0,3.67);
  for(let j=0;j<n;j++) {
    const x=(j+.5)*pitch;
    B(x-.533,-.278,3.881,x+.533,-.159,3.965,lead);
    flood(x,-.331,3.88,.109);
  }
}
export function oakHouse(){
  group('698 Spadina / John James Funston Building · retained shop and chamfer');
  const r=[[106.15,395.91],[125.22,395.91],[126.34,397.03],[126.34,403.64],[106.15,403.64]];
  perimeter(r,(w,i)=>{
    if(i===0||i===2)storefront(w,i===0?7:3,i===2?'698':'');
    else if(i===1){
      panel(0,w,0,3.12,10.436,wall.ox);
      for(const z of [4.05,7.18,10.349])stringcourse(0,w,z,.194);
      door(w*.5,.128,.191,w-.16,2.86,paint.bottle);
      line('698',w*.5,-.169,3.375,w-.32,.262,cream);
    } else panel(0,w,0,.03,10.419,brickwork);
  });
  plate(r,10.411,ash);
  group('Oak House / glazed lobby and Sussex common rooms');
  span([121.91,403.64],[121.94,409.92],w=>{
    curtain(0,w,0,.18,10.48,4,2,[1,2],5.84);
    B(-.19,-3.36,3.641,w+.19,.52,3.91,ink);
    line('OAK HOUSE',w*.5,-3.371,3.687,3.23,.189,cream);
    for(const x of [.39,1.43,2.51,3.74,4.84,5.87])flood(x,-2.63,3.611,.099);
    emitter(v(w/2,-1.88,3.428),6.41,26,0xf1cf96,2);
  });
  span([126.14,409.92],[125.74,438.23],w=>{
    room(0,10.76,4.103,'UNIVERSITY OF TORONTO','desk',stone,ink,7,3,cream);
    curtain(10.76,w,.04,.17,4.11,11,1,[3,4],4.36);
    residence(w,11,4.1,10.48,2,0);
    for(let j=0;j<=11;j++){
      const x=j*w/11;
      B(x-.118,-.211,.134,x+.118,.31,4.101,stone);
      B(x-.163,-.253,.189,x+.163,.41,.426,cream);
    }
  });
  for(const [a,b,n] of [[[92.64,393.14],[122.06,392.95],10],[[125.74,438.23],[92.86,438.27],12],[[92.86,438.27],[92.64,393.14],16]]){
    span(a,b,w=>{
      curtain(0,w,.032,.17,4.13,n,1,[],2.9);
      residence(w,n,4.12,10.48,2,2);
    });
  }
  for(const [a,b] of [[[122.06,392.95],[122.07,395.92]],[[126.34,403.64],[121.91,403.64]],[[121.94,409.92],[126.14,409.92]]])
    span(a,b,w=>panel(0,w,0,0,10.48,wall.ox));
  plate([[92.64,393.14],[122.06,392.95],[121.94,409.92],[126.14,409.92],[125.74,438.23],[92.86,438.27]],10.48,ash);
  // South wing is recessed behind the preserved eaves. The eastern slot
  // is glazed on every floor, visible from the streetcar platform.
  tower('Sussex wing',rect(92.77,393.26,121.32,407.88),10.48,63.73,17,[9,5,9,5],0);
  tower('northeast wing',rect(97.65,410.13,125.85,425.94),10.48,73.16,20,[10,5,10,5],1);
  tower('north return',rect(92.85,425.94,119.36,438.16),10.48,32.21,7,[9,4,9,4],2);
  group('Oak House / vertical glass slot, roofing and mechanical enclosures');
  curtainSlot();
  plant(102.5,414.4,73.16,8.97,6.41,3.04,zinc);
  plant(114.88,417.17,73.16,5.29,4.31,1.46,lead);
  plant(99.28,397.42,63.73,4.71,4.5,2.25,lead);
  plant(94.33,429.11,32.21,5.72,6.26,2.19,stone);
  // The city walk meets the edge of the apron. The retained 698
  // chamfer is connected by its own surface in campus/sussex.js.
  pavement(121.89,403.66,129.024,409.93,.192);
  pavement(125.92,409.93,129.024,438.38,.191);
  pavement(126.28,397.18,129.024,403.66,.189);
}
function curtainSlot(){
  span([120.91,407.88],[120.91,410.13],w=>curtain(0,w,.015,10.41,63.71,2,17,[],2.42));
  span([97.83,410.13],[97.83,407.88],w=>curtain(0,w,.015,10.41,63.71,2,17,[],2.42));
  B(97.82,407.89,63.63,120.93,410.12,63.83,lead);
}
