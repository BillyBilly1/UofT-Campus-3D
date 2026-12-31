// The three distinct parts of the Grange Road community centre.
import {
  M,B,X,Y,Z,v,div,group,place,panel,quad,beam,rod,rodZ,frame,flasher,slab,rim,
  fittedDoor,rainpipe,airUnit,alloy,ash,zinc,lead,onyx,ivory,cream,walnut,
} from './craft.js';
import {sideGlazing,shopLight} from './queen-joinery.js';
import * as c from './settlement-palette.js';
import {
  settlementAxis,settlementOrigin,schoolFence,
  wingWest,wingNorth,wingSouth,poolWest,gymFront,gymLeft,
} from './settlement-plan.js';
import {natatorium} from './natatorium.js';
import {entrance23} from './settlement-entry.js';
import {gym23} from './settlement-gym.js';

const pearl=new M(0xc9c7be,.453),ashlar=new M(0xa29e93,.0214),
  reveal=new M(0x756451,.0215),tea=new M(0x4e5645,.37925),
  sky=new M(0x677880,-7.47),dark=new M(0x394044,-6.11),
  golden=new M(0xe0ad72,1.397),maple=new M(0xb27b54,.0218),
  shale=new M(0x525352,.343),mist=new M(0xc6d2cc,.0219),
  fabric=new M(0x9f957e,.0219),steel=new M(0x4d5050,.42);
const a=wingWest,b=poolWest,n=wingNorth,s=wingSouth;
const w=b-a,h=8.191;
const roof=[[.074,s-.111],[gymLeft,s-.111],[gymLeft,gymFront],
  [b+.083,gymFront],[b+.083,n+.148],[.074,n+.148]];
function windows(l,r,z,top,k,level,count){
  const width=(r-l)/count,mid=z+(top-z)*.476,tr=mid+.381;
  const y=.071;
  frame(l,r,y,z,top,.058,.128,pearl);
  B(l-.057,-.061,z-.084,r+.057,.254,z+.018,c.lintel);
  B(l-.079,-.09,z-.023,r+.078,.247,z+.036,c.sill);
  for(let u of [l-.089,r+.021])B(u,.004,z,u+.066,.719,top,reveal);
  B(l-.036,.002,top-.01,r+.046,.576,top+.061,c.post);
  for(let j=0;j<count;j++){
    const x=l+j*width,p=x+width;
    if(j)B(x-.029,y+.008,z+.043,x+.026,y+.116,top-.038,c.sill);
    const g=j%2===1&&k%3===0?sky:(k+j*3)%5===1?c.window:dark;
    panel(x+.022,p-.022,y+.048,z+.05,top-.04,g);
    B(x+.019,y+.022,mid-.041,p-.019,y+.11,mid+.021,pearl);
    B(x+.019,y+.011,tr-.032,p-.018,y+.123,tr+.035,c.rim);
    if(j%2===1){
      frame(x+.043,p-.046,y-.024,mid+.007,tr-.009,.043,.121,c.sill);
      B(x+.083,y+.103,mid+.047,p-.087,y+.224,tr-.059,c.charcoal);
      B(x+.127,y+.058,mid+.034,x+.194,y+.104,mid+.079,shale);
    }
    if((k*2+j*17)%11<3){
      const low=tr-.108-.452*((k+j)%3);
      B(x+.064,y+.204,low,p-.062,y+.234,top-.034,j===3?fabric:mist);
      B(x+.047,y+.207,low-.017,p-.045,y+.243,low+.025,c.metal);
    }
  }
  // Recessed rooms, not a backing film on the glass.
  B(l-.061,1.836,z-.08,r+.082,1.939,top+.055,k%4===0?tea:c.hall);
  B(l,.129,z-.099,r,1.892,z+.018,c.floor);
  B(l+.008,.148,top-.024,r-.006,1.902,top+.029,c.ceiling);
  if(k%4!==1){
    shopLight((l+r)/2,.843,top-.004,(r-l)*.53,.111,k%2===0?c.whiteLight:golden);
    B(l+.323,1.441,z+.019,r-.117,1.696,z+.388,maple);
    B(l+.309,1.393,z+.368,r-.087,1.707,z+.434,c.post);
    for(let j=0;j<5;j++){
      const x=l+.505+j*.108;
      B(x,1.453,z+.416,x+.088,1.626,z+.529+.027*((j+k)%5),[maple,c.sill,c.steel,c.leaf][(k+j)%4]);
    }
  }
  for(let x of [l-.056,r-.01])B(x,.447,z-.023,x+.065,1.874,top+.029,c.wall);
}
function dayDoor(l,r,k){
  const x=(l+r)/2;
  B(l,0,.135,x-.604,.279,2.853,c.earth);
  B(x+.618,0,.146,r,.276,2.857,c.earth);
  B(x-.621,.668,.128,x+.629,.843,2.774,c.cold);
  B(x-.607,.059,.172,x+.611,.733,.235,c.toe);
  fittedDoor(x-.613,x+.617,.052,.221,2.546,c.metal,c.window,false);
  sideGlazing(x-.616,x+.619,.054,2.51,2.855,c.rim,2,0,sky);
  B(x-.822,-.423,2.769,x+.838,.173,2.882,c.lintel);
  B(x-.854,-.446,2.859,x+.865,.182,2.951,c.oxidized);
  B(x-.875,-.053,1.317,x-.72,.047,1.557,c.metal);
  rod(v(x-.797,-.04,1.461),v(x-.797,-.077,1.461),.047,c.blue,8);
}
function facade(w,n,side,entry=[],solid=[],blank=[]){
  const span=(w-.288)/n,z=3.483;
  B(.019,-.011,.093,w-.009,.351,.393,c.toe);
  B(.018,-.018,2.848,w-.022,.371,5.168,c.earth);
  B(.021,-.017,7.524,w-.023,.387,8.137,c.clay);
  B(.016,-.072,7.491,w-.015,.364,7.769,c.post);
  B(-.026,-.079,7.773,w+.016,.438,7.882,c.sill);
  B(.029,-.058,2.786,w-.008,.385,2.937,c.lintel);
  B(.035,-.061,5.085,w-.033,.352,5.196,c.lintel);
  B(.021,.332,z-.096,w-.016,2.353,z+.102,c.floor);
  for(let j=0;j<=n;j++){
    const x=.144+span*j;
    B(x-.112,-.086,.173,x+.114,.395,7.914,c.post);
    B(x-.128,-.101,.131,x+.127,.389,.461,c.toe);
    B(x+.084,-.093,.467,x+.116,.042,7.47,c.lintel);
    if(j===n)continue;
    const l=x+.111,r=x+span-.112,k=j+side*15;
    if(entry.includes(j))dayDoor(l,r,k);
    else if(solid.includes(j)){
      B(l,0,.321,r,.391,2.872,c.clay);
      if(side===1){
        B(l+.259,-.051,1.129,r-.248,.061,1.761,c.steel);
        for(let f=0;f<7;f++){
          const z=1.19+f*.075;
          B(l+.317,-.085,z,r-.293,-.035,z+.036,c.rim);
        }
      }
    }else{
      const low=side===2?1.941:1.133;
      B(l,.001,.302,r,.373,low,c.clay);
      windows(l+.046,r-.045,low,2.837,k,0,5);
    }
    if(blank.includes(j))B(l,-.003,5.067,r,.447,7.533,c.earth);
    else windows(l+.041,r-.044,5.169,7.534,k+7,1,5);
  }
  for(let j=1;j<n;j++){
    if(j%4===2){
      const x=.144+span*j;
      rainpipe(x,-.173,.408,7.945,.043,c.rim,c.metal);
      B(x-.071,-.212,7.681,x+.071,.052,7.864,c.steel);
    }
  }
}
function wings(){
  place(v(b,n),X.scale(-1),()=>facade(w,7,0,[4,6],[0,1],[]));
  place(v(a,n),Y.scale(-1),()=>facade(n-s,4,1,[1],[0,3],[0]));
  place(v(a,s),X,()=>facade(gymLeft-a,5,2,[4],[0,2,3],[]));
  B(a+.094,s+.113,3.361,gymLeft-.021,n-.168,3.632,c.lintel);
  B(gymLeft-.026,gymFront-.046,3.327,b-.126,n-.121,3.616,ashlar);
  for(let z of [1.108,5.178]){
    B(a+.025,s+.061,z,a+.285,n-.074,z+.044,c.lintel);
  }
  B(a-.046,s-.047,.093,a+.241,s+.279,7.882,c.post);
  B(a-.059,n-.268,.062,a+.243,n+.023,7.887,c.post);
  B(b-.318,gymFront-.048,.097,b,n+.067,7.837,c.earth);
  for(let t of [4.236,8.889,13.274,18.568])
    B(b-.293,t-.089,.121,b+.068,t+.095,7.909,c.post);
  // A protected return door leads from the vestibule into the corridor.
  B(25.308,n-.431,.158,28.871,n+.198,2.843,c.wall);
  B(25.411,n+.165,.136,28.763,n+.263,2.742,c.cold);
  B(25.817,n+.129,.211,26.658,n+.267,2.427,c.metal);
  for(let r of [a+.619,b-1.731]) {
    B(r,n+.013,3.014,r+.245,n+.137,3.233,steel);
    B(r+.014,n+.079,3.036,r+.223,n+.157,3.141,c.whiteLight);
  }
}
function lid(){
  slab(roof,7.94,h,c.post,c.membrane,c.ceiling);
  rim(roof,8.096,8.398,.161,c.sill);rim(roof,8.346,8.423,.185,c.rim);
  for(let j=1;j<23;j++){
    const x=.26+j*1.376;
    B(x,x>23.409?3.915:-.324,h-.015,x+.018,18.607,h+.006,c.chalk);
  }
  for(let [x,t,w,d,g]of [
    [11.796,5.923,2.089,1.415,1.064],[13.318,3.432,1.972,2.35,.973],
    [18.137,6.84,2.167,2.893,1.367],[11.775,10.482,1.829,2.351,1.061],
  ])airUnit(x,t,h,w,d,g,1,c.ivory);
  const k=14.286,y=8.316; // twin shafts at 104.4 m ASL
  B(k,y,h-.071,k+1.968,y+1.804,11.656,c.lintel);
  B(k-.079,y-.051,11.519,k+2.024,y+1.867,11.684,c.sill);
  B(k-.024,y-.042,11.623,k+1.984,y+1.856,11.712,ashlar);
  for(let j=0;j<2;j++){
    const x=k+.167+j*.86;
    B(x,y+.263,11.658,x+.738,y+1.486,11.836,c.rim);
    B(x+.048,y+.311,11.811,x+.688,y+1.414,11.843,c.charcoal);
    for(let t=0;t<7;t++){
      const a=y+.361+t*.153;
      B(x+.007,a,11.835,x+.721,a+.026,11.881,steel);
    }
  }
  B(29.293,9.527,h-.052,32.354,12.118,9.184,c.lintel);
  B(29.194,9.419,9.124,32.318,12.194,9.382,c.rim);
  for(let i=0;i<7;i++){
    const x=29.326+i*.416;
    B(x,9.503,9.34,x+.393,12.143,9.401,c.membrane);
  }
  for(let [x,t,g]of [[12.252,7.394,8.76],[17.934,8.216,8.799],[11.573,10.653,8.71],[15.536,4.531,8.812]])
    flasher(x,t,h,g,.071,c.rim);
  for(let [u,t,x,y]of [[16.159,9.412,29.338,9.387],[15.221,4.153,18.942,4.156],
    [17.088,4.169,17.084,9.398]]){
    rod(v(u,t,8.344),v(x,y,8.344),.029,c.steel,7);
    for(let j=0;j<4;j++){
      const a=div(j,4,u,x),b=div(j,4,t,y);
      B(a-.045,b-.068,8.184,a+.044,b+.072,8.338,c.toe);
    }
  }
}
function fence(x,y,r,t,h){
  const alongX=r-x>t-y;
  const length=alongX?r-x:t-y,span=Math.max(1,Math.ceil(length/2.261));
  place(v(alongX?x:(x+r)/2,alongX?(y+t)/2:y),alongX?X:Y,()=>{
    for(let i=0;i<=span;i++){
      const x=div(i,span,.032,length-.032);
      B(x-.034,-.035,.202,x+.035,.034,h+.026,c.black);
      B(x-.053,-.05,h,x+.051,.049,h+.074,steel);
    }
    for(let i=0,n=Math.ceil(length/.122);i<n;i++){
      const x=div(i+.5,n,0,length);
      B(x-.011,-.016,.287,x+.012,.016,h-.039,c.charcoal);
    }
    for(let z of [.351,h-.122])
      B(.029,-.026,z,length-.026,.028,z+.042,c.black);
  });
}
function forecourt(){
  for(let [i,p]of schoolFence.entries())fence(...p,i<4?1.861:1.323);
  // Long ash-coloured pavers. Alternating mitred half ends, staggered
  // joints right up to the vestibule and the return to the classroom.
  function pavers(l,t,r,n,rows){
    const width=.359,dy=(n-t)/rows;
    const cool=[0x89878a,0x969496,0x908f91,0x858385,0x8a898a].map(x=>new M(x,.0213));
    for(let j=0;j<rows;j++){
      const y=t+j*dy,next=y+dy;
      for(let i=0;i<1+(r-l)/width;i++){
        const x=l+width*(i-.5*(j%2)),a=Math.max(x,l),b=Math.min(r,x+width);
        if(b-a<.019)continue;
        const k=Math.floor(Math.abs((i*171+j*31+i*j*113)%1267)/53);
        const z=.217+(k%3)*.0009;
        quad(v(a+.003,y+.002,z),v(b-.003,y+.002,z),v(b-.003,next-.003,z),v(a+.003,next-.003,z),cool[k%5]);
      }
      B(l,y-.001,.208,r,y+.005,.214,c.line);
    }
  }
  pavers(20.338,18.839,22.744,23.326,26);
  pavers(20.339,23.326,29.229,24.365,6);
  pavers(22.49,24.365,29.229,30.408,35);
  B(29.238,23.793,.207,32.369,28.768,.241,c.slab);
  B(29.303,23.901,.236,32.272,28.572,.264,new M(0x655344,.0213));
  for(let j=0;j<13;j++){
    const u=31.991+j*2.536;
    B(u,j===7?26.388:24.145,.211,u+.012,29.755,.224,c.line);
    if(j<12&&j!==7) B(u+.081,24.601,.214,u+.151,25.332,.223,c.chalk);
  }
  for(let t of [29.071,29.761]){
    B(32.159,t,.208,62.489,t+.018,.225,c.line);
  }
  for(let u of [40.915,43.527,53.543]){
    B(u-.753,25.121,.197,u+.737,25.378,.318,c.toe);
    for(let x of [-.531,.394])B(u+x,25.129,.313,u+x+.124,25.369,.321,c.yellow);
  }
}
export function settlement(){
  natatorium();gym23();entrance23();
  group('University Settlement · Grange Park wing and daycare windows');
  place(v(...settlementOrigin),v(...settlementAxis),wings);
  group('University Settlement · classroom roof, shaft pair and hatch');
  place(v(...settlementOrigin),v(...settlementAxis),lid);
  group('University Settlement · fenced play court and north apron');
  place(v(...settlementOrigin),v(...settlementAxis),forecourt);
}
