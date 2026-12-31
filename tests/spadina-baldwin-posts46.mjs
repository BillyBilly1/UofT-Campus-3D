// Independent world stations and local metres measured on D45 façades.
// Reject omitted knee-height post mouldings as well as oversized barriers.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {linkRings,shopWalls} from '../src/world/campus/spadina-link/plan.js';
import {inside} from '../src/simulation/campus/axis.js';
const {pass}=load('Campus');
const rows=[
 [100,-3.85226,1.03639,317.948744,-728.55696,.01636442,-.99986609,1.293],
 [98,-2.64344,.66500,321.620092,-727.981854,.01632189,-.99986679,1.115],
 [96,-1.05466,1.51768,325.77652,-730.02378,.01632753,-.99986670,.733],
 [94,-3.81328,2.30755,331.07376,-727.933077,.01650102,-.99986385,1.714],
 [92,-2.79186,1.49671,336.212488,-730.26743,.01632245,-.99986678,1.073],
 [99,-4.28874,.87220,337.915299,-752.235697,-.00412638,.99999149,1.202],
 [101,-2.53649,2.96566,334.506636,-752.249763,-.00412638,.99999149,1.202],
 [103,-3.75853,.86451,327.749501,-750.281634,-.00389355,.99999242,1.421],
 [105,-3.43453,1.12055,322.03753,-752.156642,.00592745,.99998243,1.359],
 [107,-4.96188,1.79817,315.58916,-750.124818,-.00399405,.99999202,1.868],
 [39,-4.83278,.78673,.7372343,-537.920557,-.00218435,.99999761,1.828],
 [41,-1.13598,4.68954,-1.185468,-537.924756,-.00218435,.99999761,1.828],
];
const failures=[];
let tested=0;
for(const [n,l,r,x,y,nx,ny,d]of rows){
  const at=(u,t)=>[x-u*ny+nx*t,y+u*nx+ny*t];
  const free=(u,t)=>pass(...at(u,t));
  function expect(u,t,ok){
    tested++;
    if(free(u,t)!==ok)failures.push({n,u,t,ok});
  }
  const near=n===99?[-1.60374,.8722,-.882]:n===101?[.85866,.641]:
    n===103?[l+.182,r-.132]:[l+.151,r-.151];
  const rail=[100,98,94,92,105,107].includes(n);
  const k=[99,101,103].includes(n)?.121:.14022;
  for(const u of near){
    expect(u,d,false);
    expect(u,d+.24+k-.003,false);
    // A neighbouring return or the stair itself can already obstruct
    // the frontal ray. Isolate this post and check all four faces.
    const [cx,cy]=at(u,d);
    const post=linkRings.find(r=>r.length===4&&shopWalls.has(r)&&
      Math.hypot((r[0][0]+r[2][0])*.5-cx,(r[0][1]+r[2][1])*.5-cy)<.00005);
    if(!post)failures.push({n,missingPost:u});
    else for(const [a,b]of [[1,0],[-1,0],[0,1],[0,-1]])for(const off of [-.0001,.0001]){
      const m=k+.24+off;
      if(inside(...at(u+a*m,d+b*m),post,.24)!==(off<0))failures.push({n,u,a,b,off});
      tested++;
    }
    const returnWall=(u<0?[100,98,94,92,105]:[98,94,105,39]).includes(n);
    expect(u,d+.24+k+.003,!returnWall);
  }
  if(rail){
    expect(-.641,d+.24+.09348-.003,false);
    expect(-.641,d+.24+.09348+.003,true);
    expect((l+.189-.641)*.5,d,false);
  }
  if(n===98){
    for(const u of [.132,.138,.224]){
      expect(u,d,u===.132);
      if(u>.132){
        const hit=d+k+Math.sqrt(.24**2-(r-.151-k-u)**2);
        expect(u,hit+.003,true);
        expect(u,hit-.003,false);
      }
    }
  }
  // All 13 approaches must clear the porch right up to the
  // threshold. The recessed leaf carries a projecting pull below 96 mm.
  for(let j=-6;j<=6;j++){
    for(let t=3;t>.096;t-=.013)if(!free(j*.02,t)){failures.push({n,approach:j*.02,t});break;}
  }
  const width=s=>{
    for(let j=1;j<2400;j++)if(!free(s*j/1000,d))return j/1000;
    return Infinity;
  };
  console.log(n,'centre clearance L,R',width(-1),width(1));
}
console.log('Boundary samples',tested,'approaches',rows.length*13,'errors',failures.length);
assert.deepEqual(failures,[]);
