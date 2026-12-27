// Panel gaps and fan positions traced from the city 2025 orthophoto.
// Elevations and internal equipment clearances are approximate.
import { flue } from '../flues.js';
import { M,V,B,pole,quad,rod,group,steel,frame,chalk,glazing } from './details.js';
import { railPane } from '../interiors.js';
import { tri } from '../bloor/detail.js';
const mono=new M(0x24374b,0.53), silver=new M(0xb6c0bd,0.44),
  black=new M(0x1f272b,0.186), duct=new M(0xdadad2,0.38);

export function fan(x,y,h,r){
  B(x-r-0.043,y-r-0.043,h,x+r+0.043,y+r+0.043,h+0.74,steel);
  pole(x,y,h+0.718,h+0.929,r,chalk,24);
  pole(x,y,h+0.911,h+0.936,r*0.949,black,24);
  const p=(angle,t,z)=>new V(x+t*r*Math.cos(angle),y+t*r*Math.sin(angle),h+z);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    quad(p(a,0.095,1.053),p(a+0.132,0.899,1.081),p(a+0.591,0.868,0.954),p(a+0.684,0.151,0.997),silver);
  }
  pole(x,y,h+0.923,h+1.154,r*0.183,duct,10);
  for(let j=0;j<4;j++)rod(p(j*Math.PI/4,1,1.113),p(j*Math.PI/4,-1,1.113),0.031,frame,5);
}

function array(x,y,n){
  const end=x+n*1.126;
  B(x,y,38.294,end,y+2.336,38.436,silver);
  for(let j=0;j<n;j++){
    const a=x+1.126*j+0.034,b=a+1.061;
    for(const k of [0,1]){
      const c=y+0.041+k*1.147,d=c+1.104,z=38.442+k*0.149;
      quad(new V(a,c,z),new V(b,c,z),new V(b,d,z+0.144),new V(a,d,z+0.144),mono);
    }
  }
  for(const u of [x+0.259,end-0.269]) {
    B(u-0.061,y+0.21,38.18,u+0.062,y+2.167,38.316,steel);
    rod(new V(u,y+0.154,38.44),new V(u,y+2.131,38.657),0.051,frame,5);
  }
  for (let j=0;j<=n;j++) {
    const u=x+1.126*j;
    rod(new V(u,y+0.017,38.438),new V(u,y+2.307,38.731),0.023,silver,4);
    if(j%3===0||j===n) B(u-0.038,y+2.142,38.182,u+0.038,y+2.238,38.728,steel);
  }
  B(x,y+2.289,38.659,end,y+2.351,38.743,steel);
}

export function bahenEnergy(){
  group('Bahen Centre / photovoltaic arrays, atrium and vents');
  // Separate banks around the northern roof access, flues and drum.
  const rows=[
    [[356.2,2],[368.63,7],[377.55,6],[385.3,7],[394.62,7],[403.62,7],[412.95,4],[419.97,2],[433.48,4]],
    [[356.2,4],[368.63,41],[419.95,17]],
    [[356.2,4],[368.63,41],[419.95,17]],
    [[356.2,4],[368.63,6],[376.94,4],[384.6,21],[411.62,3],[419.95,8],[432.43,6]],
    [[359.92,2],[387.31,28],[419.95,6],[428.21,3],[433.48,4]],
    [[359.92,6],[368.42,8],[387.31,22],[413.04,5],[419.95,3],[425.62,12]],
    [[362.38,4],[368.63,19],[390.93,18],[426.03,11]],
  ];
  for(const [j,banks] of rows.entries())for(const [x,n] of banks)array(x,-252.69-2.944*j,n);
  B(361.65,-260.93,38.166,366.486,-250.89,40.194,duct);
  for (const x of [361.65,366.486]) {
    B(x-0.032,-260.718,38.466,x+0.032,-251.081,39.951,frame);
    for(let z=38.531;z<39.938;z+=0.187) B(x-0.086,-260.704,z,x+0.081,-251.112,z+0.068,silver);
  }
  B(361.593,-260.985,40.044,366.537,-250.827,40.18,steel);
  for(let j=0;j<3;j++)fan(364.828,-252.923-2.809*j,40.181,1.167);
  for(let j=0;j<2;j++)fan(371.26+j*1.41,-262.23,38.198,0.672);
  for(const [x,y] of [[380.16,-281.16],[384.76,-281.16],[392.26,-304.149],[392.26,-308.886]])
    fan(x,y,38.172,2.118);
  southPlant();
  atrium();
  for(let j=0;j<13;j++){
    const u=Math.PI*j/13,v=Math.PI*(j+1)/13;
    const p=(a,r,z)=>new V(381.57+r*Math.cos(a),-280.491+r*Math.sin(a),z);
    quad(p(u,7.141,38.321),p(u,8.218,39.529),p(v,8.218,39.529),p(v,7.141,38.321),glazing(railPane));
    quad(p(u,7.141,38.177),p(v,7.141,38.177),p(v,7.141,38.321),p(u,7.141,38.321),frame);
    rod(p(u,7.141,38.314),p(v,7.141,38.314),0.067,silver,5);
    rod(p(u,7.141,38.311),p(u,8.218,39.529),0.064,steel);
    rod(p(u,8.218,39.529),p(v,8.218,39.529),0.081,silver);
    if(j===12) rod(p(v,7.141,38.311),p(v,8.218,39.529),0.064,steel);
  }
  podium();
  linkRoof();
}

function podium(){
  // The lower wing has a membrane roof beside the lantern. Mechanical
  // plant belongs up on the tower above the photovoltaic banks.
  const joint=new M(0x565757,0.29);
  for(const x of [439.012,448.071]) {
    B(x,-271.624,12.933,x+0.178,-234.725,13.189,chalk);
    B(x-0.044,-271.631,13.164,x+0.224,-234.719,13.238,steel);
  }
  for (let j=0;j<13;j++) {
    const y=-271.414+j*2.989;
    B(439.163,y,12.963,448.159,y+0.026,13.022,joint);
  }
  for(const y of [-266.154,-252.463,-239.881]) {
    B(439.751,y,12.973,440.821,y+0.822,13.171,steel);
    B(439.72,y-0.033,13.146,440.857,y+0.849,13.204,duct);
    B(439.872,y+0.081,13.201,440.729,y+0.756,13.237,frame);
    for(let i=0;i<5;i++) B(439.885,y+0.119+i*0.124,13.22,440.722,y+0.186+i*0.124,13.266,silver);
  }
}

// The glazed link is raised above the surveyed Koffler return. The lower
// plane is the existing roof. Show the depth and beams of the skylight.
function atrium() {
  const sill=14.953, tall=15.847;
  const edge=new M(0x627977,0.427), gasket=new M(0x394543,0.367);
  const n=27, pitch=31.92/n;
  const p=(i,j)=>new V(410.961+i*pitch,-277.831+j*1.382,sill+0.217+j*0.169);
  B(410.845,-277.927,14.878,443.02,-272.164,sill,gasket);
  for(let i=0;i<=n;i++) {
    for(let j=0;j<4;j++) {
      if (i<n) {
        quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),glazing(railPane));
        rod(p(i,j),p(i+1,j),0.021,edge,4);
      }
      rod(p(i,j),p(i,j+1),0.041,silver,5);
    }
    if(!(i%3)) {
      const x=p(i,0).x;
      B(x-0.091,-277.818,14.942,x+0.091,-272.252,15.141,steel);
      rod(p(i,0),p(i,4),0.084,duct,5);
      for(const j of [1,2,3]) rod(new V(x,p(i,j).y,15.112),p(i,j),0.045,steel,5);
    }
    if(i<n) B(p(i,0).x,-277.504,14.955,p(i+1,0).x,-277.443,14.979,silver);
  }
  for (const i of [0,n]) quad(p(i,0),p(i,4),new V(p(i,4).x,p(i,4).y,sill),new V(p(i,0).x,p(i,0).y,sill),edge);
  B(410.863,-277.945,14.923,442.951,-277.809,sill+0.22,steel);
  B(410.863,-272.316,14.915,442.953,-272.167,tall,steel);
  B(410.823,-272.334,tall-0.037,442.962,-272.114,tall+0.039,silver);
}

function ductRun(path,w,h) {
  for(let i=1;i<path.length;i++) {
    const [x,y]=path[i-1],[u,t]=path[i], r=w*0.5;
    const section=(k,d,z,b,m)=>{
      const c=Math.abs(x-u)<0.03?r:d, e=Math.abs(x-u)<0.03?d:r;
      const a=x+(u-x)*k,f=y+(t-y)*k;
      B(a-c,f-e,z,a+c,f+e,b,m);
    };
    const l=Math.hypot(u-x,t-y);
    section(0.5,l/2+0.021,h-0.68,h,duct);
    const n=Math.ceil(l/1.77);
    for(let j=0;j<n;j++){
      section((j+0.5)/n,0.039,h-0.723,h+0.036,steel);
      if (j%2===0) section((j+0.5)/n,0.083,38.167,h-0.634,frame);
    }
    if(i+1===path.length)continue;
    B(u-r,t-r,h-0.693,u+r,t+r,h+0.024,silver);
  }
}

function plantRoom(x,y,u,t,h) {
  B(x,y,38.192,u,t,h,steel);
  B(x-0.065,y-0.073,h-0.058,u+0.066,t+0.067,h+0.106,duct);
  B(x-0.053,y-0.051,38.259,u+0.063,t+0.058,38.416,frame);
  const n=Math.ceil((u-x)/2.23);
  for(let i=0;i<n;i++){
    const a=x+(u-x)*i/n+0.097,b=x+(u-x)*(i+1)/n-0.097;
    for(const s of [-1,1]) {
      const d=s>0?t:y;
      B(a,d-0.044,38.523,b,d+0.043,h-0.222,black);
      for(let z=38.577;z<h-0.203;z+=0.157) {
        const edge=d+s*0.142;
        quad(new V(a,d,z+0.071),new V(b,d,z+0.071),new V(b,edge,z),new V(a,edge,z),steel);
        B(a,edge-0.016,z-0.033,b,edge+0.021,z+0.021,silver);
      }
    }
  }
  for(const d of [x,u]) {
    B(d-0.053,y+0.23,38.497,d+0.037,t-0.242,h-0.187,duct);
    for(let i=0.6;y+i<t-0.309;i+=0.664) B(d-0.069,y+i,38.483,d+0.069,y+i+0.049,h-0.152,steel);
  }
}

function southPlant() {
  plantRoom(377.572,-287.268,386.942,-284.071,39.538);
  plantRoom(389.58,-301.416,395.036,-298.192,39.376);
  plantRoom(360.526,-298.249,383.436,-295.329,39.694);
  plantRoom(384.103,-294.422,386.864,-288.712,39.513);
  for(let j=0;j<4;j++) plantRoom(359.492+j*2.146,-285.266,361.146+j*2.146,-282.717,39.614);
  ductRun([[361.24,-284.116],[361.24,-289.277],[384.411,-289.277],[384.411,-285.354]],0.941,39.55);
  ductRun([[357.914,-295.865],[357.914,-292.337],[380.232,-292.337],[380.232,-296.221]],1.58,39.403);
  ductRun([[386.076,-291.799],[392.196,-291.799],[392.196,-299.127]],1.164,39.556);
  ductRun([[396.682,-285.159],[396.682,-302.464],[395.183,-302.464],[395.183,-309.67]],0.767,39.179);
  for (const [x,y,u,t] of [
    [355.047,-301.283,381.377,-301.037],[354.957,-282.279,355.198,-249.061],
    [355.092,-308.071,381.126,-307.84],[355.132,-308.023,355.403,-282.164],
    [397.961,-287.944,398.16,-275.736],[406.001,-312.145,406.184,-290.067],
    [410.191,-272.068,438.787,-271.853],[438.551,-271.869,438.831,-250.014],
  ]) {
    B(x,y,38.162,u,t,38.398,duct);
    B(x-0.038,y-0.039,38.373,u+0.036,t+0.041,38.449,silver);
  }
  // Curving screen behind the paired cooling fans on the south drum.
  const point=(i,z)=>new V(391.271+7.479*Math.cos(i*0.128-3.012),-307.41+7.479*Math.sin(i*0.128-3.012),z);
  for(let i=0;i<18;i++) {
    for(const z of [38.432,39.811]) rod(point(i,z),point(i+1,z),0.061,steel,6);
    rod(point(i,38.16),point(i,39.889),0.046,silver,6);
    for(let j=0;j<6;j++) {
      const z=38.466+j*0.224;
      quad(point(i,z),point(i+1,z),point(i+1,z+0.144),point(i,z+0.144),silver);
    }
  }
}

// North turn of the adjoining Koffler roof at the glazed link (138720).
// The 2024 ortho shows a light L-shaped hipped roof and a small rectangular
// light west of the return. Height of the low ridge estimated from shadow.
function linkRoof() {
  const pale=new M(0xcac6bc,0.384), joint=new M(0xa7a297,0.386),
    dark=new M(0x515659,0.274), edge=new M(0x95918c,0.403);
  const height=16.754, high=17.593;
  const at=([x,y,z])=>new V(x,y,z);
  const slope=(a,b,c,d,n)=>{
    let [p,q,r,s]=[a,b,c,d].map(at);
    if(q.sub(p).cross(r.sub(p)).z<0) [p,q,r,s]=[q,p,s,r];
    quad(p,q,r,s,pale);
    for(let j=0;j<n;j++) {
      const t=j/n;
      rod(p.add(q.sub(p).scale(t)),s.add(r.sub(s).scale(t)),0.028,joint,4);
    }
    rod(p,q,0.077,silver,5);
    rod(s,r,0.073,duct,5);
  };
  const a=[411.1,-278.54,height], b=[448.882,-278.54,height],
    c=[448.881,-287.835,height], d=[447.464,-287.835,height],
    e=[447.462,-301.055,height], f=[435.891,-301.055,height],
    g=[435.891,-289.298,height], h=[411.1,-289.298,height];
  const left=[416.714,-283.918,high], turn=[441.762,-283.918,high],
    end=[441.762,-295.49,high];
  B(a[0],h[1],16.455,d[0],a[1],height,dark);
  B(d[0],c[1],16.455,c[0],b[1],height,dark);
  B(f[0],f[1],16.455,e[0],g[1],height,dark);
  slope(a,b,turn,left,27);
  slope(h,g,turn,left,23);
  slope(f,g,turn,end,10);
  slope(e,d,turn,end,12);
  for(const [x,y,k] of [[a,h,left],[b,c,turn],[c,d,turn],[f,e,end]]){
    const [p,q,r]=[x,y,k].map(at);
    if(q.sub(p).cross(r.sub(p)).z>0) tri(p,q,r,pale);
    else tri(q,p,r,pale);
    for(const u of [p,q]) rod(u,r,0.064,duct,5);
    rod(p,q,0.079,silver,5);
  }
  for (const [x,y,u,t] of [
    [410.714,-289.712,411.034,-278.272],[410.896,-289.699,435.727,-289.398],
    [435.448,-301.231,435.753,-289.442],[435.663,-301.286,447.789,-301.087],
    [410.923,-278.469,443.16,-278.249],
  ]) {
    B(x,y,16.491,u,t,16.897,edge);
    B(x-0.027,y-0.026,16.88,u+0.022,t+0.034,16.958,silver);
  }
  for(const [x,y] of [[434.92,-280.938],[437.381,-282.648],[439.209,-295.885]]) {
    // Duct boots sit on the sloping sheet, not on the horizontal soffit.
    const t=height+(high-height)*(y<-290?(x-f[0])/(end[0]-f[0]):(a[1]-y)/(a[1]-left[1]));
    pole(x,y,t-.09,t+.094,.272,joint,12);
    flue(x,y,t+.088,18.047-t,0.189,{metal:true,material:silver,rim:edge});
  }
  for(let i=0;i<9;i++) {
    const x=398.515+i*1.327;
    B(x,-289.419,16.471,x+0.027,-278.333,16.536,edge);
  }
  for(let i=0;i<16;i++) {
    const x=407.006+i*1.804;
    B(x,-311.358,16.455,x+0.033,-289.715,16.537,edge);
  }
  B(410.14,-304.872,16.475,417.683,-301.255,16.668,steel);
  for(let j=0;j<10;j++) {
    const x=410.19+j*0.746;
    B(x,-304.836,16.632,x+0.737,-301.302,16.679,dark);
    quad(new V(x,-304.795,16.753),new V(x+0.746,-304.795,16.753),
      new V(x+0.746,-301.337,17.171),new V(x,-301.337,17.171),glazing(railPane));
    rod(new V(x,-304.797,16.754),new V(x,-301.334,17.176),0.053,silver,5);
  }
  B(410.16,-301.383,16.633,417.674,-301.259,17.191,steel);
  B(410.132,-304.876,16.655,417.671,-304.802,16.789,silver);
  for(const x of [410.17,417.657]) {
    quad(new V(x,-304.803,16.659),new V(x,-304.803,16.759),
      new V(x,-301.329,17.171),new V(x,-301.329,16.659),edge);
  }
}
