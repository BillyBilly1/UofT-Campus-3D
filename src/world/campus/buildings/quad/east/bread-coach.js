// Converted coach house on the south side of Breadalbane, behind nos.
// 526 and 528. HCD 119, heritage report 239495 fig 6, T139480 and
// leaf-off 2024. Fascia, paired upper lights, tripartite lower window
// and dark entry read in the north photo. Lane openings are estimates.
import { B,M,X,Y,Z,v,face,panel,rod,span,place,plate,group,grille,iron,zinc,
  lead,ash,cream,brass,oak } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { coachHouse } from './breadalbane-site.js';
import { elevation,sash,roomLight,cooler,exhaust } from './assembly.js';
import { studio,slats } from './suites.js';
import { hopper,lowerSash,narrow,rainPipe,services,conduit,steelDoor,roofMembrane,
  red,back,light,coal } from './st-luke-craft.js';
const stone=new M(0x958c82,.0214),sand=new M(0xa19686,.0216),ashlar=new M(0x746557,.0216);
const white=new M(0xe1dcd1,.32),trim=new M(0xcac3b9,.0216),dark=new M(0x292826,.36);
const west=new M(0x827165,.0215),wing=new M(0x96755c,.0231),tar=new M(0x514b48,.0219);
const panes=sash([.5],white,[.5],[0,.196,.743]),small=sash([.25,.5,.75],white,[.333,.662]);
const z=7.082;
function french(fit,l,r,b,t,frame,inside){
  roomLight(fit,l,r,b,t,{frame,back,contents:inside,depth:1.764,set:.157,glass:light,trim});
  for(const x of [l,r]){
    B(x-.064,-.043,b-.114,x+.067,.194,t+.112,trim);
    B(x-.039,-.081,b-.018,x+.042,.147,t+.039,white);
  }
  B(l-.078,-.056,t-.028,r+.074,.192,t+.156,trim);
  B(l-.013,-.084,t-.044,r+.013,.107,t+.03,white);
  B(l-.132,-.164,b-.121,r+.121,.198,b+.017,trim);
  B(l-.148,-.182,b-.071,r+.15,.174,b+.022,white);
  B(l-.054,-.044,b-.221,r+.059,.099,b-.104,sand);
}
function front(w,fit){
  const l=1.22,r=2.327,a=3.208,b=5.171,p=.123,s=3.602;
  for(const [u,v] of [[0,l],[r,a],[b,w]])B(u,.004,p,v,.147,s,stone);
  B(l,.005,2.834,r,.144,s,stone);
  B(a,.001,p,b,.126,.914,sand);
  B(a,.012,2.889,b,.141,s,stone);
  const d=(b-a-.139)/3;
  for(let i=0;i<3;i++){
    const x=a+.022+i*(d+.055);
    french(fit,x,x+d,.911,2.894,i===1?panes:small,i===0?studio:slats);
  }
  B(l-.107,.109,.15,r+.102,.194,2.849,dark);
  B(l-.086,-.166,.159,r+.078,.337,.311,ashlar);
  B(l-.071,-.212,.156,r+.067,.347,.284,trim);
  for(const x of [l,r])B(x-.082,-.087,.253,x+.076,.177,2.889,trim);
  B(l-.107,-.094,2.819,r+.103,.179,2.928,white);
  for(const x of [l+.104,r-.11])B(x-.049,.051,.431,x+.048,.141,2.411,iron);
  B(l+.111,.052,.394,r-.109,.161,.518,iron);
  B(l+.097,.043,2.345,r-.12,.136,2.453,iron);
  B(l+.179,.019,.509,r-.15,.127,.623,dark);
  B(l+.177,.073,.621,r-.144,.118,1.103,lead);
  panel(l+.216,r-.177,.056,.686,1.071,dark);
  B(l+.123,.064,1.199,r-.127,.122,2.379,back);
  panel(l+.139,r-.144,.051,1.218,2.349,light);
  panel(l+.061,r-.057,.049,2.486,2.783,light);
  for(const x of [l+.329,r-.33])B(x-.019,.027,2.486,x+.018,.054,2.783,iron);
  rod(v(r-.144,.009,.987),v(r-.144,.015,1.439),.021,brass,6);
  for(const t of [1.023,1.38])rod(v(r-.144,.109,t),v(r-.144,.011,t),.016,brass,6);
  for(const x of [.85,2.702]){
    B(x-.102,-.104,1.694,x+.102,.043,1.985,dark);
    B(x-.089,-.181,1.728,x+.08,-.086,1.934,ivory);
    B(x-.117,-.214,1.923,x+.121,-.071,1.998,iron);
  }
  B(l+.339,.019,2.548,l+.763,.055,2.73,dark);
  label('7',l+.563,.009,2.561,.126,.159,cream);
  for(const [u,v]of [[0,l-.061],[r+.051,w]])B(u,-.037,.146,v,.159,.491,ashlar);
  for(const [b,t,r,m]of [[3.027,3.152,.079,sand],[3.145,3.268,.176,trim],
    [3.261,3.374,.241,white],[3.363,3.422,.204,ash]])B(-.022,-r,b,w+.036,.165,t,m);
  const windows=[[1.216,2.508],[3.688,4.994]];
  let last=0;
  for(const [l,r]of windows){
    panel(last,l,0,s,z,stone);
    panel(l,r,0,s,4.227,stone);
    french(fit,l,r,4.227,5.696,small,l<2?studio:slats);
    panel(l,r,0,5.696,z,stone);
    B((l+r)*.5-.044,-.062,4.204,(l+r)*.5+.045,.177,5.721,white);
    last=r;
  }
  panel(last,w,0,s,z,stone);
  B(.009,-.072,6.878,w-.013,.252,z+.157,sand);
  B(.017,-.099,z+.084,w-.011,.26,z+.221,trim);
  B(-.042,-.138,z+.216,w+.072,.265,z+.284,zinc);
  for(const x of [.271,w-.272]){
    B(x-.238,-.049,.201,x+.235,.32,z+.527,sand);
    B(x-.191,-.113,.467,x+.193,.041,2.969,stone);
    B(x-.197,-.114,3.487,x+.198,.017,z+.137,stone);
    for(const [t,d,u,m]of [[.143,.133,.398,ashlar],[2.907,.178,.147,trim],
      [3.049,.212,.217,trim],[3.207,.287,.163,white],[z+.321,.178,.173,trim],
      [z+.479,.215,.148,white]])B(x-.262,-d,t,x+.279,.33,t+u,m);
  }
  // Low pipe and brackets set back behind the stepped white parapet.
  for(const x of [.793,2.277,3.698,5.169])B(x-.031,.361,z,x+.037,.42,z+.771,iron);
  rod(v(.793,.393,z+.737),v(5.186,.393,z+.737),.047,iron,7);
}
function side(w,fit){
  panel(0,w,0,.082,3.567,west);
  steelDoor(w-1.261,1.024,2.479,.238,dark,true);
  B(.057,-.049,.183,w-.207,.217,.522,ashlar);
  B(1.124,-.072,.736,3.039,.173,2.651,wing);
  B(1.066,-.097,2.613,3.103,.161,2.771,sand);
  B(3.218,-.082,.729,4.322,.103,2.318,west);
  grille(3.31,4.213,-.123,1.719,2.189,lead);
  services(5.822,1.312,.417);
  const a=2.11,b=3.217;
  panel(0,a,0,3.567,z,west);
  panel(a,b,0,3.567,4.303,west);
  lowerSash(fit,(a+b)/2,b-a,4.304,5.659,hopper,ashlar,slats);
  panel(a,b,0,5.659,z,west);panel(b,w,0,3.567,z,west);
  B(a-.091,-.071,5.617,b+.082,.074,5.793,sand);
  for(const i of [.338,4.683,w-.212]){
    B(i-.131,-.106,.137,i+.144,.186,z+.098,west);
    B(i-.101,-.123,5.891,i+.12,.31,6.173,wing);
  }
  B(.121,-.13,3.072,w-.099,.127,3.244,wall);
  B(.132,-.142,3.198,.884,.18,3.347,trim);
  B(.082,-.116,z-.349,w,.183,z+.251,west);
  B(.039,-.138,z+.213,w+.051,.218,z+.341,ash);
  rainPipe(w-.523,.426,z);
  rainPipe(1.046,.391,z);
}
const wall=new M(0x776661,.0216);
function courtyard(w,fit){
  let last=0;
  for(const [u,d,h]of [[1.067,.478,5.631],[3.719,.466,5.766],[6.775,.609,5.729]]){
    const a=u-d,b=u+d;
    panel(last,a,0,3.273,z,stone);
    panel(a,b,0,3.273,4.201,stone);
    french(fit,a,b,4.201,h,panes,studio);
    panel(a,b,0,h,z,stone);
    last=b;
  }
  panel(last,w,0,3.273,z,stone);
  B(0,.023,.088,w,.199,3.276,stone);
  steelDoor(1.147,1.104,2.477,.234,iron,true);
  B(2.255,-.177,.181,3.314,.179,2.784,sand);
  B(2.321,-.189,.249,3.248,.123,2.671,dark);
  grille(2.503,3.049,-.212,1.684,2.414,lead);
  grille(5.476,6.956,-.142,2.174,2.818,iron);
  services(w-1.851,1.462,.363);
  for(const t of [2.956,3.486])B(.041,-.118,t,w,.236,t+.106,sand);
  B(-.048,-.057,z-.123,w+.112,.193,z+.226,trim);
  B(-.066,-.106,z+.211,w+.146,.241,z+.292,ash);
  rainPipe(w-.223,.459,z);
  for(const x of [3.858,4.333])rod(v(x,-.084,.159),v(x,-.084,3.172),.033,zinc,6);
}
export function coach(){
  group('布雷德奥尔本街七号马车房 · Former coach house, 7 Breadalbane Street');
  const [a,b,c,d]=coachHouse;
  elevation(b,c,front);
  elevation(c,d,side);
  elevation(a,b,courtyard);
  span(d,a,w=>{
    B(-.004,.006,.096,w,.197,z+.373,west);
    B(-.038,-.049,z+.322,w+.079,.229,z+.474,ash);
  });
  roofMembrane(coachHouse,z,tar);
  const t=8.24;
  B(1519.448,-125.703,z-.053,1521.71,-118.594,t,coal);
  B(1519.36,-125.841,t-.067,1521.817,-118.454,t+.058,lead);
  B(1519.499,-125.717,t+.044,1521.683,-118.572,t+.102,tar);
  B(1519.553,-119.044,t+.104,1521.464,-118.693,t+.169,tin);
  for(const y of [-119.233,-121.176,-123.174,-125.427])B(1519.491,y,t+.092,1521.773,y+.051,t+.134,lead);
  cooler(1516.99,-125.741,z,1.454,1.437,.704,1);
  exhaust(1517.469,-121.914,z,.421,.912);
  conduit(1517.939,-122.114,1519.619,-122.114,z+.233,.106);
  conduit(1519.084,-124.892,1519.11,-123.012,z+.228,.083);
  B(1516.662,-122.333,z,1517.968,-121.744,z+.157,ash);
  B(1518.592,-117.951,z+.069,1519.511,-117.62,z+.217,lead);
}
const tin=new M(0xa09792,.42);
