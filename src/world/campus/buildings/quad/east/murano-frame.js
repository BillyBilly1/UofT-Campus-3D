// The flush, finely divided side elevations are quite unlike the
// silver-backed balcony walls. The lower line of hoppers is confined
// to bedroom windows. Balcony doors run almost to the floor.
import { B,M,v,X,Y,Z,rod,face,quad,panel,lead,ash,zinc,cream,iron } from '../../axis-north/fabric.js';
import { vision,spandrel } from '../../../../../engine/materials/solar-control.js';
import { roomLight,room,study,living } from './assembly.js';
import { slats,studio,dining } from './suites.js';
const frame=new M(0x556067,.433),silver=new M(0xa9b0ac,.428),channel=new M(0x354149,.439);
const seal=new M(0x253137,.387),tinted=new M(0x9daab0,vision),cool=new M(0xb3c6c8,-8);
const pale=new M(0xa1b7ba,-7),water=new M(0x97adb0,spandrel),jade=new M(0xb5c8cc,-8);
const cement=new M(0xa29f94,.0214),glassEdge=new M(0xb7c2bd,.464),soffit=new M(0x817e75,.0214);
const pearl=new M(0xb5b9b9,.427),linen=new M(0xd2c8b7,.0212),night=new M(0x414851,.0212);
const amber=new M(0xf5e2ae,1.134),umber=new M(0x7b6150,.0218),recess=new M(0x686461,.415);
function continental(fine){
  // Bedroom across the full width of the short Quarzi return.
  panel(-.913,.314,.761,.165,.562,linen);
  panel(.367,.698,.469,.094,.416,umber);
  panel(.451,.66,.487,.594,.795,linen);
  if(!fine)return;
  B(-.933,.431,.051,.33,1.161,.297,umber);
  B(-.921,.418,.274,.312,1.179,.483,linen);
  B(-.883,.386,.294,-.534,1.197,.507,night);
  B(.013,.549,.462,.279,1.058,.559,pearl);
  B(.351,.417,.063,.786,.973,.428,umber);
  B(.401,.401,.179,.733,.433,.208,ash);
  B(.501,.632,.427,.572,.691,.729,zinc);
  B(.376,.532,.63,.748,.793,.819,linen);
  for(let i=0;i<4;i++)face(v(.685+i*.064,.091,.035),v(.049,.067,0),Z.scale(1.893),linen);
}
function longSofa(fine){
  panel(-.783,.773,.755,.085,.642,night);
  panel(.473,.699,.472,.873,1.212,linen);
  if(!fine)return;
  B(-.833,.529,.064,.324,1.117,.307,night);
  B(-.821,.952,.293,.304,1.153,.587,night);
  B(-.763,.532,.287,.281,1.197,.363,recess);
  B(-.782,.679,.33,-.467,.879,.59,linen);
  B(.474,.742,.028,.541,.79,1.147,silver);
  B(.31,.601,1.008,.687,.946,1.277,linen);
  B(-.411,.14,.211,.286,.486,.263,umber);
  for(const x of [-.339,.192])B(x,.17,.032,x+.032,.439,.233,frame);
  for(let j=0;j<3;j++)face(v(-.939+j*.081,.105,.013),v(.056,.056,0),Z.scale(1.871),linen);
}
function breakfast(fine,pendant=linen){
  panel(-.767,.768,.781,.068,.647,pearl);
  panel(-.541,.252,.514,.604,.698,linen);
  if(!fine)return;
  B(-.851,.856,.091,.788,1.252,.672,night);
  B(-.901,.769,.616,.819,1.251,.698,linen);
  B(.198,.797,.697,.233,.836,.931,frame);
  B(.218,.723,.878,.241,.869,.923,frame);
  for(const x of [-.575,-.003,.543]){
    B(x-.147,.286,.327,x+.142,.601,.388,umber);
    B(x-.127,.25,.364,x+.127,.287,.653,umber);
    for(const y of [.29,.536])B(x-.042,y,.026,x+.041,y+.046,.361,frame);
  }
  for(const x of [-.396,.351]){
    B(x-.009,.664,1.263,x+.01,.681,1.949,lead);
    B(x-.129,.564,1.221,x+.124,.789,1.396,pendant);
  }
}
const warmIsland=fine=>breakfast(fine,amber);
function curtainWall(cuts,transom,hopper=-1,slider=-1){
  return fine=>{
    const uprights=[0,...cuts,2];
    for(const x of uprights){
      panel(x-.022,x+.021,-.045,0,2,frame);
      if(!fine)continue;
      face(v(x-.019,-.045,0),Y.scale(.072),Z.scale(2),seal);
      face(v(x+.021,-.045,0),Z.scale(2),Y.scale(.072),frame);
      panel(x-.028,x+.026,-.003,0,2,seal);
    }
    for(const z of [.027,...transom,1.973]){
      panel(0,2,-.047,z-.022,z+.023,frame);
      if(fine)face(v(0,-.047,z+.022),X.scale(2),Y.scale(.071),silver);
    }
    if(!fine)return;
    if(hopper!==-1){
      const a=uprights[hopper]+.039,b=uprights[hopper+1]-.029;
      const h=transom[0]-.039;
      for(const x of [a,b])B(x-.013,-.069,.059,x+.013,-.027,h,frame);
      for(const z of [.059,h])B(a,-.063,z-.012,b,-.029,z+.011,frame);
      B(a+.039,-.076,h-.077,b-.122,-.061,h-.053,seal);
    }
    if(slider!==-1){
      const a=uprights[slider],b=uprights[slider+1];
      B(a-.038,-.081,.025,a+.032,.024,1.967,channel);
      B(a+.06,-.106,.591,a+.077,-.061,.833,silver);
      B(a,-.106,.011,b,.073,.041,frame);
    }
    face(v(-.022,-.133,.031),X.scale(2.044),Y.scale(.178),silver);
  };
}
const picture=curtainWall([.339,1.063,1.726],[.542,1.694],2);
const bedroom=curtainWall([.327,1.408],[.535,1.697],1);
const dressing=curtainWall([.657,1.391],[.525,1.709],0);
const double=curtainWall([1.024],[.526,1.719],0);
const narrow=curtainWall([],[.557,1.69]);
const opening=curtainWall([.521,.978,1.54],[1.744],-1,2);
const screen=curtainWall([.591,1.092],[1.742],-1,1);
const section={
  bedroom:{frame:bedroom,back:room,contents:continental,glass:tinted},
  window:{frame:picture,back:living,contents:longSofa,glass:cool},
  corner:{frame:double,back:study,contents:slats,glass:tinted},
  kitchen:{frame:dressing,back:living,contents:breakfast,glass:cool},
  desk:{frame:double,back:study,contents:studio,glass:pale},
  slot:{frame:narrow,back:room,glass:tinted},
  living:{frame:opening,back:living,contents:longSofa,glass:cool},
  slider:{frame:screen,back:study,contents:continental,glass:cool},
  table:{frame:screen,back:living,contents:dining,glass:cool},
};
// Facade schedules use the room widths in the Murano plans, with
// different end conditions for the recessed internal balconies.
export function suiteWall(fit,w,levels,plan,offset=0,withBalcony=false,shades=[]){
  const top=levels.at(-1),bottom=levels[0],unit=w/plan.reduce((a,[b])=>a+b,0);
  let a=0;
  for(const [bay,[width,kind]]of plan.entries()){
    const b=a+width*unit;
    const l=a+.024,r=b-.021;
    const depth=Math.min(2.554,Math.max(1.087,width*.748));
    const spec={...section[kind],depth,set:.139,trim:recess,openLeft:a<.051,openRight:b>w-.051,frameRange:52,contentsRange:37};
    panel(a-.027,l,offset,bottom,top,frame);
    panel(r,b+.021,offset,bottom,top,frame);
    face(v(a+.024,offset,bottom),Y.scale(.172),Z.scale(top-bottom),channel);
    for(let j=1;j<levels.length;j++){
      const z=levels[j-1],h=levels[j],s=z+(withBalcony?.179:.267),t=h-.228;
      panel(l,r,offset+.099,z,s,water);
      panel(l,r,offset+.097,t,h,water);
      const drop=shades[j-1]?.[bay];
      if(drop==='*'&&kind==='kitchen'){
        roomLight(fit,l,r,s,t,{...spec,contents:warmIsland},offset);
      }else if(drop>0){
        roomLight(fit,l,r,s,t,{...spec,blind:(t-s)*Number(drop)/9},offset);
      }else roomLight(fit,l,r,s,t,spec,offset);
    }
    a=b;
  }
  for(const z of levels){
    panel(-.009,w+.006,offset-.038,z-.108,z+.064,channel);
    panel(-.004,w+.005,offset-.041,z-.047,z+.045,silver);
    face(v(0,offset-.039,z+.046),X.scale(w),Y.scale(.213),frame);
  }
}
function clips(n){
  return fine=>{
    for(let i=0;i<=n;i++){
      const x=i;
      panel(x-.021,x+.018,-.006,.042,1.067,frame);
      if(!fine)continue;
      B(x-.024,-.027,.026,x+.022,.032,1.077,frame);
      B(x-.051,-.024,.012,x+.059,.12,.078,silver);
      for(const z of [.123,.95])B(x-.065,-.036,z-.021,x+.064,.006,z+.024,zinc);
    }
    if(fine){
      B(-.019,-.037,1.027,n+.021,.049,1.081,silver);
      B(0,-.014,.104,n,.037,.132,frame);
    }
  };
}
const fastener=[null,clips(1),clips(2),clips(3),clips(4),clips(5),clips(6),clips(7)];
function slab(x,u,y,z){
  panel(x,u,y,z-.188,z+.034,cement);
  face(v(x,y,z+.034),X.scale(u-x),Y.scale(.134-y),cement);
  face(v(x,y,z-.188),Y.scale(.134-y),X.scale(u-x),soffit);
  panel(x,u,y-.014,z-.083,z+.033,pearl);
  panel(x,u,y-.011,z-.211,z-.163,frame);
  face(v(x,y,z-.189),Z.scale(.221),Y.scale(.135-y),cement);
  face(v(u,y,z-.189),Y.scale(.135-y),Z.scale(.221),cement);
}
export function balconyRail(fit,x,u,levels,depth,partitions,outer=false,cap=true){
  const y=.036-depth;
  for(const z of levels.slice(0,-1)){
    slab(x,u,-depth,z);
    panel(x+.036,u-.037,y+.036,z+.135,z+1.075,outer?jade:pale);
    if(outer)panel(x+.035,u-.037,y+.041,z+.071,z+.313,water);
    panel(x+.023,u-.019,y-.009,z+1.062,z+1.096,silver);
    const divisions=[x,...partitions,u];
    for(let j=1;j<divisions.length;j++){
      const left=divisions[j-1],right=divisions[j];
      const n=Math.max(1,Math.min(7,Math.round((right-left)/1.371)));
      fit(fastener[n],left,y,z+.032,(right-left)/n,1,47);
      if(j===1)continue;
      face(v(left,y+.034,z+.123),Y.scale(depth-.13),Z.scale(1.887),jade);
      B(left-.023,y+.011,z+.116,left+.019,y+.053,z+2.052,glassEdge);
      B(left-.024,y+.016,z+2.049,left+.021,.063,z+2.092,silver);
    }
    for(const a of [x+.018,u-.024]){
      face(v(a,y+.016,z+.126),Y.scale(depth-.07),Z.scale(.969),pale);
      B(a-.027,y-.006,z+1.054,a+.022,.089,z+1.093,silver);
    }
  }
  if(cap)slab(x,u,-depth,levels.at(-1));
}
export function screenEdge(w,h,z,front){
  panel(0,w,.034,z,h,front?water:frame);
  const step=w/Math.max(2,Math.round(w/1.478));
  for(let x=0;x<w+.141;x+=step){
    B(x-.032,-.118,z,x+.043,.057,h+.145,frame);
    panel(x-.024,x+.034,-.122,z,h+.123,silver);
  }
  for(const a of [z+.162,(h+z)*.5,h-.04])B(-.027,-.041,a-.047,w+.021,.093,a+.038,channel);
}
