// 278B, A and the upper-unit entrance marked 276. Sightlines, casing
// colours and the asymmetric transom match the BIA photograph IMG_5528
// and the Queen walk at 127.5–137.1 seconds. +Y enters the stores.
import {M,X,Y,Z,v,B,div,pi,tau,rod,rodZ,beam,swept,tri,quad,tube,frame,
  panel,place,face,text,emitter,fittedDoor,snow,lead,iron,rubber,black,brass,
  onyx,alloy,ivory,ash,clear,highGlass,oak,granite,cream,walnut} from './craft.js';
import {ink,smoked,putty,linen,puttyMetal,whiteMetal,tin,linoleum,
  glassLight,paleLight,sideGlazing,utility,shopLight,cavity,greenGlass,board} from './queen-joinery.js';
import {cookiesBoard,canopyPost} from './queen-276-plan.js';
import {inscription} from './letter.js';
import {contour,lowercase,scriptLogo} from './queen-type.js';
const marine=new M(0x0d1a28,.389),silver=new M(0xadada8,.466),
  sky=new M(0x048bd3,.387),neon=new M(0x39ccff,1.623),
  night=new M(0x052143,.37929),lapis=new M(0x153377,.41),
  ultramarine=new M(0x1056d4,1.535),litWhite=new M(0xf8f6ed,1.64),
  concrete=new M(0xa8a29a,.0214),chalk=new M(0xede8e4,.0214),
  brick=new M(0x884336,.0215),fired=new M(0x6f3528,.0215),
  dark=new M(0x172631,.0219),blueTint=new M(0x325c77,-7.47),
  doorGlass=new M(0x587481,-7.47),
  wall=new M(0x63574b,.37923),heather=new M(0x6d6571,.242),
  buck=new M(0x99805c,.289),denim=new M(0x396791,.295),
  fur=new M(0xdacdb4,.0212),curl=new M(0xc8ba9b,.0212),
  earth=new M(0x403a34,.0218),ocean=new M(0x448291,.0219);
const transom=2.911;

// Slab and wall surfaces follow a single grade into the two door recesses.
function recess(a,b,m,high=false){
  const t=.849,z=.218,h=.218+.034*t;
  quad(v(a,-.022,z),v(b,-.022,z),v(b,t,h),v(a,t,h),concrete);
  B(a,.017,-.01,b,t,.216,concrete);
  B(a,.025,.193,a+.038,.856,high?5.189:4.147,m);
  B(b-.029,.026,.192,b,.828,high?5.189:4.176,high?brick:m);
  if(high)return;
  B(a,-.068,4.078,b,.914,4.187,whiteMetal);
  for(let x of [a+.235,b-.247]){
    rodZ(x,.414,4.018,4.082,.094,tin,11);
    rodZ(x,.414,4.01,4.029,.073,litWhite,11);
  }
}
function casework(a,b,m,n){
  const cold=m===sky;
  B(a,.001,.128,b,.257,.778,concrete);
  B(a,-.016,.76,b,.281,.811,silver);
  B(a+.048,.177,.692,b-.044,1.967,.798,cold?ink:ash);
  sideGlazing(a,b,.058,.799,4.21,m,n,transom,cold?blueTint:doorGlass);
  for(let x of [a+.047,b-.05]){
    B(x-.028,.037,.779,x+.029,.194,4.124,m);
    B(x-.024,.035,2.859,x+.024,.052,2.972,m);
  }
}
function ceiling(){
  for(let i=0;i<4;i++){
    const a=3.653+i*.749;
    rodZ(a,.637,3.838,4.063,.014,alloy,5);
    rodZ(a,.637,3.775,3.867,.089,puttyMetal,8,.041);
    rodZ(a,.637,3.756,3.78,.072,paleLight,8);
  }
  for(let x of [8.017,8.771,9.541]){
    const p=v(x,.644,3.541),q=p.add(v(-.118,-.042,-.193));
    rodZ(x,.644,3.514,4.201,.019,iron,5);
    rod(p,q,.052,black,8,.074);
    rod(q,q.sub(Z.scale(.016)),.061,litWhite,8);
  }
}
function wool(){
  // The window contains a small display ram. The depth of the wool,
  // legs and draped clothing is estimated from a frontal photograph.
  const p=v(5.073,.687,1.204);
  for(let i of [-1,1])for(let j of [-1,1]){
    let x=p.x+i*.254,y=p.y+j*.107;
    rodZ(x,y,.798,1.121,.036,fur,7,.051);
    rodZ(x,y,.788,.831,.043,earth,7);
  }
  let last;
  for(let [u,t,r]of [[-.438,-.017,.048],[-.376,.015,.207],[-.243,.038,.25],
    [.06,.052,.232],[.254,.071,.245],[.393,.057,.202],[.454,.057,.038]]){
    let q=p.add(v(u,0,t));
    if(last)rod(last.p,q,last.r,fur,13,r);
    last={p:q,r};
  }
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
    const angle=(i*3.84+j*2.231),x=-.289+i*.088+.031*Math.sin(angle);
    const h=.035+j*.071-.04*(1+Math.sin(angle));
    const d=-.188+.062*(j===2)+.037*Math.sin(2*angle);
    const c=p.add(v(x,d,h)),r=.071+.027*Math.sin(angle*3);
    rod(c,c.add(v(.009,-.055,-.007)),r,fur,9,r*.943);
    rod(c.add(v(.009,-.055,-.007)),c.add(v(.006,-.081,-.014)),r*.937,fur,9,.027);
  }
  const a=p.add(v(-.421,-.011,.241)),b=a.add(v(-.14,-.16,-.132));
  rod(p.add(v(-.279,0,.023)),a,.139,fur,10,.114);
  rod(a,b,.13,fur,10,.081);
  for(let j of [1,-1]){
    let ear=a.add(v(-.053,j*.121,.038));
    rod(ear,ear.add(v(.061,j*.109,-.056)),.052,curl,7,.015);
    const pts=[];
    for(let k=0;k<=12;k++){
      let r=.126-.081*k/12;
      pts.push(ear.add(v(r*Math.cos(k*.46),j*.026,r*Math.sin(k*.46))));
    }
    tube(pts,.029,buck,6);
  }
  rod(a.add(v(-.076,-.117,.023)),a.add(v(-.076,-.13,.021)),.014,earth,7);
}
function poster(){
  B(4.061,1.368,.989,5.205,1.394,2.829,ocean);
  rod(v(4.004,1.383,2.811),v(5.258,1.383,2.811),.023,iron,7);
  for(let x of [4.116,5.122])rodZ(x,1.379,2.804,4.01,.01,silver,4);
  for(let k=0;k<3;k++){
    const ms=[denim,buck,earth];
    let x=4.071,z=.998;
    for(let j=0;j<21;j++){
      const a=div(j,21,4.07,5.197),b=div(j+1,21,4.07,5.197);
      const hi=2.202-k*.264+.112*Math.cos(j*.624-k)+.064*Math.sin(j*2.243);
      const t=1.353-.017*k;
      quad(v(a,t,z),v(b,t,z),v(b,t,hi),v(a,t,j?x:hi),ms[k]);
      x=hi;
    }
  }
  text('MOVE TO NATURAL',4.649,1.345,2.574,.907,.075,snow);
}
function slacks(x,y,z,ink,trim){
  const p=v(x,y,z);
  rodZ(x,y,z-.131,z+.077,.014,alloy,6);
  let at=(u,t)=>p.add(v(u,0,-t));
  for(let j of [-1,1]){
    beam(at(0,.139),at(j*.234,.184),.067,.084,ink,Y);
    beam(at(j*.233,.189),at(j*.328,.579),.11,.116,ink,Y);
    beam(at(j*.066,.128),at(j*.086,.137),.074,.046,trim,Y);
  }
  B(x-.198,y-.052,z-.753,x+.198,y+.091,z-.205,ink);
  B(x-.201,y-.069,z-.753,x+.194,y+.042,z-.724,trim);
}
function merino(){
  cavity(.04,6.46,.105,4.372,4.431,wall,linen);
  B(.012,-.076,.108,.479,.852,5.384,brick);
  B(.016,-.083,.211,.044,.077,5.421,fired);
  recess(.479,3.111,silver);
  // Center doors, side lights and one upper fixed light at the same
  // recessed plane. The return nearest Queen is glazed separately.
  fittedDoor(.914,2.728,.775,.244,transom,silver,doorGlass,true);
  sideGlazing(.501,.91,.777,.241,transom,silver,1,0,doorGlass);
  sideGlazing(2.722,3.134,.777,.241,transom,silver,1,0,doorGlass);
  sideGlazing(.497,3.141,.774,transom,4.11,silver,1,0,doorGlass);
  for(let x of [.92,2.732])B(x-.024,.782,2.889,x+.026,.896,4.11,silver);
  text('278B',1.816,.757,3.076,.463,.134,glassLight);
  B(3.108,.045,.125,3.319,.914,4.191,tin);
  B(3.136,.014,.633,3.277,.148,4.179,whiteMetal);
  casework(3.319,6.329,whiteMetal,1);
  // Two street water connections. Their exposed pipes stop above the
  // pavement. The short saddle connects back through the foundation.
  for(let x of [5.214,5.481]){
    rodZ(x,-.125,.18,.764,.035,iron,8);
    for(let z of [.417,.719])rodZ(x,-.125,z,z+.048,.046,tin,9);
  }
  rod(v(5.214,-.125,.733),v(5.481,-.125,.733),.037,tin,8);
  rod(v(5.171,.034,.581),v(5.171,-.16,.581),.078,tin,11,.108);
  rod(v(5.171,-.158,.581),v(5.171,-.199,.581),.059,silver,11);
  B(5.93,-.027,.388,6.329,.04,.702,lead);
  for(let x of [6.025,6.246])rod(v(x,-.024,.561),v(x,-.118,.561),.062,alloy,9,.069);
  B(6.325,.043,.104,6.599,.618,5.271,whiteMetal);
  B(6.336,-.022,.732,6.564,.039,4.117,puttyMetal);
  for(let z of [.748,2.831,4.021])B(6.323,-.044,z,6.602,.104,z+.027,alloy);
  B(.41,-.087,4.023,6.452,.395,5.223,marine);
  B(.423,-.091,4.027,6.441,-.039,4.088,dark);
  for(let x of [.457,6.399])B(x-.021,-.137,4.054,x+.019,-.047,5.226,marine);
  // Oval mountain device and the lighter case of the two wordmarks.
  const at=(u,t)=>v(1.256+.307*u,-.126,4.598+.128*t);
  let p=[];
  for(let j=0;j<=26;j++)p.push(at(Math.cos(tau*j/26),Math.sin(tau*j/26)));
  swept(p,.037,.028,glassLight,Y);
  contour(at,[[.084,-.924],[.103,.99],[.727,.762,.287,.098],[.943,-.538,.084,-.924]],
    .044,.037,glassLight,true);
  lowercase('icebreaker',3.021,-.126,4.641,2.694,.362,glassLight,.099,.047);
  rod(v(4.434,-.1,4.816),v(4.434,-.148,4.816),.035,glassLight,9);
  text('MERINO',5.233,-.159,4.609,1.339,.239,glassLight);
  wool();poster();
  rod(v(3.461,1.721,2.267),v(5.965,1.721,2.267),.017,tin,7);
  slacks(3.826,1.721,2.267,marine,ash);
  slacks(5.596,1.721,2.267,heather,linen);
  for(let j=0;j<3;j++){
    B(.643,3.699,.658+j*.69,3.714,4.238,.712+j*.69,oak);
    for(let i=0;i<5;i++){
      let x=.764+.557*i,z=.714+j*.69;
      for(let k=0;k<3;k++)B(x,3.72,z+.051*k,x+.347,3.975,z+.043+.051*k,
        [heather,marine,denim,buck,ivory][(i+j+k)%5]);
    }
    shopLight(.922+1.749*j,2.879,4.284);
  }
  emitter(v(3.846,1.273,2.993),4.546,.884,0xffd4b3);
}


function cookiesLit(){
  B(6.588,4.231,.113,10.768,4.396,5.363,night);
  B(6.588,.193,.114,10.769,4.24,.21,ink);
  B(6.593,.179,4.121,9.861,4.266,4.199,lapis);
  B(9.873,.933,5.193,10.783,4.283,5.427,lapis);
  B(10.763,.787,.125,10.831,4.362,5.273,night);
  casework(6.579,9.861,sky,1);
  B(6.521,-.137,4.021,9.87,.415,5.24,sky);
  B(6.55,-.179,4.011,9.892,-.118,4.082,lapis);
  scriptLogo(8.147,-.189,4.69,2.067,.717,marine,.102);
  scriptLogo(8.147,-.254,4.695,2.053,.708,litWhite,.039);
  B(7.357,-.338,5.087,7.58,-.011,5.249,puttyMetal);
  B(7.374,-.307,5.059,7.555,-.16,5.093,litWhite);
  B(9.824,-.138,.779,9.886,.872,5.198,sky);
  // The recess extends across both 278A and 276. The C in the upper
  // glass faces the sidewalk and is seen next to the projecting fascia.
  recess(canopyPost[0],canopyPost[3],sky,true);
  const [a,b]=canopyPost;
  fittedDoor(a,b,.782,.247,2.913,sky,blueTint,false);
  sideGlazing(a,b,.781,2.913,5.244,sky,1,4.181,blueTint);
  text('278A',(a+b)/2,.754,3.017,.384,.137,glassLight);
  const at=(u,t)=>v(10.331+u*.639,.733,4.333+t*.684);
  for(let j=0;j<2;j++){
    const u=j*.107;
    contour(at,[[.439-u,.732],[.146-u,1.068,-.288+u,.706],
      [-.778+u,.276,-.394+u,.035],[.014+u,-.135,.425-u,.217]],
      .024,.021,j?litWhite:neon,true);
  }
  for(let i=0;i<6;i++){
    let x=6.889+i*.457;
    B(x,2.012,.411,x+.067,2.118,3.826,lapis);
    B(x+.021,1.996,.439,x+.044,2.033,3.811,i%2===1?ultramarine:neon);
    slacks(x+.016,1.537,2.463,[lapis,sky,marine,denim][i%4],whiteMetal);
  }
  rod(v(6.759,1.537,2.472),v(9.461,1.537,2.472),.024,alloy,8);
  B(6.879,2.676,.533,10.329,3.208,.949,whiteMetal);
  for(let x of [7.055,7.59,8.109,8.484,9.158])rodZ(x,2.809,.949,1.207,.094,sky,9);
  // Interior track spots, hard sill and door controls.
  B(6.81,.621,3.638,9.735,.713,3.704,iron);
  B(6.621,1.31,2.917,9.766,1.398,2.976,neon);
  B(6.774,.779,.84,9.789,.857,.9,ultramarine);
  B(9.562,.153,.861,9.778,.176,1.044,marine);
  rod(v(9.67,.176,.944),v(9.67,.147,.944),.044,silver,7);
  emitter(v(8.737,.867,2.376),3.186,.843,0x64b7ff);
}
function landing(){
  const [,b,c,d]=canopyPost;
  B(b,.762,.179,c,.968,5.247,puttyMetal);
  frame(b+.019,c-.014,.724,.273,5.193,.028,.091,silver);
  B(b+.007,.695,2.811,c-.006,.811,2.864,silver);
  B(b+.014,.681,4.11,c-.012,.811,4.164,silver);
  B(b+.058,.651,1.187,b+.179,.742,1.371,dark);
  B(b+.077,.632,1.293,b+.167,.674,1.346,lead);
  fittedDoor(c,d,.805,.252,2.846,silver,doorGlass,false);
  sideGlazing(c,d,.797,2.833,5.259,silver,1,4.12,doorGlass);
  B(c,.88,.151,d,4.853,.241,granite);
  B(c-.108,.909,.226,c+.015,4.817,5.413,wall);
  B(d-.015,.876,.238,d+.23,4.882,5.411,brick);
  for(let k=0;k<12;k++){
    const y=1.503+k*.257;
    B(c,y,.221,d,y+.258,.429+.177*k,concrete);
    B(c,y-.026,.383+.177*k,d,y+.033,.431+.177*k,lead);
  }
  rod(v(c+.083,1.404,1.221),v(c+.083,4.572,3.398),.023,alloy,8);
  B(c,4.57,.229,d,4.93,5.343,wall);
  text('276',11.952,.774,3.068,.329,.133,snow);
  B(d-.018,.019,.125,12.773,1.868,5.302,brick);
  B(12.236,.693,1.167,d+.024,.803,1.655,alloy);
  B(12.215,.706,1.206,d,.801,1.255,black);
  B(12.213,.704,1.492,d,.794,1.557,ink);
  // Two tiers of three wall boxes plus the upper-floor buzzer.
  B(d-.047,.203,.681,d+.049,.642,1.646,tin);
  for(let j=0;j<2;j++)for(let k=0;k<3;k++){
    let a=.221+k*.137,y=.694+j*.478;
    B(d-.058,a,y,d+.022,a+.122,y+.459,whiteMetal);
    B(d-.071,a+.023,y+.27,d-.041,a+.096,y+.291,marine);
    rod(v(d-.048,a+.064,y+.205),v(d-.086,a+.064,y+.205),.012,black,7);
    B(d-.076,a+.044,y+.346,d-.048,a+.086,y+.405,alloy);
  }
  // Eastward upper panel and circulation light above the two entries.
  B(9.872,.017,5.188,12.393,1.847,5.435,whiteMetal);
  for(let x=10.117;x<12.315;x+=.378)B(x,.027,5.157,x+.014,1.371,5.188,tin);
  for(let x of [10.321,11.858])rodZ(x,.31,5.132,5.186,.083,glassLight,11);
}
function cookiesBoardInPlace(){
  const {x,y,w,turn}=cookiesBoard;
  place(v(x,y),v(Math.cos(turn),Math.sin(turn)),()=>{
    board(0,0,.288,w,1.034,sky,black);
    for(let i of [0,1]){
      const forward=i?X.scale(-1):X;
      const up=v(0,i?-.316:.316,1.034);
      const base=v(0,i?.316:-.316,.288);
      const p=t=>base.add(up.scale(t)).add(Y.scale(i?.014:-.014));
      for(let [s,t,l,h]of [['SECURE',.611,.326,.067],
          ['THE BAG',.517,.363,.071],['19  ONLY',.322,.342,.063]])
        inscription(s,p(t),forward,up.unit(),l,h,snow);
      const plus=p(.322).sub(forward.scale(.068));
      for(let axis of [forward,up.unit()])
        beam(plus.sub(axis.scale(.021)),plus.add(axis.scale(.021)),.009,.008,snow);
      const c=p(.152);
      const path=[];
      for(let j=0;j<=15;j++){
        const a=.503+j*(tau-.931)/15;
        path.push(c.add(forward.scale(.041*Math.cos(a))).add(up.unit().scale(.048*Math.sin(a))));
      }
      swept(path,.009,.015,snow,Y);
      place(p(.818),forward,()=>scriptLogo(0,-.016,0,.448,.137,snow,.011));
    }
  });
}
export function rebuiltShops(){
  merino();
  cookiesLit();
  ceiling();
  landing();
  cookiesBoardInPlace();
}
