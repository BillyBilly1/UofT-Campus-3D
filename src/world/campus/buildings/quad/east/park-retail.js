// 21 Wellesley W. Video 25, 1045–1073 s shows a black perforated
// shopfront wrapping the NW corner. The CBRE plan locates the six
// original leased bays and a separate long southern return of unit 6.
import { B,M,v,X,Y,Z,face,panel,quad,rod,tri,place,span,rect,plate,group,door,glazing,
 iron,zinc,lead,oak,cream,ash,brass,emitter,lamp } from '../../axis-north/fabric.js';
import { enamel,label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { northVR,vrCorner,vrSide,teaWest,teaCorner,teaSouth,laneRetail,bollards } from './park-site.js';
const raven=new M(0x191f25,.311),night=new M(0x141a20,.37912),navy=new M(0x27343b,.361);
const laminate=new M(0x434949,.313),line=new M(0x83909c,.461),pitch=new M(0x101b24,.0212);
const air=new M(0xb6c4c9,-8),smoked=new M(0x52606a,-7);
const signage=new M(0xd9e3e6,1.031),yellow=new M(0xffbb54,1.152);
const tea=new M(0x265335,.403),jade=new M(0x376548,.315),spruce=new M(0x134937,.377);
const counter=new M(0xb68f60,.0218),stone=new M(0xb3a48b,.0216),white=new M(0xdad5c8,.0212);
const dark=new M(0x47413a,.37938),cement=new M(0xb3b0a7,.0214),floor=.283,h=5.539;
function grid(w,doorAt=-1,shade=air,metal=raven){
  const a=doorAt-.924,b=doorAt+.924;
  for(const [l,r]of (doorAt>0?[[0,a],[b,w]]:[[0,w]])){
    if(r-l<.016)continue;
    panel(l,r,.056,floor+.111,h-.036,shade);
    B(l,-.026,floor,r,.091,floor+.169,metal);
    B(l,-.017,h-.187,r,.087,h,metal);
    const n=Math.max(1,Math.round((r-l)/1.671));
    for(let j=0;j<=n;j++){
      const x=l+(r-l)*j/n;
      B(x-.019,-.022,floor,x+.019,.114,h,metal);
      panel(x-.01,x+.009,-.027,1.021,4.617,laminate);
    }
  }
  if(doorAt<=0)return;
  panel(a,b,.057,2.997,h-.056,shade);
  B(a-.032,-.04,2.902,b+.028,.093,3.013,metal);
  B(a,-.363,.271,b,1.241,.307,laminate);
  door(doorAt,.031,.311,1.858,2.602,metal);
  for(const x of [a,b]){
    B(x-.063,-.073,.285,x+.066,.152,h,metal);
    B(x-.013,-.084,1.089,x+.012,-.043,2.296,lead);
  }
  B(a-.059,-.307,2.983,b+.062,.128,3.066,metal);
}
function glyph(c,y,z,w){
  const at=([x,h])=>v(c+x*w,y,z+h*w);
  for(const [a,b]of [
    [[-.182,.164],[0,.338]],[[0,.338],[.488,-.013]],
    [[.417,-.105],[0,-.361]],[[0,-.361],[-.464,-.027]],
  ]){
    const dx=b[0]-a[0],dz=b[1]-a[1],scale=.034/Math.hypot(dx,dz);
    const p=at(a),q=at(b),out=v(-dz*scale*w,0,dx*scale*w);
    quad(p.sub(out),q.sub(out),q.add(out),p.add(out),signage);
  }
}
// The matte wrap consists of two dotted wave fields. Each run follows
// the image through the corner instead of starting again at each pane.
function screenRun(w,u0,fit){
  const stops=[[0,.38,4.39],[6,.27,4.577],[10,.683,4.104],[13,1.404,3.717],[17,1.763,3.664],
    [21,.937,4.383],[27,.438,3.72],[34,.733,4.41],[40,1.381,4.773]];
  const interp=(u,i)=>{
    let k=1;
    while(k<stops.length-1&&u>stops[k][0])k++;
    const a=stops[k-1],b=stops[k],t=Math.min(1,(u-a[0])/(b[0]-a[0]));
    return a[i]+(b[i]-a[i])*t*t*(3-2*t);
  };
  for(let i=0;i<Math.ceil(w/.139);i++){
    const x=.039+i*.139;
    if(x>=w-.029)break;
    fit(dots,x,-.044,interp(u0+x,1),1,1,27);
    fit(dots,x,-.044,interp(u0+x,2),1,1,27);
  }
}
function dots(fine){
  if(!fine)return panel(-.044,.044,0,.296,.379,line);
  for(let j=0;j<8;j++){
    const r=.014+.018*Math.sin(j*Math.PI/7),h=.124*j;
    panel(-r,r,0,h-r,h+r,line);
  }
}
function sandbox(){
  group('韦尔斯利西街二十一号虚拟现实体验馆 · Sandbox VR Wellesley');
  // Keep the interior legible through the double door and around the
  // bottom of the vinyl band. Concealed tenant fit-out remains dark.
  plate([...northVR,...vrCorner.slice(1),vrSide[1],vrSide[2],[1480.365,-22.706]],.304,navy);
  B(1468.136,-22.703,.301,1480.46,-22.584,h,night);
  B(1480.241,-22.501,.29,1480.351,-6.147,h,night);
  B(1468.119,-22.717,.307,1471.381,-11.033,5.322,navy);
  for(const y of [-9.612,-13.416,-16.334,-19.133]){
    B(1470.091,y,4.679,1479.828,y+.138,4.741,signage);
    B(1470.152,y,4.741,1479.787,y+.129,h,pitch);
  }
  B(1473.424,-10.573,.284,1476.727,-9.691,1.342,navy);
  B(1473.38,-10.642,1.334,1476.794,-9.634,1.435,line);
  B(1473.422,-9.677,.373,1476.726,-9.629,.403,signage);
  for(const x of [1474.247,1475.807]){
    B(x-.03,-10.22,1.399,x+.032,-10.12,1.656,lead);
    B(x-.314,-10.286,1.586,x+.313,-10.207,1.931,laminate);
  }
  elevation(...northVR,(w,fit)=>{
    grid(w,3.825,smoked);
    B(.114,1.991,.321,2.634,2.172,2.376,night);
    B(.263,1.849,.357,.404,1.943,2.351,laminate);
    panel(0,2.859,.094,.481,4.766,night);
    panel(4.786,w,.097,.524,4.906,night);
    screenRun(w,0,fit);
    label('SANDBOX',1.231,-.072,1.063,2.48,.379,signage);
    label('VR',2.713,-.073,1.256,.369,.174,yellow);
    label('21',5.073,-.06,2.396,.411,.222,signage);
    glyph(6.982,-.091,2.186,3.191);
    B(2.746,-.198,2.994,4.947,.196,3.118,raven);
    for(const a of [2.871,4.792]){
      B(a-.093,-.111,.302,a+.096,.19,2.981,laminate);
      B(a-.017,-.118,.949,a+.018,-.109,2.113,signage);
    }
  });
  let start=8.811;
  for(let i=1;i<vrCorner.length;i++)elevation(vrCorner[i-1],vrCorner[i],(w,fit)=>{
    grid(w,-1,smoked);
    panel(0,w,.107,.493,4.987,night);
    screenRun(w,start,fit);
    start+=w;
  });
  for(const [x,y]of bollards.slice(0,2)){
    rod(v(x,y,.237),v(x,y,1.343),.073,new M(0xc99645,.324),8);
    rod(v(x,y,1.061),v(x,y,1.142),.077,signage,7);
  }
  elevation(vrSide[0],vrSide[1],w=>grid(w,-1,smoked));
  elevation(vrSide[1],vrSide[2],(w,fit)=>{
    grid(w,-1,smoked);
    panel(0,w,.087,.439,4.891,night);
    screenRun(w,start+.337,fit);
    label('IN HERE',1.534,-.076,1.473,2.452,.379,signage);
    glyph(w/2,-.083,2.144,2.818);
    label('REALITY',w-1.682,-.079,1.493,2.76,.377,signage);
  });
  emitter(v(1476.053,-7.664,2.847),3.773,.847,0xcfebff);
}
function retailShell(){
  // Parcel joints and round columns from the west-facing lease plan.
  // Unconfirmed units do not receive invented names or advertisements.
  for(const [i,access]of [[2,5.446],[3,4.243],[4,-1],[5,3.778]]){
    const length=i===2?8.438:i===5?6.823:7.876;
    span(vrSide[i],vrSide[i+1],w=>{
      grid(w,access,smoked);
      panel(0,w,length,.284,h,night);
      for(const x of [0,w])face(v(x,.186,.29),Y.scale(length),Z.scale(5.16),navy);
      B(0,.019,.274,w,length,.327,pitch);
      B(-.036,.212,5.094,w+.023,length,5.303,laminate);
      if(w>3.1){
        for(const t of [1.207,4.221])B(.418,t,4.831,w-.316,t+.102,4.903,signage);
        for(const x of [.481,w-.561])rod(v(x,.877,.329),v(x,.877,5.351),.288,cement,14);
      }
      if(i===2) {
        B(.912,2.571,.322,3.92,3.26,.729,raven);
        B(.977,2.621,.722,3.847,3.196,.809,laminate);
        for(const x of [1.733,2.887,4.062])B(x,4.173,.326,x+.102,7.443,4.327,navy);
      }
      if(i===3){
        B(1.887,3.014,.327,4.701,3.823,1.211,navy);
        B(1.923,2.898,1.196,4.689,3.871,1.281,line);
        B(2.057,4.673,.34,4.99,4.918,2.877,iron);
      }
      if(i===5) {
        B(6.41,1.614,.329,9.778,2.253,2.117,laminate);
        for(const y of [2.727,4.041,5.113])B(.218,y,.303,1.156,y+.073,2.327,gunmetal);
      }
    });
  }
}
const gunmetal=new M(0x404548,.393);
function cup(x,y,z,m){
  rod(v(x,y,z),v(x,y,z+.197),.056,m,9,.074);
  rod(v(x,y,z+.195),v(x,y,z+.222),.079,cream,9);
  rod(v(x,y,z+.217),v(x+.012,y,z+.32),.009,tea,5);
}
function teaBackBar(){
  B(1470.783,-56.407,.283,1471.478,-50.847,1.293,counter);
  B(1470.746,-56.449,1.271,1471.621,-50.831,1.363,stone);
  B(1470.724,-56.417,.918,1470.782,-50.872,.979,white);
  for(const y of [-55.727,-55.219,-54.713]){
    rod(v(1471.191,y,1.358),v(1471.191,y,1.472),.167,iron,10);
    rod(v(1471.191,y,1.412),v(1471.191,y,1.934),.157,brass,12);
    rod(v(1471.191,y,1.932),v(1471.191,y,1.967),.17,zinc,10);
    rod(v(1471.012,y,1.617),v(1471.099,y,1.617),.021,lead,6);
  }
  cup(1470.918,-54.058,1.367,enamel.amber);
  cup(1470.886,-53.746,1.367,jade);
  cup(1470.915,-53.343,1.367,counter);
  B(1470.983,-52.812,1.36,1471.188,-52.287,1.428,iron);
  B(1471.071,-52.721,1.421,1471.136,-52.379,1.722,gunmetal);
  B(1471.046,-52.676,1.484,1471.074,-52.425,1.685,line);
  span([1472.387,-50.963],[1472.42,-56.374],w=>{
    panel(0,w,0,.317,h,tea);
    for(const [n,a]of ['CHA YEN','THAI GREEN TEA','PANDAN'].entries()){
      const x=.922+n*1.776;
      B(x-.777,-.112,2.186,x+.778,.183,3.162,stone);
      panel(x-.743,x+.739,-.122,2.239,3.122,white);
      label(a,x,-.131,2.899,1.197,.111,spruce);
      for(const z of [2.737,2.599,2.452])panel(x-.527,x+.289,-.139,z,z+.017,tea);
    }
    B(.363,-.253,3.341,w-.398,-.143,3.393,lamp);
  });
}
function teaLight(x,y){
  rod(v(x,y,3.151),v(x,y,5.31),.014,lead,5);
  rod(v(x,y,3.041),v(x,y,3.317),.227,jade,11,.069);
  rod(v(x,y,3.012),v(x,y,3.045),.207,lamp,11);
}
function teaShop(){
  group('公园南端泰式茶铺 · Cha Payom and 21 Wellesley retail bays');
  retailShell();
  B(1468.361,-58.962,.235,1479.614,-51.078,.326,white);
  B(1466.12,-55.787,.245,1470.567,-51.113,.322,white);
  B(1465.861,-51.145,.283,1479.496,-51.04,5.482,dark);
  B(1479.319,-60.32,.278,1479.473,-51.111,5.497,dark);
  span(...teaWest,w=>{
    grid(w,2.262,air,spruce);
    B(.282,-.164,3.112,w-.209,.151,3.984,spruce);
    label('CHA PAYOM',w*.507,-.194,3.329,w-.977,.397,signage);
    B(.139,-.203,4.039,w-.133,-.044,4.133,brass);
  });
  for(let i=1;i<teaCorner.length;i++)span(teaCorner[i-1],teaCorner[i],w=>grid(w,-1,air,spruce));
  span(...teaSouth,w=>{
    grid(w,6.791,air,spruce);
    B(.379,.254,1.03,5.373,.744,1.104,counter);
    for(const x of [.592,1.666,2.74,3.814,4.888]){
      rod(v(x,1.167,.287),v(x,1.167,.701),.042,brass,7);
      rod(v(x,1.167,.704),v(x,1.167,.792),.229,counter,10);
      rod(v(x,1.167,.294),v(x,1.167,.341),.191,lap,10);
      if(x<1||x>4)B(x-.062,.316,.28,x+.062,.621,1.039,iron);
    }
    rod(v(2.598,-.033,3.475),v(2.598,-.117,3.475),.662,tea,24);
    label('CHA',2.598,-.13,3.514,.702,.21,white);
    label('PAYOM',2.598,-.13,3.216,.941,.19,white);
  });
  span(...laneRetail,w=>{
    grid(w,-1,smoked);
    B(.038,.392,.236,w-.024,3.927,.305,ash);
    panel(0,w,3.428,.286,h,navy);
    for(const x of [2.333,6.572,10.827,15.076]){
      rod(v(x,1.765,.312),v(x,1.765,5.488),.299,cement,14);
      B(x-.423,.332,4.036,x+.477,.944,4.099,cream);
    }
    B(3.781,-.412,.252,17.691,-.059,.661,cement);
    for(let x=4.112;x<17.62;x+=.742)B(x-.317,-.388,.662,x+.316,-.121,1.118,jade);
  });
  teaBackBar();
  for(const [x,y]of [[1468.166,-54.21],[1469.414,-57.766],[1473.894,-57.521]]){
    rod(v(x,y,.298),v(x,y,1.081),.076,brass,7);
    rod(v(x,y,1.014),v(x,y,1.074),.582,counter,14);
    for(const a of [-1,1]){
      const t=y+.866*a;
      B(x-.213,t-.191,.629,x+.212,t+.188,.727,counter);
      B(x-.206,t+.161*a-.036,.696,x+.213,t+.161*a+.018,1.069,tea);
      for(const u of [-.137,.137])B(x+u-.029,t-.014,.303,x+u+.03,t+.032,.651,iron);
    }
    teaLight(x,y);
  }
  emitter(v(1468.856,-53.429,2.831),4.926,.886,0xffdeb4);
  emitter(v(1471.673,-57.279,2.766),4.149,.947,0xffdaaa);
}
const lap=new M(0x767479,.374);
export function parkRetail(){
  sandbox();
  teaShop();
}
