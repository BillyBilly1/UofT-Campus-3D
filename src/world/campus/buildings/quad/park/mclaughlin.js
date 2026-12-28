// Retained automobile showroom. The City heritage drawing has five and
// a half full-height display bays, one recessed entrance and two bays of
// closely divided windows along Bay. The last two and a half display
// windows turn 15 degrees, as the curb narrows towards Grenville.
import {
  M,rod,shift,quad,metal,bronze,zinc,aluminium,letters,lamp,emitter,
} from '../../park-east/common.js';
import { arch,trim,intrados,infill,opening } from './arches.js';
import { grey,buff,cap,relief,sand,terra,grout,oak,glass,pane,milk,enamel,courses,sconce,showroomDoor } from './mclaughlin-door.js';
import { lobby } from './burano-lobby.js';

const brick=new M(0x886a55,.0215), dark=new M(0x453633,.32),
  bevel=new M(0xd4bda3,.0216),wall=new M(0x5c5246,.37928),
  cast=new M(0x6a6960,.37),recess=new M(0x3f4546,.37938),beam=new M(0xbfae91,.0214);
function pier(f,u) {
  const a=u-.431,b=u+.433;
  f.ledge(a,b,.145,.558,-.45,.23,grey);
  f.ledge(a+.019,b-.02,.558,10.973,-.387,.149,sand);
  f.ledge(a+.078,b-.083,.56,11.13,-.162,.211,buff);
  courses(f,a+.079,b-.08,.653,10.866,.219,.968,.511);
  for(const s of [-1,1]) {
    const x=u+.327*s;
    f.ledge(x-.036,x+.036,4.508,10.946,.11,.25,bevel);
    f.ledge(x-.067,x+.067,10.564,10.893,.216,.286,cap);
  }
  f.ledge(a-.04,b+.022,10.84,11.096,-.379,.268,cap);
  f.ledge(a-.059,b+.039,11.09,11.144,-.396,.295,grey);
  for(let j=0;j<4;j++){
    const y=11.141+.049*j;
    f.ledge(a+.109*j,b-.11*j,y,y+.053,-.372,.226,cap);
  }
}
function hangingRib(f,x) {
  f.ledge(x-.093,x+.093,4.294,10.888,-.29,.093,bevel);
  f.ledge(x-.061,x+.061,4.294,10.903,.068,.151,buff);
  const p=[[x-.097,4.313],[x-.066,4.241],[x,4.196],[x+.066,4.241],[x+.097,4.313]];
  trim(f,p,p.map(([a])=>[a,4.337]),.127,cap);
  intrados(f,p,.13,-.031,relief);
  f.ledge(x-.106,x+.106,9.446,9.727,-.198,.185,sand);
  f.ledge(x-.127,x+.124,9.718,9.764,-.207,.201,cap);
  f.ledge(x-.166,x+.166,10.816,10.968,-.371,.197,buff);
  for(const z of [5.132,6.11,6.417,7.138,7.787,8.49,9.183,10.431])
    f.panel(x-.059,x+.06,z,z+.011,.164,grout);
}
function steelLight(f,a,b,n,lo=6.197,depth=-.263) {
  // Each pressed steel assembly has a shallow curved head. Keep the
  // vertical glazing bars at the exact spring intersections.
  const x=(a+b)/2,r=(b-a)/2,z=9.302;
  const shape=(y,hr,d)=>Array.from({length:9},(_,i)=>{
    const t=i/4-1;return [x+(r+d)*t,y+hr*(1-t*t)];
  });
  const p=shape(z,.224,0),q=shape(z+.061,.227,.041),t=shape(z+.15,.23,.067);
  opening(f,p,lo,10.92,depth,sand,relief);
  trim(f,p,q,.041,bevel);
  trim(f,q,t,.082,cap);
  intrados(f,q,.079,.031,sand);
  infill(f,p,lo,depth,glass);
  f.ledge(a-.027,b+.023,lo-.092,lo+.048,-.339,.112,cap);
  for(let k=0;k<=n;k++) {
    const u=a+(b-a)*k/n,h=z+.223*(1-(k/n*2-1)**2);
    if(k===0||k===n||k===2||k===n-2)f.ledge(u-.022,u+.022,lo+.02,h,depth-.038,depth+.078,cast);
    else f.panel(u-.016,u+.015,lo,h,depth+.034,metal);
  }
  for(let j=1;j<6;j++){
    const y=lo+j*(z-lo)/6;
    if(j===2||j===5)f.ledge(a,b,y-.024,y+.024,depth-.038,depth+.051,cast);
    else f.panel(a,b,y-.015,y+.013,depth+.043,metal);
  }
  trim(f,p,p.map(([u,h])=>[u,h-.046]),depth+.014,metal);
  f.panel(a,b,9.764,10.739,.009,brick);
  for(const y of [9.718,9.886,10.668])
    f.ledge(a-.018,b+.019,y,y+.042,-.028,.065,relief);
}
function upper(f,l,r,kind) {
  const a=l+.391,b=r-.391,w=b-a,n=kind==='half'?1:3;
  const pts=Array.from({length:n+1},(_,j)=>a+w*j/n);
  f.ledge(a,b,4.462,6.228,-.339,.007,sand);
  f.ledge(a,b,4.46,4.629,-.316,.092,cap);
  f.ledge(a,b,5.995,6.17,-.411,.152,buff);
  f.ledge(a,b,10.748,10.931,-.38,.103,cap);
  f.ledge(a,b,10.915,10.982,-.383,.136,grey);
  f.ledge(a,b,5.528,5.755,-3.263,-.331,beam);
  f.ledge(a,b,10.744,10.839,-3.266,-.129,beam);
  f.panel(a-.029,b+.029,5.613,10.76,-3.235,recess);
  for(let j=0;j<n;j++) {
    const u=pts[j]+.064,t=pts[j+1]-.064;
    steelLight(f,u,t,n===1?6:4);
    f.panel(u,t,4.728,5.921,.021,brick);
    f.ledge(u,t,4.698,4.758,.014,.075,relief);
    f.ledge(u,t,5.906,5.973,.014,.086,cap);
    f.ledge(u+.058,t-.055,9.27,9.513,-1.96,-.967,wall);
  }
  for(let j=0;j<=n;j++) {
    hangingRib(f,pts[j]);
    if(j<n)f.ledge(pts[j]-.065,pts[j]+.012,5.701,10.213,-3.246,-.278,wall);
  }
}
function display(f,l,r,kind) {
  const a=l+.397,b=r-.398,office=kind==='office'||kind==='stair',z=office||kind==='officeHalf'?1.238:.434;
  if(kind==='stair'){
    const c=a+.907;
    f.ledge(a-.03,a+.217,.154,4.474,-.561,.017,brick);
    f.ledge(c+.646,c+.997,.154,4.474,-.514,.018,brick);
    f.ledge(a+.207,c+.709,3.106,4.388,-.474,-.107,metal);
    for(let j=0;j<10;j++)f.ledge(a+.204,c+.704,3.151+j*.112,3.186+j*.112,-.196,-.065,cast);
    f.ledge(c-.688,c+.666,.159,3.147,-1.111,-.435,dark);
    f.panel(c-.557,c+.532,.284,3.072,-.411,metal);
    f.panel(c-.486,c+.466,.387,2.964,-.398,dark);
    f.ledge(c-.38,c+.376,.548,2.784,-.411,-.336,metal);
    f.panel(c-.343,c+.334,.612,2.735,-.324,cast);
    f.ledge(c-.457,c-.339,1.113,1.291,-.331,-.247,aluminium);
    rod(f.at(c-.386,.939,-.326),f.at(c-.386,1.59,-.326),.026,aluminium,6);
    f.ledge(a+.138,c+.771,.142,.204,-.582,.048,grey);
    display(f,c+.598,r,'officeHalf');
    return;
  }
  const halves=kind==='officeHalf';
  const n=office?12:halves?8:kind==='half'?3:4;
  const baseEnd=kind==='828'?b-1.9:b;
  f.ledge(a,baseEnd,.135,.444,-.475,.063,grey);
  if(office||halves) {
    f.ledge(a,b,.436,1.239,-.365,.012,brick);
    f.ledge(a,b,1.168,1.274,-.391,.095,buff);
    f.panel(a,b,1.21,4.496,-4.944,recess);
    for(const u of [a+.004,b-.005])f.ledge(u-.037,u+.039,1.208,4.504,-5.082,-.383,terra);
    f.ledge(a,b,.784,1.221,-4.969,-.329,brick);
    f.ledge(a,b,4.423,4.514,-4.987,-.166,beam);
    for(let i=0;i<2;i++){
      const x=a+.579+i*2.653;
      f.ledge(x,x+1.049,3.827,3.936,-3.707,-2.113,milk);
      f.ledge(x,x+1.12,1.368,1.794,-3.953,-2.886,oak);
    }
  }
  const entry=kind==='828',door=b-.937;
  f.panel(a,entry?door-.963:b,z,4.511,-.335,pane);
  if(entry) {
    f.panel(door-.965,b,.154,4.51,-.335,pane);
    f.ledge(door-.999,b,.155,.198,-.41,.134,grey);
    f.ledge(door-.982,b,2.751,2.865,-.445,-.206,cast);
    for(const x of [door-.923,door,b-.043])
      f.ledge(x-.037,x+.037,.163,2.753,-.462,-.214,metal);
    for(const x of [door-.11,door+.109]){
      rod(f.at(x,.615,-.178),f.at(x,1.741,-.178),.022,aluminium,6);
      for(const y of [.706,1.606])rod(f.at(x,y,-.318),f.at(x,y,-.178),.016,zinc,6);
    }
    f.ledge(door-.972,b,2.818,3.171,-.334,-.168,metal);
    letters(f,'828',door,2.881,.647,.216,-.148,cap);
  }
  f.ledge(a,b,4.334,4.477,-.489,.022,dark);
  f.ledge(a,baseEnd,z-.054,z+.057,-.477,-.153,cast);
  for(let j=0;j<=n;j++){
    const u=a+(b-a)*j/n,heavy=!(office||halves)||j%4===0;
    if(entry&&j===3)continue;
    if(heavy)f.ledge(u-.033,u+.033,z,4.46,-.441,-.211,metal);
    else f.panel(u-.017,u+.018,z,4.457,-.264,metal);
  }
  if(office||halves) {
    for(let i=1;i<6;i++){
      const h=z+(4.41-z)*i/6;
      f.ledge(a,b,h-.02,h+.02,-.369,-.249,cast);
    }
    for(let j=1;j<(halves?2:3);j++){
      const u=a+(b-a)*j/(halves?2:3);
      f.ledge(u-.085,u+.088,z,4.407,-.373,.074,buff);
    }
  } else {
    f.ledge(a,b,4.302,4.484,-.421,.045,metal);
    f.ledge(a,b,3.182,3.314,-.484,-.154,cast);
    f.ledge(a,b,3.285,3.499,-.472,-.228,cast);
    f.ledge(a,b,4.041,4.139,-.428,-.177,cast);
    f.panel(a,b,3.491,3.571,-.272,metal);
  }
}
function row(f,edges,types) {
  for(const [j,kind] of types.entries()) {
    const a=edges[j],b=edges[j+1];
    if(kind==='lobby')lobby(shift(f,0,a,b));
    else display(f,a,b,kind);
    upper(f,a,b,kind);
  }
  // The adjoining faces each carry half of the broad corner mullion.
  for(let i=0;i<edges.length;i++)pier(f,edges[i]+(i===0?.102:i===edges.length-1?-.097:0));
}
function bevelWall(f) {
  const x=f.width/2,w=f.width;
  showroomDoor(f);
  f.panel(0,w,6.647,10.879,-2.985,recess);
  for(const [l,r] of [[0,.823],[w-.822,w],[x-1.624,x-1.466],[x+1.465,x+1.624]]) {
    f.ledge(l,r,6.644,10.927,-.441,.062,buff);
    courses(f,l,r,6.65,10.918,.069,.788,.497);
  }
  for(const [a,b,n] of [[.819,x-1.613,2],[x-1.468,x+1.469,6],[x+1.612,w-.815,2]])
    steelLight(f,a,b,n,6.643,-.279);
  for(const s of [-1,1]) {
    const u=x+s*1.556;
    f.ledge(u-.109,u+.109,5.837,10.967,-.22,.189,buff);
    f.ledge(u-.133,u+.131,9.417,9.694,.165,.253,cap);
    f.ledge(u-.181,u+.183,10.738,11.282,-.313,.233,bevel);
    f.ledge(u-.213,u+.214,11.21,11.367,-.387,.259,grey);
  }
  f.ledge(-.084,w+.089,10.722,11.067,-.421,.121,sand);
  f.ledge(x-1.561,x+1.568,10.769,11.701,-.441,.083,buff);
  for(let j=-4;j<=4;j++) {
    const u=x+j*.321;
    f.ledge(u-.083,u+.083,10.843,11.641,.072,.115,relief);
    f.ledge(u-.049,u+.05,10.881,11.593,.112,.153,cap);
  }
  f.ledge(x-1.666,x+1.663,11.634,11.774,-.46,.242,cap);
  f.ledge(x-1.693,x+1.691,11.776,11.824,-.469,.261,grey);
}
export function mclaughlin(f,i) {
  const w=f.width;
  switch(i) {
  case 11:
    for(const u of [.139,6.661])sconce(f,u,3.002,.251,.182);
    return row(f,[0,6.661,w-9.01,w],['stair','office','lobby']);

  case 12:return row(f,[0,8.446,16.708,w],['828','shop','restaurant']);
  case 13:return row(f,[0,8.356,16.717,w],['restaurant','restaurant','half']);
  case 14:return bevelWall(f);
  case 15:return row(f,[0,4.056,12.087,w],['half','restaurant','restaurant']);
  }
}
