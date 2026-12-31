// Coordinates and roof profiles are separately specified from the model.
// Build each actual cross-street branch, including its own yard obstacles.
import assert from 'node:assert/strict';
import {bloorStair,howlandWalks} from '../src/simulation/campus/bloor-stairs.js';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {beyond} from '../src/world/campus/buildings/bloor/deeper.js';
import {crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let hits=0,triangles=0,clear=0,axis=0;
const fronts=[
  [357499,8,9,[5.318,7.502],-7.32,-4.51,-2.722,-1.344],
  [360077,18,19,[1.737,11.692],-7.05,-4.135,-2.281,0],
  [357887,4,1,[6.58],-10.54,-4.383,-2.354,0],
  [357681,5,2,[1.003,12.73],-8.92,-2.88,-1.203,0],
  [357528,4,5,[5.227,7.015],-6.68,-4.19,-2.358,0],
];
for(const [id,i,j,doors,gate,start,end,facade] of fronts){
  const row=[...backs,...beyond].find(r=>r[0]===id),ring=row[2];
  const origin=new V(...ring[i]),right=new V(...ring[j]).sub(origin).unit();
  const inside=new V(-right.y,right.x,0),tris=[];
  const first=scene.v.length,obstacles=scene.obstacles.length;
  crossFront(...row);
  const boxes=scene.obstacles.slice(obstacles);
  assert.ok(boxes.length>=2);
  function point(k){
    const d=scene.v[k].p.clone().sub(origin);
    return new V(dot(d,right),dot(d,inside),d.z);
  }
  for(let k=first;k<scene.v.length;k+=3){
    const a=point(k),u=point(k+1).sub(a),v=point(k+2).sub(a);
    const area=u.cross(v).len();
    assert.ok(Number.isFinite(area)&&area>1e-8,id+' triangle '+k);
    tris.push([a,u,v,scene.v[k].gloss]);
  }
  triangles+=tris.length;
  function ray(from,dir,lo,hi,glass=0){
    const o=new V(...from),d=new V(...dir);
    let dist=Infinity,mat;
    for(const [a,e,f,g]of tris){
      const p=d.cross(f),det=dot(e,p);
      if(det<=1e-9)continue;
      const s=o.sub(a),u=dot(s,p)/det;
      if(u<0||u>1)continue;
      const q=s.cross(e),v=dot(d,q)/det;
      if(v<0||u+v>1)continue;
      const t=dot(f,q)/det;
      if(t>.0001&&t<dist){dist=t;mat=g;}
    }
    const msg=id+' '+from+' → '+dir+' hit '+dist+' mat '+mat+' wanted '+lo+'..'+hi;
    assert.ok(dist>=lo&&dist<=hi&&(!glass||mat===glass),msg);
    hits++;
  }
  function window(x,z,y=.117,depth=3){
    for(const s of [-.035,0,.035]){
      ray([x-depth*s,y-depth,z],[s,1,0],depth-.003,depth+.003,z>=3.9?-7:-6);
    }
    ray([x,y+.011,z],[0,1,0],.029,1.273);
  }
  function roof(x,y,z,err=.09){ray([x,y,14],[0,0,-1],14-z-err,14-z+err);}
  for(const x of doors){
    const coords=howlandWalks[axis++];
    assert.equal(coords[4],6);
    for(const [k,y] of [gate,start,end,facade].entries()){
      const p=origin.add(right.scale(x)).add(inside.scale(y));
      assert.ok(Math.hypot(p.x-coords[k][0],p.y-coords[k][1])<.002,id+' mismatched stair axis');
    }
    const entry=origin.add(right.scale(x)).add(inside.scale(facade));
    assert.equal(bloorStair(entry.x,entry.y),-1);
    const porch=entry.sub(inside.scale(.383));
    assert.equal(bloorStair(porch.x,porch.y),1.125);
    for(let y=gate-.415;y<facade-.1;y+=.092)for(const side of [-.26,0,.26]){
      const p=origin.add(right.scale(x+side)).add(inside.scale(y));
      for(const b of boxes)assert.ok(p.x<b.left-.25||p.x>b.right+.25||p.y<b.bottom-.25||p.y>b.top+.25,id+' door blocked '+[x,y]);
      clear++;
    }
    for(let n=0;n<6;n++){
      const y=start+(n+.5)*(end-start)/6;
      const tread=origin.add(right.scale(x)).add(inside.scale(y));
      assert.ok(Math.abs(bloorStair(tread.x,tread.y)-(.325+.16*n))<.001);
      for(const s of [-1,1]){
        const rail=tread.add(right.scale(.703*s));
        assert.equal(bloorStair(rail.x,rail.y),-1);
      }
      for(const off of [-.547,.534])ray([x+off,y,2.01],[0,0,-1],1.682-.16*n,1.689-.16*n);
    }
    ray([x,end+.148,2.11],[0,0,-1],.979,.994);
    window(x,2.24,facade+.117);
  }
  // Check at least one true side reveal on the municipal tangent, with
  // the observer outside looking into the room, and a roof return.
  const sideIndex={357499:9,360077:2,357887:1,357681:2,357528:5}[id];
  const p=new V(...ring[sideIndex]),q=new V(...ring[(sideIndex+1)%ring.length]);
  const u=q.sub(p),dir=u.unit(),back=new V(-dir.y,dir.x,0);
  const taps=u.len()>12.83?3:u.len()>6.32?2:1;
  const target=p.add(u.scale(.511/taps)).add(dir.scale(.142)).sub(origin);
  const x=dot(target,right),y=dot(target,inside),dx=dot(back,right),dy=dot(back,inside);
  ray([x-3*dx,y-3*dy,5.172],[dx,dy,0],3.114,3.12,-7);
  ray([x+.138*dx,y+.138*dy,5.172],[dx,dy,0],.035,1.021);
  if(id===357499){
    for(const x of [1.318,2.813,5.346,7.511,10.019,11.604]){
      window(x,5.147);
      if(x<4||x>9)window(x,2.54);
    }
    for(const x of [3.079,9.654]){
      window(x-.353,8.359,.688);
      roof(x,.678,10.53,.129);
    }
    roof(6.73,4.859,10.362,.116);
    roof(6.373,-.569,4.399);
    roof(5.83,16.679,7.122,.04);
  }else if(id===360077){
    window(2.026,5.497,-1.157);window(11.344,5.477,-1.753);
    window(5.05,2.651,.026);window(8.264,2.478,-.04);
    window(5.063,5.604,.026);window(8.22,5.33,-.04);
    window(4.498,8.181,.534);window(8.68,8.118,.566);
    roof(4.879,.533,10.007,.138);roof(8.644,.66,9.904,.113);
    roof(6.678,3.284,10.59,.197);
    roof(1.704,16.201,6.97,.035);
  }else if(id===357887){
    for(const z of [2.412,5.248,7.928]){
      window(1.519,z,-.767);
      window(2.177,z,-.767);
      window(.412,z,-.412+.117*Math.SQRT2);
    }
    window(4.383,2.528);window(6.781,5.27);
    window(5.341,8.034,1.307);
    roof(1.807,.968,11.244,.067);roof(5.89,5.841,9.092);
    ray([10,3.794,7.65],[-1,0,0],1.415,1.428,-7);
    ray([7.28,-1.281,2.617],[0,0,1],1.092,1.107);
  }else if(id===357681){
    for(const z of [2.366,5.17]){
      window(3.414,z);window(7.438,z,.633);window(10.658,z);
    }
    for(const x of [2.552,11.45])window(x+.286,7.973,-.119);
    window(6.363,8.283,1.307);
    for(const x of doors)roof(x,-.659,3.95,.112);
    roof(6.216,4.682,9.426,.02);
    ray([-2,6.802,7.681],[1,0,0],1.85,1.865,-7);
  }else{
    for(const x of [2.218,10.082]){
      window(x,2.239,-.599);window(x+.177,5.232,-.599);
      window(x+.122,8.103,-.667);
      roof(x,.354,11.011);
    }
    for(const x of [4.704,5.671,6.647,7.604])window(x,5.471,-.344);
    ray([6.134,-2.143,2.532],[0,0,1],1.287,1.324);
    roof(6.155,5.416,10.95,.202);
  }
}
console.log(triangles+' non-degenerate triangles, '+hits+' rays and '+clear+' clear approaches at five Howland houses');
