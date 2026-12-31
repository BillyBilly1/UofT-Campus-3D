import assert from 'node:assert/strict';
import fs from 'node:fs';
import { alignRoofs } from '../tools/sky-datum.js';
const survey = JSON.parse(fs.readFileSync('assets/skyline.json', 'utf8'));
const result = alignRoofs(survey);
const { rows, ground } = survey.Campus;
console.log(result);
assert(result.matched > 300);
for (const id of [138843, 138844]) {
  const [, h, base] = rows.find((row) => row[0] === id);
  console.log(id, (h + base - ground) / 10, 'm');
  assert.equal(h + base - ground, 206);
}
assert.equal(alignRoofs(survey).changed, 0);
