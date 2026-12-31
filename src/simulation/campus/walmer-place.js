// 357459, north of the existing Bloor shop. The west service drive
// follows the bend of Walmer. The long east wing abuts the lift lobby.
import { inside } from './axis.js';
export const walmerEast=[[41.88,659.06],[42.54,660.13],[42.54,661.16],[44.06,661.16],[44.36,688.3],[50.11,688.24],[50.64,659.06]];
export const walmerWest=[[-4.46,659.06],[-5.03,662.5],[-5.47,662.28],[-6.67,665.6],[-6.12,665.85],[-7.62,669.79],[17.48,668.59],[17.24,661.1],[18.76,661.1],[18.76,660.17],[19.42,660.16],[19.42,659.06]];
export function walmerBlocked(x,y){
  if(x< -8||x>51||y<658.75||y>688.61)return false;
  return inside(x,y,walmerEast,.241)||inside(x,y,walmerWest,.241);
}
