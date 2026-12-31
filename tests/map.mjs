import { writeFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { list as campusStops } from '../src/simulation/campus/locations.js';
import {marketBase,cityPosition} from '../src/simulation/spadina-origin.js';

// Run inside the offline page. Include text painted on the map, tooltips,
// accessible names and suggestions, which innerText alone cannot see.
function switchLanguage() {
  const before = document.documentElement.lang;
  const panel = document.getElementById('panel');
  const ctx = document.getElementById('plan').getContext('2d');
  const labels = [];
  const fill = ctx.fillText;
  ctx.fillText = function (text, ...args) {
    labels.push(text);
    fill.call(this, text, ...args);
  };
  try {
    document.getElementById(panel.open ? 'panelLanguage' : 'language').click();
  } finally {
    delete ctx.fillText;
  }
  const lang = document.documentElement.lang;
  if (lang === before || !['zh-CN', 'en'].includes(lang)) throw Error('Language did not change');
  // The product name is unchanged by a language switch. Check it
  // independently of translated map labels and accessible text.
  if (document.title !== 'UofT Campus 3D') throw Error('Page title ' + document.title);
  const values = [document.body.innerText, ...labels];
  for (const el of document.querySelectorAll('[title],[aria-label],input,option')) {
    values.push(el.title, el.getAttribute('aria-label'), el.placeholder);
    if (el.tagName === 'OPTION') values.push(el.text, el.value);
  }
  const wrong = lang === 'en' ? /\p{Script=Han}/u : /[a-z]{2,}/i;
  for (const value of values) if (value && wrong.test(value)) throw Error('Mixed UI (' + lang + ') ' + value);
  if (panel.open && !document.getElementById('atlas').hidden && labels.length < 2) throw Error('Map not redrawn');
  return lang;
}
export async function mapCheck({ send, evaluate, query }) {
  const campus = !query.includes('Chinatown');
  const name = campus ? 'campus' : 'dundas';
  const zh = await evaluate("document.documentElement.lang === 'zh-CN'");
  const toggle = () => evaluate('(' + switchLanguage + ')()');
  if (!campus) assert.equal(await evaluate('localStorage.getItem("uoft-campus-3d.language")'), zh ? 'zh' : 'en');
  async function photo(suffix) {
    await delay(200);
    const output = process.env.EVIDENCE;
    if (!output) return;
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(output, name + '-' + suffix + '.png'), Buffer.from(data, 'base64'));
  }
  async function openMap() {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', code: 'KeyM', key: 'm' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', code: 'KeyM', key: 'm' });
    for (let i = 0; i < 80 && !(await evaluate('document.querySelector("#panel").open')); ++i) await delay(100);
    assert.equal(await evaluate("document.getElementById('length').textContent"), '');
    assert.equal(await evaluate("document.getElementById('atlas').hidden"), false);
  }
  await openMap();
  await evaluate(
    `window.el=id=>document.getElementById(id);window.choose=value=>{el('goal').value=value;el('goal').dispatchEvent(new Event('input'));return {enabled:!el('go').disabled,text:el('length').textContent}}`,
  );
  assert.equal(await evaluate("el('panel').open && !el('atlas').hidden"), true);
  const origin = await evaluate("el('street').dataset.location.split(',').map(Number)");
  assert.doesNotMatch(await evaluate("el('hud').innerText"), /附近|北行|单击|点击|回车|M\d|WASD|Shift|Tab/);
  await photo('overview');
  const foo = await evaluate('choose("zzzzz")');
  assert(!foo.enabled);
  await toggle();
  assert.equal(await evaluate("el('length').textContent"), zh ? 'No places found' : '未找到地点');
  await toggle();
  const target = campus ? 'Convocation Hall' : '北后巷';
  const result = await evaluate('choose(' + JSON.stringify(target) + ')');
  assert(result.enabled, result.text);
  assert.deepEqual(result, await evaluate(campus ? 'choose("大礼堂")' : 'choose("North Lane")'));
  assert.doesNotMatch(await evaluate("el('atlas').innerText"), /点击|双击|输入|回车|click|WASD|Enter/i);
  await photo('planned');
  await toggle();
  assert.equal(await evaluate("el('go').disabled"), false);
  const translated = await evaluate("el('length').textContent");
  assert.notEqual(translated, result.text);
  assert.equal(translated.match(/\d+/)[0], result.text.match(/\d+/)[0]);
  await photo('translated');
  await evaluate("el('panelHelp').click()");
  await photo('translated-help');
  await toggle();
  assert.match(await evaluate("el('panel').innerText"), zh ? /双击/ : /Double-click/);
  await photo('help');
  await evaluate("document.querySelector('.close').click()");
  assert.equal(await evaluate("el('length').textContent"), result.text);
  await evaluate("el('locate').click()");
  await photo('near');
  await evaluate("el('resetMap').click()");
  // Use an actual pointer, including pointer capture and release.
  const pos = await evaluate(
    "(()=>{const r=el('plan').getBoundingClientRect();return {x:r.left+r.width*.43,y:r.top+r.height*.51};})()",
  );
  for (const type of ['mousePressed', 'mouseReleased'])
    await send('Input.dispatchMouseEvent', { type, ...pos, button: 'left', clickCount: 1 });
  const clicked = await evaluate("el('length').textContent");
  assert(clicked.length && await evaluate("el('panel').open"));
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...pos, button: 'left', clickCount: 1 });
  const end = { x: pos.x + 80, y: pos.y - 30 };
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...end, buttons: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...end, button: 'left', clickCount: 1 });
  assert.equal(await evaluate("el('length').textContent"), clicked, 'Drag changed the destination');
  await evaluate("el('resetMap').click()");
  const goal = campus ? 105 : marketBase+35;
  const plan = await evaluate('choose("M' + goal + '")');
  assert(plan.enabled, plan.text);
  if (campus) await send('Input.dispatchKeyEvent', { type: 'keyDown', code: 'Enter', key: 'Enter' });
  else await evaluate("el('go').click()");
  const seconds = campus ? 4 : +process.env.DUNDAS_WALK || 6;
  let point = origin,
    activity;
  for (let i = 0; i < seconds; i++) {
    await delay(1000);
    point = await evaluate("el('street').dataset.location.split(',').map(Number)");
    activity = await evaluate("el('street').dataset.walking");
    if (i > 1 && activity !== 'true') break;
  }
  const distance = Math.hypot(point[0] - origin[0], point[1] - origin[1]);
  assert(distance > 0.75, 'No progress');
  const final = await evaluate("window.Toronto[el('street').dataset.zone].stops[" + (goal - 1) + ']');
  const gap = Math.hypot(point[0] - final[0], point[1] - final[1]);
  if (!campus && seconds >= 50) assert(gap < 1.1, 'Walk ended ' + gap + ' m from M35');
  await photo('following');
  async function doubleClick(x, y, expected, code) {
    await openMap();
    const rect = await evaluate("el('plan').getBoundingClientRect().toJSON()");
    const { width, height } = rect;
    const [cx,cy] = campus ? [544,148] : await evaluate("el('street').dataset.location.split(',').map(Number)");
    const scale = Math.min(width / 2390, height / 1250)*(campus?1:2.2);
    const mouse = {
      x: rect.left + width / 2 + (x - cx) * scale,
      y: rect.top + height / 2 - (y - cy) * scale,
    };
    for (let clickCount = 1; clickCount <= 2; clickCount++) {
      for (const type of ['mousePressed', 'mouseReleased'])
        await send('Input.dispatchMouseEvent', { type, ...mouse, button: 'left', clickCount });
      if (clickCount === 1) {
        assert(await evaluate("el('panel').open"), 'Single click closed map');
        assert.equal(await evaluate("el('goal').value"), code);
      }
    }
    assert(!await evaluate("el('panel').open"), 'Double click did not teleport');
    for (let i = 0; i < 300 && await evaluate("el('street').dataset.ready !== 'true'"); ++i) await delay(100);
    const position = await evaluate("el('street').dataset.location.split(',').map(Number)");
    assert.equal(await evaluate("el('street').dataset.walking"), 'false');
    assert(Math.hypot(position[0] - expected[0], position[1] - expected[1]) < 3, 'Landing ' + [position, expected]);
    if (code) assert.equal(await evaluate("el('street').dataset.stop"), code.slice(1));
    return position;
  }
  const named = await doubleClick(...(campus ? [596, -198] : cityPosition([78, 51])), final, 'M' + goal);
  const freePoint = campus ? [678, -112] : cityPosition([108, 51]);
  const free = await doubleClick(...freePoint, freePoint, '');
  assert.equal(await evaluate("el('place').textContent"), campus ? (zh ? '前校园' : 'Front Campus') : (zh ? '北后巷' : 'North Lane'));
  await photo('landing');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', code: 'KeyF', key: 'f' });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', code: 'KeyF', key: 'f' });
  assert(await evaluate("el('panel').open && !el('picker').hidden && !document.fullscreenElement"));
  assert.equal(await evaluate("el('stops').children.length"), campusStops.length);
  await photo('places');
  await evaluate("el('stops').scrollTop = 160");
  await toggle();
  assert.equal(await evaluate("el('stops').scrollTop"), 160);
  await photo('translated-places');
  await toggle();
  for (const query of campus ? ['大礼堂', 'Convocation Hall'] : ['福顺小馆', 'Fu Shun']) {
    await evaluate("el('filter').value=" + JSON.stringify(query) + ";el('filter').dispatchEvent(new Event('input'))");
    assert.equal(await evaluate("el('stops').querySelector('button').lastChild.textContent"),
      campus ? (zh ? '大礼堂' : 'Convocation Hall') : (zh ? '福顺小馆' : 'Fu Shun Stone Pot'));
  }
  if (campus) {
    for (const query of ['格斯坦', 'Gerstein', 'M177']) {
      await evaluate("el('filter').value=" + JSON.stringify(query) + ";el('filter').dispatchEvent(new Event('input'))");
      assert.equal(await evaluate("el('stops').querySelector('button').lastChild.textContent"),
        zh ? '格斯坦科学信息中心' : 'Gerstein Science Information Centre');
    }
  }
  await evaluate("el('panel').close()");
  await delay(180);
  const resize = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await resize(390, 844);
  await openMap();
  assert((await evaluate(campus ? 'choose("M168")' : 'choose("M578")')).enabled);
  assert(await evaluate("el('panel').scrollWidth <= el('panel').clientWidth && el('go').getBoundingClientRect().bottom < innerHeight"));
  await photo('compact');
  await toggle();
  await photo('compact-translated');
  assert(await evaluate("el('panel').scrollWidth <= el('panel').clientWidth && el('go').getBoundingClientRect().bottom < innerHeight"));
  await evaluate("el('panel').close()");
  await toggle();
  await toggle();
  await resize(1694, 935);
  return { name, result, clicked, plan, origin, point, distance, gap, activity, named, free };
}
