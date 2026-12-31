// Rooftop machinery behind the CF west terrace. The 2025 orthophoto
// resolves four different fans, with a lower base datum inside the well.
// Their internal impeller profiles are estimates, not a manufacturer spec.
import {
 v,B,M,group,quad,tri,bay,pole,rod,tube,ring,strip,slab,plate,span,sides,
 steel,aluminium,concrete,grout,nickel,gasket,bronze,white,TAU,X,Y,Z,between,
} from './construction.js';
import {panel,shadow,graphite,edge,rail,smoke,epdm,cement,salt,ice} from './eaton-west.js';
const roof=21.867,upstand=25.918;
const shell=[[1482.739,-1249.131],[1482.971,-1261.977],[1504.075,-1261.567],
  [1506.269,-1259.839],[1506.124,-1248.989]];
const rise=[[1504.217,-1261.602],[1506.184,-1259.898],[1508.462,-1262.303],
  [1511.253,-1262.29],[1511.043,-1248.621],[1504.078,-1248.777]];
const casing=new M(0x808183,.436),brushed=new M(0x939390,.49),
  shaft=new M(0x4d504e,.436),flake=new M(0xd2d2ce,.45),slate=new M(0x393a3c,.42),
  sepia=new M(0x635c54,.42),tan=new M(0x9d958b,.0213);
function vent(x,y,z,r,t){
  pole(x,y,z,z+t,r,aluminium,10);
  pole(x,y,z+t-.139,z+t+.151,r+.064,brushed,10);
  pole(x,y,z+t+.15,z+t+.167,r*.853,shaft,10);
  pole(x,y,z+.131,z+.154,r+.046,nickel,10);
}
function roofBox(x,y,z,l,d,h,m) {
  B(x,y,z,x+l,y+d,h,m);
  B(x-.041,y-.057,h-.133,x+l+.043,y+d+.06,h,brushed);
  B(x+.033,y+.041,h-.024,x+l-.049,y+d-.037,h+.013,panel);
  for(const [a,b] of [[[x,y],[x+l,y]],[[x+l,y+d],[x,y+d]]]){
    const f=bay(a,b);
    const n=Math.floor((l-.147)/1.15)+1;
    const L=(l-.147)/n;
    for(let j=0;j<n;j++) {
      const r=.074+j*L;
      f.front(r+.026,r+L-.036,-.009,z+.094,h-.231,steel);
      for(let i=0;i<Math.min(23,Math.floor((h-z-.374)/.102));i++)
        f.box(r+.033,-.079,h-.303-i*.102,r+L-.043,.068,h-.267-i*.102,rail);
      f.box(r-.021,-.039,z+.103,r+.024,.026,h-.172,nickel);
    }
  }
}
function cooler(x,y,k) {
  const w=4.249,Z=31.191,H=[31.708,31.81,31.778,31.728][k];
  for(const s of [-1,1]){
    B(x-2.144,y+1.831*s-.12,upstand-.061,x+2.111,y+1.831*s+.119,upstand+.638,steel);
    B(x-2.201,y+1.831*s-.19,upstand+.583,x+2.21,y+1.831*s+.191,upstand+.679,rail);
  }
  roofBox(x-w*.5,y-2.339,upstand+.639,w,4.648,Z,edge);
  for(let j=0;j<7;j++)B(x-2.081+j*.662,y-2.41,Z-4.324,x-2.007+j*.662,y-2.348,Z-.083,aluminium);
  pole(x,y,Z-.029,H,1.987,rail,28);
  pole(x,y,H,H+.047,1.814,shaft,28);
  ring(v(x,y,H+.027),X,Y,1.898,.097,flake,32);
  for(let j=0;j<8;j++) {
    const a=j*TAU/8+.315*k,s=j===0||k===0?casing:flake;
    const p=(r,d,z)=>v(x+Math.cos(a+d)*r,y+Math.sin(a+d)*r,H+z);
    quad(p(.264,-.261,.109),p(1.757,-.172,.077),p(1.702,.217,.153),p(.284,.307,.179),s);
    tri(p(.262,.306,.179),p(1.697,.229,.152),p(.082,.596,.113),panel);
    tube(p(.203,.692,.192),p(1.808,.734,.183),.02,steel,5);
  }
  for(let j=1;j<5;j++)ring(v(x,y,H+.21),X,Y,1.807*j/5,.013,brushed,28);
  pole(x,y,H+.047,H+.338,.349,brushed,16);
  pole(x,y,H+.337,H+.391,.291,aluminium,14);
  B(x-.139,y+2.369,27.201,x+.143,y+3.113,29.008,nickel);
  tube(v(x,y+2.067,27.427),v(x,y+4.016,27.427),.167,brushed,10);
}
function yard(){
  group('CF Toronto Eaton Centre • service enclosure, four fans and wind baffles');
  slab(shell,roof-.081,upstand,tan,cement,concrete);
  slab(rise,roof-.014,27.136,tan,panel,concrete);
  strip(rise,.169,-.018,27.108,27.369,brushed,smoke,rail,true);
  for(const [k,[x,y]]of [[1486.861,-1256.309],[1491.813,-1256.217],[1496.783,-1256.118],[1501.768,-1256.063]].entries())cooler(x,y,k);
  const barrier=(a,b,z)=>{
    const f=bay(a,b),n=Math.ceil(f.n/1.314);
    for(let i=0;i<n;i++){
      const x=i*f.n/n,r=(i+1)*f.n/n;
      f.box(x+.005,-.124,upstand-.085,r-.006,.117,z-.076,smoke);
      f.box(x-.057,-.171,upstand-.164,x+.054,.156,z,aluminium);
      for(let j=0;j<16;j++)f.box(x+.046,-.184,z-.289-j*.301,r-.031,-.099,z-.226-j*.301,casing);
    }
    f.box(0,-.186,z-.113,f.n,.159,z+.009,brushed);
    f.box(0,.116,upstand+.018,f.n,.246,upstand+.254,edge);
  };
  barrier(shell[0],shell[1],31.342);
  barrier(shell[1],shell[2],31.296);
  barrier(shell[2],shell[3],31.278);
  barrier([1494.85,-1248.988],shell[0],31.304);
  // Service walkway and low steel protection in the north half.
  const a=[1484.137,-1250.413],b=[1503.671,-1250.119];
  for(let j=0;j<3;j++) {
    const d=j*.351;
    tube(v(a[0],a[1]-d,26.511),v(b[0],b[1]-d,26.511),.109,brushed,8);
  }
  for(let i=0;i<10;i++){
    const p=between(a,b,i/9);
    B(p[0]-.051,p[1]-.875,upstand,p[0]+.052,p[1]+.196,26.435,steel);
  }
  for(const [l,u]of [[[1494.888,-1248.899],[1504.204,-1248.765]],[[1504.117,-1248.828],[1504.218,-1258.961]]]){
    const z=upstand+1.13;
    for(const t of [z-.502,z])tube(v(...l,t),v(...u,t),.028,rail,7);
    for(let j=0;j<6;j++)pole(...between(l,u,j/5),upstand,z,.026,nickel,7);
  }
  for(let j=0;j<5;j++)B(1504.552+j*1.163,-1259.079,27.132,1504.584+j*1.163,-1249.043,27.172,cloud);
  for(const [x,y]of [[1508.336,-1260.191],[1510.091,-1256.426],[1510.127,-1255.165],[1510.141,-1249.357]])vent(x,y,27.133,.225,1.272);
  B(1504.37,-1254.719,27.143,1511.647,-1254.119,27.651,aluminium);
  B(1505.082,-1256.203,27.161,1511.743,-1255.666,27.684,flake);
}
const cloud=new M(0xb4b9b6,.432);
function airHandlers(){
  group('CF Toronto Eaton Centre • west membrane, intake stair and ducts');
  // 2025 aerial paired with the flat high-return areas. A tall extension
  // at x1510 in the older scan is absent on the latest image, so flag it.
  for(let j=0;j<12;j++){
    const x=1481.694+j*2.422;
    const l=x<1483.591?-1239.592:-1248.818;
    B(x,l,roof-.007,x+.021,-1186.801,roof+.016,edge);
  }
  for(let j=0;j<23;j++){
    const y=-1248.32+j*2.633;
    B(1481.106,y,roof,1510.827,y+.021,roof+.013,smoke);
  }
  for(let j=0;j<7;j++)B(1494.861+j*2.48,-1186.893,roof-.004,1494.891+j*2.48,-1177.276,roof+.021,edge);
  for(const [x,y,r,h]of [
    [1482.76,-1192.716,.167,.318],[1506.59,-1184.518,.191,.463],[1494.242,-1199.991,.248,.538],
    [1493.717,-1203.072,.196,.41],[1501.847,-1203.254,.234,.57],
    [1499.829,-1218.312,.139,.51],[1504.18,-1224.218,.224,.642],[1501.738,-1228.186,.12,.267],
    [1483.119,-1234.729,.163,.311],[1509.813,-1239.211,.224,.528],[1499.567,-1243.328,.29,.564],
  ])vent(x,y,roof,r,h);
  const annex=[[1497.268,-1199.961],[1510.607,-1199.814],[1510.599,-1186.821],
    [1504.761,-1186.884],[1504.819,-1190.176],[1497.123,-1190.265]];
  slab(annex,roof-.041,27.117,epdm,cement,concrete);
  strip(annex,.127,-.023,27.084,27.333,aluminium,edge,nickel,true);
  for(let i=0;i<6;i++){
    const x=1497.681+i*2.147;
    B(x,-1199.626,27.109,x+.023,x>1505?-1187.172:-1190.497,27.141,edge);
  }
  roofBox(1481.041,-1201.619,roof,3.236,4.553,28.647,panel);
  roofBox(1505.529,-1201.431,roof,2.528,2.008,27.438,smoke);
  for(const [l,r,z,k]of [
    [[1485.13,-1200.212],[1490.261,-1200.113],23.233,.691],
    [[1490.239,-1200.136],[1490.313,-1196.331],23.244,.694],
    [[1490.134,-1196.518],[1491.316,-1196.481],23.253,.731],
    [[1486.06,-1200.351],[1486.343,-1214.042],23.261,.632],
    [[1486.26,-1213.966],[1509.642,-1213.612],23.245,.679],
    [[1498.869,-1213.728],[1499.231,-1248.876],23.295,.625],
    [[1498.596,-1246.439],[1494.666,-1246.439],23.301,.63],
  ]){
    const f=bay(l,r);
    f.box(0,-k,roof+.454,f.n,k,z,aluminium);
    for(let j=0;j<f.n;j+=1.687)f.box(j,-k-.04,roof+.382,j+.081,k+.034,z+.043,panel);
    for(let j=.069;j<f.n;j+=3.174)f.box(j,-k-.077,roof,j+.119,k+.069,roof+.526,steel);
  }
  // South of the cross duct, the 2025 image shows a pale-edged
  // rectangular curb and two bright longitudinal bars. The highest
  // single returns between them are 23.27…23.34, not roof datum.
  const f=bay([1490.619,-1226.734],[1490.514,-1223.165]);
  f.box(.18,-.723,roof,.294,.724,23.137,steel);
  f.box(3.19,-.716,roof,3.311,.727,23.134,steel);
  f.box(.021,-.817,22.341,f.n-.028,.816,23.268,brushed);
  for(const t of [-.835,.811]){
    f.box(-.054,t-.089,22.87,f.n+.056,t+.084,23.316,aluminium);
    f.box(-.058,t-.081,23.311,f.n+.069,t+.072,23.34,flake);
    for(let j=0;j<6;j++)f.box(j*.647,t-.09,23.329,j*.647+.043,t+.094,23.354,nickel);
  }
  // Five small bright surrounds over flush dark centres, not full
  // air-conditioning boxes. Survey p90 ranges 21.96 to 22.03 m.
  for(const [x,y,h,r]of [[1496.508,-1220.648,22.028,.172],[1496.65,-1222.212,21.996,.159],
    [1495.063,-1222.197,22.006,.166],[1498.186,-1222.248,22.019,.139],[1496.704,-1223.729,21.96,.155]]){
    B(x-.409,y-.421,roof-.013,x+.413,y+.418,h-.028,nickel);
    B(x-.388,y-.388,h-.035,x+.392,y+.384,h,flake);
    pole(x,y,h-.021,h+.016,r+.044,brushed,10);
    pole(x,y,h+.014,h+.031,r,shaft,10);
    for(let j=-2;j<=2;j++){
      const w=Math.sqrt(r*r-.046*.046*j*j);
      B(x-.007+j*.046,y-w,h+.03,x+.008+j*.046,y+w,h+.045,rail);
    }
  }
  for(const [x,y]of [[1494.413,-1244.573],[1494.494,-1246.463],[1494.497,-1248.266],
    [1498.06,-1245.738],[1498.049,-1247.327]])roofBox(x,y,roof,1.302,.947,23.311,casing);
}
export function plant(){yard();airHandlers()}

