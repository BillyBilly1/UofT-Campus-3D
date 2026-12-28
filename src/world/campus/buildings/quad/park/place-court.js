// Wellesley sidewalk at 60–62. The stone wall steps in height from
// the driveway island to the terrace rail. Five dark treads face south.
import { M,B,v,segment,plate,quad,rod,pole,letters,brass,emitter } from '../../park-east/common.js';
import { traderSteps as stair } from '../../../../../simulation/campus/quad-park.js';
import { rail,curb,gasket } from './place-house.js';
import { fit } from './manufactured.js';
const course=new M(0xb7aa95,.0216),cap=new M(0xd0c6b4,.0214),shadow=new M(0x74675e,.0214),
  chip=new M(0xa79a86,.0216),joint=new M(0x918478,.0216),granite=new M(0x817469,.0214),
  glossy=new M(0x363539,.41),bronze=new M(0x514643,.46),line=new M(0x726964,.33),
  sign=new M(0x363332,.37),text=new M(0xd7d6d1,.34),dark=new M(0x292828,.4),
  warm=new M(0xffe2b2,1.56),earth=new M(0x3b362e,.0217),evergreen=new M(0x3d5433,.0217),
  leaf=new M(0x6d7748,.0217),flower=new M(0xa2a359,.0217),
  paving=new M(0xa49c92,.0222),drive=new M(0xb7afa7,.0214),lintel=new M(0x978c83,.0214),
  drain=new M(0x393b3a,.3),road=new M(0x68676c,.0213);
const floor=stair.base+stair.count*stair.rise;
export const trees=[
  [1263.127,22.329,.728,.761],[1276.293,20.794,.809,.821],
  [1291.613,20.347,1.124,.571],[1297.589,20.211,1.124,.51],
  [1254.938,30.52,.218,.837],[1252.464,53.169,.193,.759],
];
export const stones=[
  [1265.339,32.911,1.437,1.356],[1273.243,32.886,1.442,1.318],
  [1260.339,29.129,1.529,1.497],[1264.49,29.156,1.483,1.47],
];
function pitched(f,a,b,z,t,d){
  const n=Math.max(1,Math.round((t-z)/.214)),h=(t-z)/n;
  for(let i=0;i<n;i++){
    const row=z+i*h;
    const widths=i%3===0?[.341,.556,.337,.267,.719,.549]:i%3===1?
      [.691,.441,.313,.639,.529]:[.237,.431,.753,.338,.701];
    for(let j=0,x=a;x<b-.027;j++){
      const right=Math.min(b,x+widths[j%widths.length]);
      const l=x+.009,r=right-.008;
      const lo=row+.009,hi=row+h-.012;
      const front=d+(j%2?.055:.036);
      if(r-l>.039){
        const A=f.at(l+.011,lo+.013,front),C=f.at(r-.009,hi-.014,front+.011);
        const E=f.at(r-.007,lo+.007,front-.011),D=f.at(l+.007,hi-.009,front+.002);
        quad(A,D,C,E,j%4===2?chip:course);
        quad(D,f.at(l,hi,d),f.at(r,hi,d),C,cap);
        quad(f.at(l,lo,d),A,E,f.at(r,lo,d),joint);
        quad(A,f.at(l,lo,d),f.at(l,hi,d),D,shadow);
        quad(E,C,f.at(r,hi,d),f.at(r,lo,d),shadow);
      }
      x=right;
    }
  }
}
function wall(a,b,z,h,w=.341){
  const f=segment(a,b);
  f.ledge(0,f.width,z,h-.091,-w,.009,joint);
  pitched(f,0,f.width,z+.024,h-.117,.009);
  f.ledge(-.046,f.width+.046,h-.178,h-.104,-w-.004,.068,shadow);
  f.ledge(-.064,f.width+.067,h-.112,h,-w-.041,.113,cap);
  f.ledge(-.048,f.width+.051,h-.024,h+.018,-w-.021,.084,curb);
}
function planter(x,y,w,d,h){
  const l=x-w*.5,r=x+w*.5,b=y-d*.5,t=y+d*.5;
  wall([r,b],[l,b],.173,h,.239);
  wall([r,t],[r,b],.173,h,.239);
  wall([l,b],[l,t],.173,h,.239);
  wall([l,t],[r,t],.173,h,.239);
  B(l+.118,b+.119,.196,r-.122,t-.112,h-.092,earth);
}
function hedge(fine){
  pole(0,0,-.182,.291,.164,evergreen,6);
  if(!fine){
    pole(0,0,.156,.486,.498,evergreen,7,.328);
    return;
  }
  for(let i=0;i<11;i++){
    const a=i*2*Math.PI/11;
    const p=(r,z)=>v(r*Math.cos(a),r*Math.sin(a),z);
    rod(p(.283,.041),p(.322,.219),.16,evergreen,6,.247);
    rod(p(.322,.222),p(.236,.437),.246,i%3===0?leaf:evergreen,6,.119);
    rod(p(.241,.428),p(.103,.489),.09,evergreen,6,.117);
  }
}
function lowBed(fine){
  B(-.444,-.461,0,.463,.448,.227,leaf);
  if(!fine)return;
  for(let j=-2;j<3;j++)for(let k=-2;k<=2;k++){
    const a=v(j*.199,k*.193,.147),b=a.add(v(j*.031,k*.029,.122));
    rod(a,b,.133,evergreen,5,.145);
    rod(b,b.add(v(0,0,.069)),.123,flower,5,.031);
  }
}
function innerGardens(){
  planter(1264.555,21.169,7.641,8.151,.835);
  planter(1277.441,21.679,3.728,8.884,.928);
  planter(1280.804,22.014,2.148,4.993,1.366);
  for(const [x,y,w,d] of stones)planter(x,y,w,d,.793);
  for(const [x,y] of [[1260.339,29.129],[1264.49,29.156]]){
    B(x-.372,y-.434,.644,x+.384,y+.431,.935,granite);
    B(x-.343,y-.417,.921,x+.347,y+.439,.988,cap);
  }
}
function signage(){
  // The south-facing plank carries a three-line wordmark and the
  // address. The engraved flourish follows the lower edge of PLACE.
  const a=[1281.766,17.061],b=[1275.618,17.061],f=segment(a,b);
  wall(a,b,.183,.859,.457);
  B(1275.651,17.048,.859,1281.769,17.373,1.911,sign);
  B(1275.716,17.014,.908,1281.712,17.068,1.866,sign);
  const x=4.918;
  letters(f,'QUEENS',x,1.527,2.007,.246,.062,text);
  letters(f,'PARK',x,1.288,1.279,.217,.064,text);
  letters(f,'PLACE',x,1.119,.989,.145,.063,text);
  letters(f,'62 WELLESLEY STREET WEST',1.869,1.308,3.451,.174,.067,text);
  rod(f.at(x-.655,1.741,.067),f.at(x-.724,1.842,.067),.017,text,5);
  rod(f.at(x+.634,1.517,.066),f.at(x+.477,1.458,.067),.02,text,5);
  for(const h of [.979,1.032]){
    for(let j=0;j<31;j++){
      const p=k=>f.at(x+.604*Math.sin(Math.PI*2*k/31),h+.068*Math.sin(Math.PI*6*k/31),.069);
      rod(p(j),p(j+1),.009,text,4);
    }
  }
}
function poleLight(x,y,z){
  pole(x,y,z,z+.841,.109,rail,8,.082);
  pole(x,y,z+.819,z+4.219,.069,rail,8,.057);
  for(const t of [.068,.139,.754,.839,3.983,4.088]){
    pole(x,y,z+t,z+t+.067,.12,glossy,8);
  }
  pole(x,y,z+4.146,z+4.364,.093,glossy,8,.189);
  pole(x,y,z+4.368,z+4.916,.183,warm,8,.257);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const p=(r,t)=>v(x+r*Math.cos(a),y+r*Math.sin(a),z+t);
    rod(p(.183,4.367),p(.257,4.917),.018,rail,5);
  }
  pole(x,y,z+4.894,z+4.963,.289,glossy,9);
  pole(x,y,z+4.958,z+5.119,.288,rail,9,.102);
  pole(x,y,z+5.106,z+5.254,.051,glossy,8,.029);
  emitter(v(x,y,z+4.639),3.991,3,0xffdfb9);
}
function traderFlight(){
  const {l,r,start,tread,count,rise,base}=stair;
  const high=start+tread*count;
  B(l,high,.173,1299.834,22.361,floor,paving);
  B(1281.016,21.208,.169,l,22.462,floor,paving);
  for(let j=0;j<count;j++){
    const y=start+tread*j,h=base+rise*(j+1);
    B(l,y,.119,r,y+tread+.002,h,granite);
    B(l,y-.022,h-.048,r,y+tread,h,curb);
    B(l,y+.015,h-.007,r,y+.043,h+.006,dark);
  }
  for(const s of [-1,1]){
    const x=s<0?l:r,u=x+s*.269;
    const h=s<0?2.313:2.038;
    planter(u,start+1.655,.531,3.314,h);
    const a=v(x-s*.138,start+.076,base+1.063),b=v(x-s*.138,high+.252,floor+1.021);
    rod(a,b,.036,dark,7);
    rod(b,b.add(v(0,.416)),.036,dark,7);
    for(const p of [a,b])rod(p,p.add(v(s*.18,0,-.086)),.024,dark,6);
  }
  // Cast ashlar piers and welded rail on the eastern retaining wall.
  const a=r+.427,b=1299.834,y=17.271;
  wall([b,y],[a,y],base,1.177,.381);
  B(a,y,.175,b,high,1.003,shadow);
  for(let i=0;i<=4;i++){
    const u=a+(b-a)*i/4;
    planter(u,y+.162,.467,.479,2.146);
    if(i===4)break;
    const start=u+.187,end=u+(b-a)/4-.186;
    for(const h of [1.192,1.946,2.014])B(start,y+.138,h,end,y+.191,h+.054,gasket);
    const n=Math.ceil((end-start)/.144);
    for(let j=1;j<n;j++){
      const k=start+j*(end-start)/n;
      B(k-.016,y+.149,1.221,k+.015,y+.183,1.969,gasket);
    }
  }
  wall([1299.88,22.12],[1299.88,17.283],base,1.122);
  for(const u of [1291.617,1297.59]){
    B(u-.705,19.417,floor,u+.694,21.06,floor+.104,granite);
    for(let j=-8;j<=8;j++){
      const a=u+j*.076;
      B(a-.017,19.473,floor+.103,a+.017,21.019,floor+.143,dark);
    }
  }
}
function flow(){
  const seam=new M(0x796e61,.0222);
  for(const [x,y,r,t] of [[1252.369,16.297,1281.196,37.991],[1254.26,37.892,1266.221,61.698]]){
    B(x,y,.11,r,t,.194,paving);
  }
  // The turning lane is a dark inlaid rectangle, with two short arrows.
  for(const x of [1254.027,1268.791,1273.492])B(x,16.833,.194,x+.241,30.672,.203,seam);
  for(const y of [17.076,26.172,31.144])B(1255.117,y,.195,1274.327,y+.196,.204,seam);
  for(const x of [1257.714,1270.986]){
    const t=x<1260?-1:1;
    const y=x<1260?24.126:26.123;
    plate([[x-.147,y-1.342*t],[x+.149,y-1.342*t],[x+.156,y+.477*t],
      [x+.638,y+.27*t],[x,y+1.471*t],[x-.629,y+.262*t],[x-.13,y+.472*t]],.211,shadow);
  }
  for(const [x,y] of [[1257.732,17.142],[1270.667,17.02],[1268.184,35.4]]){
    B(x-1.451,y-.117,.194,x+1.454,y+.121,.209,drain);
    for(let j=0;j<26;j++)B(x-1.427+j*.109,y-.1,.209,x-1.419+j*.109,y+.101,.213,line);
  }
}
function lane(){
  B(1252.19,61.65,.097,1303.188,81.821,.175,road);
  B(1294.417,44.511,.093,1303.209,61.643,.175,road);
  B(1298.111,25.687,.093,1303.211,44.509,.175,road);
  B(1299.847,16.693,.103,1303.194,25.685,.177,paving);
  B(1252.151,16.673,.104,1254.292,61.664,.18,drive);
  for(const x of [1297.038,1301.862])B(x-.101,46.623,.174,x+.101,71.387,.214,curb);
  B(1252.662,66.952,.174,1294.357,67.171,.194,curb);
  for(const [x,y] of [[1296.972,63.11],[1298.931,29.743],[1258.622,62.35]]){
    B(x-.352,y-.309,.17,x+.356,y+.315,.187,drain);
    for(let k=0;k<6;k++)B(x-.31+k*.116,y-.297,.182,x-.295+k*.116,y+.298,.194,line);
  }
}
export function placeCourt(){
  lane();
  flow();
  innerGardens();
  signage();
  poleLight(1276.491,18.468,.805);
  poleLight(1288.273,18.893,floor);
  poleLight(1298.572,18.663,floor);
  traderFlight();
}
export function placeCourtOrders(){
  for(const x of [1265.339,1273.24])fit(hedge,v(x,32.91,.753),0,.904,1,46);
  for(const [x,y,n] of [[1261.66,18.661,6],[1261.667,23.312,5],[1276.204,22.16,3],
    [1276.214,24.587,3],[1280.76,21.91,1]]){
    for(let k=0;k<n;k++)fit(hedge,v(x+k*1.033,y,x>1279?1.224:x>1275?.807:.747),0,.972,1.054,39);
  }
  for(const x of [1262.114,1265.99,1267.198])fit(lowBed,v(x,19.643,.749),0,.914,.811,35);
  for(const y of [20.139,21.261,22.37,23.623])fit(lowBed,v(1278.187,y,.839),0,1,1,35);
}
