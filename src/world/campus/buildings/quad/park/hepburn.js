// 80 Grosvenor. The May walk along Surrey Place clearly sees all
// the way through the first structural bay. A second line of piers
// frames the lobby one bay north. The south crown has an upper grille
// AND a lower pane in each slot, unlike the adjacent Hearst building.
import { M,v,Z,group,faces,plate,quad,segment,rod,emitter,metal,aluminium } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hepburnCourt as p } from '../../../../../simulation/campus/quad-park.js';
import { ribs,sashCourse,parapet,flank,pale,limestone,deep,satin,nickel,carbon,joint,office,sky,cap,bronze } from './mac-stone.js';
import { glassWall,coffer,pier,lobbyWay,lobbySeats } from './mac-arcade.js';
import { hepburnDeck as deck,hepburnRoof } from './hepburn-roof.js';
import { grosvenorSouth } from './hepburn-court.js';
const plan=[[1174.63,-192.06],[1173.7,-105.72],[1198.61,-105.6],[1200.05,-191.63]];
const deckBase=8.793,ceiling=8.449,crown=40.39,z=p.grade;
const stone=new M(0xbcb2a7,.0216),silver=new M(0xb3a99f,.0216),
  tile=new M(0xb7aea1,.0214),panel=new M(0x928881,.0216),
  ash=new M(0x948b80,.0216),interior=new M(0x55504b,.36),wood=new M(0x976847,.0218),
  lamps=new M(0xffefc3,1.31);
function head(f,n) {
  const low=crown+.628,high=deck-1.133,mid=low+2.871;
  const pitch=f.width/n;
  f.panel(0,f.width,crown-.017,low,.004,stone);
  f.panel(0,f.width,high,deck,.004,stone);
  f.panel(1.791,f.width-1.791,low-.642,high+.188,-1.869,interior);
  for(let i=0;i<n;i++){
    const a=i*pitch,b=a+pitch,w=(pitch-.503)*.25;
    f.ledge(a,a+.251,low,high,-.497,.004,flank);
    f.ledge(b-.252,b,low,high,-.497,.004,flank);
    for(let j=0;j<4;j++){
      const x=a+.252+j*w,l=x+.136,r=x+w-.134;
      for(const u of [x,r])f.ledge(u,u+.136,low,high,-.484,.004,stone);
      f.ledge(l,r,low-.062,low+.032,-.602,.029,satin);
      f.ledge(l,r,high-.051,high+.031,-.453,.021,flank);
      f.panel(l,r,low+.011,mid,-.254,sky);
      for(const y of [low+.021,low+.326,mid-.203])f.ledge(l,r,y,y+.069,-.321,-.184,bronze);
      for(const t of [l,r-.048])f.ledge(t,t+.047,low,mid,-.313,-.198,bronze);
      f.ledge(l,r,mid-.096,mid+.281,-.393,-.211,carbon);
      f.panel(l,r,mid+.262,high-.016,-.416,deep);
      for(let k=0;k<14;k++){
        const y=mid+.311+k*.186;
        f.panel(l,r,y,y+.108,-.288,carbon);
        quad(f.at(l,y+.109,-.282),f.at(r,y+.109,-.282),f.at(r,y+.146,-.398),f.at(l,y+.146,-.398),bronze);
      }
    }
  }
}
function wall(f,i) {
  const n=i%2?4:14,pitch=(crown-deckBase)/8;
  const dark=i===3?[[1,5,8,13,14],[],[10],[],[0,6],[],[4,12,13]]:i===0?[[4,5,6,7,46,51],[14,15,16,17,23,27,30,44],[],[36,37,42,53]]:[];
  const lit=i===3?[[1],[],[1,2],[],[0]]:i===0?[[3],[],[0,1,5,6,10],[8],[10,11],[],[6]]:[[],[0,1],[],[3,4]];
  f.ledge(.004,f.width-.013,ceiling+.008,deckBase+.024,-5.871,.018,stone);
  for(let j=0;j<8;j++){
    const h=deckBase+j*pitch;
    sashCourse(f,n,h,h+pitch,k=>dark[j]?.includes(k)?.712:.046,lit[j],.739,.584,i===3?office:sky,i===0?stone:silver);
  }
  ribs(f,n,deckBase,deck);
  head(f,n);
  parapet(f,deck);
}
function south(f){
  const pitch=f.width/4;
  for(let j=0;j<=4;j++){
    const x=j===0?.541:j===4?f.width-.543:j*pitch;
    pier(f,x,z,ceiling,1.091,1.221);
    f.ledge(x-.423,x+.427,ceiling-.337,ceiling+.047,-p.depth-.262,-.36,cap);
    f.ledge(x-.369,x+.368,ceiling-.361,ceiling-.317,-p.depth-.219,-.319,panel);
    for(const t of [x-.316,x+.312])f.ledge(t-.036,t+.036,.229,ceiling-.072,-.027,.051,pale);
  }
  f.ledge(0,f.width,.112,z,-p.depth-.444,1.294,tile);
  f.ledge(.007,f.width-.006,ceiling-.523,ceiling+.028,-1.237,-.012,limestone);
  f.ledge(.023,f.width-.017,ceiling-.432,ceiling+.061,-6.573,-5.918,silver);
  for(let j=0;j<4;j++){
    const x=j*pitch,b=x+pitch;
    coffer(f,x,b,p.depth,ceiling,false);
    f.ledge(x+.894,b-.894,ceiling-.168,ceiling-.138,-5.284,-1.227,deep);
    f.ledge(x+1.034,b-1.034,ceiling-.196,ceiling-.146,-5.171,-1.341,carbon);
    f.ledge(x+2.327,b-2.327,ceiling-.221,ceiling-.178,-5.173,-1.361,satin);
    for(const u of [x+1.33,b-1.331])f.ledge(u-.109,u+.109,ceiling-.217,ceiling-.194,-3.732,-2.324,lamps);
    if(j===0||j===3)continue;
    glassWall(f,x,b,p.depth,z,ceiling,4);
    if(j===2)lobbyWay(f,x+pitch*.5,p.depth,z,ceiling);
    if(j===1)lobbySeats(f,x+pitch*.5,p.depth,z,ceiling,3.166);
    f.ledge(x-.112,x+.156,z,ceiling,-p.depth-.791,-p.depth+.154,pale);
    f.ledge(b-.129,b+.136,z,ceiling,-p.depth-.79,-p.depth+.189,flank);
    emitter(f.at(x+pitch*.5,7.756,-2.694),6.221,29,0xffe6be);
  }
  for(let j=1;j<16;j++){
    const x=j*f.width/16;
    f.ledge(x-.009,x+.01,z-.026,z+.005,-p.depth,1.227,joint);
  }
  for(let j=0;j<5;j++){
    const d=-5.621+j*1.387;
    f.ledge(0,f.width,z-.021,z+.006,d,d+.017,panel);
  }
}
function side(f,i){
  const west=i===0,d=f.width/14,back=west?6.143:6.023;
  // The east walk enters the glass two-storey lobby on the seventh
  // bay. The west face overlooks the service court and Whitney Block.
  for(let j=1;j<14;j++){
    const a=j*d,b=a+d,m=a+d*.5,k=west?j:13-j;
    const inside=west?j>=8:j>=7;
    if(inside){
      if(west) {
        f.ledge(a,b,.075,z,-5.271,.022,stone);
        pier(f,a,z,ceiling,.993,1.064);
        coffer(f,a,b,5.088,ceiling,false);
        glassWall(f,a,b,5.089,z,ceiling,4);
        if(j===10||j===12)lobbySeats(f,m,5.089,z,ceiling);
      }else f.ledge(f.width-b,f.width-a,.109,ceiling,-5.738,-5.283,flank);
      continue;
    }
    const x=k*d,t=x+d;
    pier(f,west?x:t,z,ceiling,1.013,1.21);
    f.ledge(x,t,.084,z,-back-.343,.277,tile);
    for(let q=0;q<4;q++){
      const u=x+q*d*.25;
      f.ledge(u-.007,u+.011,z-.011,z+.007,-back,.026,joint);
    }
    for(let q=0;q<4;q++){
      const s=-back+.51+q*1.461;
      f.ledge(x,t,z-.032,z+.004,s,s+.013,joint);
    }
    glassWall(f,x,t,back,z,ceiling,4);
    coffer(f,x,t,back,ceiling,false);
    f.ledge(x+.893,t-.893,ceiling-.132,ceiling-.096,-back+.896,-1.311,deep);
    f.ledge(x+1.057,t-1.058,ceiling-.146,ceiling-.117,-back+1.085,-1.473,carbon);
    if(west&&k===2||!west&&j===6)lobbyWay(f,x+d/2,back,z,ceiling);
    else if(j===3||j===5)lobbySeats(f,x+d/2,back,z,ceiling,3.419);
    for(const u of [x+1.172,t-1.172])f.ledge(u-.113,u+.109,ceiling-.152,ceiling-.107,-3.809,-2.274,lamps);
    if(j===2||j===5)emitter(f.at(x+d*.5,7.775,-3.161),5.954,22,0xffe2b9);
    f.ledge(x+.001,t-.001,ceiling-.296,ceiling+.024,-1.146,-.037,limestone);
  }
  const x=west?8*d:7*d;
  if(!west)pier(f,x,z,ceiling,.974,1.154);
  f.ledge(x-.118,x+.117,z,ceiling,-5.779,-1.007,flank);
}
function north(f){
  f.ledge(0,f.width,.097,z,-6.391,.016,pale);
  f.ledge(.022,f.width-.017,z,ceiling,-5.221,-4.962,limestone);
  for(let j=0;j<4;j++){
    const x=f.width*j/4;
    if(j===0||j===3)pier(f,x+.539,z,ceiling,1.042,1.11);
    else f.ledge(x,x+f.width/4,z,ceiling,-1.298,-.551,flank);
  }
}
export function hepburn(){
  group('Hepburn Block / Grosvenor pilotis and office fins');
  plate(plan,deckBase,deep,true);
  faces(plan,wall);
  group('赫本楼南柱廊和西侧门厅 · Hepburn south pilotis and west lobby');
  plate(plan,ceiling+.006,stone,true);
  faces(plan,(f,i)=>i===1?north(f):i===3?south(f):side(f,i));
  block(1180.61,-185.663,1193.986,-142.936);
  block(1174.091,-142.629,1198.719,-105.98);
  hepburnRoof(plan);
  grosvenorSouth();
}
