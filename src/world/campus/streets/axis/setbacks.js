// The rear lanes and walkable courts between successive cross streets
// use the same metre coordinates as the doors and the controller.
import {ShapeUtils,Vector2} from 'three';
import {v,M,tri,quad,group} from '../../buildings/bloor/detail.js';
import {setbacks} from '../../../../simulation/campus/axis-setbacks.js';
import {apronHeight} from '../../../../simulation/campus/setbacks.js';
import {edges} from './forecourt-edges.js';

const asphalt=new M(0x666466,.0213);
const paint=new M(0xe2dfcc,.121);
const material={walk:new M(0xb8b5af,.0214),apron:new M(0xb0a99f,.0214),
  parking:asphalt,drive:asphalt,paint,
  service:new M(0x5e5c5c,.0213),plant:new M(0x75804d,.0217),
  context:new M(0xb8b5af,.0214)};
const kerb=new M(0x969087,.0214);
function point([x,y],kind){
  return v(x,y,kind==='context'?-.038:apronHeight(kind,x,y));
}
function surface(kind,rings){
  const curves=rings.map(q=>q.map(([x,y])=>new Vector2(Math.fround(x),Math.fround(y))));
  const faces=ShapeUtils.triangulateShape(curves[0],curves.slice(1));
  const p=curves.flat().map(q=>point([q.x,q.y],kind));
  for(const [i,j,k] of faces){
    const a=p[i],b=p[j],c=p[k];
    const nz=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(Math.abs(nz)<2e-8)continue;
    if(nz>0)tri(a,b,c,material[kind]);
    else tri(a,c,b,material[kind]);
  }
}
export function northAprons(){
  const tiles=new Map();
  function page(y){
    const id=Math.floor(y/96);
    if(!tiles.has(id))tiles.set(id,{pieces:[],risers:[]});
    return tiles.get(id);
  }
  for(const [kind,rings] of setbacks.pieces)page(rings[0][0][1]).pieces.push([kind,rings]);
  for(const rings of edges.fringe)page(rings[0][0][1]).pieces.push(['context',rings]);
  for(const line of edges.sides)page(line[2][1]).risers.push(line);
  for(const [id,{pieces,risers}] of [...tiles].sort((a,b)=>a[0]-b[0])){
    group('Avenue Road / forecourts and rear lanes '+id*96);
    for(const [kind,rings] of pieces)surface(kind,rings);
    for(const [low,high,a,b] of risers)
      quad(point(a,low),point(b,low),point(b,high),point(a,high),kerb);
  }
}
