// Test both lowered entrances against the *baked* triangles, including
// neighbouring districts and the ground plates. The 8 mm tolerance
// covers the contrasting nosing and the compression of each packet.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const get=p=>import(process.cwd()+'/'+p)
const {addRanges,campusTriangles}=await get('tools/campus-triangles.js')
const {load}=await get('tests/access-audit.mjs')
const {coffee,coffeeHeight,wellPoint,cellar,cellarHeight,cellarPoint}=await get('src/simulation/kensington-well.js')
const read=p=>readFileSync(p,'utf8'),{meta,pass,height,sim}=load('Campus'),spans=new Map()
const shots=[]
for(const [no,profile,position,level] of [
  [22,cellar,cellarPoint,cellarHeight],
  [44,coffee,wellPoint,coffeeHeight]
]){
 const {l,r,nose,depth}=profile
for(let u=l+.359;u<r-.348;u+=.167)for(let k=nose+.018;k<depth-.412;k+=.0471){
 const p=position(u,k)
 shots.push({no,p,z:level(...p),hits:new Set,ok:pass(...p),dz:height(...p)-level(...p)})
}
}
for(let zone of ['Campus','Campus-market'])for(let g of JSON.parse(read('.cache/'+zone+'-groups.json'))){
 if (!g.spans?.length||!g.bounds?.every(Number.isFinite))continue
 const [x,y,z,X,Y,Z]=g.bounds
 if(x> -10.21||X< -16.2||y> -808.41||Y< -869.42||z>1.405||Z< -1.345)continue
 addRanges(spans,g,g.name)
}
for(let {p,indices,runs} of campusTriangles(read,meta,spans))for(const [n,s,t]of runs)
for(let i=s;i<t;i+=3){
 let a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2]
 const x=p[a],y=p[a+1],z=p[a+2],dx=p[b]-x,dy=p[b+1]-y,ex=p[c]-x,ey=p[c+1]-y,D=dx*ey-dy*ex
 if(Math.abs(D)<1e-7||Math.max(x,p[b],p[c])< -16.2||Math.min(x,p[b],p[c])> -10.21||Math.max(y,p[b+1],p[c+1])< -869.42||Math.min(y,p[b+1],p[c+1])> -808.4)continue
 for(let q of shots){
  const [X,Y]=q.p, u=((X-x)*ey-(Y-y)*ex)/D,v=((Y-y)*dx-(X-x)*dy)/D
  if(u>=-1e-7&&v>=-1e-7&&u+v<=1.0000002){
   const h=z+u*(p[b+2]-z)+v*(p[c+2]-z)
   if(Math.abs(h-q.z)<.008)q.floor=true
   if(h>q.z+.008&&h<q.z+1.81)q.hits.add(n+' @'+h.toFixed(3))
  }
 }
}
for(const no of [22,44]){
  const rows=shots.filter(q=>q.no===no)
  const fails=rows.filter(q=>!q.floor||!q.ok||Math.abs(q.dz)>.008||q.hits.size)
  console.log(no,rows.length,'samples',fails.length,'blocked or mismatched')
  for (const q of fails.slice(0,5))console.log(q)
  assert(rows.length>100)
  if(fails.length)process.exitCode=1
}
