// Compile linked-world views once, then reuse exactly for both snapshots.
import {cameraGrade} from './profile.js';
import {routes,segments} from './routes.js';
import fs from 'node:fs';
const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});
const rows=routes(),poses=[],ledger=[],axes=[],seen=new Map(),files={};
function add(mode,x,y,z,u,v,h,width=352,height=208,angle=86,far=90){
  const key=[mode,Math.round(x*4),Math.round(y*4),Math.round(z*20),Math.round(10*Math.atan2(v-y,u-x))].join('/');
  if(seen.has(key))return seen.get(key);
  const name=mode+'-'+poses.length;
  const values=[x,y,z,u,v,h].map(q=>+q.toFixed(4));
  poses.push([name,width,height,...values,angle,far]);seen.set(key,name);
  files[name]=values;
  return name;
}
for(const s of segments(rows)){
  const n=Math.ceil(s.length/21);
  for(let k=0;k<n;k++){
    const a=k/n,b=(k+1)/n,t=(a+b)/2;
    const x=s.x+t*(s.u-s.x),y=s.y+t*(s.v-s.y);
    const along=(d,h)=>[x+s.dx*d,y+s.dy*d,h+cameraGrade(x+s.dx*d,y+s.dy*d,s.id)];
    const names=[add('top',...along(0,32),...along(0,0)),add('angle',...along(-14,10.5),...along(2,0)),
      add('walk',...along(-Math.min(8,s.length/(2*n)),1.73),...along(4,.27)),
      add('fpv',...along(10,5.7),...along(-6,.3))];
    axes.push([s.dx,s.dy]);
    ledger.push([s.id,s.name,s.kind,a,b,s.length/n,x,y,...names]);
  }
}
const meta=JSON.parse(fs.readFileSync('.cache/Campus.json'));
// Spatial backstop for geometry not present in any centreline inventory.
for(const [a,b]of meta.cells)add('cell',64*a+32,64*b+32,72,64*a+32,64*b+32,0,384,384,86,112);
fs.writeFileSync(dir+'/routes.json',JSON.stringify(rows));
fs.writeFileSync(dir+'/coverage.json',JSON.stringify(ledger));
// The same camera may cover two adjacent intervals. Never quantize the
// orientation of their physical player paths to the camera heading.
fs.writeFileSync(dir+'/axes.json',JSON.stringify(axes));
fs.writeFileSync(dir+'/views.json',JSON.stringify(files));
fs.writeFileSync(dir+'/views.txt',poses.map(r=>r.join(' ')).join('\n')+'\n');
console.log({ways:rows.length,segments:[...segments(rows)].length,stations:ledger.length,poses:poses.length,metres:Math.round(ledger.reduce((s,a)=>s+a[5],0))});
