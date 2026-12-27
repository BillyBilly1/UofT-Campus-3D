import { mat } from './bay-interiors.js';
import { exposedAggregate } from '../../../../../engine/materials/masonry.js';
// 905–925 Bay and Opera Place share a deep double-height arcade with face
// aggregate piers. Shopfronts have an independent line behind the pier faces.
import {
  M, v, X, Y, Z, B, panel, face, quad, rod, tri, mix, oak, brass, cream, iron, zinc, lamp,
  door, glazing, pane, emitter, lead, ash, charcoal, chalk, pair, grille,
} from '../../axis-north/fabric.js';
import { label, enamel, ivory } from '../../yonge-mid/finishes.js';
import { jamb, room, silver } from './assembly.js';

export const granite = new M(0xc1a398,exposedAggregate), pink = new M(0xcfb7aa,exposedAggregate);
export const plinth = new M(0xd7c8b7,0.0216), glassBar = new M(0x2d4948,0.41);
const bronzeSeat = new M(0x714b32,0.0218);
const glassRoof = new M(0xa3c7c1,-8), blind = new M(0x988983,0.0214);
export function pier(x, h, w = 0.79, inset = 0, wall = granite) {
  const l = x-w/2, r = x+w/2;
  B(l,inset,0.18,r,inset+w,h-0.13,wall);
  B(l-0.019,inset-0.019,-0.26,r+0.019,inset+w+0.019,1.2,plinth);
  for (const t of [l,r-0.078]) B(t,inset-0.023,1.2,t+0.078,inset+0.051,h-0.14,plinth);
  B(l-0.03,inset-0.025,h-0.18,r+0.03,inset+w+0.025,h,plinth);
}
function sconce(x,y,z) {
  B(x-0.088,y-0.07,z-0.38,x+0.088,y,z+0.02,glassBar);
  rod(v(x,y,z-0.31),v(x,y-0.25,z-0.31),0.044,glassBar,7);
  rod(v(x,y-0.25,z-0.35),v(x,y-0.25,z-0.096),0.057,glassBar,8);
  rod(v(x,y-0.25,z-0.113),v(x,y-0.25,z),0.091,glassBar,12,0.21);
  rod(v(x,y-0.25,z),v(x,y-0.25,z+0.147),0.204,lamp,12,0.242);
  rod(v(x,y-0.25,z+0.149),v(x,y-0.25,z+0.18),0.253,glassBar,12);
}
function bowl(x,y,z) {
  rod(v(x,y,z),v(x,y,z+0.43),0.29,charcoal,8,0.397);
  rod(v(x,y,z+0.42),v(x,y,z+0.5),0.43,lead,8);
  rod(v(x,y,z+0.504),v(x,y,z+0.554),0.359,oak,8);
  for (const [u,t,r] of [[-0.12,-0.08,0.19],[0.107,0.091,0.26],[0.157,-0.143,0.16],[-0.125,0.145,0.18]]) {
    const m = new M(0x51603a,0.0212);
    rod(v(x+u,y+t,z+0.5),v(x+u,y+t,z+0.51+r),r*0.83,m,7,r);
    rod(v(x+u,y+t,z+0.51+r),v(x+u,y+t,z+0.5+r*2.02),r,m,7,0.053);
  }
}
// The 909 entrance has a projecting octagonal visor with a separate vertical
// apron. Seven fans meet a central longitudinal ridge. A lower steel truss
// bridges the portal behind the visor, exposed when the viewer stands below.
function visor(x,r,y,z) {
  const hub=v(x,y-0.27,z+0.66);
  const edge=Array.from({length:7},(_,i)=> {
    const a=i*Math.PI/6;
    return v(x-r*Math.cos(a),y-0.23-1.51*Math.sin(a),z);
  });
  const strut=(a,b,t=0.044)=>rod(a,b,t,glassBar,6);
  for (let i=0;i<edge.length;i++) {
    const p=edge[i], q=edge[i+1];
    strut(p,hub,0.054);
    strut(p,p.add(Z.scale(0.678)));
    if (!q) continue;
    tri(p,q,hub,glassRoof);
    quad(p,q,q.add(Z.scale(0.634)),p.add(Z.scale(0.634)),glassRoof);
    for (const h of [-0.043,0.065,0.572,0.683]) strut(p.add(Z.scale(h)),q.add(Z.scale(h)),0.052);
  }
  const ridge=v(x,y+3.91,z+0.67);
  strut(hub,ridge,0.087);
  strut(edge[0],edge[6],0.088);
  for (const i of [0,6]) {
    const p=edge[i], q=v(p.x,y+3.91,z);
    quad(p,q,ridge,hub,glassRoof);
    strut(p,q,0.084);
    for (const a of [0.28,0.54,0.79,1]) {
      const e=mix(p,q,a);
      strut(e,mix(hub,ridge,a));
      strut(e,v(x,e.y,z));
    }
    const f=v(p.x,y+3.48,z-1.08);
    strut(v(p.x,y+0.72,z),f,0.071);
    strut(f,q);
  }
}
export function fanPortal(w, number, h, wall=granite) {
  const x=w/2, r=Math.min(2.73,w*0.211), left=x-r, right=x+r, y=3.58;
  B(0,-0.043,h-0.966,w,4.26,h,wall);
  B(0,-0.097,h-0.074,w,4.27,h+0.057,plinth);
  B(left,0.21,h-1.083,right,3.91,h-0.954,cream);
  const doors=[x-1.063,x+1.063];
  B(0,-0.247,0.099,w,3.74,0.214,plinth);
  for (let u=0.277;u<w;u+=0.531) face(v(u,0.024,0.219),X.scale(0.018),Y.scale(3.517),ash);
  for (let t=0.169;t<3.57;t+=0.531) face(v(0,t,0.218),X.scale(w),Y.scale(0.017),ash);
  for (const side of [-1,1]) {
    const u=x+side*(r-0.572);
    B(u-0.089,0.26,h-1.17,u+0.089,3.48,h-1.069,plinth);
  }
  for (const s of pair) {
    const j=x+s*r;
    pier(j,h-0.91,0.81,-0.068,wall);
    label(String(number),j,-0.149,2.159,0.661,0.238,enamel.gold);
    sconce(j,-0.114,3.42);
    const a=s<0?0:right+0.355, b=s<0?left-0.355:w;
    B(a,0.14,h-1.02,b,4.2,h-0.88,cream);
    pane(a+0.081,b-0.081,0.32,3.23,3,glassBar,2.77,0,2.37);
    B(a,2.71,3.17,b,3.16,4.07,wall);
    pane(a+0.063,b-0.063,4.07,h-0.93,3,glassBar,2.76,0,1.37);
    B(a,2.69,0.004,b,3.074,0.32,plinth);
    B(j-0.402,0.69,0.042,j+0.402,3.65,h-0.926,wall);
    bowl(j-s*0.981,2.87,0.15);
    sconce(j-s*0.68,y-0.03,3.02);
  }
  const a=left+0.394, b=right-0.394;
  panel(a,b,y+4.83,0.011,h-0.954,room);
  B(a,y,0.064,b,y+4.86,0.168,ash);
  B(a,y,4.056,b,y+4.86,4.21,cream);
  panel(a,b,y,2.52,3.471,glazing());
  for (const t of [a,...doors,b]) B(t-0.061,y-0.078,0.147,t+0.061,y+0.052,3.61,glassBar);
  for (const t of [2.56,3.01,3.49]) B(a,y-0.071,t,b,y+0.06,t+0.075,glassBar);
  panel(a,doors[0],y,0.153,2.566,glazing());
  panel(doors[1],b,y,0.153,2.566,glazing());
  door(x,y,0.161,2.126,2.39,glassBar);
  door(x,y+2.94,0.161,2.13,2.39,glassBar);
  B(x-1.71,y+1.03,3.98,x+1.71,y+1.22,4.013,lamp);
  B(a,y-0.119,3.52,b,y+0.66,h-0.884,wall);
  visor(x,r-0.346,0.015,3.682);
  mat(x,y,2.429);
  for(const s of pair) {
    const t=x+s*(r-0.618);
    B(t-0.078,2.481,1.063,t+0.128,2.748,1.573,glassBar);
    panel(t-0.06,t+0.11,2.466,1.163,1.491,zinc);
    for(let j=0;j<4;j++)panel(t-0.035,t+0.081,2.451,1.213+j*0.041,1.236+j*0.041,iron);
    B(t-0.032,2.441,1.399,t+0.073,2.463,1.461,lamp);
    for(const a of [0.491,1.554])rod(v(x+s*1.43,a,h-1.129),v(x+s*1.43,a,h-1.081),0.099,lamp,8);
  }
  for (const [l,r] of [[0.217,left-0.426],[right+0.426,w-0.216]])canopy(l,r,2.777,2.861,3.543);
  for(const s of pair) {
    const t=x+s*(r+1.808);
    B(t-1.116,3.494,0.199,t+1.106,4.092,0.673,bronzeSeat);
    B(t-1.077,3.521,0.676,t+1.091,4.073,0.866,plinth);
    B(t-1.088,3.992,0.86,t+1.095,4.167,1.517,bronzeSeat);
    rod(v(t,3.878,2.441),v(t,3.878,3.189),0.022,brass,6);
    rod(v(t,3.878,2.108),v(t,3.878,2.491),0.276,lamp,10,0.192);
    emitter(v(t,3.337,2.071),2.59,0.861,0xffdcaa);
  }
  emitter(v(x,1.89,3.446),4.2,0.74,0xffdbac);
}
export function canopy(a,b,y,d,z,metal=glassBar) {
  const edge=y-d;
  face(v(a,edge,z),X.scale(b-a),v(0,d,0.214),glassRoof);
  panel(a,b,edge,z,z+0.347,glassRoof);
  for (const t of [z-0.082,z+0.011,z+0.321]) B(a,edge-0.034,t,b,edge+0.06,t+0.057,metal);
  const n=Math.max(2,Math.round((b-a)/1.45));
  for (let i=0; i<=n; i++) {
    const x=a+(b-a)*i/n;
    rod(v(x,y,z+0.19),v(x,edge,z-0.04),0.044,metal,5);
    if(i%2===0) {
      rod(v(x,y,z-0.668),v(x,edge+0.28,z-0.04),0.043,metal,5);
      B(x-0.051,y-0.09,z-0.71,x+0.051,y+0.06,z+0.292,metal);
    }
  }
}
// Retail bays are set back from the structural line. Door location, number
// of lights and fitted display come from the individual business.
export function storefront(l,r,y,h,doorAt,count,display,metal=glassBar) {
  const x=l+(r-l)*doorAt, left=x-0.82, right=x+0.82;
  const d=y+3.51, z=0.214;
  jamb(l,d-y,z,h,blind,1,y);
  jamb(r,d-y,z,h,blind,-1,y);
  B(l,y-0.024,-0.34,r,d,z,lead);
  B(l,y,h-0.142,r,d,h,soffitMaterial);
  panel(l,r,d,z,h,room);
  B(l+0.11,y+0.75,h-0.224,r-0.11,y+0.89,h-0.173,lamp);
  for (const [a,b] of [[l,left],[right,r]]) {
    if(b-a<0.04)continue;
    panel(a,b,y,z+0.151,h-0.131,glazing());
    B(a,y-0.053,z,b,y+0.17,z+0.16,metal);
    const n=Math.max(1,Math.round((b-a)*count/(r-l)));
    for(let i=0;i<=n;i++) {
      const u=a+(b-a)*i/n;
      B(u-0.043,y-0.066,z,u+0.043,y+0.061,h,metal);
    }
  }
  panel(left,right,y,2.519,h-0.096,glazing());
  door(x,y,z,1.64,2.35,metal);
  for (const t of [2.507,h-0.154]) B(l,y-0.073,t,r,y+0.088,t+0.081,metal);
  display?.(left-l > r-right ? l:left+1.64,left-l>r-right ? left:r,y+0.367,y);
}
const soffitMaterial = new M(0xab9e8d,0.0214);
export function sign(l,r,y,z,h,name,field,ink=ivory) {
  const w=r-l;
  B(l,y,z,r,y+0.13,z+h,field);
  B(l-0.016,y-0.024,z+h-0.03,r+0.016,y+0.126,z+h+0.028,lead);
  label(name,(l+r)/2,y-0.035,z+h*0.239,w*0.903,h*0.535,ink);
}
export function fixtures(l,r,y,material=cream,shelves=3) {
  B(l+0.162,y,0.176,r-0.162,y+0.61,0.438,material);
  B(l+0.171,y+0.535,0.39,r-0.171,y+0.655,0.482+0.387*shelves,ash);
  for(let i=0;i<=shelves;i++) {
    const z=0.397+i*0.387;
    B(l+0.12,y-0.034,z,r-0.12,y+0.557,z+0.047,material);
    if(i===shelves)break;
    for(let j=0;j<5;j++) {
      const a=l+0.216+j*(r-l-0.364)/5;
      B(a,y+0.052,z+0.053,a+(r-l-0.434)/6,y+0.362,z+0.289,[silver,oak,cream,enamel.wine,enamel.green][j]);
    }
  }
}
export function service(a,b,y,h,wall,roller=false) {
  const w=b-a, margin=Math.min(0.26,0.126*w);
  B(a,y,-0.62,b,y+0.38,h,wall);
  if(w<1.56)return;
  if(roller) {
    B(a+margin,y-0.053,0.159,b-margin,y,Math.min(4.28,h-0.33),zinc);
    for(let z=0.41;z<Math.min(4.28,h-0.33);z+=0.283) panel(a+margin,b-margin,y-0.063,z,z+0.024,iron);
    for(let x=a+0.7;x<b-0.584;x+=0.793) panel(x-0.301,x+0.301,y-0.073,2.042,2.341,charcoal);
    for(const x of [a+0.193,b-0.193]) {
      rod(v(x,y-0.41,0.149),v(x,y-0.41,1.069),0.077,enamel.amber,7);
      rod(v(x,y-0.41,0.699),v(x,y-0.41,0.792),0.081,iron,7);
    }
  } else {
    B(a+0.294,y-0.129,0.159,a+1.348,y-0.029,2.491,iron);
    panel(a+0.341,a+1.301,y-0.136,0.208,2.432,zinc);
    B(a+1.096,y-0.196,1.169,a+1.188,y-0.114,1.201,brass);
    if(w>3.7)grille(a+1.82,b-0.44,y-0.108,0.41,2.223,iron);
  }
}
