// Roof cuts on the temporary structures at 60 Grosvenor from the 2025
// survey. Each bay has a different extent, service end and roof detail.
// Fronts obscured by the works fence have inferred internal joinery.
import { M,B,v,Z,quad,rod,faces,rectangle,segment,plate,metal,zinc,aluminium,light,ash } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
const wall=new M(0xbcb7ae,.32),skin=new M(0xc3c5c3,.369),
  rib=new M(0x9faaa9,.346),blue=new M(0x3c4f60,.413),
  black=new M(0x3e464a,.333),brown=new M(0x866d56,.0218),
  glass=new M(0x77949c,-6),inside=new M(0x554e48,.37928),
  lamp=new M(0xf4e9d3,1.45),roof=new M(0xb1b2ad,.0219),
  slate=new M(0x5b5d60,.0219),yellow=new M(0xde9d39,.343);
function siding(f,a,b,z,h,m=skin) {
  f.panel(a,b,z,h,0,m);
  for(let x=a+.167;x<b-.028;x+=.201){
    f.panel(x,x+.024,z,h,.022,rib);
    if(x-a<.217||b-x<.216)f.ledge(x,x+.021,z,h,-.021,.044,aluminium);
  }
}
function door(f,x,view=true) {
  const a=x-.54,b=x+.54;
  for(const u of [a,b])f.ledge(u-.066,u+.066,.357,2.716,-.179,.108,aluminium);
  f.ledge(a,b,.374,.556,-.179,.132,black);
  f.ledge(a-.057,b+.057,2.631,2.728,-.133,.121,zinc);
  f.ledge(a-.127,b+.127,2.726,2.793,-.161,.242,metal);
  f.panel(a,b,.532,1.548,-.084,wall);
  f.panel(a,b,2.223,2.658,-.084,wall);
  if(view) {
    f.panel(x-.298,x+.3,1.504,2.281,-.07,glass);
    f.panel(x-.323,x+.344,1.463,2.328,-1.614,inside);
    f.ledge(a,x-.277,1.52,2.26,-.194,-.072,wall);
    f.ledge(x+.271,b,1.52,2.26,-.193,-.072,wall);
    for(const y of [1.478,2.203])f.ledge(x-.352,x+.349,y,y+.083,-.129,-.041,black);
  } else f.panel(a,b,1.521,2.245,-.084,wall);
  f.ledge(x+.329,x+.403,1.233,1.449,-.093,.042,metal);
  rod(f.at(x+.378,1.418,.029),f.at(x+.244,1.418,.069),.023,zinc,7);
  f.ledge(x-.776,x+.777,.153,.351,-.056,.447,ash);
  f.ledge(x-.727,x+.726,.278,.509,-.105,.213,wall);
  const q=f.at(x,0,.227);
  block(q.x-.278,q.y-.354,q.x+.306,q.y+.353);
}
function sash(f,x,w,z=1.328,t=2.594) {
  const a=x-w/2,b=x+w/2;
  siding(f,a,b,.394,z,wall);
  siding(f,a,b,t,3.244,wall);
  f.panel(a,b,z,t,-.11,glass);
  f.panel(a,b,z,t,-1.329,inside);
  for(const m of [a,x,b]){
    f.ledge(m-.042,m+.043,z,t,-.173,.062,aluminium);
    if(m!==x)f.ledge(m-.033,m+.035,z,t,-1.371,-.145,wall);
  }
  for(const y of [z,t])f.ledge(a-.047,b+.039,y-.041,y+.048,-.253,.12,metal);
  for(let i=0;i<7;i++){
    const y=t-.062-i*.068;
    f.panel(a+.053,b-.053,y-.047,y,-.349,light);
  }
  f.ledge(a+.119,b-.102,z+.047,z+.137,-1.173,-.623,brown);
}
function north(a,b,z,opening,xs) {
  const f=segment([a,z],[b,z]);
  const cuts=xs.map(([x,r])=>[x-r,x+r,'light']);
  if(opening>0)cuts.push([opening-.539,opening+.539,'door']);
  let u=0;
  for(const [l,r,type] of cuts.sort((x,y)=>x[0]-y[0])){
    siding(f,u,l,.394,3.244);
    if(type==='door'){
      door(f,(l+r)/2);
      siding(f,l,r,2.727,3.242);
      f.ledge(l+.315,r-.318,2.956,3.034,.033,.194,metal);
      f.ledge(l+.338,r-.342,2.943,2.978,.133,.191,lamp);
    } else sash(f,(l+r)/2,r-l);
    u=r;
  }
  siding(f,u,f.width,.392,3.244);
}
function beams(x,y,u,t,h=3.238){
  B(x,y,.141,u,t,.414,black);
  B(x-.053,y-.056,h,u+.058,t+.051,h+.101,roof);
  for(const a of [x,u]){
    B(a-.065,y-.093,h-.074,a+.067,t+.087,h+.164,aluminium);
    for(const b of [y,t])B(a-.09,b-.087,.336,a+.092,b+.093,h+.106,zinc);
  }
  for(const b of [y,t])B(x-.095,b-.069,h-.097,u+.112,b+.074,h+.186,aluminium);
  for(let b=y+.789;b<t-.13;b+=1.246)B(x+.012,b,h+.089,u-.009,b+.027,h+.13,rib);
  block(x,y,u,t);
}
function pairedService(){
  const west=1266.638,east=1274.421,south=-198.472,northLine=-180.029;
  beams(west,south,east,northLine);
  north(west,east,northLine,5.284,[[1.708,.826]]);
  B(1270.154,south,3.287,1270.322,northLine,3.413,black);
  const back=segment([east,south],[west,south]);
  siding(back,0,back.width,.399,3.245);
  const f=segment([west,south],[west,northLine]);
  siding(f,0,f.width,.402,3.249);
  const g=segment([east,northLine],[east,south]);
  siding(g,0,3.516,.407,3.254);
  sash(g,4.292,1.556);
  siding(g,5.068,10.611,.402,3.246);
  door(g,11.152,false);
  siding(g,10.611,11.692,2.722,3.253);
  siding(g,11.692,g.width,.398,3.25);
  for(const y of [-188.388,-191.393]){
    const p=v(1265.762,y,.172);
    rod(p,p.add(Z.scale(.169)),.609,metal,11);
    rod(p.add(Z.scale(.114)),p.add(Z.scale(2.17)),.584,rib,13);
    for(const z of [.219,.678,1.122,1.592,2.119])rod(p.add(Z.scale(z)),p.add(Z.scale(z+.061)),.613,zinc,12);
    rod(p.add(Z.scale(2.141)),p.add(Z.scale(2.294)),.401,aluminium,12,.322);
    rod(p.add(Z.scale(2.282)),p.add(Z.scale(2.357)),.19,black,9);
    rod(p.add(v(.501,0,1.451)),p.add(v(1.002,0,1.449)),.057,metal,7);
    block(p.x-.604,p.y-.594,p.x+.605,p.y+.601);
  }
}
function eastWorkroom(){
  const a=1277.024,b=1284.719,y=-197.888,t=-179.446;
  beams(a,y,b,t);
  north(a,b,t,2.372,[[5.503,.873]]);
  B(1280.137,y,3.306,1280.447,t,3.432,slate);
  const f=segment([a,y],[a,t]);
  siding(f,0,3.266,.396,3.249);
  sash(f,4.117,1.7);
  siding(f,4.966,12.567,.393,3.246);
  sash(f,13.473,1.815);
  siding(f,14.377,f.width,.391,3.247);
  const g=segment([b,t],[b,y]);
  siding(g,0,g.width,.389,3.254);
  const back=segment([b,y],[a,y]);
  siding(back,0,1.149,.397,3.249);
  door(back,1.69);
  siding(back,1.146,2.23,2.73,3.247);
  siding(back,2.224,4.493,.391,3.257);
  sash(back,5.367,1.742);
  siding(back,6.233,back.width,.389,3.245);
  B(1278.067,-193.774,3.312,1279.645,-192.358,3.476,zinc);
  B(1278.166,-193.657,3.465,1279.577,-192.487,3.554,slate);
}
function westStorage(){
  const y=-198.941,t=-180.393;
  beams(1244.988,y,1252.924,t);
  B(1244.852,y-.084,3.319,1249.035,t+.017,3.414,slate);
  const f=segment([1244.988,t],[1252.924,t]);
  siding(f,0,.411,.398,3.258);
  f.panel(.398,3.977,.408,3.164,-.147,blue);
  for(let j=0;j<15;j++) {
    const z=.485+j*.174;
    f.ledge(.381,3.991,z,z+.053,-.181,-.057,zinc);
  }
  for(const x of [.325,4.014])f.ledge(x-.076,x+.092,.357,3.213,-.154,.134,black);
  f.ledge(.284,4.071,3.088,3.277,-.181,.177,metal);
  siding(f,4.073,5.411,.414,3.248);
  door(f,5.945,false);
  siding(f,5.405,6.5,2.73,3.246);
  siding(f,6.489,f.width,.4,3.247);
  for(const [p,q,c] of [
    [[1244.988,y],[1244.988,t],blue],[[1252.924,t],[1252.924,y],wall],[[1252.924,y],[1244.988,y],skin]]){
    const g=segment(p,q);siding(g,0,g.width,.392,3.244,c);
  }
  // Shorter dark tool container visible to the west in both years.
  B(1234.719,-195.668,.153,1239.613,-184.317,2.912,blue);
  B(1234.641,-195.738,2.893,1239.668,-184.224,3.018,slate);
  for(let i=0;i<41;i++){
    const d=-195.431+i*.269;
    B(1234.656,d,.333,1239.676,d+.075,2.832,steelTrim);
  }
  for(const x of [1235.271,1236.746,1237.662,1239.101]){
    rod(v(x,-184.188,.372),v(x,-184.185,2.771),.044,zinc,7);
    B(x-.11,-184.241,.974,x+.084,-184.118,1.077,aluminium);
  }
  block(1234.695,-195.694,1239.637,-184.287);
}
const steelTrim=new M(0x58626b,.399);
function narrowBay(){
  const x=1258.765,u=1262.633,y=-198.532,t=-180.197;
  beams(x,y,u,t);
  north(x,u,t,1.185,[[2.801,.513]]);
  const f=segment([x,y],[x,t]);
  siding(f,0,3.828,.403,3.244);
  sash(f,4.526,1.391);
  siding(f,5.217,6.674,.411,3.247);
  sash(f,7.367,1.391);
  siding(f,8.057,14.269,.417,3.241);
  door(f,14.814);
  siding(f,14.273,15.353,2.727,3.254);
  siding(f,15.351,f.width,.394,3.241);
  const g=segment([u,t],[u,y]),k=segment([u,y],[x,y]);
  siding(g,0,g.width,.402,3.241,wall);
  siding(k,0,k.width,.391,3.247,wall);
  k.ledge(.489,3.331,1.597,2.601,-.014,.131,black);
  for(let i=0;i<8;i++)k.ledge(.521,3.313,1.673+i*.111,1.716+i*.111,.11,.215,zinc);
}
export function worksBuildings(){
  westStorage();
  narrowBay();
  pairedService();
  eastWorkroom();
}
