// Offline evidence must belong to the same built world across restarts.
// Hash the delivered packets, not the source tree. This also detects a
// partial rebuild while resuming a patrol on a different day.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';
export function identifyWorld(game, evidence, zone) {
  const hash=createHash('sha256');
  const add=(name)=>{
    const b=readFileSync(join(dirname(game),name));
    hash.update(name+' '+b.length+'\n').update(b);
  };
  hash.update(readFileSync(game));
  add('data/walk.js');
  // Linked mode uses the catalogue to draw the neighbouring district,
  // including the sources on the far side of a join.
  if(process.env.ROAD_LINKED==='1'){
    add('data/catalogue.js');
    const other='data/'+(zone==='Campus'?'Chinatown':'Campus');
    for(const f of readdirSync(join(dirname(game),other)).filter(s=>s.endsWith('.js')).sort())add(other+'/'+f);
  }
  const dir='data/'+zone;
  for(const f of readdirSync(join(dirname(game),dir)).filter(s=>s.endsWith('.js')).sort())add(dir+'/'+f);
  const id=hash.digest('hex'), file=join(evidence,'world.json');
  const settings={id,zone,sweep:process.env.ROAD_SWEEP==='1',high:process.env.ARCH_QUALITY==='high',
    webgl:process.argv.includes('--webgl')};
  if(process.env.ROAD_LINKED==='1')settings.linked=true;
  if(existsSync(file))assert.deepEqual(settings,JSON.parse(readFileSync(file)),'World or capture settings changed. Start a new evidence directory.');
  else writeFileSync(file,JSON.stringify(settings,null,2)+'\n',{flag:'wx'});
  return id;
}
