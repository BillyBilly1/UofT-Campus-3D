// 480–482 Yonge. The surviving three-storey brick wall has straight
// heads above segmental arches, roll-ended corner stones, a recessed
// lozenge of pierced brick and two separate ranks of stone brackets.
import { B,M,v,X,Y,Z,tri,quad,face,plate,rod,group,glazing,span,panel,emitter,iron,brass,cream,lead,zinc,ash,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { merchant,twoDoors,clockSouth } from './immix-site.js';
const pink=new M(0xa65043,.0231),oxide=new M(0x963f37,.0231),sun=new M(0xb65c48,.0231);
const red=new M(0x934335,.0231),shade=new M(0x6c322e,.0231),caulk=new M(0x673931,.0216);
const carved=new M(0xbda896,.0216),dressed=new M(0xd6c0a9,.0216),sill=new M(0x9c8977,.0216);
const soft=new M(0xddcfb4,.0214),bronze=new M(0x463e39,.434),blue=new M(0x566065,.436);
const surround=new M(0x49545a,.0218),trim=new M(0x606b70,.417),casework=new M(0x3b4549,.0218);
const milk=new M(0xe1dbc8,.413),bone=new M(0xbdad96,.439),lock=new M(0x302f32,.443);
const liner=new M(0x9c9287,.0214),ivory=new M(0xeee2c7,.0214),velvet=new M(0x80674c,.3794);
const warm=new M(0xedd6a9,1.29),print=new M(0xfce7c9,1.39),black=new M(0x272728,.396);
const shop=glazing(-8),window=glazing(-7);
function segment(x0,r,z,rise,y,depth,course,m){
  const n=19,R=(r*r+rise*rise)/(2*rise),a=Math.atan2(r,R-rise);
  const p=(k,d,u)=>v(x0+(R+d)*Math.sin(-a+2*a*k/n),u,z+rise-R+(R+d)*Math.cos(-a+2*a*k/n));
  for(let i=0;i<n;i++){
    const q=p(i,0,y),s=p(i+1,0,y),t=p(i+1,course,y),b=p(i,course,y);
    quad(q,s,t,b,m);
    quad(b,t,p(i+1,course,depth),p(i,course,depth),m);
    quad(s,q,p(i,0,depth),p(i+1,0,depth),m);
  }
}
function scroll(fine){
  // Segmental crown with a rounded key and the inner pair of
  // scalloped glazing bars. Local origin is the springing line.
  segment(0,.563,0,.211,-.137,.159,.207,carved);
  for(const x of [-.236,.236])segment(x,.231,-.176,.148,.097,.146,.026,milk);
  B(-.118,-.194,.208,.11,.054,.472,carved);
  rod(v(0,-.169,.457),v(0,-.216,.457),.126,dressed,13);
  if(!fine)return;
  segment(0,.568,-.011,.217,-.157,.149,.033,sill);
  segment(0,.718,.096,.27,-.146,.084,.047,dressed);
  for(const s of [-1,1]){
    rod(v(s*.059,-.236,.212),v(s*.118,-.219,.437),.017,dressed,5);
    rod(v(s*.028,-.241,.263),v(s*.078,-.235,.421),.014,sill,5);
  }
  rod(v(0,-.206,.451),v(0,-.228,.451),.077,sill,14);
  rod(v(0,-.228,.451),v(0,-.246,.451),.039,dressed,12);
}
function rebate(fine){
  B(-.563,.082,-.006,-.466,.203,2.039,bone);
  B(.461,.072,-.005,.548,.203,2.044,bone);
  for(const x of [-.478,0,.477])B(x-.023,.067,0,x+.023,.164,1.992,milk);
  for(const h of [.038,.982,1.956])B(-.51,.054,h-.027,.51,.168,h+.033,milk);
  if(!fine)return;
  for(const x of [-.474,0,.475])B(x-.011,.046,.043,x+.008,.078,1.931,dressed);
  B(-.447,.042,.946,.451,.091,.962,carved);
  for(const x of [-.441,.437])B(x-.024,.035,.927,x+.021,.14,.993,bronze);
}
function opening(fit,x,lower){
  const z=lower?4.808:8.652,t=lower?6.604:10.681,l=x-.553,r=x+.553;
  B(l-.091,.003,z,l+.042,2.477,t+.096,sill);
  B(r-.039,.008,z,r+.092,2.451,t+.089,carved);
  B(l-.139,-.082,z-.036,r+.136,2.454,z+.033,carved);
  B(l,1.869,z,r,1.939,t+.141,lower?velvet:soft);
  B(l-.02,.159,t-.102,r+.009,2.441,t+.063,ivory);
  B(l+.09,1.231,t-.121,r-.09,1.316,t-.069,lower?bone:warm);
  if(lower){
    B(l+.163,.894,z+.019,r-.161,1.027,z+.518,blue);
    B(l+.137,.831,z+.481,r-.121,1.249,z+.573,oak);
  }else for(let j=0;j<9;j++){
    const p=l+.073+j*.118;
    B(p-.063,.961,z+.061,p+.018,1.031,t-.036,j%2?bone:soft);
  }
  panel(l+.029,r-.033,.115,z+.026,t,window);
  fit(rebate,x,0,z,1,(t-z)/1.986,52);
  for(const s of [-1,1]){
    const u=x+s*.641;
    B(u-.091,-.087,z-.084,u+.092,.196,t+.078,carved);
    B(u-.117,-.131,z-.064,u+.118,.161,z+.132,dressed);
    B(u-.133,-.127,t-.201,u+.128,.169,t+.152,carved);
    B(u-.096,-.096,z+.081,u+.086,-.068,t-.152,dressed);
  }
  B(x-.774,-.147,z-.176,x+.781,.214,z-.048,sill);
  B(x-.754,-.184,z-.119,x+.758,.231,z+.012,carved);
  if(lower){
    // Arched transom. The reveal follows the inside curve, leaving
    // the centre spring and fanlight free of opaque masonry.
    const V=k=>v(x+.552*k/9,.006,t+.213*(1-(k/9)**2));
    for(let i=-9;i<9;i++){
      const a=V(i),b=V(i+1);
      quad(a,b,v(b.x,.006,7.121),v(a.x,.006,7.121),pink);
      quad(a,a.add(Y.scale(.393)),b.add(Y.scale(.393)),b,carved);
      tri(v(x,.122,t-.008),v(a.x,.122,a.z),v(b.x,.122,b.z),window);
    }
    B(x-.021,.064,t-.1,x+.019,.141,t+.194,milk);
    fit(scroll,x,0,t,1,1,68);
  }else{
    B(l-.216,-.131,t-.017,r+.209,.194,t+.279,carved);
    B(l-.193,-.153,t-.026,r+.189,.152,t+.019,sill);
  }
}
function quoin(fine){
  B(0,-.101,0,.544,.101,.29,carved);
  B(-.023,-.131,.006,.312,.336,.301,sill);
  B(-.031,-.139,.018,.298,.299,.294,carved);
  rod(v(.541,.039,.144),v(.541,-.11,.144),.138,carved,10);
  if(!fine)return;
  rod(v(.556,-.107,.144),v(.556,-.135,.144),.043,dressed,9);
  rod(v(.551,-.131,.144),v(.551,-.144,.144),.019,sill,9);
  B(.027,-.139,.282,.489,-.103,.297,dressed);
}
function cornice(fine){
  B(-.067,-.377,0,.075,.139,.607,sill);
  B(-.092,-.464,.449,.089,.142,.638,carved);
  B(-.122,-.573,.561,.123,.119,.686,dressed);
  B(-.062,-.406,.041,.059,-.231,.269,carved);
  if(fine){
    rod(v(-.039,-.396,.078),v(.043,-.396,.078),.052,dressed,8);
    rod(v(-.053,-.406,.361),v(.059,-.406,.361),.081,dressed,10);
    B(-.124,-.552,.529,.132,-.256,.572,sill);
  }
}
function front(w,fit){
  const centres=[2.021,4.496,6.998];
  for(const [z,h]of [[4.52,4.808],[7.115,8.652],[10.656,12.373]])panel(0,w,.006,z,h,pink);
  for(const bottom of [true,false]){
    let q=0;
    const z=bottom?4.807:8.651,t=bottom?7.123:10.669;
    for(const x of centres){
      panel(q,x-.549,.004,z,t,pink);
      opening(fit,x,bottom);
      q=x+.551;
    }
    panel(q,w,.003,z,t,pink);
  }
  for(let j=0;j<11;j++){
    const z=4.667+j*.648;
    for(const s of [1,-1]){
      const x=s===1?0:w;
      B(x-.018,-.055,z-.317,x+.027,.212,z+.274,sill);
      B(Math.min(x,x+s*.309),-.062,z-.302,Math.max(x,x+s*.312),.073,z-.012,carved);
      // Mirror with a signed coordinate only in the outer return.
      if(s===1)fit(quoin,x,0,z,1,1,61);
      else{
        B(x-.557,-.097,z,x+.012,.116,z+.289,carved);
        B(x-.301,-.131,z+.01,x+.026,.302,z+.302,carved);
        rod(v(x-.554,.023,z+.144),v(x-.554,-.113,z+.144),.143,carved,11);
        rod(v(x-.556,-.111,z+.146),v(x-.556,-.142,z+.146),.032,sill,8);
      }
    }
  }
  B(-.039,-.114,7.454,w+.046,.107,7.523,sill);
  B(-.055,-.149,7.511,w+.041,.161,7.551,dressed);
  B(-.022,-.124,11.566,w+.034,.156,11.667,oxide);
  B(3.288,-.133,11.623,5.769,.177,12.313,red);
  B(3.797,-.159,11.747,5.243,.137,12.241,shade);
  for(let j=0;j<4;j++)B(3.773,-.199,11.751+j*.147,5.263,.093,11.808+j*.147,sun);
  for(let j=0;j<11;j++){
    const x=3.778+j*.143;
    B(x-.027,-.201,11.757,x+.031,.073,12.243,sun);
  }
  for(const a of [.104,5.803]){
    for(let j=0;j<6;j++)fit(cornice,a+j*.621,0,11.656,1,1,69);
    for(let j=0;j<5;j++)for(let k=0;k<4;k++){
      const u=a+.119+j*.621,z=11.76+k*.13;
      const start=u+(k%2===0?.114:0);
      B(start,-.192-k*.031,z,start+.194,.062,z+.122,oxide);
      if(k%2!==0)B(start+.218,-.192-k*.031,z,start+.389,.062,z+.122,sun);
    }
  }
  B(-.037,-.334,12.239,w+.039,.287,12.377,red);
  B(-.053,-.591,12.303,w+.058,.355,12.369,carved);
  B(-.069,-.839,12.351,w+.069,.343,12.431,sill);
  B(-.076,-.856,12.416,w+.077,.417,12.463,dressed);
}
function wallLamp(x,h,dir=1){
  B(x-.071,-.239,h-.123,x+.079,-.147,h+.074,black);
  B(x-.066,-.219,h-.141,x+.063,-.177,h-.119,warm);
  emitter(v(x,-.317,h-.376),1.308,5.6,0xffc481,2);
}
function pane(a,b,d,e,width,z=.231,h=3.208){
  for(const p of [a,b]){
    const y=p===a?d:e;
    B(p-.043,y-.041,z,p+.047,y+.053,h+.019,lock);
    B(p-.021,y-.067,z,p+.017,y+.006,h+.015,black);
  }
  const q=(x,y,t)=>v(x,y,t);
  for(const [start,end]of [[z,.37],[2.545,2.602],[3.123,h]]){
    quad(q(a,d-.033,start),q(b,e-.033,start),q(b,e-.033,end),q(a,d-.033,end),lock);
    quad(q(a,d-.033,end),q(b,e-.033,end),q(b,e+.089,end),q(a,d+.089,end),black);
  }
  quad(q(a,d,.361),q(b,e,.361),q(b,e,h),q(a,d,h),shop);
  if(width){
    for(const y of [.06,.118]){
      const f=v(a,d+y,z),r=v(b,e+y,z),m=Z.scale(.129);
      quad(f,r,r.add(m),f.add(m),blue);
    }
  }
}
function store(w){
  const [l,r,d]=twoDoors.bank;
  // Narrow oblique pane at left leads into a set-back lobby.
  B(.054,.026,.127,w-.029,7.624,.241,liner);
  B(.054,.137,3.154,w-.053,7.698,3.324,ivory);
  B(.247,.022,.229,.791,7.462,3.259,ivory);
  B(w-.781,.032,.221,w-.036,7.482,3.317,soft);
  B(.725,7.35,.139,w-.751,7.633,3.181,soft);
  for(let i=0;i<7;i++){
    const x=1.041+i*1.058;
    B(x,.194,.231,x+.013,7.326,.249,stoneTone);
  }
  for(const y of [1.896,3.347,5.021,6.741]){
    B(.92,y,.233,w-.878,y+.013,.249,stoneTone);
    for(const x of [1.981,4.836,7.339]){
      rod(v(x,y,3.146),v(x,y,3.071),.096,trim,12);
      rod(v(x,y,3.071),v(x,y,3.056),.082,print,12);
    }
    B(w-.841,y,.241,w-.738,y+.037,3.181,bone);
  }
  B(2.993,.083,.269,3.185,.419,3.218,lock);
  B(6.292,.066,.245,6.434,1.173,3.316,black);
  B(.969,.064,.215,3.091,.296,.476,black);
  B(6.335,.063,.211,w-.845,.291,.468,black);
  for(const [a,b,u,t]of [[.941,3.111,.109,.109],[3.144,3.874,.111,d],
    [3.874,l,d,d],[r,6.346,d,d],[6.341,6.374,d,.113],[6.401,w-.927,.109,.109]]){
    pane(a,b,u,t,true);
  }
  panel(l,r,d,.231,3.149,shop);
  for(const x of [l,r]){
    B(x-.043,d-.068,.243,x+.049,d+.039,3.124,black);
    B(x-.031,d-.089,.248,x+.034,d-.031,2.311,bronze);
  }
  B(l,d-.086,.232,r,d+.079,.319,black);
  B(l,d-.061,2.282,r,d+.069,2.371,black);
  B(l,d-.031,1.284,r,d+.04,1.334,bronze);
  B(l,d+.164,2.41,r,d+.191,3.071,bronze);
  label('480',(l+r)/2,d-.075,2.725,.595,.193,print);
  rod(v(r-.102,d-.151,.961),v(r-.102,d-.151,1.482),.024,brass,8);
  for(const z of [.984,1.458])rod(v(r-.102,d-.133,z),v(r-.102,d+.008,z),.018,brass,7);
  // During conservation the unit was vacant. The storefront photo
  // shows a white blind to the left and wrap-around interior rail.
  B(1.003,.619,.399,2.927,.643,2.527,ivory);
  B(1.009,.603,2.469,2.953,.707,2.555,soft);
  B(1.032,.592,.411,2.898,.702,.459,milk);
  for(const y of [1.466,2.731,4.349,5.889]){
    B(7.918,y,.239,8.038,y+.066,1.134,bronze);
  }
  B(7.911,1.448,1.101,8.071,6.442,1.153,oak);
  B(.828,7.281,.206,w-.779,7.451,.389,bone);
  B(4.262,7.119,.261,5.469,7.341,2.529,trim);
  B(4.336,7.067,.361,5.403,7.134,2.466,soft);
  B(5.223,7.009,1.073,5.337,7.13,1.118,brass);
  for(const [x,u]of [[-.053,.957],[w-.946,w+.046]]){
    B(x,-.137,.134,u,.339,3.367,surround);
    B(x-.027,-.182,.154,u+.021,.31,.397,bronze);
    B(x-.032,-.168,.363,u+.027,.281,.436,trim);
    B(x+.13,-.149,.521,u-.128,.183,3.116,casework);
    for(const a of [x+.129,u-.151])B(a-.021,-.161,.49,a+.023,.141,3.081,trim);
    for(const z of [.486,3.077])B(x+.112,-.176,z,u-.102,.092,z+.035,trim);
    wallLamp((x+u)/2,2.201);
  }
  B(-.061,-.176,3.136,w+.059,.289,4.532,surround);
  B(-.07,-.226,3.223,w+.068,.131,3.341,trim);
  B(-.068,-.23,3.493,w+.062,.107,3.551,blue);
  B(.047,-.211,3.573,w-.023,.105,3.629,trim);
  B(.048,-.203,4.367,w-.048,.109,4.408,trim);
  for(const x of [.079,w-.138])B(x,-.201,3.638,x+.039,.113,4.395,trim);
  B(-.101,-.247,4.463,w+.099,.197,4.556,casework);
  for(const a of [.827,4.906]){
    B(a,-.493,4.217,a+3.071,-.411,4.333,black);
    B(a+.082,-.488,4.196,a+2.991,-.441,4.223,warm);
    for(const x of [a+.077,a+2.986])B(x-.024,-.462,4.246,x+.025,-.144,4.303,black);
    emitter(v(a+1.52,-.372,3.962),1.643,5.4,0xffbc7d,2);
  }
  emitter(v(2.201,.423,2.114),2.712,17,0xffd49a,2);
  emitter(v(6.236,2.193,2.119),3.469,26,0xffce84,2);
}
const stoneTone=new M(0xb2ab9f,.0216);
function flank(w,north){
  panel(0,w,.029,.126,12.422,north?red:oxide);
  B(-.071,-.073,12.316,w+.063,.141,12.444,carved);
  B(-.033,-.088,12.409,w+.021,.217,12.501,sill);
  if(!north)return;
  B(.026,-.088,.118,.317,.224,4.573,casework);
  B(.288,-.036,.184,2.751,.131,.544,shade);
  B(.699,-.081,1.477,1.234,.072,2.217,bronze);
  B(.746,-.109,1.516,1.191,.061,2.164,lock);
  label('480',.972,-.119,2.064,.263,.071,brass);
  for(let j=0;j<11;j++){
    const z=1.571+.039*j;
    B(.781,-.114,z,1.16,-.093,z+.009,bone);
  }
  B(1.371,-.07,1.421,1.827,.052,2.218,oxide);
  label('FIRE',1.603,-.082,2.103,.352,.082,cream);
  label('ROUTE',1.603,-.082,1.959,.358,.079,cream);
  B(1.412,-.082,1.806,1.787,.066,1.849,cream);
  rod(v(2.049,-.094,.227),v(2.054,-.09,2.318),.031,lead,7);
  rod(v(2.051,-.073,2.287),v(2.349,-.074,2.288),.026,lead,7);
  B(2.062,-.137,1.431,2.413,.017,1.767,bronze);
}
export function immixBank(){
  group('央街四百八十号老商住楼 · 480–482 Yonge');
  elevation(...merchant,(w,fit)=>{front(w,fit);store(w)});
  elevation([1546.793,-268.232],merchant[0],w=>flank(w,false));
  elevation(merchant[1],[1545.49,-259.14],w=>flank(w,true));
  span([1546.921,-259.098],[1546.918,-268.219],w=>{
    panel(0,w,.023,5.127,12.41,shade);
    for(const h of [7.277,11.33])B(.066,-.136,h,w-.073,.413,h+.233,blue);
  });
}
