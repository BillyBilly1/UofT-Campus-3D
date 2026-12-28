// 558 Yonge. The JLL photographs show the north entrance and four
// black-screened windows. Earlier photos show the south green lights,
// fluting and black plinth continuous over the two ground-floor tenants.
import { B,M,v,X,Y,Z,face,quad,rod,tri,panel,group,span,place,plate,ash,iron,lead,
  brass,cream,zinc,oak,emitter,grille } from '../../axis-north/fabric.js';
import { fronts } from '../../yonge-mid/plan.js';
import { ivory,enamel,label } from '../../yonge-mid/finishes.js';
import { coping,cooler,exhaust,elevation,sash,roomLight } from './assembly.js';
import { cashier } from './bay-interiors.js';
import { back,lowerSash,glass,light,steelDoor,services,rainPipe,workshop,duct,
  fittedShop,creamBrick,paving,conduit } from './st-luke-craft.js';
const creamTile=new M(0xbea789,.0216),cut=new M(0xa49077,.0216),plinth=new M(0x282622,.394);
const mortar=new M(0x857361,.472),dark=new M(0x14161a,.373),brand=new M(0x365bb6,1.151);
const bright=new M(0x72b646,.392),salad=new M(0x75904c,.334),salmon=new M(0xe6946b,.363);
const rubber=new M(0x363932,.36),steel=new M(0xb5b4a3,.446),roof=new M(0xc1b9aa,.0214);
const mint=new M(0x567864,-7),green=new M(0x667962,.37926),blue=new M(0x709ece,1.187);
const paper=new M(0xe7e0c9,.302),tablet=new M(0xa1d4bf,.37936);
const frame=sash([],mortar,[]),zRoof=8.321;
function screen(x,n){
  const z=5.868,y=.079,size=.426;
  const path=(p,c=cream,l=.031)=>{
    const at=([a,b])=>v(x+a*size,y,z+b*size);
    for(let i=1;i<p.length;i++)rod(at(p[i-1]),at(p[i]),l,c,5);
  };
  if(n===0){
    for(let i=0;i<4;i++)rod(v(x,.092,z+.088-.067*i),v(x,.041,z+.088-.067*i),.192-i*.046,cream,10);
    path([[-.411,1],[.241,1],[.374,.771],[.266,.457],[-.322,.457],[-.447,.771],[-.411,1]]);
    path([[-.206,-.453],[.383,-.453],[0,-1.1],[-.206,-.453]]);
  }
  if(n===1){
    path([[.288,1.268],[-.349,1.268],[-.349,.622],[.251,.622],[.251,.176],[-.15,.176]]);
    path([[-.426,-.169],[0,-.589],[.426,-.169]]);
  }
  if(n===2){
    B(x-.156,.093,5.381,x+.163,.127,6.303,tablet);
    rod(v(x,.091,6.278),v(x,.073,6.278),.13,tablet,12);
    for(const t of [-.089,0,.089])panel(x+t-.013,x+t+.016,.062,5.651,6.151,dark);
    panel(x-.131,x+.132,.051,5.966,5.995,dark);
  }
  if(n===3){
    path([[-.354,1.092],[.351,.447]]);
    path([[.351,1.092],[-.354,.447]]);
    path([[.401,-.141],[-.39,-.141],[-.39,-.944],[.401,-.944]]);
  }
}
function deco(w,fit){
  const split=8.141,t=7.992;
  // Eight deep vertical slots puncture paired bays. The grooved stone
  // changes rhythm at the narrower bay over the computer lounge.
  const windows=[
    [1.139,.694],[3.077,.708],[5.021,.723],[6.972,.709],
    [9.071,.683],[10.617,.711],[12.224,.719],[13.854,.721],
  ];
  let prev=0;
  for(const [i,[x,d]]of windows.entries()){
    const l=x-d*.5,r=x+d*.5,low=4.284,high=6.592;
    panel(prev,l,0,3.762,t,mortar);
    for(const b of [3.78,4.398,5.134,5.884,6.594,7.312]){
      const top=b===3.78?4.389:b===4.398?5.122:b===7.312?7.917:b+.699;
      B(prev+.011,-.038,b,l-.011,.128,top,creamTile);
    }
    B(l,-.038,3.761,r,.144,low,creamTile);
    B(l,-.038,high,r,.144,t,creamTile);
    roomLight(fit,l,r,low,high,{frame,set:.138,glass:i<4?mint:glass,trim:cut,
      depth:2.911,back:i<4?green:back});
    if(i>3){
      panel(l+.017,r-.017,.103,low+.027,high-.023,dark);
      screen(x,i-4);
    }else{
      B(l+.019,1.963,5.101,r-.021,2.736,5.179,lead);
      B(x-.027,2.128,5.157,x+.017,2.231,5.566,dark);
      B(x-.269,2.091,5.433,x+.266,2.149,5.849,dark);
      panel(x-.243,x+.243,2.087,5.466,5.817,tablet);
    }
    for(const a of [-.181,0,.181]){
      B(x+a-.031,-.054,6.738,x+a+.031,-.032,7.613,cut);
      B(x+a+.026,-.061,6.727,x+a+.044,-.032,7.621,mortar);
      B(x+a-.025,-.057,3.939,x+a+.034,-.031,4.177,cut);
    }
    B(l-.028,-.077,high-.014,r+.031,.092,high+.052,cut);
    B(l-.026,-.149,low-.054,r+.024,.113,low,cut);
    prev=r;
  }
  B(prev,-.038,3.734,w,.104,t,creamTile);
  for(const x of [.096,split,w-.105]){
    B(x-.095,-.112,.147,x+.109,.217,7.931,creamTile);
    B(x-.117,-.162,.147,x+.129,.226,.659,plinth);
    for(let z=.711;z<7.78;z+=.751)panel(x-.091,x+.104,-.119,z,z+.021,mortar);
  }
  B(.091,-.028,7.911,w-.098,.197,zRoof+.083,creamTile);
  for(const [z,d]of [[7.673,.081],[7.821,.119],[7.953,.16],[8.062,.196]]){
    B(.008,-d,z,w-.008,.171,z+.079,cut);
    B(.009,-d-.013,z+.074,w-.011,.183,z+.118,creamTile);
  }
  for(const x of [.397,3.886,7.727,8.559,13.978]){
    rod(v(x,-.072,7.531),v(x,-.441,7.493),.026,lead,6);
    B(x-.107,-.499,7.392,x+.115,-.341,7.522,steel);
    B(x-.096,-.493,7.376,x+.108,-.366,7.396,ivory);
  }
  B(3.879,-.301,4.562,4.052,-.073,6.218,dark);
  B(3.905,-.334,4.706,4.024,-.278,5.951,rubber);
}
function produce(fine){
  B(-.436,0,0,.436,.641,.429,oak);
  for(const k of [0,1,2]){
    const z=.38+.293*k,d=.12+.137*k;
    const tone=[salad,salmon,enamel.gold][k];
    B(-.474,d,z,.472,d+.411,z+.108,rubber);
    if(fine){
      for(let i=0;i<5;i++){
        const u=-.341+.173*i;
        rod(v(u,d+.197,z+.088),v(u,d+.197,z+.227),.074,tone,8,.083);
        rod(v(u,d+.197,z+.221),v(u,d+.197,z+.256),.039,salad,5);
      }
      B(-.142,d-.064,z+.023,.147,d+.041,z+.126,paper);
    }else panel(-.394,.39,d+.076,z+.092,z+.246,tone);
  }
}
function market(w,fit){
  const g=fronts.find(f=>f.name==='Galleria Express'&&f.s===-1);
  fittedShop(g,w,3.368);
  // Made-to-fit metal letters, red express tag and paired green/blue leaves.
  B(.202,-.061,3.328,w-.182,.151,3.826,creamTile);
  B(.171,-.081,2.956,w-.182,.032,3.337,plinth);
  B(.184,-.091,2.92,w-.184,.053,2.991,zinc);
  label('Galleria',2.596,-.203,3.446,4.547,.557,ivory);
  label('Galleria',2.603,-.221,3.458,4.473,.526,brand);
  label('EXPRESS',6.164,-.201,3.557,2.773,.278,bright);
  B(5.507,-.173,3.199,w-.478,-.061,3.475,enamel.red);
  label('SUPERMARKET',6.522,-.188,3.229,1.84,.131,ivory);
  const leaf=(x,z,s,m)=>{
    const p=v(x,-.189,z),q=v(x+s*.582,-.206,z+.39);
    const c=p.add(q).scale(.5);
    const a=c.add(v(-s*.084,0,.138)),b=c.add(v(s*.113,0,-.119));
    if(s>0)quad(p,b,q,a,m);else quad(q,b,p,a,m);
  };
  leaf(3.5,4.073,-1,bright);
  leaf(3.557,4.062,1,brand);
  B(.284,-.199,2.713,1.469,-.064,3.259,paper);
  label('MOMS',.876,-.22,2.974,.939,.181,enamel.red);
  label('KITCHEN',.867,-.216,2.794,1.038,.134,dark);
  for(const [u,p]of [[.587,bright],[1.262,paper],[4.909,blue],[5.783,paper]]){
    B(u-.273,.085,1.611,u+.289,.112,2.011,p);
    panel(u-.171,u+.198,.077,1.756,1.819,plinth);
  }
  for(const x of [.622,1.551,4.771,5.699,6.644,7.579])fit(produce,x,.422,.246,.87,.959,31);
  B(3.722,2.31,.221,4.941,3.562,1.061,oak);
  cashier(4.277,2.874,1.074);
  for(const y of [1.204,2.669,4.457]){
    B(.319,y,3.071,w-.417,y+.151,3.132,ivory);
    for(const x of [.826,w-.846])rod(v(x,y,3.143),v(x,y,3.554),.017,zinc,6);
  }
}
function gaming(w) {
  const f=fronts.find(f=>f.name==='Invictus'&&f.s===-1);
  fittedShop(f,w);
  B(.059,-.275,3.151,2.298,-.163,3.883,dark);
  label('INVICTUS',1.15,-.289,3.52,2.074,.199,ivory);
  label('GAME STATION',1.136,-.296,3.259,1.798,.122,paper);
  B(2.331,-.309,3.062,4.461,-.203,3.822,enamel.red);
  B(4.484,-.309,3.062,w-.121,-.203,3.822,enamel.navy);
  for(const [x,name,sub]of [[3.401,'PERFUMES','WHOLESALE'],[5.531,'CELLULAR','SALES AND REPAIR']]){
    label(name,x,-.323,3.433,1.924,.227,ivory);
    label(sub,x,-.326,3.173,1.724,.112,paper);
  }
  B(2.757,.041,1.486,4.212,.147,1.748,enamel.orange);
  label('PREPAID',3.46,.024,1.543,1.21,.112,ivory);
  B(5.366,.052,1.294,6.197,.122,1.962,paper);
  for(const x of [5.547,5.791,6.031])B(x-.083,.023,1.515,x+.086,.084,1.837,blue);
  B(3.406,.083,1.863,4.326,.124,2.241,dark);
  label('OPEN',3.881,.061,1.963,.776,.152,new M(0x9dcee9,1.67));
  B(w-.3,-.231,.127,w-.039,.168,3.811,creamTile);
  for(let z=.61;z<3.81;z+=.562)panel(w-.294,w-.046,-.236,z,z+.02,mortar);
}
function rear(w,fit){
  const skin=new M(0x958776,.0231);
  B(.001,.039,.149,w,.209,4.271,skin);
  B(.106,-.033,.16,w-.113,.131,.685,paving);
  steelDoor(1.027,1.196,2.618,.296,rubber,true);
  steelDoor(4.771,1.079,2.641,.287,lead);
  services(2.463,1.404);
  grille(2.994,4.008,-.127,1.317,2.597,lead);
  B(7.137,-.064,.192,11.516,.022,3.857,dark);
  B(7.356,-.081,.221,11.319,.027,3.676,steel);
  for(let z=.336;z<3.676;z+=.172)panel(7.375,11.29,-.091,z,z+.017,lead);
  for(const x of [7.201,11.45]){
    B(x-.096,-.143,.146,x+.109,.036,3.791,lead);
    rod(v(x,-.418,.141),v(x,-.418,1.231),.087,enamel.gold,8);
    rod(v(x,-.418,1.002),v(x,-.418,1.113),.092,rubber,8);
  }
  B(6.966,-.788,3.817,11.797,.044,3.949,steel);
  B(7.47,-.667,3.777,11.039,-.581,3.828,ivory);
  grille(12.281,w-.486,-.127,1.019,3.119,steel);
  let last=0;
  for(const x of [1.716,4.971,8.254,11.622]){
    panel(last,x-1.112,0,4.271,zRoof,skin);
    panel(x-1.112,x+1.112,0,4.271,5.162,skin);
    lowerSash(fit,x,2.224,5.162,6.891,workshop,ash);
    panel(x-1.112,x+1.112,0,6.891,zRoof,skin);
    B(x-1.189,-.071,6.889,x+1.182,.042,7.098,paving);
    last=x+1.112;
  }
  panel(last,w,0,4.271,zRoof,skin);
  for(const u of [6.673,13.889])rainPipe(u,.618,zRoof,-.158);
  grille(12.967,14.237,-.182,4.849,6.631,lead);
}
export function wellesleyMarket() {
  group('央街五五八号超市和网咖 · Galleria and Invictus Game Station, 558 Yonge');
  const north=[1551.503,-14.91],south=[1551.361,-29.701],joint=[1551.439,-21.559];
  const west=[1521.448,-29.722],corner=[1521.592,-14.91];
  elevation(south,joint,market);
  span(joint,north,gaming);
  elevation(south,north,deco);
  elevation(corner,west,rear);
  span(north,corner,w=>panel(0,w,.014,.101,zRoof,creamBrick));
  span(west,south,w=>panel(0,w,.021,.133,zRoof,creamBrick));
  span([1551.472,-14.918],[1552.507,-14.918],w=>{
    B(0,-.027,.119,w,.098,7.649,creamBrick);
    for(let z=.392;z<7.607;z+=.309)B(w-.294,-.061,z,w,.051,z+.14,creamBrick);
  });
  const h=zRoof;
  coping([south,north,corner,west],h,creamTile,roof,.143);
  for(const x of [1525.804,1531.031,1535.933,1540.94,1545.027,1550.051])
    B(x,-29.468,h,x+.043,-15.164,h+.025,steel);
  cooler(1523.193,-25.588,h,1.777,2.823,.989,1);
  cooler(1529.226,-29.303,h,2.107,2.147,.847,1);
  cooler(1543.606,-24.884,h,2.196,2.201,.961,1);
  cooler(1545.399,-21.773,h,1.933,2.211,.843,1);
  B(1524.273,-21.623,h+.014,1530.214,-19.923,h+.721,ash);
  for(let i=0;i<4;i++)exhaust(1525.14+1.317*i,-20.779,h+.717,.527,.128);
  duct([[1523.069,-18.556],[1524.286,-18.556],[1524.286,-20.414]],h+.096,.549,.377);
  duct([[1524.296,-23.184],[1524.296,-21.551]],h+.066,.393,.462);
  duct([[1544.407,-22.997],[1544.407,-20.37],[1545.539,-20.37]],h+.037,.531,.377);
  conduit(1546.687,-21.617,1546.687,-28.757,h+.158);
  conduit(1546.687,-28.757,1531.106,-28.757,h+.151);
  for(const [x,y]of [[1528.991,-24.852],[1538.63,-28.661],[1538.901,-22.661],[1544.063,-17.132]])
    exhaust(x,y,h,.224,.53);
}
