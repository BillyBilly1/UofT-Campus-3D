// OID 140696/18. The April 2026 frontage observations place four
// shallow curved steps directly north of 101C and a side ramp leading
// to the court. Depths, rise, arc and run are estimates in metres.
const w=Math.hypot(19.52,.01),u=.01/w,v=19.52/w;
export const centrePoint=(s,d)=>[-24.53+s*u-d*v,-237.69+s*v+d*u];
export const left=.62*w+.29,right=w,door=.694;
export const grade=.145,rise=.132,deck=grade+rise*4,run=.301;
export const ramp={start:-1.246,end:-.028,length:6.43};
export const arc=Array.from({length:15},(_,i)=>{
  const a=(i-7)/7;
  return [left+(right-left)*i/14,-2.502+.284*a*a];
});
export function centreHeight(x,y){
  const dx=x+24.53,dy=y+237.69,s=dx*u+dy*v,d=dy*u-dx*v;
  if(s<left||s>right+ramp.length||d< -2.506||d>door+.1)return;
  if(s>right){
    if(d>=ramp.start&&d<=ramp.end)return deck-(deck-grade)*(s-right)/ramp.length;
    return;
  }
  if(d> -1.312)return deck;
  const i=Math.min(13,Math.floor((s-left)/(right-left)*14));
  const [a,n]=arc[i],[b,m]=arc[i+1];
  const t=d-(n+(s-a)*(m-n)/(b-a));
  return grade+rise*Math.max(0,Math.min(4,1+Math.floor(t/run)));
}
