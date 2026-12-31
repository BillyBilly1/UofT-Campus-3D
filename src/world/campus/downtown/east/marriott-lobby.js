// Porte cochère, Bay Street drum, arrival windows, north entrance and
// southeast door n5352711827. All lobby surfaces stay behind real glazing.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {
 parcel,forecourt,westFace,poolEnd,hotelBase,cuts,rampOutline,rampLedges,driveHeight as drive,
 drivewayLights,yardTrees,piers,shelters,gates,signs,grassHeight as z,
} from './marriott-plan.js';
import {ring} from './navigation.js';
import {
  tile,polished,shell,warmGrey,darkSand,cap,plaster,joint,
  lighter,slate,brassTrim,blueTrim,glass,recess,film,clear,
  curtainSheer,greyLining,sun,warmLamp,trim,light,interior,shade,
  red,ruby,cherry,pink,pine,sage,globe,emblem,
} from './marriott-stone.js';
import {
  northWest,southWest,southElbow,northElbow,terraceOne,terraceTwo,terraceThree,
  incline,tall,pent,northOrients,southOrients,risers,roofPlan,roofWest,roofEast,
} from './marriott-survey.js';

import {benches,standards} from './marriott-plan.js';
import {poleFlag} from './flags.js';
const cladding=new M(0xc8bbae,.0213),granite=new M(0xb19e8a,.0216),
  salt=new M(0xe2d4c4,.0214),oldStone=new M(0xbda990,.0213),
  dirt=new M(0x5b5244,.327),bark=new M(0x403a32,.345),
  painted=new M(0x626056,.439),alabaster=new M(0xeee5d4,.449),
  glazing=new M(0xb2c7bf,-8.017),streetGlass=new M(0x8ba09e,-7.996),
  tinted=new M(0x7f938c,-8.048),ash=new M(0x584e46,.0218),
  wall=new M(0xc7a988,.414),wood=new M(0xa47557,.0218),
  dark=new M(0x372e28,.388),ribbon=new M(0xd6be98,.418),
  potSheen=new M(0xcaba9e,.493),bronzeFrame=new M(0x61544e,.438),
  linen=new M(0xefeade,.318),mauve=new M(0x954659,.342),plum=new M(0x77284d,.387),
  butter=new M(0xf9e2bd,1.197),black=new M(0x383830,.423);
const ridgeAxes=[1366.994,1375.462,1383.94,1392.427,1400.908];
const rear=-1121.443,edge=-1116.172,sky=5.779;
function glassRidge(c,b,t,folded,spacing){
  const span=2.547;
  const xs=[-span,-2.177,-.21,.21,2.177,span],hs=[6.221,6.302,8.212,8.304,6.303,6.22];
  const roof=(i,y,d=0)=>v(c+xs[i],y,hs[i]+d);
  const rail=(x,y,z,X,Y,Z,r,m=light)=>tube(v(x,y,z),v(X,Y,Z),r,m,6);
  for(let j=0;j<5;j++){
    const m=j===0||j===4?aluminium:j===2?light:glazing;
    quad(roof(j,b),roof(j+1,b),roof(j+1,t),roof(j,t),m);
    quad(roof(j,t),roof(j+1,t),roof(j+1,b),roof(j,b),m);
    tube(roof(j,b),roof(j,t),j===0?.061:.044,light,7);
    const p=roof(j,b),q=roof(j+1,b);
    for(let k=0;k<=spacing;k++){
      const y=b+(t-b)*k/spacing;
      tube(roof(j,y,.046),roof(j+1,y,.046),k===0||k===spacing?.099:.054,light,7);
      if(k===spacing||j===2)continue;
      if(j===1||j===3){
        const a=between([p.x,p.z],[q.x,q.z],.5);
        if(!k)rail(a[0],b,a[1],a[0],t,a[1],.053);
        if(!(k%2))rail(p.x,y,p.z-.083,q.x,y,q.z-.083,.062,blueTrim);
      }
    }
  }
  for(const s of [-1,1]){
    const x=c+s*span;
    rail(x,b,6.211,x,t,6.211,.079);
    B(x-.136,b,sky-.387,x+.136,t,6.224,light);
    B(x-.162,b,6.137,x+.161,t,6.238,aluminium);
    if(s<0)rail(c,b,6.127,c,t,6.127,.072,blueTrim);
    for(let j=0;j<=spacing;j+=2){
      const y=b+j*(t-b)/spacing;
      rail(x,y,6.077,c,y,6.077,.067,aluminium);
      rail(c,y,6.069,c+s*1.14,y,7.217,.038,light);
    }
  }
  for(const y of [b,t]){
    const p=[v(c-span,y,6.167),v(c+span,y,6.167),roof(3,y),roof(2,y)];
    quad(...p,y===b&&!folded?blueTrim:glazing);quad(...p.reverse(),glazing);
    B(c-span-.031,y-.097,5.512,c+span+.032,y+.086,6.219,ribM);
    B(c-span-.112,y-.116,6.166,c+span+.091,y+.121,6.278,light);
    rail(c,y,6.202,c,y,8.242,.061);
    for(const s of [-1,1]){
      rail(c+s*.95,y,6.19,c+s*.95,y,7.447,.042);
      rail(c+s*1.767,y,6.19,c+s*1.767,y,6.656,.036);
    }
  }
}
const ribM=new M(0xa8a99f,.453);
function canopy(){
  const c=1383.918,L=1358.552,R=1404.91,L0=1376.78,R0=1390.954;
  const T=-1102.873,F=-1111.901,plan=[[L,rear],[R,rear],[R,F],[R0,F],
    [R0,T],[L0,T],[L0,F],[L,F]];
  const north=[[c-2.446,F+.302],[c+2.446,F+.302],[c+2.446,T-.24],[c-2.446,T-.24]];
  const holes=[north,...ridgeAxes.map(x=>ring([x-2.417,rear+.158,x+2.417,edge-.167]))];
  slab(plan,5.094,sky,plaster,ribM,linen,holes);
  for(const [i,x]of ridgeAxes.entries())glassRidge(x,rear+.066,edge,false,4);
  glassRidge(c,F+.213,T-.142,true,6);
  sides(plan,(a,b,index)=>{
    if(index===0)return;
    const f=bay(a,b),n=Math.max(1,Math.round(f.n/1.761));
    f.box(0,-.05,5.021,f.n,.526,5.219,aluminium);
    f.box(0,-.028,5.219,f.n,.321,5.289,steel);
    f.box(0,-.072,5.286,f.n,.371,5.694,light);
    f.box(0,-.084,5.696,f.n,.367,5.741,blueTrim);
    f.box(0,-.092,5.751,f.n,.215,5.886,aluminium);
    for(let i=1;i<n;i++){
      const x=i*f.n/n;f.box(x-.009,-.09,5.293,x+.008,.017,5.699,nickel);
    }
    for(let i=0;i<n;i++){
      const p=f.p((i+.5)*f.n/n,.683,5.083);
      pole(p.x,p.y,p.z-.034,p.z+.014,.106,painted,11);
      pole(p.x,p.y,p.z-.05,p.z-.021,.075,butter,10);
    }
  });
  for(let i=1;i<ridgeAxes.length;i++){
    const x=(ridgeAxes[i]+ridgeAxes[i-1])/2;
    for(const end of [x-.7,x+.7])B(end-.022,rear,sky-.009,end+.028,F-.114,sky+.034,brassTrim);
  }
  for(const x of [1377.189,1390.592]){
    B(x-.146,F-.234,4.869,x+.167,T-.081,5.129,plaster);
    B(x-.158,F-.238,4.869,x+.177,T-.081,4.935,steel);
  }
  for(const [i,[x,y,r]]of piers.entries()){
    const ext=i===6||i===7;
    const floor=ext?drive:z;
    if(i===0||i===3||i===5){
      B(x-r,y-r,floor-.042,x+r,y+r,5.231,polished);
      for(let j=1;j<6;j++){
        B(x-r-.006,y-r-.006,j*.791+.136,x+r+.006,y+r+.006,j*.791+.15,warmGrey);
      }
      for(let j=0;j<4;j++){
        const u=x-r+r*j*.61;
        B(u-.005,y+r+.003,floor+.152,u+.006,y+r+.011,5.032,warmGrey);
      }
    }else{
      pole(x,y,floor-.05,5.103,r,lighter,21);
      for(const h of [.472,4.621])pole(x,y,h,h+.019,r+.005,joint,21);
    }
    pole(x,y,4.829,5.116,r+.098,ribM,21);
    pole(x,y,floor-.042,floor+.067,r+.071,slate,18);
    pole(x,y,floor+.056,floor+.259,r+.046,brassTrim,18);
    if(i>1&&i<6){
      const s=x>1384?-1:1;
      B(x-.281,y+.096,3.048,x+.268,y+.391,3.513,slate);
      B(x-.216,y+.359,3.102,x+.193,y+.408,3.459,linen);
      B(x-.202,y+.41,3.273,x+.191,y+.417,3.286,dark);
    }
  }
  for(const [i,x]of ridgeAxes.entries()){
    if(i>0)B(x-4.782,edge-.029,4.949,x-3.751,F+.019,5.107,lighter);
    for(let j=0;j<4;j++){
      const a=x-2.246+j*1.546;
      pole(a,F-.697,5.012,5.11,.129,ribM,12);
      pole(a,F-.697,4.997,5.062,.093,warmLamp,11);
    }
    emitter(v(x,-1114.171,4.724),8.894,5.614,0xffd79d,4);
  }
}
function mullioned(f,l,r,z0,h,n,insideMat=wall,low=1.438,arrival=false){
  const w=(r-l)/n;
  f.box(l,.012,z0-.049,r,.442,z0+.155,plaster);
  f.box(l,-.029,z0+.111,r,.448,z0+.204,painted);
  f.box(l,.029,h-.179,r,.407,h+.009,brassTrim);
  if(!arrival)f.front(l,r,4.318,z0+.122,h,insideMat);
  for(let i=0;i<n;i++){
    const x=l+i*w;
    f.front(x,x+w,.169,z0+.126,h-.083,arrival?arrivalPane:i%4?tinted:streetGlass);
    f.box(x-.036,.034,z0+.121,x+.041,.313,h+.003,brassTrim);
    f.box(x-.022,.022,z0+.142,x+.029,.094,h-.019,bronzeFrame);
    for(const a of [low,low+1.132,low+2.402]){
      if(a>h-.188)break;
      f.box(x,.047,a,x+w,.251,a+.052,bronzeFrame);
      f.front(x+.031,x+w-.032,.037,a+.031,a+.042,light);
    }
    const id=Math.abs(Math.floor(Math.sin(x*133.783)*1023));
    const top=low+1.716+Math.sin(id)*.1;
    if(arrival)continue;
    if(id%7===2){
      f.box(x+.114,1.443,z0+.251,x+w-.088,1.548,top,curtainSheer);
      for(let k=0;k<6;k++)f.box(x+.217+k*(w-.332)/6,1.402,z0+.272,x+.258+k*(w-.332)/6,1.451,top,greyLining);
    }else if(id%3===0){
      f.box(x+w*.213,1.622,z0+.461,x+w*.886,2.279,z0+.672,plum);
      f.box(x+w*.199,2.12,z0+.471,x+w*.908,2.278,z0+1.018,plum);
      f.box(x+w*.466,2.173,z0+.98,x+w*.508,2.262,z0+1.764,nickel);
      f.box(x+w*.247,2.014,z0+1.711,x+w*.777,2.311,z0+2.037,butter);
    }
  }
  f.box(r-.038,.028,z0+.126,r+.046,.317,h,bronzeFrame);
  f.bed(l,r,.151,arrival?.576:4.361,z0+.041,oldStone);
  f.bed(l,r,4.328,.096,h-.054,linen);
}
function doorway(a,b,wide){
  const f=bay(a,b),w=f.n,n=wide?4:2,p=wide?.632:.353,h=wide?3.083:2.672;
  const m=wide?.243:.156;
  f.bed(0,w,-.253,wide?.577:5.312,z+.024,cladding);
  if(!wide)f.front(0,w,4.722,z+.027,h+.256,ash);
  f.front(.128,w-.143,2.317,h-.03,h+.248,butter);
  f.box(.03,-.088,z+.012,w-.043,.043,z+.061,light);
  for(let j=0;j<4;j++){
    const x=.2+j*.079;
    f.box(x,.507,z+.05,w-x,.57,z+.069,brassTrim);
  }
  for(const s of [0,1]){
    const x=s?w-p:0;
    f.box(x,.02,z,x+p,.43,h+.217,tile);
    for(let i=0;i<4;i++)f.front(x,x+p,.013,.971+i*.591,.986+i*.591,joint);
    f.box(x+.068,-.046,1.698,x+p-.065,.094,2.087,slate);
    f.box(x+.116,-.066,1.772,x+p-.104,.024,2.012,warmLamp);
    f.box(x+.122,-.078,1.817,x+p-.118,-.011,1.837,gasket);
  }
  const pitch=(w-2*p)/n;
  for(let j=0;j<n;j++){
    const x=p+j*pitch;
    f.front(x,x+pitch,m,z+.045,h,wide?arrivalPane:clear);
    f.front(x+.018,x+pitch-.014,m+1.719,z+.033,h,wide?arrivalPane:streetGlass);
    f.box(x-.038,m-.132,z+.047,x+.027,m+.087,h,steel);
    f.box(x,m-.12,z+.129,x+pitch,m+.047,z+.297,bronzeFrame);
    f.box(x,m-.106,h-.128,x+pitch,m+.071,h,bronzeFrame);
    f.box(x+.056,m-.019,1.408,x+pitch-.038,m+.022,1.455,white);
    const X=x+(j%2?.196:pitch-.192);
    tube(f.p(X,m-.263,.921),f.p(X,m-.262,1.762),.027,brass,8);
    for(const Z of [1.001,1.672])f.box(X-.019,m-.271,Z,X+.026,m-.02,Z+.044,brassTrim);
    f.box(x+.122,m-.072,1.833,x+.275,m+.012,2.048,nickel);
    f.box(x+.138,m-.084,1.852,x+.25,m-.069,2.022,slate);
  }
  f.box(w-p-.039,m-.132,z+.039,w-p+.057,m+.091,h,steel);
  f.box(0,-.079,h,w,.51,h+.341,bronzeFrame);
  f.box(.039,-.113,h+.292,w-.04,.52,h+.352,nickel);
  const t=wide?5.288:4.235;
  f.front(.019,w-.028,.119,h+.344,t,glazing);
  f.front(0,w,1.294,h+.331,t,sun);
  for(let j=0;j<=n;j++)f.box(p+j*pitch-.028,.029,h+.316,p+j*pitch+.032,.386,t,painted);
  f.box(.017,-.041,t-.238,w-.031,.445,t+.041,cladding);
  f.box(.022,-.173,h+.031,w-.022,-.093,h+.073,brassTrim);
  if(wide){
    span(a,b,()=>type('Marriott',w*.5,-.125,h+.181,1.958,.2,linen,2,.039,brass));
    for(const x of [.268,w-.269]){
      const p=f.p(x,-.131,2.479);
      pole(p.x,p.y,2.393,2.647,.093,brassTrim,11);
      globe(p.x,p.y,2.738,.173,warmLamp);
    }
  }
  const g=f.p(w*.5,.617,2.517);
  emitter(g,6.042,2.327,0xffdc9f);
}
const arrivalPane=new M(0xc3d6d5,-8.362);
// Approximate positions behind the north glazing. The historical
// entrance photograph looks along the counter, across two red rugs.
// The new design marked "coming soon" and the convention level's
// reception desk are deliberately not used for the street lobby.
function reception(){
  const amber=new M(0xc78348,.0218), honey=new M(0xb17642,.0218),
   ringTone=new M(0xb36249,.0213), upholstery=new M(0x46586a,.333),
   ink=new M(0x394153,.437), milk=new M(0xf8e4bc,1.491),
   translucent=new M(0xcdb79b,1.143), carpet=new M(0x952a32,.0213),
   woven=new M(0xe2af69,.0213),screen=new M(0x273135,.418),
   lamp=new M(0xffdea4,1.82),grey=new M(0xa29789,.0216);
  const b=-1130.439,t=-1121.537;
  B(1362.131,b-.032,z+.012,1403.208,t,z+.035,salt);
  B(1362.147,b-.03,4.168,1403.207,t,4.318,linen);
  B(1362.149,b-.219,z,1403.168,b+.016,4.183,honey);
  B(1362.081,b-.213,z,1362.267,t,4.214,ash);
  B(1402.97,b-.124,z,1403.096,t,4.209,dark);
  for(let i=0;i<39;i++){
    const x=1362.657+i*1.048;
    B(x,b+.011,z+.01,x+.014,b+.023,4.171,ash);
    B(x,b+.021,z+.021,x+.014,t,z+.039,oldStone);
  }
  for(let k=1;k<17;k++){
    const y=t-.521*k;
    B(1362.204,y,z+.03,1403.13,y+.011,z+.041,oldStone);
  }
  B(1362.256,b+.017,z+.017,1403.013,b+.047,z+.156,light);
  for(const h of [1.234,2.154,3.155])B(1362.261,b+.004,h,1403.181,b+.033,h+.015,ash);
  for(const y of [-1122.417,-1126.39])B(1362.207,y,3.972,1403.208,y+.317,4.216,salt);
  for(let j=0;j<4;j++)B(1362.241,-1126.418,4.014+j*.031,1403.192,-1126.381,4.027+j*.031,blueTrim);
  // Low wood-clad columns, with a narrow metallic shoe.
  for(const x of [1365.16,1374.966,1382.056,1392.594,1401.084]){
    const y=-1126.27;
    B(x-.392,y-.409,z,x+.39,y+.404,4.185,amber);
    B(x-.418,y-.425,z+.023,x+.412,y+.416,z+.19,light);
    for(let k=1;k<4;k++){
      const h=z+.979*k;
      B(x-.396,y-.412,h,x+.395,y+.41,h+.014,ash);
    }
  }
  for(const [j,x] of [1387.177,1389.826,1392.527,1395.238].entries()){
    const y=-1128.744;
    B(x-.958,y-.348,z+.032,x+.949,y+.326,z+.218,light);
    B(x-.946,y-.337,z+.214,x+.938,y+.369,z+1.064,wood);
    B(x-.971,y-.359,z+.738,x+.976,y+.443,z+.791,salt);
    B(x-.948,y+.323,z+.166,x-.146,y+.399,z+.749,amber);
    B(x+.424,y+.321,z+.176,x+.949,y+.401,z+.745,honey);
    B(x-.127,y+.281,z+.122,x+.409,y+.489,z+1.107,milk);
    B(x-.968,y-.374,z+1.055,x+.962,y+.399,z+1.093,linen);
    const u=x+.142;
    pole(u,y+.219,z+1.088,z+1.247,.117,dirt,8);
    for(let k=0;k<7;k++){
      const a=k*2.394+.711*j,d=.12+.107*Math.cos(k*1.328);
      const p=v(u,y+.22,z+1.222),q=v(u+d*Math.cos(a),y+.22+d*Math.sin(a),z+1.295+.107*Math.cos(a));
      tube(p,q,.024,k%3?pine:sage,5);
      if(k%3===1)globe(q.x,q.y,q.z+.037,.048,j===3?mauve:cherry);
    }
    B(x-.723,y-.128,z+1.086,x-.683,y-.061,z+1.339,painted);
    B(x-.906,y-.166,z+1.131,x-.476,y-.07,z+1.392,screen);
    const s=x+.146;
    pole(s,y,2.427,4.189,.011,brassTrim,6);
    pole(s,y,2.374,2.496,.095,brassTrim,10);
    pole(s,y,2.024,2.377,.09,lamp,10);
    pole(s,y,1.999,2.041,.099,light,10);
    emitter(v(s,y+.127,2.163),3.773,4.831,0xffd099,3);
  }
  // Stationary upholstered chairs, circular motifs and slim coffee
  // tables. No people or carried props.
  for(const [j,c] of [1372.311,1389.78,1396.331].entries()){
    const y=-1123.689;
    B(c-2.201,y-1.528,z+.034,c+2.215,y+1.512,z+.056,carpet);
    for(const [dx,dy,r] of [[-1.303,-.851,.532],[.726,-.614,.863],[1.511,.764,.521],[-1.541,.753,.367]]){
      const p=disk(c+dx,y+dy,r,20,r*.756);
      strip(p,.062,-.029,z+.053,z+.061,ringTone,ringTone,ringTone,true);
      strip(p,.14,.065,z+.052,z+.064,woven,woven,woven,true);
    }
    for(const s of [-1,1]){
      const x=c+1.376*s;
      const q=j===1?upholstery:j===2&&s===1?mauve:wall;
      for(const h of [-1,1])for(const d of [-1,1]){
        B(x+h*.331-.037,y+d*.662-.042,z+.037,x+h*.331+.043,y+d*.661+.041,z+.242,dark);
      }
      B(x-.417,y-.83,z+.205,x+.412,y+.824,z+.442,q);
      B(x+.313*s-.114,y-.847,z+.382,x+.313*s+.119,y+.833,z+.899,q);
      for(const d of [-1,1]){
        B(x-.409,y+.784*d-.062,z+.375,x+.347,y+.784*d+.061,z+.638,q);
        B(x+.166*s-.117,y+.363*d-.209,z+.436,x+.166*s+.116,y+.363*d+.21,z+.794,j===1?ink:ringTone);
      }
    }
    B(c-.457,y-.733,z+.379,c+.457,y+.719,z+.427,dark);
    for(const d of [-1,1])for(const s of [-1,1]){
      const x=c+s*.387,t=y+d*.615;
      B(x-.019,t-.018,z+.061,x+.019,t+.019,z+.389,ink);
    }
    pole(c,y,z+.421,z+.581,.141,ash,10);
    for(let k=0;k<5;k++)globe(c+.078*Math.cos(k*1.256),y+.078*Math.sin(k*1.256),z+.614,.05,pine);
    const x=c+.617;
    B(x-2.235,y-1.624,4.126,x+2.188,y+1.184,4.191,translucent);
    for(let k=0;k<18;k++){
      const a=k*TAU/18,X=x+.706*Math.cos(a),Y=y+.706*Math.sin(a);
      const h=3.034+(k%2)*.194;
      pole(X,Y,h+.106,4.153,.009,light,5);
      const A=v(X,Y,h+.224),C=v(X,Y,h-.183);
      for(let e=0;e<4;e++){
        const f=i=>v(X+.117*Math.cos(i*TAU/4),Y+.117*Math.sin(i*TAU/4),h);
        tri(A,f(e),f(e+1),e%2?milk:light);tri(C,f(e+1),f(e),e%2?light:lamp);
      }
    }
    emitter(v(x,y,2.979),6.74,6.934,0xffd799,3);
  }
  B(1380.827,-1124.557,z+.028,1386.999,-1121.584,z+.052,ink);
  for(let i=0;i<11;i++)B(1380.852,-1124.361+.249*i,z+.048,1386.967,-1124.352+.249*i,z+.056,grey);
}
function northGlass(){
  const cuts=[1403.263,1398.471,1391.146,1387.067,1380.794,1376.531,1368.249,1361.769];
  const at=x=>between(northWest,northElbow,(x-northWest[0])/(northElbow[0]-northWest[0]));
  for(let i=0;i<cuts.length-1;i++){
    const a=at(cuts[i]),b=at(cuts[i+1]),f=bay(a,b),n=f.n;
    if(i===3)doorway(a,b,true);
    else{
      const w=i===0||i===6?.996:.416;
      f.box(0,-.048,z-.028,w,.722,5.129,polished);
      for(let j=0;j<6;j++)f.front(0,w,-.052,.622+j*.716,.635+j*.716,joint);
      mullioned(f,w,n,z,5.337,Math.round((n-w)/1.435),wall,1.438,true);
      for(let j=0;j<3;j++){
        const x=w+.767+j*1.974;
        if(x>n-.179)break;
        f.box(x-.176,.751,4.537,x+.19,1.015,4.699,butter);
      }
    }
    f.box(0,.159,5.295,n,.662,9.538,plaster);
    f.front(0,n,.145,6.106,8.819,interior);
    for(let j=0;j<20;j++){
      const h=6.116+j*.121;
      f.box(0,.104,h,n,.238,h+.044,slate);
    }
    const s=i%2?-1:1,x=s<0?n:0;
    const dl=f.p(x,-.011,5.92),dr=f.p(x+s*Math.min(n-.053,2.939),-.011,9.269);
    tube(dl,dr,.203,light,5);
    f.box(0,-.058,5.662,n,.319,5.975,tile);
    f.box(0,-.029,8.913,n,.363,9.578,tile);
    f.box(0,-.071,9.427,n,.656,9.609,oldStone);
  }
}
function southDoor(){
  const a=southWest,b=poolEnd[0],x1=1406.823,x2=1410.309;
  const pos=x=>between(a,b,(x-a[0])/(b[0]-a[0]));
  doorway(pos(x1),pos(x2),false);
  const f0=bay(pos(x1),pos(x2));
  f0.box(-.137,-.251,4.11,f0.n+.12,.526,4.341,warmGrey);
  f0.box(.011,.131,4.294,f0.n,.569,9.608,tile);
  for(let j=0;j<20;j++)f0.box(.197,.053,5.237+j*.174,f0.n-.156,.246,5.324+j*.174,blueTrim);
  for(const [left,right,n]of [[a,pos(x1),11],[pos(x2),b,1]]){
    const f=bay(left,right),w=f.n/n;
    for(let j=0;j<n;j++){
      const l=j*w,r=l+w,s=j===10||x2===left[0];
      f.box(l,.016,z-.081,l+.543,.603,9.527,polished);
      for(let k=1;k<11;k++)f.front(l,l+.534,.01,.212+.811*k,.228+.811*k,joint);
      if(s){
        f.box(l+.48,.078,z-.041,r,.531,9.489,warmGrey);
        for(let k=0;k<27;k++)f.box(l+.724,.007,2.292+k*.104,r-.199,.13,2.341+k*.104,nickel);
      }else{
        mullioned(f,l+.536,r,z,4.16,3,sun);
        f.front(l+.539,r,.106,4.417,8.435,film);
        f.front(l+.527,r,.387,4.394,8.652,slate);
        for(let i=0;i<3;i++){
          const x=l+.489+i*(w-.493)/3;
          f.box(x-.026,.029,4.372,x+.051,.415,8.671,light);
        }
        for(const k of [5.114,5.933,6.711,7.47,8.341])f.box(l+.539,.021,k,r,.379,k+.061,brassTrim);
      }
      f.box(l,-.008,4.028,r,.595,4.491,oldStone);
      f.box(l,-.04,8.349,r,.431,9.627,tile);
      f.box(l,-.068,9.392,r,.611,9.65,cap);
    }
  }
}
function colonnade(){
  const arc=westFace.slice(1,13);
  for(let i=0;i<westFace.length-1;i++){
    const a=westFace[i],b=westFace[i+1],f=bay(a,b),w=f.n;
    if(i===0||i===12){
      const rev=i===12;
      f.box(0,-.023,.124,w,.43,.577,darkSand);
      f.box(rev?w-.861:0,-.015,.197,rev?w:.861,.788,9.633,tile);
      mullioned(f,rev?0:.852,rev?w-.857:w,z+.208,4.437,3,greyLining);
      f.box(0,-.121,4.008,w,.435,4.627,salt);
      f.box(0,.314,4.571,w,.641,9.421,interior);
      for(let k=0;k<29;k++){
        const h=4.512+k*.16;
        f.box(.173,.061,h,w-.174,.378,h+.057,slate);
      }
      f.box(0,-.013,8.457,w,.798,9.611,tile);
      const x=rev?w:0;
      const A=f.p(x,-.139,8.936),C=f.p(w-x,-.139,4.836),
        D=f.p(w-x,-.139,6.067),E=f.p(x,-.139,10.134);
      quad(A,C,D,E,cladding);
      quad(E,D,C,A,cladding);
      const U=f.p(x,.321,8.936),W=f.p(w-x,.321,4.836);
      quad(A,U,W,C,warmGrey);quad(C,W,U,A,warmGrey);
    }else{
      f.front(0,w,.03,z,9.592,warmGrey);
      if(i<4||i>8){
        f.front(0,w,.007,.296,4.222,tinted);
        for(let k=0;k<5;k++)f.box(.001,-.03,.478+k*.723,w,.156,.532+k*.723,ribM);
        f.box(0,-.053,.247,.06,.211,4.309,light);
      }else{
        f.front(0,w,0,.35,4.282,cladding);
        for(let k=0;k<5;k++)f.front(0,w,-.016,.35+k*.774,.364+k*.774,joint);
      }
      f.front(0,w,0,5.316,9.554,shell);
      for(let k=0;k<6;k++)f.front(0,w,-.008,5.421+k*.754,5.441+k*.754,warmGrey);
      f.front(.001,.013,-.018,5.199,9.547,joint);
    }
  }
  strip(arc,.439,-.048,4.182,5.359,granite);
  strip(arc,.479,-.237,4.117,4.227,ribM);
  strip(arc,.436,-.119,5.269,5.417,salt);
  strip(arc,.417,-.071,9.438,9.595,oldStone);
  // The awning folds terminate on each side of the centre pier.
  for(const line of [arc.slice(0,5),arc.slice(7)]){
    const P=stations(line,23);
    for(let j=0;j<P.length-1;j++){
      const f=bay(P[j],P[j+1]),a=f.p(0,-.711,3.948),b=f.p(f.n,-.711,3.948),
        c=f.p(f.n,.127,4.196),d=f.p(0,.127,4.196);
      const m=j%2?linen:ash;
      quad(a,b,c,d,m);quad(d,c,b,a,wall);
      f.front(0,f.n,-.711,3.818,3.951,m);
    }
  }
}
function garden(){
  const stem=(x,y,h,s)=>{
    const a=TAU*(s%43)/43;
    for(let j=0;j<6;j++){
      const t=a+j*2.39,r=.27+.033*Math.sin(t*22);
      const u=Math.cos(t),v0=Math.sin(t);
      const c=v(x,y,h),d=v(x+r*u,y+r*v0,h+.197+.206*Math.cos(t)),
        b=v(x+.11*u-.09*v0,y+.11*v0+.09*u,h+.223),e=v(x+.118*u+.069*v0,y+.118*v0-.069*u,h+.198);
      const m=j%2?pine:sage;
      tri(c,b,d,m);tri(c,d,b,m);tri(c,d,e,m);tri(c,e,d,m);
    }
    if(s%4===3)globe(x+.157*Math.cos(a),y+.157*Math.sin(a),h+.271,.064,s%5===3?mauve:linen);
  };
  for(const [i,[l,b,r,t]]of signs.entries()){
    if(i===2)continue;
    const H=.874;
    B(l,b,z-.026,r,t,H,granite);
    B(l-.04,b-.035,z+.045,r+.042,t+.041,z+.127,oldStone);
    B(l-.041,b-.035,H-.026,r+.043,t+.029,H+.082,salt);
    {
      const n=Math.floor((r-l)/.269);
      B(l+.103,b+.091,H+.082,r-.098,t-.093,H+.11,dirt);
      for(let j=0;j<n;j++)stem(l+.18+.262*j,(b+t)*.5+.073*Math.sin(j*.52),H+.121,(i+1)*45+j);
      for(let j=1;j<4;j++){
        const x=l+j*(r-l)/4;B(x-.006,t-.006,.279,x+.006,t+.008,H-.023,warmGrey);
      }
    }
  }
  const L=1360.899,R=1361.608,B0=-1117.371,T=-1111.051;
  B(L,B0,.182,R,T,2.371,oldStone);
  B(L-.051,B0-.046,.26,R+.043,T+.02,.541,granite);
  B(L-.118,B0-.106,2.274,R+.091,T+.088,2.618,tile);
  B(L-.087,B0-.079,2.602,R+.064,T+.054,2.718,salt);
  B(L-.055,B0+.167,.889,L+.033,T-.146,2.263,polished);
  B(L-.07,B0+.148,.867,L+.031,T-.131,.916,bronzeFrame);
  B(L-.071,B0+.147,2.232,L+.039,T-.134,2.272,bronzeFrame);
  span([L,T],[L,B0],w=>{
    type('Marriott',w*.5,-.167,1.378,4.429,.659,red,2,.126,ruby);
    emblem(w*.5,-.149,1.961,.562,.084);
    type('525',w-.668,-.107,.704,.436,.164,brassTrim,1,.049);
  });
  const p0=signs[2];
  B(p0[0],p0[1],z,p0[2],p0[3],.584,polished);
  for(let i=0;i<9;i++)stem(p0[0]-.043,p0[1]+.172+i*.26,.624,i);
  for(const [i,[x,y]]of benches.entries()){
    for(const s of [-1,1]){
      B(x+s*.639-.034,y-.142,z,x+s*.639+.039,y+.212,.738,dark);
      tube(v(x+s*.639,y-.129,.437),v(x+s*.639,y-.323,1.215),.029,bronze,7);
    }
    for(let k=0;k<5;k++){
      B(x-.826,y-.188+k*.084,.653,x+.836,y-.123+k*.084,.724,teak);
      B(x-.836,y-.183-k*.028,.781+k*.091,x+.842,y-.132-k*.028,.849+k*.091,wood);
    }
  }
  for(let j=0;j<3;j++){
    const x=1361.144+j*1.219,y=-1108.068;
    pole(x,y,z-.023,z+.082,.116,slate,10);
    globe(x,y,z+.145,.091,white);
  }
  for(const [i,[x,y]]of standards.entries()){
    poleFlag(x,y,z,9.587,2.67,['United States','Canada','Marriott'][i],15+i);
  }
}
function lowerFace(){
  const p=poolEnd;
  slab(hotelBase,9.278,9.548,plaster,plaster,shade);
  for(let k=0;k<p.length-1;k++){
    const f=bay(p[k],p[k+1]),n=f.n;
    // Adjoining exposed Trios side and the back-of-house returns.
    if(k>=3&&k<11){
      f.front(0,n,.006,.165,9.523,cladding);
      for(let j=0;j<8;j++)f.front(0,n,0,.611+j*1.14,.627+j*1.14,joint);
      continue;
    }
    const t=k>=14;
    if(t&&k<28){
      f.box(0,.097,.125,n,.537,9.627,polished);
      f.box(0,.023,.194,n,.147,.562,darkSand);
      f.box(0,.014,4.271,n,.313,4.733,tile);
      f.box(0,.014,8.723,n,.331,9.622,cap);
      for(let j=0;j<6;j++)f.front(.062,n-.089,.092,.651+j*1.377,.665+j*1.377,joint);
      if(k%4===0||k%4===3){
        f.front(.146,n-.123,.07,.571,4.253,streetGlass);
        f.front(.146,n-.123,.069,4.751,8.644,film);
        for(const x of [.127,n-.159])f.box(x-.038,-.007,.51,x+.034,.121,8.641,brassTrim);
        for(const h of [1.568,2.916,4.161,6.121,7.459])f.box(.114,-.011,h,n-.13,.135,h+.053,ribM);
      }
    }else if(k===1||k===28){
      mullioned(f,.01,n,z,4.521,Math.max(2,Math.round(n/1.624)),greyLining);
      f.box(0,.023,4.417,n,.41,9.618,plaster);
      for(let j=0;j<31;j++)f.box(.119,-.044,4.994+j*.128,n-.116,.124,5.053+j*.128,nickel);
    }else{
      f.box(0,.014,.061,n,.423,9.612,tile);
      for(let i=0;i<7;i++)f.front(.008,n-.009,.001,z+1.164*i,z+1.164*i+.024,joint);
    }
  }
}
export function marriottLobby(){
  group('525 Bay • two-story lobby, arrival hall and southeast side door');
  lowerFace();colonnade();northGlass();reception();southDoor();
  group('525 Bay • six independent rooflights over the arrival lanes');
  canopy();
  group('525 Bay • flag court, lettering, planters and benches');
  garden();
}

