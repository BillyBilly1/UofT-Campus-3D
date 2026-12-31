// Baldwin Street, south side. The two halves of the pointed gable are
// one roof. Photo references MLS C12187594 and C4877151. Dimensions of
// the inset returns, stock behind glazing and joinery are estimates.
import {B,v,M,rod,quad,tri,pipe,under,side,paint,wall,cream,iron,brass,
  lead,zinc,ash,limestone,shadow,satin,glass,maple,fir,tar,glow,ink,
  ellipse,ring,line,ledge,arc,door,casing,panel,sash,gable,place} from './market-joinery.js';
const muted=new M(0x965b50,.0215), plum=new M(0xa04b66,.0215),
  maroon=new M(0x78363e,.0215), dark=new M(0x502e29,.218),
  teal=new M(0x107c62,.242), faded=new M(0x905b64,.272), white=paint.white;

function upright(x,y,t,ornate){
  const c=ornate?cream:white;
  pipe(x,y,.153,t,.069,c,8);
  B(x-.089,y-.087,.156,x+.089,y+.087,.781,c);
  for(const [z,w] of [[.754,.121],[.861,.097],[t-.355,.089],[t-.179,.103],[t-.096,.133]])
    B(x-w,y-w,z,x+w,y+w,z+.074,c);
  if(ornate)for(const s of [-1,1]){
    rod(v(x,y,t-.221),v(x+s*.316,y,t+.031),.044,cream,5);
    ring(x+s*.179,y-.034,t-.093,.072,.072,cream,.027,9);
  }
}
function hip(l,r,front,back,z,rise,roof){
  const p=v(l,front,z),q=v(r,front,z),s=v(r,back,z),t=v(l,back,z);
  const a=v(l+rise,back,z+rise),b=v(r-rise,back,z+rise);
  quad(p,q,b,a,roof);tri(p,a,t,roof);tri(q,s,b,roof);
  quad(t,a,b,s,wall.brown);
  for(const [x,y] of [[p,a],[q,b],[a,b]])rod(x,y,.031,roof,4);
}
function backHip(l,r,front,back,z,rise,m){
  const sides=Math.min((r-l)*.372,(back-front)*.394);
  const p=v(l,front,z),q=v(r,front,z),s=v(r,back,z),t=v(l,back,z);
  const a=v(l+sides,(front+back)/2,z+rise),b=v(r-sides,(front+back)/2,z+rise);
  quad(p,q,b,a,m);tri(q,s,b,m);quad(s,t,a,b,m);tri(t,p,a,m);
  for(const [x,y] of [[p,a],[q,b],[a,b],[t,a],[s,b]])rod(x,y,.034,lead,4);
}
function bay(l,r,z,skin,trim,left){
  const y=-1.182;
  // Straight projecting box with a sidelight facing the adjoining porch.
  const at=left?r:l;
  side(left?l:r,y,0,0,z,skin,left);
  side(at,y,y+.246,0,z,skin,!left);
  side(at,y+.831,0,0,z,skin,!left);
  side(at,y+.246,y+.831,0,.811,skin,!left);
  side(at,y+.246,y+.831,2.881,z,skin,!left);
  side(at,y+.246,y+.831,.811,2.881,glass,!left);
  // A return to the back of the jamb on all four sides. Keep the
  // revealed corner inside the solid pier beside the forward-facing sash.
  const sign=left?-1:1,backing=at+sign*(left?.553:.449);
  const lo=Math.min(at,backing),hi=Math.max(at,backing),f=y+.246,t=y+.831;
  side(backing,f,t,.811,2.881,left?ash:fir,!left);
  quad(v(hi,f,.811),v(lo,f,.811),v(lo,f,2.881),v(hi,f,2.881),trim);
  panel(lo,hi,t,.811,2.881,trim);
  under(lo,hi,f,t,.811,limestone);
  under(lo,hi,f,t,2.881,trim,true);
  if(!left){
    // Half-drawn shade and its lower bead, behind the porch glazing.
    B(at+.172,f+.021,2.818,at+.256,t-.024,2.884,brass);
    side(at+.191,f+.037,t-.042,2.378,2.84,cream,true);
    rod(v(at+.191,f+.036,2.378),v(at+.191,t-.04,2.378),.018,ash,6);
  }
  for(const k of [y+.236,y+.831])B(at-.037,k-.037,.761,at+.037,k+.037,2.962,trim);
  for(const h of [.761,1.593,2.86])B(at-.042,y+.213,h,at+.042,y+.869,h+.067,trim);
  const mid=(l+r)*.5, half=Math.min(.93,(r-l)*.414);
  place(v(0,y,0),v(1,0,0),()=>{
    panel(l,mid-half,0,0,z,skin);panel(mid+half,r,0,0,z,skin);
    sash(mid-half,mid+half,0,z,skin,'a',trim,trim);
    arc(mid,-.092,z*.838-.206,.565,.184,.048,trim,11);
    if(left)B(mid-.022,.037,.769,mid+.022,.134,1.778,trim);
  });
  B(l-.046,y-.13,z-.079,r+.051,.012,z+.041,trim);
  hip(l-.051,r+.042,y-.121,-.015,z+.041,.382,faded);
}
function sharedGable(x,z){
  gable(x-1.688,x+1.688,z,2.311,plum,cream,'plain',3.764);
  const c=x;
  B(c-.344,-.162,z+.086,c+.344,-.079,z+.207,white);
  panel(c-.273,c+.273,-.109,z+.174,z+.964,cream);
  tri(v(c-.273,-.109,z+.964),v(c+.273,-.109,z+.964),v(c,-.109,z+1.304),cream);
  for(let i=0;i<14;i++){
    const h=z+.201+i*.072,p=Math.min(.259,(z+1.298-h)*.725);
    B(c-p,-.139,h,c+p,-.11,h+.043,white);
  }
  for(let i=0;i<12;i++){
    const k=.164+i*.12;
    ring(c+k,-.186,z+1.965-k*1.369,.081,.084,cream,.031,10);
  }
}
export function twins(e,h){
  const {l,r,a,b,x,no}=e,left=no==='99',skin=left?muted:plum,
    trim=left?dark:white,cap=left?teal:paint.maroon,mid=left?r:l;
  const z=3.61,j=left?l+2.619:r-2.041;
  const k=left?l+2.974:r-2.844;
  door(e,2.973,cream,true,left?paint.bottle:white);
  panel(l,a,0,0,z,skin);panel(b,r,0,0,z,skin);
  panel(a,b,0,2.973,z,skin);
  arc(x,-.069,2.883,.508,.143,.048,cream,11);
  bay(left?l+.133:j,left?j:r-.131,z,skin,trim,left);
  sash(l,k,z,h,skin,'a',trim,trim);
  sash(k,r,z,h,skin,'a',trim,trim);
  if(left){
    for(const c of [(l+k)/2,(k+r)/2])B(c-.021,.035,4.448,c+.021,.132,5.452,dark);
    sharedGable(mid,h);
  }
  const tail=left?l:mid+1.631, end=left?mid-1.63:r;
  ledge(tail,end,.159,h-.176,.167,cream);
  ledge(tail,end,.189,h-.015,.063,cap);
  B(l+.027,-1.329,.107,r-.029,.014,.161,limestone);
  const p=left?j:l,q=left?r:j,front=-1.202;
  B(p,-1.313,z-.112,q,.018,z+.028,tar);
  B(p,-1.342,z-.136,q,-1.255,z-.032,cream);
  B(p,-1.365,z-.018,q,-1.252,z+.049,cap);
  B(p,front-.047,z-.537,q,front+.047,z-.459,cream);
  for(let i=1;i<=11;i++){
    const c=p+(q-p)*i/12;
    pipe(c,front,z-.479,z-.079,.014,cream,5);
    rod(v(c,front,z-.394),v(c,front,z-.296),.043,cream,6,.022);
  }
  upright(left?j+.066:j-.066,front,z-.471,true);
  if(left)upright(mid,front,z-.471,true);
  const rail=left?x-.882:x+.641,u=left?j:rail,t=left?rail:j;
  upright(rail,front,z-.471,true);
  B(u,front-.046,.909,t,front+.046,.977,cap);
  for(let c=u+.103;c<t-.048;c+=.157)pipe(c,front,.177,.928,.021,cream,5);
  if(!left){
    // The old downpipe and two wall clips ran across the eastern
    // sash. Collect on the central brick pier and discharge to the
    // porch roof, clear of both sills. Lower services are inferred.
    pipe(k,-.109,z-.015,h-.092,.041,paint.maroon,8);
    rod(v(k,-.109,h-.1),v(k,-.174,h-.03),.044,paint.maroon,8);
    for(const t of [4.01,5.847,7.33])B(k-.064,-.161,t,k+.065,.019,t+.032,iron);
    for(const t of [z+.068,h-.237])pipe(k,-.109,t,t+.039,.049,iron,8);
    B(l+.031,-.011,.159,a-.052,.019,.418,limestone);
    B(l+.029,-.017,.414,a-.048,.023,.458,cream);
    // Flush service panel, short conduit and an under-soffit light.
    const u=a-.458;
    B(u-.236,-.013,1.078,u+.224,.013,1.346,lead);
    B(u-.242,-.022,1.289,u+.229,-.011,1.359,iron);
    panel(u-.173,u+.161,-.016,1.216,1.248,ink);
    for(const t of [1.124,1.306])ellipse(u+.181,-.024,t,.019,.021,brass,7);
    pipe(l+.183,-.009,.427,3.501,.011,maroon,6);
    for(const t of [.516,1.852,3.212])B(l+.161,-.023,t,l+.203,.004,t+.028,iron);
    B(u-.093,-.371,3.444,u+.094,-.173,3.512,iron);
    pipe(u,-.276,3.325,3.459,.072,glow,8);
    pipe(u,-.276,3.309,3.331,.085,brass,8);
    // Shallow vestibule behind the half-glazed door. The trim and
    // transom sit entirely behind the recessed leaf and its hardware.
    const d=e.d+1.544;
    B(a+.061,d-.047,.111,b-.087,d+.029,2.323,muted);
    casing(a+.084,b-.117,d-.053,.19,2.292,cream,.047);
    casing(a+.162,b-.19,d-.054,.384,1.12,fir,.031);
    casing(a+.162,b-.19,d-.054,1.235,2.172,fir,.031);
    B(b-.249,d-.107,.985,b-.211,d-.041,1.173,brass);
    B(a-.003,e.d+.813,2.713,a+.111,e.d+.998,2.766,iron);
    B(a+.006,e.d+.829,2.753,a+.097,e.d+.982,2.895,glow);
  }
  // Paired rear ridges read separately from the front gable.
  backHip(l+.018,r-.019,.103,8.219,h,1.483,tar);
}
// Distinct plank fascia over the narrow porch and green downspout.
export function timberPorch(e,h){
  const {l,r,a,b}=e,z=3.452;
  door(e,2.791,cream,true,white);
  panel(b,r,0,0,z,maroon);
  panel(a,b,0,2.791,z,maroon);
  const mid=l+(a-l)*.589;
  // Two independent rooms. Depth is limited by the narrower sash.
  const desk=(l+mid)/2,reading=(mid+a)/2;
  B(desk-.539,.452,.758,desk+.512,1.042,1.118,fir);
  B(desk-.571,.398,1.114,desk+.559,1.084,1.159,maple);
  for(let j=0;j<5;j++){
    const x=desk-.474+j*.094;
    B(x,.593,1.159,x+.079,.908,1.414+.044*(j%3),[paint.wine,ash,cream][j%3]);
  }
  pipe(desk+.291,.657,1.159,1.674,.017,brass,6);
  rod(v(desk+.291,.657,1.55),v(desk+.291,.657,1.771),.139,glow,8,.093);
  for(const z of [2.123,2.209,2.295,2.381,2.467,2.553])B(reading-.339,.339,z,reading+.345,.418,z+.042,cream);
  B(reading-.313,.353,.756,reading+.297,.539,.921,maroon);
  for(const dx of [-.142,.063,.171])rod(v(reading+dx,.444,.921),v(reading+dx+.061,.472,1.27+dx),.044,paint.spruce,7,.013);
  sash(l,mid,0,z,maroon,'w',white,cream);
  sash(mid,a,0,z,maroon,'a',cream,cream);
  sash(l,mid,z,h,maroon,'a',white,cream);
  sash(mid,r,z,h,wall.ox,'a',white,cream);
  B(l+.026,-1.568,.093,r-.044,.012,.162,limestone);
  hip(l+.027,r-.041,-1.603,.021,z,.526,tar);
  under(l+.034,r-.042,-1.605,.017,z,cream,true);
  B(l+.031,-1.587,z-.323,r-.041,-1.497,z,maple);
  for(let x=l+.048;x<r-.119;x+=.118)panel(x,x+.013,-1.592,z-.322,z,fir);
  B(l+.02,-1.636,z-.037,r-.031,-1.521,z+.052,teal);
  for(const x of [l+.182,r-.132])upright(x,-1.421,z-.274,false);
  for(const x of [l+.193,a-.216])B(x-.056,-1.488,.16,x+.056,-1.37,1.071,white);
  for(const k of [.26,1.053])B(l+.093,-1.519,k,a-.193,-1.389,k+.07,teal);
  for(let c=l+.262;c<a-.283;c+=.129)pipe(c,-1.447,.323,1.067,.019,white,5);
  pipe(mid,-.082,.154,h,.044,teal,7);
  ledge(l,r,.207,h-.163,.186,cream);
  backHip(l+.059,r-.06,.026,8.751,h,1.517,tar);
}
// Roof silhouette from the 2025 orthophoto. The two south-facing
// pairs have opposing hips with narrower wings extending north.
import {marketLots} from './market-perimeter.js';
export function roofWings(no,h){
  const i={'100':10,'96':15,'92':19,'105':5}[no];
  if(i===undefined)return;
  const ring=marketLots[no==='105'?140913:140912][1];
  const [x,y]=ring[i],[u,t]=ring[i+1];
  const w=Math.hypot(u-x,t-y), a=(u-x)/w, b=(t-y)/w;
  // The host frontage is already in its local wall frame. Express
  // the survey ridges in the original world coordinates.
  place(v(-x*a-y*b,x*b-y*a,0),v(a,-b,0),()=>ridges(no,h));
}
function ridges(no,h){
  if(no==='100'){
    backHip(313.738,324.65,-727.887,-718.037,h,1.932,tar);
    backHip(313.759,318.194,-718.2,-711.123,h,1.172,ash);
    backHip(320.868,324.755,-718.108,-711.19,h,1.188,tar);
  }
  if(no==='96'){
    backHip(324.781,333.353,-727.773,-718.038,h,1.684,wall.brown);
    backHip(324.858,328.936,-718.092,-711.141,h,1.17,wall.brown);
  }
  if(no==='92'){
    backHip(333.467,340.722,-727.191,-718.061,h,1.653,tar);
    backHip(331.628,339.574,-718.081,-711.178,h,1.227,tar);
  }
  if(no==='105'){
    backHip(314.032,325.362,-761.07,-752.244,h,1.346,tar);
    backHip(314.019,320.308,-768.759,-761.139,h,1.207,tar);
    backHip(320.603,325.214,-769.831,-761.124,h,1.263,ash);
  }
}
