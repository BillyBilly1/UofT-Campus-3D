// One lobby across the eleven curved lights of 736. The west lift
// screen, millwork and treatment curtains are inferred within the
// measured footprint. No new entrance or tenant is implied.
import {B,v,emitter,panel,zinc,glow,oak,brass,ink,iron,cream,stone,paint,lead} from '../spadina-link/detail.js';
export function mosaicReception(){
  // One shielded linear fixture over the desk, one over the lift call.
  emitter(v(123.37,533.097,2.719),4.11,23,0xffe6c7,2);
  emitter(v(121.82,529.341,2.632),3.09,15,0xffdbb7,2);
  for (const y of [528.038,530.642])B(121.225,y,.143,121.668,y+.096,2.932,stone);
  for(const y of [528.116,529.369]){
    B(121.254,y,.143,121.295,y+1.24,2.704,iron);
    B(121.292,y+.043,.188,121.304,y+1.204,2.582,zinc);
  }
  B(121.238,528.052,2.619,121.717,530.687,2.962,lead);
  B(121.687,528.208,2.676,121.74,530.559,2.801,glow);
  B(121.266,530.792,.153,122.116,531.048,3.247,oak);
  B(122.106,530.832,1.151,122.156,531.007,1.729,iron);
  B(122.15,530.868,1.255,122.173,530.971,1.352,brass);
  B(122.368,531.121,.146,122.592,531.264,3.531,cream);
  B(122.721,534.444,.147,124.524,534.563,1.213,oak);
  B(122.749,534.369,1.196,124.555,534.611,1.337,stone);
  B(123.183,533.652,1.325,123.511,534.078,1.406,iron);
  B(123.294,533.711,1.394,123.317,533.984,1.719,brass);
  B(123.286,531.537,2.814,123.456,534.567,2.909,glow);
  for(const y of [531.618,534.429])B(123.345,y,2.889,123.379,y+.036,4.332,iron);
}

export function mosaicShops(w,role){
  const u=role==='salon'?w-1.357:role==='copy'?1.308:2.748;
  for(const a of [u-.431,u+.431])B(a-.014,1.491,2.828,a+.014,1.519,3.628,iron);
  B(u-.539,1.416,2.734,u+.539,1.601,2.843,lead);
  B(u-.47,1.427,2.704,u+.47,1.594,2.74,glow);
  emitter(v(u,1.509,2.631),3.751,18,role==='copy'?0xffeddc:0xffdaba,2);
  if(role==='copy'){
    B(2.636,1.943,.143,2.719,3.123,2.979,cream);
    B(2.672,2.854,.153,w-.144,3.041,1.139,lead);
    B(2.628,2.769,1.132,w-.091,3.084,1.182,stone);
    B(.294,2.743,2.545,2.629,3.121,2.621,glow);
  }else if(role==='salon'){
    for(const x of [w-2.107,w-.895]){
      B(x-.267,2.014,.144,x+.264,2.478,.207,zinc);
      B(x-.064,2.179,.184,x+.065,2.352,.616,iron);
      B(x-.311,1.957,.567,x+.318,2.521,.724,paint.maroon);
      B(x-.317,1.932,.692,x+.321,2.024,1.259,paint.maroon);
      B(x-.459,2.708,.145,x+.452,3.076,1.203,oak);
      B(x-.481,2.649,1.189,x+.483,3.089,1.255,stone);
    }
  }else{
    // 740, waiting area at the left-hand end of the desk.
    B(2.332,.651,.144,3.318,1.048,.523,oak);
    B(2.31,.481,.507,3.352,1.117,.684,paint.indigo);
    B(2.327,1.041,.659,3.327,1.166,1.317,paint.indigo);
    B(3.221,2.395,.149,3.344,3.143,3.247,lead);
    B(1.343,2.809,.149,2.748,3.128,2.688,oak);
    panel(1.424,2.674,2.797,.263,2.615,paint.gray);
    B(2.465,2.753,1.267,2.52,2.819,1.576,brass);
    B(3.457,1.529,2.668,w-.532,1.665,2.757,glow);
    for(const x of [3.741,w-.724])B(x,1.551,2.751,x+.035,1.598,3.262,zinc);
    B(4.993,2.627,2.798,w-.197,2.711,3.264,iron);
    for(const [x,u,m] of [[5.061,.682,cream],[5.751,.226,stone],[6.945,.513,stone],[7.468,.484,cream]]){
      B(x,2.693,.261,x+u,2.735,2.833,m);
      panel(x+.052,x+.082,2.689,.28,2.81,paint.gray);
    }
    // Low end of the counter, check-in shelf and wall return are
    // behind the existing glazing. The equipment positions are inferred.
    B(3.61,1.371,.201,4.049,1.505,1.17,lead);
    B(3.584,1.269,.769,4.163,1.506,.833,stone);
    for(const [x,m,h] of [[3.632,cream,.224],[3.767,paint.indigo,.152],[3.927,stone,.193]]){
      B(x,1.343,.832,x+.084,1.415,.832+h,m);
      B(x-.016,1.302,.834,x+.097,1.339,.894,brass);
    }
    for(const [x,l,h]of[[4.102,.477,.148],[4.616,1.109,.254],[6.396,.645,.097]]){
      B(x,1.401,.254,x+l,1.511,1.106,lead);
      for(let k=0;k<4;k++){
        const z=.289+k*.194;
        B(x+.027,1.386,z,x+l-.026,1.417,z+.162,k<2?oak:cream);
        B(x+.133,1.361,z+.067,x+.133+h,1.392,z+.091,brass);
      }
    }
    B(5.037,1.652,1.267,5.616,1.987,1.31,iron);
    B(5.085,1.698,1.306,5.513,1.865,1.561,cream);
    panel(5.122,5.478,1.691,1.429,1.494,lead);
    B(5.193,1.57,1.362,5.416,1.742,1.377,stone);
    B(6.896,1.632,1.265,7.359,1.926,1.337,lead);
    B(7.193,1.674,1.327,7.348,1.906,1.641,paint.blue);
  }
}
