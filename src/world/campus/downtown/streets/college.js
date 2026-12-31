// The ten independently surveyed routes meet at eight turnouts. They
// share a welded running surface. No second rail crosses a wheel slot.
import {M,v,quad,pole,basis,frame,plate,two,rod,steel,zinc,iron,white,dark,emitter} from '../geometry.js';
import {mast} from '../../streets/axis/fixtures.js';
import {routes} from './college-lines.js';
import {supports} from './college-masts.js';
import {castings} from './college-railbed.js';
import {sections,sectionAt,contactZ,railZ,collegeZ} from './college-profile.js';

const shoe=new M(0x373435,.241),cast=new M(0x6b685f,.416),slot=new M(0x242422,.291),
 nickel=new M(0xb1b1ad,.516),guard=new M(0x878982,.49),seal=new M(0x594f43,.38),
 paint=new M(0xddd9c9,.266),clay=new M(0xa09b8e,.0214),binding=new M(0x323434,.413),
 enamel=new M(0x51584e,.414),lamp=new M(0xffe9c4,1.61),porcelain=new M(0x897966,.31);
const parts=[shoe,cast,slot,nickel,guard];
// Top of the high rail tapers down to the western campus casting. At
// the eastern joint the thresholds match Yonge's existing flangeway.
function welded(){
  for(const [kind,rings] of castings){
    const profile=rings.map(loop=>loop.map(([x,y])=>[Math.fround(x),Math.fround(y)]));
    const mat=parts[kind];
    const top=(x,y)=>railZ(x,y)-[.0135,.008,.0158,0,.003][kind];
    // Remove the offset-curve slivers at switch tips before the
    // conversion to float positions in tile storage.
    plate(profile,top,mat,false,.0000011);
    if(kind===2)continue;
    const drop=[.003,.006,0,.016,.013][kind];
    for(const path of profile){
      for(let i=0;i<path.length;i++){
        const [x,y]=path[i],[u,t]=path[(i+1)%path.length];
        if(Math.hypot(x-u,y-t)<.003)continue;
        const a=top(x,y),b=top(u,t);
        quad(v(x,y,a-drop),v(u,t,b-drop),v(u,t,b),v(x,y,a),kind===3?cast:shoe);
      }
    }
  }
  // Beside each actual switch point the cover lies outside the stock
  // rail. Leave the moving tongue and the first direction change clear.
  for(const [i,line] of routes.entries()){
    if(i<2)continue;
    const f=frame(line[0],line[1]);
    const s=f.along.x>0?1:-1,side=i<6?-s:s;
    const at=(a,b,d=0)=>{
      const p=f.p(a,b*side,0);
      p.z=collegeZ(p.x,p.y)+.006+d;
      return p;
    };
    const cap=(l,r,a,b,z,m)=>{
      const q=[at(l,a,z),at(r,a,z),at(r,b,z),at(l,b,z)];
      quad(...(side<0?q.reverse():q),m);
    };
    cap(-1.459,-.239,.93,1.318,0,slot);
    for(let k=0;k<3;k++){
      const l=-1.446+k*.403;
      cap(l,l+.388,.941,1.311,.002,cast);
      for(const a of [.035,.346])for(const b of [.983,1.279])
        rod(at(l+a,b,.002),at(l+a,b,.005),.013,zinc,6);
      for(let j=0;j<6;j++)cap(l+.053+j*.052,l+.068+j*.052,1.015,1.236,.0032,shoe);
    }
  }
}
function luminaire(x,y,d,top){
  const p=(u,k,z)=>v(x+u,y+d*k,z);
  rod(p(0,0,top-.857),p(0,1.441,top-.163),.061,steel,9,.049);
  rod(p(0,1.441,top-.163),p(0,2.523,top-.127),.052,zinc,8,.043);
  rod(p(0,0,top-.021),p(0,1.8,top-.158),.019,zinc,6);
  const f=basis(x,y,d,0);
  f.box(-.182,2.281,top-.236,.182,2.822,top-.109,enamel);
  f.box(-.148,2.317,top-.254,.147,2.793,top-.23,lamp);
  for(let i=0;i<4;i++)f.box(-.135,2.353+i*.117,top-.257,.133,2.367+i*.117,top-.24,iron);
  emitter(p(0,2.551,top-.277),12.74,48,0xffe6be);
}
export function standard([id,x,y,kind],sign,z=collegeZ(x,y),arm){
  const top=z+(kind&2?7.534:8.105);
  if(kind&2){
    // Shared signal heads and TTC spans. The corner lights already
    // modelled at University itself use the unsplit curb-side masts.
    const name=id<130000?'MCCAUL ST':id<135566?'UNIVERSITY AVE':
      id<138255?'ELIZABETH ST':'BAY ST';
    if(typeof arm==='number')mast(x,y,v(-arm,0),-1,y< -1200?'QUEEN ST W':'DUNDAS ST W',true);
    else mast(x,y,v(0,sign),1,arm??name,false);
  }else{
    rod(v(x,y,z-.057),v(x,y,top),.132,steel,12,.08);
    pole(x,y,z-.032,z+.051,.194,iron,10);
    for(let k=0;k<6;k++){
      const t=k*Math.PI/3;
      pole(x+.155*Math.cos(t),y+.155*Math.sin(t),z+.04,z+.081,.022,zinc,6);
    }
    pole(x,y,z+.045,z+.162,.166,steel,12);
    pole(x,y,z+.16,z+.63,.142,steel,12);
    for(const a of [.589,2.166,5.831])pole(x,y,z+a,z+a+.044,.141,iron,12);
    const f=basis(x,y,-sign,0);
    f.box(-.078,-.134,z+.739,.078,-.081,z+1.113,iron);
    f.box(-.065,-.139,z+.756,.064,-.127,z+1.093,zinc);
  }
  if(kind&1)luminaire(x,y,sign,top);
  pole(x,y,6.784,6.923,.128,binding,12);
  pole(x,y,6.832,6.887,.137,zinc,12);
  return v(x,y,6.862);
}
export function lineContact(a,b,lines=routes){
  const dx=b.x-a.x,dy=b.y-a.y;
  const nodes=[[0,a],[1,b]];
  for(const line of lines){
    for(let j=1;j<line.length;j++){
      const [x,y]=line[j-1],[u,t]=line[j],d=dx*(t-y)-dy*(u-x);
      if(Math.abs(d)<1e-8)continue;
      const s=((x-a.x)*(t-y)-(y-a.y)*(u-x))/d;
      const r=((x-a.x)*dy-(y-a.y)*dx)/d;
      if(s<=0||s>=1||r<0||r>=1)continue;
      const X=x+r*(u-x),Y=y+r*(t-y);
      const z=lines===routes?contactZ(x,y)+(contactZ(u,t)-contactZ(x,y))*r:
        line[j-1][3]+r*(line[j][3]-line[j-1][3]);
      const p=v(X,Y,z+(lines===routes?.118:.207));
      if(nodes.some(q=>Math.abs(s-q[0])<.003))continue;
      nodes.push([s,p]);
      rod(v(X,Y,z),p,.019,steel,6);
      pole(X,Y,z+.039,z+.067,.048,binding,9);
      pole(X,Y,z+.075,z+.102,.05,porcelain,9);
    }
  }
  if(lines!==routes&&nodes.length===2)return 0;
  nodes.sort(([a],[b])=>a-b);
  for(let j=1;j<nodes.length;j++){
    const p=nodes[j-1][1],q=nodes[j][1];
    rod(p,q,.014,binding,6);
    if(j===1||j===nodes.length-1){
      const c=j===1?p:q,m=(j===1?q:p).sub(c);
      if(m.len()<1)continue;
      const along=m.unit();
      for(let k=0;k<5;k++)
        rod(c.add(along.scale(.451+k*.041)),c.add(along.scale(.473+k*.041)),.057,porcelain,9);
    }
  }
  return nodes.length-2;
}
function overhead(){
  for(const [i,line] of routes.entries()){
    for(let k=1;k<line.length;k++){
      const [x,y]=line[k-1],[u,t]=line[k];
      const a=v(x,y,contactZ(x,y)),b=v(u,t,contactZ(u,t));
      rod(a,b,.014,seal,6);
      if(i>=2&&k===1){
        rod(a,b,.032,cast,8);
        rod(a.add(v(0,0,.047)),b.add(v(0,0,.047)),.026,steel,6);
      }
    }
  }
  for(const [a,b] of supports)lineContact(standard(a,1),standard(b,-1));
  // The north-south wires leave College on the two measured curved
  // trolley junctions. Return ties are anchored to the existing span poles.
  for(const i of [1,24]){
    const a=supports[i][0],b=supports[i+1][0];
    lineContact(v(a[1],a[2],6.837),v(b[1],b[2],6.837));
  }
}
export function collegeRail(){
  welded();
  overhead();
}

