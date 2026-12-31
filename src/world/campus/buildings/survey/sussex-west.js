// 57–65 Sussex, the coach house on the mews, and the exposed service
// terrace of the College condominium. The street row uses the surveyed
// edges. The two pairs have different eaves, gables and rear footprints.
import { tile } from '../../core/geometry.js';
import { bush } from '../axis-civic/detail.js';
import { sussexDoors } from '../../../../simulation/campus/sussex-west.js';
import { M, B, v, rod, tri, quad, metal, door, reveal, ash, zinc, bronze, letters, segment } from '../park-east/common.js';
import { hip, grey, gableRoof } from '../quad/west/fabric.js';
import { vent } from './lab-fittings.js';
const ochre=new M(0xa36b4a,.0215),clay=new M(0x8e4538,.0215),umber=new M(0x75473c,.0215);
const buff=new M(0xceac7e,.0216),stone=new M(0xcbbda8,.0216),pine=new M(0x334d47,.258);
const ivory=new M(0xe6dbc6,.216),dark=new M(0x423b39,.259),blue=new M(0x384254,.248);
const slate=new M(0x595a61,grey.g), shingle=new M(0x504948,grey.g);
const low=new M(0x706861,.245);
export const buriedLots=new Map([
  [139103,139095], [139099,139102], // Harbord returns below the identical outline
  [139668,139673], [139669,139673], // not extra storeys inside Mosaic's terrace
]);
const roofCuts=[
  [3.12,68.1,232.23,85.82,250.9], [5,96.97,238.42,111.47,245.82],
  [5.1,86.96,524.16,91.31,526.18],[14.8,69.7,518.77,81.6,521.24],
  [10.77,33.52,355.73,43.67,376.78],[9.71,44.74,353.72,55.8,376.92],
  [10.9,56.51,354.91,62.39,375.48],
];
export function westReturnRoof(a,b,c,z){
  if(a.x<33 || a.x>112 || a.y<232 || a.y>527)return false;
  return roofCuts.some(([h,l,d,r,t])=>Math.abs(z-h)<.001&&[a,b,c].every(p=>p.x>=l&&p.x<=r&&p.y>=d&&p.y<=t));
}
function lintel(f,x,r,h,mat){
  for(let i=0;i<11;i++){
    const a=(i/11-.5)*1.32,b=a+.114;
    const pt=(angle,k)=>f.at(x+(r+k)*Math.sin(angle)/.613,h+(r+k)*Math.cos(angle)-.79*r,.113);
    quad(pt(a,0),pt(a,.155),pt(b,.155),pt(b,0),i===5?stone:mat);
  }
}
function joinery(f,c,r,a,b,s,t,m,frame,n=1){
  const l=c-r,h=c+r;
  f.panel(l,h,a,s,0,m); f.panel(l,h,t,b,0,m);
  reveal(f,l,h,s,t,{depth:1.309,divisions:n,frame,plane:-.135,transom:.52});
  f.ledge(l-.082,h+.082,s-.139,s,-.176,.133,stone);
  for(let j=0;j<=n;j++){
    const x=l+2*r*j/n;
    f.ledge(x-.039,x+.039,s,t,-.158,-.028,frame);
  }
  f.ledge(l-.09,h+.09,t,t+.121,-.027,.115,buff);
}
function porch(f,c,no,steps,rise,frame){
  const top=.151+steps*rise;
  f.panel(c-.647,c+.647,-.14,top,0,ash);
  door(f,c,top,3.11,.647,frame);
  for(const d of [-1,1]){
    f.ledge(c+d*.691-.066,c+d*.691+.066,top,3.225,-.056,.126,buff);
    f.ledge(c+d*.327-.234,c+d*.327+.234,top+.019,top+.677,-.14,-.083,frame);
  }
  f.ledge(c-.927,c+.927,3.143,3.357,-.08,1.238,frame);
  f.ledge(c-.94,c+.94,3.366,3.455,-.056,1.282,zinc);
  letters(f,String(no),c,2.693,.438,.234,-.006,ivory);
  f.ledge(c-.907,c+.907,.049,top,-.027,1.065,ash);
  for(let i=1;i<steps;i++){
    const d=1.065+.282*i;
    f.ledge(c-.906,c+.906,.044,top-i*rise,d-.282,d,stone);
  }
  for(const s of [-1,1]){
    const x=c+s*.838;
    for(const d of [.156,.962]){
      f.ledge(x-.054,x+.054,top,3.191,d-.05,d+.05,frame);
      f.ledge(x-.103,x+.103,top,top+.572,d-.099,d+.095,ivory);
    }
    const end=.957+.282*(steps-1);
    rod(f.at(x,top+.85,.962),f.at(x,top+.85-rise*(steps-1),end),.038,frame,6);
    rod(f.at(x,.15,end),f.at(x,.15+rise+.85,end),.027,frame,6);
  }
}
function street(f,lo,hi,no,x,window,r,eave,m,frame){
  const [,u,,n,h]=sussexDoors.find(d=>d[0]===no), c=(u-x)/f.u.x;
  const mid=(window-x)/f.u.x;
  const cuts=[[c-.647,c+.647,true],[mid-r,mid+r,false]].sort((a,b)=>a[0]-b[0]);
  let p=lo;
  for(const [l,a,entry] of cuts){
    f.panel(p,l,-.14,eave,0,m);
    if(entry){
      porch(f,c,no,n,h,frame);
      f.panel(l,a,3.11,3.758,0,m);
      joinery(f,c,.647,3.758,eave,4.123,5.912,m,frame);
    }else{
      joinery(f,mid,r,-.14,3.758,.984,3.095,m,frame,no===57?3:2);
      joinery(f,mid,r,3.758,eave,4.117,5.941,m,frame,2);
      for(const t of [3.108,5.956])lintel(f,mid,r,t,buff);
      f.ledge(l-.071,a+.071,.268,.409,-.12,.212,ash);
      if(no===59||no===65)for(const j of [l,a])f.ledge(j-.078,j+.078,.311,6.332,-.047,.189,stone);
    }
    p=a;
  }
  f.panel(p,hi,-.14,eave,0,m);
  f.ledge(lo,hi,3.575,3.722,-.031,.112,buff);
  f.ledge(lo,hi,eave-.32,eave+.021,-.071,.207,frame);
  for(let u=lo+.128;u<hi-.066;u+=.328)f.ledge(u-.05,u+.05,eave-.411,eave-.16,.048,.251,ivory);
}
function rear(f,top,m,frame) {
  const w=f.width;
  if(w<2.84){f.panel(0,w,-.14,top,0,m);return;}
  const centers=w>7?[w*.202,w*.666,w*.861]:[w*.281,w*.701];
  let p=0;
  for(const x of centers){
    f.panel(p,x-.511,-.14,top,0,m);
    for(const [a,b,s,t] of [[-.14,3.255,1.206,2.718],[3.255,top,3.924,5.283]])
      joinery(f,x,.511,a,b,s,t,m,frame);
    p=x+.511;
  }
  f.panel(p,w,-.14,top,0,m);
  f.ledge(0,w,top-.165,top+.056,-.163,.154,zinc);
}
export function sussexElevation(f,z,h,pts,id){
  const a=f.at(0,0),w=f.width, c=f.at(w/2,0);
  const west=id===138004,detached=id===138230;
  const eave=west?7.134:detached?7.032:6.819;
  const m=west?umber:detached?ochre:clay,frame=west?ivory:detached?blue:pine;
  const rearY=west?362.71:detached?361.67:362.13;
  if(f.n.y>.94&&c.y>374){
    if(west){
      street(f,0,w*.5,65,a.x,37.72,1.011,eave,m,pine);
      street(f,w*.5,w,63,a.x,39.979,1.036,eave,clay,frame);
    }else if(detached){
      if(w<2.1){
        const axis=(57.573-a.x)/f.u.x;
        f.panel(0,axis-.647,z,eave,0,m); f.panel(axis+.647,w,z,eave,0,m);
        porch(f,axis,57,3,.161,frame);
        f.panel(axis-.647,axis+.647,3.11,3.722,0,m);
        joinery(f,axis,.647,3.722,eave,4.123,5.913,m,frame);
      }else{
        const mid=(60.56-a.x)/f.u.x;
        f.panel(0,mid-1.242,z,eave,0,m);f.panel(mid+1.242,w,z,eave,0,m);
        joinery(f,mid,1.242,z,3.701,1.023,3.146,m,frame,3);
        joinery(f,mid,1.242,3.701,eave,4.177,5.996,m,frame,3);
        for(const t of [3.15,6.011])lintel(f,mid,1.242,t,buff);
      }
    }else if(c.x<49.8)street(f,0,w,61,a.x,48.286,1.135,eave,ochre,ivory);
    else street(f,0,w,59,a.x,51.193,1.011,eave,m,pine);
    return;
  }
  if(f.n.y<-.9&&c.y<359)return rear(f,5.875,m,frame);
  if(detached && c.x<57 && w>18){
    const cut=(rearY-a.y)/f.u.y;
    const lo=Math.min(cut,f.u.y>0?w:0),hi=Math.max(cut,f.u.y>0?w:0);
    f.panel(0,w,z,5.875,0,m);f.panel(lo,hi,5.875,eave,0,m);
  }else {
    const t=c.y<rearY?5.875:eave;
    if(w<8)f.panel(0,w,z,t,0,m);
    else {
      const x=w*.63;
      f.panel(0,x-.41,z,t,0,m); f.panel(x+.41,w,z,t,0,m);
      joinery(f,x,.41,z,t,3.758,5.11,m,frame);
    }
  }
}
function peak(l,r,y,depth,eave,h,mat,trim,roof){
  const x=(l+r)/2, a=x-.621,b=x+.621;
  gableRoof(x,y-depth,y+.263,eave,h,r-l+.211,roof,trim);
  const f=segment([l,y],[r,y]),top=h-(h-eave)*1.242/(r-l);
  tri(v(a,y,top),v(a,y,eave),v(l,y,eave),mat);
  tri(v(b,y,eave),v(b,y,top),v(r,y,eave),mat);
  tri(v(a,y,top),v(x,y,h),v(b,y,top),mat);
  joinery(f,x-l,.621,eave,top,eave+.249,top-.178,mat,trim,2);
  tri(v(l,y-depth,eave),v(r,y-depth,eave),v(x,y-depth,h),mat);
  for(const u of [l,r]){
    rod(v(u,y+.192,eave),v(x,y+.192,h),.095,trim,7);
    rod(v(u,y+.179,eave-.185),v(x,y+.179,h-.198),.038,ivory,6);
  }
  rod(v(x,y+.171,h-.53),v(x,y+.171,h+.417),.064,trim,7);
}
// City 2024 true-colour ortho, EPSG:3857 -8839239,5413603,-8839161,5413681.
// Continue the Sussex cut from sussexRail's x=64.8 western edge. The walks
// terminate at the door stations shared with sussexLanding. Garden edges,
// short iron fences and individual plants are interpreted from the image.
import { cutSlab } from '../../streets/survey-cuts.js';
function forecourts(){
  const pavement=tile('sidewalk',2.16,0xbdb6a9), roadway=tile('road',4.17,0xe0dbd4);
  const soil=new M(0x695445,.0217),grass=new M(0x667844,.0217);
  B(23.14,383.77,.062,64.8,392.55,.168,roadway);
  for(let i=0;i<20;i++){
    const a=23.14+i*2.083, b=a+2.072;
    cutSlab(a,381.19,.052,b,383.77,.205,pavement);
    cutSlab(a,392.55,.052,b,395.88,.205,pavement);
    cutSlab(a,383.551,.069,b,383.777,.222,stone);
  }
  for(const [l,r,d,m] of [[33.41,43.69,376.666,grass],[43.69,49.82,376.217,soil],
      [49.82,54.541,376.831,grass],[54.541,58.512,374.174,pavement],[58.512,62.54,375.366,grass]]){
    B(l,d,.018,r,381.19,.145,m);
  }
  for(const [,x,y,n] of sussexDoors){
    const a=y+1.065+.282*(n-1)-.042;
    const k=Math.ceil(381.19-a);
    for(let j=0;j<k;j++)B(x-.688,a+(381.19-a)*j/k,.094,x+.688,a+(381.19-a)*(j+1)/k-.012,.153+.052*j/k,pavement);
  }
  for(const [l,r,y] of [[36.623,41.101,380.715],[46.914,52.44,380.693],[58.673,62.201,380.348]]){
    B(l,y-.695,.103,r,y+.103,.211,soil);
    B(l,y+.103,.089,r,y+.193,.294,stone);
    for(let x=l+.413;x<r-.126;x+=.564)bush(x,y-.29,.206,.39+.163*Math.sin(x*6));
    for(let x=l+.04;x<r;x+=.159)B(x-.013,y+.127,.283,x+.014,y+.155,.771,dark);
    for(const h of [.448,.716])B(l,y+.113,h,r,y+.166,h+.034,dark);
  }
  for(const [x,y,h] of [[37.682,378.237,.793],[39.632,377.516,.69],[49.667,379.121,1.233],[59.953,377.821,.861],[61.362,376.444,.587]])
    bush(x,y,.141,h);
  B(43.376,365.04,.064,44.638,381.15,.148,pavement);
}
export function sussexRoofs(){
  forecourts();
  // North ridges, rear kitchens, and the photovoltaic rack at 59.
  peak(34.663,38.826,376.76,5.442,7.134,10.77,umber,pine,shingle);
  peak(38.826,42.996,376.76,5.442,7.134,10.77,clay,ivory,shingle);
  hip(33.46,43.73,362.565,373.36,7.134,9.862,36.349,40.789,365.392,370.968,slate);
  peak(44.818,49.82,376.265,5.428,6.819,9.71,ochre,ivory,slate);
  peak(49.82,54.489,376.9,5.926,6.819,9.71,clay,pine,slate);
  hip(44.663,55.834,361.895,374.893,6.819,9.349,47.652,53.937,365.067,371.41,slate);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const x=50.048+j*.936,y=365.238+k*1.506;
    B(x,y,9.356,x+.904,y+1.477,9.411,zinc);
    B(x+.023,y+.022,9.408,x+.881,y+1.455,9.44,blue);
    for(let i=1;i<6;i++)B(x+.049,y+.241*i,9.437,x+.857,y+.241*i+.009,9.451,metal);
  }
  peak(58.481,62.374,375.45,4.583,7.032,10.9,ochre,blue,grey);
  hip(56.414,62.475,361.602,374.385,7.032,9.974,59.42,59.42,364.412,371.532,grey);
  for(const [l,r,y,d]of [[34.47,42.78,355.75,362.79],[45.64,50.73,354.19,362.071],[50.73,54.57,353.747,362.38],[56.53,61.19,354.927,361.738]]){
    B(l-.116,y-.107,5.866,r+.109,d+.066,5.994,low);
    B(l,d-.183,5.893,r,d,7.165,clay);
    for(const x of [l+.19,r-.22])rod(v(x,y-.082,.176),v(x,y-.082,5.968),.051,zinc,6);
  }
  for(const [x,y,z]of [[38.33,369.842,10.925],[47.965,366.285,10.361],[56.968,366.341,9.816]]){
    B(x,y,7.239,x+.716,y+.913,z,clay);B(x-.137,y-.122,z,x+.847,y+1.011,z+.195,stone);
    for(const u of [.209,.674])rod(v(x+.331,y+u,z+.191),v(x+.331,y+u,z+.55),.183,umber,8);
  }
}
export function mews(f,z,h){
  const w=f.width;
  if(f.n.x>.94){
    f.panel(0,.489,z,h,0,clay);f.panel(w-.527,w,z,h,0,clay);
    f.panel(.489,w-.527,z,.166,0,ash);
    f.ledge(.489,w-.527,.166,2.657,-.084,.031,pine);
    for(let j=0;j<9;j++)f.ledge(.53,w-.587,.24+.263*j,.285+.263*j,.027,.069,bronze);
    f.panel(.489,w-.527,2.657,3.449,0,clay);
    reveal(f,.489,w-.527,3.449,5.196,{divisions:6,frame:pine,depth:1.51});
    f.panel(.489,w-.527,5.196,h,0,clay);
    letters(f,'156',w/2,2.841,.574,.283,.064,ivory);
  }else if(f.n.y>.92){
    let edge=0;
    for(const x of [2.04,6.488,9.668,12.327]){
      f.panel(edge,x-.705,z,h,0,umber);
      joinery(f,x,.705,z,h,3.646,5.237,umber,ivory,2);edge=x+.705;
    }
    f.panel(edge,w,z,h,0,umber);
  }else f.panel(0,w,z,h,0,clay);
  f.ledge(0,w,h-.232,h+.164,-.102,.12,metal);
}
export function condoApron(f,z,h){
  const w=f.width;
  // Concrete base and terraced screen behind the loading lane.
  f.panel(0,w,z,h,0,ash);
  if(w>8)for(let j=0;j<9;j++){
    const a=w*j/9,b=w*(j+1)/9;
    f.ledge(a,a+.14,.16,h,-.019,.119,stone);
    if(j===2||j===6)vent(f,a+.367,b-.332,2.45,4.814);
    else for(let t=.96;t<h-.19;t+=.791)f.ledge(a+.142,b-.106,t,t+.031,.001,.025,low);
  }
  f.ledge(0,w,h-.253,h+.107,-.177,.087,stone);
  for(let t=.166;t<w;t+=1.216)rod(f.at(t,h+.068,-.187),f.at(t,h+1.223,-.187),.028,metal,6);
  for(const t of [.267,1.218])rod(f.at(0,h+t,-.187),f.at(w,h+t,-.187),.031,zinc,7);
}
