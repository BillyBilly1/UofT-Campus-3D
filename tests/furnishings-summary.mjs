// Usage: node tests/furnishings-summary.mjs path/to/tour > summary.json
// This checks that every capture has pixels and nonuniform luminance.
// A populated frame is not a visual-quality score.
import { PNG } from 'pngjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';

const path=process.argv[2];
if(!path)throw Error('Expected a furnishings tour directory');
const {routes,failures}=JSON.parse(fs.readFileSync(join(path,'routes.json')));
const round=n=>Number(n.toFixed(3));
const captures=[];
let legs=0,frames=0,over40=0,worst=0,maxError=0,distance=0,secs=0;

function capture(name) {
  const {width,height,data}=PNG.sync.read(fs.readFileSync(join(path,name)));
  let sum=0,sum2=0,n=0;
  for(let i=0;i<data.length;i+=68){
    const value=data[i]*.2126+data[i+1]*.7152+data[i+2]*.0722;
    sum+=value;
    sum2+=value*value;
    n++;
  }
  const mean=sum/n,sd=Math.sqrt(sum2/n-mean*mean);
  assert.ok(width>=320&&height>=200&&sd>=2,name+' appears empty');
  return {name,width,height,mean:round(mean),sd:round(sd)};
}

for(const row of routes) {
  for(const {goal,pose,moves,error,filename} of row.points) {
    legs++;
    maxError=Math.max(maxError,error);
    const delta=round(Math.hypot(goal[0]-pose[0],goal[1]-pose[1]));
    assert.equal(delta,error,'Stale HUD reading after camera turn at M'+row.n);
    if(filename)captures.push({...capture(filename),zone:row.zone,pose});
    for(const {start,move,end} of moves) {
      distance+=Math.hypot(start[0]-end[0],start[1]-end[1]);
      worst=Math.max(worst,move.max);
      frames+=move.frames;
      secs+=move.frames/move.fps;
      over40+=move.over40;
    }
  }
}
assert.ok(captures.length&&secs>0);
console.log(JSON.stringify({
  routes:routes.length,legs,maxErrorMetres:maxError,failures,
  straightLineDistanceMetres:round(distance),movingFrames:frames,
  movingSecondsApprox:round(secs),movingFpsApprox:round(frames/secs),
  worstFrameMilliseconds:worst,over40Milliseconds:over40,captures,
},null,2));
assert.deepEqual(failures,[]);
