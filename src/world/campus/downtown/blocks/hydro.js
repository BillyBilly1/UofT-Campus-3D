// Former Ontario Hydro, University at College. The fascia is a continuous
// inward bow. Follow the measured soffit line, not a radial sector drawn
// through the cadastral polygon. The two-storey plinth has two entrances
// at the same easting on separate levels. See hydro-plan.js.
import {v,M,frame,basis,group,plate,sides,rod,pole,B,quad,two,white,zinc,steel,ink,iron,dark,tile,emitter} from '../geometry.js';
import {shadePiers,decks as playDecks,deckAxis,chute,softLayer} from './hydro-yard.js';
import {lower,shaft,top,columns,well} from './hydro-cut.js';
import {gardenEntry,street,main,low,mid,court,nY,sY,end,flights,stairReturn,terrace,upperCuts,lowDeck,fronts,plusOne,poles,bays,gardens,rails,upperDoor,upperProjection,seatSites,middle,lips,borders,cheeks,pharmacy,pharmacyCheeks} from './hydro-plan.js';
import {clear,vision,safety,satin,ivory,led,light,door,louvre,fan,wire} from './parts.js';
import {raised} from '../architecture/sign.js';
import {streetGarden} from './hydro-terrace.js';
import {Tree} from '../../landscape/grove.js';
import {Elm,Birch,Sugar,Whip} from '../../landscape/tree-sites.js';
import {habit} from '../../landscape/trees.js';
const mirror=new M(0x366393,-7), smoked=new M(0x446a88,-6),neutral=new M(0x405979,-7),
 aggregate=new M(0xbab5ac,.0216), ash=new M(0xc7c4b9,.0214),cork=new M(0x9b927f,.243), mortar=new M(0x746e67,.0214),
 soffit=new M(0xdfded8,.327),snow=new M(0xf0f0eb,.328), pewter=new M(0xc5c4ba,.517),
 clay=new M(0xb4aaa3,.0216), seam=new M(0x514f4a,.28), charcoal=new M(0x303638,.38),
 indigo=new M(0x283e5c,.367), slate=new M(0x465769,.39),blind=new M(0x657483,.325),
 navy=new M(0x0d254d,.41),blue=new M(0x1b4770,.31),gasket=new M(0x262826,.368),
 red=new M(0xce1432,.246), warm=new M(0xffedc7,1.23), pale=new M(0xcec4af,.0214),
 sand=new M(0xa5a09a,.0214), grit=new M(0x817c73,.0217),soil=new M(0x493f33,.0217),
 maple=new M(0x5a7144,.23),green=new M(0x3e693e,.226),fern=new M(0x80a04f,.238),
 deck=new M(0xa5947e,.27),aluminium=new M(0xbebcb5,.424),glassFin=new M(0x8ebabe,-8);
const soffitZ=8.293,roof=73.055,crown=81.578;
const at=(p,i)=>frame(p[i],p[(i+1)%p.length]);
const line=(a,b,r=.032,m=pewter)=>rod(a,b,r,m,8);
const box=(l,b,r,t,z,u,m)=>B(l,b,z,r,t,u,m);

function concave(){
 // Smooth the survey's 12 chords at structural glass seams using a
 // centripetal tangent, retaining all 13 measured break points.
 const arc=shaft.slice(45,58);
 const point=(j,t)=>{
   const a=arc[j],b=arc[j+1],p=arc[j-1]??a,q=arc[j+2]??b;
   const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   return a.map((x,i)=>x+(b[i]-x)*t*t*(3-2*t)+len(a,b)*t*(1-t)*
     ((1-t)*(b[i]-p[i])/len(p,b)-t*(q[i]-x)/len(a,q)));
 };
 const curve=shaft.slice(0,45);
 for(let j=0;j<arc.length-1;j++){
   const n=Math.round(frame(arc[j],arc[j+1]).width/1.671);
   for(let i=0;i<n;i++)curve.push(point(j,i/n));
 }
 curve.push(arc.at(-1));
 return curve;
}
function glazingBand(f,i,arc){
 const u=f.width;
 // The western service bank has narrow returns and two faceted stairs.
 const service=i>=16&&i<=34, recess=i===7||i===8||i===41||i===42;
 const base=soffitZ+.25,step=(roof-base)/18;
 if(service && (u<1.7||i===25||i===23||i===27)){
   f.wall(0,u,0,soffitZ,roof,clay);
   f.rail(0,.049,-.042,.013,soffitZ,roof,zinc);
   for(let j=0;j<18;j++){
     const z=base+j*step;
     f.wall(0,u,-.007,z,z+.028,seam);
     if(u>2.4)louvre(f,.421,u-.38,-.068,z+.65,z+1.42,.153,wire);
   }
   return;
 }
 const n=Math.max(1,Math.round(u/(service?1.3:1.68))),s=u/n;
 f.rail(0,u,-.006,.285,soffitZ-.025,base,slate);
 f.box(-.024,-.045,soffitZ,.024,.139,roof,pewter);
 for(let j=1;j<n;j++){
   const a=j*s;
   f.box(a-.023,-.038,base,a+.023,.181,roof,pewter);
   f.wall(a-.032,a+.032,-.011,base,roof,gasket);
 }
 for(let j=0;j<18;j++){
   const z=base+j*step;
   f.wall(-.002,u+.002,0,z,z+step,arc?mirror:neutral);
   f.rail(0,u,-.026,.097,z,z+.044,aluminium);
   f.rail(0,u,-.023,.083,z+1.337,z+1.377,aluminium);
   f.wall(-.14,u+.14,.087,z,z+1.337,j%5===2?indigo:slate);
   f.box(-.06,.057,z+.018,u+.06,2.41,z+.207,slate);
   f.cap(u+.053,-.053,.105,2.441,z+step-.214,blind);
   f.wall(-.25,u+.25,2.418,z+.14,z+step,indigo);
   for(let k=0;k<n;k++){
     const x=s*k;
     if((i*11+j*3+k)%19===3||recess){
       f.wall(x+.08,x+s-.075,.329,z+(recess?.54:1.95),z+step-.226,blind);
       for(let h=z+2.03;h<z+step-.26;h+=.164)f.wall(x+.08,x+s-.075,.31,h,h+.028,slate);
     }else if((k+i+j*5)%7===4){
       f.box(x+.26,.701,z+step-.268,x+s-.27,.811,z+step-.215,led);
     }
   }
 }
 f.box(0,-.03,roof-.014,u,.234,roof+.343,satin);
 f.cap(0,u,-.046,.286,roof+.355,pewter);
}
function tower(){
 const path=concave();
 plate([path],soffitZ,soffit,true);
 plate([path,top],roof,grit);
 for(let i=0;i<path.length;i++)glazingBand(at(path,i),i,i>=45&&i<path.length-1);
 for(let i=0;i<top.length;i++){
   const f=at(top,i),u=f.width;
   f.wall(0,u,0,roof-.017,crown,slate);
   if(u>.74){
     const n=Math.ceil(u/1.541);
     for(let j=0;j<n;j++){
       const a=j*u/n,b=(j+1)*u/n;
       f.box(a-.031,-.117,roof,a+.031,.015,crown+.017,aluminium);
       for(const z of [roof+.27,roof+4.229])louvre(f,a+.028,b-.034,-.073,z,z+3.68,.247,wire);
     }
   }
   f.box(0,-.132,crown-.135,u,.081,crown+.039,zinc);
 }
 plate([top],crown,sand);
 // Smaller air-handling boxes on the north-west arc. Footpoints are
 // the centroids of independent 2023 LiDAR return clusters, not evenly
 // spaced imitations of the three fans of the earlier roof.
 for(const [x,y,t] of [[853,-419.4,75.463],[853.3,-423.8,75.452],[852.4,-428,75.44],[852.7,-432.3,75.19],[901.5,-495.7,74.453],[869.3,-431.9,74.46]]){
   let z=y< -490||x>861?crown:roof;
   if(z===crown)continue;
   B(x-1.51,y-1.506,z-.016,x+1.51,y+1.506,t-.24,steel);
   louvre(basis(x,y-1.506,1,0),-1.415,1.415,-.103,z+.18,t-.43,.141,satin);
   fan(x,y,t-.24,1.186);
   for(const s of two)B(x+s*1.32-.071,y-1.515,z,x+s*1.32+.071,y+1.515,t-.153,satin);
 }
}
function revolving(f,c,d,z,r=1.366){
 const p=(a,h,l=r)=>f.p(c+l*Math.cos(a),d+l*Math.sin(a),z+h);
 const o=f.p(c,d,z);
 pole(o.x,o.y,z+.005,z+2.495,.071,satin);
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
   const q=p(a,0);
   quad(f.p(c,d,z+.088),p(a,.088),p(a,2.33),f.p(c,d,z+2.33),clear);
   line(f.p(c,d,z+.97),p(a,.97),.028,satin);
   line(v(q.x,q.y,z+.055),p(a,2.34));
 }
 for(let j=0;j<48;j++){
   const a=j*Math.PI/24,b=(j+1)*Math.PI/24;
   if(Math.abs(Math.sin(a+Math.PI/48))<.74){
     quad(p(a,.102),p(b,.102),p(b,2.334),p(a,2.334),clear);
     line(p(a,.075),p(b,.075),.062);
     if(j%6===0)line(p(a,.1),p(a,2.36),.041);
   }
   quad(p(a,2.294,r+.053),p(b,2.294,r+.053),p(b,2.598,r+.053),p(a,2.598,r+.053),satin);
   line(p(a,2.543,r+.062),p(b,2.543,r+.062),.023,snow);
 }
 pole(o.x,o.y,z+2.524,z+2.592,r+.042,satin,48);
}
function logo(f,c,d,z,r){
 f.box(c-r,d,z,c+r,d+.054,z+.946*r,snow);
 for(const s of two){
   const x=c+s*r*.871;
   f.box(x-.042*r,d-.048,z+.096*r,x+.042*r,d,z+.851*r,red);
   for(const h of [.096,.779])f.box(Math.min(x,x-s*r*.226),d-.048,z+h*r,Math.max(x,x-s*r*.226),d,z+(h+.072)*r,red);
 }
 raised(f,'intact',c,d-.081,z+r*.246,1.463*r,.51*r,ink,'serif',.035);
}
function plant(f,x,d,z,size){
 const q=f.p(x,d,z),r=size*.341;
 rod(q,f.p(x,d,z+.814*size),r*.715,slate,21,r);
 pole(q.x,q.y,z+.786*size,z+.837*size,r*1.014,soil,21);
 for(let i=0;i<42;i++){
   const a=i*2.3997,h=((i*19)%23)/23,L=.38+.55*h,
    p=(w,t,u)=>f.p(x+size*(w*Math.cos(a)-t*Math.sin(a)),d+size*(w*Math.sin(a)+t*Math.cos(a)),z+size*u);
   const A=p(.088,0,.826),U=p(.244,.069,.994+.619*h),V=p(.266,-.063,1+.57*h),E=p(L*.61,0,.785+.714*h);
   const m=i%4===0?fern:i%3?maple:green;
   quad(A,U,E,V,m);quad(V,E,U,A,m);
 }
}
function entrance(f){
 const u=f.width,c=u*.53,h=main+2.604;
 // The upper drum and pair of accessible door leaves are recessed into
 // the glass plane. Keep the red transom and the two end cheeks solid.
 f.wall(0,u,0,h,soffitZ,smoked);
 for(const [l,r] of [[0,c-2.996],[c+3.223,u]])if(r>l)f.wall(l,r,0,main,h,clear);
 for(const a of [c-3.07,c+3.15])f.box(a-.103,-.156,main,a+.103,.115,h+.382,red);
 f.box(c-3.168,-.196,h-.03,c+3.252,.198,h+.386,red);
 // Lift the brackets above the forward edge of the revolving drum.
 f.box(c-1.016,-.222,h+.31,c+1.016,-.141,h+.623,satin);
 logo(f,c,-.251,h+.441,1.063);
 revolving(f,c,.161,main,1.372);
 for(const s of two){
   const x=c+s*2.241;
   door(f,x-.768,x+.768,.03,main,2.589,satin,'push');
   plant(f,c+s*3.778,-.692,main,1.128);
   f.box(x-.043,-.17,h+.383,x+.043,-.055,h+1.28,satin);
 }
 for(const a of [0,u*.23,u*.47,u*.72,u]){
   f.box(a-.025,.012,h+.41,a+.025,.318,soffitZ,glassFin);
   f.box(a-.056,-.071,soffitZ-.12,a+.056,.34,soffitZ,steel);
 }
 for(let i=0;i<4;i++){
   const x=c+(i-1.5)*1.63;
   f.box(x-.716,3.45,main,x+.716,4.262,main+1.094,cork);
   f.box(x-.757,3.38,main+1.094,x+.757,4.355,main+1.18,ivory);
   f.box(x-.161,3.38,main+1.137,x+.161,3.541,main+1.205,warm);
 }
 f.wall(0,u,6.221,main,soffitZ,ash);
 for(let j=0;j<8;j++){
   const a=j*u/8;
   f.wall(a,a+.016,6.198,main,soffitZ,mortar);
   light(f,a+.087,a+u/8-.076,2.315,soffitZ-.093);
 }
 emitter(f.p(c,1.521,main+3.12),5.22,52,0xffedd9);
}


function wall(f,z,t,kind,k){
 const w=f.width,n=Math.max(1,Math.round(w/1.914));
 if(kind==='solid'||w<.746){
   f.rail(0,w,0,.27,z,t,aggregate);
   for(let h=z+1.51;h<t-.23;h+=1.567)f.wall(0,w,-.008,h,h+.023,mortar);
   return;
 }
 const exit=kind==='door',m=Math.floor(n/2),a=w*.5-.962,b=w*.5+.962;
 f.wall(0,w,1.938,z,t,slate);
 f.cap(0,w,0,1.954,z+.011,clay);
 f.cap(w,0,0,1.967,t-.029,soffit);
 if(exit){
   f.wall(0,a,0,z,t,clear);f.wall(b,w,0,z,t,clear);
   f.wall(a,b,0,z+2.474,t,clear);door(f,a,b,.048,z,2.474,satin,'push');
 }else{
   f.wall(0,w,0,z,t,kind==='south'?smoked:clear);
   f.box(0,-.021,z,w,.083,z+.123,satin);
 }
 for(let j=0;j<n;j++){
   const x=j*w/n;
   if(!exit||x<a||x>b){
     f.box(x-.025,-.012,z,x+.024,.04,t,steel);
     f.box(x-.015,.04,z,x+.015,.32,t-.053,glassFin);
     f.box(x-.067,-.038,t-.104,x+.067,.339,t,satin);
   }
   if(w>2.2&&(k+j)%3===1){
     light(f,x+.127,x+w/n-.127,1.212,t-.073);
     if(!exit){
       f.box(x+.136,.95,z+.037,x+w/n-.143,1.538,z+.848,cork);
       f.box(x+.113,.932,z+.848,x+w/n-.12,1.571,z+.916,pale);
       for(let h=0;h<3;h++)f.box(x+.239+h*.108,.887,z+.115,x+.269+h*.108,.937,z+.783,wire);
     }
   }
 }
}
function plinth(){
 // The clear double-height wall extends below the datum of the canopy.
 for(let i=0;i<lower.length;i++){
   const f=at(lower,i),solid=i>=10&&i<13||i>=20&&i<=38||i>=45&&i<=48;
   const streetDoor=i===4||i===29;
   if(i!==53&&i!==54){
     const start=i<=4||i>=49?main:.192;
     const mark=i===29?'door':solid?'solid':streetDoor?'door':i===49?'south':'';
     wall(f,start,soffitZ,mark,i);
     if(i>=5&&i<49)f.wall(0,f.width,.015,-.14,.192,charcoal);
   }
   if(i===1){
     lowerLobby();
     // The level 0 entrance is in a slightly projecting vestibule.
     const g=basis(879.39,-458.96,0,1);
     g.wall(0,3.63,0,low+2.48,main-.11,slate);
     for(const a of [0,2.765])g.wall(a,a+.864,0,low,low+2.48,smoked);
     door(g,.864,2.765,.028,low,2.48,satin,'push');
     g.box(0,-.123,low+2.47,3.63,.315,low+3.526,white);
     logo(g,.987,-.189,low+2.862,.629);
     raised(g,'centre',2.462,-.232,low+3.011,1.546,.319,ink,'medium',.021);
     raised(g,'700 UNIVERSITY AVENUE',1.819,-.171,low+2.594,3.211,.152,ink,'medium',.019);
     light(g,.2,3.44,.712,low+3.1);
   }else if(i<=4||i>=49){
     const shop=i===49;
     wall(f,low,main-.035,i===51?'solid':shop?'south':'',i);
   }
 }
 const extended=[...lower.slice(0,54),...upperDoor];
 plate([extended],main-.015,pale);
 plate([lower],low-.008,mortar);
 for(let j=0;j<3;j++){
   const f=frame(upperProjection[j],upperProjection[j+1]);
   if(j===1)entrance(f);
   else wall(f,main,soffitZ,'',j);
 }
 for(const [i,[x,y,r]] of columns.entries()){
   const lo=i===7||i===9?.055:low-.143;
   pole(x,y,lo,soffitZ,r,aggregate,36);
   for(const h of [lo+.111,main+.031,soffitZ-.09]){
     pole(x,y,h,h+.044,r+.014,clay,36);
     pole(x,y,h+.044,h+.058,r+.015,sand,36);
   }
 }
 // Exposed ceiling channels radiate to each corresponding seam of
 // the concave curtain, with round lights at the lobby fan.
 const curve=concave();
 for(let j=45;j<curve.length-1;j++){
   const f=at(curve,j);
   let length=j<50?7.138:j<58?9.817:j<64?5.612:7.075;
   const p=f.p(0,1.151,0);
   f.box(-.037,.223,soffitZ-.148,.037,length,soffitZ,soffit);
   for(let u=.223;u<f.width;u+=.367)f.cap(u+.014,u,.256,length,soffitZ-.011,steel);
   if(j%3===1){
     pole(p.x,p.y,soffitZ-.189,soffitZ-.138,.151,satin,16);
     pole(p.x,p.y,soffitZ-.201,soffitZ-.187,.113,led,16);
   }
 }
}
function barrier(path,z,bare=false){
 for(let i=1;i<path.length;i++){
   const f=frame(path[i-1],path[i]),w=f.width,n=Math.max(1,Math.ceil(w/1.589));
   if(!bare)f.box(0,-.079,z-.028,w,.079,z+.131,ash);
   for(let j=0;j<n;j++){
     const a=j*w/n,b=(j+1)*w/n;
     if(!bare){
       f.wall(a+.031,b-.031,0,z+.146,z+.971,safety);
       f.wall(b-.031,a+.031,.012,z+.146,z+.971,safety);
     }
     line(f.p(a,0,z+.079),f.p(a,0,z+1.044),.028);
     for(const h of [.22,.89])f.box(a-.056,-.033,z+h,a+.062,.033,z+h+.055,satin);
   }
   line(f.p(w,0,z+.078),f.p(w,0,z+1.041),.029);
   line(f.p(0,0,z+1.06),f.p(w,0,z+1.06),.041);
   if(bare)line(f.p(0,0,z+.599),f.p(w,0,z+.599),.019);
 }
}
function stairs(g){
 const f=basis(g.x0,g.y0,g.dx,g.dy),r=g.width/2,n=g.count||1,R=(g.t-g.z)/n,
    step=g.w/n,z=u=>g.z+(g.t-g.z)*u/g.w;
 if(g.count)for(let j=0;j<n;j++){
   const a=j*step,b=(j+1)*step,k=g.z+(j+1)*R;
   // The street end of the 690 connection steps down to University.
   f.box(a,-r,Math.min(g.z,g.t)-.244,b,r,k,ash);
   const edge=R>0?a+.045:b-.045;
   f.cap(edge-.024,edge+.024,-r,r,k+.006,grit);
   for(const q of two)f.cap(a+.014,b-.012,q*r-.046,q*r+.047,k+.008,clay);
   if(g.width>3.1)f.cap(a+.007,b-.005,-.012,.012,k+.004,mortar);
 }else{
   const p=(u,d,off=0)=>f.p(u,d,z(u)+off),l=g.w;
   quad(p(0,-r),p(l,-r),p(l,r),p(0,r),ash);
   for(let u=.511;u<l;u+=.778)quad(p(u,-r,.005),p(u+.024,-r,.005),p(u+.024,r,.005),p(u,r,.005),mortar);
   for(const s of two){
     const d=s*r,base=Math.min(g.z,g.t)-.311;
     quad(f.p(0,d,base),f.p(l,d,base),p(l,d),p(0,d),sand);
   }
 }
 const count=Math.ceil(g.w/1.644);
 for(const s of g.cycle?[-1,0,1]:two){
   const d=r*s;
   for(let i=0;i<=count;i++){
     const u=.104+(g.w-.208)*i/count;
     line(f.p(u,d,z(u)-.214),f.p(u,d,z(u)+.974),.033);
     pole(f.p(u,d,0).x,f.p(u,d,0).y,z(u)+.641,z(u)+.704,.046,satin,9);
   }
   for(const h of [.689,.991]){
     line(f.p(.04,d,g.z+h),f.p(g.w-.04,d,g.t+h),.033);
     for(const a of two){
       const b=a>0?g.w:0,c=a>0?g.t:g.z;
       // Keep the clear turn on the low landing. Bend back inboard.
       const tail=stairReturn(g,a);
       line(f.p(b-a*.062,d,c+h),f.p(b+a*tail,d,c+h),.031);
       line(f.p(b+a*tail,d,c+h),f.p(b+a*tail,d,c+h-.145),.031);
     }
   }
 }
}


function lightwell(){
 // The child-care play yard sits one floor below the concourse. Only its
 // surveyed opening is cut through the surrounding structural plate.
 plate([well],court,grit);
 for(let i=0;i<well.length;i++){
   const f=at(well,i),w=f.width;
   wall(f,court,low-.245,i===1||i===4?'door':'',i);
   f.box(0,-.122,low-.279,w,.024,low+.023,aggregate);
   f.box(0,-.168,low+.014,w,.059,low+.072,ash);
   for(let x=.7;x<w;x+=2.18)f.box(x-.038,-.136,low-.255,x+.038,.024,low-.087,satin);
 }
 barrier([...well,well[0]],low);
 playYard();
 for(let j=0;j<4;j++)emitter(v(888.31+j*4.81,-453.16,low-.769),3.227,15,0xffefd6);
}
function plaza(){
 const tileFloor=tile('curb',1.94,0xf0eae4,.0214),courtBrick=tile('bed',3.24,0xb1aca4,.0214);
 box(870,-505.68,923.98,-422,-6.427,-6.148,mortar);
 plate([lowDeck,well],low,tileFloor);
 // The retaining cheeks are open at every stair, ramp and vestibule.
 // Keep clear right down to the low slab also at the west turning pad.
 for(const [l,b,r,t] of middle)box(l,b,r,t,low-.071,mid,tileFloor);
 for(const [l,b,r,t] of lips)box(l,b,r,t,low-.079,street,ash);
 for(const [a,b] of cheeks){
   box(914.24,a,917.32,b,low-.074,mid,aggregate);
   box(920.72,a,923.68,b,mid-.075,street,aggregate);
   for(const x of [914.211,920.699])for(let y=a+.41;y<b-.2;y+=1.471){
     B(x,y-.011,x<918?low:mid,x+.027,y+.011,x<918?mid:street,mortar);
   }
 }
 for(let k=0;k<3;k++){
   const y=bays[k];
   for(const x of [914.17,917.458,920.636,923.797]){
     const h=x<914.24?low:x<922?mid:street;
     const n=k===2?17:19;
     for(let j=0;j<n;j++){
       const p=y-(n-1)*.1055+j*.211;
       B(x-.039,p,h+.003,x+.039,p+.071,h+.011,sand);
     }
   }
 }
 for(const q of flights)stairs(q);
 // Each sloping rail is carried by its own flight. Only the return
 // across the solid west kerb is horizontal.
 for(const line of rails.slice(0,2))barrier(line,mid,true);
 for(const line of pharmacyCheeks){
   const f=frame(...line);
   f.box(0,-.083,mid,f.width,.088,mid+.221,aggregate);
   barrier(line,mid,true);
 }
 pharmacyEntry();
 lightwell();
 // Cast upper platform with a visible soffit over the lower walk.
 const outline=[terrace[0],terrace[1],terrace[2],[920.637,nY],[920.637,-424.067],
  [917.002,-424.067],[917.002,nY],terrace[3],[886.492,-422.453],
  [883.628,-422.453],...terrace.slice(4)];
 plate([outline],main,courtBrick);
 plate([outline],main-.367,soffit,true);
 sides([outline.slice().reverse()],main-.367,main,aggregate);
 for(const q of plusOne)barrier(q,main);
 // Street-level station, north cheek and the office terrace occupy
 // separate volumes. The south return is well above the lower pharmacy.
 for(const [l,b,r,t] of borders)box(l,b,r,t,street-.338,main,courtBrick);
 // Foundation returns seal the intervals of the old open shaft below
 // the landing. A set of posts touches the lowered slab on either side.
 for(const [l,r] of [[870,883.628],[883.628,886.492],[886.492,917.004],[917.004,920.636],[920.636,923.98]])
   box(l,-422.008,r,-421.875,low-.171,r<=922?main-.02:street,clay);
 box(883.495,-427.06,883.628,-422.006,low-.019,main-.371,aggregate);
 box(886.492,nY-.042,886.614,-422.006,low-.011,main-.371,aggregate);
 box(917.008,-428.696,917.134,-424.07,low-.013,main-.374,aggregate);
 box(920.632,-428.696,920.757,-424.07,low-.013,main-.374,aggregate);
 // Solid end return against the avenue below the stair. Continue
 // the fascia to grade rather than leaving an unwalkable 1.35 m void.
 box(920.757,nY,922,-422.008,street-.033,main-.367,aggregate);
 for(let y=nY+.035;y< -422.063;y+=1.381)
   B(921.996,y,street+.015,922.007,y+.021,main-.352,mortar);
 // Close both exposed seams of the lower volume against the existing site.
 box(869.953,-505.68,870.034,-422,low-.32,street,clay);
 box(870,-505.714,923.98,-505.672,low-.323,street,clay);
 box(923.979,-505.675,924.013,-422,low-.381,street-.004,clay);
 outsideRoom();
 for(const [a,b] of fronts){
   const f=frame(b,a),w=f.width;
   const input=a[1]===nY&&w>9;
   const h=a[1]===nY?low:mid;
   if(input){
     const c=gardenEntry.x-a[0];
     const F=frame(a,b);
     for(const [l,r] of [[0,c-1.12],[c+1.12,w]]){
       F.wall(l,r,0,h,main-.641,smoked);
       F.wall(l,r,.874,h,main-.33,slate);
       for(let j=l;j<r;j+=1.609)F.box(j-.028,-.038,h,j+.025,.13,main-.48,satin);
     }
     door(F,c-gardenEntry.jamb,c+gardenEntry.jamb,gardenEntry.recess,h,2.687,satin);
     F.box(c-1.247,-.031,h,c-1.119,.443,h+2.713,steel);
     F.box(c+1.122,-.031,h,c+1.241,.443,h+2.713,steel);
     F.wall(c-1.151,c+1.151,4.726,h-.028,h+2.788,blind);
     for(const d of [1.293,3.156])light(F,c-1.01,c+1.01,d,h+2.862);
     F.cap(c-1.22,c+1.22,-.917,4.869,h+gardenEntry.mat,grit);
     F.box(0,-.145,h+2.689,w,.107,main-.186,ash);
     light(F,c-1.177,c+1.177,-.202,h+2.72);
   }else{
     f.box(0,-.014,h-.144,w,.188,main-.154,aggregate);
     for(let j=1.018;j<w;j+=1.633)f.box(j-.013,-.021,h,j+.012,.201,main-.183,mortar);
   }
 }
 const opt=basis(898.132,-470.842,0,1);
 opt.box(0,-.057,mid,7.935,.443,main-.197,ash);
 for(let j=0;j<5;j++){
   const a=j*1.546+.12;
   opt.wall(a,a+1.495,-.082,mid+.435,mid+2.691,smoked);
   opt.box(a-.035,-.162,mid+.361,a+.022,.047,mid+2.794,satin);
 }
 opt.box(.1,-.186,mid+2.241,7.813,.038,mid+2.831,snow);
 raised(opt,'UNIVERSITY',1.952,-.223,mid+2.367,3.443,.304,blue);
 raised(opt,'EYE CLINIC',5.832,-.223,mid+2.367,3.435,.304,blue);
 B(898.08,-470.945,mid,906.258,-467.175,main-.037,ash);
 for(let j=0;j<12;j++){
   const x=879.986+j*1.491;
   if(x>897.8)break;
   B(x,-460.54,main+.003,x+.019,-455.088,main+.008,seam);
   if(j%3===1)light(basis(x,-458.54,0,1),-.48,.47,0,main-.421);
 }
}
function amenities(){
 for(const [i,[l,b,r,t,h,x,y]] of gardens.entries()){
   const z=h+(y> -428?.886:.651);
   B(l,b,h-.135,r,t,z,aggregate);
   for(let j=0;j<2;j++){
     const a=j?r:l,c=j?t:b;
     B(a-.07,b-.064,z-.055,a+.071,t+.067,z+.093,ash);
     B(l+.071,c-.064,z-.055,r-.07,c+.067,z+.092,ash);
   }
   B(l+.076,b+.077,z+.009,r-.076,t-.077,z+.041,soil);
   for(const side of two){
     const e=side>0?t+.008:b-.008;
     B(l+.01,e-.008,h+.061,r-.01,e+.008,h+.132,sand);
     for(let k=1;k<=3;k++){
       const a=l+(r-l)*k*.25;
       B(a-.008,e-.009,h+.112,a+.008,e+.009,z-.059,grit);
     }
   }
   for(let j=0;j<17;j++){
     const a=j*2.397+i*1.634,u=Math.cos(a),w=Math.sin(a);
     const d=.72+(j*7%11)*.026,s=.19+(j*17%13)*.012;
     const p=v(x+u*(r-l-.68)*d*.5,y+w*(t-b-.667)*d*.5,z+.031);
     rod(p,p.add(v(.037*u,.036*w,.118)),s,j%3===1?maple:fern,7,s*.925);
     for(let k=0;k<4;k++){
       const c=Math.cos(a+k*1.571),b=Math.sin(a+k*1.571);
       rod(p.add(v(.065*c,.065*b,.055)),p.add(v(s*c,s*b,.093+s*.815)),s*.407,k===0?maple:k===1?fern:green,5,.019);
     }
   }
 }
 for(const [x,y,z,side] of seatSites){
   const f=side?basis(x,y,-1,0):basis(x,y,0,x<915?1:-1);
   for(const a of two){
     f.box(.65*a-.062,-.171,z,.65*a+.06,.17,z+.408,steel);
     f.box(.65*a-.029,.176,z+.376,.65*a+.031,.233,z+.871,steel);
     for(const d of [-.179,.157])line(f.p(.73*a,d,z+.392),f.p(.73*a,d,z+.657),.027,wire);
     line(f.p(.73*a,-.18,z+.656),f.p(.73*a,.189,z+.656),.028,wire);
   }
   for(let j=0;j<5;j++)f.box(-.921,-.24+j*.092,z+.408,.921,-.162+j*.092,z+.457,deck);
   for(let j=0;j<4;j++)f.box(-.921,.135,z+.5+j*.088,.921,.169,z+.571+j*.088,deck);
 }
 for(const [i,[x,y]] of poles.entries()){
   pole(x,y,low-.071,low+.21,.243,steel,16);
   rod(v(x,y,low+.187),v(x,y,13.61),.098,pewter,16,.055);
   pole(x,y,low+.21,low+.643,.13,satin,16);
   const p=(u,d)=>v(x-3.21*u,y+.151*Math.sin(u*6.7),13.472-d-.227*u-.048*Math.sin(5.36*u));
   for(let j=0;j<16;j++){
     const a=j/16,b=(j+1)/16,m=i===1||j<=3||j>=12?red:white;
     quad(p(a,0),p(a,1.61),p(b,1.61),p(b,0),m);
     quad(p(a,0),p(b,0),p(b,1.61),p(a,1.61),m);
   }
   if(i===0)for(const q of two){
     for(let j=0;j<7;j++){
       const a=Math.PI*(.035+.93*j/6);
       line(p(.501,.931).add(v(0,.075*q,0)),p(.501+.145*Math.cos(a),.946-.689*Math.sin(a)).add(v(0,.075*q,0)),.077,red);
     }
   }
 }
}
export function hydroTrees(grove){
 for(const [i,[l,b,r,t,z,x,y]] of gardens.entries()){
   const species=[Birch,Sugar,Whip,Elm][i%4];
   const h=5.428+.263*(i%7),w=1.74+.14*(i%5);
   grove.placements.push(new Tree(species,v(x,y,z+(y> -428?.912:.683)),.664+i*2.41,w/habit[species].reach,h/habit[species].height,39));
 }
}
export function hydro(){
 group('安达保险中心 · Intact Centre / 700 University Avenue and Hydro Place');
 tower();
 plinth();
 plaza();
 streetGarden();
 amenities();
}

function lowerLobby(){
 // Concourse entrance near the surveyed 879.344, -457.163 node.
 // Set the returns outside of the door sweep. The alternating louvres
 // on the north side receive light from a second row of ceiling spots.
 const f=basis(879.39,-458.96,0,1),z=low;
 f.cap(-.18,3.808,-.181,9.768,z+.015,sand);
 f.cap(.086,3.549,-.104,5.998,z+.032,charcoal);
 for(let i=0;i<43;i++)f.cap(.142,3.49,.057+i*.137,.07+i*.137,z+.039,wire);
 f.cap(3.834,-.174,-.101,9.778,z+3.086,soffit);
 f.wall(-.156,3.759,9.702,z-.036,z+3.12,slate);
 f.box(.065,9.603,z,.194,9.765,z+3.123,pewter);
 for(const s of two){
   const u=s<0?0:3.63;
   f.box(u+(s<0?-.127:0),-.039,z,u+(s<0?0:.127),9.744,z+3.126,s>0?ink:pale);
   f.box(u-.062,-.046,z,u+.062,.072,z+3.159,pewter);
   f.box(u-.035,.056,z,u+.035,9.719,z+.171,steel);
   for(let i=0;i<39;i++){
     const a=i*.242+.143;
     if(s>0||i%4===0)f.box(u-.069,a,z+.176,u+.069,a+(s>0?.052:.018),z+2.969,s>0?aluminium:sand);
   }
   for(let j=0;j<7;j++){
     const p=f.p(1.804+s*.914,.495+1.354*j,z+3.076);
     pole(p.x,p.y,p.z-.038,p.z,.132,wire,14);
     pole(p.x,p.y,p.z-.046,p.z-.029,.098,warm,16);
     if(j%3===0)emitter(p,2.918,12,0xffe8bd);
   }
 }
 // Inner pair beyond the mat.
 const g=basis(871.14,-458.96,0,1);
 g.wall(0,.49,0,z,z+2.661,clear);
 g.wall(3.135,3.63,0,z,z+2.661,clear);
 door(g,.492,3.133,0,z,2.661,satin,'push');
 g.box(0,-.073,z+2.648,3.63,.109,z+3.118,pewter);
 for(const [a,b] of [[lower[1],[876.45,-458.96]],[[876.45,-458.96],[879.39,-458.96]],
    [[879.39,-455.33],[876.88,-455.33]],[[876.88,-455.33],lower[2]]]){
   const q=frame(a,b);
   q.wall(0,q.width,0,z,main-.16,smoked);
   q.box(0,-.019,z,q.width,.022,z+.11,steel);
   q.box(-.037,-.026,z,.037,.076,main-.16,satin);
   q.box(0,-.055,main-.319,q.width,.092,main-.144,ash);
 }
}

function pharmacyEntry(){
 // The individual exterior door is distinct from the old chamfered
 // return at the concourse. Its exact graphic treatment needs a shop photo.
 const z=mid,f=basis(917.022,-501.875,0,1),w=4.257,c=1.842;
 plate([pharmacy],z+.019,pale);
 plate([pharmacy],z+3.79,grit);
 plate([pharmacy],z+3.428,soffit,true);
 for(let j=1;j<4;j++){
   const b=at(pharmacy,j);
   if(j===2)continue;
   const n=Math.ceil(b.width/1.146);
   for(let i=0;i<n;i++){
     const a=i*b.width/n,t=(i+1)*b.width/n;
     b.wall(a,t,0,z,z+2.813,vision);
     b.box(a-.026,-.037,z,a+.023,.096,z+2.846,satin);
     b.box(a,-.081,z+2.803,t,.106,z+3.827,navy);
     b.box(a,-.041,z,t,.072,z+.178,steel);
   }
 }
 // Recessed, overlapping glass leaves with an exposed track.
 const a=c-1.196,b=c+1.196;
 for(const [l,r,d] of [[0,a,0],[b,w,0],[a,c+.026,.024],[c-.026,b,.107]]){
   f.wall(l,r,d,z+.109,z+2.767,clear);
   for(const x of [l,r])f.box(x-.022,d-.027,z+.021,x+.022,d+.037,z+2.794,satin);
   for(const h of [.029,2.639])f.box(l,d-.03,z+h,r,d+.035,z+h+.129,satin);
   for(const h of [1.047,1.109])f.wall(l+.033,r-.034,d-.015,z+h,z+h+.022,snow);
 }
 f.box(a-.073,-.094,z+2.727,b+.073,.224,z+2.882,satin);
 f.box(c-.123,-.121,z+2.754,c+.124,-.096,z+2.862,charcoal);
 f.box(0,-.139,z+2.874,w,.106,z+3.821,navy);
 f.box(.036,-.156,z+2.917,.16,-.128,z+3.79,red);
 raised(f,'SHOPPERS',2.113,-.164,z+3.433,3.531,.279,white,'bold',.016);
 raised(f,'DRUG MART',2.115,-.164,z+3.024,3.509,.296,snow,'bold',.016);
 f.wall(-.109,w+.249,3.664,z,z+3.568,pale);
 for(const u of [.55,3.63]){
   f.box(u-.337,1.22,z,u+.335,3.682,z+1.736,ivory);
   for(let i=0;i<4;i++){
     const h=z+.479+i*.337;
     f.box(u-.37,1.141,h,u+.372,1.394,h+.045,white);
     for(let j=0;j<4;j++){
       const l=u-.33+j*.169;
       f.box(l,1.157,h+.046,l+.137,1.289,h+.206+(j%3)*.034,[white,blue,red,ivory][(i+j)%4]);
     }
   }
 }
 for(const d of [.944,2.85])light(f,.291,w-.24,d,z+3.362);
 emitter(f.p(c,.643,z+2.74),4.327,34,0xfff7ee);
}


function outsideRoom(){
 // The aerial resolves five breaks in the fabric shade at the south
 // edge of the northern gallery, plus the narrow service strip behind it.
 const coral=new M(0xcf5d47,.342),trim=new M(0xf29c79,.328);
 for(const [l,r] of [[886.936,892.369],[893.189,898.522],[899.342,904.569],[905.492,910.619],[911.542,913.898]]){
   const f=basis(l,nY,1,0),w=r-l,z=2.792;
   const p=(x,u)=>f.p(x,-2.285-1.736*u,z-.213*u-.062*u*(1-u));
   const n=Math.ceil(w/1.117);
   for(let j=0;j<n;j++){
     const a=w*j/n,b=w*(j+1)/n;
     for(let k=0;k<4;k++){
       const s=k/4,t=(k+1)/4;
       quad(p(a,s),p(a,t),p(b,t),p(b,s),coral);
       quad(p(b,s),p(b,t),p(a,t),p(a,s),coral);
     }
     line(p(a,0),p(a,1),.024,trim);
     quad(p(a,1).add(v(0,0,-.213)),p(b,1).add(v(0,0,-.213)),p(b,1),p(a,1),coral);
   }
   for(const x of [.159,w-.159]){
     line(f.p(x,-.027,main-.154),p(x,.949),.038,steel);
     line(f.p(x,-.037,main-.048),p(x,0),.042,steel);
     line(p(x,0),p(x,.999),.023,wire);
   }
   line(p(0,1),p(w,1),.039,trim);
   line(p(0,0),p(w,0),.056,steel);
   light(f,.238,w-.239,-3.081,z-.255);
 }
}

function playYard(){
 // 700 University's licensed child-care outdoor yard. Layout is traced
 // from the orthophoto. Small parts below tree cover are interpretive.
 const z=court,yellow=new M(0xe9ae46,.304),handle=new M(0x863e2f,.291),rubber=new M(0x51464b,.0217);
 const sandRoof=new M(0xe8dfc8,.362);
 plate([well],z+softLayer,rubber);
 // Shade against the NW wall, lattice and gate to its south.
 const f=basis(886.384,-443.772,1,0);
 for(const [x,y] of shadePiers)pole(x,y,z,z+2.813,.068,pewter,10);
 for(let j=0;j<4;j++){
   const a=j*2.526,b=a+2.524;
   f.box(a,.036,z+2.608,b,5.231,z+2.732,ash);
   for(let i=0;i<13;i++)f.box(a+i*.194,.034,z+2.737,a+i*.194+.162,5.237,z+2.782,sandRoof);
   f.box(a-.061,.021,z+2.584,a+.046,5.228,z+2.794,satin);
 }
 for(const d of [.046,5.183])f.box(-.037,d-.055,z+2.572,10.217,d+.056,z+2.831,satin);
 for(const [x,y,k] of playDecks){
   const g=basis(x,y,...deckAxis);
   g.box(-.856,-.726,z+k-.149,.857,.726,z+k,handle);
   for(const s of two){
     for(const a of two){
       const q=g.p(.738*s,.657*a,z);
       pole(q.x,q.y,z,z+k+.983,.059,handle,9);
     }
     if(s>0)for(let j=0;j<7;j++)line(g.p(-.651+j*.21,s*.649,z+k),g.p(-.651+j*.21,s*.649,z+k+.77),.024,yellow);
     line(g.p(-.711,s*.649,z+k+.772),g.p(.728,s*.649,z+k+.772),.054,pewter);
   }
   for(let j=1;j<=5;j++){
     const t=j/5;
     g.box(-.556,-2.284+.306*j,z+.021,.556,-1.981+.306*j,z+t*k,deck);
   }
 }
 // Bent pale chute in the centre of the yard.
 const p=(t,d,h)=>v(...chute(t,d),z+.176+h+.869*(1-t*t*(3-2*t)));
 for(let j=0;j<16;j++){
   const a=j/16,b=(j+1)/16;
   quad(p(a,.344,0),p(b,.344,0),p(b,-.344,0),p(a,-.344,0),yellow);
   for(const s of two){
     line(p(a,.344*s,.13),p(b,.344*s,.13),.064,yellow);
     quad(p(a,.344*s,0),p(b,.344*s,0),p(b,.344*s,.154),p(a,.344*s,.154),yellow);
   }
 }
 // Internal guard at the upper edge. A secondary infill panel is set
 // behind the public handrail with separate narrow posts.
 for(let j=0;j<well.length;j++){
   const g=at(well,j),n=Math.max(1,Math.ceil(g.width/1.67));
   for(let k=0;k<n;k++){
     const a=k*g.width/n,b=(k+1)*g.width/n;
     g.box(a-.014,-.113,low+.098,a+.017,-.062,low+1.612,steel);
     g.wall(a,b,-.088,low+1.024,low+1.593,safety);
   }
   g.box(0,-.119,low+1.572,g.width,-.055,low+1.624,satin);
 }
}

