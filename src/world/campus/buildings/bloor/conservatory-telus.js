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
  rod,
  panel,
  span,
  cream,
  lead,
  glazing,
  brass,
  charcoal,
  emitter,
  inscription,
  pavement,
  zinc,
  oak,
  lamp,
  door,
} from './detail.js';

import { beam } from './conservatory-fabric.js';
const white = new M(0xede6d9, .471);
const silver = new M(0xb7b7b1, .439);
const limestone = new M(0xc3bcae, .0212);
const black = new M(0x282a2d, 0.34);
const tiles = [0x3e4043, 0x414448, 0x46474c, 0x404145, 0x45474a].map((c) => new M(c, 0.0216));
const copper = new M(0x744d3b, 0.38);
const concrete = new M(0x948e87, 0.0214);
const board = new M(0x945c3b, 0.0218);
function courses(a, b, y, z, h, salt = 0) {
  if (b <= a) return;
  const n = Math.ceil((b - a) / 1.23),
    k = Math.max(1, Math.round((h - z) / 0.783));
  panel(a, b, y + 0.013, z, h, black);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < k; j++) {
      const color = (i * 17 + j * 19 + i * j + salt) % tiles.length;
      panel(
        a + ((b - a) * i) / n + 0.009,
        a + ((b - a) * (i + 1)) / n - 0.009,
        y - 0.016 - color * 0.003,
        z + ((h - z) * j) / k + 0.009,
        z + ((h - z) * (j + 1)) / k - 0.009,
        tiles[color],
      );
    }
}
function studio(width, window) {
  const cap = 17.36,
    sill = 7.194,
    head = 14.016,
    lo = window[0],
    hi = window[1];
  courses(0, width, 0, 4.691, sill, 4);
  courses(0, width, 0, head, cap);
  courses(0, lo, 0, sill, head, 2);
  courses(hi, width, 0, sill, head, 1);
  B(lo, -0.136, sill - 0.128, hi, 0.415, sill + 0.062, copper);
  B(lo, -0.136, head - 0.094, hi, 0.415, head + 0.048, copper);
  for (const x of [lo, hi]) B(x - 0.063, -0.189, sill, x + 0.063, 0.415, head, copper);
  const n = Math.ceil((hi - lo) / 1.302);
  for (let i = 0; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n;
    B(x - 0.071, -0.219, sill, x + 0.071, 0.141, head, copper);
    B(x - 0.039, -0.222, sill + 0.054, x + 0.039, -0.217, head - 0.041, board);
  }
  B(lo, -0.11, 11.699, hi, 0.136, 11.812, copper);
  panel(lo, hi, 0.097, sill + 0.064, head - 0.095, glazing(-7));
  B(-0.113, -0.131, cap - 0.167, width + 0.119, 0.109, cap + 0.081, lead);
  for (let i = 0; i < 4; i++)
    B(0.236, -0.23 - 0.03 * i, cap + 0.064 * i, width + 0.031, 0.018, cap + 0.053 + 0.064 * i, black);
}

// The two perpendicular studio windows share one room. Keep the return
// at the corner narrow enough to see through to the opposite pane.
function rehearsal(){
  B(.024,.025,6.819,15.636,19.176,7.241,oak);
  B(.035,.033,13.965,15.609,19.153,14.281,limestone);
  B(10.35,.024,7.197,10.53,12.201,14.166,board);
  B(.023,12.01,7.194,10.51,12.319,14.164,board);
  B(6.618,.032,7.194,10.419,.41,13.991,copper);
  B(.031,8.52,7.194,.418,12.186,13.996,copper);
  for(let j=0;j<24;j++){
    const x=.29+j*.422;
    B(x,11.921,7.226,x+.164,12.022,13.958,oak);
  }
  for(const x of [1.354,4.387,7.412]){
    for(const y of [1.28,5.002,8.724]){
      for(const d of [.164,2.881])rod(v(x,y+d,13.963),v(x,y+d,13.185),.013,zinc,5);
      B(x-.089,y,13.134,x+.089,y+3.075,13.252,copper);
      B(x-.074,y+.067,13.109,x+.074,y+3.008,13.145,lamp);
    }
  }
  // A grand and a curved arc of music stands. Furniture positions
  // beyond the corner are reconstructed from the proportions of the room.
  place(v(3.61,4.786,7.241),v(.87,.493).unit(),()=>{
    for(const [x,y] of [[-.703,.081],[.703,.081],[-.232,1.976]]){
      B(x-.047,y-.052,.043,x+.046,y+.058,.819,black);
      rod(v(x,y,0),v(x,y,.053),.068,brass,7);
    }
    B(-.78,-.178,.734,.782,1.111,.947,black);
    B(-.782,.863,.735,.291,1.86,.947,black);
    rod(v(-.226,1.791,.734),v(-.226,1.791,.947),.53,black,14);
    B(-.721,-.253,.771,.726,-.114,.802,white);
    for(let i=0;i<7;i++)for(const j of [1,2,4,5,6]){
      const x=-.714+(7*i+j)*.0291;
      B(x-.007,-.203,.795,x+.008,-.143,.828,black);
    }
    beam(v(-.751,.808,.969),v(.763,.808,1.766),.064,1.951,black);
    rod(v(.429,.231,.947),v(.648,.314,1.684),.018,brass,7);
    B(-.402,-.812,.41,.402,-.412,.504,black);
    for(const x of [-.351,.351])for(const y of [-.756,-.474])B(x-.024,y-.023,0,x+.023,y+.024,.418,lead);
  });
  for(const [x,y] of [[1.562,6.07],[1.939,7.471],[2.916,8.42],[4.801,8.962],[6.251,8.024],[6.844,6.054]]){
    rod(v(x,y,7.242),v(x,y,8.477),.024,black,6);
    rod(v(x,y,7.243),v(x,y,7.285),.182,black,9);
    B(x-.313,y-.103,8.216,x+.315,y-.071,8.611,lead);
    B(x-.311,y-.183,8.21,x+.311,y-.102,8.239,black);
  }
  emitter(v(3.895,3.826,12.003),5.8,8.11,0xffd09c,2);
}
function bloorSign(){
  B(-.089,-.321,4.319,15.767,.23,4.731,black);
  B(.012,-.248,4.723,15.735,.015,5.77,tiles[2]);
  // Silver cursive T and the separate letters cast their own shadows.
  for(const path of [[[.24,5.233],[.92,5.34],[1.713,5.476]],[[.175,4.854],[.958,5.401],[1.176,5.629],[1.075,5.674],[.884,5.458],[.727,5.136],[.714,4.904],[.821,4.849],[1.138,4.971],[1.557,5.268]]]){
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];
      beam(v(a[0],-.339,a[1]),v(b[0],-.339,b[1]),.058,.073,white);
    }
  }
  for(const [txt,x,z,w,h] of [['TELUS',1.914,4.952,2.794,.511],['CENTRE FOR PERFORMANCE AND LEARNING',5.399,5.019,9.692,.336]]){
    inscription(txt,x+.022,-.269,z-.027,w,h,black);
    inscription(txt,x,-.312,z,w,h,white);
  }
  B(5.059,-.327,4.82,5.094,-.258,5.574,white);
}
function sliding(){
  // OSM entrance 14019965016, projected on to the glass vestibule.
  panel(0,2.96,-1.752,.171,3.181,glazing(-6));
  for(const x of [0,1.477,2.96])B(x-.027,-1.812,.182,x+.027,-1.713,2.705,silver);
  for(const z of [.183,2.614,3.078])B(-.026,-1.806,z,2.986,-1.677,z+.09,silver);
  for(const x of [.006,2.944]){
    face(v(x,-1.754,.186),Y.scale(1.838),Z.scale(2.971),glazing(-7));
    B(x-.035,-1.755,3.082,x+.033,.019,3.2,silver);
  }
  B(-.028,-1.816,3.151,3.021,.108,3.246,silver);
  B(.045,-1.761,.114,2.928,.248,.192,lead);
  B(-.21,-1.861,2.644,3.353,-1.69,2.881,zinc);
  B(1.336,-1.93,2.717,1.638,-1.822,2.832,black);
  for(const x of [.09,1.556]) for(const z of [.952,1.333])
    B(x,-1.767,z,x+1.33,-1.748,z+.028,white);
  // Etched fixed leaf to the right of the moving doors.
  panel(2.963,4.19,-1.75,.181,3.16,glazing(-7));
  face(v(4.19,-1.75,.181),Y.scale(1.855),Z.scale(2.979),glazing(-7));
  B(2.954,-1.774,3.143,4.193,.087,3.218,silver);
  B(4.169,-1.765,.163,4.21,-1.713,3.166,silver);
  inscription('273',3.077,-1.776,2.66,.314,.148,white);
  inscription('THE ROYAL',3.078,-1.776,2.107,.625,.102,white);
  inscription('CONSERVATORY',3.078,-1.776,1.96,.917,.107,white);
  for(const [i,name] of ['KOERNER HALL','TEMERTY THEATRE','MAZZOLENI HALL','IHNATOWYCZ HALL','PRICE WING'].entries()){
    inscription(name,3.093,-1.778,1.614-i*.139,name.length*.047,.072,white);
  }
  B(-.179,-1.796,.174,-.047,-1.634,1.168,charcoal);
  B(-.151,-1.812,.972,-.069,-1.735,1.07,silver);
  B(.116,-1.654,3.064,2.882,-1.574,3.112,lamp);
}
function streetFloor(){
  // Open lane on the stadium side extends under the stone room.
  B(-.071,-.216,4.328,15.747,19.222,4.793,limestone);
  B(.007,.02,.085,9.103,19.221,.18,limestone);
  panel(.017,7.616,.024,.168,4.381,glazing(-6));
  B(-.023,-.055,.156,7.651,.096,.239,zinc);
  for(const x of [.046,1.929,3.815,5.702,7.574]){
    B(x-.026,.014,.189,x+.027,.189,4.375,silver);
    for(const z of [.776,3.239])B(x-.069,.003,z,x+.067,.054,z+.052,zinc);
  }
  B(7.609,.014,.141,9.141,19.252,4.449,limestone);
  for(let j=0;j<7;j++){
    const z=.643+.534*j;
    B(7.61,.006,z,9.157,.021,z+.011,concrete);
    B(9.138,-.004,z,9.154,19.18,z+.011,concrete);
  }
  B(5.043,9.384,.166,7.842,19.271,4.405,limestone);
  B(.093,18.964,.195,7.717,19.284,4.52,board);
  for(const x of [1.237,3.727,6.234,10.58,14.161]){
    for(const y of [1.079,4.867,8.649,12.437,16.213]){
      B(x-.07,y,4.304,x+.07,y+2.892,4.341,lead);
      B(x-.033,y+.028,4.277,x+.033,y+2.861,4.305,lamp);
    }
  }
  span([0,19.2],[0,0],w=>{
    // Door centre 603.86. The rest of this wall turns the corner
    // uninterrupted below the stone rehearsal room.
    const x=12.88;
    for(const [a,b,n] of [[0,x-1.48,7],[x+2.71,w,2]]){
      panel(a,b,.032,.188,4.335,glazing(-6));
      B(a,-.031,.18,b,.122,.239,silver);
      for(let i=0;i<=n;i++){
        const u=a+(b-a)*i/n;
        B(u-.025,.019,.187,u+.026,.223,4.33,silver);
      }
    }
    panel(x-1.48,x+2.71,.032,3.193,4.329,glazing(-6));
    place(v(x-1.48,0),X,sliding);
  });
  // Stair beyond the lobby, stairs and right-hand glass balustrade
  // visible through the clear corner and the entrance.
  for(let j=0;j<17;j++){
    const y=4.53+j*.282,z=.18+j*.165;
    B(5.18,y,z-.097,7.607,y+.308,z+.042,cream);
    B(5.17,y+.279,z,7.604,y+.304,z+.183,concrete);
    B(5.122,y+.017,z-.088,5.202,y+.297,z+1.031,glazing(-7));
  }
  beam(v(5.16,4.427,1.162),v(5.16,9.36,4.048),.061,.077,zinc);
  B(5.142,9.314,2.867,7.618,10.868,3.023,cream);
  B(1.831,11.52,.168,3.561,16.09,1.183,oak);
  B(1.719,11.427,1.165,3.643,16.17,1.256,cream);
  for(const y of [1.873,8.434,16.108])emitter(v(2.082,y,3.897),4.278,7.641,0xffddaf,2);
  B(9.154,-.636,.084,15.736,19.516,.177,concrete);
  for(const y of [1.72,9.862,16.655]){
    B(9.249,y,.177,9.591,y+.326,.486,black);
    rod(v(9.421,y+.151,.298),v(9.421,y+.151,1.124),.08,silver,9);
  }
}
function westBanners(w){
  for(const z of [7.831,10.271,13.348]){
    for(const [x,b] of [[.053,2.31],[2.346,5.411],[5.631,9.216],[9.243,11.161],[11.291,13.946]])
      B(x,-.109,z,b,.013,z+.117,zinc);
    B(4.713,-.11,z+.136,w-4.881,.032,z+.266,concrete);
  }
  const fabric=new M(0x2c4d83,.0214),paper=new M(0x397aaa,.0212);
  B(1.226,-.168,4.284,4.436,.027,16.754,lead);
  B(1.29,-.199,4.319,4.386,-.156,16.714,fabric);
  B(1.289,-.212,8.099,4.387,-.19,10.669,paper);
  for(const [line,z,h] of [['THE ROYAL',15.753,.254],['CONSERVATORY',15.38,.241],['KOERNER',13.615,.426],['HALL',12.956,.412],['HEAR MUSIC',9.68,.411],['MAKE MUSIC',8.956,.404],['BLOOR ST W',5.269,.237]]){
    inscription(line,1.499,-.223,z,Math.min(2.683,h*.715*line.length),h,white);
  }
  for(const z of [4.268,16.735])B(1.211,-.224,z,4.443,-.124,z+.075,silver);
}
// 273 Bloor. On the north side of the glazed entry the display cases
// face the sidewalk. The paved link on the east leads to Castle Memorial.
// The west lane continues under the rehearsal room to the stage door.
function forecourt(){
  const concrete=new M(0xa69f94,.0214), joint=new M(0x605f5d,.0213);
  const paver=new M(0xb8ae9f,.0212), road=new M(0x626163,.0213);
  const paving=(x,y,u,t,z,dx,dy)=>{
    B(x,y,.04,u,t,z-.009,joint);
    const n=Math.ceil((u-x)/dx),m=Math.ceil((t-y)/dy);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const a=x+(u-x)*i/n,b=y+(t-y)*j/m;
      B(a+.004,b+.004,z-.012,a+(u-x)/n-.004,b+(t-y)/m-.004,z,(i+j*3)%5===1?paver:concrete);
    }
  };
  paving(726.124,602.063,728.113,606.693,.186,.742,.633);
  paving(728.113,602.063,732.351,606.693,.176,.814,.628);
  paving(751.534,602.667,763.846,607.022,.174,1.226,.786);
  paving(763.842,602.667,766.683,603.213,.168,.871,.574);
  paving(763.842,606.563,766.683,607.022,.168,.871,.574);
  for(const x of [728.319,763.49]){
    const t=x<740?602.311:602.973;
    B(x-.056,t,.17,x+.056,t+3.911,.18,lead);
    for(let j=0;j<62;j++)B(x-.053,t+j*.063,.18,x+.053,t+j*.063+.019,.186,zinc);
  }
  for(const [x,y,ink,lines] of [
    [729.476,607.478,new M(0x17212f,.274),['THE ROYAL','CONSERVATORY','Achieving','Excellence','on the','World Stage']],
    [729.476,609.179,new M(0x24486c,.271),['THE ROYAL','CONSERVATORY','WIDE','OPEN','Koerner Hall','273 Bloor St W']],
  ]){
    place(v(x,y),Y,()=>{
      B(-.548,-.093,.424,.548,.09,2.154,silver);
      B(-.474,-.11,.509,.474,-.086,2.073,ink);
      for(const s of [-1,1]){
        B(s*.416-.053,-.039,.09,s*.416+.053,.057,.582,zinc);
        B(s*.484-.026,-.142,.496,s*.484+.026,.067,2.107,cream);
      }
      for(const h of [.482,2.092])B(-.506,-.148,h-.031,.508,.044,h+.031,cream);
      for(const [i,label] of lines.entries()){
        const h=i<2?.069:.108;
        inscription(label.toUpperCase(),-.409,-.117,[1.919,1.834,1.465,1.271,1.084,.906][i],Math.min(.818,label.length*h*.61),h,i===2?new M(0x69b9dd,.36):white);
      }
      B(-.411,-.119,.77,.412,-.107,.783,silver);
      inscription('TELUS CENTRE',-.4,-.121,.592,.681,.071,white);
    });
  }
  B(710.766,547.702,.043,716.893,590.668,.166,road);
  for(const x of [710.803,716.567]){
    B(x,548.457,.146,x+.234,590.681,.179,concrete);
    for(let j=0;j<20;j++)B(x,548.561+j*2.079,.175,x+.234,548.573+j*2.079,.182,joint);
  }
  for(const y of [552.351,569.487,587.031]){
    B(715.423,y,.165,715.951,y+.584,.169,lead);
    for(let j=0;j<13;j++)B(715.435,y+.046*j,.169,715.945,y+.046*j+.02,.175,zinc);
  }
}

export function telus(){
  forecourt();
  place(v(726.13,610.18),X.scale(-1),()=>{
    studio(15.7,[.085,6.619]);
    span([0,19.2],[0,0],w=>studio(w,[10.642,19.117]));
    span([15.7,0],[15.7,19.2],w=>{courses(0,w,0,4.69,17.366);westBanners(w)});
    span([15.7,19.2],[0,19.2],w=>courses(0,w,0,4.691,17.362));
    B(-.084,-.055,17.316,15.776,19.253,17.658,black);
    B(.073,1.247,17.611,15.505,18.98,18.311,lead);
    for(let i=0;i<4;i++)B(.11,1.189,17.686+i*.152,15.444,1.254,17.761+i*.152,charcoal);
    B(-.029,.495,18.239,15.608,19.209,18.449,black);
    B(.136,.751,18.438,15.363,18.981,18.478,concrete);
    for(const x of [.133,15.364])B(x-.086,.633,18.333,x+.085,19.122,18.569,zinc);
    for(const y of [.652,19.045])B(.038,y-.044,18.337,15.438,y+.038,18.588,zinc);
    for(const x of [3.381,9.692,13.713])B(x-.021,.761,18.462,x+.023,18.972,18.491,limestone);
    rehearsal();bloorSign();streetFloor();
    pavement(-1.842,-6.81,15.8,.007);
  });
}
