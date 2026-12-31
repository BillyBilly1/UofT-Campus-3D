// The 15-house terrace was recorded as a single solid. Addresses on
// Robert increase northwards, to the LEFT in the facade frame. The three
// construction campaigns have separate roof and backyard treatments.
import {B,pole,rod,p,tail,peak,band,corbel,pipe,skylight,roofRun,roofCross,chimney,deck,guard,
 red,rose,umber,clay,brown,yellow,plaster,slate,coal,cedar,oak,cream,white,pine,sage,ox,blue,iron,stone,concrete} from './joinery.js';
function triplet(F,x,w,m,t,roof){
  F.fan(x,w,m,1.061,3.213,.223);
  F.upper(x,1.067,m,4.363,6.493);
  peak(x,w+1.462,F.h,t,4.431,m,F.m,roof,'drop');
}
function stairWindow(F,x,no,col,n,m,d=.78){
  F.door(x,no,n,1.552,col,m,'lattice',d);
  F.upper(x,.928,m,4.376,6.427);
}
function terrace(F) {
  const {i,w,h}=F;
  F.m=red;
  switch(i){
    case 75:
      F.m=clay;
      triplet(F,1.627,1.869,white,2.299,slate);
      stairWindow(F,4.011,55,pine,3,white,1.127);
      stairWindow(F,6.892,53,ox,4,cream,1.173);
      F.bow(9.201,2.173,1.119,3.521,cream,stone);
      F.upper(9.24,1.124,cream);
      peak(9.197,3.532,h,2.337,4.511,cream,clay,coal);
      pipe(5.512,h);F.crown(cream);return;
    case 77:
      F.m=rose;
      F.fan(1.349,1.737,cream);F.upper(1.331,1.012,cream);
      // 63 and 61 share the wide shadow line of a later porch.
      F.bow(5.121,2.173,1.108,3.376,white,concrete);
      F.upper(5.097,1.11,white);
      stairWindow(F,7.574,63,blue,4,white,.932);
      stairWindow(F,10.237,61,oak,4,sage,.973);
      F.fan(12.796,2.001,sage);F.upper(12.801,1.21,sage);
      B(3.572,-1.211,3.841,14.171,.046,3.974,slate);
      for(const x of [3.876,8.94,13.969])pole(x,-1.044,.132,3.841,.07,cream,8);
      triplet(F,15.828,1.544,blue,1.962,coal);
      stairWindow(F,18.023,59,ox,4,blue);
      stairWindow(F,20.996,57,oak,3,cream,.892);
      triplet(F,23.886,1.917,cream,2.26,slate);
      peak(5.203,3.558,h,2.185,4.643,white,rose,coal,'plain');
      peak(12.797,3.493,h,2.047,4.621,sage,rose,slate,'vent');
      for(const x of [3.132,9.156,14.343,19.454])pipe(x,h,iron);
      F.crown(cream);return;
    case 79:
      F.door(.665,67,4,1.116,pine,sage,false,.619);
      F.door(2.047,65,4,1.103,oak,white,false,.656);
      F.upper(.68,.704,white);F.upper(2.028,.751,cream);return;
    case 81:
      F.m=umber;
      F.bow(1.714,2.038,1.056,3.384,cream,stone);
      F.upper(1.695,1.143,cream);
      peak(1.632,3.188,h,2.07,4.587,cream,red,slate);
      F.fan(5.216,1.871,white);F.upper(5.248,1.158,white);
      stairWindow(F,7.582,69,oak,4,white);
      triplet(F,11.013,1.914,pine,2.286,coal);
      pipe(3.228,h);pipe(9.072,h,pine);
      F.crown(white);return;
    case 83:stairWindow(F,1.342,71,ox,4,cream);return;
    case 85:
      F.m=brown;
      F.door(1.381,73,3,1.544,blue,white,true,1.028);
      F.upper(1.367,.911,white);
      F.bow(3.951,2.127,.993,3.472,white,cream);
      F.upper(3.979,1.307,white);F.crown(white);
      peak(4.001,3.313,h,2.311,4.054,white,brown,coal,'plain');return;
    case 87:F.fan(w*.5,1.147,pine);F.upper(w*.5,.821);return;
    case 89:
      F.m=clay;
      F.fan(1.657,1.974,cream);F.upper(1.641,1.004,cream);
      F.bow(5.391,2.29,.986,3.428,pine,sage);
      F.upper(5.413,1.181,pine);
      peak(1.702,3.315,h,2.153,4.731,cream,clay,slate);
      peak(5.405,3.244,h,2.108,4.688,pine,clay,coal,'vent');
      F.crown(cream);return;
    case 91:
      stairWindow(F,1.146,77,ox,4,cream);
      stairWindow(F,3.302,75,pine,3,pine);
      return;
    case 93:
      F.m=red;
      stairWindow(F,.956,81,blue,3,white);
      F.fan(3.177,1.63,white);F.upper(3.149,1.131,white);
      F.bow(5.94,1.928,1.012,3.431,cream,stone);
      F.upper(5.949,1.168,cream);
      stairWindow(F,8.032,79,oak,4,cream);
      peak(3.099,2.808,h,1.871,4.622,white,plaster,slate,'plain');
      peak(5.979,2.863,h,1.893,4.614,cream,red,slate);
      pipe(4.55,h,white);F.crown(cream);return;
    case 2:tail(F,red,[3.715,6.612,12.813,17.399],[6.739,12.268,16.704],9.671,.154);return;
    case 74:tail(F,clay,[3.541,7.138],[4.116],undefined,.337);return;
    case 6:tail(F,brown,[1.23,3.638],[1.226],3.317,.213);return;
    case 9:tail(F,red,[1.106],[],1.302);return;
    case 16:case 17:case 23:case 30:case 38:case 39:
      tail(F,i===23?yellow:rose,[.976,w-1.01],[1.101],w-.884,.181);return;
    case 44:case 46:case 52:case 57:case 60:case 66:case 68:
      tail(F,i===66||i===68?clay:brown,[1.758],[.791],w-.739,.116);return;
    case 13:case 19:case 40:tail(F,red,[3.242,6.638],[4.261]);return;
    default:tail(F,i>73?rose:brown);
  }
}
function russell(F){
  const {i,w,h}=F;
  switch(F.plan.id){
    case 138048:
      if(i===0)stairWindow(F,1.334,48,oak,4,cream,.921);
      else if(i===4)stairWindow(F,.898,50,blue,4,white);
      else if(i===2){
        F.fan(1.031,1.526,white);F.fan(3.074,1.555,cream);
        F.upper(1.041,.939,white,4.119,6.108);F.upper(3.072,.941,cream,4.129,6.117);
        peak(.92,2.414,h,1.809,4.428,white,rose,slate,'drop');
        peak(3.249,2.196,h,1.914,4.421,cream,red,coal,'vent');
      }else if(i===8)tail(F,rose,[1.513,5.227,8.106],[3.165,8.36],undefined,.215);
      else if(i===15||i===19)tail(F,brown,[1.166,2.774],[1.031],2.752);
      else tail(F,red);
      return;
    case 138074:
      F.m=rose;
      if(i===13||i===17){
        F.fan(w*.5,1.561,i===13?cream:pine);
        F.upper(w/2,.908,white,4.162,6.028);
        peak(w/2,w+.335,h,i===13?2.085:1.969,4.485,i===13?cream:pine,rose,slate,'drop');
      }else if(i===15){
        F.door(.763,46,4,1.258,ox,pine,true,.858);
        F.door(2.274,44,4,1.271,oak,cream,true,.857);
        F.upper(.746,.739,white,4.232,6.177);
        F.upper(2.278,.731,cream,4.232,6.177);
      }else if(i===7||i===1)tail(F,red,[1.064,2.634],[1.101],2.548);
      else if(i===20)tail(F,clay,[3.821,8.032],[5.016]);
      else tail(F,rose);
      return;
    case 138891:
      F.m=clay;
      if(i===12){
        F.door(.708,42,3,1.219,ox,white,false);
        F.door(2.059,40,4,1.147,pine,sage,false);
        F.upper(.691,.746);F.upper(2.117,.768);
      }else if([9,10,14,15].includes(i)){
        F.fan(w/2,w-.475,i<12?sage:white,1.017,3.027,.192);
        F.upper(w/2,.796,i<12?sage:white);
        if(i===10||i===15)peak(w-.043,3.182,h,2.122,4.993,i===10?sage:white,clay,slate,'drop');
      }else if(i===0)tail(F,brown,[1.417,2.945,5.743],[1.293,4.696],6.437,.278);
      else tail(F,rose);
      return;
    case 138890:
      F.m=yellow;
      if(i===4){
        stairWindow(F,1.156,38,oak,3,sage,.771);
        F.crown(sage);
      }else if(i===5){
        F.bow(1.31,1.881,1.035,3.471,sage,cream);
        F.upper(1.3,1.228,white);
        peak(1.296,3.041,h,2.096,4.702,sage,plaster,coal,'vent');
      }else if(i===0)tail(F,brown,[1.219,3.19,5.34],[1.127,5.209],3.125,.186);
      else if(i===3)tail(F,yellow,[3.742,9.711],[5.129,9.624]);
      else tail(F,yellow);
  }
}
export const southEastWalls=new Map([[138937,terrace],[138048,russell],[138074,russell],[138891,russell],[138890,russell]]);
export function southEastRoof(P){
  const z=P.height;
  switch(P.id){
    case 138937:
      roofRun(12.653,17.201,22.113,-139.122,-128.301,z,2.047,slate);
      roofRun(10.468,17.176,21.808,-128.21,-102.624,z,1.991,coal);
      roofRun(12.202,17.432,21.996,-102.473,-86.84,z,1.957,slate);
      roofRun(11.938,16.983,21.842,-86.749,-78.782,z,2.016,coal);
      roofRun(11.818,17.124,21.793,-78.741,-65.126,z,1.974,slate);
      roofRun(10.156,16.867,21.968,-64.911,-55.916,z,1.733,coal);
      for(const [y,m] of [[-133.986,red],[-122.791,clay],[-111.584,red],[-100.647,rose],[-89.853,brown],[-72.941,clay],[-60.557,red]])
        chimney(17.411,y,z,z+2.651,m);
      roofCross(-138.013,-135.971,-133.996,21.939,30.107,z,1.467,cedar);
      roofCross(-127.007,-124.88,-122.681,22.144,30.243,z,1.287,slate);
      deck(25.783,-110.056,3.546,3.184,z,cedar);
      deck(24.271,-83.157,6.173,3.374,z,cedar);
      deck(26.248,-75.693,6.805,3.213,z,cedar);
      for(const [x,y] of [[23.791,-135.211],[24.471,-116.205],[26.071,-97.359],[23.668,-93.046],[29.323,-58.25]])skylight(x,y,z);
      break;
    case 138048:
      roofCross(-175.191,-170.732,-166.281,10.277,19.827,z,2.084,slate);
      chimney(15.362,-172.246,z,z+2.243);skylight(16.627,-162.461,z);break;
    case 138074:
      roofCross(-174.692,-170.396,-165.417,20.433,29.694,z,1.907,coal);
      chimney(24.993,-170.215,z,z+2.451);skylight(24.79,-162.31,z);break;
    case 138891:
      roofCross(-174.797,-170.38,-165.154,30.463,40.943,z,2.156,slate);
      skylight(36.513,-162.342,z);skylight(33.292,-160.175,z);
      chimney(35.694,-170.874,z,z+2.578);break;
    case 138890:
      roofCross(-175.985,-171.128,-166.357,41.413,46.366,z,2.073,coal);
      chimney(45.345,-171.674,z,z+2.513,yellow);break;
  }
}
