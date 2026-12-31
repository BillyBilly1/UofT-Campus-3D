import {marketBase,cityCamera} from '../src/simulation/spadina-origin.js';
// Run through the same picker, input events and streaming wait as a player.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { driver } from './tour.mjs';
import { setArchitectureQuality } from './heritage-camera.mjs';
import { spadinaBase as a } from '../src/simulation/campus/locations.js';
import { spadinaBase as h } from '../src/simulation/chinatown/locations.js';
import { northStops, southStops } from '../src/simulation/spadina.js';

export async function capture({ send, evaluate }) {
  await evaluate('(' + driver + ')()');
  const quality = await setArchitectureQuality(evaluate);
  const root = process.env.EVIDENCE || 'qa/spadina';
  mkdirSync(root, { recursive: true });
  const shots = [];
  const views = [
    ...northStops.map((_, i) => [a + i + 1, 0]),
    [a + 11, 1],
    [a + 12, 2],
    [a + 14, 1],
    ...southStops.map((_, i) => [-h - i - 1, 0]),
    [-h - 4, 1],
    [-h - 5, 2],
    [-h - 13, 2],
    [a + 11, 0, 180, 3],
    [a + 16, 0, 95, 5],
    [a + 12, 0, 132, 9],
    [a + 6, 0, 180, 4],
    [-h - 9, 0, 168, 6],
    [-h - 15, 0, -97, 5],
    [-h - 7, 0, -104, 5],
    [-h - 10, 0, -152, 11],
    [-h - 13, 0, 98, 6],
  ];
  for (const [id, time, angle, pitch] of views) {
    if (process.env.CAMERA_ZONE && process.env.CAMERA_ZONE !== (id < 0 ? 'Chinatown' : 'Campus')) continue;
    if (process.env.STOPS && !process.env.STOPS.split(',').map(Number).includes(id)) continue;
    const zone = id < 0 ? 'Chinatown' : 'Campus',
      code = (id < 0 ? 'H' : 'A') + Math.abs(id);
    const info = await evaluate('field.goto("' + zone + '",' + Math.abs(id) + ')');
    if (!info || info.stop !== (id<0?marketBase-id:id)) throw Error('Failed to reach ' + code + ' ' + JSON.stringify(info));
    const turn = await evaluate(
      'field.turn(' +
        [angle === undefined ? 0 : angle - info.pose[3], pitch === undefined ? 0 : pitch - info.pose[4], time, 22] +
        ')',
    );
    if (!turn || turn.zone !== 'Campus' || turn.stop !== (id<0?marketBase-id:id)) throw Error('Camera moved ' + code);
    await delay(900);
    const file = code + '-' + time + (angle === undefined ? '' : '-side') + '.jpg';
    const frame = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    writeFileSync(join(root, file), Buffer.from(frame.data, 'base64'));
    shots.push({
      file,
      quality,
      zone,
      code: 'M' + Math.abs(id),
      label: info.expected,
      pose: turn.pose,
      period: turn.period,
      backend: turn.backend,
    });
    console.log(file, turn.period, turn.pose);
    writeFileSync(join(root, 'views.json'), JSON.stringify(shots, null, 2));
  }
  if (process.env.STOPS) return;
  for (const [zone, stop, target] of [
    ['Campus', a + 11, 'Castle Hill'],
    ['Chinatown', h + 5, 'Queen Street West'],
  ]) {
    if (process.env.CAMERA_ZONE && process.env.CAMERA_ZONE !== zone) continue;
    const result = await evaluate('field.goto("' + zone + '",' + stop + ')');
    if (!result || result.zone !== 'Campus') throw Error('Map travel failed');
    const route = await evaluate(`(async()=>{
      field.tap('KeyM');
      for(let i=0;i<120&&!document.getElementById('panel').open;i++)
        await new Promise(requestAnimationFrame);
      const input=document.getElementById('goal');
      input.value=${JSON.stringify(target)};
      input.dispatchEvent(new Event('input'));
      return {enabled:!document.getElementById('go').disabled,
        text:document.getElementById('length').textContent};
    })()`);
    if (!route?.enabled) throw Error(target + ' ' + JSON.stringify(route));
    await delay(350);
    const map = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
    writeFileSync(join(root, zone + '-map.jpg'), Buffer.from(map.data, 'base64'));
    console.log(zone, route.text);
    await evaluate("document.querySelector('.close').click()");
  }

  // Separate the aerial inspection from real walking poses. Launch the
  // drone so that the game also streams its long-distance ground plane.
  const { capture: aerial } = await import('./quad-camera.mjs');
  const blocks = JSON.parse(readFileSync(new URL('./spadina-overview.json', import.meta.url), 'utf8'));
  for (const [zone, stop] of [
    ['Campus', a + 11],
    ['Chinatown', h + 5],
  ]) {
    if (process.env.CAMERA_ZONE && process.env.CAMERA_ZONE !== zone) continue;
    const info = await evaluate('field.goto("' + zone + '",' + stop + ')');
    if (info.zone !== 'Campus') throw Error('Inspection zone ' + zone);
    const shots=zone==='Campus'?blocks[zone]:Object.fromEntries(Object.entries(blocks[zone]).map(([name,p])=>[name,cityCamera(p)]));
    await aerial({send,evaluate,zone:'Campus',shots});
    await evaluate(`(async()=>{
      window.tripod=null;
      const d=document.querySelector('#drone');
      if(d.getAttribute('aria-pressed')==='true') d.click();
      for(let i=0;i<240&&document.querySelector('#street').dataset.flight;i++)
        await new Promise(requestAnimationFrame);
    })()`);
  }
}
