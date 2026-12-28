// TELUS Centre. The rehearsal hall on Bloor is dark stone above glass.
// The concert lobbies to the east overlook Philosopher’s Walk, with the
// taller stage and auditorium behind. Coordinates from 138559–62.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  face,
  quad,
  rod,
  panel,
  span,
  cream,
  lead,
  glazing,
  charcoal,
  emitter,
  inscription,
  zinc,
  oak,
  lamp,
  door,
} from './detail.js';

import { stage } from './conservatory-auditorium.js';
import { telus } from './conservatory-telus.js';
const concrete = new M(0x948e87, 0.0214);
const board = new M(0x945c3b, 0.0218);
import { beam } from './conservatory-fabric.js';
import { ravineFlight as r,ravineToe,ravineTop } from '../../../../simulation/campus/quad-conservatory.js';
const pearl=new M(0xded9d1,.0212),dark=new M(0x22292b,.35),steel=new M(0xb8b8b7,.431),
  redWall=new M(0x835641,.0215),lightWood=new M(0xb88452,.0218),warm=new M(0xf9e7c4,1.64);
function atrium() {
  // The former zinc solid filled several metres of the old south front.
  // Close the ends, then bridge between buildings with sloping roof glazing.
  const x = 727.082,
    x2 = 767.82;
  B(x, 573.268, 0.02, x2, 580.02, 0.17, concrete);
  for (let i = 0; i <= 16; i++) {
    const a = x + ((x2 - x) * i) / 16;
    rod(v(a, 573.273, 15.846), v(a, 580.21, 14.571), 0.142, zinc, 4);
    if (i % 4 === 0) {
      B(a - 0.087, 573.513, 0.163, a + 0.089, 573.747, 15.786, charcoal);
      B(a - 0.049, 579.36, 0.166, a + 0.051, 579.576, 14.667, charcoal);
    }
  }
  for (let i = 0; i <= 4; i++) {
    const a = v(x, 573.282 + 1.743 * i, 15.843 - 0.317 * i),
      b = v(x2, a.y, a.z);
    if (i !== 4) quad(a, b, b.add(v(0, 1.743, -0.317)), a.add(v(0, 1.743, -0.317)), glazing(-7));
    rod(a, b, 0.051, charcoal, 5);
  }
  for (const z of [5.127, 9.307]) {
    B(x, 573.619, z - 0.185, x2, 575.433, z, cream);
    B(x, 575.412, z + 0.911, x2, 575.481, z + 0.963, charcoal);
    face(v(x2, 575.438, z), X.scale(x - x2), Z.scale(0.924), glazing(-7));
  }
  // The old facade remains visible under the skylight from the east
  // doorway. Cafe tables line the north edge of the tall central volume.
  B(726.279,573.004,.091,727.141,580.324,15.817,lead);
  B(726.227,580.106,13.827,728.793,595.474,16.871,concrete);
  B(726.366,580.218,16.867,728.688,595.363,16.956,steel);
  for(const x of [727.921,728.473])B(x-.069,580.111,16.949,x+.072,595.433,17.022,zinc);
  for(let i=0;i<7;i++){
    const x=732.269+i*4.721;
    B(x-.434,578.011,.871,x+1.606,578.789,.932,cream);
    for(const d of [-.194,1.39]){
      B(x+d-.044,578.317,.151,x+d+.044,578.481,.874,charcoal);
      B(x+d-.175,578.224,.173,x+d+.175,578.577,.215,zinc);
    }
    for(const d of [-.059,.604,1.268])for(const a of [-1,1]){
      const y=578.419+a*.699;
      B(x+d-.211,y-.206,.597,x+d+.212,y+.205,.661,oak);
      B(x+d-.206,y+a*.19-.029,.636,x+d+.2,y+a*.19+.029,1.005,board);
      for(const k of [-.156,.157])B(x+d+k-.022,y-.114,.169,x+d+k+.022,y+.112,.613,lead);
    }
    B(x-.522,574.624,4.837,x+2.697,574.704,4.947,lamp);
    B(x-.462,573.786,6.714,x+2.725,573.843,6.91,warm);
    emitter(v(x,575.531,4.151),4.671,8.111,0xffd8b1,2);
  }
  for(const x of [727.85,757.216]){
    B(x,575.341,4.921,x+2.62,580.731,5.124,pearl);
    for(const u of [x+.053,x+2.56]){
      face(v(u,575.341,5.122),Y.scale(5.39),Z.scale(.985),glazing(-7));
      B(u-.028,575.341,6.082,u+.027,580.731,6.144,steel);
    }
  }
}
function ravineEntry(){
  // Recess under the high atrium bridge. Chrome posts and the shorter
  // right cheek stand forward of the octagonal stair in the old wing.
  const t=ravineTop,a=r.centre-r.half,b=r.centre+r.half,m=r.face+r.landing;
  B(r.face-1.977,a,.063,m,b,t,concrete);
  B(r.face-1.931,a,t-.093,m,b,t+.016,cream);
  for(let i=0;i<r.n;i++){
    const x=ravineToe-(i+1)*r.run,z=r.grade+(i+1)*r.step;
    B(x-.002,a,.072,x+r.run,b,z,concrete);
    B(x,a,z-.047,x+r.run+.018,b,z+.006,pearl);
    B(x+r.run-.046,a+.021,z,x+r.run-.028,b-.017,z+.01,zinc);
  }
  for(const y of [a,b]){
    const s=y===a?-1:1;
    B(r.face,y,.088,m+.061,y+s*.291,t+.119,lead);
    B(r.face,y,t+.074,m+.159,y+s*.328,t+.201,cream);
    for(const x of [m-.214,r.face+.594,m+1.147,ravineToe-.071]){
      const z=x<m?t:t-(x-m)*r.step/r.run;
      rod(v(x,y,z-.097),v(x,y,z+1.008),.034,steel,8);
      rod(v(x,y,z-.047),v(x,y,z+.143),.075,zinc,8);
    }
    for(const h of [.481,.991]){
      rod(v(r.face+.553,y,t+h),v(m,y,t+h),.036,steel,8);
      rod(v(m,y,t+h),v(ravineToe,y,r.grade+h),.036,steel,8);
      rod(v(ravineToe,y,r.grade+h),v(ravineToe+.17,y,r.grade+h),.036,steel,8);
    }
  }
  span([r.face,a-.261],[r.face,b+.26],w=>{
    for(const i of [0,1])door(w*(i+.5)/2,.047,t,w/2-.122,2.672,zinc);
    panel(0,w,.058,t+2.656,14.591,glazing(-6));
    for(let i=0;i<=4;i++){
      const x=w*i/4;
      B(x-.034,-.126,t,x+.034,.152,14.63,zinc);
      for(const z of [4.12,7.23,10.341,13.451])B(x-.069,-.153,z,x+.07,.073,z+.11,steel);
    }
    for(const z of [3.93,5.038,7.266,9.269,12.31,14.578])B(0,-.145,z,w,.108,z+.083,zinc);
    B(-.098,-1.748,4.115,w+.096,.108,4.278,lead);
    B(.068,-1.634,4.078,w-.065,-1.496,4.131,lamp);
    B(.415,-.255,3.968,w-.431,-.185,4.529,dark);
    inscription('KOERNER HALL',.909,-.274,4.125,w-1.829,.23,pearl);
    for(const x of [.338,w-.344])rod(v(x,-1.593,4.283),v(x,.028,5.928),.031,steel,7);
  });
  for(const y of [a-.048,b+.067]){
    B(r.face-.341,y-.083,t,768.081,y+.081,14.691,zinc);
    B(768.023,y-.067,13.877,771.691,y+.06,14.046,charcoal);
  }
  // Light from the galleria reaches across the stair.
  emitter(v(768.413,r.centre,3.892),5.341,8.103,0xffdcac,2);
  for(let i=0;i<7;i++){
    const x=r.face-1.874-i*.314;
    B(x-.314,a,.099,x,b,t-r.step*i,cream);
  }
  B(r.face-2.085,a,5.048,r.face+3.699,b,5.393,pearl);
  for(const z of [5.298,6.644,8.119,9.736,11.319,12.809,14.597]){
    B(r.face+3.554,a,z,r.face+3.721,b,z+.078,zinc);
    if(z<14)panelOnBridge(z,a,b);
  }
  for(const y of [a,r.centre,b])B(r.face+3.614,y-.046,5.205,r.face+3.697,y+.047,14.669,lead);
  for(const z of [8.403,11.633])B(r.face-.114,a,z-.164,r.face+3.549,b,z,pearl);
  B(r.face-.113,a,14.631,r.face+3.715,b,14.828,lead);
}
function panelOnBridge(z,a,b){
  face(v(r.face+3.581,a,z),Y.scale(b-a),Z.scale(z===12.809?1.84:1.581),glazing(-7));
}
// The north and south returns continue around the corners with no
// second face behind the glass. All floors and furniture use world axes.
const levels=[.174,5.723,11.35],top=16.47;
function curtainWall(w,n,doors=[],terrace=[],east=false){
  const pitch=w/n;
  for(let j=0;j<n;j++){
    const a=j*pitch,b=a+pitch;
    let z=.179;
    if(doors.includes(j)){
      door((a+b)/2,.062,.175,pitch-.053,2.632,zinc);
      z=2.807;
    }
    if(terrace.includes(j)){
      panel(a,b,.078,z,levels[1],glazing(-6));
      door((a+b)/2,.062,levels[1],pitch-.065,2.636,zinc);
      z=levels[1]+2.636;
    }
    panel(a,b,.078,z,top,glazing(-6));
    if(east){
      B(a+.046,-.129,.153,b-.048,.022,.521,redWall);
      B(a+.025,-.141,.515,b-.029,.064,.59,concrete);
      if(j%2===0){
        B(a-.174,-.151,.076,a+.163,.176,3.997,redWall);
        for(const z of [.983,1.967,2.951,3.894])B(a-.179,-.168,z,a+.17,.173,z+.041,lead);
      }
    }
  }
  for(let j=0;j<=n;j++){
    const x=j*pitch;
    B(x-.047,-.168,.108,x+.046,.201,top+.227,zinc);
    B(x-.026,-.508,4.107,x+.022,-.096,top+.944,steel);
    for(const z of [4.082,5.606,8.415,11.276,13.892,16.489]){
      B(x-.081,-.553,z,x+.081,.074,z+.116,zinc);
      rod(v(x-.072,-.493,z+.054),v(x+.074,-.493,z+.054),.039,steel,6);
    }
    face(v(x,-.484,4.139),Y.scale(.424),Z.scale(12.851),glazing(-7));
  }
  for(const z of [.139,2.81,4.175,5.688,8.399,11.304,13.871,16.259])
    B(0,-.09,z,w,.162,z+.081,charcoal);
  // High lip of the glass is independent of the membrane below.
  panel(0,w,-.03,16.441,17.343,glazing(-7));
  B(0,-.066,17.296,w,.074,17.383,steel);
  for(let j=0;j<=n;j++)B(j*pitch-.029,-.121,16.292,j*pitch+.031,.079,17.357,zinc);
}
function rail(a,b,z,n){
  span(a,b,w=>{
    B(0,-.042,z,w,.067,z+.113,zinc);
    panel(0,w,0,z+.076,z+1.048,glazing(-7));
    B(0,-.028,z+1.017,w,.044,z+1.079,steel);
    for(let i=0;i<=n;i++){
      const x=w*i/n;
      B(x-.036,-.051,z,x+.035,.061,z+1.05,zinc);
      B(x-.058,-.075,z+.156,x+.059,.041,z+.191,steel);
    }
  });
}
function terraces(){
  // The southern lookout is one deck seen edge-on from the ravine,
  // cantilevering past the southeast corner. No three-storey enclosed bay.
  const z=levels[1],a=771.74,b=787.94,y=539.61;
  B(a,y,z-.314,b,543.657,z-.092,lead);
  for(let i=0;i<91;i++){
    const x=a+i*(b-a)/91;
    B(x+.004,y+.013,z-.094,x+.173,543.622,z,i%6===0?oak:lightWood);
  }
  for(const y1 of [y,543.53]){
    B(a-.069,y1-.074,z-.385,b+.069,y1+.085,z+.142,zinc);
    for(let i=0;i<14;i++){
      const x=a+.034+(b-a-.241)*i/13;
      B(x,y1-.101,z-.316,x+.171,y1+.096,z+.149,steel);
    }
  }
  for(let i=0;i<9;i++){
    const x=772.006+i*1.907;
    B(x-.118,y+.048,z-.397,x+.116,544.906,z-.253,zinc);
    B(x-.091,y+.026,z-.44,x+.094,544.911,z-.382,lead);
    B(x-.065,y+.842,z-.465,x+.064,542.915,z-.421,lamp);
  }
  rail([a,y],[b,y],z,10);rail([a,543.611],[a,y],z,3);
  rail([b,y],[b,543.596],z,3);rail([b,543.596],[785.616,543.596],z,2);
  for(const x of [772.491,782.337]){
    B(x,540.516,z,x+.154,541.017,z+.399,lead);
    B(x+1.953,540.516,z,x+2.107,541.017,z+.399,lead);
    for(let j=0;j<4;j++)B(x-.082,540.498+j*.13,z+.369,x+2.183,540.61+j*.13,z+.435,oak);
  }
  for(const y of [544.213,548.137,551.882,555.852,559.746,563.604,567.413,571.319,575.166]){
    B(785.451,y-.221,.074,785.941,y+.23,4.176,redWall);
    B(785.449,y-.248,4.109,785.992,y+.241,4.217,cream);
  }
}
function foyer(){
  B(772.671,543.494,.036,785.583,576.492,.174,concrete);
  B(767.663,570.404,.061,772.827,576.497,.174,pearl);
  // A continuous bar with recessed service side and back-lit shelving.
  B(774.063,549.373,.173,774.496,569.133,4.991,board);
  B(773.034,548.171,.122,774.13,570.892,14.981,lead);
  B(772.653,543.653,.161,773.291,548.313,16.402,redWall);
  for(const y of [550.307,554.632,558.956,563.28,567.603]){
    B(774.401,y,.196,774.708,y+.147,4.993,oak);
    for(const z of [1.443,1.892,2.337,2.795]){
      B(774.506,y+.131,z-.083,774.977,y+3.923,z,lightWood);
      B(774.899,y+.163,z-.114,774.968,y+3.863,z-.082,warm);
    }
    B(774.51,y+.143,3.009,775.468,y+4.316,3.422,pearl);
    B(775.349,y+.168,2.927,775.434,y+4.283,3.015,lamp);
  }
  for(const [a,b] of [[548.659,556.384],[558.171,569.097]]){
    B(776.026,a,.18,776.919,b,1.222,dark);
    B(775.917,a-.096,1.181,777.034,b+.097,1.297,pearl);
    B(776.945,a,1.152,776.978,b,1.185,lamp);
    for(let y=a+.871;y<b;y+=1.38)B(776.927,y,.224,776.974,y+.024,1.162,zinc);
    for(let y=a+1.903;y<b;y+=3.167){
      B(776.466,y,1.29,776.667,y+.382,1.371,zinc);
      B(776.556,y+.132,1.324,776.606,y+.263,1.573,lead);
      B(776.535,y-.017,1.472,776.621,y+.396,1.788,dark);
    }
  }
  // Two mezzanines overlook the full-height glass. At the two ends
  // the balcony turns towards the concert hall, above the entrances.
  for(const z of levels.slice(1)){
    B(772.79,545.086,z-.271,781.471,574.907,z,pearl);
    B(768.069,570.537,z-.272,772.874,574.914,z,pearl);
    rail([781.446,545.118],[781.446,574.881],z,15);
    rail([781.446,574.881],[768.084,574.881],z,7);
    rail([773.083,545.118],[781.446,545.118],z,5);
    if(z<8){
      B(775.001,543.496,z-.224,779.181,545.147,z,pearl);
    }
    for(let k=0;k<11;k++){
      const y=545.552+2.643*k;
      for(const x of [774.496,779.89])B(x-.082,y,z-.302,x+.079,y+2.096,z-.268,lamp);
      if(k%2){
        B(778.201,y,z,778.731,y+1.843,z+.386,lead);
        B(778.147,y-.083,z+.352,778.812,y+1.913,z+.464,cream);
      }
      B(774.125,y,z,774.418,y+.063,z+4.846,copperWall);
      B(774.13,y+.121,z+1.242,774.197,y+1.563,z+3.785,board);
    }
    B(773.582,548.091,z,774.132,570.427,z+4.923,woodLining);
  }
  for(let j=0;j<9;j++){
    const y=544.436+3.871*j;
    B(783.822,y-.159,.174,784.159,y+.157,16.398,lead);
    B(784.106,y-.066,1.194,784.196,y+.061,2.047,lamp);
    for(const z of [5.47,11.082,16.185]){
      B(781.319,y-.118,z-.244,785.471,y+.118,z,steel);
      B(781.326,y-.056,z-.231,785.518,y+.057,z+.081,lead);
    }
    if(j<8){
      B(783.439,y+.674,.175,784.211,y+2.793,.553,dark);
      B(783.313,y+.617,.532,784.269,y+2.877,.643,pearl);
      B(784.084,y+.619,.604,784.282,y+2.874,.963,pearl);
    }
    if(j%2)emitter(v(778.239,y,4.661),5.473,8.688,0xffdeb7,2);
  }
  // North entrance ticket desk and a flight to the lower balcony.
  B(768.111,573.744,.179,772.821,574.611,1.213,board);
  B(767.991,573.628,1.175,772.946,574.687,1.271,cream);
  B(768.201,573.883,3.253,772.94,574.707,3.834,lead);
  span([772.941,574.73],[768.193,574.73],()=>inscription('BOX OFFICE',.981,-.021,3.434,2.692,.228,warm));
  for(let j=0;j<32;j++){
    const y=546.935+j*.29,z=.173+(j+1)*(5.55/32);
    B(773.306,y,z-.201,775.861,y+.298,z,cream);
    B(773.304,y-.022,z-.038,775.909,y+.041,z+.001,steel);
  }
  beam(v(775.878,546.905,1.245),v(775.878,556.278,6.822),.069,.071,zinc);
}
const woodLining=new M(0x76513d,.0218),copperWall=new M(0x99715b,.39);
function roof(){
  B(767.684,570.391,16.224,774.127,576.578,16.689,charcoal);
  B(772.817,543.542,16.218,785.651,576.573,16.689,charcoal);
  B(772.891,543.634,16.679,785.512,576.465,16.735,concrete);
  B(767.81,570.439,16.681,772.906,576.468,16.741,concrete);
  for(const x of [773.123,785.486])B(x-.129,543.617,16.62,x+.131,576.501,17.094,steel);
  for(const y of [543.754,576.357])B(772.852,y-.126,16.627,785.607,y+.128,17.093,steel);
  B(767.673,576.244,16.637,773.181,576.483,17.095,steel);
  for(const y of [547.092,551.095,555.099,559.106,563.114,567.123,571.132,575.147]){
    for(const x of [775.618,779.622,783.621]){
      B(x-.105,y-.114,16.725,x+.114,y+.117,16.809,zinc);
      rod(v(x,y,16.788),v(x,y,16.922),.058,steel,7);
    }
  }
  for(const x of [781.204,782.162])B(x-.044,544.433,16.721,x+.046,547.221,17.116,zinc);
  B(781.05,544.359,17.075,782.266,547.271,17.169,steel);
  for(const x of [774.662,778.231,782.12]){
    for(let j=0;j<7;j++)B(x-.052,544.927+4.337*j,16.176,x+.054,548.712+4.337*j,16.242,lamp);
  }
}
export function modernHall(){
  telus();stage();atrium();ravineEntry();
  span([785.55,543.6],[785.57,576.45],w=>curtainWall(w,17,[7,8],[],true));
  span([785.57,576.45],[767.69,576.45],w=>curtainWall(w,10,[4,5]));
  span([772.806,543.6],[785.55,543.6],w=>curtainWall(w,7,[],[1,2,3]));
  terraces();foyer();roof();
}
