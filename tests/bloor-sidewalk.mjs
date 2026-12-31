// Compute an offline test line within each pavement. Favour the dry walking
// strip; pass around street furniture, with a cost for entering a cycle lane.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {load} from './access-audit.mjs';
import {axisAt,curbAt} from '../src/simulation/campus/bloor-road.js';

function line(pass,side){
  const start=side>0?1655.91:-595.7, end=side>0?-595.7:1655.91;
  const n=Math.ceil(Math.abs(end-start)/.25), m=38;
  const coords=(i,j)=>{
    const x=start+(end-start)*i/n;
    return [x,axisAt(x)+side*(4+j*.25)];
  };
  const prev=new Uint8Array((n+1)*m);
  let d=new Float64Array(m);
  for(let i=0;i<=n;i++){
    const step=new Float64Array(m).fill(Infinity);
    for(let j=0;j<m;j++){
      const [x,y]=coords(i,j);
      if(!pass(x,y))continue;
      const lane=4+j*.25-curbAt(x);
      const cost=Math.abs(lane-1.95)*.17+(lane<.25?4:0)+
        (!pass(x,y+.15)||!pass(x,y-.15)||!pass(x-.13,y)||!pass(x+.13,y)?18:0);
      for(let k=Math.max(0,j-1);k<=Math.min(m-1,j+1);k++){
        const s=d[k]+cost+(k===j?0:.8);
        if(s>=step[j])continue;
        if(i){
          const [a,b]=coords(i-1,k);
          if(!pass((a+x)*.5,(b+y)*.5))continue;
        }
        step[j]=s;
        prev[i*m+j]=k;
      }
    }
    if(!Number.isFinite(Math.min(...step)))throw Error('No forward path at '+coords(i,0));
    d=step;
  }
  let j=d.indexOf(Math.min(...d));
  const path=[];
  for(let i=n;i>=0;i--){
    path.push(coords(i,j));
    j=prev[i*m+j];
  }
  return path.reverse();
}
function move(w,points,side){
  const p=w.player.p;
  const aim=yaw=>w.look((yaw-p.yaw+540)%360-180,0);
  let ticks=0;
  for(const [x,y] of points) {
    for(let k=0;k<12;k++){
      const distance=Math.hypot(x-p.x,y-p.y);
      if(distance<.018)break;
      aim(Math.atan2(y-p.y,x-p.x)*180/Math.PI);
      w.step(Math.min(.15,distance/1.68),1);
      if(k===11)return {error:[x,y,p.x,p.y]};
      ticks++;
    }
  }
  aim(side>0?155:-25);
  return {ticks,x:p.x,y:p.y,z:p.floor};
}
export async function walkBoth({send,evaluate,out}={}){
  const {sim,pass}=load('Campus'),result=[];
  for(const side of [1,-1]){
    const path=line(pass,side),[x,y]=path[0],yaw=side>0?180:0;
    const id=side>0?'foot-north':'foot-south';
    const curb=path.filter(([x,y])=>Math.abs(y-axisAt(x))<curbAt(x)).length;
    console.log(id,'samples inside curb',curb,'of',path.length);
    if(evaluate){
      if(!await evaluate('field.land('+[x,y,yaw,3,0].join(',')+')'))throw Error('No landing');
    }else if(!sim.land({x,y,yaw,pitch:3},1.655))throw Error('No landing');
    for(let i=0;i<92;i++){
      const points=path.slice(Math.floor(i*path.length/92),Math.floor((i+1)*path.length/92));
      const item=evaluate?await evaluate('('+move+')(field.controller,'+JSON.stringify(points)+','+side+')'):move(sim,points,side);
      if(!item||item.error)throw Error(id+' '+JSON.stringify(item));
      if(evaluate){
        await evaluate('field.settle('+[item.x,item.y].join(',')+')');
        const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:87});
        item.key=id+'-'+String(i).padStart(3,'0');
        fs.writeFileSync(out+'/'+item.key+'.jpg',Buffer.from(data,'base64'));
        console.log(item.key,item.x,item.y);
      }
      result.push({id,...item,done:i===91});
    }
    console.log(id,result.at(-1));
    if(out)fs.writeFileSync(out+'/journey.json',JSON.stringify(result,null,1));
  }
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await walkBoth();
