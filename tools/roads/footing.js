// Test the baked walking grid against sub-cell paving triangles. A mesh can
// be watertight while the floor classifier silently rejects a narrow face.
// Load actual guide, site boxes and paths only after sampling the geometry.
import {pathToFileURL} from 'node:url';
import {readPacket} from '../read-packet.js';

export async function controller(base,read){
  const load=name=>import(pathToFileURL(base+'/src/simulation/'+name+'.js'));
  const {Controller}=await load('controller');
  const sim=new Controller('Campus');
  const unpack=name=>readPacket(Buffer.from(read('data/Campus/'+name+'.js').split('"')[1],'base64'));
  const boxes=unpack('sites');
  sim.colliders(new Float32Array(boxes.buffer,boxes.byteOffset+4,boxes.readUInt32LE(0)*4));
  sim.install(unpack('paths'),true);
  sim.install(unpack('guide'),false);
  return {sim,load};
}

export function footing(){
  const points=new Map();
  const R=6;
  let faces=0,samples=0;
  function scan(id,area,x,y,z,u,v,dz,r,s,ez){
    if(area<1e-7||area>=.002||z+Math.min(0,dz,ez)>.31||z+Math.max(0,dz,ez)<-.15)return;
    const dx=(dz*s-ez*v)/area,dy=(ez*u-dz*r)/area;
    if(dx*dx+dy*dy>1.15)return;
    faces++;
    const l=Math.ceil((x+Math.min(0,u,r))*R),b=Math.ceil((y+Math.min(0,v,s))*R);
    const h=Math.floor((x+Math.max(0,u,r))*R),t=Math.floor((y+Math.max(0,v,s))*R);
    for(let j=b;j<=t;j++)for(let i=l;i<=h;i++){
      const X=i/R-x,Y=j/R-y,p=X*s-Y*r,q=Y*u-X*v;
      if(Math.min(p,q,area-p-q)<-1e-11)continue;
      samples++;
      const key=i+'_'+j,H=z+dx*X+dy*Y;
      if(!points.has(key)||points.get(key).H<H)points.set(key,{id,i,j,H,area});
    }
  }
  async function audit(base,read,report){
    const {sim,load}=await controller(base,read);
    const {blocked,playable}=await load('campus/scene');
    const {ground,R:actual}=await load('campus/trail-grade');
    const {collides}=await load('barriers');
    if(actual!==R)throw Error('Road footing grid needs updating');
    const {boxes}=sim.sim;
    let missing=0;
    for(const {id,i,j,H,area} of points.values()){
      const x=i/R,y=j/R;
      if(ground(x,y)||playable(x,y)||collides(x,y,boxes)||!blocked(x,y,boxes,H))continue;
      // Exclude legal outer edges. A surrounded, isolated void through a
      // sliver of a nominally traversable surface should never be a wall.
      const open=(a,b)=>!!ground(a/R,b/R)&&!blocked(a/R,b/R,boxes,H);
      let pairs=0,near=0,far=0;
      for(const [u,v] of [[1,0],[0,1],[1,1],[1,-1]]){
        const plus=open(i+u,j+v),minus=open(i-u,j-v);
        near+=plus+minus;
        far+=open(i+4*u,j+4*v)+open(i-4*u,j-4*v);
        pairs+=plus&&minus;
      }
      if(!pairs||near<4||far<4)continue;
      missing++;
      report('footing-void',x,y,id,{z:H,cell:[i,j],area:area/2,pairs,near,far},'error');
    }
    return {faces,samples,cells:points.size,missing};
  }
  return {scan,audit};
}
