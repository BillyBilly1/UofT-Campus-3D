// 478 Dundas West. Both entrances are set within parcel 5458072.
// Entrance elevations, grade break, step count below grade and floor
// depths are estimates. The upper flight has five observed risers.
export const harmonyCut=[[86.275,4.625],[89.138,4.625],[89.138,10.976],[86.275,10.976]];
export const upper478={l:89.244,r:90.791,y:4.526,n:5,rise:.156,tread:.29,door:6.694};
export const lower478={l:86.275,r:89.138,y:4.625,n:10,rise:-.156,tread:.278,door:8.362};
export function level478(x,y){
  if(x<86.275||x>90.791||y<4.515||y>10.976)return;
  const a=x<=lower478.r?lower478:upper478;
  if(x<a.l||y<Math.fround(a.y)||a===upper478&&y>a.door+.071)return;
  for(let i=a.n-1;i>=0;i--)if(y>=Math.fround(a.y+i*a.tread))return .15+a.rise*(i+1);
}
export const stair={...lower478,nose:lower478.y,depth:lower478.door,back:10.976,run:lower478.tread,
 count:10,rise:.156,low:-1.41};
