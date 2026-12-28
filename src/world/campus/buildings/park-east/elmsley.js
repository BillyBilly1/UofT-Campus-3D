// West side of Elmsley Place. The 2014 panorama places the yellow
// brick porch next to the two-storey curved brick bay, not on it.
// T137720 and T139190 each include more than one historic address.
import { M,v,rod,tri,quad,shift,segment,letters,metal,light } from './common.js';
import { hip,chimney,rooms,eaves,dormer } from './heritage.js';
import { elmsley } from '../../../../simulation/campus/elmsley-stairs.js';
import { ivory,mortar,plum,red,clay,lead,slate,ridge,bronzeWood,goldBrick,
  stoneBand,frieze,course,windowAt,arched,projecting,doorAt,approach,column,mouldings } from './elmsley-joinery.js';
export { founders, phelan, windle, foundersRoof, phelanRoof, windleRoof } from './elmsley-east.js';

const sandstone=new M(0xbba991,.0216), deep=new M(0x584038,.0217),
  stone=new M(0x9c958c,.0216),
  yellow=new M(0xd3ab76,.0215),umber=new M(0x713b30,.0215);

function back(f,z,h,m){
  if(f.width<1.469)return f.panel(0,f.width,z,h,0,m);
  rooms(f,z,h,[],m,[
    [4.144,1.178,3.446,3.683,.474,2,1],
    [0,4.677,h-.711,3.467,.412,2,1],
  ],sandstone,ivory);
  stoneBand(f,.826,m);
  stoneBand(f,4.059,m);
  eaves(f,h,deep,.258);
}
function rail(f,l,r,t,d){
  for(const z of [t+.066,t+.226,t+.933])f.ledge(l,r,z,z+.049,d-.031,d+.036,metal);
  const n=Math.ceil((r-l)/.159);
  for(let k=1;k<n;k++){
    const u=l+(r-l)*k/n;
    f.ledge(u-.014,u+.013,t+.078,t+.967,d-.013,d+.016,metal);
  }
}
function timber(f,x,w,z,h,depth){
  const a=x-w/2,b=x+w/2;
  const peak=f.at(x,h,.349);
  f.wedge(a,b,z,h,0,red);
  for(const u of [a,b]){
    const p=f.at(u,z,.349),q=f.at(u,z,-depth),r=f.at(x,h,-depth);
    const roof=u===a?[p,peak,r,q]:[peak,p,q,r];
    quad(...roof,slate);
    quad(...roof.reverse().map(v0=>v0.add(v(0,0,.086))),slate);
    rod(p,peak,.122,lead,6);
    rod(f.at(u,z-.142,.152),f.at(x,h-.132,.152),.07,deep,6);
  }
  for(let j=-6;j<=6;j++){
    const u=x+j*w/14,top=h-(h-z)*Math.abs(j/7);
    f.ledge(u-.049,u+.049,z,top-.058,-.008,.093,deep);
  }
  f.ledge(a,b,z-.061,z+.104,-.041,.128,deep);
  f.ledge(x-w*.341,x+w*.341,z+.781,z+.886,-.024,.124,deep);
  for(const s of [-1,1])
    rod(f.at(x+s*.057,z+.056,.101),f.at(x+s*w*.279,z+.814,.101),.054,deep,6);
  rod(peak,f.at(x,h,-depth),.111,ridge,7);
}
function mccorkell(f,z){
  const p=elmsley.mccorkell,x=p.station,w=f.width;
  course(f,z,4.344,plum,[
    windowAt(f,1.471,1.412,1.446,3.421,2),
    windowAt(f,3.467,1.104,1.438,3.421),
    doorAt(f,p,1.937,deep),
    windowAt(f,8.654,1.664,1.299,3.482,2)
  ]);
  course(f,4.344,8.661,plum,[
    windowAt(f,1.721,1.364,4.977,7.229,2),
    windowAt(f,4.287,1.071,4.984,7.239),
    windowAt(f,6.211,1.084,4.984,7.239),
    windowAt(f,8.769,1.391,4.973,7.237,2)
  ]);
  stoneBand(f,4.261);
  frieze(f,0,w,8.625,.315,deep);
  timber(f,4.927,8.128,8.615,12.968,5.241);
  approach(f,p);
  mouldings(f,x,4.012,3.833,p.depth+.096,deep);
  for(const s of [-1,1]){
    const u=x+s*1.668;
    f.ledge(u-.261,u+.263,.026,1.508,-.028,p.depth,plum);
    f.ledge(u-.301,u+.312,1.479,1.591,-.073,p.depth+.078,sandstone);
    column(f,u,p.depth-.193,1.591,3.84,deep,.145);
    rod(f.at(u,3.035,p.depth-.186),f.at(u,3.831,p.depth-.799),.061,deep,6);
  }
  letters(f,'2',x,3.888,.14,.142,p.depth+.117,light);
}
function josephReturn(f,z){
  // Different corbel lines along the two south-facing brick ranges.
  const w=f.width;
  const west=f.o.x<1164;
  course(f,z,4.364,west?umber:plum,west?[
    arched(f,1.731,1.766,1.318,2.725,2),
    windowAt(f,w-1.635,1.418,1.48,3.626,2)
  ]:[
    projecting(f,w*.321,2.829,.167,3.922,.797,ivory,red,false),
    windowAt(f,w*.78,1.339,1.429,3.431,2)
  ]);
  course(f,4.364,8.662,plum,[windowAt(f,w*.282,1.597,5.034,7.359,2),windowAt(f,w*.728,1.419,5.137,7.334,2)]);
  frieze(f,0,w,8.597,.38,deep);
  timber(f,w*.5,w+.331,8.6,west?11.971:12.017,4.417);
  stoneBand(f,4.287,plum);
}
function maritain(f,z){
  const p=elmsley.maritain,x=p.station,w=f.width;
  course(f,z,4.133,goldBrick,[
    windowAt(f,.837,1.108,1.476,3.444,1),
    doorAt(f,p,1.717,deep),
    windowAt(f,4.981,1.44,1.359,3.521,2)
  ]);
  course(f,4.133,7.79,yellow,[
    windowAt(f,.842,1.097,4.739,6.873),
    windowAt(f,2.756,1.147,4.707,6.881),
    windowAt(f,4.923,1.442,4.753,6.917,2)
  ]);
  eaves(f,7.792,deep,.427);
  approach(f,p);
  const d=p.depth;
  for(const [a,b] of [[.147,x-p.half],[x+p.half,w+.013]]){
    f.ledge(a,b,-.139,p.top-.089,-.09,d,plum);
    f.ledge(a-.036,b+.038,p.top-.092,p.top,-.094,d+.032,mortar);
    rail(f,a,b,p.top,d-.199);
  }
  for(const u of [.359,x-p.half-.211,x+p.half+.211,w-.238])column(f,u,d-.178,p.top,3.585,deep,.078);
  mouldings(f,w*.5,w+.237,3.576,d+.09,bronzeWood);
  const top=f.at(w*.5,4.68,.183);
  const a=f.at(-.215,3.914,d+.297),b=f.at(w+.218,3.914,d+.297);
  for(const p of [[a,b,top],[f.at(-.214,3.912,-.116),a,top],[b,f.at(w+.218,3.914,-.112),top]]){
    tri(...p,slate);
    tri(...p.reverse(),slate);
  }
  rod(a,top,.062,lead,6);rod(b,top,.062,lead,6);
  letters(f,'6',x,3.624,.14,.144,d+.117,ivory);
}
function gilson(f,z){
  const p=elmsley.gilson,x=p.station,w=f.width;
  course(f,z,4.21,plum,[doorAt(f,p,1.759,bronzeWood,false)]);
  course(f,4.202,7.79,goldBrick,[windowAt(f,w*.543,1.749,4.69,6.99,2)]);
  eaves(f,7.789,deep,.461);
  approach(f,p);
  for(const s of [-1,1]){
    const u=x+s*1.247;
    f.ledge(u-.329,u+.329,-.097,.974,-.096,p.depth+.091,plum);
    const d=p.depth-.226;
    for(let i=0;i<13;i++){
      const lo=.937+i*.212;
      f.ledge(u-.278,u+.281,lo,lo+.207,d-.28,d+.278,i%3===1?stone:sandstone);
    }
    f.ledge(u-.346,u+.347,3.687,3.784,d-.333,d+.343,stone);
  }
  mouldings(f,x,3.556,3.781,p.depth+.241,deep);
  const tip=f.at(x,4.574,.526);
  const q=[f.at(x-1.878,4.121,-.064),f.at(x-1.878,4.121,p.depth+.39),f.at(x+1.878,4.121,p.depth+.39),f.at(x+1.878,4.121,-.064)];
  for(let j=0;j<3;j++){
    tri(q[j+1],q[j],tip,slate);
    tri(q[j],q[j+1],tip,slate);
    rod(q[j],tip,.036,lead,6);
  }
  letters(f,'8',x,3.868,.144,.131,p.depth+.264,ivory);
}
// Keep the circular projection of the survey. Windows in short angular
// faces are single sashes. In between them are brick returns.
function roundFront(f,z){
  const w=f.width,y=f.at(w*.5,0).y,x=f.at(w*.5,0).x;
  const upper=x>1175.87||y<213.46||y>218.628&&x>1174.531;
  const lower=x>1175.805||y<213.319||y>218.307&&x>1174.531;
  course(f,z,4.263,red,lower?[windowAt(f,w*.5,w*.689,1.282,3.611)]:[]);
  course(f,4.263,7.837,clay,upper?[windowAt(f,w*.5,w*.651,4.943,6.824)]:[]);
  stoneBand(f,.927,plum);
  stoneBand(f,4.148,plum);
  eaves(f,7.841,deep,.251);
}
export function pairHouses(f,z,h,pts,id){
  const w=f.width,front=f.n.x>.9;
  if(id===137720){
    if(front&&w>10)return mccorkell(f,z);
    if(f.n.y<-.94&&w>6)return josephReturn(f,z);
    if(front&&w>4&&w<5.2){
      back(f,z,8.642,plum);
      timber(f,w*.5,w+.427,8.571,11.117,4.757);
    }else back(f,z,8.63,plum);
    return;
  }
  if(front&&w>5.8)return maritain(f,z);
  if(front&&w>3.5&&w<4.1)return gilson(f,z);
  if(f.o.x>1172.02&&f.o.y>212.719&&w<1.872)return roundFront(f,z);
  back(f,z,7.788,f.n.y<-.83?red:plum);
  if(f.n.y<-.93&&w>12){
    const g=shift(f,-.572,w*.5-2.615,w*.5+2.615);
    course(g,7.733,9.534,plum,[windowAt(g,1.563,1.091,8.072,9.387),windowAt(g,3.74,1.081,8.071,9.385)]);
    timber(g,2.615,5.473,9.502,10.984,4.127);
  }
}
export function sullivanRoof(){
  hip(1164.572,182.832,21.008,20.739,8.601,12.999,6.025,slate);
  hip(1165.233,177.113,17.853,12.511,8.59,11.873,4.942,slate);
  hip(1173.713,191.927,8.939,9.476,8.611,11.462,4.263,slate);
  chimney(1159.498,187.987,8.529,13.229,plum,2,true,'low');
  chimney(1168.136,176.378,8.526,12.516,plum,3,true,'low');
  const f=segment([1155.323,174.291],[1155.184,182.027]);
  dormer(f,4.061,8.776,2.177,1.438,3.11,plum,slate);
}
export function gilsonRoof(){
  hip(1165.456,212.471,14.912,20.741,7.768,10.998,5.799,slate);
  hip(1165.401,206.025,18.526,7.684,7.753,10.113,3.191,slate);
  chimney(1163.699,214.262,7.441,11.157,red,3,false,'low');
  for(const x of [1162.831,1168.029]){
    const k=segment([x-1.227,221.492],[x+1.227,221.534]);
    dormer(k,1.226,7.929,1.864,1.355,2.926,red,slate);
  }
  const pt=j=>v(1172.868+3.581*Math.cos(j*Math.PI/16),216.173+3.532*Math.sin(j*Math.PI/16),7.785);
  const tip=v(1172.868,216.173,11.665);
  for(let j=0;j<32;j++){
    const a=pt(j),b=pt(j+1);
    tri(a,b,tip,slate);
    rod(a,b,.077,deep,6);
    if(j%4===0)rod(a,tip,.033,ridge,6);
  }
  const front=segment([1176.048,217.703],[1176.013,214.671]);
  course(front,7.717,8.982,red,[windowAt(front,1.51,1.219,7.991,8.822,2)]);
  timber(front,1.516,3.497,8.961,10.423,3.419);
}
