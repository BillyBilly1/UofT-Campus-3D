// Restaurant at Bay and Grenville. The brick side of the room turns with
// the old showroom. String shades hang above the two runs of window tables.
// The high-backed centre banquettes and the wired round booth have their
// own floor positions. No seats are placed on the entrance mat.
import {
  M,B,v,Z,rod,quad,segment,plate,emitter,aluminium,zinc,brass,metal,letters,
} from '../../park-east/common.js';
import { oak,grey,darkOak,lightOak,cap,pane,terra,milk,enamel } from './mclaughlin-door.js';
import { fit } from './manufactured.js';

const green=new M(0x688435,.0218), dark=new M(0x2f2421,.31),wall=new M(0x695044,.37938),
  string=new M(0xdeb891,.0218), shade=new M(0xf8bd76,1.88),
  mustard=new M(0xd29b56,.0218), parquet=new M(0x775845,.0218),carpet=new M(0x3e3633,.0214);
function pendulum(f,u) {
  const at=h=>f.at(u,h,-1.773);
  rod(at(3.114),at(4.689),.015,dark,5);
  rod(at(3.05),at(3.296),.073,brass,7);
  rod(at(2.374),at(3.051),.421,shade,9,.165);
  rod(at(2.016),at(2.376),.307,shade,9,.419);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const point=(r,h)=>at(h).add(v(Math.cos(a)*r,Math.sin(a)*r,0));
    rod(point(.321,2.018),point(.427,2.374),.013,string,4);
    rod(point(.427,2.374),point(.168,3.051),.012,string,4);
  }
  for(const [z,r] of [[2.013,.318],[2.373,.421],[3.051,.18]])
    rod(at(z),at(z+.021),r,darkOak,9);
  rod(at(1.988),at(2.014),.237,milk,8);
}
function rearCabinet(f,w,num) {
  f.ledge(0,w,.169,4.511,-.241,.021,dark);
  for(const y of [.428,1.218,1.718,2.215,2.712,3.201,3.735]) {
    f.ledge(0,w,y,y+.054,-.046,.363,oak);
    if(y>1.6&&y<3.53)f.ledge(.04,w-.035,y-.025,y+.008,.139,.292,shade);
  }
  for(let j=0;j<=num;j++){
    const a=j*w/num;
    f.ledge(a-.036,a+.036,.202,3.731,-.03,.319,darkOak);
    if(j>=num)continue;
    const u=a+w/(2*num);
    f.ledge(u-.329,u+.337,.163,1.209,-.09,.381,parquet);
    f.panel(u-.129,u+.131,1.026,1.061,.396,brass);
    for(const [h,m] of [[1.812,green],[2.311,mustard],[2.795,enamel]]) {
      for(const k of [-1,0,1]) {
        const p=f.at(u+k*.17,h,.18);
        rod(p,p.add(Z.scale(.24)),.063,m,5,.059);
        rod(p.add(Z.scale(.223)),p.add(Z.scale(.329)),.048,m,5,.027);
      }
    }
  }
}
function cafeTable(f,u) {
  const at=(z)=>f.at(u,z,-1.78);
  rod(at(.16),at(.837),.06,metal,6);
  rod(at(.163),at(.219),.321,dark,8);
  f.ledge(u-.396,u+.4,.817,.902,-2.263,-1.27,lightOak);
  f.ledge(u-.124,u+.127,.904,.93,-1.583,-1.389,dark);
  for(const [a,m] of [[-.059,enamel],[.064,mustard]]) {
    rod(f.at(u+a,.93,-1.492),f.at(u+a,1.089,-1.492),.042,m,5,.03);
    rod(f.at(u+a,1.084,-1.492),f.at(u+a,1.17,-1.492),.029,m,5,.019);
  }
}
function bucket(fine) {
  B(-.227,-.182,.381,.231,.198,.472,oak);
  B(-.219,.163,.469,.221,.226,.816,lightOak);
  if(fine){
    for(const s of [-1,1]){
      rod(v(s*.166,-.119,.392),v(s*.212,-.19,.022),.025,metal,5);
      rod(v(s*.159,.145,.38),v(s*.209,.218,.022),.022,metal,5);
      rod(v(s*.166,.143,.461),v(s*.174,.198,.877),.026,zinc,5);
    }
    B(-.245,.174,.629,.245,.235,.845,oak);
  } else B(-.139,-.139,0,.141,.143,.381,metal);
}
function wiredBooth() {
  const p=v(1318.767,-293.921,.172),at=(x,y,h)=>p.add(v(x,y,h));
  const point=(a,r,h)=>at(Math.cos(a)*r,Math.sin(a)*r,h);
  const cord=[brass,new M(0x165b80,.34),mustard,green,new M(0x6b3d70,.4),enamel];
  for(let i=0;i<16;i++) {
    const u=i*Math.PI/8,t=(i+1)*Math.PI/8;
    if(i<4||i>5){
      quad(point(u,1.567,0),point(t,1.567,0),point(t,1.567,.91),point(u,1.567,.91),oak);
      quad(point(t,1.336,.51),point(u,1.336,.51),point(u,1.336,1.186),point(t,1.336,1.186),lightOak);
      rod(point(u,1.402,1.182),point(t,1.402,1.182),.086,oak,5);
    }
    for(const k of [0,.5]){
      const a=u+(t-u)*k;
      rod(point(a,1.576,.926),point(a,.916,3.684),.017,cord[(i+2*k)%6],4);
    }
    for(const [h,r] of [[.914,1.572],[3.682,.916]])
      rod(point(u,r,h),point(t,r,h),.026,brass,5);
  }
  rod(at(0,0,0),at(0,0,.738),.082,dark,6);
  rod(at(0,0,.727),at(0,0,.792),.88,lightOak,12);
  for(let j=0;j<8;j++){
    const t=j*Math.PI/4,h=j%2?2.153:2.346;
    rod(point(t,.546,h),point(t,.546,4.162),.012,brass,4);
    rod(point(t,.546,h-.083),point(t,.546,h),.053,shade,6,.036);
  }
  emitter(at(0,0,2.337),6.238,22,0xffbf7a);
}
const tables=[
  [[1334.18,-281.78],[1328.68,-301.97],[1.474,3.551,5.879,7.473,9.609,11.718,13.918,16.127]],
  [[1324.03,-305.98],[1303.83,-306.19],[4.918,7.125,9.258,11.336,13.154,15.266]],
];
export function nandoOrders() {
  for(const [a,b,rows] of tables) {
    const f=segment(a,b);
    for(const x of rows)for(const s of [-1,1])
      fit(bucket,f.at(x+s*.616,.166,-1.882),Math.atan2(-s*f.u.x,s*f.u.y),1,1,27);
  }
}
export function restaurant(p) {
  const poly=[[1304.207,-305.835],[1304.165,-299.168],[1307.999,-299.166],
    [1307.971,-279.02],[1307.073,-278.932],[1306.711,-257.192],[1333.521,-257.095],
    [1333.801,-281.819],[1328.254,-301.771],[1323.944,-305.604]];
  plate(poly,.168,parquet);
  plate(poly,4.598,cap,true);
  // Clear vestibule and stone-tiled threshold immediately inside the doors.
  const f=segment(p[14],p[15]),x=f.width*.5;
  f.ledge(x-1.384,x+1.382,.159,.177,-4.695,-.24,carpet);
  f.panel(x-1.306,x+1.304,.174,3.197,-3.647,pane);
  for(const a of [x-1.284,x,x+1.284])f.ledge(a-.043,a+.041,.167,3.13,-3.723,-3.598,darkOak);
  for(const s of [-1,1]) {
    const a=x+s*1.314;
    quad(f.at(a,.172,-3.644),f.at(a,.172,-.483),f.at(a,3.145,-.483),f.at(a,3.145,-3.644),pane);
  }
  f.ledge(x-1.381,x+1.381,3.129,3.195,-3.757,-.438,oak);
  for(const [a,b,rows] of tables) {
    const g=segment(a,b);
    for(const [i,t] of rows.entries()) {
      pendulum(g,t);
      cafeTable(g,t);
      if(i%3===1)emitter(g.at(t,2.252,-1.783),4.449,14,0xffc277);
    }
  }
  // Zigzag oak strips following the diagonal display glass.
  const diagonal=segment(p[13],p[14]);
  for(let j=0;j<26;j++){
    const a=.389+.641*j,b=a+.338,h=a+.679;
    for(const d of [-2.232,-3.502,-4.772]){
      quad(diagonal.at(a,.18,d),diagonal.at(a+.052,.18,d),diagonal.at(b+.052,.18,d-.636),diagonal.at(b,.18,d-.636),darkOak);
      quad(diagonal.at(b,.18,d-.636),diagonal.at(b+.052,.18,d-.636),diagonal.at(h+.052,.18,d),diagonal.at(h,.18,d),darkOak);
    }
  }
  wiredBooth();
  rearCabinet(segment([1306.908,-299.953],[1306.969,-305.597]),5.589,6);
  rearCabinet(segment([1327.214,-285.903],[1327.326,-292.292]),6.359,7);
  // Counter and the exposed perimeter columns of the old car hall.
  B(1318.828,-286.752,.15,1324.973,-285.147,1.211,oak);
  B(1318.693,-286.861,1.206,1325.102,-285.02,1.318,cap);
  B(1313.347,-286.817,.161,1316.117,-285.733,3.882,wall);
  for(const y of [-289.117,-280.396,-273.072,-265.282,-257.461]){
    B(1324.926,y-.294,.163,1325.451,y+.295,4.645,cap);
    B(1324.864,y-.336,.169,1325.51,y+.349,.53,grey);
    B(1325.474,y-.056,4.399,y< -286?1331.325:1333.711,y+.057,4.483,metal);
  }
  for(const z of [4.149,4.318,4.432])B(1326.731,-287.064,z,1331.936,-287.013,z+.029,brass);
  for(const y of [-300.758,-298.741,-296.714]){
    B(1320.377,y-.519,.211,1323.765,y+.466,.513,oak);
    B(1320.411,y-.488,.515,1323.744,y+.455,.747,green);
    B(1320.376,y-.14,.649,1323.741,y+.18,1.539,green);
    for(let j=0;j<6;j++){
      const x=1320.634+j*.562;
      rod(v(x,y-.143,1.478),v(x,y+.18,1.478),.272,green,8);
    }
    B(1320.738,y-1.192,.837,1323.421,y-.661,.912,lightOak);
  }
  B(1308.256,-298.641,.162,1311.599,-285.664,4.581,wall);
  B(1311.56,-286.671,.157,1327.347,-286.381,4.617,wall);
  B(1326.786,-286.414,.161,1327.375,-257.128,4.588,wall);
  B(1327.227,-257.129,.167,1333.92,-257.026,4.602,terra);
  // North of the dining room the long windows look into a separate
  // partitioned unit. No unverifiable shop name is put on these lights.
  B(1327.252,-273.609,.148,1333.62,-273.524,4.594,terra);
  B(1327.412,-273.498,.166,1333.584,-257.115,.193,grey);
  for(const y of [-272.851,-270.412,-267.97,-265.371,-262.917,-259.844]){
    B(1329.633,y-.241,4.047,1332.397,y+.037,4.192,milk);
    B(1328.226,y-.719,.191,1328.783,y+.626,2.927,darkOak);
    for(const z of [.888,1.636,2.396,2.897])
      B(1328.779,y-.71,z,1328.948,y+.63,z+.054,oak);
  }
  // At 828 the real estate sheet specifies 47 feet of frontage, with
  // the two former door openings now part of a single restaurant.
  for(const y of [-272.947,-269.025,-265.039,-261.07,-257.123]){
    B(1327.342,y-.088,3.952,1333.548,y+.106,4.584,terra);
    B(1329.961,y-.243,.179,1330.45,y+.253,4.169,cap);
    B(1329.764,y-.428,3.799,1330.651,y+.428,4.017,cap);
  }
  B(1329.959,-272.964,4.104,1330.494,-257.261,4.54,terra);
  for(const y of [-269.533,-261.26]) {
    B(1330.883,y-2.353,.186,1331.311,y+2.111,1.048,oak);
    B(1330.78,y-2.403,1.046,1331.511,y+2.17,1.131,cap);
    emitter(v(1331.653,y,3.794),6.209,19,0xffd2ad);
  }
  // Blue curtains and brass cross ties screen the private table.
  const azure=new M(0x28505c,.0218);
  B(1328.756,-279.329,.947,1332.131,-278.216,1.061,darkOak);
  for(const x of [1328.956,1331.88])for(const y of [-279.149,-278.382])
    B(x-.058,y-.058,.166,x+.058,y+.058,.987,oak);
  for(const y of [-280.715,-276.481,-274.863]){
    B(1327.473,y-.446,.17,1327.867,y+.456,3.884,azure);
    for(let i=0;i<5;i++)
      rod(v(1327.832,y-.357+i*.179,.174),v(1327.832,y-.357+i*.179,3.874),.098,azure,6);
  }
  const s=segment([1327.486,-274.204],[1327.484,-280.998]);
  for(let j=0;j<3;j++){
    const a=.048+j*2.19;
    s.ledge(a,a+2.147,.195,3.799,-.073,.016,oak);
    s.line(a,.417,a+2.122,2.591,.099,-.041,brass);
    s.line(a,.674,a+2.122,3.167,.099,-.041,brass);
    s.line(a,3.446,a+2.122,2.164,.106,-.054,brass);
  }
  emitter(v(1330.462,-278.551,3.196),5.899,18,0xffbd84);
  emitter(v(1323.889,-300.72,3.665),6.253,22,0xffb275);
}
