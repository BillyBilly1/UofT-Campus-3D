// Secondary elevation and wings on Breadalbane, City 239495, fig. 6.
// The blind wall to the rear of the dining room belongs to the high
// mansard envelope. The narrower kitchen wing ends in the open coach yard.
import { B,M,X,Y,Z,v,rod,panel,tri,quad,place,face,group,plate,grille,span,
  lead,ash,cream,zinc,iron,brass,lamp } from '../../axis-north/fabric.js';
import { elevation,sash,cooler,exhaust } from './assembly.js';
import { fryMain,breadWing,breadKitchen,fryRailing } from './breadalbane-site.js';
import { studio,slats } from './suites.js';
import { narrow,lowerSash,hood,services,rainPipe,brownstone,back,light,red,workshop,
  roofMembrane,chimney,steelDoor,conduit,duct,coal } from './st-luke-craft.js';
const stucco=new M(0xa1988d,.0214),mortar=new M(0x968e82,.0216),lime=new M(0xc7bdb1,.0216);
const wall=new M(0x81786d,.0231),wallEdge=new M(0x786e61,.0231),marl=new M(0x867d66,.0231);
const brick=new M(0x77483a,.0231),crimson=new M(0x6e292d,.346),shade=new M(0x211d21,.313);
const painted=new M(0x736661,.334),tin=new M(0x7e776e,.386),roof=new M(0x634e43,.0219);
const timber=new M(0x573c2a,.0218),sashWhite=sash([],lime,[.536],[0,.037,.487]);
const z=10.654,h=7.672,k=4.914;
function archedWindow(fit,x,y,t,r,sash,interior){
  lowerSash(fit,x,r*2,y,t,sash,mortar,interior);
  hood(x,r+.074,t-.055,.087,lime,.092,.232,11);
  B(x-r-.066,-.071,t-.014,x+r+.061,.095,t+.143,lime);
  B(x-r-.121,-.116,y-.111,x+r+.091,.136,y-.018,lime);
}
function stack(w,fit,base,top,m,windows,slope=false){
  let end=0;
  if(slope){
    end=1.473;
    panel(0,end,0,base,7.881,m);
    tri(v(0,0,7.881),v(end,0,7.881),v(end,0,z),m);
    rod(v(.041,-.013,7.903),v(end,-.016,z+.037),.082,mortar,5);
  }
  for(const [u,r,z,t,frame,room]of windows){
    panel(end,u-r,0,base,top,m);panel(u-r,u+r,0,base,z,m);
    archedWindow(fit,u,z,t,r,frame,room);
    panel(u-r,u+r,0,t,top,m);end=u+r;
  }
  panel(end,w,0,base,top,m);
}
function highReturn(w,fit){
  B(2.156,.003,.088,w,.201,4.165,wall);
  B(2.149,-.021,.117,w,.106,.439,wallEdge);
  B(2.231,-.036,.854,3.887,.056,2.391,stucco);
  B(4.811,-.039,1.647,5.447,.063,2.843,lime);
  for(const x of [3.719,6.777,9.287]){
    B(x-.097,-.108,2.373,x+.101,.076,2.548,lead);
    rod(v(x,-.053,2.461),v(x,-.324,2.617),.026,iron,6);
    rod(v(x,-.319,2.617),v(x,-.325,2.503),.089,iron,10,.128);
    rod(v(x,-.327,2.511),v(x,-.327,2.472),.081,lamp,8);
  }
  B(2.212,-.077,3.647,w,.121,3.791,mortar);
  B(2.204,-.119,3.781,w,.19,3.858,lime);
  B(-.044,-.15,4.028,2.438,.191,4.257,lime);
  B(-.104,-.212,4.194,2.529,.198,4.313,cream);
  B(-.106,-.126,4.283,2.481,.226,4.386,tin);
  stack(w,fit,4.162,7.172,wall,[
    [1.219,.361,4.546,6.277,sashWhite,slats],
    [3.344,.37,4.376,6.137,sashWhite,studio],
    [6.694,.379,4.385,6.141,sashWhite,slats],
    [9.741,.376,4.363,6.092,sashWhite,studio],
  ]);
  stack(w,fit,7.172,z,wall,[
    [3.356,.354,7.403,9.193,narrow,slats],
    [6.738,.359,7.41,9.205,narrow,studio],
    [9.729,.366,7.378,9.182,narrow,slats],
  ],true);
  // Cut the upper piece of the gable back to the pitched slate. A
  // separate triangular cheek supports the stepped end-wall coping.
  B(1.489,-.067,9.741,w,.174,9.816,wallEdge);
  B(1.629,-.07,z-.142,w,.124,z+.197,wall);
  B(1.609,-.129,z+.181,w+.047,.166,z+.273,ash);
  for(const x of [4.956,8.967]){
    B(x-.472,-.041,z-.416,x+.388,.71,z+.936,wallEdge);
    B(x-.481,-.104,z+.917,x+.431,.779,z+.974,mortar);
    B(x-.533,-.16,z+.96,x+.499,.817,z+1.057,lime);
  }
  // At the corner the bracketed architrave turns a short distance
  // before the horizontal row of simpler window heads takes over.
  B(.002,-.072,4.36,.293,.079,7.683,wallEdge);
  for(const a of [6.523,6.857,7.221,7.382,7.593]){
    B(-.092,-.146,a,1.96,.111,a+.092,a>7?lime:mortar);
  }
  for(let j=0;j<6;j++)B(j*.307+.103,-.204,7.262,j*.307+.267,.106,7.558,stucco);
  for(const [l,b,t] of [[4.698,4.711,6.897],[5.037,4.673,6.711],[5.688,5.267,6.909]]){
    rod(v(l,-.117,b),v(l,-.113,t),.033,lead,6);
    B(l-.077,-.154,b+.293,l+.067,.025,b+.558,lead);
    B(l-.097,-.191,t-.31,l+.112,.018,t-.011,ash);
  }
  rod(v(4.711,-.079,4.727),v(5.708,-.08,5.301),.033,lead,6);
  B(w-.331,-.167,.217,w+.131,.051,3.661,crimson);
  B(w-.268,-.193,.311,w+.196,-.081,2.657,back);
  rainPipe(w-.739,.589,7.52);
}
function oldWing(w,fit){
  B(-.012,.048,.093,w,.277,3.796,wall);
  B(.008,-.051,.094,w+.021,.15,.437,wallEdge);
  for(const [u,r]of [[.584,.686],[3.676,.52],[6.742,.563]]){
    B(u-r,-.089,.399,u+r,.339,3.148,crimson);
    B(u-r+.089,-.11,.649,u+r-.12,.087,2.895,shade);
    panel(u-r+.14,u+r-.141,-.122,.684,2.836,light);
    hood(u,r+.03,3.036,.113,mortar,.12,.227,9);
    B(u-r+.049,-.146,.442,u+r-.043,.05,.624,timber);
    B(u-r+.041,-.149,2.847,u+r-.058,.041,3.001,timber);
  }
  B(-.037,-.076,3.641,w,.152,3.773,mortar);
  B(-.044,-.124,3.749,w+.019,.176,3.86,lime);
  stack(w,fit,3.778,h,wall,[
    [1.254,.362,4.233,6.116,narrow,slats],[3.796,.346,4.291,6.102,narrow,studio],
    [6.519,.354,4.32,6.122,narrow,studio],
  ]);
  for(const [a,b,d,m]of [[6.996,7.089,.037,wallEdge],[7.188,7.358,.091,mortar],
    [7.339,7.484,.137,stucco],[7.456,7.687,.196,lime],[7.671,7.744,.241,tin]]){
    B(-.027,-d,a,w+.029,.176,b,m);
  }
  for(let i=0;i<21;i++)B(.159+i*.366,-.113,7.076,.328+i*.366,.139,7.243,marl);
  rainPipe(7.699,.411,7.579);
}
function service(){
  const [a,b,c,d,e,g]=breadKitchen;
  span(c,d,w=>{
    B(.001,.018,.113,w,.128,k,wall);
    steelDoor(1.956,1.063,2.363,.242,iron,true);
    services(.696,1.266);
    grille(1.274,2.811,-.096,3.273,4.326,lead);
    B(.002,-.023,k-.273,w,.256,k+.306,wall);
    B(-.049,-.093,k+.297,w+.047,.327,k+.418,lime);
  });
  span(e,g,w=>{
    B(-.019,.018,.111,w,.218,k,brick);
    steelDoor(3.846,1.199,2.481,.26,lead);
    rainPipe(w-.303,.392,k);
    grille(.703,2.398,-.097,2.763,3.917,lead);
    for(const x of [.387,2.854,w-.954])B(x-.093,-.119,.113,x+.092,.109,k+.069,red);
  });
  span(d,e,w=>{
    B(0,.009,.097,w,.186,k,marl);
    services(w/2,1.511);
  });
  span(b,c,w=>{
    B(.004,.051,.087,w,.219,k,wall);
    B(.027,-.106,k-.286,w+.006,.196,k+.301,wall);
    B(-.073,-.171,k+.287,w+.082,.239,k+.409,lime);
    B(.169,-.073,.141,w-.118,.076,2.868,timber);
    for(let i=0;i<18;i++)B(.204+i*.231,-.129,.136,.232+i*.231,.071,2.884,shade);
    B(.211,-.191,2.872,w-.168,.058,2.981,lead);
  });
  span(g,a,w=>panel(0,w,0,.086,k,wallEdge));
  roofMembrane(breadKitchen,k,roof);
  B(1531.951,-124.666,k-.081,1533.834,-122.634,k+.822,lead);
  B(1531.787,-124.819,k+.811,1533.932,-122.52,k+.932,zinc);
  duct([[1532.171,-122.914],[1531.081,-122.914],[1531.081,-121.689]],k+.073,.391,.349);
  exhaust(1532.687,-119.89,k,.319,.72);
  grilleOnWall();
}
function grilleOnWall(){
  span(breadWing[2],breadWing[3],w=>{
    panel(0,w,0,k-.156,h,marl);
    B(-.003,-.057,h-.193,w+.02,.117,h+.274,wallEdge);
    B(-.058,-.109,h+.261,w+.065,.219,h+.366,tin);
    grille(.962,2.199,-.143,5.514,6.317,iron);
    grille(4.254,5.414,-.15,5.413,6.764,iron);
    for(const x of [3.152,7.571])B(x-.276,-.249,k-.08,x+.227,.164,h+.274,lead);
  });
}
function patio(){
  for(const [a,b] of fryRailing)span(a,b,w=>{
    const n=Math.max(1,Math.round(w/1.61));
    for(let i=0;i<=n;i++){
      const x=w*i/n;
      B(x-.036,-.039,.169,x+.038,.042,1.352,iron);
      B(x-.059,-.058,1.34,x+.058,.058,1.379,lead);
      B(x-.076,-.062,.168,x+.072,.077,.237,iron);
    }
    for(const t of [.336,1.256]){
      B(0,-.033,t,w,.038,t+.052,shade);
    }
    // Narrow welded mesh infill follows the shallow forecourt.
    const bars=Math.ceil(w/.163);
    for(let j=1;j<bars;j++)B(w*j/bars-.006,-.005,.354,w*j/bars+.006,.011,1.294,iron);
  });
  span([1538.29,-116.039],[1535.481,-116.035],w=>{
    const p=[v(0,0,2.351),v(w,0,2.351),v(w,1.142,2.351),v(0,1.142,2.351)];
    const a=v(1.071,.537,3.071),b=v(1.785,.537,3.071);
    tri(p[0],p[1],a,shade);tri(a,p[1],b,shade);
    tri(p[1],p[2],b,shade);tri(p[2],p[3],b,shade);
    tri(p[3],a,b,shade);tri(p[3],p[0],a,shade);
    for(const point of p){
      rod(v(point.x,point.y,.173),point,.027,iron,7);
      rod(point,point.x<1?a:b,.019,tin,6);
    }
    B(0,-.052,2.149,w,.032,2.365,shade);
    B(0,-.069,2.149,w,.018,2.175,tin);
  });
}
function highRoof(){
  const [a,b,c,d]=fryMain;
  const e=[1552.268,-126.295],r=[1552.097,-117.368];
  roofMembrane([e,r,c,d],z,roof);
  const westernCap=(l,r,base,t,m,high)=>span(l,r,w=>{
    panel(0,w,0,base,t,m);
    B(.016,-.086,t-.081,w+.022,.068,t+high,m);
    B(-.037,-.144,t+high,w+.052,.157,t+high+.118,ash);
  });
  span(d,a,w=>{
    const neck=w-1.48;
    panel(0,neck,0,7.391,z,wallEdge);
    panel(neck,w,0,7.391,7.887,wallEdge);
    tri(v(neck,0,7.887),v(w,0,7.887),v(neck,0,z),wallEdge);
    rod(v(neck,-.024,z+.064),v(w,-.024,7.892),.083,mortar,5);
    B(.016,-.086,z-.081,neck+.022,.068,z+.284,wallEdge);
    B(-.037,-.144,z+.284,neck+.052,.157,z+.392,ash);
  });
  elevation(c,d,(w,fit)=>{
    stack(w,fit,h-.183,z,wallEdge,[
      [2.057,.362,8.236,9.829,narrow,slats],[5.391,.391,8.214,9.811,narrow,studio],
      [7.644,.358,8.19,9.821,narrow,slats],
    ]);
    B(.006,-.092,z-.114,w+.041,.174,z+.248,wall);
    B(-.024,-.137,z+.208,w+.072,.194,z+.316,lime);
    rainPipe(4.622,h+.368,z+.17);
  });
  for(const [x,y,t]of [[1546.177,-118.634,.974],[1546.241,-119.691,.784],
    [1546.412,-120.686,1.088],[1546.58,-121.759,.861]]){
    B(x-.422,y-.392,z,x+.431,y+.381,z+.231,lead);
    exhaust(x,y,z+.156,.224,t);
  }
  cooler(1545.817,-125.381,z,1.225,1.584,.876,1);
  for(const x of [1547.723,1549.034,1550.373,1551.536])B(x,-126.131,z,x+.026,-117.851,z+.022,lead);
  B(1543.019,-125.194,z,1544.211,-121.134,z+.221,lead);
  B(1543.081,-125.034,z+.208,1544.143,-121.224,z+.274,tin);
  chimney(1549.971,-126.097,z,1.093,.447,.786,wall,2);
  roofMembrane(breadWing,h,new M(0x5c5653,.0219));
  westernCap(breadWing[3],d,7.273,h,marl,.148);
  cooler(1535.078,-125.275,h,1.516,1.409,.824,1);
  B(1535.667,-119.883,h,1540.017,-117.879,h+.172,lead);
  B(1535.741,-119.814,h+.149,1539.914,-117.941,h+.256,tin);
  duct([[1541.776,-124.457],[1541.776,-121.938],[1536.498,-121.938]],h+.102,.373,.44);
  duct([[1541.932,-125.44],[1537.473,-125.44],[1537.473,-124.787]],h+.091,.472,.418);
  conduit(1535.058,-121.087,1540.694,-120.854,h+.191,.101);
  conduit(1536.007,-121.384,1541.785,-124.843,h+.252,.093);
}
export function breadNorth(){
  group('布雷德奥尔本街北立面与后厨 · North return and rear wing of 526–528 Yonge');
  const [,a,b]=fryMain;
  elevation(a,b,highReturn);
  elevation(breadWing[1],breadWing[2],oldWing);
  service();patio();highRoof();
}
