import fs from 'node:fs';
import { cpus, totalmem, release } from 'node:os';
import { axisAt } from '../src/simulation/campus/bloor-road.js';
import { profile } from '../src/simulation/campus/yonge-profile.js';
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
const p95=a=>a.slice().sort((x,y)=>x-y)[Math.floor(.95*a.length)];
const round=a=>Math.round(a*10)/10;
export async function meter({send,evaluate,delay,rss,peak,out}) {
  const results=[], raw=[];
  const version=(await send('Browser.getVersion')).product;
  const {samples:unused,...settings}=await evaluate('field.stats()');
  console.log(settings);
  const hardware={version,cpu:cpus()[0].model,memoryGiB:Math.round(totalmem()/2**30),os:process.platform+' '+release()};
  const key=(code,down)=>evaluate('window.dispatchEvent(new KeyboardEvent("'+(down?'keydown':'keyup')+'",{code:"'+code+'"}))');
  const bloor=[['Bathurst',-543,0,0],['Annex',-372,0,0],['Spadina',91,0,0],
    ['ROM',829,0,0],['Mink Mile',1127,0,1],['Bay',1354,180,0],['Yonge',1587,180,2]];
  // YONGE_METER=1 node tests/bloor-camera.mjs --meter
  const yonge=[
    ['Summerhill',1850,-90,0],['Rosedale',1396,17,0],['Bloor',647,-80,0],
    ['Wellesley',17,-41,0],['College',-393,-130,0],['TMU',-857,4,1],
    ['Eaton',-1024,153,0],['Sankofa',-1024,37,2],['Rain',-1024,37,2],['Queen',-1425,-95,2],
  ].map(([name,y,dir,t])=>[name,profile(y)[0],dir,t,y]);
  // One continuous forward walk through the dusk shopfronts. The point probes
  // below retain their own turn and reset, so report this run separately.
  const long=process.argv.includes('--sustained')&&!process.env.YONGE_METER;
  const probes=long?[['Mink Mile eastbound',1052,0,1]]:process.env.YONGE_METER?yonge:bloor;
  for(const [street,x,dir,t,y] of probes){
    if(street==='Rain'){
      const rain=await evaluate('document.getElementById("rain").click(),document.getElementById("rain").getAttribute("aria-pressed")');
      if(rain!=='true')throw Error('failed to enable rain');
      await delay(1700);
    }
    if(!await evaluate('field.land('+[x,y??axisAt(x),dir,4,t].join(',')+')'))throw Error(street);
    await delay(650);
    await evaluate('field.stats()');
    let maxRSS=rss();
    const start=performance.now();
    await key('KeyW',true);
    for(let i=0;long?performance.now()-start<60000:i<10;i++){
      await delay(425);
      maxRSS=Math.max(maxRSS,rss());
      if(!long&&i===2)await key('ArrowLeft',true);
      if(!long&&i===4)await key('ArrowLeft',false);
    }
    await key('KeyW',false);
    const{samples}=await evaluate('field.stats()');
    const wall=performance.now()-start;
    const heap=await send('Runtime.getHeapUsage');
    const ms=samples.slice(1).map(([time],i)=>time-samples[i][0]);
    if(!ms.length)throw Error('No frame measurement');
    const metric=(i)=>samples.map(a=>a[i]);
    // Cross-check the rAF clock with submission times from that same tab.
    // The Node sampler includes a process probe before W, and the tab may
    // already have produced frames since stats() cleared its last interval.
    const browserMs=samples.at(-1)[7]-samples[0][7];
    if(!(browserMs>0))throw Error('No submission time range');
    const row={street,t,frames:ms.length,wallFPS:round(1000*ms.length/browserMs),probeMs:round(wall),browserMs:round(browserMs),fps:round(1000/avg(ms)),p95ms:round(p95(ms)),maxMs:round(Math.max(...ms)),
      calls:Math.round(avg(metric(1))),triangles:Math.round(avg(metric(2))),maxCells:Math.max(...metric(3)),
      rssMiB:maxRSS,heapMiB:round(heap.usedSize/2**20),backingMiB:round(heap.backingStorageSize/2**20)};
    raw.push({street,samples});
    console.log(row);
    results.push(row);
    fs.writeFileSync(out+'/performance.json',JSON.stringify({hardware,settings,loadPeakMiB:peak,results},null,2));
    fs.writeFileSync(out+'/timings.json',JSON.stringify(raw));
  }
}
