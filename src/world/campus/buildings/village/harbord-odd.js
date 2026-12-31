// South side, from the two recessed units facing the athletic centre to
// the chamfered bays west of Robert. Indices are the actual ring breaks.
import {M, B, zinc, door, letters, rod, brass, metal, ash, cream, reveal} from '../park-east/common.js';
import {vent, condenser} from '../survey/lab-fittings.js';
import {hip,vent as flue} from '../quad/west/fabric.js';
import {lights,entry,canopy,fascia,counter,point,stack,drip,returnWall,
  pearl,ivory,clay,brick,ox,ochre,red,plum,tea,sage,sand,slate,iron,oak,buff} from './harbord-sash.js';

function restaurantEnds(f,i,z,h){
  const w=f.width;
  if(i===1||i===3||i===5){
    const m=i===5?iron:tea, a=i===1?.16:1.43;
    f.panel(0,a,z,2.886,0,m);counter(f,a,w-.12,z,2.886,m,i===1?3:2);
    if(i!==1)door(f,.746,z,2.886,.571,m);
    f.panel(w-.12,w,z,2.886,0,m);
    fascia(f,0,w,2.886,3.568,m,i===1?'':i===3?'75':'73');
    lights(f,0,w,3.568,h,i===5?pearl:brick,i===5?[[.49,3.66,3]]:[[.45,1.51],[2.146,3.173]],4.129,6.04,ivory);
    if(i!==5)canopy(f,0,w,2.873,tea);
    if(i===1||i===5)stack(f,.105,z+.302,h);
    drip(f,h,m);
  }else if(i===12){
    lights(f,0,w,0,3.382,brick,[[.821,2.303,2],[8.439,9.623]],1.221,2.684);
    lights(f,0,w,3.382,h,brick,[[.864,2.301,2],[3.732,4.746],[5.718,6.815],[8.449,10.311,2]],4.357,6.05);
    vent(f,10.948,11.94,1.27,2.58);drip(f,h);stack(f,5.353,.35,h);
  }else returnWall(f,z,h,i<8?tea:brick,[[1.46,2.47],[4.24,6.061]],i===8?[[1.01,2.4,2],[4.98,6.04]]:i===14?[[3.17,4.33],[7.154,8.28]]:[],i===14?.38:0);
}

function yoga(f,i,z,h){
  const w=f.width;
  if(i!==6)return returnWall(f,z,h,clay,[[1.24,2.61],[4.325,5.946],[6.97,8.055]],
    i===2?[[.627,1.718],[3.19,4.32]]:i===7?[[1.72,2.62],[4.33,5.26],[9.615,10.45],[13.118,14.039]]:i===5?[[.99,1.987],[10.768,11.789]]:[],.26);
  entry(f,0,2.137,z,3.37,ox,tea,77);
  lights(f,2.137,w,z,3.37,clay,[[2.61,6.153,3]],.927,2.821,tea);
  fascia(f,.091,2.018,2.87,3.339,tea,'YOGA',cream);
  lights(f,0,w,3.37,6.36,clay,[[.552,1.605],[2.627,3.628],[4.048,5.046],[5.403,6.219]],4.007,5.96);
  lights(f,0,w,6.36,h,brick,[[.66,1.543],[2.929,4.139,2],[4.92,5.837]],6.91,8.194);
  for(const t of [.71,3.401,6.36,h-.426])f.ledge(0,w,t,t+.081,-.046,.112,sand);
  for(const x of [.081,2.198,w-.105]) f.ledge(x-.104,x+.104,.117,h-.154,-.08,.107,ox);
  drip(f,h,tea);point(f,2.05,w,h,2.142,6.438,clay);
}

function threeDoors(f,i,z,h){
  const w=f.width;
  if(i===5){
    counter(f,0,3.062,z,3.054,oak,2);door(f,3.851,z,3.054,.789,iron);
    counter(f,4.64,6.593,z,3.054,iron,2);door(f,(w+6.593)/2,z,3.054,(w-6.593)/2,iron);
    fascia(f,0,4.58,3.054,3.71,oak,'81');fascia(f,4.58,w,3.054,3.71,iron,'79');
    lights(f,0,w,3.71,h,pearl,[[.43,2.216,2],[2.722,3.691],[4.847,5.807],[6.31,7.631,2]],4.51,6.74,iron);
    canopy(f,4.531,w,3.047,iron);drip(f,h,iron);
    for(const x of [.16,4.396,w-.179])f.ledge(x-.096,x+.096,3.69,h-.1,0,.143,pearl);
  }else if(i===0||i===2||i===3){
    if(i===2)entry(f,0,w,z,3.347,brick,plum,83);
    else {counter(f,0,w,z,2.826,plum,2);fascia(f,0,w,2.826,3.347,plum,i===0?'83':'');}
    lights(f,0,w,3.347,h,buff,[[.292,w-.26,i===2?1:2]],4.114,6.724,plum);
    for(let x=.073;x<w-.09;x+=.279)f.ledge(x,x+.135,h-.417,h-.141,0,.124,clay);
    drip(f,h,plum);
  }else returnWall(f,z,h,i<6?buff:ox,[[1.191,2.54],[4.32,6.29]],
    i===11?[[1.11,2.208],[3.783,5.982,2]]:i===17?[[1.218,2.768]]:i===9?[[1.81,2.87],[6.19,7.266]]:[],i===14||i===18?.286:0);
}

function lofts(f,i,z,h){
  const w=f.width;
  if(i===0){
    door(f,.908,z,3.17,.908,metal);counter(f,1.816,5.655,z,3.17,metal,3);
    counter(f,5.655,9.626,z,3.17,iron,3);door(f,(9.626+w)/2,z,3.17,(w-9.626)/2,iron);
    fascia(f,0,5.655,3.17,3.769,iron,'87');fascia(f,5.655,w,3.17,3.769,ox,'85');
    for(const t of [3.769,6.922]){
      lights(f,0,w,t,t===3.769?6.922:h,buff,[[.349,2.63,3],[3.062,5.27,3],[6.096,8.28,3],[8.764,11.01,3]],t+.53,t+2.641,metal,1.98,.743);
      f.ledge(0,w,t-.039,t+.104,-.056,.19,ash);
    }
    for(const x of [.084,2.851,5.66,8.537,w-.081])f.ledge(x-.082,x+.082,z,h,-.017,.172,iron);
    drip(f,h);
  }else returnWall(f,z,h,ox,[[1.78,2.671],[4.61,6.167],[7.65,9.604]],
    i===3?[[.491,2.51,2],[3.28,5.151,2],[6.14,8.274,2],[9.29,10.84,2]]:i===2||i===4?[[.83,2.58,2],[6.831,8.435,2]]:[],i===3?5.812:0);
}

function dentistry(f,i,z,h){
  const w=f.width;
  if(i===0||i===4){
    counter(f,0,w,z,2.91,i===0?sage:iron,3);
    fascia(f,0,w,2.91,3.542,i===0?sage:iron,i===0?'DENTISTRY':'89');
    lights(f,0,w,3.542,h,brick,[[.291,1.363],[1.937,3.059]],4.279,6.415);
    point(f,0,w,h,1.511,4.138,brick);drip(f,h);
  }else if(i===2){
    entry(f,0,w*.5,z,3.542,clay,sage,91);entry(f,w*.5,w,z,3.542,clay,iron,89);
    lights(f,0,w,3.542,h,ox,[[1.082,2.478,2]],4.518,6.339,cream);drip(f,h);
  }else returnWall(f,z,h,brick,[[1.255,2.571],[4.21,6.193]],i===9||i===11?[[.497,1.314],[2.31,3.222]]:i===10||i===12?[[1.027,2.067]]:[],i===7?.245:0);
}
function noodle(f,i,z,h){
  const w=f.width;
  if(i!==0)return returnWall(f,z,h,clay,[[1.39,2.45],[4.553,5.917]],i===1?[[1.393,2.61],[8.172,9.054],[12.643,13.756]]:[],i===1?.464:0);
  counter(f,0,4.013,z,2.864,iron,3);door(f,(w+4.013)/2,z,2.864,(w-4.013)/2,iron);
  fascia(f,0,w,2.864,3.611,iron,'MAGIC NOODLE');f.ledge(.31,.73,2.98,3.488,.184,.221,red);
  lights(f,0,w,3.611,h,clay,[[.543,1.702],[2.205,3.343],[3.875,5.034]],4.1,5.946,ivory);
  f.ledge(.052,w-.052,6.132,6.249,0,.143,sand);drip(f,h);
}
function parquetYard(f,i,z,h){
  if(i===0){
    entry(f,0,f.width,z,3.37,ox,iron,95);lights(f,0,f.width,3.37,h,ox,[[.37,1.39]],3.728,4.666);drip(f,h);
  }else{
    returnWall(f,z,h,i===20?ox:brick,[[1.481,2.486],[3.37,4.61]],
      i===11||i===13?[[.54,1.714],[2.534,3.651]]:i===10?[[4.42,5.446],[10.674,11.728],[17.24,18.487]]:i===18?[[4.371,5.72]]:[],i===20?.362:0);
    if(i===17)vent(f,.438,2.375,2.817,4.52);
  }
}
function narrowHouse(f,i,z,h){
  if(i!==0)return returnWall(f,z,h,brick,[],[],i===6?.815:0);
  const w=f.width;
  entry(f,0,1.598,z,3.41,ox,tea,97);
  lights(f,1.598,w,z,3.41,ox,[[1.868,3.814,2]],.721,2.815,tea);
  lights(f,0,w,3.41,h,ox,[[.38,1.412],[2.04,3.485,2]],4.099,6.081);
  for(let x=.093;x<w-.23;x+=.304)f.ledge(x,x+.153,6.284,6.552,0,.181,buff);
  drip(f,h,tea);
}

// 99–111 share ONE polygon. Several bay jambs are only 11 cm long.
// Keep the stops at their surveyed vertices instead of subdividing its box.
function terrace(f,i,z,h){
  const w=f.width;
  const m=i<=6?buff:i<=15?ox:i<=24?brick:i<=31?clay:i<=38?ox:i<=44?pearl:brick;
  const paint=i<=6?tea:i<=15?ivory:i<=24?sage:i<=31?ivory:i<=38?plum:i<=44?iron:tea;
  const no=({5:111,10:109,17:107,21:105,32:103,37:101,49:99})[i];
  if(i>50){
    const windows={52:[1.315,4.869],53:[2.073],58:[.422],60:[.512],68:[2.481,6.34],76:[.767,3.30],77:[3.12],84:[.69,2.96,4.877],88:[1.03],94:[.819,3.072],97:[.973,3.413],103:[.511],109:[2.912],112:[2.063]};
    return returnWall(f,z,h,i<68?ox:i<89?brick:i<98?clay:buff,[[1.081,2.645],[4.157,5.928]],
      (windows[i]||[]).map(x=>[x,x+.991]),[52,68,76,88,94,97,109].includes(i)?.191:0);
  }
  const bay=[1,7,8,16,19,25,26,27,35,40,41,42,46,47,48].includes(i);
  if(no){
    entry(f,0,w,z,3.286,m,paint,no);
    lights(f,0,w,3.286,h,m,[[w*.224,w*.776]],4.066,5.867,paint);
    f.ledge(-.06,w+.06,3.046,3.191,.033,.627,paint);
    for(const x of [.114,w-.114])rod(f.at(x,2.518,.039),f.at(x,3.058,.538),.032,paint,6);
  }else if(bay){
    const n=[19,35].includes(i)?2:1, r=w>.97?.142:.081;
    lights(f,0,w,z,3.342,m,[[r,w-r,n]],.694,2.824,paint,.872);
    lights(f,0,w,3.342,h,m,[[r,w-r,n]],3.916,5.912,paint,.886);
    f.ledge(0,w,3.079,3.235,-.016,.172,paint);
    f.ledge(0,w,.15,.311,-.013,.117,sand);
    if([19,35,41].includes(i))point(f,-.188,w+.188,h,i===19?1.86:1.42,3.642,m,paint);
  }else{
    f.panel(0,w,z,h,0,m);
    if([3,12,20,28,36,45].includes(i))stack(f,.121,z+.267,h);
  }
  drip(f,h,paint);
}
export const oddHarbord=new Map([[138011,restaurantEnds],[138192,yoga],[138951,threeDoors],[137953,lofts],[138026,dentistry],[138953,noodle],[138954,parquetYard],[138955,narrowHouse],[138957,terrace]]);
export function oddRoof({id,height:h}){
  switch(id){
    case 138011:condenser(79,182.5,h,2,1);flue(86,187,h,.91);break;
    case 138192:hip(67.35,74,178.76,194.87,h,h+1.688,70.471,70.733,182.18,191.5,slate);break;
    case 138951:condenser(56.1,178.3,h,2,1);flue(51.18,183.2,h,1.011);break;
    case 137953:condenser(35.07,178.61,h,2,2);B(42.21,178.42,h,44.06,183.13,h+.25,zinc);break;
    case 138026:flue(27,176,h,1.29);hip(23.58,33.27,183.13,191.51,h,h+1.142,26.8,30.011,186.19,189,slate);break;
    case 138953:flue(18.678,186.24,h,.712);break;
    case 138954:condenser(14.34,163.57,h,2,1);flue(20.772,167.211,h,1.137);break;
    case 138955:flue(10.21,183.77,h,.628);break;
    case 138957:
      hip(-49.366,-38.981,183.84,193.02,h,h+1.88,-46.91,-41.286,188.091,188.181,ox);
      hip(-38.914,-27.966,184.125,192.111,h,h+1.807,-36.875,-29.627,188.146,188.236,slate);
      hip(-27.78,-17.07,183.26,191.947,h,h+1.41,-25.57,-19.426,187.69,187.795,slate);
      for(const [x,y] of [[-44.452,186.38],[-37.092,183.715],[-28.428,185.38],[-20.21,182.68],[-15.84,189.358]]){
        B(x,y,h,x+.603,y+.902,h+1.986,brick);B(x-.051,y-.035,h+1.912,x+.655,y+.945,h+2.103,sand);
      }
  }
}
