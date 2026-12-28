// Eatery fittings. The short dark banquette tables and turn of the
// servery follow the older photo from 510. Current use and menu items
// come from Mars and Perfect Meat Bowl. Equipment behind the till is approximate.
import { B,M,X,Y,Z,v,quad,rod,face,panel,place,grille,iron,lead,zinc,oak,ash,cream,
  emitter,glazing } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { stool,cashier,pendant } from './bay-interiors.js';
const matte=new M(0x38302c,.353),dark=new M(0x3f302a,.0218),nut=new M(0x774932,.0218);
const wood=new M(0x845638,.0218),walnut=new M(0x60402f,.0218),clay=new M(0x9d6342,.0214);
const stone=new M(0xbfb3a2,.0216),chrome=new M(0xb2afa9,.443),creamTile=new M(0xd0c8b4,.0216);
const seats=new M(0x703926,.0212),vinyl=new M(0xa03621,.326),lime=new M(0x7c9935,.312);
const sauce=new M(0x881a16,.322),mustard=new M(0xe8b43f,.333),paper=new M(0xf9e3bb,.33);
const rice=new M(0xdfccae,.314),menu=new M(0xd9923a,1.163),ruby=new M(0xd74836,1.18);
const sky=new M(0xb9d1d5,1.267),mist=glazing(-8);
function bottles(x,y,z,m){
  B(x-.118,y-.093,z,x+.164,y+.079,z+.051,matte);
  for(const [u,t]of [[x-.042,sauce],[x+.086,m]]){
    rod(v(u,y,z+.042),v(u,y,z+.202),.052,t,7);
    rod(v(u,y,z+.203),v(u,y,z+.246),.031,matte,7,.015);
    rod(v(u,y,z+.073),v(u,y,z+.13),.054,paper,7);
  }
}
function dumplings(x,y,z){
  rod(v(x,y,z),v(x,y,z+.063),.123,stone,10,.171);
  for(const [u,t]of [[-.061,-.071],[.071,-.059],[.063,.057],[-.054,.067]])
    rod(v(x+u,y+t,z+.063),v(x+u,y+t,z+.129),.058,rice,6,.037);
  rod(v(x+.054,y+.105,z+.151),v(x+.182,y-.081,z+.155),.007,oak,5);
}
function diningTable(x,y){
  B(x-.351,y-.431,.933,x+.349,y+.426,1.012,dark);
  B(x-.043,y-.039,.244,x+.061,y+.067,.941,iron);
  B(x-.283,y-.261,.214,x+.234,y+.282,.284,matte);
  B(x-.739,y-.183,.639,x-.277,y+.178,.695,wood);
  for(const u of [x-.692,x-.331])for(const t of [y-.124,y+.117])
    B(u-.021,t-.022,.227,u+.024,t+.024,.658,matte);
  B(x-.755,y-.169,.668,x-.69,y+.168,1.002,matte);
  B(x-.755,y-.188,.909,x-.681,y+.188,1.091,seats);
  bottles(x+.129,y+.235,1.019,mustard);
  B(x-.031,y+.36,1.012,x+.163,y+.389,1.307,paper);
  B(x-.016,y+.349,1.182,x+.132,y+.365,1.269,vinyl);
}
function pointOfSale(){
  // An actual quadrant subtended by 90 degrees. A continuous rail
  // passes over the corner between front and side service counters.
  const p=(a,z,r)=>v(2.049-r*Math.cos(a),5.344-r*Math.sin(a),z);
  for(let k=0;k<9;k++){
    const a=k*Math.PI/18,t=(k+1)*Math.PI/18;
    for(const [z,h,r,m]of [[.221,.304,.498,matte],[.299,1.246,.563,dark],[1.231,1.305,.603,stone],
      [2.51,2.94,.59,walnut],[2.928,3.129,.627,matte]]){
      quad(p(a,z,r),p(t,z,r),p(t,h,r),p(a,h,r),m);
      quad(p(a,h,r),p(t,h,r),p(t,h,0),p(a,h,0),m);
    }
    rod(p(a,.34,.569),p(a,1.207,.569),.012,walnut,4);
  }
  B(2.041,4.79,.204,4.528,5.553,1.255,dark);
  B(2.048,4.746,1.203,4.544,5.553,1.308,stone);
  B(1.486,5.343,.213,2.298,7.876,1.251,walnut);
  B(1.438,5.339,1.222,2.351,7.956,1.305,stone);
  B(2.036,4.767,2.515,4.605,5.733,3.135,walnut);
  B(1.453,5.333,2.497,2.246,8.324,3.143,walnut);
  cashier(2.801,4.991,1.304);
  B(3.618,4.928,1.292,4.303,5.387,1.372,chrome);
  for(const x of [3.735,3.972,4.184]){
    rod(v(x,5.165,1.371),v(x,5.164,1.416),.09,ink,7);
    rod(v(x,5.153,1.416),v(x,5.154,1.579),.077,chrome,8);
    rod(v(x,5.157,1.578),v(x,5.156,1.622),.056,dark,6);
  }
  for(const u of [1.607,1.92])for(const t of [5.991,6.34])
    rod(v(u,t,1.305),v(u,t,1.355),.138,lead,10);
  B(2.61,4.673,2.249,3.768,4.762,2.957,ink);
  B(2.642,4.652,2.281,3.725,4.704,2.936,sky);
  label('MARS',3.181,4.635,2.558,.741,.151,vinyl);
  B(3.038,6.301,.219,4.489,7.638,1.062,chrome);
  for(const x of [3.389,4.112]){
    rod(v(x,6.704,1.062),v(x,6.704,1.243),.294,lead,12);
    rod(v(x,6.704,1.246),v(x,6.704,1.597),.257,chrome,12);
    rod(v(x,6.704,1.594),v(x,6.704,1.735),.304,chrome,12,.063);
  }
  B(2.746,5.91,2.518,4.542,7.706,3.11,chrome);
  grille(2.893,4.441,5.872,2.611,2.947,lead);
}
const ink=new M(0x252329,.353);
function diner(){
  B(.129,.096,.10,4.704,8.817,.214,wood);
  for(let x=.502;x<4.586;x+=.371)B(x,.22,.207,x+.013,8.627,.228,walnut);
  B(.101,.151,.171,.257,8.819,3.221,clay);
  B(4.546,.166,.181,4.727,8.845,3.184,wood);
  B(.11,8.684,.213,4.77,8.839,3.217,creamTile);
  B(.074,.189,3.176,4.767,8.786,3.417,matte);
  for(let i=0;i<27;i++)B(.256,.206+i*.165,3.063,4.544,.283+i*.165,3.177,dark);
  B(.486,8.583,.216,1.673,8.733,2.314,lead);
  for(const x of [.622,1.573])B(x-.032,8.496,.219,x+.039,8.568,2.622,chrome);
  B(3.979,.448,.228,4.595,4.64,.683,walnut);
  B(4.331,.441,.673,4.512,4.578,1.351,seats);
  B(3.943,.466,.623,4.321,4.607,.731,seats);
  for(const t of [1.108,2.453,3.847])diningTable(3.53,t);
  dumplings(3.408,1.001,1.013);
  B(1.864,.18,1.147,3.863,.593,1.235,wood);
  for(const x of [1.989,3.732])B(x-.034,.308,.217,x+.033,.374,1.149,matte);
  stool(2.248,.921,.861,walnut,true);
  B(4.392,1.61,1.667,4.57,3.651,2.889,paper);
  place(v(4.376,2.617),Y.scale(-1),()=>{
    label('NOODLES',0,-.017,2.398,1.752,.211,matte);
    for(const [x,z,w,m]of [[-.743,1.795,.263,vinyl],[-.34,1.874,.317,lime],[.516,1.933,.279,mustard]])
      rod(v(x,.001,z),v(x,-.018,z),w,m,9);
  });
  for(const [x,t]of [[2.854,.964],[3.281,2.829],[.846,3.733]])pendant(x,t,2.785,3.138,matte);
  pointOfSale();
  emitter(v(2.66,1.936,2.537),3.931,39,0xffce90,2);
  emitter(v(2.727,5.422,2.328),4.616,42,0xffddaf,2);
}
function fryTable(x,y){
  B(x-.627,y-.241,.234,x+.626,y+.227,1.143,chrome);
  B(x-.691,y-.277,1.105,x+.659,y+.281,1.195,iron);
  for(let i=-1;i<=1;i++){
    const u=x+i*.389;
    B(u-.161,y-.194,1.171,u+.16,y+.173,1.219,nut);
    B(u-.157,y+.17,1.193,u+.153,y+.209,1.313,chrome);
    rod(v(u,y+.161,1.219),v(u,y+.297,1.431),.021,iron,6);
    for(const d of [-.089,0,.089])B(u+d-.013,y-.16,1.218,u+d+.012,y+.155,1.224,mustard);
  }
}
function orderDesk(){
  B(5.136,3.653,.217,8.721,4.491,1.118,vinyl);
  B(5.119,3.603,1.106,8.783,4.591,1.21,stone);
  B(5.275,3.586,.319,6.477,3.703,.927,creamTile);
  label('PICK UP',5.88,3.568,.584,.996,.176,vinyl);
  cashier(6.721,3.902,1.209);
  B(7.448,3.833,1.201,8.619,4.441,1.281,chrome);
  B(7.412,3.811,1.768,8.601,4.527,1.929,ink);
  for(const u of [7.467,8.588])B(u-.023,3.851,1.276,u+.027,4.435,1.821,chrome);
  for(const u of [7.622,8.008,8.386]){
    B(u-.159,3.849,1.278,u+.146,4.348,1.362,paper);
    for(const t of [3.936,4.101,4.247]){
      rod(v(u-.114,t,1.414),v(u+.186,t,1.436),.008,paper,4);
      rod(v(u-.092,t,1.406),v(u+.114,t,1.413),.061,t===3.936?mustard:clay,7);
    }
  }
  panel(7.451,8.571,3.843,1.339,1.789,mist);
  for(const [i,s]of ['BEEF','SKEWERS','SOUP'].entries()){
    const x=5.673+1.374*i;
    B(x-.646,5.816,1.897,x+.66,6.077,2.839,ink);
    B(x-.604,5.777,1.942,x+.61,5.91,2.776,i===1?ruby:menu);
    label(s,x,5.756,2.528,.982,.159,ivory);
    for(const d of [-.289,0,.299]){
      rod(v(x+d,5.75,2.279),v(x+d+.046,5.734,2.273),.139,creamTile,8);
      B(x+d-.089,5.73,2.052,x+d+.124,5.739,2.094,paper);
    }
  }
  fryTable(5.873,6.776);fryTable(7.401,6.776);
  B(4.884,6.396,2.297,8.719,7.502,3.167,chrome);
  grille(5.008,8.393,6.337,2.448,3.013,iron);
}
function meatBowl(){
  B(4.722,.102,.132,9.326,8.337,.215,stone);
  B(4.728,.179,.162,4.91,8.339,3.094,paper);
  B(8.989,.09,.151,9.344,8.294,3.122,vinyl);
  B(4.732,8.263,.211,9.213,8.451,3.144,creamTile);
  B(4.688,.166,3.069,9.336,8.368,3.198,creamTile);
  // Match the brand's white round plywood seats, small square
  // tables and stacked bins behind the refrigerated side selection.
  for(const y of [.974,2.586]){
    B(7.828,y-.368,.913,8.718,y+.351,.971,creamTile);
    B(8.263,y-.097,.226,8.307,y+.118,.941,chrome);
    for(const t of [y-.496,y+.496]){
      B(8.031,t-.166,.636,8.49,t+.168,.717,vinyl);
      for(const u of [8.091,8.433])B(u-.031,t-.041,.204,u+.027,t+.041,.659,dark);
      const a=t<y?t-.213:t+.219;
      rod(v(8.262,a-.031,.904),v(8.262,a+.028,.904),.214,creamTile,11);
    }
    bottles(8.503,y+.229,.976,pepper);
    B(8.007,y-.163,.973,8.238,y-.021,.991,vinyl);
    for(let j=0;j<2;j++)B(7.897,y+.024+j*.033,.97,8.159,y+.037+j*.033,1.002,dark);
  }
  B(4.862,.913,.216,5.459,3.428,.686,ink);
  B(4.888,.927,.618,5.054,3.399,2.464,matte);
  for(const [i,m]of [rice,clay,lime,creamTile].entries()){
    const h=.734+i*.419;
    B(4.963,.906,h,5.444,3.394,h+.036,lead);
    for(let j=0;j<5;j++){
      const y=.941+j*.48;
      B(5.038,y,h+.035,5.399,y+.427,h+.101,chrome);
      B(5.063,y+.026,h+.088,5.381,y+.392,h+.155,j===3?mustard:m);
    }
  }
  B(4.939,.926,2.386,5.451,3.421,2.497,ink);
  B(5.291,1.053,2.369,5.389,3.326,2.417,sky);
  B(8.819,.836,1.537,9.013,3.125,2.695,sauce);
  place(v(8.803,2.046),Y.scale(-1),()=>{
    label('PERFECT',0,-.021,2.327,1.451,.221,creamTile,.094);
    label('MEAT BOWL',0,-.021,1.957,1.782,.213,creamTile,.089);
    B(-.926,-.037,1.782,.851,-.015,1.826,paper);
  });
  for(const t of [1.534,3.315,5.56]){
    B(5.329,t,3.003,8.577,t+.183,3.091,lead);
    B(5.391,t+.019,2.971,8.457,t+.159,3.014,sky);
  }
  orderDesk();
  emitter(v(6.882,1.547,2.74),4.427,38,0xffddaa,2);
  emitter(v(7.241,4.674,2.621),4.182,50,0xffe2be,2);
}
const pepper=new M(0x3b2720,.366);
export function supperRoom(){
  diner();
  meatBowl();
}
