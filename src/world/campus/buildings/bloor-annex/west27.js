// South side of Bloor. Local X increases west, Y runs into the shop.
// Sources, dates and limits of visibility are in docs/bloor-west27.md.
import {B,v,X,Y,place,span,pair,quad,tri,panel,rod,emitter,glazing,ash,zinc,brass,lead,cream,oak} from '../bloor/detail.js';
import {colour,frame,bar,disc,globe,loop,ebony,bone,metal,walnut,maple,paints} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {counter,register,shell} from './shop-room.js';
import {schedule} from './shop-plans.js';
const mortar=colour(0xa8866e,.0214),clay=colour(0x945948,.0215),buff=colour(0xc09578,.0215),
  stone=colour(0xbba893,.0216),slate=colour(0x4a4644,.0213),cherry=colour(0x814738,.0218),
  creamBrick=colour(0xc39373,.0215),pitch=colour(0x3e3633,.0218),ashlar=colour(0x958174,.0216),
  sash=colour(0x544842,.413),ivory=colour(0xe1dfd5,.0218),trim=colour(0xbeb5a3,.0218),
  blue=colour(0x617182,.414),cloud=colour(0x8797a0,.433),midnight=colour(0x243552,.0218),
  satin=colour(0xc1b4a1,.422),hinge=colour(0x8d8174,.41),cocoa=colour(0x5e4637,.0218),
  ochre=colour(0xae6844,.0218),board=colour(0xa56940,.0218),spruce=colour(0x604530,.0218),
  paper=colour(0xeae3cc,.0219),sky=colour(0x95d3f2,1.39),milk=colour(0xfff7de,1.55),
  navy=colour(0x2e4773,1.088),white=colour(0xf9f3e7,1.28),honey=colour(0xffd688,1.59),
  red=colour(0xc9463b,1.17),onion=colour(0xe2bd75,.0219),rice=colour(0xeee6cf,.0219),
  clear=glazing(-6),high=glazing(-7),glow=colour(0xd96363,1.616);
const rooms=[0x5c463c,0x443e3e,0x696457,0x4a3935,0x656259,0x514439].map((c,i)=>colour(c,.37913+i*.00012));
export function westUpper(no,w,z,h,m){
  if(no===463)cleanersUpper(w,z,h);
  else if(no===525)sushiUpper(w,z,h);
  else if(no===519)opticalUpper(w,z,h);
}
export function westFront(no,w,z,unit){
  if(no===463)cleaners(w,z,unit);
  if(no===525)sushi(w,z,unit);
}
function masonry(a,b,z,t,m,joints=true){
  if(b-a<.003||t-z<.002)return;
  B(a,0,z,b,.174,t,m);
  if(!joints)return;
  const line=m===buff?creamBrick:mortar;
  for(let j=Math.ceil(z/.076);j*.076+.006<t;j++){
    const s=j*.076;
    panel(a,b,-.002,s,s+.004,line);
    const d=j%2*.104;
    for(let x=Math.ceil((a+d)/.208)*.208-d;x+.005<b;x+=.208){
      panel(x,x+.004,-.0028,s+.003,Math.min(t,s+.076),line);
      if(x+.203<b&&s+.074<t&&(j*13+Math.round(x*31))%53===7)
        panel(x+.005,x+.201,-.0032,s+.005,s+.073,m===buff?stone:ashlar);
    }
  }
}
function room(a,b,s,t,frameMat,i,kind,depth=1.121){
  const x=(a+b)/2;
  B(a,.067,s,a+.026,depth,t,ashlar);
  B(b-.027,.067,s,b,depth,t,ashlar);
  B(a,.077,s,b,depth,s+.037,walnut);
  B(a,.088,t-.033,b,depth,t,cream);
  panel(a,b,depth,s,t,rooms[i%6]);
  frame(a,b,.026,s,t,.061,frameMat,.139);
  frame(a+.039,b-.038,.055,s+.042,t-.035,.024,frameMat,.128);
  panel(a+.054,b-.054,.123,s+.048,t-.048,high);
  const cut=s+(t-s)*(kind==='roller'?.313:kind==='split'?.314:.488);
  if(kind!=='single'){
    B(a+.037,.067,cut-.024,b-.035,.156,cut+.023,frameMat);
    B(a+.043,.057,cut-.027,b-.043,.11,cut-.012,ashlar);
  }
  if(kind==='roller'||kind==='double'||kind==='split'){
    B(x-.023,.056,s+.037,x+.024,.158,kind==='roller'?cut:t-.033,frameMat);
    B(x-.013,.042,s+.041,x+.013,.087,kind==='roller'?cut:t-.034,frameMat);
  }
  const drop=kind==='roller'?.354:[.178,.489,.774,.239,.421,.137][i%6];
  const low=t-drop*(t-s);
  B(a+.058,.212,low,b-.059,.246,t-.029,i%2?trim:ivory);
  for(let z=low+.033;z<t-.052;z+=.047)panel(a+.063,b-.063,.208,z,z+.005,stone);
  B(a+.051,.193,low-.018,b-.048,.249,low+.019,ivory);
  bar(b-.086,.219,low-.298,t-low+.211,.005,satin,4);
  bar(b-.086,.219,low-.332,.038,.011,lead,6);
  if(b-a>.576){
    B(a+.042,.307,s+.034,b-.064,.741,s+.087,oak);
    if(i%2===0){
      for(let k=0;k<5;k++){
        const u=a+.071+k*.072;
        B(u,.342,s+.087,u+.069,.538,s+.237+.046*(k%3),[paper,blue,cherry,ivory,slate][k]);
        panel(u+.014,u+.055,.339,s+.137,s+.149,bone);
      }
    }else{
      bar(x-.023,.532,s+.084,.033,.092,metal,9);
      bar(x-.023,.532,s+.111,.192,.014,brass,6);
      bar(x-.023,.532,s+.274,.121,.113,trim,9,.081);
    }
  }
}
function coping(w,h,m){
  B(.001,-.037,h-.28,w,.183,h-.219,m);
  B(0,-.114,h-.154,w,.229,h-.078,ashlar);
  B(.004,-.133,h-.083,w,.309,h+.039,lead);
  for(let x=.073;x<w-.079;x+=.417)B(x,-.124,h-.153,x+.014,.173,h-.079,slate);
}
function punched(w,z,t,holes,m,trim,seed,detail=true){
  let left=0;
  for(const [x,d,s,h,kind] of holes){
    const a=x-d*.5,b=x+d*.5;
    masonry(left,a,z,t,m,detail);masonry(a,b,z,s,m,detail);masonry(a,b,h,t,m,detail);
    room(a,b,s,h,trim,seed++,kind);
    B(a-.083,-.102,s-.117,b+.081,.166,s+.013,stone);
    B(a-.105,-.137,s-.064,b+.108,.139,s-.018,ashlar);
    B(a-.078,-.054,h-.012,b+.074,.143,h+.151,stone);
    for(const u of [a-.025,b-.012])B(u,-.024,s,u+.036,.124,h,ashlar);
    left=b;
  }
  masonry(left,w,z,t,m,detail);
}
function cleanersUpper(w,z,h){
  const s=4.353,t=6.183;
  const pts=[[.783,0],[1.137,-.387],[2.401,-.387],[2.745,0]];
  masonry(0,.783,z,h,buff);masonry(.783,2.745,t+.113,h,buff);
  masonry(2.745,3.536,z,h,buff);masonry(3.536,5.249,z,s,buff);
  masonry(3.536,5.249,t,h,buff);masonry(5.249,w,z,h,buff);
  room(3.536,5.249,s,t,sash,2,'roller');
  B(3.454,-.133,s-.071,5.331,.16,s+.012,stone);
  B(3.433,-.168,s-.049,5.359,.142,s-.016,ivory);
  B(3.491,-.064,t-.012,5.298,.186,t+.128,stone);
  for(let j=0;j<3;j++)span(pts[j],pts[j+1],d=>{
    B(0,0,z,d,.176,s+.014,ivory);
    for(let x=.017;x<d-.026;x+=.089)B(x,-.014,z+.021,x+.013,.091,s-.045,trim);
    B(0,-.049,s-.043,d,.145,s+.038,trim);
    B(0,-.074,s-.019,d,.154,s+.011,paleMetal);
    room(.044,d-.043,s+.011,t,ivory,j+1,j===1?'double':'single');
    for(const u of [.005,d-.078]){
      B(u,-.017,s,u+.079,.18,t+.059,ivory);
      B(u+.024,-.026,s+.013,u+.046,.132,t,whiteWood);
    }
    B(0,-.083,t-.019,d,.118,t+.086,ivory);
    B(0,-.113,t+.066,d,.179,t+.139,lead);
  });
  B(.783,-.043,t+.012,2.745,.242,t+.125,ivory);
  B(1.119,-.413,t+.072,2.408,.068,t+.124,lead);
  const p=i=>v(...pts[i],z);
  quad(p(3),p(2),p(1),p(0),ivory);
  for(const [x,a]of [[2.746,5.084],[5.967,5.369]]){
    bar(x,-.044,z+.056,a-z,.011,metal,5);
    for(let j=0;j<3;j++)B(x-.032,-.068,z+.19+j*.316,x+.04,.041,z+.227+j*.316,metal);
  }
  coping(w,h,buff);
}
const paleMetal=colour(0xc4cbca,.429),whiteWood=colour(0xddd8cf,.0218);
function cleaners(w,z,unit){
  const x=unit.door*w,a=1.809,b=5.007;
  const room=schedule(0,w,unit,463,z);
  Object.assign(room,{sash:blue,sign:midnight,d:.975,axis:x,sill:.761,head:2.817});
  shell(room);
  B(.009,-.058,.137,.457,.338,2.949,slate);
  B(.437,-.026,.152,.537,1.123,2.913,blue);
  B(.451,-.111,.135,1.898,1.123,.194,stone);
  for(let j=0;j<5;j++){
    const y=.037+j*.214;
    B(.53,y,.194,a,y+.01,.197,ash);
  }
  frame(x-.539,x+.54,.904,.194,2.809,.078,cloud,.157);
  panel(x-.477,x+.476,.975,.261,2.747,clear);
  B(x-.448,.934,.197,x+.441,.998,.411,paleMetal);
  B(x-.517,.892,2.441,x+.532,1.018,2.503,cloud);
  bar(x-.37,.849,.952,.513,.019,paleMetal,8);
  for(const s of [1.003,1.404])rod(v(x-.37,.849,s),v(x-.37,.976,s),.017,paleMetal,7);
  B(1.597,.89,.149,1.741,1.078,2.796,blue);
  B(1.702,-.051,.143,1.824,.089,2.894,blue);
  B(1.702,.828,.143,1.824,.999,2.894,blue);
  B(1.702,.082,.143,1.824,.851,.748,blue);
  B(1.702,.082,2.712,1.824,.851,2.894,blue);
  place(v(1.71,.909),v(0,-1),()=>{
    frame(0,.878,.002,.714,2.766,.068,cloud,.124);
    panel(.044,.813,.081,.757,2.701,clear);
  });
  B(a,-.042,.129,b,.319,.742,blue);
  B(a-.011,-.087,.709,b+.043,.196,.761,cloud);
  for(const u of [a,(a+b)/2,b]){
    B(u-.043,-.055,.17,u+.035,.138,2.892,blue);
    B(u-.027,-.079,.181,u+.014,.025,.749,cloud);
  }
  // The two large panes have a row of five smaller transom lights.
  panel(a+.014,b-.013,.062,.751,2.728,clear);
  B(a,-.019,2.268,b,.155,2.333,cloud);
  for(let i=0;i<5;i++)frame(a+(b-a)*i/5,a+(b-a)*(i+1)/5,-.027,2.301,2.786,.029,blue,.107);
  B(a,-.036,2.742,b,.154,2.864,blue);
  type('DRY CLEANING',2.607,.037,1.361,1.202,.09,whiteWood,0,.009);
  type('ALTERATIONS',4.207,.036,1.361,1.057,.085,whiteWood,0,.009);
  type('DONE ON PREMISES',4.207,.035,1.174,1.247,.075,whiteWood,0,.009);
  B(1.915,.091,1.533,2.262,.115,2.063,bone);
  for(let i=0;i<8;i++)panel(1.957,2.228-(i%3)*.039,.088,1.613+i*.047,1.624+i*.047,blue);
  // Keep the paper card above both white lines on the opposite face of the glass.
  B(3.468,.074,1.562,3.978,.096,2.069,paper);
  type('SUEDE',3.722,.065,1.945,.409,.085,metal,1,.007);
  type('LEATHER',3.722,.065,1.73,.428,.084,metal,1,.007);
  for(const k of [0,1])panel(3.516,3.907-.041*k,.061,1.833+k*.034,1.841+k*.034,blue);
  const x2=5.456;
  frame(x2-.427,x2+.426,-.029,.154,2.801,.064,blue,.211);
  panel(x2-.391,x2+.398,.114,.236,2.719,clear);
  B(x2-.36,.137,.536,x2+.365,.168,2.629,ivory);
  B(x2-.398,.052,.173,x2+.392,.181,.532,slate);
  for(let i=0;i<55;i++)panel(x2-.361,x2+.36,.134,.574+i*.037,.581+i*.037,trim);
  B(x2-.382,.038,2.581,x2+.389,.17,2.763,cloud);
  // No invented number over this door. Lettering is too small to resolve.
  B(5.854,-.043,.123,w,.281,2.907,ashlar);
  for(let i=0;i<23;i++)B(5.875,-.079,.174+i*.113,w,.041,.273+i*.113,i%4?trim:stone);
  B(5.918,-.199,1.473,6.108,-.031,1.811,metal);
  B(5.883,-.224,1.748,6.138,-.042,1.863,lead);
  B(.002,-.042,2.78,w,.184,z,blue);
  B(.068,-.279,2.827,w-.059,.078,3.776,midnight);
  B(.083,-.294,2.849,w-.076,-.257,3.758,navy);
  frame(.041,w-.02,-.351,2.794,3.808,.043,paleMetal,.162);
  for(const [word,u,s,d,h]of [['KNOB',.773,3.508,1.037,.299],['HILL',.777,3.104,.872,.295],['SINCE',5.501,3.497,.761,.242],['1954',5.515,3.125,.712,.269]])
    type(word,u,-.327,s,d,h,sky,0,.032);
  type('CLEANERS',3.225,-.337,3.313,3.463,.584,milk,0,.043);
  dryRacks();
}
function dryRacks(){
  // Side-lit shoulder bags on a rail behind the lettering, a numbered
  // paper tag on each. The order and contents of the bags are inferred.
  const pipe=(a,b,y,z)=>rod(v(a,y,z),v(b,y,z),.023,satin,8);
  for(const [j,[a,b,y,z,n]]of [[1.893,4.989,.85,2.239,12],[.378,4.887,5.464,2.297,19]].entries()){
    pipe(a,b,y,z);
    for(const u of [a,b])bar(u,y,.196,z-.196,.023,satin,8);
    for(let i=0;i<n;i++){
      const x=a+.185+(b-a-.37)*i/(n-1),d=y+.052*Math.sin(i*.985);
      place(v(x,d,z),v(.369,.929),()=>{
        const m=[slate,paleMetal,ivory,blue,pitch,wineCloth][(i+2*j)%6];
        const hem=-1.257-(i%4)*.075;
        for(let k=0;k<6;k++){
          const p=t=>v(.046*Math.cos(t*.63),0,.044*Math.sin(t*.63)-.021);
          rod(p(k),p(k+1),.006,metal,4);
        }
        rod(v(-.038,0,-.046),v(0,0,-.126),.006,metal,4);
        for(const s of pair){
          rod(v(0,0,-.116),v(s*.254,0,-.199),.013,maple,6);
          B(s*.224-.056,-.066,hem+.323,s*.224+.054,.054,-.223,m);
          const a=v(0,-.089,-.125),b=v(s*.256,-.089,-.21),c=v(s*.18,-.089,-.488);
          if(s>0)tri(a,c,b,m);else tri(a,b,c,m);
        }
        B(-.198,-.083,hem,.196,.084,-.199,m);
        for(const y of [-.096,.092]){
          panel(-.259,.251,y,hem-.03,-.191,high);
          panel(-.174,.152,y-.005,hem+.018,hem+.024,paleMetal);
        }
        B(-.041,-.112,-.421,.068,-.087,-.289,paper);
        for(let k=0;k<5;k++)panel(-.026+.013*k,-.02+.013*k,-.115,-.372,-.313,metal);
      });
    }
  }
  counter(2.432,4.941,2.968,1.114,blue,satin,'panel');register(3.881,3.082,1.119);
  for(let k=0;k<4;k++){
    const z=1.118+.056*k;
    B(2.677,3.06,z,3.196,3.187,z+.053,k%2?paper:trim);
    B(2.898,3.051,z,2.943,3.201,z+.057,cloud);
  }
}
const wineCloth=colour(0x69443b,.0219);
function sushiUpper(w,z,h){
  const mid=6.713;
  for(const [k,[a,b,s,t]]of [[z,mid,4.235,6.138],[mid,h,7.079,9.047]].entries()){
    const nodes=[1.654,4.581].map(x=>[x,1.772,s,t,'split']);
    punched(w,a,b,nodes,clay,sash,2+k);
    for(const [x] of nodes){
      for(const u of [x-.958,x+.897]){
        B(u,-.044,s-.067,u+.057,.122,t+.028,pitch);
        for(let j=0;j<17;j++)B(u+.008,-.048,s+.011+j*.105,u+.047,-.026,s+.025+j*.105,ashlar);
      }
      B(x-.936,-.121,t-.024,x+.931,.083,t+.139,stone);
    }
  }
  coping(w,h,clay);
}
export function westSide(d,h,m){
  // The first two bays are visible from the 527 photograph. Further
  // openings, screened sections and service installations are inferred.
  for(const [k,[a,b,s,t]]of [[3.864,6.713,4.235,6.138],[6.713,h,7.079,9.047]].entries()){
    const windows=[2.327,4.839,9.835,14.13,17.338,22.917,25.176].map((x,i)=>[x,i<2?1.227:1.077,s,t,i<2?'split':'sash']);
    punched(d,a,b,windows,clay,sash,k,k===0);
  }
  coping(d,h,clay);
  sushiReturn(d);
}
function sushiBoard(w){
  // Two different-length cabinets meet at the wood-clad corner. A roll
  // replaces the first 'o'. The fan is visible on the Bloor face only.
  B(0,-.226,2.794,w,.147,3.864,pitch);
  B(.037,-.279,2.859,w-.028,-.202,3.764,white);
  frame(.002,w,-.319,2.812,3.803,.047,sash,.145);
  B(.001,-.351,3.786,w,.042,3.851,hinge);
  B(.029,-.316,3.765,w-.006,-.285,3.796,milk);
  const front=w>5,x=front?.476:.041,l=front?.924:.132,k=(w-l-.151)/5.102;
  if(front){
    disc(x,-.292,3.326,.363,red,26);
    const tips=i=>v(x+.289*Math.sin(-.793+i*.318),-.312,3.166+.328*Math.cos(-.793+i*.318));
    for(let i=0;i<5;i++){
      tri(v(x,-.31,3.132),tips(i+1),tips(i),milk);
      rod(v(x,-.319,3.138),tips(i),.008,red,5);
    }
    disc(x,-.33,3.138,.042,bone,9);
  }
  type('Sushi',l+1.047*k,-.329,3.462,2.055*k,.424,red,1,.043,red,.104);
  const c=l+2.401*k;
  disc(c,-.324,3.423,.216*k,ebony,17);
  disc(c,-.334,3.483,.223*k,milk,17,.759);
  disc(c,-.345,3.485,.14*k,red,15,.74);
  type('n',l+2.851*k,-.326,3.398,.37*k,.309,red,1,.047);
  type('Bloor',l+4.126*k,-.329,3.467,1.902*k,.427,red,1,.045,red,.103);
  type('L.L.B.O.',l+.343*k,-.316,3.072,.664*k,.122,pitch,1,.032);
  type('Japanese Restaurant',l+1.989*k,-.312,3.064,2.279*k,.152,pitch,1,.032);
  type('516-3456',l+4.386*k,-.314,3.074,1.338*k,.159,pitch,1,.033);
  for(const a of [.714,3.226])panel(l+a*k,l+(a+.102)*k,-.307,3.064,3.087,ebony);
}
function cedar(a,b,s,h){
  const n=Math.ceil((b-a)/.13);
  for(let i=0;i<n;i++){
    const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;
    B(l,-.038,s,r,.123,h,cocoa);
    B(l+.003,-.068,s,r-.004,.107,h,[board,ochre,board,woodLight][i%4]);
    const z=s+.318+i*.409;
    if(z<h-.454)panel(l+.021,l+.026,-.072,z,z+.336,cocoa);
  }
}
const woodLight=colour(0xb7784d,.0218);
function sushiReturn(d){
  cedar(0,.682,.147,2.823);
  B(.662,-.027,.139,3.709,.184,.594,slate);
  frame(.639,3.738,-.061,.572,2.814,.063,satin,.173);
  panel(.695,3.706,.049,.593,2.765,clear);
  for(const u of [1.612,2.711])B(u,-.039,.604,u+.066,.107,2.798,satin);
  B(.667,-.047,1.696,3.706,.094,1.748,satin);
  B(.574,-.081,.541,3.709,.216,.624,hinge);
  rod(v(.995,.019,.39),v(.995,-.204,.39),.079,metal,10);
  disc(.995,-.208,.39,.071,zinc,12);
  sushiBoard(3.786);
  B(3.697,.002,.113,d,.214,3.865,slate);
  B(3.722,-.043,3.615,d,.331,3.859,pitch);
  for(let x=3.751;x<d-.139;x+=.136)B(x,-.083,3.609,x+.065,.117,3.881,lead);
  for(let y=.216;y<3.61;y+=.177)panel(3.772,d,-.002,y,y+.006,lead);
  for(const [i,x] of [4.122,13.927,25.823].entries()){
    bar(x,-.121,.262,9.37,.052,zinc,8);
    for(let j=0;j<7;j++)B(x-.074,-.178,.543+j*1.347,x+.073,.041,.572+j*1.347,metal);
    rod(v(x,-.121,.262),v(x,-.311,.227),.051,zinc,8);
    if(i){
      B(x+.277,-.11,.143,x+1.507,.122,2.416,lead);
      frame(x+.232,x+1.562,-.148,.116,2.503,.062,metal,.143);
      disc(x+.49,-.194,1.171,.036,brass,9);
      B(x+.286,-.425,2.497,x+1.613,.075,2.568,ash);
      B(x+.709,-.239,2.428,x+1.201,-.05,2.509,milk);
    }
  }
  // The lower return behind the shop glazing is hidden in the earlier
  // photograph and painted in the later 527 image. No copied mural art.
  for(let j=0;j<10;j++){
    const u=5.04+j*.336;
    quad(v(u,-.013,.431),v(u+.317,-.013,.43),v(u+.317,-.013,2.681-j%3*.481),v(u,-.013,2.103+j%2*.42),[ochre,blue,stone,pitch][j%4]);
  }
}
function sushi(w,z,unit){
  const door=unit.door*w,l=door-.623,r=door+.632;
  const a=1.517;
  sushiBoard(w+.291);
  masonry(0,.441,.128,2.822,buff);
  for(const u of [.124,.311]){
    bar(u,-.18,.161,.764,.034,zinc);
    rod(v(u,-.18,.922),v(u,.051,.922),.033,zinc,6);
    bar(u,-.18,.622,.107,.052,hinge,7);
    B(u-.071,-.176,.391,u+.073,.004,.427,metal);
  }
  B(.417,.019,.135,.526,1.159,2.911,deepWood);
  B(.431,-.102,.126,a,1.297,.189,stone);
  frame(.469,1.464,.911,.179,2.749,.069,metal,.165);
  B(.525,.978,.227,1.401,1.179,2.692,cocoa);
  B(.608,.949,1.239,1.328,.992,2.42,ebony);
  panel(.634,1.305,.944,1.268,2.397,clear);
  disc(1.229,.904,1.044,.052,brass,13);
  B(1.397,.013,.131,1.554,6.48,2.922,cocoa);
  frame(a-.054,l+.014,-.023,.158,2.824,.079,satin,.141);
  B(a,-.068,.139,l,.183,.293,metal);
  panel(a+.016,l-.014,.057,.291,2.767,clear);
  B(l-.082,-.039,.122,l+.034,.137,2.847,satin);
  B(a+.073,.077,.291,l-.067,.133,.351,lead);
  // Door recess, glass return, mat and the planked corner column.
  quad(v(l,.061,.316),v(l,1.122,.316),v(l,1.122,2.739),v(l,.061,2.739),clear);
  B(l-.073,.051,.171,l+.053,1.16,.366,hinge);
  B(l-.047,.052,2.719,l+.026,1.174,2.812,satin);
  B(l,-.051,.147,r+.071,1.29,.191,stone);
  B(l+.027,-.069,.187,r-.039,.981,.204,ebony);
  for(let j=0;j<13;j++)B(l+.058,.061+j*.067,.204,r-.069,.082+j*.067,.207,slate);
  frame(l,r,1.077,.184,2.785,.066,satin,.143);
  panel(l+.048,r-.042,1.154,.232,2.742,clear);
  B(l+.036,1.084,.219,r-.037,1.206,.353,hinge);
  B(l+.009,1.079,2.424,r-.023,1.197,2.481,hinge);
  bar(l+.133,1.023,.998,.453,.018,satin,8);
  for(const s of [1.021,1.429])rod(v(l+.133,1.023,s),v(l+.133,1.148,s),.018,satin,7);
  B(r-.027,-.02,.149,r+.021,1.196,2.838,board);
  cedar(r-.036,w,.136,2.842);
  B(r-.041,.028,.12,w,.68,2.826,board);
  B(l,-.064,2.764,w,1.235,2.839,board);
  for(let j=0;j<9;j++)B(l,.048+j*.129,2.751,w,.066+j*.129,2.792,woodLight);
  B(3.102,.216,2.045,3.901,.261,2.496,pitch);
  loop(3.496,.206,2.278,.379,.016,colour(0x705dd2,1.69),22,.521);
  type('OPEN',3.492,.179,2.274,.566,.168,glow,1,.014);
  for(const u of [3.184,3.812])bar(u,.231,2.479,.326,.008,metal,4);
  sushiRoom(w);
}
const deepWood=colour(0x56372c,.0218);
function dish(x,y,z,i){
  const fish=[colour(0xeb8d56,.0219),colour(0xc35349,.0219),rice,colour(0xe0a051,.0219)];
  B(x-.179,y-.091,z,x+.179,y+.101,z+.023,ivory);
  for(let j=0;j<3;j++){
    const q=x+.104*(j-1);
    B(q-.039,y-.043,z+.022,q+.039,y+.057,z+.069,rice);
    B(q-.044,y-.053,z+.058,q+.043,y+.068,z+.088,fish[(i+j)%4]);
    for(const d of [-.026,.003,.026])rod(v(q-.042,y+d-.014,z+.089),v(q+.041,y+d+.019,z+.089),.0024,bone,4);
  }
  for(const s of pair)rod(v(x-.168,y-.133+s*.008,z+.015),v(x+.149,y-.133+s*.008,z+.015),.0045,maple,4);
}
function sushiRoom(w){
  B(1.464,.127,.132,w,7.774,.178,woodLight);
  B(1.421,.129,2.824,w,7.836,2.951,cream);
  B(1.485,7.789,.15,w,7.911,2.944,slate);
  // Interlocking wooden blocks project alternately off the east wall.
  for(let j=0;j<13;j++)for(let k=0;k<26;k++){
    const s=.794+j*.148,y=.217+k*.164;
    B(1.54,y,s,1.57+((k+j)%2?.082:.013),y+.157,s+.139,[woodLight,ochre,board,maple][(j+k*3)%4]);
  }
  for(let j=0;j<3;j++){
    const y=.497+1.666*j;
    for(const s of pair){
      const d=y+(s>0?1.219:0);
      B(1.682,d-.057,.211,3.612,d+.057,1.239,board);
      B(1.664,d-.078,1.227,3.636,d+.082,1.276,maple);
      B(1.679,d-.208,.196,3.617,d+.213,.541,walnut);
      B(1.683,d-.224,.525,3.613,d+.228,.622,cocoa);
      for(let k=0;k<12;k++){
        const x=1.72+k*.152;
        B(x,d-.06,.618,x+.01,d+.063,1.222,woodLight);
      }
    }
    B(1.697,y+.298,.937,3.716,y+.89,1.006,deepWood);
    B(1.69,y+.283,1.002,3.732,y+.904,1.024,oak);
    for(const u of [1.962,3.368])bar(u,y+.596,.18,.764,.048,metal,8);
    for(let i=0;i<3;i++){
      const u=1.983+i*.609;
      dish(u,y+.477,1.026,i+j);
      bar(u+.208,y+.682,1.024,.141,.051,ivory,9);
      bar(u+.208,y+.682,1.167,.007,.045,cocoa,9);
    }
    bar(2.676,y+.807,1.029,.13,.047,pitch,8);
    bar(2.676,y+.807,1.159,.033,.036,red,8);
  }
  for(let j=0;j<3;j++){
    const y=2.033+j*1.011;
    B(w-1.101,y-.38,.934,w-.176,y+.311,1.013,walnut);
    bar(w-.631,y,.189,.747,.051,metal,9);
    dish(w-.633,y-.116,1.014,j);
    B(w-1.101,y+.365,.189,w-.18,y+.642,.579,woodLight);
    B(w-1.101,y+.629,.18,w-.18,y+.699,1.232,board);
  }
  counter(1.931,w-.344,5.391,1.143,board,satin,'panel');
  register(4.981,5.538,1.147);
  for(let k=0;k<8;k++){
    const x=2.127+.329*k;
    B(x-.157,5.491,1.155,x+.157,5.945,1.196,[ivory,slate][k%2]);
    for(let j=0;j<3;j++)bar(x+(j-1)*.088,5.642,1.196,.043,.039,k%2?rice:onion,6);
  }
  B(1.997,5.381,1.513,4.663,5.988,1.546,satin);
  panel(2.016,4.628,5.389,1.151,1.519,clear);
  B(2.061,5.429,1.492,4.637,5.502,1.511,milk);
  for(const y of [.619,2.238,4.092,5.634]){
    for(const x of [2.291,3.763,4.906]){
      bar(x,y,2.782,.052,.099,metal,10);
      bar(x,y,2.766,.023,.077,honey,10);
      if(y>4.1){
        bar(x,y,2.461,.317,.011,metal,5);
        globe(x,y,2.428,.096,milk,8,1.243);
      }
    }
  }
  emitter(v(2.861,1.527,2.523),3.306,5.397,0xffce9b,2);
  emitter(v(4.868,4.511,2.482),3.298,4.861,0xffe0ad,2);
}
// The Academy has two addresses. The pictured room looks across at
// GLO ON ANNEX, on the opposite block from 519 rather than 563.
function opticalUpper(w,z,h){
  const cement=colour(0xb1acab,.0214),a=.287,b=2.941,s=4.168,t=6.173;
  masonry(0,w,z,s,cement,false);
  masonry(0,a,s,t,cement,false);
  masonry(b,3.763,s,t,cement,false);
  masonry(4.754,w,s,t,cement,false);
  masonry(0,w,t,6.79,cement,false);
  // Double-width white slider beside the shop at 517. Bottom edge and
  // sill visible in the Knifewear announcement. Right opening estimated.
  frame(a,b,.015,s,t,.063,whiteWood,.185);
  for(let i=0;i<2;i++){
    const x=a+i*(b-a)/2;
    frame(x+.031,x+(b-a)/2-.026,.057,s+.041,t-.046,.041,ivory,.129);
    panel(x+.061,x+(b-a)/2-.067,.119,s+.068,t-.061,high);
    const y=i?.253:.213,low=5.369+i*.058;
    B(x+.067,y,low,x+(b-a)/2-.064,y+.041,t-.029,trim);
    for(let k=0;k<17;k++)panel(x+.073,x+(b-a)/2-.066,y-.006,low+.039*k,low+.039*k+.011,cream);
    B(x+.062,y-.021,low-.021,x+(b-a)/2-.06,y+.039,low+.027,ivory);
  }
  B(a-.091,-.16,s-.148,b+.087,.197,s+.011,stone);
  B(a-.106,-.193,s-.071,b+.102,.194,s-.018,ivory);
  room(3.763,4.754,s,t,ivory,4,'sash',1.099);
  B(3.674,-.143,s-.117,4.832,.197,s+.013,stone);
  B(0,-.168,z,w,.155,z+.103,lead);
  B(.08,-.206,z+.066,w-.05,.124,z+.106,slate);
  // Inside a single room. Piano keyboard and case are original geometry.
  B(.126,.137,3.89,3.701,3.486,3.964,slate);
  B(.127,.174,t-.021,3.714,3.492,t+.054,ivory);
  B(.135,.147,s,.276,3.352,t,ivory);
  B(3.527,.183,3.914,3.732,3.487,t,ivory);
  B(.172,3.274,3.919,3.667,3.434,t,rooms[4]);
  B(a,.148,s-.041,b,.363,s+.031,whiteWood);
  for(const x of [a-.005,b-.01])B(x,.092,s,x+.022,.349,t,whiteWood);
  const ac=colour(0xd3cfc3,.38);
  B(2.947,.159,5.062,3.618,.496,5.537,ac);
  for(let j=0;j<8;j++)B(2.981,.488,5.192+.037*j,3.571,.515,5.208+.037*j,lead);
  B(2.862,.71,3.966,3.504,1.024,6.057,walnut);
  for(let j=0;j<5;j++){
    const z=4.026+j*.372;
    B(2.839,.611,z,3.521,1.034,z+.039,woodLight);
    for(let k=0;k<9;k++){
      const x=2.885+k*.065;
      B(x,.642,z+.04,x+.058,.948,z+.246+.029*(k%4),paints[(j*4+k)%12]);
      panel(x+.007,x+.049,.637,z+.121,z+.142,paper);
    }
  }
  bar(2.645,.494,4.169,.166,.087,cocoa,9,.108);
  for(let j=0;j<8;j++){
    const tip=v(2.653+.171*Math.cos(j*2.44),.477+.171*Math.sin(j*2.44),4.479+(j%3)*.079);
    rod(v(2.646,.479,4.273),tip,.009,leaf,4);
    globe(tip.x,tip.y,tip.z,.056,leaf,6,1.479);
  }
  B(.466,.844,4.566,1.972,2.526,4.723,ebony);
  B(.447,.821,4.728,1.991,2.532,4.774,metal);
  for(const x of [.523,1.805])for(const y of [.899,2.306]){
    B(x,y,3.997,x+.085,y+.093,4.619,ebony);
    bar(x+.042,y+.048,3.962,.067,.047,brass,9);
  }
  B(.514,.587,4.558,1.924,.858,4.694,ebony);
  for(let j=0;j<52;j++){
    const x=.536+j*.026;
    B(x,.607,4.687,x+.025,.834,4.708,ivory);
    if(![2,6].includes(j%7))B(x+.019,.704,4.704,x+.032,.842,4.736,ebony);
  }
  B(.563,.891,4.76,1.921,.935,4.847,metal);
  B(.978,.934,4.772,1.634,.977,5.072,ebony);
  B(.955,.914,4.834,1.282,.937,5.121,paper);
  B(1.292,.918,4.832,1.584,.943,5.112,bone);
  // Only the partial second storey is documented. Retain two simple
  // estimated third-storey sashes without the old corbel/string course.
  punched(w,6.79,h,[[1.26,1.386,7.242,9.213,'sash'],[3.751,1.328,7.242,9.213,'sash']],cement,ivory,1,false);
  coping(w,h,cement);
  opticalCase(w);
}
const leaf=colour(0x667c52,.0212);
function opticalCase(w){
  // Keep the existing Glass Monocle door, recessed window and eyewear
  // stands. A worn green steamer trunk fills the gap below the heads.
  const green=colour(0x728578,.0218),edge=colour(0x655044,.413);
  B(.434,1.013,.474,1.566,1.322,.937,green);
  B(.419,1.011,.921,1.589,1.328,1.017,green);
  for(const z of [.476,.891,.983])B(.441,1.002,z,1.568,1.023,z+.014,edge);
  for(const x of [.458,.612,1.338,1.52]){
    B(x,.991,.512,x+.032,1.035,1.013,edge);
    B(x-.028,.978,.839,x+.058,1.036,.979,brass);
    for(const u of [.87,.935])disc(x+.015,.971,u,.011,lead,7);
  }
  B(.828,.981,.764,1.163,1.027,.813,brass);
  rod(v(.856,.959,.772),v(1.136,.959,.772),.019,cocoa,7);
  for(let i=0;i<7;i++){
    const x=.696+i*.081;
    panel(x,x+.032,.993,.581+i%3*.057,.592+i%3*.057,trim);
  }
  B(1.707,.986,.525,2.012,1.037,.686,ochre);
  frame(1.692,2.023,.966,.519,.697,.014,trim,.062);
  // Visible horizontal tile joints and individual steps inside the two
  // doors. The stair flight itself remains in shop-optics.js.
  for(let y=.11;y<.862;y+=.161)B(.318,y,.195,w-.304,y+.007,.201,stone);
  for(const x of [.389,w-.376])B(x,.048,.194,x+.016,.781,.197,ivory);
  B(.137,-.086,.119,.469,.073,.714,ebony);
  B(.161,-.256,.522,.368,-.099,.711,metal);
  disc(.263,-.267,.619,.077,lead,12);
  disc(.263,-.273,.619,.054,trim,10);
  for(const x of [.15,.378]){
    bar(x,-.149,.136,.465,.021,zinc);
    rod(v(x,-.145,.613),v(.25,-.155,.616),.022,zinc,7);
    bar(x,-.149,.321,.071,.032,hinge);
  }
  // A short sagging cable is visible on the right of the BIA photograph.
  const point=i=>v(w-.198-i*.084,-.236,3.759-.097*Math.sin(i*.312));
  for(let j=0;j<10;j++)rod(point(j),point(j+1),.008,metal,5);
}
