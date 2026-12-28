// T139880–892. The northern restaurant has its own sloping plan. The
// low west service wing and the flared southeast corner are separate
// from the tower outline; neither takes a bounding-box collider.
import { M,B,group,segment,faces,plate,quad,metal,zinc,aluminium } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { mclaughlin } from './mclaughlin.js';
import { restaurant,nandoOrders } from './nandos.js';
import { dopamina,dopaminaOrders } from './dopamina.js';
import { serviceLane,sidewalk,sidewalkOrders } from './burano-lane.js';
import { poolDeck,rooftopOrders } from './burano-pool.js';
import { buranoTower,towerOrders } from './burano-tower.js';

const p=[
  [1303.76,-298.86],[1307.65,-298.82],[1307.43,-278.64],[1306.54,-278.65],
  [1306.34,-259.18],[1307.23,-259.17],[1306.96,-233.9],[1309.21,-233.88],
  [1309.14,-227.22],[1332.64,-226.96],[1332.72,-234.27],[1333.69,-234.26],
  [1333.98,-256.82],[1334.18,-281.78],[1328.68,-301.97],[1324.03,-305.98],[1303.83,-306.19],
];
const glass=new M(0x76969e,-7), tar=new M(0x9b9080,.0219),cap=new M(0xb2a595,.0214);
function edge(f,a,b,depth=.033) {
  // Low glazed rail of T139883 behind the two northern stone bays.
  const z=11.207,t=12.678;
  f.panel(a,b,z,t,depth,glass);
  f.ledge(a,b,z-.093,z+.063,depth-.079,depth+.096,zinc);
  f.ledge(a,b,t-.063,t+.029,depth-.083,depth+.105,metal);
  const n=Math.ceil((b-a)/1.518);
  for(let k=0;k<=n;k++){
    const x=a+(b-a)*k/n;
    f.ledge(x-.028,x+.029,z,t,depth-.086,depth+.071,zinc);
  }
}
function cover(){
  // Close only the showroom and the service wing. A plate covering the
  // entire site would cut the soffit of the north restaurant.
  plate([...p.slice(0,8),[1332.701,-234.288],...p.slice(11)],10.927,tar);
  // The upper diagonal corner of the tower intersects the front of
  // this roof strip. Split the two ledges at the corner, so that the
  // sloping north edge never crosses the east return in plan.
  plate([[1309.227,-243.295],[1309.204,-234.273],[1328.02,-234.267]],11.195,cap);
  plate([[1330.309,-234.268],[1332.703,-234.266],[1332.989,-257.37],
    [1330.618,-258.361]],11.195,cap);
  const f=segment([1332.703,-234.267],[1332.988,-257.369]);
  edge(f,0,f.width);
  const g=segment([1309.231,-243.324],[1309.189,-234.279]);
  edge(g,0,g.width);
  const k=segment([1332.983,-257.369],[1330.569,-258.347]);
  edge(k,0,k.width);
  B(1330.814,-269.79,10.92,1332.989,-258.063,10.987,tar);
  for(let j=0;j<6;j++)B(1330.993,-269.613+j*1.829,10.973,1332.653,-269.59+j*1.829,11.008,zinc);
  B(1309.247,-234.506,10.839,1332.717,-234.204,11.203,zinc);
}
function barriers() {
  // Keep a walkable recess in front of the double doors. The display
  // windows in the block to its south are on the separate showroom line.
  block(1309.186,-281.803,1332.953,-234.369);
  block(1309.186,-298.917,1323.993,-281.781);
  block(1332.811,-247.947,1333.686,-234.391);
  block(1332.78,-256.932,1333.949,-256.138);
  block(1332.87,-257.441,1333.87,-254.988);
  block(1332.811,-249.19,1333.928,-247.887);
  block(1332.932,-281.89,1333.859,-256.784);
  block(1303.874,-305.946,1323.948,-298.879);
  block(1307.628,-298.904,1309.339,-278.693);
  block(1306.525,-278.597,1309.287,-259.201);
  block(1307.086,-259.208,1309.294,-233.978);
  // Match both angled planes with small boxes wholly inside the room.
  for(let i=0;i<23;i++) {
    const y=-301.971+i*.877;
    const x=1328.68+(y+301.971)*.27246;
    block(1323.775,y,x-.241,y+.916);
  }
  for(let j=0;j<10;j++){
    const y=-305.982+j*.401,x=1324.026+j*.465;
    block(1323.761,y,x-.019,y+.445);
  }
}
export function buranoOrders() {
  nandoOrders();
  dopaminaOrders();
  sidewalkOrders();
  rooftopOrders();
  towerOrders();
}
export function burano() {
  group('海湾街八三二号 · Burano and McLaughlin Motor Car Showroom');
  faces(p,(f,i)=>{if(i>=11&&i<=15)mclaughlin(f,i);});
  group('海湾街与格伦维尔街路口餐厅 · Nando’s at Bay and Grenville');
  restaurant(p);
  group('格罗夫纳街四十五号餐厅 · Dopamina at 45 Grosvenor');
  dopamina();
  group('布拉诺公寓后巷和沿街平台 · Burano loading court and terrace');
  faces(p,serviceLane);
  sidewalk();
  barriers();
  cover();
  group('布拉诺公寓泳池和屋顶花园 · Burano pool and planted terrace');
  poolDeck(p);
  buranoTower();
}
