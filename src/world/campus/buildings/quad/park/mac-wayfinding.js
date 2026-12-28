// Public artwork and wayfinding plinth photographed beside 900 Bay.
// Only the front face is documented. The rear volume is extrapolated
// from the outside profile and the thickness of the folded forms.
import { block,scene } from '../../../../../engine/geometry/context.js';
import { M,B,v,Z,rod,quad,tri,place,metal,aluminium } from '../../park-east/common.js';
import { inscription } from '../../bloor/detail.js';
import { patchMesh } from '../../../core/shapes.js';
import { lobbyFace as f } from './mac-lobby.js';

const basalt=new M(0x343431,.0216), cut=new M(0x3d3d39,.0216), face=new M(0x484641,.0216);
export function sculpture(x,d,z){
  const point=(t,b,h)=>f.at(x-t,z+h,d+b);
  const body=(u,y,w,r,k,j,tilt,mat,cutaway=0)=>{
    const c=Math.cos(tilt),s=Math.sin(tilt);
    patchMesh(18,11,mat,(a,b)=>{
      const ang=-a*2*Math.PI, v=(b-.5)*3.061,cos=Math.cos(v);
      const i=Math.cos(ang)*cos*r, dz=j*Math.sin(v);
      return point(u+i*c-dz*s,y+Math.sin(ang)*cos*k+cutaway*i,w+i*s+dz*c);
    },true);
  };
  const base=point(0,0,.005);
  rod(base,base.add(Z.scale(.086)),.502,basalt,19,.461);
  body(.118,-.07,.469,.464,.301,.424,-.327,basalt);
  body(-.191,.181,.318,.196,.155,.379,-.67,cut);
  body(.075,.235,.503,.182,.173,.339,-.583,face);
  body(.35,.107,.318,.157,.132,.322,-.53,cut);
  body(.08,.237,.162,.243,.139,.094,.063,basalt);
  body(-.277,-.073,.39,.158,.191,.304,.29,basalt);
  body(.318,-.224,.524,.217,.154,.292,.341,cut);
  // Tapering upturned lip crossing in front of the round mass.
  patchMesh(18,9,cut,(a,b)=>{
    const t=-2*Math.PI*a;
    const r=.294*(1-.879*b)*(.55+.45*Math.min(1,b*3));
    return point(-.357+.491*b+.571*Math.sin(t)*r,.013+.074*b+Math.cos(t)*r,
      .572+.424*b+.619*Math.sin(t)*r+.043*Math.sin(b*Math.PI*2));
  },true);
  body(-.341,.023,.592,.106,.153,.078,-.49,basalt);
  body(.131,.089,.993,.027,.036,.041,.257,face);
  body(-.352,.233,.115,.104,.101,.037,.23,face);
}

const board=new M(0x242629,.35),mark=new M(0xeae9df,.27),ink=new M(0x394b61,.27),
  parcel=new M(0x4a6570,.38),dot=new M(0xb43e2d,.41),stone=new M(0xbab2a4,.0214);
function surface(){
  // Local horizontal x is left to right. The top edge stands higher
  // than the street edge, so the real directory is readable from above.
  const first=scene.v.length;
  B(-.736,-.058,-.335,.737,.003,.316,board);
  B(-.729,-.065,-.302,.729,-.054,.305,ink);
  const plate=(a,b,z,h,m,y=-.069)=>quad(v(a,y,z),v(b,y,z),v(b,y,h),v(a,y,h),m);
  const teal=new M(0x4b8e9c,.35), moss=new M(0x78897a,.35), rust=new M(0x9a6762,.35),
    sand=new M(0xc8a670,.35), ivory=new M(0xebe8db,.35), inkBlue=new M(0x273346,.36);
  for(const z of [-.286,.286])plate(-.711,.711,z,z+.005,mark);
  for(const x of [-.705,-.344,.695])plate(x,x+.006,-.285,.286,mark);
  // North is to the right on the physical plinth. Bay is closest to
  // the reader, Queen's Park Crescent on the far side. Building numbers
  // in the September photo match the row of captions on the left.
  plate(.386,.695,-.282,.286,inkBlue);
  for(const x of [-.253,-.041,.379,.636])plate(x,x+.025,-.282,x===-.253?.042:.283,mark,-.071);
  plate(-.343,.695,-.244,-.218,mark,-.072);
  plate(-.041,.695,.193,.218,mark,-.072);
  plate(-.337,-.23,-.025,-.009,mark,-.072);
  plate(-.25,-.029,.032,.048,mark,-.072);
  const path=(x,z,u,t,m=mark,y=-.071,r=.003)=>{
    const n=Math.hypot(u-x,t-z),a=(t-z)/n*r,b=(x-u)/n*r;
    quad(v(x+a,y,z+b),v(u+a,y,t+b),v(u-a,y,t-b),v(x-a,y,z-b),m);
  };
  path(-.029,.206,-.148,.283,mark,-.072,.012);
  plate(.112,.328,-.155,.018,parcel,-.072);
  for(const [x,z,u,t] of [[.132,.189,.067,.075],[.061,.047,.073,-.134],[.071,-.142,.314,-.142],
       [.328,-.145,.334,.034],[.233,.034,.327,.034],[.297,.043,.342,.207]])
    path(x,z,u,t,moss,-.074);
  // The through-court remains the same blue as the ground plane.
  plate(.152,.238,-.098,-.027,mark,-.073);
  plate(.155,.235,-.094,-.03,ink,-.074);
  // Three articulated wings on the Whitney building opposite.
  for(const [x,z,u,t] of [[.119,.084,.334,.156],[.119,.063,.161,.177],
    [.205,.063,.245,.177],[.291,.063,.334,.177]]){
    plate(x,u,z,t,mark,-.074);
    plate(x+.003,u-.003,z+.004,t-.004,inkBlue,-.075);
  }
  for(const [k,x,u,z,t,m] of [[1,.114,.174,-.202,-.123,rust],
    [2,.221,.351,-.176,-.122,sand],[3,.285,.337,-.091,.049,teal],
    [4,.004,.188,-.005,.044,moss],[5,.154,.198,.104,.151,inkBlue],
    [6,-.173,-.135,.207,.235,ink],[7,.188,.224,.243,.275,ink]]){
    plate(x,u,z,t,mark,-.076);
    plate(x+.003,u-.003,z+.004,t-.004,m,-.077);
    const a=(x+u)/2,b=(z+t)/2;
    plate(a-.015,a+.015,b-.014,b+.015,ivory,-.078);
    inscription(String(k),a-.004,-.081,b-.011,.009,.021,inkBlue);
  }
  for(const [label,x,z,w] of [['BAY',.139,-.24,.049],['QUEENS PARK',.07,.196,.143]])
    inscription(label,x,-.079,z,w,.019,inkBlue);
  inscription('N',.541,-.075,.242,.023,.023,mark);
  plate(.562,.578,.246,.256,mark);
  tri(v(.574,-.071,.232),v(.612,-.071,.252),v(.574,-.071,.267),mark);
  const pin=(x,z)=>{
    tri(v(x-.012,-.084,z+.004),v(x+.012,-.084,z+.004),v(x,-.084,z-.017),dot);
    plate(x-.011,x+.011,z+.001,z+.012,dot,-.084);
    plate(x-.004,x+.004,z+.001,z+.01,ivory,-.086);
  };
  pin(.192,-.191);
  const key=['LEGEND','MOWAT BLOCK','HEARST BLOCK','FERGUSON BLOCK','HEPBURN BLOCK',
    'WHITNEY BLOCK','LEGISLATIVE ASSEMBLY','OF ONTARIO','FROST BUILDINGS',
    'EXTERIOR PATH','MAIN PUBLIC ENTRANCE','YOU ARE HERE'];
  inscription('ONTARIO',-.46,-.072,.249,.085,.021,mark);
  key.forEach((s,i)=>{
    const z=.249-i*.0453-(i===11?.013:0);
    inscription(s,-.637,-.074,z,s.length*.0125,.023,mark);
    if(i===0||i===7)return;
    if(i<=8)inscription(String(i===8?7:i),-.673,-.074,z,.016,.022,mark);
    else if(i===11)pin(-.665,z+.012);
    else plate(-.677,-.651,z+.008,z+.014,i===9?moss:teal,-.076);
  });
  const tilt=a=>v(a.x,a.y*.431+a.z*.90234,a.z*.431-a.y*.90234);
  for(let i=first;i<scene.v.length;i++){
    const q=scene.v[i];
    q.p=tilt(q.p).add(Z.scale(1.072));
    q.n=tilt(q.n);
  }
}
export function directory(){
  const x=-.738,d=24.871,q=f.at(x,0,d);
  const left=x-.683,right=x+.683,near=d+.263,far=d-.271;
  const a=f.at(left,.952,near),b=f.at(right,.952,near);
  const c=f.at(right,1.211,far),e=f.at(left,1.211,far);
  quad(a,b,c,e,metal);
  quad(f.at(right,.157,near),f.at(left,.157,near),a,b,stone);
  quad(f.at(left,.157,far),f.at(right,.157,far),c,e,stone);
  for(const [u,q1,q2,t] of [[left,e,a,1],[right,b,c,-1]]){
    quad(f.at(u,.157,d-t*.261),f.at(u,.157,d+t*.261),q2,q1,stone);
  }
  f.ledge(x-.071,x-.063,.175,.942,d+.227,d+.267,aluminium);
  place(q,f.u.scale(-1),surface);
  block(q.x-.287,q.y-.704,q.x+.296,q.y+.704);
}
