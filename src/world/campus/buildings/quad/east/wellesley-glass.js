import { restaurant, lemonade, pressing, salon, grocery } from './century-shopfitting.js';
// The two lightboxes next to the driveway on Wellesley. Centreline outlines
// traced by hand from the March view, set on an 18-unit square. These are
// narrow illuminated strokes, with no need to package lettering bitmaps.
import { v, X, Y, Z, B, M, face, panel, rod, quad, zinc, cream, iron, lead, lamp, oak, brass, emitter } from '../../axis-north/fabric.js';
import { label, enamel, ivory, cherry } from '../../yonge-mid/finishes.js';
import { storefront, sign } from './arcade.js';

const wood = [[3,0,3,18],[0,5,7,5],[3,5,0,13],[3,7,6,10]];
const tap = [[0,5,6,5],[3,0,3,17,1,17],[0,12,6,9]];
const grass = [[0,2,18,2],[5,0,5,4],[13,0,13,4]];
const letters = {
  老:[[2,4,13,4],[8,0,8,8],[0,8,18,8],[16,1,12,6,6,11,0,14],[6,11,6,17,16,17,17,14],[6,14,15,10]],
  葉:[...grass,[1,6,17,6],[4,4,4,10,16,10],[8,4,8,8,13,8,13,4],[1,13,17,13],[9,10,9,18],[8,13,4,16,0,17],[10,13,14,16,18,17]],
  蘭:[...grass,[1,18,1,5,7,5,7,9,1,9],[1,7,7,7],[11,7,17,7],[17,9,11,9,11,5,17,5,17,18,15,18],[4,11,14,11],[4,13,14,13,14,15,4,15,4,13],[9,10,9,18],[7,15,3,17],[11,15,15,17]],
  州:[[1,5,0,11],[4,1,4,11,3,15,1,18],[6,5,8,10],[10,1,10,17],[12,5,14,10],[16,0,16,18]],
  牛:[[4,1,2,6,0,8],[3,5,16,5],[0,11,18,11],[9,0,9,18]],
  肉:[[1,18,1,4,17,4,17,18,14,18],[9,0,9,4,7,7,4,9],[9,5,14,9],[9,9,7,13,4,15],[9,11,14,15]],
  拉:[...tap,[11,0,13,3],[7,5,17,5],[8,7,10,15],[16,7,13,17],[6,17,18,17]],
  麵:[[0,2,8,2],[4,0,4,3,0,6],[4,3,7,5],[2,6,0,9],[2,7,4,9],[6,6,4,9],[6,7,8,9],[4,9,0,13],[2,11,7,11,5,15,0,18],[1,13,8,18],[9,1,18,1],[14,1,13,5],[9,18,9,5,18,5,18,18],[9,17,18,17],[12,5,12,17],[15,5,15,17],[12,9,15,9],[12,13,15,13]],
  林:[...wood,[12,0,12,18],[8,5,18,5],[12,5,9,11,6,14],[13,6,18,14]],
  香:[[15,0,4,2],[9,1,9,9],[1,4,17,4],[8,4,4,8,0,10],[10,4,14,8,18,10],[4,18,4,10,14,10,14,18],[4,13,14,13],[4,17,14,17]],
  柠:[...wood,[11,0,13,3],[7,7,7,4,18,4,18,7],[7,9,18,9],[13,9,13,17,10,17]],
  手:[[14,1,3,3],[10,2,10,17,6,17],[2,7,16,7],[0,11,18,11]],
  打:[...tap,[7,2,18,2],[13,2,13,17,10,17]],
  檬:[...wood,[7,2,18,2],[10,0,10,4],[15,0,15,4],[7,8,7,5,18,5,18,8],[9,7,16,7],[7,9,18,9],[12,9,7,12],[11,10,13,12,14,16,13,18,11,18],[12,12,7,15],[13,14,7,18],[17,10,14,13,18,17]],
  茶:[...grass,[9,4,5,8,0,10],[9,4,13,8,18,10],[3,11,15,11],[9,8,9,18],[6,13,2,17],[12,13,16,17]],
};
function lettering(name,cx,y,z,pitch,m=ivory) {
  const s=pitch/23;
  for(let j=0;j<name.length;j++) {
    const l=cx+pitch*(j-name.length/2)+2*s;
    for(const path of letters[name[j]]) {
      for(let i=2;i<path.length;i+=2){
        const a=v(l+s*path[i-2],y,z+s*(18-path[i-1]));
        const b=v(l+s*path[i],y,z+s*(18-path[i+1]));
        const t=b.sub(a).unit(), n=t.cross(Y).scale(s*0.559);
        quad(a.sub(n).sub(t.scale(s*0.368)),b.sub(n).add(t.scale(s*0.368)),b.add(n).add(t.scale(s*0.368)),a.add(n).sub(t.scale(s*0.368)),m);
      }
    }
  }
}
const black=new M(0x242526,0.349), straw=new M(0xbd7827,0.374), lime=new M(0x719035,0.313);
function kettle(l,r,y) {
  B(l+0.247,y+0.836,0.182,r-0.229,y+1.809,1.075,oak);
  B(l+0.147,y+0.731,1.074,r-0.116,y+1.901,1.158,cream);
  for(let i=1;i<4;i++){
    const x=l+(r-l)*i/4;
    rod(v(x,y+1.315,1.168),v(x,y+1.315,1.636),0.163,zinc,10);
    rod(v(x,y+1.315,1.636),v(x,y+1.315,1.713),0.194,iron,10);
    B(x-0.04,y+1.083,1.217,x+0.032,y+1.198,1.269,lead);
  }
}
function yeBox(l,r,y) {
  B(l,y,2.538,r,y+0.086,3.104,black);
  const pitch=Math.min(0.345,(r-l)/10.3);
  lettering('老葉蘭州牛肉拉麵',(l+r+1.302*pitch)/2,y-0.017,2.703,pitch);
  const a=(l+r-8.641*pitch)/2;
  for(const i of [-1,0,1]) {
    const t=a+i*0.064;
    rod(v(t-0.012,y-0.018,2.894),v(t+0.011,y-0.018,3.013),0.011,ivory,4);
  }
  rod(v(a,y-0.025,2.662),v(a,y-0.025,2.854),0.091,ivory,10,0.213);
  rod(v(a,y-0.026,2.871),v(a,y-0.026,2.882),0.206,ivory,10);
}
function noodlePosters(l,r,y) {
  const n=Math.max(2,Math.round((r-l)/1.061));
  for(let t=0;t<n;t++) {
    const a=l+t*(r-l)/n, b=a+(r-l)/n, x=(a+b)/2;
    B(a+0.035,y,0.426,b-0.035,y+0.036,1.449,black);
    rod(v(x,y-0.019,1.019),v(x,y-0.036,1.019),0.301,cream,14);
    rod(v(x,y-0.037,1.019),v(x,y-0.042,1.019),0.268,[oak,lime,straw][t%3],12);
    panel(a+0.042,b-0.053,y-0.015,0.471,0.71,enamel.wine);
  }
}
function dryers(l,r,y){
  B(l+0.181,y+0.129,0.193,r-0.142,y+0.914,0.92,cream);
  rod(v(l+0.276,y+1.91,1.995),v(r-0.21,y+1.91,1.995),0.034,zinc,6);
  for(let q=l+0.346;q<r-0.31;q+=0.248){
    rod(v(q,y+1.91,1.98),v(q,y+1.91,1.795),0.014,zinc,4);
    B(q-0.067,y+1.601,0.631,q+0.074,y+2.229,1.836,cream);
  }
}
// March 24, clip 25 at 1043–1079 s. Preserve the order of the restaurant,
// tea room, dry cleaner, salon and two separately numbered grocery windows.
export function centuryRetail(y,span,tenant) {
  const [l,r]=span;
  const middle=(l+r)*0.5;
  const warm = tenant==='Yee'||tenant==='Lam';
  emitter(v(middle,y+1.48,2.407),3.83,0.952,warm?0xffd4a4:0xffeddc);
  if (tenant==='Yee') {
    const x=(l+r)*0.5;
    storefront(l,r,y,4.024,0.5,8,kettle,black);
    for(const [a,b] of [[l+0.081,x-0.923],[x+0.913,r-0.071]]) {
      yeBox(a,b,y-0.138);
      noodlePosters(a,b,y+0.137);
    }
    restaurant(l,r,y);
    yeBox(x-0.813,x+0.813,y-0.161);
    label('OPEN',x+0.411,y-0.102,2.156,0.657,0.16,cherry);
  } else if(tenant==='Lam') {
    const x=(l+r)/2;
    storefront(l,r,y,4.024,0.492,6,kettle,black);
    lemonade(l,r,y);
    B(l+0.036,y-0.118,2.642,r-0.034,y+0.09,3.102,straw);
    for (const u of [x-0.861,x+0.846])B(u-0.049,y-0.146,2.638,u+0.046,y+0.04,3.109,black);
    label('LAM HEUNG LING',(l+x-0.849)/2,y-0.142,2.748,(x-l)-1.176,0.239,ivory);
    lettering('林香柠',x,y-0.151,2.747,0.321);
    lettering('手打柠檬茶',(x+0.831+r)/2,y-0.151,2.733,0.33);
    sign(x+0.976,r-0.093,y+0.038,1.803,0.317,'PUNCHING LEMON TEA',enamel.cream,black);
    B(l+0.194,y+0.032,0.314,l+1.273,y+0.124,2.406,enamel.amber);
  } else if(tenant==='Platis') {
    storefront(l,r,y,4.024,0.744,5,dryers,black);
    pressing(l,r,y);
    sign(l+0.136,r-0.171,y-0.149,2.607,0.548,'PLATIS CLEANERS',enamel.white,black);
    label('OPEN',l+0.893,y-0.116,2.04,0.788,0.194,lamp);
  } else if(tenant==='My Touch') {
    storefront(l,r,y,4.024,0.349,7,null,black);
    salon(l,r,y);
    B(l+0.059,y-0.125,2.531,r-0.05,y+0.034,3.528,black);
    sign(l+0.108,r-0.081,y-0.134,3.15,0.413,'MY TOUCH BEAUTY',lime,ivory);
    label('HAIR SALON',(l+r)*0.5,y-0.153,2.644,r-l-0.591,0.342,ivory);
  } else {
    const middle=(l+r)*0.5;
    storefront(l,r,y,4.024,0.683,10,null,black);
    grocery(l,r,y);
    B(l+0.045,y-0.104,2.337,r-0.037,y+0.04,3.005,black);
    label('RABBA',l+2.037,y-0.129,2.476,2.781,0.413,ivory);
    label('24 HRS',l+5.171,y-0.134,2.487,2.42,0.398,ivory);
    label('RABBA',middle+0.821,y-0.131,2.481,2.332,0.413,ivory);
    label('FINE',l+3.603,y-.128,2.719,.526,.127,ivory,.122);
    label('FOODS',l+3.661,y-.131,2.54,.589,.127,ivory,.122);
    label('RABBA',r-1.741,y-.139,2.472,2.136,.408,ivory);
    for(const t of [0.741,1.972])B(l+0.471,y+t,3.717,r-0.53,y+t+0.08,3.793,lamp);
  }
}
