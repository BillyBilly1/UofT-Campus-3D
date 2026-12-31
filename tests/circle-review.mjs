// Offline regression for the draggable review and direct game links.
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export async function review({ send, evaluate }) {
  await send('Page.navigate', { url: pathToFileURL('qa/circle/index.html').href + '#m177' });
  for (let n = 0; n < 90; n++) {
    if (await evaluate('document.querySelectorAll("#sites button").length>0')) break;
    await delay(100);
  }
  const count = await evaluate('document.querySelectorAll("#sites button").length');
  assert(count >= 45);
  for (let i = 0; i < count; i++) {
    const ok = await evaluate(`(async()=>{
      document.querySelectorAll('#sites button')[${i}].click();
      const a=data[${i}];
      const images=a.before?[el('old'),el('current')]:[el('current')];
      await Promise.all(images.map(img=>img.decode()));
      if (!images.every(img=>img.naturalWidth>1200 && img.naturalHeight>720))return false;
      const url=new URL(el('open').href);
      if(url.protocol!=='file:' || +url.searchParams.get('stop')!==a.stop || location.hash!=='#'+a.id)return false;
      if(el('sources').querySelectorAll('a').length!==a.links.length)return false;
      if(!a.before) return el('ratio').hidden&&el('old').hidden;
      el('before').click();
      if(!el('r').hidden || el('l').hidden)return false;
      el('after').click();
      if(!el('l').hidden || el('r').hidden)return false;
      el('both').click();
      el('ratio').value=31;
      el('ratio').dispatchEvent(new Event('input'));
      return el('photo').style.getPropertyValue('--pos')==='31%' && !el('split').hidden;
    })()`);
    assert(ok, 'View ' + i);
    if (i === 0) {
      assert(await evaluate("el('sources').getBoundingClientRect().bottom<innerHeight"));
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync('qa/circle/gallery.png', Buffer.from(shot.data, 'base64'));
    }
  }
  assert(await evaluate("el('next').click(); location.hash==='#m177'"));
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert(await evaluate("el('photo').clientWidth>340 && document.documentElement.scrollWidth<=390"));
  console.log(count + ' review locations with offline images and game links OK');
}
