import { beyond } from './deeper.js';
import { backs, mosaicParts } from './backs.js';
import { replaced as centre } from '../bloor-central/sites.js';
import { replaced as west } from '../bloor-annex/sites.js';
import { replaced as east } from '../bloor-mink/sites.js';
const church=[114177,114178,114179,114180,110033,110072,114935];
const backdrop=[356899,356906,356911,356959,356979,356989,357026,357105,357140,357338,359553,359555,359580,359871,359872,359873,359893,359896,360159,360160,360517,360518,356897];
// The 14.9 m outer skin of Mosaic is included in the detailed 139673 ring.
// The low north wing of 720 is rebuilt with its own commercial frontage.
const replaced = new Set([139670,138454,...church,...backdrop,...east, ...west, ...centre, ...mosaicParts.map(([id])=>id), ...beyond.map(([id])=>id), ...backs.map(([id])=>id)]);
export function bloorFront(id){ return replaced.has(id); }
