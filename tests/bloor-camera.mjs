// Run from a complete offline build. Only the temporary copy gains QA controls.
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = process.cwd(), evidence=resolve(process.env.EVIDENCE || 'qa/bloor/frames');
const dir = fs.mkdtempSync(join(tmpdir(),'bloor-camera-'));
fs.mkdirSync(evidence,{recursive:true});
try{
  for (const name of ['tests','tools','src','assets','data','package.json','UofT Campus 3D.html'])
    fs.cpSync(name,join(dir,name),{recursive:true});
  if (process.env.YONGE_SET === 'retail') {
    fs.mkdirSync(join(dir, 'docs'), { recursive: true });
    fs.copyFileSync('docs/yonge-college-units.csv', join(dir, 'docs/yonge-college-units.csv'));
  }
  fs.symlinkSync(resolve('node_modules'),join(dir,'node_modules'),'dir');
  process.chdir(dir);
  const replace=(file,old,value)=>{
    const s=fs.readFileSync(file,'utf8');
    if(!s.includes(old))throw Error('QA instrumentation failed in '+file);
    fs.writeFileSync(file,s.replace(old,value));
  };
  if(process.argv.includes('--retina'))
    replace('tests/performance.mjs','deviceScaleFactor: 1, mobile: false','deviceScaleFactor: 2, mobile: false');
  replace('tests/performance.mjs','    if (benchmark) {',`
    await (await import('./bloor-capture.mjs')).capture({send,evaluate,delay,rss,peak});
    continue;
    if (benchmark) {`);
  replace('src/ui/main.js','await view.init();',`
    await view.init();
    view.quality=2;
    view.resize();
    hidden=true;
    view.renderer.info.autoReset=false;
    window.field = {
      samples: [],
      async land(x,y,yaw,pitch,period,eye=1.655){
        const pose={x,y,yaw,pitch};
        if(!district.w.land(pose,eye))return null;
        if(view.time!==period)light(period);
        view.frame=0;
        district.updateInstances(x,y,view.range);
        await district.refresh(x,y,view.range,()=>{});
        for(let i=0;i<5||district.busy.size;i++)await new Promise(requestAnimationFrame);
        return [...state.slice(0,5)];
      },
      async settle(x,y){
        district.updateInstances(x,y,view.range);
        await district.refresh(x,y,view.range,()=>{});
        for(let i=0;i<3||district.busy.size;i++)await new Promise(requestAnimationFrame);
      },
      stats(){
        const samples=this.samples;
        this.samples=[];
        const {quality,range,reflections}=view;
        return {samples,quality,range,reflections,backend:canvas.dataset.backend,readyMs,width:canvas.width,height:canvas.height};
      },
      get controller(){return district.w},
      get aircraft(){return drone},
      get pose(){return [...state.slice(0,5)]}
    };`);
  replace('src/ui/main.js','    view.draw(pose, district, drone);',`
    const info=view.renderer.info;
    info.reset();
    view.draw(pose, district, drone);
    if(field.samples.length<15000)field.samples.push([time,info.render.drawCalls,info.render.triangles,district.cells.size,district.busy.size,x,y,performance.now()]);`);
  const {web}=await import(pathToFileURL(join(dir,'tools/web.js')));
  await web();
  const result=spawnSync(process.execPath,['tests/performance.mjs',...process.argv.slice(2)],{
    stdio:'inherit',cwd:dir,env:{...process.env,EVIDENCE:evidence,VIEWS:'zone=Campus&stop=172',GAME:join(dir,'UofT Campus 3D.html')}});
  if(result.error)throw result.error;
  process.exitCode=result.status??1;
}finally{process.chdir(root);fs.rmSync(dir,{recursive:true,force:true,maxRetries:4});}
