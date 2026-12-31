// Exercise the real clearance.js CLI on a tiny private, hand-packed fixture.
// No world assets, packet mutation, traffic or outside writes are needed.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const where=process.cwd(),script=process.argv[2]||where+'/tools/roads/clearance.js';
const root=process.argv[3]||path.resolve('qa');
fs.mkdirSync(root,{recursive:true});
const d=fs.mkdtempSync(path.join(root,'road-clearance-'));
try {
  for(const a of ['src/engine/streaming','tools','.cache','data/Campus'])fs.mkdirSync(d+'/'+a,{recursive:true});
  const put=(k,v)=>fs.writeFileSync(d+'/'+k,v);
  const json=(k,v)=>put(k,JSON.stringify(v));
  put('package.json','{"type":"module"}');
  for(const [k,sym] of [['src/engine/streaming/packet.js','Reader'],['tools/read-packet.js','readPacket']]) put(k,'export {'+sym+'} from '+JSON.stringify(pathToFileURL(where+'/'+k).href));
  json('.cache/Campus-market-groups.json',[]);
  const poses=[],spans=[],triangles=[],groups=[],cases=[];
  function tri(a,b,c,material){
   const out=Buffer.alloc(44);[...a,...b,...c].forEach((v,i)=>out.writeFloatLE(v,i*4));
   out.writeUInt32LE(0x665555,36);out.writeFloatLE(material,40);triangles.push(out);
  }
  function wall(x,z0,z1,t){
   const A=[x,-1,z0],B=[x,1,z0],C=[x,1,z1],D=[x,-1,z1];
   tri(A,B,C,t);tri(A,C,D,t);
  }
  function slab(x,z,t){
   const A=[x-1,-1,z],B=[x+1,-1,z],C=[x+1,1,z],D=[x-1,1,z];
   tri(A,B,C,t);tri(A,C,D,t);
  }
  function test(name,target,emit,dz=0,d=.25){
   const x=2+cases.length*4;
   const start=poses.length/3;
   poses.push(x-d/2,0,0,x+d/2,0,dz);
   spans.push({id:name,walk:name,kind:'test',name,start,end:start+2});
   let prev=triangles.length;
   const cut=()=>{
    groups.push({name,spans:[['0_0',0,prev*3,(triangles.length-prev)*3]]});
    prev=triangles.length;
   };
   emit(x,cut);cut();cases.push({name,target});
  }
  test('wall','error',x=>wall(x,0,2,.0215));
  test('glass','error',x=>wall(x,0,2,-6));
  test('bark','error',x=>wall(x,0,2,-.75));
  for(const mat of [-.76,-.77,-.79])test('leaves'+mat,'review',x=>wall(x,0,2,mat));
  test('leaf-above-real-stem','review',x=>{wall(x,0,.81,-.75);wall(x,.85,2,-.76);});
  test('behind','clear',x=>wall(x+.4,0,2,.0215));
  test('singleLevel','review',x=>wall(x,.77,1.38,.0215));
  test('through-split','error',(x,cut)=>{wall(x,0,.74,.0215);cut();wall(x,.74,1.33,.0215);cut();wall(x,1.33,2,.0215);});
  test('slab-ascent','review',x=>slab(x,1.69,.0215),.16);
  test('slab-descent','review',x=>slab(x,1.53,.0215),-.16);
  test('vertical-lift','review',x=>slab(x,1.69,.0215),.16,0);
  test('slab-static','clear',x=>slab(x,1.69,.0215));
  test('nearby-but-apart','review',(x,cut)=>{wall(x-.04,0,.75,.0214);cut();wall(x+.08,.75,1.38,.0214);});
  test('leaves-before-glass','error',(x,cut)=>{wall(x-.1,0,2,-.77);cut();wall(x,0,2,-6);});
  test('low-only','review',x=>wall(x,0,.7,-.75));
  test('split-solid-plus-leaf','review',(x,cut)=>{wall(x,.81,1.23,-.75);cut();wall(x,1.23,2,-.79);});
  test('slab-upper','clear',x=>slab(x,1.89,.0215),.16);
  test('slab-short','clear',x=>slab(x,1.69,.0215),.07);
  test('wrong-height','clear',x=>wall(x,2.8,3.1,.0215));
  test('static-twig','error',x=>wall(x,0,2,-.78));
  // A high-detail tree may straddle packet boundaries. The timber pole
  // and shrub intentionally split the missing marks across model IDs.
  const sites=[],parts=[];
  const data=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
  const ints=(...a)=>data(new Int32Array(a));
  const floats=(...a)=>data(new Float32Array(a));
  function treeCase(name,id,target,coats){
    test(name,target,x=>{
      wall(x,3,4,.0216);
      sites.push(floats(x,0,0,0,1,1,62,id,0));
      for(const [i,m] of coats.entries()){
        const a=i===0?0:1;
        parts.push(Buffer.concat([ints(-1-id,0,4,6),floats(a,-1,0,a,1,0,a,1,2,a,-1,2),
          Buffer.alloc(32),floats(m,m,m,m),ints(0,1,2,0,2,3)]));
      }
    });
  }
  treeCase('avenue-trunk',97,'error',[-.75,-.78,-.76]);
  treeCase('avenue-twig',109,'review',[-.78,-.76,-.75]);
  treeCase('timber-box',88,'clear',[-.75]);
  treeCase('hedge',96,'clear',[-.75,-.76]);
  treeCase('no-trunk',94,'clear',[-.76,-.78]);
  const packed=(k,b)=>put('data/Campus/'+k+'.js','fixture("'+gzipSync(b).toString('base64')+'")');
  const packs=parts.map((part,i)=>{
    const k='prototype-'+i;
    packed(k,Buffer.concat([ints(1),part]));
    return k;
  });
  packed('sites',Buffer.concat([ints(0,sites.length),...sites]));
  json('.cache/Campus.json',{boxes:0,instances:sites.length,far:22,cells:[[0,0]],packs});
  json('.cache/Campus-groups.json',groups);put('mesh.bin',Buffer.concat(triangles));
  json('trace',{spans,stations:spans.length,poses:poses.length/3});put('trace.f32',new Uint8Array(Float32Array.from(poses).buffer));
  const result=spawnSync(process.execPath,[script,d,d+'/mesh.bin',d+'/trace',d+'/report.json'],{encoding:'utf8'});
  if(result.status!==1||!fs.existsSync(d+'/report.json'))throw Error('fixture failed '+result.status+' '+result.stderr);
  const out=JSON.parse(fs.readFileSync(d+'/report.json'));
  assert.equal(out.stats.instances,2);
  for(const item of cases){
   const hits=out.issues.filter(q=>q.id===item.name);
   item.actual=hits.some(q=>q.severity==='error')?'error':hits.length?'review':'clear';
   item.objects=hits.length;
  }
  const merged=out.issues.filter(q=>q.id==='through-split');
  assert.equal(merged.length,3);
  for(const issue of merged) {
    assert.equal(issue.severity,'error');
    assert(issue.related.length>0);
  }
  const leaf=out.issues.find(q=>q.id==='leaves-before-glass'&&q.points[0].material===-7700);
  assert.equal(leaf?.severity,'review');
  const missed=cases.filter(q=>q.target!==q.actual);
  assert.deepEqual(missed,[]);
  console.log('Walking clearance',cases.length,'scenarios',out.stats.intersections,'intersections');
} finally {
  fs.rmSync(d,{recursive:true,force:true});
}
