// Kensington HCD vol. 2, inventory 166–167. Each pair has a continuous
// lower veranda. 19/21 have an open arched attic gallery. 23/25 have
// enclosed outer gables and a small, flat-topped centre dormer.
// The angle of the rear roof, attic recess and interior finishes are estimates.
import {B,v,tri,quad,rod,pipe,panel,side,rail,under,casing,lights,wall,
   paint,maple,cream,lead,slate,glass,shadow,limestone,zinc} from './detail.js';
import {sash} from './upper.js';
import {marketAxis} from './market-axis.js';
const blue=paint.spruce;
function balusters(a,b,y,z,trim,round){
  for(const h of [z+.089,z+.785])B(a,y,h,b,y+.084,h+.07,trim);
  const count=Math.floor((b-a)/.121);
  for(let k=0;k<=count;k++){
    const x=a+(b-a)*k/count;
    B(x-.024,y+.018,z+.153,x+.024,y+.065,z+.785,trim);
    if(round)for(const h of [.238,.637])pipe(x,y+.043,z+h,z+h+.076,.045,trim,6);
  }
}
function lace(x,r,y,h,rise,m){
  // Cut shingle rows to the rake. Above the arch only, never behind it.
  for(let j=0;j<6;j++){
    const t=h+rise*(.59+j*.053);
    const b=r*(1-(t+.132-h)/rise);
    for(let a=x-b;a<x+b-.053;a+=.139){
      const e=Math.min(x+b,a+.136);
      panel(a,e,y-.016,t,t+.126,m);
      tri(v(a,y-.018,t),v((a+e)*.5,y-.019,t-.052),v(e,y-.018,t),m);
    }
  }
}
function peak(x,r,y,h,rise,finish,open,run,grille){
  const a=v(x-r,y,h),b=v(x+r,y,h),top=v(x,y,h+rise);
  const ridge=v(x,run,h+rise);
  for(const [p,q]of [[a,top],[top,b]]){
    quad(p,q,v(q.x,run,q.z),v(p.x,run,p.z),slate);
    rod(p,q,.114,cream,6);
    rod(v(p.x,y-.064,p.z-.129),v(q.x,y-.064,q.z-.129),.047,finish,6);
  }
  tri(v(a.x,run,h),ridge,v(b.x,run,h),wall.brown);
  rod(top,ridge,.052,lead,6);
  // Subdivide the face around a real opening. Each segment of the head
  // has a corresponding return at the jamb depth.
  const u=open?1.073:.604,d=open?.165:.112;
  const l=x-u,t=x+u,z=h+(open?.615:.907);
  const e=h+rise*(1-u/r);
  for(const [left,c,s]of [[a,l,true],[b,t,false]]){
    const k=v(c,y,h),p=v(c,y,e);
    if(s)tri(left,k,p,finish);else tri(k,left,p,finish);
    side(c,y,d,h,z,finish,!s);
    B(c-.049,y-.062,h,c+.049,y+.047,z,cream);
  }
  tri(v(l,y,e),v(t,y,e),top,finish);
  if(open){
    const at=(i,f)=>v(x-u*Math.cos(i*Math.PI/20),f,z+.766*Math.sin(i*Math.PI/20));
    for(let i=0;i<20;i++){
      const c=at(i,y),p=at(i+1,y);
      quad(c,p,v(p.x,y,e),v(c.x,y,e),finish);
      quad(c,at(i,d),at(i+1,d),p,wall.cream);
      rod(at(i,y-.071),at(i+1,y-.071),.074,wall.brown,6);
      rod(at(i,y-.109),at(i+1,y-.109),.027,cream,5);
    }
    const k=grille?.407:.653;
    panel(l,x-k,d,h,h+1.453,wall.cream);
    panel(x+k,t,d,h,h+1.453,wall.cream);
    panel(x-k,x+k,d,h+1.256,h+1.454,wall.cream);
    panel(x-k,x+k,d+.091,h+.061,h+1.256,glass);
    panel(x-k,x+k,d+.514,h,h+1.268,shadow);
    casing(x-k,x+k,d-.018,h+.036,h+1.258,lead,.068);
    B(x-.026,d-.027,h+.057,x+.027,d+.12,h+1.252,lead);
    B(l-.058,y-.063,h-.134,t+.059,d+.087,h+.047,limestone);
    balusters(l+.063,t-.063,y+.07,h+.048,cream,true);
    lace(x,r,y,h,rise,wall.grey);
  }else{
    panel(l,t,y,z,e,finish);
    panel(l,t,y,h,h+.206,finish);
    lights(l,t,h+.206,z,2,cream,y,.889);
    casing(l,t,y-.086,h+.206,z,cream,.088);
    B(l-.097,y-.13,h+.159,t+.093,.09,h+.24,cream);
    for(let u=x-.572;u<=x+.573;u+=.133){
      const a=h+rise*(1-(Math.abs(u)+.062)/r);
      if(a>z+.157)B(u-.014,y-.034,z+.135,u+.014,y+.01,a,finish);
    }
  }
}
export function oxfordPairs(i,w,h){
  const east=i===7,z=h*.5+.109;
  const [,left,centre,right]=marketAxis['140153/'+i].bounds;
  const colour=east?wall.scarlet:wall.rust;
  // Upper rooms and lintels follow two different families of windows.
  for(const [l,r,c]of [[0,left,0],[left,centre,1],[centre,right,2],[right,w,3]]){
    sash(l,r,z,h,colour,east||c===0||c===3?'a':'w',cream,east?wall.pale:limestone);
    if(east){
      const x=(l+r)*.5,k=c===1||c===2?.47:.742;
      quad(v(x-k,-.076,h-.47),v(x+k,-.076,h-.47),
        v(x+k-.099,-.076,h-.203),v(x-k+.099,-.076,h-.203),limestone);
    }
  }
  // The front deck, rail and columns use the same offsets as the collision
  // strips in plan.js. Keep the two central stairs open.
  for(const [a,b] of [[.04,left-.023],[right+.023,w-.04]]){
    B(a,-.809,.101,b,.033,.69,wall.ox);
    B(a,-.861,.673,b,.079,.736,limestone);
    balusters(a+.111,b-.113,-.781,.736,cream,false);
  }
  for(const x of [.147,centre,w-.15]){
    B(x-.12,-.81,.723,x+.12,-.554,1.569,colour);
    B(x-.149,-.843,1.491,x+.149,-.516,1.599,limestone);
    B(x-.071,-.764,1.58,x+.071,-.595,z-.212,cream);
    for(const y of [1.624,1.741,z-.412,z-.303])
      B(x-.092,-.799,y,x+.092,-.557,y+.054,east?cream:maple);
  }
  B(.003,-.927,z-.197,w-.009,.148,z-.047,cream);
  quad(v(0,-.946,z-.039),v(w,-.946,z-.039),v(w,.021,z+.289),v(0,.021,z+.289),slate);
  rail(0,-.953,z-.173,w,-.893,z-.082,lead);
  rail(0,-.228,h-.183,w,.03,h+.018,cream);
  for(let a=.118;a<w-.065;a+=east?.303:.237)B(a-.052,-.212,h-.317,a+.052,-.01,h-.172,east?cream:blue);
  if(east){
    peak(w*.251,w*.242,-.544,h,2.706,wall.grey,true,5.3,true);
    peak(w*.749,w*.242,-.544,h,2.706,wall.grey,true,5.3,false);
  }else{
    peak(w*.192,w*.174,-.283,h,2.612,blue,false,4.573,false);
    peak(w*.807,w*.173,-.284,h,2.613,blue,false,4.579,false);
    const x=w*.5;
    lights(x-.726,x+.726,h+.125,h+1.093,2,cream,-.167,1.028);
    casing(x-.739,x+.739,-.224,h+.109,h+1.13,cream,.106);
    for(const p of [x-.799,x+.799])side(p,-.235,2.449,h,h+1.132,slate,p<x);
    B(x-.887,-.367,h+1.086,x+.887,2.484,h+1.212,lead);
    B(x-.818,-.272,h-.021,x+.818,.217,h+.147,cream);
    for(const p of [w*.192,w*.807]){
      const l=p-1.147,r=p+1.147;
      rail(l,-.112,h-.509,r,.089,h-.37,blue);
      for(let k=0;k<9;k++)B(l+.139+k*.231,-.143,h-.604,l+.217+k*.231,.009,h-.482,limestone);
    }
  }
}
