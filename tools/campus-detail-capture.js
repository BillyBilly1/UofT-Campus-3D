// Capture both passes in the actual offline renderer. GAME can point
// to a prior build with its own data/ directory for registered pairs.
// EVIDENCE=qa/campus-detail/afterHD node tools/campus-detail-capture.js
import { spawnSync } from 'node:child_process';
import { openSync, closeSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { campusDetail, detailLens } from '../tests/campus-detail-views.mjs';

const output = process.env.EVIDENCE || 'qa/campus-detail/afterHD';
const filter = new RegExp(process.env.SHOTS || '.');
const names = (process.env.BUILDINGS || Object.keys(campusDetail).join(',')).split(',');
const backend = process.argv.includes('--webgl')?'WebGL':'WebGPU';
mkdirSync(output,{recursive:true});
let total=0;
for(const kind of ['portrait','drone','tripod']){
  const mode=kind==='drone'?'drone':'tripod';
  const labels=[];
  const groups=names.filter(name=>{
    const list=campusDetail[name];
    assert(list,'Unknown name '+name);
    if((kind==='portrait')!==(name==='hoskinPortrait'))return false;
    const mark=labels.length;
    list.forEach((q,i)=>{
      const label=name+'-'+String(i+1).padStart(2,'0');
      const station=typeof q==='number'?list[q]:q;
      if(filter.test(label)&&detailLens(station[2])===mode)labels.push(label);
    });
    return labels.length>mark;
  });
  if(!labels.length)continue;
  console.log(output,kind,labels.length,'frames');
  const path=join(output,kind+'.log');
  const fd=openSync(path,'w');
  const run=spawnSync(process.execPath,[
    'tests/performance.mjs','--architecture-photos',...(backend==='WebGL'?['--webgl']:[])
  ],{
    env:{ ...process.env, ARCH_QUALITY:'high', CAMPUS_CAMERA:mode, BUILDINGS:groups.join(','), EVIDENCE:output },
    stdio:['ignore',fd,fd]
  });
  closeSync(fd);
  const report=readFileSync(path,'utf8');
  if(run.status!==0||!report.includes('Offline checks passed'))throw Error(report.slice(-1500));
  for(const label of labels){
    assert(report.includes(label+' '+backend),label+' did not render on '+backend);
    assert(statSync(join(output,label+'.jpg')).size>2048,label+' is empty');
  }
  total+=labels.length;
}
assert(total>0,'No matching views');
console.log(total,'offline screenshots checked');
