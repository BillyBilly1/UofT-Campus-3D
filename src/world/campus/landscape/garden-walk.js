import { group } from '../../../engine/geometry/context.js';
import { bennett, alexandra } from './garden-gates.js';
import { ravineLibrary } from './garden-law.js';
import { slopes } from './garden-corridor.js';
import { objects, ObjectValue } from '../../../simulation/campus/trail-grade.js';
import { PI } from '../core/geometry.js';

export function ravineWalk() {
  group("Philosopher's Walk / Bennett Gates at Hoskin Avenue");
  bennett();
  group("Philosopher's Walk / Queen Alexandra Gateway at Bloor");
  alexandra();
  ravineLibrary();
  slopes();
  for (let s of [-1, 1]) {
    objects.push(new ObjectValue(16, 800.651, 347.031 + s * 2.716, 0.187, PI * 0.5, 0, 1));
  }
}
