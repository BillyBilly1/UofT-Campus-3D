import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {driver} from './tour.mjs';
import {marketBase} from '../src/simulation/spadina-origin.js';
export async function verifyCity({send,evaluate,query}) {
  await evaluate('('+driver+')()');
  const legacy=query.includes('Chinatown');
  const arrival=await evaluate('field.inspect()');
  const start=legacy?marketBase+21:108;
  assert.equal(arrival.zone,'Campus');
  assert.equal(arrival.stop,start);
  const moves=await evaluate(`(async()=>{
    const el=id=>document.getElementById(id), data=el('street').dataset;
    const settle=async()=>{
      for(let i=0;i<1800;i++){
        await new Promise(requestAnimationFrame);
        if(data.ready==='true')return field.inspect();
      }
      throw Error('Arrival timeout');
    };
    const old=el('street');
    field.tap('Tab');
    const bookmark=await settle();
    field.tap('Tab');
    const back=await settle();
    const north=await field.goto('Campus',544);
    field.tap('KeyM');
    for(let i=0;i<360&&!el('panel').open;i++)await new Promise(requestAnimationFrame);
    const goal=el('goal');
    goal.value='M600';goal.dispatchEvent(new Event('input'));
    return {bookmark,back,north,length:el('length').textContent,enabled:!el('go').disabled,
      sameScene:old===el('street')&&!performance.getEntriesByType('resource').some(x=>x.name.includes('/data/Chinatown/'))};
  })()`);
  assert.equal(moves.bookmark.stop,legacy?45:marketBase+21);
  assert.equal(moves.back.stop,legacy?marketBase+21:45);
  assert(moves.enabled && moves.length && moves.sameScene,JSON.stringify(moves));
  const root=process.env.EVIDENCE;
  if(root){
    mkdirSync(root,{recursive:true});
    const {data}=await send('Page.captureScreenshot',{format:'png'});
    writeFileSync(root+'/map-'+start+'.png',Buffer.from(data,'base64'));
  }
  const trip=await evaluate(`(async()=>{
    document.querySelector('#go').click();
    for(let i=0;i<16;i++)await new Promise(requestAnimationFrame);
    const walking=document.getElementById('street').dataset.walking;
    field.tap('KeyW');
    const south=await field.goto('Chinatown',53);
    const campus=await field.goto('Campus',108);
    return {walking,south,campus};
  })()`);
  assert.equal(trip.walking,'true');
  assert.equal(trip.south.stop,600);
  assert.equal(trip.campus.stop,108);
  console.log(arrival.backend, query, start, moves.length, trip.south.zone, '→',trip.campus.zone);
}
