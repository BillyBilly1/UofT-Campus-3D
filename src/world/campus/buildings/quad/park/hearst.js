// The lower north tower abuts Wellesley. The long eastern colonnade
// looks into the planted public court, with three shallow risers along
// nearly its entire length. Clip 25, 777–817 s, sees daylight through
// the first bay all the way from the west arcade into this court.
import { M,v,Z,quad,rod,faces,plate,segment,group,metal,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hearstSteps as p } from '../../../../../simulation/campus/quad-park.js';
import { fit } from './manufactured.js';
import { tile,steel } from './mac-rails.js';
import { glassWall,pier,coffer,lobbyWay,lobbySeats } from './mac-arcade.js';
import { sashCourse, ribs,exhaust,parapet,limestone,pale,flank,cap,joint,deep,nickel,satin,sky,office } from './mac-stone.js';
import { hearstCourt } from './hearst-court.js';
import { hearstDeck,hearstPlant } from './hearst-roof.js';

const plan=[[1269.54,-75.03],[1268.97,-7.16],[1294.12,-6.81],[1295.09,-74.67]];
export const eastFace=segment(plan[2],plan[3]);
const plinth=p.base+p.rise*3,base=9.014,ceiling=8.741;
const granite=new M(0x635f5f,.0216),grey=new M(0xa19c95,.0216),
  buff=new M(0xccc7be,.0214),shadow=new M(0x695d53,.0216),limb=new M(0xaea497,.0216);

function railing(fine){
  const k=fine?7:4;
  for(const [d,z] of [[.219,0],[1.999,-.429]]){
    rod(v(0,d,z+.004),v(0,d,z+.928),.024,steel,k);
    if(fine)for(const h of [.611,.931])rod(v(-.083,d,z+h),v(.083,d,z+h),.017,steel,k);
    if(fine)rod(v(0,d,z),v(0,d,z+.026),.057,satin,9);
  }
  for(const h of fine?[.604,.934]:[.934]){
    const path=[[.168,h],[.655,h],[.779,h-.014],[1.618,h-.402],[1.724,h-.429],[2.201,h-.429]];
    for(const x of fine?[-.084,.084]:[0]){
      for(let i=1;i<path.length;i++)rod(v(x,...path[i-1]),v(x,...path[i]),.021,steel,k);
      if(fine)for(const [d,z] of [path[0],path.at(-1)])rod(v(x,d,z),v(x,d,z+(h<.75?.154:-.182)),.022,steel,k);
    }
  }
}
export function hearstOrders(){
  const f=eastFace,a=Math.atan2(f.u.y,f.u.x),l=p.pitch;
  for(let j=0;j<=27;j++)fit(railing,f.at(l+j*l/3,plinth),a,1,1,54);
  for(let j=0;j<61;j++)fit(tile,f.at(l+(j+.5)*9*l/61,plinth,.347),a,1,1,17);
}
function stairs(){
  const f=eastFace,a=p.pitch,b=10*a;
  f.ledge(a,b,.096,plinth,p.glass-.022,p.depth,grey);
  for(let i=0;i<3;i++){
    const d=p.depth+i*p.tread,h=plinth-(i+1)*p.rise;
    f.ledge(a,b,.104,h,d,d+p.tread,buff);
    f.ledge(a,b,h-.037,h+.003,d+p.tread-.047,d+p.tread+.009,cap);
    for(let j=1;j<27;j++){
      const u=a+j*a/3;
      f.ledge(u-.007,u+.006,h-.06,h+.004,d,d+p.tread,joint);
    }
  }
  for(let j=1;j<36;j++){
    const u=a+j*a/4;
    f.ledge(u-.008,u+.009,plinth-.041,plinth+.006,p.glass,p.depth-.009,joint);
  }
  for(const d of [-4.436,-3.114,-1.754,-.43])f.ledge(a,b,plinth-.012,plinth+.005,d,d+.014,joint);
  for(const u of [a-.229,b+.231]){
    f.ledge(u-.232,u+.232,.082,plinth+.096,-.116,4.307,granite);
    f.ledge(u-.251,u+.251,plinth+.079,plinth+.179,-.127,4.339,shadow);
    const v=f.at(u,0,0),w=f.at(u,0,4.263);
    block(v.x,v.y-.251,w.x,w.y+.251);
  }
}
function eastArcade(f) {
  const n=11,w=p.pitch;
  for(let j=1;j<n;j++)pier(f,j*w,plinth,ceiling,.978,1.312);
  for(let j=1;j<10;j++){
    const x=j*w,m=x+w/2;
    glassWall(f,x,x+w,-p.glass,plinth,ceiling,3);
    coffer(f,x,x+w,-p.glass,ceiling,true);
    if(j===1||j===4||j===7||j===9)lobbyWay(f,m,-p.glass,plinth,ceiling);
    if(j===3||j===5)lobbySeats(f,m,-p.glass,plinth,ceiling,3.443);
    if(j===2||j===6||j===8)emitter(f.at(m,8.324,-2.681),4.53,17,0xffe4ba);
  }
  // The north corner is entirely open. The south corner turns the
  // last coffer and column into the 900 Bay vestibule.
  const u=w*10;
  f.ledge(.017,w+.069,.095,plinth-.008,-5.701,.064,flank);
  f.ledge(.017,w+.069,plinth-.141,plinth,-.039,.083,limestone);
  coffer(f,u,f.width,-p.glass,ceiling,true);
  pier(f,f.width-.511,.614,ceiling,.98,1.095);
  f.ledge(u-.157,u+.524,.114,ceiling,-6.39,-1.324,flank);
  f.ledge(u,f.width,.119,plinth,-6.197,-.014,granite);
  f.ledge(u+.08,u+1.567,plinth,ceiling,-5.928,-5.541,nickel);
}
function southArcade(f) {
  const w=f.width/4;
  for(let i=1;i<4;i++)pier(f,i*w,1.397,ceiling,1.043,1.108);
  glassWall(f,w,2*w,5.213,1.397,ceiling,4);
  coffer(f,w,w*2,5.213,ceiling,true);
  f.ledge(0,w,.103,1.401,-6.573,.319,flank);
  // Behind the public lobby only the stone fascia remains visible
  // from outdoors. Keep the slab off the glass of the connector.
  f.ledge(2*w,f.width,.123,1.393,-6.251,.003,pale);
  f.ledge(2*w,f.width,1.392,ceiling,-5.673,-5.218,limestone);
}
function northWall(f) {
  const w=f.width/4,d=p.pitch;
  f.ledge(.018,f.width-.019,.103,plinth,-d-.068,.193,flank);
  f.ledge(.004,f.width-.005,plinth-.149,plinth+.002,.142,.224,limestone);
  for(let i=0;i<=4;i++){
    const u=i===0?.496:i===4?f.width-.493:i*w;
    pier(f,u,plinth,ceiling,.98,1.101);
    f.ledge(u-.443,u+.442,ceiling-.518,ceiling+.016,-d-.123,-.14,pale);
    f.ledge(u-.498,u+.497,ceiling-.553,ceiling-.459,-d-.189,-.137,limestone);
  }
  for(let j=0;j<4;j++){
    const x=j*w;
    coffer(f,x,x+w,d,ceiling,true);
    if(j===1||j===2)glassWall(f,x,x+w,d,plinth,ceiling,4);
    for(let i=0;i<4;i++){
      const u=x+w*i/4;
      f.ledge(u-.009,u+.008,.17,plinth+.008,-d,.229,joint);
    }
    if(j===1||j===3)emitter(f.at(x+w*.5,8.284,-2.68),4.51,15,0xffddaf);
  }
  for(const [a,b] of [[4.18,w+.046],[3*w-.046,f.width-5.47]]){
    f.ledge(a,b,plinth-.07,ceiling,-d-.27,-d+.029,limestone);
  }
  f.ledge(.007,f.width-.016,ceiling-.461,ceiling+.083,-1.078,-.016,pale);
  f.ledge(.007,f.width-.016,ceiling-.318,ceiling+.024,-d-.108,-d+.204,limestone);
  for(let i=0;i<4;i++)f.ledge(0,f.width,plinth-.021,plinth+.005,-1.284*(i+1),-1.268*(i+1),joint);
}
function westWall(f) {
  const d=f.width/11;
  // A low enclosed return between the roof gardens, an open walkway
  // beside the northern court and a turn under the short Wellesley face.
  f.ledge(0,7*d,.112,ceiling,-.692,-.117,flank);
  for(let j=7;j<=10;j++)pier(f,j*d,plinth,ceiling,.981,1.179);
  for(let j=7;j<10;j++){
    glassWall(f,j*d,(j+1)*d,4.271,plinth,ceiling,4);
    coffer(f,j*d,(j+1)*d,4.271,ceiling,false);
    f.ledge(j*d,(j+1)*d,.088,plinth,-4.727,.164,pale);
    f.ledge(j*d,(j+1)*d,plinth-.151,plinth+.004,.087,.218,limestone);
  }
  f.ledge(10*d,f.width,.139,plinth,-4.72,.016,limestone);
  f.ledge(7*d-.281,7*d+.201,.154,ceiling,-4.282,-.027,flank);
}
function officeFace(f,i){
  const n=i%2?4:11;
  const blinds=i===2?[3,4,9,13,14,15,18,20,25,27,36,37,38]:i===1?[2,5,12,14,15]:[];
  const openings=i===2?[[0,3],[5,6,9],[],[],[1,2,3],[],[7,8]]:[[],[0,1],[],[],[],[1],[]];
  f.ledge(.017,f.width-.024,ceiling,base,-5.763,.029,pale);
  for(let j=0;j<7;j++){
    const z=base+4.112*j;
    sashCourse(f,n,z,z+4.112,k=>(j===0||j===2)&&blinds.includes(k) ? .686 : .081,openings[j],.861,.671,i===2?sky:office,limb);
  }
  ribs(f,n,base,hearstDeck);
  exhaust(f,n,base+7*4.112,hearstDeck,.187);
  parapet(f,hearstDeck);
}
export function hearst(){
  group('Hearst Block / Bay Street return');
  plate(plan,base,flank,true);
  faces(plan,officeFace);
  group('赫斯特楼低阶和东柱廊 · Hearst Block east arcade and long flight');
  plate(plan,ceiling+.039,pale,true);
  faces(plan,(f,i)=>[westWall,northWall,eastArcade,southArcade][i](f));
  stairs();
  group('赫斯特楼机房和北侧风机 · Hearst rooftop screen and north equipment rack');
  hearstPlant(plan);
  hearstCourt();
}
