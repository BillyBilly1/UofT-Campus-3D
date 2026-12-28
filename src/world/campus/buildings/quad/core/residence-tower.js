// Woodsworth Residence, 321 Bloor West. Two quite different glazed
// apartment walls turn the corners of this tower. The long ribbon wraps
// the north-west service stack. White glass fins on the suite wings
// alternate with tall, narrow opening lights. See gh3, corner / east /
// curtain wall details, and 17 May 11:38 at 799–838 seconds.
import { M, B, v, quad, rod, group, segment, plate, faces } from '../../park-east/common.js';
import { vision, spandrel } from '../../../../../engine/materials/solar-control.js';
import { iron, zinc, lead } from './joinery.js';
import { fit } from './fittings.js';
import { boxSection } from './sport.js';

const frame=new M(0x5c6268,.47), edge=new M(0x9fa9ae,.42),
  satin=new M(0xcdd7d9,.45), batten=new M(0x838888,.36),
  shade=new M(0x42484d,.22), shadeLight=new M(0xf0d59c,1.87),
  paleLight=new M(0xd8e5c4,1.73),
  white=new M(0xdbded3,.29), pearl=new M(0xbfcaca,.39),
  steel=new M(0xb6c3c9,.56), vinyl=new M(0xecdfc9,.18),
  streak=new M(0x959d9f,.27), duck=new M(0x9fa7a6,.19),
  clear=new M(0xaac5ce,vision), outer=new M(0xc2d8df,spandrel),
  outerGrey=new M(0x98b2bb,spandrel), wood=new M(0x9c7555,.0218),
  cover=new M(0x914043,.21), light=new M(0xffedc8,1.37),
  office=new M(0xe2eedf,1.35), membrane=new M(0xa0998f,.0213);
const shell=[
  [478.93,609.35],[486.42,609.24],[486.42,608.24],[501.69,608.23],
  [501.77,596.15],[500.04,596.15],[500.04,586.48],[491.64,586.48],
  [491.64,584.64],[480.01,584.74],[480.02,593.83],[479.1,593.83],
];
const base=13.426, rise=2.872, upper=base+12*rise;
const yaw=f=>Math.atan2(-f.u.y,-f.u.x);

// Repeated bed, veneered writing table and anglepoise assembly. Handed
// by the window wall. The actual wall, vision panels and blinds remain
// in the permanent shell so a change of model leaves no open rooms.
export function study(fine){
  B(-1.115,.492,.693,-.454,1.811,.755,wood);
  B(-1.105,.529,.016,-.478,.908,.692,white);
  B(.137,.442,.112,1.048,2.42,.374,wood);
  B(.117,.421,.357,1.061,2.446,.582,white);
  if(!fine)return;
  B(.121,1.372,.579,1.058,2.377,.627,cover);
  B(.342,.571,.573,.863,.966,.684,vinyl);
  for(const z of [.216,.441,.631]){
    B(-1.108,.501,z-.037,-.502,.53,z+.026,pearl);
    B(-.873,.475,z-.013,-.752,.508,z+.013,frame);
  }
  B(-1.072,1.724,.019,-.505,1.794,.708,lead);
  B(-1.04,.72,.753,-1.005,1.712,1.203,cover);
  for(const x of [-.961,-.847,-.746]){
    B(x,.687,.758,x+.081,.883,1.086,x<-.91?wood:edge);
  }
  rod(v(-.942,1.59,.764),v(-.641,1.601,1.381),.019,steel,6);
  rod(v(-.642,1.6,1.381),v(-.479,1.285,1.275),.017,steel,6);
  rod(v(-.48,1.293,1.312),v(-.436,1.242,1.191),.053,iron,7,.095);
  B(-.394,1.006,.425,.005,1.493,.499,cover);
  B(-.017,1.027,.494,.023,1.473,.928,cover);
  for(const x of [-.373,-.026])for(const y of [1.026,1.46])B(x-.012,y-.014,.012,x+.013,y+.014,.429,frame);
}
export function studentRoom(f,a,b,z,h,on,blind,d=-.112,occupied=true) {
  const mid=(a+b)*.5, deep=d-3.283;
  // A single open corner room looks down both streets. A closing
  // partition on the end mullion would cut through the return pane.
  const left=Math.max(a,.183),right=Math.min(b,f.width-.183);
  f.panel(left,right,z,h,deep,on?(on===2?paleLight:shadeLight):shade);
  f.ledge(left,right,z-.06,z+.027,deep,d-.023,wood);
  f.ledge(left,right,h-.076,h-.015,deep,d,on?(on===2?paleLight:shadeLight):white);
  if(a>.288)f.ledge(a-.016,a+.052,z,h,deep,d-.068,on?(on===2?paleLight:shadeLight):duck);
  if(occupied&&b-a>1.964)fit(study,f.at(mid,z+.024,d),yaw(f),Math.min(1,(b-a)/2.293),1,45);
  if(on)f.ledge(mid-.422,mid+.429,h-.136,h-.081,deep+.728,deep+1.239,on===2?office:light);
  if(blind>.04){
    const low=h-.119-(h-z-.367)*blind;
    f.panel(a+.027,b-.032,low,h-.085,d-.126,on?(on===2?paleLight:shadeLight):blind>.84?pearl:vinyl);
    f.ledge(a+.019,b-.023,low-.023,low+.016,d-.157,d-.111,edge);
  }
}
// The top rail is the hinge. Both stays terminate on the moving
// bottom rail. e is the projection beyond the plane of the gasket.
export function awning(f,a,b,z,h,d,e,material=clear){
  const P=f.at(b,z,d+e), Q=f.at(a,z,d+e), R=f.at(a,h,d), S=f.at(b,h,d);
  quad(P,Q,R,S,material);
  for(const [p,q] of [[P,Q],[Q,R],[R,S],[S,P]])boxSection(p,q,.035,.043,frame);
  if(e>.057){
    f.ledge(a,b,z-.022,z+.025,d-.11,d+.005,iron);
    for(const x of [a+.046,b-.045])rod(f.at(x,z+.035,d),f.at(x,z+.202,d+e*.78),.012,steel,5);
  }
}
// Individual vents recorded in the architect's west photo, from the
// lowest regular floor upward. Indices increase towards Bloor.
const westOpen=[[7],[1,5],[4,8,9],[1,5],[3,6,7],[6],[3,6],[1,5,7],[4,6],[3,5,7],[3,5,7],[]];
const westBlinds=[
 '00321000012','01003312210','21111000312','00200120301','31121200100','01102011201',
 '21000110320','11001210310','10210000021','13101011120','01200021102','10121010011',
];
const northOpen=[[1],[2,3],[1],[],[3],[2],[1,4],[3],[1,3],[],[2,4],[3]];
const lowerLights=[0b00101,0b00001,0b01100,0b10010,0b00000,0b11000,
  0b00011,0b00000,0b10101,0b00010,0b01100,0b00101];
function horizontal(f,n,vents,west=false){
  const step=f.width/n;
  const rooms=n===11?[0,2,4,6,8,11]:n===5?[0,2,5]:[0,2,4,6];
  f.ledge(-.021,f.width+.019,12.706,base,-.254,-.038,frame);
  f.panel(0,f.width,12.854,base,.004,outerGrey);
  for(let i=0;i<=n;i++){
    const x=i*step;
    f.ledge(x-.013,x+.013,12.92,upper,-.118,.021,frame);
  }
  for(let j=0;j<12;j++){
    const z=base+j*rise,h=z+rise;
    // Glass at the slab is backed with a light insulated cassette.
    f.panel(0,f.width,z,z+.791,-.069,satin);
    f.panel(0,f.width,z,z+.791,.001,outer);
    f.ledge(0,f.width,z+.756,z+.817,-.113,.029,steel);
    f.ledge(0,f.width,z-.056,z+.028,-.122,.032,edge);
    f.ledge(0,f.width,z+1.426,z+1.463,-.127,.006,batten);
    for(let k=1;k<rooms.length;k++){
      const on=(lowerLights[west?j:11-j]>>(k-1))&1;
      const a=rooms[k-1]*step,b=rooms[k]*step;
      const room=west||k!==1;
      studentRoom(f,a,b,z,h,on?(k===2?2:1):0,0,-.051,room);
    }
    for(let i=0;i<n;i++){
      const a=i*step,b=a+step;
      const roll=[.064,.232,.491,.859][Number(westBlinds[j][west?i:10-i])];
      const room=rooms.findIndex(end=>end>i)-1;
      const lit=lowerLights[west?j:11-j]&(1<<room);
      f.panel(a+.028,b-.029,h-.198-2.022*roll,h-.069,-.229,lit?(room===1?paleLight:shadeLight):vinyl);
      f.ledge(a+.032,b-.033,h-.212-2.022*roll,h-.183-2.022*roll,-.244,-.21,batten);
      if(vents[j].includes(i)){
        awning(f,a+.027,b-.027,z+.823,z+1.426,-.023,.158);
        f.panel(a,b,z+1.432,h,-.022,clear);
      }else f.panel(a,b,z+.804,h,-.018,clear);
    }
  }
}
// East-facing gallery and the Bloor / St George returns. Panel
// rhythm comes from the fin count on the elevation, independent of
// the suite layouts behind. The white spandrels turn the corners.
const eastVents=[0b00110,0b00010,0b00000,0b00100,0b11001,0b00010,
  0b00100,0b00001,0b10010,0b00101,0b01100,0b01001];
const screenDrops=[
  [.417,.786,.193,.866,.112,.078],[.947,.104,.124,.609,.941,.351],
  [.173,.022,.768,.368,.209,.832],[.624,.917,.291,.087,.163,.741],
  [.058,.384,.129,.923,.796,.074],[.301,.164,.298,.844,.106,.141],
];
function flanks(f,n,open,exposure){
  const step=f.width/n;
  f.ledge(0,f.width,12.762,base,-.273,-.048,frame);
  f.panel(0,f.width,12.84,base,.002,outerGrey);
  for(let i=0;i<=n;i++)f.ledge(step*i-.019,step*i+.019,12.876,upper,-.111,.054,frame);
  for(let j=0;j<12;j++){
    const z=base+j*rise,h=z+rise,low=z+.254;
    f.ledge(0,f.width,z-.019,low,-.245,-.011,edge);
    f.panel(0,f.width,z+.048,low,.004,outerGrey);
    f.ledge(0,f.width,low-.036,low+.032,-.074,.059,lead);
    const fitOut=screenDrops[exposure%2?Math.floor(j/2):Math.floor((11-j)/2)];
    for(let i=0;i<n;i++){
      const a=i*step,b=a+step,meet=a+step*.472,vent=a+step*.739,
        lit=lowerLights[exposure===2?11-j:j]&(1<<i);
      const hasDesk=(exposure!==1&&exposure!==4)||(i!==0&&i!==n-1);
      studentRoom(f,a,b,z,h,lit?(i===0?2:1):0,fitOut[i],-.084,hasDesk);
      // Two leaves of laminated frit with an external cap. The solid
      // back cassette is recessed, visible around each side of the glass.
      f.ledge(a+.026,meet,low,h-.039,-.108,-.023,white);
      f.panel(a+.018,meet+.009,low+.013,h,.019,outer);
      f.ledge(meet-.018,meet+.022,low,h,-.115,.071,frame);
      f.ledge(vent-.016,vent+.016,low,h,-.094,.039,frame);
      f.panel(vent+.006,b-.009,low,h,-.037,clear);
      if(open[j]&(1<<i)){
        const bottom=low+.431;
        f.panel(meet+.01,vent-.017,low,bottom,-.032,clear);
        awning(f,meet+.027,vent-.024,bottom,h-.143,-.032,.267);
        f.panel(meet+.01,vent-.011,h-.132,h,-.033,clear);
      }else f.panel(meet+.019,vent-.014,low,h,-.033,clear);
    }
  }
}
function returnEdge(f){
  // Recess between the two faces of the L on the apartment floor.
  const w=f.width;
  f.ledge(-.033,w+.035,12.753,upper,-.174,-.069,shade);
  for(const u of [0,w*.52,w])f.ledge(u-.035,u+.036,12.863,upper,-.125,.039,lead);
  for(let j=0;j<12;j++){
    const z=base+j*rise;
    f.panel(0,w,z,z+rise,-.021,outer);
    f.ledge(0,w,z,z+.263,-.085,.021,frame);
  }
}
function crown(f,i,n){
  const w=f.width,high=i===0||i===11,top=high?54.203:52.365;
  const cap=high?51.826:upper+1.072;
  f.ledge(-.018,w+.012,upper-.083,upper+.132,-.152,.041,edge);
  f.panel(0,w,upper+.098,top,-.252,high?pearl:batten);
  f.panel(0,w,upper+.111,cap,-.006,outer);
  f.panel(0,w,cap,top,-.008,outerGrey);
  for(const z of [cap-.157,cap+.114,top-.192,top]){
    f.ledge(-.023,w+.017,z-.048,z+.034,-.175,.044,steel);
  }
  if(high)f.ledge(0,w,upper+1.852,upper+1.909,-.12,.017,edge);
  for(let j=0;j<=n;j++){
    const u=w*j/n;
    f.ledge(u-.017,u+.017,upper,top,-.235,.051,frame);
  }
}
function fanGuard(fine){
  // Top plane of a two by three condenser rack. Preserve the six
  // circular apertures in the low mesh seen from above.
  B(-.225,-.23,-.226,.226,.231,.042,lead);
  rod(v(0,0,.037),v(0,0,.096),.445,iron,fine?20:9);
  rod(v(0,0,.087),v(0,0,.107),.321,shade,fine?18:8);
  if(!fine)return;
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3,p=v(.068*Math.cos(a),.068*Math.sin(a),.116);
    const q=v(.371*Math.cos(a+.475),.371*Math.sin(a+.475),.109);
    boxSection(p,q,.025,.118,zinc);
  }
  for(let j=-3;j<=3;j++){
    const y=j*.092,r=Math.sqrt(.39**2-y*y);
    rod(v(-r,y,.154),v(r,y,.154),.009,pearl,5);
  }
  rod(v(0,0,.092),v(0,0,.184),.102,frame,8);
}
export function condensers(x,y,z,cols,rows,s=1){
  const dx=1.212*s,dy=1.244*s,w=dx*cols,h=dy*rows;
  for(const side of [.138,w-.231]){
    B(x+side,y-.142,z,x+side+.101,y+h+.16,z+.444,lead);
    B(x+side-.051,y-.173,z+.33,x+side+.157,y+h+.18,z+.408,zinc);
  }
  B(x,y,z+.412,x+w,y+h,z+1.569,batten);
  B(x-.039,y-.034,z+1.557,x+w+.042,y+h+.05,z+1.671,white);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
    fit(fanGuard,v(x+(i+.5)*dx,y+(j+.5)*dy,z+1.669),0,s,s,63);
  for(const t of [x-.012,x+w+.012]){
    B(t-.026,y+.064,z+.492,t+.02,y+h-.06,z+1.488,iron);
    for(let k=0;k<11;k++)B(t-.035,y+.057,z+.506+k*.09,t+.036,y+h-.049,z+.545+k*.09,steel);
    for(let k=1;k<rows;k++)B(t-.037,y+k*dy-.028,z+.486,t+.037,y+k*dy+.027,z+1.546,edge);
  }
  for(const t of [y-.024,y+h+.027])for(const u of [.121,w-.144])
    B(x+u-.052,t-.042,z+.412,x+u+.041,t+.051,z+1.561,steel);
}
function roof(){
  // Main roof and the inverted L-shaped maintenance path around its
  // middle cover, traced from the 2025 vertical photograph.
  plate(shell,52.108,membrane);
  for(let i=0;i<11;i++){
    const x=480.72+1.843*i,y0=i<6?585.098:586.72;
    B(x,y0,52.101,x+.021,i<3?593.729:607.892,52.127,streak);
  }
  for(const [x,y,b,t] of [[486.836,593.259,495.861,601.574],[495.853,593.34,496.551,607.395],
      [486.827,607.391,501.187,608.058],[486.713,585.009,491.129,585.843],[490.523,585.696,491.17,593.497]]){
    B(x,y,52.099,b,t,52.193,duck);
    for(let u=x+.637;u<b-.015;u+=.658)B(u,y,52.19,u+.012,t,52.197,frame);
  }
  B(486.749,593.787,52.173,495.255,601.74,52.798,white);
  B(486.682,593.718,52.747,495.348,601.801,52.899,zinc);
  B(486.941,593.923,52.872,495.127,601.677,52.941,membrane);
  // North-west screened upper deck. Access from the stair bulkhead
  // to the four six-fan banks, with a clear aisle between the pairs.
  B(479.071,593.863,52.034,486.339,609.121,52.254,shade);
  B(479.189,593.971,52.243,486.245,609.054,52.352,membrane);
  for(const f of [segment([486.403,609.196],[486.402,593.89]),segment([486.402,593.89],[479.061,593.897])]){
    const w=f.width,n=Math.round(w/1.31);
    f.panel(0,w,52.299,54.162,-.026,outerGrey);
    for(let i=0;i<=n;i++)f.ledge(w*i/n-.033,w*i/n+.031,52.311,54.203,-.084,.037,frame);
    f.ledge(-.013,w+.021,54.148,54.235,-.226,.067,steel);
  }
  for(const x of [479.539,483.302])for(const y of [595.396,603.348])condensers(x,y,52.338,2,3,1.103);
  for(const x of [482.436,482.785]){
    rod(v(x,595.228,52.628),v(x,607.612,52.628),.071,zinc,9);
    for(const y of [596.782,600.064,603.79,606.21])B(x-.079,y,52.316,x+.084,y+.077,52.619,edge);
  }
  for(const [x,y] of [[491.017,605.971],[493.232,605.838],[495.191,606.208],[496.446,597.671],[500.282,588.913]]){
    B(x-.326,y-.316,52.091,x+.321,y+.336,52.314,streak);
    rod(v(x,y,52.239),v(x,y,52.865),.132,steel,9);
    rod(v(x,y,52.851),v(x,y,52.939),.213,frame,9);
  }
  for(const x of [486.995,487.582])rod(v(x,595.051,52.955),v(x,599.123,52.955),.054,edge,7);
  B(487.017,595.291,52.924,487.535,597.453,53.106,iron);
}
export function residenceTower(){
  group('伍兹沃思宿舍转角玻璃塔楼 · Woodsworth Residence corner tower and opening sashes');
  plate(shell,12.911,shade,true);
  for(let k=0;k<=12;k++){
    plate(shell,base+k*rise-.052,shade);
    plate(shell,base+k*rise-.067,shade,true);
  }
  faces(shell,(f,i)=>{
    if(i===11)horizontal(f,11,westOpen,true);
    else if(i===0)horizontal(f,5,northOpen);
    else if(i===6)horizontal(f,6,northOpen);
    else if(i===2)flanks(f,6,eastVents,1);
    else if(i===3)flanks(f,5,eastVents,2);
    else if(i===5)flanks(f,4,eastVents,3);
    else if(i===8)flanks(f,5,eastVents,4);
    else if(i===9)flanks(f,4,eastVents,5);
    else returnEdge(f);
    crown(f,i,[5,1,10,8,1,6,6,1,7,6,1,11][i]);
  });
  group('伍兹沃思北机房及屋面 · Woodsworth Residence cooling court and tower roof');
  roof();
}
