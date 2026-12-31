import {pearl,shopEntry} from './kensington-parlours.js';
import {woofTable,woofBar,woofGrill,woofPass,woofDrinks} from './baldwin-kitchen.js';
import {goldenPatty} from './baldwin-bakery.js';
import {lowerRiser,place} from './detail.js';
import {porch36} from '../../../simulation/kensington-well.js';
import {shopApron} from './kensington-aprons.js';
import {lostBoys,lola,butterfly,vintage} from './ken-pair.js';
// Kensington Avenue, west side. Volume 2 of the 2025 HCD report records
// 24–52, 54 and 66 separately, though several roofs are contiguous in the
// 3D massing. Entry and window divisions are local to the listed trade.
import {span,B,v,M,rod,quad,tri,pipe,under,side,paint,lit,wall,cream,iron,rail,
  brass,lead,zinc,ash,limestone,shadow,satin,glass,maple,fir,tar,glow,ink,
  ellipse,ring,line,ledge,arc,shade,blade,streetShop,casing,panel,sash,
  gable,stack,door,display} from './market-joinery.js';
import {hall} from './oxford-terrace.js';
const blueBrick=new M(0x366495,.0215),blueWood=new M(0x397788,.0218),
     sage=new M(0x889163,.0215),coal=new M(0x453d3d,.0215),
     wheat=new M(0xc49c5a,.0214),maroon=new M(0x783f31,.0215);
const names={
 '24':'PEARL HARBOR', '38':'LOST BOYS', '40':'LOLA', '44':'CRAZYLOKO',
 '46':'FONG ON', '48':'EOL NATURALS', '56B':'NO SPOT VINTAGE',
 '56D':'KENSINGTON VARIETY','64':'TUTTI FRUTTI','66':'BAZAAR',
 '70':'VINTAGE DEPOT','72':'TRES PIGGIES','76':'GLOBAL CHEESE','187':'GOLDEN PATTY',
};
function ironwork(a,b,z,t){
  for(let x=a+.071;x<b-.076;x+=.246){
    for(let j=z;j<t-.173;j+=.326){
      const q=v(x,-.111,j);
      for(const s of [-1,1]){
        const k=v(x+.122*s,-.127,j+.164);
        rod(q,k,.009,zinc,4);
        rod(k,v(x,-.111,j+.326),.009,zinc,4);
      }
    }
  }
}
function cornice(l,r,h,m){
  ledge(l,r,.071,h-.282,.073,m);
  for(let u=l+.138;u<r-.102;u+=.219)B(u-.047,-.163,h-.195,u+.057,.036,h-.073,m);
  ledge(l-.021,r+.021,.211,h-.10,.158,m);
}
function pitched(l,r,z,rise,m){
  const c=(l+r)/2;
  tri(v(l,-.089,z),v(r,-.089,z),v(c,-.089,z+rise),m);
  for(const x of [l,r])
    rod(v(x,-.128,z),v(c,-.128,z+rise),.071,limestone,4);
  ellipse(c,-.112,z+.208,.202,.202,cream,12);
}
function neighbours(l,r,b,t,count,m,form,trim){
  for(let j=0;j<count;j++)
    sash(l+(r-l)*j/count,l+(r-l)*(j+1)/count,b,t,m,form,trim,limestone);
}
// The recessed 30–36 row is behind a line of wood porches. 28 is the
// blue café with its own bay, sign bracket and enclosed side deck.
export function westHome(e,h){
  const {l,r,no}=e;
  let [skin,trim,leaf,z]={
    '26':[wall.red,cream,paint.bottle,3.063],
    '28':[blueWood,cream,paint.blue,3.155],
    '30':[wall.rust,limestone,paint.ink,3.183],
    '32':[wall.ox,paint.gold,paint.bottle,3.123],
    '34':[wall.red,cream,paint.sky,3.119],
    '36':[wall.rose,cream,paint.red,3.262]
  }[no];
  hall(e,z,skin,trim,leaf,true);
  const top=h>8.4?6.878:h;
  const dz=e.stairs?e.stairs[0]*e.stairs[1]:0,peak=.145+dz;
  const y=-1.182,frame=no==='32'?paint.gold:no==='26'?paint.green:trim;
  if(e.stairs){
    for(const [u,t] of [[l,e.x-.644],[e.x+.644,r]]){
      if(t-u<.03)continue;
      if(no==='36'&&t===r){
        B(u,y-.082,.133,porch36.l,.003,peak-.053,wall.ox);
        B(porch36.r,y-.082,.133,t,.003,peak-.053,wall.ox);
      }else B(u,y-.082,.133,t,.003,peak-.053,wall.ox);
      B(u,y-.106,peak-.053,t,.019,peak,maple);
      pickets(u+.058,t-.046,y,peak,frame);
      if(no==='30'||no==='32')garden(u+.034,t-.033,-2.331,no==='30'?wall.red:maple,no);
    }
  }
  if(no==='28'){
    pickets(e.b+.119,r-.036,-1.182,.162,blueWood);
    garden(l+.011,e.a-.019,-1.738,maple);
  }
  if(no==='34'||no==='36'){
    // HCD plate 115, left to right. A white balustraded attic loggia
    // belongs to 34. The double-height bay of 36 has a cornice below
    // its tall upper sash and no second-floor balcony on this face.
    if(no==='34'){
      B(l,-1.409,z-.178,r,.072,z-.033,wall.red);
      B(l+.022,-1.421,z-.086,r-.026,-1.354,z-.028,cream);
      for(let u=l+.124;u<r-.117;u+=.286)B(u-.034,-1.394,z-.223,u+.034,-1.285,z-.158,limestone);
      const split=l+(r-l)*.52;
      sash(l,split,z,top,skin,'w',cream,limestone);
      sash(split,r,z,top,skin,'w',paint.wine,limestone);
    }else{
      B(l,-1.423,z-.207,r,.034,z-.02,wall.ox);
      B(l,-1.46,z-.109,r,-1.324,z-.039,cream);
      const a=l+(r-l)*.207,b=r-.169,c=(a+b)*.5;
      panel(l,a,0,z,h,wall.red); panel(b,r,0,z,h,skin);
      // Two shallow brick returns under the narrower east gable.
      const u=c-1.142,t=c+1.142;
      panel(a,u,0,z,h,skin);panel(t,b,0,z,h,skin);
      sash(u,t,z,h,skin,'w',paint.wine,limestone);
      for(const x of [u-.085,t+.085]){
        B(x-.071,-.107,z,x+.071,.017,h-.071,wall.red);
        for(let j=0;j<4;j++)B(x-.093,-.13,h-.713+j*.133,x+.093,.048,h-.637+j*.133,limestone);
      }
      B(a,-.114,h-.151,b,.043,h-.052,cream);
      pipe(l+.131,-.114,z,h,.036,lead,7);
    }
  }else sash(l,r,z,top,skin,'w',trim,limestone);
  if(top<h)sash(l,r,top,h,skin,'w',trim,cream);
  if(no!=='36')B(l,-1.252,.112,r,.027,.158,maple);
  B(l,-1.372,z-.133,r,.053,z-.026,trim);
  for(const u of [l+.087,r-.087]){
    B(u-.063,-1.216,.141,u+.063,-1.072,z-.09,trim);
    for(const t of [.689,z-.384,z-.237])B(u-.09,-1.242,t,u+.09,-1.061,t+.086,trim);
  }
  if(no==='28'){
    rod(v(l+.14,-.118,3.073),v(l+.14,-1.704,3.073),.028,iron);
    for(const d of [-1.567,-1.003])pipe(l+.14,d,2.868,3.097,.013,iron);
    B(l+.089,-1.734,2.241,l+.184,-.849,2.899,paint.white);
    B(l+.169,-1.325,2.384,r-.143,-1.207,2.824,blueWood);
    line('FIKA',e.x,-1.339,2.614,r-l-.721,.227,cream);
  }
  if(no==='30'||no==='32'){
    if(no==='30'){
      garden(1.616,3.986,-2.472,wall.red,'30');
      garden(1.655,3.814,-1.665,fir,'30');
      B(1.717,-.469,z-.074,4.372,-.052,z+.037,limestone);
      for(const u of [1.764,4.25])B(u,-.435,z,u+.078,-.045,5.945,cream);
      B(1.712,-.521,5.877,4.397,-.028,5.993,limestone);
      panel(1.841,4.25,-.404,z+.031,5.877,glass);
      for(const u of [2.462,3.481])B(u,-.442,z+.027,u+.043,-.351,5.881,cream);
    }else{
      garden(-1.141,.116,-2.017,wall.ox);
      B(l,-1.549,z-.15,r,.056,z,paint.gold);
      pickets(l+.089,r-.103,-1.483,z,cream);
      for(const u of [l+.161,r-.177]){
        rod(v(u,-1.432,z-.113),v(u,-1.139,z-.536),.043,maple,5);
        B(u-.021,-1.481,z+.934,u+.021,-.012,z+.982,cream);
      }
    }
    gable(l,r,h,no==='30'?1.724:1.992,skin,trim,'loft',6.224);
  }else if(no==='34'||no==='36'){
    // Steep ends flank a lower dormer with its own eaves and narrow paired sash.
    const left=no==='34';
    if(left){
      B(1.601,-2.634,.133,3.192,-2.533,.513,wall.red);
      pickets(1.631,3.164,-2.587,.513,paint.wine);
      for(const x of [1.635,3.153])B(x-.031,-2.633,.419,x+.031,-2.54,1.537,cream);
    }else sunkenPorch();
    if(left){
      const p=l+.072,q=r-.419,c=(p+q)*.5;
      gable(p,q,h,1.767,skin,cream,'loft',5.37);
      const a=c-.939,b=c+.939;
      B(a-.066,-.812,h-.094,b+.066,-.09,h+.016,cream);
      pickets(a,b,-.753,h+.016,cream);
      for(const u of [a,b]){
        B(u-.056,-.823,h-.031,u+.057,-.712,h+1.07,cream);
        B(u-.081,-.841,h+1.037,u+.081,-.687,h+1.106,limestone);
        B(u-.024,-.768,h+.908,u+.024,-.062,h+.962,cream);
        for(let k=0;k<4;k++)pipe(u,-.576+k*.127,h,h+.933,.019,cream,6);
      }
      for(const u of [p+.152,q-.156])rod(v(u,-.221,h-.036),v(c,-.223,h+1.374),.028,limestone,6);
    }else{
      // One narrow dormer between 34 and 36, clear of both gable faces.
      gable(l+.874,r-.103,h,2.086,wall.red,cream,'loft',5.386);
      const c=l+.206;
      gable(c-.548,c+.548,h,1.109,wall.grey,cream,'loft',2.131);
      for(const u of [c-.454,c+.454])B(u-.044,-.186,h-.178,u+.044,.093,h+.341,cream);
    }
  }
  else cornice(l,r,h,trim);
}
// 54 Kensington, City HCD vol. 2 p.122. The eight openings of each
// storey are continuous across the three shops. The corner, four piers,
// shallow brick heads and stepped parapet use the original City wall.
// Hanging sign depth and sill profiles are estimates from the oblique photo.
function market54(w,h){
  const terra=new M(0xb66a4c,.0215),kiln=new M(0x994731,.0215);
  const pitch=(w-.434)/8;
  for(const [z,t] of [[3.493,6.395],[6.395,h]]){
    panel(0,.218,0,z,t,terra);
    panel(w-.216,w,0,z,t,terra);
    for(let j=0;j<8;j++){
      const a=.218+pitch*j, x=a+pitch*.5;
      sash(a,a+pitch,z,t,terra,'a',iron,limestone);
      const u=t-.162*(t-z),base=z+.218*(t-z);
      // Each voussoir is bounded by two rays from the spring line.
      const radius=pitch*.291;
      for(let i=0;i<9;i++){
        const point=(n,outer)=>{
          const angle=n*Math.PI/9;
          return v(x+(radius+(outer?.098:0))*Math.cos(angle),-.069,
            u-.216+(.216+(outer?.131:0))*Math.sin(angle));
        };
        const l=i+.022,r=i+.977;
        quad(point(l,false),point(l,true),point(r,true),point(r,false),i%3===1?kiln:wall.red);
      }
      B(x-radius-.082,-.162,base-.116,x+radius+.082,-.059,base-.074,limestone);
    }
  }
  // Black storefront lintel and its projecting drip course.
  B(.008,-.224,3.386,w-.006,.058,3.565,coal);
  B(.003,-.312,3.524,w-.004,.082,3.596,iron);
  for(let i=0;i<=8;i++){
    const x=.126+(w-.252)*i/8;
    const width=i===0||i===8?.119:.163;
    B(x-width,-.057,h-.204,x+width,.284,h+(i%2?.016:.229),terra);
    B(x-width-.027,-.099,h-.241,x+width+.027,.021,h-.153,kiln);
    for(const dx of [-.073,.073])B(x+dx-.022,-.098,h-.397,x+dx+.022,.011,h-.238,kiln);
    if(i%2===0)B(x-width-.013,-.073,h+.213,x+width+.013,.304,h+.254,wall.red);
  }
  // The projecting panel sits on the mid-pier, well above the walk.
  const c=w*.5;
  for(const z of [6.268,8.542]){
    B(c-.071,-1.603,z,c+.067,.147,z+.086,iron);
    rod(v(c,-1.422,z),v(c,-.008,z-.51),.023,iron,5);
  }
  B(c-.053,-1.624,6.324,c+.054,-.154,8.558,limestone);
  for(const y of [-1.653,-.173])B(c-.069,y,6.258,c+.073,y+.055,8.628,lead);
}
export function kensington(e,h){
  const {l,r,no,a,b}=e,w=r-l,x=(l+r)*.5;
  const sign=names[no];
  shopApron(e);
  const height={24:2.979,40:2.787,46:2.775,54:2.831,60:2.914,72:2.827,74:2.827,76:2.827,78:2.827,80:2.827}[no];
  if(height&&e.stairs){
    const dz=e.stairs[0]*e.stairs[1];
    place(v(0,0,dz),v(1,0,0),()=>shopEntry(e,height-dz));
  }else if(height)shopEntry(e,height);
  switch(no){
    case '24':
      streetShop(e,coal,paint.black,pearl,2.979,.499,2);
      panel(l,r,0,2.979,3.947,coal);
      blade(l+.032,r-.047,3.17,3.821,paint.ink,paint.gold,sign,2);
      line('GIFT SHOP',x,-.181,3.002,w*.611,.142,paint.ivory,2);
      neighbours(l,r,3.947,7.624,3,coal,'w',paint.ink);
      // Continuous solid upper parapet with stepped masonry and inset
      // gold panel. Behind the sign rise the three historic openings.
      panel(l,r,0,7.624,h,coal);
      for(const [d,z] of [[.114,7.699],[.191,7.876],[.134,8.114]])ledge(l,r,d,z,.087,wheat);
      carvedCrest(l+.032,r-.058,h);
      // HCD p.112. Dark left door with gold numerals and two divided
      // window inscriptions above a stone base on the right.
      B(b+.154,-.043,.12,r-.156,.024,.422,limestone);
      for(let j=1;j<6;j++){
        const u=b+.156+(r-b-.312)*j/6;
        B(u-.009,-.048,.121,u+.009,-.04,.421,ash);
      }
      panel(a+.128,b-.129,e.d-.006,1.86,2.269,paint.black);
      line('24',e.x,e.d-.017,2.074,.451,.232,paint.gold,2);
      for (const [i,p] of [b+.817,r-.825].entries()){
        panel(p-.533,p+.533,.069,2.049,2.261,paint.black);
        line(i?'HARBOR':'PEARL',p,.058,2.154,.927,.126,paint.gold,2);
      }
      for(const y of [.618,.671])B(b+.246,.052,y,r-.242,.068,y+.019,brass);
      line('GIFT SHOP',r-.812,.043,.812,.897,.109,paint.gold,2);
      break;
    case '38':return lostBoys(e,h);
    case '40':return lola(e,h);
    case '42':return butterfly(e,h,blueBrick);
    case '44':return vintage(e,h,bayGlass);
    case '46':
      streetShop(e,wall.ox,iron,'tofu',2.775,.479);
      panel(l,r,0,2.775,3.118,wall.ox);
      // Set the sign on the front fascia. The gold edge on the canopy
      // projects to -.596; leaving the lettering back on the brick wall
      // hid the bottom of every letter at pedestrian eye level.
      B(l+.095,-.584,2.763,r-.164,-.014,3.127,paint.ink);
      place(v(0,-.384,0),v(1,0,0),()=>blade(l+.103,r-.177,2.791,3.127,paint.ink,paint.yellow,sign));
      sash(l,r,3.118,h,wall.ox,'t',cream,limestone);
      gable(l+.191,r-.038,h,1.955,wall.ox,cream,'plain');

      break;
    case '48':case '50':case '52': {
      streetShop(e,maroon,iron,no==='50'?'bulk':no==='52'?'care':'naturals',2.698,.489,2);
      panel(l,r,0,2.698,3.327,maroon);
      const n=no==='48';
      if(!n)B(l,-.173,2.772,r,.011,3.282,paint.bronze);
      if(n)B(l,-.126,2.746,r,.003,2.979,cream);
      if(no==='50')line('ESSENCE',x,-.197,3.032,w-.286,.317,cream,2,.009);
      if(no==='52')line('OF LIFE',x,-.197,3.032,w-.331,.317,cream,2,.009);
      sash(l,r,3.327,h,maroon,'t',cream,limestone);
      for(let j=0;j<18;j++){
        const a=l+j*w/18,b=l+(j+1)*w/18,m=n?(j%2?cream:paint.rose):(j%2?paint.bronze:paint.charcoal);
        quad(v(a,-.043,2.739),v(a,-.736,2.406),v(b,-.736,2.406),v(b,-.043,2.739),m);
        panel(a,b,-.736,2.315,2.406,m);
      }
      pitched(l+.342,r-.339,h,.538,maroon);
      ledge(l,r,.204,h-.114,.153,cream);
      break;
    }
    case '54':case '56B':case '56D': {
      const finish=no==='56B'?paint.indigo:paint.charcoal;
      streetShop(e,wall.red,finish,no==='56B'?'noSpot':no==='56D'?'variety':'corner',2.831,.351,2);
      panel(l,r,0,2.831,3.493,coal);
      if(sign)blade(l+.194,r-.176,2.895,3.344,paint.black,cream,sign);
      else{
        B(l+.109,-.132,2.83,r-.108,.044,3.378,coal);
        line('54',r-.469,-.153,3.035,.289,.17,cream);
      }
      if(no==='56D')market54(r,h);
      break;
    }
    case '58':{
      streetShop(e,wall.brick,paint.blue,'jars',2.822,.391);
      panel(l,r,0,2.822,3.717,wall.brick);
      blade(l+.047,r-.066,2.929,3.644,paint.blue,paint.yellow,'KENSINGTON MARKET',2);
      shade(l+.019,r-.022,-.039,2.934,.832,.253,paint.ivory,paint.blue);
      line('DELI',x,-.891,2.593,.813,.133,paint.blue,2,.009);
      for(const [a,b]of [[l+.103,e.a-.088],[e.b+.096,r-.128]])
        if(b-a>.129)ironwork(a,b,.413,2.448);
      for(const [z,t] of [[3.717,6.471],[6.471,h]])
        sash(l,r,z,t,wall.brick,'t',paint.bronze,limestone);
      cornice(l,r,h,wall.rust);
      break;
    }
    case '60':{
      streetShop(e,wall.rust,iron,'crystal',2.914,.276);
      panel(l,r,0,2.914,3.512,wall.rust);
      blade(l+.304,r-.317,2.941,3.483,new M(0x65406c,.24),cream,'CRYSTAL VISIONS');
      for(const u of [a-.089,b+.076]){
        B(u-.043,-.136,.089,u+.044,.054,2.924,iron);
        B(u-.117,-.158,2.318,u+.111,.003,2.59,brass);
        B(u-.074,-.166,2.353,u+.074,-.152,2.546,lit.gold);
      }
      // Wall, soffit, deck, and mullion returns at the ends of the bow.
      for(const [z,t]of [[3.492,6.442],[6.442,h]]){
        panel(l-.09,r+.09,1.342,z,t,shadow);
        for(const u of [l,r]){
          side(u,-.013,1.377,z,t,wall.brown,u===r);
          B(u-.067,-.104,z,u+.065,.107,t,bronzeFrame);
        }
        under(l,r,-.557,1.369,z,maple);
        under(l,r,-.556,1.368,t,cream,true);
      }
      break;
    }
    case 'EXILE':{
      streetShop(e,paint.yellow,paint.scarlet,'exile',2.847,.194,2);
      panel(l,r,0,2.847,3.711,wall.red);
      B(l,-.213,2.912,r,.029,3.582,paint.yellow);
      for(let j=0;j<9;j++)star(l+.388+j*(w-.776)/8,-.227,3.164,.169,paint.red);
      B(l+.034,-.369,3.485,r-.086,.092,3.858,zinc);
      line('EXILE',x,-.422,3.919,w*.667,.758,paint.scarlet,3,.037);
      for(let j=0;j<16;j++){
        const a=l+.052+j*(w-.104)/16,b=a+(w-.104)/16;
        const m=j%2?limestone:cream;
        quad(v(a,-.221,2.965),v(a,-1.205,2.529),v(b,-1.205,2.529),v(b,-.221,2.965),m);
        panel(a,b,-1.205,2.358,2.529,m);
      }
      for(const u of [l+.052,r-.052]){
        rod(v(u,-.093,2.179),v(u,-1.199,2.491),.024,zinc,6);
        B(u-.044,-.102,.154,u+.048,.032,h,paint.yellow);
      }
      for(const [z,t]of [[3.711,6.524],[6.524,h]]){
        panel(l,l+w*.494,0,z,t,wall.red);
        sash(l+w*.494,r,z,t,wall.red,'w',paint.bronze,iron);
      }
      // Painted brick, metal letters and the rocket motifs on the
      // historic photograph. No freestanding display mannequins.
      for(const [s,t,rise,m]of [[.134,4.414,.256,cream],[.341,4.754,.164,paint.blue],
        [.093,5.659,.279,paint.yellow],[.425,6.318,.173,cream],[.139,7.488,.171,paint.scarlet],
        [.38,8.828,.246,paint.yellow],[.058,8.857,.149,cream]])
        star(l+w*s,-.032,t,rise,m);
      for(const [u,z,m]of [[l+.835,4.451,paint.gold],[l+1.021,6.511,paint.aqua],[l+1.263,7.852,cream]]){
        const point=(s,t)=>v(u+.881*s-.471*t,-.039,z+.471*s+.881*t);
        quad(point(0,-.155),point(.987,-.155),point(.987,.15),point(0,.15),m);
        tri(point(.948,-.207),point(1.434,0),point(.948,.207),m);
        tri(point(-.55,.021),point(.124,-.124),point(.124,.12),paint.scarlet);
        ellipse(u+.612,-.046,z+.324,.159,.159,iron,10);
      }
      B(x+.404,-.267,6.026,r-.423,.024,6.825,paint.yellow);
      star(x+1.28,-.274,6.561,.211,paint.scarlet);
      line('EXILE',x+1.28,-.285,6.201,1.111,.188,paint.scarlet);
      cornice(l,r,h,wall.red);
      break;
    }
    case '64':case '66': {
      const bazaar=no==='66';
      streetShop(e,bazaar?sage:wall.brown,paint.bottle,bazaar?'craft':'fruit',2.768,.392,2);
      panel(l,r,0,2.768,3.397,bazaar?sage:wall.brown);
      if(bazaar){
        shade(l+.018,r-.037,-.023,3.324,.953,.363,paint.gray,cream,.274);
        line(sign,x,-.996,2.816,w-.318,.174,cream);
        // The bars are vertical, with a single intermediate rail.
        for(let u=b+.179;u<r-.149;u+=.153)pipe(u,-.114,.463,2.511,.012,zinc,6);
        for(const h of [.479,1.409,2.489])B(b+.163,-.132,h,r-.135,-.098,h+.035,iron);
        for(const [u,m,dy] of [[b+.509,paint.blue,.067],[b+1.533,cream,0],[r-.516,wall.sand,.133]]){
          B(u-.157,-.157,1.666-dy,u+.164,-.084,2.037-dy,m);
          B(u-.119,-.163,1.72-dy,u+.113,-.148,1.924-dy,m===cream?paint.gold:cream);
          for(const s of [-1,1])rod(v(u+s*.108,-.159,2.013-dy),v(u,-.149,2.196),.009,brass,5);
          pipe(u,-.144,2.153,2.483,.012,zinc);
        }
        for(const u of [a+.31,b+.51,r-.587]){
          rod(v(u,-.263,2.637),v(u,-.263,2.483),.09,iron,9,.163);
          pipe(u,-.263,2.461,2.483,.139,lit.gold,9);
        }
        B(l+.036,-.556,2.637,r-.038,.013,2.733,ink);
        sash(l,r,3.397,h,sage,'t',cream,limestone);
        // Lapped green tile courses, including the cheeks of the upper
        // window. Keep each course clear of the projecting stone sash.
        const shades=[new M(0x819057,.0214),new M(0x929d62,.0214),new M(0x737d54,.0214)];
        for(let i=0;i<22;i++){
          const z=h-.051-i*.136;
          let j=0;
          for(let u=l+.108+(i%2)*.092;u<r-.091;u+=.184,j++){
            if(Math.abs(u-(l+r)*.5)<1.361&&z>3.754&&z<6.19)continue;
            const m=shades[(2*j+i+Math.floor(j/5))%3];
            quad(v(u-.089,-.024,z-.113),v(u+.089,-.024,z-.113),v(u+.089,-.003,z),v(u-.089,-.003,z),m);
            tri(v(u-.089,-.024,z-.113),v(u,-.027,z-.147),v(u+.089,-.024,z-.113),m);
          }
        }
        for(const k of [-1,1])for(let j=0;j<14;j++){
          const u=k===-1?l+.084:r-.219;
          B(u,-.049,.188+j*.173,u+.122,-.019,.318+j*.173,j%2?shades[1]:wall.cream);
        }
      }else{
        blade(l+.049,r-.117,2.914,3.389,paint.green,paint.white,sign,2);
        neighbours(l,r,3.397,h,2,wall.brown,'t',cream);
      }
      ledge(l,r,.145,h-.119,.16,bazaar?sage:wall.red);
      break;
    }
    case '70':case '72':case '74':case '76':case '78':case '80': {
      const [m,t,p,g,d]={
        '70':[wall.ox,paint.ink,cream,'depot',.317],
        '72':[wall.pale,paint.wine,paint.ivory,'tacos',.465],
        '74':[wall.brown,paint.red,paint.yellow,'cutting',.628],
        '76':[wall.rust,paint.red,paint.yellow,'wheels',.66],
        '78':[wall.cream,paint.bottle,cream,'counter',.492],
        '80':[wall.ox,paint.bottle,paint.ivory,'takeaway',.596]
      }[no];
      streetShop(e,m,t,g,2.827,d,2);
      panel(l,r,0,2.827,3.438,m);
      if(sign)blade(l+.046,r-.044,2.892,3.411,t,p,sign);
      else if(no==='80'){
        const a=l+.076,b=r-.067,start=-.028,end=-1.107;
        const bands=[paint.bottle,paint.ivory,sage,paint.white,paint.green,cream,wheat,cream,paint.spruce];
        // Two independently braced fabrics meet at the post separating
        // the short projection over the door from the display bay.
        const joint=e.b+.034;
        for(const [lo,hi,count]of [[a,joint-.024,11],[joint+.024,b,16]]){
        for(let j=0;j<count;j++){
          const u=lo+j*(hi-lo)/count,vv=lo+(j+1)*(hi-lo)/count,m=bands[j%9];
          quad(v(u,start,3.357),v(u,end,2.94),v(vv,end,2.94),v(vv,start,3.357),m);
          quad(v(u,start,3.338),v(vv,start,3.338),v(vv,end,2.921),v(u,end,2.921),m);
          B(u,end-.027,2.751,vv,end+.007,2.944,m);
        }
        rod(v(lo,end,2.749),v(hi,end,2.749),.018,paint.bottle,6);
        }
        for(const x of [a,joint,b]){
          B(x-.034,-.058,2.792,x+.034,.033,3.388,iron);
          rod(v(x,start,2.832),v(x,end,2.919),.018,iron,6);
          rod(v(x,start,3.349),v(x,end,2.933),.019,paint.bottle,7);
        }
        B(joint-.026,end-.031,2.72,joint+.026,end+.029,2.949,paint.bottle);
      }else shade(l+.076,r-.067,-.09,3.348,.767,.426,t,p);
      if(no==='76'){
        // Short stays return to two wall plates just over the fascia.
        // Leave the neighbouring 74 awning clear of unverified lettering.
        for(const u of [x-.263,x+.263]){
          B(u-.056,-.054,3.413,u+.056,.041,3.628,iron);
          rod(v(u,-.029,3.564),v(u,-.377,3.775),.021,brass,7);
          rod(v(u,-.029,3.447),v(u,-.374,3.676),.019,brass,7);
        }
        B(x-.352,-.383,3.657,x+.352,-.351,3.803,iron);
        const rim=(i,y)=>v(x+.572*Math.cos(i*Math.PI/12),y,3.842+.321*Math.sin(i*Math.PI/12));
        for(let i=0;i<24;i++){
          quad(rim(i,-.433),rim(i,-.374),rim(i+1,-.374),rim(i+1,-.433),brass);
          tri(v(x,-.374,3.842),rim(i+1,-.374),rim(i,-.374),paint.wine);
        }
        ellipse(x,-.433,3.842,1.144,.642,paint.yellow,24);
        line('CHEESE',x,-.454,3.842,.873,.146,paint.wine,2);
      }
      if(no==='70'||no==='78')sash(l,r,3.438,h,m,'t',p,limestone);
      else neighbours(l,r,3.438,h,2,m,no==='74'?'a':'w',t);
      if(no!=='80')cornice(l,r,h,m);
      break;
    }
    case '185':{
      door(e,2.934,paint.ink);
      const runs=[
        [l,l+4.336,woofTable,2.081,.827],[l+4.336,l+8.155,woofBar,.184,.805],
        [l+8.155,a,woofGrill,.163,.472],[b,r-4.112,woofPass,.109,.967],
        [r-4.112,r,woofDrinks,.171,.456]
      ];
      for(const [u,v,room,sill,z]of runs){
        panel(u,u+sill,0,0,2.934,wall.brown);
        panel(v-.134,v,0,0,2.934,wall.brown);
        display(u+sill,v-.134,z,2.934,iron,room,v-u>4?3:2);
        B(u+sill-.066,-.09,.136,u+sill+.021,.08,2.947,zinc);
      }
      panel(l,r,0,2.934,3.74,wall.brown);
      const breaks=[l,l+4.336,l+8.155,a,b,r-4.112,r];
      for(let j=1;j<breaks.length;j++){
        const u=breaks[j-1],v=breaks[j];
        neighbours(u,v,3.74,h,v-u>3.1?2:1,wall.brown,j===3?'a':'w',cream);
        // Shafts flank the reveal. Do not project the awning posts
        // across the jamb or into the recessed door's clear opening.
        const offset=u===a?-.111:u===b?.106:0;
        B(u-.042+offset,-.117,.193,u+.043+offset,.023,3.821,iron);
        // Leave the two centre runs clear so the red relief sign is
        // legible above the grill and the doorway from both approaches.
        if(j!==3&&j!==4)shade(u+.086,v-.119,-.083,3.563,1.164,.411,j===2||j===5?paint.bottle:paint.ink,cream);
        if(j===1||j===6){
          const c=(u+v)*.5;
          for(const k of [c-.771,c+.772])for(const s of [-1,1])
            B(k+s*.175-.114,.314,4.612,k+s*.175+.109,.412,h-.773,s<0?cream:wall.sand);
        }
      }
      blade(l+8.263,b+.076,2.991,3.617,paint.red,cream,'WOOFDAWG HOT DOG',2);
      for(const q of [l+8.752,a-.557]){
        B(q-.27,.118,1.582,q+.27,.163,2.318,paint.yellow);
        ellipse(q,.112,1.909,.381,.165,wall.honey,13);
        ellipse(q,.108,1.909,.372,.072,paint.scarlet,12);
        line('HOT DOG',q,.101,2.154,.426,.066,paint.ink,2,.005);
      }
      cornice(l,r,h,limestone);break;
    }
    case '187':
      streetShop(e,wall.gold,paint.bottle,goldenPatty,2.844,.514,3);
      panel(l,r,0,2.844,3.677,wall.gold);
      blade(l+.048,r-.042,2.918,3.564,paint.yellow,paint.green,sign,2);
      neighbours(l,r,3.677,h,2,wall.gold,'t',cream);
      cornice(l,r,h,wall.ox);break;
    default:throw Error('No elevation for '+no);
  }
}

function star(x,y,z,r,m){
  const p=i=>v(x+Math.cos(Math.PI*(.5+i*.2))*r*(i%2?.41:1),y,
    z+Math.sin(Math.PI*(.5+i*.2))*r*(i%2?.41:1));
  for(let i=0;i<10;i++)tri(v(x,y,z),p(i),p(i+1),m);
}

// The city polygon traces both projecting floors, including a short last
// tangent. A continuous room behind the windows has no dividers at the
// survey vertices. The soffit follows the chord of the door below it.
const copper=new M(0x78543d,.416),bronzeFrame=new M(0x503828,.371);
export function arcadeCrown(i,w,h){
  under(0,w,-.012,1.183,3.499,copper,true);
  for(const [z,t]of [[3.501,6.421],[6.421,h]]){
    panel(0,w,.009,z,z+.781,copper);
    panel(0,w,.016,t-.38,t,copper);
    panel(0,w,.038,z+.779,t-.377,glass);
    B(.001,-.046,z,.032,.072,t,bronzeFrame);
    for(const k of [z+.756,z+1.351,t-.419])B(0,-.028,k,w,.086,k+.049,bronzeFrame);
    B(0,-.066,t-.102,w,.132,t+.004,copper);
    if(i===7||i===16)panel(0,w,-.005,z,t,bronzeFrame);
  }
}

// FIKA is a stepped elevation, not two front doors. The projecting part
// occupies its own 3.37 m segment of the municipal footprint.
export function fikaBay(w,h){
  const turquoise=new M(0x378f9b,.241),chalk=new M(0xece7c6,.22);
  // HCD p.114. The porch returns around the bay to the north, and opens
  // opposite the recessed entrance one wall further south.
  const front=-3.787;
  B(-2.439,front,.111,w,-1.218,.157,fir);
  B(0,-1.222,.111,w,.002,.157,fir);
  for(let i=0;i<24;i++){
    const d=front+.157*i;
    B(i<16?-2.437:0,d,.157,w-.018,d+.151,.175,i%3?maple:fir);
  }
  for(const u of [-2.37,-.697,1.276,w-.08]){
    B(u-.061,front-.064,.161,u+.061,front+.058,1.209,maple);
    B(u-.078,front-.079,1.208,u+.078,front+.073,1.264,fir);
  }
  for(const z of [.224,1.054]){
    B(-2.427,front-.048,z,w,front+.043,z+.085,fir);
    B(w-.101,front,z,w-.011,.017,z+.085,fir);
  }
  for(let x=-2.221;x<w-.124;x+=.143)B(x-.024,front-.023,.245,x+.024,front+.024,1.064,maple);
  for(let y=front+.136;y< -.021;y+=.143)B(w-.081,y-.023,.252,w-.034,y+.023,1.066,maple);
  for(const x of [.456,1.84]){
    pipe(x,-1.691,.172,.861,.051,iron,7);
    pipe(x,-1.691,.847,.916,.432,maple,12);
    for(const y of [-2.436,-.964]){
      pipe(x,y,.171,.563,.04,iron);
      pipe(x,y,.556,.609,.217,fir,8);
      for(const s of [-1,1])B(x+.131*s,y+.154,.562,x+.131*s+.036,y+.181,.921,iron);
      B(x-.183,y+.143,.821,x+.19,y+.183,.937,maple);
    }
  }
  // The dark ground-floor transom is flat. Only the upper oriel is
  // canted. Close the sill, the outer cheeks and the sloped head.
  const bow=[[.071,0],[.786,-.384],[w-.797,-.384],[w-.066,0]];
  bayGlass(bow,3.783,6.107,chalk,3.155,true,turquoise,6.878);
  panel(0,.075,0,3.155,6.878,turquoise);
  panel(w-.071,w,0,3.155,6.878,turquoise);
  for(let i=0;i<3;i++)span(bow[i],bow[i+1],len=>{
    for(const z of [3.267,6.298,6.674])ledge(0,len,.123,z,.094,chalk);
    for(let u=.103;u<len-.088;u+=.192)B(u-.028,-.094,6.416,u+.028,-.026,6.684,turquoise);
  });
  for(const [a,b]of [[.065,.786],[.786,w-.797],[w-.797,w-.066]]){
    const left=a<.1?0:-.384,right=b>w-.1?0:-.384;
    quad(v(a,left,6.878),v(b,right,6.878),v(b,.046,6.878),v(a,.046,6.878),tar);
    quad(v(a,.046,3.155),v(b,.046,3.155),v(b,right,3.155),v(a,left,3.155),chalk);
  }
  for(const [z,t,lo,hi,c]of [[0,3.155,.853,2.768,1]]){
    const inset=.347;
    for(const [l,r]of [[0,inset],[w-inset,w]])panel(l,r,0,z,t,turquoise);
    panel(inset,w-inset,0,z,lo,turquoise);
    panel(inset,w-inset,0,hi,t,turquoise);
    for(let p=z+.082;p<t;p+=.128){
      if(p<lo||p>hi)panel(0,w,-.014,p,p+.013,blueWood);
      else for(const [l,r]of [[0,inset],[w-inset,w]])panel(l,r,-.014,p,p+.013,blueWood);
    }
    for(const x of [inset,w-inset])side(x,-.018,1.329,lo,hi,cream,x>inset);
    panel(inset,w-inset,1.328,lo,hi,shadow);
    under(inset,w-inset,-.018,1.329,lo,oakFinish);
    under(inset,w-inset,-.018,1.329,hi,cream,true);
    panel(inset,w-inset,.104,lo,hi,glass);
    casing(inset-.071,w-inset+.071,-.067,lo-.034,hi+.071,chalk,.09);
    for(let j=1;j<c;j++){
      const u=inset+j*(w-2*inset)/c;
      B(u-.032,-.032,lo,u+.032,.149,hi,chalk);
    }
    B(inset-.025,-.076,hi-.471,w-inset+.025,.119,hi-.409,chalk);
    for(const j of [1,2,3,4]) {
      const q=inset+j*(w-2*inset)/5;
      B(q-.017,-.031,hi-.429,q+.017,.116,hi,chalk);
    }
    B(inset-.144,-.187,lo-.094,w-inset+.144,.064,lo+.017,chalk);
    if(!z){
      for(const [u,width,rise] of [[.627,.096,.149],[1.08,.071,.116],[2.409,.121,.201]]){
        rod(v(u,.269,lo),v(u,.269,lo+rise),width*.639,turquoise,9,width);
        pipe(u,.269,lo+rise-.028,lo+rise,width+.012,cream,9);
        for(const dx of [-.123,.036,.094]){
          rod(v(u,.269,lo+rise),v(u+dx,.269,lo+rise*(dx<0?1.86:2.371)),.037,paint.green,6,.009);
        }
      }
      // A small stack of books shares the counter window.
      for(const [j,m]of [iron,maple,cream].entries())
        B(1.334+.036*j,.163,lo+.061*j,1.862-.021*j,.421,lo+.061*(j+1),m);
      // Counter behind the fixed pane with a grinder and demitasses.
      B(.467,.536,lo,w-.443,1.168,1.317,oakFinish);
      B(.422,.492,1.311,w-.398,1.227,1.376,cream);
      for(let j=0;j<15;j++){
        const u=.51+j*.148;
        B(u,.517,lo,u+.036,.546,1.311,maple);
      }
      B(.554,.649,1.375,1.316,1.119,1.477,iron);
      B(.628,.943,1.475,1.237,1.119,1.866,zinc);
      B(.566,.644,1.793,1.297,1.108,1.947,cream);
      for(const x of [.721,1.123]){
        pipe(x,.811,1.717,1.803,.048,brass,6);
        rod(v(x,.812,1.746),v(x+.057,.591,1.746),.019,ink,6);
        pipe(x,.767,1.475,1.584,.069,turquoise,9);
        pipe(x,.858,1.949,2.067,.075,cream,9);
      }
      for(let i=0;i<5;i++)rod(v(2.181,.892,1.376+i*.044),v(2.181,.892,1.466+i*.044),.069,cream,10,.129);
      for(const x of [1.768,2.571]){
        pipe(x,.921,1.375,1.594,.134,wall.brown,10);
        pipe(x,.921,1.593,1.638,.137,brass,10);
        B(x-.084,.781,1.424,x+.088,.829,1.539,chalk);
      }
      for(const x of [.833,2.44]){
        pipe(x,.532,2.413,hi,.013,iron);
        rod(v(x,.532,2.429),v(x,.532,2.208),.094,turquoise,10,.191);
        pipe(x,.532,2.199,2.218,.163,lit.gold,10);
      }
      // A second plane of café stock on the back wall, inside the
      // 1.329 m reveal. Keep all brackets behind the counter equipment.
      for(const u of [.581,w-.594]){
        B(u-.032,1.272,1.976,u+.036,1.332,2.603,fir);
        rod(v(u,1.296,2.141),v(u,1.061,2.267),.018,brass,5);
      }
      B(.458,1.041,2.244,w-.423,1.313,2.291,oakFinish);
      B(.51,1.069,2.215,w-.493,1.116,2.244,lit.white);
      for(const [j,m] of [cream,paint.sky,wall.rose].entries()){
        const q=.74+j*.226,h=2.543-.053*j;
        rod(v(q,1.168,2.291),v(q,1.168,h),.079,m,8,.091);
        pipe(q,1.168,h-.007,h+.031,.098,brass,8);
        panel(q-.051,q+.051,1.073,2.342,h-.027,chalk);
      }
      for(let j=0;j<7;j++){
        const q=w-1.353+j*.107,h=2.578+.054*Math.cos(j*2.19);
        B(q,1.118,2.291,q+.098,1.284,h,[maple,wall.rose,iron,blueWood][j%4]);
        panel(q+.013,q+.085,1.113,h-.081,h-.066,chalk);
      }
      line('FIKA',w/2,.047,1.861,1.133,.216,cream,3,.009);
    }
  }
  for(const x of [.048,w-.169]){
    B(x,-.071,.094,x+.123,.023,h,turquoise);
    for(const z of [2.933,3.124,6.444,6.713])B(x-.038,-.137,z,x+.162,.033,z+.101,chalk);
  }
  for(const z of [3.004,6.681])ledge(0,w,.175,z,.141,cream);
}
const oakFinish=new M(0x825738,.269);

// The planes of the bow share a sill, a header, and two mitred jambs.
// The interior (& shadow plane) continues behind the corners.
function bayGlass(path,z,t,frame,base,fan=false,face=frame,cap=t){
  for(let i=1;i<path.length;i++){
    span(path[i-1],path[i],w=>{
      panel(0,w,0,base,z,face);
      if(cap>t)panel(0,w,0,t,cap,face);
      panel(0,w,.087,z,t,glass);
      panel(0,w,.736,z,t,shadow);
      under(0,w,-.074,.741,z,frame);
      under(0,w,-.062,.741,t,cream,true);
      for(const u of [0,w-.06])B(u,-.05,z,u+.06,.107,t,frame);
      for(const h of [z,t-.041,t-(fan?.49:.813)])B(0,-.049,h,w,.094,h+.054,frame);
      B(0,-.123,z-.103,w,.097,z-.002,limestone);
      if(w>1.002){
        B(w*.5-.027,-.028,z,w*.5+.027,.092,t,frame);
        for(let j=0;j<4;j++)B((j+.5)*w/4-.013,.028,t-.462,(j+.5)*w/4+.013,.092,t,frame);
      }
    });
  }
}
// 26 Kensington. The western recess in the City plan is the stair;
// the forward eastern face belongs to the red part of the semi.
export function redBay(w,h){
  const path=[[.37,0],[.971,-.443],[w-.977,-.443],[w-.36,0]];
  const finish=new M(0x963f33,.0215);
  for(const [floor,low,high,crown]of [[0,1.364,3.214,3.842],[3.842,4.42,6.653,7.398]]){
    panel(0,.376,0,floor,crown,finish);
    panel(w-.365,w,0,floor,crown,finish);
    panel(.37,w-.36,.836,floor,crown,fir);
    bayGlass(path,low,high,cream,floor);
    for(let i=0;i<3;i++)span(path[i],path[i+1],d=>{
      panel(0,d,0,high,crown,finish);
      B(-.023,-.103,high+.088,d+.026,.109,high+.183,cream);
      B(0,-.11,crown-.201,d,.122,crown-.064,limestone);
      casing(.067,d-.069,-.018,floor+.106,low-.176,limestone,.039);
    });
  }
  under(.36,w-.36,-.443,.882,7.398,tar);
  sash(0,w,7.398,h,finish,'w',cream,cream);
  const k=w/2;
  for(const p of [.391,w-.403]){
    B(p-.129,-.12,7.421,p+.128,.061,7.605,cream);
    rod(v(p,-.081,7.482),v(k,-.11,h+2.26),.048,cream);
    B(p-.047,-.111,7.012,p+.049,.116,7.41,cream);
  }
  for(const z of [.818,3.817,7.343])ledge(0,w,.102,z,.049,cream);
}
function carvedCrest(l,r,h){
  const c=(l+r)/2,w=r-l,z=h-.04;
  let p;
  for(let i=0;i<=24;i++){
    const x=l+w*i/24,k=(x-c)/(.5*w),t=z+.707*Math.pow(1-k*k,2);
    if(i){
      const [a,b]=p;
      quad(v(a,-.089,z),v(x,-.089,z),v(x,-.089,t),v(a,-.089,b),coal);
      quad(v(a,-.089,b),v(x,-.089,t),v(x,.233,t),v(a,.233,b),zinc);
      quad(v(a,.233,b),v(x,.233,t),v(x,.233,z),v(a,.233,z),wall.brown);
      rod(v(a,-.133,b),v(x,-.133,t),.067,limestone,5);
    }
    p=[x,t];
  }
  for(const s of [-1,1]){
    arc(c+s*.523,-.145,z+.138,.222,.217,.023,wheat,13);
    ellipse(c+s*.533,-.135,z+.139,.165,.14,wheat,10);
  }
  for(const m of [0,1,2,3,4,5,6,7]){
    const a=m*Math.PI*.25;
    ellipse(c+.138*Math.cos(a),-.147,z+.302+.138*Math.sin(a),.097,.097,cream,8);
  }
  ellipse(c,-.151,z+.31,.13,.13,wheat,12);
}
function pickets(l,r,y,z,m){
  if(r-l<.14)return;
  for(const t of [z+.102,z+.913])B(l,y-.036,t,r,y+.041,t+.059,m);
  const n=Math.ceil((r-l)/.129);
  for(let i=0;i<=n;i++){
    const u=l+(r-l)*i/n;
    B(u-.018,y-.021,z+.148,u+.018,y+.018,z+.916,m);
  }
}
function garden(l,r,y,frame,no){
  if(r-l<.371)return;
  B(l,y,.13,r,y+.62,.28,frame);
  B(l+.051,y+.044,.28,r-.052,y+.557,.318,wall.brown);
  if(no==='30'){
    // A taller upright, a trailing tuft and two low rosettes occupy
    // small groups in the long box. Leave gaps of exposed soil.
    for(const [f,d,height,n]of [[.116,.328,.437,4],[.304,.18,.213,7],[.566,.271,.548,3],[.676,.367,.288,5],[.884,.216,.429,5]]){
      const x=l+(r-l)*(y>-2?1-f:f);
      if(x<l+.133||x>r-.122)continue;
      const p=v(x,y+d,.311);
      for(let k=0;k<n;k++){
        const a=6.283*k/n+f,r=.104+.037*(k%3),z=height*(.782+.221*Math.sin(a))*(y>-2?1.31:1);
        const axis=v(Math.cos(a),Math.sin(a),0),normal=v(-axis.y,axis.x,0);
        const bend=p.add(axis.scale(r*.475)).add(v(0,0,z*.741));
        const tip=p.add(axis.scale(r)).add(v(0,0,z));
        rod(p,bend,.021,sage,5,.037);
        rod(bend,tip,.036,k%2?paint.green:paint.bottle,5,.005);
        if(n===3||n===4&&k%2) {
          rod(tip,tip.add(normal.scale(.025)).add(v(0,0,.099)),.021,wall.rose,6,.058);
        }
      }
    }
    return;
  }
  if(no){
    const spacing=.451;
    for(let u=l+.174,i=0;u<r-.121;u+=spacing,i++){
      const stem=v(u,y+.279+.088*(i%2),.314);
      for(const dx of [-.138,0,.113]){
        const rise=.534-.116*((i+1)%3);
        const tip=stem.add(v(dx,dx*.537,rise));
        rod(stem,tip,.016,sage,5,.009);
        rod(stem.add(v(0,0,.084)),tip.add(v(0,.048,-.027)),.061,paint.bottle,5,.004);
      }
    }
    return;
  }
  for(let u=l+.197;u<r-.09;u+=.252){
    for(const j of [-1,0,1]){
      const p=v(u,y+.277,.318),q=v(u+j*.109,y+(j?.18:.47),j?.511:.648);
      rod(p,q,.037,j?paint.bottle:sage,5,.092);
      rod(q,q.add(v(0,0,.142)),.092,j?paint.green:sage,5,.009);
    }
  }
}

// HCD vol. 2 p.122. The south return is a painted blind wall, not a row
// of shop windows. The individual flowers, seed pods and sunburst are new
// artwork for this wall. Use a single depth per stroke, well off the brick.
export function arcadeSouth(w,h){
  const azul=new M(0x537e8d,.0215),wash=new M(0x96aba2,.0215),
        fern=new M(0x257465,.0215),lawn=new M(0x61965b,.0215),
        heather=new M(0x684765,.0215),orange=new M(0xc4552d,.0215);
  panel(0,w,0,0,h,wall.red);
  panel(.058,w-.184,-.009,.19,h-.229,wash);
  panel(.058,w-.184,-.015,.192,3.177,azul);
  const centre=v(w-3.154,-.017,6.021);
  for(let n=0;n<21;n++){
    const theta=n*Math.PI*2/21;
    const end=(a,d)=>centre.add(v(Math.cos(a)*d,0,Math.sin(a)*d));
    tri(centre,end(theta,2.59),end(theta+.134,2.77),n%2?azul:cream);
  }
  ellipse(centre.x,-.022,centre.z,3.33,3.33,heather,26);
  ellipse(centre.x,-.027,centre.z,3.019,3.019,orange,23);
  ellipse(centre.x-.191,-.033,centre.z+.104,2.401,2.401,paint.gold,26);
  // Long ribbons follow the paving down the lane.
  for(let k=0;k<3;k++){
    const pt=(j,a)=>v(.079+(w-.308)*j/29,-.036-.003*k,2.081-.53*k+.447*Math.sin(j*.592+k*.782)+a);
    for(let j=0;j<29;j++)quad(pt(j,0),pt(j+1,0),pt(j+1,.352),pt(j,.352),[fern,heather,lawn][k]);
  }
  for(const [x,z,r,m]of [[1.57,3.31,.96,orange],[3.937,5.819,1.427,heather],
    [6.054,2.418,.81,cream],[8.526,4.549,1.256,orange],[11.107,2.918,.871,heather],
    [13.258,2.537,.698,paint.gold],[15.861,3.271,.921,orange]]){
    const c=v(x,-.059,z);
    const leaf=(a,d,y)=>v(x+r*Math.cos(a)*d,y,z+r*Math.sin(a)*d);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      quad(c,leaf(a-.302,.678,-.058),leaf(a,1.021,-.058),leaf(a+.302,.644,-.058),m);
      tri(c,leaf(a-.134,.611,-.062),leaf(a+.134,.591,-.062),paint.mango);
    }
    ellipse(x,-.066,z,r*.532,r*.532,coal,13);
    ellipse(x,-.069,z,r*.363,r*.363,cream,11);
    const u=x-r*.297;
    quad(v(u-.058,-.045,.155),v(u+.056,-.045,.155),v(x+.077,-.045,z),v(x-.051,-.045,z),fern);
    for(const i of [-1,1]){
      const t=.423*z+.296*i;
      quad(v(u,-.049,t),v(u+i*r*.597,-.048,t+.156),v(u+i*r*.845,-.048,t+.845),
           v(u+i*r*.321,-.048,t+.56),i<0?fern:lawn);
    }
  }
  for(const x of [.205,w-.149]){
    pipe(x,-.117,.18,h+.018,.067,zinc,8);
    for(const z of [.379,2.571,4.702,7.29,h-.623])B(x-.073,-.194,z,x+.071,.031,z+.049,iron);
  }
  for(let x=1.829;x<w-.854;x+=2.342){
    B(x-.129,-.167,3.373,x+.121,.014,3.522,iron);
    rod(v(x,-.157,3.512),v(x,-.44,3.768),.022,iron,5);
    B(x-.157,-.536,3.723,x+.147,-.348,3.831,iron);
    B(x-.124,-.491,3.709,x+.12,-.356,3.724,lit.white);
  }
  ledge(0,w,.143,h-.158,.173,lead);
}

// No. 36. The lower door and steps share a cut through both ground layers.
function sunkenPorch(){
  const {l,r,nose,run,rise,depth,count,low}=porch36;
  for(let i=0;i<count;i++){
    const d=nose+i*run,z=.137-(i+1)*rise;
    lowerRiser(l,r,d,z,z+rise,wall.ox);
    under(l,r,d,d+run,z,limestone);
    under(l+.022,r-.022,d,d+.036,z+.001,ash);
  }
  under(l,r,nose+run*count,depth+.012,low,ash);
  for(const x of [l,r]){
    side(x,nose,depth+.012,low-.01,.144,wall.red,x===r);
    side(x,-1.264,depth+.012,.143,.847,wall.ox,x===r);
    for(const d of [nose+.031,nose+.932,-1.284])pipe(x,d,.139,1.129,.028,iron,6);
    for(const z of [.274,1.126])rod(v(x,nose,z),v(x,-1.253,z),.029,iron,6);
    for(let d=nose+.162;d< -1.315;d+=.161)pipe(x,d,.28,1.107,.011,iron,5);
  }
  panel(l,r,depth,low,.849,cream);
  // Pale lower door. The 2023 view supports colour and side only;
  // joinery and the fittings are estimates, not a shop window.
  const a=l+.18,b=r-.18;
  B(a,depth-.041,low,b,depth,.766,paint.white);
  for(const x of [a+.057,(a+b)*.5+.033]){
    for(const [d,h] of [[low+.126,low+.807],[low+.937,.631]]){
      B(x,depth-.052,d,x+.471,depth-.036,h,cream);
      B(x+.033,depth-.058,d+.031,x+.439,depth-.05,h-.036,paint.white);
    }
  }
  for(const x of [a-.086,b+.013])B(x,depth-.062,low,x+.071,depth+.023,.747,limestone);
  B(a+.01,depth-.061,low+.016,b-.011,depth-.036,low+.105,zinc);
  B(r-.268,depth-.064,low+.749,r-.211,depth-.031,low+1.065,brass);
  B(r-.39,depth-.068,low+.961,r-.215,depth-.059,low+.985,iron);
  B(l+.198,depth-.128,.73,r-.19,depth-.038,.778,lit.gold);
}
