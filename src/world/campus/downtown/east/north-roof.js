// Eaton Centre north end. Horizontal plate levels from 2023 single returns,
// outlines from 2026 MP2562, 2025 plan-view tile for curbs and subdivisions.
// Slopes in this file are independent regressions on each glazed surface.
import {
  v,quad,B,M,group,plate,curtain,strip,slab,sides,between,bay,ccw,
  pole,ring,tube,TAU,aluminium,nickel,steel,gasket,white,led,
} from './construction.js';
import {crest,equipment,lamps,lower,membrane} from './north-roof-survey.js';
import {officeGlazing} from './north-front.js';
const roof=new M(0xb5b4ac,.0217),wash=new M(0xb8b6ad,.0214),cove=new M(0x726e6a,.417),
  steelBlue=new M(0x697985,.484),enamel=new M(0xcacaca,.464),
  section=new M(0x89939a,.402),rib=new M(0xabb6bc,.444),liner=new M(0x514b46,.0216),
  foam=new M(0xd6d7cf,.484),light=new M(0x77959c,-6.724),aquamarine=new M(0x586f80,-6.361),
  obsidian=new M(0x2b393e,.496),frit=new M(0x60828a,-6.562),beam=new M(0xa3aca7,.434);
const low=31.453, deck=35.588, mechanical=43.154;
function curb(line,w,base,top){
  strip(line,w,-.037,base,top-.031,steelBlue,section,null,true);
  strip(line,w+.017,-.057,top-.034,top,rib,enamel,null,true);
}
function plates(){
  group('CF north • separately clipped roof membranes and stepped south parapet');
  for(const [poly,...voids]of lower){
    plate(poly,low,roof,false,voids);
    plate(poly,low-.293,cove,true,voids);
  }
  for(const [poly,...voids]of membrane){
    plate(poly,deck,wash,false,voids);
    plate(poly,deck-.323,liner,true,voids);
  }
  sides(crest,(a,b,i)=>{
    const f=bay(a,b),h=i===0||i===1||i===34?4.514:low-.309;
    if(i!==34&&i!==0&&i!==1)curtain(a,b,h,deck,cove);
    if(h>20)for(let j=0,n=Math.ceil(f.n/1.893);j<n;j++){
      const l=j*f.n/n,r=(j+1)*f.n/n;
      f.box(l+.008,-.065,low-.005,r-.009,.012,deck-.034,j%4===1?enamel:wash);
      if(r-l>1.32){
        f.box(l+.012,-.096,low+.157,l+.048,-.058,deck-.351,steelBlue);
        f.box(l,-.082,deck-.534,r,-.063,deck-.463,rib);
      }
    }
  });
  curb(crest,.224,deck-.034,deck+.411);
  strip(crest,.533,.512,deck+.001,deck+.011,section,cove,null,true);
  strip(officeGlazing,.183,-.088,low-.014,low+.692,enamel,rib,null);
  strip(officeGlazing,.203,-.127,low+.691,low+.731,section,enamel,null);
  const south=[[1504.901,-1105.14],[1504.896,-1163.488],[1537.489,-1163.495]];
  strip(south,.417,.158,low-.004,33.174,steelBlue,cove,null);
  strip(south,.437,.122,33.17,33.232,foam,section,null);
  for(let h=0;h<3;h++){
    const l=1467.474+11.063*h,b=-1104.353;
    B(l,b,low,l+8.855,b+5.937,low+.072,steelBlue);
    for(let t=0;t<3;t++){
      B(l+t*2.952+.063,b+.071,low+.059,l+t*2.952+2.873,b+5.867,low+.148,section);
      for(let s=0;s<6;s++)
        B(l+t*2.952+.084,b+.228+.93*s,low+.145,l+t*2.952+2.817,b+.287+.93*s,low+.25,rib);
    }
  }
}
// p,q,r,s run counterclockwise. Each transparent pane has separately
// oriented surfaces. Purlins under the long edges stand out at FPV height.
function lantern(points,height,n,m,depth,top,raised=false,joined=[]){
  const [a,b,c,d]=points,at=(u,t)=>between(between(a,b,u),between(d,c,u),t);
  const vertex=(u,t,h=0)=>{
    const [x,y]=at(u,t);return v(x,y,height(x,y)+h);
  };
  function frame(p,q,w,h,b,paint){
    const za=height(...p),zb=height(...q);
    strip([p,q],w,-w,[za-b,zb-b],[za+h,zb+h],paint,paint,section);
  }
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=i/n,t=j/m,l=(i+1)/n,s=(j+1)/m;
    const a=vertex(u,t),b=vertex(l,t),c=vertex(l,s),d=vertex(u,s);
    quad(a,b,c,d,(3*j+i)%9===0?frit:top);quad(d,c,b,a,light);
  }
  for(let j=1;j<m;j++)frame(at(0,j/m),at(1,j/m),.029,.031,.049,section);
  for(let i=1;i<n;i++){
    frame(at(i/n,0),at(i/n,1),.036,.062,.077,rib);
    if(i%3===0){
      const s=i/n;
      frame(at(s,0),at(s,1),.069,-.143,.397,beam);
      for(let j=0;j<m;j++)tube(vertex(s,j/m,-.079),vertex(s,(j+1)/m,-.365),.027,nickel,6);
    }
  }
  sides(points,(a,b,k)=>{
    if(joined.includes(k))return;
    frame(a,b,.127,.087,.242,enamel);
    if(raised&&k===2)return;
    const za=height(...a),zb=height(...b);
    if(Math.min(za,zb)>depth){
      strip([a,b],.092,-.046,depth,[za-.03,zb-.03],enamel,raised?aquamarine:steelBlue,cove);
      for(let i=1,n=Math.ceil(bay(a,b).n/1.9);i<n;i++){
        const [x,y]=between(a,b,i/n);
        B(x-.043,y-.041,depth,x+.041,y+.042,height(x,y)-.093,aluminium);
      }
    }
  });
}
function lights(){
 group('CF north • offset lanterns. Opposite slopes over two interior openings');
 for(const ring of lamps)curb(ring,.209,deck-.132,deck+.166);
 // West light falls eastward. The east one falls northward.
 const [w,e]=lamps;
 lantern([w[1],w[2],w[3],w[0]],(x,y)=>32.21243-.267124*(x-1540)-.00464*(y+1040),9,7,deck+.094,light);
 lantern(e,(x,y)=>19.71938+.003377*(x-1540)-.267035*(y+1040),10,7,deck+.102,aquamarine);
}
export function northRoof(){
  plates();
  lights();
  fanHouse();
  airSystems();
  warehouse();
  civicLink();
  diagonalCanopies();
}


const tar=new M(0x3e4143,.394),paint=new M(0x9c9892,.0215),
 compressor=new M(0x86939a,.416),fence=new M(0x939998,.474);
const shaft=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
function well(p,z){
  plate(p,z,tar);
  sides(p,(a,b)=>curtain(b,a,z,mechanical+.011,section));
  curb(p,.131,mechanical-.025,mechanical+.244);
}
function exhaust(x,y,k){
  B(x-2.03,y-2.174,38.347,x+2.024,y+2.162,43.806,compressor);
  for(const s of [1,-1]){
    for(let j=0;j<19;j++)B(x+s*2.016-.063,y-2.133,39.476+j*.212,x+s*2.016+.057,y+2.121,39.543+j*.212,rib);
    for(const t of [1,-1])B(x+s*1.969-.064,y+t*2.088-.063,38.002,x+s*1.969+.054,y+t*2.088+.063,44.074,foam);
  }
  pole(x,y,43.782,44.224,1.932,gasket,44);
  pole(x,y,44.215,44.231,1.856,tar,44);
  pole(x,y,44.228,44.514,.243,aluminium,16);
  for(let i=0;i<48;i++){
    const p=(t,r,h)=>v(x+Math.cos(t)*r,y+Math.sin(t)*r,h);
    const t=TAU*i/48,u=t+TAU/48;
    for(const [r,h]of [[1.872,44.614],[1.911,44.713]]){
      tube(p(t,r,h),p(u,r,h),.042,enamel,6);
    }
    quad(p(t,1.912,44.228),p(u,1.912,44.228),p(u,1.912,44.705),p(t,1.912,44.705),section);
    quad(p(u,1.841,44.227),p(t,1.841,44.227),p(t,1.841,44.673),p(u,1.841,44.673),cove);
    if(i%4===0){
      const a=t+k;
      quad(p(a,.202,44.331),p(a+.141,1.724,44.298),p(a+.387,1.727,44.421),p(a+.299,.317,44.454),steelBlue);
      tube(p(t,.059,44.62),p(t,1.884,44.629),.028,rib,6);
    }
  }
}
function fanHouse(){
  group('CF north • recessed cooling plant, four fans, two narrow service wells');
  const main=shaft(1490.13,-1094.668,1506.184,-1081.807),
    pocket=shaft(1481.123,-1072.612,1485.389,-1060.318),
    left=shaft(1481.204,-1086.327,1485.611,-1080.457);
  plate(equipment,mechanical,paint,false,[main,pocket,left]);
  sides(equipment,(a,b)=>curtain(a,b,deck-.003,mechanical,section));
  curb(equipment,.266,mechanical-.037,43.684);
  well(main,35.538);well(pocket,38.869);well(left,38.424);
  for(let i=0;i<35;i++){
    const y=-1096.467+i*1.243,x=1480.508-(y+1053)*.00309;
    B(x-.033,y,36.317,x+.027,y+1.215,42.857,i%4?wash:foam);
    B(x-.078,y+.012,36.225,x-.017,y+.075,42.938,rib);
  }
  for(const y of [-1091.117,-1086.362]){
    B(1494.447,y-.619,35.523,1501.283,y+.649,38.748,steelBlue);
    for(const x of [1496.234,1500.375])exhaust(x,y,x*.121+y);
    for(const j of [-1,1]){
      const t=y+j*.902;
      tube(v(1490.016,t,41.223),v(1503.536,t,41.223),.197,enamel,11);
      for(let k=0;k<4;k++){
        const u=k*Math.PI/8;
        const bend=a=>v(1503.529+.433*Math.sin(a),t,40.79+.433*Math.cos(a));
        tube(bend(u-.064),bend(u+Math.PI/8+.064),.197,enamel,10);
      }
      pole(1503.962,t,35.516,40.844,.197,enamel,11);
      for(const h of [35.61,37.341,40.517])pole(1503.962,t,h-.129,h+.079,.244,steelBlue,10);
      tube(v(1490.721,t,41.223),v(1490.939,t,41.223),.253,rib,10);
    }
  }
  for(const y of [-1093.821,-1083.671]){
    B(1492.311,y-.325,41.508,1502.512,y+.319,42.313,foam);
    for(let n=0;n<9;n++)B(1492.471+n*1.171,y-.328,41.751,1492.537+n*1.171,y+.326,42.416,section);
    tube(v(1494.418,y,43.86),v(1501.812,y,43.86),.055,aluminium);
    for(const x of [1492.875,1495.126,1498.462,1501.83]){
      B(x-.088,y-.168,35.498,x+.083,y+.156,41.556,steelBlue);
      B(x-.202,y-.289,35.518,x+.211,y+.287,35.704,section);
      if(x>1494) pole(x,y,42.242,43.906,.05,aluminium,8);
    }
  }
  B(1481.552,-1069.975,38.866,1483.647,-1067.483,40.131,foam);
  pole(1482.528,-1062.453,38.741,40.292,1.034,rib,24);
  pole(1482.528,-1062.453,40.284,40.369,.755,cove,24);
  pole(1483.821,-1082.216,38.382,42.752,.926,enamel,22);
  B(1492.032,-1064.692,mechanical,1501.835,-1054.946,44.933,wash);
  curb(shaft(1492.082,-1064.634,1501.784,-1054.995),.171,44.911,45.207);
  for(const y of [-1063.331,-1056.234]){
    B(1496.273,y-.871,44.894,1498.169,y+.957,45.031,cove);
    B(1496.172,y-.932,45.023,1498.261,y+1.021,45.793,foam);
  }
  for(const [x,y,t]of [[1489,-1068.446,45.622],[1489.143,-1067.243,44.073],[1488.51,-1073.204,43.962],
     [1493.664,-1067.558,44.182],[1493.864,-1068.523,44.314],[1493.909,-1069.315,43.954],
     [1491.142,-1073.474,43.864],[1492.224,-1075.223,43.636],[1492.11,-1078.928,43.853]]){
    pole(x,y,mechanical-.03,t,.146,aluminium,9);
    pole(x,y,t-.103,t,.198,section,9);
  }
  for(const [x,y]of [[1486.544,-1055.255],[1505.237,-1075.208],[1484.011,-1078.852]]){
    B(x-.614,y-.696,mechanical,x+.552,y+.633,44.126,rib);
    B(x-.713,y-.788,44.113,x+.644,y+.753,44.293,steelBlue);
  }
  B(1487.885,-1077.01,mechanical,1490.24,-1071.934,43.689,cove);
  curb(shaft(1487.885,-1077.01,1490.24,-1071.934),.123,43.676,43.897);
}

function duct(path,w,h,t){
 const z=h-t;
 strip(path,w,-w,z,h,foam,enamel,steelBlue);
 for(let i=1;i<path.length;i++){
   const f=bay(path[i-1],path[i]),n=Math.ceil(f.n/2.029);
   for(let j=0;j<n;j++){
     const c=(j+.513)*f.n/n;
     f.box(c-.041,-w-.037,z-.019,c+.042,w+.042,h+.025,rib);
     if(!(j%2)&&z>deck+.172)for(const sign of [1,-1]){
       const p=w*sign*.76;
       f.box(c-.078,p-.059,deck,c+.094,p+.055,z,section);
       f.box(c-.184,p-.144,deck,c+.169,p+.167,deck+.106,steelBlue);
     }
   }
 }
}
function ahu(x,y,w){
  B(x,y,deck,x+w,y+5.067,35.82,steelBlue);
  B(x+.085,y+.081,35.808,x+w-.108,y+4.965,39.394,enamel);
  B(x-.051,y-.024,39.388,x+w+.029,y+5.108,39.446,foam);
  for(const sign of [1,-1]){
    const u=sign<0?y+.078:y+4.964;
    for(let i=1;i<9;i++){
      const s=x+i*w/9;
      B(s-.033,u-.038,35.974,s+.036,u+.039,39.397,rib);
    }
  }
  for(let i=0;i<13;i++)B(x+.33,y+.316+i*.365,36.222,x+.73,y+.443+i*.365,39.101,section);
}
function airSystems(){
 group('CF north • three air handlers with separate returns and branch ducts');
 ahu(1517.123,-1061.946,11.15);ahu(1536.876,-1091.883,10.967);ahu(1520.618,-1137.033,10.754);
 duct([[1507.184,-1055.656],[1521.635,-1055.656],[1521.635,-1057.303]],.889,38.598,1.682);
 duct([[1508.687,-1068.092],[1508.687,-1063.356],[1514.222,-1063.356],[1516.549,-1061.002],[1517.406,-1061.002]],.944,39.048,1.693);
 duct([[1543.949,-1091.81],[1543.949,-1095.868],[1557.531,-1095.868],[1557.531,-1090.223],[1552.349,-1090.223]],.889,38.709,1.657);
 duct([[1547.648,-1089.561],[1550.331,-1089.561],[1550.331,-1085.783],[1557.113,-1085.783],[1559.423,-1087.612],[1563.068,-1087.612]],.823,38.024,1.399);
 duct([[1547.633,-1090.941],[1553.598,-1090.941]],.952,38.941,1.903);
 duct([[1527.345,-1136.949],[1527.345,-1139.015],[1538.322,-1139.015],[1538.322,-1135.856]],.86,38.347,1.653);
 duct([[1531.153,-1131.823],[1533.923,-1130.927],[1538.318,-1130.927],[1538.318,-1137.223]],.924,39.248,1.708);
 duct([[1534.499,-1131.33],[1534.499,-1127.283]],.883,39.085,1.698);
}

function civicLink(){
  // TRCA h ≈10.60 m on the shoulder, 29.9 m in the triangular bay
  // and 31.43 m on the recessed shelf beside 19 Trinity Square.
  group('1 Dundas • loading head, wedge roof and west-facing bays');
  const apron=[[1471.994,-1052.816],[1524.279,-1052.658],[1524.202,-1042.909],
    [1481.714,-1043.036]],cut=[[1520.289,-1052.658],[1533.981,-1052.629],
    [1524.202,-1042.909],[1520.289,-1042.936]];
  slab(apron,10.387,10.594,wash,steelBlue,section);
  curtain(apron[3],apron[0],4.381,10.552,wash);
  curtain([1491.87,-1043.01],apron[2],10.427,10.644,section);
  curb(apron,.141,10.558,10.898);
  slab(cut,10.556,29.907,wash,rib,section);
  curb(cut,.241,29.863,30.441);
  strip(cut.slice(1,3),.148,-.072,29.992,31.835,rib,section,wash);
  const cantilever=[[1462.851,-1052.843],[1471.994,-1052.816],[1474.843,-1049.945],[1462.838,-1049.981]];
  slab(cantilever,10.352,10.573,section,enamel,rib);
  curb(cantilever,.097,10.526,10.81);
  for(let j=0;j<4;j++){
    const x=1464.791+j*2.295;
    tube(v(x,-1052.859,7.43),v(x,-1050.173,10.364),.098,steel,7);
    B(x-.061,-1052.817,10.205,x+.066,-1050.062,10.373,section);
  }
  B(1489.783,-1046.337,10.583,1498.31,-1043.601,11.882,rib);
  for(let j=0;j<13;j++)B(1489.877+j*.624,-1046.429,10.751,1490.226+j*.624,-1043.514,11.989,aluminium);
  for(const y of [-1048.83,-1049.255,-1049.779])tube(v(1484.381,y,10.774),v(1518.149,y,10.774),.068,rib,8);
  for(let i=0;i<12;i++)B(1484.362+i*2.984,-1049.919,10.584,1484.494+i*2.984,-1048.622,10.778,section);
  const south=[1464.251,-1105.151],rise=[1464.277,-1096.733];
  const perimeter=[rise,south,[1504.889,-1105.09]];
  for(let i=1;i<perimeter.length;i++){
    const a=perimeter[i-1],b=perimeter[i],f=bay(a,b),s=i===1?4.412:.211;
    f.box(0,.059,s,f.n,.268,low,wash);
    for(let j=0,n=Math.ceil(f.n/3.652);j<n;j++){
      const l=j*f.n/n,r=(j+1)*f.n/n;
      for(let k=0,count=i===1?9:10;k<count;k++){
        const z=s+k*(low-s)/count,t=s+(k+1)*(low-s)/count;
        f.box(l+.018,-.003,z+.015,r-.018,.079,t-.018,k%4===2?wash:paint);
        f.box(l+.009,-.054,z+.011,l+.046,.034,t-.016,rib);
      }
    }
  }
  strip(perimeter,.223,-.049,low-.017,low+.317,rib,enamel);
}
function warehouse(){
 group('CF north • recessed west dock, corrugated returns and service bay');
 const edge=[crest[0],crest[1]],shelf=[[1464.919,-1083.731],[1464.919,-1071.328],
   [1465.376,-1060.971],[1465.214,-1052.824],crest[0],crest[1],
   [1464.272,-1096.729],[1464.262,-1084.105]];
 slab(shelf,4.392,4.543,section,steelBlue,cove);
 const face=(a,b,z,top,columns,levels)=>{
   const f=bay(a,b);
   f.box(0,.066,z,f.n,.244,top+.015,cove);
   for(let k=0;k<columns;k++){
     const l=k*f.n/columns,r=(k+1)*f.n/columns;
     for(let j=0;j<levels;j++){
       const s=z+j*(top-z)/levels,h=z+(j+1)*(top-z)/levels;
       f.box(l+.014,-.019,s+.011,r-.013,.081,h-.022,(j+2*k)%7===4?wash:paint);
       if(!j)f.box(l,-.089,s+.007,r,.081,s+.329,steelBlue);
       if(j%3===0)f.box(l+.034,-.048,s+.11,l+.079,.005,h-.11,section);
     }
   }
   f.box(.001,-.041,top-.412,f.n,.083,top-.091,enamel);
 };
 face(edge[0],edge[1],4.478,deck,12,10);
 face(crest[1],crest[2],low-.13,deck,12,2);
 face(crest.at(-1),edge[0],10.493,deck,19,8);
 const over=bay([1471.994,-1052.816],edge[0]);
 over.box(.034,.123,4.361,over.n,.317,10.528,paint);
 for(let j=0;j<5;j++){
   const x=j*over.n/5;
   over.box(x+.07,-.022,4.499,x+over.n/5-.056,.217,10.339,wash);
 }
 // Door recesses stop before the edge used by the surface lane.
 const portals=[
  [[1471.994,-1052.816],[1465.214,-1052.824],.734,6.109,.203],
  [[1465.214,-1052.824],[1465.376,-1060.971],1.628,6.531,.217],
  [[1465.376,-1060.971],[1464.919,-1071.328],2.38,8.723,.204],
  [[1464.919,-1071.328],[1464.919,-1083.731],5.424,9.084,.198],
  [[1464.262,-1084.105],[1464.262,-1096.728],1.504,3.741,.218],
 ];
 portals.forEach(([a,b,l,r,z],i)=>{
   const f=bay(a,b),h=i?i===4?2.731:3.782:4.099;
   f.box(.009,-.028,z-.01,f.n,.178,4.483,i%2?paint:wash);
   f.box(l-.106,-.086,z,r+.099,-.013,h+.139,steelBlue);
   const n=i===4?2:Math.ceil((h-z)/.154);
   for(let j=0;j<n;j++){
     const u=z+j*(h-z)/n;
     f.box(l,-.113,u+.009,r,-.069,u+(h-z)/n-.009,i===4?cove:section);
   }
   for(const x of [l-.049,r+.05])f.box(x-.067,-.157,z-.037,x+.067,.004,h+.136,steel);
   f.box(l-.166,-.169,h+.067,r+.123,.026,h+.216,steelBlue);
   for(const x of [l+.228,r-.231]){
     f.box(x-.13,-.183,h-.086,x+.131,-.072,h+.023,rib);
     f.box(x-.104,-.19,h-.064,x+.121,-.181,h-.023,led);
   }
   if(i===4){
     f.box((l+r)*.5-.024,-.127,z,(l+r)*.5+.024,-.104,h,aluminium);
     for(const s of [-1,1]){
       const x=(l+r)*.5+s*.164;
       tube(f.p(x,-.166,1.111),f.p(x,-.166,1.574),.029,nickel,6);
     }
   }
 });
}

function diagonalCanopies(){
  group('CF north • twin offset raking roofs against 1 Dundas');
  // s is measured across the roof, d is parallel to its long ribs.
  // The break at s=501.5m drops by 2.25m and has a glazed clerestory.
  const xy=(s,d)=>[(d+s)*.5,(s-d)*.5],
    high=(x,y)=>18.845128-.198373*(x-1540)-.20253*(y+1040),
    low=(x,y)=>16.598976-.185052*(x-1540)-.185591*(y+1040);
  const h=[xy(481.287,2567.074),xy(481.287,2602.47),xy(501.552,2602.47),xy(501.552,2567.074)];
  const l=[xy(501.552,2567.074),xy(501.552,2602.47),xy(520.533,2602.47),xy(520.533,2567.074)];
  lantern(h,high,14,9,10.448,aquamarine,true);
  lantern(l,low,14,9,10.433,light,true);
  const to=[h[3],h[2]],hL=to.map(p=>low(...p)),hU=to.map(p=>high(...p));
  strip(to,.069,-.051,hL,hU,foam,frit,steelBlue);
  strip(to,.201,-.168,hU.map(z=>z-.035),hU.map(z=>z+.11),foam,section,rib);
  for(let i=1;i<14;i++){
    const p=between(...to,i/14);
    pole(...p,low(...p),high(...p),.048,aluminium,6);
  }
  // The stair corner clips the southeast end at an angle. Project the
  // two end panes into the notch rather than extending the whole roof.
  const end=[h[1],xy(490.099,2610.439),xy(501.552,2608.517),h[2]];
  lantern(end,high,3,8,10.441,frit,true,[3]);
  // Fill the lower ceiling only at the east return, not below the glass.
  const ear=[[1557.217,-1051.697],[1558.955,-1051.731],[1560.612,-1050.033],
    [1560.616,-1040.601],[1555.739,-1040.605],[1554.771,-1042.441],[1550.822,-1048.816],
    [1551.798,-1054.222],[1554.035,-1056.374]];
  slab(ear,10.349,10.732,wash,enamel,foam);
  curb(ear,.129,10.709,10.911);
  const towerSlot=[xy(508.102,2537.558),xy(508.102,2560.246),xy(520.533,2560.246),xy(520.533,2537.558)];
  // The uninterrupted north glass wing runs further than the visible part
  // beside the 1 Dundas tower. Its fully concealed end stops at the riser.
  lantern(towerSlot,low,8,6,7.396,light,true);
  strip(towerSlot.slice(2),.084,-.097,7.262,towerSlot.slice(2).map(p=>low(...p)),foam,rib,section);
  slab([[1546.409,-1027.994],[1555.993,-1037.17],[1556.188,-1028.042]],7.186,7.364,rib,section,enamel);
  slab([[1518.231,-1007.886],[1536.286,-1025.968],[1535.272,-1027.805],[1517.967,-1009.468]],7.154,7.391,rib,section,enamel);
  const neck=[xy(501.552,2560.246),xy(501.552,2567.074),xy(520.533,2567.074),xy(520.533,2560.246)];
  lantern(neck,low,3,9,10.418,aquamarine,true,[1,3]);
  // Narrow lower plate joining the H&M roof to the Rotunda. The
  // clerestory is visible in the wedge between two independent slabs.
  const upstand=[xy(520.533,2560.062),xy(520.533,2602.47)];
  strip(upstand,.112,-.146,7.396,upstand.map(p=>low(...p)),section,rib,foam);
  for(let i=0;i<19;i++){
    const p=between(...upstand,(i+.344)/19);pole(...p,7.317,low(...p),.087,rib,7);
  }
}
