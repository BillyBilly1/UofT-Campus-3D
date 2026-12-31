import {highStreet,centralWalk} from './eaton-stores.js';
// East edge of Trinity Square / Scadding service lane. Historical
// south-facing views show the large panel bays above the stone base.
// Do not restore the superseded roof advertising visible in those views.
import {
  v,B,M,group,quad,span,bay,slab,strip,pole,rod,tube,concrete,aluminium,
  nickel,bronze,brass,steel,white,vision,led,gasket,type,emitter,teak,elm,Dice,
} from './construction.js';
import {panel,graphite,glaze,blue,edge,rail,smoke,epdm,salt,cement,bronzeGlass,ice} from './eaton-west.js';
import { galleryHeight,terrazzo,shopsWest,shopsEast,basement,lower } from './eaton-plan.js';
const stone=new M(0xbeb7a8,.0216),gunmetal=new M(0x42474a,.416),
  copper=new M(0x966a51,.401),cloud=new M(0xc3c4c0,.432),
  liner=new M(0x7b7370,.421),stone2=new M(0xafa69b,.0214),
  leather=new M(0x664d44,.0223),brick=new M(0x6c5648,.0231),chalk=new M(0xe6dfd1,.214),
  tray=new M(0x171718,.331),elm2=new M(0xae835d,.0218),bottle=new M(0x61412c,.397),
  rose=new M(0xaa5150,.313),dark=new M(0x383637,.402),fleece=new M(0xd5c9b0,.0218),
  bottle2=new M(0x52613f,.423),linen=new M(0xe9dbcc,.0218),bluegrey=new M(0x68728c,.44),
  plazaGlass=new M(0xacb0b1,-8.365),light=new M(0xfed298,1.651),
  cool=new M(0xd6e8f0,1.552),amber=new M(0xd0ab6c,.869),mid=new M(0xb4ac9e,.742);
function courtWall(){
  group('CF Toronto Eaton Centre • precast return, service ladder and Scadding lane');
  const a=[1504.889,-1105.09],b=[1504.878,-1163.511];
  const f=bay(a,b),h=33.263;
  f.box(0,.097,-.064,f.n,.266,h,stone2);
  const m=f.n/13;
  for(let j=0;j<13;j++){
    const x=j*m,u=x+m;
    for(let k=0;k<8;k++){
      const z=k*1.082-.031;
      f.box(x+.006,-.015,z,u-.011,.137,z+1.062,k<2?stone2:k%3?stone:salt);
    }
    for(let k=0;k<8;k++){
      const z=8.66+k*2.765;
      f.box(x+.009,-.026,z,u-.016,.168,z+2.747,k%4===0?cement:stone2);
      f.box(x-.004,-.054,z,x+.023,.011,z+2.759,liner);
      f.box(x+.024,-.044,z-.011,u-.007,.007,z+.016,liner);
    }
    f.box(x,-.066,30.708,u,.188,30.963,concrete);
    for(let k=0;k<3;k++){
      const l=x+k*m/3,r=x+(k+1)*m/3;
      f.front(l+.036,r-.022,.019,30.954,33.185,blue);
      f.front(l+.051,r-.042,.049,31.036,33.225,j%5===2?mid:gunmetal);
      f.box(l-.03,-.097,30.945,l+.05,.152,33.299,cloud);
    }
    f.box(x,-.065,31.819,u,.121,31.892,panel);
    f.box(x,-.108,33.092,u,.333,33.301,cloud);
  }
  for(const u of [16.388,26.943,35.861,46.041]){
    tube(f.p(u,-.108,.492),f.p(u,-.108,8.731),.044,edge,8);
    tube(f.p(u,-.109,8.726),f.p(u,.098,8.846),.045,edge,8);
    for(const z of [.561,1.914,3.412,4.851,6.218,8.073])f.box(u-.069,-.163,z,u+.058,.054,z+.053,steel);
  }
  for(const [a,u]of [[31.473,33.71],[38.966,41.481]]){
    f.box(a,-.073,.537,u,.121,3.124,gunmetal);
    f.box(a+.091,-.103,.552,u-.061,-.035,3.039,rail);
    f.box((a+u)/2-.038,-.137,.55,(a+u)/2+.04,-.081,3.077,steel);
    for(const k of [-1,1]) {
      const x=(a+u)*.5+k*.137;
      f.box(x-.029,-.192,1.393,x+.026,-.089,1.797,gunmetal);
      f.front(x+k*.239,x+k*.239+.256,-.113,2.124,2.403,salt);
    }
    f.box(a-.077,-.705,3.187,u+.056,.26,3.264,edge);
    f.box(a+.574,-.598,3.114,u-.471,-.436,3.205,led);
    for(const x of [a+.083,u-.118])tube(f.p(x,-.618,3.255),f.p(x,.016,3.696),.019,steel,7);
  }
}
const pale=[stone,salt,chalk,fleece,linen,smoke,graphite,rose,bluegrey,teak];
function doorWall(f,z,l,r,m){
  f.front(l+.029,r-.028,.012,z+.097,z+4.284,plazaGlass);
  f.box(l-.023,-.038,z+.006,l+.043,.093,z+4.266,m);
  f.box(l+.006,-.047,z+.059,r-.008,.087,z+.134,m);
  f.box(l+.009,-.044,z+4.041,r+.026,.177,z+4.334,m);
  f.box(r-.073,-.09,z+.899,r-.006,.074,z+1.191,rail);
}
function grocery(f,z,l,r,label) {
  const n=Math.ceil((r-l)/1.385),w=(r-l)/n;
  for(let j=0;j<n;j++){
    const x=l+w*j;
    f.box(x+.037,.264,z+.357,x+w-.033,.692,z+.921,j%2?leather:elm2);
    for(let i=0;i<3;i++){
      const H=z+.92+.501*i;
      f.box(x+.029,.223,H,x+w-.024,.679,H+.032,aluminium);
      for(let k=0;k<4;k++){
        const y=x+.179+k*.239;
        if(y>x+w-.084)continue;
        const t=H+.281+.037*(k%3),m=(j+k)%4===1?bottle2:bottle;
        f.box(y-.046,.354,H+.029,y+.064,.473,t,m);
        f.front(y-.039,y+.059,.349,H+.077,t-.064,chalk);
        f.box(y-.022,.385,t,y+.034,.447,t+.039,graphite);
      }
    }
    if(j%2)f.front(x+.085,x+w-.054,.49,z+2.438,z+2.61,amber);
  }
}
function leatherWall(f,z,l,r,i) {
  const n=Math.ceil((r-l)/1.357),w=(r-l)/n;
  for(let j=0;j<n;j++) {
    const a=l+j*w;
    f.box(a+.041,.224,z+.071,a+w-.051,.708,z+.281,i%2?stone:elm);
    if(j%3===1) {
      for(let k=0;k<3;k++){
        const z0=z+.291+k*.528;
        f.box(a+.079,.194,z0,a+w-.066,.687,z0+.058,white);
        for(let t=0;t<2;t++){
          const x=a+.132+.537*t;
          if(x+.363>a+w)continue;
          const m=[leather,grey,teak,cloud][(i+j+k+t)%4];
          f.box(x,.31,z0+.057,x+.358,.529,z0+.317,m);
          f.box(x+.03,.294,z0+.198,x+.328,.33,z0+.218,brass);
          tube(f.p(x+.042,.43,z0+.307),f.p(x+.148,.43,z0+.414),.012,m,5);
          tube(f.p(x+.148,.43,z0+.414),f.p(x+.312,.43,z0+.309),.012,m,5);
        }
      }
    }else{
      tube(f.p(a+.087,.496,z+2.192),f.p(a+w-.089,.496,z+2.192),.016,bronze,6);
      for(const k of [.131,w-.127])tube(f.p(a+k,.49,z+.221),f.p(a+k,.49,z+2.197),.018,bronze,6);
      for(let k=0;k<6;k++){
        const u=a+.211+k*(w-.349)/6,t=z+.476+.132*(k%3),m=pale[(i*3+j*7+Math.floor(k/2))%pale.length];
        f.box(u-.064,.324,t,u+.069,.668,z+1.871,m);
        f.box(u-.046,.217,z+1.472,u+.043,.339,z+1.733,m);
        f.box(u-.036,.39,z+1.87,u+.042,.599,z+1.921,m);
        tube(f.p(u,.461,z+1.916),f.p(u,.494,z+2.21),.011,brass,5);
      }
    }
  }
}
const grey=new M(0x72787e,.361);
function shelves(f,z,l,r,i) {
  const n=Math.max(2,Math.ceil((r-l)/1.148));
  for(let j=0;j<n;j++){
    const x=l+j*(r-l)/n,w=(r-l)/n;
    const H=z+.361+(j%3===0?.551:.041);
    f.box(x+.023,.163,z+.083,x+w-.023,.632,H,j%3===1?edge:panel);
    f.box(x+.032,.164,H,x+w-.032,.614,H+.034,aluminium);
    for(let k=0;k<3;k++){
      const u=x+.091+((w-.119)/3)*k;
      const m=pale[(j+(k%2)+3*i)%pale.length];
      f.box(u,.29,H+.03,u+.192,.486,H+.28+.141*(k%2),m);
      f.front(u+.031,u+.16,.273,H+.082,H+.164,bronze);
    }
    if(j%3!==2){
      const u=x+.119;
      f.front(u,x+w-.091,.672,z+1.779,z+3.281,(j+i)%4===1?milk:linen);
      f.box(u-.023,.58,z+2.112,x+w-.069,.616,z+2.334,j%2?liner:teak);
    }
  }
}
const milk=new M(0xf5debf,.839);
function mercatto(f,z,w){
  f.front(.03,w-.03,.712,z+.113,z+4.322,brick);
  for(let j=0;j<8;j++){
    const a=.393+j*w/8;
    f.box(a+.146,.251,z+.009,a+.572,.638,z+.696,elm2);
    f.box(a-.184,.191,z+.678,a+1.081,.741,z+.779,teak);
    for(const x of [a-.23,a+1.294]) {
      f.box(x-.109,.193,z+.382,x+.119,.659,z+.472,leather);
      f.box(x-.134,.493,z+.127,x-.074,.67,z+.971,bronze);
    }
    tube(f.p(a+.332,.44,z+2.705),f.p(a+.332,.44,z+4.361),.014,bronze,5);
    f.box(a+.231,.346,z+2.623,a+.436,.554,z+2.785,light);
    for(let k=0;k<5;k++)f.box(a+.149+k*.153,.334,z+.78,a+.213+k*.153,.398,z+.997,k%2?bottle2:cloud);
  }
  for(let j=0;j<9;j++)f.box(0,.128,z+2.993+j*.121,w,.184,z+3.059+j*.121,bronzeTrim);
}
const bronzeTrim=new M(0x876041,.412);
function aisle(){
  group('CF Toronto Eaton Centre • atrium fronts and lower display courts');
  const locations=[
    // Names in the upper public aisle follow the on-site sequence and
    // OSM frontage positions. Unconfirmed lower leases remain unsigned.
    [true,-1176.994,-1202.761,'Trattoria Mercatto',bronzeTrim],
    [true,-1202.761,-1221.947,'ZARA',chalk],
    [true,-1221.947,-1233.808,'BOSS',dark],
    [true,-1233.808,-1237.11,'',aluminium],
    [false,-1177,-1198.927,'ROOTS',teak],
    [false,-1198.927,-1208.379,'BonLook',stone],
    [false,-1208.379,-1215.149,'Aesop',stone2],
    [false,-1215.149,-1221.434,'ALLSAINTS',graphite],
    [false,-1221.434,-1227.546,'MACKAGE',tray],
    [false,-1227.546,-1237.11,'kate spade',white],
  ];
  centralWalk();
  for(const [i,[west,a,b,name,m]]of locations.entries()){
    const x=west?shopsWest:shopsEast,p=[x,west?b:a],q=[x,west?a:b],f=bay(p,q),w=f.n;
    const z=terrazzo;
    if(name&&highStreet(i,p,q,name))continue;
    f.front(0,w,.76,z-.314,5.383,dark);
    f.box(0,.004,z-.112,w,.766,z+.024,m);
    f.box(0,.071,z+3.689,w,.772,z+4.519,chalk);
    if(i===0)mercatto(f,z,w);
    else if(i===6)grocery(f,z,.06,w-.06,name);
    else if([1,2,4,7,8,9].includes(i))leatherWall(f,z,.159,w-.134,i);
    else shelves(f,z,.09,w-.153,i);
    const n=Math.ceil(w/(i===1?2.28:1.814));
    for(let j=0;j<n;j++){
      const t=j*w/n,u=(j+1)*w/n;
      doorWall(f,z,t,u,i===1?tray:m);
      if(j%2===0)f.box(t+.113,.062,z+3.362,u-.113,.687,z+3.421,i%3===0?light:cool);
    }
    f.box(0,-.111,z+3.495,w,.178,z+4.277,m);
    f.box(0,-.126,z+4.24,w,.07,z+4.391,edge);
    if(name)span(p,q,()=>{
      const light=i===0||i===2||i===4||i===7||i===8;
      type(name,w*.5,-.143,z+3.881,Math.min(w-.37,Math.max(2.121,name.length*.469)),.404,light?led:tray,i===1||i===6?3:1,.036,m);
    });
    f.box(0,-.086,z+.021,.16,.789,z+4.231,m);
    f.box(w-.159,-.073,z+.008,w,.753,z+4.292,m);
    if(i<8)emitter(f.p(w*.433,.082,z+3.425),5.551,1.516,i===1?0xf0f4ff:0xffdeb9);
  }
  for(const [i,z]of [lower,basement].entries())for(const [j,x]of [shopsWest,shopsEast].entries()){
    const pts=j?[[-1236.842,-1228.201,-1218.869,-1210.478,-1204.171,-1194.825,-1180.394,-1165.452],
      [-1236.842,-1228.371,-1216.04,-1201.277,-1193.538,-1184.831,-1176.426,-1165.452]][i]:
      [[-1165.452,-1179.341,-1197.649,-1205.061,-1214.198,-1221.789,-1231.627,-1236.842],
      [-1165.452,-1183.086,-1194.632,-1207.141,-1216.603,-1228.171,-1236.842]][i];
    for(let k=0;k<pts.length-1;k++){
      const a=[x,pts[k+1]],b=[x,pts[k]],f=bay(a,b),w=f.n;
      const m=[teak,gunmetal,stone,graphite,elm2,cloud,tray,brick][(i*4+j*2+k)%8];
      f.front(0,w,.716,z+.057,z+4.996,k%3===2?graphite:k%4===0?stone2:mid);
      f.box(0,-.066,z+.023,w,.691,z+.173,m);
      f.box(0,-.106,z+3.694,w,.713,z+4.674,m);
      f.box(0,-.261,z+4.489,w,.762,z+5.018,white);
      const n=Math.ceil(w/2.184);
      for(let h=0;h<n;h++) {
        const q=h*w/n,t=(h+1)*w/n;
        f.front(q+.027,t-.019,.011,z+.157,z+3.702,plazaGlass);
        f.box(q-.036,-.046,z+.066,q+.036,.093,z+3.777,steel);
        f.box(q+.052,.148,z+3.458,t-.082,.378,z+3.524,h%2===0?light:milk);
      }
      if((k+2*i+j)%5===2)grocery(f,z,.173,w-.229);
      else if(!j&&k===1)leatherWall(f,z,.068,w-.174,k+i);
      else shelves(f,z,.128,w-.061,k+j+i);
      f.box(.042,-.112,z,.183,.701,z+4.672,m);
      f.box(w-.126,-.09,z,w,.66,z+4.578,m);
    }
    const f=bay([shopsWest,-1165.459],[i===0?1518.653:1516.647,-1165.459]);
    if(!j) {
      f.front(0,f.n,.061,z+.026,z+5.086,rail);
      f.box(.025,-.068,z+.408,f.n-.016,.077,z+.507,bronze);
      for(let k=0;k<(i===0?3:2);k++){
        const a=.327+k*2.497;
        f.box(a,-.08,z+.894,a+1.997,.152,z+3.658,smoke);
        f.front(a+.071,a+1.925,-.092,z+.978,z+3.59,k%3===1?bronzeGlass:glaze);
        f.box(a+.087,-.119,z+3.487,a+1.919,-.082,z+3.572,light);
      }
    }
  }
}
function backWall(){
  // 250 Yonge north retail fascia below the existing tower overhang.
  group('250 Yonge • south side of the cross-aisle');
  const a=1568.27,b=1527.661;
  span([a,-1177],[b,-1177],w=>{
    const f=bay([0,0],[w,0]);
    f.front(0,w,3.343,.017,16.104,graphite);
    for(let j=0;j<19;j++) {
      const l=j*w/19,r=(j+1)*w/19;
      const z=galleryHeight(a-l),h=galleryHeight(a-r);
      quad(v(l,0,z),v(r,0,h),v(r,3.362,h),v(l,3.362,z),salt);
      const g=j<6?teak:j<11?cloud:graphite;
      f.front(l+.017,r-.021,.062,z,4.73,plazaGlass);
      f.box(l-.044,-.031,.026,l+.043,.149,4.691,g);
      f.box(l+.011,-.067,4.411,r-.012,.62,5.741,g);
      f.front(l+.119,r-.143,.456,5.712,9.742,j%2?glaze:ice);
      f.box(l+.061,.143,5.756,l+.19,.517,9.827,steel);
      f.box(l+.014,-.013,9.784,r-.027,.442,10.244,panel);
      f.front(l+.015,r-.017,.107,10.229,15.229,darkGlass);
      f.box(l+.013,-.033,15.244,r-.008,.716,16.141,white);
      if(j<7) {
        for(let k=0;k<7;k++){
          const x=l+.134+.259*k;
          f.box(x,.827,z+.131,x+.066,1.867,4.616,k%2?teak:copper);
        }
        f.box(l+.039,.34,1.023,r-.026,.743,1.148,concrete);
      }else if(j<13){
        const m=j%2===1?stone:linen;
        f.box(l+.215,.389,z+.089,r-.294,1.693,z+.598,m);
        for(let k=0;k<5;k++)f.box(l+.359+k*.268,.622,z+.593,l+.546+k*.268,.871,z+.898+.129*(k%4),pale[(k+j)%pale.length]);
        for(let k=0;k<4;k++)f.box(l+.263,2.326,z+.152+.883*k,r-.305,2.593,z+.263+.881*k,elm2);
      }else{
        f.box(l+.039,.607,z+.128,r-.044,2.011,4.377,milk);
        for(let k=0;k<4;k++)f.box(l+.173+k*.444,.472,z+.11,l+.237+k*.444,.611,4.298,stone);
      }
      f.box(l+.117,.267,4.318,r-.248,1.607,4.366,j%3?light:led);
    }
    for(const l of [3.419,12.443,22.377,33.744])emitter(v(l,.117,3.876),6.241,2.171,0xffdebf);
    B(0,.168,4.606,w,3.364,4.804,panel);
    B(0,-.088,5.344,w,.682,5.766,stone);
    B(0,.931,15.837,w,3.792,16.158,cement);
  });
  B(1527.517,-1180.589,.062,1528.866,-1177.306,16.137,cloud);
  B(1562.823,-1181.267,10.163,1568.277,-1177.031,16.059,stone);
}
const darkGlass=new M(0x4f606e,-7.477);
export function returnFronts(){courtWall();aisle();backWall()}

