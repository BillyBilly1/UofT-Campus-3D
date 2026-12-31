// Osler Hall's concrete landing is outside the small south vestibule.
export const osler = { x:332.085, y:681.716, grade:.157, step:.154, run:.295, landing:1.207 };
export function oslerLanding(x,y){
  if(x<329.6||x>332.19||Math.abs(y-osler.y)>1.268)return;
  const d=osler.x-x;
  if(d<.115 || Math.abs(y-osler.y)>1.034)return -1;
  const i=Math.min(4,Math.max(0,1+Math.floor((osler.landing+3*osler.run-d)/osler.run)));
  return osler.grade+i*osler.step;
}
