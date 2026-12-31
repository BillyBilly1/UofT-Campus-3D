// The street edge belongs to one long irregular 2025 footprint. Distinguish
// the taller west end from the lower patio wall and the red next building.
// All bay heights, patio furniture, wall paint and openings are inferred.
import {v,B,M,tri,quad,paint,wall,stone,panel,iron,side,under,arc,casing,
  lights,shade,zinc,lead,slate,cream,glass,rod,oak,pipe,ring,shadow,brass,
  limestone,glow,line,concrete} from './detail.js';
const render=new M(0xaebac3,.0215),boards=new M(0x84684e,.0218);
const strokes=[
  [[.02,.32],[.2,.48],[.26,.83],[.37,.28],[.64,.56],[.8,.24],[.96,.41]],
  [[.11,.19],[.18,.67],[.37,.89],[.62,.81],[.72,.51],[.53,.33],[.31,.46],[.48,.55],[.74,.23],[.97,.31]],
  [[.02,.09],[.21,.27],[.29,.79],[.33,.33],[.58,.67],[.69,.65],[.64,.21],[.91,.87]],
  [[.12,.23],[.25,.65],[.67,.9],[.92,.68],[.59,.65],[.44,.45],[.92,.26],[.36,.17],[.05,.34]],
  [[.09,.36],[.11,.84],[.69,.62],[.77,.49],[.22,.39],[.47,.28],[.89,.27]],
  [[.03,.46],[.23,.83],[.48,.81],[.22,.38],[.18,.04],[.46,.09],[.54,.61],[.89,.79],[.97,.37],[.79,.23],[.71,.59]],
  [[.06,.42],[.38,.33],[.22,.82],[.62,.71],[.75,.37],[.61,.21],[.34,.15],[.93,.13]],
  [[.06,.07],[.07,.94],[.27,.59],[.35,.12],[.53,.48],[.77,.29],[.94,.73]]
];
function marking(x,z,w,h,m,n,style=n){
  // Abstract painted strokes. Keep the darker surround offset from the fill.
  const path=strokes[style];
  for(let k=1;k<path.length;k++){
    const [u,t]=path[k-1],[s,e]=path[k];
    const a=x+w*u,b=x+w*s,c=z+h*t,d=z+h*e;
    for(const [y,r,col]of [[-.047-n*.008,.079,paint.black],[-.05-n*.008,.047,m]]){
      const len=Math.hypot(b-a,d-c),dx=(c-d)*r/len,dz=(b-a)*r/len;
      quad(v(a-dx,y,c-dz),v(b-dx,y,d-dz),v(b+dx,y,d+dz),v(a+dx,y,c+dz),col);
    }
  }
}
function door(a,b,light){
  const x=(a+b)/2,t=light?2.653:2.526;
  for(const u of [a,b])side(u,0,.377,.15,t,wall.grey,u===b);
  under(a,b,0,.386,t,lead,true);
  under(a,b,-.092,.394,.166,stone);
  const m=light?paint.white:paint.black;
  B(a,.306,.164,b,.376,t,m);
  casing(a,b,.074,.162,t,m,.071);
  B(a-.071,-.032,t-.034,b+.071,.323,t+.098,m);
  if(light){
    for(const l of [a+.139,x+.044])for(const [z,h] of [[.321,.623],[1.066,1.412]]){
      B(l,.245,z,l+.366,.306,z+h,cream);
      B(l+.024,.216,z+.029,l+.338,.248,z+h-.037,paint.ivory);
    }
    shade(a-.238,b+.238,-.025,3.061,.76,.316,paint.ink,iron,.228);
    ring(x,-.791,2.636,.086,.087,cream,.014,12);
    line('2',b+.228,-.013,2.306,.182,.217,iron);
    B(b+.141,-.129,1.06,b+.332,.019,1.267,iron);
    for(const x of [a-.153,b+.082])B(x,-.16,2.837,x+.068,-.035,2.888,glow);
  }else{
    panel(a+.116,b-.113,.292,.489,2.32,shadow);
    for(let j=1;j<9;j++)B(a+(b-a)*j/9-.012,.122,.288,a+(b-a)*j/9+.012,.166,2.467,iron);
    for(const h of [.354,.875,1.122,1.988,2.369])B(a,.106,h,b,.143,h+.042,lead);
  }
  pipe(b-.167,.139,1.122,1.371,.025,brass,6);
  for(const h of [1.144,1.339])rod(v(b-.167,.139,h),v(b-.167,.323,h),.019,brass,6);
}
function west(h){
  panel(0,.626,0,.023,h,render);panel(.626,1.728,0,2.653,h,render);
  panel(1.728,2.615,0,.023,h,render);panel(2.615,3.729,0,.023,1.29,render);
  panel(2.615,3.729,0,2.359,h,render);panel(3.729,5.146,0,.023,h,render);
  door(.626,1.728,true);
  lights(2.615,3.729,1.29,2.359,1,cream,.073,1.494);
  casing(2.615,3.729,-.036,1.29,2.359,paint.white,.082);
  B(2.556,-.121,1.219,3.796,.18,1.291,cream);
  B(2.614,-.084,1.877,3.736,.169,1.923,paint.white);
  for(let k=0;k<9;k++)B(2.698+k*.109,.322,1.462,2.788+k*.109,.351,2.35,paint.cream);
  for(const x of [2.029,4.353]){
    B(x,-.052,1.743,x+.346,-.001,2.186,paint.white);
    panel(x+.028,x+.318,-.055,2.032,2.146,paint.red);
    for(let k=0;k<4;k++)panel(x+.038,x+.299,-.055,1.825+.046*k,1.847+.046*k,iron);
  }
  marking(1.974,.417,2.31,.623,paint.blue,0,7);
  const x=2.551,z=h+.94;
  tri(v(0,0,h),v(5.146,0,h),v(x,0,h+2.422),render);
  tri(v(5.146,5.368,h),v(0,5.368,h),v(x,5.368,h+2.422),render);
  for(const [l,r,s,t] of [[-.146,x,h-.154,h+2.422],[x,5.292,h+2.422,h-.154]]){
    quad(v(l,-.241,s),v(r,-.241,t),v(r,5.556,t),v(l,5.556,s),slate);
    rod(v(l,-.242,s),v(r,-.242,t),.092,lead,6);
    rod(v(l,-.218,s-.134),v(r,-.218,t-.134),.055,cream,6);
    for(let k=1;k<13;k++){
      const u=l+(r-l)*k/13,f=s+(t-s)*k/13;
      rod(v(u,-.189,f+.015),v(u,5.53,f+.015),.017,lead,4);
    }
  }
  const l=x-.474,r=x+.474;
  B(l,-.131,h-.441,r,-.006,z,shadow);
  for(let j=0;j<14;j++){
    const p=k=>v(x+.474*Math.cos(k*Math.PI/14),-.059,z+.356*Math.sin(k*Math.PI/14));
    tri(v(x,-.06,z),p(j),p(j+1),shadow);
  }
  arc(x,-.153,z,.479,.362,.054,cream);
  for(const u of [l,x,r])B(u-.035,-.176,h-.389,u+.038,-.111,z,paint.white);
  for(const f of [h-.414,h+.129,z-.068])B(l,-.18,f,r,-.143,f+.056,cream);
  B(x+.037,-.363,h-.377,x+.423,-.127,h+.125,wall.grey);
  for(let j=0;j<7;j++)panel(x+.078,x+.392,-.368,h-.313+j*.053,h-.287+j*.053,iron);
  B(l-.103,-.24,h-.522,r+.089,-.028,h-.433,cream);
  pipe(5.033,-.109,.153,h,.054,lead);
}
function deck(w,h){
  for(const x of [5.266,7.992,10.725,13.633,w-.177])
    B(x-.067,.121,h-.024,x+.067,.26,h+1.418,boards);
  for(let k=0;k<10;k++){
    const z=h+.073+.132*k;
    B(5.211,.061,z,w-.079,.124,z+.11,[boards,oak,wall.brown][k%3]);
  }
  for(const x of [7.972,12.894])for(const y of [1.191,5.817])pipe(x,y,h,h+2.247,.041,zinc);
  for(const [a,b,z,t] of [[7.764,10.436,h+2.218,h+2.977],[10.436,13.083,h+2.977,h+2.218]]){
    quad(v(a,1.003,z),v(b,1.003,t),v(b,6.012,t),v(a,6.012,z),paint.white);
    rod(v(a,1.001,z),v(b,1.001,t),.054,cream,6);
  }
  tri(v(7.764,1.003,h+2.218),v(13.083,1.003,h+2.218),v(10.436,1.003,h+2.977),paint.cream);
  B(7.761,.977,h+1.902,13.087,1.036,h+2.242,cream);
  for(const x of [8.882,11.588]){
    pipe(x,2.631,h,h+.812,.059,iron);
    pipe(x,2.631,h+.789,h+.851,.55,boards,10);
  }
}
export function nassauTwo(w,h){
  west(h);
  for(const [a,b,z]of [[5.146,7.069,.026],[7.069,8.161,2.526],[8.161,11.408,.026],
    [11.408,12.488,2.239],[12.488,13.558,.026],[13.558,14.614,2.526],[14.614,w,.026]])
    panel(a,b,0,z,h,concrete);
  panel(11.408,12.488,0,.016,1.401,concrete);
  lights(11.408,12.488,1.401,2.239,2,iron,.083,1.372);
  casing(11.408,12.488,-.019,1.401,2.239,iron,.081);
  for(const x of [11.624,11.839,12.054,12.269])pipe(x,-.046,1.416,2.222,.021,iron,5);
  door(7.069,8.161,false);door(13.558,14.614,false);
  for(const x of [5.188,6.921,8.286,9.919,11.243,12.701,13.437,w-.056])
    B(x-.028,-.042,.166,x+.029,.013,h,lead);
  for(const z of [.266,2.751,3.894,h-.132])B(5.143,-.04,z,w,.011,z+.028,lead);
  for(const [k,[x,z,u,t,m]]of [[5.339,.47,1.383,1.87,paint.sky],[8.366,.378,2.559,1.694,stone],
    [9.127,1.575,1.969,1.023,paint.red],[11.37,.391,1.962,.902,paint.blue],[12.728,1.671,.639,.741,paint.red],
    [5.614,2.911,4.237,1.453,wall.grey],[10.036,3.123,2.939,.871,lead]].entries())marking(x,z,u,t,m,k);
  B(5.116,-.114,h-.161,w,.162,h+.086,lead);
  deck(w,h);
}
