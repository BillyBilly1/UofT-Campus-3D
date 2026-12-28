// The ticket-holder entrance is under the west stands. The two blue
// overhead doors and the cambered strip of windows face the south yard.
import { M, B, v, pair, quad, tri, rod, panel, emitter, pavement, span } from './detail.js';
import { pressed, backBond, clear, glass, black, iron, cast, galv, porcelain, lamp, shade, pale } from './arena-brick.js';
import { varsityLetters } from './arena-type.js';
import { boxSection } from '../quad/core/sport.js';
import { faceBrick } from '../../../../engine/materials/masonry.js';
import { rinkGate } from '../../../../simulation/campus/grandstand.js';
const brick=new M(0xab553d,faceBrick), pink=new M(0xa76451,faceBrick),
  scarlet=new M(0x7e201c,.43), oak=new M(0x665246,.0218), duct=new M(0xb7b5af,.44),
  satin=new M(0xc5c6c1,.51), aluminium=new M(0x9e9d98,.49), concrete=new M(0xa59d94,.0229),
  blue=new M(0x1b568e,.337), blueEdge=new M(0x1a3f6a,.368), glaze=new M(0x799299,-7),
  yellow=new M(0xedc44a,.29), white=new M(0xdadada,.31), wall=new M(0x766756,.0213),
  navy=new M(0x153b5d,.39), red=new M(0xb44334,.37);
function sticker(x,y,z,r){
  const point=i=>v(x+r*Math.cos(Math.PI*i/8),y,z+r*Math.sin(Math.PI*i/8));
  for(let j=0;j<16;j++)tri(v(x,y,z),point(j),point(j+1),yellow);
  for(let i=-1;i<=1;i++)panel(x-.683*r,x+.683*r,y-.005,z+i*.267*r,z+i*.267*r+.007,black);
}
function doubleEntry(c,y) {
  const a=c-.984,b=c+.984;
  B(a-.051,y-.072,.158,a+.022,y+.124,2.841,porcelain);
  B(b-.022,y-.072,.158,b+.051,y+.124,2.841,porcelain);
  B(a,y-.049,2.407,b,y+.069,2.829,porcelain);
  B(a,y-.061,2.411,b,y+.055,2.461,aluminium);
  B(a,y-.121,.169,b,y+.11,.198,satin);
  for(const s of pair){
    const l=c+(s<0?-.963:.012),r=l+.951;
    panel(l,r,y+.049,.253,2.398,glass);
    for(const x of [l+.054,r-.054]){
      B(x-.054,y-.053,.188,x+.054,y+.066,2.397,porcelain);
      B(x-.027,y-.064,.218,x-.013,y-.056,2.381,white);
    }
    for(const [z,h] of [[.184,.428],[1.092,1.324],[2.273,2.402]])
      B(l,y-.04,z,r,y+.076,h,porcelain);
    for(const z of [.441,1.079,1.334,2.262])B(l+.103,y-.021,z-.011,r-.105,y+.057,z+.011,galv);
    const x=c+s*.085;
    for(const z of [1.028,1.43])rod(v(x,y-.051,z),v(x,y-.151,z),.017,aluminium,8);
    rod(v(x,y-.151,1.014),v(x,y-.151,1.446),.019,satin,9);
    B(l+.064,y+.096,1.069,r-.046,y+.166,1.13,galv);
    if(c<0) {
      sticker(c+s*.319,y-.018,1.621,.093);
      B(c+s*.319-.113,y-.012,1.781,c+s*.319+.113,y+.038,2.059,white);
      for(let j=0;j<6;j++)panel(c+s*.319-.089,c+s*.319+.089,y-.015,1.818+.031*j,1.828+.031*j,iron);
    }
  }
}
export function publicEntry(mid,w) {
  // Local X points south as a spectator comes in from the concourse.
  const y=rinkGate.x-710.524;
  span([mid,0],[mid+1,0],()=>{
    const a=-w,b=w;
    B(a,y,.152,-3.083,.026,2.898,brick);
    B(3.083,y,.152,b,.026,2.898,brick);
    B(a,y-.041,2.838,b,.08,3.769,brick);
    B(a,y-.091,3.74,b,.091,3.829,aluminium);
    B(a,y-.099,2.782,b,.063,2.869,galv);
    for(let i=-4;i<=4;i++)B(i-.038,y-.119,2.752,i+.038,y+.499,2.793,duct);
    for(const s of pair) {
      const x=s*3.321;
      B(x-.226,y-.134,.135,x+.226,.124,2.779,concrete);
      B(x-.241,y-.143,.143,x+.241,.157,.264,cast);
      for(let j=1;j<5;j++)B(x-.209,y-.139,.468*j,x+.207,y-.134,.468*j+.006,cast);
      B(x-.082,y-.153,1.55,x+.082,y-.13,1.706,white);
      rod(v(x-.052,y-.164,1.681),v(x+.048,y-.164,1.577),.009,red,5);
      B(x-.22,y-.133,3.81,x+.22,y+.054,3.872,iron);
    }
    // Brushed individual letters and their offset standoffs.
    varsityLetters(y);
    for(const i of [-1,0,1])doubleEntry(i*2.036,y+.095);
    B(-.188,y-.023,2.486,.188,y+.048,2.737,satin);
    B(-.147,y-.052,2.519,.147,y-.023,2.709,scarlet);
    B(-.209,y+.197,3.85,.209,y+.464,4.002,black);
    B(-.266,y-.087,3.861,.266,y+.249,4.047,iron);
    B(-.211,y-.046,3.832,.211,y+.155,3.873,lamp);
    // Vestibule visible through the six door lights.
    B(-3.119,y-.262,.019,3.119,4.952,.172,concrete);
    B(-3.162,y+.037,2.707,3.162,4.951,2.779,duct);
    B(-3.177,4.866,.111,3.171,4.981,2.788,shade);
    for(const s of pair){
      const t=s*3.121;
      B(t-.061,y+.059,.071,t+.061,4.913,2.843,backBond);
      B(t-.099,y+.147,.189,t+.098,4.879,.399,navy);
      B(s*1.32-.047,y+.759,2.672,s*1.32+.047,3.852,2.722,lamp);
      B(s*2.451-.363,2.767,.168,s*2.451+.362,4.68,1.032,navy);
      B(s*2.451-.398,2.71,1.032,s*2.451+.398,4.78,1.108,oak);
      emitter(v(s*1.654,y-.223,2.708),5.2,9,0xffeddd,3);
    }
    for(let i=-2;i<=2;i++)B(i*.847-.041,4.288,.17,i*.847+.041,4.77,2.636,galv);
    for(const z of [.273,1.095,2.566])B(-1.725,4.303,z,1.725,4.888,z+.11,aluminium);
    panel(-1.685,1.685,4.406,.347,2.64,clear);
  });
}
function overhead(x) {
  const a=x-1.784,b=x+1.784;
  B(a,.108,.121,b,.357,3.26,blueEdge);
  for(let i=0;i<9;i++){
    const z=.214+i*.332;
    B(a,.051,z,b,.126,z+.314,blue);
    for(let j=0;j<3;j++){
      const t=z+.064+j*.071;
      B(a+.022,.04,t,b-.023,.055,t+.013,blueEdge);
    }
    for(const u of [a+.106,b-.106])B(u-.029,.013,z+.087,u+.029,.058,z+.221,aluminium);
  }
  for(const u of [a,b]){
    B(u-.059,-.045,.174,u+.059,.274,3.291,iron);
    B(u-.068,-.079,.167,u+.066,.174,1.232,galv);
    B(u-.171,-.198,.179,u+.162,-.064,.363,black);
  }
  B(a,-.116,3.173,b,.282,3.294,iron);
  B(a+.103,-.091,.149,b-.104,.251,.223,black);
}
const returns=[[710.49,446.8],[712.53,446.7],[713.57,445.79],[734.05,445.81],
  [734.91,446.79],[736.91,446.77],[736.92,447.84],[739.71,447.84]];
export const wingSouth=[...returns,[739.71,456.462],[710.49,456.469]];
export const wingNorth=[[712,535.706],[754.7,535.736],[754.65,542.07],[733.83,541.9],[712,541.46]];
function longWindow() {
  // Twenty-two pairs of lights plus the angled ends. The steel sash
  // wraps the two sloping faces, below a narrow black cap.
  const sill=4.427,transom=5.742,h=7.114;
  const path=returns.slice(1,5);
  let at=0;
  for(const [i,a] of path.slice(0,-1).entries()){
    const b=path[i+1],n=i===1?22:1;
    span(a,b,w=>{
      for(let j=0;j<n;j++) {
        const l=w*j/n,r=w*(j+1)/n;
        const low=i===1?0:i===0?.406:0,high=i===1?0:i===2?.408:0;
        const t=v(l,0,h-low),s=v(r,0,h-high);
        if(i!==1){
          tri(t,s,v(low?l:r,0,h),pink);
          boxSection(t,s,.082,.186,porcelain);
        }
        quad(v(l,.117,sill),v(r,.117,sill),v(r,.117,s.z),v(l,.117,t.z),glaze);
        B(l-.032,-.059,sill,l+.033,.219,t.z,porcelain);
        B(l+.011,-.13,sill,l+.045,.024,t.z-.019,satin);
        B(l,-.08,transom-.041,r,.213,transom+.044,porcelain);
        B(l,-.068,sill-.079,r,.23,sill+.035,galv);
        if(i===1)B(l,-.051,h-.063,r,.221,h+.037,porcelain);
        if(at%4===0)B(l-.039,.201,sill,l+.071,2.071,h,iron);
        at++;
      }
      B(w-.035,-.061,sill,w+.021,.262,i===2?h-.409:h,porcelain);
      panel(0,w,0,7.113,7.987,pink);
      B(0,-.156,4.272,w,1.839,4.431,duct);
      B(0,-.187,4.223,w,.129,4.277,iron);
      B(0,-.097,7.951,w,.16,8.138,backBond);
      B(0,-.136,8.111,w,.182,8.173,galv);
      for(let k=0;k<n;k++){
        const x=k*w/n;
        B(x-.023,-.065,3.425,x+.025,.018,4.232,pale);
      }
      panel(0,w,-.039,3.421,4.263,pink);
    });
  }
  B(712.405,445.922,4.283,735.001,449.377,4.426,shade);
  B(712.562,445.908,7.109,735.088,449.495,7.261,shade);
  B(712.661,449.398,4.337,735.102,449.53,7.181,shade);
  for(const s of pair)B(723.79+s*11.563,446.5,4.171,723.871+s*11.564,449.53,7.289,backBond);
  for(const x of [715.415,720.778,725.092,730.799]){
    B(x-.051,448.602,4.383,x+.047,449.512,7.126,galv);
    B(x-.103,447.211,7.033,x+.102,448.917,7.165,lamp);
  }
  for(const z of [4.86,5.036,6.603])rod(v(712.634,447.517,z),v(734.846,447.517,z),.051,iron,7);
}
function utilityDoor(c,double=false){
  const n=double?2:1;
  for(let i=0;i<n;i++){
    const x=c+(i-(n-1)/2)*1.07;
    B(x-.523,.036,.173,x+.524,.173,1.167,paint);
    B(x-.523,.036,2.107,x+.524,.173,2.475,paint);
    for(const s of pair){
      const m=x+.405*s;
      B(m-.119,.036,1.154,m+.119,.173,2.11,paint);
      B(x+s*.307-.022,.02,1.141,x+s*.307+.022,.153,2.137,black);
    }
    for(const z of [1.143,2.084])B(x-.326,.019,z,x+.326,.168,z+.046,black);
    panel(x-.306,x+.306,.093,1.173,2.101,clear);
    B(x-.472,-.063,.17,x+.47,.05,.366,iron);
    const q=x+(i===0?.407:-.407);
    B(q-.051,-.021,.968,q+.051,.079,1.103,duct);
    B(q-.121,-.08,1.012,q+.069,.028,1.044,galv);
    for(const z of [.473,1.298,2.197])B(x-.535,-.019,z,x-.479,.048,z+.111,galv);
  }
  const d=n*.538;
  for(const s of pair)B(c+s*d-.047,-.059,.143,c+s*d+.047,.181,2.541,iron);
  B(c-d-.066,-.089,2.403,c+d+.066,.112,2.573,iron);
  B(c-d-.058,-.139,.125,c+d+.053,.12,.195,aluminium);
}
const paint=new M(0x504b47,.39);
function shutter(a,b,z,h){
  B(a,-.122,z,b,.061,h,iron);
  panel(a+.04,b-.04,-.13,z+.059,h-.058,black);
  for(let k=z+.087;k<h-.1;k+=.096){
    const u=v(a+.05,-.209,k),t=v(b-.05,-.209,k);
    quad(u,t,t.add(v(0,.089,.061)),u.add(v(0,.089,.061)),galv);
    B(a+.049,-.215,k-.013,b-.057,-.199,k+.01,iron);
  }
  for(let x=a+.901;x<b-.188;x+=.996)B(x,-.224,z,x+.049,-.11,h,iron);
}
function cap(l,r,h) {
  B(l,-.07,h-.181,r,.251,h,backBond);
  B(l,-.115,h-.017,r,.284,h+.062,galv);
  B(l,-.125,h-.071,r,-.104,h+.031,iron);
}
function sideReturn(a,b,mode) {
  span(a,b,w=>{
    panel(0,w,0,-.271,.421,concrete);
    panel(0,w,0,.421,8.11,pink);
    cap(0,w,8.117);
    if(mode==='west') {
      shutter(.82,4.762,3.453,5.644);
      B(6.252,-.124,.276,8.429,.041,2.81,galv);
      shutter(6.387,8.285,1.843,2.64);
    }
    if(mode==='east') {
      shutter(1.527,4.029,1.299,2.911);
      for(const x of [1.05,5.744,6.054]) {
        rod(v(x,-.133,.324),v(x,-.133,7.648),.043,galv,7);
        for(const z of [1.127,2.886,5.034,6.583])B(x-.087,-.187,z,x+.087,.015,z+.048,iron);
      }
      B(5.49,-.235,1.521,6.315,.04,2.174,duct);
      B(5.58,-.261,1.903,5.764,-.219,2.069,black);
    }
  });
}
export function loading(){
  longWindow();
  for(const i of [0,4,5,6,7,9])sideReturn(wingSouth[i],wingSouth[(i+1)%10],i===7?'east':i===9?'west':'');
  for(const i of [1,3])span(returns[i],returns[i+1],w=>{
    B(0,0,-.183,w,.131,3.448,pink);
    B(0,-.058,.067,w,.177,.429,cast);
  });
  span(returns[2],returns[3],w=>{
    B(2.115,1.923,.087,11.871,2.141,2.598,shade);
    for(const x of [2.183,3.448,9.069,11.553])B(x-.074,.098,.086,x+.071,2.064,2.608,wall);
    B(2.152,.096,2.419,11.764,2.081,2.517,cast);
    B(2.152,.096,.081,11.764,2.081,.177,cast);
    for(const x of [2.466,9.465,10.687]){
      B(x,1.375,.172,x+.664,1.942,1.89,iron);
      for(const z of [.345,1.267,1.674])B(x+.029,1.364,z,x+.621,1.439,z+.042,galv);
    }
    let l=0;
    for(const [a,b] of [[2.239,3.39],[9.14,11.478],[12.796,16.424],[16.911,w]]){
      panel(l,a,0,-.148,3.439,pink);
      B(l,-.036,.111,a,.239,.429,cast);
      panel(a,b,0,a>=12?3.255:2.428,3.441,backBond);
      if(a<12)utilityDoor((a+b)/2,a>9);
      else overhead((a+b)/2);
      l=b;
    }
    shutter(4.139,6.387,1.081,2.191);
    // Soft white shelter in the west half of the court on the 2024 pass.
    B(2.044,-.851,2.481,6.073,.141,2.618,duct);
    for(const x of [2.143,5.974])rod(v(x,0,3.115),v(x,-.791,2.616),.028,galv,6);
    for(const x of [3.868,7.523])B(x-.063,-.171,1.129,x+.062,.029,2.41,iron);
    B(8.716,-.118,2.616,11.948,.026,2.821,galv);
    B(8.817,-.176,2.597,11.884,-.072,2.709,lamp);
    emitter(v(10.316,-.332,2.487),5.142,8.36,0xffedce,2);
    // Two cable drums and a light over the paired lift doors.
    for(const x of [12.534,16.673,20.141]){
      B(x-.147,-.174,3.24,x+.147,.023,3.444,iron);
      B(x-.111,-.19,3.288,x+.114,-.153,3.389,lamp);
    }
    pavement(1.991,-3.425,w-.21,.033);
    pavement(8,-19.14,12.58,-3.423);
  });
}
export function plantWalls(){
  for(const [i,a] of wingNorth.entries()){
    if(i===0)continue;
    const b=wingNorth[(i+1)%wingNorth.length];
    span(a,b,w=>{
      const h=i===1?6.23:i===4?6.432:i===2?6.231:6.427;
      panel(0,w,0,-.152,.607,concrete);
      panel(0,w,0,.607,h,backBond);
      cap(0,w,h);
      if(i===1||i===4){
        shutter(1.182,4.624,1.422,4.549);
        for(const d of [.691,w-.57])B(d-.123,-.107,.303,d+.123,.016,h-.115,pressed);
      }else{
        const columns=i===2?[.223,5.612,11.194,16.022,w-.269]:[.278,4.813,10.536,16.322,w-.267];
        for(const d of columns){
          B(d-.182,-.113,.14,d+.183,.053,h-.142,pressed);
          B(d-.218,-.146,.181,d+.217,.084,.624,concrete);
          B(d-.214,-.166,h-.454,d+.214,.121,h-.121,cast);
        }
        for(const d of (i===2?[0,1,2]:[0,2])){
          const l=columns[d]+.651,r=columns[d+1]-.726;
          shutter(l,r,1.691,h-1.116);
          B(l-.138,-.203,1.533,r+.14,.042,1.732,pale);
        }
        const c=i===2?18.171:7.812;
        B(c-1.354,-.187,.178,c+1.364,.086,2.829,galv);
        B(c-1.227,-.194,.162,c+1.229,-.181,2.697,black);
        span([c,-.244],[c+1,-.244],()=>utilityDoor(0,true));
        B(c-1.428,-.337,2.931,c+1.424,.052,3.032,iron);
        B(c-.454,-.211,2.898,c+.456,.048,2.934,lamp);
        if(i===3){
          for(const x of [17.038,17.268,20.032,20.261]){
            rod(v(x,-.185,.438),v(x,-.185,5.765),.057,galv,8);
            rod(v(x,-.181,5.74),v(x,.091,5.98),.056,galv,8);
          }
          B(16.934,-.289,.725,20.489,.026,1.774,galv);
          for(let x=17.022;x<20.387;x+=.478)B(x,-.311,.744,x+.031,-.271,1.758,iron);
        }
      }
    });
  }
}
