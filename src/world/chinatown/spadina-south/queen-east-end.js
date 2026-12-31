// OID 137087. The east return beyond 365 is visible from the last
// playable flagstone. Preserve the measured break at 349, rear lane
// setback and roof level. Sign positions and interiors are estimates.
import { ShapeUtils, Vector2 } from 'three';
import { group } from '../../../engine/geometry/context.js';
import { east,north } from '../../../simulation/spadina-origin.js';
import { B,v,quad,panel,roofPanel,section,letters,rod,pole,oak,zinc,cream,
  tin,iron,glass,slate,daylight } from './kit.js';
import { springDoor,chamber,brass,paint,coping,redOak } from './joinery.js';
import { display,light,night,green,white,clay,soot,warm,stucco } from './market-row-detail.js';

const navy=paint(0x193851,.247), linen=paint(0xe4d3b7,.0214), rust=paint(0x964d34,.196);
const ash=paint(0x807d77,.0214);
function pendant(x,d,t,z,m){
  pole(x,d,z,t,.014,iron,6);
  rod(v(x,d,z+.146),v(x,d,z-.083),.064,m,9,.184);
  pole(x,d,z-.088,z-.077,.151,daylight,10);
}
function lounge(l,r,d,z,m){
  B(l,d,z,r,d+.692,z+.402,m);
  B(l,d+.554,z+.396,r,d+.749,z+1.081,m);
  for(let x=l+.46;x<r-.182;x+=.612)B(x,d+.533,z+.422,x+.016,d+.582,z+1.065,brass);
  B(l-.027,d-.04,z+.402,r+.018,d+.546,z+.49,linen);
}
function folio(x,y,z,w,h,colour){
  B(x,y,z,x+w,y+.196,z+h,colour);
  B(x+.017,y-.009,z+h-.102,x+w-.017,y+.19,z+h-.086,brass);
  for(const u of [x+w*.249,x+w*.751])pole(u,y+.093,z+h-.006,z+h+.09,.013,iron,6);
  rod(v(x+w*.249,y+.093,z+h+.09),v(x+w*.751,y+.093,z+h+.09),.013,iron,6);
  panel(x+w*.424,x+w*.574,y-.012,z+h-.145,z+h-.076,brass);
}
export function queenVestibule(coal){
  // Retain a clear view past the two sprung leaves. The next door is
  // glazed and set off axis. Its high light looks into the retail hall.
  B(4.601,2.089,.147,4.913,2.275,3.513,navy);
  B(6.253,2.089,.147,6.786,2.275,3.513,navy);
  B(4.905,2.091,2.683,6.264,2.273,3.51,navy);
  springDoor(4.914,6.251,2.199,.157,2.688,brass,'');
  B(4.59,3.307,.148,6.786,3.738,.966,redOak);
  B(4.59,3.265,.966,6.786,3.744,1.036,linen);
  for(const x of [4.782,5.479,6.122])B(x,3.684,1.032,x+.063,3.759,3.517,oak);
  for(const z of [1.563,2.131])B(4.589,3.426,z,6.779,3.735,z+.044,coal);
  folio(5.023,3.442,1.038,.391,.296,rust);
  folio(5.494,3.463,1.607,.349,.26,navy);
  folio(5.893,3.467,1.607,.273,.229,green);
  pendant(5.607,1.276,3.519,2.733,brass);
  B(5.024,3.074,3.451,6.441,3.166,3.52,daylight);
  roofPanel(4.796,6.641,.431,1.942,.148,navy);
  for(const x of [4.585,6.751]){
    B(x,.384,.144,x+.042,2.103,.348,coal);
    B(x,.373,1.088,x+.047,2.109,1.119,brass);
  }
  for(const [x,m] of [[.55,redOak],[2.697,navy],[7.132,green],[10.51,coal]]){
    B(x,1.974,.212,x+1.535,2.184,2.917,m);
    panel(x+.074,x+1.471,1.952,1.356,2.722,linen);
    B(x+.052,1.684,1.747,x+1.484,2.036,1.799,coal);
    B(x+.052,1.697,2.281,x+1.484,2.041,2.329,brass);
  }
  folio(.83,1.73,1.799,.414,.311,green);
  folio(1.424,1.708,1.799,.359,.264,rust);
  folio(1.035,1.74,2.329,.382,.284,navy);
  folio(3.567,1.715,2.329,.423,.258,redOak);
  folio(7.992,1.726,1.799,.318,.219,coal);
  folio(11.057,1.723,2.329,.311,.284,rust);
  for(const x of [3.21,7.518,10.944])pendant(x,1.049,3.519,2.647,brass);
}

function vestibule(l,r,d,top,m,no,back){
  chamber(l,r,.143,top,0,3.127,slate,back,stucco,linen);
  springDoor(l+.012,r-.016,d,.157,top,m,no,r-l>1.887);
  B(l+.041,2.866,.149,r-.034,3.109,2.459,back);
  panel(l+.133,r-.126,2.847,.622,2.284,navy);
  B(l+.128,1.117,top-.087,r-.118,1.301,top,daylight);
  B(r-.178,2.809,.981,r-.129,2.884,1.237,brass);
  for(const x of [l,r-.058])B(x,0,.145,x+.058,d+.023,top,m);
}
function table(x,y,z,m){
  pole(x,y,z,z+.063,.239,slate,9);
  pole(x,y,z+.059,z+.717,.04,tin,8);
  pole(x,y,z+.703,z+.767,.41,m,14);
  pole(x,y,z+.767,z+.942,.065,cream,8);
}
function cafe(w){
  // 349 is the forward part of the L, wider and deeper than its neighbour.
  display(0,4.682,3.038,.392,navy,clay,3,2.376,3.439,stucco);
  vestibule(4.683,6.739,.392,3.038,navy,'349',warm);
  display(6.739,w,3.038,.362,navy,clay,5,2.471,3.574,linen);
  lounge(.172,4.475,2.478,.392,rust);
  lounge(6.977,11.924,2.623,.362,green);
  for(const x of [1.424,3.126,7.889,9.456,11.08]){
    table(x,1.98,x<4?.392:.362,oak);
    pendant(x,1.974,3.036,2.434,navy);
  }
  B(12.407,.846,.361,w-.227,1.678,1.232,redOak);
  B(12.32,.815,1.232,w-.181,1.758,1.306,linen);
  for(let i=0;i<7;i++)pole(12.812+i*.362,1.287,1.306,1.504+.087*(i%3),.128,i%2?tin:navy,7);
  B(0,-.136,3.029,w,.251,3.808,navy);
  letters('STACKED',w*.5,-.158,3.465,4.986,.419,cream,2);
  for(const [a,b] of [[0,4.667],[4.667,6.74],[6.74,12.071],[12.071,w]])
    light(a,b,3.799,6.453,4.191,5.942,clay,cream,'shade',0,b-a>3?3:1,.16);
}
function shops(w){
  // 355 through 363 are the five shopfronts on the 2018 letting plan.
  // Widths follow the survey span. The left stair serves the upper rooms.
  vestibule(0,1.773,.188,3.026,iron,'353',redOak);
  display(1.773,5.736,3.026,.213,iron,cream,2,2.419,3.36,white);
  vestibule(5.736,7.134,.32,3.026,iron,'355',green);
  B(0,-.123,3.023,7.134,.055,3.628,white);
  letters('QB HOUSE',4.215,-.14,3.335,2.147,.286,navy,2);
  for(const x of [2.803,4.69]){
    B(x-.639,2.969,.212,x+.592,3.137,2.832,oak);
    panel(x-.556,x+.518,2.958,.934,2.717,tin);
    pole(x,1.599,.213,.367,.344,iron);
    pole(x,1.599,.358,.931,.078,zinc);
    B(x-.361,1.391,.897,x+.363,1.972,1.016,navy);
    B(x-.356,1.311,1.014,x+.357,1.419,1.617,navy);
    B(x-.277,1.293,1.617,x+.272,1.394,1.799,iron);
    pendant(x,2.563,3.027,2.497,cream);
  }
  // 357 has a narrow door at one end and a single uninterrupted light.
  vestibule(7.134,8.633,.528,3.177,white,'357',slate);
  display(8.633,12.911,3.177,.332,white,stucco,1,2.716,3.551,linen);
  B(7.134,-.056,3.177,12.911,.094,3.628,soot);
  lounge(8.946,12.718,2.424,.331,navy);
  table(10.729,1.707,.334,brass);
  for(const x of [9.294,10.463,11.995])pendant(x,1.136,3.176,2.212,brass);
  // 359 clothing rail, 361 stepped leather display, 363 a corner window.
  display(12.911,16.851,2.962,.461,green,warm,2,2.429,2.987,cream);
  vestibule(16.851,18.452,.23,2.962,green,'359',oak);
  B(12.911,-.115,2.959,18.452,.119,3.628,green);
  for(const x of [13.336,16.528])pole(x,1.108,.46,2.344,.025,brass,8);
  rod(v(13.335,1.108,2.309),v(16.53,1.108,2.309),.023,brass,8);
  for(const [x,z,m] of [[13.773,.99,rust],[14.315,.713,navy],[15.126,1.074,linen],[15.696,.908,green],[16.143,1.043,iron]]){
    pole(x,1.108,2.073,2.326,.012,iron,6);
    B(x-.196,1.007,z,x+.193,1.197,2.085,m);
    panel(x-.009,x+.012,1.003,z+.086,2.077,tin);
  }
  vestibule(18.452,20.524,.362,3.083,night,'361',clay);
  display(20.524,26.639,3.083,.297,night,clay,2,2.741,3.207,white);
  B(18.451,-.095,3.082,26.639,.021,3.628,night);
  for(const [x,z,m] of [[21.371,.814,navy],[22.563,1.211,green],[23.477,1.249,iron],[25.158,.941,rust]]){
    B(x-.389,.728,.297,x+.481,1.742,z,oak);
    folio(x-.209,1.067,z,.429,.338,m);
  }
  display(26.639,30.934,3.244,.205,navy,white,3,2.649,3.811,linen);
  vestibule(30.934,w,.457,3.244,navy,'363',green);
  B(26.638,-.184,3.238,w,.029,3.628,white);
  B(26.548,-.284,3.582,w,.192,3.737,tin);
  for(const x of [27.184,28.537,30.033]){
    B(x-.243,1.192,.204,x+.247,1.851,.496,slate);
    pole(x,1.546,.487,1.913,.034,brass);
    rod(v(x,1.58,1.852),v(x,1.58,2.212),.263,x===28.537?navy:rust,10,.102);
    pole(x,1.58,1.829,1.853,.223,daylight);
  }
  for(const [l,r,fit,n] of [[0,3.638,'shade',2],[3.638,7.134,'warm',2],
    [7.134,10.091,'tall',1],[10.091,12.911,'shade',1],[12.911,16.538,'warm',2],
    [16.538,18.452,'shade',1],[18.452,21.582,'office',2],[21.582,24.038,'shade',1],
    [24.038,26.639,'tall',1],[26.639,30.011,'warm',2],[30.011,w,'office',1]]){
    light(l,r,3.626,6.453,4.091,5.852,warm,linen,fit,0,n,.212);
    B(l+.014,-.094,3.713,l+.191,.025,6.396,clay);
  }
  coping(0,w,6.458,clay,linen);
  for(const x of [7.104,12.927,18.449,26.661,w-.078])pole(x,-.156,.122,6.563,.046,night,7);
}

export function queenEastEnd(){
  group('皇后西街东段 · 349–363 Queen St W / 137087');
  const h=6.453;
  // The two nearly collinear 15 mm and 330 mm jogs are combined.
  const points=[[466.803,-1461.968],[450.946,-1462.046],[450.948,-1462.611],
    [418.161,-1462.772],[418.261,-1483.415],[450.98,-1483.254],[451.041,-1495.929],
    [466.151,-1495.856],[466.06,-1477.001],[466.876,-1476.998]].map(([x,y])=>v(x-east,y-north));
  for(const [i,j,k] of ShapeUtils.triangulateShape(points.map(p=>new Vector2(p.x,p.y)),[])){
    const [a,b,c]=[i,j,k].map(q=>points[q].add(v(0,0,h)));
    quad(a,b,c,c,slate);
  }
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length];
    section(a,b,w=>{
      if(i===0)cafe(w);
      else if(i===2)shops(w);
      else{
        panel(0,w,0,-.018,h,soot);
        B(0,-.056,.073,w,.019,.362,slate);
        if(w>4)B(0,-.071,h-.157,w,.219,h+.061,tin);
      }
    });
  }
  // A continuous support for the perspective return. The existing Queen
  // footway ends at x=267, one metre beyond the last playable coordinate.
  B(265.931,-535.056,-.155,315.189,-500.811,.127,ash);
  // The 349–363 front apron is wider than the common sidewalk.
  roofPanel(267,315.189,-501.854,-500.811,.14,ash);
  for(const [x,y,w,d] of [[270,-514.82,2.163,1.746],[281.44,-519.6,1.257,1.229],
    [284.075,-516.328,2.133,2.781],[300.004,-509.835,2.711,1.52],[307.617,-524.94,3.178,2.228]]){
    B(x,y,h,x+w,y+d,h+.73,ash);
    B(x-.078,y-.084,h+.73,x+w+.075,y+d+.062,h+.811,zinc);
    for(let j=0;j<4;j++)B(x+.061,y+d,h+.108+j*.093,x+w-.074,y+d+.068,h+.157+j*.093,iron);
  }
  // The 501 through alignment now continues in the Campus survey frame.
}
