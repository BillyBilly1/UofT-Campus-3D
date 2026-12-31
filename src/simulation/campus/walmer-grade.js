// The western end of Davenport rises behind the pavement. Keep the
// grade and the three-dimensional mesh on the same triangle diagonals.
export const eastRows=[
  // Walmer edge terrain level, break beside the low historic stone
  // enclosure, and matching section of the existing escarpment at -12.
  [1872.125,-60.689,.124,-54.431,.139,-48.712,.139,-37.049,-.04],
  [1876.075,-60.587,.139,-53.115,.142,-46.964,.145,-34.061,.09],
  [1879.755,-60.546,.142,-55.382,.144,-44.637,.216,-31.851,.12],
  [1888.125,-60.519,.142,-56.663,.147,-46.441,1.396,-34.15,2.67],
  [1894.185,-60.47,.144,-56.546,.152,-46.24,2.504,-32.416,5.09],
  [1901.285,-60.355,.771,-56.163,1.113,-44.391,5.94,-32.062,10.12],
  [1908.125,-60.267,1.82,-55.819,2.077,-44.443,8.957,-32.366,13.3],
  [1913.025,-60.187,2.771,-55.412,3.189,-44.913,10.708,-32.05,15.82],
  [1918.405,-60.102,3.811,-55.228,4.338,-44.173,13.924,-31.655,18.49],
  [1932.125,-59.783,6.998,-54.933,8.216,-43.597,17.268,-33.171,19.87],
  [1950.125,-59.498,11.89,-54.117,13.453,-43.13,19.446,-32.217,21.63],
  [1968.125,-59.358,15.763,-53.82,17.516,-41.442,21.771,-31.852,23],
  [2000,-58.697,20.114,-53.09,20.263,-41.205,22.778,-31.392,23.7],
];

function stations([y,x,z,c,h,f,t,x1,high]){
  return [[x,y,z],[c,y,h],[f,y,t],[x1,y,(t+high)*.5],[-12,y,high]];
}
const sections=eastRows.map(stations);
function elevation(a,b,c,x,y){
  const q=x-a[0],w=y-a[1],dx=b[0]-a[0],dy=b[1]-a[1],u=c[0]-a[0],v=c[1]-a[1];
  const det=dx*v-u*dy;
  const p=(q*v-w*u)/det,t=(dx*w-dy*q)/det;
  if(p<-.000001||t<-.000001||t+p>1.000001)return -1;
  return a[2]+(b[2]-a[2])*p+(c[2]-a[2])*t;
}
function terrain(x,y){
  if(x>=-12){
    // Same shift as escarpment.js. The 3 m pivot of the analytic
    // profile sits within its single -12 to +8 m mesh cell.
    const shift=x<8?-7.875+.01875*(x+12):.075*(x<108?x-108:Math.max(0,x-138));
    const t=y-shift;
    if(t<1887.63)return 0;
    if(t<1896)return .12+2.55*(t-1887.63)/8.37;
    if(t<=1902.06)return 2.67+2.42*(t-1896)/6.06;
    return 5.09+5.03*(t-1902.06)/7.1;
  }
  const j=eastRows.findIndex(r=>r[0]>y);
  if(j<1)return .124;
  const a=sections[j-1],b=sections[j];
  for(let i=1;i<a.length;i++){
    const z=Math.max(elevation(a[i-1],a[i],b[i],x,y),elevation(a[i-1],b[i],b[i-1],x,y));
    if(z>-.05)return z;
  }
  return .124;
}
const p=[[-59.00,1890.953],[-53.67,1891.28],[-35.34,1892.41],[-29.53,1893.97],[-25.93,1893.83],[-20.41,1892],[-17,1890.71],[-13.86,1887.7],[-11.16,1884.5],[-8.61,1882.32],[-5.17,1880.88],[-.93,1879.58]];
export const hillsideTrail=[];
for(let i=1;i<p.length;i++){
  const [x,y]=p[i-1],[u,t]=p[i],d=Math.hypot(u-x,t-y);
  const n=Math.ceil(d/.481),dx=(u-x)/d,dy=(t-y)/d;
  const at=(j,s)=>{
    // Mitre the joints once to avoid hanging corners and exposed turf.
    let a=dx,b=dy;
    if(j===0&&i>1||j===n&&i<p.length-1){
      const h=j===0?i-2:i,l=h+1;
      const ux=p[l][0]-p[h][0],uy=p[l][1]-p[h][1],m=Math.hypot(ux,uy);
      a+=ux/m;b+=uy/m;
      const r=a*dx+b*dy;a/=r;b/=r;
    }
    const k=x+(u-x)*j/n-b*s*.728,q=y+(t-y)*j/n+a*s*.728;
    return [k,q,Math.max(.145,terrain(k,q))+.035];
  };
  for(let k=0;k<n;k++)hillsideTrail.push([at(k,-1),at(k+1,-1),at(k+1,1),at(k,1)]);
}
export function hillsideLevel(x,y,base){
  if(x< -60.4||x>274||y<1879.3||y>1895)return base;
  let h=Math.max(base,terrain(x,y));
  if(y>=1878&&x<=.38)for(const [a,b,c,d]of hillsideTrail){
    if(x<Math.min(a[0],b[0],c[0],d[0])||x>Math.max(a[0],b[0],c[0],d[0]))continue;
    h=Math.max(h,elevation(a,b,c,x,y),elevation(a,c,d,x,y));
  }
  if(x>118&&x<128&&y>1886){
    // The first flight of Baldwin Steps below the northern map limit.
    const u=8.62,v=14.43,m=Math.hypot(u,v);
    const along=((x-120.65)*u+(y-1887.63)*v)/m;
    const side=((x-120.65)*v-(y-1887.63)*u)/m;
    if(Math.abs(side)<1.52&&along>=-1.27)h=Math.max(h,.16+.17*Math.ceil(Math.max(0,along-1.25)*38/(m-2.54)));
  }
  return h;
}
