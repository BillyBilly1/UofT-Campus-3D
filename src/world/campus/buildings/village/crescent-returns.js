// The south arc changes its axis from parcel to parcel. For the existing
// 552–558 porticoes, only the returns left open by crescentPair reach us.
import { B, M, rod, zinc, segment, metal, cream, quad, letters } from '../park-east/common.js';
import { vent, condenser } from '../survey/lab-fittings.js';
import { hip,vent as cap } from '../quad/west/fabric.js';
import {lights,entry,point,stack,drip,returnWall,pearl,ivory,clay,brick,ox,tea,sage,sand,slate,iron,oak,buff} from './harbord-sash.js';
const slateBlue=new M(0x434b54,.178), dark=new M(0x362c27,.29);
function southEnd(f,i,z,h){
  const w=f.width;
  if(i===3){
    entry(f,0,2.066,z,3.524,ox,tea,540);entry(f,10.281,w,z,3.524,ox,oak,542);
    lights(f,2.066,10.281,z,3.524,brick,[[2.614,5.688,3],[6.766,9.705,3]],.741,2.938);
    lights(f,0,w,3.524,h,brick,[[.517,1.563],[2.562,3.84],[4.297,5.597],[6.833,8.144],[8.65,9.926],[10.752,11.91]],4.011,6.082);
    for(const [a,b] of [[0,2.175],[10.157,w]]){
      f.ledge(a,b,3.142,3.347,-.172,.94,tea);
      for(const x of [a+.161,b-.161])rod(f.at(x,2.465,.117),f.at(x,3.155,.867),.053,tea,5);
    }
    for(const x of [.185,6.184,w-.187])stack(f,x,.428,h);
    drip(f,h,tea);
  }else returnWall(f,z,h,ox,[[1.26,2.861],[4.296,5.974]],({
    0:[[.639,1.919],[3.96,5.46,2]],2:[[1.322,2.516],[4.717,5.948],[7.252,8.391]],
    4:[[1.374,2.519],[5.1,6.217],[9.346,10.524],[13.097,14.427]],5:[[1.233,2.336],[5.238,6.386],[8.46,9.685],[12.557,13.815]],
  })[i],i===5?.521:0);
}
function twin(f,i,z,h){
  const w=f.width;
  if(i===14){
    entry(f,0,1.968,z,3.437,ox,sage,546);
    lights(f,1.968,w,z,3.437,ox,[[2.631,5.962,3]],.788,2.876,ivory);
    lights(f,0,w,3.437,6.513,clay,[[.382,1.589],[2.758,4.077],[4.399,5.824]],4.123,5.924);
    lights(f,0,w,6.513,h,clay,[[.583,1.606],[3.356,5.314,2]],7.183,8.418);
    point(f,1.838,w,h,2.34,7.098,clay);drip(f,h);
    for(const t of [.434,3.312,6.291,8.855])f.ledge(0,w,t,t+.156,0,.123,sand);
  }else if(i===16){
    entry(f,0,w,z,3.412,brick,oak,544);
    lights(f,0,w,3.412,6.474,brick,[[.665,2.041,2]],4.037,5.911);
    lights(f,0,w,6.474,h,brick,[[.831,1.881]],7.041,8.291);
    f.ledge(0,w,3.014,3.236,-.034,.896,oak);drip(f,h);
  }else returnWall(f,z,h,i>10?brick:ox,[[1.121,2.72],[4.119,5.891],[7.137,8.592]],
    ({0:[[.758,1.892]],2:[[1.227,2.36]],3:[[1.241,2.642]],4:[[1.31,2.778]],7:[[.839,1.873],[2.48,3.687]],9:[[1.192,2.51],[4.523,5.611]],11:[[1.645,2.673],[4.497,5.512]],15:[[.582,2.503,2]],17:[[.659,1.706],[3.39,4.655]],21:[[1.406,2.526]]})[i],[3,7,11,17].includes(i)?.258:0);
}
function annex548(f,i,z,h){
  const w=f.width;
  if(i===4||i===6){
    if(i===4)lights(f,0,w,z,3.735,brick,[[.671,2.044],[2.389,4.598,2],[4.911,6.244]],.965,3.114,tea);
    else entry(f,0,w,z,3.735,buff,tea,548);
    for(const t of [3.735,7.074])lights(f,0,w,t,t>5?h:7.074,clay,i===4?[[.707,1.967],[2.393,4.613,2],[4.992,6.289]]:[[.781,1.827]],t+.579,t+2.692,tea);
    for(const t of [3.564,6.854,9.831])f.ledge(0,w,t,t+.15,0,.198,sand);
    if(i===4)point(f,.296,w-.296,h,2.626,8.201,clay,tea);
    else f.ledge(0,w,3.118,3.374,0,.829,tea);
    drip(f,h,tea);
  }else returnWall(f,z,h,i===7?ox:brick,[[1.021,2.902],[4.338,6.239],[7.815,9.306]],
    ({1:[[.451,1.633],[4.571,5.878]],7:[[1.435,2.475],[6.618,7.841],[9.512,10.712]],8:[[.746,1.977]],10:[[.857,1.993],[2.964,4.161]],11:[[1.284,2.656],[3.712,4.973]],12:[[.854,2.136]],14:[[1.137,2.223],[4.053,5.127]]})[i],i===7||i===11?.39:0);
}
function pair554(f,i,z,h){
  if(i===9){
    lights(f,0,f.width,z,3.707,ox,[[.469,1.61]],1.114,2.974);
    lights(f,0,f.width,3.707,h,ox,[[.466,1.623]],4.568,6.343);
    f.ledge(0,f.width,6.978,7.102,.01,.196,sand);drip(f,h);
  }else returnWall(f,z,h,clay,[],[],i===5?.782:0);
}
function pair558(f,i,z,h){
  returnWall(f,z,h,i===0?brick:clay,[[1.193,2.826],[4.295,6.127],[7.402,8.738]],
    ({0:[[.847,2.431,2],[4.024,5.328],[7.643,9.128,2]],1:[[2.331,3.447],[8.071,9.214]],3:[[3.05,4.193],[7.112,8.339],[11.538,12.73]],5:[[.425,1.425]]})[i],i===0||i===3?.377:0);
}
function gable560(f,i,z,h){
  const w=f.width;
  if(i===3||i===4){
    if(i===4)entry(f,0,w,z,3.522,brick,iron,560);
    else lights(f,0,w,z,3.522,buff,[[.653,3.817,3]],.817,2.905,tea);
    lights(f,0,w,3.522,6.58,buff,i===4?[[.532,1.641]]:[[.58,1.956],[2.432,3.928]],4.147,5.954);
    lights(f,0,w,6.58,h,buff,i===4?[[.556,1.64]]:[[1.184,3.261,2]],7.193,8.502,tea);
    drip(f,h,tea);if(i===3)point(f,-.11,w+.11,h,2.176,5.834,buff,tea);
  }else returnWall(f,z,h,brick,[[1.11,2.742],[4.1,5.851],[7.113,8.491]],({
    0:[[.791,2.054],[3.42,4.741]],1:[[1.329,2.44],[5.388,6.489],[11.368,12.462],[14.313,15.535]],6:[[.572,1.713],[2.332,3.58]],9:[[1.212,2.467]],12:[[2.211,3.393],[9.491,10.661]],
  })[i],i===1||i===12?.381:0);
}
function mews566(f,i,z,h){
  const w=f.width;
  if([3,4,6,7].includes(i)){
    if(i===3)entry(f,0,w,z,3.378,brick,tea,566);
    else{
      const d=i===4?0:1.476;
      if(d)entry(f,0,d,z,3.378,brick,tea,i===7?562:564);
      lights(f,d,w,z,3.378,brick,[[d+.342,w-.348,2]],.922,2.863,tea);
    }
    lights(f,0,w,3.378,h,brick,[[.408,w-.394,i===3?1:2]],4.051,6.138,tea);
    drip(f,h,tea);
  }else if(i===2||i===8||i===10||i===11||i===0){
    returnWall(f,z,h,brick,[[1.042,2.781],[4.26,6.026]],({
      2:[[1.321,2.639],[4.077,5.349],[7.651,8.951],[11.118,12.427],[15.491,16.744]],8:[[1.81,3.235],[4.391,5.711]],10:[[2.318,3.576],[6.934,8.05],[9.923,11.093]],11:[[1.612,3.21,2],[5.366,6.976,2]],0:[[1.266,3.792,2]],
    })[i],.269);
  }else returnWall(f,z,h,dark);
}
function garages(f,i,z,h){
  const w=f.width;
  if([2,3,5,6].includes(i)){
    f.panel(0,w,0,3.107,0,ox);
    for(const c of [w*.265,w*.735]){
      const r=w*.202;
      f.ledge(c-r,c+r,.144,2.562,0,.072,dark);
      for(let j=0;j<7;j++)f.panel(c-r+.05,c+r-.05,.211+j*.321,.509+j*.321,.088,i===3||i===5?sage:iron);
      for(let k=0;k<4;k++)f.panel(c-r+.125+.415*k,c-r+.465+.415*k,1.85,2.049,.105,zinc);
    }
    lights(f,0,w,3.107,h,brick,[[w*.144,w*.391,2],[w*.629,w*.866,2]],3.846,5.292);
    drip(f,h);stack(f,.136,.346,h);
  }else if(i===4){
    entry(f,0,w,z,3.107,ox,tea);lights(f,0,w,3.107,h,ox,[[.938,1.924]],3.804,5.346);drip(f,h);
  }else returnWall(f,z,h,ox,[[3.577,5.142]],
    i===7?[[2.496,3.764],[6.878,8.047]]:i===10||i===20?[[1.142,2.173],[3.455,4.671]]:i===14||i===16?[[2.029,3.235]]:[]);
}
export const crescentReturns=new Map([[137960,southEnd],[137906,twin],[137948,annex548],[137893,pair554],[137859,pair558],[138932,gable560],[137881,mews566],[138936,garages]]);
export function crescentRoofs({id,height:h}){
  switch(id){
    case 137960:hip(50.81,65.994,-178.22,-166.15,h,h+1.096,54.902,63.31,-175.146,-168.691,slateBlue);break;
    case 137906:cap(53.4,-154.621,h,1.892);break;
    case 137948:cap(61.847,-143.106,h,1.427);cap(67.379,-142.315,h,1.011);break;
    case 137859:cap(69.413,-111.18,h,.767);break;
    case 138932:cap(84.384,-107.931,h,1.296);break;
    case 137881:{
      // Folded roof either side of the slot. Do not bridge the slot with
      // a rectangular roof or turn the narrow internal edges into doors.
      for(const [a,b,run] of [[[92.79,-93.09],[96.93,-90.18],18.676],[[84.75,-99.1],[92.18,-94],18.33]]){
        const f=segment(a,b);point(f,.036,f.width-.041,h,1.113,run,brick,dark);
      }
      break;
    }
    case 138936:hip(80.215,107.863,-68.375,-63.08,h,h+.826,82.754,105.113,-65.777,-65.765,slate);break;
  }
}
