import { M, B, rod, reveal, door, letters, metal, zinc, aluminium, ash, cream, bronze } from '../park-east/common.js';
import {vent, condenser} from '../survey/lab-fittings.js';
import {vent as flue} from '../quad/west/fabric.js';
import {oddHarbord,oddRoof} from './harbord-odd.js';
import {evenHarbord,evenRoof} from './harbord-even.js';
import {technical,technicalRoof} from './central-technical.js';
import {channelTop,channelRoof} from './channel-club.js';
import {crescentReturns,crescentRoofs} from './crescent-returns.js';
import {lights,entry,fascia,counter,stack,drip,returnWall,pearl,ivory,clay,brick,ox,tea,sage,sand,slate,iron,oak,buff} from './harbord-sash.js';
const jade=new M(0x24524b,.267),tin=new M(0x999892,.273),face=new M(0xaba299,.0214), chalk=new M(0xd1c9b7,.0216);

function loft335(f,i,z,h){
  const w=f.width;
  // College shop and four loft levels. The deep slot in the west wall
  // lights the inner part of the double-height units.
  if(i===19||i===1){
    if(i===19){
      entry(f,0,1.561,z,3.691,ox,iron,335);
      counter(f,1.561,5.479,z,3.032,iron,3);
      door(f,(5.479+w)/2,z,3.032,(w-5.479)/2,iron);
      fascia(f,1.561,w,3.032,3.691,iron,'335 COLLEGE');
    }else{
      entry(f,0,1.667,z,3.691,brick,iron);
      f.panel(1.667,w,z,3.691,0,brick);
      f.ledge(2.119,w-.413,.071,2.961,.004,.121,tin);
      for(let t=.271;t<2.948;t+=.177)f.panel(2.168,w-.458,t,t+.029,.132,iron);
    }
    for(const t of [3.691,9.816]){
      const top=t>6?h:9.816;
      lights(f,0,w,t,top,ox,[[.637,3.236,3],[3.811,w-.597,3]],t+.676,t+5.417,metal,1.876,.49);
      f.ledge(.32,w-.268,t,t+.189,-.109,.234,ash);
      for(const x of [.615,3.786])for(const y of [t+1.864,t+4.326])
        f.panel(x,x+2.663,y,y+.051,-.081,metal);
    }
    for(const x of [.175,3.505,w-.153])f.ledge(x-.146,x+.146,3.653,h,-.01,.157,brick);
    drip(f,h);
  }else if(i===22){
    const east=[[2.14,4.452],[7.238,9.551],[13.182,14.54],[18.756,20.117],[24.11,26.532],[30.182,32.537],[34.926,36.366]];
    returnWall(f,z,h,brick,[[1.474,2.843],[4.62,6.618],[7.767,9.069],[10.644,12.701],[13.938,15.272]],east,11.585);
    for(const x of [5.869,16.477,22.19,28.416,33.761])f.ledge(x-.115,x+.113,0,h,-.018,.128,ox);
  }else returnWall(f,z,h,brick,[[1.47,2.866],[4.547,6.393],[7.703,9.241],[10.652,12.476],[13.572,15.364]],
    ({7:[[.554,2.338],[3.024,4.668]],8:[[1.661,2.879]],11:[[.912,3.053,2]],14:[[1.36,2.717]],15:[[.582,2.301],[2.878,4.517]],17:[[3.68,4.898],[10.973,12.172]]})[i],i===17?.265:0);
}
function clinic(f,i,z,h){
  const w=f.width;
  lights(f,0,7.751,z,4.374,chalk,[[.739,3.228,2],[4.114,6.707,2]],.669,3.293,jade);
  door(f,9.557,z,3.408,1.806,jade);
  f.panel(7.751,11.363,3.408,4.374,0,chalk);
  lights(f,11.363,w,z,4.374,chalk,[[12.445,15.026,2],[15.908,18.503,2]],.669,3.293,jade);
  f.ledge(6.914,12.17,3.459,3.891,-.116,.891,jade);
  letters(f,'340',9.557,3.661,.639,.204,.909,ivory);
  const span=[[.79,3.369,2],[4.068,6.625,2],[7.748,11.364,3],[12.395,15.016,2],[15.782,18.374,2]];
  for(const t of [4.374,7.706,11.038,14.37])
    lights(f,0,w,t,t+3.332,brick,span,t+.745,t+2.686,jade);
  lights(f,0,w,17.702,h,tin,span,18.033,19.734,jade);
  for(let x=.071;x<w;x+=.19)if(!span.some(([l,r])=>x>l-.04&&x<r+.04))f.ledge(x,x+.039,17.738,20.09,-.04,.073,aluminium);
  for(const x of [.41,3.731,7.148,11.879,15.431,w-.417])f.ledge(x-.173,x+.173,4.353,17.737,-.084,.131,ox);
  drip(f,h);
}
function rear280(f,i,z,h){
  returnWall(f,z,h,buff,[[1.578,2.906],[4.784,7.105],[8.621,10.84]],
    [[2.6,3.795],[5.16,6.371],[9.488,11.106],[14.639,15.956],[20.193,21.362],[22.688,23.891]],12.134);
  f.ledge(0,f.width,7.716,7.87,0,.126,sand);
  vent(f,16.677,18.773,1.45,3.093);stack(f,24.748,.164,h);
}
function service592(f,i,z,h){
  const w=f.width;
  if(i!==3)return returnWall(f,z,h,ox,[[1.422,2.651],[4.321,6.258],[7.711,9.611]],i===2?[[1.036,2.473],[3.521,4.82]]:[[2.581,3.635]],.372);
  f.panel(0,w,z,3.803,0,ox);
  for(const x of [2.148,6.614,11.098]){
    f.ledge(x-1.874,x+1.874,.112,3.255,-.04,.124,tin);
    for(let t=.155;t<3.159;t+=.18)f.panel(x-1.86,x+1.86,t,t+.033,.138,metal);
    f.ledge(x-2.092,x+2.092,3.293,3.589,-.015,.58,ash);
  }
  vent(f,15.769,20.617,1.392,3.092);
  for(const t of [3.803,7.062])lights(f,0,w,t,t>5?h:7.062,brick,[[1.204,3.037,2],[5.557,7.48,2],[10.174,12.085,2],[14.785,16.58,2],[19.481,21.245,2]],t+.736,t+2.689,iron);
  drip(f,h);
}
function wing593(f,i,z,h){
  const w=f.width;
  returnWall(f,z,h,brick,[[1.36,2.819],[4.677,6.216],[7.904,9.413],[11.205,12.893],[14.22,15.92]],
    i===16?[[1.282,3.267,2],[4.496,6.43,2],[7.736,9.758,2]]:i===17?[[.99,2.921,2],[4.79,6.776,2]]:i===15?[[.671,2.339,2],[3.669,5.351,2]]:i===2||i===3||i===18?[[.673,1.968]]:[]);
  for(const t of [3.415,6.631,9.942,13.213])if(t>z)f.ledge(0,w,t,t+.141,-.057,.104,chalk);
}
function office720(f,i,z,h){
  const w=f.width;
  if(i===0){
    const cuts=[[1.041,3.629,2],[4.108,6.723,2],[7.197,9.828,2],[14.092,16.712,2],[17.167,19.792,2],[20.244,22.865,2]];
    for(const t of [z,z+3.69,z+7.38])lights(f,0,w,t,t+3.69,face,cuts,t+.78,t+2.781,metal);
    f.panel(0,w,z+11.07,h,0,face);
    for(const x of [1.217,8.544,15.743])vent(f,x,x+5.223,53.606,55.273);
    for(const x of [10.223,13.673])f.ledge(x,x+.228,z,h,-.028,.151,ash);
  }else if(i===1||i===9||i===2||i===8){
    returnWall(f,z,h,face,[[42.806,44.727],[46.62,48.736],[50.354,52.417]],i===2||i===8?[[1.265,3.512,2]]:[[.864,2.937,2],[4.193,6.241,2]]);
    vent(f,.783,w-.79,53.643,55.177);return;
  }else{
    f.panel(0,w,z,h,0,tin);
    if(i===5)vent(f,2.258,11.762,53.754,55.393);
  }
  drip(f,h);
}
function towers666(f,i,z,h){
  f.panel(0,f.width,z,h,0,chalk);
  if(h-z>2.395&&f.width>3.797){
    f.ledge(0,f.width,z+.251,z+.505,-.042,.092,ash);
    vent(f,.741,f.width-.741,z+1.131,h-.916);
    for(const x of [.316,f.width-.31])f.ledge(x-.117,x+.117,z,h,-.034,.079,tin);
  }
  drip(f,h);
}
function penthouse(f,i,z,h){
  f.panel(0,f.width,z,h,0,face);
  if(i===2)vent(f,.518,f.width-.461,z+.788,h-.708);
  if(i===0)f.ledge(.739,1.937,z+.081,z+2.336,0,.061,metal);
  drip(f,h);
}
const returns=new Map([...oddHarbord,...evenHarbord,...crescentReturns,
  [138406,technical],[106623,channelTop],[140394,loft335],[139005,clinic],[139590,rear280],[139592,service592],[139593,wing593],
  [138453,office720],[138466,penthouse],[138948,penthouse],[139104,towers666],[139105,towers666],
  [137813,(f,i,z,h)=>{f.panel(0,f.width,z,h,0,brick);stack(f,.173,.234,h);drip(f,h);}]]);
export function harbordWall(f,p,i,z,h){
  const build=returns.get(p.id);
  if(!build)return false;
  build(f,i,z,h);return true;
}
export function harbordRoof(p){
  const h=p.height;
  if(!returns.has(p.id))return;
  oddRoof(p);evenRoof(p);crescentRoofs(p);
  switch(p.id){
    case 106623:channelRoof(h);break;
    case 138406:technicalRoof(h);break;
    case 140394:condenser(-67.895,-413.78,h,2,2);flue(-66.725,-438.775,h,1.216);break;
    case 139005:condenser(-127.835,-349.847,h,2,1);break;
    case 139592:flue(76.147,279.76,h,.711);break;
    case 139593:condenser(82.71,264.221,h,2,1);break;
    case 138453:condenser(93.471,491.247,h,2,2);condenser(100.768,491.292,h,2,2);break;
    case 139105:flue(107.637,324.878,h,.73);break;
  }
}
