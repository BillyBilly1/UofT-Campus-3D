// 296–298 and Soho. The 2026 walk confirms the crowned shield, globes and
// striped canopy. The summer garden umbrellas are visible on the current
// tenant's photographs and on the orthophoto. No crowd geometry is placed.
import {M,B,X,Y,Z,v,pi,tau,rod,rodZ,quad,tri,face,panel,span,place,group,
  plate,beam,tube,slab,rim,div,frame,text,fittedDoor,corner,flasher,rainpipe,
  glassWell,airUnit,clear,highGlass,lead,zinc,iron,brass,black,ash,sill,
  snow,stone,oak,lamp,onyx,ivory,warmWall,alloy,walnut,cream,rubber,cedar,emitter} from './craft.js';
import {saloonBlade,windowPosters,cornerHours,menuFrames,hedgePanel,fanFlags,gardenSign,patioThreshold} from './tavern-signs.js';
import {inscription} from './letter.js';
import {clipping} from './shrubs.js';
import {northFront,innRoof} from './soho-inn.js';
import {tavern,inn,clubhouseTables,patio} from './soho-plan.js';
import {charcoal,ink,linen,smoked,putty,puttyMetal,tin,whiteMetal,coke,
  paleLight,greenGlass,linoleum,cable,red,brown,yellowLight,sideGlazing,
  shopLight,cavity,narrowAlley,sash,archedHead,utility,glassLight,board,
  russet,paleBrick,pumice,leadCap,limewash,pinkLight,cork} from './queen-joinery.js';
const bloom=new M(0xffe0be,1.579),blackOak=new M(0x261e21,.0218),
  maroon=new M(0x812129,.0218),burgundy=new M(0x74191f,.363),cordovan=new M(0x4b171d,.0218),
  redWood=new M(0x962c2d,.0218),shading=new M(0x51403b,.37915),
  slate=new M(0x504d4a,.0213),darkSlate=new M(0x373638,.0213),greySlate=new M(0x66615d,.0213),
  oldSlate=new M(0x575552,.0213),brick=new M(0xa75d47,.0215),orange=new M(0x9e5841,.0215),
  cocoa=new M(0x784435,.0215),masonry=new M(0xad9879,.0215),header=new M(0xc49272,.0215),
  ochre=new M(0xc4aa7a,.0215),coral=new M(0xa96c4e,.0215),sashWood=new M(0x32272a,.421),
  creamRock=new M(0xc5ae92,.0212),tarnish=new M(0x695449,.456),charred=new M(0x241f21,.354),
  sepia=new M(0x6f5047,.0218),leaf=new M(0x3c5731,.0217),needle=new M(0x677e3d,.0217),
  deepGreen=new M(0x2f4129,.0217),spruce=new M(0x325c43,.0217),canopy=new M(0xcd2337,.0218),
  canopyShade=new M(0x9e202c,.0218),greyWhite=new M(0xe5e1dd,.417),ochreLight=new M(0xffb26d,1.521),
  barGlass=new M(0x799097,-8),greyGlass=new M(0x889aa3,-7),carpet=new M(0x46292d,.0218),
  carbon=new M(0x29292c,.369),notices=new M(0x28242b,.0218),nickel=new M(0x6f7173,.491);
const outside=[0,1,8];
const roofLine=[8.083,10.776];
function globe(x,z){
  rod(v(x,-.006,z-.158),v(x,-.121,z-.158),.117,ink,12);
  rod(v(x,-.106,z-.158),v(x,-.334,z-.158),.037,charred,8);
  rodZ(x,-.334,z-.162,z-.034,.057,charred,9,.081);
  rodZ(x,-.334,z-.053,z,.097,ink,10);
  for(let [a,b,r,s]of [[-.019,.04,.071,.123],[.04,.103,.123,.144],[.103,.178,.144,.131],[.178,.236,.131,.091],[.236,.258,.091,.038]])
    rodZ(x,-.334,z+a,z+b,r,bloom,11,s);
}
function blade(x){
  const z=4.808,y=-.872;
  for(let h of [z-.168,z+.29])B(x-.11,-.12,h-.123,x+.104,.132,h+.112,ink);
  rod(v(x,-.016,z),v(x,-1.724,z),.028,charred,10);
  rod(v(x,-1.689,z),v(x,-1.858,z),.069,ink,8,.007);
  for(let [t,r,rev]of [[-.307,.261,-1],[-.667,.149,-1],[-.922,.113,1],[-1.211,.159,-1],[-1.597,.074,1]]){
    const path=[];
    for(let i=0;i<=14;i++){
      let a=tau*.983*i/14,r2=r*(1-i*.044);
      path.push(v(x,t+rev*r2*Math.sin(a),z+r-r2*Math.cos(a)));
    }
    tube(path,.017,ink,6);
  }
  B(x-.065,y-.553,z-1.161,x+.063,y+.552,z-.088,notices);
  B(x-.102,y-.602,z-.126,x+.097,y+.598,z-.065,charcoal);
  for(let i=0;i<19;i++){
    const t=y-.508+.056*i;
    B(x-.081,t-.019,z-.171,x+.082,t+.019,z-.11,lead);
  }
  rod(v(x-.059,y,z-1.065),v(x+.059,y,z-1.065),.314,notices,22);
  saloonBlade(x,y,z);
}
function pilaster(x){
  B(x-.159,-.104,.071,x+.162,.277,3.967,maroon);
  frame(x-.123,x+.124,-.14,.491,3.556,.021,.039,cordovan);
  B(x-.187,-.18,.234,x+.187,.152,.477,burgundy);
  for(let t of [-.086,0,.088]){
    const a=t===0?3.094:3.241;
    B(x+t-.032,-.181,a,x+t+.032,-.063,3.768,cordovan);
    B(x+t-.042,-.193,a-.041,x+t+.042,-.086,a+.043,redWood);
  }
  for(let [z,h,d]of [[3.632,3.707,.206],[3.699,3.827,.263],[3.813,3.87,.299]])
    B(x-d,-d,z,x+d,.132,h,redWood);
}
function casing(a,b){
  for(let [z,h,d,m]of [[3.734,3.792,.099,maroon],[3.783,3.894,.16,redWood],
    [3.901,4.14,.186,burgundy],[4.13,4.232,.227,maroon],
    [4.224,4.292,.333,redWood],[4.283,4.366,.391,cordovan],[4.35,4.391,.412,leadCap]])
    B(a-d*.367,-d,z,b+d*.388,.231,h,m);
}
function striped(x){
  const a=x-.948,b=x+.95,z=2.519,h=3.717,y=-.949;
  const p=(u,t)=>v(u,y+(1-t)*.882,z+(1-t)*(h-z));
  for(let j=0;j<23;j++){
    const u=div(j,23,a,b),s=div(j+1,23,a,b),m=j%3===1?puttyMetal:burgundy;
    quad(p(u,1),p(s,1),p(s,0),p(u,0),m);
    quad(p(u,0).sub(Z.scale(.013)),p(s,0).sub(Z.scale(.013)),p(s,1).sub(Z.scale(.013)),p(u,1).sub(Z.scale(.013)),maroon);
    const lo=z-.153+(j%3===1?0:.036);
    panel(u,s,y,lo,z,m);
    tri(v(u,y,lo),v((u+s)*.5,y,lo-.047),v(s,y,lo),m);
  }
  for(let u of [a,b])beam(p(u,0),p(u,1),.041,.037,burgundy,X);
  B(a-.03,y-.021,z-.069,b+.038,y+.049,z+.012,maroon);
}
function blind(a,b,y,z,h){
  const count=Math.ceil((h-z)/.082);
  for(let j=0;j<count;j++){
    const t=div(j,count,z,h);
    quad(v(a,y-.032,t),v(b,y-.032,t),v(b,y+.022,t+.048),v(a,y+.022,t+.048),charred);
    quad(v(a,y-.032,t),v(a,y+.022,t+.048),v(b,y+.022,t+.048),v(b,y-.032,t),sashWood);
  }
  for(let x of [a+.112,b-.111])B(x-.005,y-.029,z,x+.005,y-.017,h,tarnish);
}
function publicBar(w){
  cavity(.036,w-.127,.127,3.871,3.076,shading,walnut,carpet);
  B(-.047,.004,.095,3.792,.32,.762,brick);
  B(5.629,.004,.096,8.513,.311,.757,brick);
  B(9.787,.004,.095,w,.313,.763,brick);
  B(-.052,-.036,.068,3.819,.33,.428,sill);
  B(5.622,-.032,.069,8.511,.327,.428,sill);
  B(9.757,-.037,.068,w+.026,.334,.428,sill);
  B(-.049,.006,3.582,w,.344,4.367,orange);
  for(let [a,b,z]of [[-.032,.477,.388],[3.193,3.856,.355],[5.641,6.311,.344],[7.938,8.531,.387],[9.804,w+.048,.376]])
    B(a,.001,z,b,.414,3.731,orange);
  sideGlazing(.47,3.222,.028,.751,3.612,sashWood,2,0,barGlass);
  B(.392,-.133,.713,3.309,.199,.852,charred);
  windowPosters(.533,3.163);
  blind(.53,3.171,.172,1.912,3.559);
  blind(6.357,7.911,.229,1.533,3.579);
  text('OPEN',1.191,.049,2.071,.795,.169,glassLight);
  B(3.778,.022,.215,5.714,1.384,.297,tin);
  emitter(v(4.738,.33,2.411),3.697,.681,0xffad66);
  B(3.847,.014,.221,3.963,1.259,3.785,brick);
  B(5.528,.018,.228,5.697,1.328,3.774,brick);
  fittedDoor(3.955,5.548,1.167,.296,2.613,maroon,barGlass,true);
  sideGlazing(3.92,5.579,1.177,2.599,3.581,sashWood,2);
  striped(4.754);
  for(let t of [3.607,5.907])pilaster(t);
  B(6.208,-.022,.487,7.985,.344,1.561,brick);
  sideGlazing(6.273,8.021,.107,1.437,3.664,charred,1,0,greenGlass);
  B(6.157,-.112,1.373,8.087,.211,1.491,charred);
  B(8.477,.011,.226,9.89,1.135,.414,ash);
  for(let x of [8.524,9.739])B(x-.043,-.024,.291,x+.076,1.008,3.473,orange);
  archedHead(9.164,.648,2.577,.536,.242,3.735,.329,brick,orange,13,greenGlass);
  fittedDoor(8.563,9.729,.83,.407,2.611,blackOak,barGlass,false);
  panel(7.653,8.028,-.028,1.125,1.338,puttyMetal);
  text('298',7.843,-.036,1.217,.318,.125,iron);
  casing(-.01,8.323);
  for(let x of [.218,3.557,5.974,8.235])globe(x,2.092);
  rainpipe(8.381,-.107,.262,7.979,.043,cable);
  blade(3.181);
  for(let x of [1.711,4.699,6.985])shopLight(x,.851,3.695,.467,.184,yellowLight);
  for(let t of [1.313,1.71,2.121]){
    B(.32,2.521,t,3.149,2.887,t+.059,walnut);
    for(let i=0;i<11;i++){
      const x=.451+.241*i;
      rodZ(x,2.667,t+.062,t+.277,.066,[spruce,maroon,brass][i%3],6,.051);
      rodZ(x,2.667,t+.271,t+.357,.025,brass,6);
    }
  }
}
function cornerBar(w){
  const x=w/2,r=.386;
  B(-.109,0,.095,x-r,.467,4.379,brick);
  B(x+r,.002,.09,w+.103,.418,4.381,brick);
  B(x-r,.003,.094,x+r,.362,.707,brick);
  B(x-r,.004,3.523,x+r,.361,4.365,brick);
  sideGlazing(x-r,x+r,.078,.683,3.547,charred,1,0,barGlass);
  B(x-r,-.018,.621,x+r,.235,.732,leadCap);
  blind(x-r+.064,x+r-.064,.191,.774,3.446);
  casing(-.017,w+.01);
  globe(.078,2.023);
}
// Recessed diagonal grille between the west sash sill and the
// ground-floor head. Intersections alternate in depth like the photo.
function lattice(x){
  const r=.537,a=x-r,b=x+r,z=3.678,h=4.33;
  B(a,-.031,z,b,.002,h,cordovan);
  frame(a,b,-.071,z,h,.051,.063,redWood);
  for(let s of [-1,1])for(let j=-4;j<8;j++){
    const t=j*.143;
    const left=Math.max(.03,t),right=Math.min(2*r-.03,t+h-z-.009);
    if(right-left<.028)continue;
    const at=u=>v(x-r+u,-.071+s*.014,s===1?z+u-t:h-u+t);
    beam(at(left),at(right),.032,.037,redWood,Y);
  }
}
function gardenBar(w){
  let e=0;
  const lower=[[1.56,.609,.337,2.427],[2.928,.362,.544,2.138],[5.693,.996,.977,3.229],
    [9.907,1.031,.986,3.247],[14.013,.674,.992,3.224],[17.723,.764,.928,3.273],[20.537,.773,.921,3.247],[23.218,.849,.287,3.529]];
  for(let [i,[x,r,z,h]]of lower.entries()){
    const a=x-r,b=x+r;
    B(e,.004,.077,a,.334,4.343,brick);
    B(a,.002,.083,b,.333,z,orange);
    if(i<2)archedHead(x,r,h,.509,.197,4.342,.307,orange,masonry,13,greyGlass);
    else B(a,.005,h,b,.323,4.34,orange);
    if(i===0||i===7)fittedDoor(a,b,.079,z,h,sashWood,barGlass,false);
    else{
      cavity(a,b,z,h,1.924,shading,walnut,carpet);
      sideGlazing(a,b,.068,z,h,sashWood,i===3||i===2?2:1,i>1?h-.467:0,barGlass);
      B(a-.098,-.139,z-.118,b+.098,.199,z+.017,charred);
      B(a-.179,-.059,h-.012,b+.156,.098,h+.294,creamRock);
    }
    e=b;
  }
  B(e,.004,.067,w+.048,.319,4.379,orange);
  B(0,-.031,.081,w,.074,.339,creamRock);
  for(let x of [3.57,7.779,11.937]){
    B(x-.223,-.107,.157,x+.219,.194,7.896,masonry);
    for(let t of [.417,3.607,4.301,7.259])B(x-.259,-.192,t,x+.25,.096,t+.142,creamRock);
    globe(x,2.037);
  }
  for(let h of [3.682,3.791,4.128,4.251])B(.015,-.064,h,16.089,.095,h+.066,coral);
  for(let t=.309;t<15.817;t+=.364){
    const p=v(t,-.082,4.001);
    quad(p.sub(X.scale(.117)),p.sub(Z.scale(.124)),p.add(X.scale(.132)),p.add(Z.scale(.124)),ochre);
  }
  for(let t of [.405,3.913,12.299,16.062])rainpipe(t,-.179,.269,7.972,.049,charred);
  for(let x of [17.737,20.55])lattice(x);
  for(let x of [1.674,4.581,6.091,9.945,14.077,17.776,20.723,23.215]){
    B(x-.117,-.304,7.467,x+.133,-.145,7.639,iron);
    for(let k of [-1,1]){
      const a=v(x+k*.064,-.276,7.539),b=a.add(v(k*.051,-.074,-.144));
      rod(a,b,.047,charred,7,.059);
      rod(b,b.sub(Z.scale(.013)),.047,ochreLight,7);
    }
  }
  casing(21.996,w);
  for(let x of [22.166,24.224]){pilaster(x);globe(x,2.088);}
}
function innWindows(w,pairs,side=false){
  let e=0;
  for(let [i,x]of pairs.entries()){
    const z=side&&i<4?4.57:4.527,h=side&&i<4?6.934:6.868,r=side?.529:w<2?.424:.573;
    const a=x-r,b=x+r;
    B(e,0,4.31,a,.341,7.812,orange);
    B(a,0,4.334,b,.346,z,brick);
    B(a,0,h,b,.339,7.787,brick);
    sash(x,z,h,r*2,sashWood,2,.443,greyGlass,.092,i%3?smoked:shading);
    for(let t of [5.045,6.298])B(a+.081,.101,t,b-.081,.189,t+.029,blackOak);
    B(a-.084,-.102,z-.077,b+.094,.121,z+.019,charred);
    B(a-.189,-.052,h-.022,b+.193,.149,h+.261,creamRock);
    for(let j of [-1,1]){
      const pts=[];
      for(let k=0;k<=7;k++)pts.push(v(x+r*j*k/7,-.079,h+.009+.087*Math.sin(pi*k/7)));
      tube(pts,.014,cocoa,5);
    }
    e=b;
  }
  B(e,0,4.327,w,.356,7.821,orange);
  for(let [z,h,d,m]of [[7.412,7.467,.08,cocoa],[7.462,7.639,.134,russet],[7.637,7.731,.26,charred],
      [7.73,7.812,.356,blackOak],[7.805,7.873,.414,leadCap]]){
    B(-d*.471,-d,z,w+d*.433,.363,h,m);
  }
  for(let x=.117;x<w-.027;x+=1.358){
    for(let u of [x,x+.121]){
      B(u-.034,-.181,7.303,u+.041,.037,7.704,sashWood);
      B(u-.054,-.249,7.453,u+.047,-.059,7.663,blackOak);
    }
  }
}
function peaked(x,small=false){
  const r=small?.329:.404,a=x-r,b=x+r,z=8.068,h=9.874;
  sash(x,z,h,2*r,blackOak,2,.464,greyGlass,-.187,shading);
  for(let t of [.392,1.307])B(a+.077,-.153,z+t,b-.078,-.111,z+t+.026,blackOak);
  B(a-.151,-.286,z-.166,b+.153,.763,z+.047,leadCap);
  for(let t of [a-.099,b+.101]){
    B(t-.112,-.214,z-.031,t+.103,.849,h+.006,sepia);
    B(t-.054,-.267,z+.034,t+.056,-.193,h-.231,tarnish);
    for(let i=0;i<3;i++){
      B(t-.126,-.297,h-.331+i*.091,t+.118,-.133,h-.24+i*.092,blackOak);
      B(t-.064,-.331,h-.296+i*.091,t+.061,-.227,h-.252+i*.092,tarnish);
    }
  }
  B(a-.276,-.281,h-.128,b+.289,1.062,h+.069,charred);
  for(let [j,z]of [[0,h-.014],[1,h+.073]]){
    const t=j?-.373:-.299;
    const p=v(x,t,z+.301);
    for(let s of [-1,1])beam(v(x+s*(r+.171),t,z),p,.094,.242,j?lead:ink,Z);
    tri(v(a-.171,t+.048,z),v(b+.173,t+.048,z),p.add(Y.scale(.048)),j?tarnish:sepia);
  }
}
function tileRows(w,mansard,side){
  const z=7.852,h=10.446;
  const slope=(h-z)/.819;
  const at=(x,y,d=0)=>v(x,(y-z)/slope-d,y);
  // Relief courses cut to either side of the dormers. The roof sheet
  // remains behind their cladding to seal between the rounded tabs.
  for(let i=0;i<13;i++){
    const step=(h-z)/13,r=.143,y=z+step*i;
    for(let x=(i%2?.15:0);x<w-.02;x+=2*r){
      if(mansard.some(t=>Math.abs(x-t)<.611)&&i<11)continue;
      const a=Math.max(x-r,0),b=Math.min(x+r,w),p=at(a,y+.223,.053),q=at(b,y+.223,.053);
      const l=at(a+.006,y+.074,.067),t=at(b-.002,y+.073,.071),c=at((a+b)*.5,y+.011,.083);
      const m=[oldSlate,greySlate,slate,darkSlate,oldSlate][(i+Math.floor(x*9))%5];
      quad(l,t,q,p,m);tri(l,c,t,m);
      beam(l,c,.012,.016,darkSlate,Y);
    }
  }
  for(let x of mansard)peaked(x,w<2);
  for(let [a,b,d,m]of [[10.278,10.354,.61,blackOak],[10.349,10.453,.484,charred],[10.442,10.543,.409,leadCap]]){
    B(-.073,d,a,w+.067,1.081,b,m);
  }
}
function roof(){
  const p=tavern,u=[[411.508,-1432.537],[411.851,-1433.016],[421.599,-1433.142],
     [421.312,-1423.309],[421.244,-1422.596],[416.793,-1422.487],[416.643,-1412.277],[416.625,-1408.02],[411.085,-1408.103]];
  for(let i=0;i<9;i++){
    const j=(i+1)%9,a=v(...p[i],7.78),b=v(...p[j],7.78),c=v(...u[j],10.43),d=v(...u[i],10.43);
    quad(a,b,c,d,outside.includes(i)?darkSlate:brick);
  }
  slab(u,10.406,10.495,lead,pumice);
  rim(u,10.479,10.621,.143,leadCap);
  span(p[8],p[0],w=>tileRows(w,[1.756,5.673,9.935,14.012,17.734,20.552,23.229],true));
  span(p[1],p[2],w=>tileRows(w,[1.728,4.641,7.547]));
  span(p[0],p[1],w=>tileRows(w,[w*.5]));
  B(420.991,-1433.978,7.121,421.433,-1422.593,10.868,cocoa);
  B(420.932,-1434.001,10.861,421.501,-1422.514,10.955,leadCap);
  for(let [x,y,r]of [[418.914,-1427.532,.251],[418.335,-1427.631,.121],[414.393,-1425.709,.151],[414.916,-1425.691,.093],[415.866,-1422.361,.132],[415.719,-1417.016,.107]])
    flasher(x,y,10.491,10.873+r,r);
  for(let x of [411.811,412.163,413.104,414.688])B(x,-1430.379,10.486,x+.039,-1410.056,10.509,tin);
}
function backRooms(){
  for(let i of [2,3,4,5,6,7]){
    span(tavern[i],tavern[i+1],w=>{
      if(i===5)narrowAlley(w,7.819,brown,[[1.461,.419,4.656,6.118],[3.338,.433,.249,2.292],[5.034,.424,4.657,6.149],
        [8.073,.494,4.661,6.142]],3.338,true);
      else if(i===4)narrowAlley(w,7.817,cocoa,[[1.59,.366,4.613,6.108]],-1,true);
      else B(-.016,.006,.083,w+.019,.29,7.817,brown);
    });
  }
  // Floor edges stop inside the side walls, including the long
  // narrow return beside the back door and the arched Soho windows.
  const web=tavern.map(([x,y],i)=>[x+(i===0||i===8?.091:i>1?-.086:0),
    y+(i===7||i===8?-.088:i===4||i===5?-.077:.073)]);
  slab(web,.091,.226,ash,carpet);
  slab(web,4.082,4.297,charred);
  slab(web,7.646,7.785,cocoa);
  B(412.124,-1429.143,.218,415.851,-1408.213,7.711,shading);
}
function ownerHouse(){
  const p=inn,top=11.662;
  innRoof(p);
  for(let i=0;i<p.length;i++){
    span(p[i],p[(i+1)%p.length],w=>{
      if(i===6)northFront(w);
      else if(i===5)narrowAlley(w-.073,top,brown,[[1.462,.552,.255,2.533],[3.617,.48,4.893,6.137],[5.773,.487,4.903,6.131],[8.492,.413,4.774,6.17]],1.462,true,.074);
      else if(i===4)narrowAlley(w+.026,top,orange,[[1.024,.461,4.276,6.033],[4.291,.529,4.317,6.121]],-1,true);
      else B(-.043,.026,.118,w+.021,.328,top,brick);
    });
  }
  // The aerial shows open service space at this point where the older
  // footprint records a solid annex. Keep the supports clear of the lane.
  const p1=[[416.703,-1407.986],[416.721,-1412.275],[421.295,-1412.198],[421.224,-1407.94]];
  slab(p1,3.094,3.371,lead,pumice);
  for(let y of [-1411.956,-1408.166])B(420.846,y-.197,.112,421.204,y+.183,3.135,lead);
  airUnit(417.721,-1410.532,3.352,2.231,1.781,.85,1);
  B(417.283,-1409.314,3.367,417.899,-1407.172,7.674,tin);
}
function patioTable(x,y,n){
  const table=n%3===0?redWood:maroon;
  for(let x1 of [x-.528,x+.529]){
    B(x1-.048,y-.106,.246,x1+.051,y+.101,1.014,iron);
    for(let t of [-1,1])B(x1-.059,y+.511*t-.047,.246,x1+.054,y+.511*t+.048,.711,ink);
  }
  for(let j=0;j<5;j++)B(x-.731,y-.303+j*.122,.941,x+.731,y-.19+j*.122,1.006,table);
  for(let s of [-1,1]){
    const t=y+.526*s;
    B(x-.746,t-.154,.673,x+.753,t+.154,.745,redWood);
    for(let z of [.788,.96])B(x-.751,t+s*.177-.044,z,x+.751,t+s*.177+.036,z+.153,maroon);
    for(let u of [x-.599,x+.609])B(u-.037,t+s*.182-.031,.692,u+.041,t+s*.182+.039,1.104,charred);
  }
  if(n>=15&&n!==17)return;
  rodZ(x,y,1.003,2.802,.028,charred,7);
  const r=n===7||n===15?.973:1.146;
  const at=(i,z)=>v(x+r*Math.sign(Math.cos(pi*.5*i+.781)),y+r*Math.sign(Math.sin(pi*.5*i+.783)),z);
  for(let i=0;i<4;i++){
    const p=at(i,2.421),q=at(i+1,2.421),u=v(x,y,2.934),s=at(i,2.307),t=at(i+1,2.307);
    tri(p,q,u,canopy);
    tri(q.sub(Z.scale(.019)),p.sub(Z.scale(.019)),u.sub(Z.scale(.019)),canopyShade);
    quad(s,t,q,p,canopyShade);
    quad(t,s,p,q,canopy);
    if((n<8&&i===1)||(n===0&&i===2)||(n===7&&i===0)||(n===8&&i===2)){
      const right=t.sub(s).unit(),c=s.add(t).scale(.5).add(Z.scale(.059));
      inscription('DISCOVER THE SOUL OF MADRID',c.add(right.cross(Z).scale(.011)),right,Z,1.707,.079,ivory);
    }
    rod(p,v(x,y,2.803),.013,charred,5);
    beam(p,q,.017,.019,puttyMetal,X);
  }
  rodZ(x,y,2.925,2.985,.052,ink,6);
}
function enclosure(w,screen=false){
  const n=Math.ceil(w/.141),h=screen?1.372:1.409;
  B(0,0,.11,w,.216,h,charcoal);
  B(0,-.031,h-.037,w,.24,h+.028,lead);
  for(let j=0;j<n;j++){
    const x=w*j/n;
    B(x,-.037,.191,x+.036,.017,h,carbon);
  }
  if(screen){
    B(0,.067,1.391,w,.11,2.696,greyGlass);
    for(let j=0;j<5;j++){
      const x=w*j/4;
      B(x-.018,.014,1.353,x+.018,.173,2.708,tin);
    }
    B(0,.029,2.659,w,.149,2.719,alloy);
    B(0,.036,2.011,w,.149,2.044,alloy);
    menuFrames(w);
  }
  if(screen){
    // A narrow trough inside the glass supports the lower foliage. Its
    // outside leaves must stay behind the glazing and the menu frames.
    B(.017,.181,1.216,w-.018,.579,1.377,walnut);
    B(.032,.192,1.369,w-.031,.572,1.397,cordovan);
    clipping(w,.404,1.408,.428,31);
  }else clipping(w,.149,1.422,.537,31);
}
function gardenPatio(){
  B(400.967,-1433.593,.071,410.636,-1411.941,.252,pumice);
  for(let [n,p]of clubhouseTables.entries())patioTable(...p,n);
  span([400.903,-1411.842],[400.903,-1433.486],w=>{
    enclosure(w);cornerHours(w-3.967,3.948);
  });
  span([400.921,-1433.511],[404.691,-1433.511],w=>{
    enclosure(w);cornerHours(.028,w-.071);
  });
  span([406.37,-1433.508],[410.574,-1433.508],w=>enclosure(w,true));
  span([410.413,-1411.843],[401.077,-1411.843],w=>enclosure(w));
  for(let x of [404.608,406.468]){
    B(x-.127,-1433.528,.267,x+.142,-1433.212,3.314,spruce);
    for(let y of [-1433.411,-1432.217])B(x-.044,y-.041,.255,x+.042,y+.042,2.924,charred);
  }
  B(404.569,-1433.522,2.724,406.488,-1433.221,3.363,deepGreen);
  for(let x=404.557;x<406.51;x+=.089){
    B(x,-1433.538,2.783,x+.038,-1433.503,3.311,leaf);
  }
  span([404.569,-1433.556],[406.486,-1433.556],w=>hedgePanel(w,2.741,3.357));
  span([406.46,-1430.808],[406.46,-1433.264],w=>{
    B(0,-.051,.219,w,.171,1.391,deepGreen);
    for(let h of [1.347,2.016,2.692])B(0,-.041,h,w,.054,h+.041,tin);
    for(let i=0;i<=3;i++){
      const x=div(i,3,0,w);
      B(x-.023,-.048,1.356,x+.024,.097,2.829,tin);
    }
    panel(0,w,.028,1.381,2.697,greyGlass);
    B(0,-.071,2.723,w,.144,2.876,carbon);
    place(v(0,-.078),X,()=>hedgePanel(w,.245,1.354));
  });
  B(404.535,-1433.361,2.707,404.685,-1432.151,2.903,deepGreen);
  B(406.42,-1433.357,2.683,410.529,-1433.167,3.24,carbon);
  for(let i=0;i<26;i++){
    const x=div(i,26,406.437,410.499);
    B(x-.009,-1433.379,2.705,x+.018,-1433.331,3.226,charred);
  }
  fanFlags();gardenSign();patioThreshold();
  for(let y of [-1433.244,-1426.131,-1419.064,-1412.57]){
    rodZ(401.23,y,1.208,3.735,.034,iron,8);
    const row=[];
    for(let i=0;i<23;i++){
      const p=v(401.23+9.34*i/22,y,3.706-.422*Math.sin(pi*i/22));
      row.push(p);
      if(i%2)rodZ(p.x,y,p.z-.131,p.z,.034,bloom,6,.029);
    }
    tube(row,.009,cable,4);
  }
}
export function blackBull(){
  group('298 Queen W / Score on Queen · Black Bull Hotel, saloon and Soho wall');
  const p=tavern;
  span(p[0],p[1],w=>{cornerBar(w);innWindows(w,[w/2]);});
  span(p[1],p[2],w=>{publicBar(w);innWindows(w,[1.744,4.663,7.578]);});
  span(p[8],p[0],w=>{gardenBar(w);innWindows(w,[1.757,5.673,9.934,14.019,17.737,20.55,23.227],true);});
  backRooms();
  group('298 Queen W / original dormers, cut slate and chimney line');
  roof();
  group('3 Soho / north lodging house and service yard');
  ownerHouse();
  group('Soho Street / patio and screened Queen Street gate');
  gardenPatio();
}
