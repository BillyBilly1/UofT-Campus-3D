// Share the TTC standoff, tension fittings, insulators, luminaire and
// signal hardware with the College route. Span ends are identified by
// municipal pole ID. The other end may be a pre-existing traffic signal.
import {v,group} from '../geometry.js';
import {standard,lineContact} from './college.js';
import {tramMasts,attached,crossTies} from './track-masts.js';
import {stations} from './stations.js';
import {tracks} from './rails.js';

export function crossWires(){
  const active=tracks.filter(([,kind])=>kind!=='closed').map(([,k,p])=>p);
  const points=new Map();
  let prior;
  for(const row of tramMasts){
    const [id,x,y,role,side,arm,island]=row;
    const route=y< -1200?'501 · Queen / York':'505 · Dundas / University';
    if(route!==prior)group((prior=route)+' · surveyed lights and standards');
    points.set(id,standard(row,side,island?.228:.192,arm));
  }
  for(const [id,x,y]of attached){
    if(!stations.some(([kind,[u,t]])=>u===x&&t===y&&['light','post','dual','signal'].includes(kind)))
      throw new Error('Trolley span lost pole '+id);
    points.set(id,v(x,y,6.862));
  }
  const result=[];
  group('501 / 505 · cross wires, insulators and clamps');
  for(const [a,b]of crossTies){
    result.push([a,b,lineContact(points.get(a),points.get(b),active)]);
  }
  return result;
}
