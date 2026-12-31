// Camera-facing return of the old factory. The street view shows the
// glazed triple lights and tall covered entrance. Workstations and the
// inner doors are inferred. No unit number on the Cameron service side.
import {B,rod,v,pole,panel,quad,roofPanel,iron,tin,zinc,cast,cream,oak,daylight,slate,bronze} from './kit.js';
import {paint,chamber,springDoor} from './joinery.js';
const wine=paint(0x6e3433),blue=paint(0x294a59),linen=paint(0xd8c49f),
  spruce=paint(0x3f6153),black=paint(0x201e22,.22);
export function cameronHall(l,r,t,skin){
  const a=l+.316,b=r-.317,x=(l+r)*.5,h=t-.372;
  panel(l,a,0,0,t,skin);
  panel(b,r,0,0,t,skin);
  panel(a,b,0,h,t,skin);
  chamber(a,b,.145,h,0,3.682,cast,slate,skin,cream);
  B(a-.071,-.148,h,b+.071,.119,h+.141,cast);
  B(a,-.167,.133,b,.882,.157,cast);
  roofPanel(a+.138,b-.138,.369,.393,.159,slate);
  const p=x-.277,q=x+.823;
  panel(a,p,1.472,.145,h,blue);
  panel(q,b,1.472,.145,h,blue);
  panel(p,q,1.472,2.77,h,blue);
  springDoor(p,q,1.472,.151,2.77,black,'');
  B(x-.447,2.362,.168,x+.996,2.516,2.438,oak);
  panel(x-.398,x+.901,2.357,.238,2.317,slate);
  B(x+.64,2.259,.985,x+.731,2.379,1.049,tin);
  // Side door perpendicular to the glazed entry.
  B(a,.203,.157,a+.091,1.314,2.467,black);
  B(a+.089,.274,.206,a+.107,1.237,2.398,blue);
  B(a+.105,1.047,.979,a+.164,1.207,1.071,zinc);
  B(b-.094,.763,1.18,b,1.004,1.584,iron);
  for(let i=0;i<4;i++)B(b-.108,.804,1.199+i*.091,b-.093,.957,1.255+i*.091,tin);
  B(x-.336,.661,h-.064,x+.332,.934,h,daylight);
  for(const u of [a+.045,b-.045])B(u-.043,.011,.148,u+.043,.079,h,iron);
}
export function cameronWorks(i,x,b,t){
  const box=(u,y,z,w,d,h,m)=>B(x+u-w/2,y,b+z,x+u+w/2,y+d,b+z+h,m);
  function task(u,y,z,h){
    const p=x+u;
    pole(p,y,b+z,b+z+.043,.114,iron,8);
    rod(v(p,y,b+z+.04),v(p+.078,y,b+z+h),.016,iron,6);
    rod(v(p+.078,y,b+z+h),v(p-.133,y-.145,b+z+h+.08),.017,tin,6);
    rod(v(p-.133,y-.145,b+z+h+.08),v(p-.232,y-.204,b+z+h-.06),.051,zinc,7,.136);
    rod(v(p-.232,y-.204,b+z+h-.06),v(p-.238,y-.208,b+z+h-.071),.109,daylight,7);
  }
  if(i===0||i===6){
    const u=i===0?-.272:.358;
    box(u,.81,0,1.828,.61,.24,slate);
    box(u,.762,.24,1.91,.693,.049,oak);
    box(u,.964,.289,.38,.249,.04,iron);
    box(u,1.079,.327,.07,.072,.229,zinc);
    box(u,.992,.49,.75,.106,.449,black);
    box(u,.982,.508,.698,.013,.401,i===0?blue:tin);
    task(u+(i===0?.695:-.64),1.159,.289,.625);
    if(i===0){
      for(let k=0;k<4;k++)box(u-.714,1.005,.289+k*.041,.308,.312,.04,k===2?wine:linen);
    }else{
      for(const [u,h,m] of [[.815,.519,blue],[.952,.446,wine],[1.091,.51,cream]])box(u,1.116,.289,.129,.29,h,m);
      box(-.284,2.724,.416,1.55,.122,1.424,spruce);
      box(-.284,2.70,.476,1.439,.032,1.301,linen);
    }
  }else if(i===1){
    box(.268,1.617,0,1.91,.615,.662,wine);
    box(.268,1.569,.662,2,.724,.05,oak);
    for(const u of [-.169,.762])for(const z of [.054,.235,.415]){
      box(u,1.586,z,.874,.044,.164,oak);
      box(u,1.542,z+.065,.174,.046,.038,bronze);
    }
    task(.84,1.836,.712,.628);
    for(let j=0;j<4;j++){
      const u=x-.438+j*.185;
      pole(u,1.865,b+.712,b+1.14+j*.051,.083,[cream,tin,linen,blue][j],9);
    }
  }else if(i===2){
    // Paper cutting surface and tension arm.
    box(-.138,.947,0,1.721,.667,.291,blue);
    box(-.138,.803,.291,2.165,.87,.082,linen);
    box(-.398,.948,.373,1.019,.513,.123,cream);
    box(.297,.872,.373,.102,.651,.084,iron);
    rod(v(x+.297,1.48,b+.456),v(x+.297,.824,b+1.052),.03,black,6);
    for(const u of [-1.041,.94])box(u,2.109,0,.072,.32,1.67,oak);
    for(const z of [.248,.891,1.594])box(-.053,2.058,z,2.119,.38,.072,oak);
    for(const [u,z,w,h,m]of [[-.697,.32,.437,.395,wine],[.573,.32,.68,.315,linen],[-.294,.963,.866,.413,blue],[.452,.963,.297,.466,slate]]){
      box(u,2.091,z,w,.274,h,m);box(u,2.069,z+.11,.127,.03,.05,cream);
    }
  }else if(i===3||i===7){
    const u=i===3?-.633:.373;
    box(u,1.621,0,.812,.689,1.726,i===3?blue:oak);
    for(const z of [.173,.713,1.196])box(u,1.374,z,.823,.27,.05,oak);
    for(let j=0;j<3;j++)box(u+j*.189-.238,1.407,1.246,.162,.216,.398-j*.059,[wine,tin,cream][j]);
    if(i===3){
      for(const d of [.179,.953])box(d,.937,0,.095,.186,.82,iron);
      box(.566,.73,.82,1.152,.573,.065,oak);
      task(.865,1.024,.885,.552);
    }else{
      box(-.545,.742,0,.889,.532,.88,slate);
      box(-.545,.754,.88,.81,.493,.13,tin);
      box(-.548,.78,1.01,.612,.403,.052,cream);
      box(-.527,.736,.584,.612,.027,.115,black);
    }
  }else if(i===4){
    // Hanging sample lengths with separate clamps and weighted hems.
    for(const u of [-1.065,1.065])box(u,1.483,0,.064,.078,1.97,iron);
    rod(v(x-1.088,1.519,b+1.929),v(x+1.088,1.519,b+1.929),.034,tin,7);
    for(const [u,w,h,m]of [[-.806,.33,.866,cream],[-.398,.424,.399,wine],[.046,.36,.513,spruce],[.424,.325,.275,linen],[.763,.265,.642,blue]]){
      box(u,1.498,1.827,w*.691,.044,.091,black);
      box(u,1.483,h,w,.064,1.827-h,m);
      box(u,1.469,h,w,.076,.022,bronze);
    }
  }else if(i===8){
    // Inclined drawing surface supported at the two long edges.
    for(const u of [-.959,.796]){
      box(u,.829,0,.081,.77,.256,oak);
      box(u,1.452,.247,.073,.062,.491,oak);
    }
    quad(v(x-1.092,.787,b+.238),v(x+.932,.787,b+.238),v(x+.932,1.584,b+.784),v(x-1.092,1.584,b+.784),linen);
    box(-.08,.764,.218,2.077,.061,.063,oak);
    for(const u of [-.568,.098,.631])box(u,2.715,.754,.423,.142,.736,u===.098?blue:oak);
    for(let j=0;j<4;j++)pole(x+1.133,1.06+j*.143,b,b+.83+j*.119,.067,j===2?cream:linen,7);
  }
  if(i===2||i===4||i===8){
    B(x-.764,.476,t-.253,x+.748,.627,t-.191,daylight);
    for(const u of [x-.602,x+.598])pole(u,.552,t-.21,t,.012,zinc,5);
  }
}
