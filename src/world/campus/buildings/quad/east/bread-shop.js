// 526–528 Yonge. The 2021 heritage survey predates the café. Kream's
// side-lit script, tiled stools, the two recessed doors and Fry's corner
// glass follow the more recent shop photos. The furnishings behind the
// first room are an interpretation, not an interior survey.
import { B,M,X,Y,Z,v,rod,panel,quad,tri,face,place,group,span,glazing,emitter,grille,
  ash,zinc,lead,iron,lamp,cream,brass,oak } from '../../axis-north/fabric.js';
import { label,enamel,ivory } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { pendant,stool,cashier } from './bay-interiors.js';
import { fryMain,fryBay,kreamBay,fryDepth } from './breadalbane-site.js';
const tea=new M(0xddc2ab,.353),grey=new M(0x8e7369,.0214),paper=new M(0xe4d9cb,.344);
const black=new M(0x1e1b1b,.308),dark=new M(0x47292b,.322),walnut=new M(0x543122,.0218);
const coffee=new M(0x957860,.0218),oakTop=new M(0xcea379,.0218),creamTile=new M(0xd1bbab,.0216);
const tile=new M(0x252221,.361),mist=glazing(-8),leaf=new M(0x315138,.0212),grass=new M(0x647d45,.0212);
const spice=new M(0xaf552a,.317),yolk=new M(0xe1a05b,.337),rose=new M(0xa85265,.267);
const red=new M(0xba2725,1.447),neon=new M(0xff6951,1.518),white=new M(0xf6f0ea,1.246);
const blue=new M(0x5f92f3,1.534),gold=new M(0xf8bf77,1.192),cake=new M(0xfedbb3,.371);
function pen(path,width,ink,at,steps=5){
  // Line and quadratic segments traced from the two signs. Width is in
  // local metres. The projecting return repeats only the circular mark.
  let last=at(path[0][0],path[0][1]);
  for(const [x,y,u,t]of path.slice(1)){
    const a=last;
    if(u===undefined){
      last=at(x,y);
      rod(a,last,width,ink,6);
    }else{
      const q=at(x,y),e=at(u,t);
      for(let j=1;j<=steps;j++){
        const b=j/steps,c=1-b;
        const p=a.scale(c*c).add(q.scale(2*c*b)).add(e.scale(b*b));
        rod(last,p,width,ink,6);
        last=p;
      }
    }
  }
}
function kreamScript(x,y,z,s){
  const at=(u,t)=>v(x+s*u,y,z+s*t);
  for(const path of [
    [[.06,.382],[.032,.039]],[[.274,.348],[.04,.222],[.182,.129,.411,.149]],
    [[.537,.264],[.606,.211,.626,.048],[.669,.265,.827,.287]],
    [[.988,.2],[1.331,.241,1.14,.288],[1.029,.306,.964,.159],[.956,.036,1.367,.147]],
    [[1.538,.267],[1.643,.377,1.715,.216],[1.327,.233,1.422,.13],
      [1.458,.043,1.724,.176],[1.793,.183,1.733,.001]],
    [[1.959,.308],[2.001,.238,1.996,.121],[2.213,.32,2.242,.127],[2.419,.244,2.507,.161]],
  ])pen(path,.022*s,white,at,4);
}
function fryScript(fine){
  const at=y=> (x,t)=>v(x,y,t);
  const strokes=[
    [[.017,.255],[.271,.324]],[[.189,.405],[.016,.062,.123,.068],[.218,.071,.259,.153]],
    [[.541,.574],[.28,.082],[.626,.389,.472,.098],[.481,.037,.59,.108]],
    [[.609,.207],[.749,.202,.742,.318],[.67,.355,.589,.191],[.551,.064,.652,.083],[.747,.093,.796,.164]],
    [[1.239,.561],[.999,.17,.986,.029]],[[1.018,.463],[1.131,.652,1.74,.669],[1.821,.646,1.835,.559]],
    [[1.093,.246],[1.463,.349,1.494,.262]],
    [[1.748,.489],[1.593,.347,1.534,.131],[1.638,.286,1.919,.441],
      [2.277,.509,1.81,.249],[1.902,.178,2.061,.222]],
    [[2.274,.553],[2.018,.181,2.253,.304],[2.417,.419,2.611,.651]],
    [[2.481,.543],[2.054,-.004]],
  ];
  for(const path of strokes){
    if(fine)pen(path,.049,white,at(.021),6);
    pen(path,fine?.027:.036,red,at(-.013),fine?6:3);
  }
}
function disk(x,y,z,r,m){
  rod(v(x,y+.021,z),v(x,y,z),r,m,22);
}
function hoop(x,y,z,r,m,width){
  const pt=i=>v(x+r*Math.cos(i*Math.PI/12),y,z+r*Math.sin(i*Math.PI/12));
  for(let i=0;i<24;i++)rod(pt(i),pt(i+1),width,m,5);
}
function medallion(x,y,z,r){
  rod(v(x,y+.077,z),v(x,y,z),r,black,24);
  hoop(x,y-.012,z,r*.94,white,.017);
  hoop(x,y-.016,z,r*.86,red,.021);
  for(const t of [-1,1]){
    const h=z+t*r*.26;
    for(const d of [-1,1])rod(v(x+d*r*.509,y-.027,h),v(x+d*r*.891,y-.027,h),.021,red,5);
  }
  disk(x,y-.028,z+.092,r*.446,white);
  disk(x+r*.111,y-.047,z+.08,r*.275,dark);
  pen([[-.58,-.44],[-.461,-.256,.492,-.292],[-.243,-.538],[-.21,-.602]],
    .026,white,(u,t)=>v(x+u*r,y-.073,z+t*r),6);
  label('FRY',x,y-.061,z-r*.163,r*.76,r*.254,red);
}
function flyer(x,y,z,w,h,colour,picture){
  B(x-w/2,y+.008,z,x+w/2,y+.026,z+h,colour);
  const u=z+h*.371,r=w*.379;
  disk(x,y,u,r,paper);disk(x,y-.013,u,r*.867,picture);
  for(const [a,b] of [[-.47,.269],[.317,-.47],[.281,.316],[-.188,-.201],[.467,-.116]]){
    rod(v(x+a*r,y-.017,u+b*r),v(x+a*r,y-.027,u+b*r),r*.257,yolk,6);
  }
  for(const t of [.721,.781,.882])panel(x-w*.374,x+w*.321,y+.002,z+t*h,z+(t+.032)*h,cream);
}
function fern(x,y,z,h,w){
  rod(v(x,y,z),v(x,y,z+h*.361),w*.61,cream,10,w*.897);
  rod(v(x,y,z+h*.336),v(x,y,z+h*.371),w*.937,tea,10);
  for(const [a,b,t]of [[.714,.243,1.164],[-.956,-.263,.825],[.318,-.962,.688],[-.344,.926,1.293],
    [-.724,-.723,.714],[.808,.291,.661],[-.629,.797,.973]]){
    const p=v(x,y,z+h*.358),q=p.add(v(a*w*.583,b*w*.583,h*t*.394));
    const d=v(-b*w*.343,a*w*.343,.009);
    const c=q.add(v(a*w*.812,b*w*.812,h*.141));
    rod(p,q,.009,grass,5);
    tri(p,q.add(d),c,leaf);tri(p,c,q.sub(d),grass);
    tri(c,q.add(d),p,grass);tri(q.sub(d),c,p,leaf);
  }
}
function café(){
  const vanilla=new M(0xffe1b6,.304);
  B(.061,.29,.128,4.309,6.14,.291,coffee);
  B(.041,.079,2.788,4.362,6.352,2.987,tea);
  B(.028,.23,.285,.189,6.044,2.789,new M(0xc9825a,.0214));
  B(.142,6.018,.243,4.427,6.116,2.837,creamTile);
  B(4.341,1.69,.301,4.426,6.084,2.832,oak);
  B(.258,3.296,.275,2.931,4.139,1.099,oakTop);
  B(.243,3.199,1.032,2.956,4.179,1.139,vanilla);
  cashier(2.291,3.408,1.146);
  B(.357,3.241,1.14,1.821,3.277,1.839,mist);
  for(const z of [1.137,1.48,1.807]){
    B(.316,3.227,z,1.896,4.104,z+.039,z===1.48?mist:paper);
    if(z<1.75)for(const [i,k]of [cream,yolk,rose,vanilla].entries()){
      const x=.584+i*.333;
      rod(v(x,3.58,z+.034),v(x,3.581,z+.054),.141,cream,9);
      rod(v(x,3.581,z+.053),v(x,3.581,z+.203),.129,k,11);
      rod(v(x,3.581,z+.204),v(x,3.581,z+.217),.13,cream,11);
      for(const u of [-.078,.078])rod(v(x+u,3.581,z+.21),v(x+u,3.581,z+.244),.037,rose,6);
    }
  }
  for(const x of [.33,1.877])B(x-.02,3.242,1.148,x+.02,3.288,1.83,brass);
  panel(.479,3.479,6.002,1.401,2.471,paper);
  kreamScript(1.017,5.989,2.01,.681);
  for(const x of [.674,1.547,2.393])for(let i=0;i<5;i++)panel(x,x+.772,5.975,1.522+.084*i,1.533+.084*i,coffee);
  fern(.762,.956,.308,1.661,.359);
  fern(2.262,.754,.298,.947,.294);
  pendant(.779,2.595,2.581,2.808,cream);
  pendant(2.587,2.557,2.548,2.804,cream);
  emitter(v(1.281,1.453,2.456),4.622,51,0xffc687,2);
  // Display on the front wall. Use the old sill as a low plinth.
  B(.671,.446,.486,2.424,1.488,.551,oakTop);
  for(const x of [.895,1.369,1.83])rod(v(x,.73,.539),v(x,.73,.763),.163,cake,13);
  B(.593,.409,1.668,2.331,.462,1.781,coffee);
  for(let i=0;i<4;i++)flyer(.84+i*.427,.391,1.204,.349,.413,grey,i===2?rose:coffee);
  label('WE ARE OPEN',1.503,.391,1.822,1.402,.116,ivory);
}
function dining(){
  B(4.424,1.685,.108,8.774,7.239,.298,tile);
  B(fryBay,.102,.127,8.774,1.698,.298,tile);
  B(4.426,1.679,2.733,8.801,7.301,2.942,walnut);
  B(fryBay,.103,2.741,8.853,1.688,2.941,dark);
  B(8.738,1.878,.283,8.87,7.318,2.789,walnut);
  B(4.393,7.114,.279,8.741,7.201,2.79,black);
  B(4.522,4.917,.297,7.027,5.936,1.14,dark);
  B(4.492,4.891,1.111,7.095,5.967,1.184,coffee);
  cashier(5.776,5.121,1.191);
  for(const [i,k]of [red,dark,coffee].entries())flyer(5.096+i*1.273,7.091,1.281,1.107,1.268,k,spice);
  for(const y of [1.434,3.65,5.496]){
    B(7.852,y-.393,.315,8.608,y+.396,.947,walnut);
    B(7.468,y-.504,.919,8.643,y+.509,1.004,oakTop);
    for(const t of [-.686,.692])stool(7.945,y+t,.724,dark);
    pendant(7.914,y,2.312,2.821,black);
  }
  B(6.407,.419,1.174,8.353,.903,1.256,coffee);
  for(const x of [6.687,7.646,8.24])B(x-.022,.681,.198,x+.021,.73,1.192,lead);
  for(const x of [6.841,7.062,8.084])rod(v(x,.645,1.257),v(x,.645,1.434),.064,spice,8);
  B(6.717,.389,1.613,7.057,.46,2.021,dark);
  for(const x of [6.811,6.913,7.002])for(let j=0;j<6;j++)B(x-.019,.368,1.627+j*.061,x+.02,.393,1.659+j*.061,red);
  hoop(6.88,.307,2.205,.208,blue,.018);
  label('OPEN',6.88,.275,2.126,.527,.141,neon);
  emitter(v(6.809,1.629,2.451),5.284,49,0xffc087,2);
  emitter(v(7.777,4.227,2.372),4.388,38,0xffc286,2);
}
function frame(a,b,z,h,material){
  B(a,-.024,.132,b,.244,z,tile);
  B(a,.032,h,b,.205,h+.09,material);
  panel(a+.028,b-.034,.068,z+.001,h,mist);
  for(const x of [a+.021,b-.022])B(x-.024,.007,z,x+.028,.176,h,material);
  B(a-.009,.012,z-.019,b+.011,.199,z+.036,material);
  B(a-.014,.012,h-.033,b+.017,.217,h+.067,material);
  for(let u=a+.416;u<b;u+=.416)panel(u,u+.014,-.028,.158,z-.017,ash);
}
function sillLight(x,z,tilt){
  B(x-.091,-.052,z-.107,x+.088,.031,z+.119,lead);
  rod(v(x,-.039,z),v(x+.062,-.143,z+.021),.032,iron,6);
  rod(v(x+.052,-.102,z+.111),v(x+.052+tilt,-.197,z-.053),.064,black,8,.102);
  disk(x+.05+tilt,-.216,z-.049,.054,ivory);
}
function doors(w){
  const d=fryDepth;
  const a=kreamBay,b=fryBay;
  B(a,-.021,.134,b,d+.074,.337,tile);
  B(a+.026,.017,.321,b-.031,d-.103,.342,ash);
  B(a+.016,.013,2.749,b-.008,d+.214,2.893,tea);
  for(const x of [a+.361,b-.361])rod(v(x,.733,2.748),v(x,.733,2.71),.108,gold,10);
  for(const [u,t,m]of [[a,4.346,creamTile],[4.411,b,ash]]){
    const l=u+.247,r=t-.1;
    B(u,d-.011,.297,l,d+.131,2.848,m);
    B(r,d-.023,.291,t,d+.137,2.844,m);
    B(l-.046,d-.062,2.501,r+.043,d+.079,2.803,m);
    B(l-.026,d-.073,.298,r+.027,d+.131,.411,zinc);
    for(const x of [l,r])B(x-.039,d-.086,.301,x+.047,d+.134,2.563,zinc);
    panel(l,r,d,.404,2.488,mist);
    B(l,d-.069,2.452,r,d+.048,2.541,zinc);
    B(l,d-.043,1.236,r,d+.037,1.321,m);
    const pull=u>4?l+.107:r-.107;
    B(pull-.049,d-.114,1.034,pull+.042,d-.017,1.532,lead);
    rod(v(pull,d-.153,1.047),v(pull,d-.153,1.526),.023,zinc,6);
    for(const z of [1.063,1.497])rod(v(pull,d-.048,z),v(pull,d-.152,z),.021,zinc,6);
    B(u+.059,d-.064,1.369,u+.191,d+.029,1.71,black);
    for(let i=0;i<4;i++)panel(u+.08,u+.172,d-.071,1.406+.051*i,1.419+.051*i,ash);
    label(u<4?'526':'528',(l+r)*.5,d-.136,2.566,.383,.154,black);
  }
  B(4.328,d-.041,.314,4.456,d+.149,2.917,ash);
  for(const [x,sign]of [[a,-1],[b,1]]){
    B(x-.058,.018,.149,x+.056,d,.53,tile);
    B(x-.026,.021,2.657,x+.029,d,2.821,tea);
    B(x-.032,d-.196,.343,x+.039,d+.038,2.803,tea);
    const l=v(x,.021,.53),r=v(x,d-.111,.53),t=v(x,d-.111,2.671),u=v(x,.021,2.671);
    if(sign<0)quad(l,r,t,u,mist);else quad(r,l,u,t,mist);
  }
}
function street(w,fit){
  café();dining();doors(w);
  frame(.163,kreamBay-.041,.502,2.731,lead);
  frame(fryBay+.041,w-.334,.503,2.731,iron);
  B(.007,-.063,.146,.173,.213,2.906,creamTile);
  B(w-.366,-.049,.122,w+.003,.263,2.896,creamTile);
  for(const x of [kreamBay,fryBay])B(x-.043,-.031,.16,x+.043,.217,2.861,creamTile);
  for(let j=0;j<6;j++)panel(w-.361,w-.004,-.052,.458+j*.417,.469+j*.417,grey);
  B(w-.376,-.057,.156,w+.02,.288,.543,tile);
  B(.003,-.106,2.747,w-.011,.284,4.162,grey);
  B(.028,-.153,2.804,4.386,.01,4.139,grey);
  B(-.013,-.149,2.769,w+.064,.251,2.857,creamTile);
  B(.013,-.216,2.811,w+.052,.176,2.87,cream);
  kreamScript(.529,-.211,3.363,1.254);
  label('DESSERT    COFFEE    CREAM',2.094,-.197,3.091,2.67,.139,white);
  for(const x of [1.772,2.677])B(x-.008,-.223,3.103,x+.018,-.189,3.221,white);
  kreamScript(.851,.032,1.519,.484);
  B(4.793,-.197,2.963,w-.281,-.111,3.996,black);
  B(4.889,-.214,2.994,w-.312,-.155,3.114,dark);
  medallion(4.687,-.249,3.488,.467);
  fit(fryScript,5.246,-.274,3.189,1.211,1.012,66);
  label('KOREAN FRIED CHICKEN',6.719,-.248,3.019,1.756,.063,ivory);
  label('LLBO',8.316,-.248,3.017,.344,.067,ivory);
  B(6.217,.029,2.366,6.499,.065,2.683,paper);
  label('528',6.354,.022,2.507,.224,.134,black);
  for(const [i,k]of [dark,leaf,paper,tile].entries()){
    flyer(6.655+i*.516,.11,.561,.488,.729,k,i<2?spice:yolk);
  }
  for(const [x,c]of [[6.485,cream],[7.512,paper],[8.243,coffee]]){
    B(x-.129,.117,1.579,x+.142,.141,1.933,c);
    for(const z of [1.688,1.734,1.821])panel(x-.096,x+.091,.109,z,z+.017,black);
  }
  sillLight(w-.171,2.467,-.031);
  // The two pavement menus are just outside the window. Keep clear
  // of the setback and the independently mapped curb furniture.
  for(const [i,x]of [1.465,1.872].entries()){
    const c=i===1?coffee:grey;
    for(const u of [x-.171,x+.171]){
      rod(v(u,-.327,.188),v(u,-.156,.84),.012,brass,5);
      rod(v(u,-.034,.19),v(u,-.157,.707),.012,brass,5);
      B(u-.031,-.338,.176,u+.026,-.283,.204,iron);
    }
    B(x-.183,-.291,.499,x+.182,-.074,.86,c);
    flyer(x,-.298,.526,.294,.317,tile,i===0?cake:rose);
    B(x-.193,-.298,.464,x+.191,-.068,.513,zinc);
  }
  B(.817,-.358,.611,1.267,-.017,.664,oakTop);
  for(const x of [.864,1.214])for(const y of [-.294,-.081])B(x-.021,y-.021,.18,x+.023,y+.023,.644,oak);
  fern(1.01,-.169,.661,.312,.119);
  servicesAtKream();
  emitter(v(5.854,-.464,3.417),3.593,18,0xff8473,2);
}
function servicesAtKream(){
  B(.486,-.089,.167,.676,.005,.327,tile);
  for(const x of [.521,.651])rod(v(x,-.151,.199),v(x,-.151,.651),.028,lead,6);
  rod(v(.498,-.147,.648),v(.679,-.147,.648),.036,ash,7);
  rod(v(.542,-.076,.588),v(.542,-.253,.588),.079,zinc,8);
  disk(.542,-.258,.588,.048,cream);
  fern(.502,.29,.527,.483,.195);
}
function north(){
  frame(.281,1.944,.502,2.713,iron);
  B(-.027,-.048,.162,.289,.263,2.861,creamTile);
  B(-.031,-.054,.152,.273,.266,.543,tile);
  B(1.918,-.046,.138,2.16,.424,2.871,creamTile);
  B(-.088,-.113,2.742,2.237,.244,4.156,grey);
  B(-.113,-.218,2.814,2.262,.221,2.878,cream);
  B(-.111,-.176,2.771,2.237,.219,2.838,creamTile);
  for(let j=0;j<6;j++)panel(.017,.29,-.051,.458+j*.417,.467+j*.417,grey);
  medallion(1.108,-.167,3.477,.483);
  flyer(1.237,.143,.557,1.157,1.48,tile,spice);
  B(.517,.106,2.054,.874,.131,2.338,cream);
  sillLight(.128,2.471,.073);
  B(1.973,-.139,2.363,2.126,-.007,2.636,black);
  B(1.868,-.36,2.047,2.151,-.149,2.337,lead);
  B(1.92,-.365,2.103,2.099,-.111,2.299,ivory);
  rod(v(1.895,-.287,2.37),v(2.108,-.287,2.37),.087,black,6);
}
export function breadShops(){
  group('布雷德奥尔本街角的咖啡店和餐厅 · Kream and The Fry, 526 and 528 Yonge Street');
  elevation(fryMain[0],fryMain[1],street);
  span(fryMain[1],fryMain[2],north);
}
