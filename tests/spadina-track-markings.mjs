// Independent local mesh check. Test both standalone and Campus packing.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {spadinaTrack} from '../src/world/chinatown/streets/paving.js';
import {east,north} from '../src/simulation/spadina-origin.js';

prepare('Chinatown');
beginDistrict();
spadinaTrack();
const colours = new Set([
  0xdfd9cb,0xbab1a6,0xb1a596,0xb3a794,0xb1a393,0xae9f91,
  0xcfc6b7,0xd9d3c8,0xe6e4dc,0xdfdbcf,
]);
const paint=[], track=[];
for (let i=scene.groups[0][1]; i<scene.groups[2][1]; i+=3) {
  const points=[0,1,2].map(k=>scene.v.at(i+k).p);
  const {rgb}=scene.v.at(i);
  if (i>=scene.groups[1][1]) track.push(points);
  else if (colours.has(rgb) && points.every(p=>p.z>.011 && p.z<.0145)) {
    assert.ok(points.every(p=>Math.abs(p.z-.0121)<1e-7),'stacked paint layer');
    assert.ok(points.every(p=>p.x<11.8),'eastern curb overrun');
    paint.push([points,rgb]);
  }
}
assert.ok(track.length>10000 && paint.length<32000,'rail or crossing triangle regression');
const side = (a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
for (const [dx,dy] of [[0,0],[east,north]]) {
  const snap=q=>q.map(p=>({x:Math.fround(p.x+dx)-dx,y:Math.fround(p.y+dy)-dy}));
  const area=new Map();
  const step=.021, left=-21.0381, bottom=-20.3413, width=Math.ceil(34/step);
  const owner=new Uint8Array(width*Math.ceil(31/step));
  let hits=0;
  function sample(q,ink) {
    const [a,b,c]=snap(q);
    const d=side(a,b,c.x,c.y);
    if (ink) {
      assert.ok(d>1e-8,'collapsed or reversed paint');
      for (const [p,r] of [[a,b],[b,c],[c,a]]) {
        assert.ok((p.x-r.x)**2+(p.y-r.y)**2>=1e-12,'paint edge dropped at packing');
      }
      area.set(ink,(area.get(ink)||0)+d/2);
    }
    if (Math.abs(d)<1e-8) return;
    const x0=Math.max(0,Math.ceil((Math.min(a.x,b.x,c.x)-left)/step));
    const x1=Math.min(width-1,Math.floor((Math.max(a.x,b.x,c.x)-left)/step));
    const y0=Math.max(0,Math.ceil((Math.min(a.y,b.y,c.y)-bottom)/step));
    const y1=Math.min(Math.ceil(31/step)-1,Math.floor((Math.max(a.y,b.y,c.y)-bottom)/step));
    // Ignore only 0.04 mm at a packed shared edge.
    const pad=(p,r)=>.00004*Math.hypot(p.x-r.x,p.y-r.y);
    const u=pad(a,b),v=pad(b,c),w=pad(c,a),sign=Math.sign(d);
    for(let j=y0;j<=y1;j++){
      const y=bottom+j*step;
      if(y>-14.93 && y<4.93)continue;
      for(let i=x0;i<=x1;i++){
        const x=left+i*step;
        if(sign*side(a,b,x,y)<=u||sign*side(b,c,x,y)<=v||sign*side(c,a,x,y)<=w)continue;
        const index=j*width+i;
        if(owner[index]) assert.fail('overlapping paint or steel at '+[x+dx,y+dy]);
        if(ink){owner[index]=1;hits++;}
      }
    }
  }
  for(const [q,rgb] of paint)sample(q,rgb);
  for(const q of track)sample(q,0);
  const footprint=[...area.values()].reduce((a,b)=>a+b,0);
  assert.ok(footprint>93.9 && footprint<94.01 && hits>195000,'lost crossing coverage');
  assert.deepEqual(new Set(area.keys()),colours,'missing weathering or solid stripes');
  console.log('Dundas x Spadina', {dx,dy,triangles:paint.length,footprint,hits});
}
