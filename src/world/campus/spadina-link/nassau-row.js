import {pairedDepth,porchSpan} from './nassau-bases.js';
// Municipal HCD report vol. 2 pp.149–150 shows the pair at 34/36 with
// dormers, continuous upper guards and one full porch per half. At 42/44
// the shared ridge meets two red gables. Backyard finishes are inferred.
import {tri,span,door,glow,arc,B,pipe,rod,v,quad,wall,paint,iron,cream,lead,zinc,maple,limestone,
  panel,sash,ledge,gable,stack,glass,casing,shadow,ash,under,side,tar} from './market-joinery.js';
import {pointedFront,hall} from './oxford-terrace.js';

const details={
  '34':[wall.red,paint.white,paint.wine,1.628],
  '36':[wall.ox,cream,paint.spruce,1.917],
  '38':[wall.pale,paint.green,paint.ink,pairedDepth[38]],
  '40':[wall.sand,paint.bronze,paint.bottle,pairedDepth[40]],
  '42':[wall.scarlet,limestone,paint.wine,1.847],
  '44':[wall.ox,cream,paint.bottle,1.321],
  '35':[wall.cream,paint.bottle,paint.red,1.22],
  '37':[wall.clay,cream,paint.spruce,1.826],
  '39':[wall.rose,paint.charcoal,paint.ink,1.539],
  '43':[wall.brown,cream,paint.wine,1.149]
};
function dormer(x,z,w,trim,m){
  const a=x-w/2,b=x+w/2;
  // Both cheeks need an inward lining, the front plane is glass.
  for(const [x,left]of [[a,true],[b,false]]){
    side(x,-.161,2.016,z,z+1.265,m,left);
    side(x+(left?.036:-.036),-.136,2.021,z-.012,z+1.272,cream,!left);
  }
  under(a,b,-.161,2.016,z,shadow);
  under(a,b,-.161,2.016,z+1.244,limestone,true);
  panel(a,b,1.998,z-.01,z+1.28,shadow);
  for(const x of [a+.075,b-.146])B(x,.128,z+.012,x+.086,1.983,z+1.218,trim);
  panel(a,b,-.087,z,z+1.22,glass);
  for(const u of [a,x,b])B(u-.051,-.173,z,u+.051,.028,z+1.22,trim);
  casing(a-.044,b+.044,-.181,z,z+1.249,trim,.089);
  B(a-.131,-.295,z-.061,b+.13,.086,z+.073,trim);
  B(a-.088,-.197,z+1.213,b+.092,2.07,z+1.295,lead);
  gable(a-.073,b+.073,z+1.284,.537,m,trim,'plain',2.172);
}
function gallery(l,r,z,d,trim){
  for(const [y,t] of [[-d+.013,z+.123],[-d+.046,z+.901],[-d+.039,z+1.001]])
    B(l,y,t,r,y+.071,t+.058,trim);
  for(let x=l+.09;x<r-.04;x+=.123)pipe(x,-d+.084,z+.128,z+1.019,.016,trim,5);
  for(const u of [l+.054,r-.054]){
    pipe(u,-d+.066,z+.017,z+1.086,.045,trim,6);
    B(u-.027,-d+.042,z+.953,u+.025,.063,z+1.031,trim);
  }
}
// A three-sided, glazed oriel projects in front of a full-depth room.
// The parapet over the two side panes returns into both jambs.
function folded(l,r,z,t,wallM,trim,projection,arched=false){
 const w=r-l, x=(l+r)*.5, run=Math.min(w*.247,projection*.85);
 const lo=z+.618,hi=t-.464;
 const path=[[l,0],[l+run,-projection],[r-run,-projection],[r,0]];
 panel(l,r,1.657,z,t,shadow);
 for(const q of [l,r])side(q,0,1.657,z,t,wallM,q===r);
 under(l,r,0,1.657,z,maple);
 under(l,r,0,1.657,t,cream,true);
 for(let k=0;k<3;k++) {
   span(path[k],path[k+1],u=>{
    B(0,-.026,z,u,.079,lo,wallM);
    B(0,-.019,hi,u,.106,t,wallM);
    panel(0,u,.033,lo,hi,glass);
    for(const [a,b]of[[0,.058],[u-.057,u]])B(a,-.051,lo,b,.079,hi,trim);
    B(0,-.043,lo,u,.097,lo+.079,trim);
    B(0,-.046,hi-.062,u,.108,hi,trim);
    B(0,-.041,lo+(hi-lo)*.541,u,.107,lo+(hi-lo)*.541+.043,trim);
    if(arched&&k===1){
      arc(u*.5,-.063,hi-.141,u*.49,.139,.038,trim,13);
      B(-.027,-.083,hi+.031,u+.029,.047,hi+.137,wallM);
    }
    B(-.042,-.097,lo-.089,u+.045,.097,lo,limestone);
    B(-.058,-.108,t-.102,u+.061,.11,t,lead);
   });
 }
 for(const [b,m,down]of[[lo,maple,false],[hi,cream,true],[t,lead,false]]){
   const pts=path.map(([x,y])=>v(x,y,b));
   if(down)pts.reverse();
   quad(...pts,m);
 }
 B(l+.164,.899,lo,r-.182,1.43,lo+.291,maple);
 for(const u of [l+.143,r-.427]){
   B(u,.273,lo,u+.309,.371,hi,cream);
   for(let j=0;j<5;j++)panel(u+.061*j,u+.061*j+.012,.267,lo,hi,ash);
 }
 pipe(x,.886,hi-.551,hi,.012,zinc,5);
 rod(v(x,.886,hi-.674),v(x,.886,hi-.492),.149,glow,7,.069);
}
// Pitched portion of the roof between the two gables. The eastern half
// projects further south. The return is exposed over the party wall.
function crossRoof(l,r,h,y,run,drop,rise){
 const crest=h+rise;
 quad(v(l,y,h),v(r,y,h),v(r,run,crest),v(l,run,crest),tar);
 quad(v(l,run,crest),v(r,run,crest),v(r,drop,h),v(l,drop,h),tar);
 for(const x of [l,r]){
   const cheek=[v(x,y,h),v(x,run,crest),v(x,drop,h)];
   if(x===r)cheek.reverse();
   tri(...cheek,wall.brick);
 }
 B(l,y-.046,h-.072,r,y+.09,h+.027,lead);
 B(l,run-.062,crest-.023,r,run+.072,crest+.038,lead);
 for(let u=l+.09;u<r-.051;u+=.437)
   rod(v(u,y,h+.018),v(u,run,crest+.016),.013,lead,4);
}
// Keep the glass, sill and head of the existing measured opening.
// The lining finishes and positions of blinds are estimates. HCD p.150
// records the tall pale screen below the veranda of 42.
function frontLight(a,b,top,form,no,frame){
 if(b-a<=1.178)return;
 const c=(a+b)/2,r=Math.min((b-a)*(form==='t'?.379:.291),form==='t'?1.118:.761);
 const l=c-r+.043,u=c+r-.043,z=.218*top+.017,h=.838*top-(form==='a'?.216:0)-.027;
 const back=Math.min(1.33,r*1.51)-.044;
 B(l,.159,z,u,Math.min(.523,back),z+.053,limestone);
 for(const p of [l,u-.043]){
   B(p,.168,z,p+.043,.287,h,frame);
   B(p+.009,.141,z+.053,p+.031,.169,h-.03,cream);
 }
 B(l,.2,h-.069,u,.491,h,frame);
 if(no==='42'||no==='43'){
   const bottom=no==='42'?z+.279:c<a+1.2?z+.711:z+.923;
   const y=no==='42'?.418:.327;
   for(let k=h-.12;k>bottom;k-=.064){
     B(l+.041,y,k,u-.041,y+.069,k+.033,no==='42'?cream:paint.ivory);
     B(l+.041,y-.007,k-.009,u-.041,y+.026,k,wall.sand);
   }
   for(const x of [l+.123,u-.129])pipe(x,y-.012,bottom-.032,h-.031,.009,lead,5);
   B(l+.054,y-.018,bottom-.045,u-.053,y+.091,bottom,frame);
   if(no==='42')for(const q of [l+.085,u-.087])B(q-.017,y+.072,z+.052,q+.017,back,h-.102,cream);
   return;
 }
 const draw=no==='40'?[.37,.2]:no==='38'?[.117,.417]:b-a<1.7?[.47,.22]:[.216,.315];
 for(const [j,f] of draw.entries()){
   const w=(u-l-.102)*f/7,base=j?u-.051-w*7:l+.051;
   for(let k=0;k<7;k++){
     const x=base+w*k,d=.263+(k%2)*.044;
     B(x,d,z+.131+(k%2)*.023,x+w,d+.094,h-.051,no==='35'?(k%2?wall.grey:paint.ivory):k%2?wall.cream:cream);
   }
 }
 const depth=back-.154;
 B(l+.053,depth,z+.062,u-.052,back,z+.249,no==='40'?wall.clay:paint.bottle);
 if(no==='38'){
   for(const [i,m] of [wall.brown,paint.wine,wall.clay].entries()){
     const x=c-.284+i*.207;
     rod(v(x,.356,z+.054),v(x,.356,z+.176+i*.031),.06,m,7,.087);
     for(const s of [-1,1])rod(v(x,.356,z+.17),v(x+s*.063,.367,z+.324+.047*i),.032,paint.green,6,.017);
   }
 }else if(no==='40'){
   B(c-.227,.566,z+.204,c+.251,back,z+.254,maple);
   B(c-.178,.638,z+.253,c+.211,.906,z+.719,wall.brown);
   B(c-.155,.628,z+.286,c+.182,.641,z+.698,cream);
   B(c-.117,.617,z+.336,c+.131,.631,z+.641,wall.honey);
 }else{
   for(let i=0;i<(b-a<1.7?3:5);i++){
     const u=c-.105+.058*i;
     B(u,depth+.028,z+.248,u+.046,back-.012,z+.394+.037*(i%3),i%2?paint.wine:wall.sand);
   }
 }
}
function nassauPair(e,h){
 const {l,r,x,a,b,no}=e;
 const left=no==='44', skin=left?wall.ox:wall.red,trim=left?paint.ivory:cream;
 const roof=left?paint.charcoal:lead,z=3.094;
 const p=left?l+.386:b+.538,q=left?a-.376:r-.627;
 if(left){
   // No. 44 is set back from its neighbour. The three-sided bay and
   // picket rail sit to the left of the dark door, below its own gable.
   door(e,2.662,paint.bottle,true,paint.spruce);
   panel(l,p,0,0,z,skin);
   panel(q,a,0,0,z,skin);
   panel(b,r,0,0,z,skin);
   panel(a,b,0,2.661,z,skin);
   folded(p,q,.116,z-.186,skin,paint.white,.633,true);
   panel(p,q,0,0,.117,skin);
   panel(p,q,0,z-.187,z,skin);
   const bay=(p+q)*.5;
   sash(l,bay+1.179,z,h,skin,'w',paint.white,wall.ox);
   sash(bay+1.179,r,z,h,skin,'w',trim,wall.ox);
   const end=bay+1.535;
   pointedFront(bay-1.535,end,h,2.841,4.674,skin,roof,false);
   crossRoof(end-.031,r,h,-.051,2.291,5.403,1.123);
   B(l,-.114,h-.088,bay-1.495,.146,h+.019,lead);
   // Plate 150. Spindle ends, returned picket handrail and a
   // recessed red brick apron beneath the setback bay.
   const rail=-1.639;
   const endPost=l+.366;
   for(const t of [.332,1.059])B(endPost-.032,rail,t,endPost+.032,-.202,t+.048,cream);
   for(let y=rail+.126;y<-.235;y+=.117){
     B(endPost-.016,y-.018,.298,endPost+.016,y+.018,1.112,paint.white);
     B(endPost-.027,y-.025,.914,endPost+.027,y+.025,.961,cream);
   }
   B(l+.145,-.193,h-.121,bay-1.065,.076,h-.062,trim);
   for(const u of [p+.099,q-.092]){
     B(u-.036,-.312,z-.331,u+.033,-.238,z-.138,paint.white);
     rod(v(u,-.291,z-.324),v(u,-.631,z-.194),.024,paint.white,6);
   }
   B(l+.21,rail-.092,.082,r-.014,.054,.169,limestone);
   for(const u of [l+.362,a-.342]){
     B(u-.073,rail-.061,.139,u+.073,rail+.096,1.148,paint.white);
     B(u-.091,rail-.084,1.119,u+.089,rail+.116,1.185,cream);
   }
   for(const y of [.277,1.014])B(l+.323,rail-.046,y,a-.323,rail+.048,y+.071,paint.white);
   for(let u=l+.454;u<a-.356;u+=.106){
      B(u-.017,rail-.027,.297,u+.017,rail+.033,1.094,paint.white);
      pipe(u,rail,1.084,1.133,.023,paint.white,5);
   }
   B(l+.115,-.881,z-.285,q+.172,.041,z-.164,roof);
   B(a-.491,-1.686,z-.261,r-.06,.039,z-.113,lead);
   for(const q of [a-.216,r-.14]){
     pipe(q,-1.471,.157,z-.212,.041,paint.bottle,6);
     rod(v(q,-1.471,z-.684),v(q,-1.057,z-.257),.031,paint.bottle,5);
   }
 }else{
   // The lighter half has a full-width veranda and a much wider guard.
   // The off-white leaf sits at the left end in the street photograph.
   door(e,2.676,paint.ivory,true,cream);
   panel(l,a,0,0,z,skin);
   panel(a,b,0,2.676,z,skin);
   sash(b,r,0,z,skin,'w',cream,wall.brick);
   frontLight(b,r,z,'w',no,cream);
   const k=l+2.159;
   sash(l,k,z,h,skin,'w',paint.ivory,skin);
   sash(k,r,z,h,skin,'w',cream,skin);
   pointedFront(r-3.185,r+.029,h,2.627,5.491,skin,lead);
   crossRoof(l,r-3.079,h,-.111,2.678,5.491,1.394);
   const rail=-1.416;
   B(l+.055,rail-.114,.076,r-.072,.051,.174,limestone);
   B(l-.026,rail-.074,z-.193,r+.027,.043,z+.022,cream);
   B(l-.091,rail-.146,z-.026,r+.097,.079,z+.083,lead);
   for(const q of [l+.239,b+.408,r-.236]){
     pipe(q,rail+.11,.151,z-.097,.072,cream,7);
     for(const z of [.225,.592,2.638,2.772])B(q-.094,rail-.01,z,q+.092,rail+.222,z+.082,trim);
   }
   for(const z of [.316,1.031])B(b+.392,rail,z,r-.166,rail+.076,z+.047,paint.bottle);
   for(let q=b+.456;q<r-.17;q+=.112)B(q-.016,rail+.022,.351,q+.018,rail+.062,1.066,paint.spruce);
 }
 for(const u of [l+.107,r-.101])pipe(u,-.12,.172,h,.046,zinc);
}
// HCD 149. The dormer cheeks start at the actual eave. The setback
// of the slope is cut away behind the casement so it never crosses
// the window. Both attic lights have a continuous inward lining.
function atticPair(e,level,h,d,skin,trim){
 const {no,l,r,x,a,b}=e, west=no==='36', w=r-l;
 const deck=.145+e.stairs[0]*e.stairs[1];
 const top=h-1.466;
 const green=paint.spruce;
 const off=west?x+.646:x-.646, p=west?off:l+.126,q=west?r-.126:off;
 B(p,-d,.128,q,.02,deck-.054,skin);
 B(p,-d-.021,deck-.069,q,.032,deck,limestone);
 for(const z of [deck-.314,deck-.208])B(p+.063,-d-.021,z,q-.069,-d+.031,z+.037,lead);
 const guard=west?trim:green;
 for(const z of [deck+.129,deck+.814])B(p,-d+.066,z,q,-d+.135,z+.056,guard);
 for(let u=p+.077;u<q-.034;u+=.119) {
   pipe(u,-d+.111,deck+.164,deck+.843,.018,guard,5);
   if(west)pipe(u,-d+.111,deck+.443,deck+.591,.031,guard,5);
 }
 if(!west){
   // HCD p149. The white lattice is in the green apron below
   // the planting, clear of the window behind the porch.
   const start=l+.297,t=off-.189,y=-d-.046;
   B(start,y,.192,t,y+.086,deck-.134,paint.spruce);
   const z0=.248,z1=deck-.198;
   for(const u of [start+.061,t-.063])B(u-.027,y-.055,z0,u+.027,y,z1,cream);
   for(const z of [z0,z1])B(start+.039,y-.039,z-.027,t-.043,y,z+.027,cream);
   for(let x=start+.382;x<t-.282;x+=.153)for(const s of [-1,1]){
     rod(v(x-s*.249,y-.021,z0),v(x+s*.249,y-.021,z1),.013,cream,5);
   }
   B(start+.162,-d+.151,deck,t-.141,-d+.417,deck+.286,paint.spruce);
   for(const [u,k]of [[.349,1.115],[.596,1.415],[.869,1.296],[1.126,.98],[1.443,.805],[1.717,.73]]){
     pipe(v+u,-d+.281,deck+.283,deck+k,.028,maple,6);
     for(let j=0;j<5;j++)pipe(v+u+.092*Math.cos(j*2.4),-d+.273+.065*Math.sin(j*2.4),
       deck+.285+j*.064,deck+k+.036*Math.sin(j*1.42),.114,j%2?green:paint.bottle,6);
   }
   frontLight(l,a,level,'a',no,trim);
 }
 // The projecting oriels face one another at the centre. The two
 // secondary windows next to the party wall are actually narrow doors.
 const A=l+w*(west?.393:.073),D=l+w*(west?.918:.613);
 if(west){
   sash(l,A,level,top,skin,'w',paint.white,limestone);
   panel(D,r,0,level,top,skin);
 }else{
   panel(l,A,0,level,top,skin);
   sash(D,r,level,top,skin,'w',cream,limestone);
 }
 folded(A,D,level,top,paint.ivory,paint.white,.522);
 B(A-.093,-.582,top-.169,D+.103,.073,top+.018,cream);
 const X=l+w*(west?.592:.367),W=w*.396;
 const y=-.312,Y=2.126,t=h+.161;
 const u=X-W*.5,vv=X+W*.5;
 const zincGreen=paint.spruce;
 for(const [a,b]of [[l,u],[vv,r]]){
   quad(v(a,y,top),v(b,y,top),v(b,Y,t),v(a,Y,t),tar);
   for(let i=0;i<11;i++){
     const f=i/11,k=.046;
     const p=y+(Y-y)*f,z=top+(t-top)*f;
     quad(v(a,p,z+.026),v(b,p,z+.026),v(b,p+k,z+.055),v(a,p+k,z+.055),lead);
   }
 }
 for(const p of [u,vv]){
   // The return on each side runs down to the slope at the eave.
   const q=v(p,-.14,top),r=v(p,1.986,h-.066),s=v(p,1.986,top);
   tri(q,r,s,lead);tri(s,r,q,lead);
 }
 B(u,-.258,top-.013,vv,2.094,top+.186,west?skin:cream);
 panel(l,r,Y,top,t,skin);
 under(l,r,-.286,Y,top,cream,true);
 for(const u of [l,r]){
   const j=v(u,y,top),k=v(u,Y,t),m=v(u,Y,top);
   if(u===l)tri(j,k,m,skin);else tri(j,m,k,skin);
 }
 quad(v(l,Y,t),v(r,Y,t),v(r,4.336,h),v(l,4.336,h),tar);
 B(l-.024,-.327,top-.091,r+.026,.147,top+.046,west?lead:zincGreen);
 dormer(X,top+.179,W,west?paint.bronze:paint.white,west?wall.brown:paint.ivory);
}

export function nassauHouse(e,h){
  const {no,l,r,a,b}=e,w=r-l;
  const [skin,trim,leaf,d]=details[no];
  const dorm=no==='34'||no==='36',pair=no==='42'||no==='44';
  if(pair)return nassauPair(e,h);
  const level=dorm?3.149:no==='43'?3.497:3.111;
  const top=dorm?h-1.466:h;
  hall(e,level,skin,trim,leaf,no!=='35'&&no!=='38');
  if(no==='39'){
    const x=(b+r)*.5,z=level*.218;
    B(x-.579,.461,z+.048,x+.597,.861,z+.192,maple);
    B(x-.574,.477,z+.189,x+.593,.899,z+.227,wall.brown);
    for(const [k,y] of [[-.361,.525]]){
      B(x+k-.128,y,z+.227,x+k+.126,y+.148,z+.575,trim);
      panel(x+k-.094,x+k+.09,y-.009,z+.266,z+.536,cream);
      panel(x+k-.064,x+k+.065,y-.016,z+.284,z+.403,paint.wine);
    }
    B(x-.48,.988,z+.028,x+.492,1.087,z+1.617,maple);
    for(const q of [z+.642,z+1.096,z+1.559])B(x-.439,.856,q,x+.491,.986,q+.033,cream);
    for(let j=0;j<6;j++){
      const p=x-.421+j*.087;
      B(p,.861,z+.676,p+.074,.999,z+1.044-.043*(j%3),j%3?wall.sand:paint.bottle);
    }
    pipe(x+.424,.649,z+.227,z+.657,.02,zinc,7);
    rod(v(x+.424,.649,z+.561),v(x+.424,.649,z+.766),.141,glow,8,.073);
  }
  if(no==='37'){
    // Quiet study window behind the existing left arch.
    frontLight(l,a,level,'a',no,trim);
    const x=(l+a)*.5;
    B(x-.404,.415,.748,x+.408,.796,.813,maple);
    for(const u of [x-.381,x+.332])B(u,.539,level*.218,u+.041,.781,.749,wall.brown);
    pipe(x+.232,.578,.812,.843,.094,zinc,8);
    pipe(x+.232,.578,.84,1.216,.018,lead,6);
    rod(v(x+.232,.578,1.251),v(x+.232,.578,1.076),.078,cream,9,.137);
    B(x-.313,.429,.813,x-.057,.629,.855,paint.wine);
    B(x-.29,.444,.855,x-.062,.665,.908,wall.sand);
  }
  if(['35','38','40','43'].includes(no)){
    for(const [u,t]of [[l,a],[b,r]])frontLight(u,t,level,no==='35'||no==='38'?'t':'a',no,trim);
  }
  if(dorm)atticPair(e,level,h,d,skin,trim);
  else{
    const cut=({38:.625,40:.551,35:.422,37:.663,39:.331,43:.428})[no];
    sash(l,l+w*cut,level,top,skin,'w',trim,limestone);
    sash(l+w*cut,r,level,top,skin,no==='43'?'t':'w',trim,limestone);
  }
  const [p,q]=porchSpan(e);
  B(p,-d,.087,q,.146,.161,limestone);
  B(p-.03,-d-.155,level-.222,q+.016,.066,level-.048,trim);
  B(p-.073,-d-.181,level-.079,q+.047,.1,level+.017,lead);
  if(no==='38'||no==='40'||no==='43'||no==='35'){
    const n=no==='38'?13:9;
    for(let j=0;j<n;j++){
      const y=-d+.04+j*(d-.04)/n;
      B(p+.021,y,level-.127,q-.023,y+(d-.04)/n-.006,level-.068,j%2?trim:cream);
    }
    for(const t of [p+.098,q-.086])B(t-.061,-d+.04,level-.189,t+.061,.013,level-.12,trim);
    if(no==='43'){
      for(const [u,t]of [[l,a-.067],[b+.064,r]])B(u,-.052,.134,t,.025,.384,wall.rust);
      pipe(l+.119,-.102,.216,level-.225,.042,lead);
      rod(v(l+.119,-.102,.247),v(l+.119,-.285,.173),.044,lead,7);
      for(const u of [a-.097,b+.112])B(u-.092,-.083,.145,u+.092,.013,.422,limestone);
      for(let j=0;j<4;j++){
        const y=-d+.073+j*(d-.106)/4;
        B(p+.158,y,.161,q-.159,y+.012,.166,ash);
      }
      B(p-.052,-d-.199,level-.112,q+.029,-d-.154,level-.066,zinc);
    }
  }
  for(const u of [p+.081,q-.081]){
    B(u-.098,-d+.016,.151,u+.098,-d+.24,.642,skin);
    B(u-.114,-d-.031,.59,u+.112,-d+.256,.706,trim);
    pipe(u,-d+.112,.646,level-.178,.063,trim,8);
    for(const t of [.79,level-.457,level-.332])B(u-.083,-d+.027,t,u+.081,-d+.176,t+.073,trim);
    rod(v(u,-d+.117,level-.692),v(u,-d+.604,level-.215),.046,trim,5);
  }
  if(dorm){
    gallery(p,q,level,d,no==='36'?paint.bronze:iron);
    B(p,-d+.122,level-.074,q,.136,level+.017,ash);
    for(const u of [p+.118,q-.114]){
      pipe(u,-d+.079,level+.017,level+1.181,.037,trim,6);
    }
  }else if(no==='43'||no==='35'){
    gable(l+w*.292,r,h,no==='43'?1.858:1.616,skin,trim,'loft',5.127);
  }else if(no==='37'||no==='39'){
    const s=no==='37';
    gable(s?l:r-w*.636,s?l+w*.624:r,h,1.636,skin,trim,s?'loft':'round',3.7);
  }else{
    ledge(l,r,.164,h-.092,.161,lead);
    for(let j=0;j<12;j++)B(l+(j+.16)*w/12,-.09,h-.242,l+(j+.73)*w/12,.054,h-.068,limestone);
  }
}
