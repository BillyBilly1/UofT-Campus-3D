// Contains information licensed under the Open Government Licence – Toronto.
// Cumberland between the Avenue and Bellair approaches. Road edge 5613,
// junction 4967 and sidewalk outlines 12423/11991. Back-of-walk returns at
// 1046.6 and 1158 are preserved. Only the joins are adjusted to the model.
// Rows are x, low/high road edge and low/high back of walk.
const first=1035.31543;
const survey=[
  [first,725.995,732.405,723.92,740.048],
  [1043.3125,725.9703,732.3916,723.8477,740.2965],
  [1046.536,725.9537,732.3775,723.8233,740.401],
  [1046.68,725.953,732.3768,723.8222,736.064],
  [1050,725.9359,732.3622,723.7969,735.9692],
  [1061.2362,725.9447,732.313,723.845,735.6506],
  [1070.4624,725.8934,732.2725,723.9302,735.3887],
  [1089.0414,725.8367,732.1911,723.8735,734.8613],
  [1092.7877,725.7997,732.216,723.8365,734.755],
  [1096.5476,725.7844,732.2411,723.8213,734.7683],
  [1110.4315,725.7663,732.1849,723.803,734.8177],
  [1124.6525,725.6449,732.1203,723.6817,734.8653],
  [1133.3542,725.6715,732.0612,723.7083,734.8884],
  [1142.307,725.6475,732.061,723.7353,734.9123],
  [1144.8023,725.642,732.0568,723.7507,734.9284],
  [1154.5924,725.6322,732.0253,723.669,734.9919],
  [1157.986,725.6224,732.0124,723.658,735.0139],
  [1158.143,725.6219,732.0118,722.037,735.015],
  [1172.5023,725.5188,731.9532,721.977,735.1081],
  [1176.5445,725.5165,731.9295,721.9602,735.1343],
  [1201.5647,725.5221,731.8454,721.8566,734.9294],
  [1202.5054,725.5206,731.8418,721.8593,734.9217],
  [1210.0677,725.5048,731.8123,721.8811,734.952],
  [1221.5588,725.4278,731.7637,721.9143,734.9979],
  [1226.03,725.4056,731.742,721.9272,734.8794],
  [1227.841,725.319,731.733,721.914,734.832],
  [1228.935,725.071,731.727,721.69,734.802],
  [1229.343,724.885,731.764,721.377,734.834],
  [1229.713,724.72,731.813,720.776,734.9],
  [1229.79,724.68,731.832,717.94,734.914],
  [1230.396,724.337,732.014,717.94,735.08],
  [1231.35,723.493,732.53,717.94,735.298],
  [1231.87,722.807,732.913,717.94,735.477],
  [1232.637,721.077,733.207,717.94,735.72],
  [1233.211,719.278,733.349,717.94,735.806],
  [1233.95,717.94,733.41,717.94,735.83],
];
const gates=[[1090.68,1098.322],[1158.31,1163.96],[1226.838,1231.27]];
export const crossings=gates;
const clamp=a=>Math.min(1,Math.max(0,a));
const cuts=survey.map(p=>p[0]);
for (const [a,b] of gates){
  cuts.push(a,a+.144,b-.144,b);
  for(let i=1;i<=6;i++)cuts.push(a-i*.21,b+i*.21);
}
for(let x=first+1.477;x<1232;x+=1.477)if(cuts.every(u=>Math.abs(u-x)>.09))cuts.push(x);
cuts.push(1212,1222);
function row(x){
  let i=1;
  while(i<survey.length-1&&x>survey[i][0])++i;
  const a=survey[i-1],b=survey[i],t=clamp((x-a[0])/(b[0]-a[0]));
  const [,lo,hi,s,n]=a.map((v,k)=>v+(b[k]-v)*t);
  const z=.112+.074*clamp((x-1050)/162);
  const drop=clamp((1222-x)/10);
  const lip=Math.min(...gates.map(([a,b])=>clamp(Math.max(a-x,x-b)/1.26)));
  const road=z,walk=.192+.006*clamp((x-first)/184);
  const toe=walk*lip+(road+.004)*(1-lip);
  const curb=toe+.004*lip*drop;
  return {x,lo,hi,s,n,road,curb,walk,toe,
    south:lo-Math.min(.28,(lo-s)*.35),north:hi+Math.min(.28,(n-hi)*.35)};

}
export const cumberlandLink=cuts.sort((a,b)=>a-b).map(row);
export const cumberlandRoute=survey.slice(1).map(([x,lo,hi])=>{
  // The asymmetric corner flare belongs to Bellair, not the through lane.
  const low=Math.max(lo,725.41),high=Math.min(hi,732.405);
  return [x,(low+high)/2,(high-low)/2];
});
export function cumberlandHeight(x,y){
  if(x<first||x>1233.95||y<717.94||y>740.402)return;
  let l=0,r=cumberlandLink.length-1;
  while(r-l>1){
    const k=(l+r)>>1;
    if(cumberlandLink[k].x<=x)l=k;
    else r=k;
  }
  let a=cumberlandLink[l],b=cumberlandLink[r],t=(x-a.x)/(b.x-a.x);
  if(y<a.s+t*(b.s-a.s)||y>a.n+t*(b.n-a.n))return;
  const low=y<a.lo+t*(b.lo-a.lo);
  if(!low&&y<=a.hi+t*(b.hi-a.hi))return a.road+t*(b.road-a.road);
  // South runs in the opposite direction. The slab diagonal joins
  // the first toe to the second back of walk on either side.
  if(low){
    const h=a;a=b;b=h;t=1-t;
  }
  const wa=low?a.south-a.s:a.n-a.north,wb=low?b.south-b.s:b.n-b.north;
  const d=low?a.south+t*(b.south-a.south)-y:y-a.north-t*(b.north-a.north);
  if(d<=0)return a.curb+t*(b.curb-a.curb);
  if(d<t*wb)return a.toe+t*(b.toe-a.toe)+(b.walk-b.toe)*d/wb;
  const remain=wa+t*(wb-wa)-d;
  return a.walk+t*(b.walk-a.walk)-(wa>0?(a.walk-a.toe)*remain/wa:0);
}
