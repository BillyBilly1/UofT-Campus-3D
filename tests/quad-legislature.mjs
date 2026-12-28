// Ontario Legislative Building, against the packed scene. Samples at
// HRDEM cell centres, including the old rear ridge and both former caps.
// Figures are broad envelopes for the actual roof surfaces. Discrete
// ventilators and finials rise above one-metre average lidar readings.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import { Reader } from '../src/engine/streaming/packet.js';
import { libraryPoint,libraryRun,libraryGrade } from '../src/simulation/campus/quad-park.js';

const read=k=>readFileSync(k,'utf8');
const data=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const roofs=[
  ['former rear ridge',939,-94,23.41,26.6],
  ['south crest',939,-119,52.317,54.446],
  ['west end of crest',936,-119,52.317,54.446],
  ['former long ridge',939,-105,30.751,34.346],
  ['west rear copper cap',925,-105,42.021,44.457],
  ['east rear copper cap',952,-105,42.021,44.457],
  ['west hipped return',925,-91,27.481,30.687],
  ['east hipped return',952,-91,28.677,32.529],
  ['southwest copper',927,-130,40.531,43.663],
  ['southeast copper',953,-130,41.113,43.833],
  ['west round flue',933,-83,44.14,45.542],
  ['east round flue',946,-83,44.147,45.622],
  ['chamfered link',939,-78,13.813,15.816],
  ['high link',939,-68,17.133,18.531],
  ['library roof',947,-33,19.163,19.795],
  ['library fan',934,-47,24.382,25.127],
  ['west bay',920,-41,19.372,20.815],
  ['plant copper screen',939,-36,23.061,24.904],
  ['west porch flat roof',868,-99,8.452,9.13],
  ['east porch flat roof',1012,-97,8.452,9.13],
  ['west rear chimney',877,-53,31.021,31.739],
  ['west range chimney',884,-79,33.117,33.945],
  ['west attic plant',892,-91,34.574,35.471],
  ['west lantern',907,-100,31.017,31.432,33.181,34.032],
  ['west rear ridge',888,-61,32.426,33.859],
  ['west gable',895,-61,31.036,32.597],
  ['west north gable',889,-51,31.311,32.283],
  ['west range',887,-77,31.103,32.03],
  ['east cupola',970,-99,31.817,32.574],
  ['east north gable',986,-50,30.706,31.568],
  ['east rear ridge',992,-60,31.319,31.86,31.817,32.626],
  ['east range',993,-79,27.918,28.624],
  ['east inner pitch',984,-78,22.862,23.71],
  ['east cross ridge',999,-93,27.738,28.422],
  ['east transverse hip',1003,-94,28.154,28.915],
].map(([label,x,y,lo,hi,glassLow,glassHigh])=>({label,x:x+.5,y:y+.5,lo,hi,glassLow,glassHigh,hits:[],glass:[]}));
const walks=[];
for(const side of [-1,1]){
  for(let j=0;j<55;j++){
    const u=side*(4.281+j*.304);
    for(const d of [-.473,-.032,.457]){
      const [x,y]=libraryPoint(u,libraryRun(u)+d);
      walks.push({x,y,z:libraryGrade(u),hits:[]});
    }
  }
}
function trace(v,idx,glass){
  for(let j=0;j<idx.length;j+=3){
    const a=3*idx[j],b=3*idx[j+1],c=3*idx[j+2];
    const left=Math.min(v[a],v[b],v[c]),right=Math.max(v[a],v[b],v[c]);
    if(right<864||left>1015)continue;
    const south=Math.min(v[a+1],v[b+1],v[c+1]),north=Math.max(v[a+1],v[b+1],v[c+1]);
    if(north< -132||south> -6)continue;
    const top=Math.max(v[a+2],v[b+2],v[c+2]);
    if(top<.131||(north< -13&&top<7.96))continue;
    const a1=v[b]-v[a],a2=v[b+1]-v[a+1],b1=v[c]-v[a],b2=v[c+1]-v[a+1],det=a1*b2-a2*b1;
    if(Math.abs(det)<1e-8)continue;
    for(const q of (top>7.96?roofs:walks)){
      if(q.x<left||q.x>right||q.y<south||q.y>north)continue;
      const x=q.x-v[a],y=q.y-v[a+1],u=(x*b2-y*b1)/det,w=(y*a1-x*a2)/det;
      if(u<0||w<0||u+w>1)continue;
      if(glass&&!q.glass)continue;
      (glass?q.glass:q.hits).push(v[a+2]+u*(v[b+2]-v[a+2])+w*(v[c+2]-v[a+2]));
    }
  }
}
for(const name of [...data.packs,...data.cells.filter(([x,y])=>x>=13&&x<=15&&y>=-3&&y<=-1).map(a=>a.join('_'))]){
  const bytes=readPacket(Buffer.from(read('data/Campus/'+name+'.js').split('"')[1],'base64'));
  const s=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  for(let i=0,n=s.number();i<n;i++){
    const joint=s.number(),glass=s.number();
    const count=s.number(),size=s.number(),pos=s.array(Float32Array,3*count);
    s.array(Uint32Array,2*count);s.array(Float32Array,count);
    if(joint===data.firstWalker)s.array(Uint32Array,count);
    const idx=s.array(Uint32Array,size);
    if(!joint)trace(pos,idx,glass);
  }
  s.check();
}
const bad=roofs.filter(q=>{
  const h=Math.max(...q.hits);
  const g=Math.max(...q.glass);
  return h<q.lo||h>q.hi||(q.glassLow!==undefined&&(g<q.glassLow||g>q.glassHigh));
});
const gap=walks.filter(q=>!q.hits.some(z=>Math.abs(q.z-z)<.019));
const protrusions=walks.filter(q=>q.hits.some(z=>z>q.z+.048&&z<q.z+2.244));
console.log(roofs.length-bad.length,'of',roofs.length,'legislative roof probes, heights',
  roofs.map(q=>Math.max(...q.hits).toFixed(2)).join(' '));
console.log(walks.length-gap.length,'of',walks.length,'library ramp samples on grade,',protrusions.length,'low obstructions');
for(const list of [bad,gap,protrusions])assert.equal(list.length,0,JSON.stringify(list.slice(0,2)));
