// West side above Willcocks. The measured upper floor of 170–172 is
// recessed over paired stairs. 174–176 have a solar array. The next pair
// step down a floor and have a separate terrace returning to the lane.
import { B,rod,pole,p,entry,tail,band,red,rose,clay,umber,slate,coal,cedar,pine,sage,blue,ox,cream,white,oak,iron,stone,concrete,sand,plaster,brass,
  roofRun,roofCross,peak,corbel,pipe,skylight,chimney,deck,guard,stroke,brown,yellow,tar,solar,intake,zinc,M } from './joinery.js';
function cornice(F,x,w,col,h,frame){
  F.fan(x,w,frame,1.091,3.183,.265);
  F.upper(x,Math.min(1.231,w-.193),frame,4.431,6.485);
  peak(x,w+1.474,F.h,h,4.623,frame,col,slate,'drop');
}
function smallDoor(F,no,x,n,m,frame,covered=true){
  F.door(x,no,n,1.23,m,frame,covered,.811);
  F.upper(x,.786,frame,4.227,Math.min(6.064,F.h-.364));
}
function stCroix(F) {
  const {i,w,h}=F;
  if(i===10){
    F.m=umber;
    F.door(3.804,142,4,1.526,pine,cream,'lattice',.982);
    F.fan(1.512,1.628,cream,1.053,3.207,.297);
    F.win(1.506,1.083,4.671,6.799,white,{head:cream});
    F.win(3.757,1.078,4.672,6.801,white,{head:cream});
    for(const x of [1.493,3.741]){
      peak(x,1.72,h,.874,2.175,cream,cream,coal,'plain');
      for(const d of [-.694,.694])B(x+d-.039,-.134,4.368,x+d+.04,.027,h,cream);
    }
    band(0,w,4.107,.291,white);
  }else if(i===7){
    F.m=brown;
    F.door(1.273,144,3,1.379,ox,white,true,.965);
    F.fan(3.177,1.191,white);
    F.bow(5.348,1.697,1.048,3.364,cream,stone);
    F.door(7.386,146,4,1.464,oak,cream,true,.863);
    for(const x of [1.206,3.14,5.428,7.441])F.upper(x,.828,cream);
    peak(5.453,3.033,h,1.898,4.167,cream,red,slate);
    band(0,w,3.859,.173,cream);
  }else if(i===8) {
    F.door(.598,148,3,1.035,pine,white,false);
    F.upper(.592,.689);
  }else if(i===16||i===21||i===23)tail(F,brown,[1.023,2.814],[1.131],2.819);
  else tail(F,rose);
}
function epplett(F){
  const {i,w,h}=F;
  if(i===10)smallDoor(F,150,.774,4,ox,white,false);
  else if(i===12){
    F.m=yellow;F.bow(1.643,2.284,.932,3.538,pine,cream,.406);
    F.upper(1.674,1.123,white);
    peak(1.687,3.318,h,2.017,5.073,pine,plaster,slate,'vent');
  }else if(i===7)tail(F,red,[.993,2.879],[1.043],3.066);
  else if(i===9)tail(F,brown,[4.693,12.071],[5.916,12.138]);
  else tail(F,yellow);
}
function croixFour(F){
  const {i,w,h}=F;
  F.m=clay;
  switch(i){
    case 8:smallDoor(F,158,.667,4,ox,white,false);break;
    case 10:
      F.bow(1.441,2.014,1.143,3.476,white,cream);
      F.fan(4.446,1.741,pine);
      F.upper(1.426,.997,white);F.upper(4.413,1.113,pine);
      peak(1.362,2.843,h,2.167,4.213,white,clay,coal);
      peak(4.412,2.853,h,2.193,4.239,pine,rose,slate);
      break;
    case 12:smallDoor(F,156,.678,4,pine,cream,false);break;
    case 18:smallDoor(F,154,.933,4,oak,sage,true);break;
    case 21:
      cornice(F,1.419,1.43,red,2.124,sage);
      cornice(F,4.291,1.414,clay,2.078,white);
      band(0,w,3.889,.221,cream);pipe(2.857,h,pine);
      break;
    case 23:smallDoor(F,152,1.083,5,ox,white,'lattice');break;
    case 31:case 33:case 39:case 41:tail(F,i===39?rose:brown,[1.022,2.734],[1.109],2.812,.147);break;
    case 37:tail(F,brown,[1.016],[],1.044);break;
    default:tail(F,i<25?clay:brown);
  }
}
function dilworth(F){
  const {i,w,h}=F;
  if(i===10){
    F.m=rose;
    F.door(1.137,160,4,1.491,pine,cream,'lattice',1.123);
    F.bow(3.295,1.963,1.166,3.619,cream,stone);
    F.fan(6.122,1.801,white);
    F.door(8.268,162,4,1.48,blue,white,true,1.123);
    for(const x of [1.163,3.281,6.138,8.247])F.upper(x,.883,cream);
    peak(3.112,3.135,h,2.351,4.156,cream,rose,coal);
    peak(6.28,3.089,h,2.274,4.135,white,red,slate,'vent');
    F.crown(white);pipe(4.702,h);
  }else if(i===21)tail(F,rose,[1.027,2.965],[1.027],2.988);
  else if(i===1)tail(F,red,[1.256],[],1.216);
  else tail(F,rose);
}
function legros(F){
  const {i,w,h}=F;
  if(F.plan.id===138213){
    if(i===5){
      F.m=brown;
      F.door(1.139,164,3,1.577,pine,white,true,.907);
      F.bow(3.587,2.197,.877,3.393,cream,white);
      F.upper(1.212,.929,white);F.upper(3.622,1.159,white);
      peak(3.601,3.246,h,2.101,4.277,cream,brown,slate);
    }else if(i===11)tail(F,red,[1.041,2.96],[1.054],3.084);
    else if(i===8)tail(F,brown,[4.847,11.884],[4.848,10.263]);
    else tail(F,brown);
  }else if(i===4){
    F.m=red;
    cornice(F,1.711,1.848,red,2.172,cream);
    F.door(4.044,166,4,1.545,ox,cream,'lattice',1.219);
    F.door(6.383,168,4,1.438,oak,pine,true,1.163);
    F.upper(4.029,.931);F.upper(6.363,.893,pine);
    cornice(F,8.687,1.797,rose,2.038,pine);
    pipe(5.237,h,iron);F.crown(cream);
  }else if(i===8||i===10)tail(F,red,[1.039,2.731],[1.047],2.732);
  else tail(F,red);
}
function southOfHarbord(F){
  const {plan,i,w,h}=F;
  switch(plan.id){
    case 138965:
      if(i===13){
        smallDoor(F,170,.733,4,ox,sage,false);
        smallDoor(F,172,2.283,4,blue,cream,false);
        B(-.123,-1.381,3.721,w+.133,.13,3.908,cream);
        for(const x of [.131,w-.134])pole(x,-1.213,.097,3.762,.082,pine,8);
      }else if([10,11,15,16].includes(i)){
        const m=i>13?sage:cream;
        F.fan(w*.5,w-.392,m);F.upper(w*.5,.766,m);
        if(i===11||i===16){
          peak(w-.074,3.135,h,2.217,4.116,m,rose,coal);
          F.upper(w*.5,.698,m,7.09,8.709);
        }
      }else if(i===30)tail(F,brown,[1.098,2.399],[1.026],2.35);
      else tail(F,rose);
      break;
    case 138054:
      if(i===3||i===5){
        const a=i===3;
        F.m=a?rose:clay;
        const x=a?3.096:1.728,d=a?.954:3.984;
        F.bow(x,2.162,.931,3.447,a?white:cream,stone);
        F.door(d,a?176:174,a?4:3,1.426,a?blue:ox,cream,true,a?.937:1.138);
        F.upper(x,1.126,white);F.upper(d,.902,cream);
        peak(x,3.108,h,a?2.07:1.938,4.712,white,F.m,slate);
      }else if(i===10||i===12)tail(F,brown,[1.146,2.638],[1.088],2.646);
      else tail(F,clay);
      break;
    case 137897:
      if(i===21||i===22){
        const north=i===21;
        F.m=north?yellow:rose;
        const x=north?3.453:1.319,d=north?1.099:3.567;
        F.door(d,north?180:178,3,1.471,north?oak:blue,white,true,.869);
        F.fan(x,1.879,cream,.857,2.776,.195);
        F.upper(x,1.191,white,3.617,5.528);
        F.upper(d,.828,white,3.615,5.521);
        peak(x,3.043,h,north?1.775:1.995,3.868,cream,F.m,slate);
      }else if(i===10||i===11)tail(F,brown,[1.371],[1.065],2.681);
      else if(i===19)tail(F,yellow,[3.512,7.212],[3.189,6.993]);
      else if(i===5)tail(F,brown,[1.236],[],2.773);
      else tail(F,rose);
      break;
    case 138956:
      F.m=red;
      if(i===4||i===5){
        B(.219,-.084,.122,w-.217,.027,2.349,i===4?cream:sage);
        for(let k=0;k<6;k++)B(.278,-.124,.332+k*.339,w-.291,-.081,.36+k*.339,stone);
        for(let k=0;k<4;k++)B(.511+k*.756,-.136,1.858,1.061+k*.756,-.108,2.193,iron);
      }else if(i===2)F.holes.push(entry(1.244,1.051,.147,2.315,{trim:oak,wood:true}));
      F.crown(tar);
  }
}
function sussexPairs(F) {
  const {plan,i,w,h}=F;
  if(plan.id===138426){
    if(i===11||i===19){
      const north=i===11;
      smallDoor(F,north?204:200,.768,4,north?blue:ox,cream,false);
      smallDoor(F,north?206:202,w-.749,4,north?oak:pine,white,false);
      B(-.107,-.927,3.64,w+.118,.142,3.865,north?slate:pine);
      for(const x of [.102,w-.104])pole(x,-.737,.132,3.667,.066,cream,8);
    }else if([8,9,13,14,16,17,21,22].includes(i)){
      const frame=i<=9?white:i<=14?cream:i<=17?sage:pine;
      F.m=i>=16?clay:rose;
      F.fan(w*.5,w-.439,frame);F.upper(w*.5,.827,frame);
      if([9,14,17,22].includes(i))peak(w-.124,3.228,h,2.075,4.291,frame,F.m,slate);
    }else if([29,30,34,37].includes(i))tail(F,brown,[1.063,2.691],[1.127],2.735);
    else tail(F,red);
  }else if(plan.id===138425){
    if(i===11){
      F.m=rose;
      F.door(.989,208,4,1.481,pine,cream,'lattice',1.076);
      F.door(2.936,210,4,1.448,ox,white,'lattice',1.076);
      F.upper(1.019,.952,white);F.upper(2.91,.941,white);
      guard(.093,w-.088,-1.143,3.777,.923,cream);
    }else if([8,9,13,14].includes(i)){
      F.m=rose;F.fan(w*.5,w-.353,cream);F.upper(w*.5,.785,white);
      if(i===9||i===14)peak(w-.021,3.187,h,2.18,4.582,white,clay,slate,'drop');
    }else if(i===24||i===27)tail(F,brown,[1.512],[.927],2.412);
    else tail(F,rose);
  }else if(plan.id===137994){
    if(i===3||i===9)smallDoor(F,i===9?212:214,w*.511,4,i===9?oak:pine,cream,true);
    else if(i===5||i===6||i===7){
      F.m=red;F.fan(w*.5,w-.435,white);F.upper(w/2,.922);
      if(i===5||i===7)peak(w*.5,3.073,h,i===5?2.051:2.172,4.839,white,red,coal);
    }else if(i===15||i===16)tail(F,brown,[1.126,3.264],[1.061],3.276);
    else tail(F,red);
  }else {
    F.m=red;
    if(i===6)smallDoor(F,220,1.277,4,blue,white,'lattice');
    else if(i===10){
      smallDoor(F,216,.872,4,oak,pine,false);
      smallDoor(F,218,2.677,4,ox,white,false);
      B(-.046,-.98,3.71,w+.083,.116,3.887,white);
      for(const x of [.086,w-.08])pole(x,-.821,.138,3.742,.083,cream,8);
    }else if(i===4||i===8||i===12){
      const m=i===12?pine:i===8?cream:white;
      F.bow(w/2,2.048,1.013,3.359,m,stone);
      F.upper(w/2,1.146,m,4.117,6.082);F.upper(w/2,.866,m,6.943,8.754);
      peak(w/2,3.422,h,i===4?2.083:2.36,5.079,m,red,slate,'drop');
    }else if(i===19)tail(F,brown,[.915,2.744,5.013,6.577],[1.229,4.893],6.464);
    else if(i===23)tail(F,brown,[1.214],[.942],2.475);
    else tail(F,red);
  }
}
export const westNorthWalls=new Map([[138970,stCroix],[138244,epplett],[138967,croixFour],[138962,dilworth],[138213,legros],[138058,legros],
 [138965,southOfHarbord],[138054,southOfHarbord],[137897,southOfHarbord],[138956,southOfHarbord],[138426,sussexPairs],[138425,sussexPairs],[137994,sussexPairs],[138414,sussexPairs]]);
export function westNorthRoof(P){
  const z=P.height;
  switch(P.id){
    case 138970:
      roofRun(-10.217,-14.792,-21.734,52.773,57.418,z,1.172,coal);
      roofRun(-12.541,-17.462,-22.824,57.694,67.126,z,1.746,slate);
      skylight(-21.088,61.703,z);chimney(-18.224,66.497,z,z+2.007);break;
    case 138244:
      roofRun(-12.498,-16.984,-22.439,68.531,73.336,z,2.024,cedar);
      chimney(-18.477,72.888,z,z+2.189,yellow);break;
    case 138967:
      roofRun(-12.728,-17.796,-24.251,74.716,95.31,z,2.103,slate);
      for(const y of [79.596,85.212,90.592])chimney(-18.038,y,z,z+2.851);
      deck(-30.317,85.916,4.532,3.746,z);break;
    case 138962:
      roofRun(-11.339,-15.668,-21.238,96.89,106.314,z,2.189,cedar);
      chimney(-18.083,101.241,z,z+1.976);break;
    case 138213:
      roofRun(-10.993,-15.928,-21.121,107.217,112.526,z,1.916,slate);skylight(-27.13,109.567,z);break;
    case 138058:
      roofRun(-12.861,-17.141,-22.277,113.395,123.467,z,2.088,coal);
      chimney(-17.723,118.528,z,z+2.709);deck(-30.077,113.794,4.458,3.622,z);break;
    case 138965:
      roofRun(-12.089,-16.327,-21.687,124.219,133.544,z,1.988,slate);
      chimney(-18.847,129.667,z,z+2.219);break;
    case 138054:
      solar(-21.003,140.618,z,4,1.261);
      solar(-21.134,142.838,z,4,1.264);
      deck(-27.544,135.683,3.366,3.137,z);skylight(-15.973,137.234,z);break;
    case 137897:
      roofRun(-10.368,-15.531,-21.773,146.26,155.696,z,1.741,coal);
      deck(-26.301,146.223,5.084,4.612,z);chimney(-16.328,150.683,z,z+2.292);break;
    case 138956:
      roofRun(-38.349,-35.428,-33.017,160.426,168.628,z,.643,coal);break;
    case 138426:
      roofRun(-11.938,-16.94,-22.471,236.724,246.578,z,2.154,slate);
      roofRun(-11.939,-16.938,-22.393,246.767,256.511,z,2.008,cedar);
      deck(-29.787,237.199,3.492,3.262,z);chimney(-16.963,247.053,z,z+2.668);break;
    case 138425:
      roofRun(-12.858,-16.927,-22.534,257.576,267.933,z,1.947,coal);
      deck(-31.664,257.826,4.691,3.691,z);skylight(-24.046,265.774,z);break;
    case 137994:
      roofRun(-11.549,-16.57,-21.939,269.86,280.846,z,2.069,coal);
      roofCross(270.213,275.391,280.294,-31.517,-20.494,z,1.774,slate);
      chimney(-18.347,275.29,z,z+2.316);break;
    case 138414:
      roofRun(-12.793,-17.724,-22.833,282.529,298.791,z,2.178,slate);
      chimney(-17.528,288.027,z,z+2.704);chimney(-17.639,294.044,z,z+2.494);
      skylight(-27.773,290.117,z,1.762,1.527);break;
  }
}
