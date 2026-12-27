import { bathurstSouth } from './bathurst.js';
import { mirvish } from './mirvish.js';
import { jcc } from './jcc.js';
import { stations } from './stations.js';
import { trinity } from './trinity.js';
import { venues } from "./venues.js";
import { group } from '../bloor/detail.js';
import { north, south } from './fronts.js';
import { buildLot } from './masonry.js';
export function annex(){
  trinity();
  stations();
  jcc();
  mirvish();
  bathurstSouth();
  venues();
  for(const [dir,run] of [[1,north],[-1,south]])for(const site of run){
    group('Bloor Annex / '+site[0]+' Bloor St W · '+site[10].map(x=>x.name).filter(Boolean).join(' / '));
    buildLot(site,dir);
  }
}
