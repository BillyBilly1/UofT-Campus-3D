// 43 Madison. The two pale column files and the pediment are set inside
// the measured space between the two projecting oriels. Moldings and
// feet are inferred; the wall and three roof openings remain surveyed.
import {B,M,rod,v,stone,white,band,shingles,gable,sill} from './parts.js';

export const sage=new M(0x98a697,.08);
export function front43(x,z,obstacle){
  const h=z+2.747;
  for(const dir of [-1,1]){
    const u=x+dir*1.317;
    B(u-.248,-1.486,.108,u+.248,.011,z+.067,stone);
    B(u-.262,-1.511,z+.067,u+.262,.022,z+.164,band);
    obstacle(u-.258,-1.504,u+.258,0);
    for(const d of [-1.239,-.263]){
      B(u-.197,d-.198,z+.164,u+.197,d+.198,z+.261,white);
      for(const [lo,hi,r]of [[z+.243,z+.343,.185],[z+.337,h-.188,.132],
        [h-.223,h-.162,.152],[h-.151,h-.073,.178]]){
        rod(v(u,d,lo),v(u,d,hi),r,white,10);
      }
      B(u-.202,d-.201,h-.091,u+.202,d+.201,h+.008,white);
    }
  }
  B(x-1.585,-1.496,h,x+1.585,.038,h+.157,sill);
  B(x-1.643,-1.553,h+.157,x+1.643,.024,h+.244,white);
  gable(x,-1.467,h+.244,3.147,.552,1.462,sage,shingles,white,false);
}

import {stair51} from '../../../simulation/madison-step.js';
import {connection,doorPaths} from './walks.js';
import {iron,lead,bronze,panel} from './parts.js';

export function court51(x,obstacle,a,k){
  const {side,depth,run,turn,axis,end,level}=stair51;
  const last=depth+4*run;
  // Upper landing, transverse treads, lower landing and approach.
  const fill=(u,d,r,t,z,m=stone)=>B(x+u,-t,.104,x+r,-d,z,m);
  fill(-side,0,side,depth,level(0));
  for(let i=0;i<3;i++){
    const u=side+(i+1)*run,h=level(i);
    fill(u-run,.211,u,depth,h);
    B(x+u-.067,-depth,h-.053,x+u,-.212,h-.002,sill);
  }
  fill(turn,.211,end,depth,level(3),band);
  for(let i=0;i<4;i++){
    const d=depth+(i+1)*run,h=level(3+i);
    fill(turn,d-run,end,d,h);
    panel(x+turn,x+end,-d-.004,h-.051,h-.004,sill);
  }
  const rail=(path)=>{
    let prev;
    for(const [u,d,j]of path){
      const t=level(j),q=v(x+u,-d,t+.908);
      B(x+u-.024,-d-.024,t-.053,x+u+.024,-d+.024,t+.912,iron);
      B(x+u-.053,-d-.051,t-.047,x+u+.053,-d+.049,t+.031,bronze);
      if(prev){
        const [p,e,c]=prev;
        rod(p,q,.032,iron,7);
        obstacle(x+Math.min(e,u)-.033,-Math.max(c,d)-.033,x+Math.max(e,u)+.033,-Math.min(c,d)+.033);
      }
      prev=[q,u,d];
    }
  };
  rail([[-.784,.201,0],[-.784,depth-.048,0],[side-.063,depth-.048,0],[turn+.057,depth-.048,3],[turn+.057,last-.041,6]]);
  rail([[side-.047,.266,0],[turn+.044,.266,3],[end-.054,.266,3],[end-.054,depth,3],[end-.054,last-.041,6]]);
  // The front gate is farther south than the lower steps. The stone
  // approach swings through the opening on its way to the sidewalk.
  for(const [l,r]of [[-1.281,3.174],[4.921,6.69]]){
    const n=Math.ceil((r-l)/.147),d=8.201;
    for(const h of [.307,1.128])B(x+l,-d-.019,h,x+r,-d+.018,h+.037,iron);
    for(let i=0;i<=n;i++){
      const u=x+l+(r-l)*i/n,m=i===0||i===n||i%8===0,b=m?.034:.012;
      B(u-b,-d-b,m?.112:.244,u+b,-d+b,m?1.311:1.247,iron);
    }
    obstacle(x+l-.033,-d-.034,x+r+.033,-d+.034);
  }
  // Store both legs in the walk trace, preserving the actual door entry.
  const u=v(k.y,-k.x),entry=a.add(u.scale(x)),knee=entry.sub(k.scale(1.031));
  doorPaths.push({id:359857,entry,k,width:1.537,yStart:0,d:1.031,bend:0,road:'Madison Ave'});
  doorPaths.push({id:359857,entry:knee,k:u.scale(-1),width:1.511,yStart:0,d:axis,bend:0,road:'Madison Ave',continuation:true});
  connection(359857,a,k,x+axis,1.494,last-.032,.182);
  const foot=doorPaths.pop();
  doorPaths.push({id:359857,entry:knee.add(u.scale(axis)),k,width:1.494,yStart:0,d:foot.yStart-1.031,
    bend:0,road:'Madison Ave',continuation:true});
  const start=foot.yStart;
  doorPaths.push({...foot,continuation:true,entry:foot.entry.sub(k.scale(start)),d:foot.d-start,yStart:0});
}

// White ΑΕΠ over the recessed entrance. The separate 51 tablet stays below.
export function monogram51(x,h){
  B(x-.512,-.247,h-.047,x+.512,.019,h+.32,lead);
  const stroke=(a,b,c,d)=>rod(v(x+a,-.261,h+b),v(x+c,-.261,h+d),.024,white,6);
  stroke(-.433,0,-.325,.265);stroke(-.325,.265,-.218,0);stroke(-.398,.106,-.252,.106);
  stroke(-.087,0,-.087,.265);
  for(const y of [0,.132,.265])stroke(-.099,y,y===.132?.074:.107,y);
  for(const a of [.226,.433])stroke(a,0,a,.265);
  stroke(.212,.265,.446,.265);
}
