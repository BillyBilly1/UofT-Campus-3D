// 142503/142504 are the two halves of one glazed barrel, not two
// overlapping solids. Preserve the side notches over the James truss,
// the diagonal truncation alongside 20 Queen, and the end half-bay.
import {
  v,M,B,tri,quad,tube,group,steel,white,gasket,aluminium,nickel,led,pole,
  near,slab,strip,ccw,curtain,sides,bay,panel,concrete,
} from './construction.js';
import {steps,arc} from './eaton-vault.js';
import {survey} from './south-survey.js';
import {cross,north,finish} from './south-plan.js';
const zinc=new M(0xbcbcb7,.432),painted=new M(0xe1e0da,.367),beam=new M(0x818789,.467),
  glass=new M(0x8eacb8,-7.776),smoke=new M(0x758e9a,-7.685),ice=new M(0x9bb6c1,-7.846),
  film=new M(0xb8c5c8,-8.146),bar=new M(0xa3a5a1,.468),wall=new M(0xdedcd6,.0214),
  grit=new M(0x888784,.0216),bracket=new M(0x525a5f,.419),edge=new M(0x9b9c99,.418),
  shadow=new M(0x3d4247,.452),slip=new M(0xb3b4b0,.441),cool=new M(0x757f88,-7.591);
const t=-1247.414;
const mid=[[t,arc(9,t).x],[-1296.003,1522.148],[-1340.046,1522.746],[-1407.598,1523.481],[-1423.91,1523.748]];
const west=[[t,arc(0,t).x],[-1248.559,1512.706],[-1360.484,1514.448],[-1398.31,1514.735]];
const east=[[t,arc(18,t).x],[-1249.859,1530.342],[-1288.795,1530.64],
 [-1288.822,1527.30],[-1302.04,1527.555],[-1302.077,1530.893],[-1354.293,1531.73],
 [-1392.494,1532.123],[-1392.518,1529.994],[-1399.36,1530.042],
 [-1399.409,1532.186],[-1423.91,1532.807]];
const archEnd=-1398.31,returnEnd=-1407.598,head=-1423.91;
function at(stations,y){
  const n=stations.findIndex(([v])=>v<=y);
  if(n===0)return stations[0][1];
  if(n<0)return stations.at(-1)[1];
  const [a,b]=stations[n-1],[u,t]=stations[n];
  return b+(t-b)*(y-a)/(u-a);
}
const station=(j,y)=>{
  if(j>=9||y>=archEnd)return y;
  // Fold the trim to the ridge on an oblique line. Interpolate both
  // coordinates to avoid degenerate stack-ups against the half-vault.
  return archEnd+(y-archEnd)*steps[j][0]/9.234+(y-archEnd);
};
function skin(j,y,delta=0){
  if(y===t)return arc(j,t,delta);
  const u=station(j,y),a=at(mid,u),d=steps[j][0];
  const x=j<9?a+d*(a-at(west,u))/9.234:a+d*(at(east,u)-a)/9.291;
  const crown=Math.min(1,(t-u)/45);
  return v(x,u,steps[j][1]+delta+crown*(.013+.174*(1-Math.min(1,Math.abs(d)/9.295))));
}
const stops=[...new Set([t,archEnd,returnEnd,head,...east.map(p=>p[0]),...west.map(p=>p[0]),
 -1263.541,-1297.096,-1306.729,-1318.741,-1423.516])].sort((a,b)=>b-a);
const ys=[t];
for(let i=1;i<stops.length;i++){
  const a=stops[i-1],b=stops[i],n=Math.max(1,Math.round((a-b)/4.842));
  for(let j=1;j<n;j++)ys.push(a+(b-a)*j/n);
  ys.push(b);
}
function link(p,a,b,q,m,skip=false){
  const up=v(0,0,.014),down=v(0,0,-.034);
  quad(p,a,b,q,m);
  quad(p.add(down),q.add(down),b.add(down),a.add(down),film);
  if(a.sub(p).len()>.018)tube(p,a,.046,beam,6);
  if(skip)return;
  for(let i=1;i<3;i++){
    const x=i/3;
    const l=p.add(a.sub(p).scale(x)),r=q.add(b.sub(q).scale(x));
    tube(l.add(up),r.add(up),.028,bar,5);
  }
}
function bow(y,first,skip){
  for(let j=first;j<18;j++){
    const a=skin(j,y),b=skin(j+1,y),p=skin(j,y,-.607),q=skin(j+1,y,-.607);
    if(!skip||j===first||j===17)tube(a,b,.087,painted,7);
    if(skip)continue;
    tube(p,q,.057,zinc,7);
    tube(a,p,.027,beam,6);
    tube(j%2===0?p:q,j%2===0?b:a,.036,painted,6);
    if(j===17)tube(b,q,.029,beam,6);
  }
  if(skip)return;
  const lo=skin(first,y),hi=skin(18,y),h=21.13;
  const a=v(lo.x,lo.y,h),b=v(hi.x,hi.y,h);
  tube(a,b,.095,painted,10);
  tube(a,lo,.122,zinc,8);tube(b,hi,.122,zinc,8);
  for(let j=first+1;j<18;j+=2){
    const u=skin(j,y,-.603);
    const f=(j-first)/(18-first),t=a.add(b.sub(a).scale(f));
    tube(t,u,.023,beam,5);
    tube(t.add(v(0,0,-.083)),t.add(v(0,0,.182)),.05,zinc,6);
  }
  if(first===0){
    const spread=v(0,0,.691);
    tube(a.add(spread),b.add(spread),.059,bar,7);
    for(let j=0;j<12;j++){
      const p=a.add(b.sub(a).scale(j/12));
      const q=a.add(b.sub(a).scale((j+1)/12));
      tube(j%2?p:p.add(spread),j%2?q.add(spread):q,.031,painted,6);
    }
  }
}
function gable(i,y,u,j){
  const a=skin(j,y),b=skin(j,u),west=j===0;
  const h=west?u< -1318.746?22.772:21.856:22.519;
  const A=v(a.x,a.y,h),B=v(b.x,b.y,h);
  if(B.sub(A).len()<.003)return;
  quad(A,B,b,a,wall);quad(A,a,b,B,grit);
  tube(a,b,.123,zinc,9);
  tube(A,B,.082,beam,7);
  const floor=west&&u< -1297.36&&u> -1306.804?14.679:13.684;
  const l=v(a.x,a.y,floor),r=v(b.x,b.y,floor);
  quad(l,r,B,A,cool);
  quad(r,l,A,B,ice);
  if(a.sub(b).len()>.562){
    tube(l,A,.105,painted,8);
    for(let j=1;j<4;j++)tube(l.add(A.sub(l).scale(j/4)),r.add(B.sub(r).scale(j/4)),.034,zinc,6);
    const n=Math.max(1,Math.ceil(a.sub(b).len()/1.287));
    for(let j=1;j<n;j++)tube(l.add(r.sub(l).scale(j/n)),A.add(B.sub(A).scale(j/n)),.043,bar,6);
  }
}
function ends(){
  for(let j=0;j<9;j++){
    const a=skin(j,returnEnd),b=skin(j+1,returnEnd);
    const p=v(a.x,a.y,14.307),q=v(b.x,b.y,14.307);
    quad(p,q,b,a,smoke);quad(q,p,a,b,film);
    tube(p,a,.072,nickel,6);tube(p,q,.089,zinc,7);
    for(let i=1;i<5;i++)tube(p.add(a.sub(p).scale(i/5)),q.add(b.sub(q).scale(i/5)),.034,bar,6);
  }
  for(let i=1;i<ys.length;i++){
    if(ys[i]>=returnEnd)continue;
    const a=skin(9,ys[i-1]),b=skin(9,ys[i]),p=v(a.x,a.y,14.307),q=v(b.x,b.y,14.307);
    quad(p,q,b,a,smoke);quad(q,p,a,b,ice);
    tube(p,a,.079,zinc,7);
    for(let j=1;j<6;j++)tube(p.add(a.sub(p).scale(j/6)),q.add(b.sub(q).scale(j/6)),.041,beam,7);
  }
  for(let j=9;j<18;j++){
    const a=skin(j,head),b=skin(j+1,head),p=v(a.x,a.y,14.359),q=v(b.x,b.y,14.359);
    quad(p,q,b,a,ice);quad(q,p,a,b,film);
    tube(p,a,.052,zinc,6);
    for(let i=1;i<6;i++)tube(p.add(a.sub(p).scale(i/6)),q.add(b.sub(q).scale(i/6)),.043,zinc,6);
  }
}
export function southVault(){
  group('CF • two halves of the vault and its oblique Queen return');
  for(let i=1;i<ys.length;i++){
    const y=ys[i-1],u=ys[i],first=u<returnEnd?9:0;
    const slit=y-u<.472;
    bow(u,first,slit);
    for(let j=first;j<18;j++){
      // South to north, then east, under the rib.
      const p=skin(j,y),a=skin(j,u),b=skin(j+1,u),q=skin(j+1,y);
      link(p,a,b,q,(i+j)%6===1?ice:j%6===2?smoke:glass,slit);
    }
    tube(skin(18,y),skin(18,u),.054,steel,6);
    if(u>=archEnd)gable(i,y,u,0);
    gable(i,y,u,18);
  }
  ends();
}

