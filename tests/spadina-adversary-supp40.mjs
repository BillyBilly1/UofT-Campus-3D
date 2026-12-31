import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {inputs} from '../tools/source.js';
import {supply} from '../src/engine/geometry/input.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {compile} from '../src/engine/geometry/pack.js';
const z=process.argv[2], campus=z==='Campus';
for(const [file,data] of inputs(z)) supply(file,file.endsWith('.gz')?gunzipSync(data):data);
const base='../src/world/'+z.toLowerCase()+'/',load=f=>import(base+f+'.js');
const {registerHooks}=await import('node:module');
registerHooks({load(url,ctx,next){
 const out=next(url,ctx);
 if(!/chinatown\/spadina-south\/(edge|index)\.js$/.test(url))return out;
 return {...out,source:Buffer.from(out.source).toString().replace('function parcel(', 'export function parcel(')};
}});
const {beginDistrict}=await load('core/district');
const meta=JSON.parse(fs.readFileSync('.cache/'+z+'.json'));
beginDistrict();
if(campus){
 const {marketPerimeter}=await load('spadina-link/market-buildings');
 const {beverleyBuildings}=await load('spadina-link/beverley');
 for(const id of [140264,140269,140346,140357,140359,140912])marketPerimeter(id);
 beverleyBuildings();
}else{
 const {lots}=await load('spadina-south/plan');
 const {edgeLots}=await load('spadina-south/edge-plan');
 const {parcel:side}=await load('spadina-south/edge');
 const {parcel}=await load('spadina-south/index');
 const {marketRow,marketRowWalk}=await load('spadina-south/market-row');
 const {rowLots}=await load('spadina-south/market-row-site');
 const {peterEast}=await load('spadina-south/peter20');
 for(const id of [137502,136986]){
 const wall=lots.find(s=>s[0]===id);
 if(wall)parcel(wall);
 else side(edgeLots.find(s=>s[0]===id));
 }
 for(const lot of rowLots)if([140113,140165,140161].includes(lot[0]))marketRow(...lot);
 peterEast();marketRowWalk();
}
const raw=scene.v.raw;
const xyz=i=>{const p=raw.pages[Math.floor(i/raw.size)],k=i%raw.size*12;return [p[k],p[k+1],p[k+2]];}
const subtract=(a,b)=>a.map((q,i)=>q-b[i]);
const degen=[];
for (let i=0;i<raw.length;i+=3){
 const a=xyz(i),b=xyz(i+1),c=xyz(i+2),u=subtract(b,a),v=subtract(c,a);
 const [x,y,z]=u.map((_,j)=>u[(j+1)%3]*v[(j+2)%3]-u[(j+2)%3]*v[(j+1)%3]);
 if(x*x+y*y+z*z<1e-16)degen.push([scene.groups.findLast(row=>row[1]<=i)[0],i,a,b,c]);
}
const log=console.log;console.log=console.error;
const g=compile({core:scene.v,groups:scene.groups,tiles:scene.tiles,prototypes:[]},{firstEntry:meta.firstEntry,firstWalker:meta.firstWalker,stride:meta.stride,campus},()=>{});
const result=g.map(q=>[q.name,q.triangles,q.bounds]);
if(g.some(q=>q.triangles&&q.bounds.some(t=>!Number.isFinite(t))))throw Error('bounds');
log(JSON.stringify({degen,result,triangles:g.reduce((sum,q)=>sum+q.triangles,0)},null,1));
