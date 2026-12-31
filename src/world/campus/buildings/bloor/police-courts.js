// City of Toronto 2025 orthophoto and EOR 42681. West bays point
// into the central divider. East bays face each other squarely.
// Preserve the three tall luminaires, two chargers and existing
// vehicle prototypes. Which bays are occupied is illustrative.
import {M,B,v,X,quad,tri} from '../charles/parts.js';
import {block} from '../../../../engine/geometry/context.js';
import {southParked} from '../assets.js';
import {ShapeUtils,Vector2} from 'three';
import * as survey from '../../streets/surveyed-entries.js';
import {courtDoors,courtPlan} from './police-doors.js';

const line=new M(0xe0ded1,.0219),blue=new M(0x4c7fa5,.0219);
const grade=.129,ink=grade+.004;
function stroke(points,width=.091,m=line){
  const ps=points.map(([x,y])=>v(x,y,ink));
  const normals=ps.slice(1).map((p,i)=>v(ps[i].y-p.y,p.x-ps[i].x).unit());
  const offsets=ps.map((_,i)=>{
    const a=normals[i-1]??normals[0],b=normals[i]??a;
    return a.add(b).scale(width*.5/(1+a.x*b.x+a.y*b.y));
  });
  for(let i=1;i<ps.length;i++){
    const a=ps[i-1],b=ps[i],u=offsets[i-1],t=offsets[i];
    quad(a.sub(u),b.sub(t),b.add(t),a.add(u),m);
  }
}
function accessible(x,y){
  const p=(a,b)=>[x+a,y+b];
  stroke([p(-.68,-.73),p(.68,-.73),p(.68,.73),p(-.68,.73),p(-.68,-.687)],.082,blue);
  stroke([p(-.11,.246),p(-.068,-.09),p(.27,-.09),p(.436,-.46),p(.54,-.43)],.084);
  stroke([p(-.031,.083),p(.212,.083)],.073);
  stroke(Array.from({length:15},(_,i)=>{
    const t=2.03+i*.277;
    return p(-.136+.324*Math.cos(t),-.199+.324*Math.sin(t));
  }),.079);
  const head=i=>v(x-.121+.106*Math.cos(i*Math.PI/6),y+.444+.106*Math.sin(i*Math.PI/6),ink);
  for(let i=1;i<11;i++)tri(head(0),head(i),head(i+1),line);
}
function parked(x,y,dx,dy,colour){
  southParked(v(x,y,grade),Math.atan2(dy,dx),colour);
  if(!dx)return block(x-1,y-2.32,x+1,y+2.32);
  // Follow each oblique body in short sections. A single axis-aligned
  // box across the corners would close the gaps between adjacent bays.
  for(let k=-3;k<=3;k++){
    const u=x+k*.365,t=y+k*.573*Math.sign(dy),w=Math.abs(k)===3?.492:.796;
    block(u-w,t-.536,u+w,t+.536);
  }
}
export function policeCourts({mast,fence,charger,cars,apron,greenery}){
  const west=courtDoors['Palmerston Ave'],east=courtDoors['Markham St'];
  // The offline cut uses the same rings as the public T, with a
  // real opening for the planting bed in the western parking lot.
  if(!survey.policeParking)throw Error('Run tools/roads/import.py to recut Police War Horse Lane');
  for(const rings of survey.policeParking){
    const [border,...holes]=rings.map(ring=>ring.map(p=>new Vector2(...p)));
    const vertices=rings.flat().map(([x,y])=>v(x,y,grade));
    for(const indices of ShapeUtils.triangulateShape(border,holes))tri(...indices.map(i=>vertices[i]),apron);
  }
  const island=courtPlan.island.map(([x,y])=>v(x,y));
  const high=island.map(p=>v(p.x,p.y,.168));
  tri(...high,greenery);
  for(let i=0;i<3;i++){
    const j=(i+1)%3;
    quad(high[i],v(island[i].x,island[i].y,grade),v(island[j].x,island[j].y,grade),high[j],line);
  }
  B(east[0],685.55,.056,-603.46,695.42,.172,greenery);
  for(const [l,b,r,t] of [west,east]){
    const a=l===west[0]?.133:grade,c=r===east[2]?.133:grade;
    quad(v(l,b,a),v(r,b,c),v(r,t,c),v(l,t,a),apron);
  }
  for(const s of [-1,1]){
    const outer=s<0?684.21:693.67,inner=s<0?688.82:689.06;
    const taken=s<0?[0,3,4,6,7,10]:[0,6,8];
    for(let i=0;i<=12;i++){
      const x=-688.69+i*3;
      stroke([[x,outer],[x+3,inner]]);
      if(taken.includes(i))parked(x+3,(inner+outer)*.5,3,-s*4.72,cars[(i+3+s)%7]);
    }
    // Chevrons at the two triangular ends, wholly on the parking lot.
    for(let i=0;i<6;i++){
      const y=outer-s*(.19+i*.694);
      stroke([[-652.39+i*.45,y],[-649.24,y-s*.44]]);
    }
  }
  accessible(-653.68,685.18);
  // Keep the central fence on its actual divider. Break at the bases.
  for(const [x,n] of [[-688.23,8],[-669.79,4],[-659.32,4]]){
    fence(x,688.94,n,X);
    block(x-.047,688.893,x+n*2.17+.047,688.987);
  }
  const l=-643.76,r=east[0]-.071,step=(r-l)/15;
  for(let i=0;i<=15;i++){
    const a=l+i*step,x=a+.5*step;
    stroke([[a,690.58],[a,695.49]]);
    if([4,9,11,13,14].includes(i))parked(x,693.045,0,i===11?1:-1,cars[(i+2)%7]);
    if(i<2){
      charger(x,690.88,grade);
      block(x-.26,690.61,x+.31,691.14);
    }
  }
  const access=[l,-640.88,-639.64,-635.78],start=access[3],pitch=(r-start)/12;
  for(const a of access.slice(0,3))stroke([[a,685.13],[a,690.3]]);
  for(let i=0;i<7;i++){
    const y=685.34+i*.66;
    stroke([[-640.776,y],[-639.742,y+.515]]);
  }
  accessible(-642.32,686.074);
  accessible(-637.71,686.074);
  for(let i=0;i<=12;i++){
    const a=start+i*pitch;
    stroke([[a,685.13],[a,690.3]]);
    if([0,1,2,3,5,6,7,8,11].includes(i))parked(a+.5*pitch,687.687,0,i===8?-1:1,cars[(2*i+3)%7]);
  }
  for(const [x,y] of [[-670.43,688.94],[-660.11,688.94],[-622.72,690.42]]){
    mast(x,y,grade);
    block(x-.276,y-.276,x+.276,y+.276);
  }
}
