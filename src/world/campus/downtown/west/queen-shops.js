// Queen north side from Soho to the setback behind Friendship House.
// Store identities and recesses from the 2026-05-02 eastbound walk, not
// the older commercial photographs of the previous tenants.
import {M,B,X,Y,Z,v,pi,tau,emitter,rod,rodZ,quad,tri,face,panel,span,place,group,
  plate,beam,tube,slab,rim,div,frame,text,fittedDoor,corner,flasher,rainpipe,
  glassWell,airUnit,clear,highGlass,lead,zinc,iron,brass,black,ash,sill,
  snow,stone,oak,lamp,onyx,ivory,warmWall,alloy,walnut,cream,rubber,cedar} from './craft.js';
import {anniversary,eyewear,sleepShop,snacks,soxPanel,notices,piercing} from './queen-retail.js';
import {lowercase} from './queen-type.js';
import {inscription} from './letter.js';
import {lowRear,metersBehindQueen,arcShop,tealShop,slateShop} from './soho-plan.js';
import {pitch,charcoal,ink,linen,smoked,putty,puttyMetal,tin,whiteMetal,coke,
  paleLight,greenGlass,linoleum,cable,red,brown,yellowLight,sideGlazing,
  shopLight,cavity,narrowAlley,sash,archedHead,utility,glassLight,board,
  russet,paleBrick,pumice,leadCap,limewash,pinkLight,cork} from './queen-joinery.js';

const umber=new M(0x744239,.0215),darkRed=new M(0x814334,.0215),brownRed=new M(0x874337,.0215),
  violet=new M(0xb86574,.394),tan=new M(0xe4af90,.0218),umberSash=new M(0x422821,.386),
  cinder=new M(0x523933,.0215),steel=new M(0x4c4d4d,.335),creamLime=new M(0xdad3c6,.0215),
  mustard=new M(0xe8b949,.326),brightRed=new M(0xcf2639,.375),
  blaze=new M(0xf93a3a,1.554),whiteLight=new M(0xf2f7ff,1.493),
  paper=new M(0xf8f2e9,.0218),copper=new M(0x456059,.366),forest=new M(0x27423c,.0218),
  sand=new M(0x9d7c56,.0215),sandA=new M(0x937047,.0215),linenStone=new M(0xd3b596,.0212),
  teal=new M(0x497577,.384),turquoise=new M(0x406869,.422),greyGreen=new M(0x537270,.0218),
  navy=new M(0x182b69,.417),softBlue=new M(0x556797,.0218),royal=new M(0x273781,.347),
  iceBlue=new M(0x84dbff,1.572),lavender=new M(0xb535ed,1.667),pink=new M(0xe56891,.32),
  walnutRed=new M(0x623338,.32),bubble=new M(0x5a9bca,.364),cobalt=new M(0x4669b5,.365),
  taupe=new M(0x635d54,.0212),gold=new M(0xe2b055,.474),xsBlack=new M(0x221e1f,.335),
  stoneWhite=new M(0xe4dcd2,.0212),deck=new M(0x605a55,.0213),
  awning=new M(0x39373b,.0218),burgundy=new M(0x652d34,.375),
  nPane=new M(0x98b4be,-7),tea=new M(0x65777e,-8),gallery=new M(0x6b583d,.37931),
  lightwall=new M(0xaf9065,.37921),patina=new M(0x384b40,.337);
function swan(x,z){
  const line=[];
  for(let i=0;i<=17;i++){
    const t=i/17,a=t*pi*1.291;
    line.push(v(x,-.063-(1-Math.cos(a))*.413,z+.574*t+.491*Math.sin(a)));
  }
  tube(line,.019,whiteMetal,6);
  rod(v(x,.015,z),v(x,-.094,z),.111,whiteMetal,12);
  const p=line[17],q=p.add(v(0,.105,-.103));
  rod(p,q,.074,whiteMetal,9,.159);
  rod(q,q.add(v(0,.015,-.013)),.146,paleLight,11);
}
function clothes(x,y,n,step,railZ){
  for(let t of [x-.096,x+n*step])rodZ(t,y,.303,railZ+.032,.017,brass,7);
  rod(v(x-.093,y,railZ),v(x+n*step,y,railZ),.021,brass,7);
  for(let j=0;j<n;j++){
    const p=x+j*step;
    const m=[paper,pink,snow,tan,iron,cream,burgundy,violet][j%8];
    B(p-.041,y-.211,railZ-.873-(j%3)*.094,p+.042,y+.226,railZ-.129,m);
    for(let s of [-1,1])beam(v(p,y+s*.311,railZ-.311),v(p,y,railZ-.05),.053,.093,m,X);
  }
}
function priceCard(x,y,z,w,h,colour,foreground,first,second){
  B(x-w*.5,y,z,x+w*.5,y+.038,z+h,colour);
  text(first,x,y-.009,z+h*.684,w*.783,h*.131,foreground);
  text(second,x,y-.009,z+h*.402,w*.586,h*.102,foreground);
}
function slantedNotice(x,y,z,w,h,bg,ink,rows){
  board(x,y,z,w,h,bg);
  const a=v(0,.316,h);
  rows.forEach(([str,t,k,l])=>{
    const p=v(x,y-.321,z).add(a.scale(t));
    inscription(str,p,X,a.unit(),k*w,l*h,ink);
  });
}
function knix(w){
  const top=7.778;
  emitter(v(3.875,.219,2.47),5.97,1.08,0xffbf71);
  cavity(.132,w-.144,.167,3.378,3.962,lightwall,limewash);
  cavity(.136,w-.212,3.738,7.569,2.528,smoked,linen);
  for(let k=0;k<6;k++)shopLight(.803+1.293*k,.952,3.319,.621,.191);
  for(let x of [1.024,3.838,5.044,6.136])clothes(x,2.696,5,.123,1.956);
  for(let [x,y,w]of [[1.692,1.144,1.005],[5.811,1.561,.894]]){
    B(x-w*.5,y-.368,.237,x+w*.5,y+.371,.891,linen);
    B(x-w*.5-.041,y-.39,.865,x+w*.5+.038,y+.383,.943,ivory);
    for(let i=0;i<4;i++)B(x-.343,y-.146,.946+i*.073,x+.153,y+.166,1.014+i*.073,[pink,snow,tan,linen][i]);
  }
  let e=0;
  const bays=[[.253,1.237,true],[1.504,3.769],[4.023,6.284],[6.556,w-.226,true]];
  for(let [i,[a,b,door]]of bays.entries()){
    const r=(b-a)/2,x=(a+b)/2,z=door?.231:.526;
    B(e,0,.074,a,.337,3.47,brown);
    B(a,0,.096,b,.355,z,brown);
    archedHead(x,r,2.917,.139,.139,3.497,.283,brown,brownRed,door?11:21,nPane);
    for(let k=0;k<4;k++){
      const u=div(k,4,a,b);
      B(u-.013,.13,2.532,u+.014,.189,2.921,umberSash);
    }
    B(a,.111,2.534,b,.174,2.564,umberSash);
    if(door){
      fittedDoor(a,b,.121,z,2.608,umberSash,clear,false);
      sideGlazing(a,b,.141,2.613,2.926,umberSash,2);
      B(a-.062,-.387,.213,b+.068,.219,.255,ink);
    }else{
      sideGlazing(a,b,.126,z,2.926,umberSash,1,0,nPane);
      B(a-.071,-.076,z-.141,b+.073,.197,z+.008,russet);
      for(let j=0;j<13;j++)panel(div(j,13,a,b),div(j,13,a,b)+.013,-.083,z-.134,z-.004,linenStone);
      anniversary(i,x);
    }
    e=b;
  }
  B(e,0,.087,w,.356,3.592,brown);
  B(0,-.063,3.353,w,.368,3.451,umber);
  B(0,-.007,3.418,w,.394,4.106,brown);
  e=0;
  for(let x of [2.294,w-2.335]){
    const a=x-.93,b=x+.93;
    B(e,.002,4.081,a,.318,6.852,brown);
    archedHead(x,.93,6.38,.229,.133,6.874,.23,brown,brownRed,15,nPane);
    B(a-.088,-.052,4.059,b+.093,.353,4.207,linenStone);
    sideGlazing(a,b,.065,4.205,6.397,steel,1,5.931,nPane);
    for(let t of [a+.359,b-.349]){
      B(t-.019,.091,4.237,t+.02,.138,6.368,steel);
      for(let k=0;k<5;k++)B(t-.343,.085,4.373+k*.401,t+.009,.121,4.389+k*.401,steel);
    }
    B(a-.119,-.011,6.112,a+.031,.197,6.391,linenStone);
    B(b-.041,-.011,6.112,b+.114,.199,6.391,linenStone);
    e=b;
  }
  B(e,.002,4.081,w,.318,6.852,brown);
  B(0,.003,6.846,w,.338,top,brown);
  for(let x of [1.607,4.224,6.797]){
    frame(x-1.013,x+1.013,-.021,6.951,7.541,.062,.058,umber);
  }
  B(.02,-.079,top-.108,w,.371,top+.019,cinder);
  B(.001,-.117,top+.006,w,.374,top+.083,lead);
  B(w/2-.916,-.164,4.102,w/2+.916,.041,6.493,ink);
  // Shorter counter-height of the n, i and x under the single tall k.
  const script=[
    [[-.614,0],[-.614,.483]],[[-.611,.131],[-.382,.329]],[[-.506,.211],[-.343,.002]],
    [[-.242,.004],[-.242,.321]],[[-.241,.232],[-.148,.321],[-.036,.318],[.011,.276],[.011,.002]],
    [[.122,.003],[.122,.319]],[[.244,.328],[.524,0]],[[.247,.001],[.521,.329]]
  ];
  for(let path of script)for(let i=1;i<path.length;i++){
    const p=([x,z])=>v(w/2+x+.049,-.196,4.996+z);
    beam(p(path[i-1]),p(path[i]),.041,.052,whiteLight,Y);
  }
  rod(v(w/2+.171,-.179,5.431),v(w/2+.171,-.222,5.431),.036,whiteLight,10);
  for(let x of [1.62,3.421,5.117,6.994])swan(x,3.669);
  const ramp=[[w-1.87,-.816],[w-.155,-.816],[w-.155,.046],[w-1.87,.046]];
  pitch(ramp,[w-.931,-.816,.219,0,.062],.153,rubber,rubber,null);
  rainpipe(.121,-.081,.243,7.861,.047,cable);
  utility(1.364,-.201,.218);
  slantedNotice(4.842,-.814,.367,.585,.862,paper,ink,[['KNIX',.846,.421,.076],['GIFT SHOP',.628,.82,.084],['SHOP',.193,.476,.057]]);
}
function tealBow(x){
  const w=2.721,r=w/2,a=x-r,b=x+r;
  const p=[[a,.009],[a+.484,-.346],[b-.492,-.346],[b,.009]],z=4.058,h=6.445;
  B(a-.152,-.132,z-.111,b+.144,.251,z+.068,putty);
  B(a,.912,z,b,1.063,h,smoked);
  for(let i=0;i<3;i++){
    const u=v(...p[i]),t=v(...p[i+1]);
    const dir=t.sub(u).unit(),dist=t.sub(u).len();
    place(u,dir,()=>{
      sideGlazing(0,dist,.008,z,h,teal,i===1?2:1,5.673,nPane);
      B(-.021,-.056,z-.101,dist+.031,.192,z+.155,turquoise);
      B(-.02,-.073,h-.189,dist+.031,.204,h-.032,turquoise);
      B(-.063,-.167,h-.037,dist+.069,.264,h+.057,teal);
      for(let u of [.021,dist-.021])B(u-.054,-.027,z+.111,u+.054,.118,h-.164,greyGreen);
    });
  }
  slab([p[1],p[2],p[3],p[0]],h,h+.06,tin);
  slab([p[1],p[2],p[3],p[0]],z-.123,z+.002,teal);
  B(a-.216,-.086,6.521,b+.209,.184,6.799,linenStone);
  for(let t of [a-.11,b+.094])B(t-.096,-.075,4.01,t+.106,.078,6.607,linenStone);
  for(let [u,s,k]of [[6.401,6.554,.136],[6.528,6.681,.177],[6.667,6.93,.217]]){
    B(x-k,-.193,u,x+k,.039,s,putty);
  }
  rod(v(x,-.181,6.759),v(x,-.217,6.759),.116,stone,12);
}
function heritageTerrace(w){
  B(0,-.031,3.636,w,.353,4.038,sand);
  let e=0;
  for(let [i,x] of [2.169,6.799,11.432].entries()){
    const a=x-1.364,b=x+1.364;
    B(e,0,3.942,a,.349,6.52,i===1?sandA:sand);
    tealBow(x);
    e=b;
  }
  B(e,0,3.942,w,.349,6.536,sand);
  B(0,0,6.512,w,.319,7.416,sand);
  for(let x of [.108,4.493,9.061,w-.128]){
    B(x-.119,-.086,3.913,x+.143,.037,7.073,sandA);
    for(let j=0;j<4;j++){
      const h=6.521+.11*j,d=.101+j*.057;
      B(x-d,-d,h,x+d,.003,h+.112,j===3?copper:linenStone);
    }
  }
  for(let [z,d,h,m]of [[6.973,.16,7.107,copper],[7.09,.212,7.322,teal],[7.304,.391,7.427,turquoise],
    [7.399,.447,7.488,copper],[7.457,.494,7.567,leadCap]]){
    B(-.012-d*.099,-d,z,w+.037+d*.08,.35,h,m);
  }
  for(let x=.154;x<w;x+=.429)B(x-.056,-.352,7.177,x+.062,-.118,7.356,forest);
  const x=w/2;
  B(x-3.449,-.098,7.425,x+3.441,.443,8.382,sandA);
  for(let t of [x-2.55,x+2.55]){
    B(t-.271,-.15,8.351,t+.278,.492,8.554,sand);
    B(t-.291,-.198,8.543,t+.29,.49,8.648,copper);
  }
  for(let i=0;i<19;i++){
    const p=t=>v(x-1.645*Math.cos(pi*t/19),-.119,8.331+1.033*Math.sin(pi*t/19));
    const a=p(i),b=p(i+1),a2=a.add(Y.scale(.465)),b2=b.add(Y.scale(.465));
    const c=v(x,-.119,8.331);
    tri(c,b,a,sandA);tri(c.add(Y.scale(.465)),a2,b2,sandA);
    beam(a,b,.113,.638,copper,Z);
    quad(a,b,b2,a2,sand);
  }
}
function jamb(x,m){
  B(x-.104,-.119,.097,x+.107,.351,3.914,m);
  B(x-.143,-.15,.131,x+.146,.099,.561,stoneWhite);
  B(x-.043,-.166,.659,x+.047,-.114,3.345,paper);
  for(let [z,t,d]of [[3.37,3.464,.134],[3.457,3.551,.176],[3.564,3.704,.221]])
    B(x-d,-d,z,x+d,.174,t,m);
}
function entablature(w){
  for(let [a,b,d,m]of [[3.571,3.666,.176,stoneWhite],[3.642,3.879,.211,cream],[3.843,3.948,.324,linenStone],
    [3.925,3.989,.391,puttyMetal],[3.971,4.024,.303,tin]]){
    B(-.029-.094*d,-d,a,w+.017+.094*d,.413,b,m);
  }
  for(let x of [.113,4.542,9.027,w-.136])jamb(x,puttyMetal);
}
function specs(){
  const a=.222,b=4.431;
  cavity(a,b,.161,3.705,4.213,gallery,limewash);
  for(let j=0;j<2;j++){
    const u=j===0?.396:3.985;
    for(let s=0;s<6;s++){
      const z=.927+s*.212;
      B(u-.118,.417,z,u+.153,3.472,z+.04,puttyMetal);
      for(let t=.513;t<3.394;t+=.314)B(u-.043,t,z+.039,u+.108,t+.152,z+.117,[brass,ink,wineShade][(s+Math.round(t))%3]);
    }
  }
  emitter(v(1.733,.219,2.641),4.52,.938,0xffaf59);
  B(.497,.812,.192,2.981,1.391,.917,linenStone);
  B(.517,.814,.914,2.958,1.377,1.335,nPane);
  B(.471,.788,1.332,2.998,1.397,1.386,puttyMetal);
  for(let t of [.821,2.537,3.541])shopLight(2.317,t,3.544,2.377,.117);
  sideGlazing(a,3.068,.072,.235,2.764,charcoal,2,0,nPane);
  B(3.011,.101,.204,3.128,1.217,2.749,cable);
  fittedDoor(3.102,4.384,1.121,.236,2.792,ink,nPane,false);
  B(4.333,.139,.183,4.447,1.253,2.798,cable);
  sideGlazing(a,b,.113,2.745,3.491,ink,2,0,clear);
  B(.202,-.218,3.091,4.444,.056,3.666,turquoise);
  for(let [d,m]of [[.256,paper],[.288,red],[.319,pinkLight]])
    text('SPECS SPECS',2.323,-d,3.391,3.932,.323,m);
  const loop=[[.124,-.143],[-.057,.077],[-.034,.145],[.047,.13],[.049,.076],[-.105,-.045],[-.088,-.133],[.012,-.124],[.128,.042]];
  tube(loop.map(([a,b])=>v(2.321+a,-.321,3.395+b)),.025,pinkLight,6);
  text('OPTICAL',3.773,-.267,3.151,.884,.087,whiteMetal);
  slantedNotice(4.207,-.654,.354,.651,.982,mustard,charcoal,[['EYE EXAM',.487,.781,.098],['CONTACT LENS',.291,.837,.081],['OPTICAL',.141,.673,.084]]);
  const p=v(4.207,-.719,1.125);
  rod(p,p.sub(Y.scale(.027)),.078,ink,14);
  for(let s of [-1,1]){
    const at=t=>p.add(v(.228*Math.cos(t),.038*s*Math.sin(t),.103*s*Math.sin(t)));
    for(let i=0;i<9;i++)beam(at(i*pi/9),at((i+1)*pi/9),.018,.017,ink,Y);
  }
  eyewear();
  utility(.091,-.203,.216);
}
const wineShade=new M(0x542637,.37914);
function dozy(){
  const a=4.676,b=8.887,x=(a+b)/2;
  emitter(v(6.771,.114,2.423),4.89,.946,0xcadfff);
  cavity(a,b,.186,3.776,4.491,new M(0x9a8999,.37912),paper);
  B(4.937,.92,.298,6.144,3.406,.618,oak);
  B(4.878,.817,.601,6.19,3.519,.977,paper);
  B(4.941,2.672,.951,6.091,3.403,1.087,limewash);
  B(4.94,.899,.977,6.133,1.811,1.033,softBlue);
  for(let t of [1.11,2.361,3.754])shopLight(x,t,3.587,2.973,.139,glassLight);
  B(a,-.106,.211,b,.257,.363,ink);
  sideGlazing(a,6.199,.041,.335,2.591,whiteMetal,1,0,nPane);
  fittedDoor(6.173,7.369,.124,.245,2.304,whiteMetal,clear,false);
  sideGlazing(6.168,7.388,.12,2.281,2.603,puttyMetal,1,0,clear);
  sideGlazing(7.361,b,.029,.34,2.591,whiteMetal,1,0,nPane);
  B(a-.011,-.221,2.552,b+.018,.189,3.703,navy);
  B(a-.006,-.251,2.582,b+.007,-.22,3.679,royal);
  sleepShop();
  text('DOZYSLEEP.CA',x,-.271,2.674,1.177,.119,snow);
  text('290',6.775,.077,2.439,.397,.103,ink);
  utility(4.579,-.209,.214);
}
function rogers(w){
  const a=9.168,b=w-.24,x=(a+b)/2;
  cavity(a,b,.194,3.719,3.844,warmWall,stoneWhite);
  for(let y of [1.047,2.669])shopLight(x,y,3.581,3.048,.17,glassLight);
  for(let [u,t] of [[a,x-.607],[x+.607,b]]){
    sideGlazing(u,t,.029,.282,3.342,ink,1,0,clear);
    B(u+.121,1.136,.233,t-.088,1.666,1.149,whiteMetal);
    for(let i=0;i<4;i++){
      const r=div(i+.5,4,u+.08,t-.076);
      B(r-.057,1.162,1.149,r+.063,1.273,1.396,ink);
      panel(r-.047,r+.053,1.153,1.176,1.375,[iceBlue,pinkLight,paleLight][i%3]);
    }
    for(let e=0;e<5;e++){
      const xx=div(e,5,u+.043,t-.043),z=.416;
      for(let j=0;j<4;j++){
        const p=v(xx,.271,z+j*.626),q=p.add(v((t-u-.086)/5,0,.626));
        rod(p,q,.0075,iron,4);
        rod(v(p.x,.274,q.z),v(q.x,.274,p.z),.0075,iron,4);
      }
    }
  }
  B(a,-.036,.14,b,.21,.351,ink);
  for(let t of [a+.335,b-.44]){
    B(t-.191,.231,1.482,t+.247,.353,2.342,navy);
    panel(t-.164,t+.214,.217,1.561,2.279,iceBlue);
    rod(v(t,.212,1.987),v(t,.198,1.987),.061,glassLight,10);
  }
  B(x-.861,-.419,.133,x+.779,.219,.342,stone);
  fittedDoor(x-.639,x+.641,.111,.342,2.686,ink,nPane,false);
  sideGlazing(a,b,.058,3.318,3.71,ink);
  sideGlazing(x-.636,x+.638,.112,2.626,3.374,ink);
  B(x-.951,-.237,2.642,x+.287,.083,3.309,brightRed);
  B(x+.287,-.231,2.642,x+.967,.085,3.301,ink);
  const loop=(u,y,z,r)=>{
    // The three breaks and overlapping bands are inset on the two
    // acrylic surfaces. Their internal clearance stays dark.
    for(let k=0;k<3;k++){
      const a=tau*k/3;
      for(let j=0;j<10;j++){
        const f=a+tau*j/30,t=f+tau/30;
        const p=(d,s)=>v(u+r*s*Math.cos(d),y,z+r*s*Math.sin(d));
        quad(p(f,.763),p(f,1),p(t,1),p(t,.763),whiteLight);
        const i=(j/10),l=(j+1)/10;
        const q=(t,r)=>p(t,t===f?.744-.41*i*(1-i)-r:.744-.41*l*(1-l)-r);
        quad(q(f,.033),q(f,0),q(t,0),q(t,.033),whiteLight);
      }
    }
  };
  loop(x-.786,-.259,2.988,.127);
  text('ROGERS',x-.194,-.262,2.986,.826,.129,whiteLight);
  lowercase('Fido',x+.604,-.275,2.996,.411,.148,whiteMetal,.102,.066);
  rod(v(x+.819,-.262,3.073),v(x+.819,-.282,3.073),.013,yellowLight,7);
  B(a-.109,-.828,2.872,a+.033,.092,3.236,brightRed);
  B(a-.107,-.821,2.658,a+.039,.091,2.877,charcoal);
  for(let s of [-1,1])place(v(a-.034+s*.076,-.41),Y.scale(s),()=>{
    loop(-.293,-.024,3.058,.071);
    text('ROGERS',.075,-.021,3.063,.521,.091,whiteMetal);
    lowercase('Fido',0,-.047,2.764,.317,.093,whiteMetal,.099);
    rod(v(.177,-.032,2.817),v(.177,-.048,2.817),.011,yellowLight,7);
  });
  priceCard(w-1.046,.238,.614,.937,1.671,iceBlue,navy,'30','DEALS');
  emitter(v(w-1.211,.166,1.796),3.271,.692,0x70c9ff);
  utility(w-.088,-.207,.218);
}
function exotic(){
  const a=.229,b=4.376;
  cavity(a,b,.174,3.585,3.826,warmWall,linen);
  for(let x of [.568,3.947]){
    for(let j=0;j<5;j++){
      const z=.502+j*.364;
      B(x-.182,.431,z,x+.182,3.322,z+.036,whiteMetal);
      for(let k=0;k<9;k++){
        const y=.459+k*.311;
        const m=[red,royal,mustard,pink,teal,ivory][(j+k*3)%6];
        B(x-.114,y,z+.037,x+.112,y+.192,z+.248,m);
        B(x-.118,y+.02,z+.119,x+.117,y+.152,z+.142,snow);
      }
    }
  }
  for(let [x,t,w,h,m]of [[1.145,.755,.698,1.435,bubble],[3.568,.893,.717,.712,mustard],
    [3.811,.935,.355,.379,teal]]){
    B(x-w*.5,t,.233,x+w*.5,t+.536,h,m);
    panel(x-w*.42,x+w*.42,t-.011,.316,.483,pink);
  }
  for(let x of [1.415,3.241])shopLight(x,.847,3.377,1.47,.203,glassLight);
  B(.021,-.024,.096,.248,.388,3.662,stoneWhite);
  B(b,0,.093,b+.191,.389,3.741,stoneWhite);
  B(0,-.084,2.744,4.579,.359,3.718,stoneWhite);
  sideGlazing(a,1.577,.085,.241,2.791,tin,1,0,nPane);
  sideGlazing(2.741,b,.085,.242,2.791,tin,1,0,nPane);
  fittedDoor(1.559,2.771,.237,.242,2.676,tin,nPane,false);
  B(a,-.264,2.591,b,.061,2.868,tin);
  B(a+.047,-.187,2.893,b-.002,.065,3.483,charcoal);
  B(a+.117,-.213,2.949,b-.071,-.188,3.409,burgundy);
  snacks();
  emitter(v(1.281,.126,2.249),3.751,.871,0x7cbcff);
  emitter(v(3.421,.153,1.575),3.144,.699,0xe166b4);
  text('OPEN',.819,.119,.871,.684,.171,blaze);
}
function sox(){
  const a=4.666,b=8.947;
  cavity(a,b,.16,3.497,4.192,lightwall,limewash);
  for(let x of [4.931,8.689]){
    B(x-.071,.572,.236,x+.082,3.85,2.664,limewash);
    for(let j=0;j<7;j++){
      const z=.526+j*.288;
      for(let k=0;k<12;k++){
        const t=1.148+k*.221,m=[charcoal,burgundy,whiteMetal,teal,brightRed,mustard][(j+k)%6];
        B(x-.101,t,z,x+.112,t+.129,z+.231,m);
        B(x-.118,t,z+.158,x+.121,t+.133,z+.177,ivory);
      }
    }
  }
  for(let y of [.76,1.77,2.78,3.79])for(let x of [5.588,6.846,8.132])shopLight(x,y,3.113,.82,.446,glassLight);
  emitter(v(6.578,.121,2.205),4.719,.819,0xffeacf);
  B(4.684,.259,.374,5.683,.981,.744,ink);
  B(4.702,.273,.749,5.659,.976,1.359,clear);
  for(let t of [5.003,5.269,5.47])B(t-.071,.369,.752,t+.062,.779,1.083,red);
  for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
    const x=7.213+.347*i,z=.423+.384*j;
    B(x,.681,z,x+.341,1.02,z+.378,limewash);
    B(x+.036,.624,z+.049,x+.302,.69,z+.339,[red,charcoal,teal,brass][i]);
    B(x+.074,.539,z+.085,x+.213,.641,z+.239,paper);
  }
  for(let [x,y,t]of [[4.508,.003,4.721],[8.893,.017,9.071]]){
    B(x+.018,-.091,.113,t-.018,.394,3.708,ink);
    B(x+.039,-.127,.471,t-.037,.065,3.531,patina);
  }
  for(const [u,t]of [[a,5.718],[7.077,b]]){
    B(u,.02,.095,t,.263,.423,ink);
    sideGlazing(u,t,.029,.409,2.894,iron,1,0,nPane);
  }
  B(5.687,.046,.208,5.747,1.318,2.884,ink);
  B(7.034,.033,.209,7.099,1.322,2.884,ink);
  B(5.657,-.029,.179,7.134,1.328,.245,linoleum);
  fittedDoor(5.722,7.077,1.207,.245,2.562,iron,clear,false);
  sideGlazing(5.704,7.113,1.153,2.531,2.882,iron,1);
  B(a,-.049,2.773,b,.346,3.694,charcoal);
  const l=v(a,-.049,3.685),r=v(b,-.049,3.685),p=v(a+.09,-.748,3.556),q=v(b-.089,-.748,3.556);
  quad(p,q,r,l,ink);
  B(p.x,-.774,2.473,q.x,-.687,3.558,awning);
  for(let s of [-1,1]){
    const u=s===1?r:l,t=s===1?q:p;
    const pts=[u,t,t.sub(Z.scale(1.083)),u.sub(Z.scale(.907))];
    quad(...(s===1?pts.reverse():pts),awning);
  }
  quad(v(a,.019,2.814),v(b,.019,2.814),v(q.x,-.747,2.482),v(p.x,-.747,2.482),linen);
  for(let i=0;i<=6;i++)beam(v(div(i,6,a,b),-.041,2.781),v(div(i,6,p.x,q.x),-.763,2.471),.023,.042,snow,X);
  soxPanel();
  notices();
}
function xs(w){
  const a=9.11,b=w-.152,x=(a+b)/2;
  cavity(a,b,.164,3.692,3.651,smoked,shadeLining);
  for(let t of [10.26,14.911]){
    B(t-.838,.864,.218,t+.913,1.324,1.1,sill);
    B(t-.808,.888,1.081,t+.887,1.34,1.447,nPane);
    B(t-.836,.852,1.44,t+.911,1.36,1.48,puttyMetal);
    for(let i=0;i<6;i++)B(t-.736+.279*i,.931,1.092,t-.597+.279*i,1.121,1.168,gold);
  }
  for(let q of [10.234,12.741,15.254])shopLight(q,1.992,3.373,.86,.081);
  // Recessed double entrance, two return panes and narrower eastern light.
  for(let [u,t]of [[a,11.962],[14.171,b]]){
    B(u,-.011,.117,t,.391,.551,taupe);
    sideGlazing(u,t,.029,.537,2.849,steel,1,0,nPane);
    B(u,-.051,2.734,t,.36,3.039,xsBlack);
    for(let j=0;j<3;j++)rodZ(u+.341+j*.69,.181,2.687,2.733,.043,paleLight,7);
  }
  span([11.949,.084],[12.119,.727],w=>sideGlazing(0,w,.012,.432,2.628,steel));
  span([13.604,.728],[14.211,.045],w=>sideGlazing(0,w,.016,.431,2.638,steel));
  for(let [x,y]of [[11.945,.042],[14.171,.047],[12.122,.712],[13.605,.708]]){
    B(x-.056,y-.048,.176,x+.057,y+.129,2.921,steel);
    B(x-.036,y-.064,.247,x+.034,y-.029,2.812,taupe);
  }
  B(11.981,.018,.126,14.153,.939,.261,steel);
  fittedDoor(12.121,13.607,.731,.259,2.486,steel,nPane,true);
  for(let t of [12.768,12.951])rodZ(t,.601,.693,1.963,.019,alloy,7);
  B(12.071,.633,2.43,13.674,.92,2.821,taupe);
  text('PIERCINGS TATTOOS',12.877,.614,2.588,1.391,.102,ink);
  B(11.966,.048,2.787,14.179,1.591,2.853,taupe);
  B(a-.076,-.114,2.801,w+.048,.36,3.718,xsBlack);
  B(a-.121,-.183,3.664,w+.123,.318,3.751,ink);
  piercing(x);
  text('TORONTO  MONTREAL',x,-.155,2.959,1.355,.072,brass);
  for(let [str,u]of [['TATTOOS  PIERCINGS',10.831],['FINE JEWELLERY',14.944]])text(str,u,-.142,3.015,2.357,.117,gold);
  for(let z of [4.028,5.613]){
    B(15.851,-.583,z-.046,15.939,.138,z+.048,cable);
  }
  B(15.741,-.717,3.711,16.013,-.193,5.888,ink);
  for(let s of [-1,1]){
    for(let i=0;i<7;i++)inscription('TATTOOS'[i],v(15.877+s*.152,-.444,5.683-.282*i),Y.scale(s),Z,.159,.185,snow);
  }
  for(let i=0;i<4;i++)B(14.672,-.435+i*.112,.652,16.381,-.366+i*.112,.705,walnut);
  for(let t of [14.932,16.269])for(let s of [-1,1])beam(v(t,-.259+s*.187,.219),v(t,-.259-s*.15,.653),.054,.053,iron);
  utility(9.027,-.187,.218);
}
const shadeLining=new M(0x3f3431,.0218);
function eastUpper(w){
  const panes=[[1.327,.551,4.344,6.469],[3.123,.541,4.327,6.451],
    [5.823,.689,3.922,6.614],[7.776,.683,3.919,6.632],
    [10.378,.528,4.056,6.401],[12.254,.513,4.062,6.428],[14.427,.515,4.067,6.419]];
  let left=0;
  for(let [i,[x,r,z,h]]of panes.entries()){
    const wall=i<2?darkRed:i<4?paleBrick:creamLime;
    const trim=i<2?brown:i<4?patina:iron;
    const a=x-r,b=x+r;
    if(i===2||i===4){
      const t=i===2?4.56:9.021;
      B(left,.002,3.681,t,.381,7.507,i===2?darkRed:paleBrick);
      left=t;
    }
    B(left,.002,3.673,a,.378,7.515,wall);
    B(a,.002,3.683,b,.374,z,wall);
    B(a,.002,h,b,.372,7.521,wall);
    sash(x,z,h,r*2,trim,i===2||i===3?1:2,.584,tea,.089,i<2?linen:smoked);
    archedHead(x,r+.047,h,.106,.166,h+.336,.033,wall,wall,11,null);
    B(a-.123,-.104,z-.091,b+.121,.224,z+.01,i<2?darkRed:i<4?forest:ash);
    for(let s of [-1,1])B(x+s*(r+.027)-.051,-.049,z-.024,x+s*(r+.027)+.051,.174,h+.05,trim);
    left=b;
  }
  B(left,.001,3.716,w,.338,7.509,creamLime);
  for(let [a,b,m,l]of [[.004,4.579,darkRed,leadCap],[4.579,9.041,paleBrick,patina],[9.041,w,creamLime,ink]]){
    B(a,-.057,3.651,b,.265,3.768,m);
    B(a,-.149,3.711,b,.248,3.803,l);
    B(a,-.039,6.832,b,.318,7.222,m);
    B(a,-.141,7.208,b,.428,7.409,l);
    B(a,-.269,7.381,b,.39,7.532,l);
    for(let x=a+.136;x<b-.069;x+=.306)B(x-.061,-.216,7.084,x+.067,.088,7.294,l);
  }
  rainpipe(8.957,-.164,3.724,7.508,.048,patina);
}
function eastRoof(){
  const w=16.664,z=7.511,h=10.45;
  for(let k=0;k<16;k++){
    const p=i=>v(0,.275*i/16,z+(h-z)*i/16);
    const a=p(k),b=p(k+1),d=X.scale(w);
    quad(a,a.add(d),b.add(d),b,k%3===0?coke:deck);
    beam(a,a.add(d),.042,.042,lead,Z);
  }
  const roof=(x,y)=>10.53-.003767*(x-8.16)-.050387*y;
  const points=[[0,.263],[16.678,.263],[16.593,10.689],[10.294,11.276],[.045,11.028]];
  pitch(points,[8.16,0,10.53,-.003767,-.050387],7.31,brownRed,deck);
  for(let x of [0,4.558,9.021,w-.033]){
    const m=x<2?umber:x<6?brown:x<11?paleBrick:creamLime;
    const D=x>15?10.768:11.008;
    const a=v(x,.012,roof(x,.012)+.19),b=v(x,D,roof(x,D)+.18);
    beam(a,b,.289,.152,m,Z);
    beam(a.add(Z.scale(.126)),b.add(Z.scale(.126)),.077,.211,leadCap,Z);
  }
  flasher(4.944,6.626,10.182,10.913,.152);
  flasher(10.137,6.553,10.156,10.972,.145);
  for(let x of [11.018,13.747])glassWell(x,4.331,10.179,1.394,1.78,.298,2,lead,nPane);
}
function roofKnix(){
  const plane=[425.928,-1425.125,6.8049,.001315,-.028792];
  const curb=arcShop.map(([x,y],i)=>[x+(i===1||i===2?-.057:.047),y+(i<2?.051:-.049)]);
  pitch(curb,plane,6.315,umber,deck);
  rim(arcShop,6.814,7.023,.153,brown);
  rim(arcShop,7.016,7.084,.198,lead);
  glassWell(425.033,-1425.884,6.704,1.917,3.731,.727,3,whiteMetal,nPane);
  flasher(429.133,-1429.243,6.905,7.689,.151);
  flasher(428.999,-1428.923,6.902,7.788,.144);
  flasher(422.896,-1419.631,6.638,7.134,.113);
  B(421.726,-1428.632,6.823,422.079,-1427.393,7.169,coke);
}
function tealRoof(){
  // The pitched roof is supported on the inside face of the front and
  // lane parapets. Retain the setback of the east wing and the jog.
  const curb=tealShop.map(([x,y],i)=>[x+(i===0||i===5?.056:i!==4?-.063:0),y+(i<2?.063:i>2?-.055:0)]);
  pitch(curb,[437.2117,-1424.5867,7.4205,.000296,-.037327],6.884,brown,pumice);
  for(let x of [431.527,436.786,439.998])glassWell(x,-1428.262,7.476,1.352,2.011,.501,2,whiteMetal,nPane);
  airUnit(433.941,-1426.237,7.43,.946,1.397,.459,1,whiteMetal);
  airUnit(438.383,-1422.439,7.298,1.539,1.087,.562,1,sill);
  for(let [x,y,r]of [[432.682,-1422.93,.158],[437.006,-1422.836,.112],[433.94,-1418.279,.173],[436.776,-1418.472,.094]])
    flasher(x,y,7.133,7.793,r);
}
function lowRoofs(){
  const planes=[[445.1642,-1420.3514,4.075,-.000518,-.063309],
    [447.5168,-1420.8876,3.4709,-.019902,-.216851],
    [452.7792,-1420.5157,3.5551,.055793,-.198382]];
  for(let [k,p]of lowRear.entries()){
    pitch(p,planes[k],2.627,k?brown:tin,k===1?lead:deck);
    for(let i=0;i<4;i++)span(p[i],p[(i+1)%4],w=>{
      if(i===2&&k)narrowAlley(w,2.659,k===1?russet:brown,[[k===1?1.197:2.238,.51,.212,2.382]],k===1?1.197:2.238,true);
      else B(-.003,.009,.146,w+.008,.232,2.673,k?brown:tin);
    });
  }
}
function yard(){
  // The rear outshot behind the eastern bays is much lower than the
  // Queen parapet. Leave the surface of the yard open outside the survey.
  for(let [p,q,walls,h]of [[arcShop[2],arcShop[3],russet,6.914],[arcShop[3],arcShop[4],darkRed,6.914],
    [arcShop[4],arcShop[5],brown,6.913],[arcShop[5],arcShop[0],brown,6.914],[tealShop[2],tealShop[3],brown,7.343],
    [tealShop[3],tealShop[4],sandA,7.329],[tealShop[4],tealShop[5],brownRed,7.311],[tealShop[5],tealShop[0],brown,7.311],
    [tealShop[1],tealShop[2],brown,7.316],[slateShop[2],slateShop[3],brown,7.441],
    [slateShop[3],slateShop[4],brown,7.428],[slateShop[4],slateShop[5],brown,7.397],
    [slateShop[5],slateShop[0],brown,7.394]]){
    span(p,q,w=>{
      if(p===arcShop[2])narrowAlley(w,h,walls,[[1.29,.61,4.317,5.892],[3.839,.538,.242,2.491],[6.397,.661,4.328,5.909]],3.839,true);
      else if(p===tealShop[3])narrowAlley(w,h,walls,[[1.048,.558,.248,2.443],[2.317,.472,4.079,5.803],[4.217,.509,4.076,5.776]],1.048,true);
      else if(p===tealShop[4])narrowAlley(w,h,walls,[[1.073,.466,4.065,5.978],[3.146,.512,.226,2.539],[4.607,.479,4.293,5.972],[6.919,.499,4.272,5.972]],3.146,true);
      else if(p===slateShop[4])narrowAlley(w,h,walls,[[1.527,.532,.193,2.566],[3.013,.51,4.309,5.81],[6.324,.423,4.177,5.842],[8.948,.492,4.313,5.878]],1.527,true);
      else B(0,.004,.127,w,.311,h,walls);
    });
  }
  for(let [x,y]of metersBehindQueen){
    B(x-.279,y-.146,.411,x+.273,y+.189,1.432,tin);
    B(x-.214,y+.176,.577,x+.197,y+.212,1.341,steel);
    B(x-.256,y+.197,1.249,x+.284,y+.243,1.329,lead);
    for(let t of [x-.203,x+.118])rodZ(t,y+.126,1.403,3.483,.029,lead,7);
  }
}
export function queenShops(){
  group('294 Queen W / Knix · arched shop windows, lamps and roof well');
  span(arcShop[0],arcShop[1],knix);
  roofKnix();
  group('292–290 Queen W / teal bays · Specs, Dozy, Rogers and Fido');
  span(tealShop[0],tealShop[1],w=>{heritageTerrace(w);entablature(w);specs();dozy();rogers(w);});
  tealRoof();
  group('288–282 Queen W / Exotic Snax, Great Canadian Sox and XS');
  span(slateShop[0],slateShop[1],w=>{exotic();sox();xs(w);eastUpper(w);eastRoof();});
  group('Queen W / service courts and rear entrances behind 282–294');
  yard();
  lowRoofs();
}
