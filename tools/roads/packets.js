// Read actual, losslessly decoded Campus cells (including joined Chinatown).
// The offline inspection renderer uses world-space triangles and their RGB.
// Moving vehicles, separate instance packets and time-dependent shaders are
// intentionally excluded from these static, repeatable depth tests.
import fs from 'node:fs';
import { campusTriangles } from '../campus-triangles.js';
const [base,output]=process.argv.slice(2);
const read=k=>fs.readFileSync(base+'/'+k,'utf8');
const meta=JSON.parse(read('.cache/Campus.json'));
const keys=[...meta.packs,...meta.cells.map(p=>p.join('_'))];
const fd=fs.openSync(output,'w');
const buf=new ArrayBuffer(44*32768),p32=new Float32Array(buf),u32=new Uint32Array(buf);
let j=0,total=0;
function flush(){
  fs.writeSync(fd,new Uint8Array(buf,0,j*4));
  total+=j/11;
  j=0;
}
for(const {p,rgb,material,indices,pane} of campusTriangles(read,meta,new Map(keys.map(k=>[k,null])))){
  for(let i=0;i<indices.length;i+=3){
    for(let a=i;a<i+3;a++){
      let k=3*indices[a];p32[j++]=p[k];p32[j++]=p[k+1];p32[j++]=p[k+2];
    }
    u32[j++]=(rgb[indices[i]]&0xffffff)|(pane<<24);
    p32[j++]=material[indices[i]];
    if(j>=p32.length)flush();
  }
}
flush();fs.closeSync(fd);
console.log({cells:meta.cells.length,packets:keys.length,triangles:total});
