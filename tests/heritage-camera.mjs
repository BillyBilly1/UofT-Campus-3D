// A conditional CDP breakpoint pins the *rendered* camera in the running offline game.
// It never changes the player or its navigation map. Walks and flight tests run separately.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { campusDetail, detailLens } from './campus-detail-views.mjs';
import { utsgViews } from './utsg-views.mjs';
import { views } from './heritage-views.mjs';

export async function setArchitectureQuality(evaluate) {
  if (process.env.ARCH_QUALITY === 'high') {
    return evaluate(`(async()=>{
      const quality=document.querySelector('#quality');
      const high=()=>/High|精细/.test(quality.textContent);
      for(let j=0;j<3&&!high();j++) quality.click();
      if(!high())throw Error('High quality unavailable');
      const mirror=document.querySelector('#mirror');
      if(!/on$|开启/.test(mirror.textContent))mirror.click();
      if(!/on$|开启/.test(mirror.textContent))throw Error('Reflections unavailable');
      await new Promise(resolve=>setTimeout(resolve,1600));
      return [quality.textContent,mirror.textContent];
    })()`);
  }
  return evaluate('[document.querySelector(\'#quality\').textContent,document.querySelector(\'#mirror\').textContent]');
}

export async function photograph({ send, evaluate }) {
  const dir = process.env.EVIDENCE;
  const script = readFileSync(join(dirname(process.env.GAME || 'UofT Campus 3D.html'), 'data/walk.js'), 'utf8');
  const lineNumber = script.split('\n').findIndex((s) => s.includes('if (drone) canvas.dataset.flight'));
  if (lineNumber < 0) throw Error('Camera update not found');
  // The skyline terrain is attached by the real flight controls. A
  // raised walking camera alone shows sky behind the distant roofs.
  const mode = process.env.CAMPUS_CAMERA;
  const flight = mode === 'drone';
  await setArchitectureQuality(evaluate);
  if (flight) {
    await evaluate(`(async () => {
      document.querySelector('#drone').click();
      document.querySelector('#skip').click();
      const start = performance.now();
      while (document.querySelector('#street').dataset.flight !== 'fly') {
        if (performance.now() - start > 18000) throw Error('Missing flight camera');
        await new Promise(requestAnimationFrame);
      }
    })()`);
  }
  await send('Debugger.enable');
  const bp = await send('Debugger.setBreakpointByUrl', {
    urlRegex: '/data/walk[.]js',
    lineNumber,
    condition: `(window.tripod && (
      Object.assign(pose,window.tripod),
      drone && (drone.position.set(pose[0],pose[1],pose[2]),drone.yaw=pose[3],drone.pitch=pose[4]),
      window.photoDistrict=district,
      window.framesAtPose++
    ),false)`,
  });
  if (!bp.locations.length) throw Error('Could not locate the renderer');
  await evaluate(
    `if(!document.querySelector('#hud').hidden)window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyI'}))`,
  );
  const filter = new RegExp(process.env.SHOTS || '.');
  for (const name of process.env.BUILDINGS.split(',')) {
    const list = utsgViews[name] ?? views[name] ?? campusDetail[name];
    if (!list) throw Error('Unknown camera group '+name);
    for (const [index, q] of list.entries()) {
      const label = name + '-' + String(index + 1).padStart(2, '0');
      if (!filter.test(label)) continue;
      const [x, y, z, a, b, c] = typeof q === 'number' ? list[q] : q;
      if (mode && mode !== detailLens(z)) continue;
      const pose = [
        x,
        y,
        z,
        (Math.atan2(b - y, a - x) * 180) / Math.PI,
        (Math.atan2(c - z, Math.hypot(a - x, b - y)) * 180) / Math.PI,
      ];
      const period = index === 10 ? 1 : index === 11 ? 2 : 0;
      const actual = await evaluate(`(async()=>{
        const el=document.getElementById('light');
        const goal=(document.documentElement.lang==='zh-CN'?['日间','斜阳','夜间']:['Day','Sunset','Night'])[${period}];
        for(let i=0;i<3 && el.textContent!==goal;i++)el.click();
        if(el.textContent!==goal)throw Error(el.textContent+' != '+goal);
        window.tripod=${JSON.stringify(pose)};window.framesAtPose=0;
        const start=performance.now();
        do {
          await new Promise(requestAnimationFrame);
          if(performance.now()-start>20000)throw Error('No frames');
        } while(window.framesAtPose<32 || performance.now()-start<660 ||
          window.photoDistrict.tiles.some(tile => tile.distance <= window.photoDistrict.range+26 &&
            !window.photoDistrict.cells.has(tile.key)));
        const d=document.querySelector('#street').dataset;
        return [d.backend,d.location,el.textContent]
      })()`);
      if (actual[1].split(',').some((v, i) => Math.abs(v - pose[i]) > 0.002))
        throw Error(JSON.stringify({ pose, actual }));
      const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
      writeFileSync(join(dir, label + '.jpg'), Buffer.from(shot.data, 'base64'));
      console.log(label, ...actual, flight ? 'drone' : 'tripod');
    }
  }
  await send('Debugger.disable');
}
