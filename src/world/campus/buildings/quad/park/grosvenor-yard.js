// T139147–149. 50 Grosvenor / 880 Bay was cleared in 2017. The 2025
// aerial and the spring 2024 sheet identify two independently fenced
// material yards. Do not reinstate the demolished office or the proposal.
import {M,B,v,Z,quad,rod,segment,group,plate,metal,zinc,aluminium,ash,light} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { southParked } from '../../assets.js';
import { fit } from './manufactured.js';
import { worksBuildings } from './grosvenor-works.js';

const gravel=new M(0xa0917c,.0217),road=new M(0x857b70,.0222),stone=new M(0xaeaa9f,.0214),
  paver=new M(0xa69d93,.0214),dark=new M(0x696159,.32),
  pale=new M(0xddd6c8,.0214),steel=new M(0x606b6d,.36),
  blue=new M(0x304757,.43),board=new M(0xbda17e,.0218),
  grass=new M(0x748452,.0217),sign=new M(0xf3c344,.33),
  black=new M(0x322e2d,.32),orange=new M(0xcc502f,.39);
function stock(fine) {
  // The exposed ends show a pair of shipping straps around pale stone
  // on timber bearers. Only the repeated pallet is instanced.
  if(!fine){
    B(-.554,-.546,.016,.558,.533,.933,pale);
    B(-.578,-.557,.596,.579,.549,.633,dark);
    return;
  }
  for(const u of [-.471,0,.466])B(u-.091,-.585,.011,u+.088,.59,.114,board);
  for(let j=0;j<6;j++)B(-.581,-.581+j*.196,.094,.586,-.412+j*.196,.149,board);
  for(let j=0;j<4;j++){
    const z=.153+j*.21;
    B(-.571,-.541,z,.568,.547,z+.204,j===3?pale:stone);
  }
  for(const x of [-.39,.409]){
    for(const y of [-.548,.552])B(x-.019,y-.007,.111,x+.019,y+.007,.993,steel);
    B(x-.019,-.546,.985,x+.021,.552,.997,steel);
  }
  B(-.56,-.554,.673,-.253,-.543,.829,pale);
  for(const x of [-.494,-.456,-.421,-.374,-.329])B(x,-.56,.716,x+.02,-.548,.808,black);
}
function fencePanel(fine){
  const w=2.628,z=2.066;
  B(0,-.031,.182,w,.032,.227,steel);
  B(0,-.033,z-.031,w,.033,z+.018,zinc);
  rod(v(0,0,.048),v(0,0,z+.027),.033,steel,fine?7:4);
  B(-.114,-.309,.004,.119,.301,.118,dark);
  if(!fine){
    for(let i=1;i<7;i++)B(i*w/7-.009,-.017,.195,i*w/7+.007,.019,z,steel);
    return;
  }
  // The freestanding, two-rail mesh is just inside the walk.
  for(let i=1;i<23;i++) {
    const x=i*w/23;
    quad(v(x-.006,0,.203),v(x+.007,0,.203),v(x+.007,0,z),v(x-.006,0,z),steel);
  }
  for(let j=1;j<9;j++){
    const h=.203+(z-.203)*j/9;
    quad(v(0,0,h-.006),v(w,0,h-.006),v(w,0,h+.006),v(0,0,h+.006),steel);
  }
  for(const h of [.362,1.898])B(-.072,-.055,h,.071,.058,h+.109,zinc);
}
function rail(a,b){
  const f=segment(a,b),n=Math.round(f.width/2.628);
  if(n<=0)return;
  for(let i=0;i<n;i++)fit(fencePanel,f.at(i*f.width/n,.155),Math.atan2(f.u.y,f.u.x),f.width/(n*2.628),1,46);
  block(Math.min(a[0],b[0])-.076,Math.min(a[1],b[1])-.085,Math.max(a[0],b[0])+.079,Math.max(a[1],b[1])+.091);
  rod(v(...b,.157),v(...b,2.244),.028,zinc,5);
  B(b[0]-.105,b[1]-.101,.158,b[0]+.104,b[1]+.102,.251,metal);
}
function siteGate(a,b,d){
  const f=segment(a,b),w=f.width;
  for(const x of [0,w]){
    f.ledge(x-.084,x+.086,.153,2.47,-.101,.109,zinc);
    f.ledge(x-.211,x+.213,.14,.539,-.288,.271,stone);
    f.ledge(x-.131,x+.132,2.388,2.491,-.129,.142,steel);
    for(const y of [.643,1.869]){
      rod(f.at(x,y,-.184),f.at(x,y+.174,-.184),.069,steel,7);
      f.ledge(x-.068,x+.069,y+.029,y+.098,-.213,.097,steel);
    }
    if(!d)continue;
    const q=f.at(x,0,-d);
    rail(x===0?a:b,[q.x,q.y]);
    rod(f.at(x,.417,-.107),f.at(x,2.123,-d),.03,zinc,6);
  }
  const x=w+.697;
  f.ledge(x-.367,x+.367,1.172,1.773,-.018,.041,pale);
  f.panel(x-.343,x+.334,1.563,1.731,.056,sign);
  f.panel(x-.173,x+.188,1.629,1.678,.062,steel);
  for(let i=0;i<4;i++)f.panel(x-.239,x+.228,1.273+i*.059,1.289+i*.059,.06,steel);
}
function stockRows() {
  const row=(x,y,n,yaw=0)=>{
    for(let i=0;i<n;i++)fit(stock,v(x+1.491*i,y,.168),yaw,1,1,42);
    block(x-.586,y-.574,x+.583+1.491*(n-1),y+.581);
  };
  // Eastern triangular group along Bay, including the aisle left by
  // the pair of red vans. The partial return leaves the corner clear.
  const xs=1331.179;
  for(const [j,n] of [3,4,5,6,3,4,6,6,6,6,6,5,4,4,4,4,4,4,4,3,3,2,1,1].entries())
    row(xs-(n-1)*1.491,-158.428-j*1.513,n,.019);
  for(const [y,x,n] of [[-198.96,1296.15,21],[-197.47,1297.638,14],[-195.963,1302.108,11],
    [-194.471,1309.551,6],[-192.982,1312.533,4],[-191.492,1314.027,3],
    [-199.008,1327.394,3],[-197.501,1328.907,2],[-196.016,1330.402,1],
    [-194.48,1331.814,1],[-192.973,1331.847,1],[-191.49,1331.873,1],
    [-176.824,1291.103,1],[-175.216,1290.998,1],[-173.568,1291.146,1],[-170.258,1291.217,2],
    [-156.818,1237.489,3],[-158.321,1236.004,5],[-159.796,1236.074,5],[-161.316,1236.121,4]])row(x,y,n);
}
function bays(){
  B(1289.2,-199.947,.093,1332.314,-141.465,.166,gravel);
  B(1289.273,-155.472,.159,1332.388,-149.783,.175,road);
  B(1294.813,-191.477,.163,1300.211,-155.412,.179,road);
  B(1300.13,-190.673,.164,1321.813,-185.219,.177,road);
  B(1332.252,-201.349,.083,1335.556,-140.148,.18,paver);
  B(1289.27,-205.016,.121,1335.515,-199.912,.186,paver);
  for(let j=0;j<25;j++)B(1332.39,-199.78+j*2.381,.176,1335.291,-199.753+j*2.381,.19,dark);
  for(let j=0;j<18;j++){
    const x=1290.17+j*2.484;
    B(x,-204.955,.169,x+.023,-199.832,.191,dark);
  }
  B(1287.469,-200.167,.146,1289.875,-153.107,.193,grass);
  for(const [a,b] of [
    [[1289.623,-199.696],[1332.276,-199.696]],
    [[1332.276,-199.696],[1332.276,-154.471]],
    [[1332.276,-147.011],[1332.276,-141.462]],
    [[1332.276,-141.462],[1289.512,-141.462]],
    [[1289.621,-141.462],[1289.621,-167.013]],
    [[1289.621,-173.621],[1289.621,-199.696]],
  ])rail(a,b);
  siteGate([1332.221,-147.012],[1332.221,-154.45],3.63);
  siteGate([1289.553,-173.627],[1289.553,-167.074],0);
  for(const [x,y,z] of [[1296.944,-145.838,.4],[1301.133,-146.007,.842],[1309.271,-145.822,1.134]]){
    B(x,y,.181,x+3.511,y+1.308,z,board);
    for(const t of [.331,1.891,3.128])B(x+t,y-.041,.17,x+t+.064,y+1.328,z+.029,steel);
  }
  for(let j=0;j<6;j++){
    const z=.312+.167*j;
    for(let k=0;k<5;k++)rod(v(1309.881+.192*k,-176.173,z),v(1310.754+.192*k,-171.792,z),.092,zinc,7);
  }
  block(1309.797,-176.143,1311.61,-171.73);
  for(const [x,y,r,m] of [[1307.314,-158.088,1.682,0xb23f34],[1316.533,-157.651,1.584,0xa8302b],
    [1305.624,-181.236,1.639,0x343439],[1309.923,-182.316,-1.837,0xd1cfc3],
    [1296.289,-152.126,1.827,0x81858c],[1241.207,-174.941,3.002,0xe9ebdf]]){
    southParked(v(x,y,.182),r,m);
    const rx=x>1250?1.064:2.25,ry=x>1250?2.206:.995;
    block(x-rx,y-ry,x+rx,y+ry);
  }
  for(const [x,y] of [[1308.607,-197.377],[1332.083,-165.576],[1288.572,-186.913]]){
    const q=v(x,y,.164);
    rod(q,q.add(Z.scale(.841)),.117,black,8);
    for(const z of [.124,.411,.701])rod(q.add(Z.scale(z)),q.add(Z.scale(z+.104)),.123,orange,8);
  }
}
function works(){
  B(1210.807,-200.074,.127,1287.414,-153.496,.166,road);
  B(1210.823,-199.874,.134,1223.608,-158.365,.178,gravel);
  B(1229.073,-198.973,.14,1233.087,-153.562,.179,stone);
  B(1228.071,-199.948,.158,1285.759,-197.846,.184,stone);
  B(1202.219,-204.445,.101,1289.237,-199.995,.18,paver);
  B(1204.823,-194.21,.145,1210.813,-144.663,.172,grass);
  for(let j=0;j<34;j++){
    const x=1204.121+2.487*j;
    B(x,-204.273,.172,x+.016,-200.142,.19,dark);
  }
  for(const [a,b] of [
    [[1210.784,-153.473],[1225.316,-153.473]],[[1229.972,-153.473],[1287.243,-153.473]],
    [[1287.243,-153.473],[1287.243,-166.999]],[[1287.243,-173.629],[1287.243,-199.837]],
    [[1287.243,-199.837],[1231.682,-199.837]],[[1224.231,-199.837],[1210.784,-199.837]],
    [[1210.784,-199.837],[1210.784,-153.473]],
  ])rail(a,b);
  siteGate([1231.658,-199.807],[1224.232,-199.807],3.71);
  siteGate([1225.31,-153.491],[1229.938,-153.491],0);
  for(const [x,y,w,d] of [[1213.334,-164.122,8.973,1.293],[1213.223,-158.112,10.498,1.447],
    [1212.757,-178.926,2.105,6.917],[1251.227,-157.482,6.686,1.903],[1269.224,-157.642,5.978,1.946]]){
    B(x,y,.169,x+w,y+d,.293,board);
    for(let i=0;i<4;i++) {
      const z=.29+i*.19;
      B(x+.063,y+.074,z+.011,x+w-.079,y+d-.066,z+.185,i<2?stone:pale);
    }
    for(const t of [.11,.57,.876])B(x+w*t,y-.023,.169,x+w*t+.046,y+d+.028,1.072,steel);
    block(x,y,x+w,y+d);
  }
  for(const [x,y] of [[1213.13,-189.112],[1214.016,-192.586],[1279.781,-160.134]]){
    rod(v(x,y,.173),v(x,y,.38),.981,board,12);
    rod(v(x,y,.376),v(x,y,.973),.775,steel,12);
    rod(v(x,y,.964),v(x,y,1.132),.979,board,12);
    rod(v(x,y,1.129),v(x,y,1.154),.157,dark,8);
    block(x-.779,y-.779,x+.778,y+.779);
  }
}
export function bayYard() {
  group('海湾街八八〇号材料场 · Former 880 Bay staging yard');
  bays();
  stockRows();
  group('格罗夫纳街六十号施工区 · 60 Grosvenor temporary works');
  works();
  worksBuildings();
}
