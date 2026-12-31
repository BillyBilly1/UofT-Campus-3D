// Queen-bound east storefronts observed in 184:1515, 1519, 1522,
// 1529, 1533 and 1541. Store identities and finishes come from the
// dated walk. Shelf locations behind the first fixtures are estimates.
import {
 B,M,v,tri,quad,strip,span,bay,pole,tube,type,TAU,elm,teak,white,steel,
 aluminium,brass,nickel,gasket,led,emitter,z,roof,warm,ivory,linen,chalk,
 whiteLight,lamp,wall,shell,clear,film,red,paper,plum,sky,blue,sapphire,
 dark,coal,stone,brassDark,gold,silver,oak,walnut,taupe,peach,olive,
 violet,face,pane,word,track,cube,stack,hanging,railRack,litShelf,
} from './display.js';
import {group,slab,curtain,plate} from './construction.js';
import {eastLine,eBreak,eastEnd} from './rotunda-plan.js';
const midnight=new M(0x202126,.395),warmBlack=new M(0x362927,.423),
  gunmetal=new M(0x46474a,.407),bone=new M(0xf6eedc,.351),
  blueblack=new M(0x151922,.388),pearl=new M(0xead7a9,.469),
  cognac=new M(0x8a4527,.358),cork=new M(0xc5976a,.0218),
  hoarfrost=new M(0xdbd8cd,.39),redwood=new M(0x895943,.0217),
  yellowwood=new M(0x9c7951,.0218),soot=new M(0x2f221d,.0218),
  rouge=new M(0x893646,.386),rust=new M(0xaa7950,.352),
  asphalt=new M(0x373638,.41),iron=new M(0x4c4542,.491),
  timberA=new M(0x674e40,.0217),timberB=new M(0x60483b,.0217),
  timberC=new M(0x6e5747,.0217),timberD=new M(0x755a4b,.0217),
  inlay=new M(0x90857b,.0217),lower=new M(0x37312f,.0213);
function shoe(f,x,d,h,m,sole,flip=1){
  // Edge-on silhouette, separate heel, toe, upper, throat and laces.
  const p=(u,j,y=0)=>f.p(x+u*flip,d+y,h+j);
  const outline=[[-.144,.053],[-.14,.108],[-.046,.087],[.044,.066],[.126,.052],[.151,.025],[.049,.019],[-.109,.025]];
  for(let i=1;i<outline.length;i++){
    const a=outline[i-1],b=outline[i],D=i===5?.071:.091;
    const A=p(...a),B=p(...b),C=p(...b,D),E=p(...a,D),t=p(0,.041),u=p(0,.04,.081);
    if(flip===1){tri(t,B,A,m);tri(u,E,C,m);quad(A,B,C,E,m)}
    else{tri(t,A,B,m);tri(u,C,E,m);quad(A,E,C,B,m)}
  }
  f.box(x-.122,d+.004,h,x+.13,d+.093,h+.024,sole);
  for(let i=0;i<3;i++){
    const u=-.014+.022*i,t=.083-i*.007;
    tube(p(u,t-.027,-.006),p(u-.019,t+.003,.04),.0045,sole,5);
  }
}
function coleHaan(){
  const [a,b]=face(true,-1349.459,-1343.372),f=bay(a,b),w=f.n,c=w*.5;
  f.box(-.034,0,z-.015,w+.061,5.781,z+.047,warmBlack);
  f.box(.019,5.481,z+.041,w+.021,5.783,roof,redwood);
  f.box(0,.077,3.848,w,5.593,roof,linen);
  f.box(.036,-.074,3.113,w,.422,roof,midnight);
  for(let k=0;k<2;k++){
    const x=k?w-.186:0;
    f.box(x,.073,z,x+.223,5.654,roof,linen);
  }
  for(const [l,r]of [[0,c-1.172],[c-1.116,c+1.111],[c+1.167,w]]){
    f.box(l,-.101,3.159,r,-.017,4.109,blueblack);
    for(const y of [3.192,3.97]){
      f.box(l+.022,-.146,y,r-.014,-.027,y+.077,asphalt);
      f.box(l+.028,-.173,y+.044,r-.02,-.051,y+.068,gunmetal);
    }
    f.box(l+.083,-.136,3.374,r-.096,-.041,3.875,midnight);
    for(const p of [l+.05,r-.107])f.box(p,-.135,3.247,p+.068,-.08,4.004,asphalt);
  }
  word(a,b,'COLE HAAN',c,-.232,3.603,1.993,.241,ivory,2,.09,stone);
  for(const m of [-1,1]){
    const s=c+m*1.134;
    f.box(s-.159,-.136,z,s+.161,.347,3.196,midnight);
    for(let k=0;k<2;k++){
      const u=k===0?.17:1.749,h=k===0?1.119:2.653;
      f.box(s-.136,-.16,z+u,s+.136,-.055,z+h,asphalt);
      f.box(s-.113,-.18,z+u+.036,s+.104,-.11,z+h-.034,blueblack);
    }
    f.box(s-.148,-.159,1.72,s+.155,.069,2.139,gunmetal);
    word(a,b,'CH',s,-.201,1.942,.218,.141,bone,1,.049);
    f.box(s-.191,-.182,z,s+.191,.177,z+.153,gunmetal);
    const x=m===1?c+1.344:.18,r=m===1?w-.117:c-1.347;
    pane(f,x,r,.069,z+.263,3.188);
    f.box(x-.057,-.056,z-.012,r+.041,.417,z+.245,midnight);
    f.box(x-.074,-.103,z+.206,r+.079,.188,z+.28,gunmetal);
    f.box(x+.017,.298,z+.084,r-.019,1.761,z+.315,shell);
    for(let j=0;j<4;j++){
      const d=.329+j*.274;
      f.box(x+.063,d,z+.306,r-.058,d+.273,z+.456+j*.194,j%2?stone:ivory);
      for(let k=0;k<3;k++){
        const p=x+.276+k*.431;
        shoe(f,p,d+.042,z+.464+j*.194,[cognac,gasket,walnut,warmBlack][(k+j)%4],j%2?brassDark:paper,m);
      }
    }
    track(f,x+.106,r-.126,.491,3.624,3,warm,.047);
    f.box(x+.044,1.763,z+.084,r-.071,1.837,3.756,cork);
    f.box(x+.2,1.716,2.201,r-.218,1.793,3.266,butter);
    // Paneled inner door folded back into its reveal.
    f.box(s-m*.236,.073,z+.043,s-m*.217+.028,1.041,3.166,midnight);
    f.box(s-.076,.941,z+.051,s+.032,1.051,3.054,warmBlack);
  }
  for(let j=0;j<5;j++){
    const u=.62+.53*j;
    f.box(.237,4.968,u,w-.216,5.457,u+.064,walnut);
    f.box(.257,5.461,u+.031,w-.238,5.5,u+.449,peach);
    f.box(.291,5.017,u+.423,w-.216,5.084,u+.469,warm);
    for(let k=0;k<10;k++)shoe(f,.581+k*.55,5.054,u+.074,(j+k)%4===0?linen:(k%2?cognac:coal),oak);
  }
  f.box(c-.841,2.681,z+.027,c+.834,3.419,z+.746,oak);
  f.box(c-.908,2.613,z+.71,c+.889,3.436,z+.81,stone);
  for(let j=0;j<4;j++)shoe(f,c-.667+j*.461,2.879,z+.817,j%2?midnight:cognac,paper);
  track(f,.37,w-.25,2.431,3.713,6);
  emitter(f.p(c,1.593,3.611),4.719,4.335,0xffdaaa,4);
}
const butter=new M(0xf7d399,.463);
function littleBurgundy(){
  const [a,b]=face(true,-1355.554,-1349.459),f=bay(a,b),w=f.n;
  const c=1.884;
  f.box(0,0,z-.072,w,5.844,z+.04,redwood);
  f.box(0,5.718,z+.039,w,5.853,roof,burgundy);
  f.box(0,.017,3.783,w,5.739,roof,ivory);
  for(const x of [0,w-.14]){
    f.box(x,.046,z+.026,x+.147,5.702,roof,chalk);
    f.box(x-.027,-.057,z,x+.18,.123,roof,steel);
  }
  for(const [l,r]of [[.184,.731],[3.458,w-.145]]){
    pane(f,l,r,.067,z+.067,3.679);
    f.box(l,-.061,z,r,.216,z+.181,pewter);
    f.box(l-.021,.051,z,l+.036,.122,3.746,coal);
  }
  f.box(.641,-.128,3.117,3.682,.247,3.99,lamp);
  word(a,b,'LITTLE',2.257,-.179,3.722,1.643,.322,coal,3,.047);
  word(a,b,'BURGUNDY',2.221,-.184,3.369,2.451,.326,coal,3,.046);
  for(const x of [.747,3.378]){
    f.box(x-.049,-.189,z+.023,x+.067,.443,3.192,aluminium);
    f.box(x+.027,-.176,z+.104,x+.038,.368,3.117,film);
    for(const u of [.844,1.633])f.box(x-.074,-.237,u,x+.127,.093,u+.03,steel);
  }
  f.box(3.861,.459,z+.069,w-.299,1.464,z+.342,linen);
  f.box(3.973,1.269,z+.31,w-.353,1.478,z+2.378,burgundy);
  for(let j=0;j<5;j++){
    const h=z+.36+.367*j;
    f.box(4.034,.731,h,w-.394,1.333,h+.072,ivory);
    for(let k=0;k<3;k++){
      const x=4.271+k*.56;
      shoe(f,x,.779,h+.072,[navy,red,gasket,sky,chalk][(j+k)%5],ivory,-1);
    }
  }
  for(let j=0;j<6;j++)for(let k=0;k<9;k++){
    f.box(3.914+k*.225,1.177,2.809+j*.111,4.148+k*.225,1.274,2.933+j*.111,
      (k+j)%2?chalk:onyx);
  }
  for(let k=0;k<6;k++){
    const x=.219+.934*k;
    for(let i=0;i<6;i++){
      const h=z+.384+.323*i;
      f.box(x,5.173,h,x+.899,5.698,h+.05,chalk);
      shoe(f,x+.28,5.247,h+.052,[chalk,ink,olive][(k+i)%3],chalk,-1);
      shoe(f,x+.65,5.33,h+.058,[chalk,rouge,stone,navy][(k*2+i)%4],midnight);
    }
  }
  track(f,.23,w-.189,.643,3.671,8,led,.043);
  track(f,.167,w-.324,4.264,3.671,8,led,.052);
  emitter(f.p(2.005,.972,3.478),5.413,4.326,0xfef2de,4);
}
const burgundy=new M(0x82323b,.344),navy=new M(0x142455,.342),ink=new M(0x222024,.378),
  onyx=new M(0x18181a,.372),pewter=new M(0x6b7074,.441);
function abercrombie(){
  const [a,b]=face(true,eBreak,-1355.554),f=bay(a,b),w=f.n;
  f.box(.024,.032,z-.042,w,6.211,z+.068,soot);
  f.box(.013,.025,3.592,w,6.257,roof,onyx);
  f.box(0,5.987,z,w,6.246,3.763,redwood);
  for(const x of [0,w-.117])f.box(x,.029,z+.031,x+.127,6.227,roof,soot);
  for(const [l,r]of [[.026,5.642],[12.696,w]]){
    f.box(l,.015,z,r,.593,roof,redwood);
    for(let k=0;k<18;k++){
      const u=z-.023+k*.245;
      const c=[timberA,timberB,timberC,timberD,timberA,timberC,timberB][(31*k+2)%7];
      const t=l+(r-l)*(((k+4)*5)%12)/12;
      for(const [g,h]of [[l,t],[t,r]])if(h-g>.055)
       f.box(g+.007,-.019,u,h-.005,.034,u+.239,c);
    }
    f.box(l,-.048,z,r,.06,z+.077,onyx);
  }
  word(a,b,'Abercrombie',3.467,-.081,2.902,3.786,.562,pearl,3,.062,gold);
  word(a,b,'& Fitch',4.081,-.082,2.301,2.507,.494,pearl,3,.063,gold);
  for(const x of [5.612,12.511]){
    f.box(x-.024,-.163,z,x+.166,.541,3.793,ebony);
    f.box(x-.06,-.191,z,x+.073,.156,z+.175,onyx);
  }
  f.box(5.576,-.162,3.477,12.787,.512,3.902,ebony);
  const center=w-2.513,head=2.235;
  f.box(center-1.911,-.096,z,center+1.92,.219,3.909,onyx);
  const p=(r,u,t)=>f.p(center+r*Math.cos(u),t,head+r*Math.sin(u));
  for(let i=0;i<40;i++){
    const a=TAU*i/40,b=TAU*(i+1)/40;
    tri(p(0,a,-.329),p(1.328,a,-.329),p(1.328,b,-.329),warmBlack);
    quad(p(1.332,a,-.321),p(1.367,a,-.321),p(1.367,b,-.321),p(1.332,b,-.321),warm);
    quad(p(1.37,a,-.111),p(1.37,b,-.111),p(1.37,b,-.339),p(1.37,a,-.339),copper);
    for(const r of [.919,1.163]){
      quad(p(r,a,-.339),p(r+.014,a,-.339),p(r+.014,b,-.339),p(r,b,-.339),gold);
    }
  }
  word(a,b,'A&F',center,-.506,head,1.976,.832,brassDark,1,.167,gold);
  const cover=bay([eastLine(eBreak),eBreak],eastEnd);
  cover.box(-.073,.058,z-.039,cover.n,.499,roof+.037,soot);
  for(let k=0;k<23;k++){
    const u=z+k*.189;
    cover.box(0,.011,u,cover.n,.122,u+.177,[warmBlack,redwood,soot,inlay][k%4]);
  }
  for(let k=-2;k<14;k++){
    const P=u=>cover.p(k*.793+u*.426,-.012,z+u);
    const start=Math.max(0,-k*.793/.426),end=Math.min(4.274,(cover.n-k*.793)/.426);
    if(end>start)tube(P(start),P(end),.013,lower,5);
  }
  for(let j=0;j<4;j++){
    const x=.323+j*4.475;
    railRack(f,x,4.997,3.883,2.494,j%2?[linen,ivory,olive,cognac]:[ink,navy,redwood],'coat',8);
    track(f,x,x+3.877,4.607,3.448,5,warm,.046);
  }
  for(let j=0;j<3;j++){
    const l=6.013+j*2.182;
    f.box(l,2.341,z+.056,l+1.763,3.137,z+.681,soot);
    f.box(l-.06,2.299,z+.668,l+1.826,3.236,z+.731,redwood);
    for(let i=0;i<4;i++)stack(f,l+.063+i*.427,2.465,z+.738,1+(i+3*j)%4,.377,[olive,navy,linen,iris]);
  }
  track(f,5.796,12.579,1.164,3.452,9,warm,.036);
  emitter(f.p(9.068,2.253,3.257),6.143,3.479,0xfcd8ac,4);
}
const copper=new M(0x956746,.462),ebony=new M(0x211815,.0217),iris=new M(0x5b4867,.356);
export function eastShops(){
  group('CF • Cole Haan, Little Burgundy and inset shoe racks');
  coleHaan();littleBurgundy();
  group('CF • Abercrombie and Fitch diagonal return');
  abercrombie();
}

