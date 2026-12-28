// 60 / 60A Wellesley West. The two lower commercial spaces wrap the
// tower. The traderTV sign is visible on both faces of the southwest
// corner in clip 25. A short blue canopy marks the eastern door.
import { M,B,v,segment,faces,quad,rod,pole,letters,emitter,aluminium } from '../../park-east/common.js';
import { rose,rowlock,returnBrick,rail,gasket,curb,matte } from './place-house.js';
import { traderSteps as steps } from '../../../../../simulation/campus/quad-park.js';
const brick=new M(0xa0604d,.0215),edge=new M(0x8b5242,.0215),cap=new M(0x503f3b,.33),
  glass=new M(0x8b9c9d,-6),frames=new M(0x4c403b,.47),
  curtain=new M(0x4f686b,.37927),shade=new M(0x7b8786,.0218),
  office=new M(0x4f565a,.37932),ceiling=new M(0xa6a6a4,.0214),
  carpet=new M(0x4e4945,.0218),blue=new M(0x1b4d83,.38),accent=new M(0x1e83af,.34),
  white=new M(0xeee7dd,1.22),red=new M(0xc1282a,.39),light=new M(0xfff1c8,1.26);
const floor=steps.base+steps.rise*steps.count,h=5.801;
const lowered=.196;
const west=segment([1281.036,21.947],[1281.036,29.052]);
const street=segment([1299.842,21.947],[1281.036,21.947]);
const wing=segment([1281.036,29.052],[1274.842,29.052]);
// Separate thin, round strokes on the blue portion, and a bold TV.
// Local sign coordinates run from the left of the word to the right.
const glyphs={
  t:[[[.34,.98],[.34,.196],[.407,.055],[.572,.017],[.863,.087]],[[.049,.713],[.803,.713]]],
  r:[[[.108,.011],[.108,.692]],[[.123,.438],[.261,.587],[.47,.702],[.716,.701],[.918,.599]]],
  a:[[[.091,.551],[.263,.674],[.551,.693],[.815,.599],[.881,.463],[.881,.018]],[[.859,.369],[.632,.399],[.331,.401],[.122,.335],[.047,.183],[.14,.053],[.387,.01],[.617,.072],[.883,.237]]],
  d:[[[.913,1.049],[.913,.024]],[[.873,.569],[.671,.693],[.358,.704],[.132,.605],[.041,.409],[.083,.187],[.278,.042],[.491,.018],[.707,.081],[.896,.241]]],
  e:[[[.089,.332],[.913,.332],[.853,.537],[.697,.674],[.368,.709],[.138,.612],[.059,.401],[.102,.161],[.314,.027],[.633,.011],[.863,.117]]],
};
function branding(f,x,w,d){
  const k=w/5.318;
  const at=(x0,y,q=0)=>f.at(x+w*.5-x0*k,4.141+y*k,d+q);
  f.ledge(x-w*.5,x+w*.5,4.128,4.181+1.3*k,d-.209,d,rail);
  const plaque=(a,b,z,t,q,m)=>f.panel(x+w*.5-b*k,x+w*.5-a*k,4.141+z*k,4.141+t*k,d+q,m);
  plaque(0,5.318,.008,1.304,.011,white);
  plaque(0,4.327,.007,1.312,.018,blue);
  plaque(3.742,5.027,.238,1.066,.034,red);
  const offsets=[.399,.738,1.119,1.532,1.993,2.424];
  let i=0;
  for(const c of 'trader'){
    const offset=offsets[i++];
    for(const row of glyphs[c]){
      const p=([a,b])=>at(offset+.384*a,.327+.634*b,.051);
      for(let j=0;j<row.length-1;j++)rod(p(row[j]),p(row[j+1]),.017*k,white,5);
    }
  }
  const line=(a,b,c,e)=>rod(at(a,b,.068),at(c,e,.068),.059*k,white,7);
  line(2.836,.946,3.226,.946);line(3.033,.945,3.033,.368);
  line(3.241,.942,3.427,.366);line(3.439,.366,3.647,.942);
  letters(f,'LIVE',x+w*.5-4.472*k,4.141+.479*k,.862*k,.345*k,d+.059,white);
  rod(at(3.908,.473,.037),at(3.908,.473,.083),.038*k,white,8);
}
function handle(f,x,z,d){
  rod(f.at(x,z+.796,d+.136),f.at(x,z+1.489,d+.136),.027,aluminium,8);
  for(const h of [.849,1.427])rod(f.at(x,z+h,d+.014),f.at(x,z+h,d+.167),.023,aluminium,6);
}
function returnDesk(f,l,r,z,d){
  f.ledge(l,r,z,z+.051,d-3.978,d+.221,carpet);
  f.ledge(l,r,z+2.49,z+2.579,d-4.148,d-.115,ceiling);
  f.panel(l,r,z+.031,z+2.614,d-4.093,office);
  const n=3;
  for(let j=0;j<n;j++){
    const x=l+.676+j*1.094;
    f.ledge(x-.511,x+.514,z+.781,z+.832,d-2.559,d-1.468,curb);
    for(const k of [-.364,.364])f.ledge(x+k-.047,x+k+.051,z,z+.779,d-2.28,d-1.624,frames);
    f.ledge(x-.322,x+.337,z+1.113,z+1.579,d-1.961,d-1.874,gasket);
    f.ledge(x-.029,x+.031,z+.822,z+1.124,d-2.004,d-1.956,rail);
    f.ledge(x-.238,x+.238,z+.894,z+1.196,d-2.512,d-2.367,shade);
    f.ledge(x-.232,x+.234,z+2.379,z+2.513,d-1.818,d-1.421,light);
  }
}
function bay(f,a,b,z,n,opening=false,covered=false){
  const r=a+.257,l=b-.257,plane=opening?-.491:-.317;
  const t=3.387;
  f.ledge(a,r,.128,h,-.71,.061,brick);
  f.ledge(l,b,.128,h,-.71,.061,brick);
  f.ledge(r,l,t,h,plane-.196,-.153,brick);
  f.ledge(r,l,4.746,h,-.366,.042,rose);
  f.ledge(r,l,4.674,4.747,-.253,.044,edge);
  f.ledge(a,b,h-.094,h+.003,-.262,.051,cap);
  if(!opening)f.ledge(r,l,.144,z+.163,plane-.094,-.093,rowlock);
  f.panel(r,l,z+.048,t,plane,glass);
  for(let j=0;j<=n;j++){
    const x=r+(l-r)*j/n;
    f.ledge(x-.033,x+.034,z+.023,t+.013,plane-.091,plane+.029,frames);
  }
  f.ledge(r,l,t-.125,t+.043,plane-.162,plane+.114,cap);
  if(opening){
    // Two central leaves. At 60A the landing is level with the drive.
    const u=(r+l)*.5,side=(l-r)/n;
    f.ledge(r,l,z+.012,z+.117,plane-.118,plane+.1,rail);
    f.ledge(r,l,z+2.142,z+2.257,plane-.082,plane+.044,rail);
    for(const k of [-1,1]){
      const x=u+k*.136;
      handle(f,x,z,plane);
      f.ledge(u+k*side-.046,u+k*side+.046,z+.116,z+2.289,plane-.085,plane+.123,frames);
      f.panel(x+k*.4-.231,x+k*.4+.223,z+1.251,z+1.279,plane+.009,shade);
    }
    f.panel(r,l,z,t,plane-3.577,office);
    f.ledge(r,l,z-.009,z+.012,plane-3.684,.671,carpet);
    f.ledge(u-1.297,u+1.26,z+2.184,z+2.34,plane-2.671,plane-2.552,rail);
    for(const k of [-1,0,1]){
      const x=u+k*1.186;
      f.ledge(x-.064,x+.063,z,z+2.207,plane-2.662,plane-2.568,frames);
    }
    f.panel(u-1.188,u+1.188,z+.118,z+2.182,plane-2.586,glass);
    f.ledge(u-.452,u+.45,t-.154,t-.052,plane-1.987,plane-1.783,light);
    emitter(f.at(u,t-.296,plane-1.376),3.407,8,0xf9e3bc);
  }else{
    f.ledge(r,l,z+.067,z+.242,plane-.073,-.021,rail);
    if(covered){
      f.panel(r,l,z+.149,t,plane-.522,curtain);
      for(let j=1;j<19;j++){
        const q=r+(l-r)*j/19;
        f.panel(q-.028,q+.019,z+.196,t-.083,plane-.403,shade);
      }
    }else returnDesk(f,r,l,z,plane);
  }
}
function security(f,x){
  const p=f.at(x,4.171,.047),q=f.at(x+.118,3.941,.292);
  rod(p,q,.044,rail,6);
  rod(q,q.add(v(0,0,-.119)),.13,aluminium,8);
  rod(q.add(v(0,0,-.131)),q.add(v(0,0,-.195)),.091,gasket,8,.034);
}
function envelopes(){
  const a=0,b=6.342,c=12.591,d=street.width;
  bay(street,a,b,floor,4,true);
  bay(street,b,c,floor,5);
  bay(street,c,d,floor,5,false,true);
  branding(street,(c+d)*.5,5.535,.089);
  bay(west,0,west.width,floor,5,false,true);
  branding(west,west.width*.5,5.593,.097);
  security(street,c);
  security(street,b);
  const blueHood=segment([1298.648,21.883],[1294.666,21.883]);
  const p=(x,z,d)=>blueHood.at(x,z,d);
  const a1=p(0,4.161,.015),b1=p(blueHood.width,4.161,.017);
  const a2=p(0,3.848,.724),b2=p(blueHood.width,3.848,.724);
  quad(b2,a2,a1,b1,accent);quad(b1,a1,a2,b2,blue);
  blueHood.ledge(0,blueHood.width,3.73,3.856,.688,.739,accent);
  blueHood.ledge(-.071,blueHood.width+.076,4.117,4.269,-.117,.093,aluminium);
  for(const k of [0,blueHood.width])rod(p(k,3.194,.018),p(k,3.799,.691),.024,rail,6);
  bay(wing,0,wing.width,lowered,4,true);
  const bay60a=segment([1274.842,29.052],[1274.842,37.883]);
  bay(bay60a,0,4.438,lowered,3,false,true);
  bay(bay60a,4.438,bay60a.width,lowered,3,false,true);
  const east=segment([1298.128,44.511],[1298.128,25.677]);
  east.ledge(0,east.width,.034,h,-.358,.017,returnBrick);
  for(const [x,w] of [[.644,3.816],[5.387,3.523],[12.319,4.486]]){
    east.ledge(x,x+w,.335,3.629,.014,.068,gasket);
    for(let i=0;i<18;i++)east.ledge(x+.091,x+w-.091,.41+i*.162,.463+i*.162,.03,.107,rail);
    east.ledge(x-.176,x+w+.175,3.626,3.794,.026,.389,cap);
  }
  east.ledge(9.437,11.234,.163,2.729,.009,.079,rail);
  east.ledge(9.541,11.13,.263,2.621,.069,.104,frames);
  handle(east,9.913,.177,.121);
  B(1299.654,21.993,1.006,1299.854,25.693,h,brick);
  B(1298.061,25.418,1.006,1299.834,25.693,h,brick);
  B(1298.06,22.007,h-.163,1299.822,25.641,h,matte);
  B(1294.523,37.422,.114,1298.147,44.533,h-.08,brick);
}
function upper(){
  const z=h-.076;
  const p=[
    [1281.036,21.947],[1281.036,29.052],[1274.842,29.052],[1274.842,37.842],
    [1294.57,37.842],[1294.57,44.511],[1298.126,44.511],[1298.126,25.677],
    [1299.842,25.677],[1299.842,21.947],
  ];
  B(1274.81,29.031,z-.194,1298.16,37.323,z,matte);
  B(1281.067,22.068,z-.242,1298.151,29.039,z,matte);
  for(let j=0;j<17;j++){
    const x=1281.351+j*1.019;
    B(x-.021,22.177,z-.043,x+.018,37.291,z+.027,curb);
  }
  faces(p,f=>{
    f.ledge(0,f.width,z,h+.077,-.223,.052,brick);
    f.ledge(-.035,f.width+.021,h+.051,h+.123,-.249,.07,cap);
  });
  // Raised planting strip and twin jogs at the front edge.
  const turns=[[1281.449,23.833],[1283.022,23.844],[1284.083,22.91],[1286.286,22.94],
    [1287.379,23.937],[1289.441,23.947],[1290.269,22.983],[1292.312,22.989],
    [1293.614,23.98],[1297.904,24.027]];
  for(let j=1;j<turns.length;j++){
    const f=segment(turns[j],turns[j-1]);
    f.ledge(-.043,f.width+.054,z,h+.258,-.743,.031,curb);
    f.ledge(-.025,f.width+.031,h+.241,h+.329,-.781,.077,rail);
  }
  B(1275.238,30.151,z-.071,1297.666,31.025,h+.211,cap);
  B(1275.266,30.219,h+.207,1297.601,30.962,h+.336,curb);
}
export function trader(){envelopes();upper();}
