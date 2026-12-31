// Georgian brick house. Conservation dimensions follow the five bays and
// offsets in Toronto By-law 76-2018, supported by survey sections, Toronto
// Public Library views and the later AGO Grange photograph. Modillions,
// voussoirs, sidelights and shutter slats all have their own sections.
import {
  M,B,X,Y,Z,v,quad,tri,face,panel,place,group,span,emitter,rod,rodZ,
  beam,rim,rect,slab,tube,mix,div,pi,tau,text,frame,rainpipe,flasher,
  walnut,cedar,alloy,zinc,iron,black,brass,rubber,lead,ash,oak,cream,ivory,
  highGlass,clear,shield,lamp,stone,snow,sill,maple,granite,
} from './craft.js';
import {
  columns,houseOrigin,houseAxis,gardenEntranceZ,porchZ,outerStair,
  porchWidths,stairsFront,innerDepth,outerDepth,terraceHalf,stairLine,handrails,returns,pathRadius,
} from './grange-plan.js';
const red = new M(0x72463a,.0215), redder = new M(0x804a39,.0215),
  rust = new M(0x643b34,.0215), cap = new M(0x835341,.0215),
  joint = new M(0xaa9080,.0212), rubble = new M(0x9e8e78,.0212),
  brickBase = new M(0x664638,.0215), course = new M(0x75614a,.0212),
  pitch = new M(0x563f30,.0218), sillWhite = new M(0xd8d5c9,.0212),
  painted = new M(0xdad3bd,.38),glint = new M(0xd8d6cd,.37),
  shutter = new M(0x1c211d,.0218), batten = new M(0x30322b,.0218),
  blackened = new M(0x171917,.43), bar = new M(0x3e423e,.42),
  room = new M(0x413931,.37921), blue = new M(0x2c3439,.37916),
  curtain = new M(0xac9877,.0218), dark = new M(0x29251e,.32),
  roofTin = new M(0xa9b6b8,.453),roofLead = new M(0x838a87,.453),
  roofLight = new M(0xc5ccca,.483),oldRoof = new M(0x5d5a54,.0213),
  gold = new M(0xa2895a,.0212), sand = new M(0xb19462,.0212),
  mould = new M(0x8f7252,.0212),beige = new M(0xc1ab85,.0212),
  gardenStone = new M(0xada495,.0212),grey = new M(0x86857c,.0212),
  doorBlack = new M(0x372f28,.0218),doorInside = new M(0x4e3c31,.0218),
  lime = new M(0xd2c3a9,.0212),darkBrass = new M(0x695033,.391),
  cold = new M(0x887f6f,.0212);
const recess = new M(0x85949b,-8), laminated = new M(0x8a999b,-7),
  rail = new M(0x858984,.478),railFoot = new M(0x585e60,.449);
const masonry=[red,rust,redder,cap];
function stoneBase(a,b,y,top,n){
  B(a,y+.019,.049,b,y+.469,top+.024,rubble);
  for(let k=0;k<5;k++){
    const z=div(k,5,.135,top),h=div(k+1,5,.135,top);
    for(let i=0;i<=n;i++){
      const l=Math.max(a,div(i-k%2*.433,n,a,b)),r=Math.min(b,div(i+1-k%2*.433,n,a,b));
      if(r-l<.069)continue;
      const pat=(i*17+k*23+i*k)%7;
      B(l+.008,y-.017-.006*pat,z+.009,r-.008,y+.04,h-.009,[rubble,grey,rubble,course,cold,rubble,rubble][pat]);
    }
  }
  B(a-.017,y-.086,top-.015,b+.015,y+.163,top+.063,cold);
}
function flatArch(a,b,h,n=11){
  const len=b-a, k=.135+.071*(len>1),r=h+.23;
  for(let i=0;i<n;i++){
    const low=(j,d)=>v(div(j,n,a,b),d,h+.003);
    const high=(j,d)=>v(div(j,n,a-k,b+k),d,r);
    const y=-.028-(i===n>>1?.011:0);
    const p=low(i,-.002),q=low(i+.955,-.002);
    quad(low(i,y),low(i+.955,y),high(i+.955,y),high(i,y),masonry[(i*7+n)%4]);
    quad(low(i,y),high(i,y),high(i,.017),p,rust);
    quad(q,high(i+.955,.017),high(i+.955,y),low(i+.955,y),rust);
    quad(low(i,y),p,q,low(i+.955,y),brickBase);
  }
}
function openShutter(edge,z,h,sign,width=.531){
  const a=sign===1?edge:edge-width,b=a+width;
  B(a+.024,-.095,z+.019,b-.024,-.027,h-.017,shutter);
  frame(a,b,-.128,z,h,.045,.047,batten);
  const s=(z+h)/2;
  B(a+.029,-.131,s-.042,b-.027,-.081,s+.042,batten);
  for(let u of [z+.093,s+.103]){
    const t=u+(s-z)-.166,n=Math.round((t-u)/.059);
    for(let i=0;i<n;i++){
      const m=div(i,n,u,t);
      quad(v(a+.05,-.136,m),v(b-.052,-.136,m),v(b-.052,-.096,m+.061),v(a+.05,-.096,m+.061),i%3?shutter:batten);
    }
  }
  for(let u of [z+.25,h-.259]){
    const x=edge+sign*.037;
    B(x-.056,-.155,u-.036,x+.057,-.122,u+.036,blackened);
    rodZ(x,-.166,u-.055,u+.059,.017,iron,6);
    rod(v(x+sign*.081,-.126,u),v(x+sign*.081,-.149,u),.013,lead,6);
  }
}
function sash(a,b,z,h,upper,id,wing=false){
  const width=b-a,centre=(a+b)/2,middle=(z+h)*.5,depth=wing?1.49:1.893;
  // Room, cornice, moulded head and the weight box behind the reveal.
  panel(a-.016,b+.016,depth,z-.069,h+.027,id%3===1?blue:room);
  for(const x of [a,b]){
    face(v(x,.04,z),Y.scale(depth),Z.scale(h-z),redder);
    face(v(x,depth,z),Y.scale(.04-depth),Z.scale(h-z),redder);
  }
  B(a-.119,-.114,z-.128,b+.117,.591,z+.027,sillWhite);
  B(a-.153,-.148,z-.037,b+.151,.347,z+.043,painted);
  B(a,.094,h-.007,b,depth,h+.218,red);
  B(a,.469,z-.083,b,depth,z+.088,walnut);
  frame(a,b,.042,z,h,.056,.176,sillWhite);
  flatArch(a-.052,b+.052,h);
  for(let pane=0;pane<2;pane++){
    const y=pane?.084:.153;
    const s=pane?middle-.034:z+.058,t=pane?h-.058:middle+.028;
    const l=a+.061,r=b-.061;
    frame(l,r,y,s,t,.041,.065,painted);
    panel(l+.028,r-.025,y+.027,s+.034,t-.036,upper?recess:laminated);
    for(let i=1;i<(width>.97?4:2);i++){
      const x=div(i,width>.97?4:2,l+.023,r-.028);
      B(x-.013,y-.012,s+.035,x+.013,y+.045,t-.034,glint);
    }
    const rows=upper?2:3;
    for(let j=1;j<rows;j++){
      const k=div(j,rows,s+.042,t-.041);
      B(l+.036,y-.016,k-.013,r-.039,y+.039,k+.013,painted);
    }
  }
  B(a+.044,.053,middle-.047,b-.048,.223,middle+.046,glint);
  if(id%3===0) {
    B(a+.067,.693,h-.572,b-.077,.717,h-.063,curtain);
    B(a+.038,.646,h-.596,b-.036,.722,h-.558,oak);
    for(let x=a+.088;x<b-.086;x+=.131)panel(x,x+.019,.681,h-.548,h-.087,cream);
  }else{
    B(a+.079,1.04,z+.115,b-.118,1.374,z+.514,walnut);
    B(a+.05,1.004,z+.513,b-.097,1.407,z+.566,oak);
    if(!upper){
      rodZ(centre,1.189,z+.549,z+.886,.023,brass,6);
      rodZ(centre,1.189,z+.871,z+1.028,.125,lamp,9,.084);
    }
  }
  if(!wing||id%4===0) {
    openShutter(a-.019,z+.041,h-.053,-1,Math.min(.567,width*.44));
    openShutter(b+.019,z+.042,h-.052,1,Math.min(.567,width*.44));
  }
}
function bay(a,b,x,id,wallH=8.371,wing=false){
  const l=x-(wing?.544:.652),r=x+(wing?.544:.652);
  const z=wing?2.094:1.982,h=wing?4.19:4.382;
  const u=wing?5.492:5.627,t=wing?7.164:7.284;
  stoneBase(a,b,0,1.057,5);
  B(a,0,1.057,l,.456,wallH,red);
  B(r,0,1.057,b,.46,wallH,red);
  B(l,0,1.057,r,.458,z,red);
  B(l,0,h,r,.455,u,red);
  B(l,0,t,r,.457,wallH,red);
  sash(l,r,z,h,false,id,wing);
  sash(l,r,u,t,true,id+1,wing);
  if(id===0||id===4||id===12){
    // Small divided cellar light under the ground-floor sill.
    B(l+.161,-.099,.604,r-.181,-.083,1.112,blackened);
    frame(l+.104,r-.129,-.153,.519,1.151,.073,.126,sillWhite);
    panel(l+.163,r-.184,-.123,.614,1.094,shield);
    for(let k=1;k<4;k++){
      const g=div(k,4,l+.132,r-.142);
      B(g-.019,-.159,.618,g+.019,-.122,1.047,painted);
    }
    B(l+.026,-.198,1.124,r-.032,.08,1.195,rubble);
  }
}
function voussoirs(x,h,r,depth,n=23){
  const at=(i,t,y)=>v(x+(r+t)*Math.cos(pi*i/n),y,h+(r+t)*Math.sin(pi*i/n));
  for(let i=0;i<n;i++){
    const j=i+.94,lip=i===n>>1?-.043:-.026;
    quad(at(i,0,lip),at(i,depth,lip),at(j,depth,lip),at(j,0,lip),masonry[(i*11+2)%4]);
    quad(at(i,0,lip),at(j,0,lip),at(j,0,.143),at(i,0,.143),rust);
    quad(at(i,depth,lip),at(i,depth,.014),at(j,depth,.014),at(j,depth,lip),red);
    quad(at(i,depth,lip),at(i,0,lip),at(i,0,.017),at(i,depth,.017),joint);
  }
}
function circular(x,h,r,y,t,depth,mat,n=38,start=0,end=tau){
  const pt=(i,s,d)=>v(x+(r+s)*Math.cos(div(i,n,start,end)),y+d,h+(r+s)*Math.sin(div(i,n,start,end)));
  for(let i=0;i<n;i++){
    quad(pt(i,0,0),pt(i,t,0),pt(i+1,t,0),pt(i+1,0,0),mat);
    quad(pt(i,0,0),pt(i+1,0,0),pt(i+1,0,depth),pt(i,0,depth),mat);
    quad(pt(i,t,0),pt(i,t,depth),pt(i+1,t,depth),pt(i+1,t,0),mat);
  }
}
function frontDoor(){
  // Raised threshold, four pairs of recessed timber panels and fanlight.
  B(-.667,.104,porchZ-.022,.667,.331,3.869,doorBlack);
  B(-.763,-.062,porchZ-.051,.758,.482,porchZ+.04,gardenStone);
  for(const [d,w,m] of [[.04,.107,painted],[.009,.041,lime],[-.022,.024,glint]]){
    for(let k of [-1,1])B(.634*k-w*.5,d,porchZ,.634*k+w*.5,.228,3.819,m);
  }
  for(const [z,h] of [[1.476,1.952],[2.03,2.393],[2.489,3.18],[3.262,3.669]]){
    for(let x of [-.272,.272]){
      B(x-.197,.087,z,x+.197,.106,h,doorInside);
      frame(x-.201,x+.201,.046,z,h,.025,.044,doorBlack);
      frame(x-.166,x+.166,.067,z+.031,h-.031,.018,.023,pitch);
    }
  }
  B(-.543,.028,2.297,-.444,.085,2.529,darkBrass);
  rod(v(-.489,.046,2.411),v(-.489,-.067,2.411),.027,brass,10,.047);
  rod(v(-.49,-.048,2.412),v(-.49,-.089,2.412),.047,gold,12,.02);
  B(-.678,-.031,3.723,.682,.231,3.873,painted);
  const r=.627,z=3.833;
  for(let i=0;i<25;i++){
    const a=pi*i/25,b=pi*(i+1)/25;
    tri(v(0,.081,z),v(Math.cos(a)*r,.081,z+Math.sin(a)*r),v(Math.cos(b)*r,.081,z+Math.sin(b)*r),highGlass);
    const x=r*Math.cos(a),y=r*Math.cos(b);
    quad(v(x,0,z+r*Math.sin(a)),v(x,0,5.62),v(y,0,5.62),v(y,0,z+r*Math.sin(b)),red);
  }
  voussoirs(0,z,r+.039,.244);
  circular(0,z,r-.051,-.023,.076,.171,painted,32,0,pi);
  circular(0,z,r-.022,-.052,.018,.043,glint,32,0,pi);
  circular(0,z,.144,.031,.026,.029,brass,14,0,pi);
  for(let j=1;j<9;j++){
    const t=pi*j/9;
    rod(v(.15*Math.cos(t),.061,z+.15*Math.sin(t)),v(.595*Math.cos(t),.061,z+.596*Math.sin(t)),.009,ivory,5);
  }
  for(const d of [-1,1]){
    const l=d*1.471-.326,b=d*1.471+.326;
    B(l,0,1.159,b,.366,1.938,red);
    B(l,0,4.412,b,.351,5.652,red);
    frame(l,b,.034,1.946,4.407,.051,.132,painted);
    panel(l+.051,b-.051,.164,1.986,4.369,clear);
    B(l-.063,-.093,1.833,b+.064,.334,1.961,painted);
    B((l+b)/2-.012,.089,2,(l+b)/2+.011,.131,4.379,glint);
    for(let j=1;j<6;j++) {
      const t=div(j,6,1.97,4.381),w=j===3?.029:.013;
      B(l+.047,.066,t-w,b-.051,.151,t+w,painted);
    }
    flatArch(l-.036,b+.036,4.405,7);
  }
  for(const [a,b] of [[-2.039,-1.797],[-1.145,-.628],[.628,1.145],[1.797,2.039]])
    B(a,0,1.057,b,.411,5.608,red);
  stoneBase(-2.039,2.039,0,1.335,5);
  B(-2.039,.003,5.551,-.658,.393,8.385,red);
  B(.658,.003,5.551,2.039,.392,8.385,red);
  B(-.661,.003,7.284,.662,.399,8.38,red);
  sash(-.659,.659,5.627,7.284,true,6);
  B(-2.001,1.897,.977,2.024,2.249,8.372,room);
  for(let i=0;i<9;i++)B(-.915,.711+i*.126,1.235,.915,.85+i*.126,1.486+i*.233,oak);
  emitter(v(-.815,1.142,3.687),3.39,.763,0xffcd8f);
}

function porticoColumn(x,y,index){
  // Fluted sandstone shaft. Each hollow runs between the lower torus and
  // a narrower neck. Build it as one pleated profile rather than stripes.
  const section=[ [1.33,.271,.259,gold],[1.43,.27,.261,beige],
    [1.491,.261,.238,mould],[1.556,.253,.261,sand],
    [1.59,.261,.224,beige],[1.633,.228,.208,gold],
    [1.687,.218,.232,beige],[1.721,.216,.197,sand] ];
  B(x-.298,y-.292,1.313,x+.297,y+.291,1.451,gold);
  for(let i=0;i<section.length;i++){
    const [z,r,t,m]=section[i];
    rodZ(x,y,z,i===section.length-1?1.788:section[i+1][0],r,m,20,t);
  }
  const n=16;
  const pt=(i,z,r)=>v(x+Math.cos(i*tau/n)*r,y+Math.sin(i*tau/n)*r,z);
  for(let i=0;i<n;i++){
    for(let j=0;j<4;j++){
      const radii=[.194,.193,.174,.193,.194],a=i+j*.25,b=i+(j+1)*.25;
      const r=radii[j],s=radii[j+1];
      quad(pt(a,1.761,r),pt(b,1.761,s),pt(b,4.914,s*.831),pt(a,4.914,r*.831),
        j===1||j===2?mould:index%3===2?sand:gold);
    }
  }
  for(const [z,h,r,t,m] of [[4.894,4.945,.171,.187,sand],[4.945,4.986,.189,.191,mould],
    [4.987,5.025,.178,.198,gold],[5.025,5.091,.201,.242,beige],[5.092,5.125,.236,.23,mould]])
    rodZ(x,y,z,h,r,m,18,t);
  B(x-.243,y-.248,5.114,x+.247,y+.251,5.198,sand);
  B(x-.263,y-.267,5.187,x+.271,y+.267,5.234,beige);
}
function entablature(a,b) {
  span(a,b,w=>{
    B(.037,.017,5.224,w-.033,.293,5.613,sand);
    for(const [z,h,o,m] of [[5.176,5.236,.058,gold],[5.227,5.259,.087,beige],
      [5.263,5.307,.012,mould],[5.519,5.583,.069,gold],[5.582,5.625,.099,beige],
      [5.63,5.687,.141,sand],[5.685,5.723,.151,cold]])B(-o,-o,z,w+o,.164,h,m);
    const n=Math.max(1,Math.round(w/.773));
    for(let j=0;j<n;j++){
      const x=div(j+.5,n,0,w);
      for(let k=-1;k<=1;k++)B(x-.043+k*.044,-.043,5.314,x-.011+k*.044,.066,5.526,gold);
      for(let k=0;k<4;k++)B(x-.087+k*.052,-.068,5.264,x-.057+k*.052,.008,5.304,mould);
      if(j===n-1)continue;
      const c=div(j+1,n,0,w);
      rod(v(c,.03,5.414),v(c,-.02,5.414),.087,mould,12);
      rod(v(c,-.02,5.414),v(c,-.049,5.414),.041,beige,8,.024);
      for(let i=0;i<7;i++){
        const t=i*tau/7;
        rod(v(c,-.037,5.414),v(c+.064*Math.cos(t),-.04,5.414+.064*Math.sin(t)),.019,gold,5,.012);
      }
    }
  });
}
function portico() {
  columns.forEach(([x,y],j)=>porticoColumn(x,y,j));
  const p=[[-3.218,0],[-3.218,-.724],[-1.267,-.724],[-1.267,-2.153],
    [1.29,-2.153],[1.29,-.725],[3.257,-.725],[3.257,0]];
  slab(p,5.202,5.611,beige,roofLead,course);
  for(let i=0;i<p.length-1;i++)entablature(p[i],p[i+1]);
  B(-.048,-1.363,5.032,.048,-1.286,5.207,darkBrass);
  rodZ(0,-1.327,4.933,5.073,.084,lamp,9,.134);
  rodZ(0,-1.327,5.067,5.092,.134,gold,10);
  emitter(v(0,-1.321,4.843),4.614,1.584,0xffd39b);
  rodZ(0,-1.328,4.885,4.969,.098,new M(0xffd598,1.74),9);
  B(-2.916,-.099,4.516,2.926,-.013,5.018,brickBase);
}
function handrail(x,y,z,t,h){
  for(let [a,b] of [[y,z],[t,h]]){
    rodZ(x,a,b-.086,b+.942,.027,rail,9);
    rodZ(x,a,b-.023,b+.045,.061,railFoot,9);
  }
  tube([v(x,y-.167,z+.82),v(x,y-.167,z+.939),v(x,y,z+.939),
    v(x,t,h+.939),v(x,t+.174,h+.939),v(x,t+.174,h+.839)],.028,rail,9);
}
function sideWalk(stations){
  for(let j=1;j<stations.length;j++){
    const a=stations[j-1],b=stations[j];
    const start=a[0]<b[0]?a:b,end=start===a?b:a;
    const at=(t,d,dh=0)=>v(div(t,1,start[0],end[0]),div(t,1,start[1],end[1])+d,div(t,1,start[2],end[2])+dh);
    for(let k=0;k<6;k++){
      const u=k/6,t=(k+1)/6;
      for(let i=0;i<4;i++){
        const l=div(i,4,-pathRadius,pathRadius),r=div(i+1,4,-pathRadius,pathRadius);
        quad(at(u,l),at(t,l),at(t,r),at(u,r),i%3===1?sillWhite:gardenStone);
        beam(at(t,l,.003),at(t,r,.003),.006,.011,cold,Z);
        beam(at(u,l,.004),at(t,l,.004),.006,.009,cold,Z);
      }
    }
    for(let d of [-pathRadius,pathRadius]){
      const low=at(0,d),high=at(1,d),a0=v(low.x,low.y,.173),b0=v(high.x,high.y,.173);
      if(d<0)quad(a0,b0,high,low,cold);else quad(b0,a0,low,high,cold);
      beam(low.add(Z.scale(.047)),high.add(Z.scale(.047)),.129,.17,lime,Z);
      for(let i=0;i<3;i++){
        const x=at(i/3,d);
        rod(x,x.add(Z.scale(.926)),.023,rail,7);
      }
      if(j===(start===a?stations.length-1:1))rod(high,high.add(Z.scale(.926)),.023,rail,7);
      for(let h of [.531,.927])beam(at(0,d,h),at(1,d,h),.039,.043,rail,Z);
    }
  }
}
function paving(){
  const n=29;
  for(let i=0;i<n;i++){
    const a=div(i,n,-terraceHalf,terraceHalf),b=div(i+1,n,-terraceHalf,terraceHalf);
    // The shallow curved garden stair runs the width of the approach.
    // Front nosings follow the same control curve as the controller.
    for(let k=0;k<4;k++){
      const z=outerStair[k],h=outerStair[k+1];
      const p=v(a,stairLine(a,k),h),q=v(b,stairLine(b,k),h);
      const u=p.add(Y.scale(outerDepth)),t=q.add(Y.scale(outerDepth));
      const d=Z.scale(z-h);
      quad(p,q,t,u,k===1?sillWhite:gardenStone);
      quad(p.add(d),q.add(d),q,p,gardenStone);
      beam(p.sub(Z.scale(.033)),q.sub(Z.scale(.033)),.049,.054,lime,Z);
      beam(p.sub(Z.scale(.069)),q.sub(Z.scale(.069)),.013,.017,course,Z);
      if((k%2+i)%3===1)beam(p,u,.006,.013,cold,Z);
      if(i===0)quad(p.sub(Z.scale(h-.097)),p,u,u.sub(Z.scale(h-.097)),cold);
      if(i===n-1)quad(q.sub(Z.scale(h-.097)),t.sub(Z.scale(h-.097)),t,q,cold);
    }
    const paved=(x,k)=>v(x,div(k,8,stairLine(x,4),.139),gardenEntranceZ);
    for(let j=0;j<8;j++){
      const p=paved(a,j),q=paved(b,j),t=paved(b,j+1),r=paved(a,j+1);
      quad(p,q,t,r,(i*7+j)%6===3?sill:gardenStone);
      beam(q,t,.005,.012,cold,Z);beam(p,q,.005,.011,cold,Z);
    }
  }
  for(let x of handrails){
    const a=stairLine(x,0),b=stairLine(x,4);
    const points=[[a-.342,.211],[a+.023,.211],[b-.128,gardenEntranceZ],[b+.244,gardenEntranceZ]];
    for(let [y,h]of points){
      rodZ(x,y,h-.086,h+.941,.023,rail,9);
      rodZ(x,y,h-.016,h+.051,.058,railFoot,9);
    }
    tube(points.map(([y,h])=>v(x,y,h+.941)),.027,rail,9);
  }
  for(let side of [-1,1]){
    const x=side*terraceHalf;
    const end=side>0?-3.899:-3.516;
    B(x-.112,end,.087,x+.109,.161,.778,gardenStone);
    B(x-.17,end,.737,x+.173,.146,.815,lime);
    const p=v(x,stairLine(x,0),.208),q=v(x,stairLine(x,4),gardenEntranceZ);
    beam(p,q,.298,.206,cold,Z);
  }
  for(let path of returns)sideWalk(path);
  for(let j=0;j<porchWidths.length;j++){
    const y=stairsFront+j*innerDepth,z=div(j+1,porchWidths.length,gardenEntranceZ,porchZ),
      w=porchWidths[j],b=j===porchWidths.length-1?.037:y+innerDepth+.019;
    B(-w,y,gardenEntranceZ-.021,w,b,z-.027,cold);
    B(-w-.017,y-.026,z-.043,w+.016,b,z,gardenStone);
    B(-w-.021,y-.022,z-.061,w+.017,y+.002,z-.043,course);
    for(let u of [-2.739,-1.347,.026,1.387,2.751])B(u-.005,y-.026,z-.043,u+.006,b,z+.003,grey);
  }
  for(const d of [-1,1]){
    const foot=v(d*4.358,-3.914,.781),head=v(d*3.377,-.096,1.711);
    beam(foot,head,.149,.242,gardenStone,Z);
    beam(foot.add(Z.scale(.066)),head.add(Z.scale(.066)),.046,.292,lime,Z);
    for(let j=0;j<7;j++){
      const a=mix(foot,head,j/7),b=mix(foot,head,(j+1)/7);
      beam(v(a.x,a.y,(a.z+gardenEntranceZ)/2),v(b.x,b.y,(a.z+gardenEntranceZ)/2),Math.max(.094,a.z-gardenEntranceZ),.187,cold,Z);
    }
  }
}
function eaves(a,b,z,side=false){
  span(a,b,w=>{
    for(const [v,h,q,m] of [[-.315,-.269,.084,sillWhite],[-.26,-.179,.113,ivory],
      [-.161,-.115,.147,lime],[-.106,.011,.467,painted],[.019,.087,.482,sillWhite],
      [.069,.12,.526,roofLead]])B(-.033,-q,z+v,w+.03,.039,z+h,m);
    const n=Math.round(w/(side?.491:.434));
    for(let j=0;j<n;j++){
      const x=div(j+.5,n,0,w);
      B(x-.073,-.395,z-.206,x+.073,-.058,z-.085,painted);
      B(x-.051,-.351,z-.232,x+.049,-.112,z-.197,sillWhite);
      B(x-.074,-.431,z-.152,x+.073,-.381,z-.082,lime);
    }
  });
}
function oculus() {
  const z=9.673;
  // Circular rosette with three rings, a leaded centre and radial lights.
  rod(v(0,-.042,z),v(0,-.113,z),.627,room,40);
  rod(v(0,-.127,z),v(0,-.137,z),.592,highGlass,40);
  for(let [r,w,y,t,m] of [[.579,.068,-.176,.178,painted],[.538,.052,-.208,.098,sillWhite],
      [.159,.024,-.201,.047,glint],[.347,.017,-.196,.052,painted],[.032,.026,-.209,.083,beige]])
    circular(0,z,r,y,w,t,m,36);
  for(let i=0;i<18;i++){
    const a=tau*i/18,c=Math.cos(a),s=Math.sin(a);
    const r=i%3===0?.031:.181;
    rod(v(r*c,-.195,z+r*s),v(.559*c,-.195,z+.559*s),i%3===0?.015:.012,glint,5);
  }
  rod(v(0,-.186,z),v(0,-.228,z),.049,painted,10);
}
function pediment(){
  const left=v(-6.426,-.063,8.413),peak=v(0,-.063,10.919),right=v(6.421,-.063,8.413);
  tri(left,right,peak,redder);
  for(let [a,b] of [[left,peak],[peak,right]]){
    beam(a,b,.143,.713,lime,Z);
    beam(a.add(v(0,-.011,.094)),b.add(v(0,-.011,.094)),.069,.853,painted,Z);
    beam(a.add(v(0,-.003,.14)),b.add(v(0,-.003,.14)),.048,.894,roofLead,Z);
    const c=a.add(v(0,.003,-.158)),d=b.add(v(0,.003,-.158));
    beam(c,d,.104,.375,sillWhite,Z);
    for(let j=0;j<16;j++){
      const x=mix(a,b,(j+.5)/16);
      B(x.x-.072,-.364,x.z-.196,x.x+.074,-.038,x.z-.041,painted);
      B(x.x-.049,-.289,x.z-.223,x.x+.047,-.062,x.z-.163,ivory);
    }
  }
  quad(left,peak,peak.add(v(0,5.872,-.064)),left.add(v(0,2.517,.008)),roofTin);
  quad(peak,right,right.add(v(0,2.502,.003)),peak.add(v(0,5.872,-.064)),roofLight);
  for(let i=0;i<17;i++){
    const x=mix(left,right,(i+.5)/17),f=1-Math.abs(x.x/6.426);
    const a=v(x.x,-.065,8.435+f*2.493);
    beam(a,a.add(v(0,1.009+4.913*f,-.049)),.021,.044,roofLead,X);
  }
  oculus();
}
function chimney(x,y,top,w,d){
  const bottom=8.071;
  B(x-w/2,y-d/2,bottom,x+w/2,y+d/2,top-.106,rust);
  for(let k=0;k<3;k++){
    const z=top-.396+.131*k,t=.043+k*.042;
    B(x-w/2-t,y-d/2-t,z,x+w/2+t,y+d/2+t,z+.134,k%2?redder:red);
  }
  B(x-w/2-.109,y-d/2-.112,top-.033,x+w/2+.113,y+d/2+.112,top+.051,course);
  for(let u of [-1,1]){
    const p=x+u*w*.203;
    B(p-.127,y-.168,top+.026,p+.126,y+.157,top+.153,brickBase);
    B(p-.091,y-.133,top+.141,p+.09,y+.121,top+.168,blackened);
  }
  rim(rect(x-w/2-.057,y-d/2-.054,x+w/2+.054,y+d/2+.057),8.449,8.941,.109,roofLead);
}
function houseRoof(){
  const a=v(-10.551,-.49,8.499),b=v(10.555,-.49,8.499),
    c=v(10.541,14.87,8.498),d=v(-10.569,14.88,8.504),
    p=v(-5.948,6.937,10.808),q=v(5.949,6.931,10.808);
  quad(a,b,q,p,roofLight);tri(b,c,q,roofTin);
  quad(c,d,p,q,roofTin);tri(d,a,p,roofLight);
  beam(p,q,.113,.198,roofLight,Z);
  for(let [s,t] of [[a,p],[b,q],[c,q],[d,p]])beam(s,t,.081,.129,roofLead,Z);
  for(const [s,t,u,r,n] of [[a,b,p,q,30],[c,d,q,p,30],[d,a,p,p,19],[b,c,q,q,19]]){
    for(let i=1;i<n;i++){
      const x=mix(s,t,i/n),y=mix(u,r,i/n);
      beam(x,y,.025,.029,roofLead,Z);
    }
  }
  for(const x of [-9.331,9.302])for(const y of [1.517,12.381]){
    chimney(x,y,y<3?11.003:10.983,.997,.571);
  }
  for(const [u,t] of [[-4.052,8.651],[3.779,4.852]])flasher(u,t,9.389,10.906,.083,roofLead);
  pediment();
}

function commemorative(){
  // The east wall carries a memorial in an arched limestone recess.
  const x=6.57,z=4.011,r=1.66;
  B(x-2.248,-.122,.256,x+2.253,.015,1.143,rubble);
  B(x-2.338,-.244,.953,x+2.351,.017,1.17,cold);
  B(x-2.045,-.165,1.117,x+2.055,.012,1.271,beige);
  B(x-1.718,-.059,1.265,x+1.716,.042,z+.061,brickBase);
  for(let i=0;i<24;i++){
    const a=div(i,24,0,pi),b=div(i+1,24,0,pi);
    tri(v(x,-.073,z),v(x+Math.cos(a)*r,-.073,z+Math.sin(a)*r),v(x+Math.cos(b)*r,-.073,z+Math.sin(b)*r),brickBase);
  }
  for(let sign of [-1,1]){
    const p=x+sign*(r+.212);
    for(let j=0;j<7;j++){
      const k=div(j,7,1.204,z),u=div(j+1,7,1.204,z);
      B(p-.187,-.221,k+.007,p+.193,-.063,u-.006,j%3?sill:cream);
    }
    B(p-.236,-.258,3.899,p+.237,-.022,4.013,ivory);
  }
  circular(x,z,r,-.223,.412,.245,cream,33,0,pi);
  circular(x,z,r-.038,-.253,.067,.073,ivory,33,0,pi);
  for(let i=0;i<17;i++){
    const t=i*pi/16;
    beam(v(x+r*Math.cos(t),-.239,z+r*Math.sin(t)),v(x+(r+.418)*Math.cos(t),-.239,z+(r+.418)*Math.sin(t)),.018,.036,cold,Y);
  }
  B(x-.151,-.308,z+r-.129,x+.153,-.192,z+r+.474,beige);
  B(x-.831,-.187,1.967,x+.829,-.052,3.861,darkBrass);
  frame(x-.831,x+.831,-.219,1.961,3.865,.079,.037,gold);
  B(x-.68,-.192,2.117,x+.68,-.187,3.691,blackened);
  // The inscription is unconfirmed. Use small patinated lines only.
  for(let j=0;j<14;j++){
    const a=j===0?.297:j%5?.567:.438;
    panel(x-a,x+a,-.199,3.523-.083*j,3.545-.083*j,beige);
  }
}
function house(){
  const w=10.096,d=14.418,t=8.381;
  for(let [a,b,x,id] of [[-w,-6.012,-8.027,0],[-6.012,-2.039,-4.019,1],
      [2.039,6.012,4.012,3],[6.012,w,8.018,4]])bay(a,b,x,id);
  // Darker worn courses in the splash zone and narrow repaired strips.
  for(const [a,b] of [[-10.064,-3.649],[3.665,10.068]]){
    for(let k=0;k<4;k++){
      const y=1.129+k*.076;
      panel(a,b,-.012,y,y+.062,k===2?rust:brickBase);
      for(let j=0;j<25;j++){
        if((j*17+k*3)%7>=3)continue;
        const l=a+.162+k*.038+.228*j;
        panel(l,l+.218,-.017,y,y+.059,(k+j)%2?cap:red);
      }
    }
    panel(a,b,-.017,1.435,1.441,rubble);
  }
  for(let y of [1.218,5.019,5.129]){
    const lo=y>2?-w:-w-.012,hi=y>2?w:w+.015;
    if(y<2){
      for(let [a,b] of [[lo,-3.661],[3.669,hi]])B(a,-.021,y,b,.066,y+.055,brickBase);
    }else B(lo,-.047,y,hi,.073,y+.071,cap);
  }
  for(let side of [-1,1]){
    const x=side*w;
    span([x,side>0?0:d],[x,side>0?d:0],l=>{
      stoneBase(0,l,0,1.016,21);
      B(0,0,1.019,l,.53,t,red);
      B(0,-.036,5.028,l,.094,5.184,cap);
      rainpipe(side>0?.383:l-.383,-.097,.26,8.253,.058,roofLead);
      rainpipe(side>0?l-.468:.455,-.106,.351,8.281,.061,roofLead);
      if(side>0)commemorative();
    });
  }
  B(-w,d-.369,.041,w,d,t,red);
  B(-w+.434,.422,8.137,w-.414,d-.326,8.306,pitch);
  for(let [a,b] of [[[-w,0],[w,0]],[[w,0],[w,d]],[[w,d],[-w,d]],[[-w,d],[-w,0]]])
    eaves(a,b,8.388);
  for(let z of [1.211,5.477]){
    B(-w+.374,.429,z-.153,w-.414,d-.381,z,oak);
    B(-8.919,2.239,z+.104,8.876,8.674,z+3.158,room);
  }
  for(let x of [-9.858,-2.038,2.046,9.881])B(x-.101,.144,1.087,x+.104,2.111,8.147,redder);
  frontDoor();portico();
  houseRoof();
}
function frenchPair(a,b,z,h){
  const centre=(a+b)*.5;
  frame(a,b,.013,z,h,.059,.242,painted);
  panel(a,b,1.777,z,h,room);
  B(a-.034,-.099,z-.079,b+.033,.537,z+.037,sillWhite);
  for(const [l,r] of [[a+.06,centre-.008],[centre+.008,b-.06]]){
    frame(l,r,.082,z+.033,h-.517,.057,.111,painted);
    frame(l,r,.093,h-.497,h-.07,.041,.08,glint);
    panel(l+.033,r-.033,.119,z+.096,h-.109,clear);
    B((l+r)/2-.016,.076,z+.037,(l+r)/2+.016,.103,h-.041,ivory);
    for(let i=1;i<6;i++){
      const k=div(i,6,z+.093,h-.548);
      B(l+.027,.076,k-.018,r-.021,.113,k+.018,painted);
    }
    const x=l+.069;
    rodZ(x,.025,z+.693,z+1.271,.021,darkBrass,7);
    B(x-.021,.026,z+.722,x+.023,.117,z+.779,brass);
    B(x-.021,.026,z+1.187,x+.023,.117,z+1.239,brass);
  }
  flatArch(a-.062,b+.067,h,13);
}
function westWings(){
  // The two additions step back independently. There is a genuine return
  // to the main house, with a separate paired French door and transom.
  const p=[[562.804,-1073.683],[571.768,-1073.691],[571.768,-1076.024],
    [578.939,-1076.037],[578.896,-1066.832],[562.83,-1066.836]];
  B(562.911,-1071.683,.082,578.997,-1066.788,8.408,red);
  B(572.119,-1074.045,.103,578.991,-1071.602,8.477,rust);
  for(const j of [0,1,2,5])span(p[j],p[(j+1)%p.length],w=>{
    if(j===0){
      for(let i=0;i<3;i++)bay(i*w/3,(i+1)*w/3,(i+.5)*w/3,11+i,8.536,true);
    }else if(j===2) {
      bay(0,2.401,1.213,16,8.517,true);
      bay(w-2.403,w,w-1.217,20,8.517,true);
      const l=w*.5-.823,b=w*.5+.825;
      B(2.401,0,.206,l,.439,8.51,red);
      B(b,0,.207,w-2.402,.436,8.51,red);
      B(l,0,.236,b,.423,1.239,brickBase);
      B(l,0,4.268,b,.439,5.511,red);
      B(l,0,5.499,l+.305,.411,7.158,red);
      B(b-.305,0,5.499,b,.409,7.148,red);
      B(l,0,7.152,b,.421,8.533,red);
      frenchPair(l,b,1.24,4.281);
      sash(l+.297,b-.297,5.502,7.162,true,23,true);
      for(let i=0;i<6;i++){
        const z=1.197-i*.16;
        B(l-.282,-.403-i*.301,.172,b+.261,-.021-i*.304,z,gardenStone);
        B(l-.298,-.421-i*.301,z-.038,b+.273,-.21-i*.305,z+.052,beige);
      }
      for(let x of [l-.191,b+.176])handrail(x,-2.146,.258,-.331,1.251);
    }else {
      B(0,-.003,.078,w,.479,8.564,red);
      if(j===5){
        B(1.177,-.046,1.243,w-1.019,.212,1.441,rust);
        B(1.469,-.058,3.725,w-1.423,.109,4.214,brickBase);
        rainpipe(w-.372,-.097,.256,8.511,.061,roofLead);
      }
    }
    B(-.012,-.025,4.806,w+.016,.115,4.912,cap);
    B(-.019,-.082,8.276,w+.021,.153,8.499,sill);
    B(-.036,-.123,8.485,w+.031,.116,8.577,painted);
  });
  slab(p,8.432,8.579,red,oldRoof);
  rim(p,8.528,8.772,.163,brownBrick);
  rim(p,8.753,8.823,.221,roofLead);
  for(let y of [-1073.085,-1070.413,-1067.919])
    B(563.019,y,8.565,578.656,y+.059,8.621,roofLead);
  for(let x of [563.533,571.264])flasher(x,-1067.76,8.556,9.298,.097,roofTin);
  chimney(577.938,-1068.197,10.487,.617,.534);
}
const brownBrick=new M(0x805348,.0215);
export function grange(){
  group('The Grange / raised terrace, garden risers and portico steps');
  place(v(...houseOrigin),v(...houseAxis),paving);
  group('The Grange / 1817 brick house, sashes, fanlight and six-column portico');
  place(v(...houseOrigin),v(...houseAxis),house);
  group('The Grange / west wings and French lights');
  westWings();
}
