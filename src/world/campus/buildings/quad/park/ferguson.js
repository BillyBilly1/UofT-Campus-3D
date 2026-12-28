// Wellesley frontage, thirteen structural bays. The entry is three
// bays behind the north colonnade. Tall narrow openings expose the
// ventilation gallery above ten floors of individual punched windows.
import { M,v,group,faces,plate,segment,quad,rod,emitter,metal,aluminium } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { fergusonEntry as p } from '../../../../../simulation/campus/quad-park.js';
import { sashCourse,ribs,parapet,exhaust,pale,limestone,cap,flank,joint,office,sky,carbon,deep,bronze,satin,nickel } from './mac-stone.js';
import { glassWall,lobbyWay,lobbySeats,pier,coffer } from './mac-arcade.js';
import { plantDeck,fergusonPlant } from './ferguson-plant.js';
import { northPlaza } from './ferguson-lawn.js';
import { gatehouse } from './ferguson-booth.js';

const plan=[[1165.66,-26.57],[1245.36,-25.79],[1245.73,-50.88],[1165.88,-52.03]];
const z=p.base+4*p.rise,base=9.351,ceiling=9.031,cornice=51.25;
const limestoneGrey=new M(0xaaa296,.0216),greige=new M(0xb0a89b,.0216),silk=new M(0x474744,.42),
  aged=new M(0x918981,.0214),glass=new M(0x9baaa9,-6),lit=new M(0xffe1ae,1.53);

function story(f,i){
  const n=i%2?4:13;
  const blinds=i===0?[[0,2,4,11,12,17,33,36,40,42,44,48,49],
    [3,4,9,10,11,13,16,22,23,32,39,40],[4,8,19,20,21,22,23,24,27,33,34,38],
    [13,14,16,19,20,25,26,39,40,41,46,47,50],[1,2,14,22,23,41,42,43]]:[];
  const room=i===0?[[6,7,8],[4],[5,8,9],[],[3,4],[],[],[10,11]]:i===2?[[7,8,11],[],[1],[],[],[7]]:[[1],[0,2]];
  const pitch=(cornice-base)/10;
  for(let j=0;j<10;j++){
    const b=base+pitch*j;
    sashCourse(f,n,b,b+pitch,k=>blinds[j]?.includes(k)?.71:.068,room[j],.838,.675,i===0?office:sky,i===0?greige:limestone);
  }
  ribs(f,n,base,plantDeck);
  exhaust(f,n,cornice,plantDeck,.221);
  parapet(f,plantDeck);
  f.ledge(.006,f.width-.007,ceiling-.102,base,-5.742,-.024,flank);
  f.ledge(.003,f.width-.004,ceiling+.016,base+.156,-.176,.041,limestoneGrey);
  // Shadow lines in the panel course immediately above each pier.
  for(let j=1;j<n;j++){
    const x=j*f.width/n;
    f.panel(x-.013,x+.013,ceiling+.041,base+.172,.052,joint);
  }
}
function front(f){
  for(let j=0;j<=13;j++){
    const x=j===0?.528:j===13?f.width-.541:j*p.pitch;
    pier(f,x,z,ceiling,1.047,1.31);
    f.ledge(x-.513,x+.499,ceiling-.458,ceiling+.052,p.back-.33,-.513,limestoneGrey);
  }
  for(let j=0;j<13;j++){
    const x=j*p.pitch,t=x+p.pitch,m=x+p.pitch*.5;
    coffer(f,x,t,-p.back,ceiling,j>=4&&j<=8);
    if(j!==0&&j!==12)glassWall(f,x,t,-p.back,z,ceiling,4);
    if(j>4&&j<8)lobbyWay(f,m,-p.back,z,ceiling,j===6?'77':null);
    if(j===3||j===8||j===10)lobbySeats(f,m,-p.back,z,ceiling,3.117);
    if(j===0||j===12) {
      f.ledge(x+.921,t-.961,z+.034,ceiling,p.back-.261,p.back-.103,silk);
      f.panel(x+.833,t-.866,z+.121,ceiling-.17,p.back-.036,glass);
      for(const h of [z+.121,z+3.124,ceiling-.287])f.ledge(x+.769,t-.811,h,h+.128,p.back-.237,p.back+.016,carbon);
      f.ledge(x+.004,x+.924,z,ceiling,p.back-.271,p.back+.268,limestone);
      f.ledge(t-.994,t-.004,z,ceiling,p.back-.264,p.back+.201,limestone);
    }
    if(j<5||j>7){
      f.ledge(x,t,.069,z,p.back,.457,flank);
      f.ledge(x,t,z-.084,z+.043,.279,.497,cap);
      f.ledge(m-.729,m+.725,z+.132,z+1.047,-2.733,-1.908,bronze);
      f.ledge(m-.726,m+.739,z+.597,z+1.097,-2.691,-1.887,aged);
      for(const s of [-1,1]){
        const u=m+s*.533;
        f.ledge(u-.046,u+.049,z,z+.651,-2.667,-1.79,nickel);
      }
    }
    if(j===2||j===4||j===8||j===11){
      for(const q of [m-1.499,m+1.481])f.ledge(q-.196,q+.198,ceiling-.148,ceiling-.083,-2.701,-2.557,lit);
    }
  }
}
function endFace(f,index){
  const l=f.width/4;
  for(let j=1;j<=3;j++)pier(f,l*j,z,ceiling,1.024,1.269);
  for(let j=0;j<4;j++){
    const a=l*j;
    if(j===0&&index===1||j===3&&index===3) {
      f.ledge(a,a+l,.099,z,-5.677,.038,pale);
      continue;
    }
    coffer(f,a,a+l,5.684,ceiling,false);
    f.ledge(a,a+l,.099,z,-5.702,.019,limestone);
    if(j===1||j===2){
      glassWall(f,a,a+l,5.681,z,ceiling,4);
      f.ledge(a+.417,a+l-.408,3.842,4.071,-5.831,-5.521,satin);
      if(index===3&&j===1){
        f.ledge(a+.75,a+l-.761,z+.041,3.331,-5.83,-5.418,nickel);
        for(let i=0;i<15;i++){
          const h=z+.146+i*.148;
          f.ledge(a+.915,a+l-.915,h,h+.085,-5.433,-5.332,carbon);
        }
      }
    }else {
      f.ledge(a,a+l,z,ceiling,-5.708,-5.485,limestoneGrey);
      const x=j===0?.531:f.width-.528;
      pier(f,x,z,ceiling,1.037,1.055);
    }
  }
}
function rear(f){
  const w=f.width/13;
  f.ledge(.026,f.width-.018,.091,z,-5.821,.011,flank);
  for(let j=0;j<13;j++){
    const x=j*w,t=x+w;
    if(j<2||j>10){
      if(j!==12)pier(f,t,z,ceiling,.999,1.139);
      coffer(f,x,t,5.431,ceiling,false);
      if(j===1||j===11)glassWall(f,x,t,5.433,z,ceiling,3);
      else f.ledge(x,t,z,ceiling,-5.471,-5.239,limestone);
    }else f.ledge(x,t,z,ceiling,-2.891,-2.546,flank);
  }
}
export function ferguson(){
  group('Ferguson Block / north frontage on Wellesley');
  plate(plan,base,deep,true);
  faces(plan,story);
  group('弗格森楼北门柱廊 · Ferguson Wellesley colonnade');
  plate(plan,ceiling+.066,limestoneGrey,true);
  faces(plan,(f,i)=>i===0?front(f):i===2?rear(f):endFace(f,i));
  block(1170.563,-49.976,1240.317,-31.917);
  group('韦尔斯利街七十七号阶梯和庭院 · 77 Wellesley West entry and gardens');
  northPlaza();
  gatehouse();
  fergusonPlant();
}
