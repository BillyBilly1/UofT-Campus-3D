// Sample world positions independently of the model's local axes.
// The player must be able to leave the public pavement, walk along
// the recess and reach a closed leaf. Both flanking rails stay solid.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus');
let checks=0;
for(const [name,cx,start,end,sign,w,floor]of [
  ['Chulo',-157.99,638.41,640.60,1,.203,.18],
  ['Celeb',-146.81,638.41,640.506,1,.18,.18],
  ['463',-111.726,621.28,618.405,-1,.188,.18],
  ['525',-332.461,622.26,619.046,-1,.173,.18],
  ['525 side',-328.57,622.26,619.222,-1,.146,.18]
]){
  for(const offset of [-w,0,w]){
    const x=cx+offset;
    for(let j=0;j<=100;j++){
      const y=start+(end-.26*sign-start)*j/100;
      assert(pass(x,y),name+' approach '+[x,y]);
      if(j>94)assert(Math.abs(height(x,y)-floor)<.002,name+' threshold');
      checks++;
    }
    for(const k of [-.16,0,.16]){
      assert(!pass(x,end+k),name+' closed leaf '+[x,end+k]);checks++;
    }
  }
}
for(const x of [-169.12,-165.86,-163.98,-160.42]){
  const end=x===-165.86||x===-163.98?33:50;
  for(let i=0;i<=end;i++){
    const y=640.22+i*.064;
    assert(!pass(x,y),'398 court rail '+[x,y]);checks++;
  }
}
for(const x of [-165.187,-164.92,-164.652]){
  for(let j=0;j<=156;j++){
    const y=638.71+j*.03;
    assert(pass(x,y),'398 approach '+[x,y]);checks++;
  }
  for(let i=0;i<5;i++){
    const y=640.97+i*.285;
    assert(Math.abs(height(x,y)-(.346+i*.171))<.002);
    assert(!pass(-165.79,y)&&!pass(-164.04,y));checks+=3;
  }
  for(const y of [642.349,642.711,643.375]){
    assert(pass(x,y)&&Math.abs(height(x,y)-1.03)<.002);checks++;
  }
  for(const y of [643.52,643.734,643.904]){
    assert(!pass(x,y));checks++;
  }
}
for(const x of [-132.488,-132.068,-131.648]){
  for(let j=0;j<171;j++){
    const y=620.41-j*.01;
    assert(pass(x,y)&&height(x,y)>.169,'471 transition '+[x,y]);checks++;
  }
}
for(const x of [-123.724,-128,-144.8,-143.63]){
  for(let j=0;j<=8;j++){
    const y=619.42-j*.09;
    assert(!pass(x,y)||height(x,y)>.16,'grade at '+[x,y,height(x,y)]);checks++;
  }
}
for(const y of [650.701,651.06,651.419]){
  for(let i=0;i<=50;i++){
    const x=-171.41+i*.04;
    assert(pass(x,y),'398 side approach '+[x,y]);checks++;
  }
  for(const [x,h]of [[-169.982,.246],[-169.615,.412],[-169.451,.578]]){
    assert(Math.abs(height(x,y)-h)<.001);
    assert(!pass(x,650.369)&&!pass(x,651.751));
    checks+=3;
  }
  assert(!pass(-169.194,y));checks++;
}
console.log(checks+' recess, entrance and guard samples at 394, 398, 463 and 525');
