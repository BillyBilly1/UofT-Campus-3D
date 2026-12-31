import {stoops} from '../src/simulation/campus/crescent-houses.js';
import {strict as assert} from 'node:assert';
import {load} from './access-audit.mjs';
import {list} from '../src/simulation/campus/locations.js';
import {placesFor,matches} from '../src/ui/places.js';
import {marketBase,east,north} from '../src/simulation/spadina-origin.js';
import {list as dundas} from '../src/simulation/chinatown/locations.js';
const {pass,meta,sim:w,height}=load('Campus');
const places=placesFor('Campus',meta.stops);
assert.equal(places.length,list.length);
assert.ok(places.every(p=>p.title));
const fail=[];
for (const [i,{pose:p}] of list.entries()){
  if(i<528)continue;
  if(!pass(p.x,p.y)||!w.jump(i))fail.push('blocked M'+(i+1));
  const q=w.step(0,0,0);
  if(Math.hypot(q[0]-p.x,q[1]-p.y)>.3)fail.push('landing M'+(i+1));
}
for(const [i,{pose:p}] of dundas.entries()){
  const item=places[i+marketBase];
  assert(Math.hypot(item.x-east-p.x,item.y-north-p.y)<.01);
}
for(const text of ['Nassau','Sonic Boom','Queen Street West','Hotel Ocho','皇后西街','杜邦站','肯辛顿市场','华隆超级市场']){
  if(!matches(places,text).length)fail.push('missing '+text);
}
for(const [from,to] of [[607,614],[614,585],[585,598],[544,600],[600,544],[108,611],[611,108],[607,568],[586,606],[539,597]]){
  const {x,y}=list[to-1].pose;
  if(!w.jump(from-1)) throw Error('jump '+from);
  w.step(0,0,0);
  const t=performance.now(), n=w.plan(x,y);
  const dt=Math.round(performance.now()-t),len=Math.round(w.routeLength());
  if(!n){fail.push([from,to,'no route']);console.error('no route',from,to);continue}
  w.follow();
  let q;
  for(let i=0;i<20000;i++) {
    q=w.step(.1,256,0);
    if(!q[7])break;
  }
  const err=Math.hypot(x-q[0],y-q[1]);
  if(err>.62)fail.push([from,to,err]);
  console.log(from,to,len+'m',dt+'ms',n,'delta',err.toFixed(2),'at',q[0].toFixed(2),q[1].toFixed(2));
}
assert.deepEqual(fail,[]);
for(const [x,y,h] of [[151.97,-1306.87,.18],[150.37,-532.87,.18],[143.57,-545.27,.134],
    [154.37,-258.87,.012],[137.17,-263.27,.012],[150.51,359,.322],[142,366,.322]]) {
  assert(Math.abs(height(x,y)-h)<.01,'ground '+[x,y,height(x,y),h]);
}
for(const x of [137,155])for(let y=398;y<490;y+=.5)assert(pass(x,y),'Sussex lane '+x+','+y);
assert(!pass(146,433),'trench');
// Real step edges, followed by the upper landing, at 235 Spadina.
for(const [u,v,h] of [[21.06870,-188.79175,.145],[21.69953,-188.80647,.296],
 [21.96646,-188.81270,.447],[22.23338,-188.81893,.598],[22.50031,-188.82516,.749],[23.01817,-188.83725,.749]]){
  const x=u+east,y=v+north;
  assert(pass(x,y),'tea step '+[x,y]);
  assert(Math.abs(height(x,y)-h)<.006,'tea height '+[x,y,height(x,y),h]);
}
assert(!pass(23.50704+east,-188.84865+north));
for(const [x,y] of [[148,138],[135,109],[150.77,-99.67],[131.57,-94.07],[158.77,-262.87],[132.37,-263.27]])
  assert(Math.abs(height(x,y)-.002)<.008,'road contact '+[x,y,height(x,y)]);
// Walk the real route. The pole in front of 580 needs a slight detour.
for(const {number,x,y} of stoops) {
  assert(!pass(x+.32,y),'closed door '+number);
  assert(!pass(x+.55,y+.67)&&!pass(x+.55,y-.67),'handrails '+number);
  for(const [dx,z] of [[1.18,.146],[.93,.313],[.66,.473],[.4,.633]]) {
    assert(pass(x+dx,y),'tread '+number);
    assert(Math.abs(height(x+dx,y)-z)<.006,'riser '+number);
  }
  assert(w.land({x:129.16,y,floor:height(129.16,y),yaw:0,pitch:0}));
  for(const target of [x+.41,129.16]){
    assert(w.plan(target,y),'porch plan '+number);
    w.follow();
    let p;
    for(let i=0;i<300;i++){
      p=w.step(.05,256,0);
      if(!p[7])break;
    }
    assert(Math.hypot(p[0]-target,p[1]-y)<(target===129.16?.45:.035),'porch arrival '+number+' at '+p[0]+','+p[1]);
  }
}
console.log('walked',stoops.length,'Crescent porches from both directions');
// The oblique Richmond crossings and the uncurbed ends of Graffiti
// and Lot Street lanes overlap in plan. Use the highest visible face.
for(const [x,y,h] of [[104.77,-136.87,.329],[161.17,-96.87,.125],[215.17,-185.67,.156],
  [215.17,-197.67,.156],[162.77,-276.07,.119],[207.17,-177.67,.14],[103.57,-137.27,.148],[132.37,-1561.27,.004],
  [161.97,-735.27,.004],[132.77,-716.47,.004],[114.37,900.73,.006],
  [114.77,1053.13,.004],[162.37,-848.07,.006],[161.57,-604.87,.004],
  [114.77,1045.93,.004],[116.37,1269.93,.004],[161.57,-743.27,.004],
  [129.97,900.33,.004],[116.37,1262.33,.004],[116.77,1567.53,.004],
  [131.97,1567.53,.004],[117.17,1688.33,.004],[131.97,-1549.67,.145],[166.77,-1564.07,.145],
  [165.57,-1502.87,.145],[129.97,-1493.27,.145],[165.57,-1498.87,.004],
  [154.37,-1624.87,.13],[217.17,-188.47,.137],[140.37,-436.47,.021],
  [137.97,-284.87,.161],[214.37,-188.07,.002],[151.17,-355.27,.189]]){
  assert(Math.abs(height(x,y)-h)<.009,'curb '+[x,y,height(x,y),h]);
}
