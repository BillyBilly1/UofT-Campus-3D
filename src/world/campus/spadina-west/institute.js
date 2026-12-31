// 620 Spadina. See the Institute photograph on Wikimedia Commons.
// Three rows of nine aluminium windows over a continuous glazed lobby.
// Existing massing: north volume 15.88 x 12.95 high, hall 9.18 high.
// The joinery and placement of lobby furnishings are approximations.
import {M} from '../../../engine/geometry/context.js';
import {rod, tile} from '../core/geometry.js';
import {span,line,cream,paint} from '../spadina-link/detail.js';
import {instituteStair} from '../../../simulation/campus/crescent-houses.js';
const mullion=new M(0x483b32,.37), sill=new M(0xb0a99d), glass=new M(0xa3adb0,-6),
  spandrel=new M(0x4c4542,.46), linen=new M(0xd2c6ad), bronze=new M(0x6d5b48,.39),
  dark=new M(0x282422),reflector=new M(0xf7dcac,1.31),oak=new M(0x836048),steel=new M(0x373636,.46);
const coolers=[[5,8],[3,8],[2,8]];
const tilted=[[1,3],[5],[3]];
export function instituteFront(w,flag){
  const clay=tile('wine',3.1,0xc5ae9a),x0=.275,dx=1.339;
  const end=x0+dx*9;
  w.slab(0,15.88,-.637,.015,.097,.914,clay);
  w.slab(0,15.88,-.628,.015,3.338,4.384,clay);
  w.slab(end,15.88,-.635,.015,.844,12.949,clay);
  w.slab(0,x0,-.639,.015,.844,12.949,clay);
  for(let i=0;i<9;i++){
    const a=x0+i*dx,l=a+.18,r=a+dx-.201,c=(l+r)/2;
    for(const [u,v] of [[a,l],[r,a+dx]])w.slab(u,v,-.633,.016,4.379,12.955,clay);
    for(let j=0;j<3;j++){
      const z=4.389+j*2.841,h=z+2.841;
      const lo=z+.906,t=h-.363;
      w.slab(l,r,-.149,-.072,z,lo,spandrel);
      w.slab(l,r,-.148,-.073,t,h,spandrel);
      w.flat(l,r,-.627,lo,t,dark);
      for(const u of [l,r])w.slab(u-.028,u+.028,-.62,-.029,z,h,mullion);
      for(const p of [lo,t,lo+.38])w.slab(l,r,-.527,-.034,p-.026,p+.026,mullion);
      const drop=[[.26,.81,.182,.069,.24,.626,.133,.213,.117],
        [.442,.178,.12,.094,.981,.159,.441,.234,.749],
        [.1,.1,.092,.422,.359,.062,.17,.623,.09]][j][i];
      w.slab(l+.032,r-.022,-.287,-.261,t-drop,t,linen);
      w.flat(l+.021,r-.024,-.083,lo+.392,t-.014,glass);
      if(tilted[j].includes(i)) {
        for(const u of [l+.02,r-.018])
          rod(w.at(u,-.043,lo+.346),w.at(u,.134,lo+.066),.024,bronze,5);
        w.slab(l,r,.099,.143,lo+.047,lo+.089,mullion);
      }else w.flat(l+.019,r-.019,-.084,lo+.017,lo+.368,glass);
      if(!coolers[j].includes(i))continue;
      w.slab(c-.34,c+.34,-.169,.369,lo-.036,lo+.388,sill);
      w.flat(c-.289,c+.288,.377,lo+.008,lo+.336,dark);
      for(let k=0;k<8;k++)w.slab(c-.297,c+.291,.378,.413,lo+.013+k*.04,lo+.028+k*.04,sill);
      for(const u of [c-.257,c+.25])rod(w.at(u,.027,lo-.253),w.at(u,.286,lo-.029),.021,steel,6);
    }
  }
  for(let j=0;j<70;j++){
    const a=x0+(end-x0)*j/70;
    w.slab(a,a+.157,.009,.063,3.339,3.55,clay);
  }
  const a=8.369,b=10.539,c=(a+b)/2;
  w.flat(x0,end,-2.491,.863,3.351,new M(0x483729));
  w.slab(x0,end,-2.503,-.031,.78,.943,sill);
  w.slab(x0,end,-2.49,-.05,3.26,3.354,bronze);
  for(let i=0;i<4;i++){
    const x=.81+i*2.963;
    w.slab(x,x+1.716,-1.397,-1.299,3.187,3.241,reflector);
  }
  for(const x of [x0,end])w.slab(x-.019,x+.018,-2.514,-.007,.913,3.331,steel);
  const p=[x0,1.863,3.476,5.129,6.742,a,c,b,end];
  for(let j=1;j<p.length;j++){
    const l=p[j-1],r=p[j],leaf=l>=a&&r<=b;
    w.flat(l,r,-.132,.941,3.293,glass);
    for(const u of [l,r])w.slab(u-.034,u+.034,-.249,leaf?.007:-.054,.92,3.331,leaf?cream:bronze);
    w.slab(l,r,-.216,-.048,.929,leaf?1.092:.996,sill);
    if(!leaf)continue;
    w.slab(l,r,-.219,-.058,3.056,3.163,cream);
    const u=l===a?c-.116:c+.116;
    rod(w.at(u,.014,1.678),w.at(u,.014,2.209),.026,bronze,7);
    for(const z of [1.69,2.194])rod(w.at(u,-.127,z),w.at(u,.023,z),.019,bronze,6);
    w.slab(l+.236,r-.23,-.116,-.088,2.117,2.577,linen);
    for(let k=0;k<5;k++)w.flat(l+.293,r-.289,-.082,2.176+.049*k,2.186+.049*k,dark);
  }
  // The deep transom follows the existing glazed doors. Keep the
  // original stair datum and the central landing clear.
  for(const u of [a,b])w.slab(u-.043,u+.042,-2.479,-1.822,.939,3.275,bronze);
  w.slab(a,b,-2.361,-2.257,.94,3.124,mullion);
  for(const u of [a+.083,c+.036]){
    w.flat(u,u+.961,-2.25,1.115,2.983,sill);
    w.flat(u+.057,u+.902,-2.244,1.335,2.899,dark);
    w.slab(u,u+.971,-2.252,-2.193,1.951,2.014,bronze);
  }
  w.slab(a-.029,b+.026,-2.394,-2.141,3.011,3.246,linen);
  w.slab(a+.107,b-.121,-2.147,-2.112,3.065,3.163,reflector);
  w.slab(.361,.502,-2.481,-.624,.94,3.291,linen);
  w.slab(.466,1.977,-2.368,-2.117,1.191,2.976,oak);
  for(const z of [1.482,1.952,2.427]){
    w.slab(.461,1.987,-2.163,-1.858,z,z+.044,bronze);
    for(const [u,t,k] of [[.57,.317,linen],[.723,.253,steel],[1.419,.293,sill]])
      w.slab(u,u+.107,-2.111,-1.846,z+.041,z+t,k);
  }
  w.slab(4.553,5.321,-2.482,-1.637,.94,3.307,bronze);
  w.slab(3.226,3.401,-1.761,-1.551,1.795,2.136,steel);
  w.slab(2.81,3.744,-1.798,-1.697,1.982,2.519,dark);
  w.flat(2.899,3.649,-1.689,2.047,2.456,linen);
  for(const u of [3.211,6.458,11.217]){
    w.slab(u-.774,u+.689,-1.897,-1.261,.974,1.732,oak);
    w.slab(u-.821,u+.741,-1.914,-1.172,1.707,1.796,sill);
    for(let k=0;k<12;k++)w.slab(u-.684+k*.11,u-.648+k*.11,-1.296,-1.226,1.027,1.681,bronze);
  }
  for(const [x,j] of [[5.02,0],[7.776,1],[10.617,2]])flag(w.at(x,.045,3.986),j);
  span([118.55,91.71],[118.55,107.59],()=>{
    line('ST. VLADIMIR',14.281,-.084,2.931,2.45,.188,cream,1,.03);
    line('INSTITUTE',14.079,-.083,2.612,1.99,.177,cream,1,.03);
  });
  const logo=12.768;
  for(const sign of [-1,1]){
    const x=logo+sign*.312;
    rod(w.at(x,.111,2.512),w.at(x,.111,3.326),.035,paint.blue,4);
    rod(w.at(x,.111,3.212),w.at(logo,.111,2.551),.035,paint.blue,4);
  }
  rod(w.at(logo,.11,2.461),w.at(logo,.11,3.419),.033,paint.blue,4);
  rod(w.at(logo-.34,.109,2.516),w.at(logo+.341,.109,2.516),.035,paint.blue,4);
  const {run,n,level,rise,mid,half}=instituteStair;
  const center=mid-91.71;
  w.slab(.071,center-half,-.074,1.589,.137,level,sill);
  for(let j=0;j<n;j++)
    w.slab(center-half,center+half,j*run,(j+1)*run,.127,level-j*rise,tile('bed',3,0xbfb4a0));
  for(const u of [center-half,center,center+half]){
    rod(w.at(u,.027,1.849),w.at(u,n*run,.147+.928+rise),.024,steel,6);
    for(const p of [.044,n*run-.046])
      w.wallEdge(u,p,level-rise*Math.floor(p/run),1.849-p*.394,.024,steel,6);
  }
  for(let i=0;i<32;i++){
    const x=.103+(center-half-.121)*i/31;
    w.wallEdge(x,1.574,level,1.851,.016,steel,5);
  }
  w.slab(.083,center-half,1.552,1.606,1.807,1.87,steel);
}
