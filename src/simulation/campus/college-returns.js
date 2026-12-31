// Shared approach to 197 and 199 College, looking south from College Street.
export const college197={x:552.488,y:-414.959,c:-.99991,s:-.01342,depth:1.039,w:1.476,
  foot:-.976,run:.312,rise:.173,z:.156,steps:4};
export function collegeReturnLanding(x,y){
  if(x<550.28||x>554.72||y< -416.32||y> -413.61)return;
  const f=college197,dx=x-f.x,dy=y-f.y,d=f.c*dy-f.s*dx,u=Math.abs(f.c*dx+f.s*dy);
  if(u>2.083||d<f.foot-.201)return;
  if(d>f.depth-.125||u>f.w-.184)return -1;
  return f.z+f.rise*Math.max(0,Math.min(f.steps,Math.floor((d-f.foot)/f.run)+1));
}
