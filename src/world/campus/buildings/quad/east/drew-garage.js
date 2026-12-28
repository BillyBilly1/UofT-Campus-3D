// Three-storey garage at 27 Grosvenor. The 2024 and 2025 orthos show
// the double ramp on the west side, single ramp to its east, long
// covered stair and upper parking aisles. 2023 LiDAR gives ~1 m of
// split level and the distinct lift shaft above T139512.
import { B,M,v,X,Y,Z,rod,quad,face,panel,plate,perimeter,rect,span,group,grille,emitter,
  zinc,ash,lead,iron } from '../../axis-north/fabric.js';
import { southParked } from '../../assets.js';
import { elevation } from './assembly.js';
import { steelDoor,rainPipe } from './st-luke-craft.js';
import { label } from '../../yonge-mid/finishes.js';
import { garageNorth,garageSouth,laneEdge,lowerTop,upperTop,stairBase,westGate,eastGate } from './drew-site.js';
import { casting,stone,granite,shutter,deck,bevel,gasket,warm,pitch,zebra,safety,cap,yellow,
  slot,poured,screen,intake } from './drew-concrete.js';
const lane=new M(0x65646a,.0219),tire=new M(0x5e5d5b,.0219),arrow=new M(0xe7c774,.0214);
const stripe=new M(0xe6dfbd,.0214),fade=new M(0xc8b879,.0219),liftDoor=new M(0x5b6666,.438);
const silver=new M(0xb5babb,.47),slate=new M(0x5a5958,.0214),letter=new M(0xede8dd,.411);
const shield=new M(0x525050,.422),signalRed=new M(0xf5552c,1.311),glass=new M(0x9dabb7,-8);
const purple=new M(0x283b66,.416),pink=new M(0xd37b99,.417);
const northEdge=-221.767,lip=-233.237,split=-240.421,toe=-246.286,southEdge=-258.637;
const left=1407.238,right=1448.959;
// The sloping slabs have a real soffit and two solid edge curbs.
function link(l,r,from,to,top){
  const p=(x,y,d=0)=>v(x,y,from+(to-from)*(y-toe)/(lip-toe)+d);
  const depth=.19;
  quad(p(l,toe),p(r,toe),p(r,lip),p(l,lip),deck);
  quad(p(l,toe,-depth),p(l,lip,-depth),p(r,lip,-depth),p(r,toe,-depth),bevel);
  for(const x of [l,r]){
    quad(p(x,toe,-depth),p(x,toe),p(x,lip),p(x,lip,-depth),granite);
    const side=x===l?.078:-.078;
    quad(p(x,toe),p(x,lip),p(x,lip,.345),p(x,toe,.345),bevel);
    quad(p(x+side,toe),p(x+side,toe,.344),p(x+side,lip,.344),p(x+side,lip),granite);
    quad(p(x,toe,.345),p(x,lip,.345),p(x+side,lip,.345),p(x+side,toe,.345),top?stripe:stone);
    for(const y of [toe,lip]){
      const c=p(x,y);
      rod(c,p(x,y,.365),.089,safety,9);
    }
    if(top)for(const y of [toe+.889,split,lip-.729]){
      const z=p(x,y).z;
      B(x-.073,y-.107,z+.22,x+.072,y+.096,z+.771,bevel);
      B(x-.096,y-.096,z+.663,x+.096,y+.114,z+.816,zebra);
    }
  }
  for(const s of [.229,.797]){
    const a=l+(r-l)*s;
    quad(p(a-.151,toe,.006),p(a+.155,toe,.006),p(a+.147,lip,.006),p(a-.129,lip,.006),granite);
  }
}
function halfDeck(h,k,top){
  B(left,lip,h-.209,right,northEdge,h,deck);
  if(k>1&&k<3){
    // Keep the crossbeam above the two rear gates. The descending
    // deck meets its low datum beyond the delivery gate reveal.
    B(left,southEdge,k-.21,1410.166,toe,k,deck);
    B(1422.06,southEdge,k-.21,right,toe,k,deck);
    B(1410.166,-256.775,k-.21,1422.06,toe,k,deck);
    B(1410.166,southEdge,2.972,1422.06,-256.775,3.165,deck);
    B(1410.14,-256.842,k-.207,1422.08,-256.722,3.132,bevel);
  }else B(left,southEdge,k-.21,right,toe,k,deck);
  for(const [x,u]of [[1415.46,1421.59],[1435.171,1439.944],[1444.21,right]]){
    B(x,split,h-.211,u,lip,h,deck);
    B(x,toe,k-.214,u,split,k,deck);
    B(x,split-.172,k-.059,u,split+.062,h+.127,granite);
    B(x,split-.272,h+.108,u,split+.108,h+.231,cap);
  }
  for(const [x,u] of [[left,1411.051],[1439.944,1444.21]])link(x,u,k,h,top);
  // The second western aisle descends a level under the marked landing.
  link(1411.06,1415.46,k,h-2.607,top);
  B(1411.107,-235.448,h-.216,1415.483,lip,h,deck);
  B(1411.141,-235.567,h-.044,1415.479,-235.332,h+.456,granite);
  B(1411.048,-235.64,h+.456,1415.586,-235.286,h+.563,cap);
  for(const [x,y,t,z]of [[1421.48,split,lip,h],[1435.168,split,lip,h]]){
    B(x-.199,y,z-.379,x+.132,t,z+.279,granite);
    B(x-.218,y,z+.276,x+.139,t,z+.394,stone);
  }
  for(const [z,a,b]of [[h,-232.991,-222.071],[k,-258.351,-246.297]]){
    for(const x of [1408.522,1416.061,1423.572,1431.036,1438.417,1446.076]){
      if(a< -258&&x>1410&&x<1422&&z<3)continue;
      B(x-.137,a,z-.422,x+.157,b,z-.19,granite);
      if(z<1.4)continue;
      B(x+.231,a+.994,z-.361,x+.382,a+2.657,z-.283,slate);
      B(x+.246,a+1.018,z-.376,x+.349,a+2.611,z-.348,warm);
      B(x+.247,b-2.737,z-.342,x+.393,b-1.369,z-.27,slate);
      B(x+.262,b-2.713,z-.348,x+.369,b-1.413,z-.326,warm);
    }
  }
}
function deckStack(){
  for(const [h,k]of [[.247,-.63],[2.873,1.936],[upperTop,lowerTop]])halfDeck(h,k,h===upperTop);
  const yBands=[[-222.121,upperTop],[-227.664,upperTop],[-232.884,upperTop],
    [-246.419,lowerTop],[-252.869,lowerTop],[-258.211,lowerTop]];
  for(const [y,z]of yBands){
    for(const x of [1407.569,1415.631,1423.772,1431.713,1439.832,1448.526]){
      if(y< -257&&x>1409&&x<1422)continue;
      B(x-.196,y-.241,-.036,x+.237,y+.229,z-.104,casting);
      for(const h of [z-2.859,z-.238])B(x-.317,y-.328,h-.191,x+.321,y+.31,h+.109,granite);
    }
  }
  // Deep central stair over the middle aisle. The strip above the
  // machine room has translucent wired glazing under the lintel.
  perimeter(stairBase,(w,i)=>{
    B(0,.006,-.127,w,.338,8.373,granite);
    B(-.054,-.087,8.273,w+.052,.304,8.534,cap);
    if(i!==0&&i!==2)return;
    B(.102,-.141,5.782,w-.103,.11,7.973,shutter);
    for(let j=0;j<9;j++){
      const l=.21+(w-.422)*j/9,r=.21+(w-.422)*(j+1)/9;
      panel(l,r,-.164,5.916,7.8,glass);
      B(l-.031,-.209,5.853,l+.045,-.112,7.864,silver);
      B(l,-.197,7.11,r,-.147,7.161,cap);
    }
    B(.087,-.316,7.888,w-.094,.037,8.103,bevel);
  });
  plate(stairBase,8.488,lane);
  // A lighter long cap on the elevation in the newer orthophotos.
  B(1422.257,-239.935,8.411,1434.795,-236.239,11.316,stone);
  for(const y of [-239.953,-236.218]){
    for(const z of [8.716,9.491,10.207,10.899])B(1422.289,y-.012,z,1434.814,y+.02,z+.024,bevel);
    for(const x of [1422.373,1425.341,1428.226,1431.404,1434.658]){
      B(x-.029,y-.017,8.486,x+.034,y+.034,11.214,cap);
    }
  }
  B(1422.193,-239.992,11.208,1434.874,-236.18,11.422,cap);
  B(1422.277,-239.914,11.412,1434.799,-236.244,11.437,zebra);
  span(stairBase[1],stairBase[2],w=>{
    steelDoor(w*.502,1.148,7.652,upperTop+.023,liftDoor,true);
    label('P3',w*.78,-.045,6.624,.59,.286,shutter);
    grille(.283,1.189,-.132,6.031,7.624,shutter);
  });
  span(stairBase[3],stairBase[0],w=>{
    steelDoor(w-.951,1.18,6.858,lowerTop+.016,shutter,true);
    grille(.279,2.562,-.129,5.992,7.858,shutter);
  });
  for(let j=0;j<7;j++){
    const x=1422.691+j*1.884;
    B(x-.051,-239.962,8.608,x+.052,-236.188,8.678,cap);
    for(const y of [-240.741,-235.452])B(x-.036,y-.033,5.552,x+.047,y+.026,7.891,pitch);
  }
  B(1421.532,-235.799,-.069,1435.202,lip,upperTop+.215,slate);
  B(1421.583,-235.719,upperTop,1435.182,lip,upperTop+.323,stone);
  for(const x of [1423.021,1433.822]){
    for(let j=0;j<8;j++){
      const u=x-.736+j*.181;
      B(u,-235.359,upperTop-1.263,u+.197,-233.749,upperTop-.136*(7-j),granite);
    }
    rod(v(x-.816,-233.785,upperTop-.196),v(x+.784,-233.785,upperTop+1.056),.037,pitch,7);
    for(let j=0;j<3;j++){
      const u=x-.781+.751*j;
      rod(v(u,-233.786,upperTop-.938+j*.528),v(u,-233.786,upperTop-.133+j*.579),.023,iron,7);
    }
  }
  for(const x of [1425.46,1428.445,1431.349]){
    B(x-.927,-235.39,upperTop+.318,x+.967,-234.224,upperTop+.717,bevel);
    grilleBox(x,-234.77,upperTop+.772);
  }
  for(const [a,b]of [[1421.304,1423.699],[1432.922,1435.278]]){
    rod(v(a,-233.479,upperTop+1.112),v(b,-233.479,upperTop+1.112),.033,iron,7);
    for(let j=0;j<=12;j++)rod(v(a+(b-a)*j/12,-233.479,upperTop+.318),v(a+(b-a)*j/12,-233.479,upperTop+1.112),.018,iron,5);
  }
  for(const x of [1426.445,1430.31]){
    B(x-.093,-241.615,4.212,x+.115,-240.529,7.29,granite);
    B(x-.107,-241.727,7.263,x+.143,-240.603,7.409,stone);
  }
}
function grilleBox(x,y,z){
  B(x-.862,y-.461,z-.134,x+.866,y+.462,z+.034,shutter);
  for(let j=0;j<12;j++)B(x-.782+j*.139,y-.448,z+.029,x-.748+j*.139,y+.414,z+.083,cap);
}
function parkingStalls(){
  // The single outer rows point into the facade parapets. The inner
  // ones end at the raised half-level and skip all three ramps.
  for(const [l,r,n,a,b,z]of [
    [1407.82,1448.436,16,-227.907,-222.375,upperTop],
    [1415.66,1421.147,2,-239.89,-234.1,upperTop],
    [1435.523,1439.721,2,-239.87,-234.19,upperTop],
    [1415.629,1439.762,9,-246.126,-240.937,lowerTop],
    [1407.667,1448.158,16,-258.129,-252.641,lowerTop],
  ]){
    const gap=(r-l)/n;
    for(let j=0;j<=n;j++){
      const x=l+j*gap;
      B(x-.171,a,z+.004,x+.178,b,z+.009,bevel);
      for(const u of [x-.161,x+.139])B(u-.039,a,z+.008,u+.039,b,z+.017,stripe);
      B(x-.19,a,z+.009,x+.156,a+.092,z+.016,stripe);
      if(j===n)continue;
      const stop=a===-258.129||a===-239.89||a===-239.87?a+.532:b-.546;
      B(x+.641,stop-.1,z,x+gap-.613,stop+.106,z+.109,stone);
      for(const dx of [.789,gap-.772])B(x+dx-.036,stop-.022,z+.105,x+dx+.035,stop+.042,z+.117,cap);
    }
  }
  for(let j=0;j<5;j++){
    const x=1411.47+j*.793;
    quad(v(x,-235.193,upperTop+.018),v(x+.08,-235.193,upperTop+.018),
      v(x-.433,-233.411,upperTop+.018),v(x-.52,-233.411,upperTop+.018),stripe);
  }
  for(const [x,y,theta,z]of [
    [1410.063,-230.917,0,upperTop],[1441.168,-230.787,-Math.PI/2,upperTop],
    [1409.528,-248.32,Math.PI/2,lowerTop],[1413.219,-248.279,Math.PI/2,lowerTop],
    [1441.543,-248.316,Math.PI,lowerTop],
  ])paintTurn(x,y,z,theta);
  // Only the parked cars evident in the upper 2025 photograph.
  const cars=[[1413.991,-255.455,-1,0x6a2924],[1426.487,-255.372,-1,0xdcd8ce],
    [1436.734,-255.629,1,0x343336],[1446.86,-255.398,1,0x2b3942],
    [1422.316,-243.571,1,0x2b3942]];
  for(const [x,y,s,tint]of cars)southParked(v(x,y,lowerTop+.016),Math.PI*.5*s,tint);
}
function paintTurn(x,y,z,theta){
  B(x-1.016,y-.994,z+.004,x+1.013,y+.949,z+.009,granite);
  const at=(a,b)=>[x+Math.cos(theta)*a-Math.sin(theta)*b,y+Math.sin(theta)*a+Math.cos(theta)*b];
  const pts=[[-.705,-.73],[-.492,-.738],[-.418,-.383],[-.203,-.086],[.113,.106],[.36,.128],
    [.364,-.107],[.849,.251],[.353,.616],[.357,.374],[.06,.349],[-.315,.194],[-.554,-.136]];
  plate(pts.map(([a,b])=>at(a,b)),z+.016,arrow);
}

// The operator is recorded at 27 in the city's parking licence file.
// Queue and loading positions follow the open south drive, not the
// continuous line of street trees at the north concrete elevation.
function gate(fit,x,u,d,delivery){
  const h=delivery?2.927:2.62;
  B(x-.081,-.01,.112,x+.112,d+.177,h+.077,granite);
  B(u-.117,-.007,.096,u+.089,d+.197,h+.064,granite);
  B(x,.089,h-.041,u,d+.387,h+.218,bevel);
  B(x,-.216,.057,u,d+.317,.222,lane);
  B(x+.154,d+.058,.181,u-.143,d+.176,h,shutter);
  for(let j=0;j<15;j++){
    const t=.228+(h-.229)*j/15;
    B(x+.146,d-.036,t,u-.124,d+.083,t+.038,delivery?cap:shield);
  }
  for(const a of [x+.203,u-.204]){
    B(a-.069,d-.056,.181,a+.051,d+.093,h,cap);
    B(a-.037,d-.073,.339,a+.041,d+.015,h-.171,shutter);
    B(a-.137,d+.006,h-.142,a+.121,d+.408,h-.126,warm);
  }
  if(!delivery){
    const m=(x+u)/2;
    for(const a of [x+.11,m,u-.108]){
      B(a-.145,-.125,.217,a+.135,d+.037,.378,casting);
      B(a-.078,.082,.303,a+.083,.382,1.391,safety);
      panel(a-.061,a+.067,.073,1.041,1.328,shutter);
      B(a-.08,-.051,.251,a+.072,.109,.894,safety);
    }
    B(x+.186,.284,.953,u-.227,.391,1.058,zebra);
    for(let a=x+.287;a<u-.543;a+=.479)panel(a,a+.163,.282,.966,1.047,signalRed);
    B(m-.083,.042,.869,m+.087,.218,2.351,pitch);
    for(const t of [1.716,1.979,2.22])rod(v(m,.016,t),v(m,.071,t),.079,t>2?signalRed:shutter,8);
    B(x+.417,-.121,h-.142,u-.458,.037,h+.036,yellow);
    for(let j=0;j<10;j++){
      const a=x+.423+j*.543;
      quad(v(a,-.122,h-.138),v(a+.229,-.122,h-.138),v(a+.397,-.122,h+.038),v(a+.159,-.122,h+.038),pitch);
    }
  }
  poured(fit,x-.051,u+.044,h,3.364);
  slot(fit,x,u,.021,3.358,4.299);
  poured(fit,x,u,4.316,6.017,true);
  B(x,-.12,5.946,u,.246,6.088,cap);
  B(x-.056,-.341,h+.098,u+.058,.027,h+.462,pitch);
  label(delivery?'LOADING':'27 GROSVENOR',.5*(x+u),-.353,h+.184,delivery?2.136:3.796,.193,zebra);
  for(const a of [x+.126,u-.128]){
    rod(v(a,-.242,.161),v(a,-.242,1.152),.098,safety,10);
    rod(v(a,-.242,.892),v(a,-.242,.985),.099,pitch,10);
  }
  emitter(v((x+u)/2,.561,h-.276),5.034,16,0xffe2b4,2);
}
function elevationsOfGarage(){
  elevation(...garageNorth,(w,fit)=>{
    const left=1.427,right=w-1.547;
    screen(fit,0,left,true);
    screen(fit,left,right,true,.094,true);
    screen(fit,right,w,true);
    B(.622,-.024,.126,.903,.471,6.713,stone);
    B(w-.438,-.065,.126,w-.153,.537,6.718,granite);
    for(const x of [2.666,10.453,18.319,26.061,33.928,w-.829]){
      B(x-.161,.233,.099,x+.21,.622,6.57,granite);
      B(x-.023,-.032,1.391,x+.031,.106,2.407,shutter);
      B(x-.046,-.032,3.958,x+.042,.102,4.926,shutter);
      B(x-.035,-.032,4.847,x+.052,.117,6.384,bevel);
    }
    for(const x of [2.459,40.378]){
      rainPipe(x,.199,5.491,-.137);
      B(x-.132,-.238,.074,x+.139,-.044,.783,slate);
      B(x-.084,-.264,.824,x+.084,-.037,.916,cap);
    }
    // Sidewalk pole shield, service door and the little parking disk.
    B(.889,-.104,.098,2.264,.202,2.859,granite);
    steelDoor(1.551,1.061,2.451,.218,shutter,true);
    B(3.228,-.141,2.686,5.146,.052,3.539,shutter);
    label('27',4.193,-.154,2.864,1.123,.498,zebra);
    B(w-4.037,-.149,2.536,w-2.948,.059,3.621,purple);
    label('P',w-3.491,-.159,2.816,.513,.544,zebra);
    B(w-4.051,-.152,2.484,w-2.937,-.032,2.595,pink);
    B(w-4.199,-.192,2.253,w-2.775,-.031,2.488,purple);
    label('INDIGO',w-3.467,-.197,2.303,.947,.116,zebra);
  });
  elevation(garageNorth[1],[1407.35,-232.44],(w,fit)=>{
    screen(fit,.018,w,true);
    B(0,-.061,.156,.224,.267,6.69,granite);
    B(w-.127,-.052,.135,w+.024,.519,6.689,granite);
    rainPipe(w-1.324,.136,6.369,-.119);
    B(4.423,-.076,2.692,5.171,.053,3.653,casting);
    grille(4.521,5.083,-.135,2.763,3.538,shutter);
  });
  elevation([1407.05,-248.15],garageSouth[0],(w,fit)=>{
    screen(fit,0,w,false);
    B(.061,-.028,.132,.328,.294,5.961,granite);
    B(w-.287,-.019,.128,w+.032,.214,5.972,casting);
    for(const x of [.48,w-1.163]){
      B(x-.164,-.121,2.188,x+.198,.056,2.873,zebra);
      label('NO',x,-.133,2.699,.266,.083,pitch);
      label('PARKING',x,-.134,2.581,.271,.057,pitch);
      panel(x-.116,x+.113,-.133,2.363,2.419,pink);
    }
    rainPipe(6.674,.215,5.721,-.126);
  });
  elevation(...garageSouth,(w,fit)=>{
    screen(fit,0,westGate[0],false);
    gate(fit,...westGate,false);
    B(westGate[1],-.037,.136,eastGate[0],.262,6.048,granite);
    gate(fit,...eastGate,true);
    screen(fit,eastGate[1],w,false);
    for(const x of [16.263,23.486,29.714,33.862])rainPipe(x,.231,5.813);
    B(.817,-.093,.131,2.279,.09,2.94,granite);
    steelDoor(1.557,1.116,2.547,.23,liftDoor,true);
    B(1.107,-.263,2.832,2.018,.084,3.139,pitch);
    label('EXIT',1.553,-.281,2.902,.73,.138,zebra);
    B(10.156,-.197,1.243,10.586,.017,2.024,purple);
    label('P',10.376,-.213,1.585,.266,.271,zebra);
    label('INDIGO',10.375,-.211,1.354,.327,.07,zebra);
    for(const x of [1.491,21.368,30.115]){
      B(x-.187,-.248,3.764,x+.171,.06,3.984,iron);
      panel(x-.151,x+.127,-.255,3.808,3.952,warm);
    }
  });
  // Shared wall with the low pavilion at #25.
  B(1448.823,-252.571,.036,1449.064,-228.672,6.638,granite);
  B(1448.878,-258.576,.079,1449.032,-252.344,6.011,granite);
  B(1448.912,-228.781,.127,1449.467,-221.689,6.539,bevel);
  B(1448.789,-258.54,5.764,1449.087,-252.649,6.044,cap);
  B(1448.846,-228.77,6.475,1449.634,-221.69,6.714,stone);
  elevation([1449.6,-228.718],garageNorth[0],(w,fit)=>{
    screen(fit,0,w,true);
    rainPipe(1.381,.144,6.629);
  });
}
function garagePipes(){
  // Exposed conduits pass above the east down-ramp and twin back
  // along the common wall to the air handling platform of 25.
  for(const [y,z,r]of [[-240.226,6.731,.124],[-240.697,6.718,.071],[-239.986,6.817,.089]]){
    rod(v(1421.217,y,z),v(1447.979,y,z),r,cap,8);
    rod(v(1447.967,y,z),v(1448.829,y-.631,z),r,cap,8);
    rod(v(1448.789,y-.619,z),v(1448.787,-256.962,z),r,cap,8);
    for(const x of [1422.129,1424.794,1427.519,1430.392,1433.001,1436.421,1439.72,1444.511,1447.934]){
      rod(v(x-.071,y,z),v(x+.074,y,z),r+.021,shutter,7);
    }
  }
  for(const x of [1421.341,1427.394,1434.887,1439.813,1444.407,1448.222]){
    B(x-.089,-240.912,4.469,x+.087,-240.746,6.543,granite);
    B(x-.147,-240.956,6.527,x+.132,-239.73,6.617,shutter);
  }
}
export function drewGarage(){
  group('格罗夫纳街二十七号错层停车楼 · 27 Grosvenor split-level garage');
  deckStack();
  parkingStalls();
  garagePipes();
  elevationsOfGarage();
  intake();
}
