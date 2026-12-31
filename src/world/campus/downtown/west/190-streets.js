// Survey-aligned entrance and return. Street elevations have asymmetric
// end bays. On the north elevation the shallow red arch is in buff brick,
// while the outer bays have continuous teal sliding lights.
import {B,v,M,X,Y,Z,div,panel,span,quad,tri,rod,rodZ,beam,frame,alloy,pi} from './craft.js';
import {aptSill,aptHead,aptFloor,aptDeck} from './190-plan.js';
import * as c from './190-kit.js';
const two=[.5,.5],trio=[.331,.334,.335],six=[.166,.169,.165,.165,.169,.166];
const bronze=new M(0x515f5b,.46);
const east=[
  [.632,5.986,six,.221],[6.832,8.465,two,0,true],[9.198,10.91,two,0,true],
  [12.089,17.591,six,.154],[19.191,21.078,two],[21.768,23.592,two],
  [24.271,26.062,two],[27.142,28.611,[1]],
];
const north=[
  [1.698,6.018,six,.181],[6.936,8.793,two,0,true],[9.419,11.231,two,0,true],
  [12.071,17.509,six,.183],[18.568,20.423,two,0,true],[21.155,22.954,two,0,true],
  [24.087,30.325,six,.22],
];
function gable(a,b,peakL,peakR,centre){
  // Four actual copings, separate front and back skins. The angled edge
  // changes elevation only; the building behind it remains flat-roofed.
  const chord=10.968,shoulder=11.992,peak=12.913;
  const p=[[a,shoulder],[peakL,peak],[peakR,peak],[b,shoulder]];
  const y=-.088;
  for(let j=1;j<4;j++){
    const [u,z]=p[j-1],[t,h]=p[j];
    const A=v(u,y,z),D=v(t,y,h);
    quad(v(u,y,chord),v(t,y,chord),D,A,c.yellow);
    quad(v(t,.266,chord),v(u,.266,chord),v(u,.266,z),v(t,.266,h),c.yellow);
    const n=Math.max(1,Math.round((Math.max(z,h)-chord)/.07));
    for(let i=0;i<n;i++){
      const lo=chord+.071*i,hi=lo+.067;
      const w=(k,r)=>Math.min(t,Math.max(u,u+(t-u)*k/r));
      const l0=z<h?w(hi-z,h-z):u,r0=z>h?w(z-hi,z-h):t;
      if((z===h&&hi>z)||r0-l0<.048)continue;
      c.brickCourse(l0,r0,lo,hi,undefined,y-.004);
    }
    beam(v(u,-.071,z+.026),v(t,-.071,h+.026),.197,.378,c.high,Z);
    quad(A,D,v(t,.275,h),v(u,.275,z),c.metal);
  }
  B(a-.007,y,chord,a+.019,.243,shoulder,c.yellow);
  B(b-.016,y,chord,b+.009,.243,shoulder,c.yellow);
  c.steppedArch(centre,chord+.098,.752,.209,-.143);
  c.soldiers(peakL+.016,peakR-.017,peak-.247,peak-.071,y-.019);
}
function roofMetal(l,r,id){
  const y=-.182,back=.436,z=11.064,hi=12.911;
  // Sloped patinated apron and a real shadowed reveal above the frames.
  const a=v(l,y,z),b=v(r,y,z),d=v(l,back,hi),e=v(r,back,hi);
  quad(a,b,e,d,c.verdigris);quad(d,e,v(r,back,z),v(l,back,z),c.low);
  quad(a,d,v(l,back,z),v(l,back,z),c.low);quad(b,v(r,back,z),e,e,c.low);
  B(l,y-.027,z-.048,r,back,z+.047,c.low);
  B(l,back-.161,hi-.045,r,back+.087,hi+.061,c.high);
  const k=Math.ceil((r-l)/.171);
  for(let i=0;i<=k;i++){
    const x=div(i,k,l+.019,r-.019);
    beam(v(x,y-.004,z+.007),v(x,back-.029,hi-.005),.027,.053,i%7===id?c.low:c.high,X);
  }
}
function windowBand(a,b,openings,k,side){
  const lower=k===0?.087:aptFloor[k],h=k===3?11.123:aptFloor[k+1];
  const z=aptSill[k],head=aptHead[k];
  let x=a;
  for(const [j,[l,r,units,post,band]]of openings.entries()){
    if(l-x>.02)c.pier(x,l,lower,h);
    c.pier(l,r,lower,z-.021);c.pier(l,r,head+.029,h);
    c.ribbon(l,r,k,units,side*16+j,band?.119:.097,post||0,0,!band);
    if(band){
      B(l-.197,-.056,z-.173,l+.016,.041,head+.181,c.trim);
      B(r-.014,-.056,z-.173,r+.182,.041,head+.181,c.trim);
      B(l+.014,-.057,z-.172,r-.014,.029,z-.041,c.trim);
      c.soldiers(l+.013,r-.015,head-.003,head+.178,-.043);
    }
    x=r;
  }
  if(b-x>.02)c.pier(x,b,lower,h);
  if(k>0) {
    panel(a+.019,b-.015,-.004,lower-.022,lower+.015,c.joint);
    B(a+.021,-.017,lower-.043,b-.021,.089,lower-.017,c.cut);
  }
}
function yellowPanels(data,lower){
  for(const [l,r,x]of data) {
    let i=lower,j=0;
    while(j<4){
      const lo=Math.max(i,aptFloor[j]);
      const hi=j===3?10.98:aptFloor[j+1];
      if(hi-lo>.042){
        const z=aptSill[j],h=aptHead[j];
        c.brickCourse(l,r,lo,z-.171,undefined,-.023);
        c.brickCourse(l,r,h+.18,hi,undefined,-.023);
        for(const [a,b]of x){
          c.brickCourse(a,b,z-.17,h+.184,undefined,-.023);
        }
      }
      j++;
    }
  }
}
function side190(){
  // Cut the footprint at both sides of the recessed entrance. Three
  // deeper piers are reserved for the actual covered approach.
  windowBand(12.135,29.045,east.slice(3).map((a,i)=>i?a:[12.513,...a.slice(1)]),0,0);
  for(let k=1;k<=3;k++)windowBand(0,29.045,east,k,0);
  yellowPanels([[6.216,11.658,[[6.216,6.636],[8.647,9.001],[11.092,11.658]]]],3.218);
  for(const [l,r]of [[0,6.216],[11.658,29.045]])roofMetal(l,r,2);
  gable(6.216,11.658,7.361,10.441,10.067);
  // Service conduits from the south parking return. The corner is
  // visible in the rightmost quarter of the John Street source image.
  B(.073,-.087,2.685,.154,.021,2.819,alloy);
  rod(v(.128,-.049,2.747),v(.128,-.041,3.217),.017,c.bright);
  rod(v(.116,-.044,3.216),v(6.124,-.044,3.216),.017,c.bright);
  rod(v(.121,-.043,2.727),v(.183,-.175,2.648),.024,c.bright,8);
  B(.091,-.251,2.593,.281,-.118,2.709,c.bright);
  rod(v(.253,-.249,2.643),v(.253,-.278,2.638),.044,c.black,10);
}
function north190(){
  for(let k=0;k<4;k++)windowBand(1.346,30.897,north,k,1);
  yellowPanels([
    [6.371,11.728,[[6.371,6.739],[8.974,9.224],[11.413,11.728]]],
    [17.954,23.491,[[17.954,18.371],[20.605,20.956],[23.136,23.491]]],
  ],.115);
  for(const [l,r]of [[1.346,6.371],[11.728,17.954],[23.491,30.897]])roofMetal(l,r,5);
  gable(6.371,11.728,7.423,10.62,10.316);
  gable(17.954,23.491,18.986,22.409,22.046);
  // Rainwater leader and sliding shoes next to the west end.
  rodZ(30.636,-.071,.242,11.146,.055,c.high,10);
  for(const h of [.621,1.983,4.243,6.271,8.287,10.494])
    B(30.571,-.123,h,30.701,.024,h+.047,c.low);
  B(30.538,-.16,.181,30.735,-.024,.311,c.low);
  B(30.531,-.141,11.041,30.739,.045,11.205,c.metal);
}
function corner(){
  span([29.045,0],[30.43,1.346],w=>{
    for(let k=0;k<4;k++){
      const z=k===0?.094:aptFloor[k],h=k===3?11.124:aptFloor[k+1];
      c.pier(0,.237,z,h);c.pier(w-.237,w,z,h);
      c.pier(.237,w-.237,z,aptSill[k]-.027);
      c.pier(.237,w-.237,aptHead[k]+.026,h);
      c.ribbon(.237,w-.237,k,two,32+k,.074);
    }
    roofMetal(0,w,0);
  });
}
function party(){
  // The plain brick return has actual recessed bed joints and three
  // visible metal vents. It does not fill the covered entry at grade.
  span([0,0],[0,-1],()=>{
    c.pier(-12.616,0,3.188,12.531,c.row,.001,.312);
    for(let j=0;j<3;j++){
      const z=[3.221,5.92,8.62][j],x=-6.617;
      panel(-12.614,-.001,-.005,z-.013,z+.018,c.joint);
      B(x-.123,-.044,z-.115,x+.112,.013,z+.112,c.trim);
      for(let i=0;i<7;i++){
        const a=z-.095+i*.026;
        B(x-.092,-.059,a,x+.092,-.026,a+.011,c.low);
      }
    }
    B(-12.68,-.031,12.476,-.037,.174,12.583,c.flashing);
  });
  span([30.429,30.897],[18.4,30.897],w=>{
    c.pier(0,w,.093,12.427,c.brick);
    for(let z of [3.22,5.916,8.617])panel(.01,w-.011,-.005,z-.019,z+.016,c.joint);
    B(.001,-.068,12.419,w+.007,.253,12.593,c.flashing);
    for(const x of [4.461,8.715]){
      B(x-.196,-.026,6.796,x+.173,.071,7.119,c.trim);
      for(let i=0;i<11;i++)panel(x-.169,x+.145,-.041,6.823+.025*i,6.843+.025*i,c.gun);
    }
  });
}
export function residentialFaces(){
  c.aptGroup('John Street metal lights and paired brick heads',side190);
  c.aptGroup('Stephanie twin gables and clipped corner',()=>{span([30.43,0],[30.43,1],north190);corner();});
  c.aptGroup('Cayley return and exposed party wall',party);
}
