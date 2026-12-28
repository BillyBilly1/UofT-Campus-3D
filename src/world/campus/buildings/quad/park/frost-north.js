// Frost North, 95 Grosvenor and 10 Surrey Place. The long public elevation
// is 18 paired sashes across and five tiers above grade, measured against
// the 3-bay return. The east wing shifts back at the corner and has a
// drive-through at its far end. Do not bridge this with a collision box.
import {
  M,B,v,Z,quad,rod,group,plate,faces,segment,metal,bronze,aluminium,zinc,ash,lamp,light,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import {
  front,side,sidewalkRamp,joints,facing,ashlar,sill,stone,copper,seam,plinth,pane,linen,ink,milk,grey,wall,
} from './frost-entries.js';
import { frostBridge } from './frost-bridge.js';
import { frostNorthCourt } from './frost-court.js';

const upper=new M(0x698192,-7),lower=new M(0x667877,-6),dark=new M(0x4c5252,.37928),
  sideWall=new M(0x6e675f,.37938),fascia=new M(0x474238,.42),bed=new M(0xb3a89f,.0219),
  strip=new M(0xa08b77,.0218),screen=new M(0x959589,.0214),membrane=new M(0xc9c3b8,.0219);
const plan=[
  [1079.19,-244.90],[1079.32,-229.87],[1142.45,-230.18],[1142.18,-245.05],
  [1140.14,-245.04],[1139.98,-270.05],[1118.12,-269.91],[1118.19,-258.75],
  [1125.15,-258.79],[1125.24,-244.79],
];
const base=5.325,level=4.077,top=27.244;
function lightWell(f,x,w,z,h,grade=false,end=false,shade=0) {
  const a=x-w/2,b=x+w/2,d=grade?-.487:-.337;
  const t=h-(grade?1.103:.779),r=grade?3.217:2.159;
  // Raised external sill, stone-lined reveal, then the shadow box over
  // two aluminium lights. The cover and window have different setbacks.
  quad(f.at(b,h,.021),f.at(b,h,-r),f.at(a,h,-r),f.at(a,h,.021),stone);
  quad(f.at(a,z,.009),f.at(a,z,-r),f.at(b,z,-r),f.at(b,z,.009),ashlar);
  for(const u of [a,b])
    quad(f.at(u,z,.01),f.at(u,h,.01),f.at(u,h,-r),f.at(u,z,-r),sill);
  f.panel(a,b,z,h,-r,end?sideWall:dark);
  f.panel(a,b,t,h,d+.044,stone);
  f.panel(a,b,t-.043,t+.043,d+.091,aluminium);
  f.panel(a,b,z,t,d,grade?lower:upper);
  f.ledge(a-.108,b+.109,z-.142,z+.021,d-.081,.196,sill);
  f.ledge(a-.117,b+.114,z-.045,z+.041,d-.019,.214,facing);
  f.panel(a,b,z+.049,z+.104,d+.037,aluminium);
  for(const u of (w>1.6?[a,x,b]:[a,b]))f.ledge(u-.026,u+.027,z+.031,t,d-.046,d+.061,aluminium);
  if(grade||shade>0) {
    const y=grade?z+.079:t-shade;
    f.panel(a+.053,b-.046,y,t-.063,d-.243,grade?screen:linen);
    if(grade)for(let j=0;j<12;j++){
      const k=y+(t-y)*j/12;
      f.panel(a+.049,b-.046,k,k+.029,d-.212,seam);
    }
  }
  if(!grade&&shade<=0) {
    f.panel(a+.184,b-.188,t-.344,t-.229,-1.584,linen);
    f.ledge(a+.086,b-.112,z+.071,z+.126,-1.906,-1.376,strip);
  }
}
function upperFloors(f,i,centres) {
  const w=f.width,corner=i===2||i===0;
  for(let j=0;j<5;j++) {
    const z=base+j*level,h=z+level,lo=z+.803,hi=h-.613;
    const size=i===1?2.163:corner?2.048:i===4?2.084:1.951;
    f.panel(0,w,z,lo,0,facing);
    f.panel(0,w,hi,h,0,ashlar);
    joints(f,0,w,z,lo,1.873,.812);
    joints(f,0,w,hi,h,2.047,.622);
    f.panel(0,w,h-.021,h,.014,seam);
    let start=0;
    for(const [k,x] of centres.entries()) {
      const a=x-size/2,b=x+size/2;
      f.panel(start,a,lo,hi,0,facing);
      joints(f,start,a,lo,hi,2.096,.874);
      // The blind positions on the main and west elevations follow the
      // Norsworthy photographs. A closed housing still has clear glass.
      let shade=0;
      if(i===1&&j===1&&k===12)shade=1.712;
      if(i===1&&j===3&&(k===5||k===14))shade=1.112;
      if(i===1&&j===2&&k===3)shade=.686;
      if(i===0&&((j===3&&k===1)||(j===1&&k===1)))shade=1.776;
      if(i===0&&j===0&&k===2)shade=1.493;
      if(i===2&&j===0&&k===1) {
        // Saved crest over Surrey: the first blind light is short.
        lightWell(f,x,size,7.019,hi,false,true,.776);
        f.panel(a,b,lo,7.024,-.031,sill);
      }else lightWell(f,x,size,lo,hi,false,corner,shade);
      start=b;
    }
    f.panel(start,w,lo,hi,0,facing);
    joints(f,start,w,lo,hi,1.93,.89);
  }
  const z=base+5*level;
  f.panel(0,w,z,top,0,facing);
  joints(f,0,w,z,top,1.862,.776);
  f.ledge(-.101,w+.102,top-.194,top+.071,-.292,.169,fascia);
  f.ledge(-.129,w+.124,top+.063,top+.149,-.335,.204,metal);
  f.ledge(-.021,w+.032,base-.202,base+.071,-.25,.219,ashlar);
  f.ledge(-.039,w+.063,base-.097,base+.01,.203,.249,stone);
}
function groundBand(f,i,centres) {
  const w=f.width,x=w*.5;
  const cuts=[];
  if(i===1)cuts.push([x-3.194,x+3.194,'main']);
  if(i===2)cuts.push([x-1.658,x+1.658,'surrey']);
  if(i===4)cuts.push([16.796,23.252,'drive']);
  if(i===6)cuts.push([1.626,8.081,'drive']);
  if(i===9)cuts.push([37.174,42.038,'link']);
  for(const [j,u] of centres.entries()){
    if(i===1&&(j===8||j===9)||i===2&&j===1)continue;
    const narrow=i===1&&(j===7||j===10);
    const r=narrow?.529:1.054;
    if(cuts.some(([a,b])=>a<u+r+.074&&b>u-r-.076))continue;
    cuts.push([u-r,u+r,narrow?'slit':'paired',j]);
  }
  cuts.sort((a,b)=>a[0]-b[0]);
  let cursor=0;
  const pier=(a,b)=>{
    if(b-a<.046)return;
    f.ledge(a,b,.139,.562,-.369,.052,plinth);
    f.ledge(a,b,.562,base,-.362,.023,facing);
    joints(f,a,b,.613,base,1.897,.741,.037);
    if(b-a>1.054){
      f.ledge(a-.021,b+.018,4.811,5.198,-.183,.148,sill);
      f.ledge(a+.009,b-.009,4.993,5.107,.142,.182,ashlar);
    }
  };
  for(const [a,b,kind,j] of cuts) {
    pier(cursor,a);
    const u=(a+b)/2;
    if(kind==='main')front(f,x);
    if(kind==='surrey')side(f,x);
    if(kind==='drive') {
      f.ledge(a,b,4.18,base,-.396,.021,facing);
      joints(f,a,b,4.197,base,1.483,.591,.043);
      for(const m of [a,b])f.ledge(m-.051,m+.052,.114,4.181,-.62,.047,stone);
    }
    if(kind==='link') {
      f.ledge(a,b,.128,4.422,-.423,.008,ashlar);
      joints(f,a,b,.561,4.364,1.647,.844,.027);
      f.panel(a,b,4.422,base,-.26,grey);
    }
    if(kind==='paired'||kind==='slit') {
      const narrow=kind==='slit',lo=narrow?1.436:1.093,hi=narrow?3.761:4.933;
      f.ledge(a,b,.138,lo,-.538,-.041,plinth);
      if(hi<base)f.ledge(a,b,hi,base,-.392,.017,facing);
      if(narrow) {
        f.panel(a,b,lo,hi,-.151,pane);
        f.ledge(a-.052,b+.056,lo-.082,lo+.009,-.258,.101,sill);
        for(const t of [a,b])f.ledge(t-.019,t+.033,lo,hi,-.25,-.035,zinc);
        f.panel(a-.017,b+.017,lo,hi,-2.815,dark);
        for(const t of [a,b])f.ledge(t-.031,t+.036,lo,hi,-2.831,-.241,stone);
      }else lightWell(f,u,b-a,lo,hi,true);
      if((i===1||i===2||i===4)&&j%2===0&&!narrow){
        f.ledge(u-.211,u+.212,4.899,5.188,.062,.328,ink);
        f.panel(u-.163,u+.165,4.94,5.136,.343,milk);
      }
    }
    cursor=b;
  }
  pier(cursor,w);
}
function terrace() {
  // Roof outline is not rectangular. The taller T139113 makes a T at
  // the rear and includes a small notch on the east. Mechanical screens
  // follow the 2025 plan, 2023 elevation grid and upper west photograph.
  const stem=[[1087.07,-233.69],[1121,-233.79],[1121.03,-239.61],[1117.68,-239.59],
    [1117.68,-244.74],[1104,-244.65],[1104.06,-238.93],[1087.03,-238.95]];
  plate(stem,30.671,membrane);
  faces(stem,(f,i)=>{
    const w=f.width,n=Math.max(1,Math.round(w/1.084));
    f.ledge(0,w,27.107,30.618,-.244,.019,sill);
    for(let j=0;j<=n;j++){
      const u=w*j/n;
      f.ledge(u-.036,u+.036,27.192,30.608,-.014,.104,grey);
    }
    if(i===0||i===4||i===6) {
      f.panel(.504,w-.495,27.926,30.145,.086,metal);
      for(let j=0;j<16;j++){
        const y=27.971+j*.132;
        quad(f.at(.526,y,.179),f.at(w-.524,y,.179),f.at(w-.524,y+.057,.093),f.at(.526,y+.057,.093),zinc);
      }
    }
    f.ledge(-.056,w+.05,30.561,30.789,-.228,.166,metal);
  });
  for(const x of [1088.136,1092.289,1096.468,1100.554,1104.673,1108.812,1112.942,1117.053]){
    B(x,-238.951,30.668,x+.024,-233.929,30.703,bed);
  }
  B(1097.204,-237.186,30.682,1111.805,-236.741,31.017,aluminium);
  B(1111.437,-241.772,30.681,1112.063,-236.941,31.021,aluminium);
  B(1126.263,-256.266,27.229,1133.902,-236.927,29.805,grey);
  B(1126.138,-256.383,29.796,1134.008,-236.858,29.923,membrane);
  B(1122.281,-265.386,27.242,1126.549,-260.558,29.121,sill);
  B(1122.179,-265.477,29.126,1126.666,-260.404,29.233,membrane);
  for(const [x,y] of [[1124.27,-262.27],[1124.344,-264.38],[1107.342,-242.122],[1114.616,-241.568]]){
    const h=x>1120?29.236:30.682;
    rod(v(x,y,h),v(x,y,h+.39),.534,zinc,10);
    rod(v(x,y,h+.387),v(x,y,h+.408),.47,ink,10);
    for(let j=-2;j<=2;j++)B(x+j*.153-.017,y-.376,h+.402,x+j*.153+.019,y+.378,h+.446,aluminium);
  }
  for(const [x,y,r] of [[1082.145,-241.806,2.437],[1083.697,-241.789,2.768],[1136.993,-235.468,3.232],[1140.06,-241.782,2.223]]) {
    B(x-.289,y-.285,27.223,x+.286,y+.287,27.677,stone);
    rod(v(x,y,27.653),v(x,y,27.651+r),.04,zinc,7);
    rod(v(x,y,27.446+r),v(x,y,27.967+r),.07,aluminium,8);
    rod(v(x,y,27.423+r),v(x+.511,y+.066,27.423+r),.028,metal,5);
  }
  // West cooling screens are visible directly from Queen's Park.
  for(const x of [1088.151,1091.431]) {
    B(x,-237.913,30.678,x+2.887,-234.287,32.026,grey);
    for(const y of [-237.887,-234.307]){
      B(x+.017,y-.018,30.803,x+2.864,y+.018,31.957,metal);
      for(let i=0;i<7;i++)B(x,y-.066,30.85+i*.161,x+2.879,y+.064,30.893+i*.161,aluminium);
    }
    for(let j=0;j<4;j++){
      const y=-237.84+j*1.125;
      B(x-.042,y,30.643,x+.036,y+.055,32.141,aluminium);
    }
    B(x-.053,-238.016,32.052,x+2.953,-234.189,32.14,aluminium);
  }
}
function drive(){
  B(1118.107,-268.344,4.179,1140.104,-261.816,5.302,ashlar);
  B(1118.099,-268.586,.144,1140.113,-268.298,4.189,facing);
  B(1118.109,-261.876,.152,1140.061,-261.524,4.193,facing);
  for(const y of [-268.285,-261.881]){
    B(1118.094,y-.036,.15,1140.119,y+.036,.684,plinth);
    for(let j=0;j<14;j++){
      const x=1118.59+j*1.551;
      B(x,y-.036,.694,x+.017,y+.043,4.199,seam);
    }
    for(const h of [1.462,2.183,2.951,3.683])B(1118.112,y-.032,h,1140.096,y+.031,h+.014,seam);
  }
  for(const x of [1120.217,1125.971,1131.61,1137.58]){
    B(x-.779,-265.319,4.132,x+.781,-264.869,4.197,zinc);
    B(x-.712,-265.236,4.117,x+.708,-264.94,4.151,milk);
    emitter(v(x,-265.108,3.895),6.263,17,0xffe8c4);
  }
  B(1117.211,-268.399,.079,1146.68,-261.685,.165,plinth);
  block(1118.124,-269.946,1140.031,-268.323);
  block(1118.14,-261.818,1140.063,-258.809);
}
export function frostNorth() {
  group('Frost Building North / Grosvenor entrance and Surrey corner');
  plate(plan,top,membrane);
  faces(plan,(f,i)=>{
    const n=[3,18,3,0,6,6,2,2,3,13][i],m=f.width/(n+1);
    const t=Array.from({length:n},(_,k)=>(k+1)*m);
    if(i===0||i===2)t.splice(0,3,3.337,f.width*.5,f.width-3.334);
    groundBand(f,i,t);
    upperFloors(f,i,t);
  });
  block(1079.406,-244.703,1142.103,-230.313);
  block(1125.271,-258.848,1139.917,-244.721);
  sidewalkRamp();
  drive();
  group('弗罗斯特北楼错层屋面与机房 · Frost North rooftop plant');
  terrace();
  frostBridge();
  frostNorthCourt();
}
