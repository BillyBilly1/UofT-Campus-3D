// Run with the game's assembled collision packets. A rejected walk must
// not mask a second fault on the other side of the street.
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const base='.',dir='.cache',failures=[];
const plan=fs.mkdtempSync(dir+'/motion-');
const trace=plan+'/trace',side=dir+'/road-frontages',sideTrace=side+'.poses';
function run(name,...args){
  const file=fileURLToPath(new URL('./'+name+'.js',import.meta.url));
  const p=spawnSync(process.execPath,[file,...args],{stdio:'inherit'});
  if(p.error)throw p.error;
  if(p.signal)throw Error('Road '+name+' stopped by '+p.signal);
  if(p.status!==0)failures.push(name);
}
try{
  run('cameras',plan);
  if(failures.length)throw Error('Cannot derive road station list');
  run('walk',base,plan,dir+'/road-walk.json',trace,'--entrances');
  if(!fs.existsSync(trace)||!fs.existsSync(trace+'.f32'))throw Error('Incomplete street walk');
  run('clearance',base,'--packets',trace,dir+'/road-clearance.json');
  // Always retire the preceding side trace. A worker that fails before
  // writing its header must not pair evidence from two world versions.
  for(const path of [side+'.json',sideTrace,sideTrace+'.f32'])fs.rmSync(path,{force:true});
  run('frontages',base,'--packets',trace,side+'.json','all');
  if(!fs.existsSync(side+'.json')||!fs.existsSync(sideTrace)||!fs.existsSync(sideTrace+'.f32'))
    throw Error('Incomplete frontage walk');
  run('depressions',base,dir+'/road-depressions.json',trace,sideTrace);
  if(failures.length)throw Error('Road '+failures.join(', ')+' failed, inspect '+dir+'/road-*.json');
}finally{
  fs.rmSync(plan,{recursive:true,force:true});
}
