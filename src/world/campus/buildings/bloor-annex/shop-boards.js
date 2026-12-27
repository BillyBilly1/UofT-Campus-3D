import {saigonGlass} from './shop-window-art.js';
import {B,v,pair,rod,quad,panel,brass,zinc,cream,oak,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,walnut,maple,lemon,wine,jade,luminous,cool,bar,disc,globe,loop,frame,leaf} from './shop-millwork.js';
import {bottle,plant,counter,register} from './shop-room.js';

const orange=colour(0xe36820),crust=colour(0xd98b36),sauce=colour(0xbd4923),salmon=colour(0xee835c);
function chair(x,y,s,m,high=false){
  const z=high?.91:.648;
  for(const dx of pair)for(const dy of pair){
    const a=x+dx*.161;
    rod(v(a,y+.169*dy,.186),v(x+dx*.139,y+.137*dy,z),.018,metal,5);
    if(dy===s)rod(v(a,y+.137*s,z),v(a,y+.199*s,z+.454),.018,m,6);
  }
  B(x-.188,y-.176,z-.035,x+.188,y+.176,z+.022,m);
  for(const h of [.267,.361])B(x-.182,y+s*(.143+h*.134)-.019,z+h,x+.182,y+s*(.143+h*.134)+.019,z+h+.073,m);
  if(high)rod(v(x-.156,y-.164,.477),v(x+.156,y-.164,.477),.015,zinc,5);
}
function top(x,y,m,w=.72,z=.95){
  bar(x,y,.185,.044,.218,metal,10);
  bar(x,y,.229,z-.286,.044,metal);
  B(x-w*.5,y-.331,z-.06,x+w*.5,y+.331,z,m);
}
function bowl(x,y,z){
  bar(x,y,z,.098,.068,bone,12,.126);
  bar(x,y,z+.098,.005,.12,sauce,12);
  for(let i=0;i<4;i++)globe(x-.079+i*.047,y+.01*(i%2),z+.119,.026,[cream,leaf,salmon,leaf][i],6);
  for(let j=0;j<2;j++)rod(v(x-.131,y+.03+.017*j,z+.116),v(x+.164,y-.075+.017*j,z+.116),.005,walnut,5);
}
function basket(x,y,z,m){
  bar(x,y,z,.074,.119,m,11,.166);
  bar(x,y,z+.073,.013,.17,bone,11);
  for(let k=0;k<8;k++){
    const t=k*2.4,r=.042*Math.sqrt(k);
    globe(x+r*Math.sin(t),y+r*Math.cos(t),z+.135-r*.32,.051,k%3?crust:sauce,6,.91);
  }
}
function cartons(x,y,z,n){
  for(let j=0;j<n;j++){
    const q=x+.198*j;
    B(q-.064,y-.065,z,q+.064,y+.065,z+.144,bone);
    panel(q-.068,q+.068,y-.066,z+.023,z+.043,wine);
    disc(q,y-.069,z+.095,.028,wine,10);
    for(const d of pair)rod(v(q+d*.059,y,z+.131),v(q+d*.091,y,z+.191),.008,cream,4);
    for(let i=0;i<5;i++)globe(q-.043+i*.021,y-.014+.021*(i%2),z+.15,.023,[sauce,leaf,crust][(i+j)%3],5);
  }
}
// White cartons and stainless pass from the So Famous counter photograph.
// https://fr.restaurantguru.com/So-Famous-Toronto
function famous(p){
  const {a,b,mid:x,windows:[[l,r]]}=p;
  counter(l+.123,r-.093,1.76,1.153,wine,zinc,'panel');
  register(r-.653,1.929,1.153);
  cartons(l+.366,2.032,1.153,5);
  B(l+.213,1.788,1.15,l+1.629,1.804,1.603,glazing(-7));
  for(const q of [l+.206,l+1.626])bar(q,1.797,1.15,.493,.016,zinc);
  type('PICK UP',(l+r)/2,1.721,.712,1.183,.216,bone,0,.031);
  B(a+.138,4.236,.19,b-.974,5.396,1.12,zinc);
  B(a+.135,4.145,2.16,b-.956,5.613,2.76,zinc);
  for(let u=a+.328;u<b-1.2;u+=.265)panel(u,u+.216,4.137,2.248,2.542,metal);
  for(let i=0;i<4;i++){
    const q=x-2.38+i*.974;
    bar(q,4.774,1.12,.181,.121,ebony,11,.317);
    rod(v(q+.247,4.774,1.272),v(q+.486,4.665,1.372),.033,metal,7);
    bar(q,4.774,1.298,.009,.271,sauce,11);
  }
  const u=(l+r)/2;
  for(const t of pair)bar(u+t*.824,.356,2.018,p.head-2.018,.009,metal);
  B(u-1.07,.319,1.756,u+1.07,.399,2.046,wine);
  type('TAKEOUT',u,.296,1.9,1.558,.172,luminous,0,.023);
}
// The narrow Kenzo bay retains several illustrated menus below eye level.
// https://torontolife.com/food/introducing-kenzo-ramen-the-newest-contender-in-the-annex-japanese-restaurant-wars/
function kenzo(p){
  const {windows:[[l,r]],a,b,head}=p,x=(l+r)/2;
  B(l+.063,.418,.191,l+.569,4.472,1.116,walnut);
  B(l+.061,.384,1.106,l+.691,4.511,1.186,maple);
  for(let j=0;j<5;j++){
    const y=.772+j*.815;
    bowl(l+.435,y,1.186);
    const q=l+.931;
    for(const d of pair)for(const e of pair)rod(v(q+d*.167,y+e*.165,.184),v(q+d*.13,y+e*.126,.901),.018,ebony,5);
    bar(q,y,.899,.064,.182,walnut,14);
    bar(l+.174,y+.11,1.186,.116,.045,ebony);
    for(const t of pair)rod(v(l+.174,y+.11,1.242),v(l+.188+t*.032,y+.109,1.433),.006,maple,4);
  }
  counter(a+.136,b-.642,4.877,1.134,ebony,maple);
  register(b-1.103,5.032,1.134);
  for(let i=0;i<3;i++){
    const q=a+.567+i*.54;
    for(let j=0;j<7;j++)bar(q,5.131,1.134+j*.056,.075,.067,i===1?wine:bone,10,.134);
  }
  for(let u=a+.21;u<b-.165;u+=.224)B(u,6.003,1.028,u+.059,6.145,head,walnut);
  disc(x+.42,5.962,2.119,.487,wine,26);
  type('RAMEN',x+.42,5.918,2.119,.832,.16,bone,0,.035);
  const w=(r-l-.144)/3;
  for(let i=0;i<3;i++){
    const q=l+.072+w*(i+.5),z=1.236+(i===1?.06:0);
    panel(q-w*.478,q+w*.478,.106,z-.323,z+.324,i===1?wine:ebony);
    disc(q,.093,z,.405*w,bone,20,.873);
    disc(q,.085,z,.354*w,i?crust:walnut,20,.859);
    for(let j=0;j<6;j++){
      const t=j*1.016;
      disc(q+.228*w*Math.cos(t),.078,z+.171*w*Math.sin(t),.112*w,[salmon,jade,cream,leaf,lemon,sauce][(i+j)%6],9);
    }
    type(['SHIO','MISO','SHOYU'][i],q,.087,z+.247,w*.733,.059,bone,0,.014);
    for(const d of pair)panel(q-.14,q+.14,.083,z-.247+d*.014,z-.238+d*.014,cream);
  }
}
// https://restaurantguru.com/Nang-Saigon-Toronto — woven baskets and iced coffee.
function saigon(p){
  const {a,b,windows:[[l,r]]}=p,x=(l+r)/2;
  counter(a+1.344,b-.19,4.717,1.12,jade,oak);
  register(b-.769,4.946,1.12);
  for(let j=0;j<3;j++){
    const z=1.293+j*.457;
    B(a+.176,6.025,z,b-.174,6.461,z+.046,maple);
    for(let i=0;i<7;i++){
      const q=a+.409+i*.717;
      if((i+j)%3===1)plant(q,6.237,z+.046,.354,jade);
      else bar(q,6.237,z+.046,.209,.094,j%2?cream:jade,10,.129);
    }
  }
  for(const u of [l+.381,r-.394]){
    plant(u,.677,.183,1.123,jade);
  }
  for(const u of [x-.328,x+.328]){
    bar(u,.723,2.386,p.head-2.386,.007,brass);
    for(let j=0;j<9;j++)bar(u,.723,2.216+.037*j,.034,.195-.005*(4-j)**2,lemon,12);
  }
  for(const y of [1.613,3.474]){
    top(x,y,oak,1.557);
    for(const d of pair){
      const q=x+.387*d;
      for(const s of pair)chair(q,y+.566*s,s,jade);
      bar(q,y,.95,.071,.16,maple,14,.211);
      bar(q,y,1.021,.008,.209,leaf,14);
      for(let j=0;j<7;j++)globe(q+.098*Math.sin(.91*j),y+.097*Math.cos(.91*j),1.063,.054,[leaf,cream,crust][j%3],6,.68);
      bar(q-.223,y-.144,.95,.175,.041,walnut,10,.058);
      bar(q-.223,y-.144,1.125,.019,.06,cream,10);
      rod(v(q-.23,y-.144,1.132),v(q-.279,y-.145,1.22),.005,ebony,5);
    }
  }
  plant(a+.587,4.663,.186,1.757,walnut);
  saigonGlass(p);
}
// Light walls, group tables, metal chairs and the glazed platform divider.
// https://www.postcard.inc/places/myeongdong-gyoza-kalguksu-korean-restaurant-bloor-toronto-6uBbFu2vtIs
function gyoza(p,{serve}){
  const {a,b,windows:[[l,r]]}=p,x=(l+r)/2;
  B(a+.12,6.312,.186,b-.123,6.414,2.767,cream);
  B(a+.154,3.839,.183,b-.139,6.297,.426,maple);
  B(a+.224,3.617,.184,l-.194,3.842,.307,oak);
  panel(l+.022,r-.041,3.833,.477,1.626,glazing(-7));
  for(const h of [.442,1.625])B(l,3.811,h,r,3.876,h+.043,zinc);
  for(const q of [l,x,r])bar(q,3.844,.426,1.237,.022,metal);
  counter(a+.313,b-.25,5.153,1.288,walnut,zinc,'panel');
  register(b-.914,5.34,1.288);
  for(let j=0;j<3;j++){
    const q=x-.79+j*.447;
    for(let k=0;k<=j+2;k++)bar(q,5.443,1.288+k*.108,.097,.185,zinc,14);
    bar(q,5.443,1.288+(j+3)*.108,.052,.188,zinc,14,.074);
  }
  top(x,1.396,maple,2.463);
  for(const d of pair)bar(x+d*.959,1.396,.184,.717,.038,metal);
  for(let i=-1;i<=1;i++){
    const q=x+.742*i;
    for(const s of pair)chair(q,1.396+s*.586,s,metal);
    serve(q,1.281,.95,'steam',i+1);
    bowl(q,1.54,.95);
  }
  const q=l+.293;
  B(q-.212,.37,.18,q+.212,.815,.964,walnut);
  for(let i=0;i<4;i++)bar(q,.608,.967+i*.094,.09,.175,maple,13);
  serve(q,.608,1.34,'steam',1);
}
// The broad Wild Wing bay is divided by a central vestibule. The television
// arrangement, bar fittings and seat widths are estimates.
// https://www.skipthedishes.com/wild-wing-bloor-street-west
function wild(p,{beerWall,serve}){
  const {a,b,windows,mid,head}=p;
  counter(a+.436,b-.42,4.471,1.223,walnut,ebony,'panel');
  beerWall(mid-1.597,mid+1.597,6.099,brass);
  register(mid+1.384,4.659,1.223);
  for(let j=-2;j<=2;j++){
    const q=mid+j*.219;
    bar(q,4.817,1.223,.539,.038,brass);
    rod(v(q,4.817,1.681),v(q,4.591,1.681),.026,brass,5);
    bar(q,4.612,1.681,.161,.036,j%2?lemon:wine,6);
  }
  for(const [l,r,n]of windows){
    const x=(l+r)/2;
    B(x-1.167,5.983,1.295,x+1.164,6.183,2.675,ebony);
    const turf=n===4?colour(0x78a858,.663):colour(0xbddfe7,.854);
    panel(x-1.117,x+1.117,5.974,1.354,2.618,turf);
    frame(x-1.07,x+1.07,5.952,1.398,2.558,.014,bone,.016);
    panel(x-.011,x+.011,5.942,1.401,2.559,n===3?wine:bone);
    loop(x,5.944,1.982,.21,.014,n===3?wine:bone,20);
    for(const d of pair){
      if(n===3)loop(x+d*.715,5.945,1.985,.184,.012,wine,18);
      else frame(x+d*.909-.161,x+d*.909+.161,5.922,1.695,2.264,.016,bone,.013);
    }
    // Padded continuous benches with stitching behind the high tables.
    B(l+.144,2.017,.188,r-.158,2.593,.68,walnut);
    B(l+.111,1.961,.663,r-.112,2.527,.819,colour(0x633634));
    for(let q=l+.152;q<r-.294;q+=.218)B(q,2.391,.814,q+.214,2.561,1.405,colour(0x643939));
    for(let j=0;j<3;j++){
      const q=l+(r-l)*(j+.5)/3;
      top(q,1.636,walnut,1.074,1.131);
      chair(q,1.069,-1,ebony,true);
      basket(q-.154,1.617,1.131,wine);
      serve(q+.233,1.463,1.131,'glass',0);
      bottle(q+.267,1.762,1.131,.227,j%2?wine:walnut);
      B(q-.252,3.383,head-.13,q+.252,3.493,head,metal);
      B(q-.234,3.392,head-.154,q+.234,3.483,head-.127,luminous);
    }
    const q=l+(r-l)*.5/n;
    loop(q,.086,1.856,.394,.018,lemon,24,.882);
    type(n===3?'WINGS':'BEER',q,.071,1.855,.625,.145,luminous,0,.014);
  }
}
// A low, single-deck fish counter, with a sloping front and bamboo screen.
// The case and seating layout at 482 are estimates.
// https://www.restaurantji.com/on/toronto/japan-sushi-/
function sushi(p,{serve}){
  const {a,b,windows:[[l,r]],head}=p,x=(l+r)/2;
  counter(l+.11,r-.11,.582,.952,walnut,maple,'slat');
  const from=l+.148,to=r-.148;
  for(const q of [from,to]){
    rod(v(q,.569,.954),v(q,.733,1.403),.016,zinc,6);
    rod(v(q,.733,1.403),v(q,1.149,1.403),.016,zinc,6);
    bar(q,1.149,.954,.449,.016,zinc);
    quad(v(q,.569,.954),v(q,.733,1.403),v(q,1.149,1.403),v(q,1.149,.954),glazing(-7));
  }
  quad(v(from,.569,.954),v(to,.569,.954),v(to,.733,1.403),v(from,.733,1.403),glazing(-7));
  quad(v(from,.733,1.403),v(to,.733,1.403),v(to,1.149,1.403),v(from,1.149,1.403),glazing(-7));
  B(from,.716,1.383,to,.781,1.418,zinc);
  B(from,.768,1.361,to,.801,1.393,cool);
  for(let j=0;j<6;j++){
    const q=from+(to-from)*(j+.5)/6;
    const m=[salmon,wine,cream,salmon,leaf,sauce][j];
    B(q-.184,.697,.954,q+.184,1.133,.99,ebony);
    for(let i=0;i<4;i++){
      const u=q-.129+i*.086;
      rod(v(u,.772,1.016),v(u+.031,1.074,1.053),.044,m,7);
      for(let k=0;k<3;k++)rod(v(u-.016,.829+k*.073,1.058+.008*k),v(u+.054,.85+k*.073,1.058+.008*k),.005,bone,4);
    }
  }
  B(l+.063,2.362,1.024,r-.066,2.981,1.125,oak);
  for(const u of [l+.152,r-.162])B(u-.07,2.378,.186,u+.07,2.96,1.032,walnut);
  for(let i=0;i<4;i++){
    const q=l+(r-l)*(i+.5)/4;
    serve(q,2.746,1.125,'maki',i);
    bottle(q+.211,2.539,1.125,.154,ebony);
    chair(q,3.272,1,walnut,true);
  }
  counter(a+.24,b-.19,4.767,1.142,walnut,oak);
  register(a+.918,4.926,1.142);
  for(let q=l+.137;q<r-.072;q+=.094)bar(q,6.215,1.162,head-1.162,.034,maple);
  // Short strip curtain over the pass with the sun motif.
  rod(v(l,.416,2.466),v(r,.416,2.466),.023,ebony,6);
  for(let i=0;i<5;i++){
    const u=l+(r-l)*i/5+.019,t=l+(r-l)*(i+1)/5-.019;
    panel(u,t,.43,2.014,2.484,colour(0x203245));
    if(i===2)disc((u+t)/2,.414,2.247,.167,wine,20);
    else for(const h of [2.061,2.087])panel(u,t,.427,h,h+.011,cream);
  }
}
// Four hanging campaigns in the November 2026 photo. The artwork is
// reconstructed without repeating prices or implying a particular offer.
// https://commons.wikimedia.org/wiki/File:Popeyes_-_553_Bloor_Street_West_in_Toronto,_November_21_2026.jpg
function popeyes(p){
  const {a,b,mid,w,windows:[[l,r]],head}=p;
  const blue=colour(0x22577e,.84),paper=colour(0xffefb5,.71);
  counter(a+.231,b-.932,4.395,1.19,orange,bone,'tile');
  register(a+.836,4.55,1.19);
  register(b-1.438,4.55,1.19);
  B(a+.251,5.437,1.746,b-.273,6.235,2.707,orange);
  const n=5;
  for(let i=0;i<n;i++){
    const q=a+.434+(w-.894)*(i+.5)/n;
    B(q-.625,5.318,1.853,q+.625,5.451,2.619,ebony);
    panel(q-.593,q+.593,5.307,1.892,2.581,i===2?orange:luminous);
    type(['COMBOS','CHICKEN','SIDES','WINGS','DRINKS'][i],q,5.286,2.437,.889,.14,i===2?cream:orange,0,.019);
    for(let j=0;j<4;j++){
      const u=q-.409+j*.264;
      disc(u,5.281,2.184,.117,j%2?sauce:crust,7);
      panel(u-.102,u+.081,5.279,1.994,2.026,metal);
    }
  }
  for(let i=0;i<4;i++)basket(mid-.979+i*.616,4.712,1.19,orange);
  for(const [u,t]of p.windows){
    if(t-u<1.555)continue;
    const chairs=Math.max(2,Math.floor((t-u)/.811));
    B(u+.11,.497,1.093,t-.11,1.087,1.166,oak);
    for(const q of [u+.156,t-.156])B(q-.041,.498,.183,q+.041,1.058,1.099,maple);
    for(let j=0;j<chairs;j++){
      const q=u+(j+.5)*(t-u)/chairs;
      chair(q,1.416,1,j%2?maple:orange,true);
      if(j%2)basket(q,.781,1.166,orange);
      else{
        bar(q,.771,1.166,.198,.049,orange,11,.067);
        bar(q,.771,1.364,.022,.073,bone,11);
        bar(q,.771,1.384,.097,.007,wine);
      }
    }
  }
  const pitch=(r-l)/4,s=Math.min(.473,pitch*.397);
  for(let i=0;i<4;i++){
    const q=l+pitch*(i+.5),ink=i===1||i===3?bone:wine;
    for(const d of pair)bar(q+d*s*.74,.221,1.773,head-1.773,.007,zinc,4);
    B(q-s,.188,.736,q+s,.223,1.803,[paper,blue,paper,orange][i]);
    type(['WINGS','FRIES','CHICKEN','SANDWICH'][i],q,.169,1.619,s*1.73,.11,ink,0,.018);
    panel(q-s*.828,q+s*.794,.181,.831,.866,ink);
    if(i===3){
      for(const [j,m]of [crust,sauce,leaf,crust].entries())disc(q,.172-j*.011,1.033+j*.105,s*.763,m,16,.326);
    }else if(i===1){
      for(let k=-4;k<=4;k++){
        const x=q+k*s*.103;
        rod(v(x,.159,1.094),v(x+k*.024,.159,1.431-(k%3)*.037),.024,lemon,5);
      }
      panel(q-s*.584,q+s*.584,.114,.976,1.201,wine);
      type('P',q,.103,1.087,.106,.14,bone,0,.009);
    }else{
      disc(q,.169,1.145,s*.895,i===2?bone:wine,19,.541);
      for(let k=0;k<7;k++)disc(q+Math.sin(k)*s*.504,.154-.003*k,1.188+Math.cos(k)*.127,s*.291,(i+k)%3?crust:sauce,7,.79);
    }
  }
  const q=l+pitch*1.5;
  loop(q,.195,2.311,.293,.014,wine,20,.52);
  type('OPEN',q,.181,2.311,.447,.096,colour(0xff614d,1.6),0,.011);
}
// The full-width black window graphic, beer glass and smaller upper sheets
// are visible on the Bloor storefront in listing C12658862.
// https://barrycohenhomes.com/home-search/listings/7191835024749692091-524-Bloor-Street-W
function fry(p,{beerWall,serve}){
  const {a,b,windows:[[l,r]]}=p,x=(l+r)/2,w=r-l;
  const dark=colour(0x211e29),gold=colour(0xf4d163,.66);
  counter(a+.817,b-.19,4.616,1.226,ebony,maple,'panel');
  beerWall(a+.793,b-.232,6.077,oak);
  register(a+1.318,4.814,1.226);
  for(const y of [1.421,3.116]){
    top(x,y,walnut,1.719);
    for(const d of pair){
      const q=x+d*.432;
      for(const s of pair)chair(q,y+.532*s,s,walnut);
      basket(q,y-.081,.95,ebony);
      serve(q+.204,y+.14,.95,'glass',0);
      bottle(q-.221,y+.101,.95,.247,jade);
    }
  }
  panel(l+.043,r-.046,.079,.659,1.692,dark);
  panel(l+.05,r-.392,.071,1.672,1.689,gold);
  type('The Best',l+w*.219,.058,1.531,w*.402,.193,bone,5,.019,bone,.224);
  type('Korean',l+w*.369,.056,1.306,w*.383,.219,gold,0,.019);
  type('Fried Chicken',l+w*.287,.054,.972,w*.448,.171,gold,5,.019,gold,.147);
  const q=r-.689;
  disc(q,.049,1.053,.61,bone,28,.64);
  for(let j=0;j<21;j++){
    const d=j*2.398,r=.105*Math.sqrt(j);
    disc(q+r*Math.cos(d),.04-j*.001,1.078+r*.603*Math.sin(d),.147,j%4===0?leaf:Math.cos(d)>0?sauce:crust,9,.76);
  }
  for(let j=0;j<3;j++){
    const u=l+w*[.307,.526,.784][j];
    panel(u-.227,u+.227,.092,1.737,2.274,j?dark:crust);
    type(j?'HAPPY':'BEER',u,.067,2.181,.386,.074,j?gold:bone,0,.017);
    if(j)type('HOUR',u,.063,2.087,.311,.079,gold,0,.017);
    for(const t of pair)disc(u+t*.086,.063,1.91+t*.036,.098,t===1?crust:wine,7);
  }
  const u=l+w*.736;
  type('ICE COLD',u+.101,.067,2.602,.378,.067,luminous,0,.018);
  type('BEER',u+.101,.059,2.494,.364,.093,cool,0,.018);
  panel(u-.264,u-.142,.071,2.502,2.611,gold);
  disc(u-.202,.061,2.62,.065,bone,10,.718);
  panel(u-.211,u-.198,.073,2.451,2.512,bone);
  panel(u-.249,u-.16,.075,2.448,2.461,bone);
}

const rooms={
  362:['sports',wild],366:['wok',famous],372:['ramen',kenzo],450:['pho',saigon],
  467:['gyoza',gyoza],482:['sushi',sushi],524:['fried',fry],553:['fried',popeyes]
};
export function specificDining(p,tools){
  const entry=rooms[p.no];
  if(!entry||entry[0]!==p.fit)return false;
  entry[1](p,tools);
  return true;
}
