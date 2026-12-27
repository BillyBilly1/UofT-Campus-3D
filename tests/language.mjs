import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { districts, labelsFor, matches, placeName, placesFor } from '../src/ui/places.js';
import { t } from '../src/ui/messages.js';
import { modelNames } from '../src/ui/model-names.js';

const html = readFileSync('UofT Campus 3D.html', 'utf8');
assert.equal(t('app'), 'UofT Campus 3D');
assert(html.includes(`<title data-text="app">${t('app')}</title>`));
for (const [, key] of html.matchAll(/data-(?:text|label)="(\w+)"/g)) assert(t(key), key);
const models = JSON.parse(readFileSync('docs/world.json', 'utf8'));
for (const {name} of models) {
  const [zh, en] = modelNames(name);
  assert.match(zh, /\p{Script=Han}/u, name);
  assert.doesNotMatch(zh, /[a-z]|自定义模型/i, name);
  assert.match(en, /[a-z]/i, name);
  assert.doesNotMatch(en, /\p{Script=Han}|Custom model/u, name);
}
console.log(models.length, 'model labels');
const catalogue = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
for (const [zone, meta] of Object.entries(catalogue)) {
  const places = placesFor(zone, meta.stops);
  const labels = labelsFor(zone, places);
  const names = [districts[zone], ...places.map(p => p.title), ...labels.map(l => l.title),
    ...(meta.streets || []).map(([title]) => title)];
  for (const title of names) {
    const zh = placeName(title, 'zh'), en = placeName(title, 'en');
    assert.match(zh, /\p{Script=Han}/u, title);
    assert.doesNotMatch(zh, /[a-z]/i, title);
    assert.match(en, /[a-z]/i, title);
    assert.doesNotMatch(en, /\p{Script=Han}/u, title);
  }
  for (const stop of places) {
    for (const query of [stop.code, placeName(stop.title, 'zh'), placeName(stop.title, 'en')])
      assert(matches(places, query).includes(stop), stop.code + ' ' + query);
  }
  console.log(zone, places.length, 'places,', labels.length, 'landmarks,', meta.streets?.length ?? 0, 'street segments');
}
