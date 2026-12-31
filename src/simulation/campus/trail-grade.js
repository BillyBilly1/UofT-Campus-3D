import {facades} from './wall-sections.js';
import {indexBarriers,collides} from '../barriers.js';
import { westOffset, gridWidth, gridHeight } from './grid.js';
import { lowerBound, resize } from '../../engine/geometry/math.js';
import { danielsBank } from './heritage-levels.js';
import { Data } from '../../engine/geometry/input.js';

export class ObjectValue {
  constructor(tag = 0, x = 0, y = 0, z = 0, yaw = 0, k = 0, w = 0) {
    this.tag = tag;
    this.x = x;
    this.y = y;
    this.z = z;
    this.yaw = yaw;
    this.k = k;
    this.w = w;
  }
}

export const objects = [];

export const R = 6;

export const W = gridWidth * R;

export const H = gridHeight * R;

export class Range {
  constructor(first = 0, last = 0, z = 0) {
    this.first = first;
    this.last = last;
    this.z = z;
  }
}

export const bands = [];
const trunks=[];
export const onTrunk=(x,y)=>trunks.length>0&&collides(x,y,trunks);
export const authored = 255;
export let finalized = false;

export function ground(x, y) {
  let u = Math.trunc(Math.round((x + westOffset) * R)),
    v = Math.trunc(Math.round((y + 460) * R));
  if (v >>> 0 >= bands.length || u >>> 0 >= W >>> 0) {
    return 0;
  }
  let a = bands[v];
  let it = lowerBound(a, u, (r, k) => {
    return r.last < k;
  });
  return !(it === a.length) && a[it].first <= u ? a[it].z : 0;
}

export function terrace(x, y) {
  return 0.194 + danielsBank(x, y);
}

export function top(z, x, y) {
  return z == 252 ? terrace(x, y) : (z - 76) * 0.005;
}

export function invalidData(why) {
  throw new Error(why);
}

export function load(path, game = false) {
  finalized = game;
  let source = new Data(path + '/paths.gz', 'WALK');
  bands.length = 0;
  resize(bands, H, () => []);
  for (let row of bands) {
    let n = source.u16();

    for (let i = 0; i < n; i++) {
      let r = new Range(0, 0, 0);
      r.first = source.u16();
      r.last = source.u16();
      r.z = source.u8();
      if (r.last < r.first || r.last >= W || (row.length > 0 && r.first <= row[row.length - 1].last)) {
        invalidData('Bad path range');
      }
      row.push(r);
    }
  }
  trunks.length=0;
  facades.clear();
  if(!source.done) {
    if(source.text(4)!=='BARK')invalidData('Unexpected path extension');
    const n=source.u32();
    if(source.data.byteLength-source.i<16*n)invalidData('Invalid tree count');
    for(let i=0;i<n;i++) {
      const [left,right,bottom,top]=source.floats(4);
      if(!(left<right&&bottom<top&&right-left<1&&top-bottom<1))invalidData('Invalid tree bounds');
      trunks.push({left,right,bottom,top});
    }
    indexBarriers(trunks,trunks.length);
    if(!source.done) {
      if(source.text(4)!=='FACE')invalidData('Unexpected wall section');
      const count=source.u32();
      if(source.data.byteLength-source.i!==20*count)invalidData('Invalid wall section count');
      for(let j=0;j<count;j++)facades.add(...source.floats(5));
    }
  }
}
