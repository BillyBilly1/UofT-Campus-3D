// 344 Bloor W #102. The shop confirms the move and position beside Zaad.
// The crown follows the shop's gold and black identity. The original
// layout and stations inside the narrow unit are estimates.
import {B,v,Y,place,quad,panel,rod,zinc,lead,brass,cream,pair} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,walnut,maple,jade,luminous,bar,disc,loop,globe,frame,millwork} from './shop-millwork.js';
import {schedule} from './shop-plans.js';
import {card,bottle,plant,counter,register} from './shop-room.js';

const gold=colour(0xf6ca65,1.18),mahogany=colour(0x6a3226,.43),leather=colour(0x41231d,.36);
const porcelain=colour(0xf4f2e7,.34),leaf=colour(0x064432,.24);

function crown(x,y,z,r){
  const at=(u,h)=>v(x+u*r,y,z+h*r);
  for(const s of pair){
    for(const [a,b] of [[.77,.63],[.49,.71]]){
      const point=j=>{
        const t=j*Math.PI/14;
        return at(s*(a*.55-a*.55*Math.cos(t)),b*Math.sin(t)+.18-.12*j/14);
      };
      for(let j=0;j<14;j++)rod(point(j),point(j+1),.036*r,gold,6);
      rod(point(14),at(s*.532,-.414),r*.034,gold,6);
    }
    rod(at(.495*s,-.414),at(.213*s,-.414),r*.039,gold,5);
    disc(x+s*.426*r,y-.006,z+r*.76,.057*r,gold,10);
  }
  rod(at(0,.86),at(0,-.426),.04*r,gold,6);
  for(const t of [-.427,-.523,-.632])rod(at(-.597,t),at(.597,t),r*.037,gold,6);
  disc(x,y-.009,z+r*.894,.083*r,gold,11);
  for(let k=-2;k<=2;k++)disc(x+k*.21*r,y-.014,z-.527*r,r*.044,ebony,4);
}
export function dukeSign(p,y,z){
  const {a,b,head:s,h,mid:x,w}=p;
  frame(a+.074,b-.074,y-.021,s+.065,h-.091,.014,brass);
  const q=x+w*.089;
  type('DUKE',q,y-.109,z+.094,w*.475,.328,gold,3,.089,brass,0,.128);
  type('BARBER SHOP',q,y-.065,z-.205,w*.555,.093,porcelain,1,.053,lead,0,.143);
  crown(a+w*.162,y-.062,z,.359);
  for(const u of [a+.321,b-.319]){
    rod(v(u,.043,h+.091),v(u,-.616,h+.172),.017,ebony,6);
    rod(v(u,-.616,h+.172),v(u,-.681,h+.081),.021,ebony,6);
    bar(u,-.681,h+.003,.083,.089,metal,8,.048);
    bar(u,-.681,h-.013,.021,.068,luminous,9);
  }
  // A continuous helical pole and silver end caps at the divider.
  const u=b-.141;
  for(const h of [1.529,2.51]){
    rod(v(u,.044,h),v(u,-.298,h),.019,lead,6);
    bar(u,-.298,h-.047,.094,.114,zinc,12);
    globe(u,-.298,h+(h>2?.051:-.051),.081,brass,10);
  }
  const point=(i,j)=>{
    const theta=i*Math.PI/4+j*Math.PI/9;
    return v(u+.092*Math.sin(theta),-.298+.092*Math.cos(theta),1.57+j*.891/52);
  };
  const red=colour(0xcd2739,.44),blue=colour(0x1c4070,.41);
  for(let i=0;i<8;i++)for(let j=0;j<52;j++)
    quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),[red,red,bone,bone,blue,blue,bone,bone][i]);
}
function chair(x,y){
  bar(x,y,.185,.064,.334,metal,16,.309);
  bar(x,y,.247,.047,.296,zinc,16,.231);
  bar(x,y,.284,.377,.078,zinc,10);
  bar(x,y,.408,.247,.108,ebony,10);
  B(x-.309,y-.291,.607,x+.309,y+.291,.678,zinc);
  B(x-.304,y-.297,.679,x+.304,y+.297,.827,mahogany);
  B(x-.287,y+.234,.792,x+.287,y+.342,1.39,leather);
  for(let j=0;j<7;j++){
    const u=x-.248+j*.083;
    B(u-.036,y+.206,.875,u+.036,y+.244,1.332,mahogany);
    bar(u,y+.219,.87,.465,.038,mahogany,7);
  }
  bar(x,y+.297,1.387,.174,.025,zinc);
  B(x-.192,y+.194,1.491,x+.192,y+.332,1.642,mahogany);
  for(const s of pair){
    const u=x+s*.323;
    for(const k of pair)bar(u,y+.218*k,.63,.371,.023,zinc);
    B(u-.05,y-.26,.956,u+.05,y+.281,1.036,leather);
    rod(v(x+.244*s,y-.213,.677),v(x+.244*s,y-.526,.431),.019,zinc,7);
  }
  B(x-.265,y-.641,.394,x+.265,y-.441,.438,metal);
  for(let i=0;i<6;i++)B(x-.237,y-.619+i*.031,.437,x+.237,y-.602+i*.031,.446,lead);
}
function station(x,y){
  B(x-.748,y,.235,x+.744,y+.062,2.611,walnut);
  frame(x-.522,x+.522,y-.083,1.082,2.452,.044,brass);
  panel(x-.479,x+.479,y-.033,1.132,2.404,colour(0x829ca2,.47));
  for(const s of pair){
    bar(x+s*.591,y-.039,1.344,.888,.031,luminous,8);
    for(const z of [1.322,2.202])bar(x+s*.591,y-.039,z,.062,.045,brass);
  }
  for(let i=0;i<4;i++){
    const z=.271+.175*i;
    B(x-.731,y-.402,z,x+.722,y+.023,z+.167,leather);
    B(x-.111,y-.438,z+.077,x+.111,y-.399,z+.092,brass);
  }
  B(x-.768,y-.459,.974,x+.776,y+.048,1.058,cream);
  for(let j=0;j<4;j++)bottle(x-.573+.103*j,y-.224,1.058,.192+j*.014,j%2?jade:mahogany);
  bar(x+.398,y-.276,1.058,.109,.079,metal);
  for(let i=0;i<5;i++)rod(v(x+.398,y-.261,1.116),v(x+.342+i*.032,y-.317,1.282),.011,brass,5);
  B(x+.094,y-.349,1.058,x+.179,y-.213,1.093,ebony);
  for(let j=0;j<6;j++)B(x+.096+.014*j,y-.367,1.082,x+.103+.014*j,y-.342,1.093,zinc);
}
// Two adjacent leases preserved in one review unit. The survey found the
// former tea shop closed, but its exterior unchanged in both years.
function formerTea(a,b,h){
  const p=schedule(a,b,{name:'CUPPA TEA',colour:0x064432,accent:0xf3efe1,door:.877,detail:'vacant'},344,h);
  millwork(p);
  const {head:s,mid:c,w,l,d,sill}=p;
  B(a+.006,-.074,s,b-.007,.412,h,cream);
  B(a+.134,-.28,s+.067,b-.143,.013,h-.067,leaf);
  const z=(h+s)/2;
  disc(a+.665,-.293,z,.342,bone,29);
  loop(a+.665,-.311,z,.267,.011,jade,23);
  B(a+.575,-.322,z-.131,a+.755,-.312,z+.099,jade);
  rod(v(a+.665,-.317,z+.043),v(a+.721,-.317,z+.206),.014,jade,5);
  type('CUPPA TEA',a+w*.471,-.331,z+.017,w*.495,.324,bone,1,.05);
  type('Drinks & Pastries',a+w*.344,-.307,z-.218,w*.232,.067,bone,2,.024);
  type('HONG KONG',b-.897,-.311,z+.066,1.061,.114,bone,1,.031);
  type('INSPIRED',b-.899,-.311,z-.129,.907,.113,brass,1,.031);
  // Empty retail shell, sockets, blinds, bare service bar. No live lamps.
  B(a+.023,.104,.127,b-.023,5.61,.182,lead);
  B(a+.023,.104,s,b-.023,5.61,s+.091,lead);
  for(const x of [a+.036,b-.091])B(x,.115,.175,x+.054,5.611,s+.032,cream);
  B(a+.023,5.517,.175,b-.023,5.61,s+.021,metal);
  counter(a+.27,b-1.286,3.522,1.153,jade,cream,'panel');
  for(const t of [a+.923,c,b-.791]){
    B(t-.449,2.41,s-.053,t+.449,2.526,s,lead);
    B(t-.115,5.496,.392,t+.115,5.532,.481,bone);
  }
  const [[u,vv,n]]=p.windows;
  for(let j=0;j<2;j++){
    const q=u+(vv-u)*j/n;
    const base=sill+.079+j*.164;
    B(q+.046,.214,base,q+(vv-u)/n-.052,.239,s-.043,colour(0xd1ccbd,.43));
    B(q+.042,.177,base-.011,q+(vv-u)/n-.043,.237,base+.024,zinc);
  }
  const q=l-.599;
  panel(q-.416,q+.449,.234,sill+.025,2.227,jade);
  for(const dx of [-.16,.135]){
    const t=q+dx;
    B(t-.114,.202,sill+.191,t+.114,.227,sill+.734,dx<0?maple:cream);
    B(t-.122,.191,sill+.731,t+.122,.224,sill+.805,ebony);
    disc(t,.178,sill+.473,.083,leaf,14);
  }
  B(p.axis-.149,d-.046,1.34,p.axis+.147,d-.014,1.524,cream);
  type('CLOSED',p.axis,d-.055,1.441,.239,.044,ebony,1,.009);
}
export function duke(p){
  formerTea(p.b,p.teaEnd,p.h);
  const {a,b,axis,windows,head}=p;
  const [[l,r]]=windows;
  station(a+.996,5.885);
  station(b-.986,5.885);
  chair(a+.993,4.395);
  chair(b-.993,4.395);
  place(v(b-.18,2.541),Y.scale(-1),()=>{
    station(0,0);
    chair(0,-1.426);
  });
  const u=(l+r)*.5;
  counter(l+.121,r-.176,.453,1.072,walnut,ebony,'slat');
  register(u-.207,.554,1.072);
  for(let j=0;j<4;j++){
    const x=r-.301-.094*j;
    bar(x,.597,1.072,.141,.038,j%2?jade:ebony,8);
    bar(x,.597,1.213,.017,.039,brass,8);
  }
  card(l+.227,.497,1.072);
  plant(a+.385,1.884,.187,1.142,metal);
  for(const x of [u-.479,u+.481]){
    bar(x,.736,2.331,head-2.303,.013,brass,5);
    globe(x,.736,2.25,.117,luminous,9);
  }
  type('102',axis,p.d-.08,2.134,.221,.088,porcelain,3,.018);
  type('CUTS & SHAVES',u,.091,1.862,(r-l)*.711,.126,porcelain,3,.019);
}
