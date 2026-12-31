// Rosalie Sharp Centre for Design. The legs share coordinates with their
// individual collision sockets. The tabletop, inclined enclosed exit stair,
// steel core and each elevation have separate geometry.
import {
  M,B,X,Y,Z,v,quad,tri,face,panel,place,group,span,emitter,rod,rodZ,
  beam,rim,rect,slab,tube,mix,div,pi,tau,text,frame,rainpipe,flasher,
  walnut,cedar,alloy,zinc,iron,black,brass,rubber,lead,ash,oak,cream,ivory,
  highGlass,clear,shield,lamp,stone,snow,sill,maple,granite,onyx,airUnit,
} from './craft.js';
import { pencils,tableAxis,tableOrigin,tableW as W,tableD as D,
  tableZ as z0,tableH as top } from './sharp-plan.js';
import { northMarks,eastMarks,southMarks,westMarks } from './sharp-survey.js';
const white = new M(0xe9e8e2,.441), seam=new M(0xaaaead,.368),jet=new M(0x151718,.371),
  alu=new M(0xcbd0cf,.471),coat=new M(0x3b4042,.483),cool=new M(0x2d393f,.37926),
  light=new M(0x776349,.37917),rail=new M(0x82888a,.396),soffitPaint=new M(0xdeddd5,.421),
  orange=new M(0xf26233,.396),blue=new M(0x087dbb,.445),green=new M(0x6ca850,.391),
  violet=new M(0x673387,.404),hot=new M(0xde2725,.438),lemon=new M(0xe8b716,.402),
  straw=new M(0xe5cb69,.417),porcelain=new M(0xf7f2e1,.415),
  core=new M(0x303238,.343),oxide=new M(0x981a1f,.425),
  display=new M(0x9db8bd,-7),asphalt=new M(0x747579,.0213),
  shell=new M(0xa7a9a5,.0214),tint=new M(0x6e959d,-7);
const paints=[straw,jet,lemon,blue,jet,jet,violet,jet,lemon,jet,hot,porcelain];
function foot(a,b,c,d,index){
  const dir=v(c-a,d-b,z0-.072).unit(),m=paints[index];
  const P=v(a,b,.143),Q=v(c,d,z0+.091);
  const f=s=>P.add(dir.scale(s));
  // Tubes are 0.85 m OD. Each end has a sleeve and seating plate. The
  // feet are angled to the real vectors rather than planted vertical.
  rodZ(a,b,.105,.289,.591,shell,20);
  rodZ(a,b,.282,.324,.528,coat,20);
  rod(f(.102),Q,.424,m,20);
  rod(f(.134),f(.341),.446,m,20,.438);
  rod(f(.331),f(.354),.453,rail,20);
  for(const station of [8.218,17.094]) {
    rod(f(station),f(station+.018),.429,m===jet?black:alu,18);
  }
  rod(Q.sub(dir.scale(.535)),Q,.449,m,20,.482);
  rodZ(c,d,z0-.105,z0+.093,.629,core,18);
  for(let j=0;j<10;j++){
    const f=tau*j/10;
    rodZ(a+.478*Math.cos(f),b+.478*Math.sin(f),.316,.361,.019,alloy,6);
  }
}
function inclinedExit(){
  // The centre line migrates 1.975 metres south for each metre of rise.
  // This is the red covered exit from the southern half, not a 13th leg.
  const at=(x,y,z)=>v(678.31+.0199*(z-21.18)+x,-1137.63-1.975*(z-21.18)+y,z);
  const a=13.42,b=z0+.11;
  const ring=z=>[at(-1.252,-3.651,z),at(1.252,-3.651,z),at(1.252,3.651,z),at(-1.252,3.651,z)];
  const p=ring(a),q=ring(b);
  quad(p[0],p[1],q[1],q[0],hot);quad(p[1],p[2],q[2],q[1],hot);
  quad(p[2],p[3],q[3],q[2],oxide);quad(p[3],p[0],q[0],q[3],hot);
  for(let i=0;i<4;i++)beam(p[i],q[i],.071,.074,oxide,X);
  for(let j=0;j<63;j++){
    const t=div(j,63,a,b);
    const y=ring(t);
    for(let i of [0,1,3]){
      const k=(i+1)%4;
      beam(y[i],y[k],.027,.028,i===0?hot:oxide,Z);
    }
  }
}
function centralCore(){
  const p=[[671.218,-1102.084],[679.45,-1101.993],[679.324,-1090.6],[671.097,-1090.691]];
  slab(p,9.836,z0+.036,core,core);
  for(let i=0;i<4;i++)span(p[i],p[(i+1)%4],w=>{
    for(let j=0;j<64;j++){
      const z=12.054+j*.217;
      B(0,-.064,z,w,.077,z+.047,j%3===1?coat:jet);
    }
    for(let j=0;j<=4;j++)B(w*j/4-.044,-.088,12.033,w*j/4+.041,.014,z0,black);
    if(i===1){
      frame(3.041,8.281,-.127,17.116,23.711,.113,.195,jet);
      B(3.159,-.096,17.228,8.153,-.071,23.579,cool);
      panel(3.16,8.158,-.131,17.229,23.588,display);
      for(let j=1;j<5;j++)B(3.152+.998*j,-.171,17.183,3.237+.998*j,-.092,23.674,black);
      for(let j=0;j<4;j++)B(3.086,-.177,18.246+j*1.43,8.248,-.09,18.338+j*1.43,black);
    }
  });
  B(673.941,-1127.921,13.611,682.061,-1100.893,15.06,core);
  B(674.061,-1127.913,15.051,681.974,-1119.788,17.973,core);
  for(let j=0;j<14;j++)B(673.994,-1127.996,15.078+j*.199,682.033,-1127.914,15.124+j*.199,jet);
}
function glazedOpening([a,z,b,h],index,side){
  const colour=[lemon,orange,hot,lemon,straw,blue,green,orange][(index+side*3)%8];
  const w=b-a,d=2.712+(index%3)*.223;
  // Display tint is independent of the coloured reveal. A folded frame,
  // work ledge, adjustable blind and a real back surface sit behind it.
  for(const [x,u] of [[a,a+.055],[b-.058,b]])B(x,-.023,z,u,.453,h,jet);
  B(a,-.03,z,b,.459,z+.061,jet);B(a,-.031,h-.061,b,.473,h,jet);
  const l=a+.055,r=b-.058;
  B(l,.026,z+.061,l+.03,.455,h-.051,colour);
  B(r-.03,.026,z+.059,r,.452,h-.052,colour);
  B(l,.037,z+.058,r,.446,z+.108,colour);
  B(l,.037,h-.124,r,.446,h-.057,colour);
  frame(l+.022,r-.023,.281,z+.092,h-.096,.032,.093,alloy);
  panel(l+.048,r-.043,.325,z+.126,h-.126,index%5===2?tint:display);
  panel(l,r,d,z,h,index%3===0?light:cool);
  for(let x of [l,r])face(v(x,.379,z),Y.scale(d-.378),Z.scale(h-z),index%4===1?ivory:coat);
  B(l,.364,z-.023,r,d,z+.071,index%2?oak:lead);
  B(l,.401,h-.058,r,d,h+.07,alu);
  if(index%3===2){
    B(l+.022,.612,h-.443,r-.041,.653,h-.093,cream);
    B(l+.008,.583,h-.462,r-.019,.668,h-.423,zinc);
  }
  if(w>1.115&&index%2===0){
    B(l+.035,1.019,z+.087,r-.034,1.641,z+.194,maple);
    B(l+.241,1.192,z+.172,l+.575,1.382,z+.278,ivory);
    B(l+.161,1.566,h-.166,r-.122,1.786,h-.109,lamp);
  }
}
// Compact rows of additional dark folded panels counted on the short ends
// and distributed on the longer sides. These are a fit to the photographic
// rhythm. The survey marks above take precedence at every intersection.
const fills=[
  [[1,6,9,15,22,28,31,37],[4,11,13,20,23,30,32,38],[7,10,18,26,29,34],[2,5,13,17,23,27,32,36],
   [3,12,16,24,28,35,39],[4,9,13,15,22,26,31,33],[6,10,14,18,25,32,37],[1,4,8,11,15,23,29,34,39],
   [2,6,13,19,21,27,31,36],[5,10,14,22,24,33,38],[3,8,15,18,23,26,30,35],[2,5,11,14,20,28,34,39],
   [6,10,13,17,24,28,32,36],[1,5,8,12,18,23,26,31,38]],
  [[3,9,14,22,25,29,33,39],[2,7,12,16,18,24,31,35],[1,5,10,19,23,28,34,37],
   [4,8,14,16,21,27,29,36],[2,6,11,17,24,26,32,39],[3,7,9,15,20,27,31,35,37],
   [1,6,12,17,22,25,30,34],[4,8,11,15,19,26,28,36],[3,7,13,16,23,27,32,35,39],
   [2,5,9,14,18,24,28,33,37],[1,4,10,15,21,25,31,35],[3,8,13,17,19,24,28,32,36],
   [7,11,14,22,27,31,34,38],[2,4,9,13,17,23,29,32,38]],
];
function splitIntervals(a,b,spans,emit){
  let current=a;
  for(const [l,r] of spans.sort((p,q)=>p[0]-q[0])){
    if(l>current+.004)emit(current,l);
    current=Math.max(current,r);
  }
  if(b>current+.004)emit(current,b);
}
function pixelWall(w,marks,side) {
  const short=side%2===0;
  const openings=marks.filter(([a,z,b,h])=>b-a>=1.033&&h-z>=.93&&
    ((z>=27.28&&z<30.09)||(z>=32.84&&z<34.87)));
  const strips=[...new Set([z0,top,...openings.flatMap(([a,z,b,h])=>[z+.021,h-.026])])].sort((a,b)=>a-b);
  for(let j=1;j<strips.length;j++){
    const h=strips[j],z=strips[j-1];
    const spans=openings.filter(p=>p[1]+.022<=h&&p[3]-.027>=z).map(p=>[p[0]+.027,p[2]-.027]);
    splitIntervals(0,w,spans,(a,b)=>panel(a,b,0,z,h,white));
  }
  for(let i=0;i<marks.length;i++){
    const p=marks[i];
    if(openings.includes(p))glazedOpening(p,i,side);
    else panel(p[0],p[2],-.022,p[1],p[3],jet);
  }
  for(let x=.053;x<w;x+=.127){
    const spans=openings.filter(p=>p[0]-.01<x&&p[2]+.01>x).map(p=>[p[1],p[3]]);
    splitIntervals(z0,top,spans,(z,h)=>panel(x,x+.01,-.008,z,h,seam));
  }
  const pixels=[];
  for(let j=0;j<14;j++){
    for(let k=0;k<(short?1:3);k++){
      const row=fills[(Math.floor(side/2)+k)%2][(j+k*5)%14];
      for(const slot of row){
        const u=(slot+40*k)*(short?.772:.743),y=z0+.764*j;
        const width=(slot*3+2*j+k)%11===3?1.459:.727;
        if(u+width>w||y+.727>top)continue;
        if(marks.some(([l,z,r,h])=>l<u+width+.016&&r>u-.016&&z<y+.746&&h>y-.011))continue;
        panel(u,u+width,-.027,y+.018,y+.736,jet);
        pixels.push([u,y]);
      }
    }
  }
  B(-.024,-.021,z0-.036,w+.025,.167,z0+.044,alu);
  B(-.044,-.053,top-.101,w+.04,.189,top+.037,white);
  B(0,.027,top-.141,w,.511,top+.034,alu);
  B(0,.079,z0+.031,w,.581,z0+.216,core);
}
function walls() {
  const p=rect(0,0,W,D);
  for(const [j,id] of [[0,2],[1,1],[2,0],[3,3]])
    span(p[j],p[(j+1)%4],w=>pixelWall(w,[northMarks,eastMarks,southMarks,westMarks][id],id));
}
function underside(){
  face(v(0,D,z0),X.scale(W),Y.scale(-D),soffitPaint);
  // Row counts match the panel pitch, including half-size blacks and a
  // few two-pixel pairs. Positions behind beams remain uncertain.
  for(let j=0;j<110;j++){
    const y=.153+j*.767;
    for(let slot of fills[Math.floor(j/14)%2][j%14]){
      const x=(slot+(j%5===4?.5:0))*.758;
      const big=(slot+j*3)%17===5;
      const w=big?1.498:.734;
      if(x+w>W||y+w>D||big&&slot>37)continue;
      face(v(x,y+w,z0-.026-(big?.003:0)),X.scale(w),Y.scale(-w),jet);
    }
  }
  for(let j=0;j<657;j++) {
    const y=(j+.5)*D/657;
    face(v(0,y,z0-.012),X.scale(W),Y.scale(-.012),seam);
  }
}
export function tabletop(){
  group('OCAD / twelve steel pencils · surveyed axes, sockets and sleeves');
  pencils.forEach((p,i)=>foot(...p,i));
  group('OCAD / south red diagonal exit, graphite core');
  inclinedExit();centralCore();
  group('OCAD / Sharp Centre · aluminium and individually recessed apertures');
  place(v(...tableOrigin),v(...tableAxis),walls);
  group('OCAD / rail ceiling over Butterfield Park');
  place(v(...tableOrigin),v(...tableAxis),underside);
  group('OCAD / Sharp Centre · stepped roofs and branch ducts');
  place(v(...tableOrigin),v(...tableAxis),roofscape);
}

// The runs jog to clear the central lift overrun. The plan follows the
// outer insulated trunk and its two separate service rings on the City
// orthophoto. The foil seams run normal to each section, including elbows.
function roofscape(){
  const z=top-.155,roofPaint=new M(0xbab5ac,.0213),flashing=new M(0x747879,.446);
  B(.25,.24,z-.16,W-.235,D-.248,z,roofPaint);
  rim(rect(.188,.188,W-.188,D-.188),z,top+.061,.259,alu);
  for(let side of [.348,W-.348]){
    for(let j=0;j<21;j++){
      const y=div(j+.5,21,1,D-1);
      B(side-.163,y-.215,z,side+.166,y+.222,z+.245,flashing);
      rodZ(side,y,z+.212,z+.352,.076,alloy,7);
    }
  }
  // Recessed access hatch and dark lift room.
  B(7.817,58.675,z,16.231,70.481,top+1.095,jet);
  B(7.68,58.541,top+1.058,16.35,70.589,top+1.189,coat);
  rim(rect(7.753,58.625,16.259,70.518),top+1.147,top+1.307,.141,alu);
  B(10.017,62.351,top+1.169,11.763,64.212,top+1.315,white);
  B(10.102,62.435,top+1.294,11.689,64.135,top+1.349,rail);
  // North-side air handlers are solid white top covers. Two small
  // round vents flank a stepped transition. The pair of rows between
  // these covers and the north coping are individually supported pads.
  for(let [a,b,x] of [[9.076,15.611,14.919],[18.962,25.347,19.793]]){
    B(a+.079,77.413,z+.105,b-.078,79.072,z+1.031,alu);
    B(a,77.351,z+1.026,b,79.138,z+1.174,white);
    for(let k=0;k<9;k++)B(a+.12,77.391,z+.204+.077*k,b-.096,77.473,z+.245+.077*k,seam);
    for(let u of [a+.252,b-.249])B(u-.067,77.407,z,u+.068,79.133,z+.124,rail);
    rodZ(x,78.372,z+1.171,z+1.279,.314,rail,14);
    rodZ(x,78.372,z+1.269,z+1.311,.245,jet,14);
    for(let y of [-.132,0,.132])B(x-.19,78.36+y,z+1.307,x+.198,78.39+y,z+1.333,alu);
  }
  for(let k=0;k<6;k++)for(let y of [80.827,83.298]){
    const x=17.184+2.583*k;
    B(x-.332,y-.333,z,x+.331,y+.337,z+.137,rail);
    B(x-.212,y-.229,z+.134,x+.218,y+.222,z+.218,alu);
    B(x-.142,y-.142,z+.214,x+.139,y+.143,z+.266,white);
  }
  const at=(x,y)=>v(x,y,z+.914);
  const run=[at(15.514,78.49),at(16.732,78.49),at(17.547,77.994),at(19.139,77.994)];
  for(let i=1;i<run.length;i++)beam(run[i-1],run[i],.409,.893,alu,Z);
  B(25.274,78.314,z+.751,26.533,78.726,z+1.134,white);
  for(const [x,y,w,d,h,n] of [
    [25.318,66.228,2.095,7.298,1.394,1],[22.634,60.184,2.134,3.238,1.021,1],
    [18.412,59.911,2.381,5.358,1.44,1],[4.277,56.631,1.588,4.076,1.305,1],
    [17.633,46.451,1.799,3.317,.996,1],[8.982,38.167,4.747,2.142,1.107,2],
    [11.163,24.781,2.75,4.184,1.339,1],[3.974,18.168,6.618,1.882,1.088,3],
    [18.634,19.696,6.052,1.694,.891,3],[3.102,10.033,6.383,1.996,1.143,3],
    [11.386,13.414,1.872,2.411,.973,1],[10.929,3.849,2.341,2.167,.999,1],
  ])airUnit(x,y,z,w,d,h,n,white);
  const duct=(pts,w=.743,h=.651,offset=.392)=>{
    for(let i=1;i<pts.length;i++){
      const [x,y]=pts[i-1],[a,b]=pts[i];
      const start=v(x,y,z+offset+h*.5),end=v(a,b,start.z),axis=end.sub(start).unit();
      const cross=v(-axis.y,axis.x,0),len=end.sub(start).len();
      beam(start.sub(axis.scale(.18)),end.add(axis.scale(.18)),h,w+.007,white,Z);
      for(let j=0;j<=Math.floor(len/1.348);j++){
        const p=start.add(axis.scale(j*1.348));
        beam(p.sub(axis.scale(.032)),p.add(axis.scale(.033)),h+.051,w+.067,alu,Z);
        if(j%2===0){
          const e=p.sub(Z.scale(h*.5+.041));
          beam(e.add(cross.scale(w*.71)),e.sub(cross.scale(w*.71)),.093,.194,rail,Z);
          for(const sign of [-1,1]){
            const l=e.add(cross.scale(w*.617*sign));
            rodZ(l.x,l.y,z,e.z,.049,coat,6);
          }
        }
      }
    }
  };
  duct([[3.841,73.546],[10.116,73.546],[10.116,70.395]],1.243);
  duct([[3.84,65.839],[4.891,65.839],[4.891,62.396],[5.148,62.396],[5.148,59.511]]);
  duct([[5.151,58.124],[6.781,58.124],[6.781,56.091],[16.472,56.091],[16.472,58.892]],.402,.392);
  duct([[18.435,71.591],[20.125,71.591],[20.125,68.45]]);
  duct([[19.243,60.646],[17.125,60.646],[17.125,43.689],[26.751,43.689],[26.751,48.216]]);
  duct([[13.459,57.057],[17.091,57.057]],.486,.492);
  duct([[18.738,52.399],[20.135,52.399],[20.135,49.114]]);
  duct([[13.155,49.389],[14.082,49.389],[14.082,44.173],[16.999,44.173]],1.079);
  duct([[2.585,43.931],[5.373,41.883],[8.501,41.883]],.978,.777);
  duct([[13.525,35.629],[13.525,31.599],[3.538,31.599],[3.538,29.449]],.431,.357);
  duct([[12.517,28.526],[12.517,30.562],[19.747,30.562],[19.747,29.842],[24.699,29.842],[24.699,32.343]],.447,.367);
  duct([[16.909,25.632],[16.909,18.854],[12.255,18.854],[12.255,14.955]],1.063);
  duct([[19.232,29.942],[19.232,10.967],[15.334,10.967],[15.334,4.554],[17.468,4.554],[17.468,7.107],[21.915,7.107],[21.915,8.336]],.821);
  duct([[6.476,31.626],[6.476,22.692],[3.517,22.692],[3.517,13.108],[9.137,13.108],[9.137,4.792],[12.036,4.792]],.271,.264);
  for(const [x,y] of [[5.199,79.562],[3.467,71.874],[15.128,75.016],[24.319,54.423],[21.331,49.665],
    [3.894,31.491],[18.457,35.986],[24.991,9.135],[28.919,18.611],[12.956,8.777],[14.276,41.338]])
    flasher(x,y,z,z+.589,.198,rail);
}
