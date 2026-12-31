// The two side flights fan outward. Treads and the collision query
// share station lines and agree at each inner riser. All cuts seal at
// the two planter returns, clear of the public sloped middle aisle.
import {v,M,B,tri,quad,slab,plate,curtain,pole,strip,span,bay,ccw,sides,disk,near,between} from './construction.js';
import {ShapeUtils,Vector2} from 'three';
import {highCourt,lowCourt,petals,westX,eastX,nw,sw,stepTape,rises,stepDepth,
        rampOutline,stationsRamp,rampLevel,riser,sidePlazas,returns} from './patio-grade.js';
const stone=new M(0xbdb6aa,.0214),gray=new M(0xa59c8d,.0214),joint=new M(0x706766,.33),
  chip=new M(0xacaba5,.0214),edge=new M(0x998d7d,.0214),
  rubber=new M(0x393733,.313),dark=new M(0x74716b,.3),rust=new M(0x895a4e,.445),
  sill=new M(0xb0a694,.0214),pebble=new M(0xb0a99d,.0212),
  silver=new M(0x888786,.446),warm=new M(0xb7ab99,.0217);
const base=-.879;
const clip=(p,k,h)=>{
  const out=[],u=a=>h*(a[0]-k),limit=1e-7;
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length],m=u(a),n=u(b);
    if(m>=-limit)out.push(a);
    if(m*n<0&&Math.abs(m)>limit&&Math.abs(n)>limit)out.push(between(a,b,m/(m-n)));
  }
  return out;
};
function rampStone(){
  // Intersect each triangle with successive grade breaks to avoid
  // interpolating a single chord across the two concave planter ends.
  const id=ShapeUtils.triangulateShape(rampOutline.map(([x,y])=>new Vector2(x,y)),[]);
  const vert=([x,y],d=0)=>v(x,y,rampLevel(x)+d);
  for(const indices of id)for(let k=1;k<stationsRamp.length;k++){
    const l=stationsRamp[k-1][0],r=stationsRamp[k][0];
    const p=clip(clip(indices.map(j=>rampOutline[j]),l,1),r,-1);
    for(let i=2;i<p.length;i++)tri(vert(p[0]),vert(p[i-1]),vert(p[i]),stone);
  }
  plate(rampOutline,base,edge,true);
  sides(ccw(rampOutline),(a,b)=>{
    if(Math.abs(a[0]-b[0])<.0001&&a[0]<1471)
      curtain(a,b,base,highCourt,gray);
  });
  for(const line of petals)for(let j=1;j<line.length;j++){
    const a=line[j-1],b=line[j];
    const A=vert(a),D=vert(b);
    if(A.z===lowCourt&&D.z===lowCourt)continue;
    if(D.z>lowCourt)tri(v(...a,lowCourt),v(...b,lowCourt),D,gray);
    if(A.z>lowCourt)tri(v(...a,lowCourt),D,A,gray);
  }
  for(const line of returns) {
    const a=line[0],b=line[1];
    const [x,y]=a;
    B(x,y-.106,base,b[0]+.036,y+.108,highCourt+.086,gray);
    B(x-.011,y-.118,highCourt+.086,b[0]+.047,y+.119,highCourt+.141,sill);
  }
  for(let i=1;i<stationsRamp.length;i++){
    const x=stationsRamp[i-1][0],u=stationsRamp[i][0];
    for(const [j,y]of [-1303.286,-1301.236].entries()){
      const g=t=>y+(t-1475)*(j===1?-.064:.037);
      const a=vert([x,g(x)],.003),b=vert([u,g(u)],.003),c=vert([u,g(u)+.014],.003),d=vert([x,g(x)+.014],.003);
      quad(a,b,c,d,joint);
    }
  }
  for(const [x,y,t] of [[1471.068,-1306.312,-1291.969],[1472.876,-1306.307,-1291.405],
      [1474.698,-1306.297,-1299.512],[1476.328,-1305.761,-1299.853],[1478.447,-1304.916,-1300.417],
      [1480.326,-1304.924,-1300.319],[1482.095,-1305.628,-1299.919]]){
    const p=(u,h)=>v(u,h,rampLevel(u)+.0035);
    quad(p(x,y),p(x+.014,y),p(x+.014,t),p(x,t),joint);
  }
}
function steps(line,k){
  for(let i=1;i<line.length;i++){
    const [a,y]=line[i-1],[b,t]=line[i],d=k?-1:1;
    const w=stepDepth,s=(x,h,z)=>v(x,h,z);
    const step=(u,r,h,m)=>{
      const A=s(a+u,y,h),B=s(b+u,t,h),C=s(b+r,t,h),D=s(a+r,y,h);
      if(d>0)quad(A,D,C,B,m);else quad(A,B,C,D,m);
    };
    const A=[westX,y],B=[westX,t],C=[a,y],D=[b,t];
    slab([A,C,D,B],base,highCourt,stone,gray,edge);
    for(let n=0;n<rises;n++){
      const u=n*w,r=u+w,q=riser(n),h=riser(n+1);
      if(n<rises-1){
        step(u,r,h,n%2?chip:pebble);
        step(r-.094,r-.052,h+.002,dark);
        step(r-.041,r-.024,h+.003,joint);
      }
      const l=s(a+u,y,q),b0=s(b+u,t,q),c=s(b+u,t,h),e=s(a+u,y,h);
      if(d>0)quad(e,c,b0,l,gray);else quad(e,l,b0,c,gray);
    }
    const u=(rises-1)*w;
    slab([[a+u,y],[b+u,t],[eastX,t],[eastX,y]],base,lowCourt,stone,edge,gray);
    const f=bay([a-.541,y],[b-.541,t]),count=Math.ceil(f.n/.389);
    f.bed(0,f.n,-.263,.264,highCourt+.003,gray);
    for(let j=0;j<count;j++)for(const l of [-1,0,1]){
      const q=l*.169;
      f.bed(f.n*j/count+.004,f.n*(j+1)/count-.005,q-.082,q+.081,highCourt+.0061,
        [chip,stone,pebble][(j+l+13)%3]);
    }
  }
}
function bands(a,b,w=.598){
  const f=bay(a,b),num=Math.ceil(f.n/.347),r=w/8;
  f.bed(0,f.n,-w/2,w/2,lowCourt+.0062,joint);
  for(let i=0;i<num;i++)for(let j=0;j<4;j++){
    const l=(j-2)*r*2+.006,u=l+r*2-.011;
    f.bed(f.n*i/num+.006,f.n*(i+1)/num-.005,l,u,lowCourt+.009,[gray,chip,stone,pebble][(i*3+j+Math.floor(i*.25))%4]);
  }
}
function cover(x,y,w,h){
  const z=lowCourt;
  B(x-w*.5,y-h*.5,z+.001,x+w*.5,y+h*.5,z+.012,silver);
  B(x-w*.5+.038,y-h*.5+.036,z+.012,x+w*.5-.038,y+h*.5-.038,z+.017,rust);
  for(const a of [-1,1])for(const b of [-1,1])
    pole(x+a*(w*.5-.058),y+b*(h*.5-.058),z+.017,z+.024,.016,silver,8);
}
export function courtSteps(){
  slab([[westX,nw],[eastX,nw],[eastX,-1262.3],[westX,-1262.3]],base,highCourt,stone,edge,edge);
  for(let i=0;i<15;i++){
    const y=-1262.91-1.574*i;
    B(westX,y,highCourt+.001,1473.737,y+.017,highCourt+.004,edge);
  }
  for(const x of [1471.417,1472.59])B(x,nw,highCourt+.001,x+.017,-1262.3,highCourt+.004,edge);
  for(const p of sidePlazas)slab(p,base,lowCourt,stone,edge,edge);
  rampStone();
  stepTape.forEach(steps);
  for(const [x,y,r] of [[1478.608,-1294.781,2.986],[1482.417,-1310.569,1.956],
      [1478.618,-1307.717,1.879],[1485.721,-1305.922,1.437]]){
    strip(disk(x,y,r,44),.012,-.009,lowCourt+.001,lowCourt+.004,rubber,rubber,null,true);
  }
  for(const [a,b]of [
    [[1476.629,-1311.046],[1485.264,-1306.556]],
    [[1478.613,-1315.23],[1484.406,-1306.139]],
    [[1482.552,-1308.935],[1485.011,-1311.211]],
    [[1475.421,-1291.518],[1482.191,-1299.629]],
    [[1482.811,-1303.567],[1488.494,-1303.309]],
  ])bands(a,b);
  cover(1482.421,-1310.547,.896,.849);
  cover(1478.586,-1307.66,.639,.688);
  cover(1478.793,-1293.841,.797,.633);
  cover(1485.759,-1305.914,.891,.843);
  const z=lowCourt;
  B(1483.765,-1309.061,z+.005,1484.071,-1308.749,z+.012,silver);
  for(let i=0;i<7;i++)B(1483.783+i*.039,-1309.035,z+.013,1483.805+i*.039,-1308.763,z+.018,dark);
}
