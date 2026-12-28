// O13405217, T139161 and T139163. The industrial sash rhythm changes
// at the tall ventilation floor and the two-level glazed crown. The
// central pair under the four luminaires is not a ground-floor shop sign.
import { M,v,Z,group,faces,plate,rod,quad,segment,emitter,ash,metal,light } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';
import { sashCourse,exhaust,doubleCrown,ribs,parapet,limestone,pale,flank,joint,cap,office,sky,bronze,satin,deep,nickel } from './mac-stone.js';
import { coffer,pier,glassWall,lobbySeats,lobbyWay } from './mac-arcade.js';
import { mowatDeck,mowatPlant } from './mowat-roof.js';

const plan=[[1270.64,-130.12],[1270.07,-98.59],[1319.33,-97.66],[1319.94,-129.18]];
const base=9.182,z=1.397,soffit=8.619;
const gravel=new M(0x938877,.0217),granite=new M(0x827a75,.0216),flag=new M(0xb6afa2,.0214),
  buff=new M(0xcdbfae,.0214),tin=new M(0x71757a,.41);
function level(i,j){
  // Northeast corner photograph. Closed or lowered white blinds are
  // traceable on the inner rows. Elsewhere show the open roller housing.
  if(i===1){
    const high=[
      [3,4,5,9,13,14,16,19,22,27,28,29,30],
      [2,3,5,7,8,15,17,18,21,23,24,25],
      [0,2,6,9,10,12,13,16,21,22,26,27,28,29],
      [0,4,8,12,13,14,18,20,22,23],
      [2,3,6,8,10,12,15,17,19,20,22,30],
      [4,7,8,10,12,15,16,19,21,24,25],
      [1,3,10,13,14,15,17,21,27,28],
      [2,4,5,8,12,13,14,21,23,24,28],
    ];
    const row=high[j];
    return k=>row?.includes(k) ? .779 : .077;
  }
  if(i===3&&j<4)return ()=>.398;
  return ()=>.057;
}
function offices(f,i) {
  // Bay Street shows five groups along the short face, while the
  // March 2024 and 2025 overheads show eight along the south.
  const n=i%2?8:5;
  ribs(f,n,base,mowatDeck);
  const lights=i===1?[[1,2],[3,4],[],[],[2,3],[1],[6],[]]:[[],[],[],[1,2]];
  for(let j=0;j<8;j++){
    const b=base+j*4.006;
    sashCourse(f,n,b,b+4.006,level(i,j),lights[j],.883,.623,office);
  }
  exhaust(f,n,41.23,47.401,.161);
  const ht=3.939;
  for(let j=0;j<11;j++){
    const b=47.401+j*ht;
    const illuminated=i===2&&j===5?[1,2]:i===1&&j===8?[0,1,2]:[];
    sashCourse(f,n,b,b+ht,level(i,8+j),illuminated,.919,.656,sky);
  }
  doubleCrown(f,n,90.73,mowatDeck);
  parapet(f,mowatDeck);
}
function podium(f,i){
  const n=i%2?8:5;
  const pitch=f.width/n,back=5.653;
  f.ledge(0,f.width,z-.327,z,-6.109,.213,pale);
  f.ledge(0,f.width,soffit,base,-5.986,.033,limestone);
  f.panel(0,f.width,soffit+.078,soffit+.113,.046,joint);
  f.ledge(0,f.width,z-.093,z+.034,-.221,.116,cap);
  // Colonnades turn at the corners without a solid end wall. The two
  // connecting sections of the podium reach the raised interior floor.
  for(let j=0;j<n;j++){
    const a=j*pitch,b=a+pitch;
    if(j) pier(f,a,z,soffit,1.065,1.289);
    if(!j||j===n-1){
      if(i%2)coffer(f,a,b,6.075,soffit,true);
      continue;
    }
    coffer(f,a,b,back,soffit,true);
    glassWall(f,a,b,back,z,soffit,4);
    if(i===1&&j===4)lobbyWay(f,(a+b)/2,back,z,soffit,null);
    if(i===2||i===1&&j>=5){
      lobbySeats(f,(a+b)/2,back,z,soffit,3.775);
      emitter(f.at((a+b)/2,soffit-.304,-back*.521),4.213,12,0xffecc9);
    }
    if(i===3&&j>=3) {
      const c=(a+b)/2;
      f.ledge(c-2.708,c+2.719,z,z+1.297,-back-2.001,-back-1.476,bronze);
      f.ledge(c-2.737,c+2.756,z+1.28,z+1.367,-back-2.211,-back-1.297,cap);
    }
    for(const t of [a+.055,b-.063])f.ledge(t-.056,t+.056,z,soffit,-back-.179,-back+.273,deep);
  }
  if(i%2){
    pier(f,.528,z,soffit,1.05,1.146);
    pier(f,f.width-.528,z,soffit,1.05,1.146);
  }
  // Tie the corner panes together behind each freestanding pier.
  for(const s of [-1,1]){
    const x=s===1?pitch:f.width-pitch;
    const t=s===1?back:f.width-back;
    f.ledge(Math.min(x,t)-.047,Math.max(x,t)+.045,z,soffit,-pitch-.838,-back+.009,bronze);
  }
}
function gardens(){
  // 2025 planting along Bay turns the southeast corner and crosses into
  // the green apron south of the irregular concrete wall of the podium.
  const strip=[[1319.209,-97.347],[1328.167,-97.036],[1328.179,-138.433],[1295.742,-139.228],[1295.732,-130.296],[1319.983,-129.789]];
  plate(strip,1.209,gravel);
  faces(strip,(f,i)=>{
    const w=f.width;
    f.ledge(-.011,w+.042,.104,1.237,-.397,.046,granite);
    f.ledge(-.022,w+.044,1.199,1.318,-.433,.062,cap);
    for(let x=1.38;x<w-.061;x+=1.38)f.panel(x-.009,x+.011,.154,1.239,.051,joint);
  });
  block(1319.592,-138.364,1328.135,-97.285);
  block(1295.821,-139.188,1320.464,-130.043);
  for(const x of [1321.624,1324.251,1326.944]){
    hedge(v(x,-104.78,1.214),v(x,-122.32,1.214),1.652,.473,0x566a39,7);
    hedge(v(x,-126.78,1.208),v(x,-137.567,1.208),1.612,.497,0x74854a,7);
  }
  for(const y of [-131.018,-134.27,-137.52])hedge(v(1297.015,y,1.208),v(1319.379,y,1.209),1.713,.493,0x607637,7);
  const northBed=[[1294.527,-97.785],[1319.314,-97.52],[1319.219,-98.487],[1294.536,-98.932]];
  plate(northBed,1.424,gravel);
  for(const [a,b] of [[1294.749,1301.028],[1302.571,1309.156],[1310.58,1318.337]]){
    hedge(v(a,-98.337,1.411),v(b,-98.124,1.42),.953,.731,0x596b3b,9);
  }
  const walk=segment([1328.243,-97.076],[1328.228,-141.071]);
  walk.ledge(0,walk.width,.096,.173,-.282,5.84,flag);
  for(let k=0;k<27;k++){
    const x=k*1.661;
    walk.ledge(x,x+.017,.16,.181,-.267,5.829,joint);
  }
  walk.ledge(0,walk.width,.151,.179,3.327,3.343,granite);
  // The raised planting screens off the plinth. Line the exposed
  // edges below the south and east arcades down to the surrounding path.
  faces(plan,(f,i)=>{
    if(!i)return;
    f.ledge(0,f.width,.113,z-.31,-.378,.041,granite);
    for(let k=1.393;k<f.width;k+=1.441)f.panel(k,k+.019,.144,z-.318,.046,joint);
  });
}
export function mowat(){
  group('Mowat Block / tall slab and setback plant');
  plate(plan,base,flank,true);
  faces(plan,offices);
  group('莫厄特楼柱廊与嵌灯藻井 · Mowat Block colonnade and coffered ceiling');
  plate(plan,soffit+.021,pale,true);
  plate(plan,z,flag);
  faces(plan,podium);
  gardens();
  group('莫厄特楼天线与设备间 · Mowat Block aerials and rooftop plant');
  mowatPlant(plan);
}
