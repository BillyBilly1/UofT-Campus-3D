// 10 Trinity Square, Old Rectory. The shallow projecting left gable and
// middle stone entrance follow two separate wall planes in the survey.
import {
  M,group,span,B,v,tri,quad,rod,tube,slab,type,steel,nickel,bronze,white,
  concrete,aluminium,led,brass,
} from './construction.js';
import {
  shadow,wood,putty,cream,lead,washed,char,soot,faded,brick,dressed,
  label,darken,sky,glass,drip,overcast,slate,ink,wall,hole,jambs,
  hood,archBrick,sash,downpipe,panel,bed,end,sill,louvres,
} from './house-craft.js';
import { archPoint,archOrder,rubble } from './holy-work.js';
import {
  rectory,W0,W1,W2,T0,T1,T2,galleryTop,archCentre,stoopLeft,stoopRight,stoopSteps,
} from './heritage-plan.js';
import { rectoryRoof,leftRidge,top,edge,crossTop,across } from './rectory-roof.js';
const dull=new M(0x5f5143,.0231),mark=new M(0x464a4b,.447),
  trim=new M(0x706652,.0212),soft=new M(0x988d77,.0212),
  ash=new M(0x8b745e,.0227),joint=new M(0x453e36,.0214),
  black=new M(0x232828,.338),oak=new M(0x75533d,.0218),
  original=new M(0x413b30,.0218),finish=new M(0x4e493c,.0218),
  board=new M(0xb88e5d,.0218),birch=new M(0xce9d6b,.0218),
  spring=new M(0xb89669,.0218),bracket=new M(0x5f6156,.414),
  gold=new M(0x9f966a,.415),sign=new M(0x73684f,.412),
  limestone=new M(0x918776,.0227),stain=new M(0x465045,-7.47),
  pine=new M(0x323f24,-.76),olive=new M(0x4b5732,-.76);
const face=[[-.15,1.052,limestone],[1.052,1.269,soft],[1.269,edge,dull]];
const wing=[[-.15,1.039,ash],[1.039,1.264,trim],[1.264,edge,char]];
const raked=[[-.15,1.068,limestone],[1.068,1.258,darken],[1.258,edge,soot]];
const cornice=(n,m=lead)=>{
  B(0,-.064,edge-.219,n,.031,edge-.067,trim);
  B(0,-.126,edge-.091,n,.062,edge+.044,m);
  for(let i=0;i<n-.174;i+=.436)B(i+.032,-.097,edge-.142,i+.083,.028,edge-.053,mark);
};
// Recessed stone frame and a slightly cambered brick header above it.
function lit(rect,i=0,side=false) {
  const [l,z,r,h]=rect;
  sash(rect,{cols:side?3:2,rows:side?2:1,transom:.502,frame:i%2?wood:cream,
    depth:i<2?1.676:1.37,glassTint:side?glass:stain,blind:[0,.119,.496,.231,0,.18,.427][i%7],shadowLevel:i+2});
  sill(rect,.157,false,soft);
  for(const [u,k]of [[l,-1],[r,1]]) {
    B(u,-.019,z-.026,u+.039*k,.231,h+.027,trim);
    B(u+.013*k,.028,z,u+.023*k,.082,h,original);
  }
  B(l-.108,-.067,h-.013,r+.101,.147,h+.189,dressed);
  B(l-.081,-.079,h-.023,r+.076,.039,h+.018,trim);
  archBrick([l-.092,0,r+.085,h+.193],.258,.016,[char,brick,dull,soot],.097,.064);
  const dx=i%2?.176:-.187;
  B((l+r)/2+dx-.154,.31,z+.103,(l+r)/2+dx+.128,.886,z+.15,darken);
  for(let j=0;j<3;j++){
    const x=(l+r)/2+dx-.095+j*.066;
    B(x,.422,z+.149,x+.052,.536,z+.317-j*.033,j===2?oak:finish);
  }
}
function basement(rect,n=2) {
  const [l,z,r,h]=rect;
  jambs(rect,.777,limestone,black);
  B(l-.093,-.089,h,r+.086,.071,h+.193,soft);
  for(const j of [l,r])B(j-.026,-.061,z,j+.026,.075,h,trim);
  panel(l+.023,r-.024,.156,z,h,sky);
  for(let j=1;j<n;j++) {
    const x=l+(r-l)*j/n;
    B(x-.021,.042,z,x+.021,.135,h,lead);
  }
  for(let j=0;j<(n===2?4:7);j++){
    const x=l+.076+(r-l-.151)*j/(n===2?3:6);
    rod(v(x,-.041,z-.024),v(x,-.041,h+.019),.013,mark,5);
  }
}
function garden(a,b,grade) {
  B(a,-.518,grade-.123,b,-.401,grade+.241,limestone);
  B(a-.023,-.537,grade+.233,b+.026,-.376,grade+.283,soft);
  B(a,-.468,grade-.011,b,.026,grade+.182,joint);
  for(const u of [a,b-.102])B(u,-.479,grade-.094,u+.099,-.016,grade+.265,limestone);
  for(let j=1;j<Math.round((b-a)/.094);j++){
    if((j*7)%11===0||j>(b-a)/.094*.37&&j<(b-a)/.094*.599)continue;
    const x=a+j*.094,h=grade+.322+(j*227%29)*.006;
    const c=v(x,-.192-(j*3%7)*.026,grade+.165);
    const q=v(x+(j*41%15-7)*.008,c.y-.046,h);
    tube(c,q,.006,olive,4);
    for(let k=1;k<9;k++){
      const p=c.add(q.sub(c).scale(.232+k*.092)),m=(j+k)%3?pine:olive;
      const d=v((.071+(j*27+k*13)%11*.009)*(k%2?1:-1),-.026*((j*3+k)%8-2),.023+.011*(k%4)),t=v(.009,.046,.027);
      quad(p,p.add(d.scale(.41)).sub(t),p.add(d),p.add(d.scale(.55)).add(t),m);
      quad(p,p.add(d.scale(.55)).add(t),p.add(d),p.add(d.scale(.41)).sub(t),m);
    }
  }
}
// Four fixing studs on the weathered bronze plaque. The current small
// enamel number above it is visible in the southern approach photo.
function plaque(x) {
  const z=3.59;
  B(x-.243,-.041,z-.148,x+.24,.004,z+.158,sign);
  for(const u of [-.212,.211])for(const h of [-.112,.125])
    rod(v(x+u,-.041,z+h),v(x+u,-.056,z+h),.011,bronze,6);
  type('THE OLD RECTORY',x,-.048,z+.086,.381,.034,cream,2,0);
  type('10',x-.115,-.048,z-.036,.135,.109,cream,2,0);
  type('TRINITY',x+.068,-.048,z-.012,.203,.044,cream,2,0);
  type('SQUARE',x+.068,-.048,z-.071,.201,.043,cream,2,0);
  B(x-.249,-.048,z+.261,x+.238,.004,z+.482,cream);
  type('10',x,-.069,z+.369,.303,.181,ink,2,.023);
}
function transom(x,z,r,h) {
  const t=z+.407;
  const k=h-t;
  panel(x-r,x+r,.073,z,t,stain);
  for(let j=0;j<18;j++){
    const p=i=>{const [u,t1]=archPoint(r,k,i/18);return v(x+u,.073,t+t1)};
    tri(p(j),v(x,.073,t),p(j+1),stain);
  }
  archOrder(x,t,r,k,.009,.041,.049,.031,finish,18);
  for(const u of [x-r,x+r])B(u-.022,-.014,z,u+.023,.079,t+.017,wood);
  B(x-r,.018,z-.016,x+r,.086,z+.027,finish);
}
function cartouche(x,y,h,direction) {
  const curve=f=>v(x+direction*.309*(.422+.436*Math.sin(f*4.419)),y-.026,h-.268*(.437+.379*Math.cos(f*4.419)));
  for(let j=0;j<12;j++)tube(curve(j/12),curve((j+1)/12),.021,dressed,6);
  for(let j=0;j<5;j++){
    const a=curve(.076+j*.174);
    const b=a.add(v(direction*.058,-.023,-.043)),c=a.add(v(direction*.066,0,.038)),q=a.add(v(direction*.027,-.067,.011));
    tri(a,b,q,soft);tri(b,c,q,dressed);tri(c,a,q,label);
  }
}
function door(x,p) {
  const [l,z,r,h]=p;
  jambs(p,.449,trim,ink);
  for(const [u,s]of [[l,-1],[r,1]]){
    B(u,-.083,z,u+.182*s,.184,h+.024,soft);
    B(u,-.101,z,u+.062*s,.149,h-.064,dressed);
    B(u,-.028,z,u-.068*s,.144,h-.115,finish);
    B(u+.041*s,-.116,z-.062,u+.224*s,.089,z+.194,limestone);
  }
  // In the available photograph the opening is boarded. Preserve the
  // old frame and lancets. No fictitious public passage behind the board.
  const mid=z+2.064,midTop=mid+.074;
  const w=r-l-.129;
  B(l+.057,.075,z,r-.051,.172,mid+.022,oak);
  for(let j=0;j<4;j++){
    const a=l+.063+j*w/4,b=a+w/4;
    B(a+.002,.019,z+.006,b-.003,.095,mid-.017,[birch,board,spring,board][j]);
    for(const U of [a+.035,b-.031])for(const H of [z+.084,z+.489,z+1.618,mid-.098])
      rod(v(U,.022,H),v(U,.009,H),.009,steel,5);
  }
  B(l,-.012,mid-.038,r,.116,midTop,finish);
  panel(l,r,.183,midTop,h,shadow);
  transom(x-w*.25,midTop,w*.234,h-.157);
  transom(x+w*.25,midTop,w*.234,h-.157);
  B(x-.036,-.037,midTop,x+.033,.117,h-.087,finish);
  for(const s of [-1,1]){
    const a=x+s*(r-x);
    const A=v(a,-.042,h-.513),C=v(a,-.042,h),D=v(x,-.042,h-.071);
    if(s>0)tri(A,C,D,trim);else tri(A,D,C,trim);
    tube(A,D,.053,dressed,8);
    tube(A.add(v(0,-.024,-.067)),D.add(v(.036*s,-.024,-.067)),.028,soft,6);
    cartouche(a,-.057,h-.039,-s);
  }
  B(l-.182,-.097,h-.054,r+.183,.131,h+.221,soft);
  B(l-.151,-.126,h-.069,r+.151,.053,h+.009,dressed);
  archBrick([l-.124,0,r+.121,h+.231],.211,.018,[char,dull,brick],.184,.153);
  B(x-.213,-.183,h+.309,x+.227,.053,h+.417,lead);
  B(x-.177,-.176,h+.293,x+.162,-.068,h+.316,led);
}
function limestoneSteps(){
  for(const [i,[l,b,r,t,h]]of stoopSteps.entries()){
    const k=i===0?galleryTop-.048:stoopSteps[i-1][4]-.008;
    B(l,b,k,r,t,h,overcast);
    B(l-.008,b-.031,h-.059,r+.01,b+.057,h+.009,dressed);
    for(let j=0;j<3;j++){
      const u=l+(r-l)*j/3;
      bed(u+.005,u+(r-l)/3-.011,b+.063,i===2?.31:stoopSteps[i+1][1],h+.004,j%2?soft:dressed);
    }
  }
  for(const u of [archCentre-1.016,archCentre+1.009]){
    tube(v(u,-.882,.719),v(u,-.882,1.549),.024,aluminium,7);
    tube(v(u,-.891,1.549),v(u,-.284,1.928),.025,aluminium,7);
    tube(v(u,-.295,1.928),v(u,T0+.018,1.928),.025,aluminium,7);
    rod(v(u,-.882,.706),v(u,-.882,.743),.068,steel,8);
  }
}
function front() {
  group('10 Trinity Square • Old Rectory / south limestone lintels and Gothic entrance');
  const lower=hole(2.583,2.207,1.186,4.138),upper=hole(2.549,5.649,1.085,7.471);
  const base=hole(2.596,.521,1.108,1.167);
  wall(W0,face,[lower,upper,base]);
  lit(lower);lit(upper,1);basement(base);
  garden(.727,4.466,galleryTop);
  B(.157,-.023,4.456,.581,.017,4.584,trim);
  B(W0-.018,0,.321,W0+.036,T0,edge,char);
  const apex=v(leftRidge,0,top);
  tri(v(0,0,edge),v(W0,0,edge),apex,dull);
  for(const [i,s]of [[0,-1],[W0,1]]) {
    const e=v(i,-.024,edge);
    tube(e,apex,.084,lead,6);
    tube(e.add(v(0,-.083,-.112)),apex.add(v(0,-.073,-.162)),.073,trim,6);
  }
  for(const [x,z]of [[1.669,4.412],[4.584,4.487]]) {
    rod(v(x,-.021,z),v(x,-.119,z),.053,lead,8);
    rod(v(x,-.112,z),v(x,-.141,z),.045,white,8);
  }
  const U=archCentre-W0;
  span([W0,T0],[W2,T0],n=>{
    const entrance=hole(U,1.026,1.415,4.151);
    const topLight=hole(U+.028,5.603,1.141,7.249),other=hole(5.153,2.217,1.193,4.131),
      higher=hole(5.184,5.661,1.086,7.432),small=hole(5.162,.551,1.117,1.099);
    wall(n,wing,[entrance,topLight,other,higher,small]);
    door(U,entrance);
    lit(topLight,2);lit(other,3);lit(higher,4);basement(small,3);
    garden(3.188,n-.515,galleryTop);
    cornice(n);
    downpipe(n-.123,-.098,.591,edge,.052);
  });
  plaque(W0-.609);
  limestoneSteps();
}
function west() {
  group('10 Trinity Square • west trees and ashlar footing');
  span([0,T2],[0,0],w=>{
    const sets=[[2.426,2.175,1.184,4.117],[5.992,2.416,1.061,4.048],
      [9.491,2.199,1.22,4.104],[2.428,5.671,1.176,7.488],[5.964,5.113,.947,6.81],[9.51,5.655,1.113,7.459]];
    const openings=sets.map(p=>hole(...p));
    const low=[hole(2.433,.214,1.061,.999),hole(9.483,.216,1.081,1.006)];
    wall(w,raked,[...openings,...low]);
    openings.forEach((p,j)=>lit(p,j,true));
    low.forEach(p=>basement(p,3));
    downpipe(.084,-.079,.301,edge,.051);
    downpipe(w-.136,-.091,.276,edge,.043);
    cornice(w);
    for(const [a,b]of [[.131,1.842],[3.026,8.857],[10.134,w-.056]])rubble(a,b,.084,.983,-.022,67);
    for(let j=0;j<5;j++){
      const a=11.35+j*.081;
      tube(v(a,-.018,1.31),v(a,-.018,1.827),.014,drip,5);
    }
  });
}
function north() {
  group('10 Trinity Square • north return, service entrance and vault');
  span([W1,T2],[0,T2],n=>{
    const openings=[hole(1.951,2.241,1.012,4.19),hole(5.432,2.249,1.14,4.133),
      hole(1.969,5.384,1.019,7.316),hole(5.478,5.644,1.051,7.342)];
    wall(n,wing,openings);
    openings.forEach((p,i)=>lit(p,5-i,true));
    B(0,-.116,edge-.126,n-W0,.072,edge+.015,lead);
    tri(v(n-W0,0,edge),v(n,0,edge),v(n-leftRidge,0,top),char);
    tube(v(n-W0,-.046,edge),v(n-leftRidge,-.039,top),.069,lead,7);
    tube(v(n,-.031,edge),v(n-leftRidge,-.039,top),.069,lead,7);
    downpipe(.087,-.084,.172,edge-.069,.042);
  });
  span([W1,T1],[W1,T2],n=>{
    const slit=hole(1.13,3.024,.769,4.757);
    wall(n,raked,[slit]);lit(slit,6);
    cornice(n);
  });
  span([W2,T1],[W1,T1],n=>{
    const slit=hole(1.631,5.578,.977,7.047),bay=hole(2.841,1.377,1.137,3.802);
    wall(n,raked,[slit,bay]);lit(slit,4,true);
    const [l,z,r,h]=bay;
    jambs(bay,.287,darken,shadow);
    const pitch=(r-l)/10;
    B(l,.147,z,r,.235,h,mark);
    for(let j=0;j<10;j++)B(l+.003+j*pitch,.066,z,l-.003+(j+1)*pitch,.156,h,j%2?finish:original);
    B(l-.052,-.021,h,r+.047,.148,h+.136,dressed);
    rod(v(l+.18,-.027,z+1.006),v(l+.18,.082,z+1.006),.048,bronze,8);
    B(l-1.912,-.861,.19,r+.129,.091,.287,limestone);
    B(l-.137,-.709,.271,r+.103,.01,1.235,limestone);
    B(l-.147,-.721,1.219,r+.129,.124,z+.013,lead);
    for(const u of [r+.104]) {
      tube(v(u,-.687,z),v(u,-.687,z+1.004),.024,mark,6);
      tube(v(u,-.69,z+.998),v(u,.015,z+.998),.023,mark,6);
    }
    const t0=l-.136,t1=t0-1.598;
    for(let j=0;j<6;j++){
      const x=t0+(t1-t0)*j/6,a=t0+(t1-t0)*(j+1)/6;
      const t=z-.165*(j+1);
      B(a,-.743,.212,x+.012,.009,t,limestone);
      B(a-.022,-.751,t-.043,x+.017,.017,t+.011,soft);
    }
    tube(v(t0,-.696,z+.018),v(t0,-.696,z+1.001),.024,mark,6);
    tube(v(t0,-.696,z+1.001),v(t1,-.695,z+.006),.025,lead,7);
    tube(v(t1,-.695,z+.006),v(t1,-.695,z-.993),.025,lead,7);
    cornice(n);
  });
  span([W2,T0],[W2,T1],n=>{
    wall(n,raked,[]);
    tri(v(0,0,edge),v(n,0,edge),v(across-T0,0,crossTop),char);
    B(0,-.069,1.633,n,.014,1.829,mark);
    B(0,-.036,5.981,n,.029,6.137,dull);
  });
}
export function oldRectory(){
  span(rectory[0],rectory[1],()=>{
    front();
    west();
    north();
    rectoryRoof();
  });
}
