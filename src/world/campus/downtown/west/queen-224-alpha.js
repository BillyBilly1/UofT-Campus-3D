// 230 Queen W. ALS frontage, May 2026 footage at 285–292 s.
// Keep the upstairs door with its frosted glass separate from the
// operating restaurant. The upper storey and north door lack frontal
// current photography and remain in the visual verification queue.
import {B,M,v,X,Y,Z,pi,tau,div,place,span,rodZ,rod,beam,frame,quad,tri,panel,
  ash,black,onyx,alloy,ivory,brass,zinc,lead,snow,clear,glass,highGlass,cream,
  fittedDoor,rainpipe,walnut,tube,text} from './craft.js';
import {sideGlazing,whiteMetal,smoked,ink,paleLight,glassLight,
  tin,cork,cavity,red,linen,glassLight as glow,shopLight} from './queen-joinery.js';
import {inscription} from './letter.js';
import {lowercase} from './queen-type.js';
const coal=new M(0x262428,.0215),iron=new M(0x2a292d,.397),stem=new M(0x423d3c,.385),
  letterbox=new M(0x15151b,.443),punch=new M(0xb81526,.321),chili=new M(0xf1263d,1.522),
  gold=new M(0xf8c142,1.464),sand=new M(0xe3a538,.385),dull=new M(0x8b8182,.393),
  night=new M(0x463bbb,1.654),blue=new M(0x283e91,.382),lobby=new M(0xafb2ad,.311),
  dot=new M(0xf06e36,1.465),smoke=new M(0x64727a,-8.365),brick=new M(0x654c3e,.0215),
  joint=new M(0x535354,.0213),meat=new M(0x9a6337,.0218),maple=new M(0x63534c,.0218);
function badge(x,y,z,r,letters){
  const p=(a,t,h=0)=>v(x+a*r,y-h,z+t*r);
  rod(p(0,0),p(0,0,.034),r,sand,40);
  rod(p(0,0,.032),p(0,0,.045),r*.972,ink,40);
  rod(p(0,0,.043),p(0,0,.051),r*.749,gold,32);
  rod(p(0,0,.049),p(0,0,.057),r*.717,punch,32);
  rod(p(0,.049,.056),p(0,.049,.063),r*.596,letterbox,28);
  const leaf=[[0,-.447],[-.482,-.173],[-.369,-.092],[-.518,.212],[-.236,.106],[-.258,.442],
    [-.109,.355],[.01,.621],[.111,.334],[.273,.456],[.227,.083],[.547,.224],
    [.379,-.079],[.457,-.159],[.087,-.413],[.046,-.578],[-.031,-.603]];
  for(let i=0;i<leaf.length;i++)tri(p(0,0,.067),p(...leaf[(i+1)%leaf.length],.067),p(...leaf[i],.067),i<8?punch:sand);
  if(letters){
    const words="ALPHA'S SHAWARMA";
    for(const [i,s]of Array.from(words).entries()){
      if(s===' ')continue;
      const a=div(i,words.length-1,-2.047,2.062);
      inscription(s,p(.857*Math.sin(a),.857*Math.cos(a),.05),
        v(Math.cos(a),0,-Math.sin(a)),v(Math.sin(a),0,Math.cos(a)),r*.119,r*.167,gold);
    }
  }
}
function barber(){
  const x=15.184,y=-.177;
  B(14.996,-.018,.189,15.277,.429,3.121,coal);
  B(13.959,.043,.213,14.074,.434,2.97,iron);
  sideGlazing(14.023,15.051,.071,2.407,2.807,iron,1,0,smoke);
  frame(14.03,15.056,.213,.237,2.451,.049,.078,alloy);
  panel(14.083,15.001,.243,.289,2.413,clear);
  B(14.062,.275,.277,15.017,.33,2.387,lobby);
  B(14.073,.182,1.089,15.012,.272,1.143,zinc);
  rodZ(14.216,.105,.922,1.462,.018,iron);
  for(const h of [.947,1.436])rod(v(14.216,.105,h),v(14.216,.243,h),.018,lead);
  text('SKYVIEW',14.541,.228,1.532,.543,.073,ink);
  text('BARBERS',14.538,.227,1.463,.381,.038,ink);
  B(14.54,.232,1.575,14.551,.236,1.751,ink);
  for(const z of [1.965,2.556]){
    B(x-.032,y,z-.035,x+.027,.043,z+.031,black);
    rodZ(x,y,z-.05,z+.053,.111,onyx,13);
    rodZ(x,y,z-.047,z-.031,.113,zinc,13);
  }
  const at=(a,z)=>v(x+.079*Math.cos(a),y+.079*Math.sin(a),z);
  for(let j=0;j<16;j++)for(let i=0;i<8;i++){
    const a=j*tau/16+i*.609,b=a+tau/16;
    const z=2.007+i*.063;
    quad(at(a,z),at(b,z),at(b+.609,z+.063),at(a+.609,z+.063),[punch,glow,blue,glow][Math.floor(j/4)]);
  }
  rodZ(x,y,2.606,2.648,.076,zinc,12);
  rodZ(x,y,2.641,2.741,.061,glassLight,13,.103);
  rodZ(x,y,2.739,2.824,.103,glassLight,13,.045);
}
function fascia(){
  B(8.954,-.041,2.847,15.244,.426,4.222,coal);
  B(9.238,-.133,2.927,15.109,.013,4.065,letterbox);
  B(9.228,-.171,2.861,15.128,.241,2.944,black);
  B(9.18,-.152,4.029,15.173,.046,4.162,iron);
  badge(10.148,-.178,3.554,.517,true);
  for(const [word,x,z,w,h,m]of [["ALPHA'S",12.925,3.693,3.964,.534,gold],
    ['SHAWARMA',11.893,3.208,1.915,.233,chili],
    ['MIDDLE EAST SHAWARMA   BBQ',13.988,3.192,1.91,.081,sand]]){
    for(let j=0;j<4;j++)text(word,x,-.149-.023*j,z,w,h,j===3?m:ink);
  }
  const x=9.145;
  B(x-.108,-.666,2.489,x+.106,.042,3.702,ink);
  B(x-.099,-.68,2.506,x+.087,-.648,3.671,punch);
  for(const k of [-1,1]){
    B(x+k*.097-.021,-.637,2.511,x+k*.097+.019,-.017,3.674,punch);
    const point=(u)=>v(x+k*.122,u,3.098);
    inscription("ALPHA'S",point(-.337+k*.138),Z.scale(-1),Y.scale(k),.987,.171,whiteMetal);
    inscription("SHAWARMA",point(-.337-k*.123),Z.scale(-1),Y.scale(k),1.104,.127,whiteMetal);
  }
  inscription('SHAWARMA',v(x,-.688,3.092),Z.scale(-1),X,.978,.118,snow);
  for(const z of [2.431,2.822]){
    B(14.962,-.18,z-.051,15.056,.043,z+.042,zinc);
    rod(v(15.011,-.163,z),v(14.918,-.236,z-.116),.044,whiteMetal,8);
  }
}
function kitchen(){
  B(9.281,.142,.127,14.067,6.355,.229,joint);
  B(9.294,.155,2.782,14.009,6.384,3.068,iron);
  B(9.342,6.153,.161,13.956,6.363,2.868,coal);
  B(13.827,.221,.131,14.042,6.319,2.856,ink);
  B(9.418,1.232,.153,9.536,6.312,2.847,smoked);
  B(10.047,3.275,.228,13.836,3.877,1.117,ash);
  B(9.974,3.161,1.09,13.885,3.911,1.169,zinc);
  B(10.061,3.223,1.171,13.833,3.239,1.577,clear);
  B(10.063,3.207,1.577,13.839,3.733,1.612,lead);
  B(10.558,4.862,.227,13.843,5.724,1.131,zinc);
  for(const [x,h]of [[11.082,1.882],[11.962,1.799]]){
    B(x-.355,5.324,1.102,x+.333,5.39,2.096,dull);
    rodZ(x,5.051,1.12,2.019,.018,alloy,6);
    rodZ(x,5.051,1.247,h,.138,meat,11,.254);
    B(x-.362,4.779,1.996,x+.331,5.491,2.207,iron);
  }
  for(let i=0;i<4;i++){
    const x=9.954+i*1.044;
    B(x-.486,3.723,2.182,x+.49,3.839,2.81,letterbox);
    B(x-.455,3.709,2.211,x+.456,3.741,2.781,i===0?chili:linen);
    for(let k=0;k<5;k++)B(x-.411,3.701,2.278+k*.071,x+.155,3.725,2.291+k*.071,i?ink:ivory);
    rodZ(x,1.376,2.769,2.802,.074,glassLight,10);
  }
  shopLight(11.968,3.445,2.797,2.775,.184,glow);
}
function exteriorMat(){
  // 184 at 288.5 s: the front mat is outside the swung glass leaf.
  // Small diagonal ribs are laid over the actual sidewalk rather than
  // being merged into the interior's higher, parallel threshold bars.
  const a=9.567,b=10.987,l=-.907,r=-.067;
  B(a,l,.211,b,r,.224,letterbox);
  for(const k of [-1,1])for(let i=0;i<50;i++){
    const u=a+i*.047;
    const t=Math.max(0,u-b),s=Math.min(r-l,u-a);
    if(s-t<.014)continue;
    const p=j=>v(u-j,k>0?l+j:r-j,.224);
    beam(p(t),p(s),.006,.009,k>0?iron:black,Z);
  }
}
function counter(){
  B(8.941,0,.096,9.429,2.755,3.116,coal);
  B(11.177,.002,.142,14.016,.237,.617,coal);
  B(9.369,.009,2.697,11.256,1.296,2.886,iron);
  B(9.424,.008,.217,9.466,1.161,2.718,iron);
  B(11.127,.034,.196,11.196,1.243,2.748,iron);
  exteriorMat();
  for(const u of [9.791,10.683]){
    rodZ(u,.176,2.657,2.707,.098,ink,14);
    rodZ(u,.176,2.65,2.661,.079,glow,14);
  }
  rodZ(9.808,.388,2.681,2.704,.069,glassLight,10);
  rodZ(10.679,.388,2.68,2.71,.069,glassLight,10);
  // West-facing leaf folded outward on the east jamb as in 184-288.5.
  frame(9.424,11.17,.028,.242,2.715,.049,.117,iron);
  sideGlazing(9.432,11.169,.038,2.449,2.71,iron,1,0,smoke);
  sideGlazing(9.452,10.204,.075,.251,2.484,black,1,0,smoke);
  span([11.149,.076],[11.227,-.843],w=>{
    sideGlazing(.002,w,.007,.257,2.453,iron,1,0,smoke);
    for(const y of [-.076,.125]){
      rodZ(w-.164,y,1.011,1.663,.019,lead,9);
      for(const z of [1.059,1.615])rod(v(w-.164,y,z),v(w-.164,.039,z),.016,tin,7);
    }
    B(.036,-.012,1.195,w-.037,.036,1.239,iron);
  });
  sideGlazing(9.514,11.17,1.164,.249,2.739,iron,2,2.461,smoke);
  rodZ(10.931,1.111,.991,1.511,.017,tin);
  for(const z of [1.039,1.463])rod(v(10.931,1.111,z),v(10.931,1.216,z),.017,tin);
  // Threshold rib mat faces the sidewalk and remains clear of the blade.
  for(let j=0;j<9;j++)B(9.518,.118+.071*j,.246,11.046,.16+.071*j,.255,black);
  sideGlazing(11.182,14.014,.079,.589,2.849,onyx,1,0,smoke);
  B(11.207,.022,.612,12.238,.081,1.299,punch);
  B(12.238,.021,.61,13.968,.081,1.301,iron);
  badge(12.548,-.009,.95,.292,true);
  B(12.917,.027,1.308,13.489,.05,1.549,red);
  lowercase('calibre',13.116,.022,1.443,.337,.087,snow,.115,.054,0,.006);
  B(13.338,.018,1.361,13.454,.034,1.49,snow);
  for(const x of [13.352,13.383,13.413])B(x,.014,1.376,x+.012,.021,1.47,red);
  text('WE DO CATERING',13.628,.014,.789,.457,.038,linen);
  text('OPEN',13.482,.118,2.39,.621,.149,chili,-.091);
  const ring=Array.from({length:26},(_,i)=>v(13.482+.431*Math.cos(tau*i/25),.123,2.39+.201*Math.sin(tau*i/25)));
  tube(ring,.011,night,5);
  // Two-color leaf silhouette on the lower glass, not an applied image.
  tube([[0,-.2],[-.267,.014],[-.207,.036],[-.259,.196],[-.073,.124],[.004,.28],[.087,.133],
    [.25,.197],[.189,.022],[.25,-.013],[0,-.2],[.004,-.279]].map(([x,z])=>v(13.255+x,.015,.953+z)),.008,cream,6);
  barber();fascia();kitchen();
}
function upper(){
  B(8.944,.003,4.147,9.399,3.702,8.843,coal);
  B(14.896,.003,4.154,15.273,3.827,8.878,coal);
  B(9.343,.002,4.141,15.107,.341,4.284,coal);
  B(9.371,.012,7.707,14.994,.371,8.987,coal);
  B(8.929,-.073,8.748,15.277,.339,9.171,iron);
  B(8.915,-.207,9.092,15.303,.329,9.26,stem);
  B(8.946,-.146,8.674,15.267,.318,8.748,black);
  sideGlazing(9.346,14.947,.022,4.224,7.789,iron,4,6.799,smoke);
  B(9.393,.319,4.114,14.966,4.126,4.278,ink);
  B(9.39,.347,7.692,14.958,4.176,7.891,dull);
  B(9.357,4.082,4.22,15.036,4.421,7.856,stem);
  for(const x of [9.844,11.339,12.917,14.356]){
    rodZ(x,.789,7.671,7.702,.067,glow,9);
    B(x-.551,1.895,4.258,x+.567,2.453,5.07,walnut);
    B(x-.4,2.334,5.059,x+.533,2.433,6.184,iron);
    B(x-.354,2.314,5.128,x+.471,2.351,6.117,glass);
  }
  B(8.94,.193,2.927,15.242,5.606,4.116,ink);
}
export function alphaShop(){
  place(v(0,-1.086),X,()=>{counter();upper();});
  B(8.95,5.037,.107,15.248,36.402,7.626,brick);
  B(9.052,2.812,4.162,15.201,5.194,7.691,coal);
  B(14.916,-.68,.202,15.274,5.185,7.708,coal);
  B(15.154,3.222,.176,15.274,35.489,7.698,brick);
  B(15.183,12.188,2.669,15.299,34.877,2.862,joint);
  place(v(15.228,36.394),X.scale(-1),()=>{
    B(.012,-.028,.127,6.044,.246,.364,joint);
    B(.04,-.092,2.816,5.992,.037,2.887,lead);
    frame(.827,2.029,-.125,.131,2.46,.067,.145,onyx);
    B(.891,-.069,.148,1.972,.128,2.407,stem);
    B(1.671,-.16,1.081,1.821,-.044,1.126,zinc);
    for(let j=0;j<5;j++)B(.974,-.094,.528+.086*j,1.849,-.059,.559+.086*j,coal);
    B(2.778,-.114,1.73,4.976,.015,2.564,stem);
    for(let j=0;j<8;j++)B(2.827,-.142,1.764+j*.093,4.881,-.094,1.808+j*.093,iron);
    for(const x of [2.023,4.352]){
      frame(x-.626,x+.629,-.091,4.822,6.452,.073,.154,stem);
      B(x-.561,-.065,4.873,x+.591,-.018,6.41,ink);
      panel(x-.561,x+.561,-.084,4.872,6.414,smoke);
      B(x-.023,-.101,4.866,x+.027,.017,6.422,stem);
      B(x-.704,-.174,4.769,x+.709,.016,4.884,joint);
    }
    rainpipe(5.552,-.106,.387,7.814,.052,tin);
    B(5.316,-.127,7.713,5.727,.22,8.263,tin);
  });
}
