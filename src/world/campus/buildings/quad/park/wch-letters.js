import { M,quad,metal } from '../../park-east/common.js';
// The west and south frit meet at the south-west mullion. The same
// letterforms stand on a stone plinth facing Grenville. Extrude the
// freestanding run so WOMEN'S reads in reverse from the garden side.
const radius=.405;
const curve=(x,y,r,s,t,n)=>Array.from({length:n+1},(_,i)=>{
  const a=Math.PI*(s+(t-s)*i/n);
  return [x+r*Math.cos(a),y+r*Math.sin(a)];
});
const form={
  W:[1.143, [[.003,.989],[.278,.012],[.609,.846],[.931,.012],[1.157,.989]]],
  O:[.853, curve(.437,.504,radius,0,2,26)],
  M:[1.016, [[.003,.014],[.081,.993],[.508,.236],[.935,.993],[1.005,.014]]],
  E:[.624, [[.62,.911],[.054,.911],[.054,.09],[.641,.09]],[[.042,.505],[.539,.505]]],
  N:[.792, [[.045,.012],[.045,.981],[.737,.025],[.737,.989]]],
  "'":[.099, [[.057,.989],[.017,.719]]],
  S:[.596, [[.552,.824],...curve(.285,.722,.199,.191,1.353,10),...curve(.327,.289,.21,.527,-.834,11),[.003,.164]]],
  C:[.719, curve(.431,.506,radius,.232,1.766,19)],
  L:[.586, [[.056,.989],[.056,.094],[.58,.094]]],
  G:[.882, [...curve(.444,.504,radius,.236,1.992,24),[.459,.511]]],
  H:[.748, [[.045,.011],[.045,.981]],[[.055,.477],[.717,.477]],[[.716,.012],[.716,.981]]],
  P:[.61, [[.049,.012],[.049,.908],[.339,.908]],curve(.315,.666,.239,.5,-.5,14),[[.326,.425],[.023,.425]]],
  I:[.107, [[.054,.012],[.054,.989]]],
  T:[.714, [[.003,.914],[.71,.914]],[[.358,.907],[.363,.014]]],
  A:[.897, [[.013,.025],[.438,.98],[.895,.014]],[[.159,.284],[.742,.284]]],
  ' ':[.419],
};
const satin=new M(0xd9d9d2,.41);
export function wordmark(f,str,u,z,w,h,d,m=satin,deep=0) {
  const glyphs=Array.from(str,c=>form[c]);
  const k=w/(glyphs.reduce((s,g)=>s+g[0]+.213,0)-.213);
  let off=0;
  for(const [span,...paths] of glyphs) {
    for(const path of paths) {
      let old;
      for(let j=0;j<path.length;j++) {
        const [x,y]=path[j],a=path[Math.max(j-1,0)],b=path[Math.min(j+1,path.length-1)];
        const dx=(b[0]-a[0])*k,dy=(b[1]-a[1])*h,c=h*.086/Math.hypot(dx,dy);
        const point=(i,t)=>f.at(u+w*.5-off-x*k+dy*c*i,z+y*h+dx*c*i,t);
        const cur=[point(-1,d),point(1,d),point(-1,d-deep),point(1,d-deep)];
        if(old) {
          quad(old[0],cur[0],cur[1],old[1],m);
          if(deep>0) {
            quad(old[3],cur[3],cur[2],old[2],m);
            quad(old[0],old[2],cur[2],cur[0],metal);
            quad(old[1],cur[1],cur[3],old[3],metal);
          }
        }else if(deep>0)quad(cur[1],cur[3],cur[2],cur[0],metal);
        old=cur;
      }
      if(deep>0)quad(old[0],old[2],old[3],old[1],metal);
    }
    off+=(span+.213)*k;
  }
}
