// 108 College, Schwartz Reisman Innovation Campus West. The thin polygons
// along the edges of T139607–615 encode the batter from plinth to roof.
// Joining those outlines avoids nine separate extrusions across the roof.
import {
  M,B,group,v,X,Y,Z,mix,quad,tri,rod,segment,faces,plate,rectangle,ring,letters,
  ash,metal,zinc,charcoal,bronze,aluminium,lamp,light,slate,brass,emitter,
} from '../../park-east/common.js';
import { fit, atriumChair, ringPost, fanWheel } from './manufactured.js';
import { block } from '../../../../../engine/geometry/context.js';

const precast=new M(0xe5e3db,.0214),splay=new M(0xd2cec3,.0214),
  joint=new M(0x817f77,.285),facet=new M(0xb4afa4,.0214),
  blue=new M(0x577591,-7),clear=new M(0x96aeb8,-6),
  cavity=new M(0x243445,.37928),study=new M(0x5d5852,.37936),
  warm=new M(0xa66738,.0218),oak=new M(0xc18648,.0218),
  linoleum=new M(0xa99c8b,.0214),spandrel=new M(0x404d61,.39),
  landscape=new M(0x6b7742,.0217),bed=new M(0x654739,.0217),
  parapet=new M(0xcac9c1,.0214),duct=new M(0xa5a49c,.44),lightbox=new M(0xffe4a8,-1.71),
  gallery=new M(0xd4b082,1.23),litOak=new M(0xc08048,1.236);
export const atSRIC=id=>id>=139607&&id<=139615;
const ground=7.772;
const floors=[ground,11.969,16.167,20.365,24.563,28.761,32.959,37.157,
  41.355,45.553,49.751,53.95,59.372,64.8];
const foot=[[1021.93,-380.89],[1021.65,-350.07],[1080.01,-342.34],[1080.35,-380.36]];
const crown=[[1025.55,-377.56],[1025.34,-354.8],[1076.2,-348.05],[1076.47,-377.1]];
const highest=[[1026.394,-376.879],[1026.196,-355.896],[1075.443,-349.2],[1075.681,-376.44]];
function corner(i,z) {
  const a=z>53.95?crown:foot,b=z>53.95?highest:crown;
  const u=z>53.95?(z-53.95)/10.85:(z-ground)/(53.95-ground);
  return mix(v(...a[i],z),v(...b[i],z),u);
}
function profile(i) {
  const j=(i+1)%4;
  const n=segment(foot[i],foot[j]).n;
  return (u,z,d=0)=>mix(corner(i,z),corner(j,z),u).add(n.scale(d));
}
const west=profile(0),north=profile(1),east=profile(2),south=profile(3);
function panel(f,a,b,z,h,d,m) {
  quad(f(b,z,d),f(a,z,d),f(a,h,d),f(b,h,d),m);
}
function sill(f,a,b,z,d1,d2,m) {
  quad(f(a,z,d1),f(b,z,d1),f(b,z,d2),f(a,z,d2),m);
}
function end(f,u,z,h,d1,d2,m) {
  quad(f(u,z,d1),f(u,h,d1),f(u,h,d2),f(u,z,d2),m);
}
// A four-sided faceted precast casting. Outer and inner corners vary
// independently as the facade tapers. The seal and pane follow the return.
function casting(f,a,b,z,h,row,screen) {
  const du=b-a,l=a+.135*du,r=b-.135*du,lo=z+.138,hi=h-.148;
  const x=l+.054*du,y=r-.052*du,bottom=lo+.088,top=hi-.113;
  panel(f,a,b,z,lo,.045,precast);
  panel(f,a,b,hi,h,.045,precast);
  panel(f,a,l,lo,hi,.045,precast);
  panel(f,r,b,lo,hi,.045,precast);
  panel(f,a,a+.012*du,z,h,.052,joint);
  panel(f,a,b,z,z+.028,.052,joint);
  const d=-.262;
  quad(f(l,lo,.045),f(l,hi,.045),f(x,top,d),f(x,bottom,d),splay);
  quad(f(r,hi,.045),f(r,lo,.045),f(y,bottom,d),f(y,top,d),facet);
  quad(f(l,lo,.045),f(x,bottom,d),f(y,bottom,d),f(r,lo,.045),precast);
  quad(f(r,hi,.045),f(y,top,d),f(x,top,d),f(l,hi,.045),facet);
  const back=screen?-.421:-1.716;
  end(f,x,bottom,top,d,back,spandrel);
  end(f,y,bottom,top,back,d,spandrel);
  sill(f,x,y,bottom,back,d,aluminium);
  sill(f,x,y,top,d,back,metal);
  panel(f,x,y,bottom,top,back,screen?spandrel:row<4?study:cavity);
  panel(f,x,y,bottom,top,-.304,blue);
  for(const t of [x,y-.019*du])panel(f,t,t+.018*du,bottom,top,-.282,aluminium);
  panel(f,x,y,top-.052,top,-.282,zinc);
  panel(f,x,y,bottom,bottom+.05,-.282,zinc);
  if(!screen) {
    panel(f,x,y,top-.349,top-.106,-1.334,facet);
    if(row<4)panel(f,x,y,bottom+.376,bottom+.493,-1.074,oak);
  }
}
function course(f,level,l,r,n,screen=false) {
  const lo=floors[level],hi=floors[level+1],w=(r-l)/n;
  for(let j=0;j<n;j++)casting(f,l+j*w,l+(j+1)*w,lo,hi,level,screen);
}
function recess(f,l,r,z,h,d,divisions,levels,inside=true) {
  const u=(r-l)/divisions;
  for(let i=0;i<divisions;i++) {
    const a=l+u*i,b=a+u;
    for(let j=1;j<levels.length;j++) {
      const low=levels[j-1],high=levels[j];
      panel(f,a,b,low,high,d,clear);
      panel(f,a,b,low,low+.073,d+.061,zinc);
      if(!inside)panel(f,a,b,low,high,d-1.45,cavity);
    }
    panel(f,a,a+u*.043,z,h,d+.068,spandrel);
    end(f,a+u*.043,z,h,d-.123,d+.069,aluminium);
  }
  panel(f,r-u*.038,r,z,h,d+.068,spandrel);
}
function lining(f,u,z,h,back,side) {
  const p=side?back:.053,q=side?.053:back;
  end(f,u,z,h,p,q,splay);
  for(const t of floors)if(t>z&&t<h)end(f,u,t-.016,t+.017,p,q,joint);
  for(let k=1;k<=3;k++) {
    const d=p+(q-p)*k/4;
    end(f,u,z,h,d,d+(q-p)*.006,joint);
  }
}
const leftSlot=16/31,rightSlot=12.671/31;
function towerBays() {
  // Four uninterrupted rows above the lobby and a two-storey winter
  // garden under the taller eastern block. 31 lights span the plinth.
  for(let j=0;j<4;j++) {
    course(south,j,0,1,31);
    course(east,j,0,1,20);
  }
  for(let j=4;j<11;j++)course(south,j,leftSlot,1,15);
  for(let j=6;j<13;j++)course(south,j,0,rightSlot,12,j>10);
  const mid=10/20;
  for(let j=4;j<6;j++)course(east,j,0,mid,10);
  for(let j=6;j<13;j++)course(east,j,0,1,20,j>10);
  // West wall: north block rises eight floors, narrower south return
  // is full height. A glazed slot opens all the way to the ground.
  for(let j=0;j<11;j++) {
    if(j>=9)course(west,j,0,1,16,j===10);
    else {
      course(west,j,0,.302,5);
      if(j<8)course(west,j,.518,1,8);
    }
  }
  for(let j=0;j<8;j++)course(north,j,0,1,31);
  for(let j=8;j<11;j++) {
    if(j>=9)course(north,j,0,.488,15);
    course(north,j,.54,1,14);
  }
  for(let j=11;j<13;j++)course(north,j,.54,1,14,true);
  // Recessed windows on adjacent elevations meet on the same moving
  // edge. The shadow gap narrows as the precast faces slope inward.
  const nw=z=>corner(1,z).add(v(3.328,-2.817));
  const se=z=>corner(3,z).add(v(-3.879,4.193));
  const paneRun=(start,end,l,r,delta)=>(u,z,d=0)=>
    mix(start(z),end(z),(u-l)/(r-l)).add(delta.scale(d));
  const gardenSouth=paneRun(se,z=>south(leftSlot,z,-4.237),0,leftSlot,v(0,-1));
  const gardenEast=paneRun(z=>east(mid,z,-3.838),se,mid,1,v(1,0));
  const gardenWest=paneRun(z=>west(.518,z,-3.306),nw,.518,1,v(-1,0));
  const gardenNorth=paneRun(nw,z=>north(.488,z,-3.246),0,.488,v(-.132,.991));
  for(const [s,n,z,j] of [[rightSlot,.54,64.8,13],[leftSlot,.488,53.95,11]]) {
    // Ruled party walls meet both slots exactly at every change in batter.
    const wall=(u,h,d=0)=>mix(south(s,h),north(n,h),s===rightSlot?u:1-u)
      .add(v(s===rightSlot?-d:d,0));
    const levels=[51.679,...floors.slice(11,j+1)];
    for(let k=1;k<levels.length;k++) {
      const lo=levels[k-1],hi=levels[k];
      panel(wall,0,1,lo,hi,0,splay);
      panel(wall,0,1,lo,lo+.029,.006,joint);
      for(let t=1;t<12;t++)panel(wall,t/12,t/12+.001,lo,hi,.007,joint);
    }
  }
  // West winter garden is recessed into the lower volume on two sides.
  recess(west,.302,.518,ground,floors[9],-3.306,4,floors.slice(0,10));
  lining(west,.302,ground,floors[9],-3.316,false);
  lining(west,.518,ground,floors[8],-3.316,true);
  recess(gardenWest,.518,1,floors[8],floors[9],0,8,[floors[8],floors[9]],false);
  sill(west,.302,1,floors[9],.039,-3.509,splay);
  sill(west,.518,1,floors[8],-3.423,.042,splay);
  recess(gardenNorth,0,.488,floors[8],floors[9],0,15,[floors[8],floors[9]],false);
  sill(north,0,.488,floors[8],-3.261,.048,splay);
  sill(north,0,.488,floors[9],.049,-3.317,splay);
  recess(north,.488,.54,floors[8],51.679,-4.295,2,[floors[8],floors[9],floors[10],51.679],false);
  lining(north,.488,floors[8],51.679,-4.307,false);
  lining(north,.54,floors[8],51.679,-4.307,true);
  // East volume overhang with its finned glazing at the rear of the cut.
  recess(gardenEast,mid,1,floors[4],floors[6],0,9,[floors[4],floors[5],floors[6]]);
  lining(east,mid,floors[4],floors[6],-3.847,false);
  sill(east,mid,1,floors[4],-4.318,.037,precast);
  sill(east,mid,1,floors[6],.036,-4.261,splay);
  recess(gardenSouth,0,leftSlot,floors[4],floors[6],0,15,[floors[4],floors[5],floors[6]]);
  recess(south,rightSlot,leftSlot,floors[6],51.679,-4.237,4,[...floors.slice(6,11),51.679]);
  lining(south,rightSlot,floors[6],51.679,-4.247,false);
  lining(south,leftSlot,floors[4],51.679,-4.247,true);
  sill(south,0,leftSlot,floors[4],-4.666,.034,precast);
  sill(south,0,rightSlot,floors[6],.034,-4.636,splay);
  for(let i=0;i<9;i++) {
    const t=i*rightSlot/9;
    sill(south,t,t+.00058,floors[6]-.009,.034,-4.626,joint);
  }
}
function glassWall(f,a,b,z,h,n,vCuts=[]) {
  const spans=[z,...vCuts,h];
  for(let i=0;i<=n;i++) {
    const t=a+(b-a)*i/n;
    f.ledge(t-.034,t+.034,z,h,-.179,.042,spandrel);
    f.panel(t-.015,t+.016,z,h,.046,zinc);
    if(i===n)break;
    for(let j=1;j<spans.length;j++)
      f.panel(t+.027,t+(b-a)/n-.026,spans[j-1],spans[j],-.038,clear);
  }
  for(const y of spans)f.ledge(a-.027,b+.029,y-.041,y+.039,-.153,.034,spandrel);
}
function entryDrum(x,y) {
  const r=1.241;
  const pt=(t,z)=>v(x+r*Math.cos(t),y+r*Math.sin(t),z);
  for(let j=0;j<24;j++) {
    const a=j*Math.PI/12,b=(j+1)*Math.PI/12;
    const l=pt(a,2.967),u=pt(b,2.967);
    rod(l,u,.038,zinc,6);
    if((j>=4&&j<=7)||(j>=16&&j<=19))continue;
    quad(pt(a,.203),pt(b,.203),u,l,clear);
    rod(pt(a,.196),pt(b,.196),.054,metal,6);
    if(!(j%2))rod(pt(a,.185),l,.034,aluminium,6);
  }
  rod(v(x,y,.184),v(x,y,2.982),.073,zinc,8);
  for(const angle of [.226,2.32,4.414]) {
    const a=pt(angle,.273),b=pt(angle,2.915);
    quad(v(x,y,.263),a,b,v(x,y,2.911),clear);
    rod(a,b,.033,aluminium,7);
    rod(v(x,y,1.143),pt(angle,1.143),.031,brass,6);
  }
  rod(v(x,y,2.948),v(x,y,3.113),r+.068,aluminium,24);
  rod(v(x,y,2.933),v(x,y,2.95),r-.096,lamp,24);
  block(x-r,y-r,x+r,y+r);
}
function atriumFlight(x,y,dx,z,h,w,n) {
  const step=dx/n,rise=(h-z)/n;
  const start=v(x,y,z),end=v(x+dx,y,h);
  for(let j=0;j<n;j++) {
    const a=x+j*step,b=a+step,top=z+rise*(j+1);
    B(Math.min(a,b),y-w*.5,top-rise-.095,Math.max(a,b),y+w*.5,top,precast);
    B(Math.min(a,b),y-w*.5,top-.036,Math.max(a,b),y+w*.5,top+.01,linoleum);
  }
  for(const sign of [-1,1]) {
    const a=start.add(Y.scale(w*.5*sign)),b=end.add(Y.scale(w*.5*sign));
    const c=a.add(Z.scale(1.077)),d=b.add(Z.scale(1.077));
    rod(a,b,.113,aluminium,6);
    quad(a,b,d,c,clear);
    rod(c,d,.041,zinc,6);
    for(let j=0;j<=6;j++) {
      const p=mix(a,b,j/6);
      rod(p,p.add(Z.scale(1.09)),.028,aluminium,5);
    }
    for(let j=0;j<4;j++) {
      const p=mix(a,b,(j+.17)/4),q=mix(a,b,(j+.979)/4);
      rod(p.add(Z.scale(.114)),q.add(Z.scale(.114)),.019,lamp,5);
    }
  }
  quad(start.add(Y.scale(-w*.5)),start.add(Y.scale(w*.5)),end.add(Y.scale(w*.5)),end.add(Y.scale(-w*.5)),facet);
}
function lobby() {
  const low=.193,top=7.711,x0=1026.247,x1=1071.578,y=-375.57;
  const f=segment([x1,y],[x0,y]);
  // Above the double entrance the outer panes carry two sets of white
  // name lettering. The first-floor glass steps back at the west stair.
  const wing=6.089;
  glassWall(f,0,15.693,low,top,12,[3.197]);
  glassWall(f,15.693,23.625,3.181,top,6);
  glassWall(f,23.625,f.width-wing,low,top,12,[3.197]);
  glassWall(f,f.width-wing,f.width,3.192,top,5);
  glassWall(segment([x0+wing,y+1.328],[x0,y+1.328]),0,wing,low,3.21,5);
  glassWall(segment([x0+wing,y],[x0+wing,y+1.328]),0,1.328,low,3.21,1);
  B(x0,y-.066,3.071,x0+wing,y+1.443,3.231,splay);
  for(const centre of [7.894,32.108]) {
    for(const [j,word,w] of [[0,'SCHWARTZ',2.291],[1,'REISMAN',2.033],[2,'INNOVATION',2.714],[3,'CAMPUS',1.902]])
      letters(f,word,centre,5.994-j*.437,w,.328,.059,precast);
  }
  f.ledge(15.681,23.641,3.043,3.218,-.351,.134,aluminium);
  glassWall(f,15.724,17.053,low,3.061,1,[1.234]);
  glassWall(f,22.561,23.609,low,3.061,1,[1.234]);
  for(const x of [1050.439,1053.112])entryDrum(x,y+.371);
  for(const x of [1054.866,1048.511]) {
    B(x-.022,y-.112,1.058,x+.022,y+.054,1.426,zinc);
    B(x-.232,y-.182,1.158,x+.176,y-.114,1.21,aluminium);
  }
  const westWall=segment([x0,y],[x0,-352.087]),eastWall=segment([x1,-353.434],[x1,y]);
  glassWall(westWall,0,1.328,3.202,top,1);
  glassWall(westWall,1.328,westWall.width,low,top,14,[3.202]);
  glassWall(eastWall,0,eastWall.width,low,top,15,[3.202]);
  const northBlock=segment([x0,-352.086],[x1,-346.013]);
  for(let j=0;j<8;j++) {
    const a=5.657*j,b=a+5.657;
    if(j===6||j===7) {
      northBlock.ledge(a,b,5.273,top,-.433,.046,precast);
      northBlock.panel(a,b,low,5.312,-.487,metal);
      for(let k=0;k<18;k++)northBlock.ledge(a+.464,b-.461,.29+k*.272,.329+k*.272,-.513,-.372,aluminium);
      for(const x of [a+.118,b-.128])northBlock.ledge(x-.15,x+.151,.113,5.412,-.736,.073,splay);
      northBlock.ledge(a+.514,b-.508,5.527,5.689,-.025,.751,charcoal);
      northBlock.ledge(a+1.519,b-1.52,5.492,5.544,.231,.66,lamp);
    } else if(j===0||j===4)glassWall(northBlock,a,b,low,top,4,[3.027]);
    else {
      northBlock.ledge(a,b,.116,top,-.438,.016,precast);
      for(let k=0;k<4;k++) {
        const t=a+.47+k*1.274;
        northBlock.ledge(t,t+.853,1.189,5.997,.013,.089,metal);
        for(let i=0;i<13;i++)northBlock.panel(t+.03,t+.826,1.271+.344*i,1.411+.344*i,.112,zinc);
      }
    }
  }
  const side=segment([x1,-346.016],[x1,-353.45]);
  northBlock.ledge(45.227,northBlock.width,.13,top,-.432,.061,precast);
  side.ledge(0,side.width,.152,top,-.438,.019,linoleum);
  for(let j=0;j<5;j++)side.panel(.817+j*1.331,.854+j*1.331,.205,top,.024,joint);
  side.ledge(1.024,3.116,.173,2.893,.031,.124,slate);
  side.ledge(2.812,2.898,1.037,1.364,.124,.196,aluminium);
  side.ledge(.948,3.197,2.881,3.148,-.019,.459,splay);
  plate(foot,ground-.041,splay,true);
  plate(foot,ground,precast);
  B(x0,y,.094,x1,-351.967,low,linoleum);
  // Polished floor and a recessed illuminated reception desk.
  B(x0,-369.251,3.773,x1,-354.083,4.117,precast);
  B(x0+.342,-369.263,3.622,x1-.341,-353.662,3.841,oak);
  B(1038.259,-362.062,low,1062.626,-353.993,7.738,litOak);
  B(1046.529,-363.764,low,1056.647,-362.497,1.148,oak);
  B(1046.417,-363.884,1.109,1056.718,-362.361,1.282,precast);
  B(1046.582,-363.832,.304,1056.564,-363.749,.472,lightbox);
  for(let j=0;j<44;j++) {
    const x=1038.395+.55*j;
    B(x,-362.192,.187,x+.044,-362.027,7.564,oak);
  }
  for(let k=0;k<9;k++) {
    const x=1028.253+5.086*k;
    rod(v(x,-371.633,low),v(x,-371.633,7.74),.362,parapet,13);
    rod(v(x,-371.633,.177),v(x,-371.633,.329),.401,aluminium,13);
    B(x-1.117,-370.437,7.582,x+.979,-370.319,7.627,lamp);
    B(x-1.167,-366.851,3.569,x+1.115,-366.746,3.628,lamp);
  }
  for(let j=0;j<45;j++)B(1026.633+j,-369.347,4.08,1026.692+j,-369.2,5.143,precast);
  B(1026.489,-369.364,5.077,1071.492,-369.209,5.154,precast);
  atriumFlight(1040.21,-374.09,-7.808,low,4.111,1.745,24);
  atriumFlight(1059.11,-374.07,7.662,low,4.111,1.777,24);
  for(const x of [1032.401,1066.772])B(x-1.116,-374.994,3.881,x+1.071,-367.96,4.109,precast);
  for(const x of [1032.791,1067.321]) {
    for(const [dx,dy,a] of [[-.904,-.82,.38],[.873,-.98,-.49],[-1.104,1.027,2.704],[.823,1.126,-2.043]])
      fit(atriumChair,v(x+dx,-370.819+dy,.199),a);
    rod(v(x,-370.819,.203),v(x,-370.819,.63),.076,metal,7);
    rod(v(x,-370.819,.601),v(x,-370.819,.672),.583,precast,15);
  }
  for(const x of [1036.28,1049.89,1061.34])
    emitter(v(x,-371.991,4.927),9.511,35,0xffd2a1);
  for(const x of [1047.179,1056.276]) {
    rod(v(x,-373.933,.191),v(x,-373.933,.872),.491,metal,11,.369);
    rod(v(x,-373.933,.866),v(x,-373.933,2.804),.074,bronze,7,.027);
    for(let j=0;j<8;j++) {
      const t=j*Math.PI/4;
      const a=v(x,-373.933,1.638+.097*j);
      const b=a.add(v(.572*Math.cos(t),.572*Math.sin(t),.395)),c=v(.155*Math.sin(t),-.155*Math.cos(t),.105);
      quad(a,mix(a,b,.44).add(c),b,mix(a,b,.44).sub(c),landscape);
    }
  }
  block(x0+.042,y,x1-.035,-352.116);
  block(x0+4.38,-353.286,x1-.032,-347.701);
}
function garden() {
  const low=floors[4],top=floors[6],split=28.756;
  const rear=segment([1074.291,-364.16],[1047.512,-364.16]);
  rear.panel(0,rear.width,low,top,0,litOak);
  for(let i=0;i<77;i++) {
    const a=i*.341;
    rear.ledge(a,a+.088,low,top,-.023,.076,oak);
  }
  B(1047.42,-375.417,low-.284,1075.405,-364.106,low+.111,linoleum);
  B(1047.813,-368.721,split-.281,1073.109,-364.084,split,precast);
  B(1054.193,-375.104,top-.187,1075.078,-364.113,top,litOak);
  for(const [x,u] of [[1049.51,1057.322],[1057.334,1065.14]]) {
    const a=x===1049.51?low+.102:split,b=a+3.98;
    atriumFlight(u,-368.633,x-u,a,b,1.781,23);
    B(x-2.008,-369.622,b-.234,x+.04,-366.067,b,precast);
  }
  for (const x of [1056.15,1063.813,1071.466]) {
    rod(v(x,-373.188,low),v(x,-373.188,top),.31,splay,14);
    rod(v(x,-368.413,low),v(x,-368.413,top),.251,splay,12);
    B(x-1.327,-372.46,top-.24,x+1.441,-372.292,top-.154,lamp);
  }
  for(const x of [1060.354,1066.417]) {
    rod(v(x,-371.313,low+.1),v(x,-371.313,low+.918),.084,bronze,7);
    rod(v(x,-371.313,low+.882),v(x,-371.313,low+.956),.682,light,12);
    for(let j=0;j<4;j++) {
      const t=Math.PI*.5*j;
      fit(atriumChair,v(x+1.122*Math.sin(t),-371.313-1.122*Math.cos(t),low+.112),t+Math.PI);
    }
  }
  // The open west slot carries successive white bridges. They turn
  // through the gallery rather than becoming floor-height opaque strips.
  const high=new M(0xb98855,1.184);
  B(1031.12,-372.558,ground,1031.388,-354.818,floors[9],high);
  B(1027.106,-373.945,ground,1031.31,-372.496,floors[9],splay);
  B(1030.802,-371.682,ground,1031.22,-363.175,floors[9],gallery);
  for(let j=0;j<21;j++) {
    const y=-370.892+j*.367;
    B(1030.747,y,ground,1030.86,y+.077,floors[9],precast);
  }
  B(1047.396,-364.264,low,1055.916,-364.041,51.7,gallery);
  B(1047.158,-374.917,low,1047.413,-363.456,51.754,splay);
  B(1055.658,-375.642,top,1056.073,-363.412,51.71,splay);
  B(1070.787,-364.268,low,1076.362,-359.082,top,oak);
  for(let i=0;i<9;i++) {
    const h=floors[i];
    B(1026.29,-371.188,h-.103,1031.019,-360.737,h+.179,splay);
    B(1027.91,-370.497,h+1.152,1028.015,-363.366,h+1.206,precast);
    for(let j=0;j<12;j++)B(1027.952,-370.478+j*.61,h+.149,1028.009,-370.412+j*.61,h+1.163,precast);
    B(1028.881,-369.662,h+3.875,1029.09,-364.252,h+3.948,lightbox);
    if(i<6)continue;
    B(1047.381,-372.979,h-.199,1056.011,-364.149,h+.079,linoleum);
    B(1048.028,-372.148,h+1.089,1055.476,-372.071,h+1.134,precast);
    B(1049.216,-371.274,h+3.889,1054.109,-371.135,h+3.959,lamp);
  }
  for(const x of [1058.285,1065.91,1073.147]) {
    B(x-2.913,-370.896,top-.263,x+1.109,-370.713,top-.178,lamp);
    emitter(v(x,-372.173,31.712),9.228,29,0xffdcad);
  }
  for(let i=9;i<11;i++) {
    const h=floors[i];
    B(1047.462,-372.748,h-.184,1055.866,-364.166,h+.076,linoleum);
    B(1049.134,-371.276,h+3.826,1054.032,-371.131,h+3.909,lamp);
  }
  plate([[1047.923,-373.94],[1047.875,-353.9],[1055.817,-353.88],[1055.452,-373.976]],51.679,spandrel);
}
function roof() {
  const low=53.95,top=64.8;
  const xy=p=>[p.x,p.y];
  const l=[crown[0],crown[1],xy(north(.488,low)),xy(south(leftSlot,low))];
  const r=[xy(south(rightSlot,top)),xy(north(.54,top)),highest[2],highest[3]];
  for(const [p,z] of [[l,low],[r,top]]) {
    plate(p,z-.017,parapet);
    faces(p,f=>{
      f.ledge(-.08,f.width+.071,z-.157,z+.313,-.233,.061,precast);
      f.ledge(-.062,f.width+.066,z+.302,z+.354,-.262,.094,aluminium);
      for(let j=.71;j<f.width;j+=3.072)f.ledge(j,j+.034,z+.016,z+.321,-.332,-.219,zinc);
    });
  }
  const greenLeft=[[1026.211,-376.898],[1025.998,-355.372],[1044.192,-352.937],
    [1048.895,-376.721]];
  const greenRight=[[1056.642,-375.891],[1053.926,-352.686],[1065.116,-351.347],[1065.276,-375.798]];
  for(const [p,z] of [[greenLeft,low],[greenRight,top]]) {
    plate(p,z+.086,landscape);
    faces(p,f=>f.ledge(-.024,f.width+.042,z-.061,z+.123,-.056,.057,metal));
    for(let j=1;j<5;j++) {
      const a=mix(v(...p[0]),v(...p[1]),j/5),b=mix(v(...p[3]),v(...p[2]),j/5);
      const f=segment([a.x,a.y],[b.x,b.y]);
      f.ledge(0,f.width,z+.082,z+.104,-.052,.052,new M(0x8a8559,.0217));
    }
  }
  for(const [x,y] of [[1027.826,-373.484],[1033.042,-374.252],[1041.357,-374.127],
    [1046.412,-373.852],[1034.051,-364.379],[1042.583,-359.576],[1030.212,-358.879]]) {
    B(x-.146,y-.145,low+.04,x+.149,y+.149,low+.272,aluminium);
    rod(v(x,y,low+.268),v(x,y,low+.511),.086,metal,7);
  }
  const lightwell=segment([1049.642,-352.476],[1052.586,-376.382]);
  lightwell.ledge(0,lightwell.width,51.423,51.664,-2.697,2.699,spandrel);
  for(let j=0;j<11;j++) {
    const a=j*lightwell.width/11;
    lightwell.ledge(a+.024,a+lightwell.width/11-.032,51.64,51.711,-2.683,2.687,blue);
    lightwell.ledge(a-.038,a+.045,51.663,51.759,-2.696,2.698,aluminium);
  }
  for(const d of [-2.644,0,2.643])
    lightwell.ledge(-.025,lightwell.width+.026,51.708,51.774,d-.041,d+.043,zinc);
  // The east plant bay runs perpendicular to College with two visible
  // round fans at its north end and a pair of rectangular ducts.
  B(1065.773,-375.731,top-.044,1074.941,-349.979,top+.136,spandrel);
  B(1066.21,-375.212,top+.092,1073.141,-359.592,top+.607,zinc);
  for(const [x,y,u,t] of [[1066.475,-374.574,1069.083,-361.276],[1069.431,-374.511,1072.817,-362.521]]) {
    B(x,y,top+.597,u,t,top+1.946,duct);
    B(x-.063,y-.063,top+1.927,u+.059,t+.056,top+2.011,precast);
    for(let j=y+.619;j<t;j+=1.744)B(x-.096,j,top+.744,u+.066,j+.05,top+2.051,zinc);
  }
  B(1066.611,-357.572,top+.108,1073.361,-352.361,top+1.381,facet);
  for(const x of [1068.28,1071.527]) {
    B(x-1.453,-356.824,top+1.369,x+1.455,-353.573,top+1.696,duct);
    fit(fanWheel,v(x,-355.237,top+1.706),0,1.293,1.13,91);
  }
  for(const x of [1065.969,1074.338]) {
    rod(v(x,-374.432,top+.368),v(x,-350.933,top+.368),.108,zinc,8);
    for(let j=0;j<14;j++)B(x-.102,-374.229+j*1.741,top+.083,x+.105,-374.108+j*1.741,top+.371,aluminium);
  }
  for(const [x,y] of [[1074.627,-375.195],[1057.534,-374.366],[1073.829,-349.823],[1026.218,-356.188]]) {
    const z=x<1030?low:top;
    rod(v(x,y,z),v(x,y,z+2.611),.041,aluminium,6,.027);
    rod(v(x-.391,y,z+2.362),v(x+.394,y,z+2.362),.025,zinc,5);
  }
}
function landscapeWork() {
  B(1019.859,-388.269,.098,1084.516,-377.057,.193,linoleum);
  B(1021.311,-377.119,.072,1085.973,-340.112,.18,parapet);
  B(1008.669,-385.683,.053,1021.311,-338.596,.163,landscape);
  B(1013.342,-382.715,.129,1021.487,-379.248,.188,linoleum);
  B(1018.633,-378.551,.133,1021.486,-352.512,.179,linoleum);
  B(1021.229,-341.447,.116,1068.831,-334.09,.161,ash);
  B(1068.52,-340.359,.062,1086.596,-322.389,.164,ash);
  // Seven College planters from the architects' frontal photograph.
  for(const [x,w] of [[1026.136,4.833],[1032.204,4.368],[1037.884,4.683],[1043.587,4.697],
    [1055.206,4.322],[1060.741,4.424],[1066.476,4.423]]) {
    B(x,-384.924,.144,x+w,-379.876,.218,bed);
    for(const a of [x,x+w]){
      B(a-.177,-385.134,.148,a+.181,-379.641,.529,ash);
      B(a-.195,-385.179,.523,a+.194,-379.584,.59,slate);
      block(a-.152,-385.111,a+.157,-379.728);
    }
    B(x+w*.5-.183,-380.728,.214,x+w*.5+.182,-380.322,.516,metal);
    B(x+w*.5-.159,-380.766,.408,x+w*.5+.149,-380.717,.498,lamp);
  }
  for(let x=1021.466;x<1080;x+=2.164)B(x,-388.133,.185,x+.023,-377.191,.199,ash);
  for(const x of [1021.642,1033.598,1045.64,1057.693,1069.964]) {
    B(x-.641,-387.765,.162,x+.644,-386.426,.21,metal);
    for(let j=0;j<10;j++)B(x-.594+.121*j,-387.724,.201,x-.563+.121*j,-386.457,.22,zinc);
  }
  for(const x of [1023.706,1026.337,1028.947,1031.474,1036.123,1038.761,1041.343,
    1043.767,1048.121,1050.947,1053.518,1055.818,1060.189,1062.924,1065.683,1068.131]) {
    fit(ringPost,v(x,-387.286,.201),0,1,.997,56);
    block(x-.186,-387.347,x+.192,-387.236);
  }
  for(let j=0;j<11;j++) {
    const y=-375.441+1.647*j;
    fit(ringPost,v(1022.116,y,.187),Math.PI*.5,1,.997,51);
    block(1022.018,y-.191,1022.216,y+.191);
  }
  B(1020.444,-384.729,.172,1020.977,-353.928,.614,ash);
  B(1020.411,-384.752,.603,1021.008,-353.906,.656,parapet);
  block(1020.476,-384.699,1020.956,-353.948);
}
export function sric() {
  group('施瓦茨赖斯曼创新中心西楼门厅和通廊 · Schwartz Reisman West lobby, stairs and forecourt');
  landscapeWork();
  lobby();
  group('施瓦茨赖斯曼创新中心分体塔楼和空中花园 · SRIC West faceted towers and winter gardens');
  towerBays();
  garden();
  roof();
}
