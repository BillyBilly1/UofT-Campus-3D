// Continental Can Building, 790 Bay / 61 College. The three City 3D
// Massing rings describe a single building. 141813 contains the tower
// and its 36.4 m sample must not extrude the curved garage apron up the
// nine office storeys. The slightly notched 141811 outline carries those
// offices. The smaller inset 141812 is the roof plant, not a third tower.
//
// Contains information licensed under the Open Government Licence – Toronto.
// Survey sources: 3D Massing, One Address Repository; 2025 colour 8 cm ortho
// https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8837281,5412992,-8837175,5413098&bboxSR=3857&imageSR=3857&size=1152,1152&format=jpg&f=image
// Historic and contemporary views, entrance, interior marble and ramp:
// https://www.790bay.com/Admin/Pictures/DisplayPicGalery.aspx?TopMenuID=10007
// https://www.790bay.com/  and  https://www.acotoronto.ca/building.php?ID=2261
// Bay elevation: https://www.powersavingsystems.com/uploads/website/SBL_790%20Bay%20ST.jpg
// Inferred: vertical subdivisions between surveyed elevations, exact entry
// setback, south service doors, west loading ramp, tenancy behind the glass,
// rooftop piping and louvres. Shop signs follow the reference photography.
import {
  B, M, X, Y, Z, v, span, panel, face, quad, rod, group, plate, inscription,
  iron, zinc, ash, lead, brass, oak,
} from '../axis-north/fabric.js';

const precast = new M(0xb29878, .0216), fleck = new M(0xa2896c, .0216),
  plinth = new M(0xbeb3a0, .0216), steel = new M(0xb7b9b4, .46),
  fin = new M(0xd6d6cf, .43), joint = new M(0x423f3b, .33),
  granite = new M(0x292829, .441), base = new M(0x494640, .415),
  marble = new M(0xc1a482, .425), warm = new M(0xb5a08a, .0214),
  grey = new M(0x636466, .398), night = new M(0x363f45, .37915),
  sand = new M(0x645d51, .37934), luminous = new M(0xffebca, 1.29),
  silverGlass = new M(0xbad0d8, -7), clear = new M(0xbcd6d4, -6),
  mesh = new M(0x7c949b, -8), lightShade = new M(0xcdc7b9, .225),
  faded = new M(0x999991, .185), scarlet = new M(0xa51f36, .34),
  enamel = new M(0x1c4972, .35), sign = new M(0xf5ede2, .42),
  bronze = new M(0x7e6c55, .47), gravel = new M(0x837b72, .0214),
  green = new M(0x4a8785, .44), jacket = new M(0xd0cdc1, .44);

const garage = 8.24, roof = 38.5, top = 42.8;
const tower = [
  [1277.1,-449.2], [1277.8,-449.2], [1277.7,-449.7], [1322.3,-449.1],
  [1322.3,-448.5], [1322.9,-448.5], [1322.4,-412.5], [1321.9,-412.1],
  [1276.9,-412.9], [1277,-413.4], [1276.5,-413.5],
];
const plant = [[1282.5,-444.6],[1317,-444],[1316.5,-423.3],[1282.2,-423.9]];
const skirt = [
  [1277.1,-452.5], [1323,-452.1], [1322.9,-448.5], [1322.4,-412.5],
  [1322.3,-412], [1320.1,-411.8], [1293.2,-409.15], [1289.7,-408.81],
  [1286.2,-408.5], [1282.5,-408.456], [1276.3,-408.5], [1276.5,-413.5],
  [1277.1,-449.2],
];
const shops = [
  [1278.68,-450.92], [1321.48,-450.55], [1320.95,-413.36],
  [1291.46,-411.02], [1278.13,-410.76],
];
function walk(ring, fn) {
  ring.forEach((p,i)=>span(p,ring[(i+1)%ring.length],w=>fn(w,i)));
}

// The third level is a recessed continuous clerestory. The projecting
// stainless cladding starts at the fourth floor. Read the blind positions
// from the contemporary NE photograph, bottom to top. Each mark is a PAIR
// of sashes, not a separate room. The hidden elevations are interpreted.
const blinds = {
  5:['..--.....--.','-.#.---.#..-','..-..-..---.','-.--.###..-.',
     '---.##-...#.','.-.----..-#.','-..###..----','------.##.-.','-.#.#.---..-'],
  7:['#--..--.---###.','-......----....','#####-#########','###-####-######',
     '##-#########-##','######-########','###############','##############-','########-######'],
  2:['-...#---.-##...','-..#-...##..--.','##---.....---.#','.-..--.#.-...##',
     '...-.-##.----..','##..#...--..-.#','..---....#.#-..','.--##.-----..#-','--.---.####....'],
  10:['-..##....--.','..#-.--...-.','.##..---.##.','.#..--.##-..','..---...#.##',
      '..##.---#...','.-.-.##..---','-..#...--..-','-..##--###..'],
};
function workroom(a,b,sill,head,blind,clerestory){
  const depth = 1.83, glass = clerestory ? .19 : .048;
  const m = (a+b)/2;
  // The light extends behind the clerestory sash. Keep the reveals apart.
  const lap=clerestory?.047:0;
  panel(a-lap,b+lap,depth,sill,head,blind==='.' ? night : sand);
  panel(a-lap,b+lap,glass,sill,head,silverGlass);
  face(v(a,glass,sill),X.scale(b-a),Y.scale(depth-glass),ash);
  face(v(a,glass,head),Y.scale(depth-glass),X.scale(b-a),lightShade);
  face(v(a,glass,sill),Y.scale(depth-glass),Z.scale(head-sill),grey);
  face(v(b,glass,sill),Z.scale(head-sill),Y.scale(depth-glass),grey);
  B(m-.036,glass-.064,sill,m+.036,glass+.079,head,steel);
  if(blind==='.' || blind==='-'){
    B(a+.29,1.19,sill+.028,b-.17,1.78,sill+.112,oak);
    B(m-.51,1.28,sill+.087,m-.41,1.42,sill+.29,iron);
    B(m-.76,1.26,sill+.196,m-.14,1.38,sill+.535,iron);
    B(a+.37,1.09,head-.12,b-.33,1.33,head-.076,luminous);
  }
  if(blind!=='.'){
    const h = blind==='#' ? sill+.012 : sill+(head-sill)*.56;
    panel(a+.049,b-.035,glass+.214,h,head,blind==='#' ? lightShade : faded);
    B(a+.041,glass+.186,h,b-.029,glass+.234,h+.04,steel);
  }
}
function office(w,i){
  const rows=blinds[i];
  if(!rows){
    panel(0,w,0,garage,roof,fleck);
    for(const x of [0,w]) B(x-.046,-.069,garage,x+.046,.061,roof,steel);
    return;
  }
  const n=rows[0].length, dx=w/n;
  const pitch=(roof-11.09)/8;
  for(let j=0;j<=8;j++){
    const line=j===0 ? garage : 11.09+(j-1)*pitch;
    const high=j===0 ? 11.09 : 11.09+j*pitch;
    const sill=line+(j===0?.27:.12), head=sill+(j===0?1.81:1.636);
    B(0,j===0?.135:0,line,w,.294,sill,j===0?plinth:precast);
    B(0,0,head,w,.28,high-(j===8?.015:0),j===0?fleck:precast);
    B(0,-.054,sill-.047,w,.15,sill+.016,joint);
    B(0,-.041,head-.032,w,.124,head+.017,steel);
    for(let k=0;k<n;k++){
      const a=k*dx, b=a+dx;
      workroom(a+.047,b-.047,sill,head,rows[j][k],j===0);
      if(j===0&&k>0)B(a-.061,.079,sill,a+.061,.251,head,steel);
    }
  }
  for(let k=0;k<=n;k++){
    const x=k*dx;
    B(x-.055,-.037,garage,x+.055,.205,10.28,steel);
    B(x-.092,-.206,10.19,x+.092,.083,roof+.029,zinc);
    B(x-.081,-.248,10.17,x+.081,-.198,roof+.044,fin);
    for(let floor=1;floor<8;floor++){
      const z=11.09+floor*pitch;
      panel(x-.077,x+.077,-.253,z-.014,z+.014,joint);
    }
  }
  B(-.01,-.093,roof-.047,w+.01,.282,roof+.061,steel);
}

// Second-storey parking. The screen changes direction over the bend on
// College and overhangs the recessed shops on all three public faces.
const screens=[30,2,24,0,1,18,2,2,2,4,3,24,2];
function carDeck(w,i){
  const n=screens[i];
  B(0,-.015,3.699,w,.39,4.18,plinth);
  B(0,-.035,4.12,w,.105,4.24,granite);
  B(0,-.041,7.36,w,.296,garage-.026,plinth);
  B(0,-.057,garage-.031,w,.085,garage+.014,steel);
  if(!n){
    B(0,-.01,4.21,w,.116,7.36,iron);
    return;
  }
  panel(0,w,.119,4.22,7.36,mesh);
  B(0,.25,4.22,w,.37,4.94,grey);
  B(0,.201,5.031,w,.247,5.114,steel);
  for(let j=0;j<=n;j++){
    const x=w*j/n;
    B(x-.036,-.078,4.18,x+.036,.212,7.386,granite);
    if(j===n)break;
    B(x+.011,.014,4.24,x+.04,.131,7.36,zinc);
    const c=x+.5*w/n;
    panel(c-.014,c+.014,-.012,4.22,7.36,steel);
    if(j%2===1)panel(x-.007,x+.007,-.048,7.36,garage,ash);
  }
  for(let k=1;k<=14;k++){
    const z=4.185+k*.21;
    B(0,-.048,z,w,.031,z+.034,steel);
  }
  B(0,-.11,7.294,w,.076,7.38,iron);
  if(i>=3 && i<=7) fascia(0,w,scarlet);
  if(i===2){
    fascia(0,15.04,sign);
    fascia(15.04,21.23,steel);
    fascia(21.23,w,scarlet);
    inscription('BAY COLLEGE',.61,-.135,3.837,4.22,.24,enamel);
    inscription('DENTAL CLINIC',5.39,-.135,3.837,3.94,.24,enamel);
    inscription('PHYSIOTHERAPY',9.92,-.135,3.837,4.426,.24,enamel);
    inscription('790 BAY STREET',16.82,-.135,3.843,2.64,.221,granite);
    inscription('CIBC BANKING CENTRE',22.41,-.135,3.833,5.27,.258,sign);
  }
  if(i===5)inscription('CIBC',1.036,-.135,3.794,1.486,.312,sign);
  if(i===9 || i===8)fascia(0,w,sign);
  if(i===9)inscription('61 COLLEGE',.863,-.135,3.846,3.31,.222,enamel);
}
function fascia(l,r,m){
  B(l,-.117,3.737,r,.076,4.159,m);
  if(m===scarlet)B(l,-.124,3.747,r,-.11,3.783,brass);
}
function parkingInterior(){
  plate(skirt,3.707,plinth,true);
  plate(skirt,4.182,grey);
  plate(skirt,7.364,grey,true);
  // Only cap the exposed north and south returns. The east and west
  // boundaries coincide with the office walls; no nested internal roof.
  plate([skirt[0],skirt[1],skirt[2],...tower.slice(0,5).reverse()],garage,gravel);
  plate([...skirt.slice(3,12),tower[9],tower[8],tower[7]],garage,gravel);
  for(const x of [1280.18,1287.79,1295.4,1303.01,1310.62,1318.23]){
    for(const y of [-447.9,-440.1,-432.3,-424.5,-416.7])
      B(x-.23,y-.205,4.18,x+.23,y+.205,7.39,ash);
    B(x-.253,-450.52,6.956,x+.253,-412.34,7.362,plinth);
    for(const y of [-448.3,-432.6,-417.5]){
      B(x+.409,y,7.247,x+3.18,y+.22,7.341,steel);
      B(x+.506,y+.033,7.212,x+3.11,y+.19,7.249,luminous);
    }
  }
  B(1291.33,-437.68,4.17,1309.88,-425.18,7.38,ash);
  for(const y of [-444.18,-422.98])for(let k=0;k<13;k++){
    const x=1281.43+2.913*k;
    B(x,y,4.182,x+.071,y+4.945,4.197,plinth);
  }
  // Visible curb immediately south of the office footprint.
  for(const x of [1280.31,1285.88,1294.76,1299.49]){
    rod(v(x,-451.021,garage-.02),v(x,-451.021,garage+.241),.336,lead,12);
    rod(v(x,-451.021,garage+.236),v(x,-451.021,garage+.301),.403,steel,12);
  }
}

// Shop glazing is the actual outside boundary. The bank, clinic and lobby
// have separate returns; the front canopy stays open beneath the garage.
function pier(x){
  B(x-.216,-.092,.169,x+.216,.38,3.74,granite);
  B(x-.247,-.135,.171,x+.247,.421,.348,base);
  for(const z of [1.17,2.05,2.93])panel(x-.211,x+.211,-.097,z,z+.014,grey);
}
function storefront(a,b,n,door=-1){
  const step=(b-a)/n;
  B(a,0,-.18,b,.258,.221,base);
  B(a,-.051,3.561,b,.121,3.731,granite);
  panel(a,b,.077,.222,3.561,clear);
  for(let i=0;i<=n;i++){
    const x=a+i*step;
    B(x-.035,-.028,.207,x+.035,.129,3.611,steel);
    if(i===n)break;
    if(i===door||i===door+1&&door>=0){
      const s=i===door?x+step-.156:x+.122;
      B(s,-.148,.934,s+.034,-.066,1.786,zinc);
      for(const z of [.959,1.738])B(s,-.12,z,s+.034,.084,z+.032,zinc);
      B(x,-.019,.221,x+step,.093,.346,steel);
      B(x,-.025,2.379,x+step,.123,2.45,zinc);
    }else{
      B(x,-.065,.221,x+step,.18,.384,granite);
      B(x,-.012,2.381,x+step,.137,2.433,steel);
    }
  }
}
function rooms(a,b,d,back){
  panel(a,b,d,.17,3.707,back);
  B(a,0,.112,b,d,.191,warm);
  B(a,0,3.592,b,d,3.675,plinth);
  for(const x of [a,b])B(x-.053,.083,.17,x+.053,d,3.663,base);
  for(let x=a+.73;x<b-.22;x+=1.54)B(x,1.137,3.532,x+.186,d-.319,3.592,luminous);
}
function pharmacy(){
  rooms(.1,16.449,4.973,night);
  storefront(.07,16.448,12,5);
  for(const x of [5.511,11.026])pier(x);
  for(const x of [2.215,12.46]){
    B(x,.253,1.401,x+3.48,.363,2.333,enamel);
    B(x,.205,1.397,x+3.49,.262,1.471,scarlet);
  }
  inscription('IDA',2.883,.229,1.641,2.064,.513,sign);
  inscription('BAY COLLEGE',12.684,.229,1.934,2.96,.282,sign);
  inscription('DRUG MART',12.942,.229,1.572,2.446,.273,sign);
  for(const x of [1.314,4.728,10.53,13.66]){
    B(x,2.82,.214,x+1.97,3.54,.933,oak);
    for(let i=0;i<3;i++){
      const z=.926+i*.387;
      B(x,2.896,z,x+1.98,3.413,z+.055,lightShade);
      for(let k=0;k<7;k++)
        B(x+.039+k*.271,2.934,z+.055,x+.23+k*.271,3.131,z+.262,[sign,enamel,steel,scarlet,plinth,sign,enamel][k]);
    }
  }
}
function lobby(){
  const a=16.472,b=21.93;
  storefront(a,b,4,1);
  for(const x of [a,b])pier(x);
  B(a,-.072,2.357,b,.133,2.691,steel);
  inscription('790 BAY STREET',17.934,-.086,2.436,2.514,.172,granite);
  panel(a,b,13.54,.16,3.7,marble);
  for(const x of [a+.28,b-2.33]){
    B(x,13.247,.616,x+1.978,13.53,3.255,bronze);
    for(const t of [x+.13,x+1.003])
      B(t,13.198,.673,t+.845,13.26,3.131,steel);
    B(x+.831,13.161,2.869,x+1.205,13.213,3.022,granite);
  }
  for(let j=0;j<5;j++){
    const x=b-1.613,y=6.69+j*1.702;
    B(x-.019,y,.195,x+.019,y+.037,1.058+j*.1215,iron);
  }
  B(a,.022,.1,b,13.541,.205,marble);
  B(a+.631,.198,.206,b-.674,6.58,.218,joint);
  B(a,.199,3.522,b,13.55,3.679,warm);
  for(const x of [a+.039,b-.132]){
    B(x,.204,.192,x+.081,13.561,3.563,x<a+1?marble:plinth);
    for(let i=0;i<8;i++)
      B(x-.007,1.381+1.57*i,.201,x+.088,1.394+1.57*i,3.531,brass);
  }
  for(let i=0;i<15;i++){
    const y=.594+i*.843;
    B(a+1.27,y,3.476,b-1.27,y+.079,3.524,luminous);
    for(const x of [a+.672,b-.771])
      B(x,y-.134,3.451,x+.121,y+.319,3.543,steel);
  }
  B(a+.11,2.745,.223,a+1.36,4.923,1.086,oak);
  B(a+.11,2.668,1.086,a+1.43,5.012,1.154,plinth);
  B(a+.52,3.127,1.14,a+1.061,3.22,1.56,iron);
  const r=b-1.62;
  quad(v(a+.12,6.69,.211),v(r,6.69,.211),v(r,13.5,.697),v(a+.12,13.5,.697),marble);
  quad(v(r,6.69,.211),v(r,13.5,.697),v(r,13.5,1.544),v(r,6.69,1.058),mesh);
  for(const x of [a+.23,r,b-.198])rod(v(x,6.67,1.062),v(x,13.49,1.553),.038,brass,8);
}
function bank(a,b,n,entry=false){
  const d=entry?4.91:3.92;
  rooms(a,b,d,sand);
  storefront(a,b,n,entry?n-4:-1);
  for(let k=4;k<n;k+=4)pier(a+k*(b-a)/n);
  for(let k=0;k<n;k++){
    const x=a+k*(b-a)/n, t=x+(b-a)/n;
    if(k===n-4||k===n-3||k===0||k===n-1)continue;
    panel(x+.027,t-.024,.302,.438,1.863,lightShade);
    if(k%3===1){
      B(x,1.911,.21,t,2.486,1.311,scarlet);
      B(x-.07,1.86,1.312,t+.07,2.53,1.419,plinth);
      B(x+.21,2.021,1.42,t-.28,2.193,1.827,iron);
    }
  }
  if(!entry){
    B(a+3.52,.88,.198,a+6.621,1.433,2.261,granite);
    for(const x of [a+3.776,a+5.113]){
      B(x,.706,.349,x+1.219,.91,2.11,scarlet);
      B(x+.122,.624,1.237,x+1.116,.877,1.879,iron);
      B(x+.188,.591,1.317,x+1.067,.646,1.759,mesh);
      B(x+.131,.49,.914,x+.998,.746,1.074,steel);
    }
  }
}

function serviceDoor(a,w,h){
  panel(a,a+w,.113,.18,h,lead);
  for(let i=0;i<18;i++){
    const z=.216+i*(h-.19)/18;
    B(a,.04,z,a+w,.138,z+.038,zinc);
  }
  B(a,-.036,h,a+w,.179,h+.153,iron);
  for(const x of [a,a+w])B(x-.091,-.041,.121,x+.091,.231,h+.084,steel);
}
function ground(w,i){
  if(i===1){
    pharmacy();
    lobby();
    bank(21.947,w,10,true);
  }else if(i===2){
    bank(0,w,20);
  }else if(i===3){
    rooms(0,w,3.11,night);
    storefront(0,w,9,4);
    for(const k of [0,3,6,9])pier(k*w/9);
    B(2.71,1.414,.206,5.33,2.018,1.26,steel);
    B(2.65,1.332,1.26,5.41,2.13,1.36,lightShade);
    B(8.57,1.774,.207,10.994,2.418,1.142,grey);
    for(const x of [8.77,9.846]){
      B(x,1.991,1.142,x+.921,2.251,1.387,ash);
      B(x+.023,1.733,1.185,x+.812,2.013,1.227,lightShade);
    }
    inscription('61',6.018,-.051,2.569,.818,.433,steel);
  }else if(i===4){
    // Lane elevation. A separate pedestrian door and garage shutter,
    // continuous ventilation at the top of the ramp wall.
    storefront(.01,9.68,7,3);
    rooms(.014,9.66,2.88,sand);
    pier(0);
    pier(9.68);
    B(9.71,0,-.15,14.16,.312,3.721,base);
    serviceDoor(14.16,5.74,3.344);
    B(14.14,0,3.458,19.98,.218,3.73,granite);
    B(19.91,0,-.119,w,.379,3.731,base);
    for(const l of [20.69,25.12,29.55,33.98]){
      B(l,-.078,1.34,l+3.66,.073,3.21,joint);
      for(let k=0;k<12;k++)B(l+.041,-.155,1.41+.145*k,l+3.621,-.057,1.47+.145*k,zinc);
    }
    B(14.54,-.19,2.723,16.45,-.009,3.141,enamel);
    inscription('PARKING',14.832,-.205,2.832,1.308,.22,sign);
    for(const x of [13.858,20.214]){
      rod(v(x,-.316,.144),v(x,-.316,.956),.088,brass,9);
      rod(v(x,-.316,.956),v(x,-.316,1.141),.088,iron,9);
    }
  }else{
    const spans=[[0,7.02],[11.31,21.13],[24.59,34.16],[35.42,w]];
    for(const [a,b] of spans){
      B(a,0,-.161,b,.221,3.716,base);
      for(let x=a+1.807;x<b;x+=1.807)panel(x-.011,x+.011,-.009,.218,3.689,joint);
    }
    for(const [a,b] of [[7.02,11.31],[21.13,24.59],[34.16,35.42]]){
      serviceDoor(a,b-a,2.917);
      B(a,-.076,3.024,b,.234,3.71,base);
    }
  }
}
function apron(){
  // Under the glazed garage, carry the paving only to the measured
  // building perimeter. The surrounding city sidewalk is separate.
  plate(skirt,.177,ash);
  walk(shops,ground);
  for(const [x,y] of [[1277.44,-409.57],[1286.11,-409.44],[1293.4,-410.09],
                     [1300.76,-410.83],[1308.47,-411.58],[1315.71,-412.29],
                     [1321.71,-412.88],[1321.88,-419.4],[1322.02,-426.77],
                     [1322.11,-433.92],[1322.2,-441.24],[1322.3,-448.34]]){
    B(x-.188,y-.194,.17,x+.188,y+.194,3.709,granite);
    B(x-.223,y-.232,.177,x+.223,y+.232,.387,base);
    B(x-.209,y-.223,3.528,x+.209,y+.223,3.71,steel);
  }
  for(const y of [-414.8,-417.8,-423.8,-429.8,-431.3,-432.8,-438.8,-444.8])
    B(1321.733,-.091+y,3.682,1322.077,y+.091,3.713,luminous);
}

// 2025 ortho. The upper deck has a single open fan over a dark square
// curb in its southwest corner and an exposed turquoise cooler northeast.
function pipe(points,r,mat){
  for(let i=1;i<points.length;i++)rod(v(...points[i-1]),v(...points[i]),r,mat,7);
}
function fan(x,y,z){
  B(x-1.41,y-2.33,z,x+1.41,y+2.33,z+.94,ash);
  for(const side of [-1,1])for(let k=0;k<6;k++){
    const a=x+side*1.411;
    B(a-.078,y-2.14,z+.091+k*.131,a+.078,y+2.14,z+.141+k*.131,steel);
  }
  B(x-1.492,y-2.391,z+.931,x+1.492,y+2.391,z+1.031,zinc);
  rod(v(x,y,z+1.018),v(x,y,z+1.223),1.269,steel,18);
  rod(v(x,y,z+1.213),v(x,y,z+1.232),1.174,granite,18);
  for(let k=0;k<5;k++){
    const a=k*.4*Math.PI;
    const blade=(t,r)=>v(x+r*Math.cos(a+t),y+r*Math.sin(a+t),z+1.25);
    quad(blade(-.34,.18),blade(-.23,1.111),blade(.32,1.112),blade(.19,.17),ash);
  }
  rod(v(x,y,z+1.221),v(x,y,z+1.31),.282,lead,9);
}
function plantSkin(w,i){
  if(i===1||i===3){
    B(0,0,roof,w,.226,top-.037,grey);
    for(let j=0;j<7;j++){
      const x=1.82+j*2.73;
      B(x-.41,-.073,roof+.54,x+.41,.122,roof+3.68,lead);
      for(let k=0;k<11;k++)B(x-.403,-.139,roof+.65+k*.269,x+.403,-.059,roof+.721+k*.269,zinc);
    }
  }else{
    const n=i===0?15:18;
    B(0,0,roof,w,.29,roof+.489,plinth);
    B(0,0,top-.428,w,.29,top-.024,plinth);
    panel(0,w,.929,roof+.456,top-.413,night);
    if(i===2){
      panel(0,w,.073,roof+.486,top-.423,mesh);
      B(0,-.036,roof+1.479,w,.147,roof+1.537,steel);
      for(let k=0;k<n;k+=3){
        const a=(k+.14)*w/n;
        B(a,.391,roof+.47,a+1.08,.921,top-.389,ash);
      }
    }else{
      for(let j=0;j<19;j++)B(0,.024,roof+.491+j*.177,w,.263,roof+.57+j*.177,iron);
    }
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      B(x-.053,-.064,roof+.436,x+.053,.18,top-.38,steel);
    }
  }
  B(0,-.083,top-.114,w,.304,top+.176,base);
  B(0,-.112,top+.163,w,.337,top+.224,zinc);
}
function roofEquipment(){
  walk(plant,plantSkin);
  plate(plant,top,gravel);
  B(1282.96,-443.912,top+.004,1290.38,-436.74,top+.132,lead);
  fan(1285.04,-440.79,top+.113);
  for(const x of [1286.94,1287.31]){
    pipe([[x,-437.03,top+.13],[x,-437.03,top+.59],[x,-440.63,top+.59],
          [x+.637,-440.63,top+.59],[x+.637,-442.76,top+.59],[1289.92,-442.76,top+.59]],.102,jacket);
  }
  for(const [x,y,r,h] of [[1297.79,-428.52,.395,.61],[1298.99,-432.03,.252,.37],
    [1311.93,-435.65,.628,.774],[1310.73,-429.76,.476,.458]]){
    rod(v(x,y,top),v(x,y,top+h),r,lead,12);
    rod(v(x,y,top+h-.038),v(x,y,top+h+.131),r+.056,jacket,12);
  }
  B(1302.33,-431.27,top,1309.78,-424.37,top+.134,lead);
  B(1307.57,-429.25,top+.132,1309.26,-425.04,top+1.318,green);
  for(let k=0;k<9;k++){
    B(1307.494,-429.08,top+.178+k*.116,1307.632,-425.217,top+.224+k*.116,zinc);
    B(1309.238,-429.08,top+.178+k*.116,1309.369,-425.217,top+.224+k*.116,zinc);
  }
  B(1306.012,-431.147,top+.131,1307.476,-429.978,top+.79,ash);
  for(let k=0;k<3;k++){
    const x=1302.98+.42*k,y=-426.26-k*.71;
    pipe([[x,-430.881,top+.134],[x,-430.881,top+.91],[x,y,top+.91],
          [1307.624,y,top+.91]],.12,jacket);
  }
  for(const x of [1296.24,1301.062,1309.766])
    B(x,-443.878,top,x+.094,-424.36,top+.163,zinc);
  // Lower roof. Two opposite vents, and the white service run at the
  // perimeter with its diagonal NW bypass and three corner supports.
  for(const x of [1301.581,1310.654]){
    B(x-1.041,-416.913,roof,x+1.036,-415.489,roof+.758,ash);
    B(x-1.117,-416.967,roof+.747,x+1.093,-415.439,roof+.844,jacket);
    rod(v(x-.67,-416.311,roof+.838),v(x-.67,-416.311,roof+.957),.261,iron,9);
  }
  const z=roof+.237;
  pipe([[1278.61,-413.87,z],[1279.17,-447.44,z],[1320.638,-446.736,z],
        [1320.01,-418.94,z],[1318.91,-416.39,z],[1318.97,-413.06,z]],.124,jacket);
  pipe([[1277.02,-414.12,z],[1286.27,-422.93,z],[1319.89,-422.343,z]],.067,steel);
  for(const [x,y] of [[1281.79,-414.511],[1319.09,-413.48],[1321.432,-418.073]]){
    B(x-.101,y-1.256,roof,x+.102,y+1.269,roof+.154,ash);
    for(const s of [-1,1])rod(v(x,y+s*1.14,roof+.117),v(x,y,roof+1.688),.044,iron,6);
    rod(v(x,y,roof),v(x,y,roof+2.541),.049,steel,7);
  }
}
export function collegeEast(){
  group('790 Bay / Continental Can Building and glazed parking gallery • 141811–141813');
  apron();
  parkingInterior();
  walk(skirt,carDeck);
  walk(tower,office);
  plate([...tower.slice(0,6),plant[1],plant[0]],roof,gravel);
  plate([tower[5],tower[6],plant[2],plant[1]],roof,gravel);
  plate([...tower.slice(6),plant[3],plant[2]],roof,gravel);
  plate([tower[10],tower[0],plant[0],plant[3]],roof,gravel);
  plate(plant,roof-.24,ash);
  roofEquipment();
}
