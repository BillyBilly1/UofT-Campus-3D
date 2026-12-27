// South side between Lippincott and Loretto Lane. Street photographs,
// dates, wall stationing and inferred portions in docs/bloor-shelby-row.md.
// Units in metres along the facade, depth positive indoors.
import {
  B,X,Y,Z,v,face,quad,tri,place,panel,rod,glazing,emitter,arch,
  zinc,ash,lead,brass,oak,cream,pair
} from '../bloor/detail.js';
import {block} from '../../../../engine/geometry/context.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,bar,disc,globe,loop,luminous,cool} from './shop-millwork.js';
import {bottle,card,lamp} from './shop-room.js';

const black=colour(0x1d1d22,.36), coal=colour(0x2b2a30,.0214), stone=colour(0xbd9274,.0212),
  buff=colour(0xcda082,.0212),rose=colour(0xae775d,.0216),sun=colour(0xddbb9d,.0212),
  weather=colour(0x955c44,.0216),bronze=colour(0x695449,.416),wall=colour(0x94573c,.0215),
  brick=colour(0x9f5038,.0215), yellowWall=colour(0xdfb16d,.0215),rust=colour(0x93543b,.47),
  slate=colour(0x38373d,.43), ant=colour(0x434344,.0215), ink=colour(0x2f3035,.0215),
  lime=colour(0xe3decd,.0212), white=colour(0xefe9dd,.0212), ivory=colour(0xf1e8d4,.0219),
  warm=colour(0xffcb73,1.39), red=colour(0xc62837,.0219),claret=colour(0x781b27,.0218),
  gold=colour(0xf3bc4a,1.027),green=colour(0x15543f,.32), leaf=colour(0x6a943e,.0212),
  navy=colour(0x173551,.32),blue=colour(0x219bd1,.479), sky=colour(0x68bcce,.32),
  rosewood=colour(0x60372b,.0218),pine=colour(0x875736,.0218),lightOak=colour(0xb58052,.0218),
  ashwood=colour(0x402e28,.0218), mauve=colour(0xad4787), saffron=colour(0xe58525),cobalt=colour(0x26469f),
  voile=colour(0xd5cbb9,.0219),night=colour(0x393535,.37924),smoke=colour(0x65574c,.37913),
  glass=glazing(-7), frontGlass=glazing(-6);
const pigments=[red,saffron,gold,leaf,sky,cobalt,mauve];
const colours=[red,gold,navy,ashwood,cream,leaf,sky,claret,pine];

function frame(l,r,y,s,t,m,b=.059){
  for(const x of [l,r])B(x-b/2,y,s,x+b/2,y+.104,t,m);
  for(const z of [s,t])B(l-b/2,y-.005,z-b/2,r+b/2,y+.117,z+b/2,m);
}
function handle(x,y,z,h,m){
  for(const u of [z,z+h])rod(v(x,y,u),v(x,y-.103,u),.018,m,6);
  rod(v(x,y-.106,z-.024),v(x,y-.106,z+h+.024),.022,m,7);
}
function menu(x,y,z,w,h,stock,print){
  panel(x-w/2,x+w/2,y,z,z+h,stock);
  panel(x-w*.322,x+w*.322,y-.004,z+h*.802,z+h*.889,print);
  for(let i=0;i<7;i++){
    const k=z+h*(.137+i*.083);
    panel(x-w*.409,x+w*(.362-.033*(i%4)),y-.005,k,k+h*.026,print);
  }
}
// Perforated wall pieces. Window voids actually continue through the wall.
// Narrow mortar lines and occasional darker faces stay within the returns.
function field(a,b,s,t,m,detail=false){
  if(b-a<.001||t-s<.001)return;
  B(a,0,s,b,.214,t,m);
  if(!detail)return;
  const mortar=m.col===ink.col||m.col===ant.col||m.col===0x363539?coal:weather;
  for(let i=Math.ceil(s/.086);i*.086+.005<t;i++){
    const z=i*.086;
    panel(a,b,-.002,z,z+.005,mortar);
    for(let u=a+(i%2?.094:.202);u+.004<b;u+=.219){
      panel(u,u+.004,-.003,z+.004,Math.min(z+.086,t),mortar);
      if(m===wall&&u+.214<b&&(i+Math.floor(u*57))%11===0)
        panel(u+.005,u+.213,-.004,z+.007,Math.min(z+.082,t),brick);
    }
  }
}
function reveals(l,r,s,t,y,d,trim,back){
  B(l-.019,y,s,l+.01,d,t,trim);B(r-.012,y,s,r+.018,d,t,trim);
  B(l,y,s-.018,r,d,s+.014,trim);B(l,y,t-.017,r,d,t+.009,trim);
  B(l,d,s,r,d+.063,t,back);
}
function roller(l,r,y,t,drop,m){
  B(l,y,t-drop,r,y+.029,t,m);
  B(l-.011,y-.017,t-drop-.031,r+.011,y+.031,t-drop,lead);
  for(let j=0;j<Math.min(29,Math.floor(drop/.054));j++)
    panel(l,r,y-.003,t-drop+j*.054,t-drop+j*.054+.006,ash);
}
function returnRoom(w,d,h,floor,roof,plaster,sides=true,openEast=false){
  B(.002,.01,.096,w-.003,d,.183,floor);
  B(.006,.004,h-.076,w-.007,d,h,roof);
  if(!openEast)B(0,.074,.148,.068,d,h,plaster);
  if(sides)B(w-.083,.052,.147,w,d,h,plaster);
  B(0,d,.156,w,d+.156,h,plaster);
  for(let j=1;j<w/.233;j++)panel(j*.233-.004,j*.233+.004,.008,.128,.181,lead);
  for(let j=1;j<w/.233;j++)face(v(j*.233,.174,.185),X.scale(.007),Y.scale(d-.178),lead);
  for(let j=0;j<4;j++)face(v(.085,.793+j*1.37,.186),X.scale(w-.188),Y.scale(.006),ash);
}
// Annex #549 and #551 share the dark party line but have different sash
// patterns, sill depths, trim and blinds. The earlier cooling units are
// absent in the 2025 view. Retain the supports, not the old compressors.
function sash(l,r,s,t,index,kibo){
  const x=(l+r)/2,mid=s+(t-s)*(kibo&&index<2?.491:.289);
  reveals(l,r,s,t,.064,1.373,lead,index%2?smoke:night);
  frame(l+.03,r-.03,.042,s+.029,t-.034,black,.079);
  panel(l,r,.143,s,t,glass);
  B(l,.062,mid-.029,r,.158,mid+.034,metal);
  B(l-.071,-.144,s-.103,r+.078,.203,s+.008,coal);
  if(kibo&&index<2){
    B(x-.044,.01,s,x+.044,.162,t,black);
    for(const side of pair){
      const u=side<0?l:x,q=side<0?x:r;
      roller(u+.063,q-.062,.365,t-.077,index===0?1.469:side<0?.768:1.31,voile);
    }
    B(x-.337,-.134,s-.147,x+.336,.002,s-.085,lead);
  }else if(kibo){
    roller(l+.066,r-.067,.438,t-.04,index===2?.741:.588,ash);
    B(x-.024,.07,s,x+.032,.148,mid,black);
  }else{
    if(index===0)B(x+.114,.056,s,x+.157,.165,mid,black);
    if(index===1||index===2)B(x+.088,.039,s,x+.138,.139,mid,black);
    B(l+.111,.792,s+.284,r-.071,1.159,s+.343,pine);
    for(let j=0;j<3;j++)B(l+.247+j*.092,.931,s+.345,l+.33+j*.092,1.123,s+.512+.041*j,colours[j+index]);
    const length=index===0?.51:index===1?.171:index===2?1.064:.449;
    roller(l+.063,r-.068,.514,t-.067,length,voile);
  }
  for(const u of [l+.039,r-.031]){
    rod(v(u,-.015,t-.101),v(u-.104,-.213,t+.252),.018,black,5);
    B(u-.03,-.018,t-.15,u+.031,.055,t-.035,metal);
  }
  B(x-.041,-.057,t+.122,x+.042,.039,t+.275,slate);
  for(const d of [-.02,.022])bar(x+d,-.046,t+.234,.153,.01,metal,5);
}
function annexPairs(no,w,z,h,m){
  const kibo=no===549,slots=kibo?[[1.202,2.839],[4.353,5.897]]:[[.861,2.365],[3.491,4.956]];
  const bands=kibo?[[4.151,5.861],[6.668,8.424]]:[[4.001,5.723],[6.593,8.456]];
  let low=z;
  for(const [j,[s,t]] of bands.entries()){
    field(0,w,low,s,m,true);
    let u=0;
    for(const [i,[l,r]]of slots.entries()){
      field(u,l,s,t,m,true);
      sash(l,r,s,t,j*2+i,kibo);
      u=r;
    }
    field(u,w,s,t,m,true);
    low=t;
  }
  field(0,w,low,h+.158,m,true);
  B(0,-.069,h+.151,w,.25,h+.204,slate);
  if(kibo){
    B(.058,-.117,z-.133,w-.023,.133,z+.055,coal);
    for(const x of [1.097,2.741,4.123]){
      rod(v(x,-.085,3.953),v(x,-.649,3.994),.024,black,5);
      rod(v(x,-.674,3.971),v(x,-.674,4.047),.091,black,7,.059);
      bar(x,-.674,3.957,.015,.076,luminous,8);
    }
  }else{
    // Painted toothed cornice on the west property, without pale quoins.
    B(.043,-.281,h-.469,w-.019,.004,h-.361,coal);
    B(.017,-.318,h-.393,w-.007,.144,h-.338,lead);
    B(.012,-.187,h-.566,w-.006,.035,h-.462,slate);
    for(let j=0;j<17;j++){
      const u=.182+j*.331;
      B(u-.043,-.189,h-.612,u+.042,.062,h-.478,metal);
      B(u-.059,-.25,h-.538,u+.061,-.161,h-.468,lead);
    }
    for(let j=0;j<17;j++)B(w-.351,-.024,z+j*.302,w-.012,.042,z+.035+j*.302,coal);
    B(.009,-.041,z,.066,.062,h,slate);
    B(w-.058,-.047,z,w-.012,.093,h,slate);
  }
}

// 549. A bank of taps, two rows of sake and a slatted divider, following
// the Annex photograph. Cabinets behind the photograph are estimates.
function kiboBar(w,d){
  B(.206,d-.436,.182,5.582,d,2.829,ashwood);
  const x0=.394;
  for(const [i,[a,b]]of [[x0,1.779],[2.801,4.103],[4.154,5.399]].entries()){
    const a1=a+.03,b1=b-.03;
    B(a,d-.448,1.119,b,d-.411,2.598,pine);
    for(const z of [1.177,1.756,2.481]){
      B(a-.033,d-.794,z,b+.031,d-.419,z+.041,lightOak);
      if(z<2.4)B(a1,d-.572,z+.044,b1,d-.529,z+.542,warm);
    }
    for(let j=0;j<4;j++){
      const x=a1+(j+.5)*(b1-a1)/4;
      bottle(x,d-.672,1.219,.317+.032*((i+j)%4),[green,navy,rosewood,cobalt][(i+j)%4],ivory);
      bottle(x,d-.653,1.799,.433+.026*((i+j)%3),ivory,navy);
      disc(x,d-.719,1.982,.038,claret,8);
    }
  }
  for(let j=0;j<10;j++){
    const u=1.846+j*.094;
    B(u,d-.815,1.191,u+.034,d-.683,2.716,pine);
  }
  for(const z of [1.192,1.742,2.482])B(1.782,d-.797,z,2.814,d-.668,z+.048,lightOak);
  for(const x of [1.46,1.974,2.491,3.166,3.632,4.122]){
    bar(x,d-1.932,1.176,.316,.042,zinc);
    bar(x,d-1.932,1.483,.228,.071,x===2.491?cobalt:bronze);
    bar(x,d-1.932,1.704,.167,.054,x<2?brass:ebony);
    rod(v(x,d-1.93,1.401),v(x,d-2.036,1.322),.024,brass,7);
    bar(x,d-2.036,1.281,.05,.026,zinc);
  }
  for(let j=0;j<3;j++){
    B(.352,d-2.146,.182+j*.282,5.131,d-1.446,.46+j*.282,rosewood);
    B(.366,d-2.155,.204+j*.282,5.119,d-2.129,.236+j*.282,ashwood);
  }
  B(.287,d-2.22,1.022,5.214,d-1.292,1.174,lightOak);
  for(const x of [.754,1.899,3.068,4.312]){
    bar(x,d-2.56,.186,.061,.217,black,10);
    bar(x,d-2.56,.227,.497,.033,metal);
    bar(x,d-2.56,.71,.107,.232,ashwood,12);
    B(x-.033,d-2.74,.328,x+.034,d-2.674,.862,black);
    B(x-.237,d-2.764,.801,x+.237,d-2.682,1.027,rosewood);
  }
  B(w-.488,1.471,1.228,w-.106,d-.143,1.289,pine);
  for(let i=0;i<15;i++)bottle(w-.312,1.812+.281*i,1.291,.285+.061*(i%3),i%2?ivory:green,i%2?ebony:bone);
}
function kiboWindow(){
  // Low counter with turned plates and bamboo-backed seats in the deep
  // storefront. Three separate covers with seats alternating in depth.
  const redFish=colour(0xdc764f),nori=colour(0x234030),rice=colour(0xf8efe2);
  B(.235,.416,.888,4.262,1.12,.971,pine);
  for(const x of [.392,2.196,4.143])B(x-.037,.487,.18,x+.037,1.093,.892,ashwood);
  for(const [j,x]of [.918,2.193,3.473].entries()){
    bar(x,1.421,.191,.57,.047,metal);
    bar(x,1.421,.181,.039,.227,metal);
    bar(x,1.421,.738,.08,.229,ashwood,9);
    B(x-.233,.493,.975,x+.232,.82,1.003,ebony);
    for(let i=0;i<3;i++){
      const u=x-.137+i*.137;
      if(j===1){
        bar(u,.678,1.002,.079,.054,nori,9);
        bar(u,.678,1.079,.009,.041,rice,9);
        bar(u,.678,1.086,.005,.019,i%2?redFish:leaf,7);
      }else{
        B(u-.044,.587,1.003,u+.043,.739,1.057,rice);
        B(u-.056,.573,1.056,u+.052,.744,1.077,j===0?redFish:gold);
        for(let p=0;p<3;p++)
          rod(v(u-.05,.586+p*.046,1.077),v(u+.051,.618+p*.046,1.077),.005,rice,4);
      }
    }
    bar(x+.361,.649,.974,.123,.041,claret,7,.053);
    card(x-.416,.683,.975,.17,.183,ivory,coal);
    for(const y of [.87,.897])rod(v(x-.184,y,.981),v(x+.164,y,.981),.009,lightOak,4);
  }
}
function kiboRoom(w,h){
  const t=2.776,d=1.198,depth=6.813,r=4.429;
  returnRoom(w,depth,t,ashwood,coal,rosewood);
  kiboBar(w,depth);kiboWindow();
  for(const x of [1.307,3.744,5.451]){
    lamp(x,2.476,t-.066,.603,'bamboo',ivory);
    lamp(x,4.178,t-.066,.177,'strip',bone);
  }
  emitter(v(2.644,3.286,2.427),4.69,5.099,0xffcf98,2);
  B(.008,-.112,.107,.327,.356,t,ink);
  B(.299,-.044,.132,r,.284,.447,coal);
  B(.281,-.103,.429,r,.301,.504,black);
  for(let j=0;j<4;j++){
    const l=.314+j*(r-.314)/4,u=l+(r-.314)/4;
    panel(l,u,.089,.498,t,frontGlass);
    frame(l+.019,u-.021,-.019,.51,t-.038,black,.061);
    B(l,-.024,2.322,u,.124,2.377,metal);
  }
  // Slim folding security grille set below the window lettering.
  for(let i=0;i<18;i++){
    const x=.384+i*.224;
    const p=v(x,-.093,.872),q=v(x+.11,-.093,1.219);
    rod(v(x,-.093,.556),q,.009,black,4);
    rod(v(x+.215,-.093,.556),q,.009,black,4);
    B(p.x-.011,p.y-.007,.552,p.x+.011,p.y+.02,1.193,lead);
  }
  B(.314,-.117,1.172,r,-.052,1.214,black);
  B(r-.013,-.062,.129,r+.202,d+.177,t,coal);
  B(w-.306,-.079,.128,w,d+.132,t,ink);
  B(r+.198,.001,.131,w-.305,d+.07,.199,slate);
  B(r+.194,.007,t-.083,w-.302,d+.139,t,coal);
  bar(5.537,.527,t-.103,.023,.066,luminous);
  for(const x of [r+.199,w-.302])for(let j=0;j<3;j++)
    B(x-.007,d-.354+j*.093,.193,x+.011,d-.326+j*.093,2.345,metal);
  const a=5.013,b=6.063;
  for(const [l,u]of [[r+.206,a],[a,b],[b,w-.305]]){
    panel(l,u,d,.218,t-.086,glass);
    frame(l+.029,u-.028,d-.115,.242,2.366,black,.066);
    B(l,d-.107,2.592,u,d+.014,2.704,black);
    B(l,d-.098,.187,u,d+.049,.397,coal);
  }
  B(a+.017,d-.116,1.024,b-.019,d+.026,1.177,black);
  handle(b-.165,d-.096,.942,.367,brass);
  for(let i=0;i<3;i++)type('549'[i],r+.097,-.079,2.598-i*.187,.103,.147,zinc,1,.019);
  // The dark fascia has two separate readings. SUSHI + SAKE BAR is
  // centred over the lights and KIBO / SUSHI HOUSE over the entry.
  B(.001,-.174,t-.017,w,.089,h,ink);
  B(.012,-.191,t-.037,w-.011,.027,t+.028,metal);
  type('SUSHI',1.187,-.279,3.284,1.914,.668,ivory,1,.119,lead,.01,.058);
  type('SAKE BAR',3.39,-.261,3.148,1.702,.316,ivory,1,.096,metal);
  disc(2.372,-.229,3.133,.062,ivory,10);
  for(const sign of pair){
    rod(v(2.368,-.233,3.133),v(2.368+sign*.103,-.233,3.133),.021,ivory,4);
    rod(v(2.368,-.233,3.133),v(2.368,-.233,3.133+sign*.102),.022,ivory,4);
  }
  type('KIBO',5.489,-.266,3.427,1.158,.327,ivory,0,.099,metal);
  type('SUSHI HOUSE',5.49,-.242,3.116,1.162,.118,ivory,1,.076,metal);
  B(.112,-.251,h-.068,w-.019,.027,h-.015,lead);
  for(let i=0;i<4;i++)B(.021,-.197,t+.172+i*.193,.122,-.106,t+.257+i*.193,slate);
  // Left of the recess, a small ordering notice and the dark A-board.
  menu(4.011,.05,1.566,.537,.321,claret,ivory);
  for(const u of [4.219,4.652]){
    rod(v(u,-.509,.172),v(u,-.257,1.031),.024,black,5);
    rod(v(u,-.069,.172),v(u,-.257,1.031),.024,black,5);
  }
  B(4.207,-.438,.291,4.662,-.387,.978,black);
  menu(4.436,-.441,.345,.407,.571,leaf,ivory);
}

// Midoco. The side-return picture window, two unequal front lights,
// deeply recessed right door and stair entrance at far left all share
// a continuous black tiled plinth. The same slab turns into Loretto Lane.
function tilePlinth(a,b){
  B(a,-.033,.133,b,.186,.673,metal);
  for(let j=0;j<3;j++){
    const t=.15+j*.17;
    for(let u=a-(j%2)*.171;u<b;u+=.341){
      const l=Math.max(a,u),r=Math.min(u+.332,b);
      if(r>l)B(l,-.047,t,r,-.026,t+.16,black);
    }
  }
  B(a,-.079,.641,b,.213,.681,slate);
}
function artPane(l,r){
  panel(l,r,.122,.675,2.764,frontGlass);
  frame(l+.021,r-.022,.058,.701,2.721,zinc,.051);
  B(l,.039,2.292,r,.177,2.355,zinc);
  tilePlinth(l,r);
}
function stationeryRack(l,r,y,z,n){
  for(const x of [l,r])B(x-.023,y-.224,z-.394,x+.026,y+.146,z+n*.297,ebony);
  for(let j=0;j<n;j++){
    const t=z+j*.297;
    B(l-.01,y-.21,t,r+.013,y+.084,t+.021,lead);
    B(l,y-.217,t,r,y-.199,t+.093,zinc);
    const count=Math.floor((r-l)/.201),step=(r-l)/count;
    for(let i=0;i<count;i++){
      const u=l+.031+i*step;
      const shade=pigments[(i+3*j)%7],top=t+.193+.022*((i*3+j)%5);
      B(u,y-.159,t+.024,u+step-.042,y+.017,top,shade);
      panel(u+.013,u+step-.055,y-.161,t+.04,top-.04,(i+j)%3?ivory:sky);
      panel(u+.026,u+step-.081,y-.165,t+.115,t+.141,shade);
      if(!j||j===2)panel(u+.009,u+step-.078,y-.22,t+.016,t+.069,cream);
    }
  }
}
function colourStand(x,y){
  // A tiered rack of small round packages below the blue sign.
  for(const dx of pair)B(x+.287*dx-.014,y-.046,.167,x+.287*dx+.014,y+.026,1.326,zinc);
  const pigments=[rosewood,blue,leaf,mauve,saffron,green,cobalt,red];
  for(let i=0;i<4;i++){
    const z=.28+i*.266;
    B(x-.317,y-.207,z,x+.323,y+.195,z+.031,slate);
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.198;
      globe(u,y-.12,z+.145,.098,pigments[(i+j*3)%8],7,.968);
      B(u-.045,y-.224,z+.146,u+.059,y-.211,z+.18,bone);
    }
  }
}
function pigmentTable(){
  const l=1.506,r=3.327;
  B(l,.373,.708,r,1.153,.779,pine);
  for(const x of [l+.046,r-.047])B(x-.026,.417,.175,x+.027,1.128,.713,ebony);
  for(let i=0;i<3;i++){
    const z=.781+i*.189,y=.414+i*.215;
    B(l+.061,y,z-.191,r-.044,y+.228,z+.011,coal);
    for(let j=0;j<11;j++){
      const u=l+.164+j*.143;
      B(u-.048,y+.035,z,u+.041,y+.188,z+.124,pigments[(i*5+j)%7]);
      B(u-.039,y+.047,z+.124,u+.03,y+.171,z+.158,white);
      panel(u-.028,u+.022,y+.032,z+.038,z+.095,cream);
    }
  }
  // Pots of brushes, a wooden easel, blank rag stock and paint chips.
  for(const x of [l+.307,r-.324]){
    bar(x,1.051,1.168,.211,.086,zinc,9,.099);
    for(let j=0;j<11;j++){
      const end=v(x+(j-5)*.027,1.049+.046*Math.sin(j),1.603+(j%4)*.044);
      const ferrule=end.add(v((5-j)*.005,0,-.061));
      rod(v(x,1.051,1.224),ferrule,.011,pine,4);
      rod(ferrule,end,.014,zinc,4);
      rod(end,end.add(v((j-5)*.005,0,.059)),.017,j%2?ashwood:buff,5,.009);
    }
  }
  for(const dx of pair)rod(v(2.416+dx*.31,1.256,.183),v(2.416,1.27,2.211),.034,lightOak,5);
  B(2.092,1.192,1.413,2.758,1.256,2.134,bone);
  B(2.049,1.112,1.394,2.796,1.294,1.442,pine);
  for(let i=0;i<7;i++){
    const y=1.185-i*.001;
    panel(2.137+i*.084,2.208+i*.084,y,1.481,1.587+i*.074,pigments[i]);
  }
}
function paperDisplay(){
  // Folded paper rosettes in the right window, changing depth at each
  // creased rib. They hang from a rail rather than touching the pane.
  for(const [x,y,z,r,m,fold]of [[4.239,.698,1.827,.367,leaf,green],[5.726,.816,1.731,.481,mauve,claret],[5.109,.859,2.258,.237,blue,cobalt]]){
    rod(v(x,y,z),v(x,y,2.672),.005,zinc,4);
    const edge=i=>v(x+r*Math.cos(i*Math.PI/18),y-(i%2)*.094,z+r*Math.sin(i*Math.PI/18));
    for(let j=0;j<36;j++)tri(v(x,y-.112,z),edge(j),edge(j+1),j%2?m:fold);
    disc(x,y-.123,z,.045,ivory,12);
  }
  B(3.754,.369,.671,6.203,1.358,.778,bone);
  for(const [i,x]of [4.046,4.684,5.257,5.739].entries()){
    for(let k=0;k<3+i;k++){
      const z=.782+k*.072,u=x+Math.cos(k*2.1)*.041;
      const m=pigments[(i+k*2)%7];
      B(u-.19,.504,z,u+.201,.824,z+.069,m);
      panel(u-.118,u+.164,.501,z+.013,z+.053,bone);
    }
  }
  for(let i=0;i<3;i++){
    const x=4.329+i*.729;
    bar(x,.996,.773,.287,.113,leaf,9);
    for(let j=0;j<6;j++)
      bar(x+.053*Math.cos(j*1.047),.997+.053*Math.sin(j*1.047),1.055,.269+.052*((j+2*i)%3),.026,pigments[j],6);
  }
  type('midoco',4.734,.097,1.527,1.014,.209,blue,1,0,blue,0,-.047);
}
function artRoom(w,t){
  const depth=7.397;
  returnRoom(w,depth,t,lead,smoke,ivory,false);
  B(w-.064,2.092,.16,w-.011,depth,t,ivory);
  for(const [x,y]of [[1.841,.845],[2.713,.846],[4.341,.971],[5.697,1.07],[6.487,2.637],[3.713,2.719],[7.312,5.289],[4.043,5.791]]){
    B(x-.471,y-.043,t-.116,x+.471,y+.036,t-.061,ash);
    for(const dx of [-.313,.193]){
      const p=v(x+dx,y,t-.114),q=v(x+dx,y-.097,t-.241);
      rod(p,q,.058,metal,7,.084);
      rod(q,q.add(v(0,-.014,-.017)),.068,cool,7);
    }
  }
  for(const x of [2.811,5.936,8.073])B(x-.046,2.447,t-.103,x+.043,6.918,t-.079,cool);
  for(const y of [2.977,5.216]){
    const l=y>4?2.976:2.306,r=l+2.957;
    B(l,y-.004,.186,r,y+.846,1.347,lightOak);
    for(const z of [.451,.731,1.012,1.346]){
      B(l-.021,y-.161,z,r+.021,y+.876,z+.046,ashwood);
      for(let j=0;j<13;j++){
        const x=l+.023+j*.224;
        B(x,y-.131,z+.043,x+.179,y+.055,z+.219,pigments[(j+Math.floor(z*12))%7]);
        panel(x+.026,x+.156,y-.134,z+.073,z+.113,ivory);
      }
    }
  }
  stationeryRack(1.736,3.631,6.877,.575,6);
  stationeryRack(5.439,7.762,6.877,.575,6);
  pigmentTable();paperDisplay();
  emitter(v(3.812,2.811,2.321),5.893,5.461,0xfff2d9,2);
}
function midocoEntrance(w,h){
  const t=2.785,a=6.537,r=8.898,l=1.268,mid=3.529,d=1.152;
  artRoom(w,t);
  // Stair to the upstairs offices, with its own door on the east jamb.
  B(.017,-.047,.127,.208,.973,t,coal);
  B(.204,.14,.141,l,1.222,.223,slate);
  B(l-.216,-.028,.136,l,5.742,t,coal);
  B(.183,.778,.214,l-.139,.854,t,ashwood);
  frame(.233,1.023,.662,.219,2.371,metal,.062);
  B(.301,.692,.29,.961,.791,2.282,black);
  handle(.861,.701,.974,.281,zinc);
  B(.432,.529,1.584,.813,.681,1.732,metal);
  type('555',.626,.517,1.664,.247,.092,bone,1,.014);
  for(let i=0;i<5;i++)B(.24,.138+i*.081,.214,1.031,.16+i*.081,.232,ash);
  artPane(l,mid-.137);artPane(mid+.119,a-.158);
  for(const [u,b]of [[l-.184,l],[mid-.146,mid+.121],[a-.164,a],[r,w]]){
    B(u,-.034,.635,b,.254,t,coal);tilePlinth(u,b);
  }
  B(.001,-.061,t,w,.204,h,coal);
  type('midoco',3.459,-.149,3.313,2.756,.664,blue,1,.093,navy,0,-.036);
  type('art & office supplies',6.566,-.137,3.227,3.134,.306,bone,1,.077,metal,0,-.014);
  for(const x of [.294,1.091,3.794,5.671,9.152])B(x-.184,-.087,h-.134,x+.176,.119,h+.092,lime);
  for(const x of [1.104,3.794,5.658,8.522]){
    rod(v(x,-.013,h-.16),v(x,-.842,h-.061),.026,black,6);
    rod(v(x,-.837,h-.063),v(x,-.879,h-.13),.067,metal,7);
    bar(x,-.879,h-.154,.024,.047,luminous);
  }
  // Shallow threshold, transom, glazing to each side of the aluminium door.
  B(a,-.017,.129,r,d+.031,.197,slate);
  B(a,.012,t-.049,r,d+.19,t,ashwood);
  bar(7.618,.655,t-.108,.07,.121,ivory,10,.074);
  for(const x of [a,r]){
    const dir=x===a?-1:1;
    B(x-.032,.172,.174,x+.037,d+.132,.643,coal);
    quad(v(x,.184,.634),v(x,d,.634),v(x,d,t),v(x,.179,t),frontGlass);
    B(x-.03,.166,.617,x+.029,d,.693,zinc);
    for(let j=0;j<9;j++){
      const u=x-dir*(.046+.025*(j%2)),y=.276+j*.046;
      B(u-.007,y,.247,u+.008,y+.019,2.315,black);
      if(j===8)continue;
      for(let k=0;k<5;k++){
        const z=.251+k*.403;
        rod(v(u,y,z),v(x-dir*.051,y+.048,z+.394),.006,lead,4);
      }
    }
  }
  for(const [u,b]of [[a,7.154],[7.154,8.326],[8.326,r]]){
    panel(u,b,d,.213,t-.051,frontGlass);
    frame(u+.023,b-.019,d-.093,.252,2.374,zinc,.063);
    B(u,d-.057,2.668,b,d+.043,t-.034,zinc);
    B(u,d-.059,.181,b,d+.037,.352,zinc);
  }
  B(7.193,d-.066,1.034,8.283,d+.05,1.113,zinc);
  handle(8.127,d-.081,.917,.443,zinc);
  menu(7.527,d-.011,1.293,.352,.437,ivory,black);
  menu(7.918,d-.016,1.653,.243,.369,bone,lead);
  // Portable rack rests against the wide central mullion, out of the aisle.
  stationeryRack(6.271,6.934,-.242,.492,3);
  colourStand(5.837,-.313);
}
function midocoUpper(w,z,h,m){
  // Two long transomed lights divided by a brick pier, then two pairs
  // of narrower studio windows with separate stone headers.
  let left=0;
  const low=4.013,high=6.292;
  field(0,w,z,low,m,true);
  for(const [a,b] of [[.508,4.477],[4.981,8.927]]){
    field(left,a,low,high,m,true);
    reveals(a,b,low,high,.043,1.884,lead,smoke);
    B(a-.119,-.087,low-.096,b+.1,.074,low+.009,lime);
    B(a+.06,1.241,4.571,b-.057,1.77,4.678,pine);
    for(let i=0;i<2;i++){
      const u=a+i*(b-a)*.5,r=u+(b-a)*.5;
      panel(u,r,.127,low,high,glass);
      frame(u+.039,r-.036,.021,low+.043,high-.046,black,.069);
      B(u,.039,5.684,r,.149,5.761,coal);
      B((u+r)*.5-.024,.066,5.704,(u+r)*.5+.026,.145,high,metal);
      roller(u+.066,r-.074,.498,high-.059,i?.671:.289,voile);
      for(let j=0;j<3;j++)B(u+.19+j*.126,1.297,4.671,u+.273+j*.126,1.523,4.962+.033*j,colours[j+i*3]);
    }
    B(a-.046,-.149,high-.056,b+.041,.039,high+.405,coal);
    for(let i=0;i<28;i++){
      const u=a+.046+i*(b-a)/28;
      B(u,-.178,high-.044,u+.029,-.12,high+.378,lead);
    }
    left=b;
  }
  field(left,w,low,high,m,true);
  field(0,w,high,6.697,m);
  left=0;
  for(const [i,[a,b]] of [[.513,2.195],[2.739,4.437],[4.993,6.678],[7.239,8.941]].entries()){
    field(left,a,6.697,8.693,m,true);
    reveals(a,b,6.697,8.693,.054,1.161,ash,i%2?night:smoke);
    panel(a,b,.163,6.699,8.69,glass);
    frame(a+.04,b-.039,.064,6.738,8.643,black,.071);
    B(a,.061,7.088,b,.161,7.146,coal);
    B(a-.039,-.078,8.687,b+.041,.238,9.005,lime);
    B(a-.077,-.092,6.629,b+.053,.229,6.718,ash);
    roller(a+.062,b-.067,.35,8.648,.407+i*.209,voile);
    left=b;
  }
  field(left,w,6.697,8.693,m,true);
  field(0,w,8.693,h+.178,m,true);
  B(0,-.082,9.189,w,.116,h+.217,ashwood);
  B(.008,-.147,9.133,w-.007,.22,9.246,bronze);
  B(0,-.118,h+.208,w,.23,h+.249,lead);
  for(const x of [.259,2.466,4.696,6.953,9.207]){
    B(x-.117,-.091,9.022,x+.116,.06,9.201,lime);
    B(x-.194,-.167,9.122,x+.202,-.065,9.185,white);
  }
}

function escape(){
  // Open-grid landings on either side of the stairs. Landing at 4 m
  // leaves clearance under the side elevation above the lane.
  function platform(l,r,z){
    for(const y of [-.962,-.097])B(l,y-.04,z-.126,r,y+.038,z,black);
    for(const x of [l,r]){
      B(x-.051,-.962,z-.117,x+.051,.017,z,metal);
      rod(v(x,.014,z-.828),v(x,-.914,z-.129),.034,bronze,5);
      B(x-.067,-.049,z-.897,x+.065,.052,z-.689,metal);
    }
    const n=Math.ceil((r-l)/.047);
    for(let j=0;j<=n;j++){
      const x=l+(r-l)*j/n;
      B(x-.009,-.983,z,x+.009,-.073,z+.028,bronze);
    }
    for(const dz of [.198,1.075])B(l,-1.012,z+dz,r,-.966,z+dz+.046,black);
    const m=Math.ceil((r-l)/.194);
    for(let j=0;j<=m;j++){
      const x=l+(r-l)*j/m;
      B(x-.012,-1.007,z,x+.013,-.971,z+1.089,black);
    }
  }
  const l=4.975,r=8.351,z=4.029,k=7.009;
  platform(3.566,l,z);platform(r,9.914,k);
  for(const [x,b]of [[3.566,z],[9.914,k]]){
    for(let i=0;i<6;i++)bar(x,-.976+i*.177,b,1.092,.019,black,5);
    B(x-.023,-1.017,b+1.072,x+.022,-.059,b+1.124,black);
  }
  const n=17,p=(r-l)/n,q=(k-z)/n;
  for(let j=0;j<n;j++){
    const x=l+p*j,t=z+(j+1)*q;
    B(x-.043,-.939,t-.039,x+p+.008,-.091,t,metal);
    B(x-.045,-.942,t-.057,x-.023,-.092,t+.014,black);
    for(const y of [-.975,-.082])B(x-.011,y-.011,t-.166,x+.013,y+.016,t+1.006,metal);
  }
  for(const y of [-.979,-.066]){
    for(const dz of [-.076,.033,1.094]){
      const a=v(l,y,z+dz),b=v(r,y,k+dz);
      rod(a,b,dz>1?.033:.052,black,5);
    }
    for(const [x,b]of [[l,z],[r,k]])B(x-.029,y-.023,b-.059,x+.029,y+.031,b+1.128,metal);
  }
}
function lanePaint(){
  // Colour study from the older wall photograph. Broad blue curves,
  // yellow plaster and a faded pale centre. No guessed text or decals.
  const wash=colour(0xe2cb97,.0215),faded=colour(0x95968a,.0215),aqua=colour(0x597788,.0215);
  function line(points,th,m,y){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,t]=points[i],k=Math.hypot(t-z,u-x);
      const dx=-(t-z)/k*th,dz=(u-x)/k*th;
      quad(v(x-dx,y,z-dz),v(u-dx,y,t-dz),v(u+dx,y,t+dz),v(x+dx,y,z+dz),m);
    }
  }
  const curl=[[2.754,1.18],[3.194,.874],[3.794,.934],[4.147,1.414],[4.082,1.911],[3.788,2.151],[3.272,2.043],[3.123,1.782],[3.274,1.596],[3.554,1.702]];
  line(curl,.34,wash,-.018);line(curl,.058,aqua,-.024);
  line([[3.046,3.176],[3.809,2.254],[4.412,2.126],[5.226,3.209],[5.693,3.489]],.119,faded,-.021);
  const p=[[2.778,.656],[3.273,.475],[4.481,.562],[5.161,1.024],[5.27,2.091],[5.031,2.492],[5.361,2.696],[6.171,2.381],[7.409,.802]];
  line(p,.16,ash,-.026);line(p,.107,aqua,-.029);
  line([[3.385,2.76],[4.362,2.989],[4.811,2.582],[4.431,1.193],[5.514,.787],[6.801,1.122],[7.114,1.657],[7.649,1.829],[8.366,.79]],.096,faded,-.03);
  line([[7.182,.458],[7.874,.693],[7.543,1.251],[7.487,1.925],[7.81,2.034],[8.617,1.659],[9.393,.814],[10.531,.577]],.049,aqua,-.033);
  for(let i=0;i<15;i++){
    const x=3.371+i*.366,z=1.53+Math.sin(i*.747)*.644;
    for(let j=0;j<3;j++){
      const u=x+.019+j*.049;
      panel(u,u+.037,-.036,z+j*.023,z+.187+j*.053,j===1?wash:aqua);
    }
  }
  for(let i=0;i<29;i++)panel(2.681,9.634,-.038,.389+i*.103,.395+i*.103,weather);
}
export function midocoLane(d,h){
  const l=.967,r=2.344;
  tilePlinth(0,l);tilePlinth(r,2.684);
  B(0,-.034,.645,l,.176,3.864,coal);
  artPane(l,r);
  B(l,-.033,2.764,r,.09,3.864,coal);
  B(r,-.031,.647,2.686,.135,3.864,coal);
  type('midoco',1.607,-.119,3.271,1.782,.427,blue,1,.096,navy,0,-.05);
  B(.697,-.211,3.65,2.516,-.033,3.773,metal);
  B(.748,-.187,3.629,2.472,-.073,3.651,luminous);
  for(const x of [.861,2.42]){
    B(x-.031,-.141,3.773,x+.031,-.079,3.977,black);
    B(x-.082,-.075,3.913,x+.081,.088,4.03,lead);
  }
  // Alley-facing glass looks into the same shop, not a separate box.
  B(l,.234,.612,r,.799,.69,pine);
  for(let j=0;j<9;j++){
    const x=l+.11+j*.144;
    const t=.913+(j%4)*.167;
    bar(x,.482,.698,t-.69,.067,pigments[j%7],7);
    bar(x,.482,t,.043,.051,bone,6);
  }
  for(let j=0;j<5;j++){
    const x=1.129+j*.251,t=1.79+(j%3)*.153;
    rod(v(x,.341,t),v(x,.341,2.791),.006,lead,4);
    disc(x,.326,t,.111,pigments[(j+2)%7],10);
  }
  field(2.68,10.932,.158,3.864,yellowWall,true);
  lanePaint();escape();
  field(10.932,d-2.06,.139,3.864,brick);
  field(d-2.06,d,.138,3.864,ant);
  B(d-1.866,-.057,.164,d-.327,.073,2.673,lead);
  frame(d-1.862,d-.333,-.104,.177,2.648,black,.088);
  handle(d-.544,-.067,1.068,.391,zinc);
  B(d-1.987,-.463,2.779,d-.172,.099,2.875,metal);
  for(const u of [2.789,3.147,10.67,d-3.202]){
    const top=u>5?h:3.765;
    bar(u,-.091,.176,top-.176,u>5?.051:.025,u>5?zinc:rust);
    B(u-.076,-.126,2.621,u+.083,.015,2.772,bronze);
    if(u<5)B(u-.108,-.143,1.526,u+.096,.021,1.826,ash);
  }
  for(let j=0;j<2;j++){
    const bottom=j?6.801:3.864,top=j?h:6.801;
    const bays=j?[[.966,2.021],[3.861,4.937],[8.543,9.594],[12.441,13.748],[15.545,16.808],[22.828,23.975],[26.538,27.421]]:
      [[.909,2.084],[3.728,4.787],[8.439,9.523],[12.097,13.676],[15.641,17.051],[21.861,23.157],[25.892,27.071]];
    let x=0;
    for(const [i,[a,b]]of bays.entries()){
      const e=i===(j?2:1),s=e?j?7.022:4.048:bottom+.464,t=top-.431;
      field(x,a,bottom,top,brick,a<10);
      field(a,b,bottom,s,brick);field(a,b,t,top,brick);
      if(e){
        B(a,.062,s,b,.167,t,rosewood);
        frame(a+.029,b-.03,.019,s+.043,t-.074,metal,.068);
        B(a+.162,.025,s+.921,b-.131,.065,t-.189,night);
        panel(a+.157,b-.134,.014,s+.913,t-.184,glass);
        handle(b-.12,.024,s+.837,.27,metal);
      }else{
        reveals(a,b,s,t,.025,.641,bronze,night);
        panel(a,b,.102,s,t,glass);
        frame(a+.032,b-.031,.024,s+.027,t-.054,metal,.059);
        B(a+.034,.037,(s+t)*.5,b-.051,.142,(s+t)*.5+.042,metal);
        B(a-.027,-.092,s-.075,b+.039,.139,s+.021,lime);
        if(i%2===0)roller(a+.064,b-.057,.31,t-.079,.52+j*.217,voile);
      }
      for(let n=0;n<7;n++){
        const u=a+n*(b-a)/7;
        const dz=.087*Math.sin((n+.5)*Math.PI/7);
        B(u,-.031,t,u+(b-a)/7-.009,.119,t+.116+dz,wall);
      }
      x=b;
    }
    field(x,d,bottom,top,brick);
  }
  B(.041,-.066,h-.093,d,.149,h+.038,ashwood);
}

// 539 Bloor St W. Rusticated base, four round-headed lights, recessed
// tympanum and heavy white rake. The smaller centre pair share a column.
function boss(x,y,z,r,m){
  disc(x,y,z,r,m,16);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    const p=(k,t,d)=>v(x+r*t*Math.cos(k),y-d,z+r*t*Math.sin(k));
    tri(p(a-.363,.381,.004),p(a,.967,.021),p(a+.363,.381,.004),j%2?sun:rose);
  }
  disc(x,y-.026,z,r*.26,buff,9);
}
function stoneCourses(a,b,s,t,depth,odd=0){
  const n=Math.max(1,Math.round((t-s)/.396)),cols=Math.max(1,Math.round((b-a)/.937));
  B(a,depth+.027,s,b,.211,t,rose);
  for(let j=0;j<n;j++){
    const f=(j+odd)%2===1&&cols>1?.47:0;
    for(let i=0;i<cols+(f?1:0);i++){
      const u=Math.max(a,a+(i-f)*(b-a)/cols),r=Math.min(b,a+(i+1-f)*(b-a)/cols);
      B(u+.006,depth-(j%3)*.002,s+j*(t-s)/n+.005,r-.006,depth+.037,s+(j+1)*(t-s)/n-.006,(i+j+odd)%5?stone:buff);
    }
  }
}
function masonryBand(w,z,depth){
  B(0,depth,z,w,.211,z+.277,stone);
  B(0,depth-.039,z-.024,w,.169,z+.017,buff);
  B(0,depth-.069,z+.278,w,.172,z+.319,buff);
  const count=Math.round((w-.044)/.253);
  for(let i=0;i<count;i++){
    const u=.019+i*(w-.044)/count;
    B(u+.021,depth-.019,z+.034,u+.204,depth+.008,z+.241,rose);
    B(u+.068,depth-.036,z+.063,u+.154,depth-.012,z+.219,stone);
  }
}
function arcade(w,s,h,lights,side){
  const base=s+.406,spring=h-2.314,r=.473;
  const head=h-1.449;
  field(0,w,s,base,wall,true);
  masonryBand(w,s+.039,-.126);
  let prev=0;
  for(const [i,x]of lights.entries()){
    const l=x-r,b=x+r;
    const trimL=i===0||x-lights[i-1]>2.39;
    const trimR=i===lights.length-1||lights[i+1]-x>2.39;
    field(prev,l,base,head,wall,true);
    if(l-prev>.548)stoneCourses(prev,l,base,spring-.053,-.089,i);
    if(trimL)B(l-.261,-.118,base,l,.153,spring,stone);
    if(trimR)B(b,-.123,base,b+.282,.156,spring,buff);
    const recess=side?.871:1.412;
    B(l,recess,base,b,recess+.088,spring+r+.01,i%2?night:smoke);
    B(l-.051,.003,base,l+.009,recess,spring,bronze);
    B(b-.009,.003,base,b+.056,recess,spring,bronze);
    B(l-.031,-.121,base-.032,b+.035,recess,base+.017,bronze);
    panel(l,b,.202,base,spring,glass);
    B(l+.014,.132,base,l+.058,.227,spring,black);
    B(b-.062,.126,base,b-.018,.223,spring,black);
    B(l+.092,.541,base+.108,b-.106,.656,base+.155,pine);
    roller(l+.059,b-.071,.405,spring+.026,.361+.074*(i%4),i%3?voile:ash);
    const pt=(j,y,rad)=>v(x+Math.cos(j*Math.PI/14)*rad,y,spring+Math.sin(j*Math.PI/14)*rad);
    for(let j=0;j<14;j++){
      const u=pt(j,.201,r),q=pt(j+1,.201,r);
      tri(v(x,.201,spring-.001),u,q,glass);
      quad(pt(j,.137,r-.053),pt(j,.137,r),pt(j+1,.137,r),pt(j+1,.137,r-.053),black);
      quad(pt(j,-.098,r),pt(j+1,-.098,r),pt(j+1,recess,r),pt(j,recess,r),bronze);
      // Fill to the horizontal top on the same radial partition. Neither
      // the sky nor the alley behind may show between adjacent spandrels.
      const a=pt(j+1,0,r),c=pt(j,0,r);
      quad(a,c,v(c.x,0,head),v(a.x,0,head),wall);
    }
    arch(x,.011,spring,r,.102,.156,stone,14);
    arch(x,.013,spring,r+.102,.059,.201,buff,14);
    arch(x,.011,spring,r+.168,.078,.131,rose,14);
    for(const side of pair){
      const u=x+side*(r+.123);
      bar(u,-.141,base+.061,spring-base-.155,.081,stone,8);
      B(u-.131,-.233,spring-.138,u+.119,.037,spring-.056,buff);
      B(u-.164,-.26,spring-.048,u+.156,.041,spring+.008,sun);
      B(u-.119,-.247,base,u+.134,.117,base+.11,rose);
    }
    prev=b;
  }
  field(prev,w,base,head,wall,true);
  stoneCourses(prev,w,base,spring-.056,-.088,1);
  field(0,w,head,h,wall);
  const cornice=[
    [-.218,head,head+.069,stone],[-.26,head+.063,head+.148,lime],[-.207,head+.142,h-.672,white],
    [-.256,h-.704,h-.597,lime],[-.333,h-.628,h-.516,white],[-.311,h-.521,h-.358,lime],
    [-.451,h-.379,h-.301,white],[-.517,h-.312,h-.163,lime],[-.558,h-.172,h-.064,white],
    [-.529,h-.081,h+.015,ash]
  ];
  for(const [a,u,b,m]of cornice)B(-.017,a,u,w+.019,.271,b,m);
  const start=side?.462:1.309,stop=side?w-1.042:w-1.267;
  for(const u of [head+.269,h-.764])B(start,-.246,u,stop,-.186,u+.042,lime);
  const count=side?11:1;
  for(let i=0;i<=count;i++){
    const u=start+(stop-start)*i/count;
    B(u-.044,-.26,head+.219,u+.044,-.201,h-.707,lime);
  }
  for(const u of [w-.628,...(side?[]:[.659])]){
    for(const dx of [-.271,.271])B(u+dx-.023,-.284,head+.146,u+dx+.027,-.192,h-.694,lime);
    boss(u,-.248,head+.437,.158,lime);
  }
  for(let i=0;i<Math.floor(w/.241);i++){
    const u=.027+i*.241;
    B(u,-.39,h-.456,u+.147,-.302,h-.369,lime);
  }
}
function rake(a,b){
  // Each sloping moulding has separate upper, front and soffit surfaces.
  for(const [y,lo,hi,m]of [[-.291,.006,.179,lime],[-.368,.17,.287,white],[-.319,.284,.493,lime],[-.439,.469,.558,white],[-.483,.55,.706,lime],[-.505,.699,.747,ash]]){
    const p=v(a.x,y,a.z+lo),q=v(b.x,y,b.z+lo),d=Y.scale(-y+.237),u=Z.scale(hi-lo);
    quad(p,q,q.add(u),p.add(u),m);
    quad(p.add(u),q.add(u),q.add(u).add(d),p.add(u).add(d),m);
    quad(p,p.add(d),q.add(d),q,m===white?lime:m);
    quad(p.add(d),p.add(u).add(d),q.add(u).add(d),q.add(d),m);
    quad(p,p.add(u),p.add(u).add(d),p.add(d),m);
    quad(q,q.add(d),q.add(d).add(u),q.add(u),m);
  }
}
function pediment(w,h){
  const x=w*.5,apex=h+1.469;
  const slope=(apex-h+.182)/(x+.134);
  const left=v(-.132,0,h-.182),mid=v(x,0,apex),right=v(w+.135,0,h-.182);
  tri(left,right,mid,wall);
  tri(left.add(Y.scale(.261)),mid.add(Y.scale(.261)),right.add(Y.scale(.261)),wall);
  for(let j=1;j<17;j++){
    const z=h+.084*j,l=(z-h+.182)/slope-.122;
    panel(l,w-l,-.005,z,z+.006,weather);
    for(let a=l+.141;a<w-l-.187;a+=.258)panel(a,a+.006,-.006,z,z+.084,weather);
  }
  rake(left,mid);rake(mid,right);
  B(x-.547,-.119,h+.021,x+.543,.119,h+.731,rose);
  B(x-.349,-.154,h+.042,x+.347,.118,h+.971,buff);
  for(const dir of pair){
    const u=x+.395*dir;
    B(u-.073,-.184,h+.052,u+.068,.126,h+.924,sun);
    arch(u,-.186,h+.853,.089,.076,.061,stone,9);
    for(const a of [-.029,.021])bar(u+a,-.19,h+.123,.632,.018,buff,5);
    boss(u,-.201,h+.85,.076,rose);
    B(u-.112,-.248,h+.028,u+.113,.04,h+.121,weather);
  }
  boss(x,-.193,h+.847,.287,buff);
  for(let i=0;i<7;i++){
    const u=x-.263+.086*i;
    B(u,-.192,h+.092,u+.058,-.151,h+.602-.041*Math.abs(i-3),stone);
  }
  B(x-.583,-.263,h+.02,x+.581,.247,h+.092,rose);
}
function plaque(x,y,z,w,t,paint,edge){
  B(x-w/2,y,z-t/2,x+w/2,y+.109,z+t/2,paint);
  frame(x-w/2+.02,x+w/2-.02,y-.017,z-t/2+.02,z+t/2-.02,edge,.029);
}
function pubSigns(){
  B(3.224,-.233,5.017,5.753,.069,6.01,ashwood);
  plaque(4.489,-.277,5.525,2.747,1.087,green,claret);
  frame(3.221,5.757,-.308,5.052,5.984,gold,.024);
  type('ROOFTOP PATIO',4.488,-.341,5.732,2.329,.324,gold,3,.071,bronze,-.067,-.054);
  type('PIANO BAR',4.489,-.349,5.305,1.863,.248,gold,3,.076,bronze);
  // Tall two-sided projecting sign. The two cylindrical collars remain
  // visible between the face boxes and the corner support.
  const t=9.031,low=4.975;
  B(.815,-.883,low,.993,-.154,t,black);
  for(const z of [low+.061,t-.153]){
    B(.782,-1.036,z,.998,.087,z+.063,bronze);
    bar(.896,-.941,z-.027,.114,.071,lead,6);
  }
  for(const sign of pair){
    place(v(.913+.094*sign,-.536,0),Y.scale(sign),()=>{
      plaque(0,-.016,(t+low)/2,.763,t-low,claret,black);
      for(let i=0;i<7;i++){
        const z=t-.341-i*.552;
        B(-.308,-.029,z-.247,.312,-.005,z+.242,green);
        type('PAUPERS'[i],0,-.111,z,.391,.342,gold,3,.083,bronze);
      }
    });
    const p=v(.964+sign*.611,-.633,t-.014);
    rod(v(.953,-.121,t-.004),p,.033,black,6);
    rod(p,p.add(v(0,0,-.193)),.024,black,6);
    bar(p.x,p.y,p.z-.231,.096,.126,metal,7,.067);
    bar(p.x,p.y,p.z-.243,.012,.092,luminous,8);
  }
  B(.046,-.216,1.648,1.351,-.144,2.439,black);
  menu(.684,-.219,1.705,1.12,.662,coal,ivory);
  plaque(8.256,-.187,2.057,.623,.994,black,bronze);
  menu(8.258,-.192,1.744,.469,.54,bone,lead);
  for(const x of [.807,8.189]){
    rod(v(x,-.109,2.934),v(x,-.439,3.172),.041,metal,6);
    globe(x,-.452,3.28,.196,luminous,9,1.08);
  }
  for(const [x,m]of [[3.617,green],[8.171,black]]){
    rod(v(x,-.172,4.683),v(x,-.587,4.747),.032,metal,6);
    place(v(x,-.513,4.488),Y,()=>{
      rod(v(0,-.059,0),v(0,.059,0),.316,m,17);
      loop(0,-.061,0,.286,.018,brass,16);
    });
  }
}

function frontGrille(l,r,s){
  for(let i=0;i<10;i++){
    const u=l+(i+.5)*(r-l)/10;
    bar(u,-.162,s,.764,.015,black,5);
    bar(u,-.162,s+.719,.149,.039,black,5,.006);
    loop(u,-.188,s+.382,.076,.012,black,9,1.731);
  }
  for(const dz of [.058,.287,.602])B(l,-.19,s+dz,r,-.141,s+dz+.035,black);
}
function bankPorch(){
  const a=5.696,b=7.523,d=1.171,top=3.906;
  // The fabric folds over a swept steel frame with a separate valance.
  for(const x of [a+.029,b-.017])rod(v(x,.005,2.759),v(x,-1.047,3.146),.026,metal,5);
  B(a,.001,.14,b,d+.121,.217,ash);
  B(a,-.034,2.957,b,d+.152,4.631,stone);
  B(a-.121,-.157,4.573,b+.109,.231,4.833,rose);
  B(a-.231,-.316,4.784,b+.209,.279,4.926,buff);
  B(a-.289,-.349,4.887,b+.294,.247,4.977,bronze);
  for(const x of [a+.106,6.613,b-.129]){
    B(x-.136,-.244,4.426,x+.136,-.124,4.779,weather);
    B(x-.091,-.257,4.372,x+.112,-.106,4.641,stone);
  }
  const hem=(x,t)=>v(x,-.175-1.024*Math.sin(t*1.338),top-.828*(1-Math.cos(t*1.338)));
  for(let j=0;j<8;j++){
    const l=hem(a-.056,j/8),r=hem(b+.067,j/8);
    const u=hem(a-.056,(j+1)/8),q=hem(b+.067,(j+1)/8);
    quad(u,q,r,l,red);
    const down=Z.scale(-.034);
    quad(l.add(down),r.add(down),q.add(down),u.add(down),claret);
    for(const p of [l,r])rod(p,p===l?u:q,.014,claret,5);
    const edge=hem(a-.056,1).z;
    const ll=v(l.x,-.175,edge),rr=v(r.x,-.175,edge);
    tri(ll,u,l,claret);
    tri(rr,r,q,claret);
  }
  const end=hem(a,1);
  B(a-.065,end.y-.021,end.z-.243,b+.076,end.y+.023,end.z+.006,red);
  for(let j=0;j<=8;j++){
    const u=a-.058+j*(b-a+.116)/8;
    B(u-.005,end.y-.023,end.z-.249,u+.004,end.y+.005,end.z,claret);
  }
  for(const x of [a,b]){
    B(x-.022,-.094,.181,x+.025,d+.083,2.996,rose);
    B(x-.067,-.114,.197,x+.061,.057,3.096,buff);
  }
  for(const [l,r]of [[a,6.05],[6.05,7.153],[7.153,b]]){
    panel(l,r,d,.517,2.922,glass);
    B(l,d-.061,.198,r,d+.131,.581,rosewood);
    frame(l+.019,r-.017,d-.067,.545,2.55,pine,.091);
    B(l,d-.088,2.561,r,d+.032,2.646,ashwood);
  }
  handle(6.215,d-.084,1.011,.484,brass);
  B(a+.028,d-.123,.202,b-.025,d+.017,.249,brass);
  for(const x of [6.041,7.178])bar(x,.409,2.909,.051,.076,luminous,8);
  for(const x of [5.396,7.981]){
    const m=x<6?bone:green;
    for(const u of [x-.242,x+.242]){
      rod(v(u,-.737,.179),v(u,-.398,1.111),.019,black,4);
      rod(v(u,-.193,.179),v(u,-.398,1.111),.019,black,4);
    }
    B(x-.254,-.614,.287,x+.26,-.572,1.052,black);
    menu(x,-.616,.324,.458,.653,m,m===bone?lead:gold);
    if(x>6)for(let j=0;j<3;j++)disc(x,-.62,.448+j*.174,.074,pigments[j],9,.629);
  }
}
function tapRoom(w){
  const d=7.131,h=5.011;
  returnRoom(w,d,h,pine,ashwood,brick,true,true);
  B(.208,.711,.176,1.066,d,.19,bronze);
  B(.302,1.238,1.143,5.471,1.773,1.246,lightOak);
  for(const x of [.957,2.389,3.928,5.31]){
    bar(x,1.498,.181,.963,.074,rosewood,8);
    for(const [u,r]of [[1.316,.077],[1.618,.058]]){
      bar(x,u,1.249,.197,r,warm,8,r*1.127);
      bar(x,u,1.445,.023,r*1.152,bone,8);
    }
    bar(x,2.13,.192,.626,.043,bronze);
    bar(x,2.13,.806,.109,.273,claret,11);
  }
  for(let j=0;j<2;j++){
    const y=3.502+j*1.808;
    B(.388,y,.198,4.981,y+.468,.676,ashwood);
    B(.421,y+.036,.633,4.99,y+.47,.749,claret);
    B(.383,y+.451,.636,4.985,y+.59,1.531,claret);
  }
  for(const x of [1.514,3.522,5.457]){
    for(const y of [2.636,4.574]){
      bar(x,y,.185,.627,.076,bronze,7);
      bar(x,y,.801,.095,.487,pine,14);
      bottle(x-.064,y+.099,.896,.312,green,ivory);
    }
    for(const z of [1.234,1.777,2.276,2.816]){
      B(x-.912,d-.475,z,x+.928,d,z+.067,rosewood);
      B(x-.873,d-.447,z+.06,x+.894,d-.402,z+.084,warm);
      for(let j=0;j<6;j++)bottle(x-.774+j*.301,d-.304,z+.069,.321+.037*(j%3),colours[j+1],cream);
    }
    for(const y of [1.157,3.829]){
      bar(x,y,3.344,1.644,.021,brass,5);
      bar(x,y,3.304,.21,.279,green,12,.064);
      globe(x,y,3.268,.159,luminous,8,1.12);
    }
  }
  B(.716,d-1.483,.174,6.526,d-1.038,1.153,rosewood);
  B(.654,d-1.554,1.111,6.571,d-.966,1.213,lightOak);
  emitter(v(2.661,2.355,3.183),4.93,6.113,0xffd29b,2);
}
function bankWindows(w,z){
  tapRoom(w);
  field(0,w,4.777,z,wall,true);
  const sill=1.28,t=4.613;
  stoneCourses(0,5.697,.123,sill,-.079);
  for(const [a,b]of [[0,1.651],[3.374,3.847],[5.377,5.696],[7.523,w]])
    stoneCourses(a,b,a===0||a>7?.129:sill,a===0||a>7?9.223:4.792,-.094);
  stoneCourses(1.648,5.694,t,4.811,-.131);
  // The two lights are set just behind large squared stone jambs.
  for(const [l,r]of [[1.651,3.374],[3.847,5.377]]){
    B(l-.081,-.144,sill-.126,r+.092,.171,sill+.023,buff);
    for(const x of [l,r]){
      B(x-.091,-.139,sill,x+.064,.24,t,stone);
      B(x-.108,-.177,sill,x-.088,.106,t,rose);
    }
    panel(l,r,.267,sill,t,frontGlass);
    frame(l+.076,r-.076,.187,sill+.035,t-.071,ashwood,.073);
    B(l-.073,-.167,t-.103,r+.079,.283,t+.031,buff);
    frontGrille(l+.042,r-.052,sill);
    type('PAUPERS',(l+r)*.5,.199,2.458,r-l-.254,.317,brass,3,.016,bronze,.021,-.057);
    type('PUB',(l+r)*.5,.198,2.173,(r-l)*.449,.155,brass,3,.014);
  }
  for(let j=0;j<7;j++){
    const x=.453+j*.742;
    B(x-.32,-.129,.482,x+.32,.037,1.133,rose);
    B(x-.281,-.158,.535,x+.281,-.114,1.074,buff);
    frame(x-.231,x+.231,-.189,.579,1.021,stone,.048);
    boss(x,-.192,.798,.163,rose);
  }
  B(0,-.114,.157,5.697,.19,.451,ash);
  B(7.523,-.114,.154,w,.191,.452,ash);
  B(1.567,-.171,4.676,5.592,.133,4.799,buff);
  bankPorch();pubSigns();
}
export function bankFlank(d,h){
  // Local x increases northward from the rear yard.
  const end=d,base=d-22.17,pitch=3.126;
  const lamps=[base+1.512,base+4.826,base+8.531,base+10.006,base+11.481,base+12.956,base+16.655,base+20.059];
  const s=1.546,t=5.092;
  let u=0;
  for(let j=0;j<5;j++){
    const x=base+5.442+j*pitch,l=x-.902,r=x+.919;
    field(u,l,.179,t,wall,j!==0);
    stoneCourses(l,r,.181,s,-.064);
    for(const p of [l,r])B(p-.09,-.136,s,p+.083,.138,t,buff);
    if(j===4)for(const p of [l,r])B(p-.016,.131,s,p+.016,.286,t,rose);
    B(l-.119,-.162,t-.078,r+.128,.173,t+.143,stone);
    B(l-.151,-.147,s-.086,r+.141,.186,s+.021,buff);
    panel(l,r,.137,s,t,glass);
    frame(l+.073,r-.089,.06,s+.092,t-.107,black,.064);
    B(x-.044,.056,s,x+.042,.215,t,ashwood);
    B(l,.044,3.687,r,.202,3.742,ashwood);
    if(j<4){
      reveals(l,r,s,t,.142,1.455,ashwood,j%2?smoke:night);
      B(l+.057,.838,s+.176,r-.049,1.421,s+.266,lightOak);
      for(let k=0;k<3;k++)bottle(l+.296+.428*k,.969,s+.264,.361,k%2?claret:green,bone);
    }
    type('PAUPERS',x,.027,3.086,1.341,.317,brass,3,.011,bronze);
    u=r;
  }
  field(u,end,.178,t,wall,true);
  field(0,end,t,5.9,wall);
  arcade(end,5.9,h,lamps,true);
  stoneCourses(0,base+.731,.169,9.197,-.041);
  stoneCourses(d-3.497,d-2.912,.169,9.246,-.064);
  stoneCourses(d-1.387,d,.174,9.234,-.074);
  for(const x of [1.077,3.946]){
    B(x-.421,-.138,4.932,x+.418,.03,7.416,rose);
    B(x-.363,-.174,5.058,x+.356,-.123,7.31,coal);
    panel(x-.319,x+.312,-.177,5.129,7.259,glass);
    B(x-.369,-.199,6.138,x+.361,-.126,6.181,metal);
  }
  plaque(d-.711,-.216,5.344,1.113,2.747,ashwood,black);
  type('PAUPERS',d-.706,-.248,6.313,.908,.157,ivory,3,.041);
  menu(d-.711,-.235,4.44,.907,1.422,rosewood,bone);
  B(d-.242,-.365,3.974,d-.061,-.163,6.737,coal);
  for(let i=0;i<10;i++)type('PAUPERSPUB'[i],d-.151,-.401,6.543-i*.249,.146,.176,bone,3,.043,black);
  plaque(d-.683,-.185,2.058,1.289,.877,black,slate);
  menu(d-.683,-.206,1.741,1.132,.656,coal,ivory);
  bar(d-6.983,-.139,.186,5.972,.056,black);
  for(let j=0;j<5;j++)B(d-7.069,-.233,.668+j*1.294,d-6.896,.076,.724+j*1.294,bronze);

}

export function shelbyUpper(no,w,z,h,m){
  if(no===539){
    arcade(w,z,h,[2.071,3.689,4.947,6.538],false);
    pediment(w,h);
    roofPatio(w,h);
    return;
  }
  if(no===555)return midocoUpper(w,z,h,m);
  annexPairs(no,w,z,h,m);
}
export function shelbyFront(no,w,h){
  if(no===539)bankWindows(w,h);
  if(no===549)kiboRoom(w,h);
  if(no===555)midocoEntrance(w,h);
}

// Photo-based rooftop patio vocabulary. The depth of the parapet, timber
// lining and seating are estimated. Leave the survey roof fittings clear.
function roofPatio(w,h){
  const floor=h+.124;
  B(.256,4.671,h+.009,w-.262,15.074,floor,ashwood);
  for(let j=0;j<35;j++){
    const y=4.681+j*.295;
    B(.272,y,floor-.011,w-.269,y+.286,floor+.019,j%5?pine:lightOak);
  }
  for(const dir of pair){
    const x=dir<0?.212:w-.212;
    B(x-.078,4.571,h,x+.074,15.124,floor+.814,wall);
    B(x-.123,4.591,floor+.788,x+.119,15.136,floor+.883,stone);
    for(const z of [.902,1.248])B(x-.047,4.597,floor+z,x+.047,15.159,floor+z+.042,claret);
    for(let i=0;i<34;i++){
      const y=4.643+i*.296;
      for(const s of pair)
        rod(v(x,y+.19-s*.198,floor+.916),v(x,y+.19+s*.198,floor+1.253),.017,claret,4);
    }
    for(const y of [4.629,8.125,11.616,15.057])bar(x,y,floor+.801,1.618,.037,slate,6);
  }
  for(const z of [4.702,15.021])B(.154,z-.071,floor,w-.139,z+.071,floor+.826,wall);
  const shade=colour(0x272a47,.0219);
  for(const y of [6.071,9.736,13.357]){
    B(.289,y-.894,floor+1.042,2.753,y+.877,floor+1.136,lightOak);
    for(const x of [.54,2.42])B(x-.054,y-.659,floor,x+.061,y+.647,floor+1.054,bronze);
    bar(1.414,y,floor+1.13,1.329,.034,metal,6);
    bar(1.414,y,floor+2.11,.397,1.181,shade,9,.032);
    for(const [j,m]of [red,leaf,blue].entries()){
      const x=2.984,t=y+(j-1)*.574;
      for(const a of pair)for(const b of pair)
        rod(v(x+a*.198,t+.184*b,floor+.011),v(x+a*.123,t+.125*b,floor+.726),.021,m,5);
      B(x-.167,t-.158,floor+.724,x+.167,t+.169,floor+.809,m);
    }
  }
  B(5.339,5.973,floor,w-.499,13.761,floor+1.034,rosewood);
  B(5.124,5.884,floor+1.035,w-.371,13.87,floor+1.158,lightOak);
  for(const y of [5.971,9.881,13.743])for(const x of [5.539,w-.622])
    B(x-.059,y-.058,floor+1.127,x+.068,y+.059,floor+2.482,ashwood);
  B(5.064,5.626,floor+2.452,w-.196,14.093,floor+2.583,bronze);
  B(5.072,5.633,floor+2.426,5.139,14.077,floor+2.629,ashwood);
  for(const y of [6.351,7.513,8.675,9.884,11.142,12.412,13.598]){
    bar(4.768,y,floor+.023,.723,.049,black,6);
    bar(4.768,y,floor+.737,.082,.224,pine,10);
  }
  for(const y of [4.629,15.057]){
    const point=j=>v(.212+j*(w-.424)/24,y,floor+2.406-.557*Math.sin(j*Math.PI/24));
    for(let j=0;j<24;j++){
      rod(point(j),point(j+1),.011,black,4);
      if(j%2)globe(point(j).x,y,point(j).z-.066,.041,warm,6,1.282);
    }
  }
}

// Lippincott patio. The 2025 street photograph places the north end of
// the railing close to the corner. Keep the Bloor approach to the red
// canopy clear. All of the tables, stools, rails and posts share one block.
function pubStool(x,y,z,m){
  for(const sx of pair)for(const sy of pair){
    rod(v(x+sx*.201,y+sy*.193,.177),v(x+sx*.133,y+sy*.135,z),.022,m,5);
  }
  for(const s of pair){
    rod(v(x-.169,y+s*.158,.519),v(x+.169,y+s*.158,.519),.016,m,5);
    rod(v(x+s*.168,y-.166,.541),v(x+s*.168,y+.166,.541),.016,bronze,4);
  }
  bar(x,y,z-.061,.042,.207,ashwood,10);
  bar(x,y,z-.022,.049,.215,m===ashwood?claret:pine,12);
  bar(x,y,z+.018,.011,.187,m===ashwood?red:lightOak,12);
}
function pubShade(x,y,r,z,m,edge){
  bar(x,y,.178,.055,.242,black,12);
  bar(x,y,.234,z+.253,.026,slate,8);
  for(const t of [1.369,z-.33,z+.399])bar(x,y,t,.087,.049,black,8);
  const p=(i,r,s)=>v(x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4),s);
  for(let i=0;i<8;i++){
    const a=p(i,r,z),b=p(i+1,r,z),u=p(i,r*.191,z+.264),v1=p(i+1,r*.191,z+.264);
    quad(a,b,v1,u,m);quad(b,a,u,v1,m);
    const c=p(i,r,z-.081),d=p(i+1,r,z-.081);
    quad(c,d,b,a,m);
    quad(p(i,r+.003,z-.08),p(i+1,r+.003,z-.08),p(i+1,r+.003,z-.066),p(i,r+.003,z-.066),edge);
    rod(a,u,.012,lead,5);
    rod(v(x,y,z-.263),p(i,r*.597,z+.104),.011,zinc,4);
  }
  bar(x,y,z+.267,.096,r*.253,m,8,.031);
}
function pubRail(length,id){
  B(0,-.033,.22,length,.044,.32,black);
  B(-.016,-.067,1.139,length+.018,.104,1.225,ashwood);
  B(-.022,-.076,1.217,length+.023,.128,1.263,pine);
  const n=Math.ceil(length/1.952),width=length/n;
  const shades=[navy,claret,green,slate,cobalt,ashwood];
  for(let i=0;i<=n;i++){
    const x=width*i;
    B(x-.032,-.052,.164,x+.032,.066,1.18,black);
    if(i===n)break;
    // Open ironwork between printed panels, with a hinged gate at
    // the north end of the table run. Retain views to the high stools.
    if(!id&&[1,4,7].includes(i)){
      B(x+.021,-.031,.379,x+width-.022,.051,.424,black);
      if(i===7){
        B(x+width*.49,-.035,.301,x+width*.51,.053,1.141,black);
        B(x+width*.46,-.068,.969,x+width*.54,-.016,1.002,brass);
      }
      for(let k=0;k<9;k++){
        const u=x+(k+.5)*width/9;
        B(u-.011,-.024,.417,u+.011,.032,1.146,black);
        for(const z of [.597,.93])bar(u,.003,z,.039,.021,bronze,5);
      }
      continue;
    }
    const tone=shades[(i+id)%shades.length];
    B(x+.026,-.011,.299,x+width-.026,.041,1.146,tone);
    // Small copy and the exact drinks promotion are indistinct in both views.
    const motif=(i+id)%3;
    if(motif===0){
      const u=x+width*.674;
      for(let k=0;k<3;k++){
        const t=u+(k-1)*.165;
        const c=[gold,saffron,leaf,sky][(k+i+id)%4];
        quad(v(t-.056,-.025,.416),v(t+.059,-.025,.416),v(t+.077,-.025,.853),v(t-.078,-.025,.853),c);
        panel(t-.064,t+.064,-.027,.782,.811,bone);
        panel(t-.051,t-.038,-.028,.501,.714,cream);
        disc(t+.028,-.032,.824,.081,k===2?leaf:gold,9);
        loop(t+.028,-.034,.824,.072,.008,bone,9);
      }
    }else if(motif===1){
      for(const dx of pair){
        const u=x+width*.724+dx*.081;
        panel(u-.057,u+.057,-.037,.412,.797,dx===1?sky:saffron);
        panel(u-.033,u+.033,-.038,.797,.957,dx===1?sky:saffron);
        panel(u-.042,u+.042,-.043,.495,.686,bone);
        panel(u-.031,u+.031,-.045,.574,.628,claret);
      }
      for(let k=0;k<8;k++)disc(x+width*(.722+.163*Math.cos(k*.796)),-.023,.693+.291*Math.sin(k*.796),.079,k%2?leaf:gold,7);
    }else{
      panel(x+.05,x+width-.062,-.021,.369,.704,sky);
      for(let k=0;k<3;k++){
        const u=x+width*(.461+.19*k);
        disc(u,-.025,.711,.122,[red,gold,saffron][k],10);
        quad(v(u-.034,-.036,.428),v(u+.034,-.036,.428),v(u+.093,-.036,.715),v(u-.093,-.036,.715),bone);
        panel(u-.031,u+.032,-.042,.587,.639,green);
      }
    }
    for(let j=0;j<5;j++){
      const a=x+.109+width*.074*j;
      panel(a,a+.055,-.025,.893,j===0?1.058:1.011,bone);
      panel(a,a+.048,-.027,.791,.838,cream);
    }
    panel(x+.09,x+width*.388,-.023,.366,.383,bone);
  }
}
export function bankPatio(wallX,bloorY){
  const end=.58,width=2.31,len=17.3;
  block(wallX-.006,bloorY-end-len-.077,wallX+width+.079,bloorY-end+.078);
  place(v(0,len+end),Y.scale(-1),()=>{
    place(v(0,-width),X,()=>pubRail(len,0));
    place(v(len,-width),Y,()=>pubRail(width-.148,2));
    place(v(0,-.134),Y.scale(-1),()=>pubRail(width-.134,1));
    const poles=[.152,4.159,8.406,12.845,17.05];
    for(let j=0;j<poles.length;j++){
      const x=poles[j];
      bar(x,-2.279,.176,3.02,.032,metal,7);
      bar(x,-2.279,3.118,.121,.048,lead,7);
      if(!j)continue;
      const l=poles[j-1];
      const sag=k=>v(l+(x-l)*k/18,-2.279,3.152-.229*Math.sin(k*Math.PI/18));
      for(let k=0;k<18;k++){
        rod(sag(k),sag(k+1),.009,black,4);
        if(k%3===0){
          const p=sag(k+1);
          bar(p.x,p.y,p.z-.057,.06,.022,metal,5);
          globe(p.x,p.y,p.z-.089,.039,warm,6,1.21);
        }
      }
    }
    for(const [i,x] of [1.221,3.488,5.727,8.123,10.351,12.693].entries()){
      const y=i%2?-1.397:-1.341,t=i<2?1.093:1.246;
      bar(x,y,.179,.077,.242,black,11);
      bar(x,y,.246,t-.264,.074,metal,8);
      for(let k=0;k<5;k++){
        const u=x-.347+k*.14;
        B(u,y-.396,t-.048,u+.135,y+.394,t,k===1?pine:lightOak);
      }
      for(const s of pair){
        pubStool(x+s*.682,y-.126,t-.369,ashwood);
        if(i===2||i===4)pubStool(x+s*.658,y+.473,t-.369,bronze);
      }
      card(x+.203,y+.198,t+.009,.136,.199,claret,bone);
      for(const s of pair){
        bar(x+s*.145,y-.209,t,.014,.077,cream,8);
        bar(x+s*.145,y-.209,t+.014,.129,.04,s>0?gold:ashwood,9,.057);
        bar(x+s*.145,y-.209,t+.143,.024,.057,ivory,9);
      }
    }
    for(const [i,x]of [1.221,5.727,8.123,12.693,15.947].entries())
      pubShade(x,i===0||i===1?-1.341:i===4?-1.304:-1.397,.933,2.372+i%2*.082,
        i===1||i===2?saffron:cobalt,i===1||i===2?gold:sky);
    // Narrow bar along the inside of the northern rail.
    B(13.817,-2.229,1.131,17.176,-1.781,1.221,rosewood);
    for(const x of [13.932,15.217,17.022]){
      B(x-.051,-1.992,.178,x+.051,-1.867,1.16,black);
      rod(v(x,-2.165,.661),v(x,-1.789,1.123),.024,bronze,4);
    }
    for(const x of [14.202,14.894,15.517,16.663]){
      pubStool(x,-1.482,.844,ashwood);
      bottle(x-.131,-2.014,1.223,.239,x>15?green:ashwood,bone);
      card(x+.132,-2.086,1.225,.119,.138,ink,bone);
    }
    for(const x of [3.44,10.52,16.42])emitter(v(x,-1.823,2.637),3.585,4.083,0xffdd98,2);
  });
}
