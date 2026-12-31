import { point,doorLines } from '../../../src/world/campus/downtown/east/bell-plan.js';
import { routes } from './bell-cases.mjs';
import { bellStops,bellGrade,bellBlocked } from '../../../src/world/campus/downtown/east/bell-walk.js';
export const probes=[];
let failed=0,samples=0,largest=0,paths=0;
function route(title,start,z,end,reverse=false) {
  const p=reverse?[...start].reverse():start;
  const expected=reverse?z:end;
  if(reverse)z=end;
  let prev=z;paths++;
  for(let j=1;j<p.length;j++) {
    const [a,b]=p[j-1],[u,t]=p[j],n=Math.ceil(Math.hypot(u-a,t-b)/.056);
    for(let i=0;i<=n;i++) {
      const x=a+(u-a)*i/n,y=b+(t-b)*i/n;
      const h=bellGrade(x,y,prev)??.215,hit=bellBlocked(x,y,prev);
      if(hit||!Number.isFinite(h)||Math.abs(h-prev)>.34) {
        console.log('FAIL',title,reverse?'return':'out',hit?'collision':'step',x.toFixed(3),y.toFixed(3),prev.toFixed(3),h.toFixed(3));
        failed++;if(!process.env.ALL)return;
      }
      if(!reverse)probes.push({title,x,y,z:h});
      largest=Math.max(largest,Math.abs(h-prev));
      samples++;prev=h;
    }
  }
  if(Math.abs(prev-expected)>.05) {console.log('FAIL',title,reverse?'return':'out','short',prev,expected);failed++}
}
for(const p of routes){route(...p);route(...p,true)}
for(const [zh,en,x,y]of bellStops){
  if(bellGrade(x,y)==null||bellBlocked(x,y)) {console.log('Invalid stop',zh);failed++}
}
// Sweep the threshold at 1 mm. The prior surveyed facade overlapped
// the public opening by 16 mm, less than one normal walking step.
const [face,mid]=doorLines[2];
let doorway=0;
for(let t=-.225;t<.241;t+=.045)for(let i=-407;i<=577;i++){
  const [x,y]=point(face+i/1000,mid+t);
  if(bellBlocked(x,y,.251))failed++;
  doorway++;
}
for(const sign of [-1,1]){
  if(!bellBlocked(...point(face,mid+.6*sign),.251))failed++;
}
console.log({paths,samples,doorway,largest,failed});
if(failed&&!process.env.ALL)process.exitCode=1;
