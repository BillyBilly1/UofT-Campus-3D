import {B,p,place,wall,v,entry,sign,downlight,guard,rod,pole,intake,pipe,band,peak,red,rose,iron,cream,white,blue,pine,oak,slate,coal,sand,stone,tar,zinc,brown,yellow,plaster,skylight,solar,boxVent,tail} from './joinery.js';

function lintel(a,b,t,name,m,letters){
  B(a,-.124,t,b,.026,t+.534,m);
  B(a-.025,-.187,t+.525,b+.021,.052,t+.589,iron);
  sign(name,(a+b)/2,-.143,t+.149,(b-a)*.692,.226,letters);
}
function shopDoor(F,x,w=1.064,col=iron,t=2.83){
  F.holes.push(entry(x,w,.147,t,{trim:col,split:2.271,depth:.241,room:1.589}));
  downlight(x,-.172,t+.034,2.19,1.236);
}
// 196 Robert. Grey painted ground storey, timber portal and brick
// quoins, the paired small windows above the east corner and side canopy.
function rasa(F) {
  const {i,w,h}=F;
  if(i===5||i===4){
    const front=i===5;
    if(front){
      F.win(1.64,1.051,.77,2.607,brown);shopDoor(F,4.294,1.505,oak,2.659);
      F.win(7.946,2.966,.497,2.61,oak,{split:2.204,room:1.796});
      for(const x of [3.367,5.204])B(x-.119,-.216,.141,x+.122,.044,2.875,brown);
      B(3.227,-.223,2.687,5.351,.054,2.914,brown);
      B(5.581,-.122,2.106,6.141,.043,2.408,brown);
      sign('RASA',5.861,-.144,2.172,.47,.119,sand);
    } else {
      F.win(1.367,1.714,.612,2.613,oak,{count:2});
      for(const x of [3.762,6.562])F.win(x,2.197,.509,2.731,coal,{count:2});
      shopDoor(F,12.099,1.016,iron);F.win(15.197,2.136,.838,2.416,slate,{count:2});
      pipe(17.937,h);pipe(9.742,h);
      for(const x of [.34,4.216,8.299]){
        B(x-.064,-1.868,.123,x+.071,-1.724,2.968,iron);
        B(x-.083,-1.934,2.935,x+.074,.019,3.078,iron);
      }
      B(.187,-1.93,3.063,8.397,.016,3.162,coal);
    }
    const windows=front?[1.659,4.221,7.432,8.537]:[1.388,3.849,6.624,11.343,15.413,17.613];
    for(const x of windows){
      const pair=front&&x>6;
      F.win(x,pair?.849:1.017,pair?4.479:3.786,5.312,iron,{head:slate,split:4.766});
      F.win(x,pair?.851:.99,6.168,7.633,coal,{head:stone,split:7.059});
    }
    F.done=true;
    wall(0,w,-.058,3.279,slate,F.holes.filter(a=>a.low<3),196+i);
    wall(0,w,3.279,h,red,F.holes.filter(a=>a.low>3),198+i);
    B(0,-.121,2.972,w,.019,3.321,brown);
    for(let k=0;k<16;k++){
      const d=k%2?.691:.466;
      for(const x of [0,w-d])B(x,-.071,k*.497+.166,x+d,.016,k*.497+.571,k<6?slate:rose);
    }
    F.crown(iron,.288);
  }else if(i===0)tail(F,rose,[1.237,3.136,6.268,11.09],[3.197,9.683],5.834,-.548);
  else if(i===3)tail(F,brown,[1.558,4.725,7.671],[2.109,5.697],7.824,.191);
  else if(i===2)tail(F,red,[2.914],[],1.449);
  else tail(F,red);
}
function maven(F) {
  const {i,w,h}=F;
  if(i===20){
    // Northern addresses open to Robert, with the restaurant terrace
    // starting past the narrower return at 137.
    for(const [x,no] of [[1.494,141],[7.971,139],[15.351,137]])F.door(x,no,2,1.583,coal,white,false);
    for(const x of [4.589,10.68,17.709])F.win(x,2.147,.841,2.941,iron,{count:2});
    for(const x of [1.562,4.498,7.926,10.488,14.968,17.613])F.upper(x,1.17,iron,4.019,5.835);
    for(const x of [21.382,24.453,27.537,30.789,33.403]){
      F.win(x,1.961,.592,2.578,iron,{count:2});
      for(const s of [-1,1])B(x+s*1.071-.077,-.139,.541,x+s*1.071+.071,.022,2.708,iron);
    }
    for(const x of [21.493,24.697,28.137,32.973,35.847])F.win(x,1.114,4.086,5.744,iron);
    shopDoor(F,35.856,1.174,oak);
    for(const x of [21.151,24.519,27.793,31.047,33.17]){
      rod(p(x,0,3.739),p(x,-2.24,3.352),.067,iron,4);
      for(let k=0;k<7;k++){
        const d=.26+k*.312;
        pole(x,-d,3.532-d*.167,3.71-d*.167,.014,iron,5);
        pole(x,-d,3.45-d*.167,3.562-d*.167,.047,cream,6);
      }
    }
    B(21.041,-2.314,3.273,33.29,-2.196,3.422,iron);
    B(34.853,-.116,2.893,w,.013,3.261,cream);
    pipe(19.646,h);F.crown(iron);
  } else if(i===18){
    shopDoor(F,.816,1.118,oak);F.win(3.267,3.067,.661,2.86,blue,{split:2.247,count:2,room:1.826});
    for(const x of [.099,1.549,5.071])B(x-.103,-.093,.124,x+.102,.031,2.922,blue);
    B(1.693,-.064,.141,4.918,.025,.571,cream);
    lintel(0,w,2.91,'MAVEN',cream,blue);
    F.upper(1.158,1.108,iron,4.063,5.847);F.upper(3.655,1.709,iron,4.063,5.847);F.crown(iron);
  } else if(i===16) {
    F.m=yellow;shopDoor(F,.827,1.037,pine);shopDoor(F,4.865,1.066,pine);
    F.win(2.867,2.447,.459,2.84,pine,{count:2,split:2.282});
    lintel(.087,w-.075,2.912,'WRIGHT',pine,white);
    for(const x of [.892,2.823,4.894])F.upper(x,1.07,white,4.119,5.878);
    F.crown(cream);
  } else if(i===14) {
    F.m=rose;shopDoor(F,3.498);F.win(1.48,2.303,.781,2.846,oak,{split:2.296});
    lintel(.114,4.246,2.902,'SPENCE',coal,cream);
    F.win(2.169,2.951,4.009,5.893,cream,{count:3});F.crown(iron);
  } else if(i===12) {
    F.m=brown;shopDoor(F,1.036,1.241,blue);F.win(3.414,2.708,.516,2.784,blue,{count:3});
    lintel(.173,5.074,2.881,'BOARDROOM',blue,white);
    F.upper(1.212,1.34,blue,4.021,5.937);F.upper(3.931,1.34,blue,4.021,5.937);
    peak(2.607,5.239,6.516,1.516,6.385,cream,blue,slate,'vent');
  }else if(i===0)tail(F,coal,[1.177,3.516],[2.004],3.937);
  else if(i===1)tail(F,red,[1.311,5.588],[2.517],5.263,.434);
  else if(i===7||i===8)tail(F,brown,[1.349],[],2.687,.203);
  else if(i===11)tail(F,rose,[2.347,5.132],[2.45],6.364,-.22);
  else if(i===9)tail(F,brown,[1.526,3.924,6.607],[2.138,5.623]);
  else if(i===6)tail(F,red,[2.028,4.591],[],2.44,-.46);
  else tail(F,red);
}
function mavenAnnex(F){
  if(F.i===1)tail(F,coal,[1.436,4.672],[1.278,4.693],3.108);
  else if(F.i===0)tail(F,coal,[1.263,3.167],[2.667],.971);
  else if(F.i===3)tail(F,coal,[1.138,3.659,5.798],[2.099],5.256,.171);
  else tail(F,coal);
}
function parquet(F){
  if(F.i===0){
    F.m=plaster;F.win(2.251,1.884,.589,2.77,iron,{count:2});shopDoor(F,.698,.946,iron,2.75);
    lintel(.023,3.547,2.851,'PARQUET',cream,iron);
    for(const x of [.921,2.638])F.win(x,1.135,4.261,6.736,coal,{split:5.564,head:stone});
    band(.021,3.537,7.718,.238,cream);F.crown(slate);
  }else if(F.i===3){F.m=red;F.win(1.798,1.628,6.101,7.759,cream,{count:2});F.crown(iron)}
  else tail(F,brown);
}

// The 5 m by 5 m polygon is a louvred penthouse, not a 19.6 m tower.
// Give it the north wing below it. OSM 985680426, 2025 municipal ortho.
import { oxford34 } from '../../../../simulation/campus/robert-village.js';
import { cityscapeRoof } from '../context.js';
const OxfordEave=15.72;
function oxfordPlant(F){
  F.z=OxfordEave;F.m=stone;
  if(F.i===1)intake(1.972,-.042,17.02,2.497,1.638,slate);
  if(F.i===3)F.holes.push(entry(2.929,1.153,OxfordEave+.093,18.177,{trim:zinc,wood:true}));
  if(F.i===4||F.i===5)for(const x of [1.206,3.717])intake(x,-.032,16.576,1.776,1.783,slate);
  F.crown(zinc,.117);
}
function oxfordNorth(){
  const z=OxfordEave,ring=oxford34.map(q=>p(...q));
  for(const [i,b] of ring.entries()){
    const a=ring[(i+1)%ring.length],d=b.sub(a),w=d.len();
    place(a,d.unit(),()=>{
      const holes=[];
      // The south wing shares only 12.604 m of the 15 m east wall.
      // Beyond its north corner the last stack still faces the street.
      const ridge=10.736,stop=12.605,party=i>=1&&i<=3;
      const stack=(x,span,lower=true,trim=coal)=>{
        for(const level of [.02,3.19,6.223,9.253,12.281]){
          if(!lower&&level<1)continue;
          const head=level+2.568;
          let sill=level+.941,centre=x,width=span;
          if(party && sill<ridge){
            if(i===1 && x+span*.5>stop){
              const left=Math.max(x-span*.5,stop+.186);
              width=x+span*.5-left;
              centre=left+width*.5;
            }else{
              if(head<ridge+.281)continue;
              sill=ridge+.172;
            }
          }
          holes.push(v(centre,width,sill,head,trim,{count:width>1.36?2:1,
            split:Math.max(sill+.426,level+2.082),room:1.247,fine:level<4}));
        }
      };
      switch(i){
        case 1:for(const x of [1.825,4.839,7.531,10.258,13.371])stack(x,1.791);break;
        case 3:stack(3.431,1.181,false);break;
        case 5:stack(2.034,1.063);stack(5.561,1.063);break;
        case 10:stack(1.439,1.836);stack(3.982,1.836);break;
        case 12:stack(1.259,.921);break;
        case 16:stack(1.344,1.76);stack(3.987,1.76);stack(6.693,1.76);break;
        case 18:stack(1.346,1.861);stack(3.842,1.861);break;
        case 19:stack(1.756,1.411);stack(4.097,1.097);stack(6.593,1.711);break;
        case 21:
          for(const x of [2.059,4.896,7.677,12.956,15.437,17.692])stack(x,1.593);
          for(const x of [9.62,10.779])stack(x,.831,false,white);
          holes.push(entry(10.18,1.668,.11,2.672,{count:2,trim:slate}));break;
        case 22:
          stack(1.614,1.892);stack(4.871,2.244,false);stack(8.368,1.892);
          holes.push(entry(4.866,1.937,.121,2.674,{count:2,trim:iron,split:2.199}));
          B(3.378,-1.057,2.77,6.326,.086,2.986,zinc);
          downlight(4.846,-.747,2.77);break;
        case 23:stack(1.526,1.097);break;
        case 24:stack(1.866,1.753);stack(4.981,1.753);break;
        case 25:
          stack(1.599,2.157);stack(4.908,2.157);stack(8.429,2.157);
          for(const x of [3.239,6.541])B(x-.097,-.116,.143,x+.092,.046,z-.217,plaster);break;
        case 27:stack(1.801,1.646);stack(4.658,1.646);stack(7.316,1.003);stack(8.928,1.003);break;
        case 28:stack(2.561,2.117);stack(5.764,2.117);break;
      }
      wall(0,w,-.118,z,i===21||i===12?stone:yellow,holes,3447+i);
      if(!party||i===1){
        const start=party?stop:0;
        B(start,-.061,.023,w,.077,.11,stone);
        B(start,-.082,3.016,w,.031,3.219,plaster);
      }
      if(party)B(0,-.083,ridge-.027,i===1?stop:w,.016,ridge+.068,zinc);
      B(0,-.112,z-.219,w,.061,z+.187,stone);
      B(-.026,-.153,z+.177,w+.027,.117,z+.251,zinc);
    });
  }
  cityscapeRoof(ring,z,stone);
  solar(-21.167,-469.506,z,14,1.077);
  solar(-21.156,-472.021,z,14,1.077);
  solar(-21.144,-474.567,z,11,1.077);
  solar(-28.934,-474.573,z,3,1.077);
  solar(-28.928,-477.191,z,19,1.077);
  solar(-24.229,-479.771,z,15,1.077);
  B(-26.355,-469.911,z,-22.888,-469.202,z+.698,zinc);
  B(-23.517,-472.853,z,-22.776,-469.802,z+.703,zinc);
  boxVent(-28.71,-470.17,z,.583);
}
export const shopWalls=new Map([[139101,maven],[139100,mavenAnnex],[137978,rasa],[138952,parquet],[140447,oxfordPlant]]);
export function shopRoofs(P){
  const z=P.height;
  switch(P.id){
    case 140447:oxfordNorth();boxVent(-29.706,-463.956,z,.561);break;
    case 138952:skylight(15.374,189.656,z,.94,1.678);boxVent(15.728,183.404,z,.53);break;
    case 139101:
      skylight(11.471,238.622,z,1.358,1.916);
      boxVent(12.998,224.087,z,.542);boxVent(17.926,221.283,z,.493);
      B(12.863,218.547,z,13.151,223.594,z+.428,zinc);
      skylight(23.003,221.819,z,1.589,1.297);skylight(26.532,228.443,z);
      for(const x of [15.104,20.841,25.166])B(x-.101,215.383,z,x+.098,226.719,z+.22,stone);
      break;
    case 139100:
      skylight(16.842,241.494,z,1.899,1.538);boxVent(18.324,234.38,z);
      break;
    case 137978:
      skylight(-14.733,222.932,z);skylight(-16.846,230.785,z);
      B(-19.849,218.814,z,-16.093,219.416,z+.796,zinc);
      B(-19.849,219.415,z,-19.246,223.607,z+.796,zinc);
      boxVent(-19.555,224.039,z,.639);boxVent(-15.588,219.148,z);break;
  }
}
