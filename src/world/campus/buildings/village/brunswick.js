// Western edge of the Campus survey. Only called on previously
// unclaimed segments. Roofs and wall profiles use the same Plan.
import {M,plate} from '../park-east/common.js';
import {harbord} from './brunswick-terraces.js';
import {terrace,foldedCap,trimRoof} from './brunswick-roofs.js';
import {schoolLots,schoolWall,schoolRoof} from './central-tech.js';
import {gardenLots,gardensWall,gardensRoof,canopyCap} from './kensington-gardens.js';
import {idealWall,idealRoof} from './ideal-lofts.js';

export function brunswickWall(f,p,i,z,h){
  const id=p.id,lot=harbord.get(id);
  if(lot)terrace(f,p,i,z,lot);
  else if(schoolLots.has(id))schoolWall(f,id,i,z,h);
  else if(gardenLots.has(id))gardensWall(f,id,i,z,h);
  else if(id===107968||id===107969)idealWall(f,id,i,z,h);
  else return false;
  return true;
}
export function brunswickCap(p){
  const id=p.id,lot=harbord.get(id);
  if(lot)foldedCap(p,lot);
  else if(id===139624)canopyCap(p);
  else if(schoolLots.has(id)||gardenLots.has(id)||id===107968||id===107969)
    plate(p.p.map(q=>[q.x,q.y]),p.height,new M(gardenLots.has(id)?0xb5afa2:0x99958b,.121));
  else return false;
  return true;
}
export function brunswickRoof(p){
  const id=p.id,lot=harbord.get(id);
  if(lot)trimRoof(p,lot);
  else if(schoolLots.has(id))schoolRoof(p);
  else if(gardenLots.has(id))gardensRoof(p);
  else if(id===107968||id===107969)idealRoof(id);
  else return false;
  return true;
}
