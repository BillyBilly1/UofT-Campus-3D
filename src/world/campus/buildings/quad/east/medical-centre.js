// 500 and 502 Yonge. A single 2012 building in the HCD register.
// The property photo shows six unequal front lights, a narrow white
// border, an off-centre lobby, ground floor lease door and three bands.
import { M,B,v,X,Y,Z,face,rod,quad,panel,group,glazing,iron,lead,ash,zinc,cream,oak,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { vision,spandrel } from '../../../../../engine/materials/solar-control.js';
import { elevation } from './assembly.js';
import { clinicEntry,storesEntry,clinicEnds } from './grosvenor-site.js';
const clear=glazing(-8),smoked=glazing(-7),sky=new M(0x749197,vision),marine=new M(0x769197,spandrel);
const tile=new M(0xc1bcb2,.0214),white=new M(0xd7d5ca,.0214),stone=new M(0x847e76,.0216);
const aluminium=new M(0xb9bab6,.447),light=new M(0xa19f9b,.443),graphite=new M(0x555964,.398);
const slate=new M(0x35393d,.0216),granite=new M(0x393735,.0216),frame=new M(0x242832,.377);
const black=new M(0x1a1c22,.351),navy=new M(0x1c2436,.334),ashWood=new M(0xb89265,.0218);
const paint=new M(0xc1b6a2,.0212),pink=new M(0xd14f73,1.114),red=new M(0xe14243,.894);
const oakStrip=new M(0x7e6654,.0218),indigo=new M(0x273145,.0212),rose=new M(0x893e51,.389);
const beige=new M(0xd0c5ad,.0212),dark=new M(0x443d38,.0218),film=new M(0xbabbbb,.361);
const glow=new M(0xe5f0f2,1.09),creamLight=new M(0xf7d9a7,1.326),seal=new M(0x2c2926,.39);
const pale=new M(0xd0d7d3,.0212),clearBlue=new M(0xbecbd1,-8),ceiling=new M(0xffedcd,1.137);
const cuts=[.832,1.547,2.966,4.422,5.987,7.566,8.423];
function glassEntry(cut){
  const [a,b,d]=cut;
  B(a-.074,-.069,.154,b+.068,d+.139,.235,stone);
  B(a-.043,d-.043,.196,b+.054,d+.059,.283,aluminium);
  B(a-.019,d+.017,.224,b+.018,d+.131,.439,aluminium);
  B(a-.004,d-.041,2.282,b+.016,d+.071,2.369,aluminium);
  B(a-.003,d-.056,2.352,b+.017,d+.063,2.492,graphite);
  B(a-.019,d-.066,2.449,b+.042,d+.117,2.543,light);
  B(a-.029,-.021,2.494,b+.036,d+.14,2.644,graphite);
  panel(a+.034,b-.033,d+.051,.424,2.286,clear);
  for(const x of [a,b]){
    B(x-.054,-.007,.17,x+.049,d+.033,2.677,light);
    B(x-.058,d-.055,.218,x+.073,d+.077,2.423,aluminium);
    B(x-.029,d-.071,.239,x+.024,d-.036,2.386,white);
    B(x-.044,-.034,.237,x+.04,.028,2.63,aluminium);
  }
  const x=b-.161;
  rod(v(x,d-.131,.916),v(x,d-.131,1.534),.022,aluminium,7);
  for(const z of [.949,1.492])rod(v(x,d-.127,z),v(x,d+.037,z),.021,zinc,7);
  label('500',(a+b)/2,-.082,2.809,.531,.204,cream);
}
function lobby(){
  const [a,b]=clinicEntry;
  B(.042,-.041,.117,a,.418,3.092,slate);
  B(.014,.017,.134,3.202,9.231,.211,stone);
  B(.035,.087,.198,.346,9.314,3.271,paint);
  B(3.004,-.001,.133,3.228,9.373,3.132,white);
  B(2.944,.046,.125,3.218,.818,3.126,aluminium);
  B(.094,9.099,.118,3.216,9.337,3.464,beige);
  B(.057,.319,3.077,3.19,9.226,3.269,tile);
  B(a,-.038,2.532,3.024,.149,3.133,slate);
  B(b,-.041,.134,3.077,.184,.578,granite);
  B(b,-.062,.482,3.111,.236,.618,aluminium);
  for(const x of [b+.087,2.927]){
    B(x-.035,-.021,.532,x+.044,.164,2.643,aluminium);
    B(x-.021,-.052,.559,x+.03,.034,2.631,light);
  }
  panel(b+.029,2.987,.119,.601,2.55,clear);
  B(b+.032,-.043,2.48,3.032,.131,2.588,aluminium);
  glassEntry(clinicEntry);
  B(1.297,1.722,.218,2.988,1.989,.479,granite);
  B(1.369,1.866,.381,3.067,2.694,1.342,stone);
  B(1.358,1.831,.612,3.077,1.907,1.249,slate);
  B(1.352,1.838,1.232,3.057,2.697,1.399,cream);
  B(1.481,1.809,.751,2.898,1.841,1.191,navy);
  label('ENERHEALTH',2.172,1.784,1.038,1.143,.127,cream);
  label('SUITE 200',2.187,1.778,.867,.832,.081,cream);
  for(const [x,y,w]of [[1.637,4.227,1.05],[.611,8.934,1.139]]){
    B(x-.052,y-.037,.19,x+w+.053,y+.128,2.468,granite);
    for(const u of [x+.037,x+w/2+.011])B(u,y-.063,.222,u+w*.45,y+.011,2.378,aluminium);
    B(x+.273,y-.098,2.283,x+w-.25,y-.023,2.395,black);
    B(x+.401,y-.131,2.322,x+.621,y-.069,2.373,red);
    B(x+w+.111,y-.071,1.059,x+w+.204,y+.032,1.422,lead);
  }
  B(1.351,3.277,1.796,2.876,3.449,2.566,navy);
  label('WHITE CROSS',2.124,3.246,2.331,1.324,.142,glow);
  label('PHARMACY',2.133,3.252,2.127,1.063,.17,cream);
  label('3RD FLOOR',2.139,3.239,1.928,.894,.116,cream);
  for(const y of [1.013,3.006,5.729,8.368])B(.8,y,3.011,2.529,y+.188,3.079,ceiling);
  for(const x of [.561,1.253,1.962,2.64])B(x,.618,.207,x+.013,9.193,.217,light);
  emitter(v(1.687,1.386,2.64),3.932,34,0xffeacc,2);
}
function northShop(w){
  const [a,b]=storesEntry;
  B(a-.07,.106,.091,w-.046,6.479,.218,slate);
  B(a-.204,.017,.126,a,6.466,3.152,paint);
  B(w-.284,.084,.168,w-.061,6.352,3.21,indigo);
  B(a-.069,.117,3.047,w-.124,6.363,3.158,stone);
  B(a-.073,6.297,.118,w-.056,6.462,3.249,dark);
  B(a-.091,-.062,2.533,w-.044,.146,3.169,slate);
  B(b,-.046,.123,w-.033,.183,.579,slate);
  B(b,-.09,.503,w-.071,.249,.613,light);
  B(w-.231,-.071,.196,w+.002,.319,3.219,granite);
  glassEntry(storesEntry);
  // The privacy band is behind the plate glass. The upper strip and
  // transom remain clear. Neutral, enclosed fixtures in the public view.
  const panes=[b,6.039,7.573,w-.222];
  for(let i=1;i<panes.length;i++){
    const l=panes[i-1],r=panes[i];
    panel(l,r,.113,.581,2.569,smoked);
    panel(l+.015,r-.034,.158,.585,2.146,film);
    B(r-.032,-.026,.543,r+.034,.161,2.648,frame);
    B(l,-.036,2.471,r,.118,2.573,black);
    B(l+.022,.131,.837,r-.022,.154,.902,rose);
    B(l+.022,.133,1.899,r-.022,.157,2.079,dark);
    B(l+.028,.122,1.882,r-.019,.141,1.904,pale);
    B(l+.036,.133,.912,r-.037,.154,.953,white);
  }
  label('LOVE SHOP',6.806,.127,1.38,1.216,.139,rose);
  B(a+.081,.587,.231,b+.016,1.562,.26,frame);
  B(4.62,1.598,.217,8.977,1.911,1.421,rose);
  B(4.571,1.594,1.389,8.979,1.921,1.483,white);
  B(4.742,2.074,.213,8.981,2.312,2.029,paint);
  B(5.283,3.479,.221,8.826,3.973,2.571,navy);
  for(const z of [.428,.875,1.347,1.823,2.346]){
    B(5.291,3.383,z,8.811,3.901,z+.083,ashWood);
    if(z>2.3)continue;
    for(const x of [5.382,6.58,7.739])B(x,3.427,z+.088,x+.964,3.693,z+.331,beige);
  }
  for(const [l,r]of [[3.46,4.316],[4.798,8.996]])for(const y of [1.148,2.887,5.136])
    B(l,y,2.967,r,y+.128,3.051,creamLight);
  emitter(v(5.158,1.327,2.582),4.592,33,0xffefd8,2);
}
function canopy(w){
  B(-.032,-.217,3.091,w+.019,.479,4.216,frame);
  for(const x of [.043,3.096,5.647,7.911,w-.027]){
    B(x-.023,-.293,3.058,x+.029,-.188,4.227,graphite);
    B(x-.012,-.314,3.069,x+.017,-.213,4.222,black);
  }
  B(.012,-.301,3.071,3.103,.161,4.236,light);
  B(.066,-.332,3.158,3.044,-.239,4.147,greyBoard);
  B(.176,-.358,3.222,2.963,-.323,4.092,granite);
  label('WHITE CROSS',1.542,-.376,3.886,2.096,.165,red);
  label('DRUGS',1.577,-.38,3.584,1.543,.206,red);
  label('3RD FLOOR',1.562,-.373,3.355,1.341,.108,pale);
  B(3.147,-.238,3.174,w-.072,-.172,4.154,navy);
  label('LOVE SHOP',6.078,-.343,3.65,3.783,.391,pink,.034);
  B(-.049,-.338,4.152,w+.041,.484,4.262,aluminium);
  B(.008,-.314,3.068,w+.017,.381,3.142,black);
  for(const x of [.919,2.14,3.879,5.133,7.13,8.531])
    B(x-.106,-.271,3.031,x+.099,-.129,3.087,glow);
  for(const x of [.479,w-.402]){
    B(x-.134,-.497,4.703,x+.126,-.117,5.434,light);
    B(x-.113,-.523,4.744,x+.103,-.461,5.393,aluminium);
    B(x-.058,-.44,4.901,x+.069,.083,5.267,iron);
    B(x-.091,-.443,4.568,x+.094,-.246,4.754,white);
  }
}
const greyBoard=new M(0x81776b,.427);
function blind(fine){
  panel(0,1,.083,.812,2.692,pale);
  B(.011,.038,.811,.985,.101,.874,aluminium);
  if(!fine)return;
  // Close metal slats, tipped out at the lower edge. The centre
  // cords divide the wider blinds visible on the second floor.
  for(let i=0;i<26;i++){
    const z=.872+i*.069;
    quad(v(.012,.018,z),v(.988,.018,z),v(.988,.082,z+.064),v(.012,.082,z+.064),tile);
  }
  for(const x of [.137,.879])B(x-.005,.008,.846,x+.005,.066,2.687,light);
}
function secondFloor(fit){
  B(.199,.242,3.61,8.853,4.88,3.848,stone);
  B(.198,.123,6.791,8.897,4.86,7.243,pale);
  B(.264,4.684,3.618,8.934,4.87,6.914,paint);
  B(.368,.215,3.651,.86,4.811,6.928,beige);
  B(8.341,.217,4.051,8.668,4.767,6.87,tile);
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    fit(blind,a,.38,4.077,b-a,.999,46);
    panel(a,b,.171,4.238,6.918,sky);
    B(a+.074,.441,6.718,b-.067,.578,6.894,aluminium);
  }
  for(const [x,a]of [[1.367,1.278],[4.832,1.434],[6.639,1.05]]){
    B(x,1.613,3.767,x+a,2.46,4.517,ashWood);
    B(x-.041,1.571,4.479,x+a+.078,2.446,4.612,white);
    B(x+.188,2.269,4.593,x+.427,2.403,4.877,graphite);
    B(x+.094,2.151,4.818,x+.622,2.302,5.086,frame);
    B(x+.113,2.124,4.849,x+.601,2.176,5.067,marine);
    B(x,1.136,6.689,x+a,1.253,6.811,glow);
  }
}
function chair(fine){
  B(-.244,-.213,.379,.254,.229,.462,indigo);
  B(-.227,.207,.369,.236,.285,.813,indigo);
  if(!fine){
    B(-.206,-.141,.032,.199,.225,.408,ashWood);
    return;
  }
  for(const x of [-.259,.26]){
    B(x-.021,-.22,.007,x+.024,-.159,.673,ashWood);
    B(x-.022,.177,.011,x+.023,.244,.847,ashWood);
    B(x-.032,-.248,.636,x+.038,.237,.689,ashWood);
    B(x-.033,-.207,.332,x+.039,.24,.406,oakStrip);
  }
  B(-.276,.193,.801,.276,.257,.853,ashWood);
}
function medicineShelf(fine){
  B(-.552,.086,-.133,.549,.301,1.422,beige);
  if(!fine){
    panel(-.466,.456,.054,.113,1.344,pale);
    return;
  }
  for(const z of [.013,.246,.467,.684,.918,1.155]){
    B(-.57,-.07,z,.559,.202,z+.027,aluminium);
    for(const [x,w,h]of [[-.506,.214,.132],[-.274,.103,.163],[-.153,.139,.172],[.021,.221,.141],[.283,.198,.119]]){
      B(x,-.014,z+.023,x+w,.103,z+h,pale);
      B(x,-.027,z+.061,x+w,.042,z+.096,x<0?navy:indigo);
    }
  }
}
function upstairs(fit){
  const floor=7.399;
  B(.397,.164,6.958,8.715,8.743,floor,oakStrip);
  B(.549,.238,7.202,.871,8.909,10.662,paint);
  B(8.409,.06,7.338,8.702,8.998,10.689,paint);
  B(.688,8.683,7.247,8.629,8.826,10.538,paint);
  B(.241,.229,10.338,8.618,8.87,10.619,beige);
  B(.814,1.086,10.236,2.76,8.721,10.386,white);
  B(5.533,.696,10.181,8.507,8.771,10.391,white);
  B(.836,.893,10.174,8.466,1.071,10.389,pale);
  B(3.211,3.042,10.299,5.107,4.71,10.346,glow);
  B(6.361,5.906,10.137,7.829,7.174,10.228,glow);
  for(const y of [1.469,2.356,3.267,4.173,5.047]){
    fit(chair,1.432,y,floor,1,1,56);
    fit(chair,3.388,y,floor,1,1,56);
  }
  B(.841,2.55,8.451,1.009,4.469,9.651,ashWood);
  B(.987,2.611,8.491,1.024,4.41,9.627,dark);
  B(1.016,3.052,8.943,1.061,3.951,9.114,white);
  B(1.02,3.437,8.552,1.059,3.611,9.441,white);
  // Front desk with inset navy logo and separate dispensing counter.
  B(1.143,6.207,floor,4.672,6.972,8.549,ashWood);
  B(1.19,6.182,7.423,4.626,6.25,7.583,iron);
  B(1.076,6.109,8.437,4.747,6.981,8.57,cream);
  B(2.157,6.139,7.633,3.777,6.235,8.426,navy);
  label('ENERHEALTH',2.961,6.116,8.07,1.49,.119,glow);
  B(2.016,8.391,8.916,3.344,8.706,9.713,black);
  B(2.048,8.341,8.949,3.299,8.442,9.672,slate);
  B(5.551,3.761,floor,8.481,4.485,8.526,ashWood);
  B(5.562,3.684,7.415,8.477,3.811,7.562,graphite);
  B(5.539,3.651,8.316,8.468,3.824,8.541,black);
  B(5.493,3.593,8.481,8.511,4.517,8.607,cream);
  rod(v(6.144,3.794,8.002),v(6.144,3.651,8.002),.326,aluminium,15);
  rod(v(6.144,3.671,8.002),v(6.144,3.627,8.002),.293,navy,15);
  B(6.079,3.61,7.747,6.221,3.633,8.236,white);
  B(5.911,3.605,7.918,6.397,3.64,8.061,white);
  for(const x of [6.43,7.347]){
    B(x,4.17,8.597,x+.168,4.347,8.986,graphite);
    B(x-.219,4.008,8.773,x+.383,4.196,9.141,black);
    B(x-.162,3.988,8.813,x+.345,4.144,9.112,slate);
  }
  for(const x of [5.892,7.031,8.128])fit(medicineShelf,x,5.876,8.229,.939,1,43);
  B(5.489,5.731,9.667,8.451,6.141,10.043,white);
  label('WHITE CROSS DRUGS',6.944,5.701,9.849,2.542,.171,navy);
  for(const y of [2.206,5.949,7.394]){
    rod(v(4.159,y,10.339),v(4.159,y,9.838),.018,iron,6);
    rod(v(4.159,y,9.792),v(4.159,y,9.909),.153,creamLight,11,.251);
  }
  for(const x of [5.888,6.893,7.874]){
    rod(v(x,3.804,10.231),v(x,3.804,9.829),.012,black,5);
    rod(v(x,3.804,9.622),v(x,3.804,9.896),.077,rose,8,.034);
  }
  emitter(v(4.431,2.419,9.894),5.991,94,0xffddbb,2);
  emitter(v(6.374,5.007,9.713),4.672,68,0xffedde,2);
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    panel(a,b,.174,8.162,10.388,clearBlue);
    B(a+.036,.552,10.176,b-.069,.693,10.294,light);
  }
}
function skin(w){
  B(.049,.365,6.806,w-.061,.476,8.222,graphite);
  for(const [x,r]of [[.015,.834],[8.42,w-.007]]){
    B(x,.023,4.171,r,.322,11.077,graphite);
    for(const [z,t]of [[4.223,5.328],[5.35,6.896],[6.915,8.151],[8.174,9.432],[9.459,11.164]])
      B(x+.013,-.021,z,r-.017,.151,t,aluminium);
  }
  B(.837,.027,10.329,8.43,.312,11.123,graphite);
  B(-.042,-.08,11.121,w+.044,.34,11.212,light);
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    B(a+.008,-.026,10.401,b-.014,.124,11.155,aluminium);
    B(a,.127,6.891,b,.331,8.222,graphite);
    panel(a,b,.112,6.911,8.134,marine);
  }
  for(const x of cuts){
    B(x-.033,.03,4.237,x+.034,.232,10.419,frame);
    B(x-.016,.003,4.245,x+.018,.105,10.414,aluminium);
  }
  for(const z of [4.272,6.883,8.153,10.37]){
    B(.771,.046,z-.042,8.531,.214,z+.024,frame);
    B(.806,-.012,z-.037,8.476,.11,z+.003,light);
  }
  B(2.918,-.091,6.91,8.429,.059,8.126,black);
  B(2.959,-.128,6.941,8.393,-.074,8.103,navy);
  label('ENERHEALTH',5.624,-.168,7.879,2.719,.226,glow);
  label('MEDICAL',4.191,-.16,7.539,1.721,.223,white);
  label('WELLNESS',6.984,-.16,7.539,1.969,.223,white);
  // Ampersand on the navy blade, between the second-line words.
  const line=[[5.61,7.437],[5.419,7.624],[5.429,7.676],[5.516,7.691],[5.565,7.622],
    [5.389,7.498],[5.436,7.422],[5.517,7.421],[5.617,7.563]];
  for(let j=1;j<line.length;j++)rod(v(line[j-1][0],-.161,line[j-1][1]+.056),v(line[j][0],-.163,line[j][1]+.056),.018,white,6);
  label('CENTRE',5.657,-.166,7.188,1.872,.238,white);
}
export function medicalCentre(){
  group('央街五百号医疗中心 · 500 Yonge Medical and Wellness Centre');
  elevation(...clinicEnds,(w,fit)=>{
    lobby();
    northShop(w);
    canopy(w);
    secondFloor(fit);
    upstairs(fit);
    skin(w);
  });
}
