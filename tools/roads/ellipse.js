// All fits operate near the local origin. Fitting an ellipse to global
// coordinates makes a 1 m endcap near the edge of the world ill-conditioned.
const minRadius=.55, maxRadius=22;
function solve(rows) {
  const n=rows.length;
  for(let i=0;i<n;i++) {
    let pivot=i;
    for(let j=i+1;j<n;j++) if(Math.abs(rows[j][i])>Math.abs(rows[pivot][i]))pivot=j;
    [rows[i],rows[pivot]]=[rows[pivot],rows[i]];
    const p=rows[i][i];
    if(Math.abs(p)<1e-10)return;
    for(let j=i;j<=n;j++)rows[i][j]/=p;
    for(let k=0;k<n;k++) if(k!==i) {
      const f=rows[k][i];
      for(let j=i;j<=n;j++)rows[k][j]-=f*rows[i][j];
    }
  }
  return rows.map(row=>row[n]);
}
// Given x' Q x = 1, apply the Cholesky factor to recover the ordered
// unit-circle samples. Refuse reflex corners, reversed island holes and
// arbitrary arcs that happen to share a bounding rectangle.
function validate(point,n,x,y,a,b,c,closed) {
  const det=a*c-b*b;
  if(a<=0 || det<=0)return;
  const delta=Math.hypot(a-c,2*b);
  const r=Math.sqrt(2/(a+c-delta)),s=Math.sqrt(2/(a+c+delta));
  if(s<minRadius-.015||r>maxRadius+.015||r>s*2.41)return;
  const k=Math.sqrt(a),h=b/k,g=Math.sqrt(det/a),span=closed?2*Math.PI:Math.PI;
  const step=span/n;
  let angle=0,error=0,px,py;
  for(let j=0;j<=n;j++){
    const [u,v]=point(j),p=k*(u-x)+h*(v-y),q=g*(v-y);
    error=Math.max(error,Math.abs(Math.hypot(p,q)-1)*r);
    if(error>Math.min(.022,r*.013))return;
    if(j){
      const turn=Math.atan2(px*q-py*p,px*p+py*q);
      if(turn<step*.64 || turn>step*1.4)return;
      angle+=turn;
    }
    px=p;py=q;
  }
  if(Math.abs(angle-span)>.031)return;
  return {x,y,r,s,n,closed,fit:'conic',error};
}
// A closed fit needs five coefficients. Use a well-scaled least-squares
// system and require every radial residual and every interval to pass.
export function closedConic(loop) {
  const n=loop.length;
  if(n<5 || n>256)return;
  let x=0,y=0;
  for(const p of loop){x+=p[0];y+=p[1];}
  x/=n;y/=n;
  const M=Array.from({length:5},()=>new Float64Array(6));
  for(const [u,v] of loop){
    const a=u-x,b=v-y;
    if(Math.abs(a)>45 || Math.abs(b)>45)return;
    const row=[a*a,2*a*b,b*b,2*a,2*b,1];
    for(let i=0;i<5;i++)for(let j=0;j<6;j++)M[i][j]+=row[i]*row[j];
  }
  const solution=solve(M);
  if(!solution)return;
  const [a,b,c,d,e]=solution,det=a*c-b*b;
  if(det<=0||a<=0)return;
  const dx=(b*e-c*d)/det,dy=(b*d-a*e)/det,k=1-d*dx-e*dy;
  if(k<=0)return;
  return validate(i=>loop[i%n],n,x+dx,y+dy,a/k,b/k,c/k,true);
}
// The two endpoints of a half ellipse are opposite. In the basis of
// the terminal diameter, only two independent coefficients remain.
// Quick bounds keep the cost small on long 2 m strip tessellations.
export function halfConic(point,i,n,x,y,rx,ry,rr,firstLength2,knownHub) {
  if(n<(knownHub?4:5)||n>128||rr<minRadius**2||rr>maxRadius**2)return;
  const ratio=firstLength2*n*n/rr;
  if(ratio<.5||ratio>120)return;
  const mid=point(i+(n>>1)),cross=rx*(mid[1]-y)-ry*(mid[0]-x);
  if(cross<.32*rr || cross>2.45*rr)return;
  let aa=0,ab=0,bb=0,f=0,g=0;
  for(let j=1;j<n;j++){
    const p=point(i+j),u=p[0]-x,v=p[1]-y;
    const a=(rx*u+ry*v)/rr,b=(rx*v-ry*u)/rr;
    if(b<=0||Math.abs(a)>2.5||b>2.5)return;
    const l=2*a*b,r=b*b,t=1-a*a;
    aa+=l*l;ab+=l*r;bb+=r*r;f+=l*t;g+=r*t;
  }
  const det=aa*bb-ab*ab;
  if(det<=1e-10)return;
  const b=(bb*f-ab*g)/det,c=(aa*g-ab*f)/det,k=rr*rr;
  if(c<=b*b)return;
  return validate(j=>point(i+j),n,x,y,
    (rx*rx-2*b*rx*ry+c*ry*ry)/k,
    ((1-c)*rx*ry+b*(rx*rx-ry*ry))/k,
    (ry*ry+2*b*rx*ry+c*rx*rx)/k,false);
}
