import {taisho} from './taisho.js';
// 535–537A. The clinic spans two ground-floor tenancies. The sloping
// corner is shared by the clinic and the southern entrance below.
import {B,X,Y,v,place,face,rod,panel,tri,quad,glazing,cream,lead,ash,oak,zinc,brass} from '../bloor/detail.js';
import {block} from '../../../../engine/geometry/context.js';
import {ink,lit,white,mat} from './counter.js';
import {typeLine} from './shop-type.js';
import {sash,oriel} from './upper-front.js';
import {rooftopFittings} from './roofscape.js';
const navy=mat(0x163151),blue=mat(0x25619c),fence=mat(0x233a39),cap=mat(0x353735,.44);
function clinicSign(l,r){
  const x=(l+r)*.5;
  B(l,-.163,7.756,r,.033,9.027,lead);
  B(l+.045,-.184,7.808,r-.045,-.156,8.986,navy);
  typeLine('Altima',x-.13,-.227,8.606,2.648,.524,white,5,.053,white,.119);
  typeLine('DENTAL',x,-.235,8.052,2.79,.298,lit,1,.056,white,0,.094);
  for(const t of [l+.145,r-.145])for(const z of [7.881,8.897])rod(v(t,-.204,z),v(t,-.172,z),.024,zinc,7);
}
function clinic(w,h,m,windows,sign){
  let a=0;
  for(const [l,r,p] of windows){
    panel(a,l,0,3.864,h,m);
    panel(l,r,0,3.864,4.835,m);
    if(p==='b'){
      panel(l,r,0,7.296,h,m);
      oriel(l,r,4.835,7.296,ink,true);
      B(l-.063,-.538,7.28,r+.063,.193,7.39,cap);
      for(const t of [l+.16,r-.16])B(t-.033,-.476,4.711,t+.033,.031,4.849,ink);
    }else sash(l,r,4.835,7.296,h,p,m,ink,m,'office',535+Math.round(l*4));
    a=r;
  }
  panel(a,w,0,3.864,h,m);
  B(0,-.082,h-.069,w,.28,h+.086,cap);
  B(0,-.033,3.82,w,.138,3.888,ink);
  if(sign)clinicSign(...sign);
}
function patio(d,m){
  const end=d-2.147,breaks=[3,7.328,13.321,17.703,22.494,end];
  const light=mat(0xeed698,1.2);
  for(let j=0;j<5;j++){
    const a=breaks[j],b=breaks[j+1],l=a+(j?.379:0),r=b-.295,x=(l+r)*.5;
    if(j)panel(a,l,0,.128,3.864,m);
    panel(r,b,0,.128,3.864,m);
    panel(l,r,0,.129,.895,m);
    panel(l,r,.091,.895,2.693,glazing(-7));
    B(l,-.072,.844,r,.291,.928,ink);
    B(l,.082,2.658,r,1.867,2.716,lead);
    panel(l,r,1.862,.847,2.664,mat(0x705448,.37917));
    B(l,-.129,2.674,r,.061,3.864,j%2?m:navy);
    if(j===0)taisho(x,-.294,3.26,r-l-.043);
    for(let i=0;i<=4;i++){
      const u=l+(r-l)*i/4;
      B(u-.034,-.067,.882,u+.034,.199,2.679,ink);
      if(i>0){
        B(u-(r-l)/8-.348,.428,1.028,u-(r-l)/8+.348,1.001,1.091,oak);
        B(u-(r-l)/8-.054,.622,.164,u-(r-l)/8+.054,.727,1.036,ink);
        rod(v(u-.32,.794,2.13),v(u-.32,.794,2.666),.017,brass,6);
        rod(v(u-.32,.794,2.034),v(u-.32,.794,2.235),.132,light,7,.044);
      }
    }
    if(j%2){
      quad(v(l,-.946,2.569),v(r,-.946,2.569),v(r,-.16,3.408),v(l,-.16,3.408),blue);
      B(l,-.961,2.396,r,-.925,2.59,blue);
      for(const u of [l,r])rod(v(u,-.064,2.377),v(u,-.949,2.566),.028,ink,5);
    }
    if(j<4){
      for(const u of [x-.81,x+.81]){
        B(u-.402,-1.68,.907,u+.401,-.908,.962,oak);
        B(u-.068,-1.312,.161,u+.065,-1.197,.916,lead);
        for(const k of [-1,1]){
          const c=u+k*.579;
          B(c-.174,-1.514,.565,c+.177,-1.09,.626,oak);
          for(const y of [-1.487,-1.14]){
            B(c-.145,y,.167,c-.109,y+.035,.582,ink);B(c+.109,y,.167,c+.145,y+.035,.582,ink);
          }
        }
      }
    }
  }
  B(end,0,.165,d,.19,3.864,m);
  B(end+.397,-.072,.167,d-.503,.072,2.644,lead);
  B(end+.586,-.096,1.35,d-.664,-.067,2.407,ink);
  B(end+.286,-.421,2.697,d-.433,.056,2.789,zinc);
  for(let i=0;i<9;i++){
    const z=.197+.129*i;
    B(3.211,-2.126,z,22.49,-2.028,z+.115,fence);
    for(const u of [3.204,22.443])B(u,-2.108,z,u+.087,.042,z+.115,fence);
  }
  for(let i=0;i<=12;i++){
    const x=3.252+i*1.605;
    B(x-.039,-2.137,.144,x+.042,-2.006,1.417,ink);
  }
  B(3.186,-2.162,1.337,22.579,-1.982,1.417,lead);
}
export function lippincott(w,d,h,m,left,y){
  const c=1.84,a=w-c;
  clinic(a,h,m,[[3.288,4.974,'b'],[5.998,7.785,'b']],[2.986,a-.033]);
  B(.012,-.152,3.846,2.801,.107,h+.175,m);
  B(0,-.212,h+.115,2.839,.319,h+.256,lead);
  for(const x of [.504,1.318,2.13])B(x-.082,-.176,8.621,x+.082,-.148,8.797,ash);
  place(v(a,0),v(Math.SQRT1_2,Math.SQRT1_2),()=>{
    clinic(c*Math.SQRT2,h,m,[[.719,1.932,'s']]);
    B(1.076,-.077,7.913,1.547,.014,8.23,ash);
  });
  place(v(w,0),Y,()=>{
    patio(d,m);
    place(v(c,0),X,()=>{
      const windows=[[2.473,4.631,'d'],[5.923,7.725,'b'],[8.348,10.194,'b'],[11.773,13.724,'d'],[14.384,16.281,'d'],[17.485,19.26,'b'],[20.366,22.051,'b'],[23.638,25.798,'d']];
      clinic(d-c,h,m,windows,[.27,5.228]);
      for(const [a,r] of [[10.726,16.881],[22.615,d-c]]){
        B(a,-.111,h-.197,r,.28,h+.563,m);
        B(a-.042,-.168,h+.53,r+.032,.323,h+.621,cap);
        for(const x of [a+.12,r-.112])B(x-.092,-.148,3.89,x+.092,.014,h+.52,m);
      }
    });
  });
  block(left-2.149,y-22.576,left+.04,y-3.189);
  // Diagonal parapet, five-sided deck and glazed north light above stairs.
  const tar=mat(0x666562,.0214);
  B(.021,c,h-.174,w-.02,d,h,tar);
  B(.018,.007,h-.174,a,c,h,tar);
  tri(v(a,0,h),v(w,c,h),v(a,c,h),tar);
  B(0,0,h-.057,.183,d,h+.154,m);B(0,d-.154,h-.061,w,d,h+.13,m);
  place(v(a,0),v(Math.SQRT1_2,Math.SQRT1_2),()=>B(-.048,-.087,h-.067,c*Math.SQRT2+.07,.19,h+.086,cap));
  B(.284,.623,h,2.442,5.548,h+.265,lead);
  for(const s of [-1,1]){
    const side=(x,y)=>v(1.357+s*x,y,h+(x?.243:1.148));
    quad(side(1.055,.631),side(1.055,5.54),side(0,5.54),side(0,.631),glazing(-7));
    for(let j=0;j<=7;j++)rod(side(1.055,.643+j*.698),side(0,.643+j*.698),.034,zinc,5);
  }
  for(const y of [.64,5.537])tri(v(.318,y,h+.251),v(2.419,y,h+.251),v(1.357,y,h+1.147),glazing(-7));
  rooftopFittings(w,d,h,537);
}
export function wineRackUpper(w,z,h,m){
  const l=4.33,r=w-.458;
  panel(0,.706,0,z,h,m);panel(.706,3.499,0,z,z+.377,m);
  sash(.706,3.499,z+.377,h-.678,h,'f',m,ink,m,'office',570);
  panel(3.499,l,0,z,h,m);
  panel(l,r,0,z,z+.088,m);panel(r,w,0,z,h,m);
  sash(l,r,z+.088,h-.947,h,'r',m,ink,m,'studio',568,568);
  for(let j=0;j<=10;j++){
    const x=l+(r-l)*j/10;
    B(x-.035,.017,z+.101,x+.035,.187,h-.952,lead);
    if(j<10){
      const t=x+(r-l)/10;
      B(x,.028,z+1.064,t,.181,z+1.12,lead);
      B(x,.019,z+2.115,t,.178,z+2.169,ink);
    }
  }
  B(0,-.083,h-.052,w,.195,h+.119,cap);
  B(l-.051,-.038,h-.936,r+.051,.126,h-.853,cap);
}
