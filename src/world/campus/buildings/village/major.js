// Called only after named elevations in context.mass have declined an edge.
import {Elevation} from './major-detail.js';
import {roofSkin} from './major-section.js';
import {east} from './major-odd.js';
import {west} from './major-even.js';
import {special} from './major-exceptions.js';

const drawings=new WeakMap();
export function getMajor(p){
  if(!drawings.has(p)){
    const d=new Elevation(p);
    if(!special(d)){
      if(p.left< -80)west(d);else east(d);
    }
    drawings.set(p,d.s?d:null);
  }
  return drawings.get(p);
}

export function majorWall(f,p,i,z,h){
  const d=getMajor(p);
  if(!d)return false;
  if(!d.wall?.(f,i,z,h))d.draw(f,i,z);
  return true;
}

export function majorCap(p,site,cityscapeRoof){
  const d=getMajor(p);
  if(!d)return false;
  roofSkin(p,d.s);
  return true;
}

export function majorRoof(p){
  const d=getMajor(p);
  if(d)for(const part of d.up)part();
}
