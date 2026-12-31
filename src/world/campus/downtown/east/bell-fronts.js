// Public arcades on Bay and Albert streets. Lease positions follow the
// June 2026 directory and DineSafe observations. The storefront glazing
// and seating are studies where no unobstructed measured elevation exists.
import {
  B,v,M,span,plate,bay,strip,quad,tri,rod,type,group,nickel,brass,bronze,
  gasket,steel,aluminium,warm,led,vision,pane,white,concrete,elm,teak,
  TAU,near,pole,ccw,sides,slab,tube,between,Dice,
} from './construction.js';
import { northBody,southBody,podium,paving,lobby,loading,width,point } from './bell-plan.js';
import { quartz,teal,blue,marble,mullion,haze,mosaic,bronzeTrim,bronzeGlass } from './bell-walls.js';
const mint=new M(0x526860,.304),cabinet=new M(0x563f32,.0218),clay=new M(0x9d673e,.0218),
  toast=new M(0xca9561,.0218),espresso=new M(0x302e2b,.372),brick=new M(0x742828,.361),
  frosted=new M(0xcbd7d7,-6),jade=new M(0x526c61,.359),cinnamon=new M(0x583c32,.229),
  drab=new M(0x535855,.339),ivory=new M(0xf2e6cf,.0212),ceramic=new M(0xd2cdba,.32),
  lit=new M(0xf5c887,1.445),cream=new M(0xf2e7d9,.347),tile=new M(0x807269,.0212);
const z=paving,h=podium-.081;
function officeShowcase(f,t,scheme){
  const {n,p,box,front}=f;
  const count=Math.floor(n/4.047),dark=scheme==='dark';
  if(!count)return;
  for(let i=0;i<count;i++){
    const x=n*(i+.5)/count,style=i%3;
    if(scheme==='glass'&&style===0){
      box(x-1.067,.807,t+.019,x+1.104,1.851,t+.626,teak);
      box(x-1.108,.743,t+.601,x+1.134,1.868,t+.733,ivory);
      for(let j=0;j<3;j++){
        const u=x-.763+j*.722;
        box(u-.206,1.013,t+.73,u+.214,1.488,t+1.24+j*.111,drab);
        box(u-.173,1.004,t+.836,u+.141,1.033,t+1.211+j*.11,style===j?jade:clay);
      }
      box(x-1.29,2.409,t+1.741,x+1.294,2.531,t+2.633,tile);
      for(let j=0;j<4;j++)front(x-.891,x+.896,2.391,t+1.909+j*.118,t+1.941+j*.118,lit);
    }else if(!dark&&style===1){
      for(let j=0;j<4;j++){
        const u=x-1.471+j*.741;
        box(u,.879,t+.071,u+.625,2.303,t+1.078,cream);
        box(u,1.14,t+1.078,u+.635,2.053,t+1.157,mullion);
        const c=1.343+.093*(j%3);
        box(u+.05,1.61,t+1.152,u+.542,1.669,t+c,steel);
        box(u+.088,1.594,t+1.204,u+.507,1.666,t+c-.024,teal);
      }
    }else{
      const y=dark?.349:1.16;
      box(x-.476,y,t+.015,x+.476,y+.283,t+.594,espresso);
      for(let j=0;j<11;j++){
        const a=j*2.48;
        const q=p(x+Math.cos(a)*.313,y+.134+Math.sin(a)*.107,t+.482);
        const w=p(x+Math.cos(a)*.599,y+.101+Math.sin(a)*.186,t+.988+.191*(j%4));
        rod(q,w,.049,j%2?jade:mint,5,.022);
      }
    }
  }
}
export function storefront(a,b,inside=false,scheme='glass') {
  const {front,box,n,bed,jamb}=bay(a,b),t=inside?lobby:z;
  const w=n/Math.max(1,Math.round(n/1.763));
  const colour=scheme==='dark'?drab:scheme==='private'?ceramic:scheme==='oak'?cabinet:tile;
  front(0,n,2.536,t,h,colour);
  if(inside)officeShowcase(bay(a,b),t,scheme);
  if(!inside) {
    bed(0,n,0,2.538,t+.015,marble);
    bed(0,n,2.538,0,h-.006,ivory);
  }
  jamb(0,0,2.543,t,h,colour);jamb(n,2.543,0,t,h,colour);
  const g=scheme==='private'?frosted:scheme==='dark'?bronzeGlass:scheme==='oak'?pane:teal;
  for(let j=0;j<=n/w+.01;j++){
    const x=j*w;
    box(x-.038,-.101,t,x+.034,.071,h,mullion);
    front(x-.021,x+.021,-.103,t+.016,h-.01,bronzeTrim);
    if(x>n-.071)continue;
    if(j%3)bed(x+.239,x+w-.178,1.984,.565,h-.033,scheme==='private'?led:warm);
    front(x+.029,x+w-.036,.022,t+.194,h-.073,g);
    if(scheme==='private'){
      front(x+.043,x+w-.041,.088,t+.266,t+2.163,cream);
      for(let k=0;k<6;k++)front(x+.048,x+w-.041,.063,t+2.198+k*.042,t+2.207+k*.042,ceramic);
    }
    if(scheme==='dark'){
      for(let i=0;i<7;i++){
        const y=x+w*i/7;
        box(y,.686,t+.306,y+.027,.778,h-.312,bronzeTrim);
      }
      front(x,x+w,.89,t+.321,h-.307,marble);
    }
  }
  for(const [v,w] of [[t+.189,.069],[t+2.807,.047],[h-.047,.042]])box(0,-.102,v-w,n,.065,v+w,mullion);
  if(inside)for(let j=1;j<n/3.568;j++){
    const x=j*3.568;
    box(x-.062,-.158,t+.191,x+.058,.122,h,mosaic);
    box(x-.021,-.165,t+.198,x+.019,-.152,h,bronzeTrim);
  }
  box(0,-.137,t-.045,n,.031,t+.198,marble);
}
function retailDoor(a,b) {
  const f=bay(a,b),{n,front,box,p}=f;
  box(0,-.021,h-.103,n,.221,h,mullion);
  front(0,n,.301,z+.014,h-.147,vision);
  front(0,n,2.25,z,h,drab);
  box(0,-.186,z,n,.356,z+.054,nickel);
  for(const x of [0,n/2,n])box(x-.038,-.074,z+.018,x+.038,.31,h,bronzeTrim);
  for(let i=0;i<2;i++){
    const x=n*(i+.444)/2;
    box(i*n/2,-.042,z+.051,(i+1)*n/2,.314,z+.232,bronzeTrim);
    box(i*n/2,-.042,z+2.513,(i+1)*n/2,.314,z+2.6,bronzeTrim);
    tube(p(x,-.176,z+.849),p(x,-.176,z+1.522),.028,brass,8);
    for(const s of [.911,1.474])tube(p(x,-.176,z+s),p(x,.031,z+s),.022,brass,6);
  }
}
function pastryCounter(l,r) {
  B(l,.579,z+.013,r,1.402,z+.828,cabinet);
  B(l-.038,.545,z+.807,r+.037,1.456,z+.879,ivory);
  const w=Math.min(r-l,2.898);
  B(l+.062,.618,z+.88,l+w-.067,.642,z+1.48,pane);
  for(let j=0;j<2;j++){
    const h=z+.884+j*.288;
    B(l+.058,.632,h,l+w-.059,1.256,h+.035,aluminium);
    for(let i=0;i<9;i++) {
      const x=l+w*(i+.49)/9;
      pole(x,.924,h+.037,h+.183,.099,i%2?clay:toast,8);
      if(i%3===0)pole(x,.926,h+.175,h+.218,.061,cream,7);
    }
  }
  for(const x of [l+.052,l+w-.079])B(x,.615,z+.888,x+.043,1.31,z+1.498,steel);
  B(l+.053,.627,z+1.461,l+w-.047,1.297,z+1.514,aluminium);
  for(const k of [0,1,2]){
    const u=l+(r-l)*(k+.394)/3;
    B(u,2.461,z+1.967,u+1.078,2.551,z+2.827,espresso);
    for(let i=0;i<6;i++)B(u+.093,2.449,z+2.055+i*.108,u+.69+(i%3)*.084,2.465,z+2.078+i*.108,lit);
  }
}
function table(x,y,t=z+.023) {
  pole(x,y,t,t+.075,.273,espresso,10);
  pole(x,y,t+.058,t+.708,.054,steel,8);
  pole(x,y,t+.693,t+.756,.447,clay,18);
  B(x-.06,y-.076,t+.753,x+.044,y+.068,t+.986,cinnamon);
  for(const s of [-1,1]) {
    const u=x+s*.791;
    B(u-.231,y-.183,t+.417,u+.221,y+.197,t+.478,teak);
    const a=u+s*.209;
    for(let k=0;k<3;k++)B(a-.019,y-.148,t+.615+k*.087,a+.019,y+.159,t+.672+k*.087,teak);
    for(const d of [-1,1])for(const e of [-1,1]) {
      const b=u+d*.186,w=y+e*.165;
      tube(v(b,w,t),v(b,w,t+(s===d?.889:.425)),.022,espresso,5);
    }
  }
}
function parasol(x,y) {
  pole(x,y,z,z+.056,.336,steel,10);
  pole(x,y,z+.046,z+2.824,.028,mosaic,8);
  pole(x,y,z+2.416,z+2.513,.067,steel,10);
  const center=v(x,y,z+2.729);
  const angle=i=>i*TAU/8+Math.PI/8;
  const corner=(i,r=1.313,h=2.314)=>v(x+r*Math.cos(angle(i)),y+r*Math.sin(angle(i)),z+h);
  // Eight ribs tension the upper and lower cloth. The ventilation flap
  // stands above the centre, while the hanging valance drops at mid-span.
  const q=(i,u,r,h,sag=0)=>{
    const a=corner(i,r,h),b=corner(i+1,r,h);
    return v(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.z-4*u*(1-u)*sag);
  };
  for(let i=0;i<8;i++){
    const a=corner(i);
    tube(a,center,.013,aluminium,5);
    tube(corner(i,.763,2.448),v(x,y,z+2.471),.014,steel,5);
    for(let j=0;j<6;j++){
      const l=j/6,r=(j+1)/6;
      let u=center,t=center;
      for(const [radius,h,drop]of [[.461,2.607,.024],[1.031,2.411,.044],[1.313,2.314,.029]]){
        const m=q(i,l,radius,h,drop),n=q(i,r,radius,h,drop);
        if(u===center){tri(m,n,u,sheetBlack);tri(t,n,m,espresso)}
        else {quad(u,m,n,t,(i+j)%3?terraceBlack:sheetBlack);quad(t,n,m,u,drab)}
        u=m;t=n;
      }
      const m=q(i,l,1.319,2.149,.044),n=q(i,r,1.319,2.149,.044);
      quad(u,m,n,t,terraceBlack);quad(t,n,m,u,sheetBlack);
      tube(m,n,.007,gasket,4);
    }
    const p=corner(i,.403,2.682),q1=corner(i+1,.403,2.682);
    tri(p,q1,v(x,y,z+2.798),sheetBlack);
    quad(p,corner(i,.403,2.651),corner(i+1,.403,2.651),q1,espresso);
    // Small two-tone transfer at each alternate seam. Its lettering
    // cannot be resolved from the available patio photograph.
    if(i%2===1){
      const patch=(u,h)=>q(i,u,1.324,h,.039);
      quad(patch(.42,2.227),patch(.42,2.198),patch(.58,2.198),patch(.58,2.227),enamel);
      quad(patch(.444,2.246),patch(.444,2.224),patch(.556,2.224),patch(.556,2.246),cream);
    }
  }
  pole(x,y,z+2.786,z+2.849,.053,steel,10);
}
// The retractable terrace occupies the actual recess between the
// limestone piers. The south-side member interrupts the planter line.
const terraceBlack=new M(0x2b2c2e,.438),enamel=new M(0xa33226,.337),
  sheetBlack=new M(0x383737,.334),woven=new M(0x413c3e,.427),
  saucer=new M(0xdbd0b9,.366),leafA=new M(0x40572c,.344),
  leafB=new M(0x59753d,.348),leafC=new M(0x718c47,.297),leafD=new M(0x87974a,.296);
function outsideChair(x,t,d,red) {
  const finish=red?enamel:terraceBlack;
  const edge=z+.46;
  for(const y of [t-.193,t+.193]){
    tube(v(x-d*.192,y,z+.019),v(x+d*.194,y,edge),.017,finish,5);
    tube(v(x+d*.193,y,z+.019),v(x-d*.208,y,edge),.017,finish,5);
    tube(v(x+d*.193,y,edge-.007),v(x+d*.242,y,z+.771),.017,finish,6);
    tube(v(x+d*.242,y,z+.771),v(x+d*.207,y,z+.876),.017,finish,6);
    for(const a of [-1,1])pole(x+a*.192,y,z+.002,z+.038,.022,espresso,6);
  }
  for(let j=0;j<5;j++)B(x-.196+.081*j,t-.21,edge-.022,x-.12+.081*j,t+.214,edge+.013,j%2&&red?finish:sheetBlack);
  for(let j=0;j<3;j++){
    const u=x+d*(.207+j*.016);
    B(u-.016,t-.193,z+.676+j*.073,u+.018,t+.194,z+.738+j*.073,finish);
  }
  tube(v(x+d*.21,t-.188,z+.878),v(x+d*.21,t+.187,z+.878),.019,finish,7);
}
function patioTable(x,t,j) {
  B(x-.296,t-.087,z,x+.292,t+.093,z+.037,terraceBlack);
  B(x-.092,t-.291,z,x+.092,t+.291,z+.041,terraceBlack);
  pole(x,t,z+.033,z+.735,.048,terraceBlack,8);
  B(x-.339,t-.336,z+.721,x+.341,t+.338,z+.742,terraceBlack);
  B(x-.337,t-.335,z+.742,x+.339,t+.337,z+.765,j%2?saucer:ceramic);
  for(const d of [-1,1])outsideChair(x+d*.565,t+.087*(j%2-.5),d,(j+d)%3!==1);
}
function clippedHedge(a,b,y,h,rnd){
  const d=.249;
  B(a+.043,y-d+.039,z,b-.044,y+d-.042,z+.182,terraceBlack);
  B(a,y-d,z+.046,b,y+d,z+.363,sheetBlack);
  B(a-.009,y-d-.006,z+.334,b+.013,y+d+.004,z+.378,terraceBlack);
  B(a+.018,y-d+.018,z+.37,b-.019,y+d-.018,z+.387,espresso);
  const n=Math.max(2,Math.round((b-a)/.334)),w=(b-a)/n;
  for(let j=0;j<n;j++){
    const x=a+w*(j+.5),Y=y+rnd.sample(-.029,.036),Z=z+h+rnd.sample(-.078,.029);
    const q=(r,t,H)=>v(x+w*r*Math.cos(t),Y+r*.365*Math.sin(t),H);
    for(let k=0;k<9;k++){
      const r=TAU*k/9,s=TAU*(k+1)/9;
      const f=q(.381,r,z+.388),g=q(.381,s,z+.388);
      const u=q(.592,r,Z-.216),t=q(.592,s,Z-.216);
      quad(f,g,t,u,leafA);
      let left=u,right=t;
      for(const [radius,h]of [[.567,-.139],[.454,-.079],[.299,-.038],[.146,-.019]]){
        const a=q(radius,r,Z+h),b=q(radius,s,Z+h);
        quad(left,right,b,a,k%2?leafA:leafB);
        left=a;right=b;
      }
      tri(left,right,v(x,Y,Z-.009),leafB);
    }
    for(let k=0;k<107;k++){
      const t=k*2.39996,c=Math.sin(k*3.7311),r=.536+rnd.sample(-.028,.039);
      const H=Z-.187+.153*c;
      const u=q(r*(1-.341*c*c),t,H);
      const f=q(r*.591,t,H-.037),g=q(r*(1-.364*c*c),t+.083,H+.016+c*.016);
      const a=q(r*.854,t+.231,H+.018),b=q(r*.883,t-.219,H+.029);
      const m=rnd.pick(c>.03?[leafB,leafB,leafC,leafD,leafC]:[leafB,leafA,leafC,leafA]);
      tri(f,b,g,m);tri(f,g,a,m);tri(f,g,b,m);tri(f,a,g,m);
      if(k%5===0)tube(q(.08,t,z+.401),u,.006,leafA,4);
    }
  }
}
function breakfastPatio(){
  const rnd=new Dice(142442);
  for(const [i,x]of [14.014,16.116,20.683,22.933].entries())patioTable(x,-1.244-(i%2)*.233,i);
  for(const [l,r,y]of [[13.292,14.967,-2.549],[15.171,16.892,-2.548],[19.953,20.501,-2.464],[22.158,23.893,-2.511]]){
    clippedHedge(l,r,y,.784,rnd);
    for(const x of [l+.033,r-.031])B(x-.026,y-.221,z+.37,x+.026,y-.176,z+1.147,terraceBlack);
    B(l+.007,y-.217,z+1.108,r-.007,y-.178,z+1.15,terraceBlack);
    const at=(x,z)=>v(x,y-.194,z);
    const a=at(l+.052,z+.391),b=at(r-.053,z+.391),c=at(r-.053,z+1.109),d=at(l+.052,z+1.109);
    quad(a,b,c,d,pane);quad(d,c,b,a,pane);
  }
  parasol(15.057,-1.661);
  parasol(21.761,-1.576);
}
function southShops() {
  const [,a,b]=southBody;const p=x=>between(a,b,x/near(a,b));
  const store=(l,r,key)=>storefront(p(l),p(r),false,key);
  store(0,6.64,'oak');retailDoor(p(6.64),p(8.691));store(8.691,12.896,'oak');
  store(12.896,17.431,'glass');retailDoor(p(17.431),p(19.524));store(19.524,24.447,'glass');
  store(24.447,26.19,'private');retailDoor(p(26.19),p(28.238));store(28.238,near(a,b),'private');
  span(a,b,n=>{
    pastryCounter(1.441,5.932);
    for(const x of [10.33,14.112,16.236,20.807,23.033])table(x,1.487);
    for(const x of [2.436,4.29,8.953,14.213,16.872,21.413,23.229]){
      pole(x,1.338,h-.882,h,.017,bronze,6);
      rod(v(x,1.338,h-1.012),v(x,1.338,h-.852),.176,brass,10,.082);
      pole(x,1.338,h-1.034,h-1.012,.124,warm,10);
    }
    for(let i=0;i<9;i++){
      const x=28.543+i*.962;
      B(x,2.054,z+.034,x+.917,2.502,z+.946,cream);
      B(x+.032,1.986,z+.889,x+.89,2.071,z+.916,steel);
    }
    B(5.026,-.208,z+2.604,10.702,.008,z+3.422,mint);
    type('Mieluna',7.86,-.246,z+3.021,2.932,.386,ivory,3,.041,brass);
    B(16.891,-.296,z+2.569,20.034,.026,z+3.526,espresso);
    for(const x of [14.733,21.496]){
      B(x-.736,-.158,z+3.036,x+.742,.009,z+3.708,drab);
      for(let j=0;j<7;j++)B(x-.716,-.193,z+3.076+j*.087,x+.718,-.136,z+3.119+j*.087,aluminium);
    }
    type('eggspectation',18.463,-.328,z+3.127,2.743,.351,white,0,.036,aluminium);
    type('restaurant - café',18.913,-.322,z+2.777,1.831,.152,white,0,.032,aluminium);
    type('DENTAL OFFICE',27.271,-.172,z+3.173,3.38,.304,nickel,0,.181,steel);
    breakfastPatio();
  });
}
function northBay() {
  const [,b,a]=northBody,n=near(a,b);
  const p=x=>between(a,b,x/n);
  const k=(y)=>(y-a[1])/(b[1]-a[1])*n;
  storefront(a,p(k(loading[3])),false,'dark');
  storefront(p(k(loading[1])),p(48.316),false,'private');
  retailDoor(p(48.316),p(50.469));
  storefront(p(50.469),p(60.691),false,'private');
  storefront(p(60.691),b,false,'dark');
  span(a,b,()=>{
    for(const x of [3.7,8.918,15.277,18.244,22.411]){
      B(x,1.871,z,x+1.513,2.131,h-.302,steel);
      B(x+.067,1.79,z+.752,x+1.433,1.898,z+.804,marble);
    }
    B(46.414,-.208,z+2.755,52.166,-.034,z+3.659,jade);
    type('VICTORIA PARK',49.301,-.228,z+3.348,3.24,.248,cream,1,.027,brass);
    type('MEDISPA',49.304,-.227,z+3.022,1.416,.157,cream,0,.025,brass);
    for(const x of [39.25,44.913,53.928,57.611]){
      B(x-.773,.774,z+.014,x+.781,1.677,z+.442,ivory);
      B(x-.767,1.422,z+.421,x+.762,1.689,z+.769,ceramic);
    }
    for(let j=0;j<6;j++){
      const x=62.214+j*1.981;
      B(x-.47,.713,z+.049,x+.501,2.389,z+.243,gasket);
      for(const d of [-1,1]){
        tube(v(x+.393*d,.97,z+.231),v(x+.393*d,1.451,z+1.307),.047,steel,6);
        tube(v(x+.393*d,1.417,z+1.319),v(x+.393*d,1.823,z+1.319),.048,mullion,6);
      }
      B(x-.342,1.41,z+1.236,x+.337,1.531,z+1.56,drab);
    }
  });
}
function sideWalls() {
  const [a,b,c,d,e,f]=northBody;
  storefront(b,a,false,'dark');
  storefront(d,c,false,'dark');
  storefront(e,d,false,'private');
  const l=between(f,e,.848),r=between(f,e,.914);
  storefront(f,l,false,'dark');
  storefront(r,e,false,'dark');
  const [g,h,i,j,k,t]=southBody;
  storefront(g,h,false,'oak');
  storefront(i,point(59.368,37.426),false,'private');
  storefront(point(59.368,49.175),j,false,'dark');
  storefront(j,k,false,'glass');
  storefront(k,t,false,'glass');
  storefront(t,point(width,depthOfEntry),false,'dark');
}
const depthOfEntry=53.77;
export function bellFronts(){
  group('Bell Trinity Square • Albert Street / coffee, restaurant and dentist');
  southShops();
  group('Bell Trinity Square • Bay Street / clinic arcade and northern face');
  northBay();
  group('Bell Trinity Square • service returns at James Street');
  sideWalls();
}
