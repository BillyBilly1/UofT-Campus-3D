// East side of the vault. The apparent circle at 250 Yonge is the
// vehicle ramp. Two traversable-looking plates must not fill its well.
// The dip and two approach slopes use 2023 building-class returns.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {survey} from './south-survey.js';
import {clip,shapePlate} from './south-decks.js';
import {ring} from './navigation.js';
const tar=new M(0x68655e,.0214),grey=new M(0x969087,.0214),sand=new M(0xb0aaa1,.0214),
  beige=new M(0xb6ac9b,.0217),whiteWash=new M(0xe7e2d4,.399),ochre=new M(0xd1ac5f,.397), 
  flat=new M(0xa79b88,.0214),pewter=new M(0x808481,.481),trim=new M(0x5d6161,.467),
  zinc=new M(0xb5b5ae,.453),ash=new M(0xdad6c9,.419),timber=new M(0xa17952,.0218),
  black=new M(0x282c2e,.375),pit=new M(0x505454,.415),
  glass=new M(0x78919b,-7.34),bronzeGlass=new M(0x676b79,-7.556),
  brick=new M(0x815544,.0216),darkBrick=new M(0x6f4d42,.0217),
  tint=new M(0x996754,.0216),dull=new M(0x867f71,.0217),rust=new M(0x826755,.437),
  tree=new M(0x607350,.353),sky=new M(0xb8beb9,.451),char=new M(0x393f43,.451);
const east=22.628,west=23.261;
function edge(shape,z,h,paint=concrete,coping=zinc){
  strip(shape,.146,-.014,z-.091,z+h,paint,paint,paint,true);
  strip(shape,.193,-.061,z+h-.023,z+h+.073,coping,coping,paint,true);
}
function unit(p,z,h){
  const ring=ccw(p);
  slab(ring,z,h,zinc,sand,null);
  if(h-z<.73)return;
  sides(ring,(a,b)=>{
    const f=bay(a,b);
    if(f.n<.76)return;
    const height=Math.min(1.413,h-z-.414);
    for(let i=0;i<height/.118;i++)f.box(.067,-.053,h-.166-.114*i,f.n-.067,.089,h-.098-.114*i,trim);
    for(let j=.676;j<f.n-.112;j+=.977)f.box(j,-.101,z+.029,j+.052,.072,h-.021,zinc);
  });
  edge(ring,h,.074,zinc,trim);
}
function fan(x,y,z,r,n){
  const w=r*1.198;
  B(x-w,y-w,z,x+w,y+w,z+.464,grey);
  B(x-w-.033,y-w-.031,z+.395,x+w+.029,y+w+.032,z+.491,zinc);
  pole(x,y,z+.486,z+.532,r+.027,pit,18);
  pole(x,y,z+.523,z+.641,r*.22,pewter,9);
  strip(disk(x,y,r,21),.057,-.047,z+.517,z+.682,trim,zinc,trim,true);
  for(let j=0;j<n;j++){
    const a=TAU*j/n+x*.219;
    strip([[x+Math.cos(a)*r*.127,y+Math.sin(a)*r*.127],
      [x+Math.cos(a+.381)*r*.89,y+Math.sin(a+.381)*r*.89]],.14*r,-.085*r,z+.552,z+.613,zinc,pewter,pewter);
  }
  for(let j=-4;j<=4;j++){
    const l=j*.178*r,d=Math.sqrt(r*r-l*l);
    tube(v(x+l,y-d,z+.665),v(x+l,y+d,z+.665),.008,steel,5);
  }
}
function duct(line,w,z,h){
  strip(line,w,-w,z,z+h,zinc,sky,pewter);
  for(let k=0;k<line.length-1;k++){
    const a=line[k],b=line[k+1],f=bay(a,b);
    const n=Math.max(1,Math.round(f.n/1.262));
    for(let j=0;j<n;j++) {
      const x=f.n*(j+.5)/n;
      f.box(x-.023,-w-.008,z-.027,x+.027,w+.009,z+h+.017,pewter);
      if(j%2===0&&z>west){
        for(const d of [-1,1])f.box(x-.052,d*w-.036,west-.011,x+.063,d*w+.041,z+.073,trim);
        f.box(x-.166,-w-.108,west-.019,x+.161,w+.108,west+.097,grey);
      }
    }
  }
}
// The outward-facing lane at 0° and the return at 180° descend by
// one deck per half-turn. The two head landings leave the drum in
// different directions. Decks above the ramp are open to the air.
// Class 6, single returns, inner/outer radii 5.253...10.847, 7° bin.
const cx=1555.783,cy=-1261.063,ri=4.419,ro=11.685;
const northCut=cy-ro,accessLeft=1551.591,accessRight=1559.561,landing=-1278.913;
const blades=[5.38,8.282,11.222,14.113,16.98,19.782,east];
const face=[19.002,19.011,19.019,19.038,19.268,19.498,19.708,19.908,20.088,
  20.293,20.488,20.698,20.898,21.108,21.308,21.468,21.598,21.678,21.708];
const back=[18.862,18.924,19.019,19.115,19.236,19.396,19.592,19.808,20.048,
  20.268,20.478,20.708,20.938,21.158,21.408,21.618,21.788,21.838,21.848];
const value=(knots,k)=>{
  const j=Math.floor(k);
  return knots[j]+((knots[j+1]??knots[j])-knots[j])*(k-j);
};
function parkAt(a,r){
  const t=a*Math.PI/180;
  // Moving a turn off the north tower by following the measured
  // straight bearing where the guard meets the building.
  return [cx+r*Math.cos(t),Math.min(-1249.972,cy+r*Math.sin(t))];
}
function ramp(){
  const rim=Array.from({length:121},(_,j)=>parkAt(-90+j*3,ro));
  const well=disk(cx,cy,ri,96);
  const lightGrey=new M(0x979491,.0214),charcoal=new M(0x696868,.0213);
  const wedge=(points,height,material)=>{
    shapePlate(points,[],p=>v(...p,height(p)),material);
    shapePlate(points,[],p=>v(...p,height(p)-.218),grey,true);
    sides(ccw(points),(a,b)=>{
      const z=height(a),h=height(b);
      quad(v(...a,z-.218),v(...b,h-.218),v(...b,h),v(...a,z),grey);
    });
  };
  // Lower driving floors under the opening terminate at the rim, not
  // at the original rectangular projection of the office tower.
  pole(cx,cy,4.521,6.487,ri-.026,pit,64);
  strip(well,.085,-.097,6.367,18.437,grey,trim,trim,true);
  strip(rim,.213,-.022,4.564,8.531,grey,concrete,trim);
  const head=blades.length-1;
  const half=(j,b)=>{
    const knots=b?back:face;
    const h=i=>{
      const dz=blades[j]-east;
      const delta= j>0 ? blades[j]-blades[j-1]-(east-blades[head-1]) : 0;
      return value(knots,i/4)+dz-delta*(1-i/72);
    };
    const path=(i,r)=>parkAt((b?90:-90)+2.5*i,r);
    const hAt=(i,r)=>h(i)+(.0095+Math.sin(i*Math.PI/72)*(b?.017:.005))*(r-8);
    const at=(i,r,z=0)=>v(...path(i,r),hAt(i,r)+z);
    const line=(k,m,a,d,sk,cap=sk)=>{
      const p=Array.from({length:m-k+1},(_,l)=>path(l+k,d[0]));
      const heights=p.map((_,i)=>hAt(i+k,d[0]));
      strip(p,d[1],d[2],heights.map(z=>z+a[0]),heights.map(z=>z+a[1]),cap,sk,sk);
    };
    for(let i=0;i<72;i++){
      // Correct winding even where the top of the north segment is
      // clipped by the wall. The two lanes have a slight measured camber.
      const p=at(i,ro),q=at(i+1,ro),s=at(i+1,ri),t=at(i,ri);
      const a=at(i,ro,-.217),c=at(i+1,ro,-.217),d=at(i+1,ri,-.217),e=at(i,ri,-.217);
      quad(p,q,s,t,j===head?charcoal:lightGrey);
      quad(e,d,c,a,grey);quad(a,c,q,p,grey);quad(d,e,t,s,trim);
      if(j===0&&i===0)quad(e,a,p,t,trim);
    }
    line(0,72,[0,.761],[ri,.047,-.172],concrete,grey);
    line(0,72,[.731,.816],[ri,.071,-.199],zinc,sky);
    line(0,b?63:72,[.011,b?.903:1.056],[ro,.241,-.026],grey,ash);
    line(0,b?63:72,[b?.882:1.025,b?.981:1.129],[ro,.263,-.031],zinc);
    if(!b)return;
    const curve=Array.from({length:31},(_,k)=>parkAt(180+k*3,ro));
    const notch=curve.findIndex(([x])=>x>=accessLeft);
    const fraction=(accessLeft-curve[notch-1][0])/(curve[notch][0]-curve[notch-1][0]);
    const pivot=between(curve[notch-1],curve[notch],fraction);
    const fill=[[1544.083,northCut],[accessLeft,northCut],pivot,...curve.slice(0,notch).reverse(),[1544.083,cy]];
    wedge(fill,()=>blades[j],j===head?beige:grey);
    // The end of this slab is a projection of the pavement down to
    // the exposed road deck, not a square service room.
    const top=[pivot,...curve.slice(notch),[cx,cy-ri],[accessRight,cy-ri],[accessRight,northCut],
      [accessRight,landing],[accessLeft,landing],[accessLeft,northCut]];
    const z=blades[j];
    const s=([x,y])=>Math.min(z,z-.814+.0167*Math.max(0,cy-ri-y)+.116*Math.max(0,northCut-y));
    wedge(top,s,j===head?charcoal:grey);
    const ledge=(x,y,a,u,d)=>{
      const p=[[x,y],[x,a]];
      const h=p.map(s);
      strip(p,d+.083,d-.063,h,h.map(t=>t+u),grey);
      strip(p,d+.118,d-.098,h.map(t=>t+u-.016),h.map(t=>t+u+.068),zinc);
    };
    ledge(accessLeft,northCut,landing,.712,0);
    ledge(accessRight,cy-ri,landing,.759,0);
    const run=[...Array.from({length:13},(_,k)=>parkAt(180-k*1.852,ro)),[1544.083,cy+ri],[1544.083,cy]];
    wedge(run,()=>z,j===head?beige:grey);
    const westExit=[[1544.083,cy+ri],[cx,cy+ri],[cx,-1249.972],[1544.083,-1250.144]];
    const w=([x,y])=>Math.min(z,z-.92+.075*(cx-x)+.012*Math.pow((cx-x)/8,2)+.0097*(y-(cy+8)));
    wedge(westExit,w,j===head?charcoal:grey);
    for(const [a,b]of [[westExit[0],westExit[1]],[westExit[2],westExit[3]]]){
      const h=[w(a),w(b)];
      strip([a,b],.181,-.029,h,h.map(t=>t+.729),grey);
      strip([a,b],.202,-.064,h.map(t=>t+.717),h.map(t=>t+.812),zinc);
    }
  };
  for(let j=1;j<=head;j++){half(j,0);half(j,1)}
  for(let i=0;i<120;i+=6){
    const p=rim[i];
    if(p[0]<1545.387&&p[1]>cy+ri)continue;
    const h=p[0]>cx?21.507:21.71;
    pole(...p,4.18,h,.187,sand,10);
  }
  const arc=Array.from({length:19},(_,j)=>parkAt(134+j*5,ri+.101));
  strip(arc,.12,-.118,20.881,23.551,grey,trim,concrete);
  const tab=ring([1550.749,-1263.037,1554.288,-1259.391]);
  slab(tab,23.341,23.617,zinc,ash,grey);
  strip([[1551.668,-1262.754],[1551.692,-1259.601]],.113,-.11,6.462,23.457,grey);
  for(const y of [-1262.482,-1260.044])tube(v(1551.678,y,21.21),v(1553.939,y,23.392),.061,steel,7);
  // Inner guard across the curved end of the top landing.
  strip(arc,.091,-.154,23.542,23.664,ash,zinc,grey);
}
function parkDeck(){
  group('CF • Yonge roof garage 142472, graded ramp and east plant');
  const q=survey[142472];
  const platform=clip(q,a=>northCut-a[1]),corner=clip(clip(q,a=>a[1]-northCut),a=>1544.083-a[0]);
  // Open the genuine sloping exit in every parking level.
  for(let j=0;j<platform.length;j++){
    const a=platform[j],b=platform[(j+1)%platform.length];
    if(Math.abs(a[1]-northCut)>.0001||Math.abs(b[1]-northCut)>.0001||Math.abs(a[0]-b[0])<9)continue;
    const opening=[[accessLeft,northCut],[accessLeft,landing],[accessRight,landing],[accessRight,northCut]];
    platform.splice(j+1,0,...(a[0]<b[0]?opening:opening.reverse()));
    break;
  }
  for(const [k,p]of [platform,corner].entries()){
    slab(p,east-.332,east,beige,grey,grey);
    for(const h of [5.38,8.282,11.222,14.113,16.98,19.782])slab(p,h-.214,h,grey,concrete,grey);
    sides(ccw(p),(a,b)=>{
      if(Math.abs(a[1]-northCut)<.041&&Math.abs(b[1]-northCut)<.041)return;
      if(k&&Math.min(a[0],b[0])>1544.069)return;
      if(!k&&Math.min(a[0],b[0])>=accessLeft-.001&&Math.max(a[0],b[0])<=accessRight+.001&&
         Math.min(a[1],b[1])>=landing-.001)return;
      const f=bay(a,b);
      f.box(0,-.005,east-.117,f.n,.213,east+.717,sand);
      f.box(0,-.03,east+.688,f.n,.231,east+.827,zinc);
      if(f.n<.148)return;
      if(b[0]>1558&&a[0]>1558){
        f.box(0,.087,12.029,f.n,.368,19.821,brick);
        for(const h of [19.812,20.929,22.188])f.box(0,-.031,h,f.n,.24,h+.319,sand);
        f.front(0,f.n,.553,19.829,22.387,pit);
        for(let j=0;j<f.n-.061;j+=.452)f.box(j,-.023,19.887,j+.075,.153,22.364,pewter);
      }else{
        f.box(0,.104,5.091,f.n,.37,east-.141,sand);
        for(let j=0;j<f.n;j+=5.321)f.box(j,-.087,5.032,j+.079,.264,east,zinc);
      }
    });
  }
  ramp();
  for(let j=1;j<15;j++){
    const l=-1277.962-j*8.331;
    strip([[1539.213,l],[1564.617,l+.379]],.012,-.009,east+.003,east+.009,grey);
  }
  const mark=(a,b,d=.048)=>strip([a,b],d,-d,east+.013,east+.024,whiteWash);
  for(let i=0;i<39;i++){
    const y=-1274.362-i*2.863,x=1544.873+i*.048;
    if(i===0||i===1){
      mark([x-6.467,y+1.758],[x-1.944,y-.864]);
      continue;
    }else if(i<10||i>24){
      if(i!==9&&i!==26)mark([x-6.467,y+1.758],[x-1.944,y-.864]);
      mark([x+11.012,y+.328],[x+15.741,y+2.643]);
    }else{
      mark([x-5.742,y+.927],[x-2.691,y-.319]);
      if(i<18||i>22)mark([x+10.418,y+.271],[x+15.378,y+2.364]);
    }
    mark([x,y-.499],[x+7.182,y+2.531]); 
  }
  mark([1548.812,-1273.489],[1550.643,-1383.958]);
  for(const x of [1541.18,1558.134]){
    for(let j=0;j<6;j++){
      const c=x+.289*j,b=-1283.71-j*18.57,d=x<1549?1:-1;
      B(c-.089,b-.801,east+.009,c+.097,b+.804,east+.029,whiteWash);
      plate([[c-.47,b+.451*d],[c+.487,b+.451*d],[c,b+1.229*d]],east+.031,whiteWash);
    }
  }
  for(let j=0;j<6;j++){
    const x=1549.129+.278*j,y=-1277.933-j*18.658;
    B(x-.224,y-.276,east-.037,x+.271,y+.27,east+.42,grey);
    pole(x,y,east+.41,east+6.983,.065,zinc,8);
    B(x-.885,y-.096,east+6.858,x+.899,y+.108,east+7.024,trim);
    for(const s of [-1,1]){
      const u=x+s*.846;
      B(u-.226,y-.307,east+6.791,u+.23,y+.301,east+7.062,steel);
      B(u-.204,y-.276,east+6.759,u+.208,y+.277,east+6.8,led);
    }
  }
  for(const [a,b,c,d,h]of [[1532.26,-1284.14,1537.641,-1270.41,25.72],
    [1561.19,-1285.944,1565.491,-1279.33,25.78],[1530.94,-1301.839,1533.626,-1288.831,26.477],
    [1533.396,-1341.334,1537.825,-1339.634,24.478],[1558.766,-1342.47,1563.616,-1338.467,24.118],
    [1559.726,-1316.139,1564.608,-1311.47,24.513],[1559.177,-1376.19,1563.93,-1373.486,24.391],
    [1555.275,-1403.513,1566.833,-1392.815,31.442]]){
    const q=ring([a,b,c,d]);slab(q,east-.471,h,ash,concrete,trim);
    edge(q,h,.162,grey,silver);
    const f=bay(q[0],q[1]);
    if(f.n>1.46){
      f.box(.237,-.038,east+.187,f.n-.271,.249,east+2.237,trim);
      for(let j=.372;j<f.n-.283;j+=.376)f.box(j,-.077,east+.253,j+.049,.065,east+2.201,ash);
    }
  }
  for(const [x,y,r]of [[1535.346,-1267.626,.841],[1536.927,-1305.314,.888],[1537.54,-1356.313,.662],
    [1538.191,-1385.899,.646],[1562.33,-1350.689,.581],[1562.49,-1352.244,.506],[1560.934,-1352.193,.614]])fan(x,y,east,r,7);
  for(const [id,h]of [[142471,22.876],[142474,23.315],[142480,22.695]]){
    const r=survey[id];slab(r,21.912,h,flat,sand,grey);
    strip(r,.041,-.025,h-.027,h+.092,zinc,pewter,trim,true);
  }
  unit(survey[142484],22.783,25.037);
  unit(survey[142508],22.629,31.482);
  unit(survey[142502],22.603,28.614);
  for(let i=0;i<2;i++)fan(1532.766+i*2.066,-1396.181,31.483,.85,8);
}
const silver=zinc;
// The rooftop patio is one storey lower than the office plant but
// 1.16 m above the adjacent built-up roof. The staggered canopies,
// restaurant box, service passage, screens and dividing planters have
// independent footprints. 2023 LiDAR shows the south canopy open.
function dining(){
  group('James • stepped terrace, timber privacy screens, service court');
  const z=24.419,north=[[1478.632,-1323.947],[1478.916,-1322.497],
    [1479.597,-1321.259],[1480.675,-1320.32],[1481.941,-1319.757],
    [1483.451,-1319.617],[1488.428,-1319.538]];
  const q=[...north,[1488.593,-1331.713],[1486.318,-1331.739],
    [1486.458,-1339.484],[1488.723,-1339.456],[1488.964,-1358.966],[1479.049,-1359.104]];
  slab(q,west-.027,z,sand,grey,null);
  const returnWall=[q.at(-1),...north];
  strip(returnWall,.144,-.087,z-.101,z+.412,whiteWash,trim,grey);
  strip(returnWall,.172,-.113,z+.393,z+.434,whiteWash,whiteWash,ash);
  strip(returnWall,.078,-.033,z+.431,z+1.159,glass,glass,glass);
  strip(returnWall,.104,-.052,z+1.132,z+1.196,zinc,pewter);
  for(const [x,y]of stations(returnWall,33))pole(x,y,z+.366,z+1.197,.032,zinc,6);
  function table(x,y,r,spin,n){
    pole(x,y,z+.009,z+.096,.243,trim,9);
    pole(x,y,z+.089,z+.734,.051,pewter,7);
    pole(x,y,z+.729,z+.789,r,timber,16);
    pole(x,y,z+.787,z+.798,r*.983,ash,15);
    for(let k=0;k<n;k++){
      const a=spin+TAU*k/n,xx=x+Math.cos(a)*(r+.279),yy=y+Math.sin(a)*(r+.279);
      const p=bay([xx+.235*Math.sin(a),yy-.235*Math.cos(a)],[xx-.235*Math.sin(a),yy+.235*Math.cos(a)]);
      for(const q of [.072,.398])for(const d of [-.16,.152])
        p.box(q-.016,d-.013,z,q+.013,d+.018,z+.444,trim);
      p.box(.025,-.193,z+.424,.446,.221,z+.489,char);
      for(const q of [.041,.431])p.box(q-.016,-.246,z+.418,q+.014,-.201,z+.918,pewter);
      for(let ii=0;ii<3;ii++)p.box(.039,-.243,z+.649+ii*.102,.431,-.194,z+.734+ii*.102,timber);
    }
  }
  for(const [x,y,w,d,side,h]of [
    [1479.126,-1332.917,4.847,7.153,0,27.641],
    [1478.961,-1340.116,5.092,5.663,1,28.425],
    [1479.404,-1350.204,4.849,8.683,0,27.623],
    [1479.422,-1358.411,5.102,6.826,0,27.518]]){
    const q=ring([x,y,x+w,y+d]);
    if(side){
      slab(q,z,h,whiteWash,ash,null);edge(q,h,.114,whiteWash,zinc);
      B(x+.491,y+.509,h+.012,x+w-.516,y+d-.483,h+.152,grey);
      B(x+.484,y+.516,h+.151,x+w-.51,y+d-.508,h+.17,sand);
      const f=bay([x+w,y],[x+w,y+d]);
      f.box(.426,-.123,z+.12,d-.392,.036,z+2.72,char);
      for(let j=0;j<4;j++){
        const u=.501+j*1.157;
        f.box(u,-.152,z+.243,u+1.083,-.104,z+2.55,bronzeGlass);
        f.box(u,-.219,z+.142,u+.064,-.097,z+2.73,silver);
      }
      f.box(.184,-.302,z+2.636,d-.147,-.048,z+2.886,pewter);
      continue;
    }
    const ridge=h+.087,slope=h-.143;
    const pt=(t,b,u)=>v(x+t,y+b,u);
    const posts=[];
    for(const t of [.077,w-.079])for(const b of [.078,d-.073]){
      posts.push([x+t,y+b]);
      pole(x+t,y+b,z,slope,.047,pewter,7);
      B(x+t-.086,y+b-.082,z,x+t+.091,y+b+.071,z+.178,trim);
    }
    strip(q,.131,-.017,slope-.076,slope+.029,ash,zinc,silver,true);
    // Retractable pale fabric with a shallow ridge, divided by raised seams.
    for(const a of [0,w]){
      const v0=pt(a,0,slope),v1=pt(w*.5,0,ridge),v2=pt(w*.5,d,ridge),v3=pt(a,d,slope);
      quad(v0,v1,v2,v3,whiteWash);quad(v3,v2,v1,v0,ash);
      const n=Math.round(d/2.04);
      for(let j=0;j<=n;j++){
        const u=j*d/n;
        tube(pt(a,u,slope+.012),pt(w*.5,u,ridge+.013),.018,zinc,6);
      }
    }
    tube(pt(w*.5,0,ridge),pt(w*.5,d,ridge),.029,pewter,7);
    for(let j=1;j<d/1.861;j++){
      for(const i of [1.272,w-1.279])table(x+i,y+j*1.893,.384,.071*i,3);
    }
  }
  for(const [x,y,r,n]of [[1481.411,-1322.396,.479,4],[1483.726,-1322.271,.445,3],[1483.119,-1324.296,.415,4],
      [1485.716,-1323.663,.363,3],[1480.542,-1324.447,.426,4],[1486.098,-1356.618,.389,3],
      [1486.188,-1354.543,.419,4],[1486.213,-1352.047,.358,3]])table(x,y,r,x*.237,n);
  const shade=[0x415333,0x536948,0x617a49,0x64754a].map(v=>new M(v,.337));
  function planter(x,y,w,d){
    const A=ring([x,y,x+w,y+d]);
    slab(A,z,z+.398,tar,trim,null);
    strip(A,.062,-.012,z+.383,z+.486,pewter,trim,black,true);
    const n=Math.ceil(w/.314),k=Math.ceil(d/.337);
    for(let j=0;j<n;j++)for(let i=0;i<k;i++){
      const xx=x+w*(j+.51)/n,yy=y+d*(i+.5)/k,seed=j*37+i*59;
      const a=z+.55+.049*(seed%9);
      pole(xx,yy,z+.421,a,.212,shade[seed%4],6,.123);
      for(let g=0;g<5;g++){
        const t=.3*seed+TAU*g/5;
        const l=v(xx+.163*Math.cos(t),yy+.163*Math.sin(t),a+.086);
        const b=v(xx+.19*Math.cos(t+.86),yy+.19*Math.sin(t+.86),a+.012);
        const c=v(xx+.223*Math.cos(t+.41),yy+.223*Math.sin(t+.41),a+.231);
        tri(l,b,c,shade[(g+seed)%4]);tri(c,b,l,shade[g%4]);
      }
    }
  }
  planter(1486.862,-1328.074,.674,7.621);
  planter(1486.151,-1351.438,2.354,1.154);
  for(let j=0;j<4;j++){
    const y=-1342.072-j*1.997;
    planter(1486.123,y,1.992,.482);
    B(1486.152,y+.54,z,1488.05,y+1.736,z+.411,timber);
    for(let k=0;k<9;k++){
      const x=1486.17+k*.209;
      B(x,y+.559,z+.397,x+.187,y+1.728,z+.462,ash);
    }
    B(1486.152,y+.453,z+.474,1488.08,y+.546,z+.927,timber);
  }
  const screen=[q[6],...q.slice(7,13)];
  strip(screen,.076,-.082,z+.01,z+.737,tar,grey);
  for(const [x,y]of stations(screen,29))pole(x,y,z+.517,z+1.34,.027,pewter,6);
  strip(screen,.028,-.031,z+1.304,z+1.352,pewter);
}

// 142486 and 142491 are only two small triangular registrations on a
// single curved glazing assembly. Refit the whole half-dome from the
// dense returns, not two rectangular mechanical units on the roof.
function barrelLight(){
  group('James roof • 142486 and 142491, radial glazing, flashings and gutter');
  const cx=1505.119,cy=-1349.682,R=3.217;
  const rad=[0,.521,1.169,1.88,2.279,2.611,3.118,3.217];
  const h=[26.186,25.828,25.472,25.091,24.284,23.888,23.799,23.739];
  const ceiling=new M(0x44535b,.344);
  const seq=11,A=j=>-Math.PI/2+j*Math.PI/seq+.006;
  const pt=(i,j,d=0)=>v(cx+Math.cos(A(j))*rad[i],cy+Math.sin(A(j))*rad[i],h[i]+d);
  const boundary=Array.from({length:seq+1},(_,i)=>[cx+Math.cos(A(i))*R,cy+Math.sin(A(i))*R]);
  slab(boundary,west-.018,west+.079,ceiling,trim,null);
  strip(boundary,.169,-.022,west-.009,23.608,silver,steel,pewter);
  strip(boundary,.131,-.069,23.577,23.744,whiteWash,zinc,pewter);
  for(let j=0;j<=seq;j++){
    if(j<seq){
      for(const i of [1,2,3,4,5,6,7]){
        const a=pt(i-1,j),b=pt(i,j),c=pt(i,j+1),d=pt(i-1,j+1);
        const m=(j===1||j===5||j===8)?bronzeGlass:glass;
        if(i===1){tri(a,b,c,m);tri(c,b,a,m)}
        else{quad(a,b,c,d,m);quad(d,c,b,a,m)}
        const u=pt(i,j,-.127),w=pt(i,j+1,-.127);
        if(i===1)tri(pt(0,j,-.127),u,w,ceiling);
        else quad(pt(i-1,j,-.127),u,w,pt(i-1,j+1,-.127),ceiling);
      }
      for(const k of [3,5,6])tube(pt(k,j,.017),pt(k,j+1,.017),k===5?.055:.033,ash,7);
    }
    for(let i=1;i<rad.length;i++){
      tube(pt(i-1,j,.013),pt(i,j,.013),.048,ash,7);
      tube(pt(i-1,j,-.083),pt(i,j,-.083),.034,silver,6);
    }
  }
  pole(cx+.129,cy,26.067,26.245,.218,ash,13);
}

function westTop(){
  group('CF • James rooftop restaurant, service yards and the west vault ledge');
  const q=survey[142478];
  slab(q,west-.252,west,flat,sand,concrete);
  // The narrow western skirt extends around a curved corner at 1478,
  // -1324. Parapets stop at the adjoined glass vault.
  for(let i=13;i<q.length;i++){
    const a=q[i],b=q[(i+1)%q.length],f=bay(a,b);
    f.box(0,-.122,west-.113,f.n,.214,west+.848,concrete);
    f.box(0,-.178,west+.763,f.n,.268,west+.923,zinc);
  }
  dining();
  barrelLight();
  // Physical plant abutting the patios. Each housing has a separate
  // top elevation and duct run in the orthophoto and scan.
  for(const [r,h]of [
    [[1486.921,-1339.313,1495.81,-1332.31],26.601],
    [[1496.434,-1369.172,1503.647,-1365.119],26.758],
    [[1496.367,-1359.329,1503.631,-1356.462],26.744],
    [[1503.049,-1333.988,1511.504,-1322.079],27.522],
    [[1496.927,-1356.227,1504.978,-1343.432],31.736],
    [[1492.591,-1360.161,1495.942,-1357.113],24.657],
    [[1489.642,-1348.253,1492.428,-1342.188],25.194]]){
    const poly=ring(r);
    slab(poly,west-.133,h,zinc,sand,null);edge(poly,h,.112);
  }
  for(const [id,h]of [[142482,31.798],[142483,32.327],[142496,31.796]]){
    const floor=id===142496?31.304:west;
    unit(survey[id],floor-.032,h);
  }
  for(const [x,y,h,r]of [
    [1492.781,-1335.348,26.603,.55],[1492.781,-1336.882,26.603,.55],
    [1494.421,-1335.381,26.603,.55],[1494.421,-1336.908,26.603,.55],
    [1499.66,-1336.239,west,.462],[1500.918,-1336.265,west,.462],
    [1502.163,-1336.22,west,.461],[1501.143,-1339.622,west,.471],[1502.366,-1339.635,west,.46],
    [1497.069,-1374.247,west,.721],[1499.007,-1374.256,west,.721],
    [1497.069,-1376.181,west,.721],[1499.007,-1376.184,west,.728],
    [1497.056,-1378.131,west,.719],[1498.995,-1378.134,west,.728],
    [1491.163,-1373.558,west,1.062],[1491.103,-1376.296,west,1.077],
    [1491.07,-1379.047,west,1.084]])fan(x,y,h,r,8);
  duct([[1496.445,-1348.481],[1492.478,-1348.579],[1491.697,-1347.862],[1491.821,-1340.06],[1490.821,-1339.106]],.634,23.71,1.338);
  duct([[1488.173,-1338.612],[1495.386,-1338.606],[1496.675,-1339.704],[1496.714,-1344.406]],.647,25.812,1.073);
  group('James • 142481 inset six-cell fan unit and wrapped white paired ducts');
  slab(survey[142481],west-.018,24.123,zinc,pewter,null);
  strip(survey[142481],.027,-.036,24.109,24.197,whiteWash,zinc,ash,true);
  for(const s of [-1,1])for(let j=0;j<3;j++){
    const x=1509.563+s*.527+j*.022,y=-1360.209-j*1.085;
    pole(x,y,24.118,24.143,.411,pit,18);
    pole(x,y,24.137,24.216,.074,trim,9);
    for(let i=0;i<7;i++){
      const t=i*TAU/7+j*.078;
      const p=(s,r)=>v(x+r*Math.cos(t+s),y+r*Math.sin(t+s),24.183);
      quad(p(0,.049),p(.157,.397),p(.51,.391),p(.297,.066),steel);
    }
    strip(disk(x,y,.409,16),.029,-.033,24.128,24.214,whiteWash,silver,silver,true);
    for(let i=-4;i<=4;i++){
      const t=i*.079,a=Math.sqrt(.405**2-t*t);
      tube(v(x+t,y-a,24.213),v(x+t,y+a,24.213),.0065,pewter,5);
    }
  }
  const ivoryRun=(line,d,z)=>{
    strip(line,d,-d,23.667,z,whiteWash,zinc,pewter);
    for(let i=1;i<line.length;i++){
      const f=bay(line[i-1],line[i]),n=Math.max(1,Math.round(f.n/2.196));
      for(let k=0;k<n;k++){
        const x=f.n*(k+.427)/n;
        f.box(x-.047,-d-.041,23.643,x+.044,d+.047,z+.024,pewter);
        for(const r of [-d,d])f.box(x-.042,r-.041,west-.018,x+.042,r+.041,23.854,silver);
      }
    }
  };
  ivoryRun([[1491.537,-1358.79],[1491.438,-1360.109],[1491.644,-1360.718],
     [1492.051,-1361.328],[1492.931,-1361.826],[1493.83,-1361.898],[1495.331,-1362.262],
     [1495.936,-1362.764],[1496.186,-1363.328],[1496.213,-1368.745]],1.012,25.246);
  ivoryRun([[1495.049,-1355.671],[1495.091,-1358.996],[1495.361,-1360.241],[1495.851,-1361.36],
     [1496.608,-1361.814],[1497.224,-1361.949],[1505.85,-1361.836],
     [1506.538,-1362.166],[1507.127,-1362.719],[1507.476,-1363.684],[1507.755,-1384.677]],1.031,25.293);
  for(const x of [1498.371,1501.844])B(x-.191,-1365.208,23.189,x+.183,-1359.329,24.072,pewter);
  for(let j=0;j<4;j++)for(let m=0;m<7;m++){
    const x=1480.471+j*1.413,y=-1364.371-m*2.567;
    B(x,y,west-.017,x+.58,y+.684,west+.107,dull);
    B(x+.062,y+.067,west+.103,x+.509,y+.59,west+.161,char);
  }
}
function westWalls(){
  group('James • long lower return, raised brick piers and service frontage');
  const low=survey[142447];
  slab(low,5.664,5.926,grey,concrete,beige);
  edge(low,5.926,.209);
  const line=[low[8],low[0]],f=bay(line[1],line[0]);
  // Narrow public walk along the joint with the north court.
  slab([[1472.15,-1318.707],[1472.15,-1382.997],
    [1508.82,-1382.997],[1508.82,-1318.707]],-.172,.218,sand,grey,grey);
  for(let j=0;j<46;j++){
    const d=j*f.n/46,u=(j+1)*f.n/46;
    f.box(d,.732,.09,u,1.741,5.726,brick);
    const shutter=j>=12&&j<20||j>=35&&j<43;
    if(shutter){
      f.box(d,.034,.212,u,.741,4.37,pit);
      for(let k=0;k<28;k++)f.box(d,.009,.291+k*.141,u,.069,.335+k*.141,pewter);
      if(j%4===0)f.box(d-.11,-.07,.192,d+.082,.16,4.482,sand);
    }else{
      for(let k=0;k<7;k++){
        const c=(j*3+k*5)%11;
        f.box(d,.026,.444+k*.538,u-.012,.754,.974+k*.538,c<5?brick:c<9?darkBrick:tint);
      }
      f.box(d,.019,.224,u,.796,.438,sand);
    }
    f.box(d,.047,4.213,u,.846,5.831,sand);
    f.box(d,-.073,4.175,u,.174,4.344,grey);
    f.box(d,-.071,5.403,u,.38,5.581,brick);
    if(j%5===1){
      f.box(d+.116,-.239,3.912,d+.502,.419,4.197,trim);
      f.box(d+.169,-.221,3.882,d+.453,.207,3.94,led);
    }
  }
  const wall=survey[142478];
  for(let j=14;j<wall.length;j++){
    // This survey follows the outer skin clockwise. Put the wall
    // thickness inside the lot, including the James court crossover.
    const a=wall[j],b=wall[(j+1)%wall.length],s=bay(b,a),n=Math.ceil(s.n/1.439);
    s.box(0,.183,.097,s.n,.615,west,brick);
    for(let i=0;i<n;i++){
      const x=i*s.n/n,u=(i+1)*s.n/n;
      for(const [l,h]of [[6.021,8.613],[9.156,12.191],[12.391,16.892],[17.201,21.737]]){
        const gl=l>14||i<5&&h>8;
        s.box(x,.063,l,u,.241,h,gl?glass:(i%9?brick:tint));
        s.box(x-.029,.033,l,x+.034,.318,h,gl?zinc:rust);
        if(gl)s.box(x,-.011,l+1.814,u,.162,l+1.881,nickel);
      }
    }
    for(const h of [5.889,8.611,12.172,16.856,21.741])s.box(.009,-.09,h,s.n,.606,h+.279,concrete);
  }
}
export function roofPlant(){parkDeck();westTop();westWalls()}

