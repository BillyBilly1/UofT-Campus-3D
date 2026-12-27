// Former Zion Congregational Church, 88 College. T137707 offsets, DRC
// plans (April 2025) and the view along Dr Emily Stowe Way, 991–1026 s.
import {
  B, M, group, v, Z, segment, faces, rectangle, sash, plate, rod, ring, quad, tri,
  metal, bronze, aluminium, ash, light, lamp, zinc, charcoal, brass,
} from '../../park-east/common.js';
import { arch, trim, mould, intrados, opening, infill } from './arches.js';
import { parkStairs, stair, stairRails } from './entries.js';
import { block } from '../../../../../engine/geometry/context.js';

const brick=new M(0x71382f,.0215),deep=new M(0x603329,.0215),
  fired=new M(0x874134,.0215),mortar=new M(0x644539,.0216),
  plinth=new M(0x574c42,.0216),coping=new M(0x89786a,.0216),
  stone=new M(0xbaa68f,.0216),carved=new M(0xcbb59b,.0216),
  frame=new M(0x735c47,.0218),green=new M(0x225444,.0218),
  inset=new M(0x284936,.0218),wood=new M(0x2b6554,.0218),
  slate=new M(0x494549,.0219),slateTrim=new M(0x4c4742,.34),
  lead=new M(0x807c77,.41),glass=new M(0x6e7e79,-7),
  dark=new M(0x292525,.18),truss=new M(0x4a3d30,.0218);
const west=1176.07,east=1192.14,cx=1184.22,front=-378.438;
const eave=6.06,ridge=14.91;
function course(f,a,b,z) {
  if(b-a<.003)return;
  f.panel(a,b,-.073,.731,0,plinth);
  f.ledge(a,b,.782,.886,-.02,.074,coping);
  f.ledge(a,b,.71,.793,-.021,.113,plinth);
  f.panel(a,b,.875,z,0,brick);
}
function fan(f,x,z,r,d,material) {
  ring(f.at(x,z,d),f.u,Z,r,.049,material,18);
  ring(f.at(x,z,d-.006),f.u,Z,r-.055,.021,frame,18);
}
function gates(f,x,z,r,s,d) {
  const h=s-.016;
  for(const side of [-1,1]) {
    const a=x+side*r*.5;
    f.ledge(a-r*.497,a+r*.497,z,h,d-.069,d,green);
    for(const dx of [-.407,.407])
      f.ledge(a+r*dx-.048,a+r*dx+.048,z+.052,h-.083,d,d+.023,wood);
    for(const top of [z+.137,z+.99,h-.126])
      f.ledge(a-.4*r,a+.4*r,top,top+.084,d,d+.024,wood);
    for(const [lo,hi] of [[z+.237,z+.977],[z+1.087,h-.138]]) {
      f.panel(a-.34*r,a+.34*r,lo,hi,d+.003,inset);
      for(let j=1;j<5;j++)f.panel(a-.333*r+j*r*.134,a-.321*r+j*r*.134,lo,hi,d+.009,green);
    }
    const handle=a-side*(r*.5-.114);
    f.ledge(handle-.026,handle+.026,z+.872,z+1.16,d,d+.042,bronze);
    rod(f.at(handle,z+1,d+.04),f.at(handle,z+1,d+.12),.035,brass,7);
  }
  const head=arch(x,h,r,.194,5);
  infill(f,head,h,d+.013,green);
  mould(f,head,d+.02,.053,carved);
  fan(f,x,h+r*.756,r*.418,d+.029,carved);
  f.ledge(x-r-.044,x+r+.044,z-.079,z+.013,d-.034,.149,coping);
}
function lightPair(f,x,z,r,s,d) {
  // Three different openings occur at the front. A large tracery light
  // above, the smaller two-light below it, and each side porch return.
  const radius=r*.467,h=radius*1.33,base=s-h*.438;
  for(const side of [-1,1]) {
    const at=x+side*r*.497;
    const a=arch(at,base,radius,h,5);
    mould(f,a,d,.048,carved,6);
    for (const q of [at-radius,at+radius])
      f.ledge(q-.047,q+.047,z,base,d-.062,d+.049,carved);
    f.panel(at-.019,at+.019,z,base+h-.067,d-.048,frame);
    for(let u=z+.766;u<base;u+=.772)
      f.panel(at-radius,at+radius,u,u+.022,d-.045,frame);
  }
  fan(f,x,s+r*.698,r*.442,d+.016,carved);
}
function lightOne(f,x,z,r,s,d,round) {
  const y=round?s-.267:s;
  if(round) {
    fan(f,x,s+r*.466,r*.66,d+.009,carved);
    mould(f,arch(x,y,r,.386,5),d,.044,carved);
  }
  for(const q of [x-r,x+r])f.ledge(q-.033,q+.033,z,y,d-.064,d+.029,stone);
  f.panel(x-.018,x+.018,z,y,d-.024,frame);
  for(let u=z+.616;u<y;u+=.644)f.panel(x-r,x+r,u,u+.026,d-.023,frame);
}
function lance(f,x,z,r,s,h,top,type,orders=1,start=0) {
  const a=x-r,b=x+r,p=arch(x,s,r,h,orders===3?9:6);
  const door=type==='door',vent=type==='vent',back=door?-.618:-1.26;
  const d=-.135-orders*.098;
  const band=.123*orders;
  if(start<=0)course(f,a-band,b+band,z);
  else f.panel(a-band,b+band,start,z,0,brick);
  const hole=arch(x,s,r+band,h+band*1.19,p.length>>1);
  opening(f,hole,z,top,back,brick,deep);
  infill(f,hole,z,back+.005,dark);
  infill(f,p,z,back+.009,dark);
  if(vent) {
    for(let y=z+.127;y<s+h;y+=.13) {
      const rr=y<s?r:r-((h*h+r*r)/(2*r)-Math.sqrt(((h*h+r*r)/(2*r))**2-(y-s)**2));
      if(rr>.02)f.ledge(x-rr,x+rr,y-.045,y+.032,d-.114,d,stone);
    }
  } else {
    infill(f,p,z,d-.091,glass);
    if(door) gates(f,x,z,r,s,d-.025);
    else if(type==='pair')lightPair(f,x,z,r,s,d);
    else lightOne(f,x,z,r,s,d,type==='round');
  }
  f.ledge(a-.119,b+.119,z-.165,z-.041,d-.17,.116,vent?mortar:coping);
  for(let order=0;order<orders;order++) {
    const n=p.length>>1;
    const dr=.123*order,t=d+order*.119+.065;
    const inside=arch(x,s,r+dr,h+dr*1.19,n);
    const outside=arch(x,s,r+dr+.127,h+(dr+.127)*1.19,n);
    const material=order===0&&door?stone:order===0?deep:fired;
    trim(f,inside,outside,t,material);
    intrados(f,inside,t+.009,t-.154,material);
    for(const side of [-1,1]) {
      const c=x+side*(r+dr+.0615);
      f.ledge(c-.065,c+.065,z-.039,s,t-.13,t,material);
      f.ledge(c-.081,c+.081,s-.083,s+.019,t-.072,t+.046,order?mortar:coping);
    }
    if(order===orders-1) {
      // The outer voussoir line projects beyond the wall proper.
      trim(f,outside,arch(x,s,r+dr+.207,h+(dr+.207)*1.19,n),.049,deep);
      mould(f,outside,.061,.039,orders>1?coping:mortar);
      for(const side of [-1,1]) {
        const c=x+side*(r+band+.032);
        f.ledge(c-.085,c+.085,z,s,-.051,.047,deep);
      }
      for(let i=1;i<inside.length-1;i++) {
        const u=inside[i],v=outside[i];
        f.line(...u,...v,t+.008,-.018,mortar);
      }
    }
  }
}
function set(f,z,top,rows) {
  let last=0;
  for(const [x,b,r,s,h,k,n=1] of rows) {
    const cut=r+.123*n;
    if(z<=0) course(f,last,x-cut,top);
    else f.panel(last,x-cut,z,top,0,brick);
    lance(f,x,b,r,s,h,top,k,n,z);
    last=x+cut;
  }
  if(z<=0)course(f,last,f.width,top);
  else f.panel(last,f.width,z,top,0,brick);
}
function slopeCap(f,x,w,y,depth,rise,m) {
  const a=x-w/2,b=x+w/2;
  const pts=[f.at(a,y,depth),f.at(b,y,depth),f.at(a,y+rise,.018),f.at(b,y+rise,.018)];
  quad(pts[0],pts[2],pts[3],pts[1],m);
  tri(pts[2],pts[0],f.at(a,y,.014),m);
  tri(pts[1],pts[3],f.at(b,y,.014),m);
  f.ledge(a-.011,b+.011,y-.121,y,-.083,depth+.023,m);
}
function buttress(f,x,width,large=false) {
  const a=x-width/2,b=x+width/2;
  const levels=large?[[.889,2.23,.81],[2.36,4.65,.651],[4.82,7.73,.504]]
    :[[.87,2.011,.733],[2.173,4.498,.521]];
  f.ledge(a-.108,b+.108,-.068,.792,-.084,levels[0][2]+.137,plinth);
  f.ledge(a-.137,b+.134,.79,.913,-.091,levels[0][2]+.165,coping);
  for(const [low,top,d] of levels) {
    f.ledge(a,b,low,top,-.171,d,brick);
    slopeCap(f,x,width+.096,top,d+.079,large?.629:.497,top<3?coping:slateTrim);
    f.ledge(a-.033,b+.033,top-.092,top+.038,-.077,d+.042,coping);
    if(large) f.ledge(a-.045,b+.046,top-.152,top-.087,-.067,d+.058,deep);
  }
}
function flue(f,x,z,t) {
  rod(f.at(x,z,.095),f.at(x,t,.095),.069,lead,7);
  for(const h of [z+.29,z+(t-z)*.57,t-.189]) f.ledge(x-.11,x+.11,h,h+.065,.017,.165,slateTrim);
}
function gable(f,z,h,high,rows=[],w=.095) {
  const mid=f.width/2,l=mid*(high-h)/(high-z);
  if(rows.length) {
    const g=segment(point(f,mid-l),point(f,mid+l));
    set(g,z,h,rows.map(([x,...args])=>[x+l,...args]));
    tri(f.at(mid-l,z),f.at(0,z),f.at(mid-l,h),brick);
    tri(f.at(f.width,z),f.at(mid+l,z),f.at(mid+l,h),brick);
    tri(f.at(mid+l,h),f.at(mid-l,h),f.at(mid,high),brick);
  } else tri(f.at(f.width,z),f.at(0,z),f.at(mid,high),brick);
  for(const a of [0,f.width]) {
    rod(f.at(a,z,.077),f.at(mid,high,.077),w,slateTrim,7);
    rod(f.at(a,z-.077,.117),f.at(mid,high-.133,.117),w*.61,coping,6);
    f.ledge(a-.118,a+.117,z-.071,z+.126,-.106,.167,slateTrim);
  }
  f.ledge(mid-.162,mid+.162,high-.053,high+.135,-.157,.179,slateTrim);
}
function point(f,x) {
  const q=f.at(x,0);
  return [q.x,q.y];
}
function canopy(f,z,n) {
  f.ledge(-.109,f.width+.109,z-.063,z+.051,-.118,.222,slateTrim);
  f.ledge(-.046,f.width+.05,z-.124,z-.054,-.03,.19,wood);
  for(let j=0;j<n;j++) {
    const x=(j+.5)*f.width/n;
    f.ledge(x-.041,x+.041,z-.241,z-.103,-.041,.154,truss);
    f.ledge(x-.042,x+.042,z-.311,z-.237,-.05,.099,truss);
  }
}
function frontChurch() {
  const x0=1179.954,x1=1188.486,south=segment([x1,front],[x0,front]);
  set(south,0,4.172,[[2.568,1.196,.664,2.555,.906,'pair',2],[5.99,1.196,.664,2.555,.906,'pair',2]]);
  set(south,4.172,10.466,[[2.568,4.273,1.116,8.27,1.63,'pair',3],[5.99,4.273,1.116,8.27,1.63,'pair',3]]);
  south.ledge(-.011,south.width+.013,4.003,4.141,-.153,.131,plinth);
  south.ledge(-.062,south.width+.067,4.132,4.211,-.13,.216,coping);
  // End buttresses wrap the projecting front wall and its short returns.
  for(const x of [.182,south.width-.182]) {
    buttress(south,x,.812,true);
    south.ledge(x-.441,x+.438,7.873,9.802,-.137,.248,brick);
    south.ledge(x-.469,x+.474,9.795,9.961,-.165,.337,coping);
  }
  // Bearing of the long roof intersects the buttresses below the upper lights.
  const off=(10.466-10.141)/(ridge-10.141)*south.width*.5;
  const g=segment([x1-off,front],[x0+off,front]);
  gable(g,10.466,12.814,ridge,[[0,10.781,.575,11.689,.906,'vent',1]]);
  const returns=[segment([x0,front],[x0,-374.109]),segment([x1,-374.109],[x1,front])];
  for(const f of returns) {
    course(f,0,f.width,10.141);
    f.ledge(0,f.width,4.011,4.204,-.059,.146,coping);
    canopy(f,10.142,9);
  }
  for(const [x,y] of [[1175.312,-377.726],[x1,-377.329]]) {
    const right=x===x1,u=right?1193.086:x0;
    const f=segment([u,y],[x,y]);
    set(f,0,eave,[[f.width/2,1.296,.888,3.475,1.188,'door',2]]);
    canopy(f,eave,13);
    const a=right?segment([u,-371.081],[u,y]):segment([x,y],[x,-371.081]);
    const mid=a.width*.5;
    set(a,0,eave,[[mid-.74,2.127,.389,5.109,.645,'round'],[mid+.74,2.127,.389,5.109,.645,'round']]);
    gable(a,eave,7.765,9.766);
    a.ledge(mid-1.32,mid+1.32,1.985,2.106,-.052,.13,coping);
    mould(a,arch(mid,4.963,1.489,1.922,8),.083,.119,deep);
    for(const c of [.165,a.width-.165]) {
      a.ledge(c-.141,c+.141,.178,eave,-.116,.168,deep);
      for(const l of [.762,3.067,4.847,5.936])a.ledge(c-.19,c+.19,l,l+.139,-.172,.21,coping);
    }
    const b=right?segment([east,-371.081],[u,-371.081]):segment([x,-371.081],[west,-371.081]);
    course(b,0,b.width,eave);
    flue(f,right?.281:f.width-.281,.349,eave);
  }
  // The tall external stack in the 2026 street sequence has an octagonal
  // stone coping and a paler patch high above the last band.
  const x=1188.855,y=-375.212;
  B(x-.572,y-.523,7.64,x+.579,y+.51,15.71,brick);
  B(x-.578,y-.529,13.534,x+.584,y+.516,15.71,fired);
  for(const z of [8.017,11.281,15.392,15.584])
    B(x-.623,y-.569,z,x+.626,y+.562,z+.116,deep);
  B(x-.666,y-.597,15.69,x+.665,y+.593,15.815,slateTrim);
  for(const dx of [-.29,.292]) {
    B(x+dx-.171,y-.221,15.813,x+dx+.172,y+.212,15.939,coping);
    B(x+dx-.137,y-.185,15.938,x+dx+.135,y+.177,15.942,charcoal);
  }
}
function nave() {
  for(const face of [segment([east,-360.82],[east,-371.081]),segment([west,-371.081],[west,-358.043])]) {
    const eastSide=face.n.x>0,w=face.width,n=eastSide?3:4;
    const bays=[];
    for(let j=0;j<n;j++) {
      const x=(j+.5)*w/n;
      bays.push([x-.564,1.892,.371,4.078,.604,'one'],[x+.564,1.892,.371,4.078,.604,'one']);
      face.ledge(x-1.117,x+1.117,1.754,1.852,-.069,.146,coping);
    }
    set(face,0,eave,bays);
    for(let j=0;j<=n;j++)buttress(face,j*w/n,.49);
    canopy(face,eave,n*11);
    if(!eastSide) {
      flue(face,4.091,.221,eave);
      flue(face,10.459,.221,eave);
    }
  }
}
function ac(f,x,z) {
  f.ledge(x-.364,x+.364,z,z+.62,-.159,.353,aluminium);
  f.panel(x-.298,x+.298,z+.074,z+.557,.357,metal);
  for(let j=0;j<7;j++) f.ledge(x-.296,x+.297,z+.083+j*.072,z+.104+j*.072,.359,.389,lead);
  for(const t of [x-.261,x+.256])
    rod(f.at(t,z-.286),f.at(t,z,.313),.021,metal,5);
}
const tx=1194.72,wx=1172.694,southCross=-357.87,northCross=-349.41;
const crossMid=(southCross+northCross)/2,schoolX=1193.806;
function transept() {
  const aisle=segment([tx,-360.82],[east,-360.82]);
  set(aisle,0,eave,[[1.344,.865,.773,3.19,1.064,'door',2]]);
  canopy(aisle,eave,8);
  const side=segment([tx,southCross],[tx,-360.82]);
  set(side,0,eave,[[1.363,1.883,.452,4.074,.628,'one',2]]);
  buttress(side,side.width-.216,.494);
  flue(aisle,2.424,.413,eave);
  for(const face of [segment([tx,northCross],[tx,southCross]),segment([wx,southCross],[wx,northCross])]) {
    const mid=face.width*.5;
    set(face,0,4.828,[[1.498,1.458,.458,3.218,.716,'one'],[mid,1.458,.458,3.218,.716,'one'],
      [face.width-1.498,1.458,.458,3.218,.716,'one']]);
    set(face,4.828,10.392,[[2.219,5.095,.566,8.92,.807,'one',2],
      [mid,5.095,.566,8.92,.807,'one',2],[face.width-2.219,5.095,.566,8.92,.807,'one',2]]);
    face.ledge(-.148,face.width+.142,4.798,4.941,-.076,.158,coping);
    for(const j of [.193,face.width-.193]) {
      face.ledge(j-.212,j+.211,1.031,10.238,-.012,.257,deep);
      face.ledge(j-.25,j+.249,9.985,10.155,-.049,.297,coping);
    }
    gable(face,10.392,12.894,ridge,[[0,10.948,.584,11.702,.844,'vent']]);
    if(face.n.x>0) {
      ac(face,mid,1.499);
      ac(face,face.width-1.5,1.499);
    }
  }
  // The tower ridge projects over both ends of the nave. Close the
  // return all the way to the valley, not just to the eaves below.
  const wall=segment([east,southCross],[west,southCross]);
  wall.panel(0,wall.width,eave-.02,10.393,0,brick);
  for(const [a,b] of [[west,wx],[tx,east]]) {
    const r=segment([a,southCross],[b,southCross]);
    r.panel(0,r.width,a===tx?eave:.08,10.393,0,brick);
    if(a===tx)r.ledge(.644,.793,8.032,8.671,-.057,.161,truss);
    canopy(r,10.399,7);
  }
}
function northSchool() {
  const tx=schoolX;
  const ny=-337.187;
  const end=segment([wx,northCross],[1194.72,northCross]);
  end.panel(0,end.width,.064,10.392,0,brick);
  const stowe=segment([tx,ny-5.13],[tx,northCross]);
  const pediment=4.721,wing=8.727;
  set(stowe,0,pediment,[
    [1.351,.875,.62,3.084,.887,'door',2],
    [5.078,.655,.73,2.917,1.071,'door',2],
  ]);
  set(stowe,pediment,wing,[
    [1.351,5.389,.564,7.03,.789,'one'],[3.29,5.389,.398,7.03,.579,'one'],[5.078,5.389,.467,7.03,.647,'one']
  ]);
  // North office wing, only the first four bays are visible before
  // rounding the corner. Replace the solid infill in this rectangular part.
  const westWing=segment([wx,northCross],[wx,ny]);
  const northWall=segment([wx,ny],[tx,ny]);
  const cells=(f,cols,top,k)=>{
    const w=f.width;
    let u=0;
    for(const [x,r] of cols) {
      f.panel(u,x-r,.761,top,0,brick);
      for(const [h,s,base,limit] of [[1.356,3.798,.761,4.689],[5.366,7.582,4.689,top]]) {
        sash(f,x-r,x+r,base,limit,h,s,brick,coping,{
          frame:stone,transom:.52,ratio:.695,head:true,plane:-.271,depth:1.018,blind:false,tint:0x413b30,
        });
      }
      u=x+r;
    }
    f.panel(u,w,.761,top,0,brick);
    f.panel(0,w,-.15,.764,0,plinth);
    f.ledge(-.019,w+.031,.737,.833,-.113,.079,coping);
    f.ledge(-.051,w+.036,4.497,4.648,-.053,.127,deep);
    canopy(f,top,k);
  };
  cells(westWing,[[1.331,.858],[3.213,.786],[5.19,.877],[7.312,.84],[10.823,.859]],wing,24);
  cells(northWall,[[1.798,.861],[3.584,.838],[5.315,.794],[8.129,.973],[10.043,.768],
    [11.944,.766],[14.198,.999],[16.145,.818],[18.839,.826],[20.122,.617]],wing,39);
  flue(northWall,.464,.111,wing);
  flue(northWall,17.438,.179,wing);
  ac(northWall,5.315,5.381);
  ac(westWing,7.312,1.378);
  const stoweEnd=segment([tx,ny],[tx,ny-5.13]);
  cells(stoweEnd,[[1.129,.844],[3.306,.789]],wing,12);
  ac(stoweEnd,1.129,5.394);
  canopy(stowe,wing,14);
  flue(stowe,3.071,.295,wing);
  ac(stowe,1.351,5.373);
  // Two service entrances on the east run. The steel accessibility rail
  // continues around the landing of the northern one.
  for(const x of [1.351,5.078]) {
    stowe.ledge(x-.981,x+.996,4.227,4.311,.018,.298,deep);
    stowe.ledge(x-.979,x+.971,4.308,4.363,.002,.31,slateTrim);
    stowe.ledge(x-.121,x+.12,4.196,4.224,.062,.225,lamp);
    stowe.ledge(x+.838,x+1.043,1.492,1.731,.028,.144,lead);
  }
}
function sheet(a,b,c,d,m=slate) {
  const p=[a,b,c,d].map(t=>v(...t));
  const normal=p[1].sub(p[0]).cross(p[2].sub(p[0]));
  if(normal.z<0)quad(p[3],p[2],p[1],p[0],m);
  else quad(p[0],p[1],p[2],p[3],m);
}
function roof() {
  const x0=1179.954,x1=1188.486;
  const mainA=[cx,front,ridge],mainB=[cx,crossMid,ridge];
  for(const [x,y,t,tip] of [[x0,-377.726,west,1175.312],[x1,-377.329,east,1193.086]]) {
    const mid=(y-371.081)*.5;
    sheet(mainA,mainB,[x,crossMid,10.141],[x,front,10.141]);
    sheet([x,mid,10.141],[x,crossMid,10.141],[t,crossMid,eave],[t,mid,eave]);
    for(const q of [y,-371.081]) {
      sheet([x,q,eave],[x,mid,9.766],[tip,mid,9.766],[tip,q,eave]);
      // The green patinated gutter follows the valley at the junction.
      if(q!==y) {
        rod(v(x,mid,9.795),v(t,q,6.16),.087,lead,7);
      }
    }
    rod(v(x,mid,9.811),v(tip,mid,9.811),.092,slateTrim,8);
    // Low relief joints between the courses of the slate roof.
    for(let j=1;j<50;j++) {
      const u=j/50, k=u<.512?u/.512:(u-.512)/.488;
      const xx=u<.512?cx+(x-cx)*k:x+(t-x)*k;
      const z=u<.512?ridge+(10.141-ridge)*k:10.141+(eave-10.141)*k;
      const y0=u<.512?front+.04:mid+k*3.148;
      const y1=crossMid-Math.min(u*8.42,4.232);
      sheet([xx-.013,y0,z+.022],[xx+.013,y0,z+.022],[xx+.013,y1,z+.022],[xx-.013,y1,z+.022],slateTrim);
    }
    for(let j=1;j<=2;j++) {
      const k=j/3,xs=cx+(x-cx)*k,z=ridge-(ridge-10.141)*k;
      rod(v(xs,front+.018,z+.018),v(xs,crossMid-.064,z+.018),.027,slateTrim,5);
    }
  }
  rod(v(...mainA),v(...mainB),.127,slateTrim,8);
  sheet([wx,southCross,10.392],[tx,southCross,10.392],[tx,crossMid,ridge],[wx,crossMid,ridge]);
  sheet([wx,northCross,10.392],[tx,northCross,10.392],[tx,crossMid,ridge],[wx,crossMid,ridge]);
  for(const t of [west,east]) {
    const x=t===east?tx:wx;

    if(t===east) {
      sheet([t,-360.82,eave],[x,-360.82,eave],[x,southCross,eave+2.948],[t,southCross,eave+2.948]);
      const a=segment([x,southCross],[x,-360.82]);
      tri(a.at(a.width,eave),a.at(0,eave),a.at(0,eave+2.948),brick);
      rod(a.at(0,eave+2.948,.084),a.at(a.width,eave,.084),.092,lead,7);
    }

  }
  rod(v(wx,crossMid,ridge+.036),v(tx,crossMid,ridge+.036),.124,slateTrim,8);
  for(const sign of [-1,1]) {
    const corner=cx+sign*4.11;
    rod(v(cx,crossMid,ridge+.048),v(corner,southCross,10.459),.071,lead,6);
  }
  // Kitchen/office wing: shallow flat membrane framed by folded roofs on
  // three walls, each fold visible in the overhead survey.
  const ny=-337.187,z=8.727,h=10.021,back=-341.038;
  const left=1177.189,right=1191.331;
  sheet([wx,northCross,10.392],[tx,northCross,10.392],[schoolX,northCross+1.078,h],[wx,northCross+1.078,h]);
  B(left,northCross-.54,h-.269,right,back,h,ash);
  for(let j=0;j<=7;j++)
    B(left+.217,northCross+.377+j*.974,h,right-.152,northCross+.402+j*.974,h+.018,lead);
  const north=segment([wx,ny],[tx,ny]);
  for(const [x0,x1] of [[wx,1177.262],[1177.262,1182.864],[1182.864,1188.178],[1188.178,schoolX]]) {
    const x=(x0+x1)/2;
    sheet([x0,ny,z],[x,ny,h+1.497],[x,back,h+1.497],[x0,back,h]);
    sheet([x,ny,h+1.497],[x1,ny,z],[x1,back,h],[x,back,h+1.497]);
    tri(north.at(x1-wx,z),north.at(x0-wx,z),north.at(x-wx,h+1.497),brick);
    for(const edge of [x0,x1])rod(v(edge,ny+.053,z),v(x,ny+.053,h+1.523),.076,lead,7);
    rod(v(x,ny,h+1.521),v(x,back,h+1.521),.091,slateTrim,7);
    tri(v(x0,back,h),v(x1,back,h),v(x,back,h+1.497),slateTrim);
    const t=x-wx;
    const p=arch(t,z+1.289,.351,.464,5);
    infill(north,p,z+.528,.017,dark);
    for(let j=0;j<6;j++)
      north.ledge(t-.318,t+.318,z+.584+j*.123,z+.624+j*.123,.026,.139,coping);
    mould(north,p,.081,.062,coping);
  }
  sheet([schoolX,back,z],[schoolX,northCross,z],[right,northCross,h],[right,back,h]);
  // Close the two triangular ends of the north eaves under the membrane.
  B(wx,back-.226,z-.12,schoolX,back+.06,h,slateTrim);
  const cap=segment([schoolX,ny],[schoolX,back]);
  tri(cap.at(cap.width,z),cap.at(0,z),cap.at(cap.width,h),slateTrim);
  const wcap=segment([wx,back],[wx,ny]);
  tri(wcap.at(wcap.width,z),wcap.at(0,z),wcap.at(0,h),slateTrim);
  sheet([wx,back,z],[wx,northCross,z],[left,northCross,h],[left,back,h]);
  for(const y of [-347.139,-343.301]) {
    const s=segment([wx,y-1.847],[wx,y+1.847]);
    gable(s,z,h,h+1.003);
    for(const l of [y-1.847,y+1.847])sheet([wx,l,z],[wx,y,h+1.003],[left,y,h+.009],[left,l,h]);
  }
  const roofBox=segment([1189.073,-348.477],[1186.243,-345.684]);
  roofBox.ledge(0,roofBox.width,h,h+.254,-.75,.748,lead);
  roofBox.ledge(.074,roofBox.width-.073,h+.251,h+1.142,-.662,.656,zinc);
  roofBox.ledge(.036,roofBox.width-.044,h+1.124,h+1.203,-.688,.694,metal);
  for(let j=0;j<6;j++)roofBox.ledge(.527,3.432,h+.348+j*.112,h+.396+j*.112,.651,.718,metal);
  B(1177.866,-348.871,h,1179.426,-347.573,h+.605,light);
  for(const x of [1178.178,1179.04]) {
    rod(v(x,-348.238,h+.599),v(x,-348.238,h+.739),.24,metal,9);
    rod(v(x,-348.238,h+.736),v(x,-348.238,h+.787),.281,zinc,9);
  }
  B(1177.829,-346.441,h,1179.154,-345.393,h+.23,light);
}
function grounds() {
  const lawn=new M(0x637b41,.0217),floor=new M(0xb4a89a,.0214);
  // Raised grass platform and its continuous retaining wall. A single
  // corner landing serves the College and the Stowe Way sides.
  B(1173.54,-384.169,.067,1194.533,-361.126,.512,lawn);
  B(1173.56,-361.127,.066,1194.51,-356.312,.426,lawn);
  B(1193.619,-348.716,.093,1194.742,-337.181,.16,lawn);
  B(1173.59,-384.309,.077,1176.133,-384.036,.532,ash);
  B(1179.131,-384.309,.077,1194.602,-384.036,.532,ash);
  B(1173.45,-384.186,.081,1173.739,-357.018,.532,ash);
  for(const [y,t] of [[-384.238,-381.419],[-378.849,-363.532],[-361.278,-357.011]])
    B(1194.343,y,.153,1194.655,t,.539,ash);
  B(1189.499,-381.422,.177,1194.364,-378.801,.54,floor);
  B(1176.117,-384.212,.069,1179.16,-378.163,.54,floor);
  const path=segment([1194.446,-362.519],[1193.169,-361.706]);
  path.ledge(0,path.width,.077,.535,-.926,.926,floor);
  for(const p of [parkStairs.zionE,parkStairs.zionW,parkStairs.zionT,parkStairs.zionN,
    parkStairs.zionR,parkStairs.zionCorner,parkStairs.zionPath,parkStairs.zionFront])stair(p,floor,ash);
  stairRails(parkStairs.zionE,bronze,.859,[1]);
  stairRails(parkStairs.zionW,bronze,.859);
  stairRails(parkStairs.zionN,metal,.911);
  for(const t of [-343.676,-347.395])B(1193.527,t-1.029,.142,1196.614,t+1.065,.185,floor);
  for(const [x,y,u,t] of [[1175.274,-377.72,1193.087,-371.071],[1179.991,-378.438,1188.52,-377.203],
    [west,-371.239,east,-357.79],[east,-360.82,tx,southCross],[wx,southCross,tx,northCross],[wx,northCross,schoolX,-337.183]])block(x,y,u,t);
}
export function zion() {
  group('88 College / porch arches, buttresses and south lancet tracery');
  frontChurch();
  nave();
  group('88 College / east transept, roof valleys and north office wing');
  transept();
  northSchool();
  roof();
  grounds();
}
