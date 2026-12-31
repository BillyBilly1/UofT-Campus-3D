import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
export async function checkSurvey({ evaluate, send }) {
  const url = pathToFileURL(
    process.argv.includes('--draft') ? 'qa/upgrade/survey-preview.html' : 'qa/upgrade/survey.html',
  ).href;
  await send('Page.navigate', { url: url + '#Ca-109/0' });
  for (let i = 0; i < 100; i++) {
    if (await evaluate(`typeof catalogue !== "undefined" &&
      document.querySelectorAll("#results button").length === catalogue.filter(r=>r.zone==="Campus").length`)) break;
    await delay(90);
  }
  const check = async (stop, period, mobile = false) => {
    const data = await evaluate(`(async()=>{
      await el('photo').decode();
      return {url:el('open').href, current:el('photo').src,width:el('photo').naturalWidth,found:filtered.length, overflow:document.body.scrollWidth>innerWidth+1};
    })()`);
    assert(data.current.endsWith('/' + stop + '-' + period + '.png'));
    assert.equal(data.width, 1694);
    assert.equal(+new URL(data.url).searchParams.get('period'), period);
    assert(!data.overflow, 'Overflow ' + (mobile ? 'mobile' : 'desktop'));
    console.log(stop, period, data.found, data.url);
    return data.url;
  };
  await check('Ca-109', 0);
  if (!process.argv.includes('--draft')) {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync('qa/upgrade/survey.png', Buffer.from(shot.data, 'base64'));
  }
  await evaluate('el("next").click();times[2].click()');
  await check('Ca-110', 2);
  await evaluate('el("zone").value="Chinatown";el("zone").onchange();el("prev").click()');
  await check('Ch-038', 2);
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await evaluate('el("find").value="M25"; el("find").oninput();times[1].click()');
  const target = await check('Ch-025', 1, true);
  assert.equal(await evaluate('filtered.length'), 1);
  await evaluate('el("find").value="non-existent";el("find").oninput()');
  assert.equal(await evaluate('filtered.length'), 0);
  await evaluate('el("find").value="";el("find").oninput();document.querySelector("circle").onclick()');
  await check('Ch-001', 1, true);
  const pose = await evaluate('catalogue.find(r=>r.name==="Ch-025").frames[1].camera');
  await send('Page.navigate', { url: target });
  for (let i = 0; i < 300; i++) {
    if (await evaluate('document.querySelector("#street")?.dataset.ready==="true"')) break;
    await delay(100);
  }
  await delay(570);
  const live = await evaluate('document.getElementById("street").dataset.location.split(",").map(Number)');
  const errors = pose.map((p, i) => (i === 3 ? Math.abs(((live[i] - p + 540) % 360) - 180) : Math.abs(live[i] - p)));
  console.log({ pose, live, errors });
  assert(errors.every((n) => n < 0.01));
  const zh = await evaluate("document.documentElement.lang === 'zh-CN'");
  assert.equal(await evaluate('document.getElementById("light").textContent'), zh ? '斜阳' : 'Sunset');
}
