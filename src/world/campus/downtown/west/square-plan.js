// 9–23 St Patricks Square. Positive u runs south and t goes into
// the houses. The shared 2026 mass also contains the highrise to the
// north. The true outline steps back twice behind #11 and at #21/23.
const n=Math.hypot(1,.00921);
export const sqOrigin=[664.38,-1380.8],sqAxis=[.00921/n,-1/n];
const [a,b]=sqAxis,[x0,y0]=sqOrigin;
export const sqPoint=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const sqLocal=(x,y)=>[a*(x-x0)+b*(y-y0),a*(y-y0)-b*(x-x0)];
const box=(l,t,r,d)=>[[l,t],[r,t],[r,d],[l,d]];
const asPlan=p=>p.map(q=>sqPoint(...q));
export const sqBed=.139;
export const rowLimits=[-18.343,-13.752,-9.207,-4.668,0];
// The portals are actual openings. This one run is stepped up and
// shares a curb. The two houses behind it have different thresholds.
export const sqN=[-25.531,-22.072,-18.343];
export const oldDoors=[
  {id:'23',u:-23.237,v:-21.986,t:.42,d:1.287},
  {id:'21',u:-21.796,v:-20.766,t:.42,d:.512}
];
// All four brick arches are continuous in height, with their window
// wells returning at right angles into the private porch.
export const arches=[
  {id:'19',l:-18.343,r:-13.752,a:-17.998,b:-16.12,back:1.221,t:.003,step:.132},
  {id:'17',l:-13.752,r:-9.207,a:-13.441,b:-11.604,back:1.239,t:.008,step:.138},
  {id:'15',l:-9.207,r:-4.668,a:-8.901,b:-7.007,back:1.187,t:.011,step:.139},
  {id:'13',l:-4.668,r:0,a:-4.267,b:-2.41,back:1.239,t:.014,step:.142}
];
// Independent terraces below the red bay and the two pitched shades.
export const stairRuns=[
  {id:'21/23',l:-23.232,r:-20.733,toe:-.544,tread:.279,n:3,rise:.147,end:.507},
  {id:'11A',l:.218,r:1.429,toe:-.87,tread:.233,n:4,rise:.17,end:.542},
  {id:'11',l:5.961,r:7.181,toe:-1.089,tread:.24,n:5,rise:.158,end:.688},
  {id:'9',l:7.795,r:9.186,toe:-1.131,tread:.247,n:5,rise:.156,end:.666}
];
export const underStep=({n,rise,toe,tread},t)=>sqBed+rise*Math.min(n,1+Math.floor((t-toe)/tread));
const rects=[
  // 23 and 21. Short paved recess only on the ivy house.
  box(-25.531,1.28,-22.072,7.752),box(-25.531,.405,-23.233,1.284),
  box(-22.05,.433,-18.343,7.87),box(-25.412,7.744,-22.075,10.682),
  box(-22.068,7.866,-18.393,12.021),
  box(-24.759,-.286,-23.251,.42),box(-25.531,-.307,-25.004,.417),
  box(-23.281,-.562,-23.208,.571),box(-20.735,-.545,-18.586,.411),
  box(-25.433,.267,-25.19,.433),
  // A narrow recess behind the northern door and three separate footprints.
  box(-.028,.529,3.736,13.679),box(3.736,.612,7.372,9.854),box(7.372,.605,15.287,13.617),
  box(-.026,.377,.184,.622),box(1.459,.441,3.739,.598),box(3.737,.527,5.936,.716),
  box(7.171,.536,7.739,.78),box(9.156,.547,15.289,.72),
  box(5.141,-1.059,5.974,.453),box(7.224,-1.076,7.738,.381),
  box(9.154,-.741,11.37,.516),box(12.211,-1.296,15.192,.462),
  box(1.443,-1.007,3.652,.434),
  box(.168,-.894,.242,.536),box(1.366,-.881,1.446,.539),
  box(5.927,-1.106,6.016,.62),box(7.128,-1.101,7.211,.616),
  box(7.761,-1.101,7.842,.606),box(9.149,-1.162,9.222,.601),
  // South return rainwater leader and lane-side equipment.
  box(15.254,9.476,15.433,9.711),box(14.956,13.594,15.168,13.794),
  box(3.684,10.013,3.921,10.242)
];
for(const {a,b,l,r,t,back} of arches){
  rects.push(box(l+.116,9.518,l+.314,9.64),box(l,back-.069,r,9.518),box(l,t,a,back),box(b,t,r,back),
    box(a-.005,back-.166,a+.326,back-.065));
}
// Solid fences extend only as far as their physical ends. The only
// raised pad behind 11 is inside the U between the next two wings.
export const gardenLines=[
  [-18.349,12.003,-18.311,14.066],[-18.311,14.066,-9.227,14.041],
  [-9.227,14.041,-4.709,14.067],[-4.709,14.067,.014,14.022],
  [.014,14.022,.012,13.601],[-13.763,9.493,-13.777,14.046],[-9.257,9.498,-9.227,14.041],
  [-4.687,9.483,-4.709,14.067],[3.733,13.627,7.374,13.617],
  [-22.051,10.682,-22.036,12.018],[-22.034,12.018,-18.33,12.021],
];
for(const [u,t,r,d]of gardenLines){
  rects.push(box(Math.min(u,r)-.059,Math.min(t,d)-.057,Math.max(u,r)+.059,Math.max(t,d)+.057));
}
// Two leafy canopies in the private yards. The 2023 highest returns
// are at +9.45 and +9.53 relative to 89.62. These two crowns are absent
// from the public tree inventory. Trunks are estimates under the crowns.
export const sqTrees=[[-14.511,11.652,8.71],[-7.014,11.201,8.74]];
for(const [u,t] of sqTrees)rects.push(Array.from({length:12},(_,i)=>
 [u+.152*Math.cos(i*Math.PI/6),t+.152*Math.sin(i*Math.PI/6)]));
for(const [l,r,d]of [[-25.412,-22.075,10.682],[-22.068,-18.393,12.021]])
  rects.push(box(l+.041,d-.013,l+.22,d+.116));
rects.push(
  box(-25.644,.089,-25.483,.31),box(11.204,.438,11.525,.562),
  box(15.225,5.111,15.361,13.411),box(.448,13.621,2.074,13.743),
  box(8.712,13.608,10.089,13.697),
  box(-22.267,.49,-21.998,1.421),box(-22.201,.167,-21.882,.446),
  box(-25.475,.163,-25.134,.417),box(-24.493,-.337,-23.235,.34),
  box(-23.292,-.57,-23.171,.553),box(-21.831,.354,-20.736,.503),
  box(-23.246,1.169,-22.202,1.302),
  box(1.312,.397,1.616,.487),box(1.169,.478,1.357,.565),
  box(6.913,.49,7.057,.623),box(8.788,.505,8.964,.628),
  box(3.891,.423,4.101,.594),box(15.278,9.997,15.362,11.184),
  box(12.172,13.592,14.82,13.693)
);
for(const row of arches){
 const x0=({13:-1.788,15:-6.342,17:-10.98,19:-15.545})[row.id];
 rects.push(box(x0-.079,row.t-.059,x0+.861,row.t+.043),
   box(row.b-.058,row.t+.221,row.b+.021,row.back-.109));
}
export const sqWalls=rects.map(asPlan);
export const sqCaps=[box(-25.53,.395,-22.072,7.773),box(-22.072,.395,-18.343,7.87),
 box(-25.436,7.634,-22.072,10.682),box(-22.072,7.732,-18.391,12.021),
 ...arches.map(w=>box(w.l,w.t-.106,w.r,9.795)),box(-.03,.417,3.74,13.681),
 box(3.727,.382,7.368,9.863),box(7.363,.379,15.307,9.842),box(7.362,9.802,15.301,13.613)
].map(asPlan);
export function sqGrade(x,y){
  if(x<662||x>680||y< -1396.35||y> -1354.95)return;
  const [u,t]=sqLocal(x,y);
  for(const s of stairRuns)if(u>=s.l&&u<=s.r&&t>s.toe&&t<=s.end)return underStep(s,t);
  if(u>=-23.238&&u<=-22.023&&t>.507&&t<1.303)return .592;
  for(const entry of arches)if(u>=entry.a&&u<=entry.b&&t>entry.t-.31&&t<=entry.back)return sqBed+entry.step;
}

