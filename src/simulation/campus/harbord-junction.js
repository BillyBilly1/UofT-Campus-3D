// Spadina × Harbord. EOR 7292 and sidewalk 12369/12384, eased to
// the four actual model cuts. X, southern and northern curb in metres.
// The edge of the inherited east arm is a little inside the City survey.
export const harbordRows=[
  [126.70,199.51,211.930],[127.81,199.14,212.29],
  [128.68,198.53,212.77],[129.54,197.71,213.43],
  [130.28,196.50,214.19],[130.72,195.47,214.85],
  [130.961,194.19,215.12],[131.811,194.19,215.896],
  [158.461,194.19,215.896],[159.31,196.14,215.896],
  [160.28,197.36,215.896],[160.711,197.737125,215.896],[161.24,198.20,215.896],
  [161.68,198.49,215.896],[161.8078,198.55684923,215.6116923],
  [162.33,198.83,214.45],
  [163.14,199.09,213.24],[164.09,199.1778,212.4413],
];
const unit=x=>Math.max(0,Math.min(1,x));
export function harbordLimits(x){
  for(let i=1;i<harbordRows.length;i++){
    const [a,b,c]=harbordRows[i-1],[d,e,f]=harbordRows[i];
    if(x<=d){
      const k=unit((x-a)/(d-a));
      return [b+k*(e-b),c+k*(f-c)];
    }
  }
  return harbordRows.at(-1).slice(1);
}
export function harbordAsphalt(x,y){
  const h=.179-.03*unit((y-213.12)/(215.896-213.12));
  if(x<=130.961)return .144+unit((x-126.7)/(130.961-126.7))*(h-.144);
  if(x>=158.461){
    const end=.129+.037*unit((199.1778-y)/.7);
    return h+unit((x-158.461)/(164.09-158.461))*(end-h);
  }
  return h;
}
// Reconcile the south Spadina paving, the kerb returns and the two
// surveyed east walks. Both rendering and foot contacts consume the
// same planes. Measurements refer to Toronto sidewalks 12369 and 12384
// and to the retained boundaries of survey surfaces 13:28 and 13:90.
const spadinaEdge = [
  [111.86,162.04],[128.02,161.77],[190.63,162.09],
  [193.28,162.4],[193.49,162.57],[194.19,161.8078],
];
export const harbordPanels = [];
const panelGrid = new Map();
const bin = (i,j) => 256*j+i;
function panel(a,b,c,tint) {
  const u=b[0]-a[0], v=b[1]-a[1], x=c[0]-a[0], y=c[1]-a[1];
  const area=u*y-v*x;
  if(Math.abs(area)<1e-7)return;
  if(area<0)return panel(a,c,b,tint);
  harbordPanels.push([a,b,c,tint]);
  const tri={a,b,c,u,v,x,y,area};
  const minX=Math.floor(Math.min(a[0],b[0],c[0])/4), maxX=Math.floor(Math.max(a[0],b[0],c[0])/4);
  const minY=Math.floor(Math.min(a[1],b[1],c[1])/4), maxY=Math.floor(Math.max(a[1],b[1],c[1])/4);
  for(let i=minX;i<=maxX;i++)for(let j=minY;j<=maxY;j++){
    const code=bin(i,j);
    if(!panelGrid.has(code))panelGrid.set(code,[]);
    panelGrid.get(code).push(tri);
  }
}
function slab(a,b,c,d,tint=0){
  panel(a,b,c,tint);
  panel(a,c,d,tint);
}
function panelLevel(x,y){
  const panels=panelGrid.get(bin(Math.floor(x/4),Math.floor(y/4)));
  if(!panels)return;
  for(const t of panels){
    const p=x-t.a[0],q=y-t.a[1],u=p*t.y-q*t.x,v=q*t.u-p*t.v;
    if(u>=-1e-8&&v>=-1e-8&&u+v<=t.area+1e-8)
      return t.a[2]+((t.b[2]-t.a[2])*u+(t.c[2]-t.a[2])*v)/t.area;
  }
}
const walkGrade=y=>.145+.054*unit((y-180)/14.19);
const foot=x=>.199-.033*unit((x-160.711)/(161.8078-160.711));
export function harbordCorner(x,y){
  if(x<158.461)return y===194.19?.199:y>211.93?.206:.207;
  if(y>212)return .166+.039*unit((y-215.24)/.656);
  return Math.max(foot(x),harbordAsphalt(x,y)+.008);
}
function corners(){
  // Share every transverse station with the road. Along the last east
  // edge interpolate down to the narrow stone edging of the survey walk.
  const slots=[194.19,195.3747,195.526,196.6935,196.7982,198.08,199.1778];
  const fractions=slots.map(y=>(y-194.19)/(199.1778-194.19));
  function toe(x,y,f,j){
    const z=x<158.461?.199:foot(x);
    const h=x===164.09&&(j>=1&&j<=4)?.151:z+f*(harbordCorner(x,y)-z);
    return [x,194.19+f*(y-194.19),h];
  }
  for(let i=1;i<harbordRows.length;i++){
    const [x,s,n]=harbordRows[i-1],[u,t,h]=harbordRows[i];
    if(s>194.19||t>194.19){
      let a=toe(x,s,0,0),b=toe(u,t,0,0);
      for(let j=1;j<fractions.length;j++){
        const c=toe(u,t,fractions[j],j),d=toe(x,s,fractions[j],j);
        slab(a,b,c,d,(i+(j<3?0:j<5?1:2))%3);
        a=d;b=c;
      }
    }
    if(n<215.896||h<215.896){
      const start=x<158.461?211.93:212.4413;
      const stops=x<158.461?[start,213.87,215.896]:[start,213.82,215.24,215.896];
      const p=(x,y,j)=>{
        const v=y+(stops[j]-start)/(215.896-start)*(215.896-y);
        return [x,v,harbordCorner(x,v)];
      };
      for(let j=1;j<stops.length;j++)
        slab(p(x,n,j-1),p(u,h,j-1),p(u,h,j),p(x,n,j),(i+j)%3);
    }
  }
}
corners();
// The earlier boulevard survey put a second asphalt edge beyond
// Spadina's 2.25 m east walk. Meet the actual outer walk at every bend.
for(let i=1;i<spadinaEdge.length;i++){
  const [y0,x0]=spadinaEdge[i-1],[y1,x1]=spadinaEdge[i];
  const count=Math.ceil((y1-y0)/1.85);
  const cuts=Array.from({length:count+1},(_,j)=>y0+(y1-y0)*j/count);
  if(y0<180&&y1>180)cuts.push(180);
  cuts.sort((a,b)=>a-b);
  const inner=y=>[160.711,y,walkGrade(y)];
  const outer=y=>[x0+(x1-x0)*(y-y0)/(y1-y0),y,.166];
  for(let j=1;j<cuts.length;j++){
    const a=cuts[j-1],b=cuts[j];
    slab(inner(a),outer(a),outer(b),inner(b),j%3);
  }
}
// The gap between the two chamfers is 1.422 m². It is part of the
// sidewalk, bounded on three sides by a 151 mm aggregate border.
const returnWalk=[[164.09,195.526],[164.47,195.80],[164.50,195.82],[166.81,196.67],[164.09,196.6935]]
  .map(([x,y])=>[x,y,.151]);
for(let i=1;i<returnWalk.length-1;i++)panel(returnWalk.at(-1),returnWalk[i-1],returnWalk[i],1);
// The north walk rises into two frontages. Keep a common edge at 168.54.
for(const [l,r,count]of [[164.09,168.54,3],[168.54,196.32,16]]){
  const edge=x=>[x,215.896,x<=168.54?.205:.206];
  for(let i=0;i<count;i++){
    const x=l+(r-l)*i/count,u=l+(r-l)*(i+1)/count;
    slab([x,215.24,.166],[u,215.24,.166],edge(u),edge(x),i%3);
  }
}
export function harbordApproach(x,y){
  if(x<126.38||x>196.32||y<111.86||y>381.19)return;
  if(x<158.461){
    if(x>=126.428&&x<131.811&&y>=215.896&&y<245.84)return .206;
    if(x>=126.38&&x<131.811&&y>=245.84&&y<378.95)return .204;
    return;
  }
  if(y<194.19&&x<=160.711)return walkGrade(y);
  if(x<164.09&&y>=194.19&&y<215.896)return;
  if(y<=194.19&&x<=164.09){
    const h=panelLevel(x,y);
    if(h!==undefined)return h;
    if(y>=190.63)return .166;
  }
  if(y>=215.896&&x>=161.68&&x<=168.54){
    if(y<274.18)return .205;
  }
  if(y>=215.896&&x>168.54&&y<=219.15)return .206;
  if(x>=164.09){
    if(y>=215.24&&y<215.896)return panelLevel(x,y);
    if(x<=170.12&&y>=194.19&&y<199.1778-.0086*(x-164.09)){
      const border=x<164.11?195.3747+1.265*(x-164.09)
        :x<164.54?195.40+.31*(x-164.11)/.43
        :x<167.14?195.71+.95*(x-164.54)/2.6:196.66+.0049*(x-167.14);
      if(y>=border&&y<196.7982-.0086*Math.min(x-164.09,5.58))return .151;
      if(x<166.94||y>194.53)return .166;
    }
    if(x<=170.12&&y>=199.24&&y<=209.821)return .129;
  }
}
export function harbordTop(x,y){
  const [a,b]=harbordLimits(x);
  return y<a||y>b?panelLevel(x,y)??harbordCorner(x,y):harbordAsphalt(x,y);
}
