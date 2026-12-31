import { statSync } from 'node:fs';
// Pin the rendered pose in the offline build. Streaming, shadows, glazing,
// ground and instancing go through the ordinary draw path. Walk tests run
// separately without the debugger. Input rows are eye XYZ, target XYZ, light.
import { readFileSync, writeFileSync, mkdirSync, appendFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';
export async function capture({send,evaluate,zone='Campus',shots}) {
  const {GAME='UofT Campus 3D.html',QUAD_VIEWS='docs/quad/core/views.json',EVIDENCE='qa/quad/core/after',SHOTS='.',RESUME} = process.env;
  mkdirSync(EVIDENCE,{recursive:true});
  const read = path => readFileSync(path,'utf8');
  const views = shots ?? JSON.parse(read(QUAD_VIEWS));
  // Road patrols have a mode even in underpasses or on the elevated
  // section of Yonge. Eye altitude alone cannot distinguish an FPV run.
  const patrol=process.env.ROAD_PATROL==='1';
  const sweep=patrol && process.env.ROAD_SWEEP==='1';
  const deadline=Number(process.env.ROAD_UNTIL??Infinity);
  if (patrol && !(deadline>0)) throw Error('ROAD_UNTIL expects a UTC epoch in milliseconds');
  const world=patrol ? (await import('./road-sweep.mjs')).identifyWorld(GAME,EVIDENCE,zone) : undefined;
  const [required,frames,delay]=sweep?[3,5,55]:process.env.SURVEY_FAST?[6,10,145]:[13,22,420];
  const protocol=patrol?await import('../tools/roads/patrol-record.js'):null;
  const flying=patrol?protocol.airborne:([name,q])=>q[2]>=9;
  const entries=Object.entries(views);
  if (patrol) entries.sort(protocol.compare);
  const log=join(EVIDENCE,'log.jsonl'), prior=new Map();
  if(RESUME&&existsSync(log)){
    for(const line of read(log).split('\n').filter(Boolean)){
      const row=JSON.parse(line);
      if(world&&row.world&&row.world!==world)throw Error('Mixed street evidence at '+row.name);
      prior.set(row.name,row);
    }
  }
  const lineNumber=read(join(dirname(GAME),'data/walk.js')).split('\n').findIndex(s=>s.includes('if (drone) canvas.dataset.flight'));
  assert(lineNumber>=0);
  await send('Debugger.enable');
  try {
    const bp=await send('Debugger.setBreakpointByUrl',{
      urlRegex:'/data/walk[.]js',lineNumber,
      condition:'(window.tripod && (Object.assign(pose,window.tripod),window.drawnPose=Array.from(pose).slice(0,5),window.drawnEye=view.cam.position.toArray(),window.settled = district.busy.size ? 0 : window.settled+1,window.frameCount++),false)',
    });
    assert(bp.locations.length);
    await evaluate(`if(!document.querySelector('#hud').hidden)window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyI'}))`);
    const re=new RegExp(SHOTS);
    let count=0;
    for(const [name,q] of entries) {
      if (patrol && Date.now()>=deadline) break;
      const inFlight=flying([name,q]);
      if(!re.test(name))continue;
      assert(/^[a-zA-Z0-9_\-.]+$/.test(name),name);
      const file=join(EVIDENCE,name+'.jpg');
      const old=prior.get(name);
      if(old && (!patrol||old.world===world) && existsSync(file) &&
          old.flight===inFlight && JSON.stringify(old.view)===JSON.stringify(q) &&
          (!patrol || statSync(file).size===old.bytes))continue;
      const [x,y,z,a,b,c,period=0]=q;
      const pose=[x,y,z, Math.atan2(b-y,a-x)*180/Math.PI, Math.atan2(c-z,Math.hypot(a-x,b-y))*180/Math.PI];
      assert(pose.every(Number.isFinite) && [0,1,2].includes(period),name);
      const data=await evaluate(`(async()=>{
        const flight=${inFlight};
        const button=document.getElementById('drone'),canvas=document.getElementById('street');
        // Actual flying views use the game's ground extension beyond
        // the streaming radius. Keep the pilot fixed through handoff.
        if(button && flight !== (button.getAttribute('aria-pressed')==='true')){
          window.tripod=null;
          button.click();
          if(flight)window.dispatchEvent(new KeyboardEvent('keydown',{code:'Enter'}));
          for(let i=0;i<160&&flight!==(canvas.dataset.flight==='fly');i++)await new Promise(requestAnimationFrame);
          if(flight!==(canvas.dataset.flight==='fly')) throw Error('Flight transition failed');
        }
        const el=document.getElementById('light');
        const goal=(document.documentElement.lang==='zh-CN'?['日间','斜阳','夜间']:['Day','Sunset','Night'])[${period}];
        for(let i=0;i<3&&el.textContent!==goal;i++)el.click();
        if(el.textContent!==goal)throw Error('Light '+goal);
        window.tripod=${JSON.stringify(pose)};window.settled=window.frameCount=0;
        const start=performance.now(),d=document.getElementById('street').dataset;
        do {
          await new Promise(requestAnimationFrame);
          if(performance.now()-start>30000)throw Error('Frame not ready '+JSON.stringify([d.location,window.frameCount,window.settled]));
        } while(window.settled<${required} || window.frameCount<${frames} || performance.now()-start<${delay});
        return {backend:d.backend,flight:d.flight==='fly',zone:d.zone,actual:window.drawnPose,eye:window.drawnEye,period:el.textContent,frames:window.frameCount,settled:window.settled};
      })()`);
      assert.equal(data.zone,zone);
      assert.equal(data.flight,inFlight,name);
      assert(data.actual.length===5 && data.actual.every((p,i)=>Math.abs(p-pose[i])<.002),JSON.stringify({name,data,pose}));
      assert(data.eye.every((v,i)=>Math.abs(v-pose[i])<.11),JSON.stringify({name,data,pose}));
      const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:sweep?91:95});
      const bytes=Buffer.from(shot.data,'base64');
      assert(bytes.length>(sweep?1500:12000)&&bytes[0]===255&&bytes[1]===216&&bytes.at(-1)===217,name);
      const sha256=patrol?protocol.checksum(bytes):undefined;
      writeFileSync(file,bytes);
      appendFileSync(log,JSON.stringify({name,view:q,...data,world,sha256,bytes:bytes.length})+'\n');
      count++;
      console.log(name,data.backend,data.actual.join(','),data.period,data.settled);
      if(patrol && process.env.ROAD_STOP && existsSync(process.env.ROAD_STOP))break;
      if(patrol && count>=Number(process.env.ROAD_BATCH))break;
    }
    if(!RESUME)assert(count>0,'No shots');
  } finally {await send('Debugger.disable');}
}
