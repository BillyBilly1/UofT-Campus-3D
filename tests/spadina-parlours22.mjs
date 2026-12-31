// Independent stations in the first-storey rooms. Check that fittings
// survive integration and stay between the reveals on their own floor.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {specialFront} from '../src/world/campus/spadina-link/beverley-landmarks.js';
import {front,fabric} from '../src/world/campus/spadina-link/beverley-houses.js';
import {bevelAxis} from '../src/world/campus/spadina-link/beverley-plan.js';
import {fitParlour,parlour} from '../src/world/campus/spadina-link/beverley-parlours.js';
for(const page of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(page,readFileSync('assets/'+page));
beginDistrict();
const stations=[
  [141294,15,[0,"D69",4.106,2.322],[1,"D71",11.114,2.635],[2,"D71side",13.662,1.115],[3,"D73",17.82,1.372]],
  [140966,1,[0,"D37",2.748,2.534],[1,"D39",10.62,2.513]],
  [141107,5,[0,"D35",2.119,2.833]],
  [140947,3,[0,"D46",1.558,2.266]],
  [141274,15,[0,"D42",1.823,2.873]],
  [141020,0,[0,"V151",1.66,1.985],[1,"V149",8.566,1.871]],
  [141019,11,[0,"V155",3.496,1.776],[1,"V153",6.347,2.098]],
  [140911,8,[0,"V163",1.236,1.852]],
  [140911,10,[0,"V161",3.903,2.562]],
  [141034,10,[0,"V178",1.81,1.896],[1,"V180",8.743,2.256]],
  [141037,0,[0,"V182",3.82,1.153],[1,"V182side",5.536,1.155]],
  [141268,5,[0,"B95",2.383,2.027],[1,"B97",9.989,2.16]],
  [141265,25,[0,"B87",3.509,2.184],[1,"B89",6.883,2.036]],
  [141265,29,[0,"B91",1.615,2.375]],
  [141265,33,[0,"B93",0.874,1.222]],
  [141043,14,[0,"B83",1.526,1.879],[1,"B85",8.446,1.621]],
  [141266,29,[0,"B75",3.351,2.282]],
  [141266,31,[1,"B79",6.889,2.143],[2,"B81",14.762,1.89]],
  [141025,3,[0,"B65",1.576,2.189],[1,"B67",8.346,2.187]],
  [140924,1,[0,"B90",4.295,2.569],[1,"B88",7.711,2.495],[2,"B88side",12.831,1.237]],
  [140924,5,[0,"B86",1.956,2.798]],
  [141226,3,[0,"B78",1.931,2.291],[1,"B76",8.965,2.236]],
  [141228,5,[1,"B72",7.165,2.221]],
  [141273,2,[0,"churchNotice",1.073,1.615],[1,"churchSeats",7.221,2.714],[2,"churchShelves",11.404,3.582]],
  [141233,3,[0,"schoolBook",11.216,2.765],[1,"schoolDesk",18.09,2.11]],
  [141017,1,[0,"V181",3.372,1.642]],
  [141017,11,[0,"V183",1.296,1.759]],
];
const rooms=new Set(),violations=[];
const hash=({p,rgb})=>[p.x,p.y,p.z,rgb].join('/');
let points=0;
for(const [id,i,...roomsHere] of stations){
 const samples=new Set();
 for(const [j,key,c,w] of roomsHere){
   assert.equal(parlour(id,i,j),key);
   assert(!rooms.has(key));
   rooms.add(key);
   const z=id===141273?.512:id===141233?.686:id===141274?.676:1.039,t=id===141273?3.22:id===141233?3.395:fabric[id][3]-.453;
   const l=c-w*.5,r=c+w*.5,d=Math.min(1.81,.981+.36*w);
   const start=scene.v.length;
   fitParlour(key,l,r,z,t,d);
   let n=0;
   for(let k=start;k<scene.v.length;k++){
     const point=scene.v.at(k);
     const {x,y,z:v}=point.p;
     if(!(x>=l-.001&&x<=r+.001&&y>=-.2271&&y<=d+.001&&v>=z-.385&&v<=t+.001))n++;
     if((k-start)%9===0)samples.add(hash(point));
   }
   if(n)violations.push({id,key,n});
   points+=scene.v.length-start;
   assert(scene.v.length>start);
 }
 const start=scene.v.length;
 assert((id===141233||id===141273?specialFront:front)(id,i,bevelAxis(id,i).w));
 for(let k=start;k<scene.v.length;k++)samples.delete(hash(scene.v.at(k)));
 assert.equal(samples.size,0,'Missing in integrated frontage '+id+'/'+i);
}
assert.deepEqual(violations,[]);
assert.equal(rooms.size,46);
console.log(stations.length,'survey edges,',rooms.size,'distinct window interiors,',points,'vertices');
