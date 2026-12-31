// The window grid is not the limestone module. These six narrow paired
// casements cut into three banks of plate glass. The fourth floor
// retreats behind a narrow perimeter terrace and metal sunshade.
import {M,B,X,Y,Z,v,div,quad,rod,rodZ,place,span,beam,frame,panel,slab,
  text,fittedDoor,flasher,zinc,snow,ash,iron,lead,alloy,ivory,cream} from './craft.js';
import {front260,party260} from './queen-260-plan.js';
import {silver,lightAlloy,redBlade,drugName,bright,ink,carmine} from './queen-260-signs.js';
import {smoked,shopLight,whiteMetal,paleLight,linen} from './queen-joinery.js';
export const view=new M(0x729097,-7.46),aqua=new M(0x759396,-8),
  frosted=new M(0x8ea5a0,.393),reflect=new M(0x557788,-7.58),
  slate=new M(0x4d5155,.417),header=new M(0xc2c2c6,.424),
  grey=new M(0x848482,.0214),leadGlass=new M(0x788886,.457),
  hall=new M(0x433e3d,.37918),black=new M(0x27292d,.38);
const soft=new M(0xbeb8aa,.297),warm=new M(0x887a6c,.37923),
  sandstone=[0xbbaea2,0xafa499,0xc5b8ac,0xada39c,0xc1b4ab,0xc3b3a5,0xb8aea8,
    0xb8aba0,0xc2b5a9,0xb9ab9b,0xc7b8aa,0xb9afa4,0xc7bdb3,0xb4a399].map(c=>new M(c,.0212));
export function curtain(a,b,y,z,h,n,lights=[],glass=view,metal=silver){
  const t=.052;
  frame(a,b,y-.027,z,h,t,.167,metal);
  for(let j=1;j<n;j++){
    const x=div(j,n,a,b);
    B(x-.025,y-.026,z+t,x+.025,y+.134,h-t,metal);
    B(x-.033,y+.039,z+t,x+.033,y+.081,h-t,slate);
  }
  for(let h0 of lights)B(a+.037,y-.023,h0-.027,b-.037,y+.119,h0+.027,metal);
  for(let j=0;j<n;j++){
    const lo=div(j,n,a,b),hi=div(j+1,n,a,b);
    panel(lo+.018,hi-.018,y+.048,z+.023,h-.027,glass);
    if(lights.length)B(lo+.022,y+.041,lights[0]-.063,hi-.022,y+.071,lights[0]-.024,slate);
  }
  B(a-.01,y-.073,z-.044,b+.01,y+.203,z+.012,zinc);
}
export function reveal(a,b,y,z,h,n,k,alternate=0){
  B(a,y+.042,z,b,y+.327,h,grey);
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
    const x=div(i,n,a,b),t=div(i+1,n,a,b),
      w=div(j,k,z,h),r=div(j+1,k,z,h),
      m=sandstone[(i*17+j*11+i*j*7+alternate)%sandstone.length];
    B(x+.005,y-.003*(i*j%3),w+.0045,t-.005,y+.068,r-.0045,m);
  }
}
function upperLights(a,b,ng,side) {
  const z=9.357,h=11.287;
  for(let j=0;j<ng;j++){
    const x=div(j,ng,a,b),r=div(j+1,ng,a,b);
    const bars=[x,x+.475,div(1,3,x+.475,r-.475),div(2,3,x+.475,r-.475),r-.475,r];
    for(let i=0;i<5;i++){
      const lo=bars[i],hi=bars[i+1],narrow=i===0||i===4;
      const o=(side*77+j*23+i*39)%13;
      if(narrow){
        frame(lo,hi,.073,z,h,.056,.106,whiteMetal);
        frame(lo+.049,hi-.049,.106,z+.044,h-.042,.039,.05,silver);
        if(i===0)B(lo-.036,.049,z,lo+.043,.242,h,lightAlloy);
      }else B(lo-.023,.084,z,lo+.016,.269,h,lightAlloy);
      panel(lo+.004,hi-.004,.139,z+.021,h-.021,o===1?reflect:view);
      if(o===1||o===5||o===8||o===11||o===2){
        const hem=[9.761,10.173,9.555,10.684,10.977][o%5];
        B(lo+.026,.331,hem,hi-.026,.356,h-.038,o===11?frosted:soft);
        B(lo+.021,.312,hem-.018,hi-.022,.369,hem+.025,lightAlloy);
      }
    }
    frame(x,r,.062,z,h,.045,.153,silver);
    B(x+.031,.075,h-.03,r-.038,.305,h+.043,slate);
    B(x-.008,-.021,z-.043,r+.014,.316,z+.025,alloy);
  }
}
function lintel(a,b,west) {
  const lo=west?1.709:9.127,hi=west?21.834:32.206;
  const n=west?21:24;
  reveal(a,b,0,7.874,9.357,n,3,west?13:4);
  reveal(a,lo,.001,9.357,11.287,west?2:2,4,9);
  reveal(hi,b,.001,9.357,11.287,west?2:3,4,2);
  reveal(a,b,0,11.287,12.446,n,2,west?3:5);
  upperLights(lo,hi,3,west?1:0);
  B(a,-.044,12.402,b,.49,12.499,slate);
  B(a,-.065,12.464,b,.407,12.537,alloy);
  B(a,.363,12.449,b,.531,12.951,slate);
  const count=west?19:24;
  for(let j=0;j<=count;j++){
    const x=div(j,count,a+.062,b-.062);
    B(x-.034,.079,12.479,x+.039,.487,13.179,slate);
    B(x-.049,-.266,13.023,x+.044,.257,13.174,zinc);
  }
  B(a-.029,-.238,13.114,b+.026,.536,13.177,slate);
  B(a-.018,-.317,13.178,b+.014,.542,13.221,alloy);
  B(a-.023,-.324,13.102,b+.018,-.269,13.236,iron);
}
function pharmacyRun(row,y,west=false){
  for(let i=0;i<row.length;i++){
    const [a,b,n]=row[i];
    if(i){
      const t=row[i-1][1];
      B(t-.014,y+.014,3.418,a+.014,y+.468,7.884,header);
      B(t+.012,y,4.527,a-.012,y+.082,7.851,lightAlloy);
    }
    B(a,y+.016,3.616,b,y+.274,4.58,header);
    B(a,y-.021,4.56,b,y+.203,4.607,zinc);
    curtain(a,b,y+.039,4.603,7.861,n,[7.018],west?aqua:view);
    if(west){
      B(a,y+.257,4.563,b,y+.312,7.879,frosted);
      for(let j=1;j<n;j++){
        const x=div(j,n,a,b);
        B(x-.037,y+.241,4.537,x+.035,y+.311,7.851,leadGlass);
      }
    }else{
      for(let j=0;j<n;j++){
        const p=div(j+.5,n,a,b);
        if(i!==0||j>1)shopLight(p,y+1.561,7.851,.28,1.362);
      }
    }
  }
}
function mullion(x,y,z,h,w){
  B(x,y,z,x+w,y+.561,h,header);
  const pts=[z,3.728,6.355,9.259,h];
  for(let i=1;i<pts.length;i++){
    B(x+.009,y-.017,pts[i-1]+.006,x+w-.009,y+.052,pts[i]-.006,lightAlloy);
    B(x+.093,y-.029,pts[i-1]+.009,x+.103,y-.012,pts[i]-.009,zinc);
  }
}
function angle() {
  span(...front260,w=>{
    const a=.117,b=w-.111;
    mullion(-.013,-.003,.097,12.983,.128);
    mullion(b-.004,-.006,.097,12.981,.133);
    B(a,-.012,.066,b,.308,.278,zinc);
    curtain(a,b,.095,.267,3.847,4,[3.011],view);
    B(a,-.006,3.834,b,.469,4.736,header);
    for(let i=0;i<8;i++){
      const l=div(i,8,a,b),r=div(i+1,8,a,b);
      B(l+.004,-.027,3.841,r-.004,.061,4.723,lightAlloy);
    }
    drugName(a+.219,b-.212,-.028,4.281,.347);
    curtain(a,b,.014,4.729,12.988,4,[7.547,8.635,11.268],reflect);
    B(a,.177,7.543,b,.353,8.648,new M(0x6993a1,.492));
    B(a,.183,11.224,b,.317,12.929,new M(0x3a5065,.442));
    for(let i=1;i<4;i++){
      const x=div(i,4,a,b);
      B(x-.036,.139,4.581,x+.037,.361,12.977,alloy);
    }
    // Temporary leasing strip in the 2026 recording. Deliberately no
    // contact names or numbers. Keep the mullions in front of the sign.
    const l=a+.069,r=div(2,4,a,b)-.042;
    B(l,.182,8.624,r,.224,10.304,ink);
    panel(l,r,.181,8.627,9.395,soft);
    text('FOR LEASE',(l+r)/2,.155,9.884,3.317,.482,bright);
    text('OFFICE',(l+r)/2,.158,8.993,1.963,.269,ink);
    for(const [x,m]of [[a+1.039,cream],[b-1.613,carmine]]){
      B(x-.559,.622,4.814,x+.559,.685,5.908,m);
      for(const u of [x-.473,x+.47])rodZ(u,.665,5.858,7.69,.007,iron,5);
      if(m===carmine)text('20X',x,.601,5.47,.79,.338,bright);
      else {
        for(let j=0;j<9;j++){
          const q=j*.431;
          beam(v(x,.616,5.217),v(x+.491*Math.cos(q),.616,5.217+.398*Math.sin(q)),.008,.053,ink,Y);
        }
        text('PC',x,.598,5.069,.347,.155,ink);
      }
    }
    B(-.073,-.036,12.933,w+.056,.584,13.045,zinc);
    B(-.096,-.057,13.007,w+.078,.691,13.074,lightAlloy);
    B(.109,.08,8.621,w-.113,.343,8.688,lightAlloy);
  });
  // Folded corners close the two three-dimensional reveals between
  // the canted display and the main east/west wall lines.
  slab([[.205,6.135],[.726,6.663],[.571,7.101],[.236,7.101]],.097,12.966,silver);
  slab([[6.155,.139],[6.887,.108],[7.118,.437],[6.695,.749]],.097,12.967,silver);
  for(let [a,b]of [[[.279,6.135],[.679,6.702]],[[6.641,.676],[6.188,.163]]])
    span(a,b,w=>B(-.027,-.056,.112,w+.026,.025,12.967,header));
}
export function westSpan(fn){
  place(v(.32,31.13),Y.scale(-1),fn);
}
export function walls260(){
  angle();
  mullion(6.648,.007,.07,12.911,.476);
  mullion(35.389,.022,.066,7.91,.399);
  pharmacyRun([[7.112,14.251,4],[14.682,22.267,4],[22.705,30.168,4],[30.552,35.413,2]],.021);
  lintel(7.103,35.794,false);
  redBlade(7.193,-.084,4.181);
  redBlade(30.367,-.017,4.182);
  westSpan(()=>{
    mullion(24.114,-.116,.076,12.957,.397);
    B(.012,-.027,3.286,.547,.447,7.886,silver);
    pharmacyRun([[.486,7.659,4],[8.069,16.414,4],[16.851,24.183,4]],.023,true);
    lintel(.016,24.169,true);
    redBlade(24.043,-.031,3.916,false);
    redBlade(6.104,-.034,4.319,true);
  });
}
