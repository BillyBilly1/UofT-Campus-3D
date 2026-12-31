// Robert west, Oxford to Russell. 52 Robert's unrestored neighbours have
// different bargeboards from the blue porch. The Clements row rebuilt after
// the fire retains its masonry fronts, with decks on previously pitched backs.
import { B,rod,pole,p,tail,band,red,rose,clay,umber,slate,coal,cedar,pine,sage,blue,ox,cream,white,oak,iron,stone,concrete,sand,plaster,brass,
  roofRun,roofCross,peak,corbel,pipe,skylight,chimney,deck,guard,stroke,brown,yellow,tar } from './joinery.js';
function attic(F,x,w,m,s,rise=2.127){
  const z=F.h;
  F.upper(x,.857,m,z-2.029,z-.236);
  peak(x,w,z,rise,5.274,m,s,coal,'drop');
  for(const a of [-1,1]) {
    const u=x+a*w*.243;
    B(u-.064,-.222,z-.534,u+.071,-.098,z-.018,m);
    stroke(u,-.291,z-.501,x+a*w*.392,z-.095,.078,m,.123);
    for(let j=0;j<4;j++)B(u+.083*j*a-.021,-.236,z-.368+.072*j,u+.083*j*a+.021,-.131,z-.109,m);
  }
}
function turn(x,w,z,m) {
  for(const s of [-1,1]) {
    const u=x+s*(w*.5-.124);
    B(u-.129,-.197,z,u+.122,.029,z+2.203,m);
    B(u-.16,-.243,z+.091,u+.163,.042,z+.244,sand);
    B(u-.163,-.222,z+1.946,u+.153,.052,z+2.128,m);
  }
}
function thirty(F){
  const {w,h,i}=F;
  if(i===1){
    F.door(w*.5,30,3,1.097,ox,white,false,.517);
    F.upper(w*.5,.732,white);
  }else if(i===0||i===13||i===14){
    F.fan(w*.5,w-.361,cream,.917,3.082,.166);
    F.upper(w*.5,w-.449,white);
    if(i===14)peak(1.08,3.617,h,1.975,4.024,cream,rose,slate,'vent');
    band(0,w,3.67,.138,cream);
  }else if(i===7)tail(F,brown,[.897,2.651],[],1.121,3.395);
  else if(i===2)tail(F,rose,[3.934,7.471],[5.152],undefined,.289);
  else tail(F,rose);
}
function shaw(F){
  const {i,w,h}=F;
  switch(i){
    case 13:
      F.m=yellow;
      F.door(1.032,42,3,1.512,pine,cream,'lattice');
      F.bow(3.359,2.124,.937,3.473,cream,stone);
      F.upper(1.026,.879,cream);F.upper(3.309,1.264,cream);
      peak(3.286,3.489,h,1.698,4.438,pine,cream,slate,'vent');
      break;
    case 15:
      F.m=rose;
      F.fan(1.654,1.944,cream);
      F.upper(1.693,1.016,cream);
      F.door(4.063,38,4,1.697,oak,pine,true,.923);
      F.upper(4.088,.871,cream);
      F.door(6.717,40,4,1.691,pine,cream,'lattice',1.156);
      F.upper(6.748,.932,white);
      F.bow(9.401,2.231,1.168,3.563,white,cream);
      F.upper(9.376,1.072,white);
      peak(1.639,3.37,h,2.303,4.602,cream,clay,slate,'drop');
      peak(9.416,3.474,h,2.357,4.583,white,rose,slate,'drop');
      pipe(5.444,h,pine);
      break;
    case 16:
      F.m=clay;
      F.door(.743,34,3,1.287,blue,cream,false);
      F.fan(2.781,1.74,white);
      F.fan(5.337,1.798,pine);
      F.door(7.312,36,3,1.286,oak,white,true,.689);
      for(const x of [.791,2.817,5.363,7.384])F.upper(x,.749,cream);
      peak(2.736,2.897,h,1.881,4.183,white,plaster,slate,'plain');
      peak(5.641,2.894,h,1.932,4.176,pine,clay,slate,'drop');
      break;
    case 4:tail(F,brown,[1.419,2.912],[1.137],3.04,.186);return;
    case 29:tail(F,red,[1.819],[],2.494,.183);return;
    case 36:tail(F,clay,[.979,2.662],[2.783],.954);return;
    case 37:tail(F,brown,[1.246]);return;
    case 20:tail(F,brown,[4.188],[4.571]);return;
    default:tail(F,i>18?red:brown);return;
  }
  F.crown(cream);
}
function clementsSouth(F) {
  const {i,w,h}=F;
  F.m=clay;
  if(i===12){
    F.door(1.16,48,4,1.531,ox,cream,'lattice',.974);
    F.upper(1.112,.847,white);
  }else if(i===14){
    F.fan(1.369,1.836,pine);
    F.upper(1.361,.974,pine,4.007,5.995);
    attic(F,1.369,3.027,pine,clay);
  }else if(i===16){
    F.fan(1.607,1.846,white,1.028,3.081,.294);
    F.upper(1.622,.977,cream,4.062,5.957);
    attic(F,1.632,3.41,white,red);
    F.door(3.998,44,4,1.791,pine,cream,'lattice',1.111);
    F.upper(4.071,.895,cream);
    F.door(5.976,46,3,1.614,ox,white,true,1.227);
    F.upper(6.09,.908,white);
    F.fan(8.291,1.914,cream,1.006,3.087,.251);
    F.upper(8.244,.938,white,4.086,5.992);
    attic(F,8.244,3.362,cream,clay,2.24);
    pipe(4.962,h);
  }else if(i===5||i===24)tail(F,red,[1.036,2.694],[1.066],2.932,.162);
  else if(i===27)tail(F,brown,[1.091],[],1.061);
  else tail(F,i===13||i===15?clay:rose);
}
function fifty(F){
  const {i,w,h}=F;
  F.m=clay;
  if(i===6||i===16){
    F.door(w*.51,i===6?54:50,4,1.416,i===6?blue:oak,cream,true,.852);
    F.upper(w*.51,.934,white,4.454,6.667);
  }else if(i===9||i===13){
    const x=w*.5,m=i===9?white:pine;
    F.fan(x,1.857,m,1.116,3.328,.262);
    F.bow(x,1.712,4.172,6.437,m,m,.414);
    attic(F,x,3.549,m,clay,i===9?2.034:2.321);
    turn(x,2.533,4.242,m);
  }else if(i===11){
    F.fan(1.631,1.989,blue,1.144,3.393,.267);
    F.door(3.821,52,4,1.857,oak,blue,true,1.341);
    F.upper(1.621,1.182,blue,4.47,6.635);
    F.upper(3.796,.931,blue,4.394,6.547);
    attic(F,1.669,3.416,blue,clay,2.097);
    B(.082,-1.521,3.589,4.913,.106,3.841,blue);
    for(const x of [.197,2.619,4.713]){
      B(x-.117,-1.517,.134,x+.124,-1.282,1.42,red);
      pole(x,-1.369,1.392,3.619,.103,blue,9);
    }
    guard(.115,4.884,-1.461,3.848,.914,blue);
    pipe(5.018,h,blue);
  }else if(i===23)tail(F,clay,[1.053,3.628],[2.669],.821,.168);
  else if(i===27||i===28)tail(F,rose,[1.073,2.692],[1.137],2.899,w-.182);
  else tail(F,i<19?clay:rose);
}
function afterFire(F) {
  const {i,w}=F;
  F.m=red;
  if(i===12||i===17){
    if(i===12){
      F.door(.904,60,5,1.47,pine,cream,'lattice',.821);
      F.upper(.92,.956,white);
    }else{
      F.door(.792,56,4,1.331,ox,pine,'lattice',.928);
      F.door(2.518,58,4,1.341,blue,white,'lattice',.936);
      F.upper(.798,.846,cream);F.upper(2.491,.811,white);
      pipe(1.622,8.921,pine);
    }
  }else if([9,10,14,15,19,20].includes(i)){
    const x=w*.496,m=i<=10?cream:i<19?white:pine;
    F.fan(x,w-.43,m,1.138,3.255,.245);
    F.upper(x,.796,m,4.165,6.237);
    if(i===10||i===15||i===20)attic(F,w-.456,3.347,m,clay,2.16);
    if(i===9||i===14||i===19) {
      F.upper(.471,.623,m,7.227,8.927);
      band(0,w,6.654,.132,m);
    }
  }else if([31,33,40].includes(i))tail(F,brown,[1.063,2.618],[1.147],2.823,.158);
  else tail(F,i<22?red:brown);
}
function sixtyTwo(F){
  const {i,w,h}=F;
  F.m=rose;
  if(i===9){
    F.fan(1.768,2.11,pine,1.237,3.308,.251);
    F.upper(1.762,1.212,pine,4.119,6.232);
    attic(F,1.811,3.457,pine,rose);
  }else if(i===10){
    F.door(1.136,66,4,1.536,ox,pine,'lattice',.79);
    F.upper(1.109,.87,pine);
  }else if(i===12){
    F.fan(1.299,1.842,white);F.fan(7.401,1.839,cream);
    F.door(3.31,62,5,1.497,pine,white,'lattice',1.002);
    F.door(5.363,64,5,1.507,ox,cream,true,1.003);
    for(const x of [1.317,3.296,5.372,7.454])F.upper(x,.856,white,4.239,6.238);
    attic(F,1.354,3.079,white,rose);
    attic(F,7.464,3.127,cream,clay);
    pipe(4.266,h,blue);
  }else if(i===0)tail(F,red,[1.435,3.889],[3.536],1.188);
  else if(i===4)tail(F,clay,[1.113,2.853],[1.127],2.697);
  else if(i===20)tail(F,brown,[.834],[],1.132);
  else if(i===8)tail(F,rose,[3.116,8.127],[6.278],undefined,.229);
  else tail(F,i===11?rose:brown);
}
function phillips(F){
  const {i,w,h}=F;F.m=red;
  if(F.plan.id===138009){
    if(i===5){
      F.door(1.187,70,3,1.537,pine,white,true,.84);
      F.upper(1.238,1.04,white);F.upper(2.583,.781,white);
    }else if(i===7){
      for(const x of [1.462,4.412]){
        F.fan(x,1.731,cream);
        F.upper(x,1.121,cream);
      }
      peak(1.442,3.065,h,2.107,4.426,white,red,slate,'drop');
      peak(4.518,3.013,h,2.078,4.412,sage,red,slate,'plain');
    }else if(i===9){
      F.door(w*.5,68,3,1.294,ox,sage,false);
      F.upper(w*.5,.827,white);
    }else if(i===14||i===16)tail(F,brown,[1.116,2.679],[1.174],2.785);
    else tail(F,rose);
  }else if(F.plan.id===138200){
    if(i===1){
      F.door(2.614,72,3,1.493,oak,cream,'lattice',.853);
      F.upper(2.481,.992,cream);F.upper(.856,.766,cream);
    }else if(i===13){
      F.fan(1.243,1.761,cream);F.upper(1.226,1.037,cream);
      peak(1.143,2.822,h,2.039,4.346,sage,clay,slate,'vent');
    }else if(i===6)tail(F,rose,[1.111,3.051],[1.067],3.067);
    else tail(F,brown);
  }else if(i===6){
    F.m=yellow;
    F.bow(1.791,2.23,1.098,3.397,pine,cream);
    F.door(4.126,74,3,1.361,blue,cream,'lattice',1.221);
    F.upper(1.823,1.148,white,4.108,6.162);F.upper(4.017,.976,white,4.109,6.145);
    peak(1.839,3.646,h,2.183,4.127,pine,plaster,coal,'vent');
    pipe(.152,h,pine);
  }else if(i===11)tail(F,brown,[1.028,3.674],[3.677],1.145,.176);
  else if(i===9)tail(F,rose,[4.621,10.244],[6.342,10.023]);
  else tail(F,yellow);
}
export const clementsWalls=new Map([[138278,thirty],[137840,shaw],[139000,clementsSouth],[138993,fifty],[138997,afterFire],
  [137928,sixtyTwo],[138009,phillips],[138200,phillips],[138208,phillips]]);
export function clementsRoof(p){
  const z=p.height;
  switch(p.id){
    case 138278:
      roofRun(-11.946,-16.374,-21.215,-277.589,-271.784,z,1.861,cedar);
      skylight(-24.207,-275.019,z);chimney(-18.151,-276.983,z,z+1.958);
      break;
    case 137840:
      roofRun(-10.782,-16.134,-20.701,-264.111,-245.002,z,1.863,slate);
      roofRun(-12.496,-16.749,-20.674,-245.073,-240.037,z,1.577,coal);
      chimney(-17.731,-255.684,z,z+2.421);chimney(-17.608,-245.733,z,z+2.498);
      skylight(-23.791,-247.662,z,1.754,1.072);deck(-29.538,-244.089,3.174,3.257,z);
      break;
    case 139000:
      roofRun(-11.299,-16.117,-21.183,-238.836,-224.996,z,1.978,coal);
      chimney(-15.941,-233.256,z,z+2.728);skylight(-24.971,-226.704,z);
      break;
    case 138993:
      roofRun(-10.829,-16.143,-21.081,-221.842,-209.981,z,2.123,slate);
      deck(-28.684,-223.471,4.121,3.629,z);skylight(-23.139,-215.363,z);
      chimney(-18.265,-212.708,z,z+2.631);
      break;
    case 138997:
      roofRun(-12.911,-17.749,-22.204,-206.481,-191.853,z,2.158,coal);
      for(const y of [-204.536,-199.296,-194.089])deck(-30.411,y-1.511,4.257,3.087,z,cedar);
      chimney(-18.313,-201.448,z,z+2.709);
      break;
    case 137928:
      roofRun(-12.071,-16.612,-22.164,-190.221,-176.641,z,2.121,slate);
      deck(-29.163,-189.947,4.343,2.975,z);deck(-29.212,-184.819,5.347,3.346,z);
      skylight(-18.326,-178.421,z+1.721);chimney(-17.264,-183.935,z,z+2.758);
      break;
    case 138009:
      roofRun(-12.529,-16.855,-21.862,-174.014,-165.197,z,1.924,slate);
      roofCross(-173.829,-170.821,-169.113,-31.426,-20.789,z,1.271,cedar);
      skylight(-26.913,-166.979,z);
      break;
    case 138200:
      roofRun(-14.98,-17.933,-21.842,-162.516,-156.27,z,1.779,slate);
      chimney(-20.736,-157.189,z,z+1.973);
      break;
    case 138208:
      roofRun(-11.288,-15.971,-21.484,-153.872,-148.768,z,2.013,coal);
      chimney(-17.929,-149.413,z,z+2.087,yellow);
      break;
  }
}
