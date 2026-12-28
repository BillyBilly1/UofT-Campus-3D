// 56 Wellesley West. The photographed south end has twin projecting
// teeth to every rib, the long west aspect has thin flat mullions.
// The upper slot row is substantially deeper than the 14 office rows.
import { B,M,v,segment,place,faces } from '../../park-east/common.js';
import { fit } from './manufactured.js';
import { wellesley56 as q,bayWorld } from '../../../../../simulation/campus/quad-wellesley.js';

const W=q.width,D=q.depth;
export const soffit=7.494,top=67.386;
const pitch=1.522,first=7.819,storey=3.818,slots=first+14*storey;
export const precast=new M(0xc9beaa,.0214),tooth=new M(0xd2c8b9,.0214),
  grain=new M(0xb2a492,.0214),dark=new M(0x524940,.44),spandrel=new M(0x938375,.0214),
  rubber=new M(0x302e2b,.36),aluminium=new M(0x8e8071,.57);
const glass=new M(0x8c9899,-7),shade=new M(0xb1ae9e,.0218),
  carpet=new M(0x645e58,.0218),plaster=new M(0xb7b098,.0214),
  meeting=new M(0x514940,.37926),highOffices=new M(0x655e54,.37936),
  reading=new M(0x514f50,.37932),mechanical=new M(0x443c37,.358),light=new M(0xe2dbc9,1.13);
const outline=[[0,0],[0,D],[W,D],[W,0]];
export const orient=fn=>place(v(q.x,q.y,0),v(Math.cos(q.angle),Math.sin(q.angle)),fn);
export function fixture(piece,x,y,z,yaw=0,r=1,h=1,d=58){
  fit(piece,v(...bayWorld(x,y),z),q.angle+yaw,r,h,d);
}
// A six-metre extrusion was in the original survey. Nothing on that
// mechanical roof belongs to the main precast elevation, even at the ends.
export function offices(f,z,h,pts,id){
  if(id!==137700||f.n.y>-.94)return;
  orient(()=>{
    B(.102,.103,soffit,W-.103,D-.105,first+.012,grain);
    B(.13,.156,soffit+.013,W-.134,D-.153,first-.031,spandrel);
    faces(outline,(line,j)=>elevation(line,j));
  });
}
// The office module consists of three separate bronze frames. Combined
// for the small metal pieces only. Glass, blinds, ceiling and the entire
// primary concrete structure remain in the static model at both LODs.
function bronzeThree(fine) {
  const f=segment([1,0],[-1,0]);
  const span=.592;
  for(const centre of [1-pitch,1,1+pitch]){
    const l=centre-span,r=centre+span;
    for(const [a,b] of [[.031,.103],[1.872,1.999],[2.252,2.324]]){
      if(fine)f.ledge(l,r,a,b,-.095,.051,dark);
      else f.panel(l,r,a,b,.043,dark);
    }
    for(const x of [l,r]){
      if(fine)f.ledge(x-.039,x+.039,.068,2.301,-.047,.047,dark);
      else f.panel(x-.037,x+.037,.067,2.31,.038,dark);
    }
    if(fine){
      f.ledge(l,r,.029,.061,-.18,.153,aluminium);
      f.ledge(l,r,1.928,1.956,.035,.11,aluminium);
      f.ledge(l,r,2.283,2.332,-.016,.072,rubber);
      f.panel(l+.03,r-.03,1.855,1.886,.055,rubber);
      f.panel(l+.03,r-.03,.096,.128,.054,rubber);
    }
  }
}
export function officeOrders(){
  faces(outline,(f,j)=>{
    const n=j%2?18:33;
    const margin=(f.width-n*pitch)/2;
    const yaw=Math.atan2(-f.u.y,-f.u.x);
    for(let k=0;k<14;k++){
      const z=first+storey*k+.701;
      for(let i=0;i<n;i+=3){
        const p=f.at(margin+(i+1.5)*pitch,z,-.314);
        fixture(bronzeThree,p.x,p.y,p.z,yaw,1,1,65);
      }
    }
  });
}
function joint(f,x,short){
  const d=short?.068:.034;
  f.ledge(x-.18,x+.18,soffit,slots+3.659,-.417,d,precast);
  if(short){
    for(const a of [x-.163,x+.023]){
      f.ledge(a,a+.14,soffit-.197,slots+3.659,d-.021,.174,tooth);
      f.ledge(a+.009,a+.131,soffit-.267,soffit+.537,.082,.186,grain);
    }
    f.panel(x-.023,x+.023,soffit,slots+3.647,d+.006,spandrel);
  }else{
    f.panel(x-.119,x+.117,soffit+.02,slots+3.65,d+.01,tooth);
  }
  for(const z of [first+.303,first+storey*4,first+storey*8,first+storey*12,slots-.1]){
    f.panel(x-.176,x+.176,z,z+.022,short?.182:.051,grain);
  }
}
function lintel(f,z,w,short){
  // The upper dark line is a narrow separate glazed opening, not a
  // shadow painted onto the concrete spandrel.
  const a=z+.727,b=z+2.978;
  f.ledge(.251,w-.251,z,a,-.498,-.009,precast);
  f.ledge(.259,w-.25,b,z+storey+.002,-.513,-.008,precast);
  f.panel(.266,w-.266,z+.337,z+.362,.001,grain);
  f.ledge(.262,w-.259,b+.013,b+.218,-.165,.036,tooth);
  if(short){
    f.ledge(.261,w-.26,z+.451,z+.716,-.341,.041,tooth);
    f.panel(.282,w-.278,z+.397,z+.449,.029,spandrel);
  }
  f.ledge(.253,w-.251,b-.336,b-.194,-.292,.038,tooth);
}
function singleRoom(f,i,j,l,r,z,t,blind){
  const back=i===0||i===32?1.123:2.626;
  const wall=j===0?highOffices:j===1?meeting:reading;
  f.panel(l-.057,r+.057,z-.007,t+.071,-.314,glass);
  f.panel(l-.231,r+.23,z-.09,t+.168,-back,wall);
  if(blind){
    f.panel(l-.057,r+.057,t-blind,t+.017,-.552,shade);
    f.panel(l-.044,r+.043,t-blind-.038,t-blind-.009,-.531,dark);
  }
}
function clerestory(f,a,b,z,short){
  const d=short?-.816:-.717;
  f.panel(a-.048,b+.049,z+.387,z+3.629,d,glass);
  f.panel(a-.051,b+.045,z+.326,z+3.703,d-.184,mechanical);
  for(const x of [a,b])f.ledge(x-.039,x+.042,z+.343,z+3.658,d-.095,.012,grain);
  for(const h of [z+.355,z+3.567])f.ledge(a,b,h,h+.094,d-.122,.003,grain);
  f.ledge(a,b,z+1.311,z+1.443,d-.043,d+.061,rubber);
  for(let j=0;j<6;j++){
    const h=z+1.632+j*.306;
    f.panel(a,b,h,h+.084,d+.011,dark);
  }
}
function elevation(f,j){
  const n=j%2?18:33,short=j%2===1;
  const w=f.width,margin=(w-n*pitch)/2;
  for(const [a,b] of [[0,margin],[w-margin,w]]){
    f.ledge(a,b,soffit,top,-.983,.044,precast);
    f.panel(a,b,soffit+.037,soffit+.099,.052,spandrel);
  }
  f.ledge(0,w,soffit,first+.098,-.483,-.053,grain);
  f.ledge(0,w,soffit+.049,soffit+.299,-.316,.031,precast);
  for(let i=0;i<=n;i++)joint(f,margin+pitch*i,short);
  const edges=[0];
  for(let i=3;i<n;i+=3)edges.push(i);
  edges.push(n);
  for(let k=0;k<14;k++){
    const z=first+storey*k;
    lintel(f,z,w,short);
    const a=z+.7,b=z+3.024;
    f.ledge(margin,w-margin,a-.134,a+.063,-2.713,-.32,carpet);
    f.ledge(margin,w-margin,b-.011,b+.148,-2.743,-.304,plaster);
    // Divisions, strip lights and blinds are internal to each office.
    for(let i=0;i<edges.length;i++){
      const x=margin+edges[i]*pitch;
      f.ledge(x-.061,x+.061,a-.037,b+.082,-2.79,-.377,plaster);
      if(i===0)continue;
      f.ledge(x-2.868,x-1.439,b-.072,b+.016,-1.956,-1.797,light);
    }
    for(let i=0;i<n;i++){
      const x=margin+pitch*i;
      let blind=0;
      if(j===0&&k>=11&&i<12)blind=k===13?1.711:1.041;
      if(j===3&&k===4&&i>6&&i<10)blind=.884;
      singleRoom(f,i,j,x+.171,x+pitch-.171,a,b,blind);
    }
  }
  for(let i=0;i<n;i++){
    const x=margin+pitch*i;
    clerestory(f,x+.168,x+pitch-.168,slots,short);
  }
  f.ledge(0,w,slots,slots+.402,-1.227,.038,precast);
  f.ledge(0,w,slots+3.619,top,-1.119,.043,precast);
  f.panel(0,w,slots+3.633,slots+3.681,.051,grain);
  f.ledge(-.042,w+.042,top-.087,top+.026,-.304,.099,grain);
}
