// South end, at the public lane. The red house's deck and projecting
// window are distinct from the two sloping roofs to the south. The
// December 2024 parks view supersedes the earlier brown siding at 11.
import {B,M,v,X,Y,Z,span,place,quad,tri,div,rodZ,rod,beam,frame,panel,tube,
  lead,zinc,alloy,ivory,brass,snow,black,ash,granite,oak,pine,text,rect,plate,slab} from './craft.js';
import * as k from './square-kit.js';
import {stairRuns,sqBed} from './square-plan.js';
const red=new M(0xa63b30,.0214),deepRed=new M(0x903433,.37),sashBlue=new M(0xe5e3dc,.368),
 oldPine=new M(0xab8865,.0218),honey=new M(0xcb9661,.0218),board=new M(0x887f7c,.0218),
 vinyl=new M(0x847f82,.0218),light=new M(0xb09688,.0212),eave=new M(0x4d3930,.0218),
 oakDoor=new M(0xac7444,.0218),shutter=new M(0x542d25,.0218),rustBrick=new M(0x974332,.0215),
 leadPaint=new M(0x51413a,.466),printed=new M(0xa4b7bc,.0212),paperBlue=new M(0x286797,.0212);
const front=[3.716,7.413,15.28],roofZ=8.747,crest=5.283;
function shade(l,r,y,h,slate){
  const k0=slate?k.rake:k.raisin,t=y-.75;
  const point=(x,a)=>v(x,y-.797*a,h-.296*a);
  quad(point(l,1),point(r,1),point(r,0),point(l,0),k0);
  quad(point(l,0).sub(Z.scale(.041)),point(r,0).sub(Z.scale(.041)),point(r,1).sub(Z.scale(.041)),point(l,1).sub(Z.scale(.041)),eave);
  for(let j=0;j<8;j++)beam(point(l,j/7),point(r,j/7),.037,.132,j%2?k0:leadPaint,Z);
  for(const x of [l+.048,r-.048]){
    beam(point(x,0),point(x,1),.053,.096,k0,X);
    beam(v(x,y+.036,h-.845),v(x,t,h-.32),.043,.056,slate?shutter:honey,X);
  }
  B(l,y-.039,h-.069,r,y+.091,h+.021,k0);
}
function binFence(a,b,y,d,h,m,diamond=false){
  const z=sqBed;
  for(const x of [a+.038,b-.041]){
    B(x-.044,y,z-.018,x+.043,d,h,m);
    B(x-.051,y-.036,z-.022,x+.053,y+.071,h+.103,oldPine);
  }
  B(a,y-.028,h-.039,b,d,h,m);
  if(diamond){
    for(let j=0;j<2;j++)for(let k=0;k<13;k++){
      const s=k*.112-.472;
      const p=Math.max(0,-s),r=Math.min(b-a-.143,h-z-.153-s);
      if(r-p<.04)continue;
      const to=t=>v(j?b-.071-t:a+.071+t,y-.014*j,z+.056+s+t);
      beam(to(p),to(r),.018,.031,oldPine,Y);
    }
  }else{
    for(let l=a+.082;l<b-.13;l+=.13)B(l,y-.018,z+.011,Math.min(l+.121,b-.072),y+.026,h-.019,m);
    B(a,y-.063,z+.526,b,y+.003,z+.648,honey);
  }
}
function meter(x,t,z){
  B(x-.093,t-.074,z-.161,x+.093,t+.032,z+.164,alloy);
  rod(v(x,t-.068,z+.037),v(x,t-.121,z+.037),.067,lead,9);
  rod(v(x,t-.118,z+.037),v(x,t-.136,z+.037),.053,sashBlue,10);
  B(x-.057,t-.08,z-.132,x+.058,t-.068,z-.086,k.charcoal);
  rodZ(x,t-.041,sqBed-.017,z-.151,.014,lead,7);
  rodZ(x,t-.036,z+.133,6.582,.017,alloy,7);
}
function bins11(){
  k.wheelie(5.421,-.255,.843,.443,k.greenBin);
  k.wheelie(5.708,-.784,1.017,.463,k.navy);
  binFence(5.231,5.905,-1.048,.375,1.171,oldPine,true);
  beam(v(5.557,-1.091,1.186),v(5.557,.441,1.248),.766,.057,honey,X);
  k.wheelie(7.448,-.81,1.003,.511,k.greyBin);
}
function clad11(){
  const [l,r]=front,y=.581,h=6.564;
  const a=[4.462,5.327,1.769,3.52],b=[4.408,5.278,4.615,6.059],c=[6.202,7.026,4.633,6.054];
  const holes=[a,b,c,[6.132,7.139,.924,3.166]];
  k.masonry(l,r,y+.056,y+.289,.109,h,eave,holes);
  // Reveals are sawn out of each course of grey clapboarding.
  for(let j=0;j<35;j++){
    const z=div(j,35,.167,h),e=div(j+1,35,.167,h);
    k.masonry(l+.033,r-.024,y-.013,y+.063,z+.009,e,vinyl,holes);
    for(const [u,t]of [[l+.033,4.408],[5.378,6.091],[7.16,r-.028]])
      B(u,y-.019,z+.021,t,y-.004,z+.031,board);
  }
  for(const x of [l+.011,r-.052])B(x-.019,y-.036,.158,x+.042,y+.03,h,board);
  for(const [i,[x,u,z,e]]of [a,b,c].entries())
    k.sash(x,u,y+.009,z,e,shutter,30+i,.493,1,i===0?'grid':i===1?'sheer':'blind');
  k.panelDoor(6.132,7.139,y+.018,.924,3.166,oakDoor,honey,false,'oak');
  B(6.078,y-.082,.816,7.191,y+.031,.936,shutter);
  shade(5.976,7.354,y,3.619,false);
  B(5.811,y-.007,2.21,6.006,y+.037,2.487,k.raisin);
  B(5.841,y-.101,2.297,5.973,y,2.474,k.opal);
  B(5.818,y-.112,2.464,5.996,y,2.539,k.charcoal);
  text('11',5.915,y-.025,2.112,.192,.151,brass);
  B(5.796,y-.123,1.68,6.034,y+.011,1.867,k.charcoal);
  meter(4.012,y,1.823);
  B(3.812,y-.102,1.32,3.93,y+.016,1.632,lead);
  B(3.946,y-.119,.361,4.21,y+.046,.66,k.blue);
  k.steps(2,oldPine,honey);k.arm(2,oldPine,honey);bins11();
}
function redBay(){
  // 11A. The air conditioner is under the small right-hand sash.
  const left=.629,right=3.483;
  B(.036,.514,3.551,3.635,.767,4.108,red);
  const pts=[[.042,.574],[.682,-.128],[2.852,-.123],[3.659,.557]];
  for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],w=>{
    B(0,.008,3.561,w,.216,4.271,deepRed);
    B(0,-.018,4.213,w,.203,4.295,red);
    B(0,.013,6.562,w,.226,7.346,deepRed);
    const n=i===2?2:1;
    for(let j=0;j<n;j++){
      const u=div(j,n,0,w),v=div(j+1,n,0,w);
      if(i===2&&j===1){
        frame(u,v,.001,4.266,6.583,.079,.071,sashBlue);
        B(u,.007,5.266,v,.079,5.341,sashBlue);
        panel(u+.04,v-.03,.045,5.324,6.551,k.windows[0]);
        panel(u+.035,v-.049,.038,4.319,5.288,k.windows[2]);
        B(v-.799,-.288,3.902,v-.054,.164,4.377,ivory);
        B(v-.723,-.291,3.938,v-.101,-.255,4.337,k.mortar);
        for(let j=0;j<9;j++)B(v-.716,-.309,3.956+j*.043,v-.11,-.282,3.975+j*.043,sashBlue);
      }else{
        frame(u,v,.004,4.242,6.598,.062,.081,sashBlue);
        panel(u+.047,v-.041,.068,4.286,6.561,k.windows[1]);
      }
    }
    for(let j=0;j<Math.floor(w/.094);j++)B(j*.094,-.006,3.568,j*.094+.083,.017,4.221,red);
    B(0,-.066,7.316,w,.198,7.413,k.rust);
    B(0,-.071,7.408,w,.233,7.443,leadPaint);
  });
  B(.758,.817,3.915,2.734,1.041,6.892,k.lit);
  B(1.786,.151,4.303,1.832,1.045,6.62,ivory);
  for(let j=0;j<17;j++)panel(.742,1.778,.281,4.365+j*.125,4.47+j*.125,k.linen);
  const outline=[...pts,[3.661,.832],[.028,.83]];
  slab(outline,3.492,3.565,red);
  slab(outline,7.424,7.52,k.tar);
}
function house11a(){
  const l=-.021,r=3.736,y=.509;
  k.masonry(l,r,y,y+.238,.086,7.792,red,[[.212,1.416,.819,3.228],[1.531,3.18,1.082,3.064],[1.728,3.079,.227,.843],[.146,3.599,3.561,6.716]]);
  k.sash(1.531,3.18,y+.038,1.082,3.064,sashBlue,3,0,1,'curtain');
  k.sash(1.728,3.079,y+.033,.227,.843,k.bone,8,0,3,'grid');
  k.panelDoor(.212,1.416,y+.04,.819,3.228,deepRed,k.raisin,false,'solid');
  B(.34,y+.063,1.983,1.298,y+.114,3.055,k.raisin);
  B(.355,y+.058,2.003,1.278,y+.061,3.031,deepRed);
  B(.337,y+.063,1.039,1.298,y+.111,1.67,k.raisin);
  B(.358,y+.056,1.065,1.276,y+.062,1.649,deepRed);
  B(.667,y+.037,1.461,.987,y+.063,1.503,k.flash);
  k.steps(1,deepRed,board);
  k.arm(1,red,red);
  for(const x of [.038,3.482]){
    B(x-.047,y-.037,.122,x+.239,y+.173,7.982,k.weathered);
    for(let j=0;j<29;j++)B(x-.051,y-.06,.263+j*.262,x+.037,y-.023,.346+j*.262,j%2?k.orange:k.rust);
  }
  B(-.124,.27,7.721,3.723,.682,8.114,k.weathered);
  B(.039,.239,7.633,3.614,.313,7.854,red);
  B(-.147,.242,8.104,3.731,.727,8.183,k.rake);
  B(1.32,.415,2.163,1.61,.543,2.348,black);
  text('11A',1.462,.403,2.251,.225,.117,brass);
  k.wheelie(2.464,-.541,.894,.455,k.greenBin);
  k.wheelie(3.017,-.398,1.048,.557,k.navy);
  k.wheelie(1.932,-.686,.828,.427,k.greenBin);
  B(2.222,.162,.813,3.216,.48,1.063,oldPine);
  for(let j=0;j<17;j++){
    const x=2.289+j*.052;
    rod(v(x,.301,1.05),v(x+.028,.216,1.136+.067*(j%3)),.036,k.sage,6,.011);
  }
  redBay();
}
function deck11a(){
  slab(rect(-.014,.531,3.718,13.661),7.534,7.654,k.chert,k.tar);
  // Separate raised decking at the back, below the lip of the brick.
  for(let i=0;i<18;i++){
    const a=.193+i*.183;
    B(a,9.594,7.636,a+.176,13.23,7.748,board);
  }
  B(.119,9.513,7.732,3.564,9.707,7.822,lead);
  B(.213,10.071,7.737,.991,10.973,8.035,k.greyBin);
  B(.221,10.063,8.031,.993,10.981,8.093,ivory);
  B(1.01,12.344,7.755,1.781,13.109,7.804,k.rake);
  B(1.026,12.356,7.789,1.756,13.097,8.191,k.gravel);
  B(1.002,12.333,8.182,1.792,13.126,8.257,k.pale);
  for(let i=0;i<12;i++)B(1.079,12.388+i*.057,8.249,1.736,12.402+i*.057,8.272,k.flash);
  for(const [a,b]of [[[3.558,.53],[.153,.529]],[[.153,.529],[.143,13.482]],[[.143,13.482],[3.558,13.482]],[[3.558,13.482],[3.558,.53]]]){
    span(a,b,w=>{
      B(0,-.078,7.621,w,.086,7.911,k.zincTop);
      const n=Math.ceil(w/1.559);
      for(let j=0;j<=n;j++){
        const x=w*j/n;
        B(x-.023,-.027,7.863,x+.023,.039,8.719,k.zincTop);
      }
      B(0,-.011,8.661,w,.034,8.728,k.zincTop);
      for(let j=1;j<n*11;j++){
        const x=w*j/(n*11);
        if(j%11)B(x-.007,-.003,7.892,x+.007,.016,8.687,alloy);
      }
    });
  }
  for(let j=0;j<2;j++){
    const x=.315+j*1.621;
    B(x,1.491,7.633,x+1.247,6.369,7.936,k.flash);
    B(x+.053,1.523,7.934,x+1.188,6.337,7.978,k.charcoal);
    for(let i=0;i<6;i++)B(x+.078,1.571+.791*i,7.971,x+1.169,2.308+i*.791,8.001,k.windows[2]);
  }
  B(.112,6.573,7.637,3.061,8.859,7.707,k.tar);
  B(.387,6.678,7.703,1.123,8.494,7.865,k.flash);
  B(.412,6.696,7.861,1.098,8.47,7.891,k.windows[0]);
  for(let j=0;j<4;j++){
    const u=2.329+.293*Math.cos(j*1.571),t=11.612+.289*Math.sin(j*1.571);
    rodZ(u,t,7.74,8.32,.014,alloy,6);
  }
  B(1.981,11.269,8.29,2.671,11.951,8.348,ivory);
}
function house9(){
  const l=7.413,r=15.289,y=.589;
  const lights=[[9.531,10.603,1.36,3.474],[12.381,13.472,1.329,3.464],
    [8.252,9.291,4.596,6.151],[9.77,10.866,4.582,6.18],[12.47,13.493,4.54,6.21],[13.996,14.914,4.526,6.169]];
  k.masonry(l,r,y,y+.273,.112,6.641,rustBrick,[...lights,[7.889,9.022,.919,3.204],[13.91,15.013,.806,3.189]]);
  for(const [j,[a,b,z,h]]of lights.entries()){
    k.sash(a,b,y+.041,z,h,k.rake,16+j,.446,1,['sheer','blind','curtain','glass','glass','sheer'][j]);
    B(a-.073,y-.052,z-.101,b+.053,y+.164,z-.019,k.trim);
    for(let i=0;i<12;i++){
      const x=div(i,12,a-.061,b+.045);
      B(x,y-.021,h-.014,x+.078,y+.116,h+.217,i%3?k.rust:k.weathered);
    }
  }
  k.panelDoor(7.889,9.022,y+.023,.919,3.204,k.umber,k.raisin,false,'screen');
  shade(7.603,9.391,y,3.665,true);
  k.steps(3,oldPine,stem9);
  k.arm(3,oldPine,stem9);
  k.lamp(9.235,y,2.567,eave);
  B(9.147,y-.161,2.06,9.41,y+.022,2.343,k.charcoal);
  text('9',9.286,y-.045,2.438,.123,.191,ivory);
  meter(11.452,y,1.801);
  binFence(9.22,11.346,-.659,.459,1.738,oldPine);
  // The far side has its own fenced stair, visible obliquely only.
  k.panelDoor(13.91,15.013,y+.014,.806,3.189,deepRed,k.rake,true,'solid');
  for(let i=0;i<4;i++)B(13.802,-1.069+i*.241,.129,15.067,i===3?.611:-.827+i*.241,.139+.167*(i+1),oldPine);
  binFence(12.257,15.164,-1.258,.451,1.323,board);
  k.drain(15.062,.52,.139,6.642,leadPaint);
  B(11.249,.516,.119,11.411,.822,6.651,k.clay);
  for(const u of [9.494,10.017,10.598]){
    rodZ(u,-.417,1.755,1.931,.153,k.stem,9,.196);
    for(let j=0;j<12;j++){
      const t=v(u+.164*Math.sin(j*.65),-.398+.118*Math.cos(j*.65),1.966+.087*(j%3));
      rod(v(u,-.413,1.891),t,.026,j%3?k.sage:k.moss,5,.008);
      rod(t.sub(Z.scale(.018)),t.add(Z.scale(.022)),.022,j%3?k.tan:red,6,.036);
    }
  }
}
const stem9=new M(0x896144,.0218);

function pitch9(){
  const l=3.698,r=15.344,eave=6.578;
  for(const [a,b,z,h,n]of [[.277,crest,eave,roofZ,34],[crest,9.821,roofZ,6.723,31]]){
    const point=(x,u)=>v(x,div(u,1,a,b),div(u,1,z,h));
    quad(point(l,0),point(r,0),point(r,1),point(l,1),k.raisin);
    quad(point(l,1).sub(Z.scale(.112)),point(r,1).sub(Z.scale(.112)),point(r,0).sub(Z.scale(.112)),point(l,0).sub(Z.scale(.112)),k.tar);
    for(let j=0;j<n;j++){
      const d=(j+.018)/n,f=(j+.983)/n;
      const e=point(l,d).add(Z.scale(z<h?.023:.01)),q=point(l,f).add(Z.scale(z<h?.01:.023));
      const delta=X.scale(r-l);
      quad(e,e.add(delta),q.add(delta),q,k.shingle[(j*3+5)%8]);
    }
    for(const x of [l,r])beam(point(x,0),point(x,1),.083,.146,k.rake,X);
  }
  B(l,.319,6.479,r,.632,6.623,k.rake);
  B(l,.265,6.519,r,.348,6.661,k.flash);
  beam(v(l,crest,roofZ),v(r,crest,roofZ),.205,.071,k.shingle[1],Y);
  for(let j=0;j<6;j++){
    const x=5.262+j*1.698,t=5.791;
    B(x-.113,t-.098,8.493,x+.118,t+.123,8.664,k.flash);
    B(x-.141,t-.134,8.652,x+.145,t+.152,8.708,k.zincTop);
  }
  slab(rect(7.321,9.549,15.26,13.645),6.555,6.739,k.rust,k.tar);
  for(let i=0;i<9;i++)B(7.347+.872*i,9.658,6.73,8.211+.872*i,13.594,6.751,k.zincTop);
  B(7.33,13.512,6.601,15.309,13.663,6.797,leadPaint);
  B(14.596,11.917,6.659,15.257,12.648,7.667,k.weathered);
  B(14.528,11.867,7.621,15.315,12.701,7.731,k.pale);
  for(const t of [12.096,12.452]){
    rodZ(14.923,t,7.721,8.008,.126,leadPaint,10);
    rodZ(14.923,t,7.971,8.048,.168,k.zincTop,10,.128);
  }
}
function side9(){
  span([15.284,.574],[15.284,13.634],w=>{
    // list-13, southeast oblique. Two narrow pairs and a white gable
    // over the lane. White paint ends at the change in roof structure.
    const cuts=[[6.216,7.151,1.443,3.139],[9.518,10.486,1.517,3.265],
      [6.213,7.169,4.452,6.131],[9.491,10.484,4.527,6.235]];
    k.masonry(0,w,.0,.291,.066,6.606,k.clay,cuts);
    for(const [j,[x,b,z,h]]of cuts.entries()){
      k.sash(x,b,.037,z,h,leadPaint,54+j,.39,1,['blind','glass','grid','blind'][j]);
      B(x-.038,-.02,h,b+.038,.11,h+.092,k.rust);
    }
    B(0,-.022,6.301,9.063,.173,6.752,ivory);
    tri(v(-.309,-.029,6.543),v(9.242,-.029,6.726),v(4.707,-.029,8.753),ivory);
    quad(v(8.091,-.027,6.436),v(9.295,-.027,6.513),v(9.248,-.027,6.725),v(8.091,-.027,6.693),ivory);
    B(9.042,-.039,6.464,w+.047,.136,6.754,rustBrick);
    k.drain(9.012,-.063,.133,6.66,k.rake);
    B(7.292,-.032,.098,7.447,.217,6.398,red);
    // Irregular remnants of posters along the lower course. No text
    // is readable on this wall in the available southeast reference.
    for(const [a,b,z,h,i] of [[.338,2.297,.493,1.408,0],[2.063,3.47,.348,1.291,0],
      [4.375,6.097,.267,1.226,1],[6.182,7.426,.259,1.353,2],[7.469,9.33,.366,1.223,1],
      [9.36,10.29,.311,1.319,0],[11.016,12.873,.274,1.471,1]]){
      const y=-.046-a*.001;
      panel(a,b,y,z,h,[printed,ivory,paperBlue][i]);
      for(let j=0;j<7;j++){
        const l=div(j,7,a+.054,b-.05),r=div(j+1,7,a+.054,b-.05);
        tri(v(l,y-.006,z+.053),v(r,y-.006,z+.111),v(r-.017,y-.008,h-.075-.083*((i+j)%4)),[paperBlue,red,k.flash,printed][(i+j)%4]);
      }
    }
  });
}
function return9(){
  for(const [a,b,d,h,bays,m]of [[-.001,3.741,13.666,7.631,[[.359,1.386,1.107,3.068],[1.789,3.175,1.209,3.238],
    [.576,2.786,4.698,6.407]],red],[3.736,7.39,9.844,6.771,[[.471,1.708,1.591,3.376],[2.063,3.189,.597,2.904],[.492,1.609,4.357,5.979],
    [2.189,3.183,4.357,6.083]],board],[7.369,15.279,13.619,6.68,[[.539,1.434,1.549,3.178],[3.213,4.21,.161,2.346],
    [5.286,6.452,.938,2.631],[1.463,2.584,4.271,5.914],[4.061,5.239,4.353,5.938],[6.15,7.353,4.332,6.112]],rustBrick]]){
    span([b,d],[a,d],w=>{
      k.masonry(0,w,0,.278,.083,h,m,bays);
      for(const [i,[a,b,z,u]] of bays.entries()){
        if(z<.854)k.panelDoor(a,b,.098,z,u,leadPaint,alloy,true,'light');
        else k.sash(a,b,.036,z,u,m===red?sashBlue:k.rake,i+7,.51,i===2&&m===red?2:1,i%2?'curtain':'blind',.743);
      }
      B(-.024,-.056,h-.119,w+.021,.044,h+.03,leadPaint);
      if(w>7){
        k.drain(.196,-.063,.128,h,k.rake);
        for(let i=0;i<5;i++)B(1.626+i*.311,-.062,1.122,1.747+i*.311,.038,1.35,printed);
        B(3.124,-.268,2.626,4.239,.087,2.738,k.zincTop);
      }
    });
  }
  B(3.473,9.699,.097,3.739,13.635,7.552,red);
  B(7.365,9.688,.107,7.62,13.577,6.616,rustBrick);
  B(3.555,.542,.241,3.748,9.767,6.551,k.clay);
  B(7.296,.654,.182,7.459,9.614,6.456,k.rust);
  B(-.013,9.479,.095,.231,13.552,7.598,red);
  B(-.011,.736,3.242,3.673,13.504,3.378,k.shadow);
  B(3.705,.837,3.711,15.174,9.684,3.866,k.shadow);
  B(7.381,9.448,3.711,15.022,13.521,3.864,k.shadow);
  B(3.739,.674,6.315,15.014,9.718,6.407,k.shadow);
  B(.129,6.227,.131,15.164,6.401,6.37,k.shadow);
  B(.265,.745,7.171,3.697,13.584,7.449,k.shadow);
  span([3.739,9.826],[3.739,13.615],()=>k.drain(.29,-.073,.141,6.736,leadPaint));
  // Cover the exposed side of the U-shaped rear court.
  B(3.692,9.812,6.501,3.96,10.236,6.749,k.zincTop);
}
export function squareSouth(){
  k.section('9 · red brick, white gable and service lane',()=>{house9();side9();});
  k.section('11 · plank siding, twin canopy and yard',()=>{clad11();pitch9();return9();});
  k.section('11A · projecting red bay and screened roof terrace',()=>{house11a();deck11a();});
}

