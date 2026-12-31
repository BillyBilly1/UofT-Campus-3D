// North of Harbord. The Spadina and Bakka-Phoenix elevations already
// have shop interiors. Only their exposed south and mews returns get here.
import { M, B, metal, door, rod, cream, ash, letters, reveal, zinc, brass, fence } from '../park-east/common.js';
import { vent, condenser } from '../survey/lab-fittings.js';
import { hip, vent as flue } from '../quad/west/fabric.js';
import {lights,entry,canopy,fascia,counter,point,stack,drip,returnWall,
  pearl,ivory,clay,brick,ox,ochre,red,plum,tea,sage,sand,slate,iron,oak,buff} from './harbord-sash.js';

function sussexMews(f,i,z,h) {
  const w=f.width;
  if(i===5||i===7){
    if(i===7) entry(f,0,w,z,3.448,clay,tea,94);
    else lights(f,0,w,z,3.448,clay,[[.324,w-.319,3]],.749,2.994,ivory);
    lights(f,0,w,3.448,6.43,clay,[[.419,w-.416,i===5?3:2]],3.986,5.962);
    lights(f,0,w,6.43,h,clay,[[.652,w-.646]],6.88,8.423);
    for(const t of [.41,3.39,6.24,h-.351]) f.ledge(0,w,t,t+.126,-.02,.107,sand);
    point(f,-.061,w+.063,h,i===5?2.784:2.132,5.635,clay);drip(f,h,ivory);
    if(i===5)for(const x of [.16,w-.16])f.ledge(x-.086,x+.086,.278,h,-.042,.176,brick);
  }else if(i===13){
    entry(f,0,2.172,z,3.265,brick,iron,138);
    lights(f,2.172,w,z,3.265,brick,[[2.655,4.157],[4.952,6.453]],1.072,2.63,iron);
    for(const t of [3.265,6.132])lights(f,0,w,t,t>4?h:6.132,brick,[[.749,1.837],[2.813,4.053],[5.11,6.417]],t+.593,t+2.146);
    drip(f,h);stack(f,w-.167,.31,h);
  }else returnWall(f,z,h,i>11?brick:clay,[[1.33,2.692],[4.142,5.866],[6.98,8.231]],
    i===14?[[2.114,3.171],[5.482,6.551],[9.24,10.438]]:i===0||i===2?[[1.33,2.437],[5.824,6.999]]:[],i===14||i===2?.165:0);
}
function bistro(f,i,z,h){
  const w=f.width;
  if(i===11||i===13||i===15){
    if(i===13) {
      door(f,w/2,z,2.937,w/2,iron);f.panel(.11,w-.11,.363,2.553,-.301,new M(0xa6aaa2,.31));
      letters(f,'96',w/2,2.37,.351,.176,-.203,cream);
    }else if(i===11){
      counter(f,0,w,z,2.937,iron,3);
      for(let a=.03;a<w-.041;a+=.113) f.panel(a,a+.105,.44,2.332,-.247-.031*Math.sin(23*a),pearl);
    }else{
      entry(f,0,1.802,z,2.937,ox,oak,98);counter(f,1.802,w,z,2.937,oak,4);
      canopy(f,1.808,w,2.956,tea);
    }
    fascia(f,0,w,2.937,3.556,i===15?tea:iron,'');
    for(const t of [3.556,6.201])lights(f,0,w,t,t>4?h:6.201,i===15?brick:ox,
      i===15?[[.654,1.913],[2.872,4.335,2],[5.374,6.553]]:i===11?[[.357,1.39],[1.978,3.05]]:[[.547,1.612]],t+.486,t+2.134);
    for(let x=.102;x<w-.151;x+=.317)f.ledge(x,x+.134,h-.416,h-.126,.01,.157,sand);
    drip(f,h);
  }else returnWall(f,z,h,ox,[[1.1,2.62],[4.224,5.746],[6.978,8.386]],i===0?[[.516,1.577],[3.147,4.267],[5.723,6.795]]:i===3?[[1.16,2.473]]:i===16?[[2.066,3.123],[6.231,7.24],[10.56,11.813],[15.117,16.195]]:[],i===16||i===0?.254:0);
}
function bakery(f,i,z,h){
  const w=f.width;
  if(i!==5)return returnWall(f,z,h,buff,[[1.321,2.73],[4.166,5.814]],i===1?[[.73,1.731],[2.831,4.163],[5.44,6.638]]:i===4?[[2.541,3.673],[7.049,8.113]]:[],i===4?.651:0);
  door(f,.763,z,2.786,.763,ivory);counter(f,1.526,5.421,z,2.786,ivory,3);
  counter(f,5.421,8.31,z,2.786,iron,2);door(f,(8.31+w)/2,z,2.786,(w-8.31)/2,iron);
  fascia(f,0,5.421,2.786,3.427,ivory,'ALMOND BUTTERFLY',plum);
  fascia(f,5.421,w,2.786,3.427,tea,'102');canopy(f,.029,5.4,2.786,plum,ivory);
  lights(f,0,w,3.427,h,buff,[[.536,2.324,2],[3.18,4.901,2],[5.994,7.332],[8.154,9.466]],3.986,5.921,iron);
  for(const x of [.095,5.412,w-.09])f.ledge(x-.085,x+.085,0,h-.2,-.023,.097,ox);
  drip(f,h,tea);
}
function oneTwenty(f,i,z,h){
  const w=f.width;
  if(i!==6)return returnWall(f,z,h,brick,[[1.24,2.986],[4.397,6.675]],i===2?[[.733,1.748],[2.441,3.81,2],[5.779,7.134]]:i===7?[[1.372,2.544],[5.233,6.512]]:[],i===2?.264:0);
  lights(f,0,3.181,z,3.836,brick,[[.402,2.762,3]],.879,3.095);
  entry(f,3.181,4.866,z,3.836,brick,plum,118);entry(f,4.866,6.5,z,3.836,buff,sage,120);
  lights(f,6.5,w,z,3.836,buff,[[6.912,9.235,3]],.917,3.11,sage);
  lights(f,0,4.866,3.836,h,brick,[[.734,1.872],[2.994,4.107]],4.741,6.924);
  lights(f,4.866,w,3.836,h,buff,[[5.374,6.543],[7.453,8.934,2]],4.526,6.954,sage);
  f.ledge(3.077,6.594,3.154,3.364,-.103,.844,sage);drip(f,h);
  point(f,0,3.404,h,1.65,4.521,brick);point(f,6.361,w,h,1.592,4.521,buff);
}
function tavern(f,i,z,h){
  const w=f.width;
  if(i!==4)return returnWall(f,z,h,ox,[[1.229,2.543],[4.26,6.151],[7.249,8.693]],
    i===1?[[.694,1.741],[2.857,3.85],[4.847,5.951]]:i===3||i===5?[[1.348,2.427],[7.537,8.746]]:[],i===3?.175:0);
  counter(f,.082,4.569,z,2.903,tea,4);door(f,5.457,z,2.903,.888,tea);
  f.panel(0,.082,z,2.903,0,tea);f.panel(6.345,w,z,2.903,0,tea);
  fascia(f,0,w,2.903,3.674,tea,'HARBORD HOUSE',cream);
  canopy(f,.112,4.592,2.876,tea);fence(f,.174,4.493,.07,1.014,.363,metal);
  for(const t of [3.674,6.533])lights(f,0,w,t,t>4?h:6.533,clay,[[.564,1.763],[2.396,3.923,2],[4.652,5.94]],t+.507,t+2.211,tea);
  for(const x of [.169,w-.198])f.ledge(x-.166,x+.166,3.554,h,.021,.161,brick);
  drip(f,h,tea);point(f,.126,w-.126,h,1.797,7.325,clay,tea);
}
function gable126(f,i,z,h){
  const w=f.width;
  if(i<7||i>10)return returnWall(f,z,h,clay,[[1.066,2.726],[4.11,5.97],[7.271,8.731]],i===0?[[.666,1.744],[3.039,4.341]]:i===4?[[2.327,3.483]]:[],i===14?.237:0);
  if(i===10)entry(f,0,w,z,3.269,buff,oak,126);
  else lights(f,0,w,z,3.269,clay,[[.251,w-.263,2]],.781,2.815,ivory);
  for(const t of [3.269,6.41])lights(f,0,w,t,t>5?h:6.41,i===10?buff:clay,[[.361,w-.369,i===10?1:2]],t+.65,t+2.43);
  drip(f,h,oak);if(i===7)point(f,-.164,w+.18,h,1.952,4.72,clay);
}
function porcelain(f,i,z,h){
  const w=f.width;
  if(i!==10)return returnWall(f,z,h,brick,[[1.25,2.548],[4.257,5.972]],i===5||i===7?[[.68,2.186,2]]:i===11?[[2.252,3.42],[7.171,8.422]]:[],i===7?.382:0);
  counter(f,0,3.432,z,2.96,oak,3);door(f,4.121,z,2.96,.689,oak);
  entry(f,4.81,6.417,z,3.655,buff,iron,130);
  lights(f,6.417,w,z,3.655,buff,[[6.939,9.136,2]],.628,2.95,tea);
  fascia(f,0,4.81,2.96,3.655,oak,'THINGS JAPANESE');
  for(let x=.21;x<3.244;x+=.31)f.ledge(x,x+.036,.424,2.898,-.151,.027,oak);
  lights(f,0,w,3.655,h,pearl,[[.529,1.902,2],[2.629,4.14,2],[5.392,6.47],[7.153,8.923,2]],4.155,6.222,iron);
  drip(f,h);
}
function corner150(f,i,z,h){
  const w=f.width;
  if(i!==6)return returnWall(f,z,h,ox,[[1.18,2.946],[4.906,7.116],[8.846,10.826]],
    i===0?[[1.249,2.825],[4.531,5.922],[7.517,9.245]]:i===1?[[1.194,2.625],[3.929,5.462],[6.471,7.622]]:i===5?[[1.371,2.784]]:[],i===1?.591:0);
  door(f,1.031,z,3.259,.832,tea);f.panel(0,.199,z,3.259,0,ox);
  counter(f,1.863,7.62,z,3.259,tea,4);door(f,(7.62+w)/2,z,3.259,(w-7.62)/2,tea);
  fascia(f,0,w,3.259,4.116,tea,'150');canopy(f,1.929,7.518,3.334,tea);
  for(const t of [4.116,7.74])lights(f,0,w,t,t>5?h:7.74,ox,[[.78,2.308,2],[3.563,5.562,2],[6.764,8.368,2]],t+.596,t+2.886,iron);
  for(const t of [7.304,10.916,11.251])f.ledge(0,w,t,t+.156,0,.187,sand);drip(f,h);
}
function twoBays(f,i,z,h){
  const w=f.width;
  if(i===2){
    counter(f,0,5.54,z,3.226,iron,4);door(f,6.613,z,3.226,1.073,iron);
    door(f,8.729,z,3.226,1.043,oak);counter(f,9.772,w,z,3.226,oak,5);
    fascia(f,0,7.686,3.226,4.05,iron,'168');fascia(f,7.686,w,3.226,4.05,oak,'172');
    canopy(f,.164,5.752,3.118,iron);
  }else if(i===0)lights(f,0,w,z,4.05,pearl,[[1.23,3.552,2],[6.105,7.138],[12.626,15.214,2]],1.36,2.864,metal);
  else f.panel(0,w,z,4.05,0,pearl);
  for(const t of [4.05,7.566])lights(f,0,w,t,t>5?h:7.566,i===2?brick:pearl,
    i===0||i===2?[[.779,3.012,3],[4.361,6.654,3],[8.633,10.514,2],[11.062,12.87,2],[13.483,15.659,2]]:i===3?[[1.924,3.628],[5.514,7.48]]:[],t+.686,t+2.712,iron);
  f.ledge(0,w,7.374,7.569,-.026,.102,ash);drip(f,h);
}
function spadinaCorner(f,i,z,h){
  const w=f.width;
  if(i!==11)return returnWall(f,z,h,ox,[[1.274,2.636],[4.25,6.316]],i===12?[[1.488,2.787],[4.368,5.973,2]]:i===4?[[1.45,2.77],[5.892,7.583],[9.932,11.143]]:[],i===4?.376:0);
  lights(f,0,8.24,z,3.668,brick,[[.566,2.303,2],[3.302,5.04,2],[6.132,7.484,2]],.812,2.998,iron);
  entry(f,8.24,10.036,z,3.668,brick,iron,'');
  lights(f,10.036,21.172,z,3.668,brick,[[11.549,12.751],[14.107,15.32],[18.446,19.473]],1.293,2.882,ivory);
  lights(f,21.172,w,z,3.668,ox,[[21.857,23.092],[24.562,25.661]],1.182,2.684,iron);
  lights(f,0,w,3.668,h,brick,[[1.722,2.748],[4.385,5.641],[7.516,8.611],[11.622,12.697],[14.133,15.325],[18.374,19.521],[21.969,23.047],[24.612,25.643]],4.382,6.583);
  for(const x of [.127,9.953,16.561,21.191,w-.162])f.ledge(x-.114,x+.114,.101,h,-.054,.143,ox);
  for(const t of [.43,3.537,7.107,8.354])f.ledge(0,w,t,t+.092,-.042,.184,sand);
  for(const x of [8.051,19.884,w-.466])stack(f,x,.31,h);
  vent(f,26.684,27.733,1.484,2.691);drip(f,h);
}
function passage(f,i,z,h){
  const w=f.width;
  if(i===6){entry(f,0,w,z,3.707,brick,iron,648);lights(f,0,w,3.707,h,brick,[[.464,1.45]],4.251,6.382);drip(f,h);}
  else returnWall(f,z,h,i>10?ox:brick,[[1.283,2.583],[4.44,6.318]],
    i===0?[[.614,2.231,2],[4.634,5.826],[7.214,8.541],[11.743,13.129]]:i===2||i===3?[[.649,1.808],[3.656,4.762]]:i===12||i===16?[[1.934,3.016],[5.649,6.823]]:i===20?[[4.46,5.471]]:[],[0,3,16,21].includes(i)?.271:0);
}
export const evenHarbord=new Map([[138003,sussexMews],[137917,bistro],[138036,bakery],[138164,oneTwenty],[138194,tavern],[138960,gable126],[138082,porcelain],[138251,corner150],[139577,twoBays],[139093,spadinaCorner],[139102,passage],
  [139094,(f,i,z,h)=>returnWall(f,z,h,clay)],
  [139095,(f,i,z,h)=>returnWall(f,z,h,ox,[[1.13,2.79],[4.302,6.62]],i===0?[[1.322,2.43],[3.972,5.87,2]]:i===10?[[2.441,3.72],[6.223,7.502],[11.311,12.878],[15.244,16.642]]:[],i===10?.683:0)],
  [139096,(f,i,z,h)=>returnWall(f,z,h,brick,[[1.412,2.587],[4.454,6.117],[8.158,9.47]],i===14?[[2.312,3.45],[7.911,9.121],[12.061,13.161]]:i===4?[[.976,2.14],[4.472,5.61]]:[],i===14?.235:0)]]);
export function evenRoof({id,height:h}){
  switch(id){
    case 138003:hip(56.268,61.39,219.103,235.111,h,h+1.776,58.82,58.961,222.65,232.136,slate);flue(60.85,240,h);break;
    case 137917:hip(42.41,49.154,216.15,233.507,h,h+1.76,45.237,45.396,219.41,230.912,slate);condenser(50.694,229.049,h,2,1);break;
    case 138036:flue(34.87,235.138,h,.991);condenser(38.198,227.104,h,1,2);break;
    case 138164:hip(-32.375,-23.515,216.143,224.477,h,h+1.517,-29.698,-26.523,220.156,220.174,ox);break;
    case 138194:condenser(-41.236,230.946,h,2,1);flue(-37.091,227.15,h,.853);break;
    case 138960:hip(-51.271,-46.223,218.374,233.805,h,h+1.654,-48.59,-48.576,221.45,231.412,slate);break;
    case 138082:flue(-53.604,227.713,h,.978);flue(-59.86,223.51,h,.741);break;
    case 138251:hip(-137.385,-128.73,217.615,228.235,h,h+1.288,-135.12,-131.06,220.84,225,slate);break;
    case 139577:condenser(-227.215,221.41,h,2,2);B(-222.353,224.235,h,-215.046,225.587,h+.373,zinc);flue(-215.191,220.711,h,.964);break;
    case 139093:hip(96.498,123.979,215.287,222.959,h,h+1.194,99.729,121.28,219.013,219.116,ox);break;
    case 139102:condenser(99,240,h,2,1);flue(109.639,241.321,h,.671);break;
  }
}
