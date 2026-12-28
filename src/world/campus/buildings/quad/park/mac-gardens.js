// Enclosed inner garden, traced against the 2024 aerial before planting
// and the summer 2025 finish. The provincial bulletin of December 2025
// shows the dark, split stone edges, pale path and tall perimeter glazing.
import { M,B,v,Z,plate,faces,quad,tri,group,rod,segment,metal,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';
import { fit } from './manufactured.js';

const earth=new M(0x635142,.0217),sage=new M(0x6c7c4b,.0217),
  lime=new M(0xbcb2a0,.0216), edge=new M(0x77736d,.0216),
  sand=new M(0xc8b28e,.0214),basalt=new M(0x48453e,.0216),
  cleft=new M(0x5e5d54,.0216),spark=new M(0xc0bfad,.0216),
  paving=new M(0xb6aea2,.0216),light=new M(0xd0c6b7,.0216),flag=new M(0xaba499,.0216),
  joint=new M(0x7d766e,.0214),wood=new M(0xb47d43,.0218),black=new M(0x303338,.49),
  strip=new M(0xffe7bc,1.32),green=new M(0x586c38,.0217),soil=new M(0x523b2e,.0217);
const path=[[1226.37,-77.548],[1226.608,-76.414],[1227.318,-75.684],[1228.42,-75.219],
  [1229.502,-75.349],[1230.558,-76.082],[1231.198,-77.319],[1232.416,-79.331],
  [1233.527,-81.742],[1234.077,-83.887],[1235.132,-85.576],[1237.14,-86.792],
  [1239.476,-88.603],[1241.606,-90.667],[1243.969,-93.365],[1245.344,-95.169],
  [1242.214,-96.787],[1239.303,-97.814],[1236.131,-98.221],[1233.209,-98.17],
  [1230.931,-97.767],[1229.316,-96.962],[1228.219,-95.685],[1227.834,-93.817],
  [1227.641,-90.174],[1227.483,-87.237],[1227.138,-84.945],[1226.599,-82.171],[1226.317,-79.598]];
const garden=[[1224.966,-100.147],[1224.704,-72.384],[1232.859,-72.161],[1234.817,-76.388],
  [1239.165,-77.687],[1240.121,-83.528],[1247.94,-92.772],[1247.651,-99.985]];
const upper=[[1244.668,-77.943],[1255.183,-77.693],[1255.468,-80.223],[1250.166,-81.233],
  [1247.835,-82.424],[1246.687,-84.448],[1245.46,-84.443],[1243.656,-82.657]];
export const innerTreeSites=[
  [1225.896,-78.666,.527],[1226.149,-86.863,.622],[1226.894,-93.762,.476],
  [1229.108,-98.313,.524],[1236.622,-99.391,.479],[1243.821,-98.204,.517],
  [1234.419,-77.991,.391],[1237.316,-81.962,.42],[1247.613,-79.211,.49],
  [1250.083,-79.397,.543],[1254.164,-78.985,.356],
];
export const southTreeSites=[[1202.789,-145.286,.464],[1210.412,-145.244,.35],
  [1221.14,-145.27,.427],[1234.337,-144.725,.646],[1241.182,-144.619,.761],
  [1249.838,-144.762,.314],[1260.231,-144.518,.663],[1267.866,-144.193,.79],
  [1272.754,-144.19,.466],[1285.693,-143.821,.528]];
export const northTreeSites=[[1256.829,-7.832,.436],[1263.522,-11.593,.48],[1259.42,-19.249,.469]];
function brokenStone(f,a,b,h,d){
  const left=f.at(a,.289,-.131),right=f.at(b,.292,-.16);
  const bottom=[left,right,f.at(b+.013,.284,d-.058),f.at(b-.049,.288,d),
    f.at(a+.079,.281,d-.013),f.at(a-.017,.284,d-.057)];
  const top=[f.at(a+.029,h+.038,-.14),f.at(b-.018,h-.027,-.127),
    f.at(b,h+.007,d-.073),f.at(b-.072,h+.032,d-.018),f.at(a+.091,h+.027,d-.041),f.at(a+.011,h-.018,d-.077)];
  for(let i=0;i<6;i++){
    const j=(i+1)%6;
    quad(bottom[i],bottom[j],top[j],top[i],i>2?basalt:cleft);
    if(i!==0&&i!==5)tri(top[0],top[j],top[i],i===3?edge:cleft);
  }
}
function steps(f,i){
  // Irregular quarried edge on both sides of the pale curved walk.
  if([9,10,11,14,15,16].includes(i))return;
  const n=Math.max(1,Math.round(f.width/.593)),dx=f.width/n;
  const heights=[.785,.668,.872,.927,.7,.872,.729,.817,.746,.884,.796,.668,.747,.628,.819,.569,
    .893,.747,.638,.602,.725,.853,.77,.876,.698,.802,.576,.792,.69];
  for(let j=0;j<n;j++)brokenStone(f,j*dx+.006,(j+1)*dx-.006,heights[(i+j)%heights.length],.371);
}
function seat(fine){
  B(-1.291,-.276,.04,1.291,.274,.328,flag);
  B(-1.355,-.313,.331,1.355,.302,.433,light);
  for(const j of [-.841,.839]){
    B(j-.069,-.279,.399,j+.069,.277,.473,black);
    if(fine){
      B(j-.045,-.213,.441,j+.041,-.174,.682,metal);
      B(j-.046,.163,.441,j+.04,.205,.68,metal);
      B(j-.046,-.215,.662,j+.041,.203,.704,metal);
    }
  }
  if(fine)for(let j=0;j<5;j++)B(-1.349,-.286+j*.117,.454,1.349,-.179+j*.117,.494,wood);
  else B(-1.349,-.286,.454,1.349,.292,.494,wood);
}
const seats=[[1206.095,-145.209],[1230.162,-144.875],[1256.346,-144.603]];
export function gardenSeats(){
  for(const [x,y] of seats)fit(seat,v(x,y,.197),.012,1,1,44);
}
function innerPaving(){
  const x0=1221.432,y0=-103.759,x1=1257.816,y1=-67.94;
  B(x0,y0,.102,x1,y1,.255,joint);
  for(let j=0;j<23;j++)for(let i=0;i<23;i++){
    const x=x0+i*(x1-x0)/23,y=y0+j*(y1-y0)/23;
    if(x>=1226&&x<1231.2&&y>=-98.13&&y< -76.821)continue;
    B(x+.007,y+.007,.245,x+(x1-x0)/23-.006,y+(y1-y0)/23-.006,.295,i===0||i===22?flag:paving);
  }
  // Square insets, a diagonal strip at the east hall, two garden lights.
  for(const [x,y] of [[1235.127,-79.926],[1240.491,-85.846],[1248.019,-91.751],
    [1251.139,-91.714],[1254.412,-91.718],[1254.343,-79.862]]){
    B(x-.961,y-.963,.286,x+.934,y+.937,.312,edge);
    B(x-.88,y-.881,.31,x+.849,y+.848,.326,light);
  }
  const f=segment([1238.386,-85.299],[1246.809,-92.282]);
  f.ledge(0,f.width,.296,.333,-.226,.249,light);
  for(let j=0;j<12;j++){
    const a=f.width*j/12;
    f.ledge(a,a+.021,.324,.341,-.228,.251,joint);
  }
  for(const [x,y] of [[1225.019,-83.402],[1247.484,-95.83],[1239.111,-78.663],[1250.091,-81.341]]){
    const p=v(x,y,.288);
    rod(p,p.add(Z.scale(.677)),.075,black,8);
    rod(p.add(Z.scale(.674)),p.add(Z.scale(.751)),.068,strip,8);
    rod(p.add(Z.scale(.747)),p.add(Z.scale(.821)),.084,metal,8);
    emitter(p.add(Z.scale(.706)),3.317,17,0xffe3b4);
  }
}
export function innerGarden(){
  group('麦克唐纳内院石缘和花园 · Macdonald courtyard and split stone garden');
  innerPaving();
  plate(garden,.328,earth);
  plate(path,.369,sand);
  plate(upper,.341,sage);
  faces(path,steps);
  for(const [x,y,h] of innerTreeSites) {
    rod(v(x,y,.311),v(x,y,.41),.584,soil,10,.617);
    hedge(v(x-.683,y-.411,.361),v(x+.576,y+.633,.361),.741,.391,0x66773e,7);
  }
  for(const [x,y,u,t] of [[1232.427,-98.861,1238.982,-98.945],[1225.617,-88.029,1225.453,-80.622],
    [1226.579,-73.32,1231.805,-73.263],[1236.49,-84.719,1237.815,-80.347],[1245.622,-81.89,1249.788,-80.088],
    [1248.89,-78.479,1254.109,-78.439],[1241.116,-98.725,1246.966,-96.169]])hedge(v(x,y,.329),v(u,t,.329),.978,.463,0x63753c,10);
  // The triangular footing is visible. Its identity and the finished
  // height are unconfirmed, so only the low perimeter is represented.
  const base=[[1233.57,-91.378],[1234.587,-95.642],[1237.889,-93.678]];
  plate(base,.417,flag);
  faces(base,f=>{
    f.ledge(-.082,f.width+.087,.371,.537,-.149,.128,basalt);
    f.ledge(-.033,f.width+.037,.536,.565,-.156,.148,cleft);
    for(let j=1;j<5;j++)f.ledge(f.width*j/5-.021,f.width*j/5+.023,.521,.581,-.152,.146,spark);
  });
}

export function gardenFronts(){
  group('省府南侧步道与北侧树庭 · Government south walk and Wellesley tree court');
  const s=segment([1291.776,-141.39],[1199.29,-142.793]);
  s.ledge(-.029,s.width+.077,.093,.197,-.162,10.293,flag);
  for(let i=0;i<61;i++){
    const x=i*s.width/61;
    s.ledge(x,x+.013,.19,.206,.016,10.267,edge);
  }
  for(let j=1;j<=8;j++){
    const d=j*1.197;
    s.ledge(.02,s.width-.027,.184,.207,d,d+.012,joint);
  }
  s.ledge(0,s.width,.128,.231,1.073,3.991,paving);
  for(const [a,b] of [[1.211,14.238],[16.283,29.187],[36.224,44.046],[47.028,58.522],[66.722,73.934],[78.919,82.984]]){
    s.ledge(a,b,.211,.254,1.166,3.97,soil);
    s.ledge(a+.11,b-.111,.253,.291,1.331,3.832,green);
  }
  s.ledge(.016,s.width-.029,.142,.202,6.219,10.255,sage);
  for(const [x,y] of seats) {
    B(x-1.767,y-1.011,.141,x+1.784,y+1.012,.287,paving);
    block(x-1.341,y-.279,x+1.342,y+.271);
  }
  for(const [x,y] of southTreeSites){
    rod(v(x,y,.192),v(x,y,.321),.461,soil,11);
    block(x-.163,y-.16,x+.16,y+.159);
  }
  // The walk closes at the north-facing connector between Ferguson
  // and Hearst. Its side walls meet the four-bay southern return.
  B(1245.073,-32.384,.068,1269.316,-4.188,.186,paving);
  for(let k=1;k<16;k++){
    const x=1245.064+k*1.506;
    B(x,-32.414,.169,x+.014,-4.132,.192,joint);
  }
  for(let k=0;k<18;k++){
    const y=-31.693+k*1.522;
    B(1245.073,y,.18,1269.31,y+.014,.195,joint);
  }
  B(1250.293,-25.77,.147,1268.34,-4.815,.232,edge);
  B(1250.544,-25.339,.23,1268.043,-5.076,.259,sage);
  // Narrow rectangular inset beside the west path.
  B(1250.431,-22.835,.237,1253.106,-13.448,.27,paving);
  B(1250.582,-22.544,.264,1252.78,-13.716,.278,edge);
  for(let k=0;k<40;k++){
    const y=-22.512+k*.218;
    B(1250.628,y,.275,1252.743,y+.113,.297,metal);
  }
  for(const [x,y] of northTreeSites){
    rod(v(x,y,.256),v(x,y,.308),.557,soil,12);
    block(x-.139,y-.138,x+.135,y+.137);
  }
}
