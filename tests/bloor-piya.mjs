// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
for(const id of [366,370,416,422,424,430]){
  const row=north.find(r=>r[0]===id);
  assert.equal(row[6],3);
  if(id>=416)assert.equal(row[5],10.33);
  const w=row[2]-row[1]-.012,x0=row[1]+.006,y0=row[3];
  const first=scene.v.length;
  const lights=scene.currentCity.lights.length;
  buildLot(row,1);
  if(id>=416){
    const sources=scene.currentCity.lights.slice(lights);
    assert.equal(sources.length,id===422?2:1);
    for(const {bulb} of sources){
      assert.ok(bulb.x>x0&&bulb.x<x0+w&&bulb.y>y0&&bulb.y<y0+6.5);
      assert.ok(bulb.z>2.25&&bulb.z<2.95);
    }
  }
  const tris=[];
  function point(j){
    const {x,y,z}=scene.v[j].p;
    return new V(x-x0,y-y0,z);
  }
  for(let j=first;j<scene.v.length;j+=3){
    const a=point(j),e=point(j+1).sub(a),f=point(j+2).sub(a);
    const area=e.cross(f).len();
    assert.ok(Number.isFinite(area)&&area>1e-8,id+' triangle '+j);
    tris.push([a,e,f,scene.v[j].gloss]);
  }
  triangles+=tris.length;
  function ray(from,direction,lo,hi,glass=0){
    const o=new V(...from),dir=new V(...direction);
    let depth=Infinity,material;
    for(const [a,e,f,g]of tris){
      const p=dir.cross(f),det=dot(e,p);
      if(det<=1e-9)continue;
      const s=o.sub(a),u=dot(s,p)/det;
      if(u<0||u>1)continue;
      const q=s.cross(e),v=dot(dir,q)/det;
      if(v<0||u+v>1)continue;
      const t=dot(f,q)/det;
      if(t>.0001&&t<depth){depth=t;material=g}
    }
    const detail=id+' '+from+' along '+direction+' hit '+depth+' material '+material;
    assert.ok(depth>=lo&&depth<=hi,detail+' expected '+lo+'..'+hi);
    if(glass)assert.equal(material,glass,detail);
    checks++;
  }
  function window(x,z,y=.153,glass=-7,back=2.012){
    for(const dx of [-.064,0,.064])ray([x-dx*3,y-3,z],[dx,1,0],2.997,3.003,glass);
    ray([x,y+.028,z],[0,1,0],.015,back);
  }
  if(id===422){
    for(const x of [w*.368,w*.651]){
      for(const side of [-1,1])window(x+side*.221,4.528);
      ray([x,-1,4.528],[0,1,0],1.044,1.048);
      window(x,5.227);window(x,7.677);
      ray([x,-1,6.301],[0,1,0],.951,.965);
    }
    ray([w*.508,-1,4.891],[0,1,0],.996,1.005);
    for(const x of [.584,1.196,1.68,2.216,2.881])window(x,1.428,.066,-6);
    for(const z of [.553,1.421,1.958]){
      ray([3.8575,-2,z],[0,1,0],2.818,2.829,-6);
      ray([3.69,.466,z],[-1,0,0],.529,.541,-6);
    }
    for(const x of [.433,.838,1.18,1.598,1.913,2.342,2.788])ray([x,.131,.733],[0,1,0],.1,.536);
    for(const x of [.665,1.826,3.191,4.531])ray([x,-2,2.435],[0,1,0],1.043,1.111);
  }else if(id===416||id===424){
    const coffee=id===424,x=w*(coffee?.511:.469);
    const half=coffee?1.337:1.396,flank=coffee?.587:.621,d=coffee?.611:.541;
    const depth=.061-d;
    for(const z of [4.763,5.796,7.552,8.922]){
      for(const dx of [-.448,.437])window(x+dx,z,depth,-7,2.303-depth-.028);
      for(const s of [-1,1]){
        const u=x+s*(half-flank*.519);
        const y=-d*.519+.061*Math.hypot(d,flank)/flank;
        for(const f of [-.076,0,.076])ray([u-f*2,y-2,z],[f,1,0],1.995,2.005,-7);
      }
    }
    for(const z of [4.094,6.835])ray([x+.112,-2,z],[0,1,0],2-d-.027,2-d+.011);
    ray([x,-.391,3.618],[0,0,1],.196,.298);
    ray([coffee?x-half-.234:x+half+.518,-1.4,coffee?7.687:4.626],[0,1,0],.669,1.144);
    if(coffee){
      for(let j=0;j<4;j++){
        const u=2.742+(j+.5)*(w-.218-2.742)/4;
        ray([u,-1,1.542],[0,1,0],1.067,1.079,-6);
        ray([u+.063,.096,2.41],[0,1,0],.089,.127);
      }
      for(const u of [1.811,2.016,2.196])ray([u,-1,1.483],[0,1,0],2.125,2.135,-6);
      ray([.826,-1,.744],[0,1,0],1.872,1.876);
      ray([.813,-1,1.747],[0,1,0],1.95,1.96,-6);
      ray([.813,.971,1.747],[0,1,0],.829,.833);
      ray([1.952,-1,.586],[0,1,0],2.125,2.135,-6);
      ray([4.442,-1.5,.594],[0,1,0],.743,.844);
      for(const j of [0,1,2]){
        ray([3.04+j*.538,.112,1.227],[0,1,0],.264,.289);
      }
      for(const y of [.291,.61,.912])ray([1.841,y,1.687],[1,0,0],.656,.663,-6);
      ray([2.559,-1,2.089],[0,1,0],.836,.918);
    }
  }else if(id===430){
    for(const x of [w*.344,w*.663]){
      for(const z of [4.616,5.784,7.673,8.558])window(x,z);
      for(const s of [4.274,7.093]){
        ray([x+.671,-1,s+.419],[0,1,0],.955,.965);
        ray([x,-1,s-.092],[0,1,0],.824,.84);
      }
    }
    for(const u of [.451,.75,1.013])ray([u,-1,1.349],[0,1,0],1.047,1.059,-6);
    ray([1.358,-1,1.134],[0,1,0],.389,.401);
    for(const u of [1.358,2.014,2.437])ray([u,-1,1.247],[0,1,0],1.243,1.251,-6);
    for(const u of [3.024,3.334,3.601])ray([u,-1,1.159],[0,1,0],1.628,1.638,-6);
    for(const x of [2.491,3.053])ray([x,-1,3.437],[0,1,0],.786,.792);
    ray([1.605,.139,1.326],[-1,0,0],.39,.4,-6);
    ray([3.244,.421,1.326],[-1,0,0],.381,.39,-6);
    ray([4.541,-1,1.195],[0,1,0],1.604,1.619);
    ray([4.553,-1,1.704],[0,1,0],1.557,1.594);
    ray([.252,.081,.837],[0,1,0],.034,.274);
    ray([2.407,.282,1.569],[0,1,0],.138,.459);
  }else{
    for(const k of [.185,.501,.814]){
      window(k*w+.132,4.381);window(k*w+.124,8.333);
    }
    ray([w*.442,-1,10.172],[0,1,0],.527,.693);
  }
}
console.log(checks+' rays, '+triangles+' non-degenerate triangles across Bloor 366, 370, 416, 422, 424 and 430');
