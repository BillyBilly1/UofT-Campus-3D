// A parcel can have parts in two surveys. Let existing named street
// elevations finish first. Dispatch only the remaining clipped faces.
import { harbordRoof, harbordWall } from './harbord.js';
import { robertCap, robertRoof, robertWall } from './robert.js';
import { majorCap, majorRoof, majorWall } from './major.js';
import { brunswickCap, brunswickRoof, brunswickWall } from './brunswick.js';

export function villageWall(f, p, i, z, h) {
  return harbordWall(f, p, i, z, h) || robertWall(f, p, i, z, h) ||
    brunswickWall(f, p, i, z, h) || majorWall(f, p, i, z, h);
}
export function villageCap(p, site, roof) {
  return robertCap(p, site, roof) || brunswickCap(p) || majorCap(p, site, roof);
}
export function villageRoof(p) {
  harbordRoof(p);
  robertRoof(p);
  brunswickRoof(p);
  majorRoof(p);
}
