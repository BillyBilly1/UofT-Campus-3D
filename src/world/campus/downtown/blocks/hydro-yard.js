// The entrance leaves in the well are fixed glass. The top of the well
// is a separate walk with a rail. The footprint inside that rail must not
// become a shortcut between floors when the camera starts in the yard.
import {well} from './hydro-cut.js';
import {edge,inside} from '../../../../simulation/campus/downtown/spatial.js';

export const softLayer=.016;
export const shadePiers=Array.from({length:5},(_,i)=>
  [-443.616,-438.624].map(y=>[886.39+2.526*i,y])).flat();
export const decks=[
  [895.062,-452.204,1.537],
  [898.97,-450.076,1.025],
  [902.47,-451.57,1.39]
];
export const deckAxis=[.991,.134];
export function chute(t,d) {
  return [898.798-2.495*t+.137*d,-449.771+.752*Math.sin(Math.PI*t)+d];
}
const slide=Array.from({length:17},(_,i)=>chute(i/16,.344))
  .concat(Array.from({length:17},(_,i)=>chute(1-i/16,-.344)));
function onDeck(x,y){
  const [c,s]=deckAxis,div=c*c+s*s;
  for(const [a,b] of decks){
    const u=((x-a)*c+(y-b)*s)/div,d=((y-b)*c-(x-a)*s)/div;
    // Rectangle swept by a .239 m radius. The flight is shorter and
    // narrower than the raised platform, so its corners stay usable.
    const side=Math.abs(u);
    const slab=Math.hypot(Math.max(0,side-.857),Math.max(0,Math.abs(d)-.726));
    const step=Math.hypot(Math.max(0,side-.556),Math.max(0,-1.978-d,d+.451));
    if(Math.min(slab,step)<.239)return true;
  }
  return false;
}
export function yardEdge(x,y,previous){
  if(x<885.44||x>905.59||y< -454.56||y> -435.5)return;
  if(edge(x,y,well,previous> -4 ? .239 : .284))return true;
  if(!inside(x,y,well))return;
  if(previous> -4)return true;
  for(const [u,v] of shadePiers)if((x-u)**2+(y-v)**2<.307**2)return true;
  return onDeck(x,y)||inside(x,y,slide)||edge(x,y,slide,.304);
}
