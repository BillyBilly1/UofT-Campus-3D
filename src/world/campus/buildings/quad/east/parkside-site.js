// The 1948 building has a corner arcade. A structural post carries the
// overhang outside the glazing at 530 Yonge. Distances from the SE corner
// use +u up Yonge, +d along Breadalbane towards St Luke Lane.
const x=1553.294,y=-98.37;
const rotation=.01210;
export const parksideWidth=17.92,parksideDepth=38.202;
export const point530=(u,d)=>[x-u*rotation-d,y+u-d*rotation];
export const post530=[.419,.429,.294];
export const corner530=[[0,2.831],[2.131,2.831],[2.791,2.193],[2.791,0]];
export const pier530=Array.from({length:12},(_,i)=>point530(
  post530[0]+post530[2]*Math.cos(i*Math.PI/6),post530[1]+post530[2]*Math.sin(i*Math.PI/6)));
export const steps530=[point530(0,2.831),point530(0,0),point530(2.791,0),
  ...corner530.slice(0,-1).reverse().map(([a,b])=>point530(a,b))];
export const lane145=[[1514.36,-62.55],[1514.29,-80.6],[1522.01,-80.38],[1521.6,-62.22]];
