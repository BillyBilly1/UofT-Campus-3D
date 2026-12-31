import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
export async function gallery({ evaluate, send }) {
  if (process.env.HERITAGE_QA) {
    for (const [phase, count] of [
      [3, 6],
      [4, 5],
      [5, 4],
    ]) {
      const dir = 'qa/heritage-' + phase + '/';
      const url = pathToFileURL(dir + 'index.html').href;
      await send('Page.navigate', { url });
      for (let i = 0; i < 80; i++) {
        if (await evaluate('location.href===' + JSON.stringify(url) + '&&document.querySelector("nav button")!=null'))
          break;
        await delay(100);
      }
      assert.equal(await evaluate('document.querySelectorAll("nav button").length'), count);
      for (let i = 0; i < count; i++) {
        for (const target of ['nav.children[' + i + ']', 'strip.lastElementChild']) {
          const valid = await evaluate(`(async()=>{
            ${target}.click();
            await new Promise(resolve=>setTimeout(resolve,100));
            const m=groups[${i}], j=${target.startsWith('nav') ? 'm.first-1' : 'm.shots.length-1'};
            if (location.hash!=='#'+m.key+'/'+(j+1)||index!==j||!$('#go').href.endsWith('stop='+m.stop)) return false;
            for(const img of document.querySelectorAll('#view img')){
              await img.decode();
              if(img.naturalWidth!==1694||img.naturalHeight!==935||!img.src.endsWith(img.id+'/'+m.shots[j][0]))return false;
            }
            return true;
          })()`);
          assert(valid, dir + target);
          if (i === 0 && target.startsWith('nav')) {
            const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
            writeFileSync(dir + 'gallery.jpg', Buffer.from(shot.data, 'base64'));
          }
        }
      }
      assert(
        await evaluate(`(()=>{
        $('[data-mode=swipe]').click();slider.value=37;slider.dispatchEvent(new Event('input'));
        if(slider.hidden||view.style.getPropertyValue('--pos')!=='37%')return false;
        $('[data-mode=current]').click();
        return slider.hidden&&view.className==='current';
      })()`),
      );
      console.log(dir, count, 'galleries passed');
    }
    return;
  }
  await send('Page.navigate', { url: pathToFileURL('qa/upgrade/index.html').href });
  for (let i = 0; i < 80; i++) {
    if (await evaluate('document.getElementById("stop")?.options.length>0')) break;
    await delay(100);
  }
  const n = await evaluate('menu.options.length');
  assert(n >= 47);
  const check = async () => {
    await evaluate('Promise.all([by("older").decode(),by("newer").decode()]).then(()=>true)');
    assert(await evaluate('by("older").naturalWidth===by("newer").naturalWidth && by("older").naturalWidth>=1280'));
  };
  await check();
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync('qa/upgrade/gallery.png', Buffer.from(shot.data, 'base64'));
  for (const zone of ['Campus', 'Chinatown'])
    for (const period of [0, 1, 2]) {
      const title = await evaluate(
        '(()=>{by("zone").value="' +
          zone +
          '";by("time").value="' +
          period +
          '";filter();by("next").click();by("old").click();by("both").click();by("split").value=21;by("split").dispatchEvent(new Event("input"));return by("title").textContent;})()',
      );
      assert(title.includes(zone === 'Campus' ? '校园' : '唐人街'));
      assert.equal(await evaluate('by("view").style.getPropertyValue("--part")'), '21%');
      await check();
      console.log(title);
    }
}
