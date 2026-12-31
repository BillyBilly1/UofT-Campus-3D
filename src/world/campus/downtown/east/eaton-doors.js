// Exterior taken looking east from Trinity Square (October 2026). The
// reverse view and the Yonge end are from the project's #184 and #185.
// Fixed folded leaves make a continuous public opening through both
// vestibules. The four thresholds share the same support and collision.
import {
 v,M,B,tri,quad,span,group,pole,rod,ring,tube,plate,slab,strip,bay,brass,
 steel,concrete,aluminium,bronze,guard,led,gasket,white,warm,nickel,emitter,
 pane,vision,type,between,Dice,X,Y,Z,
} from './construction.js';
import { cellar,terrazzo,crossings,entry,exit,alley,westEnd,eastEnd,galleryHeight } from './eaton-plan.js';
const letter=new M(0xf1c874,1.68),intern=new M(0xeac681,1.64),mark=new M(0x977c4b,.462),
  bronzeDoor=new M(0x635c55,.436),dark=new M(0x28282b,.411),shade=new M(0x333436,.42),
  iron=new M(0x393a3e,.468),metal=new M(0x918a80,.497),satin=new M(0xbab5a8,.443),
  chalk=new M(0xeee9e1,.281),skin=new M(0x7d8a8c,.458),ink=new M(0x202532,.433),
  glass=new M(0xabbcbd,-7.97),high=new M(0x99a8b0,-7.826),beam=new M(0xaeaead,.517),
  satinGlass=new M(0x9db2b2,-7.697),helios=new M(0xd9ceb7,1.503),
  bulb=new M(0xffdfa3,1.714),lock=new M(0x492f49,.334),blue=new M(0x365979,.393),thin=new M(0x9ab6c0,-8.01);
function sheet(l,r,d,z,h,m=glass){
  quad(v(l,d,z),v(r,d,z),v(r,d,h),v(l,d,h),m);
  quad(v(r,d+.009,z),v(l,d+.009,z),v(l,d+.009,h),v(r,d+.009,h),m);
}
function lite(l,r,z,h,handle=false,hinge=0){
  const w=r-l;
  const U=.065;
  const k=handle?.173:.093;
  sheet(l+U,r-U,0,z+k,h-.056);
  B(l,-.049,z,l+U,.036,h,bronzeDoor);
  B(r-U,-.049,z,r,.036,h,bronzeDoor);
  B(l+U,-.048,z,r-U,.041,z+k,metal);
  B(l+U,-.049,h-.078,r-U,.041,h,metal);
  B(l+.019,-.061,z+.013,l+.029,-.044,h-.022,satin);
  B(r-.033,-.059,z+.036,r-.019,-.044,h-.023,satin);
  if(handle){
    for(const s of [-1,1]){
      const x=hinge===1?r-.131:l+.131;
      tube(v(x,s*.121,z+.707),v(x,s*.121,z+1.397),.022,metal,7);
      for(const t of [.79,1.318])tube(v(x,s*.138,z+t),v(x,0,z+t),.016,nickel,7);
    }
    const x=hinge===1?l:r-.29;
    B(x,-.083,h-.134,x+.29,.043,h-.052,metal);
    B(x+.021,-.094,h-.139,x+.097,-.079,h-.053,gasket);
    B(l+.1,-.036,z+1.067,r-.09,-.018,z+1.106,satin);
  }
}
function portal(index) {
  const x=crossings[index],z=galleryHeight(x),west=index<2;
  const lookEast=index===1||index===3;
  const a=lookEast?alley[1]:alley[3],b=lookEast?alley[3]:alley[1],t=west?entry:exit;
  const y=Math.abs(a-t),head=west?4.142:3.542;
  span([x,a],[x,b],n=>{
    const sz=west?1.124:1.09,h=z+2.438;
    const bounds=[0,(y-3*sz)*.5,y-3*sz,y-sz,y+sz,y+3*sz,(y+3*sz+n)*.5,n];
    for(let j=0;j<7;j++){
      const l=bounds[j],r=bounds[j+1],q=(l+r)*.5;
      if(j===3){
        // Two folded leaves lie along the jambs instead of blocking the
        // 2.1 m accessible aisle in the middle of the other pairs.
        for(const [d,s]of [[l+.006,1],[r-.006,-1]]){
          span([d,0],[d+.019*s,1.042],w=>lite(.006,w-.006,z+.032,h-.017,true,-s));
        }
        B(q-.047,-.118,h+.034,q+.047,.092,h+.119,gasket);
        B(q-.021,-.124,h+.047,q+.021,-.115,h+.086,led);
      }else if(j===2||j===4){
        lite(l+.011,q-.006,z+.022,h-.022,true,1);
        lite(q+.006,r-.011,z+.022,h-.022,true,-1);
      }else lite(l+.006,r-.006,z+.048,h-.022);
      lite(l+.009,r-.005,h+.174,head-.061);
      B(l,-.069,h-.023,r,.106,h+.179,metal);
      if(j===2||j===3||j===4){
        B(l+.015,-.093,h+.026,r-.015,.084,h+.216,bronzeDoor);
        B(q-.118,-.127,h+.058,q+.118,-.09,h+.176,gasket);
        B(q-.081,-.134,h+.089,q+.083,-.127,h+.112,steel);
      }
    }
    for(const [j,d]of bounds.entries()){
      if(j===7||j===0)continue;
      B(d-.046,-.116,z-.057,d+.043,.129,head,bronzeDoor);
      B(d-.029,-.127,z+.037,d+.018,-.113,head-.037,metal);
      B(d-.054,-.147,z-.02,d+.054,.132,z+.191,nickel);
    }
    B(0,-.127,head-.172,n,.162,head+.183,steel);
    B(0,-.17,head-.029,n,.176,head+.252,iron);
    if(index!==3){
      const h=west?4.478:3.932;
      B(0,-.224,h-.328,n,.209,h+.264,shade);
      for(let k=1;k<7;k++)B(k*n/7,-.238,h-.329,k*n/7+.012,-.21,h+.268,gasket);
      if(index===0){
        // The weather canopy projects beyond the pivot doors. Five
        // pairs of inset warm lights run inwards beside the new fascia.
        B(.036,-.708,4.107,n-.035,-.011,4.226,shade);
        B(.024,-.731,4.162,n-.028,-.662,4.256,iron);
        B(.009,-.748,4.231,n-.008,-.151,4.789,dark);
        for(let k=0;k<6;k++){
          B(k*n/6+.027,-.752,4.218,k*n/6+.036,-.741,4.781,iron);
        }
        for(const u of [y-3.402,y,y+3.402]){
          for(let j=0;j<5;j++){
            const t=-.633+j*.419;
            pole(u,t,4.059,4.149,.073,bronzeDoor,10);
            pole(u,t,4.052,4.068,.057,bulb,9);
            if(j%2===1)pole(u+.108,t,4.053,4.088,.032,helios,8);
          }
          emitter(v(u,-.587,4.041),2.969,1.841,0xffd6a1);
        }
        // Recorded coloured returns. Leave undeciphered banners blank.
        B(.322,.206,1.103,.731,.292,2.859,lock);
        B(.353,.201,1.181,.695,.224,2.123,mark);
        B(n-1.278,-.285,4.997,n-.455,-.207,6.142,blue);
        B(n-1.276,-.29,5.337,n-.457,-.282,5.636,metal);
        for(const u of [n-1.259,n-.494])B(u,-.255,6.137,u+.027,.093,6.373,iron);
        type('CF',y-1.972,-.771,h,.595,.263,letter,1,.049,mark);
        type('Toronto Eaton Centre',y+.491,-.772,h,3.992,.281,letter,2,.048,mark);
      } else {
        type(west?'Trinity Square':'Yonge Street',y,-.275,h,west?2.604:2.194,.271,intern,2,.042,mark);
        // Compact double chevron on each side of the entrance name.
        for(const u of [y-1.746,y+1.746]) {
          const A=v(u,-.276,h+.091);
          tube(A,v(u-.074,-.276,h+.013),.015,intern,5);
          tube(A,v(u+.074,-.276,h+.013),.015,intern,5);
          tube(A,v(u,-.276,h-.107),.014,intern,5);
        }
      }
    }
  });
}
function enclosed(a,b,west){
  const [l,u,t,w]=alley;
  const z=galleryHeight((a+b)*.5),h=west?4.229:3.598;
  B(a,u,h-.061,b,w,h+.084,iron);
  B(a,u-.026,z-.083,b,u+.082,h+.059,shade);
  B(a,w-.078,z-.087,b,w+.017,h+.065,shade);
  for(const x of [a+.414,b-.513]){
    B(x-.221,u,h-.078,x+.217,w,h+.031,bronzeDoor);
    for(let j=0;j<9;j++){
      const y=u+.672+1.515*j;
      pole(x,y,h-.158,h-.073,.107,nickel,12);
      pole(x,y,h-.163,h-.151,.083,helios,12);
      if(j===4)emitter(v(x,y,h-.186),4.425,1.633,0xffe9b4);
    }
  }
  for(let j=0;j<11;j++) {
    const x=a+.093+j*(b-a-.18)/10;
    const p=(y,k)=>v(x,y,galleryHeight(x)+k);
    quad(p(u+.059,.018),v(x+.149,u+.059,galleryHeight(x+.149)+.018),
      v(x+.149,w-.04,galleryHeight(x+.149)+.018),p(w-.04,.018),mat);
  }
}
const mat=new M(0x464544,.0214);
function westLink(){
  // Two levels of glazed bridge, with the diagonal rods behind the
  // mullions. Service corridor at 7.21 m and a distinct roof at 13.36.
  const l=1503.231,r=1510.748,b=-1176.979,t=-1163.602;
  span([l,t],[l,b],w=>{
    for(const [j,z]of [4.742,7.079,9.922].entries()){
      const h=[7.033,9.849,13.246][j];
      for(let i=0;i<7;i++) {
        const a=i*w/7,u=(i+1)*w/7;
        // The beam sits behind a nearly clear stripe. Two adjacent
        // sheets carry the stronger blue reflection above and below.
        const Zh=j===2?11.977:j===0?6.152:h;
        sheet(a+.018,u-.018,0,z,Zh,i===2||i===5?satinGlass:high);
        if(j!==1){
          const e=j===2?12.899:h;
          sheet(a+.018,u-.018,0,Zh,e,thin);
          if(e<h)sheet(a+.018,u-.018,0,e,h,high);
        }
        for(const t of [a+.413*(u-a),a+.754*(u-a)]){
          B(t-.008,-.021,z+.021,t+.008,.019,h-.042,skin);
        }
        B(a-.025,-.062,z-.041,a+.025,.076,h+.029,iron);
        B(a+.01,-.029,z-.027,u-.008,.045,z+.018,skin);
        B(a+.01,-.03,h-.072,u-.008,.051,h-.032,shade);
      }
    }
    for(const z of [6.995,12.744]){
      B(0,.069,z,w,.172,z+.108,metal);
      B(0,.071,z-.781,w,.178,z-.682,skin);
      for(let i=0;i<9;i++){
        const x=i*w/9,r=(i+1)*w/9;
        for(const [t1,t2]of [[z-.711,z+.044],[z+.036,z-.719]])tube(v(x,.121,t1),v(r,.121,t2),.042,beam,6);
      }
    }
    B(0,.231,7.141,w,7.32,7.382,skin);
    B(0,.283,9.839,w,7.219,10.024,steel);
    B(0,.061,13.153,w,7.47,13.364,metal);
    B(0,-.063,13.364,w,7.592,13.47,aluminium);
    for(let j=0;j<6;j++){
      const a=.418+j*2.461;
      B(a,.436,13.082,a+.079,7.11,13.245,steel);
      B(a+.008,1.141,13.059,a+.062,3.683,13.082,led);
      B(a,.511,13.472,a+.026,7.268,13.507,skin);
    }
    for(const x of [.181,w-.197])pole(x,.327,4.048,13.236,.161,chalk,12);
  });
  span([r,b],[r,t],w=>{
    for(const z of [7.361,10.026]){
      const h=z>9?13.181:9.848;
      for(let i=0;i<6;i++){
        const x=i*w/6;
        sheet(x,x+w/6,0,z,h,high);
        B(x-.032,-.079,z,x+.037,.124,h,steel);
      }
      B(0,-.067,z-.214,w,.215,z+.034,metal);
    }
  });
  // Daylit lattice between the shallow link and the taller barrel vault.
  for(const [y,d]of [[b,.217],[t,-.213]]){
    B(l,y,4.163,r,y+d,13.273,iron);
    for(let k=0;k<5;k++)B(l+.007,y-.197,4.313+k*1.678,r,y+.201,4.349+k*1.678,satin);
  }
}
export function entranceDoors(){
  group('CF Toronto Eaton Centre • sliding leaves, bronze portals and trussed link');
  for(let j=0;j<4;j++)portal(j);
  enclosed(crossings[0],crossings[1],true);
  enclosed(crossings[2],crossings[3],false);
  westLink();
}

