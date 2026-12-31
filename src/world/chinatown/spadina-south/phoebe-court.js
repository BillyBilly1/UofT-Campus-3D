// OID 140882. The municipal aerial resolves the parking apron and the
// through walk. Stalls, posts and the guards below the sill are estimates.
// Leave the existing entrance on the seventh bay clear to the kerb.
import {block} from '../../../engine/geometry/context.js';
import {lots} from './plan.js';
import {M,B,pole,rod,v,roofPanel,cast,iron,slate,zinc} from './kit.js';
const sand=new M(0xc8beb1,.0214), seal=new M(0x413e3c,.0213),
  tar=new M(0x706967,.0213), wear=new M(0x857d74,.0213),
  amber=new M(0xe5ad32,.23), paint=new M(0xc4b9a2,.21);
export function phoebeCourt(w){
  const [[x,y],[u,t]]=lots.find(([id])=>id===140882)[3];
  const c=(u-x)/w,s=(t-y)/w;
  function stop(l,r,a,b){
    // section() transforms vertices only. Obstacles are in district space.
    block(x+c*l-s*b,y+s*l+c*a,x+c*r-s*a,y+s*r+c*b);
  }
  B(.016,-9.123,.059,w-.022,-.042,.134,tar);
  B(.052,-9.116,.122,w-.026,-6.713,.139,slate);
  for(let i=0;i<20;i++){
    const l=.06+i*(w-.103)/20,r=l+(w-.103)/20;
    roofPanel(l+.011,r-.011,-9.105,-6.815,.145,i%7===3?cast:sand);
  }
  B(.067,-6.805,.121,w-.034,-6.671,.149,cast);
  // Faded seams and unevenly weathered repairs.
  for(const [l,r,d,t] of [[.23,2.676,-6.417,-1.044],[11.611,15.512,-5.914,-4.276],[21.531,23.664,-3.421,-.756],[28.993,31.513,-6.663,-.039],[35.251,36.441,-5.728,-4.57]])
    roofPanel(l,r,d,t,.138,wear);
  for(const row of [
    [[4.3,-.74],[4.19,-2.213],[4.36,-2.442],[4.167,-4.4],[3.986,-4.617],[4.135,-6.42]],
    [[9.11,-3.4],[8.27,-4.2],[7.58,-4.025],[7.01,-4.295],[6.717,-4.254]],
    [[16.86,-1.3],[16.32,-2.95],[16.481,-3.71],[16.3,-4.83],[16.418,-5.26],[16.33,-6.5]],
    [[24.117,-5.715],[25.906,-5.51],[26.145,-5.766],[26.641,-5.63],[28.941,-5.864]]
  ])for(let i=1;i<row.length;i++)rod(v(...row[i-1],.138),v(...row[i],.138),.013,seal,4);
  for(const a of [2.17,4.922,7.632,10.365,13.051,15.793,21.267,24.017,26.745,32.661,35.426]){
    const z=a===2.17||a===4.922||a===15.793||a===26.745?-1.882:-1.27;
    B(a-.782,z-.108,.134,a+.782,z+.11,.235,cast);
    B(a-.762,z-.069,.235,a+.762,z+.079,.282,sand);
    for(const d of [-.54,.54])pole(a+d,z,.281,.289,.03,iron,7);
    stop(a-.782,a+.782,z-.108,z+.11);
    if(a!==35.426)roofPanel(a+1.313,a+1.359,-6.472,-1.438,.142,paint);
  }
  for(const p of [.377,3.68,9.087,14.426,19.93,25.332,28.442,32.114,36.683]){
    const d=-6.432;
    pole(p,d,.119,.207,.134,iron,9);
    pole(p,d,.193,.92,.085,amber,10);
    pole(p,d,.834,.886,.089,paint,10);
    rod(v(p,d,.92),v(p,d,.978),.086,amber,10,.043);
    stop(p-.103,p+.103,d-.103,d+.103);
  }
  const a=17.612,b=19.152;
  for(const p of [a,b])for(const d of [-1.591,-.825]){
    pole(p,d,.143,.272,.073,zinc,8);
    pole(p,d,.23,1.091,.031,iron,7);
  }
  for(const z of [.376,1.089]){
    rod(v(a,-1.591,z),v(b,-1.591,z),.029,iron,7);
    for(const p of [a,b])rod(v(p,-1.591,z),v(p,-.825,z),.027,iron,6);
  }
  for(let i=1;i<12;i++)pole(a+i*(b-a)/12,-1.59,.376,1.09,.013,iron,5);
  for(const p of [a,b])for(let i=1;i<6;i++)pole(p,-1.59+i*.128,.376,1.09,.013,iron,5);
  stop(a-.035,b+.035,-1.624,-.807);
  for(const p of [12.741,27.225]){
    B(p-.327,-6.612,.132,p+.326,-6.155,.151,seal);
    for(let i=0;i<11;i++)roofPanel(p-.302+i*.055,p-.276+i*.055,-6.58,-6.18,.155,zinc);
  }
}
