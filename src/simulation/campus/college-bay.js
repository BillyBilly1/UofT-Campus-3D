// The College track bed stops at this surveyed edge. At the bank
// corner and the 506 landing use the same polygons as every other
// Bay junction. At the common edge the through section owns the grade.
import {bayJunctionZ} from './bay-junctions.js';
export function bayApproachZ(x,y) {
  if(x<1321||x>1353||y< -393.031||y> -382.609)return;
  const edge=-392.41-(x-1327)*(x<1327?1.8/13:.62/26);
  if(y<edge-.00012)return;
  if(y<=edge+.00012)return .174;
  return bayJunctionZ(x,y);
}
