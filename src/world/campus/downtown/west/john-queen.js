import {B,M,X,Y,Z,v,frame,panel,text,pi,quad,beam,rod,rodZ,fittedDoor,span,div,slab} from './craft.js';
import * as k from './john-queen-kit.js';
import {sideGlazing} from './queen-joinery.js';
import {masonry} from './square-kit.js';
import {kabob} from './john-east.js';
import {nord,backJohn} from './john-corner.js';
const {tile,red,coal,charcoal,shadow,lead,zincTop,flag,glass,cream,light,paper,frameWhite,glow,green}=k;
function pitch(a,b,y,z,t,h,m){
 const l=v(a,y,z),r=v(b,y,z),u=v(b,t,h),w=v(a,t,h);
 quad(l,r,u,w,m);
 for(const [p,q] of [[l,w],[u,r]]){
  const x=v(p.x,p.y,6.812),y=v(q.x,q.y,6.812);
  quad(x,p,q,y,red);
 }
}
export function bmv244(){k.section('244 / bookshop and independent pitched head',()=>{
 k.apron(2);
 B(17.09,.247,.049,17.537,4.62,3.551,red);
 B(19.273,.238,.036,23.54,2.21,.716,k.wine);
 B(23.091,.225,.044,23.541,3.886,3.524,red);
 B(17.093,4.61,.044,23.534,36.752,6.969,k.brick);
 k.room(17.535,23.087,1.261,4.631,.279,3.301);
 fittedDoor(17.543,19.274,1.226,.278,2.709,coal,glass[2],true);
 sideGlazing(17.559,19.268,1.232,2.702,3.359,coal,2);
 sideGlazing(19.282,23.114,.257,.691,3.34,coal,4,0,glass[2]);
 span([19.278,1.25],[19.278,.245],w=>sideGlazing(0,w,0,.71,3.33,coal));
 B(17.09,.229,3.314,23.55,4.764,3.954,red);
 B(17.502,.199,3.3,23.143,.382,3.366,coal);
 B(19.26,.139,.675,23.124,.37,.736,cream);
 for(const x of [17.56,18.19,18.679,19.173])rodZ(x,1.158,.573,2.439,.014,k.silver,7);
 panel(19.407,20.207,.383,1.073,2.276,flag);
 text('SECOND FLOOR NOW OPEN',19.812,.37,2.151,.752,.047,paper);
 text('EVERYTHING UPSTAIRS',19.812,.371,2.038,.742,.051,paper);
 for(let i=0;i<4;i++){
  const z=1.211+.209*i;
  text('3 FOR S10',19.812,.369,z,.746,.092,paper);
  B(19.984,.358,z-.063,19.992,.37,z+.063,paper);
 }
 panel(22.257,23.036,.393,.699,3.289,paper);
 for(let i=0;i<10;i++)text('BMV',22.653,.379,.853+.243*i,.7,.172,flag);
 k.head(19.577,.178,.503,.125,flag);
 const colours=[paper,green,k.maroon,flag,k.buff,k.aged,k.pink,k.blue,k.wood];
 for(const [u,y,z,w,n] of [[20.1,-.38,.282,1.54,12],[21.671,-.38,.283,1.526,12],[19.86,.56,.777,3.126,18],[19.875,.65,1.633,3.124,20],[17.75,3.694,.278,5,29]]){
  for(const x of [u,u+w-.055]){
   B(x,y,z,x+.055,y+.55,z+.862,flag);
   if(y<0)for(const t of [y+.065,y+.481])rodZ(x+.028,t,.206,z,.024,coal,6);
  }
  for(let j=0;j<2;j++){
   const h=z+.021+j*.759,t=y+.012;
   B(u,t,h,u+w,t+.532,h+.036,flag);
   B(u,y-.011,h,u+w,y+.034,h+.183,flag);
   for(let i=0;i<n;i++)for(let l=0;l<5;l++){
    const a=u+.062+i*(w-.125)/n,b=a+(w-.125)/n-.005;
    const d=t+.053+l*.083;
    const r=Math.floor((i+9)*(j+3)*(l+1)*2.7)%13;
    B(a,d,h+.033,b,d+.078,h+.186+.011*r,colours[(13*i+7*j+19*l+r)%9]);
    if(y<0)B(a+.012,d-.005,h+.185,b-.013,d+.009,h+.196,cream);
   }
  }
 }
 const rows=[[17.59,19.323],[19.414,21.199],[21.29,23.061]];
 masonry(17.086,23.55,.207,4.69,3.936,7.054,red,rows.map(([a,b])=>[a,b,4.012,6.39]));
 for(const [l,r] of rows){
   sideGlazing(l-.009,r+.012,.295,4.016,6.402,coal,2,0,glass[1]);
   B(l-.047,.131,3.975,r+.056,.354,4.045,k.aged);
   panel(l-.005,r+.012,.411,4.017,6.387,k.cream);
 }
 B(17.03,.025,6.707,23.571,.425,6.894,k.umber);
 B(17.04,.013,6.874,23.594,.324,6.966,cream);
 pitch(17.086,23.549,.21,7.041,4.932,9.413,lead);
 pitch(17.086,23.549,4.932,9.413,7.154,8.416,zincTop);
 B(17.072,7.129,6.781,23.541,36.774,8.379,k.brick);
 B(17.082,7.151,8.345,23.54,36.779,8.417,k.grit);
 for(const x of [17.096,23.438])B(x,7.128,8.168,x+.106,36.826,8.671,k.umber);
 span([23.495,36.756],[17.108,36.752],()=>{
  B(.947,-.087,.175,2.166,.043,2.494,k.dark);
  frame(.919,2.195,-.107,.184,2.51,.081,.125,k.aged);
  k.head(1.917,-.083,1.209,.041,k.silver);
  B(.845,-.241,2.566,2.264,.084,2.663,lead);
  for(const x of [1.406,3.94]){
    B(x-.533,-.03,4.366,x+.534,.056,6.198,k.coal);
    sideGlazing(x-.512,x+.513,-.123,4.397,6.195,k.aged,2,5.498,glass[4]);
  }
 });
 k.hvac(19.723,10.165,8.415,1.056,1.33,.95);
})}
export function gdk246(){k.section('246 / German Doner Kebab',()=>{
 k.apron(0);k.apron(1);
 B(10.689,4.212,.056,17.082,15.865,4.197,k.dark);
 B(10.684,15.849,.059,17.082,22,3.942,k.sheet);
 B(11.207,21.988,.056,17.078,36.361,3.631,k.aged);
 B(10.691,3.983,3.747,17.08,4.267,5.699,charcoal);
 B(10.683,.619,5.583,17.081,4.221,5.728,coal);
 B(10.685,.659,3.723,10.791,4.113,5.594,coal);
 B(16.934,.656,3.703,17.073,4.115,5.606,charcoal);
 sideGlazing(10.721,17.006,.66,3.696,5.595,coal,3,4.33,glass[2]);
 B(10.714,.637,3.738,17.028,4.22,3.784,charcoal);
 B(14.107,.61,.116,17.032,2.897,.29,k.dark);
 B(14.122,.794,.239,16.947,.911,2.694,k.aged);
 B(10.675,.613,.126,10.911,1.7,3.71,coal);
 span([10.872,.65],[10.876,1.757],w=>sideGlazing(0,w,.01,.211,3.743,coal,1,2.413,glass[2]));
 B(11.153,1.589,.154,11.19,2.522,3.735,coal);
 B(10.88,1.58,.137,11.173,2.484,3.731,k.dark);
 B(13.698,1.596,.144,14.203,2.483,3.735,k.dark);
 span([14.17,1.594],[14.165,.661],w=>sideGlazing(0,w,.012,.218,3.748,coal,1,2.91,glass[2]));
 for(const x of [10.704,13.679,16.864])B(x,x<11?1.628:.664,.083,x+.22,4.285,3.851,coal);
 k.room(10.994,16.826,2.403,4.245,.219,3.763);
 fittedDoor(11.187,13.669,2.36,.219,2.724,coal,glass[1]);
 sideGlazing(11.148,13.695,2.361,2.71,3.841,coal,2);
 sideGlazing(14.151,16.896,.682,.266,3.836,coal,3,2.763);
 k.signBoard(15.452,.132,.696,1.309,frameWhite,coal,[['AEROPLAN',1.162,.604,.073],['POINTS',1.063,.411,.073],['DINING',.398,.521,.084]]);
 rod(v(16.914,.739,2.947),v(16.914,.014,2.947),.041,lead,8);
 rod(v(16.822,-.092,2.947),v(16.998,-.092,2.947),.294,coal,22);
 for(const m of [-1,1]){
  for(let j=0;j<4;j++)B(16.901+m*.091,-.137-j*.022,2.824+j*.069,16.927+m*.091,-.038+j*.019,2.867+j*.069,flag);
 }
 text('DONER KEBABS DONE RIGHT',15.423,.697,2.464,2.328,.105,k.frameWhite);
 text('GERMAN DONER KEBAB',12.381,1.566,3.297,2.761,.169,k.light);
 for(let i=0;i<3;i++)B(11.067,1.571+i*.264,3.707,13.794,1.696+i*.264,3.764,glow);
 for(let i=0;i<4;i++){
  const r=.057-i*.008;
  rod(v(16.838,-.103,2.978-i*.045),v(16.805,-.103,2.978-i*.045),r,k.flag,8);
 }
})}
export function dragon242(){k.section('242 / Dragon Vape',()=>{
 k.apron(3);
 B(23.547,4.666,.031,29.18,10.2,4.089,k.umber);
 k.room(23.771,29.027,.689,4.761,.255,3.382);
 sideGlazing(23.74,26.91,.229,.607,3.333,coal,3);
 fittedDoor(26.92,28.066,.603,.255,2.855,coal,glass[3],false);
 fittedDoor(28.092,29.193,.184,.223,2.837,coal,glass[2],false);
 B(23.545,.211,.036,26.91,4.213,.615,cream);
 B(23.544,.204,.089,23.791,4.91,3.624,cream);
 k.marquee(23.539,29.196,.113,3.185,4.154,coal);
 text('DRAGON VAPE',25.878,.092,3.652,4.167,.398,light);
 panel(23.777,26.838,.305,.66,3.216,new M(0x637a7b,.339));
 for(let i=0;i<13;i++)B(23.866+i*.223,.261,.947,24.002+i*.223,.309,1.176+Math.abs(Math.sin(i*1.76))*.556,green);
 for(const x of [23.935,24.411,24.747]){rodZ(x,.011,.133,.569,.029,lead,9);k.head(x,.067,.566,.079,zincTop)}
 rod(v(23.935,.011,.492),v(24.747,.011,.492),.034,zincTop,8);
 text('OPEN',27.523,.469,2.846,.677,.177,new M(0x70e9c5,1.698));
 B(28.109,.259,.145,29.165,.488,3.228,coal);
 text('242',28.644,.147,2.17,.396,.194,k.frameWhite);
 B(28.102,.127,2.606,29.189,.207,3.187,k.paper);
 text('MY INK',28.669,.11,2.96,.723,.156,k.dark);
 B(27.898,-.354,2.91,28.058,.129,3.246,coal);
 span([27.891,.15],[27.891,-.358],w=>text('DRAGON',w*.5,-.012,3.112,.473,.083,paper));
 k.signBoard(28.826,-2.057,.61,1.248,frameWhite,coal,[['MY INK',1.103,.444,.085],['TATTOO',.927,.389,.074]]);
 for(let j=0;j<4;j++){
   const cx=24.249+j*.622,cz=2.4+.299*Math.sin(j*3.426);
   for(let i=0;i<13;i++){
     const a=i*.397,b=a+.384;
     beam(v(cx+.314*Math.cos(a),.294,cz+.296*Math.sin(a)),v(cx+.314*Math.cos(b),.294,cz+.296*Math.sin(b)),.038,.015,green,Y);
   }
 }
 const holes=[];
 for(let i=0;i<3;i++)for(const z of [4.638,7.933])holes.push([24.034+1.686*i,25.366+1.686*i,z,z+2.409]);
 masonry(23.536,29.189,.187,10.19,4.076,11.423,k.scarlet,holes);
 for(const [a,b,z,h] of holes)k.sill(a,b,.357,z,h,frameWhite,2,z+1.635,holes.findIndex(r=>r[0]===a)+2);
 B(23.524,.178,11.367,29.199,.553,12.963,k.wine);
 for(let i=0;i<6;i++){
  B(23.511+i*.29,.167,12.957+i*.108,29.225-i*.29,.557,13.081+i*.108,k.scarlet);
 }
 for(const x of [23.596,25.521,27.206,29.04]){
  B(x-.104,.093,4.101,x+.109,.29,12.314,k.wine);
  B(x-.151,.049,7.414,x+.161,.303,7.545,k.pink);
 }
 for(const z of [7.618,11.017,11.571,12.272]){
   B(23.502,.021,z,29.222,.371,z+.094,k.umber);
   B(23.509,.081,z+.094,29.216,.311,z+.16,k.scarlet);
 }
 B(23.566,.568,11.357,29.167,10.135,11.457,k.grit);
 for(const x of [23.603,29.033])B(x,.517,11.416,x+.133,10.198,11.698,k.wine);
 B(24.64,10.138,.09,29.181,21.627,10.268,k.brick);
 B(23.559,10.163,.056,24.679,21.601,2.829,k.dark);
 B(23.509,21.592,.052,26.31,28.46,3.546,k.dark);
})}
export function withoutBMV(){gdk246();dragon242()}
export function johnQueen(){withoutBMV();bmv244();kabob();nord();backJohn()}

