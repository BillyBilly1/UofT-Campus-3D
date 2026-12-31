import {matEnd,lowCourt,jamesWalk} from './patio-grade.js';
import {patioGates} from './patio-gates.js';
// James and Yonge thresholds and the lower concourse. The original
// Yonge curtain retains its oblique wall above the TTC fascia (see
// trinity.py). The new side lights meet those two surveyed returns.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,
 concrete,aluminium,bronze,led,gasket,white,warm,nickel,type,between,
 near,TAU,emitter,teak,elm,rod,
} from './construction.js';
import {
 cross,floorX,westDoor,eastDoor,outerDoor,threshold,linkY,finish,doorAt,halfGate,
} from './south-plan.js';
import {
  bright,soft,terrazzo,coolFloor,lip,joint,rail,silver,dark,laminated,wood,rubber,
} from './south-decks.js';
const aged=new M(0xb1a38e,.0214),block=new M(0xc7b79f,.0214),darkCream=new M(0xbbaa94,.0214),
  faded=new M(0xcdbea6,.0214),star=new M(0x1d4d3e,.314),blue=new M(0xc8e4e6,.352),
  pool=new M(0x2a5f80,.36),mat=new M(0x464549,.299),felt=new M(0x343336,.297),
  shell=new M(0xd2d3ce,.392),glass=new M(0x8fa6a6,-8.4),clear=new M(0xa6b4b8,-8.384),
  shadow=new M(0x27272a,.313),black=new M(0x16171a,.381),crystal=new M(0xf5d1b7,.47),
  paleGold=new M(0xd8b780,.485),spot=new M(0xffd5a1,1.293),pencil=new M(0x484041,.429),
  washed=new M(0xe5e0d6,.394),cup=new M(0xb8b7ae,.474),letter=new M(0xe3c18e,1.341),
  stripe=new M(0x762c2b,.339),ivory=new M(0xeaede7,.355),darkPurple=new M(0x422543,.35),
  lightPurple=new M(0xe1b9f5,1.676),frost=new M(0xabc2c2,-7.741),
  monitor=new M(0x284ba5,.926),cold=new M(0xe8ecee,1.337);
const [,south,,north]=cross,[left,right]=floorX;
const z=finish[1];
function paving(a,b,m,east=false){
  const line=[[a,south],[b,south]],h=[doorAt(a),doorAt(b)];
  const sub=h.map(t=>t-(east?.049:.215));
  strip(line,north-south,0,sub,h,m,lip,coolFloor);
  if(m===mat){
    for(let j=0;j<41;j++)strip([[a,south+.115+j*.22],[b,south+.115+j*.22]],.013,0,h.map(t=>t+.001),h.map(t=>t+.004),felt);
  }else{
    const n=Math.ceil((b-a)/.807);
    for(let j=0;j<n;j++){
      const u=a+(b-a)*j/n;
      B(u,south,doorAt(u)+.001,u+.011,north,doorAt(u)+.005,joint);
    }
    for(let j=1;j<12;j++){
      const y=south+(north-south)*j/12,W=j===2||j===10?.121:.011;
      strip([[a,y],[b,y]],W,0,h.map(t=>t+.002),h.map(t=>t+.007),j===2||j===10?dark:joint);
    }
  }
}
function pane(a,b,n,f,h,m=glass){
  if(b<=a)return;
  quad(v(a,n,f),v(b,n,f),v(b,n,h),v(a,n,h),m);
  quad(v(a,n+.009,h),v(b,n+.009,h),v(b,n+.009,f),v(a,n+.009,f),m);
}
function doorWing(a,b,h,f,pull,hand){
  B(a,-.069,f,a+.068,.057,h,silver);
  B(b-.069,-.069,f,b,.057,h,silver);
  B(a+.068,-.057,f,b-.069,.057,f+.177,nickel);
  B(a+.068,-.057,h-.083,b-.069,.057,h,silver);
  pane(a+.061,b-.061,-.017,f+.173,h-.077,clear);
  for(const [x,u]of [[a+.046,1],[b-.056,-1]])B(x,-.071,f+.116,x+.013,-.062,h-.052,steel);
  if(!pull)return;
  const x=hand?a+.155:b-.155;
  for(const d of [-.133,.131]){
    tube(v(x,d,f+.711),v(x,d,f+1.468),.027,nickel,7);
    for(const t of [f+.797,f+1.371])tube(v(x,d,t),v(x,0,t),.019,silver,6);
  }
  B(a+.087,.032,f+.905,b-.097,.103,f+.956,silver);
  const u=hand?b-.267:a+.016;
  B(u,-.094,h-.155,u+.246,.076,h-.059,rail);
  B(x-.026,-.092,f+1.001,x+.031,-.064,f+1.068,steel);
}
function door(i){
  const ext=i===3;
  const x=ext?outerDoor:eastDoor,f=ext?.189:.215;
  const start=i===3?-1307.854:south,stop=i===3?-1293.012:north;
  const A=start,D=stop;
  const y=linkY;
  const c=Math.abs(A-y),d=halfGate;
  const h=f+2.42;
  const cornice=3.717;
  span([x,A],[x,D],w=>{
    const l=c-d,r=c+d;
    for(const [u,v] of [[0,l],[r,w]]){
      const n=Math.max(1,Math.round((v-u)/1.112));
      for(let k=0;k<n;k++){
        const a=u+(v-u)*k/n,b=u+(v-u)*(k+1)/n;
        doorWing(a,b,h,f,k===(u===0?n-1:0),u!==0);
      }
    }
    for(const j of [-1,1]){
      const a=c+j*d;
      B(a-.046,-.11,f-.019,a+.047,.14,h+.053,nickel);
      B(a-.052,-.143,f+.802,a+.053,-.099,f+1.068,pool);
      B(a-.031,-.148,f+.867,a+.035,-.141,f+.936,led);
      B(a-.057,-.173,f+1.271,a+.057,-.103,f+1.421,shadow);
    }
    B(0,-.113,h,w,.146,h+.163,silver);
    B(c-.258,-.17,h+.042,c+.257,.158,h+.099,gasket);
    B(c-.044,-.174,h+.057,c+.031,-.168,h+.093,pool);
    {
      const D=ext?.012:-.137;
      B(0,D,h+.156,w,.264,cornice,ext?zinc:shadow);
      if(!ext){
        type('Yonge Street',c,D-.015,(h+.133+cornice)*.5,2.794,.241,ivory,0,.021);
        type('EXIT',c-2.274,D-.017,(h+.133+cornice)*.5,.596,.17,led,2,.014);
      }
    }
  });
  // Both folded panels are tangent to the clear width. The two pairs
  // open away from each other so their free corners do not overlap.
  const dir=-1;
  for(const j of [-1,1]){
    const u=y+j*(d-.069);
    span([x,u],[x+dir*1.371,u-j*.096],w=>doorWing(0,w,h,f+.018,true,false));
    B(x-.112,u-.211,f+.001,x+.118,u+.211,f+.018,steel);
  }
  if(ext){
    for(const c of [-1,1])B(x-.027,y+c*(d+.895)-.168,f+.082,x+.052,y+c*(d+.895)+.168,f+.481,pool);
  }
}
const litGrey=new M(0xaaa9a2,.36),zinc=new M(0xa4a6a7,.458);
function westLight(){
  // Lateral glass gable, the white circular standards and the truss
  // canopy hanging above the James Street door in 184:1442/1446.
  const nose=1485.526;
  const u=south,t=north;
  B(westDoor,south,3.609,1491.133,north,3.953,soft);
  for(let j=0;j<8;j++){
    const y=u+(t-u)*j/7;
    tube(v(nose,y,4.035),v(westDoor+.069,y,4.134),.051,steel,6);
    tube(v(nose+.273,y,4.006),v(westDoor+.017,y,3.647),.041,silver,6);
    tube(v(nose+.304,y,4.011),v(westDoor+.022,y,6.241),.022,nickel,6);
    if(j===7)continue;
    const b=y+(t-u)/7;
    quad(v(nose,y,4.083),v(westDoor,y,4.182),v(westDoor,b,4.182),v(nose,b,4.083),frost);
    quad(v(nose,b,4.062),v(westDoor,b,4.161),v(westDoor,y,4.161),v(nose,y,4.062),clear);
    tube(v(nose,y,4.088),v(nose,b,4.088),.057,silver,6);
  }
  const f=bay([westDoor,north],[westDoor,south]),r=f.n*.5;
  for(let j=0;j<7;j++){
    const x=f.n*j/7,a=f.n*(j+1)/7;
    const cap=q=>14.604+4.80*Math.sqrt(Math.max(0,1-(q/r-1)**2));
    const h=cap(x),k=cap(a);
    quad(f.p(x,.038,4.041),f.p(a,.038,4.041),f.p(a,.038,k),f.p(x,.038,h),glass);
    quad(f.p(x,.054,h),f.p(a,.054,k),f.p(a,.054,4.041),f.p(x,.054,4.041),clear);
    f.box(x-.029,-.042,3.912,x+.027,.151,h,rail);
    f.box(x-.021,.375,3.758,x+.019,.458,h-.351,steel);
    tube(f.p(x,-.037,h),f.p(a,-.037,k),.114,steel,7);
    tube(f.p(x,-.033,h+.055),f.p(a,-.033,k+.055),.036,silver,6);
    const count=Math.floor((Math.min(h,k)-4.147)/1.628);
    for(let p=1;p<=count;p++){
      const z=4.108+p*1.628;
      f.box(x,-.037,z-.022,a,.106,z+.029,rail);
      f.box(x,.304,z-.017,a,.408,z+.019,steel);
      if(j%2===p%2)tube(f.p(x,.378,z-1.628),f.p(a,.378,z),.034,steel,6);
    }
  }
}
function boutiqueEast(){
  B(eastDoor-.078,south,3.517,outerDoor+.008,north,3.737,soft);
  B(eastDoor-.096,south,3.719,eastDoor+.21,north,4.592,litGrey);
  for(const [i,y,u]of [[0,south,-1307.856],[1,north,-1293.012]]){
    const f=bay([eastDoor,y],[outerDoor,y]);
    const l=i?-.078:-.019;
    f.box(0,l,.176,f.n,l+.112,3.613,lip);
    B(outerDoor-.253,Math.min(y,u),.175,outerDoor+.042,Math.max(y,u),3.576,shadow);
    for(let j=0;j<5;j++)f.box(j*.927+.613,l-.028,.244,j*.927+.654,l+.141,3.546,silver);
  }
  for(let j=0;j<3;j++)for(const k of [0,1]){
    const x=eastDoor+.917+j*1.821,y=linkY-1.155+2.484*k;
    pole(x,y,3.446,3.543,.108,led,9);
  }
}
function framing(x1,x2,y,h,m){
  const n=Math.ceil((x2-x1)/1.422);
  for(let j=0;j<=n;j++){
    const x=x1+(x2-x1)*j/n,lo=doorAt(x);
    if(j!==n){
      const b=x+(x2-x1)/n;
      quad(v(x,y,lo),v(b,y,doorAt(b)),v(b,y,h),v(x,y,h),m);
      quad(v(x,y+.013,h),v(b,y+.013,h),v(b,y+.013,doorAt(b)),v(x,y+.013,lo),m);
    }
    B(x-.022,y-.051,lo,x+.021,y+.051,h,nickel);
  }
}
function aritzia(){
  const a=1491.114,e=1501.475;
  B(westDoor+.013,north-.091,lowCourt-.052,a+.019,north+.347,14.267,soft);
  span([a,north],[e,north],w=>{
    B(0,.013,lowCourt-.11,w,.466,3.928,aged);
    for(let i=0;i<26;i++){
      const l=i*w/26,u=(i+1)*w/26,L=jamesWalk(a+l),U=jamesWalk(a+u);
      B(l,-.029,lowCourt-.044,u,.033,z+.082,aged);
      B(l,-.078,L-.048,u,.019,U+.097,lip);
    }
    const p=.534;
    for(let i=0;i<11;i++){
      const x=i%2?p*.5:0,h=z+.073+i*.309;
      for(let b=-x;b<w;b+=p){
        const l=Math.max(0,b),r=Math.min(w,b+p),j=Math.round(b/p);
        const m=(j*3+i*11+77)%13;
        B(l+.004,-.016-(m%3)*.003,h,r-.004,.015,h+.302,m>8?block:m>3?faded:darkCream);
      }
    }
    B(0,-.139,3.782,w,.146,4.049,rail);
    B(0,-.16,3.891,w,.152,3.956,shadow);
    B(0,-.069,4.043,w,.279,4.371,soft);
    const x=w*.663;
    type('ARITZIA',x,-.097,2.382,3.722,.653,paleGold,3,.065,brass);
    for(let i=0;i<5;i++){
      const o=1.107+i*2.923;
      pole(o,-.174,3.723,3.858,.081,pencil,9);
      pole(o,-.183,3.704,3.737,.063,spot,9);
    }
    for(let i=0;i<9;i++){
      const x=i*w/9,u=(i+1)*w/9;
      pane(x,u,.096,4.37,8.079);
      B(x-.033,-.027,4.318,x+.033,.28,8.257,washed);
      B(x+.083,.65,4.349,u-.019,1.047,6.719,i%3===0?aged:soft);
      B(x+.034,1.062,6.629,u-.056,1.226,8.229,i%2?wood:block);
      B(x+.208,.367,7.941,u-.138,.547,8.044,spot);
    }
    B(0,-.069,8.067,w,1.224,8.455,ivory);
    B(0,.531,8.427,w,1.213,14.207,dark);
    for(let j=0;j<8;j++){
      const x=j*w/8;
      pane(x,x+w/8,.187,8.454,14.102,frost);
      B(x-.052,-.078,8.399,x+.073,.348,14.203,silver);
    }
  });
  // Entrance return and deep-set fashion display. Pavilion photos
  // only establish the front of the fitting rails.
  const l=e,r=1509.638,b=north,t=north+3.862;
  B(l,b,jamesWalk(l)-.132,r,t,z+.076,elm);
  B(l,t-.131,z,r,t+.121,4.437,aged);
  B(l,b-.034,3.744,r,t,4.466,washed);
  B(l,b,.307,l+.094,t,4.476,aged);
  B(r-.093,b+.016,.304,r,t,4.393,wood);
  for(let i=0;i<8;i++){
    const x=l+.497+i*.994;
    B(x,b+.134,3.707,x+.591,b+.184,3.752,spot);
    for(let p=0;p<3;p++){
      const y=b+.986+p*1.074;
      pole(x,y,3.688,3.759,.059,spot,7);
    }
  }
  B(l,b-.028,jamesWalk(l)-.014,r,b+.142,z+.113,wood);
  B(l,b+.156,3.651,r,b+.43,3.754,cream);
  for(let i=0;i<4;i++){
    const x=l+(r-l)*i/4,u=l+(r-l)*(i+1)/4;
    pane(x,u,b+.083,z+.091,3.637,clear);
    B(x-.014,b+.053,z+.074,x+.019,b+.112,3.707,brass);
    if(i===1)continue;
    B(x+.129,b+1.144,z+.078,u-.075,b+1.89,z+.226,soft);
    B(x+.167,b+1.168,z+.217,u-.116,b+1.81,z+.322,wood);
    for(let j=0;j<3;j++){
      const q=x+.44+.412*j;
      pole(q,b+1.424,z+.306,z+1.095,.143,j===1?paleGold:wood,8);
      pole(q,b+1.423,z+1.042,z+1.163,.193,washed,11);
      pole(q,b+1.424,z+1.144,z+1.163,.121,aged,10);
    }
  }
  B(l,b-.183,3.7,r,b+.201,3.88,aged);
  B(l,b-.167,3.877,r,b+.267,4.019,ivory);
  // Warm display rail set behind the shallow sill.
  for(let k=0;k<4;k++){
    const x=l+1.064+1.164*k;
    const col=[aged,paleGold,wood,slateWarm][k];
    B(x-.217,b+2.231,z+.366,x+.219,b+2.72,1.317,col);
    B(x-.269,b+2.181,1.269,x+.272,b+2.804,1.371,goldWarm);
    B(x-.189,b+2.277,1.362,x+.181,b+2.551,1.641,[shell,aged,wood,paleGold][k]);
  }
  emitter(v(l+4.409,b+1.289,3.494),7.293,6.244,0xffd89c,4);
  // View over the entrance to the higher Aritzia glazing; a small
  // amount of the second storey is visible under the east connector.
  for(let j=0;j<6;j++){
    const x=l+(r-l)*j/6,u=l+(r-l)*(j+1)/6;
    pane(x,u,b+.079,4.322,13.908,frost);
    B(x-.051,b-.048,4.263,x+.059,b+.211,13.993,silver);
    B(x,b+.742,4.329,u,b+1.176,13.928,j%2?soft:aged);
  }
}
const cream=new M(0xe7ded0,.39),slateWarm=new M(0x81563a,.338),goldWarm=new M(0xe1bc84,.447);
function coffee(){
  const a=1556.923,b=eastDoor;
  const f=bay([a,north],[b,north]);
  const low=.202;
  f.box(0,.105,low,f.n,4.07,.433,wood);
  f.box(0,3.921,.41,f.n,4.217,3.884,star);
  f.box(0,.017,3.39,f.n,4.129,4.29,shadow);
  f.box(0,-.035,3.319,f.n,.103,3.395,bronze);
  f.box(0,.004,3.385,f.n,.241,3.969,star);
  f.box(0,.071,3.962,f.n,.343,4.355,washed);
  for(const x of [0,f.n-.147])f.box(x,.056,low,x+.148,4.138,3.808,teak);
  for(let j=0;j<11;j++){
    const x=.167+j*.974;
    f.box(x,1.54,.419,x+.967,2.417,1.277,teak);
    for(let k=0;k<5;k++)f.box(x+k*.18,1.51,.492,x+k*.18+.119,1.553,1.25,j%3===0?elm:wood);
    if(j===3||j===4)f.box(x,1.816,1.31,x+.947,2.161,1.721,steel);
    if(j<6){
      f.box(x,3.533,2.013,x+.934,3.819,2.947,black);
      for(let k=0;k<6;k++)f.box(x+.058,3.476,2.113+k*.124,x+.719-(k%3)*.091,3.539,2.129+k*.124,k%3?ivory:aged);
    }
    if(j%2===1){
      const p=f.p(x+.47,1.993,3.364);
      pole(p.x,p.y,2.742,3.423,.017,black,5);
      pole(p.x,p.y,2.531,2.786,.146,bronze,11);
      pole(p.x,p.y,2.511,2.538,.153,spot,11);
    }
  }
  f.box(.067,1.467,1.271,f.n-.196,2.464,1.354,cream);
  for(let k=0;k<13;k++){
    const x=f.p(6.327+k*.305,1.793,1.352);
    pole(x.x,x.y,1.353,1.475+(k%3)*.086,.067,ivory,8);
    pole(x.x,x.y,1.452+(k%3)*.086,1.484+(k%3)*.086,.071,black,8);
  }
  framing(a,b,north+.012,3.334,clear);
  span([a,north],[b,north],w=>type('STARBUCKS',w*.5,-.04,3.708,4.215,.272,white,2,.044));
}
function eastHall(){
  // Early walk shows temporary construction opposite the Swarovski
  // corner. The name on a near portal is obscured, so keep the cover.
  for(const [a,b,y,s]of [[1531.795,1556.923,north,1],[1538.729,eastDoor,south,-1]]){
    const l=y+(s>0?.061:-.269);
    B(a,l,.177,b,l+.221,4.368,s===1?soft:aged);
    B(a,l-.021,.237,b,l+.251,.398,joint);
    B(a,l-.079,3.716,b,l+.319,4.059,rail);
    for(let j=0;j<19;j++){
      const x=a+j*(b-a)/19;
      B(x,l-.014,.315,x+.019,l+.237,3.638,lip);
    }
    for(let j=0;j<3;j++){
      const x=a+2.013+j*7.297;
      B(x,l-.035,3.257,x+1.039,l+.286,3.325,steel);
      B(x,l-.038,3.238,x+1.036,l+.308,3.281,led);
    }
  }
  B(right,south-.095,4.217,eastDoor,north+.112,4.61,soft);
  for(let j=0;j<18;j++){
    const x=right+.268+j*1.979;
    B(x,south+.437,4.017,x+.074,north,4.356,bright);
    for(let k=0;k<6;k++){
      const y=south+.723+k*1.587;
      pole(x+.031,y,3.967,4.062,.035,spot,8);
    }
    if(j%4===2)emitter(v(x,linkY,3.938),5.191,6.437,0xffecd6,4);
  }
  B(right,south,4.578,eastDoor,north,5.124,lip);
  for(const [x,s]of [[1543.181,-1],[1561.542,1]]){
    span([x,linkY-s*2.363],[x,linkY+s*2.363],w=>{
      B(0,-.037,3.112,w,.044,3.576,gasket);
      for(const j of [.242,w-.244])B(j,-.014,3.573,j+.026,.028,4.239,steel);
      type(s===1?'James Street':'Yonge Street',1.163,-.049,3.355,1.56,.172,bright,1,.018);
      type('TTC',3.468,-.049,3.36,.522,.188,white,2,.018);
    });
  }
}
export function jamesDoors(){
  group('James Street and Yonge • vestibules and CF Patio doors');
  paving(westDoor,matEnd,mat);paving(matEnd,1501.471,mat);
  paving(1501.471,left,terrazzo);
  paving(right,1556.7,terrazzo,true);paving(1556.7,eastDoor,terrazzo,true);
  door(2);door(3);patioGates();
  boutiqueEast();westLight();
  group('James Street • Aritzia stone signs and the alo display');
  aritzia();
  group('Lower concourse • Swarovski, shutters and coffee counter');
  coffee();eastHall();
}

