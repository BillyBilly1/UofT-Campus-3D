import { westPorches, westLevel } from '../quad-west.js';

// These three flights pre-date the district ground. Their stone pads
// are higher than the municipal yard, and the landings are split by
// posts which are considerably narrower than the entire stair.
const houses=[
  [westPorches.henry64,1.035,.119,[4.106,5.865,7.605]],
  [westPorches.henry60,2.503,.156,[.386,2.563,5.836,9.011,11.239]],
  [westPorches.henry56,1.05,.123,[3.826,5.754,7.616]]
];
function onPorches(x,y){
  return x>=580.15&&x<=585.7&&y>=-518.1&&y<=-480.54;
}
export function henryLanding(x,y){
  if(!onPorches(x,y))return;
  return westLevel(x,y)??undefined;
}
const radius=.239;
function contact(dx,dy,a,b=a){
  const x=Math.max(0,Math.abs(dx)-a),y=Math.max(0,Math.abs(dy)-b);
  return x*x+y*y<radius*radius;
}
export function henrySpindles(x,y){
  if(!onPorches(x,y))return false;
  for(const [f,offset,size,posts] of houses){
    const u=y-f.y,d=x-f.x;
    if(u<f.a-.8||u>f.b+.8)continue;
    for(const p of posts){
      if(contact(d-offset,u-p,size*.665))return true;
    }
    if(f===westPorches.henry60&&contact(d-2.527,u-5.791,.042,3.271))return true;
    for(const [,centre,width,run] of f.flights){
      const cross=Math.abs(u-centre)-(width/2-.031);
      const a=d+f.front,b=(f.count-1)*run;
      const post=Math.max(.038,width*.023);
      if(contact(a,cross,post)||contact(a-b,cross,post))return true;
      if(a>=0&&a<=b&&Math.abs(cross)<.047+radius)return true;
    }
  }
  return false;
}
