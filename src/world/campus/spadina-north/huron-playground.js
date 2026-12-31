// City 2025 aerial, Toronto Centreline footpaths. This is scenery
// beyond the east sidewalk, not a new playable route. The locations
// of tree trunks, benches and play equipment are estimated.
import {v,plate,B,rod,quad,ash,iron,lead,oak,soil,concrete,M}from './parts.js';
import {border,species}from './gardens-detail.js';
// Plain jacketed cable and crossing ropes. The red brick shader
// projects masonry courses onto even the narrowest strands.
const cable=new M(0xb94e35,.139),rope=new M(0xce5a38,.083);
const grass=new M(0x73844d,.0217);
function playgroundGrade(){
  // The garden west of the park finishes at x=325 and z=.142.
  // Follow the tree wells and path shoulders with a continuous apron.
  // At its other three edges turn down to the existing terrain.
  const upper=[[325,837.18],[396.36,837.18],[396.36,890.32],[325,890.32]];
  const lower=[[325,837],[396.5,837],[396.5,890.5],[325,890.5]];
  plate(upper,.142,grass);
  for(let i=0;i<3;i++){
    const j=i+1;
    quad(v(...lower[i],-.009),v(...lower[j],-.009),v(...upper[j],.142),v(...upper[i],.142),grass);
  }
}
const trails=[
  [[324.34,854.207],[328.2533,853.9297],[330.2429,854.3692],[335.1328,856.4018],[341.4432,859.6604],[343.7585,861.0686],[347.4545,863.7165],[352.5933,867.6703]], // 30128903
  [[324.47,888.988],[328.0355,885.3861],[332.4445,882.1091],[338.9166,877.6992],[346.868,872.2837],[349.0334,870.5898],[352.5933,867.6703]], // 30128904
  [[374.613,856.471],[377.6992,857.0163],[379.2336,862.287],[379.0237,863.5449],[378.3761,864.974],[365.8912,875.8299]], // 30128909
  [[365.8912,875.8299],[372.7473,879.9712],[380.5346,885.1039],[382.407,886.8192],[383.3359,889.2517],[383.36,889.53]], // 30128907 clipped below ramp. Survey tip 383.462,890.702 inside kerb.
  [[352.5933,867.6703],[356.7249,870.5226],[364.3788,874.8963],[365.8912,875.8299]], // 30128906
];
// Preserve the wide crowns over the crossings, not a fence of trunks.
export const playgroundTrees=[
 [327.78,837.52,7,.943],[332.64,837.818,4,1.014],[326.846,846.623,3,1.278],
 [332.881,845.052,7,1.17],[343.052,846.308,4,1.043],[334.66,850.393,3,.91],
 [328.715,859.026,7,1.214],[337.739,864.146,3,1.214],[344.307,865.647,4,1.319],
 [326.628,869.117,4,1.243],[330.019,877.423,7,1.215],[333.14,873.49,7,1.174],
 [342.85,872.621,4,.957],[337.12,885.358,3,1.203],[326.367,882.109,7,.908],
 [330.731,886.219,3,1.181],[346.677,878.47,7,.971],[350.324,877.314,3,1.18],
 [360.994,884.392,7,.968],[371.876,884.179,7,1.302],[363.681,866.887,3,.993],
 [370.756,868.87,4,1.093],[348.437,866.91,7,.957],[380.231,873.843,3,1.162],
 [351.224,886.911,7,1.169],[358.182,887.277,4,1.049],[367.066,886.153,7,1.18],
 [378.943,886.822,3,1.041],[390.976,871.478,4,1.352],[386.512,877.694,7,1.26],
 [386.029,863.728,7,1.178],[383.592,853.418,4,1.213],[389.934,884.535,7,1.17],
];
function path(points,z){
  const sides=points.slice(1).map(([x,y],i)=>{
    const dx=x-points[i][0],dy=y-points[i][1],l=Math.hypot(dx,dy);
    return [-dy/l,dx/l];
  });
  const at=points.map(([x,y],i)=>{
    const [a,b]=sides[i]||sides[i-1],[c,d]=sides[i-1]||sides[i],s=1/(1+a*c+b*d);
    return width=>v(x+width*(a+c)*s,y+width*(b+d)*s,z);
  });
  for(let i=1;i<at.length;i++){
    const p=at[i-1],q=at[i];
    for(const [a,b,m]of [[-1.108,-1,ash],[-1,1,concrete],[1,1.108,ash]])
      quad(p(a),q(a),q(b),p(b),m);
  }
}
function bench(x,y){
  for(const d of [-.711,.711]){
    B(x-.188,y+d-.043,.112,x+.166,y+d+.048,.583,iron);
    B(x+.171,y+d-.033,.49,x+.209,y+d+.041,1.05,iron);
  }
  for(let k=0;k<4;k++){
    const t=x-.282+k*.133;
    B(t,y-.912,.578,t+.12,y+.912,.643,oak);
  }
  for(let k=0;k<2;k++)B(x+.124,y-.914,.765+k*.151,x+.174,y+.914,.898+k*.151,oak);
}
function fence(x,y,x2,y2){
  const d=Math.hypot(x2-x,y2-y),n=Math.ceil(d/2.594),at=(t,z)=>v(x+(x2-x)*t,y+(y2-y)*t,z);
  for(let k=0;k<=n;k++)rod(at(k/n,.111),at(k/n,1.441),.037,iron,5);
  for(const h of [.276,.776,1.342])rod(at(0,h),at(1,h),.027,iron,5);
  for(let k=0;k<n;k++)for(let j=1;j<10;j++){
    const t=(k+j/10)/n;
    rod(at(t,.255),at(t,1.353),.011,lead,3);
  }
}
function play(){
  plate([[351.01,856.466],[352.419,854.413],[355.613,853.617],[362.672,855.051],
    [369.145,852.013],[372.802,852.64],[375.162,856.679],[374.295,861.221],
    [367.187,863.228],[360.062,865.782],[354.28,864.297],[350.306,859.22]],.157,soil);
  const p=(x,y,z)=>v(x,y,z);
  for(const x of [353.426,358.281])for(const j of [-1,1])
    rod(p(x,860.34+j*1.326,.146),p(x,860.34,3.081),.087,oak,7);
  rod(p(353.214,860.34,3.123),p(358.482,860.34,3.123),.076,iron,6);
  for(const x of [354.718,356.968]){
    for(const j of [-1,1])rod(p(x+j*.42,860.34,3.092),p(x+j*.25,860.34,.819),.021,iron,4);
    B(x-.33,860.164,.752,x+.333,860.492,.838,lead);
  }
  const top=p(367.155,858.01,4.14);
  rod(p(367.155,858.01,.141),top,.122,lead,7);
  const cords=[];
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    cords.push(p(367.155+3.571*Math.cos(a),858.01+3.612*Math.sin(a),.152));
    rod(cords[i],top,.041,cable,7);
    const foot=cords[i];
    rod(foot,v(foot.x,foot.y,.232),.092,iron,8);
  }
  for(let i=0;i<8;i++)for(let j=1;j<6;j++){
    const q=k=>top.add(cords[k%8].sub(top).scale(j/6));
    rod(q(i),q(i+1),.023,rope,5);
    const joint=q(i);
    const along=cords[i].sub(top).unit().scale(.043);
    rod(joint.sub(along),joint.add(along),.055,lead,6);
  }
}
export function huronPlayground(){
  playgroundGrade();
  lowtherVerge();
  trails.forEach((t,i)=>path(t,.169+.002*i));
  bench(331.57,849.925);bench(334.313,859.154);bench(338.537,881.787);
  fence(325.546,855.763,325.649,870.443);
  fence(325.682,873.059,325.819,883.425);
  fence(325.875,883.46,330.241,881.086);
  fence(325.631,850.793,340.261,850.983);
  border([326.231,855.984],[326.308,866.069],species.Spirea,1.241,1.226,1.311,.145);
  border([326.424,875.143],[326.514,879.213],species.Yew,.94,1.148,1.574,.145);
  border([332.776,844.046],[342.046,844.079],species.Yew,1.231,1.357,1.52,.144);
  play();
}

// The two city centrelines meet at (383.7916,894.0594). 30128907
// now reaches the south walk and 30128909 meets the play surface.
// Everything east of the existing gameplay boundary remains scenery.
function lowtherVerge(){
  const asphalt=new M(0x4c4c4b,.022),kerb=new M(0xb0a99d,.0214);
  const c=x=>x<383.7916?894.0594+(383.7916-x)*.6311/64.9652:894.0594-(x-383.7916)*.0742/74.6182;
  const end=453.12;
  for(const [a,b]of [[324.975,383.7916],[383.7916,431.227],[431.227,end]]){
    const p=(x,offset,z)=>v(x,c(x)+offset,z);
    function strip(l,r,z,m){
      quad(p(a,l,z),p(b,l,z),p(b,r,z),p(a,r,z),m);
    }
    strip(-3.327,3.327,.154,asphalt);
    for(const side of [-1,1]){
      const i=side*3.327,o=side*3.472;
      strip(Math.min(i,o),Math.max(i,o),.251,kerb);
      strip(Math.min(o,side*5.394),Math.max(o,side*5.394),.241,concrete);
      if(side>0)quad(p(a,i,.119),p(b,i,.119),p(b,i,.251),p(a,i,.251),kerb);
      else quad(p(b,i,.119),p(a,i,.119),p(a,i,.251),p(b,i,.251),kerb);
      const n=Math.round((b-a)/1.745);
      for(let j=0;j<n;j++){
        const x=a+(b-a)*j/n;
        quad(p(x,-.945+4.458*side,.244),p(x+.022,-.945+4.458*side,.244),
          p(x+.022,.945+4.458*side,.244),p(x,.945+4.458*side,.244),ash);
      }
    }
    // Extend the landscape base underneath both verges to the outside
    // parcels. The upper skin stops below their own pads and walk tops.
    const lo=(x,h)=>v(x,c(x)+5.359,h);
    quad(lo(a,.116),lo(b,.116),v(b,926.24,.116),v(a,926.24,.116),grass);
    const south=(x,h)=>v(x,c(x)-5.361,h);
    if(b>396.36){
      const x=Math.max(a,396.36);
      quad(v(x,850.18,.118),v(b,850.18,.118),south(b,.118),south(x,.118),grass);
    }
    for(const side of [-1,1]){
      const o=side*5.394;
      const l=side>0?a:b,r=side>0?b:a;
      quad(p(l,o,.239),p(r,o,.239),p(r,o,-.01),p(l,o,-.01),kerb);
    }
  }
  // Ramp the last metre to the receiving slabs.
  quad(v(382.21,888.306,.179),v(384.456,888.298,.179),v(384.57,889.402,.246),v(382.325,889.416,.246),concrete);
  const tip=v(376.534,856.891,.179);
  rod(v(tip.x,tip.y,.121),tip,1.089,concrete,14);
  border([383.91,856.267],[385.196,860.932],species.Yew,1.199,1.442,1.374,.145);
  border([338.482,888.352],[351.122,888.191],species.Spirea,1.158,1.11,1.166,.145);
}
