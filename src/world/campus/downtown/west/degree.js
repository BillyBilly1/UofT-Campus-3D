import {M,B,v,div,span,rod,rodZ,quad,plate,beam,pi} from './craft.js';
import {degreeLot,degreeUV,degreePaving} from './degree-plan.js';
import {degreeGroup,bevel,plinth,capStone,graphite,fill,oxide,wood} from './degree-kit.js';
import {townhomes} from './degree-townhomes.js';
import {entrance} from './degree-lobby.js';
import {podium} from './degree-shoulders.js';
import {towerSkin} from './degree-curtain.js';
import {rooftop} from './degree-roof.js';
const pale=new M(0xc3bcb1,.0212),slate=new M(0x87827d,.0213),wear=new M(0xa49f97,.0214);
const pad=new M(0xa99380,.0212),brass=new M(0xa26739,.413),basalt=new M(0x605c59,.0214);
function lot(){
  const [p,q,r,s]=degreeLot.map(a=>v(...degreeUV(...a)));
  function point(u,t){
    const upper=p.scale(1-t).add(s.scale(t)),lower=q.scale(1-t).add(r.scale(t));
    const w=upper.scale(1-u).add(lower.scale(u));
    return v(w.x,w.y,degreePaving(w.x,w.y));
  }
  const u=[0,.008,.016,.024,.031,.05,.14,.29,.49,.78,.87,.913,.949,.957,.968,.984,.995,1];
  const t=[0,.013,.027,.044,.057,.107,.19,.231,.28,.36,.423,.485,.539,.579,.687,.843,.965,1];
  for(let j=1;j<u.length;j++)for(let i=1;i<t.length;i++){
    const a=point(u[j-1],t[i-1]),b=point(u[j],t[i-1]),c=point(u[j],t[i]),d=point(u[j-1],t[i]);
    const m=a.y>15.67?slate:a.x>29.05?pale:wear;
    quad(a,b,c,d,m);
  }
  // Large limestone pads meet the public walk at the lobby corner.
  const tile=(u,t,z=.008)=>v(u,t,degreePaving(u,t)+z);
  for(let j=0;j<12;j++)for(let i=0;i<14;i++){
    const x=30.331+.543*j,y=-1.814+.53*i,X=x+.536,Y=y+.523;
    if(X<35.13&&y>1.372)continue;
    quad(tile(x,y),tile(X,y),tile(X,Y),tile(x,Y),(j+i)%17===0?pad:pale);
  }
  for(let i=0;i<18;i++){
    const u=.984+i*1.693;
    B(u,-1.811,.209,u+.011,.092,.22,slate);
  }
  for(const y of [-.448,.049])B(.966,y,.21,29.38,y+.008,.221,slate);
  const x=34.165,y=.856;
  rodZ(x,y,.219,.231,.31,basalt,24);
  rodZ(x,y,.23,.235,.276,brass,24);
  for(let k=0;k<9;k++){
    const d=(k-4)*.053,w=Math.sqrt(.257**2-d*d);
    B(x-w,y+d-.005,.234,x+w,y+d+.005,.238,basalt);
    B(x+d-.005,y-w,.235,x+d+.005,y+w,.239,oxide);
  }
  for(const w of [17.405,22.762,23.622,28.912]){
    const a=33.062,b=36.819;
    quad(tile(a,w,.003),tile(b,w,.003),tile(b,w+.04,.003),tile(a,w+.04,.003),wear);
  }
}
export function degree(){
  degreeGroup('Beverley and service apron',lot);
  townhomes();
  entrance();
  podium();
  towerSkin();
  rooftop();
}
