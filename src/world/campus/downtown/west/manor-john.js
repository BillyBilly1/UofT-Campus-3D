// 252 Queen W • east elevation on John. Winter BIA photographs frame
// Japan Taco from the first bay of the cycle docks and 555 from the
// next balcony. A Pizza's papered return is visible at the left of the
// first. The narrow gold-lined partition occurs in both pictures.
import {M,B,v,X,Y,Z,tau,span,place,div,rod,rodZ,beam,text,panel,frame,
  fittedDoor,quad,tri,emitter,lead,iron,alloy,zinc,oak,ivory,snow} from './craft.js';
import {shopLight,sideGlazing,cavity,linen,paleLight,glassLight,puttyMetal,whiteMetal}
  from './queen-joinery.js';
import {contour} from './queen-type.js';
const carbon=new M(0x1b1b22,.0219),dark=new M(0x232328,.36),metal=new M(0x303137,.479),
  ashlar=new M(0x463f42,.0214),yellow=new M(0xe8aa1f,.268),yellowWall=new M(0xd88b18,.37926),
  whiteWall=new M(0xd2cabb,.37921),washed=new M(0x9b7952,.37921),
  pavement=new M(0x97867a,.0214),glass=new M(0x486570,-8.365),
  glow=new M(0xf0be82,1.524),neon=new M(0x86dfbc,1.679),pink=new M(0xed3579,1.711),
  mint=new M(0x7da28a,.234),red=new M(0xb8382b,.228),copper=new M(0xe25f18,.37),
  bun=new M(0xec7826,.277),beige=new M(0xdfd4bc,.317),seats=new M(0x5aaced,.348),
  blue=new M(0x456f9a,.373),pearl=new M(0xb7c5d0,.43),cream=new M(0xe8d9af,.258),
  paprika=new M(0x8a392a,.228),teal=new M(0x527861,.232),
  line=new M(0xb8a27b,.43),steel=new M(0x585352,.459),top=3.238;
function oval(x,h,y,r,d,m,n=13,angle=0){
  const p=i=>{
    const u=Math.cos(tau*i/n)*r,t=Math.sin(tau*i/n)*d;
    return v(x+u*Math.cos(angle)-t*Math.sin(angle),y,h+t*Math.cos(angle)+u*Math.sin(angle));
  };
  for(let i=0;i<n;i++)tri(v(x,y,h),p(i),p(i+1),m);
}
function badge(x,h,thai=false){
  const m=thai?whiteMetal:bun;
  for(let z of [h-.15,h+.15])rod(v(x,.053,z),v(x,-.302,z),.021,dark,7);
  rod(v(x-.059,-.346,h),v(x+.059,-.346,h),.284,dark,23);
  for(let sign of [-1,1])place(v(x+.061*sign,-.346,h),Y.scale(sign),()=>{
    oval(0,0,-.004,.261,.261,m,24);
    oval(0,0,-.008,.242,.242,thai?snow:copper,24);
    text(thai?'555':'JAPAN',0,-.017,.045,thai?.302:.372,thai?.109:.093,carbon);
    text(thai?'BOAT NOODLES':'TACO',0,-.018,-.075,.304,thai?.041:.073,carbon);
    if(!thai)for(let i=0;i<3;i++)oval(i*.063-.064,-.144,-.017,.029,.031,[red,cream,teal][i],8);
  });
}
function leaf(a,b,left=false){
  frame(a,b,.031,.203,2.458,.068,.114,metal);
  B(a+.064,.031,.216,a+.101,.126,2.36,dark);
  panel(a+.062,b-.058,.079,.244,2.408,glass);
  B(a+.053,.011,.222,b-.049,.139,.282,carbon);
  B(a+.059,.008,2.341,b-.056,.149,2.387,steel);
  const x=left?a+.14:b-.149;
  for(let z of [.461,2.22])rodZ(left?b-.016:a+.016,-.012,z,z+.122,.013,alloy,6);
  for(let s of [-1,1]){
    const y=s<0?-.088:.221;
    rodZ(x,y,.943,1.191,.016,dark,8);
    for(let z of [.957,1.18])rod(v(x,y,z),v(x,.067,z),.018,steel,7);
  }
}
function cabinet(a,b,t,h,j=0){
  const m=j?ashlar:copper;
  B(a,t,.219,b,t+.826,h,m);
  B(a-.027,t-.057,h-.083,b+.023,t+.836,h,puttyMetal);
  B(a+.014,t-.024,.249,b-.013,t+.046,.329,steel);
  if(!j){
    for(let i=0;i<61;i++){
      const x=div(i,61,a+.017,b-.006);
      B(x,t-.019,.355,x+.026,t+.013,h-.09,i%3?bun:copper);
    }
    B(a+.016,t-.039,h-.122,b-.013,t-.017,h-.101,glow);
  }
}
function amico(){
  B(0,.007,.118,.181,.79,3.341,carbon);
  B(1.329,.012,.142,1.804,.933,3.436,metal);
  leaf(.184,1.323,true);
  sideGlazing(.167,1.368,.009,2.412,top,dark,1,0,glass);
  B(.179,.204,.224,1.331,.236,2.418,washed);
  B(.184,.213,2.398,1.324,.249,top,whiteWall);
  B(.197,.157,.259,1.267,.212,2.337,new M(0xbb915e,.0218));
  text('AMICO',.724,.143,1.566,.589,.088,ivory);
  text('PIZZA',.868,.143,1.492,.257,.039,ivory);
  B(.249,.139,.848,1.237,.162,.863,snow);
  B(.256,.134,1.361,1.28,.152,1.385,snow);
  B(.263,.136,1.933,1.106,.159,1.947,snow);
}
function taco(){
  const a=1.753,b=5.96,l=2.817,r=4.965;
  B(a-.032,-.045,.149,a+.109,.522,top,metal);
  B(b-.067,-.041,.144,b+.187,.412,top,dark);
  sideGlazing(a+.075,b,.014,2.431,top,dark,4,0,glass);
  leaf(a+.084,l);
  sideGlazing(l,r,.023,.211,2.443,dark,2,0,glass);
  leaf(r,b-.048,true);
  cavity(a,b,.128,3.378,3.939,yellowWall,whiteWall,pavement);
  B(a+.116,3.132,.217,a+1.713,3.167,3.238,yellow);
  B(3.328,3.328,.221,5.939,3.428,3.242,cream);
  for(let j=0;j<8;j++)B(3.343,3.294,.481+j*.294,5.913,3.356,.498+j*.294,beige);
  B(4.62,2.676,.331,5.732,2.748,2.203,whiteWall);
  cabinet(2.527,4.974,1.528,1.129);
  for(let j=0;j<9;j++){
    const x=3.096+.131*j;
    rodZ(x,1.691,1.131,1.28,.046,[red,copper,cream,greenTea][j%4],7);
    rodZ(x,1.691,1.272,1.332,.028,dark,7);
  }
  for(let x of [2.88,4.916]){
    shopLight(x,.791,2.788,.98,.063);
    shopLight(x,2.779,2.792,.751,.095);
  }
  B(3.411,1.622,1.126,3.757,1.872,1.439,metal);
  B(3.427,1.579,1.222,3.746,1.636,1.428,steel);
  B(2.409,1.524,1.107,2.488,2.095,2.107,alloy);
  B(4.838,1.509,1.104,4.892,2.039,2.099,alloy);
  B(2.461,1.541,1.719,4.845,1.56,2.098,glass);
  B(2.453,1.486,1.731,4.911,1.544,1.761,metal);
  B(2.482,1.461,1.084,4.937,1.49,1.103,glow);
  for(let j=0;j<23;j++){
    const x=2.593+.1*j;
    B(x,1.496,.386,x+.027,1.512,1.026,j%2?glow:paprika);
  }
  // Red-edged white panel. The room function behind it is not visible.
  B(4.539,2.295,.272,5.793,2.684,2.449,red);
  B(4.601,2.284,.331,5.733,2.319,2.131,linen);
  B(5.562,2.249,.318,5.597,2.298,2.157,red);
  for(let j=0;j<6;j++){
    const z=.46+j*.274;
    B(4.603,2.263,z,5.726,2.295,z+.029,metal);
    B(4.661,2.259,z+.026,4.957,2.288,z+.066,cream);
  }
  B(4.626,2.277,2.207,5.661,2.298,2.39,whiteMetal);
  for(let i=0;i<31;i++){
    const x=4.621+.034*i;
    B(x,2.285,.284,x+.017,2.302,.32,dark);
  }
  for(let j=0;j<3;j++){
    const z=.529+j*.176;
    B(2.985,.133,z,3.126,.145,z+.147,[mint,whiteMetal,teal][j]);
    B(2.999,.125,z+.081,3.113,.141,z+.097,whiteMetal);
  }
  text('PASS',3.05,.118,.587,.118,.038,whiteMetal);
  B(3.039,.126,1.165,3.184,.142,1.179,carbon);
  rod(v(2.997,.156,2.268),v(2.997,.16,2.733),.006,dark,6);
  rod(v(3.411,.154,2.268),v(3.411,.158,2.733),.006,dark,6);
  panel(2.98,3.283,.143,1.014,1.223,paper);
  panel(2.964,3.112,.137,.281,.63,mint);
  oval(3.231,2.16,.187,.293,.116,pink,18);
  oval(3.231,2.16,.17,.274,.094,carbon,18);
  text('OPEN',3.231,.152,2.16,.405,.103,neon);
  emitter(v(3.964,1.141,2.209),2.783,.711,0xffda93);
  badge(1.612,2.673);
}
const paper=new M(0xece3da,.212),greenTea=new M(0x526143,.233);
function partition(){
  // The opening was boarded in both BIA views. Retain the graphic
  // panels, no unverified name over the letterbox.
  const a=6.12,b=9.514;
  B(a,.03,.218,b,.221,3.244,carbon);
  for(let i=0;i<4;i++){
    const x=div(i,4,a,b),r=div(i+1,4,a,b);
    B(x,-.005,.236,x+.042,.085,3.259,dark);
    B(x+.047,.008,.253,r-.006,.038,2.426,dark);
    for(let j=0;j<8;j++){
      const t=Math.cos(tau*j/8),u=Math.sin(tau*j/8);
      beam(v(x+.393,.001,1.493),v(x+.391+.392*t,.001,1.487+.874*u),.004,.012,line,Y);
    }
    B(x+.027,-.014,2.403,r,.138,2.461,metal);
  }
  B(6.249,-.043,1.069,7.196,.051,1.257,beige);
  text('OPEN NOW',6.722,-.054,1.158,.696,.11,carbon);
}
function mural(){
  // Colours and large bowl silhouette of the far-wall sign. Decorative
  // floral detail is redrawn. No photographic wall graphic is embedded.
  const x=11.816,z=1.826,y=2.726;
  B(9.802,y+.012,.224,13.766,y+.139,3.267,yellow);
  oval(x,z,y,1.509,1.453,dark,33);
  oval(x,z,y-.017,1.463,1.419,cream,33);
  for(let [a,b,m]of [[-.71,.49,paprika],[-.724,-.317,red],[.591,.222,red],[.567,-.423,mint]]){
    for(let i=0;i<5;i++)oval(x+a+.1*Math.sin(i*1.256),z+b+.11*Math.cos(i*1.256),
      y-.023-i*.002,.061,.133,m,8,-1.257*i);
    oval(x+a,z+b,y-.038,.066,.067,bun);
  }
  // Original coloured silhouette, kept separate from the wall finish.
  oval(x-.158,z-.083,y-.045,.476,.302,carbon,17,.174);
  oval(x-.119,z-.065,y-.049,.322,.211,paprika,17,.146);
  oval(x-.079,z-.097,y-.052,.274,.178,copper,17,.158);
  for(let i=0;i<5;i++)oval(x+.126+i*.099,z+.361+i*.057,y-.059-i*.003,.103,.483-i*.021,
    i%2?dark:teal,13,-.312-i*.283);
  oval(x-.424,z+.139,y-.074,.141,.33,carbon,14,.263);
  oval(x-.526,z+.452,y-.079,.123,.081,red,11);
  oval(x-.545,z+.332,y-.081,.042,.037,ivory,9);
  for(let h of [-.327,-.053]){
    const x0=x+h;
    const point=(u,t)=>v(x0+u,y-.084,z+t);
    beam(point(0,-.267),point(-.089,-.544),.028,.022,carbon,Y);
    beam(point(-.176,-.55),point(-.014,-.545),.019,.017,carbon,Y);
  }
  for(let i=0;i<11;i++)oval(x-.511+.106*i,z-.684,y-.026,.016,.071,teal,6);
}
function noodles(){
  const a=9.708,b=13.814;
  B(a-.242,-.036,.112,a+.068,.276,3.368,metal);
  B(b-.026,.004,.137,b+.157,.283,3.376,dark);
  sideGlazing(a+.024,b-.036,.023,2.451,top,dark,4,0,glass);
  leaf(a+.061,10.702);
  sideGlazing(10.701,b-.033,.019,.206,2.466,dark,3,0,glass);
  cavity(a,b,.129,3.367,3.895,washed,yellowWall,pavement);
  B(a+.053,2.842,.445,b-.057,3.081,3.266,yellow);
  B(10.292,1.055,.181,13.697,1.419,.352,teal);
  B(10.264,1.052,.318,13.722,1.498,.434,yellow);
  mural();
  for(let j of [9.797,13.643]) {
    B(j-.021,.269,.3,j+.033,2.855,3.219,yellow);
    for(let i=0;i<12;i++)
      B(j-.027,.361+i*.205,1.761,j+.042,.472+i*.205,1.898,i%3===1?red:cream);
  }
  for(let j=0;j<5;j++){
    const x=10.582+.612*j;
    for(let k of [-1,1])rodZ(x+.145*k,.861,.201,.623,.018,dark,7);
    B(x-.196,.725,.57,x+.181,1.036,.632,beige);
    B(x-.19,1.029,.587,x+.179,1.091,.939,paper);
  }
  B(10.132,1.381,.994,13.615,1.871,1.074,linen);
  for(let x of [10.873,12.771])shopLight(x,1.816,2.923,1.323,.078);
  B(10.778,.198,1.222,11.302,.218,1.837,copper);
  text('NOODLES',11.042,.176,1.741,.393,.061,paper);
  for(let j=0;j<2;j++)for(let k=0;k<3;k++)
    oval(10.921+.229*j,1.311+.144*k,.162,.087,.055,k%2?cream:teal,8);
  text('OPEN',11.243,.155,2.048,.493,.159,glassLight);
  emitter(v(11.482,1.398,2.082),2.658,.515,0xffebb1);
  badge(9.434,2.609,true);
}
function northBays(w){
  // Store use appears in city licensing and OSM. This is a lower-
  // confidence return north of the two addresses attested by photos.
  B(13.966,.072,.182,16.083,.244,.449,ashlar);
  B(13.884,.129,2.933,16.181,.231,3.334,carbon);
  cavity(13.914,15.978,.104,3.311,2.553,washed,whiteWall,pavement);
  sideGlazing(13.93,15.914,.017,.427,3.262,metal,3,2.481,glass);
  cabinet(14.088,15.887,1.318,1.097,1);
  for(let k=0;k<6;k++){
    const x=14.146+.269*k;
    rodZ(x,1.476,1.094,1.437,.091,k%2?beige:snow,9,.097);
    rodZ(x,1.476,1.419,1.466,.11,pearl,9);
  }
  B(15.859,.009,.194,16.23,.271,3.311,dark);
  B(20.262,.003,.194,20.57,.221,3.324,carbon);
  cavity(16.073,20.5,.133,3.28,2.695,carbon,ashlar,pavement);
  sideGlazing(16.19,20.381,.024,2.476,top,metal,4,0,glass);
  sideGlazing(16.185,17.725,.029,.208,2.48,metal,2,0,glass);
  leaf(17.704,18.724);
  sideGlazing(18.729,20.343,.017,.217,2.447,metal,2,0,glass);
  for(let x of [16.278,18.797]){
    B(x,.226,.221,x+1.459,.317,1.725,ashlar);
    B(x,.209,1.716,x+1.458,.259,1.787,pearl);
    B(x,.432,.215,x+1.424,1.839,1.326,dark);
    shopLight(x+.695,1.114,2.657,1.038,.097);
  }
  B(16.782,.118,2.671,19.677,.257,3.121,carbon);
  text('STAR VAPE',18.212,.103,2.875,2.061,.213,whiteMetal);
  B(20.421,.023,.129,w-.014,.379,3.433,ashlar);
  for(let j=0;j<7;j++){
    const x=20.577+.392*j;
    B(x,.006,.296,x+.023,.043,3.309,carbon);
  }
  B(22.439,-.081,1.425,22.91,.041,2.007,steel);
  B(22.447,-.11,1.843,22.899,-.074,1.919,metal);
}
export function east252(w){
  B(0,-.009,3.195,w-.027,.488,3.713,carbon);
  B(0,-.039,3.211,w,.173,3.296,metal);
  B(.001,-.062,3.608,w,.438,3.734,dark);
  B(.087,.013,.121,w,.136,.237,metal);
  // Recessed fixtures and contiguous perimeter soffit. The visible
  // edge height follows the lower concrete return of the canopy.
  B(-.814,-2.27,3.687,w+.241,.093,3.867,ashlar);
  B(-.868,-2.229,3.661,w+.266,-2.086,3.698,metal);
  for(let x of [2.919,6.573,11.657,16.114,19.341,22.871]){
    shopLight(x,-1.233,3.694,1.019,.116);
  }
  amico();taco();partition();noodles();northBays(w);
}

// Two square-ended metal benches against 555's lower panes. Each unit
// has its own folded top with a recessed kick underneath.
export function sidewalk252(benches){
  for(let [a,y,b,t]of benches){
    const z=.216,h=.656;
    B(a,y,h-.051,b,t,h,seats);
    B(a+.073,y+.034,h-.074,b-.071,t-.037,h-.042,blue);
    for(let u of [y,t-.068]){
      B(a,u,z,b,u+.068,h-.044,seats);
      B(a+.012,u+.005,z,b-.019,u+.063,z+.031,blue);
      B(a+.025,u+.016,z+.022,b-.022,u+.044,h-.049,blue);
    }
    for(let k=0;k<3;k++)B(a+.056+.098*k,y+.051,h,b-.029-(2-k)*.098,t-.058,h+.006,pearl);
  }
}
