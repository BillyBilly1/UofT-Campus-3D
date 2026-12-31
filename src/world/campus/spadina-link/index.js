import {laneGardens} from './lane-gardens.js';
import {outerBlocks} from './bellevue-survey.js';
import {augustaOutline} from "./augusta-survey.js";
import {nassauEnds} from './nassau-end-plan.js';
import {marketEnds} from './market-ends.js';
import {marketEdges} from './market-ends-plan.js';
import {eastFront} from './kensington-east.js';
import {marketPerimeter} from './market-buildings.js';
import {marketLots} from './market-perimeter.js';
import {oxfordCourt} from './gardens-mesh.js';
import { sites, roofStarts } from './survey.js';
import { baysByWall } from './plan.js';
import { group, perimeter, roofPlate, span, ash } from './detail.js';
import { storefront } from './retail.js';
import { shopUpper } from './upper.js';
import { backWall, roofs, houseTitle, eaves } from './blocks.js';
import { signature, finish } from './landmarks.js';

const caption = (bay) => bay.no + ' ' + bay.store + (bay.han ? ' ' + bay.han : '');
function frontage(id, bay, h) {
  const top = storefront(id, bay, h);
  shopUpper(id, bay, h, top);
}
function assemble(id, [h, r]) {
  const base = roofStarts[id] || 0;
  if (signature(id, r, h)) return;
  const faces = r.map((_, i) => baysByWall.get(id + '/' + i));
  const bays = faces.filter(Boolean).flat(),
    divide = bays.length >= 4;
  const wallTop = eaves(id, h);
  const captionLine = divide
    ? bays[0].no + ' / ' + bays.at(-1).no + ' · roofs and rear lanes'
    : bays.map(caption).join(' / ');
  group('士巴丹拿大道 · ' + (captionLine || houseTitle(id)) + ' / ' + id);
  if (wallTop === h) roofPlate(r, h, ash);
  perimeter(r, (w, i) => {
    if ((id===140625||id===140620)&&eastFront(id,i,w,wallTop))return;
    if (!faces[i]) return backWall(id, r, i, w, wallTop, base);
    if (!divide) for (const bay of faces[i]) frontage(id, bay, h);
  });
  roofs(id, r, h);
  laneGardens(id);
  if(id===140124||id===140196||id===140460)oxfordCourt(id);
  if (!divide) return;
  // Keep the narrow, heavy storefronts streamable independently of a
  // 90-m municipal shell. Enter each group outside its local transform.
  faces.forEach((rows, i) => {
    for (const bay of rows || []) {
      group('Spadina · ' + caption(bay) + ' / ' + id + ' · ' + i);
      span(r[i], r[(i + 1) % r.length], () => frontage(id, bay, h));
    }
  });
}
export function spadinaLink(selection = '') {
  const match = typeof selection === 'string' && /\/ (14\d{4})(?: · \d+)?$/.exec(selection);
  if (match && [...marketEdges,...nassauEnds,...augustaOutline,...outerBlocks].some(([id])=>id===+match[1]))return marketEnds(+match[1]);
  if (match && marketLots[match[1]]) return marketPerimeter(+match[1]);
  if (match && sites[match[1]]) return assemble(+match[1], sites[match[1]]);
  for (const [id, site] of Object.entries(sites)) assemble(+id, site);
  finish();
  marketPerimeter();
  marketEnds();
}
