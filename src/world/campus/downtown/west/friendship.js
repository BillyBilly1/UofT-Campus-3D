// 280 Queen Street W. The western return contains the smaller entrance
// to the upper rooms. Its shopfront continues around the chamfer and
// down to Queen instead of ending at the footprint of the older terrace.
import {M,B,X,Y,Z,v,pi,tau,rod,rodZ,quad,tri,face,panel,span,place,group,
  plate,beam,tube,slab,rim,div,frame,text,fittedDoor,corner,flasher,
  glassWell,airUnit,clear,highGlass,lead,zinc,iron,brass,black,ash,sill,
  snow,stone,oak,lamp,onyx,ivory,warmWall,alloy,walnut,cream} from './craft.js';
import {twinBoards} from './queen-retail.js';
import {cornerHouse,friendship,annex,door280} from './soho-plan.js';
import {pitch,charcoal,ink,linen,smoked,putty,puttyMetal,tin,whiteMetal,coke,
  paleLight,greenGlass,linoleum,cable,red,brown,yellowLight,sideGlazing,
  shopLight,cavity,narrowAlley,sash,archedHead} from './queen-joinery.js';
const terracotta=new M(0xa9474a,.0215),rose=new M(0xbd5b5b,.0215),
  wine=new M(0x8c393c,.0215),sienna=new M(0x95403e,.0215),
  slate=new M(0x646c76,.0213),purpleSlate=new M(0x525965,.0213),
  creamTrim=new M(0xf2e6d3,.0212),oil=new M(0x2a2828,.0218),
  darkTrim=new M(0x242328,.384),brushed=new M(0xdbbc80,.43),
  pinkGold=new M(0xffdda1,1.554),creamWall=new M(0xdac7ac,.37925),
  emerald=new M(0x324932,.0217),shade=new M(0x43403c,.0218),
  denim=new M(0x7797b3,.0218),berry=new M(0xd71d32,.321);
function blossom(x,y,z,s){
  const p=v(x,y,z);
  rod(p,p.sub(Y.scale(.039)),.038*s,brass,8);
  for(let i=0;i<5;i++){
    const a=tau*i/5;
    const at=(r,k)=>p.add(v(Math.cos(a+k)*r*s,.011,Math.sin(a+k)*r*s));
    const g=at(.038,-.52),h=at(.105,-.36),j=at(.128,.012),k=at(.111,.421),l=at(.039,.612);
    tri(g,k,l,ivory);tri(g,j,k,ivory);tri(g,h,j,ivory);
  }
}
function fruit(x,y,z,r){
  for(let [a,b,c,d] of [[-.88,-.36,.36,.84],[-.36,.37,.84,1],[.37,.724,1,.76],[.724,.914,.76,.33]])
    rodZ(x,y,z+r*a,z+r*b,r*c,berry,11,r*d);
  for(let i=0;i<5;i++){
    const u=tau*i/5,p=v(x,y,z+r*.866),e=v(Math.cos(u),Math.sin(u));
    tri(p,p.add(e.scale(r)).sub(Z.scale(r*.231)),p.add(e.scale(r*.63)).add(v(-e.y*r*.33,e.x*r*.33)),emerald);
  }
}
function rail(x,y,z,n,w){
  for(let t of [x,x+w])rodZ(t,y,z,z+1.528,.021,brass,7);
  rod(v(x-.04,y,z+1.514),v(x+w+.04,y,z+1.514),.019,brass,7);
  for(let i=0;i<n;i++){
    const r=x+.121+(w-.24)*i/(n-1),t=z+1.293,h=z+.232+.049*(i%5);
    const m=[creamTrim,denim,linen,charcoal,putty,smoked][(i+(i>>2))%6];
    rod(v(r,y,z+1.51),v(r,y,t+.038),.009,brass,5);
    B(r-.055,y-.201,h,r+.053,y+.211,t,m);
    beam(v(r,y-.308,t-.091),v(r,y,t+.081),.071,.097,m,X);
    beam(v(r,y,t+.081),v(r,y+.303,t-.091),.071,.097,m,X);
  }
}
function display(a,b,front,which=0){
  B(a,.023,.07,b,.294,.684,darkTrim);
  B(a-.038,-.076,.643,b+.044,.212,.72,charcoal);
  B(a-.068,-.041,.201,b+.042,.172,.262,oil);
  const n=Math.max(1,Math.round((b-a)/1.46));
  for(let i=0;i<n;i++){
    const u=div(i,n,a,b),t=div(i+1,n,a,b);
    frame(u+.076,t-.074,-.011,.277,.616,.032,.063,oil);
    B(u+.114,-.021,.304,t-.114,.06,.586,oil);
    if(i===Math.floor(n*.5)&&(!front||which===1)){
      B(u+.133,-.035,.323,t-.146,.021,.599,onyx);
      for(let j=0;j<5;j++)B(u+.15,-.044,.339+j*.051,t-.162,.028,.357+j*.051,shade);
    }
    B(u+.016,-.092,.632,t-.015,.072,.681,shade);
    for(let x of [u+.089,t-.093])rod(v(x,-.049,.58),v(x,-.066,.58),.012,lead,6);
  }
  for(let x of [a,b]){
    B(x-.081,-.051,.156,x+.081,.231,4.616,charcoal);
    B(x-.109,-.068,4.278,x+.111,.238,4.696,oil);
    B(x-.114,-.104,.222,x+.119,.214,.679,ink);
    B(x-.032,.209,.623,x+.032,.465,4.533,puttyMetal);
  }
  sideGlazing(a+.071,b-.074,.013,.686,4.382,darkTrim,1,3.659,new M(0x36445c,-7.49));
  if(b-a>2.71)B((a+b)*.5-.016,.031,3.662,(a+b)*.5+.018,.107,4.363,darkTrim);
  B(a-.069,-.065,4.363,b+.065,.298,4.668,oil);
  B(a-.08,-.109,4.482,b+.082,.291,4.537,shade);
  B(a+.098,.366,.559,b-.078,.994,.686,oil);
  const w=b-a;
  for(let i=1;i<=3;i++){
    const x=a+w*i/4;
    rodZ(x,.442,4.207,4.508,.045,iron,7);
    rodZ(x,.442,4.178,4.216,.051,paleLight,7);
  }
  const chain=[];
  for(let i=0;i<=12;i++)chain.push(v(a+.152+(w-.306)*i/12,.572,3.824-.562*Math.sin(pi*i/12)));
  tube(chain,.016,emerald,6);
  for(let [i,f]of [[2,1],[6,0],[9,1]]){
    const p=chain[i];
    if(f)blossom(p.x,p.y,p.z-.056,1);
    else fruit(p.x,p.y,p.z-.187,.131);
  }
  for(let [s,r]of [[.119,.19],[.22,.14],[.835,.172]])fruit(a+w*s,.599,.664+r,r);
  if(front&&which===1){
    rodZ(b-.287,-.081,.194,.635,.022,tin,9);
    for(let z of [.401,.592])rodZ(b-.287,-.081,z,z+.047,.041,darkTrim,10);
  }
  if(front&&which===1)text('ARITZIA',(a+b)/2,.059,.932,1.286,.174,brushed);
}
function nameplate(x,width){
  // Raised brass stems on a black fascia. The two narrow I's do not
  // have the long cross-strokes of the inscription type used elsewhere.
  const p=(u,vv)=>v(x+width*(u/6.092-.5),-.274,4.824+.681*vv);
  const segments=[
    [[.017,0],[.416,1],[.833,0]],[[.161,.374],[.678,.374]],
    [[1.087,0],[1.087,1],[1.417,1],[1.541,.937],[1.599,.817],[1.592,.683],[1.511,.568],[1.344,.489],[1.089,.488]],
    [[1.345,.497],[1.712,.009]],[[2.002,0],[2.002,1]],
    [[2.316,1],[3.146,1]],[[2.736,1],[2.736,0]],
    [[3.399,1],[4.204,1],[3.386,.009],[4.236,.009]],
    [[4.544,.015],[4.544,1]],[[4.921,.003],[5.318,1],[5.744,.006]],
    [[5.044,.365],[5.594,.365]]
  ];
  for(let path of segments)for(let i=1;i<path.length;i++){
    const a=p(path[i-1][0]+.142,path[i-1][1]),b=p(path[i][0]+.142,path[i][1]);
    beam(a,b,.069,.038,brushed,Y);
    beam(a.sub(Y.scale(.037)),b.sub(Y.scale(.037)),.011,.034,pinkGold,Y);
  }
}
function fascia(w,sign){
  B(-.033,-.143,4.677,w+.025,.467,5.732,darkTrim);
  B(-.061,-.207,4.589,w+.054,.223,4.696,ink);
  B(-.076,-.253,5.681,w+.067,.173,5.738,oil);
  B(-.033,-.338,5.716,w+.048,.211,5.779,lead);
  for(let z of [4.68,5.653])B(.029,-.193,z,w-.032,-.061,z+.057,shade);
  const stop=Math.min((w-2.85)*.5,1.073);
  for(let x of [.033,stop,w-stop,w-.033])B(x-.026,-.197,4.713,x+.026,-.112,5.687,oil);
  if(sign){
    nameplate(w/2,Math.min(w-.89,4.354));
    for(let i=0;i<4;i++){
      const x=div(i+.5,4,.139,w-.145);
      B(x-.139,-.412,5.688,x+.134,-.258,5.829,lead);
      B(x-.101,-.409,5.673,x+.106,-.287,5.707,paleLight);
      B(x-.035,-.308,5.734,x+.039,.111,5.772,oil);
    }
  }
}
function recessed280(w){
  const [a,b,d]=door280;
  display(0,a-.139,true);
  display(b+.173,w-.174,true);
  for(let [x,u]of [[a-.149,a],[b,b+.19],[w-.261,w-.007]]){
    B(x,-.073,.097,u,.373,4.767,ink);
    B(x-.024,-.084,.136,u+.017,.316,.886,darkTrim);
    B(x+.011,-.121,.814,u-.009,.223,.871,oil);
    B(x+.009,-.086,3.377,u-.008,.216,3.442,shade);
  }
  for(let x of [a-.038,b-.014])B(x,-.019,.173,x+.052,d+.246,4.693,oil);
  for(let j=0;j<3;j++){
    const t=.011+j*.305,z=.217+(j+1)*.164;
    B(a,t,.147,b,j<2?t+.308:d+.176,z-.013,stone);
    B(a-.001,t-.019,z-.027,b+.006,j<2?t+.301:d+.103,z,creamTrim);
    for(let y of [.052,.085])B(a+.026,t+y,z,b-.031,t+y+.012,z+.004,ash);
  }
  B(a,.005,4.312,b,.927,4.649,darkTrim);
  B(a,.773,4.308,b,d+.247,4.667,warmWall);
  fittedDoor(a+.119,b-.112,d,.71,3.331,darkTrim,clear,true);
  sideGlazing(a+.113,b-.108,d,3.338,4.429,darkTrim,2);
  for(let x of [a,b-.126])B(x,d-.096,.697,x+.122,d+.324,4.414,oil);
  for(let x of [a+.214,b-.222])rodZ(x,.847,4.26,4.362,.067,paleLight,10);
  for(let x of [a+.031,b-.031]){
    B(x-.027,.114,1.128,x+.029,.187,1.379,alloy);
    B(x-.017,.087,1.172,x+.017,.119,1.283,oil);
  }
}
function westDoor(w){
  B(-.045,-.018,.08,.191,.329,4.719,darkTrim);
  B(1.39,-.018,.08,1.673,.329,4.719,darkTrim);
  B(.189,-.018,2.351,1.411,.329,4.719,darkTrim);
  B(.146,.675,.12,1.457,.766,2.556,smoked);
  frame(.207,1.376,.432,.235,2.363,.072,.119,linen);
  sideGlazing(.272,1.302,.46,.305,2.314,iron,1,1.48,highGlass);
  B(.19,-.218,.132,1.411,.721,.252,stone);
  B(.19,-.118,.214,1.405,-.017,.826,ink);
  frame(.225,1.366,-.151,.232,2.369,.053,.089,shade);
  sideGlazing(.287,1.299,-.176,.756,2.293,ink,1,0,highGlass);
  for(let t of [.268,1.331])B(t-.054,-.136,.234,t+.055,.39,2.364,ink);
  B(.23,-.122,2.249,1.369,.386,2.384,charcoal);
  frame(.343,1.247,-.153,.341,.806,.035,.068,oil);
  rodZ(1.134,-.233,1.083,1.389,.019,brushed,9);
  for(let h of [1.108,1.354])rod(v(1.134,-.245,h),v(1.134,-.127,h),.017,brushed,7);
  frame(.236,1.363,-.067,2.491,3.231,.015,.06,puttyMetal);
  text('280',.794,-.088,2.714,.459,.194,snow);
  for(let s of [-1,1])beam(v(.806+s*.648,-.091,3.174),v(.806,-.091,3.361),.047,.137,ink,Z);
  rod(v(.8,-.059,3.393),v(.8,-.262,3.405),.021,lead,8);
  rodZ(.8,-.257,3.26,3.42,.116,lead,9,.039);
  rodZ(.8,-.257,3.241,3.263,.084,lamp,10);
  twinBoards();
  display(1.654,w,false);
  fascia(w,true);
}
function storefront(){
  B(462.942,-1438.119,.273,469.956,-1437.93,4.674,new M(0x534b43,.37928));
  B(462.677,-1438.12,.227,462.963,-1434.139,4.687,new M(0x60534b,.37921));
  B(462.971,-1436.81,.12,469.837,-1433.628,5.754,smoked);
  B(469.932,-1441.713,.114,470.227,-1434.009,5.81,oil);
  B(469.853,-1441.556,.585,469.936,-1437.967,4.51,shade);
  B(462.996,-1438.179,3.764,469.9,-1437.995,4.641,smoked);
  B(463.286,-1438.37,2.828,469.818,-1437.982,3.031,oak);
  for(let x of [463.536,465.54,468.631]){
    B(x-.381,-1438.494,1.176,x+.416,-1438.195,1.339,walnut);
    B(x-.409,-1438.521,1.347,x+.451,-1438.166,1.404,oak);
  }
  for(let i of [5,0,1])span(friendship[i],friendship[(i+1)%6],w=>{
    if(i===5)westDoor(w);
    if(i===0){display(0,w,true,1);fascia(w,false);}
    if(i===1){
      recessed280(w);
      fascia(w,true);
    }
  });
  for(let [x,y] of [[463.542,-1440.912],[468.406,-1440.789]]){
    B(x-.527,y-.208,.627,x+.554,y+.269,.756,darkTrim);
    for(let s of [-1,1])rodZ(x+s*.411,y,.729,2.615,.019,tin,7);
    B(x-.448,y-.021,2.564,x+.442,y+.028,2.612,brass);
    for(let i=0;i<4;i++){
      const a=x-.332+i*.217,b=2.443-.048*i,m=[denim,linen,smoked,creamTrim][i];
      rodZ(a,y,b,2.562,.008,brass,5);
      beam(v(a-.213,y,b-.217),v(a,y,b),.073,.118,m,X);
      beam(v(a,y,b),v(a+.173,y,b-.228),.073,.101,m,X);
      B(a-.078,y-.103,b-.804,a+.069,y+.17,b-.063,m);
    }
  }
  for(let x of [464.833,467.29,469.077])rail(x-.609,-1438.703,.509,7,1.171);
  place(v(461.715,-1434.962),v(0,-1),()=>rail(0,0,.651,8,1.782));
  for(let x of [463.313,465.717,468.323])shopLight(x,-1439.701,4.517,.881,.127);
  slab(friendship,.056,.202,ink,linoleum);
  slab(friendship,4.593,5.693,ink,shade,puttyMetal);
}
function corbel(x,z,ironwork=false){
  for(let j=0;j<5;j++){
    const d=.103+.049*j,w=.077+.019*j,a=z-.387+j*.077;
    B(x-w,-d,a,x+w,.092,a+.088,ironwork?puttyMetal:j>3?rose:wine);
  }
}
// The broad central opening, the narrower end window and their false
// neighbours are different. The 2017 Queen heritage view and the later
// photo across from 278B show an intact blind niche and a glazed niche.
const stoneGrey=new M(0xb7acad,.0212),upperGlass=new M(0x687b8a,-7.47),
  drape=new M(0x938784,.0218),drape2=new M(0xcbbcae,.0218),
  garnet=new M(0x8e333a,.0215),copperRed=new M(0xa94245,.413),
  whitePaint=new M(0xe7e4e0,.427),panelGrey=new M(0x5d6372,.353);
function window280(a,b,z,h,small){
  const mid=(a+b)*.5;
  B(a,.862,z,b,.973,h,smoked);
  B(a,.156,z,b,.89,z+.039,creamTrim);
  B(a,.118,h-.055,b,.907,h,creamWall);
  for(let x of [a,b-.034])B(x,.081,z,x+.034,.881,h,creamWall);
  frame(a,b,.019,z,h,.059,.148,whitePaint);
  const t=small?7.092:8.052;
  for(let j=0;j<(small?1:2);j++){
    const x=small?a:div(j,2,a,b),r=small?b:div(j+1,2,a,b);
    frame(x+.017,r-.017,.037,z+.054,t,.031,.089,puttyMetal);
    frame(x+.013,r-.016,.055,t-.004,h-.056,.029,.071,puttyMetal);
    panel(x+.039,r-.043,.073,z+.076,t-.016,upperGlass);
    panel(x+.043,r-.041,.089,t+.016,h-.078,upperGlass);
    B(x+.032,.013,t-.035,r-.021,.149,t+.029,whiteMetal);
    const n=small?11:12;
    for(let k=0;k<n;k++){
      const u=div(k,n,x+.046,r-.047),b1=div(k+.992,n,x+.046,r-.047);
      const dy=.633+.016*(k%2);
      const light=(k+2*j)%6;
      beam(v(u,dy,z+.077),v(u+.019,dy-.021,h-.093),.019,(b1-u)*.901,
        light===0?drape:light===4?linen:drape2,Y);
    }
    B(x+.062,.577,z+.111,r-.068,.602,z+.131,putty);
  }
  if(!small)B(mid-.036,.004,z+.023,mid+.034,.176,h-.012,whitePaint);
  B(a-.103,-.144,z-.091,b+.117,.143,z+.012,creamTrim);
  B(a-.126,-.171,z-.108,b+.127,.203,z-.066,ivory);
}
function bay(x,r){
  const a=x-r,b=x+r,z=6.026,h=8.484;
  window280(a,b,z,h,false);
  for(let s of [-1,1]){
    const t=x+s*(r+.073);
    B(t-.073,-.071,z+.018,t+.077,.173,h+.072,creamTrim);
    for(let i=0;i<4;i++)B(t-.092+i*.011,-.134+i*.019,h-.371-i*.079,t+.093-i*.012,.051,h-.294-i*.079,rose);
  }
  // The inner and outer hood have different radii. Radial cuts follow
  // the keystone above each pair of square-headed sashes.
  for(let s of [-1,1]){
    const n=9,u=r+.172;
    const at=(i,t,y)=>{
      const f=i/n;
      return v(x+s*u*f,y,h+.246-.24*f-.093*f*f+t*(1.012-.189*f));
    };
    for(let i=0;i<n;i++){
      const p=at(i,.005,-.089),q=at(i+1,.005,-.089),a=at(i,.419,-.162),b=at(i+1,.419,-.162);
      const f=(c,d,h,g,m)=>s>0?quad(c,d,h,g,m):quad(d,c,g,h,m);
      f(p,q,b,a,(i===4||i===7)?putty:creamTrim);
      f(a,b,b.add(Y.scale(.301)),a.add(Y.scale(.301)),stoneGrey);
      f(q,p,p.add(Y.scale(.199)),q.add(Y.scale(.199)),stoneGrey);
      beam(a,b,.068,.088,whitePaint,Z);
      if(i===0||i===3||i===6)beam(p,a,.009,.021,puttyMetal,Y);
    }
  }
  B(a-.035,-.007,h-.052,b+.03,.262,h+.264,stoneGrey);
  for(let i=0;i<4;i++)B(x-.089+i*.008,-.201,h+.589+i*.046,x+.089-i*.008,.051,h+.648+i*.046,whitePaint);
  B(x-.027,-.139,h+.736,x+.031,.051,9.692,creamTrim);
}
function niche(x,glazed){
  const r=.431;
  if(glazed)window280(x-r,x+r,6.028,8.233,true);
  else B(x-r,-.041,5.881,x+r,.092,8.311,sienna);
  for(let s of [-1,1]){
    const u=x+s*(r+.081);
    B(u-.073,-.09,6.006,u+.074,.211,8.403,glazed?creamTrim:rose);
  }
  B(x-.627,-.134,8.281,x+.627,.119,8.493,creamTrim);
  B(x-.574,-.156,8.181,x+.574,.181,8.267,puttyMetal);
  B(x-.55,-.151,8.26,x+.55,.189,8.345,whitePaint);
  const y=-.213;
  const path=[[-.513,8.433],[-.512,8.561],[-.468,8.647],[-.356,8.697],[-.271,8.732]];
  for(let i=0;i<=12;i++){
    const a=pi*(1-i/12);
    path.push([.268*Math.cos(a),8.733+.216*Math.sin(a)]);
  }
  for(let [u,z]of path.slice(0,5).reverse())path.push([-u,z]);
  for(let k=0;k<path.length-1;k++){
    const p=v(x+path[k][0],y,path[k][1]),q=v(x+path[k+1][0],y,path[k+1][1]);
    beam(p,q,.115,.087,ivory,Y);
    tri(v(x,-.151,8.341),q,p,creamTrim);
  }
  rod(v(x,-.176,8.608),v(x,-.247,8.608),.172,putty,12);
  rod(v(x,-.243,8.608),v(x,-.295,8.608),.128,creamTrim,10);
  for(let i=0;i<5;i++){
    const a=tau*i/5;
    rod(v(x+.085*Math.cos(a),-.29,8.608+.085*Math.sin(a)),v(x+.085*Math.cos(a),-.319,8.608+.085*Math.sin(a)),.036,ivory,6);
  }
}
function second(w,windows,blind,brackets){
  let e=0;
  for(let [x,r,small]of windows){
    const a=x-r,b=x+r,z=6.026,h=small?8.227:8.48;
    B(e,.007,5.608,a,.367,9.995,terracotta);
    B(a,.009,5.609,b,.314,z,rose);
    B(a,.009,h,b,.32,10.022,rose);
    if(small)niche(x,true);else bay(x,r);
    e=b;
  }
  B(e,.007,5.61,w,.367,10.005,terracotta);
  let last=0;
  for(let [x,r]of windows){
    B(last,-.068,8.262,x-r,.11,8.547,creamTrim);
    last=x+r;
  }
  B(last,-.068,8.262,w,.107,8.547,creamTrim);
  B(0,-.065,5.773,w,.166,5.994,creamTrim);
  for(let x of blind)niche(x,false);
  for(let x of brackets){
    B(x-.141,-.119,5.921,x+.141,.134,9.618,wine);
    B(x-.172,-.157,8.278,x+.171,.087,8.547,creamTrim);
    B(x-.181,-.199,8.321,x+.181,.084,8.505,putty);
    for(let j=0;j<3;j++){
      const d=x-.085+j*.085;
      beam(v(d-.061,-.216,8.353),v(d+.035,-.216,8.461),.037,.04,ivory,Y);
      beam(v(d-.059,-.227,8.463),v(d+.037,-.227,8.354),.036,.039,stoneGrey,Y);
    }
    corbel(x,8.26);
  }
  for(let [z,h,d,m]of [[9.231,9.306,.091,garnet],[9.292,9.411,.123,wine],[9.409,9.496,.127,ivory],
      [9.481,9.831,.17,garnet],[9.813,9.894,.258,creamTrim],[9.888,9.959,.302,wine],
      [9.938,10.036,.407,stoneGrey],[10.021,10.106,.447,creamTrim],[10.102,10.191,.507,panelGrey]])
    B(-d*.337,-d,z,w+d*.32,.351,h,m);
  for(let x of brackets){
    B(x-.206,-.28,9.33,x+.209,.147,9.865,creamTrim);
    for(let i=0;i<3;i++){
      const a=x-.133+i*.129;
      for(let j=0;j<5;j++){
        const d=.253+j*.045;
        B(a-.039,-d,9.409+j*.078,a+.038,-.164,9.501+j*.077,whitePaint);
      }
    }
  }
  for(let [x,r]of windows){
    if(r<.5)continue;
    for(let i=0;i<6;i++)corbel(div(i+.5,6,x-r-.084,x+r+.084),9.878,true);
  }
  for(let x of [...blind,...windows.filter(w=>w[2]).map(w=>w[0])]){
    B(x-.853,-.229,9.537,x+.846,.087,9.813,garnet);
    for(let i=0;i<17;i++){
      const t=x-.751+i*.094;
      beam(v(t-.053,-.263,9.607),v(t+.033,-.263,9.715),.056,.056,creamTrim,Y);
    }
  }
}
function dormer(x,r,z,ornate){
  const a=x-r,b=x+r,h=z+1.876;
  // Side cheeks close into the pitched roof. The bottom of the dormer
  // starts beyond the slope and has a real soffit underneath the sill.
  B(a-.201,-.521,z-.193,b+.203,1.023,z,creamTrim);
  for(let t of [a-.101,b+.101]){
    B(t-.104,-.433,z,t+.116,1.255,h+.075,terracotta);
    B(t-.085,-.519,z,t+.095,.074,h+.073,ivory);
    B(t-.053,-.551,z+.11,t+.049,-.217,h-.026,puttyMetal);
    for(let k=0;k<4;k++)B(t-.133,-.57,z+k*.062,t+.135,-.297,z+k*.062+.042,creamTrim);
  }
  if(ornate)sideGlazing(a,b,-.417,z,h,whitePaint,2,z+.967,upperGlass);
  else sash(x,z,h,r*2,puttyMetal,1,.521,upperGlass,-.418,smoked);
  B(a,.329,z,b,.471,h,smoked);
  B(a-.281,-.612,h-.017,b+.288,1.363,h+.102,ivory);
  B(a-.199,-.454,h+.093,b+.211,1.421,h+.342,putty);
  B(a-.321,-.674,h+.336,b+.318,1.453,h+.454,creamTrim);
  B(a-.358,-.71,h+.437,b+.365,1.49,h+.515,tin);
  for(let i=0;i<(ornate?12:8);i++){
    const t=div(i+.5,ornate?12:8,a-.19,b+.19);
    B(t-.033,-.578,h+.157,t+.037,-.292,h+.339,puttyMetal);
    B(t-.036,-.624,h+.267,t+.034,-.414,h+.333,ivory);
  }
  if(!ornate){
    rod(v(x,-.519,h+.227),v(x,-.637,h+.227),.166,whiteMetal,8);
    for(let j=0;j<6;j++){
      const a=tau*j/6;
      beam(v(x,-.638,h+.227),v(x+.103*Math.cos(a),-.638,h+.227+.091*Math.sin(a)),.028,.015,lead,Y);
    }
  }
  for(let s of [-1,1]){
    const p=v(x+s*(r+.242),-.368,h+.418),q=v(x+s*(r+.801),-.289,z+.396);
    beam(p,q,.098,.117,creamTrim,Y);
    tri(p,q,v(p.x,p.y,q.z),slate);
    B(x+s*(r+.478)-.285,-.391,z+.015,x+s*(r+.478)+.286,.181,z+.383,copperRed);
    for(let j=-1;j<=1;j++)B(x+s*(r+.478)+j*.124-.023,-.421,z+.067,x+s*(r+.478)+j*.124+.029,-.364,z+.344,rose);
  }
}


const pitch280=v(7.125,.087).unit();
const slope280=new M(0x93908a,.0213),ridge280=new M(0xaaa9aa,.441);
function shingled(p,q,a,b,n=25){
  const from=(s,t,f)=>s.scale(1-f).add(t.scale(f));
  for(let i=0;i<n;i++){
    const l=i/n,h=(i+1)/n;
    const x=from(p,a,l),y=from(q,b,l),s=from(p,a,h),t=from(q,b,h);
    quad(x,y,t,s,[slate,slate,purpleSlate,slate,panelGrey,slate][i%6]);
    beam(x,y,.016,.023,panelGrey,Z);
    const count=Math.max(2,Math.floor(x.sub(y).len()/.316));
    for(let j=0;j<count;j++){
      const f=(j+(i%2?.392:.859))/count;
      const c=from(x,y,f),d=from(s,t,f);
      const dx=from(x,y,f+.0024),ex=from(s,t,f+.0024);
      const normal=y.sub(x).cross(d.sub(c)).unit().scale(.006);
      quad(c.add(normal),dx.add(normal),ex.add(normal),d.add(normal),i%2?purpleSlate:panelGrey);
    }
  }
  beam(p,a,.119,.117,whitePaint,Y);
  beam(a,b,.137,.202,tin,Z);
}
function roofStack(x,y,w,d,z,h){
  B(x,y,z,x+w,y+d,h-.116,garnet);
  B(x-.073,y-.07,h-.225,x+w+.074,y+d+.073,h-.104,rose);
  B(x-.093,y-.111,h-.109,x+w+.098,y+d+.096,h-.071,copperRed);
  B(x-.146,y-.123,h-.072,x+w+.129,y+d+.119,h,lead);
  for(let a of [x+.092,x+w-.106])B(a-.049,y-.041,z+.045,a+.05,y+.129,h-.191,terracotta);
}
function mansard(){
  // The survey finds a low sloping centre, two quite short ridges at
  // 14.45 m and a rising cap over the bevel. The terrace behind the
  // dormers, including its north wall, remains visible in flight.
  place(v(...friendship[1]),pitch280,()=>{
    const p=[[-1.281,3.249],[.489,1.124],[7.123,1.124],[7.153,8.825],[-1.275,8.825]];
    const z=[3.054,9.868,12.841,-.0051,-.0348];
    pitch(p,z,9.942,panelGrey,slope280,null);
    pitch([[-2.328,8.825],[7.153,8.825],[7.168,15.76],[-2.272,15.583]],z,9.947,garnet,slope280,null);
    tri(v(-1.282,3.249,13.043),v(-1.31,2.629,14.331),v(.476,1.124,13.149),panelGrey);
    // The central slate apron conceals only the south and west end of
    // the older core. Above the parapet the slope and its cheek separate.
    const l=v(-.377,-.103,10.152),r=v(7.126,-.139,10.153),
      a=v(.116,1.032,14.444),b=v(7.144,1.038,14.467),
      c=v(7.143,2.568,14.421),d=v(.137,2.556,14.441);
    shingled(l,r,a,b,26);
    quad(a,b,c,d,panelGrey);
    const e=v(7.151,3.723,13.061),f=v(.387,3.774,13.062);
    quad(d,c,e,f,purpleSlate);
    beam(d,c,.142,.149,lead,Z);
    tri(b,r,c,garnet);
    quad(r,v(7.147,3.728,10.11),e,c,garnet);
    shingled(v(-2.412,8.844,10.119),v(-2.501,2.542,10.189),v(-1.21,8.849,14.393),v(-1.318,2.611,14.434),26);
    const s=v(-1.21,8.849,14.393),t=v(-1.318,2.611,14.434);
    quad(t,d,v(.876,8.823,14.373),s,slate);
    quad(v(.876,8.823,14.373),d,f,v(1.894,8.828,12.91),purpleSlate);
    quad(s,v(.876,8.823,14.373),v(1.894,8.828,12.91),v(-2.388,8.844,12.866),garnet);
    beam(s,t,.102,.147,lead,Z);
    beam(t,d,.102,.163,lead,Z);
    shingled(v(-2.501,2.542,10.189),l,t,a,26);
    tri(t,a,d,slate);
    for(let [x,y,w,b,h]of [[.206,2.141,6.848,2.488,14.504],[-.91,4.17,.753,8.698,14.478]]){
      B(x,y,h-.166,w,b,h-.045,tin);
      B(x-.013,y-.012,h-.042,w+.012,b+.011,h,ridge280);
    }
    for(let [x,y,r,d,z1,h1]of [[-2.126,7.398,1.209,.851,12.712,15.223],
      [6.719,2.111,.682,1.439,13.188,15.993],[-2.089,12.592,.792,.91,12.656,14.766],
      [6.644,12.602,.612,.938,12.556,14.709]])roofStack(x,y,r,d,z1,h1);
    // Three stepped apron walls terminate under the back of the slate.
    for(let [u,r,h]of [[[7.138,3.283],[7.166,15.729],13.248],
                         [[7.166,15.729],[-2.251,15.573],12.852],
                         [[-2.251,15.573],[-2.358,8.817],13.026]]){
      span(u,r,w=>{
        B(0,.003,h-.808,w,.189,h-.055,garnet);
        B(-.051,-.063,h-.078,w+.034,.257,h+.041,ridge280);
      });
    }
    glassWell(4.732,6.174,12.706,2.036,2.44,.523,4,darkTrim,highGlass);
    for(let [x,y,h]of [[2.678,7.981,13.438],[3.135,7.918,13.293],[2.71,13.473,13.074],
       [2.872,13.763,13.175],[4.189,8.959,13.23],[1.827,10.056,13.004]]){
      const base=z[2]+z[3]*(x-z[0])+z[4]*(y-z[1])-.062;
      flasher(x,y,base,h,.093,whiteMetal);
    }
    B(.921,14.765,12.647,4.079,15.277,12.853,lead);
    B(.889,14.73,12.846,4.114,15.303,12.918,tin);
  });
}
function turret(){
  span(friendship[0],friendship[1],w=>{
    const x=w/2;
    B(.091,.021,10.058,w-.081,1.092,11.479,terracotta);
    for(let i=0;i<12;i++){
      const a=-pi/2+pi*i/12,b=-pi/2+pi*(i+1)/12;
      const p=(d,h,r=1)=>v(x+.581*r*Math.sin(d),-.387-.407*r*Math.cos(d),h);
      quad(p(a,9.992),p(b,9.992),p(b,10.383),p(a,10.383),creamTrim);
      for(let [z,r,h,s]of [[9.728,.186,9.764,.442],[9.764,.442,9.818,.714],[9.818,.714,9.911,.917],[9.911,.917,9.998,1.01]]){
        quad(p(a,z,r),p(b,z,r),p(b,h,s),p(a,h,s),whitePaint);
      }
      tri(v(x,-.381,9.644),p(a,9.728,.186),p(b,9.728,.186),whitePaint);
      for(let z of [9.983,10.074,10.269,10.361])beam(p(a,z),p(b,z),.073,.079,ivory,Z);
    }
    dormer(x,.698,10.459,true);
    for(let i=0;i<5;i++){
      const j=13.002+i*.071;
      B(x-1.053-i*.032,-.443-i*.062,j,x+1.069+i*.032,1.288,j+.079,creamTrim);
    }
    const peak=v(x,-.49,14.774);
    tri(v(x-1.215,-.492,13.348),v(x+1.212,-.492,13.348),peak,slate);
    for(let j=0;j<10;j++){
      const u=13.432+j*.128,r=(14.778-u)*.823;
      beam(v(x-r,-.503,u),v(x+r,-.503,u),.029,.035,panelGrey,Y);
    }
    for(let s of [-1,1]){
      const p=v(x+s*1.218,-.489,13.332);
      beam(p,peak,.157,.112,whitePaint,Y);
      const r=v(x,.677,14.774);
      quad(p,p.add(Y.scale(1.17)),r,peak,slate);
    }
    B(x-.037,-.546,9.191,x+.037,.146,9.811,whitePaint);
    rodZ(x,-.398,9.572,9.751,.051,creamTrim,10,.126);
    rodZ(x,-.398,9.461,9.593,.028,ivory,10,.067);
  });
  place(v(...friendship[1]),pitch280,()=>{
    const bottom=[[-1.691,2.402,13.642],[-.157,1.021,13.816],[1.021,.943,13.937],
      [2.731,2.526,14.373],[2.591,3.688,14.412],[1.353,4.822,14.364],[-1.088,3.319,14.437]];
    const apex=v(.619,2.272,17.42);
    const top=bottom.map(([x,y,h])=>v(x,y,h));
    for(let i=0;i<top.length;i++){
      const p=top[i],q=top[(i+1)%top.length];
      tri(p,q,apex,i%2?purpleSlate:slate);
      beam(p,apex,.084,.081,whitePaint,Y);
      for(let j=1;j<19;j++){
        const r=j/19;
        beam(p.scale(1-r).add(apex.scale(r)),q.scale(1-r).add(apex.scale(r)),.013,.023,panelGrey,Z);
      }
      quad(v(p.x,p.y,12.979),v(q.x,q.y,12.976),q,p,slate);
    }
    rodZ(.619,2.272,16.891,17.463,.318,whitePaint,8,.113);
    rodZ(.619,2.272,17.425,17.561,.126,lead,8,.107);
  });
}

function annexWork(){
  // Two short steep shed roofs rise to the back of the mansard, above
  // a long single-storey wing. The XS rear projection is lower again.
  const east=[ [460.609,-1422.841],[470.016,-1422.794],annex[1],annex[2] ];
  const west=[annex[5],annex[6],annex[7],annex[3],annex[4]];
  const ridge=[annex[8],annex[0],east[1],east[0]];
  pitch(east,[464.293,-1413.3641,4.1627,-.000829,-.036534],3.367,sienna,coke);
  pitch(ridge,[463.3222,-1424.2947,7.2672,.008261,-.177898],.144,brown,lead);
  pitch(west,[457.3605,-1419.4097,6.3755,.086416,-.058592],5.466,sienna,coke);
  for(let i=0;i<4;i++)span(east[i],east[(i+1)%4],w=>{
    if(i===2)narrowAlley(w+.038,3.379,brown,[[1.48,.41,1.326,2.772],[4.491,.526,.211,2.616],[7.671,.623,1.359,2.817]],4.491,true);
    else if(i===3)narrowAlley(w-.036,3.381,sienna,[[2.953,.578,1.277,2.627],[8.346,.566,1.277,2.619]],-1,true,.086);
    else B(0,.016,.095,w,.288,3.389,brown);
  });
  for(let i=0;i<west.length;i++)span(west[i],west[(i+1)%west.length],w=>{
    if(i===3)narrowAlley(w,5.494,brown,[[2.419,.551,.172,2.461]],2.419,true);
    else B(0,.018,.102,w,.298,5.483,sienna);
  });
  B(463.531,-1413.797,3.677,467.941,-1408.269,4.947,sienna);
  B(463.426,-1413.871,4.943,467.994,-1408.17,5.066,lead);
  airUnit(465.416,-1416.386,4.147,1.517,2.642,1.864,1,sill);
  airUnit(466.013,-1413.733,5.05,1.756,1.353,.782,1,whiteMetal);
  for(let x of [461.726,463.446,465.621])flasher(x,-1423.459,7.074,8.204,.133);
  B(461.808,-1420.421,4.381,467.791,-1419.702,5.06,zinc);
  for(let x=461.893;x<467.81;x+=.842)B(x,-1420.461,4.49,x+.046,-1419.674,5.114,tin);
  B(467.462,-1422.761,4.1,468.014,-1411.935,4.972,alloy);
  glassWell(457.883,-1422.922,6.708,2.606,2.208,.569,4,ink,highGlass);
}
export function friendshipHouse(){
  group('280 Queen W / Friendship House · Aritzia, west entrance and chamfer');
  storefront();
  span(friendship[5],friendship[0],w=>second(w,[[1.756,.949]],[3.988],[.141,3.231,5.118]));
  span(friendship[0],friendship[1],w=>second(w,[[w*.5,.917]],[],[.204,w-.204]));
  span(friendship[1],friendship[2],w=>second(w,[[3.361,.834],[5.719,.431,true]],[1.097],[.169,2.142,4.471,w-.211]));
  for(let i=2;i<5;i++){
    span(friendship[i],friendship[i+1],w=>{
      if(i===4){
        B(0,.007,.053,w,.316,10.013,terracotta);
        B(-.02,-.078,9.903,w+.058,.359,10.166,rose);
      }else B(0,.006,i===2?3.665:.03,w,.382,10.139,terracotta);
    });
  }
  group('280 Queen W / corner turret, embossed dormers and north annex');
  slab(friendship,9.892,10.14,wine,slate);
  mansard();
  span(friendship[5],friendship[0],()=>dormer(1.761,.652,10.392));
  span(friendship[1],friendship[2],()=>{dormer(3.658,.647,10.428);});
  turret();
  annexWork();
}
