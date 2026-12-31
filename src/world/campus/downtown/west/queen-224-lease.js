// 228 Queen West. In the 2026-05-02 record the former restaurant is
// closed and the glass on both sides of the recessed door is papered.
import {B,M,v,X,Y,Z,place,div,rodZ,rod,frame,panel,quad,tri,tube,beam,
  alloy,lead,zinc,ash,black,clear,ivory,bronze,onyx,brass,snow,stone,text,
  fittedDoor,rainpipe} from './craft.js';
import {sash,coke,sideGlazing,paleLight,ink,red,tin} from './queen-joinery.js';
import {lowercase} from './queen-type.js';
const stucco=new M(0x4c4543,.0214),head=new M(0x565155,.0213),
  east=new M(0x696060,.0215),brick=new M(0x614037,.0215),crown=new M(0x928678,.0212),
  tile=new M(0x854d3a,.0212),mortar=new M(0x5b4741,.0213),iron=new M(0x25232a,.412),
  steel=new M(0x969091,.46),glaze=new M(0x9baaaa,-6.7),kraft=new M(0xc6b291,.0218),
  folds=[0xc0ab8d,0xd3c5ac,0xcaba9d,0xc4b390].map(c=>new M(c,.0218)),
  forest=new M(0x243436,.0218),white=new M(0xe2dfd8,.0212),russet=new M(0x853734,.405);
function papered(x,a,t,z,h){
  sideGlazing(x,a,t,z,h,steel,1,0,clear);
  B(x+.012,t+.208,z+.026,a-.013,t+.278,h-.021,kraft);
  // Taped sheets tightened against the frame with shallow diagonal folds.
  const point=(j,k,n)=>{
    const x0=div(j,n,x+.021,a-.028);
    return v(x0+(j&&j<n?.057*Math.cos(12.57*x0+k*6.91):0),
      t+.16+.034*Math.sin(j*13.5+5.658*k+x0),div(k,7,z+.041,h-.038));
  };
  const n=Math.ceil((a-x)*4);
  for(let j=0;j<n;j++)for(let k=0;k<7;k++){
    const p=point(j,k,n),q=point(j+1,k,n),r=point(j+1,k+1,n),l=point(j,k+1,n);
    tri(p,q,r,folds[(j+k*7)%4]);tri(r,l,p,folds[(j+k*7+1)%4]);
  }
}
function poster(){
  const a=19.538,b=20.946;
  B(a,.06,.589,b,.078,2.632,white);
  B(a+.001,.055,.591,a+.544,.068,2.63,forest);
  lowercase('For',19.765,.049,2.324,.281,.136,white,.054,.048,0,.005);
  lowercase('Lease',19.818,.049,2.134,.391,.143,white,.056,.041,0,.005);
  B(19.605,.047,2.255,19.656,.055,2.262,white);
  B(19.607,.047,2.06,19.654,.055,2.067,white);
  B(19.619,.05,1.993,20.025,.057,2.003,head);
  for(const [label,z,w,h]of [
    ['PRIME',1.83,.338,.077],['RETAIL',1.701,.352,.08],['SPACE',1.572,.348,.079],['CBRE',.779,.337,.077]])
    text(label,19.808,.05,z,w,h,white);
  for(let i=0;i<5;i++){
    const h=2.456-i*.182;
    B(20.23,.049,h,20.768+(i%3)*.018,.067,h+.011,forest);
    B(20.309,.047,h-.039,20.713,.061,h-.029,head);
  }
  B(20.194,.048,1.157,20.864,.066,1.167,forest);
  for(let i=0;i<3;i++)B(20.372,.046,1.014-i*.067,20.835,.067,1.026-i*.067,head);
}
function risers(){
  // Regulators at the shared jamb below the striped sign. One large
  // round cap, the smaller one beyond it and two separate street feeds.
  const y=-.174;
  for(const [x,r,h,dx]of [[15.154,.137,.714,1],[15.542,.101,.758,-1]]){
    rodZ(x,y,.199,h-.072,.037,iron,10);
    rodZ(x,y,.239,.301,.058,lead,8);
    rod(v(x,y,h-.228),v(x,.017,h-.228),.032,iron,8);
    rod(v(x,y+.084,h),v(x,y-.057,h),r,head,16);
    rod(v(x,y-.049,h),v(x,y-.083,h),r*1.049,steel,16);
    rod(v(x,y-.081,h),v(x,y-.102,h),r*.882,lead,16);
    rod(v(x,y-.101,h),v(x,y-.156,h),r*.49,steel,11,r*.312);
    rod(v(x,y-.15,h),v(x,y-.172,h),.023,iron,7);
    for(let i=0;i<8;i++){
      const a=x+Math.cos(i*Math.PI/4)*r*.908,b=h+Math.sin(i*Math.PI/4)*r*.908;
      rod(v(a,y-.074,b),v(a,y-.101,b),.009,tin,6);
    }
    rodZ(x,y,h+.071,.939,.041,head,9);
    rod(v(x,y,.93),v(x+dx*.188,y,.93),.037,iron,9);
    rodZ(x,y,.898,.971,.048,iron,9);
    rodZ(x,y,.384,.439,.049,steel,9);
  }
  rodZ(15.344,y,.268,1.019,.029,iron,9);
  B(15.302,y-.059,.593,15.393,y+.075,.813,head);
  B(15.318,y-.07,.637,15.376,y-.041,.793,steel);
  rod(v(15.342,y,1.012),v(15.342,-.042,1.072),.028,lead,8);
  rodZ(15.342,-.043,1.057,3.279,.028,iron,8);
  for(const z of [1.17,1.916,2.687])B(15.31,-.077,z,15.379,.014,z+.048,steel);
}
function front(){
  B(15.274,.003,.104,15.555,.396,3.513,stucco);
  B(15.54,.005,.113,17.159,.371,.532,stucco);
  B(19.456,.004,.119,21.256,.376,.532,stucco);
  B(21.205,0,.111,21.524,.481,3.544,stucco);
  B(15.282,.004,2.751,21.513,.582,3.63,stucco);
  papered(15.547,17.128,.064,.504,2.803);
  papered(19.477,21.213,.042,.513,2.799);
  poster();
  // Three-sided tiled recess. Guard the side window edges under the sign.
  place(v(17.126,0),Y,()=>papered(.044,1.289,.015,.493,2.794));
  place(v(19.481,0),Y.scale(-1),()=>papered(-1.297,-.047,.011,.494,2.789));
  for(const x of [17.11,19.483]){
    B(x-.039,.025,.213,x+.039,1.365,.543,head);
    B(x-.047,.028,.218,x+.049,.176,2.834,tin);
    B(x-.074,.154,2.759,x+.073,1.435,2.934,steel);
  }
  B(17.111,.038,2.744,19.491,1.387,3.355,iron);
  frame(17.106,19.501,1.343,.349,2.783,.068,.132,steel);
  for(let i=0;i<2;i++){
    const x=17.221+i*1.157;
    frame(x-.035,x+1.042,1.361,.377,2.735,.042,.082,steel);
    panel(x+.006,x+.992,1.395,.419,2.684,clear);
    B(x,1.424,.409,x+1.001,1.508,2.695,kraft);
    for(let j=0;j<4;j++){
      const a=x+.249*j;
      panel(a+.002,a+.245,1.418-.006*(j%2),.442,1.284,folds[(i+j*3)%4]);
      panel(a+.002,a+.245,1.417-.004*(j%2),1.291,2.684,folds[(i+j+1)%4]);
    }
    B(x,1.338,1.267,x+1.024,1.434,1.328,tin);
    const k=x+(i?.117:.876);
    rodZ(k,1.23,1.126,1.792,.016,steel,8);
    for(const h of [1.165,1.761])rod(v(k,1.23,h),v(k,1.409,h),.016,steel,8);
  }
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const x=div(i,5,17.126,19.48),y=.005+j*.444;
    B(x+.002,y,.35,x+.467,y+.439,.364,(i+2*j)%4?tile:mortar);
  }
  for(let x of [15.476,21.367])for(let j=0;j<9;j++){
    const z=.391+j*.262;
    beam(v(x-.124,-.005,z-.087),v(x+.114,-.005,z+.121),.007,.011,head,Y);
    beam(v(x-.121,-.005,z+.127),v(x+.082,-.005,z-.089),.007,.011,head,Y);
  }
  // Meter at west corner and a red capped standpipe to the right.
  risers();
  rod(v(21.178,.027,.912),v(21.178,-.111,.912),.128,russet,13);
  rod(v(21.178,-.097,.912),v(21.178,-.218,.912),.067,steel,11);
  rod(v(21.178,-.211,.912),v(21.178,-.233,.912),.039,bronze,7);
}
function screen(){
  B(15.275,.003,3.486,21.515,.396,3.937,stucco);
  B(15.275,.004,5.942,21.517,.349,6.839,stucco);
  B(15.27,-.073,3.373,21.532,.21,3.516,head);
  B(15.262,-.108,3.497,21.552,.319,3.561,iron);
  for(let [x,b]of [[15.275,15.63],[17.21,17.385],[19.308,19.518],[21.063,21.524]])
    B(x,.013,3.921,b,.424,5.965,stucco);
  for(const [x,y,n]of [[15.617,17.23,2],[17.377,19.313,2],[19.511,21.075,2]]){
    sideGlazing(x,y,.089,3.852,5.991,steel,n,5.439,glaze);
    B(x+.013,1.351,3.747,y-.021,1.463,6.121,head);
    B(x+.024,.268,5.581,y-.029,.309,5.918,ivory);
    B(x-.016,-.087,3.839,y+.036,.218,3.922,crown);
    B(x-.019,-.092,5.969,y+.039,.197,6.031,iron);
  }
  const peak=v(18.309,-.032,7.843),l=v(15.285,-.033,6.802),r=v(21.515,-.033,6.802);
  tri(l,r,peak,stucco);
  for(const end of [l,r]){
    beam(peak,end,.273,.165,crown,Y);
    beam(peak.add(Z.scale(.101)),end.add(Z.scale(.103)),.395,.056,head,Y);
    beam(peak.sub(Z.scale(.121)),end.sub(Z.scale(.132)),.242,.051,iron,Y);
  }
  const strip=Y.scale(.337);
  tri(l.add(strip),peak.add(strip),r.add(strip),head);
  quad(l,peak,peak.add(strip),l.add(strip),crown);
  quad(peak,r,r.add(strip),peak.add(strip),crown);
  for(let u of [15.64,17.254,19.374,21.079]){
    B(u-.029,-.441,3.599,u+.028,.177,3.65,iron);
    B(u-.024,-.449,3.603,u+.024,-.391,4.699,iron);
    beam(v(u,-.446,3.632),v(u,.087,3.184),.033,.035,iron,X);
  }
  for(const z of [3.692,4.49,4.693])B(15.624,-.473,z,21.098,-.403,z+.033,iron);
  for(let i=0;i<=46;i++){
    const x=div(i,46,15.682,21.057);
    B(x-.008,-.441,3.698,x+.009,-.418,4.704,iron);
    B(x-.01,-.44,3.603,x+.011,.105,3.628,iron);
  }
  for(const x of [16.144,17.781,19.201,20.533]){
    rod(v(x,.019,3.24),v(x,-.466,3.281),.022,iron,7);
    const p=v(x,-.427,3.242),t=v(x,-.366,3.171);
    beam(p,t,.294,.165,iron,X);
    beam(t,t.add(v(0,.017,-.015)),.257,.132,paleLight,X);
  }
}
function shed(){
  B(15.297,26.478,.083,17.811,31.163,3.333,east);
  B(15.293,26.645,.104,17.853,31.143,.343,coke);
  place(v(17.835,31.177),X.scale(-1),()=>{
    frame(.291,1.282,-.093,.142,2.407,.066,.103,tin);
    B(.329,-.046,.136,1.241,.092,2.365,iron);
    B(.414,-.099,.985,.58,-.039,1.076,tin);
    B(1.417,-.059,1.793,2.223,.113,2.571,head);
    for(let i=0;i<7;i++)B(1.456,-.093,1.861+.09*i,2.188,-.024,1.892+.09*i,lead);
    rainpipe(2.361,-.081,.239,3.36,.039,tin);
  });
}
export function leaseShop(){
  place(v(0,-1.113),X,()=>{front();screen();});
  B(15.274,.575,.117,21.523,11.118,6.423,east);
  B(15.274,11.095,.107,21.615,26.679,6.461,brick);
  B(15.278,11.07,.126,21.613,26.686,.466,mortar);
  B(15.617,-.674,5.894,21.216,.786,6.414,coke);
  B(15.576,-.658,3.091,21.317,.806,3.849,iron);
  B(15.604,-.882,.188,17.087,.599,2.79,kraft);
  B(19.544,-.89,.197,21.173,.629,2.847,kraft);
  place(v(21.615,26.682),X.scale(-1),()=>{
    B(.226,-.019,2.48,3.681,.065,2.637,lead);
    frame(.532,2.655,-.044,1.667,2.426,.054,.116,iron);
    B(.566,-.051,1.708,2.608,-.017,2.397,head);
    for(let x of [.922,1.596,2.299])B(x-.016,-.062,1.691,x+.021,.074,2.401,tin);
    rainpipe(3.272,-.073,.426,6.443,.041,tin);
    B(1.013,-.05,3.862,2.478,.139,4.954,lead);
    for(let i=0;i<9;i++)B(1.041,-.099,3.929+i*.11,2.456,.071,3.97+i*.11,iron);
  });
  shed();
}
