// Third level, heading north in the CF gallery. The tenant sequence
// uses the project walk #184, 28:41–29:56, and the separate tenant nodes
// listed in the east register. The view through each lease line is built
// in local coordinates, with the interior on +Y.
import {
  v,B,M,group,quad,tri,span,bay,slab,strip,pole,rod,tube,concrete,aluminium,
  nickel,bronze,brass,steel,white,vision,led,gasket,type,emitter,teak,elm,Dice,
  TAU,X,Y,Z,ring,plate,sides,curtain,near,
} from './construction.js';
import {terrazzo as z,shopsWest,shopsEast,upperPots,upperSeating,upperDirectory} from './eaton-plan.js';
const brassLeaf=new M(0x937945,.466);
const chalk=new M(0xdcd3c6,.0216),steelBlack=new M(0x282729,.43),dark=new M(0x18171a,.36),
  leather=new M(0x5c433a,.41),burnt=new M(0x925841,.36),sand=new M(0xbeaa8f,.39),
  blush=new M(0xd3ab8d,.327),pale=new M(0xe7d2c4,.351),shop=new M(0xa1afb1,-8.402),
  wash=new M(0x9db1bd,-8.48),rim=new M(0xf8a678,1.391),bulb=new M(0xffdeb7,1.527),
  glass=new M(0x91abaf,-7.67),steelEdge=new M(0xafb1ae,.451),rail=new M(0x665644,.497),
  elmRed=new M(0x864628,.0217),mahogany=new M(0x634634,.0217),oak=new M(0xa57454,.0218),
  slate=new M(0x595b59,.0216),ivory=new M(0xe3dfcc,.0213),tile=new M(0x8b8781,.316),
  honey=new M(0xebc49a,.38),interior=new M(0xf8daa3,.877),silver=new M(0xc7c5c1,.49),
  grey=new M(0x77777b,.317),mercer=new M(0xa39a8c,.0216),wine=new M(0x612830,.36),
  blackCotton=new M(0x353336,.334),coffee=new M(0x593725,.374),navy=new M(0x303749,.367),
  moss=new M(0x637557,.316),leaf=new M(0x798e54,.313),pine=new M(0x425d4c,.375),
  bottleGlass=new M(0x673e27,.425),bottleOlive=new M(0x526044,.41),label=new M(0xd7cec2,.344);
const tones=[sand,blush,moss,leather,coffee,ivory,blackCotton,blackCotton,dark,navy];
const box=(a,b,c,d,e,f,m)=>B(a,b,z+c,d,e,z+f,m);
const post=(x,y,l,h,r,m,n=8)=>pole(x,y,z+l,z+h,r,m,n);
const point=(x,y,h)=>v(x,y,z+h);
const beam=(x,y,h,t,d,k,r,m,n=6)=>tube(point(x,y,h),point(t,d,k),r,m,n);
function darkLine(x,y,w,d,h,b,a){
  box(x-w/2,y,h,x+w/2,y+d,b,a);
}
function shell(w,d,m,f,top=4.276){
  box(0,0,-.132,w,d,.024,f);
  box(0,d-.124,.017,w,d+.042,top+.099,m);
  box(0,.017,.016,.097,d,top+.079,m);
  box(w-.095,.014,.013,w,d,top+.08,m);
  box(0,.031,top,w,d+.041,4.452,m);
  for(let j=1;j<d/.56;j++)box(.1,j*.56,.023,w-.106,j*.56+.008,.028,f===oak?mahogany:tile);
  box(0,d-.164,.031,w,d-.104,.137,m===dark?steelBlack:slate);
}
function spot(x,y,h,r=.094){
  post(x,y,h-.017,h+.061,r,rail,10);
  post(x,y,h-.023,h-.016,r*.753,bulb,9);
}
function panel(a,b,h,k,m,y=.019){
  quad(point(a,y,h),point(b,y,h),point(b,y,k),point(a,y,k),m);
}
function vitrine(a,b,l,h,n,m=shop){
  for(let j=0;j<n;j++){
    const p=a+(b-a)*j/n,q=a+(b-a)*(j+1)/n;
    panel(p+.017,q-.018,l,h,m);
    if(j!==0)box(p-.012,-.008,l,p+.012,.087,h,steelEdge);
  }
  box(a,-.033,l-.037,b,.099,l+.049,steelBlack);
  box(a,-.037,h-.047,b,.071,h+.046,steelBlack);
  for(const t of [a,b])box(t-.046,-.051,l-.03,t+.044,.123,h+.032,steelBlack);
}
function garment(x,y,h,w,long,m,flip=1){
  // No dummies. A folded sleeve and a short collar hang from an actual
  // wire hanger. Alternate hems and lapels change the silhouette.
  const p=(t,d,c)=>point(x+t*w,y+d,h+c);
  const P=[[-.142,-.094],[-.52,-.226],[-.591,-.417],[-.414,-.459],[-.364,-.342],
    [-.355,-long],[.339,-long+.023],[.38,-.332],[.439,-.449],[.568,-.407],[.487,-.219],[.122,-.099]];
  const A=P.map(([t,b])=>p(t,-.061,b)),R=P.map(([t,b])=>p(t,.064,b));
  const centre=p(0,-.122,-.32);
  for(let i=0;i<A.length;i++){
    const j=(i+1)%A.length;
    tri(A[i],A[j],centre,m);
    quad(A[i],R[i],R[j],A[j],m);
  }
  const L=p(-.132,-.057,-.077),U=p(.138,-.057,-.076);
  tri(U,L,p(0,-.16,-.224),m===blackCotton?grey:leather);
  tube(p(-.37,0,-.184),p(0,0,-.056),.008,nickel,4);
  tube(p(0,0,-.056),p(.375,0,-.184),.008,nickel,4);
  tube(p(0,0,-.069),p(.048,0,.024),.007,nickel,4);
  tube(p(.048,0,.024),p(.119,.024,.017),.008,nickel,4);
  if(long>.932)tube(p(0,-.128,-.265),p(.031,-.072,-long+.046),.008,m===sand?leather:clothEdge,4);
  if(flip<0)tri(p(.133,-.076,-.101),p(.263,-.089,-.151),p(.018,-.128,-.309),ivory);
}
const clothEdge=new M(0x716759,.33);
function rack(a,b,y,h,n,seed,palette=tones){
  const rng=new Dice(seed),d=(b-a)/n;
  for(const x of [a,b]){
    post(x,y,.024,h+.03,.021,brushedSteel,7);
    box(x-.119,y-.148,.029,x+.121,y+.162,.058,steelBlack);
  }
  beam(a,y,h,b,y,h,.022,silver,7);
  for(let j=0;j<n;j++){
    const x=a+(j+.5)*d,k=rng.sample(-.033,.034);
    garment(x,y+k,h,Math.min(.629,d*1.243),rng.sample(.813,1.237),rng.pick(palette),j%3?-1:1);
  }
}
const brushedSteel=new M(0x828083,.472);
function bag(x,y,h,w,m,size=1){
  const r=.307*size;
  box(x-w/2,y,h,x+w/2,y+.148,h+r,m);
  box(x-w/2+.006,y-.016,h+r*.536,x+w/2-.006,y+.009,h+r-.011,m===dark?steelBlack:creamLine);
  box(x-.024,y-.021,h+r*.496,x+.024,y-.013,h+r*.694,brass);
  for(const k of [0,.099]){
    const pt=t=>point(x+.234*w*Math.cos(t),y+.028+k,h+r-.011+.091*Math.sin(t));
    for(let j=0;j<7;j++)tube(pt(j*Math.PI/7),pt((j+1)*Math.PI/7),.011,m,5);
  }
}
const creamLine=new M(0xdbb994,.388);
function warmFrame(x,y,w,h,wide=.014){
  const c=.054;
  for(const a of [x,x+w])box(a-wide,y-.014,c,a+wide,y+.019,h,rim);
  for(const b of [c,h])box(x,y-.011,b-.013,x+w,y+.016,b+.014,rim);
}
function zara(w){
  // 29:18–29:32. Two luminous returns divide the broad open entrance
  // from an individually framed window south of it.
  shell(w,5.381,chalk,ivory);
  const low=.036,h=3.454,top=4.246;
  const a=w*.482,r=w-.923;
  for(const [x,b]of [[0,.753],[a-.733,a+.013],[r-.027,w]]){
    box(x,-.088,low,b,.291,top,blackCotton);
    box(x+.038,-.109,low+.067,b-.039,-.075,top-.044,palePanel);
    warmFrame(x+.079,-.112,b-x-.159,top-.091);
    box(x,-.129,h-.018,b,.144,h+.021,steelBlack);
  }
  box(.742,-.086,h,r+.022,.271,top+.008,steelBlack);
  for(const [l,b] of [[.79,a-.779],[a+.056,r-.076]]){
    box(l,-.104,h+.053,b,.198,top-.024,palePanel);
    for(const t of [h+.079,top-.059])box(l+.011,-.127,t,b-.009,-.092,t+.016,rim);
  }
  for(const x of [.76,a-.754,a+.023,r-.039])box(x-.022,-.139,.074,x+.021,.016,top,steelBlack);
  type('ZARA',(a+r)/2,-.158,h+.322,2.013,.423,dark,3,.027);
  vitrine(.781,a-.792,.092,h-.048,4,wash);
  box(.807,.066,.029,a-.789,2.21,.18,pale);
  box(.779,2.152,.16,a-.743,2.287,3.928,blush);
  for(const [j,x]of [1.676,3.372,5.251,6.96].entries()){
    const h0=j%2?.441:.288;
    box(x-.646,.601,.18,x+.669,1.716,h0,ivory);
    garment(x,1.393,2.185,.621,j%2?1.51:1.1,[wine,navy,sand,leather][j]);
    post(x,1.42,h0,2.231,.014,rail,6);
    beam(x-.311,1.42,2.185,x+.319,1.42,2.185,.016,rail);
    bag(x+.214,.783,h0,.32,j%2?leather:dark,.83);
    spot(x,1.201,3.391);
  }
  box(a+.01,-.019,3.276,r,.894,h+.029,ivory);
  box(a+.063,.893,3.299,r-.062,5.28,3.382,honey);
  for(let i=0;i<6;i++)spot(a+.682+(r-a-1.329)*i/5,.313,3.27,.071);
  for(const t of [a+.067,r-.077]){
    box(t-.046,.439,.024,t+.047,.608,3.318,steelBlack);
    box(t-.033,.858,.024,t+.031,1.071,3.386,steelBlack);
  }
  for(let j=0;j<3;j++){
    const y=1.369+j*1.539;
    box(a+.062,y-.064,3.286,r-.042,y+.109,3.353,blush);
    for(let i=0;i<7;i++)spot(a+.52+(r-a-1.061)*i/6,y,3.277,.061);
  }
  rack(a+.533,r-.393,4.429,2.131,15,2147,[ivory,sand,sand,blackCotton,blush,wine]);
  rack(a+.385,a+2.481,2.209,1.754,5,58111);
  rack(r-1.828,r-.313,1.982,1.808,4,32716,[blush,ivory,leather]);
  box(a+2.693,2.318,.035,a+4.886,3.391,.818,sand);
  box(a+2.677,2.304,.813,a+4.894,3.406,.856,ivory);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const x=a+2.834+j*.484;
    box(x,2.736,.861+k*.061,x+.379,3.066,.918+k*.061,[pale,leather,navy,ivory][j]);
  }
  emitter(point(r-2.83,1.802,2.992),5.87,5.31,0xffc786,4);
  emitter(point(a*.494,1.052,3.11),4.036,3.388,0xfbc482,4);
}
const palePanel=new M(0xffdece,1.07);
function boss(w){
  shell(w,4.747,mahogany,oak);
  box(0,-.076,3.283,w,.443,4.239,steelBlack);
  box(0,-.106,4.182,w,.108,4.284,rail);
  for(const x of [0,.438,w*.308,w*.725,w-.486,w-.079])box(x-.046,-.09,.028,x+.038,.342,3.392,steelBlack);
  type('BOSS',w*.527,-.143,3.782,2.12,.537,led,2,.028);
  vitrine(.499,w*.297,.163,3.239,2);
  vitrine(w*.734,w-.504,.163,3.239,2);
  for(let i=0;i<6;i++){
    const x=.903+i*(w-1.804)/5;
    box(x-.634,3.957,.054,x+.62,4.192,3.336,leather);
    for(let j=0;j<5;j++){
      const a=.726+j*.498;
      box(x-.611,3.611,a,x+.62,4.041,a+.038,oak);
      box(x-.527,3.656,a-.042,x+.521,3.723,a-.009,bulb);
      if(j%2===1)bag(x,3.734,a+.041,.332,i%2?dark:coffee);
      else for(let k=0;k<3;k++)box(x-.509+k*.373,3.681,a+.047,x-.211+k*.373,3.913,a+.182,[blackCotton,navy,pale][(i+j+k)%3]);
    }
  }
  rack(.618,w*.279,1.126,2.097,6,6651,[blackCotton,navy,dark,ivory]);
  rack(w*.739,w-.688,1.111,2.093,5,7112,[sand,grey,blackCotton,coffee]);
  for(let j=0;j<4;j++){
    const y=.318+j*1.085;
    box(.332,y-.063,3.154,w-.288,y+.069,3.294,walnut);
    for(let i=0;i<8;i++)spot((i+.5)*w/8,y,3.138,.057);
  }
  box(w*.365,2.007,.027,w*.612,2.892,.737,leather);
  box(w*.36,1.971,.712,w*.615,2.928,.792,ivory);
  for(let k=0;k<3;k++)bag(w*.416+.767*k,2.29,.795,.391,k===2?leather:dark);
  box(w-.317,-.178,2.776,w-.253,.163,3.039,dark);
  box(w-.323,-.801,2.61,w-.238,-.139,3.208,dark);
  span([w-.227,-.814],[w-.227,-.145],W=>type('BOSS',W*.5,-.03,2.911,.562,.157,led,2,.016));
  emitter(point(w*.51,1.724,2.917),5.151,5.446,0xffd4a1,4);
}
const walnut=new M(0x694434,.345);
function bistro(w){
  shell(w,5.622,redBrick,coffee);
  // North return beyond the open end of Zara. A fenced dining room,
  // continuous bar with a lit back wall, and individual library lights.
  const n=12;
  box(0,-.082,3.468,w,.424,4.304,coffee);
  box(.066,-.117,4.194,w-.053,.214,4.285,brass);
  type('Trattoria Mercatto',w*.485,-.134,3.882,8.475,.46,led,0,.029);
  for(let i=0;i<n;i++){
    const a=i*w/n,b=(i+1)*w/n;
    box(a+.008,-.074,.031,a+.128,.128,3.536,rail);
    if(i<4||i>=6){
      box(a+.09,.001,.022,b-.011,.154,.304,steelBlack);
      panel(a+.109,b-.008,.294,2.416,wash);
      box(a+.109,-.049,2.417,b+.019,.165,2.481,rail);
      panel(a+.114,b-.014,2.521,3.48,glass);
    }
    for(let k=0;k<5;k++)box(a+.102,.127,2.794+k*.125,b-.002,.26,2.842+k*.125,bronze);
    const x=(a+b)/2;
    box(a+.011,3.886,.174,b-.015,4.033,2.932,leather);
    box(a+.047,3.911,2.827,b-.048,4.104,3.041,ivory);
    for(let k=0;k<4;k++){
      const h=.882+k*.467;
      box(a+.025,3.424,h,b-.022,3.969,h+.064,mahogany);
      box(a+.061,3.487,h-.061,b-.067,3.571,h-.027,bulb);
      for(let j=0;j<8;j++){
        if((i*7+j*3+k*11)%5===0)continue;
        const u=a+.148+(w/n-.27)*j/7,r=(k+i+j)%3;
        post(u,3.594,h+.067,h+.216+.043*r,.067,r?bottleOlive:bottleGlass);
        post(u,3.594,h+.199,h+.336+.026*r,.032,r?bottleOlive:bottleGlass,6);
        post(u,3.594,h+.103,h+.19,.069,r===1?label:blush);
      }
    }
    beam(x,1.197,3.031,x,1.197,4.279,.016,bronze,6);
    post(x,1.197,2.621,3.034,.121,rail,10);
    post(x,1.197,2.544,2.628,.196,bulb,13);
    if(i===4||i===5)continue;
    const y=1.243;
    box(x-.651,y-.391,.697,x+.649,y+.462,.782,oak);
    box(x-.296,y-.212,.032,x+.303,y+.32,.703,leather);
    for(const q of [-1,1]){
      const t=x+.792*q;
      box(t-.183,y-.223,.407,t+.201,y+.252,.495,chairOak);
      box(t+.183*q-.034,y-.226,.488,t+.183*q+.036,y+.246,.987,burnt);
      for(const a of [-.139,.14])for(const d of [-.173,.174])post(t+a,y+d,.027,.413,.026,rail,5);
      post(x+.343*q,y,.777,.793,.167,ivory,12);
      post(x+.343*q,y,.797,.809,.132,white,12);
      post(x+.421*q,y-.218,.782,.945,.049,glass);
    }
  }
  box(1.722,2.677,.048,w-1.311,3.403,.878,leather);
  box(1.647,2.612,.867,w-1.246,3.477,.969,oak);
  for(let i=0;i<5;i++)emitter(point(2.238+5.18*i,1.339,2.28),3.647,3.692,0xffba7d,4);
}
const redBrick=new M(0x87533e,.0231),chairOak=new M(0x8b5c41,.414);
function bottle(x,y,h,t,r,m){
  post(x,y,h,h+t*.792,r,m,8);post(x,y,h+t*.734,h+t*.961,r*.673,dark,8);
  panel(x-r*.693,x+r*.697,h+t*.211,h+t*.642,label,y-r);
  if(t>.281)box(x-.022,y-.043,h+t*.913,x+.084,y+.021,h+t,steelBlack);
}
function aesop(w){
  shell(w,3.93,mercer,slate);
  const a=w*.576;
  box(0,-.078,.023,a,.412,4.23,cast);
  box(.021,-.087,.05,a-.019,-.064,.202,concrete);
  for(let j=0;j<3;j++){
    const x=j*a/3,r=(j+1)*a/3;
    box(x+.005,-.08,1.011,r-.007,-.068,3.892,cast);
    box(x,-.086,.201,x+.006,-.075,4.179,mercer);
  }
  type('Aesop',a*.534,-.126,1.766,1.065,.243,dark,3,.019);
  box(a-.002,-.021,3.357,w,.391,4.231,cast);
  box(w-.324,-.058,.03,w,.413,3.46,cast);
  box(a+.024,.081,.034,a+.093,.46,3.411,steelBlack);
  box(a+.109,.163,3.003,w-.343,.673,3.095,steelBlack);
  panel(a+.069,w-.32,3.084,3.372,glass);
  const l=.177,r=w-.135;
  for(let i=0;i<5;i++){
    const h=.447+i*.437;
    box(l,3.155,h,r,3.695,h+.071,mahogany);
    box(l+.051,3.239,h-.021,r-.053,3.284,h+.004,bulb);
    for(let j=0;j<3;j++)for(let k=0;k<6+(i%2===0?2:0);k++){
      const x=l+.498+j*2.066+k*.155;
      bottle(x,3.299,h+.073,.267+((i+j)%2)*.046,.069,(i+j)%3?bottleGlass:bottleOlive);
    }
  }
  box(1.361,1.714,.027,a+.62,2.839,.83,cast);
  box(1.303,1.683,.829,a+.691,2.879,.923,concrete);
  for(let j=0;j<10;j++)bottle(a-1.369+j*.182,1.869,.924,.223+j%3*.038,.063,bottleGlass);
  post(a-.042,2.593,.92,1.412,.023,brass,7);
  beam(a-.044,2.593,1.411,a-.07,2.274,1.393,.023,brass);
  for(const x of [a+.382,a+1.659])spot(x,.532,3.312,.082);
  emitter(point(a+1.27,1.934,2.717),4.342,5.711,0xffdcad,4);
}
const cast=new M(0xbcb2a0,.0214);
function allsaints(w){
  shell(w,3.829,leather,oak);
  box(0,-.044,3.22,w,.362,4.228,steelBlack);
  type('ALLSAINTS',w*.503,-.097,3.698,2.947,.275,ivory,0,.027);
  const a=w*.521;
  vitrine(.107,a,.116,3.224,2,wash);
  box(.117,.106,.026,a-.052,1.331,.289,almond);
  // The cactus arrangement and offset rail are visible in the short
  // oblique frame at 29:22. Chairs and figures are intentionally absent.
  for(const [j,x]of [.421,.995,1.52,2.273,2.747].entries()){
    const h=[1.237,2.194,.671,1.632,.784][j],y=j%2?.728:.493;
    post(x,y,.248,h,.105,pine,9);
    for(let k=0;k<7;k++){
      const t=k*TAU/7;
      post(x+.105*Math.sin(t),y+.105*Math.cos(t),.305,h-.053,.014,leaf,4);
    }
    for(const d of [-1,1]){
      const H=h*.641;
      beam(x,y,H,x+d*.168,y,H+.067,.073,pine,7);
      post(x+d*.162,y,H+.039,h*(d===1?.834:.936),.066,pine);
    }
  }
  box(.161,1.464,.167,a-.024,1.541,3.243,leather);
  for(let j=0;j<6;j++)box(.302+j*.437,1.417,.291,.342+j*.437,1.477,3.223,walnut);
  rack(.452,w-.511,3.075,2.117,15,44812,[wine,blackCotton,dark,sand,navy]);
  rack(w-.991,w-.163,.839,1.984,3,55883,[leather,ivory]);
  box(a+.114,.769,.045,a+.446,.972,2.997,steelBlack);
  box(a+.231,.759,.16,a+.303,.794,2.844,bulb);
  for(const x of [.456,1.89,3.024,a+1.34,w-.581])spot(x,1.089,3.21);
  emitter(point(a+1.16,1.974,2.774),3.724,4.33,0xffc799,4);
}
const almond=new M(0xc9ad92,.0216);
function spade(w){
  shell(w,3.947,pale,ivory);
  const d=w*.568;
  box(d,-.081,.034,w,.295,4.219,pale);
  box(0,-.093,3.312,d,.464,4.216,porcelain);
  type('kate spade',d+(w-d)*.519,-.109,2.112,2.017,.28,rail,3,.033);
  type('NEW YORK',d+(w-d)*.52,-.111,1.851,.811,.113,steelBlack,2,.024);
  type('kate spade',d*.53,-.12,3.775,2.618,.387,rail,3,.039);
  vitrine(.126,d*.566,.134,3.308,1);
  box(.087,.088,.061,d*.565,1.437,.288,white);
  for(const x of [.572,1.483,2.432]){
    post(x,.677,.271,.903,.036,brass,6);
    box(x-.272,.441,.881,x+.286,.91,.943,pale);
    bag(x,.625,.944,.36,x>1.62?wine:blush);
  }
  for(let j=0;j<5;j++){
    const h=.449+j*.563;
    box(.188,3.306,h,w-.212,3.782,h+.045,brassLeaf);
    for(let k=0;k<9;k++)bag(.62+k*.917,3.401,h+.046,.327,[leather,white,wine,moss,sand][(j+2*k)%5]);
  }
  emitter(point(3.664,1.77,2.846),4.432,5.665,0xffdaa7,4);
}
const porcelain=new M(0xe7e3db,.0213);
function mackage(w){
  shell(w,3.737,dark,coffee);
  box(.01,-.101,3.183,w-.016,.298,4.266,leather);
  type('MACKAGE',w*.5,-.146,3.741,2.51,.332,led,0,.041);
  for(const x of [.098,w-.129]){
    box(x-.064,-.022,.03,x+.056,.344,3.344,brassLeaf);
    box(x-.023,-.04,.036,x+.029,.181,3.272,steelBlack);
  }
  vitrine(w*.547,w-.173,.089,3.182,1,shop);
  rack(.42,w-.477,3.059,2.422,12,512245,[leather,coffee,blackCotton,blackCotton,blush]);
  rack(w*.631,w-.449,.818,2.181,4,42336,[burnt,coffee,wine,ivory]);
  box(w*.654,1.466,.016,w-.209,1.639,3.184,steelBlack);
  box(w*.641,1.419,.197,w*.674,1.493,3.011,bulb);
  emitter(point(w*.434,1.361,2.811),3.467,4.802,0xffbe77,4);
}
function bonlook(w){
  shell(w,3.787,ivory,tile);
  box(0,-.073,3.391,w,.392,4.262,neutral);
  type('BonLook',w*.51,-.115,3.836,2.113,.336,steelBlack,3,.024);
  for(const x of [0,w-.033,w*.315,w*.661])box(x-.029,-.091,.032,x+.03,.188,3.406,brassLeaf);
  vitrine(.074,w*.306,.155,3.389,2);
  vitrine(w*.674,w-.126,.155,3.389,2);
  for(const [l,r]of [[.157,w*.297],[w*.687,w-.154],[w*.34,w*.655]]){
    const d=l>.2&&r<w-.211?2.93:.427;
    box(l,d,.026,r,d+.557,.856,almond);
    box(l-.021,d-.016,.848,r+.009,d+.587,.937,white);
    for(let i=0;i<3;i++){
      const h=1.047+i*.437;
      box(l+.051,d+.043,h,r-.038,d+.427,h+.033,silver);
      for(let j=0;j<6;j++){
        const x=l+(j+.5)*(r-l)/6,m=j%2?dark:mahogany;
        for(const a of [x-.068,x+.068])ring(point(a,d+.094,h+.133),X,Z,.051,.008,m,9);
        beam(x-.023,d+.095,h+.134,x+.023,d+.095,h+.134,.008,m,4);
      }
    }
  }
  emitter(point(w*.5,1.665,2.882),4.365,4.231,0xeaeff5,4);
}
const neutral=new M(0xcfccc5,.359);
function roots(w){
  shell(w,3.826,elmRed,oak);
  box(0,-.071,3.326,w,.369,4.242,walnut);
  type('ROOTS',w*.536,-.117,3.765,3.041,.466,ivory,2,.026);
  for(const d of [0,.338,.745,.98]){
    const x=d*w;
    box(x,-.069,.038,x+.167,.384,3.336,mahogany);
    for(let i=0;i<15;i++)box(x+.002,-.077,.128+i*.203,x+.165,.043,.141+i*.203,coffee);
  }
  for(const [l,r]of [[.233,w*.335],[w*.758,w-.291]]){
    vitrine(l,r,.122,3.312,3);
    rack(l+.346,r-.266,1.059,2.047,Math.floor((r-l)/.482),Math.floor(l*1000),[wine,moss,sand,pale,leather]);
  }
  for(let i=0;i<5;i++){
    const a=.527+i*4.088;
    box(a,2.999,.194,a+3.39,3.607,.729,leather);
    for(let j=0;j<4;j++){
      const h=.731+j*.446;
      box(a,2.936,h,a+3.397,3.688,h+.059,walnut);
      for(let k=0;k<5;k++){
        const x=a+.192+k*.644,m=[navy,grey,blush,moss,wine,blackCotton][(i+j+k)%6];
        for(let p=0;p<3;p++)box(x,3.085,h+.061+.08*p,x+.444,3.493,h+.131+.08*p,m);
      }
    }
  }
  emitter(point(w*.574,1.921,2.835),5.362,5.916,0xffc285,4);
}
export function highStreet(i,p,q,name){
  const display=[bistro,zara,boss,null,roots,bonlook,aesop,allsaints,mackage,spade][i];
  if(!display)return false;
  group('Eaton Centre • '+name+' / north upper gallery');
  span(p,q,w=>display(w));
  return true;
}
export function centralWalk(){
  group('CF Eaton Centre • white drums, bent slat benches and charcoal floor bands');
  // The glazed lateral crossing above the Zara entrance appears in
  // #184 at 29:18 and 29:24. This is an upper level, not another
  // through-route on the public third-floor tile line.
  const y0=-1214.596,y1=-1211.226;
  B(1509.427,y0,10.34,1527.957,y1,10.589,silver);
  for(const y of [y0+.018,y1-.03]){
    const side=y> -1213?-1:1;
    const a=side===1?1509.618:1527.707,b=side===1?1527.707:1509.618;
    const f=bay([a,y],[b,y]);
    f.box(0,-.043,10.297,f.n,.073,10.553,steelEdge);
    for(const h of [10.616,11.688])f.box(0,-.047,h,f.n,.089,h+.069,silver);
    for(let i=0;i<12;i++){
      const l=f.n*i/12,r=f.n*(i+1)/12;
      f.front(l+.008,r-.007,0,10.641,11.746,glass);
      f.front(r-.006,l+.009,.023,10.642,11.744,shop);
      f.box(l-.021,-.023,10.503,l+.023,.034,11.729,steelEdge);
    }
    for(const x of [1509.973,1527.318]){
      pole(x,y,8.961,10.409,.103,aluminium,9);
      tube(v(x,y,9.03),v(x+(x<1518?2.313:-2.313),y,10.382),.071,steelEdge,7);
      B(x-.411,y-.112,8.843,x+.418,y+.108,9.051,white);
    }
  }
  for(let i=0;i<14;i++){
    const x=1509.622+18.071*i/14,q=x+18.071/14;
    tube(v(x,y0,10.302),v(q,y1,10.302),.043,aluminium,6);
    tube(v(q,y0,10.301),v(x,y1,10.301),.047,white,6);
    tube(v(x,y0,10.287),v(x,y1,10.287),.037,aluminium,6);
  }
  for(const x of [1512.972,1524.478]){
    box(x,-1236.894,.012,x+.212,-1194.777,.018,slate);
    box(x+.014,-1236.894,.017,x+.034,-1194.784,.021,tile);
  }
  for(const [l,b,r,t]of upperSeating){
    const n=Math.floor((t-b)/.097);
    for(const y of [b+.04,t-.068])box(l+.124,y,.026,r-.124,y+.055,.443,steelBlack);
    for(const x of [l+.199,r-.197])box(x-.051,b+.029,.313,x+.05,t-.048,.399,steel);
    for(let j=0;j<n;j++){
      const y=b+j*(t-b)/n;
      box(l+.031,y,.411,r-.029,y+.078,.483,oak);
      for(const s of [-1,1]){
        const x=s===-1?l:r;
        box(x-.012,y,.283,x+.031,y+.079,.449,mahogany);
        beam(x+.013*s,y+.038,.437,x-.047*s,y+.038,.457,.037,oak);
      }
    }
  }
  for(const [x,y,r]of upperPots){
    post(x,y,.008,.251,r*.81,steel,25);
    rod(point(x,y,.199),point(x,y,.863),r*.963,porcelain,27,r);
    post(x,y,.831,.891,r,white,27);post(x,y,.889,.895,r-.068,coffee,25);
    const rnd=new Dice(Math.floor(x*537));
    for(let j=0;j<123;j++){
      const t=2.399963*j,k=Math.sqrt((j+.35)/125),a=x+k*.691*Math.cos(t),b=y+k*.681*Math.sin(t);
      const h=.97+.278*(1-k)+rnd.sample(.051,.182);
      const tip=point(a+.18*Math.cos(t),b+.18*Math.sin(t),h);
      const m=point(a,b,h-.076),base=point(a*.999+x*.001,b*.999+y*.001,.843);
      const p=point(a-.059*Math.sin(t),b+.059*Math.cos(t),h-.108);
      const q=point(a+.059*Math.sin(t),b-.059*Math.cos(t),h-.108);
      const c=rnd.pick([moss,leaf,pine,moss]);
      tri(base,p,m,c);tri(base,m,q,c);tri(m,p,tip,c);tri(m,tip,q,c);
      tri(base,m,p,pine);tri(base,q,m,pine);tri(m,tip,p,leaf);tri(m,q,tip,moss);
    }
  }
  const [l,b,r,t]=upperDirectory;
  // Two distinct recycling bodies and the lit wayfinder photographed
  // beside the Zara entrance, offset from the principal walking notch.
  for(let i=0;i<2;i++){
    const y=b+.067+i*.787;
    box(l+.111,y,.02,r-.101,y+.757,.932,slate);
    box(l+.082,y-.011,.921,r-.076,y+.769,.979,silver);
    box(l+.222,y+.165,.968,r-.22,y+.54,.984,steelBlack);
    for(let j=0;j<9;j++)box(l+.103,y+.043+j*.077,.119,l+.129,y+.067+j*.077,.854,nickel);
  }
  const y=t-.262;
  box(l+.037,y-.158,.019,r-.042,y+.14,1.942,white);
  box(l+.108,y-.177,.704,r-.11,y-.151,1.813,dark);
  box(l+.131,y-.191,.744,r-.134,y-.164,1.764,interior);
  box(l+.142,y-.198,1.622,r-.145,y-.188,1.75,navy);
  for(const x of [l+.226,r-.422])for(let j=0;j<4;j++){
    const h=.872+j*.187;
    box(x,y-.202,h,x+.158,y-.189,h+.103,j%2?leaf:tile);
  }
}

