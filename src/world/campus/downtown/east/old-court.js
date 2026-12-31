import {
  M,v,B,quad,tri,span,group,sides,slab,plate,strip,curtain,pole,tube,TAU,
  warm,aluminium,concrete,nickel,bronze,steel,grout,bitumen,sand,white,guard,
} from './construction.js';
import { ashlar,line,registerRow,molded,corbels,lip,bed,front,archivolt,order,pale,lead,coal,ash,tawny,pink,brown,sash,edge } from './old-stone.js';
import { ring } from './navigation.js';
import { level,northCourt,openings } from './old-plan.js';
import { footprints } from './plans-2025.js';
const buff=new M(0xb5a484,.0216),red=new M(0x935944,.0215),slate=new M(0x58524b,.0212),
  brick=new M(0xa39778,.0215),interior=new M(0x655643,.0218),wall=new M(0x877862,.0215),
  glass=new M(0x788f9a,-7.47),leadBack=new M(0x5a574c,.389),tow=new M(0x565558,.4);
function envelope(){
  // This inward offset is a shadow wall behind the reveals. The central
  // court is open all the way from the paving to the eaves.
  const core=ring([1360.584,-1400.845,1437.203,-1325.412]),court=ring([1380.281,-1380.942,1417.259,-1337.25]);
  slab(core,level-.098,21.015,lead,interior,interior,[court]);
  const p=footprints[141973];
  plate(p,.174,slate,false,[northCourt]);
  plate(p,20.771,edge,false,[northCourt]);
  for(const z of [10.21,15.692])plate(p,z,brown,false,[northCourt]);
  // Low projecting terraces and dormers have individual roof heights.
  for(const [l,b,r,t,z] of [
    [1355.62,-1406.29,1371.47,-1387.443,27.074],
    [1427.79,-1405.221,1442.626,-1386.884,27.074],
    [1355.306,-1339.047,1370.689,-1321.206,27.077],
    [1426.838,-1338.359,1441.818,-1320.529,27.079],
    [1356.512,-1374.959,1359.465,-1369.693,31.954],
    [1356.437,-1357.249,1359.412,-1352.341,31.954],
    [1438.706,-1374.436,1442.078,-1369.582,31.954],
    [1438.719,-1355.51,1442.118,-1350.984,31.954],
  ]){
    const p=ring([l,b,r,t]);
    slab(p,20.791,z,buff,brick,lead);
  }
  for(const [x,y,r] of [[1358.51,-1375.214,1],[1358.17,-1351.81,-1],[1439.08,-1374.212,1],[1439.079,-1350.935,-1]]) {
    B(x-.384,y-1.174,21.132,x+.382,y+1.171,30.88,buff);
  }
  // Inner beam at the entry mezzanine is kept clear of the barrel
  // vaults. Queen's south steps must not encounter a hidden cross wall.
  B(1393.763,-1407.842,9.745,1409.683,-1400.733,24.832,brown);
}
function centralWindow(n) {
  const x=n/2,d=.157;
  const w=7.028,z=11.441,h=z+4.877;
  B(x-w*.5-.29,d+.311,z-.22,x+w*.5+.29,d+.681,h+.268,interior);
  front(x-w*.5,x+w*.5,d,z,h,glass);
  for(const i of [-1,1])order(x+i*(w*.5+.142),-.044,z-.135,h+.126,.173,1,tawny);
  for(let i=0;i<=12;i++){
    const q=x-w*.5+i*w/12;
    B(q-.029,d-.093,z,q+.033,d+.021,h,sash);
    if(i%3===0)lip(q-.041,q+.041,z,h,.127,lead,d);
  }
  for(let i=0;i<9;i++){
    const t=z+i*(h-z)/8;
    B(x-w*.5,d-.131,t-.026,x+w*.5,d+.019,t+.027,edge);
  }
  bed(x-w*.5,x+w*.5,-.187,d+.117,z,ash);
}
function facade(n,side) {
  const south=side===2,west=side===3;
  const centre=n*.5;
  const bay=south?9:west?11:side===0?9:10;
  ashlar(0,n,level-.154,.714,0,'court');
  registerRow(0,n,.647,3.94,line(.314,n-.29,bay,1.328,1.217,3.198,{trim:false,grille:5}),{tone:'court',seed:217+side});
  registerRow(0,n,3.953,10.144,line(.314,n-.29,bay,1.483,5.361,9.143,{trim:false,lights:2,sill:ash,rail:.672}),{tone:'court',seed:271+side});
  if(!south) {
    registerRow(0,n,10.16,15.644,line(.301,n-.293,bay,1.379,11.176,14.826,{trim:false,lights:2,rail:.571}),{tone:'court',seed:297+side});
    registerRow(0,n,15.675,20.416,line(.312,n-.291,bay,1.296,16.538,19.498,
      {bow:.648,arch:tawny,arc:.15,trim:false,lights:1,rail:.524,count:9}),{tone:'court',seed:312+side});
  }else{
    centralWindow(n);
    const l=centre-4.123,r=centre+4.123;
    ashlar(l,r,10.119,11.403,0,'court');
    ashlar(l,r,16.31,20.44,0,'court');
    for(const [a,b] of [[0,l],[r,n]]){
      registerRow(a,b,10.164,15.682,line(a+.154,b-.128,3,1.427,11.138,14.877,{lights:2,trim:false}),{tone:'court',seed:266});
      registerRow(a,b,15.666,20.482,line(a+.174,b-.177,3,1.419,16.372,19.594,{bow:.7095,trim:false,arc:.148,lights:2,arch:tawny}),{tone:'court',seed:357});
      molded(a,b,15.534,.831);
    }
  }
  for(const h of [3.977,10.115,20.262])molded(0,n,h,.913);
  if(!south)molded(0,n,15.61,.891);
  lip(0,n,20.41,21.368,.074,brown);
  corbels(0,n,20.93,Math.ceil(n/.789),-.054,.213,tawny);
  lip(-.018,n+.025,21.132,21.367,.266,lead);
  for(const l of [.293,n-.257]){
    pole(l,-.147,level,21.216,.081,lead,8);
    for(let j=1;j<=7;j++)pole(l,-.146,j*2.774,j*2.774+.071,.093,nickel,8);
  }
}
function annex(oid,z){
  const p=footprints[oid];
  slab(p,level-.132,z,bitumen,buff,slate);
  strip(p,.106,-.079,z-.13,z+.156,lead,edge,steel,true);
  strip(p,.124,-.096,z+.162,z+.209,aluminium,nickel,lead,true);
  if(oid===141974){
    // 2025: single, short, green metallic casing along the north wall.
    // The branch duct turns toward the outer wall. The southwest area
    // of the roof remains clear apart from the narrow raised light.
    const galvanized=new M(0x719b96,.386);
    B(1384.081,-1345.419,z,1389.815,-1343.381,z+.197,concrete);
    B(1385.29,-1345.292,z+.186,1389.736,-1344.056,z+.926,galvanized);
    B(1385.225,-1345.323,z+.897,1389.816,-1344.015,z+.989,galvanized);
    for(let j=0;j<4;j++){
      const x=1385.314+j*1.441;
      B(x,-1345.34,z+.213,x+.051,-1344.048,z+1.022,aluminium);
      B(x+.229,-1345.36,z+.298,x+.368,-1345.287,z+.376,steel);
    }
    B(1384.073,-1344.867,z+.424,1385.329,-1344.072,z+.954,steel);
    B(1384.093,-1344.11,z+.42,1384.837,-1341.011,z+.947,steel);
    for(let i=0;i<6;i++){
      const t=-1344.731+i*.709;
      B(1384.072,t,z+.397,1384.873,t+.041,z+.976,nickel);
    }
    B(1385.336,-1349.66,z,1386.081,-1345.557,z+.107,lead);
    for(let j=0;j<6;j++)B(1385.428,-1349.611+j*.654,z+.107,1385.986,-1349.123+j*.654,z+.173,aluminium);
    B(1387.743,-1348.677,z,1388.449,-1347.915,z+.147,aluminium);
    B(1387.861,-1348.573,z+.146,1388.373,-1348.052,z+.182,pale);
  }else{
    // Eastern plate sits mainly in shade. Two parallel short raised
    // ducts and one small gridded cover are readable on the ortho.
    for(const y of [-1342.383,-1344.633]){
      B(1403.352,y-.41,z,1405.653,y+.391,z+.361,lead);
      B(1403.355,y-.352,z+.333,1405.587,y+.367,z+.463,nickel);
      for(let i=0;i<5;i++)B(1403.385+.486*i,y-.429,z+.226,1403.43+.486*i,y+.424,z+.506,steel);
    }
    B(1411.32,-1345.041,z,1413.681,-1342.876,z+.273,leadBack);
    B(1411.428,-1344.915,z+.271,1413.561,-1343.025,z+.298,coal);
    for(let j=0;j<3;j++){
      const x=1411.403+1.075*j;
      B(x,-1344.923,z+.291,x+.056,-1343.01,z+.346,edge);
    }
    for(let j=0;j<14;j++)B(1411.409,-1344.899+j*.141,z+.291,1413.581,-1344.861+j*.141,z+.327,leadBack);
    B(1403.292,-1350.991,z,1404.247,-1349.231,z+.399,concrete);
    B(1403.232,-1351.069,z+.392,1404.305,-1349.134,z+.471,nickel);
  }
}
export function oldCourt(){
  group('Old City Hall • four inward elevations and court window');
  envelope();
  sides(northCourt,facadeEdge);
  group('Old City Hall • west plant annex 141974 and east roof 141975');
  annex(141974,4.519);
  annex(141975,4.53);
  slab(northCourt,level-.029,level+.079,concrete,slate,null);
  for(let i=0;i<17;i++){
    const y=-1376.842+i*2.108;
    B(1383.556,y,level+.079,1414.239,y+.024,level+.086,slate);
  }
  for(let i=0;i<12;i++){
    const x=1383.64+i*2.678;
    B(x,-1377.446,level+.079,x+.014,-1339.853,level+.086,slate);
  }
}
function facadeEdge(a,b,i){span(a,b,n=>facade(n,i))}
