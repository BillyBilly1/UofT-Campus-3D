// 260 Queen West. The leasing sheet shows a west suite, the corner
// lounge, a north kitchenette and the doors to a narrow private terrace.
// Furniture is reconstructed only at the perimeter openings.
import {M,B,X,Y,Z,v,pi,tau,div,quad,rod,rodZ,place,span,beam,frame,panel,slab,
  text,emitter,fittedDoor,rainpipe,ivory,snow,zinc,ash,onyx,alloy,iron,lead,cream} from './craft.js';
import {front260,party260} from './queen-260-plan.js';
import {silver,lightAlloy} from './queen-260-signs.js';
import {curtain,hall,view,frosted,slate,grey,black,reflect} from './queen-260-walls.js';
import {shopLight,whiteMetal,glassLight,paleLight,linen,smoked} from './queen-joinery.js';

const white=new M(0xd3cfc6,.0214),sand=new M(0x9a968c,.0214),
  cloud=new M(0xa39c91,.0213),carpet=new M(0x777577,.0213),
  pale=new M(0xa6baad,.0218),coir=new M(0x495d51,.0218),
  walnut=new M(0x8f6133,.0218),wood=new M(0xbb9467,.0218),
  maple=new M(0xc8965e,.0218),coal=new M(0x393a41,.0215),
  screen=new M(0x1a212b,.43),fibres=new M(0x58787d,.29),
  leather=new M(0x242634,.264),upholstery=new M(0xadaeac,.233),
  boucle=new M(0xb9b5af,.226),birch=new M(0xe0c599,.0218),shade=new M(0x756755,.37914),
  slabStone=new M(0xb5a89a,.0212),tan=new M(0xaa9e93,.0212),
  whiteBrick=new M(0xb9bab4,.0215),clay=new M(0x4b4338,.0213),
  slateBrick=new M(0x51494a,.0215),zincBlue=new M(0x646d71,.412);
const loungeFloor=8.631,patio=8.706;
function plant(x,y,z,r,box){
  if(box){
    B(x-r,y-r,z,x+r,y+r,z+.268,walnut);
    for(let j=0;j<3;j++)B(x-r-.012,y-r-.011,z+.015+.086*j,x+r+.012,y+r+.013,z+.09+.086*j,wood);
  }else rodZ(x,y,z,z+.267,r*.74,white,10,r);
  rodZ(x,y,z+.251,z+.277,r*.91,clay,12);
  rodZ(x,y,z+.274,z+.973,.014,walnut,5);
  for(let j=0;j<17;j++){
    const t=j*2.3999632,d=v(Math.cos(t),Math.sin(t)),s=v(-d.y,d.x);
    const a=v(x,y,z+.405+j*.039),b=a.add(d.scale(.276+.093*Math.sin(j*3.762))).add(Z.scale(.129));
    const p=a.add(b).scale(.5).add(Z.scale(.063)),r=p.add(s.scale(.063)),l=p.sub(s.scale(.056));
    quad(a,l,b,r,j%3?coir:pale);
    quad(r,b,l,a,j%3?coir:pale);
  }
}
function conference(cx,cy,angle,w,length,count){
  place(v(cx,cy,loungeFloor),v(Math.cos(angle),Math.sin(angle)),()=>{
    B(-w/2,-length/2,.706,w/2,length/2,.762,ivory);
    for(const y of [-.35,.35]){
      B(-w*.279,y*length-.064,0,w*.279,y*length+.064,.71,white);
      B(-.134,y*length-.067,.757,.139,y*length+.061,.771,slate);
    }
    for(let i=0;i<count;i++)for(let sign of [-1,1]){
      const x=sign*(w/2+.241),y=div(i+.5,count,-length/2,length/2);
      rodZ(x,y,.047,.447,.029,alloy,7);
      rodZ(x,y,.031,.063,.238,iron,9);
      B(x-.212,y-.233,.427,x+.213,y+.231,.489,leather);
      const p=v(x+.196*sign,y,.465);
      beam(p,p.add(v(sign*.091,0,.536)),.459,.054,leather,Y);
      for(let k of [-1,1]){
        const u=y+.214*k;
        B(x-.141,u-.016,.633,x+.199,u+.016,.672,iron);
        B(x-.037,u-.015,.458,x+.036,u+.013,.643,alloy);
      }
    }
  });
}
function workSuite(){
  // The meeting rooms run along Beverley. The plan locates the building
  // core north of the lounge and four office screens facing the court.
  B(6.116,7.971,8.606,6.214,31.005,12.144,pale);
  B(6.163,11.533,8.602,12.301,26.388,12.152,hall);
  B(6.163,26.296,8.602,9.586,30.912,12.152,hall);
  for(let y of [8.684,12.085,15.342,19.111,23.664,26.117]){
    B(.413,y,8.63,6.194,y+.105,12.149,y===15.342?pale:white);
    B(1.601,y-.044,9.646,3.096,y+.172,10.572,screen);
  }
  for(let [i,y]of [10.344,13.742,17.217,21.437,24.87,28.579].entries()){
    conference(3.467,y,pi/2,1.06,i===4?2.044:3.23,i===4?2:4);
    for(let x of [1.68,3.33,5.02]){
      rodZ(x,y,11.655,12.218,.012,iron,5);
      rodZ(x,y,11.661,11.772,.157,paleLight,12);
    }
  }
  B(10.478,4.91,8.603,10.623,12.264,12.18,white);
  B(10.537,6.071,8.643,28.041,13.648,12.087,hall);
  B(26.026,.432,8.608,26.129,10.297,12.159,white);
  B(26.04,5.397,8.611,35.171,13.771,12.12,shade);
  B(31.197,2.91,8.603,35.021,5.553,12.146,pale);
  B(16.723,.312,8.637,16.934,10.162,12.151,pale);
  for(let i=0;i<6;i++){
    const x=12.54+2.331*i;
    B(x-.931,2.233,9.33,x+.931,3.343,9.391,ivory);
    for(let sign of [-1,1]){
      const u=x+.831*sign;
      B(u-.028,2.413,8.624,u+.031,3.165,9.345,alloy);
      B(x+sign*.433,2.717,9.359,x+sign*.485,2.804,9.636,iron);
      B(x+sign*.434-.335,2.725,9.551,x+sign*.434+.33,2.814,9.977,screen);
    }
    runLight(x,1.922);
    if(i%2===0)plant(x+.513,4.016,loungeFloor,.194,false);
  }
  conference(28.709,2.911,0,1.238,3.702,4);
  for(let x of [8.296,13.911,20.197,26.849,31.974]){
    B(x-.034,1.651,11.694,x+.034,12.511,11.799,alloy);
    runLight(x,3.694);
  }
}
function runLight(x,y){
  B(x-.814,y-.057,11.467,x+.815,y+.062,11.543,iron);
  B(x-.797,y-.043,11.454,x+.798,y+.046,11.481,paleLight);
  for(let u of [x-.56,x+.56])rodZ(u,y,11.516,12.223,.009,iron,5);
}
function coffee(x,y,r){
  rodZ(x,y,loungeFloor+.411,loungeFloor+.449,r,wood,16);
  rodZ(x,y,loungeFloor+.012,loungeFloor+.038,r*.927,steel,14);
  for(let i=0;i<12;i++){
    const a=tau*i/12;
    rodZ(x+r*.883*Math.cos(a),y+r*.883*Math.sin(a),loungeFloor+.03,loungeFloor+.421,.012,black,5);
  }
}
const steel=new M(0x595358,.384);
function lounge(){
  span(...front260,w=>{
    const a=1.52,b=w-1.399;
    B(a,.849,8.712,b,1.792,8.948,boucle);
    B(a,.72,8.655,b,.904,9.404,upholstery);
    for(let j=0;j<6;j++){
      const x=div(j,6,a,b),r=div(j+1,6,a,b);
      B(x+.019,.891,8.938,r-.022,1.803,9.077,j%2?upholstery:boucle);
      beam(v((x+r)*.5,1.054,9.048),v((x+r)*.5,.915,9.511),r-x-.058,.203,boucle,X);
    }
    B(a-.063,.863,8.717,a+.821,2.266,9.113,boucle);
    B(b-.793,.862,8.725,b+.129,2.017,9.087,boucle);
    coffee(3.295,2.606,.457);coffee(4.821,2.851,.531);
    B(1.086,3.993,8.733,5.909,4.836,9.154,fibres);
    B(1.097,4.718,8.721,5.919,4.916,9.478,fibres);
    B(.976,1.345,8.635,1.531,2.266,9.167,wood);
    B(5.881,3.409,8.626,6.572,4.205,9.081,maple);
    plant(6.681,2.497,loungeFloor,.209,false);
    for(let j=0;j<4;j++){
      const x=1.664+j*1.694;
      runLight(x,2.488);
      rodZ(x,.845,11.621,12.131,.014,zinc,5);
      rodZ(x,.845,11.426,11.668,.145,paleLight,12,.112);
    }
    B(.665,4.689,9.901,3.479,4.834,11.281,screen);
  });
}
function northRoom(){
  // 3F terrace opening runs east-west behind the setback. Each of
  // the three single-leaf doors and both double-leaf sets has a reveal.
  const x=35.575,y=26.441;
  place(v(x,y),X.scale(-1),()=>{
    const opening=(a,b,n)=>curtain(a,b,.021,8.657,11.819,n,[10.951],view);
    B(.028,.059,11.774,22.859,.342,12.217,slateBrick);
    B(0,0,8.413,.429,1.275,12.233,white);
    opening(.416,.689,1);
    fittedDoor(.687,2.497,.046,8.692,10.962,silver,view,true);
    curtain(.672,2.505,.05,10.943,11.803,2,[],view);
    opening(2.495,5.366,2);
    for(let i=0;i<3;i++){
      const x=5.369+i*5.546;
      fittedDoor(x,x+1.057,.04,8.679,10.963,silver,view,false);
      curtain(x,x+1.057,.035,10.962,11.811,1,[],view);
      opening(x+1.054,x+5.544,3);
    }
    B(22.004,.021,8.597,22.844,.304,12.196,white);
    B(.348,6.075,8.451,22.814,7.34,12.288,coal);
    for(let j=0;j<=41;j++){
      const u=div(j,42,.269,22.664),t=div(j+1,42,.269,22.664);
      B(u+.017,.214,11.524,t-.004,6.177,11.658,j%3?wood:maple);
      if(j%6===1){
        shopLight(u+.132,2.991,11.529,.079,2.216);
        shopLight(u+.132,5.319,11.529,.079,1.083);
      }
    }
    B(.596,4.614,8.667,6.331,5.995,9.526,white);
    B(.572,4.598,9.49,6.352,6.061,9.56,coal);
    B(.631,5.196,9.53,1.701,5.963,11.157,zincBlue);
    B(1.176,5.177,9.544,1.197,5.213,11.133,steel);
    B(2.161,5.735,10.448,5.991,6.14,10.527,maple);
    B(2.332,5.73,10.828,5.908,6.128,10.903,maple);
    B(2.095,2.327,8.637,6.385,3.449,9.613,white);
    B(1.984,2.212,9.573,6.539,3.584,9.672,ivory);
    for(let i=0;i<5;i++){
      const t=2.323+.941*i;
      rodZ(t,1.915,8.64,9.371,.045,black,7);
      B(t-.19,1.729,9.285,t+.187,2.149,9.36,birch);
      B(t-.186,1.73,9.313,t+.182,1.769,9.656,wood);
      rodZ(t,2.88,10.709,11.597,.011,iron,5);
      rodZ(t,2.88,10.614,10.739,.177,glassLight,10,.086);
    }
    // The ping-pong table is visible head on through this bank.
    B(8.412,2.084,9.357,11.158,3.609,9.396,slate);
    B(9.775,2.061,9.395,9.792,3.626,9.543,iron);
    B(9.771,2.033,9.538,9.797,3.662,9.554,whiteMetal);
    for(let x of [8.761,10.794])for(let t of [2.314,3.394]){
      B(x-.034,t-.026,8.614,x+.036,t+.032,9.378,black);
      rod(v(x-.023,t,8.704),v(x+.042,t,8.704),.064,iron,8);
    }
    B(13.349,3.157,8.634,21.576,4.174,9.173,fibres);
    for(let j=0;j<4;j++){
      const u=14.146+j*2.117;
      B(u-.631,2.49,9.368,u+.643,3.137,9.429,maple);
      rodZ(u,2.891,8.631,9.379,.042,iron,7);
      rodZ(u,2.89,10.49,11.569,.012,iron,6);
      rodZ(u,2.89,10.335,10.583,.126,paleLight,9);
    }
  });
  place(v(12.605,26.439),Y,()=>{
    B(0,.017,11.34,4.693,.127,12.309,white);
    B(1.727,.017,10.998,3.615,.124,11.37,silver);
    B(0,.017,8.409,4.693,.127,8.661,white);
    for(let x of [-.027,1.683,3.594,4.57])B(x,.017,8.421,x+.131,.167,11.446,silver);
    // Return of the kitchenette looking east across the terrace.
    B(0,2.916,8.602,4.612,3.074,12.133,white);
    B(.104,2.261,8.618,3.639,2.969,9.532,walnut);
    B(.066,2.193,9.521,3.704,2.983,9.577,slabStone);
    B(.131,2.544,10.19,3.778,2.919,11.149,maple);
    for(let x of [.536,1.116,1.647,2.169,2.672,3.264]){
      B(x,2.509,10.186,x+.019,2.561,11.15,wood);
      B(x,2.228,8.655,x+.019,2.274,9.504,wood);
    }
    B(.124,2.516,10.151,3.821,2.561,10.181,paleLight);
    plant(4.005,1.941,loungeFloor,.233,false);
    fittedDoor(1.737,3.623,-.116,8.661,11.011,silver,view,true);
    for(let x of [.113,3.608])curtain(x,x===.113?1.732:4.634,-.108,8.668,11.375,1,[10.953],view);
  });
}
function gardenChair(x,y,rot){
  place(v(x,y,patio),v(Math.cos(rot),Math.sin(rot)),()=>{
    for(let s of [-1,1]){
      for(let k of [-1,1])rod(v(s*.284,k*.294,.004),v(s*.211,k*.207,.458),.014,black,6);
      rod(v(s*.211,-.147,.409),v(s*.284,.191,.879),.016,black,6);
    }
    rodZ(0,.027,.403,.458,.262,white,10);
    for(let i=0;i<11;i++){
      const a=-.248+i*.0496,h=.921-.195*Math.pow(a/.262,2);
      rod(v(a*.772,.194,.447),v(a,.308,h),.011,white,6);
      if(i<10){
        const d=a+.0496;
        rod(v(a,.308,h),v(d,.308,.921-.195*(d/.262)**2),.022,white,6);
      }
    }
    for(let j=0;j<6;j++){
      const w=.226-.017*j;
      rod(v(-w,.218+.012*j,.486+.059*j),v(w,.218+.012*j,.486+.059*j),.009,ivory,5);
    }
  });
}
function patioRoom(){
  // Capped parapet, stone pavers, planters and groups of terrace seats.
  const a=12.617,b=35.546,y=26.426,t=31.072;
  B(a,y,8.343,b,t,patio-.012,sand);
  for(let i=0;i<29;i++)for(let j=0;j<6;j++){
    const x=div(i,29,a,b),z=div(j,6,y,t);
    B(x+.004,z+.006,patio-.029,div(i+1,29,a,b)-.005,div(j+1,6,y,t)-.006,patio,(i+j*2)%7?slabStone:tan);
  }
  B(a,30.778,8.441,b,31.124,9.768,slate);
  B(a-.027,30.721,9.749,b+.042,31.183,9.817,alloy);
  B(35.204,y,8.633,b,30.821,9.769,slate);
  B(35.176,y,9.746,b+.039,30.768,9.817,alloy);
  rod(v(a+.067,30.72,9.502),v(b-.178,30.72,9.502),.017,ivory,7);
  for(let i=0;i<12;i++){
    const x=13.703+1.798*i;
    B(x-.583,30.438,patio,x+.574,30.727,9.308,black);
    B(x-.56,30.463,9.306,x+.549,30.71,9.317,clay);
    if(i%2===0){
      B(x+.76,30.637,9.289,x+.901,30.781,9.513,paleLight);
      rodZ(x+.832,30.619,9.499,9.556,.013,ivory,5);
    }
  }
  for(let x of [13.793,16.408,20.629,25.009,31.904,34.957])
    plant(x,26.783,patio,.209,true);
  for(let x of [14.919,27.373,32.596]){
    for(let k of [-1,1])for(let s of [-1,1])
      gardenChair(x+k*.789,28.593+s*.741,-k*(s<0?2.342:.753));
    B(x-.384,28.321,patio+.348,x+.369,28.842,patio+.402,cloud);
    for(let i of [-1,1])for(let j of [-1,1])B(x+i*.322,28.578+j*.197,patio,x+i*.322+.026,28.609+j*.197,patio+.366,black);
  }
  for(let i=0;i<3;i++){
    const x=18.683+2.11*i;
    B(x-1.014,28.138,patio+.699,x+1.016,29.037,patio+.777,white);
    for(let sign of [-1,1]){
      B(x+.873*sign-.039,28.228,patio,x+.873*sign+.039,28.959,patio+.713,black);
      for(let k of [-1,1]){
        const y=28.582+sign*.781;
        B(x+.537*k-.211,y-.172,patio+.416,x+.537*k+.211,y+.183,patio+.457,steel);
        B(x+.537*k-.211,y+.169*sign-.017,patio+.421,x+.537*k+.211,y+.169*sign+.018,patio+.791,slate);
        for(let u of [-.132,.132])B(x+.537*k+u-.021,y-.128,patio,x+.537*k+u+.022,y+.135,patio+.425,black);
      }
    }
  }
}
export function offices260(){
  workSuite();lounge();northRoom();patioRoom();
}
