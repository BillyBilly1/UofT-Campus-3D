// Side ranges between the end pavilions. Their plan changes width at
// each stair hall. Left and right were built to different sections.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,quad,pole,rod } from '../../core/geometry.js';
import { plane } from './hall-roofs.js';
import { bay,row,rough,panel,elevation,cornice,gable,shaft,mould,
  brown,stone,cut,trim,shadow,lead,iron,slate,sides } from './stone.js';
const zinc=new M(0x898e8f,.47),pane=new M(0x73818c,-7),
  sealed=new M(0x585960,.0219),recess=new M(0x383b41,.27),
  eastEave=21.911,westEave=23.988;

function lower(a,b,n,w,light=true){
  row(a,b,0,-.136,2.379,n,Math.min(w*.912,1.623),.524,1.731,false,brown,2);
  row(a,b,0,2.379,8.567,n,w,3.259,7.218,false,stone,light?2:1);
  for(const h of [2.225,8.29])cornice(a,b,0,h,.293);
  rough(a,b,0,.126,.521);
  rough(a,b,0,1.783,2.226);
  rough(a,b,0,2.429,3.167);
  rough(a,b,0,7.486,8.142);
}
function upper(a,b,n,w,west){
  const e=west?westEave:eastEave;
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
    const l=a+i*step,r=l+step,x=(l+r)*.5;
    if(west){
      bay(l,r,0,8.567,15.149,w,9.237,14.406,true,stone,2);
      for(const s of sides){
        const u=x+s*(w*.5+.167);
        shaft(u,-.056,9.162,14.424-w*.5,.106);
        B(u-.163,-.163,14.274-w*.5,u+.168,.117,14.472-w*.5,trim);
      }
      row(l,r,0,15.149,20.021,2,w*.578,15.957,19.25,false);
      bay(l,r,0,20.021,e,w*.764,20.681,22.982,true,stone,2);
      rough(l,r,0,14.634,15.088);
    }else{
      bay(l,r,0,8.567,15.457,w,9.331,14.386,true,stone,2);
      bay(l,r,0,15.457,e,w*.882,16.246,20.382,false,stone,2);
      rough(l,r,0,14.776,15.181);
      rough(l,r,0,20.638,21.464);
    }
    for(const s of sides){
      const b=x+s*(step*.5-.268);
      B(b-.061,-.091,8.628,b+.061,.066,15.126,trim);
      B(b-.098,-.14,9.066,b+.098,.081,9.281,cut);
    }
  }
  for(const t of west?[15.149,20.051]:[15.457])cornice(a,b,0,t,.273);
  cornice(a,b,0,e-.143,.343);
}
function jambWall(x,v,dir,length,west){
  elevation(x,v,dir,()=>{
    const e=west?westEave:eastEave;
    panel(0,length,0,-.122,e);
    rough(0,length,0,.129,e-.641);
    for(const h of [2.311,8.242,15.284,e-.159])cornice(0,length,0,h,.244);
  });
}
function dormer(x,y,dir,z,span,depth,paired){
  elevation(x,y,dir,()=>{
    const w=span-.112,top=z+(paired?2.573:2.228);
    bay(-w,w,0,z-.317,top,paired?1.803:1.008,z+.318,top-.25,false,stone,paired?2:1);
    if(paired)B(-.091,-.083,z+.297,.082,.212,top-.164,trim);
    for(const s of sides){
      const u=w*s;
      B(u-.114,-.091,z-.221,u+.114,depth*.761,top+.089,stone);
      shaft(u,-.113,z-.072,top-.073,.123);
      pole(u,-.093,top-.13,top+.123,.156,cut,6);
    }
    B(-w-.138,-.147,z-.288,w+.141,.046,z-.078,trim);
    B(-w-.15,-.221,z-.105,w+.15,.152,z+.113,cut);
    gable(0,-.132,top-.026,span+.142,top+span*1.039,depth);
    for(let j=0;j<=6;j++){
      const u=(j-3)*.167;
      B(u-.028,-.178,top+.129,u+.026,-.136,top+.16+Math.max(.05,w*.596-Math.abs(u)*.912),trim);
    }
  });
}
function pitched(l,r,centre,y,start,end,z,h){
  const a=new V(centre,start,h),b=new V(centre,end,h);
  const left=new V(l,y,z),right=new V(r,y,z),n=new V(l,end,z),m=new V(r,end,z);
  B(l,y,z-.284,r,end,z,lead);
  plane(n,left,a,b,26);
  plane(right,m,b,a,25);
  if(start>y){
    quad(left,right,a,a,slate);
    rod(left,a,.104,lead,7);
    rod(right,a,.104,lead,7);
  }
  rod(a,b,.122,lead,8);
  for(let i=0;i<Math.floor((end-start)/.738);i++){
    const p=a.add(new V(0,.738*i));
    rod(p,p.add(new V(0,.083)),.14,zinc,8);
  }
}
function crossPitch(x,X,south,north,z,h,offset){
  const a=Math.min(x,X),b=Math.max(x,X),y=(south+north)*.5;
  const c=new V(a+offset,y,h),d=new V(b-offset,y,h);
  const l=new V(a,south,z),r=new V(b,south,z),p=new V(a,north,z),q=new V(b,north,z);
  B(a,south,z-.259,b,north,z,lead);
  plane(l,r,d,c,22);
  plane(q,p,c,d,22);
  for(const [u,v,w] of [[p,l,c],[r,q,d]]){
    quad(u,v,w,w,offset===0?stone:slate);
    rod(u,w,.104,lead,7);rod(v,w,.102,lead,7);
  }
  rod(c,d,.108,zinc,7);
}
function westHead(){
  // The long glazed light stops at a lead valley. A low flat roof
  // continues across it to a separate service house at the north end.
  const x=-52.43,u=-43.127;
  B(x,29.061,29.117,u,42.124,32.44,lead);
  B(x+.134,29.283,32.437,u-.136,42.033,32.547,sealed);
  for(let k=0;k<12;k++){
    const t=x+.412+k*.757;
    B(t-.023,29.351,32.538,t+.022,41.996,32.573,zinc);
  }
  for(const y of [29.052,41.841])B(x-.091,y-.106,32.278,u+.057,y+.116,32.704,zinc);
  for(const t of [x,u])B(t-.141,29.022,32.301,t+.1,42.162,32.7,lead);
  const l=-51.954,r=-43.194,a=41.519,b=48.381;
  B(l,a,28.663,r,b,34.621,sealed);
  B(l-.12,a-.15,34.615,r+.141,b+.124,34.877,zinc);
  B(l+.203,a+.234,34.861,r-.182,b-.165,34.943,lead);
  for(let j=0;j<4;j++){
    const xm=l+.539+j*2.083;
    B(xm-.166,a+.276,34.924,xm+.163,b-.218,35.114,zinc);
    B(xm-.124,a+.438,35.112,xm+.113,b-.404,35.147,iron);
  }
  for(const s of sides){
    const y=s<0?a:b;
    for(let k=0;k<3;k++){
      const x=l+.561+2.594*k;
      B(x,y-.073,32.721,x+2.289,y+.071,34.396,recess);
      for(let i=0;i<=8;i++){
        const z=32.776+i*.184;
        B(x-.011,y-.113,z,x+2.31,y+.115,z+.068,zinc);
      }
    }
  }
  B(-50.519,31.411,32.514,-46.876,36.361,32.819,lead);
  crossPitch(-50.156,-47.254,31.663,36.066,32.839,33.297,.73);
}
function westRange(stack){
  const z=westEave+.136;
  elevation(-62.65,64.564,3,()=>{
    lower(0,16.786,4,2.023);
    upper(0,16.786,4,2.023,true);
  });
  // Four dormers on the west; three on the court side. The north pitch
  // intersects the transverse roof, ending at its ridge.
  pitched(-63.011,-41.893,-52.421,32.846,38.729,74.636,z,32.497);
  for(const v of [49.893,54.077,58.316,62.417])dormer(-63.152,v,3,z,1.302,5.548,false);
  for(const v of [51.608,56.419,61.214])dormer(-41.864,v,1,z,1.621,5.867,true);
  elevation(-42.16,48.417,1,()=>{
    lower(0,16.147,4,2.112);
    upper(0,16.147,4,2.112,true);
  });
  elevation(-64.03,47.78,3,()=>{
    upper(0,14.309,3,2.281,true);
    lower(0,5.864,1,2.672);
    panel(5.864,14.309,0,8.421,8.567);
  });
  jambWall(-62.65,47.78,2,1.379,true);
  elevation(-64.03,33.47,0,()=>{
    upper(0,4.527,1,2.121,true);
    panel(0,4.527,0,.078,8.567);
  });
  // Avoid exposing window recesses behind the west vestibule.
  B(-63.191,31.417,.101,-59.378,33.819,8.437,brown);
  crossPitch(-64.359,-52.387,33.154,48.115,z,30.203,4.74);
  westHead();
  stack(-54.366,56.153,29.033,33.545,1.134);
}
function slopeLight(){
  const a=50.685,b=66.137;
  const point=(t,y)=>new V(44.352+4.251*t,y,22.127+2.889*t);
  const p=point(0,a),q=point(1,a),r=point(1,b),s=point(0,b);
  quad(p,q,r,s,pane);
  const v=new V(0,0,-.252);
  quad(p.add(v),q.add(v),r.add(v),s.add(v),recess);
  for(let i=0;i<=21;i++){
    const y=a+(b-a)*i/21;
    rod(point(0,y),point(1,y),i%3===0?.072:.041,zinc,6);
    if(i%3===0)rod(point(0,y).add(v),point(1,y).add(v),.079,iron,6);
  }
  for(const t of [0,.492,1])rod(point(t,a),point(t,b),.066,lead,6);
  for(const y of [a,b]){
    const p=point(0,y),q=point(1,y);
    const wall=[p.add(v),q.add(v),q,p];
    quad(...(y===a?wall:wall.reverse()),zinc);
  }
}
function eastRange(stack){
  const z=eastEave+.125;
  elevation(62.82,48.494,1,()=>{
    lower(0,16.562,4,2.053);upper(0,16.562,4,2.053,false);
  });
  elevation(44.47,65.055,3,()=>{
    lower(0,13.995,3,1.971);upper(0,13.995,3,1.971,false);
  });
  elevation(0,51.06,2,()=>{
    lower(-44.47,-37.879,2,1.781);
    upper(-44.47,-37.879,2,1.781,false);
  });
  jambWall(37.88,51.06,3,2.541,false);
  B(37.754,48.342,21.762,44.582,51.308,22.156,lead);
  for(let i=0;i<11;i++){
    const t=38.201+i*.577;
    B(t-.027,48.732,22.151,t+.036,51.28,22.199,zinc);
  }
  elevation(63.77,18.801,1,()=>{
    lower(0,12.869,3,2.048);upper(0,12.869,3,2.048,false);
  });
  elevation(66.62,31.672,1,()=>{
    upper(0,16.818,4,2.127,false);
    lower(10.228,16.818,2,1.671);
    panel(0,10.228,0,8.421,8.567);
  });
  jambWall(63.77,31.67,0,2.85,false);
  jambWall(66.62,48.49,2,3.801,false);
  pitched(44.113,63.233,54.494,18.499,28.755,74.53,z,28.537);
  B(61.817,18.491,z-.268,64.096,32.496,z+.012,lead);
  crossPitch(54.321,66.994,31.327,48.819,z,28.672,2.269);
  slopeLight();
  for(const v of [51.346,60.903])dormer(63.426,v,1,z,1.684,6.281,true);
  dormer(64.397,55.758,1,z,1.911,6.741,true);
  B(62.573,53.628,21.781,64.445,57.887,22.104,lead);
  stack(59.256,56.132,24.713,29.138,1.013);
  stack(58.661,31.241,25.149,32.871,1.283);
  stack(45.216,18.347,22.473,26.986,1.239);
  stack(60.223,20.784,25.866,31.251,1.427);
}
export function aisle(west,stack){
  if(west)westRange(stack);
  else eastRange(stack);
}
