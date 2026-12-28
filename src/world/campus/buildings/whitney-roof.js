// Whitney Hall seen from Hoskin. The green coping returns down each
// scalloped end. The long wings have a common flat roof behind their
// narrow slate skirts. The 24 surveyed wall vertices also locate the
// inside corners, so no separate infill roof can cover the garden.
import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { faceBrick, roofSlate } from '../../../engine/materials/masonry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { B, pole, rod, quad } from '../core/geometry.js';
import { cityscapeRoof } from './context.js';
import { Front } from './context-skin.js';
import { Dice } from './design.js';
import { openPot, flashing, headers } from './flues.js';
import { glazing, upperPane } from './interiors.js';
import { courtSash } from './context-quad.js';
import { duct } from './robarts/supply-air.js';

const red=new M(0x784838,faceBrick), deep=new M(0x613c32,faceBrick), pale=new M(0x8a5040,faceBrick);
const trim=new M(0xd2c9b7,0.0212), light=new M(0xe0d8c5,0.34), bed=new M(0x736652,0.17);
const weather=new M(0x3b4144,0.36), copper=new M(0x54857e,0.43), edge=new M(0x88aca0,0.42);
const slate=new M(0x535760,roofSlate), step=new M(0x484e55,roofSlate);
const deck=new M(0x9a9084,0.0213), graphite=new M(0x383639,0.27);
const sill=8.98, top=13.197, eave=0.241, setback=2.414;

function upright(a,b,c,d,mat) {
  if(b.sub(a).cross(d.sub(a)).z<0)quad(b,a,d,c,mat);
  else quad(a,b,c,d,mat);
}
const plane=z=>eave-(z-sill)/(top-sill)*(eave+setback);

// Hip-ended dormers. There is an actual opening in the slate behind
// each sash and a tiled return either side of the projecting cheek.
function dormer(w,c,room,arched){
  const low=9.231, head=11.39, planeZ=0.069, half=0.714;
  courtSash(w,c,0.528,low+0.165,head-0.201,planeZ,room,false,false);
  w.ledge(c-half,c+half,low,low+0.168,-0.151,0.158,light);
  w.ledge(c-half-0.03,c+half+0.03,low-0.051,low+0.021,-0.09,0.199,copper);
  w.ledge(c-half,c+half,head-0.211,head-0.047,-0.107,0.159,light);
  const back=plane(head);
  for(const s of [-1,1]){
    const x=c+s*half;
    w.ledge(Math.min(x,c+0.549*s),Math.max(x,c+0.549*s),low,head,-0.101,0.108,trim);
    w.ledge(x-0.031,x+0.031,low+0.156,head-0.088,-0.116,0.148,light);
    const a=w.at(x,low,planeZ), b=w.at(x,head,planeZ),
      d=w.at(x,low,plane(low)),e=w.at(x,head,back);
    if(s>0)quad(a,b,e,d,step);
    else quad(b,a,d,e,step);
    rod(d,e,0.039,weather,5);
  }
  const r=half+0.094;
  for(const [z,t,d,m] of [[head-0.158,0.086,0.202,light],[head-0.073,0.073,0.249,trim],[head,0.047,0.271,copper]]){
    w.ledge(c-r,c+r,z,z+t,back-0.054,d,m);
  }
  for(let j=-4;j<=4;j++)w.ledge(c+0.165*j-0.032,c+0.165*j+0.032,head-0.199,head-0.135,0.142,0.208,light);
  const z=head+0.041,h=arched?12.226:12.381;
  const a=w.at(c-r,z,0.245),b=w.at(c+r,z,0.245);
  const u=w.at(c-0.24,h,-0.561),v=w.at(c+0.24,h,-0.561);
  const l=w.at(c-0.232,h,plane(h)-0.021),k=w.at(c+0.232,h,plane(h)-0.021);
  upright(a,b,v,u,slate);
  for(const [q,t,p,x] of [[a,u,l,c-r],[b,v,k,c+r]]) {
    upright(q,t,p,w.at(x,z,plane(z)-0.039),step);
    rod(q,t,0.027,copper,5);
    rod(t,p,0.026,weather,5);
  }
  upright(u,v,k,l,slate);
  w.ledge(c-0.264,c+0.264,h-0.006,h+0.057,-0.993,-0.534,edge);
  if(arched) {
    // The middle dormer carries the segmental pediment and ball ends.
    for(let k=0;k<17;k++){
      const pt=(i,r,d)=>w.at(c+r*Math.cos(i/17*Math.PI),head+0.523*r*Math.sin(i/17*Math.PI),d);
      quad(pt(k,0.735,0.202),pt(k+1,0.735,0.202),pt(k+1,0.861,0.239),pt(k,0.861,0.239),light);
      quad(pt(k,0.861,0.239),pt(k+1,0.861,0.239),pt(k+1,0.861,-0.165),pt(k,0.861,-0.165),copper);
      const o=w.at(c,head,0.177);
      quad(o,pt(k,0.736,0.181),pt(k+1,0.736,0.181),o,trim);
    }
  }
  return [low,head,half];
}

function mansard(w,number,rng,leftTop,rightTop,i) {
  const W=w.width;
  const a=w.at(0,sill,eave),b=w.at(W,sill,eave);
  const field=(l,r,p,q)=>upright(l,r,q,p,slate);
  const faces=[];
  const count=number;
  for(let k=0;k<count;k++){
    // Pair of gaps beside the St George entry and at the return of
    // each end wall. The long garden fronts have their own spacings.
    if((i===6 && [3,7,11,13,17,21].includes(k))||
       (i===18 && [3,9].includes(k))||
       ([14,22].includes(i)&&k===1))continue;
    const c=W*(k+0.5)/count;
    const [lo,hi,r]=dormer(w,c,rng,i===6&&[4,8,12,16,20].includes(k));
    faces.push([c-r,c+r,lo,hi]);
  }
  // Each strip ends at the dormer cheeks. Above the opening the roof
  // goes behind the smaller hip, down to its intersection with the pitch.
  let start=a,end=leftTop;
  for(const [l,r,z,h] of faces){
    const l0=w.at(l,sill,eave),l1=w.at(l,top,-setback);
    const r0=w.at(r,sill,eave),r1=w.at(r,top,-setback);
    field(start,l0,end,l1);
    field(l0,r0,w.at(l,z,plane(z)),w.at(r,z,plane(z)));
    field(w.at(l,h,plane(h)),w.at(r,h,plane(h)),l1,r1);
    start=r0;end=r1;
  }
  field(start,b,end,rightTop);
  const hi=new Front(leftTop.sub(Z.scale(top)),rightTop.sub(Z.scale(top)));
  hi.ledge(-0.033,hi.width+0.033,top-0.086,top+0.127,-0.171,0.039,weather);
  hi.ledge(-0.053,hi.width+0.053,top+0.117,top+0.158,-0.201,0.071,copper);
  w.ledge(0,W,sill-0.037,sill+0.033,0.194,0.39,copper);
  w.ledge(0,W,sill+0.027,sill+0.109,0.327,0.412,edge);
  for(let j=0.214;j<W;j+=1.032)
    w.ledge(j-0.022,j+0.022,sill-0.069,sill+0.121,0.271,0.429,weather);
}

// The paired brick stacks grow out of the end wall. Green sheet-metal
// copings on separate folded edges cover these broad, closed parapets.
// The smaller working ventilators on the flat field have open liners.
function pair(w,mid) {
  const height=15.591;
  for(const sign of [-1,1]){
    const x=mid+sign*2.984, a=x-1.459,b=x+1.459;
    w.ledge(a,b,top-1.219,height-0.066,-0.842,0.094,red);
    const rear=new Front(w.at(b,0,-0.842),w.at(a,0,-0.842));
    rear.panel(0,rear.width,top,height-0.04,0,red);
    rear.ledge(-0.049,rear.width+0.049,top+0.037,top+0.214,-0.01,0.081,weather);
    for(const [z,h,t,mat] of [[height-0.308,0.094,0.041,deep],
        [height-0.216,0.132,0.061,pale],[height-0.084,0.102,0.12,copper],
        [height+0.015,0.039,0.134,edge]]) {
      w.ledge(a-t,b+t,z,z+h,-0.845-t,0.096+t,mat);
      rear.panel(-t,rear.width+t,z,z+h,t+0.003,mat);
    }
    for(let j=0;j<13;j++){
      const u=a+0.224*j;
      w.ledge(u+0.011,u+0.214,height-0.217,height-0.091,0.147,0.179,j%4===1?red:deep);
    }
    for(const dx of [-0.691,0,0.691])
      w.ledge(x+dx-0.011,x+dx+0.011,height+0.042,height+0.079,-0.996,0.236,copper);
  }
  w.ledge(mid-1.591,mid+1.591,top-0.017,top+0.561,-0.729,0.041,red);
  w.ledge(mid-1.623,mid+1.623,top+0.51,top+0.639,-0.775,0.093,copper);
  w.ledge(mid-1.631,mid+1.631,top+0.627,top+0.662,-0.781,0.102,edge);
  const rear=new Front(w.at(mid+1.579,0,-0.729),w.at(mid-1.579,0,-0.729));
  rear.panel(0,rear.width,top,top+0.556,0,deep);
  rear.panel(0,rear.width,top+0.556,top+0.661,0.051,copper);
}

function cartouche(w,c,z) {
  w.ledge(c-0.764,c+0.764,z-0.384,z+0.326,-0.092,0.129,trim);
  w.ledge(c-0.637,c+0.637,z-0.256,z+0.211,0.128,0.158,bed);
  w.ledge(c-0.579,c+0.579,z-0.204,z+0.177,0.145,0.173,light);
  w.ledge(c-0.918,c+0.918,z+0.279,z+0.39,0.026,0.239,light);
  for(const s of [-1,1]){
    const x=c+s*0.829;
    rod(w.at(x,z+0.405,0.176),w.at(c+0.083*s,z+0.674,0.176),0.081,trim,6);
    rod(w.at(x,z+0.042,0.103),w.at(x,z+0.296,0.103),0.103,trim,7,0.062);
    rod(w.at(c+s*0.431,z-0.369,0.117),w.at(c+s*0.351,z-0.564,0.086),0.087,bed,6,0.026);
  }
  rod(w.at(c,z+0.428,0.149),w.at(c,z+0.754,0.168),0.129,light,7,0.056);
  rod(w.at(c,z-0.357,0.113),w.at(c,z-0.611,0.114),0.099,trim,7,0.035);
}

function endWall(w,a,b,rng,full) {
  const W=w.width;
  if(!full){
    quad(w.at(W,sill),w.at(0,sill),a,b,red);
    const roof=new Front(a.sub(Z.scale(top)),b.sub(Z.scale(top)));
    roof.ledge(-0.027,roof.width+0.027,top-0.082,top+0.071,-0.211,0.088,copper);
    return;
  }
  const m=W/2, l=m-3.956,r=m+3.956;
  w.panel(l,r,sill,9.656,0,red);
  w.panel(l,r,11.538,top+0.051,0,red);
  // The upper storey has three hung sashes and a relief plaque, with
  // the two cap stones continuing into the end-wall batter.
  let last=l;
  for(const c of [m-3.188,m,m+3.188]){
    w.panel(last,c-0.513,9.656,11.538,0,red);
    courtSash(w,c,0.513,9.656,11.538,0,rng,false,true);
    last=c+0.513;
  }
  w.panel(last,r,9.656,11.538,0,red);
  for(const sign of [-1,1]){
    const end=sign===1?b:a;
    const x=sign===1?r:l;
    const lower=w.at(sign===1?W:0,sill);
    const p=w.at(x,sill),q=w.at(x,top);
    if(sign<0)quad(p,lower,end,q,red);
    else quad(lower,p,q,end,red);
    const E=lower.add(w.u.scale(sign*0.191));
    rod(E,end,0.112,weather,5);
    rod(E.add(w.n.scale(0.081)),end.add(w.n.scale(0.081)),0.068,trim,5);
    // A short slate cheek under the rake closes the eaves overhang.
    upright(lower,E,end,end,slate);
  }
  cartouche(w,m,12.445);
  pair(w,m);
}

// Burnished pyramidal glass rooflights, with a deep kerb and interior
// timber screens under the panes, as seen from the north across Hoskin.
function lantern(x,y,a,b){
  const z=top+0.233;
  B(x-a-0.128,y-b-0.128,top-0.031,x+a+0.128,y+b+0.128,top+0.042,weather);
  B(x-a,y-b,top+0.039,x+a,y+b,z,bed);
  B(x-a+0.064,y-b+0.064,z-0.021,x+a-0.064,y+b-0.064,z+0.007,graphite);
  for(let j=-2;j<3;j++){
    B(x-a+0.081,y+b*0.313*j-0.031,z,x+a-0.081,y+b*0.313*j+0.031,z+0.047,bed);
  }
  const tip=new V(x,y,z+0.766);
  const ring=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>new V(x+u,y+v,z+0.122));
  for(let k=0;k<4;k++){
    const p=ring[k],q=ring[(k+1)%4],m=p.add(q).scale(0.5);
    quad(p,q,tip,tip,glazing(upperPane));
    quad(q,p,p.sub(Z.scale(0.149)),q.sub(Z.scale(0.149)),copper);
    rod(p,tip,0.048,edge,5);
    rod(m,tip,0.027,copper,5);
    rod(p,q,0.056,edge,5);
  }
  rod(new V(x,y,z+0.698),new V(x,y,z+0.834),0.128,weather,6,0.092);
}

function deckFittings() {
  // Plate joints change direction between the parallel returns.
  for(const [x,y,w,h,along] of [
    [480.372,151.355,8.113,66.117,true],[488.65,155.386,29.209,8.699,false],
    [489.11,208.527,28.457,7.646,false],[518.383,149.624,8.167,28.418,true],
    [518.051,194.225,8.013,25.31,true]
  ]){
    const base=new Front(new V(x,y),new V(x+(along?0:w),y+(along?h:0)));
    const n=Math.floor(base.width/1.167);
    for(let i=0;i<n;i++){
      const p=(i+0.5)*base.width/n;
      base.ledge(p-0.014,p+0.014,top-0.005,top+0.011,along?-w:0,along?0:h,bed);
    }
  }
  for(const [x,y,a,b] of [
    [485.113,157.887,0.786,0.786],[486.451,174.121,0.883,1.213],
    [486.451,178.027,0.811,1.115],[485.304,191.863,0.857,1.08],
    [482.411,206.671,0.888,1.273],[482.423,211.961,0.741,1.01],
    [483.686,214.761,0.77,0.84],[522.127,215.83,0.794,0.856],
    [521.314,166.632,0.686,0.739]
  ]) lantern(x,y,a,b);
  for(const [x,y,w,h,n] of [
    [483.884,200.811,0.54,0.487,1],[484.009,167.33,0.526,0.491,1],
    [501.573,209.522,1.613,0.436,4],[503.33,162.473,1.611,0.426,4],
  ]) {
    const z=top+2.326;
    B(x-w,y-h,top-0.013,x+w,y+h,z,red);
    headers(x,y,z-0.284,w,h,deep);
    flashing(x,y,top+0.042,w,h);
    B(x-w-0.076,y-h-0.076,z-0.179,x+w+0.076,y+h+0.076,z+0.032,copper);
    B(x-w-0.089,y-h-0.089,z+0.03,x+w+0.089,y+h+0.089,z+0.063,edge);
    for(let k=0;k<n;k++) openPot(x-w+w*(k*2+1)/n,y,z+0.045,0.196,0.286,0.257,weather,copper);
  }
  // Short hood and two narrow service runs on the south wing.
  B(501.573,157.022,top,502.77,161.866,top+0.519,weather);
  B(501.52,157.002,top+0.487,502.82,161.882,top+0.571,copper);
  for(let y=157.15;y<161.8;y+=0.433)B(501.481,y,top+0.546,502.868,y+0.041,top+0.606,edge);
  duct([[484.737,168.811],[484.737,171.664],[482.308,174.093],[482.308,183.044],[483.755,184.514],[483.755,195.177]],top,0.372,0.266,0.157);
  for(const [x,y] of [[482.55,160.27],[485.78,201.461],[520.218,212.571],
    [524.58,173.739],[496.723,159.144],[511.038,211.338],[482.176,187.043]]){
    pole(x,y,top,top+0.093,0.277,weather,8);
    pole(x,y,top+0.083,top+0.408,0.082,copper,8);
    pole(x,y,top+0.374,top+0.415,0.103,graphite,8);
    rod(new V(x,y,top+0.412),new V(x,y,top+0.502),0.147,edge,8,0.064);
  }
}

// Offset a measured corner separately on its two adjacent walls. The
// offset stays zero on brick gables and applies only to pitched faces.
function corner(w,p,d,k){
  const raw=w.n.x*p.n.x+w.n.y*p.n.y;
  const along=w.u.x*p.n.x+w.u.y*p.n.y;
  return w.at((k-d*raw)/along,top,d);
}

export function whitneyRoof(footprint){
  const faces=[1,3,4,5,6,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23];
  const pitches=new Map([[3,8],[6,25],[11,8],[14,8],[16,4],[17,8],[18,13],[19,8],[20,4],[22,9]]);
  const gables=new Set([5,8,13,15,21,23]);
  const walls=faces.map((k,j)=>new Front(footprint[k],footprint[faces[(j+1)%faces.length]]));
  const field=faces.map((k,i)=>{
    const j=(i+faces.length-1)%faces.length;
    return corner(walls[i],walls[j],pitches.has(k)?-setback:0,pitches.has(faces[j])?-setback:0);
  });
  const room=new Dice(1187109);
  faces.forEach((k,i)=>{
    const w=walls[i], a=field[i],b=field[(i+1)%field.length];
    if(pitches.has(k))mansard(w,pitches.get(k),room,a,b,k);
    else endWall(w,a,b,room,gables.has(k));
  });
  cityscapeRoof(field.map(p=>p.clone()),top,deck);
  deckFittings();
}
