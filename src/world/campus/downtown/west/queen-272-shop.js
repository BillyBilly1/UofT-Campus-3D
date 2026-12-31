// Detailed section through the LCBO storefront at Queen / Beverley.
// The former 274 portal is set deeper than the display bay to its right.
// Dimensions of the window cases are reinstated from the tenant photos.
import {M,B,X,Y,Z,v,rod,rodZ,text,span,place,panel,frame,beam,quad,
  div,slab,rect,emitter,iron,lead,ash,black,onyx,alloy,clear,highGlass,
  rubber,brass,walnut,oak,ivory,cream} from './craft.js';
import {shopLight,sideGlazing,cable,tin} from './queen-joinery.js';
import {brand,neon} from './queen-272-signs.js';
import {westDoor,eastDoor} from './queen-272-plan.js';

const painted=new M(0x393940,.0218),panelled=new M(0x28282e,.0218),
  rails=new M(0x48484e,.347),narrow=new M(0x35343b,.406),
  cinder=new M(0x4a4648,.0213),stone=new M(0x4a4748,.0212),
  plate=new M(0x292931,.417),tarnish=new M(0x878381,.416),
  smoked=new M(0x385362,-7.47),winter=new M(0x3c5263,-7.47),
  soft=new M(0x483d3a,.37921),shade=new M(0x332a26,.37928),
  white=new M(0xeeeeeb,.414),porcelain=new M(0x837465,.0212),
  maple=new M(0x795a3d,.0218),river=new M(0xa5be9c,.33),
  card=new M(0xd7c5ac,.331),glint=new M(0xffeed6,1.636);
const glazed=[new M(0x4b4728,.472),new M(0x235336,.477),new M(0x875446,.46),
  new M(0x422828,.415),new M(0xa87746,.464),new M(0x65713c,.423)];
function post(a,b){
  B(a,-.041,.107,b,.281,3.847,painted);
  B(a-.014,-.082,.111,b+.017,.313,.516,stone);
  for(let [z,h,d,m]of [[.48,.513,.116,narrow],[.502,.539,.127,rails],
    [.529,.559,.089,painted],[3.186,3.224,.071,narrow],[3.216,3.257,.094,rails],
    [3.227,3.636,.053,painted],[3.606,3.647,.084,rails],[3.63,3.747,.093,narrow]])
    B(a-.009-.141*d,-d,z,b+.012+.141*d,.119,h,m);
  for(let x of [a+.026,b-.029])B(x-.009,-.062,.546,x+.012,.079,3.202,rails);
}
function spandrel(a,b,count,micro=false){
  B(a,.024,.098,b,.307,.54,cinder);
  B(a,-.013,.481,b,.319,.956,painted);
  B(a,-.042,.473,b,.228,.518,rails);
  for(let j=0;j<count;j++){
    const x=div(j,count,a,b)+.042,t=div(j+1,count,a,b)-.042;
    if(t-x<.096)continue;
    B(x,-.019,.579,t,.019,.876,panelled);
    frame(x-.005,t+.006,-.042,.557,.903,.024,.061,narrow);
    B(x-.013,-.056,.886,t+.011,.03,.919,rails);
    B(x+.011,-.047,.557,t-.014,.038,.578,rails);
  }
  B(a,-.071,.929,b,.268,.957,narrow);
  B(a,-.06,.956,b,.178,.986,rails);
  B(a,-.039,.977,b,.173,1.011,painted);
  if(micro)return;
  // Carved caps survive above the rebuilt sash. Small posts stand proud
  // of the shadow behind the transom, with two beads on each turned neck.
  B(a,.112,3.396,b,.299,3.794,plate);
  B(a,.037,3.36,b,.246,3.427,narrow);
  B(a,.011,3.393,b,.136,3.423,rails);
  B(a,-.031,3.663,b,.243,3.79,painted);
  const n=Math.max(3,Math.round((b-a)/.208));
  for(let j=0;j<n;j++){
    const x=div(j+.5,n,a,b);
    B(x-.054,.034,3.426,x+.054,.121,3.468,painted);
    B(x-.053,.033,3.608,x+.054,.119,3.665,painted);
    rodZ(x,.076,3.465,3.621,.026,rails,7);
    rodZ(x,.076,3.473,3.503,.049,narrow,7,.031);
    rodZ(x,.076,3.548,3.598,.028,painted,7,.054);
  }
}
function windowCase(a,b,count,divisions,lit){
  spandrel(a,b,count);
  frame(a+.002,b-.002,.009,.981,3.371,.052,.097,painted);
  frame(a+.051,b-.051,.028,1.024,3.331,.021,.072,narrow);
  const mid=(a+b)/2;
  for(let j=1;j<divisions;j++){
    const x=div(j,divisions,a,b);
    B(x-.018,.034,1.034,x+.018,.111,3.3,plate);
    B(x-.006,.027,1.041,x+.005,.059,3.284,rails);
  }
  panel(a+.061,b-.062,.079,1.033,3.318,lit?smoked:winter);
  B(a+.072,.153,.986,b-.061,.94,1.064,maple);
  B(a+.093,.996,.983,b-.084,1.031,1.312,porcelain);
  B(a+.056,.141,3.269,b-.062,.265,3.4,plate);
  for(let x of [a+.117,b-.124]){
    B(x-.027,.382,1.038,x+.028,.427,3.423,narrow);
    B(x-.044,.344,3.041,x+.052,.426,3.183,tarnish);
    rod(v(x,.366,3.083),v(x,.438,2.984),.064,plate,8,.083);
    rod(v(x,.433,2.991),v(x,.441,2.977),.077,glint,8);
  }
  if(lit)neon(mid-.017,.257,2.882,lit===2);
  if(lit===2){
    const x=a+.42;
    B(x-.175,.109,1.589,x+.176,.146,2.133,onyx);
    const pts=[];
    for(let [i,[a,z]]of [[.138,2.102],[-.139,2.102],[-.139,1.626],[.138,1.626]].entries()){
      for(let j=0;j<=4;j++){
        const t=(i+j/4)*Math.PI*.5;
        pts.push(v(x+a+.033*Math.cos(t),.104,z+.033*Math.sin(t)));
      }
    }
    for(let j=0;j<pts.length;j++)beam(pts[j],pts[(j+1)%pts.length],.006,.006,white,Y);
    for(let t of [.049,.092,.131])B(x-.116,.101,2.111-t,x+.112,.111,2.12-t,card);
    for(let t of [-1,0,1]){
      const u=x+t*.053;
      B(u-.017,.097,1.801,u+.017,.112,1.91-.029*Math.abs(t),river);
      B(u-.008,.098,1.899-.028*Math.abs(t),u+.008,.109,1.951-.028*Math.abs(t),river);
    }
    for(let z of [1.709,1.741])B(x-.136,.102,z,x+.137,.111,z+.007,white);
  }
}
function portal(){
  const [a,b]=[8.264,11.123];
  // Tiled soffit, a low stone threshold, automatic opener and sliding
  // door leaves in a recessed second plane. The right display wraps in.
  B(a-.033,-.069,.106,b+.038,1.361,.234,stone);
  for(let x of [a-.041,b-.017])B(x,-.03,.197,x+.059,1.419,.541,stone);
  for(let [x,t]of [[a-.011,a+.043],[b-.034,b+.011]])B(x,1.191,.131,t,1.479,3.675,narrow);
  B(a,.018,.234,b,.064,.246,tarnish);
  for(let j=0;j<7;j++)for(let k=0;k<3;k++){
    const x=div(j,7,a,b),y=div(k,3,.069,1.32);
    B(x+.003,y+.003,.219,x+.404,y+.412,.24,(j+k)%3?stone:cinder);
  }
  B(a,-.009,3.682,b,1.488,3.831,narrow);
  B(a,1.227,3.17,b,1.429,3.758,panelled);
  sideGlazing(a,b,1.247,2.533,3.204,plate,4,0,smoked);
  B(a,1.209,2.386,b,1.441,2.587,plate);
  B(a+.024,1.182,2.437,b-.023,1.256,2.491,painted);
  B(9.564,1.142,2.52,9.82,1.241,2.598,onyx);
  B(9.659,1.136,2.529,9.742,1.146,2.554,river);
  for(let j=0;j<4;j++){
    const u=div(j,4,a,b),t=div(j+1,4,a,b),y=j===1||j===2?1.229:1.311;
    frame(u,t,y,.238,2.423,.052,.102,plate);
    panel(u+.04,t-.039,y+.049,.282,2.381,smoked);
    B(u+.019,y-.013,.244,t-.021,y+.089,.413,painted);
    if(j===1||j===2){
      B(u+.027,y-.007,1.049,t-.026,y+.098,1.126,narrow);
      const x=j===1?t-.139:u+.139;
      B(x-.031,y-.054,1.02,x+.031,y+.032,1.503,tin);
      B(x-.124,y-.021,1.685,x+.124,y+.015,1.741,onyx);
      for(let h of [1.691,1.706,1.719])B(x-.088,y-.027,h,x+.092,y-.017,h+.005,white);
    }
  }
  for(let [p,q]of [[eastDoor[0],eastDoor[1]],[eastDoor[2],eastDoor[3]]])span(p,q,w=>{
    spandrel(0,w,2,true);
    sideGlazing(0,w,.037,.979,3.331,painted,1,2.992,smoked);
    B(0,.002,3.319,w,.194,3.766,painted);
  });
  B(a-.172,-.149,1.07,a-.023,-.043,1.243,plate);
  B(a-.161,-.16,1.084,a-.034,-.137,1.236,alloy);
  rod(v(a-.096,-.159,1.154),v(a-.096,-.168,1.154),.043,tarnish,10);
  B(a+.203,1.347,.209,b-.136,2.207,.259,plate);
  shopLight((a+b)/2,.785,3.677,.62,.095);
}
function westernBay(){
  const [a,b,c,d,e]=westDoor;
  slab([a,e,d,c,b],.137,.236,stone);
  B(1.561,.035,.11,3.422,1.198,.237,stone);
  B(3.297,.159,.103,3.605,.45,.234,stone);
  for(let [x,y]of [[1.577,1.038],[3.286,1.037],[3.311,.312]])B(x,y,.101,x+.119,y+.132,.956,panelled);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const x=1.615+j*.428,y=k*.36;
    B(x+.004,y+.003,.224,x+.419,y+.349,.245,(j+k)%2?plate:cinder);
  }
  for(let [j,[p,q]]of [[a,b],[b,c],[c,d],[d,e]].entries())span(p,q,w=>{
    spandrel(0,w,j===1?3:1,true);
    sideGlazing(0,w,.013,.993,3.343,graphiteShade,j===1?2:1,2.687,winter);
    B(0,.017,3.322,w,.219,3.787,panelled);
    B(0,-.021,3.31,w,.191,3.39,rails);
    B(0,.091,.949,w,.371,1.009,maple);
    B(-.013,-.036,.534,.077,.172,3.502,painted);
  });
  B(1.596,.012,3.636,3.682,1.321,3.832,narrow);
  B(1.584,.026,.101,1.622,1.125,3.508,painted);
  shopLight(2.428,.713,3.636,.344,.113);
}
const graphiteShade=new M(0x3f3d44,.391);
function vitrine(x,y,z,j,r){
  const glass=glazed[(j*3+r*5)%glazed.length],label=(j+r)%3?card:river;
  const a=z+.159+(r%3)*.018+(j%4)*.007,t=a+.075+(j%5)*.009,w=.046+.003*(j%3);
  rodZ(x,y,z,a,w,glass,7);
  rodZ(x,y,a,a+.029,w,glass,7,.02);
  rodZ(x,y,a+.029,t,.019,glass,7);
  rodZ(x,y,t-.018,t+.007,.023,j%3===0?brass:inkCap,7);
  B(x-w*.77,y-w-.004,z+.057,x+w*.77,y-w+.018,z+.128,label);
}
const inkCap=new M(0x663831,.339);
function interior(){
  B(.086,5.829,.152,12.989,6.311,3.87,soft);
  B(.147,1.347,.164,12.837,5.874,.239,porcelain);
  B(.091,.184,3.698,12.892,5.872,3.838,porcelain);
  B(.037,.219,.211,.189,6.137,3.756,shade);
  B(12.817,.193,.198,12.964,6.117,3.731,shade);
  for(let y of [2.043,4.676])for(let x of [1.231,3.682,6.152,8.674,11.378])
    shopLight(x,y,3.693,1.647,.119);
  for(let [i,[x,r,y,h]]of [[.451,2.113,2.943,2.43],[3.178,5.946,3.776,1.936],
     [6.378,7.808,2.936,2.32],[11.451,12.466,3.178,2.324],[8.433,11.143,5.27,2.582]].entries()){
    B(x,y-.058,.202,r,y+.343,.498,oak);
    B(x,y+.292,.298,r,y+.439,h,walnut);
    for(let u of [x,r])B(u-.028,y,.363,u+.025,y+.36,h+.037,narrow);
    const levels=i===0||i===2?5:i===4?6:4;
    for(let k=0;k<levels;k++){
      const z=.512+(h-.554)*k/(levels-1);
      B(x,y-.021,z,r,y+.351,z+.036,maple);
      B(x,y-.04,z-.009,r,y,z+.027,white);
      if(k+1<levels){
        const n=Math.min(Math.floor((r-x)/(.149+.015*(k%2)+i*.006)),13);
        for(let j=0;j<n;j++){
          const a=div(j+.48,n,x+.066,r-.073);
          if(k===2&&i===0&&j===4)continue;
          if((j+2*k+i)%5>0&&!(k===1&&i===4))vitrine(a,y+.117+.018*((j+k)%3),z+.034,j+k+i*2,i+k);
          else if(j>1&&j%4===0)B(a-.065,y+.079,z+.032,a+.079,y+.266,z+.227,(i+k)%2?river:maple);
          else B(a-.053,y+.052,z+.031,a+.059,y+.218,z+.272,(k+j)%3?walnut:card);
        }
      }
    }
  }
  // Behind the glazing a long white plinth is visible in the 274 bay.
  B(3.818,.721,.87,6.012,1.216,1.323,porcelain);
  B(3.817,.715,1.27,6.025,1.233,1.352,white);
  B(6.808,.429,.224,7.947,1.149,1.113,porcelain);
  B(6.812,.452,1.102,7.945,1.177,1.198,maple);
  for(let j=0;j<6;j++)vitrine(7.059+j*.132,.841,1.195,j,2);
  for(let [x,y]of [[1.893,2.581],[5.395,2.768],[8.943,1.452],[11.525,2.692]])
    emitter(v(x,y,3.082),3.856,.389,0xffecd1);
}
export function counterfront(){
  interior();
  for(let [a,b]of [[0,.342],[1.43,1.607],[3.679,3.816],[6.154,6.677],
    [8.047,8.264],[11.123,11.376],[12.662,13.018]])post(a,b);
  windowCase(.342,1.43,1,2,0);
  windowCase(3.816,6.154,3,3,0);
  windowCase(6.677,8.047,2,2,1);
  windowCase(11.376,12.662,2,2,2);
  westernBay();portal();brand();
}
