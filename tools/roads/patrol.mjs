// From the project root with TORONTO_CHROME set. Run a linked-world sweep
// in short browser sessions, resuming only backed and validated exposures.
// node tools/roads/patrol.mjs game.html cameras.json evidence [--webgl] [--verify]
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {identifyWorld} from '../../tests/road-sweep.mjs';
import {cameraStatus,compare} from './patrol-record.js';
const args=process.argv.slice(2);
if(args.length<3)throw Error('Expected game path, views JSON and evidence directory');
const [game,plan,dir]=args.slice(0,3).map(x=>resolve(x));
const flag=k=>args.includes('--'+k);
const count=Number(process.env.ROAD_BATCH??640),deadline=Number(process.env.ROAD_UNTIL??Infinity);
assert(Number.isInteger(count)&&count>0&&count<=5000&&deadline>0);
const retry=3;
fs.mkdirSync(dir,{recursive:true});
const file=n=>join(dir,n),text=p=>fs.readFileSync(p,'utf8');
const hash=a=>createHash('sha256').update(a).digest('hex');
const jpg=a=>file(a+'.jpg'),journal=file('log.jsonl'),events=file('runs.jsonl');
const append=o=>fs.appendFileSync(events,JSON.stringify({at:new Date().toISOString(),...o})+'\n');
const program={GAME:game,EVIDENCE:dir,QUAD_VIEWS:file('batch.json'),ARCH_QUALITY:'high',
  SURVEY_FAST:'1',ROAD_PATROL:'1',ROAD_SWEEP:'1',ROAD_LINKED:'1',RESUME:'',SHOTS:'.',VIEWS:''};
Object.assign(process.env,program);
const world=identifyWorld(game,dir,'Campus'),settings=JSON.parse(text(file('world.json')));
const bytes=fs.readFileSync(plan),views=JSON.parse(bytes);
const names=Object.entries(views).sort(compare).map(([key,q])=>{
  assert(/^[a-zA-Z0-9_-]+$/.test(key)&&[6,7].includes(q.length)&&q.every(Number.isFinite),key);
  return key;
});
assert(names.length>0);
const limits={world,cameras:hash(bytes),count:names.length};
const seal=file('plan.json');
if(fs.existsSync(seal))assert.deepEqual(JSON.parse(text(seal)),limits,'Cannot change a plan mid-patrol');
else fs.writeFileSync(seal,JSON.stringify(limits)+'\n',{flag:'wx'});
const records=new Map(),verified=new Map(),reasons=new Map(),attempts=new Map();
let offset=0;
function consume(){
  if(!fs.existsSync(journal))return;
  const size=fs.statSync(journal).size;
  assert(size>=offset,'Patrol journal was truncated');
  if(size===offset)return;
  const more=Buffer.alloc(size-offset),fd=fs.openSync(journal,'r');
  try{
    let read=0;
    while(read<more.length){
      const n=fs.readSync(fd,more,read,more.length-read,offset+read);
      assert(n>0);read+=n;
    }
  } finally{fs.closeSync(fd);}
  assert(more.at(-1)===10,'Partial patrol record. Preserve and review the log before resuming.');
  offset=size;
  const keys=new Set();
  for(const line of more.toString('utf8').split('\n').filter(Boolean)){
    const row=JSON.parse(line),key=row.name;
    assert(Object.hasOwn(views,key)&&row.world===world,'Unexpected exposure '+key);
    records.set(key,row);
    keys.add(key);
  }
  for(const key of keys){
    const row=records.get(key),path=jpg(key),data=fs.existsSync(path)?fs.readFileSync(path):null;
    const status=cameraStatus(row,views[key],settings,data);
    if(status==='ok'){
      verified.set(key,hash(data));reasons.delete(key);
    }else{
      verified.delete(key);reasons.set(key,status);
    }
  }
}
function stats(){
  const repeated=[],seen=new Map(),categories={};
  for(const [key,digest]of verified){
    const mode=key.split('-')[0];categories[mode]=(categories[mode]??0)+1;
    if(seen.has(digest))repeated.push([seen.get(digest),key]);
    else seen.set(digest,key);
  }
  const missing=names.filter(n=>!verified.has(n));
  const summary={...limits,verified:verified.size,categories,missing:missing.length,duplicates:repeated.length};
  fs.writeFileSync(file('check.json'),JSON.stringify({...summary,repeated,
    pending:missing.map(key=>[key,reasons.get(key)??'missing',views[key]])})+'\n');
  fs.writeFileSync(file('frames.sha256'),Array.from(verified,([key,digest])=>digest+'  '+key+'.jpg\n').join(''));
  console.log(summary);
  return !missing.length;
}
consume();
console.log('Patrol',limits,'verified',verified.size);
const stop=()=>Date.now()>=deadline||process.env.ROAD_STOP&&fs.existsSync(process.env.ROAD_STOP);
let pending=names.filter(n=>!verified.has(n)),idle=0;
if(!flag('verify'))while(pending.length&&!stop()){
  const keys=pending.splice(0,count),start=Date.now();
  fs.writeFileSync(program.QUAD_VIEWS,JSON.stringify(Object.fromEntries(keys.map(k=>[k,views[k]]))));
  const fd=fs.openSync(file('chrome.log'),'a');
  let p;
  try{
    p=spawnSync(process.execPath,['tests/performance.mjs','--quad',...(flag('webgl')?['--webgl']:[])],
      {env:process.env,stdio:['ignore',fd,fd]});
  }finally{fs.closeSync(fd);}
  if(p.error)throw p.error;
  consume();
  const failed=keys.filter(k=>!verified.has(k));
  for(const k of failed){
    const n=(attempts.get(k)??0)+1;attempts.set(k,n);
    if(n<retry)pending.push(k);
  }
  const batch={first:keys[0],last:keys.at(-1),requested:keys.length,received:keys.length-failed.length,
    code:p.status,signal:p.signal,completed:verified.size,total:names.length,ms:Date.now()-start};
  append(batch);console.log(JSON.stringify(batch));
  idle=batch.received?0:idle+1;
  if(idle>=retry||flag('once'))break;
}
if(!stats())process.exitCode=2;
