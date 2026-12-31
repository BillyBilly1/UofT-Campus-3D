import fs from 'node:fs';
import { streetAxis } from '../src/simulation/campus/bloor-road.js';
// Use regular movement and aircraft integration. Compress elapsed time
// between rendered samples. Timing here is not a performance benchmark.
async function drive(air,dir,axis) {
  const w=field.controller;
  const agent=air?field.aircraft:w;
  const p=air?agent.position:w.player.p;
  if(!agent)return {error:'No aircraft'};
  const y=(x)=>{
    const i=axis.findIndex(([a])=>a>=x);
    const [a,b]=axis[i-1],[c,d]=axis[i];
    return b+(d-b)*(x-a)/(c-a);
  };
  const start=p.x,goal=dir>0?1655.91:-595.7;
  let steps=0;
  while(dir*(goal-p.x)>.01 && Math.abs(p.x-start)<23.5) {
    const dx=(air?13:2)*dir;
    const yaw=Math.atan2(y(p.x+dx)-p.y,dx)*180/Math.PI;
    const turn=yaw-(air?agent.yaw:p.yaw);
    agent.look((turn+540)%360-180,0);
    if(air)agent.update(.05,1);
    else w.step(.1,1);
    if(++steps>360 || Math.abs(p.y-y(p.x))>1.7)return {error:'Blocked',x:p.x,y:p.y,z:p.z??p.floor,warning:agent.warning};
  }
  await field.settle(p.x,p.y);
  return {steps,x:p.x,y:p.y,z:p.z??p.floor,done:dir*(goal-p.x)<=.01};
}
export async function driveRoute({send,evaluate,out}){
  const log=[];
  for(const air of [false,true]){
    const result=await evaluate('field.land(1655.91,627.75,180,4,0)');
    if(!result)throw Error('Route start blocked');
    if(air) {
      const z=await evaluate(`(async()=>{
        document.getElementById('drone').click();
        const d=field.aircraft;
        if(!d)return 0;
        d.skip();
        d.look(0,-16);
        for(let i=0;i<70&&d.position.z<12;i++)d.update(.05,512);
        for(let i=0;i<12;i++)d.update(.05,0);
        return d.position.z;
      })()`);
      if(!z||z<10)throw Error('Launch failed at '+z);
    }
    for(const dir of [-1,1]){
      const id=(air?'fly':'walk')+(dir<0?'-west':'-east');
      console.log(id);
      for(let i=0;i<105;i++){
        const item=await evaluate('('+drive+')('+[air,dir,JSON.stringify(streetAxis)].join(',')+')');
        if(!item||item.error)throw Error(JSON.stringify(item));
        const name=id+'-'+String(i).padStart(3,'0');
        if(i%4===0||item.done){
          const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:89});
          fs.writeFileSync(out+'/'+name+'.jpg',Buffer.from(data,'base64'));
          item.key=name;
          console.log(name,item.x,item.y,item.z);
        }
        log.push({id,...item});
        fs.writeFileSync(out+'/journey.json',JSON.stringify(log,null,1));
        if(item.done)break;
        if(i===104)throw Error('Incomplete '+id);
      }
    }
  }
}
