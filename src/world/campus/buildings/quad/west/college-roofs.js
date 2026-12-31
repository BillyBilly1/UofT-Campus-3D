// The Classic Avenue annexes have independent outlines but share party walls
// with both curving residences. The city polygons are clockwise, +n faces out.
import { B, M, V, X, Y, group, turn, line, red, panel, face } from '../../robarts/sussex-detail.js';
import { iron, stone, zinc, sill, cut, entry, wall, intake, downlight } from '../../robarts/huron-detail.js';
import { site, cityscapeRoof } from '../../context.js';
import { Front } from '../../context-skin.js';
import { classicFace } from '../../north-classic.js';
import { segment, sheet, pipe, drip, vent, tar, pale } from './fabric.js';

const brick = red(0x8d4b3d), kiln = red(0x804336), screen = new M(0x756e65, .335);
const gravel = new M(0x777370, .0214), warm = new M(0xb9aa98, .0216);
const caps = new Map([[138824,16.52],[138825,7.22],[138826,17.93],
  [138828,4.43],[138830,17.36],[138833,17.22]]);
export const serviceLots = new Set([...caps.keys(),138765,138766,138767,138769,138758]);

// Edge numbers in T138835. The windows behind lower wings were previously
// buried in the adjoining roof. Suppress only the shared vertical section.
export const wetmoreJoints = [4.43,4.43,4.43,7.22,7.22,7.22,17.36,17.36,17.36,
  7.22,4.43,4.43,16.52,16.52,4.43,4.43,0,0,17.22,17.22,17.22,17.22];

function headhouse(w, low, high, id, i) {
  if (w < .01 || high <= low) return;
  const brickwork = id === 138833 ? kiln : brick;
  panel(0,w,0,low-.017,high,brickwork);
  drip(0,w,0,high-.3,.09,.121,warm);
  B(-.038,-.118,high-.17,w+.04,.178,high+.055,sill);
  drip(-.065,w+.06,-.07,high+.051,.08,.048,zinc);
  if(w<1.12) return;
  if (high-low > 2.64) {
    if ((id===138826 && i===5) || (id===138830 && i===0) || (id===138824 && i===0)) {
      const x=w*.33;
      B(x-.566,-.048,low,x+.566,.051,low+2.268,zinc);
      panel(x-.473,x+.473,-.053,low+.073,low+2.153,screen);
      B(x+.32,-.121,low+.885,x+.367,-.064,low+1.193,stone);
      B(x-.686,-.488,low+2.261,x+.686,.041,low+2.354,sill);
      intake(w*.742,-.022,low+1.31,w*.29,.681,zinc);
      for (let j=0; j<5; j++) B(x-.422,-.086,low+.17+j*.103,x+.412,-.054,low+.208+j*.103,iron);
    } else if (i===2 || i===4 || i===3) {
      const n=w>5?3:1;
      for(let j=0;j<n;j++) intake((j+.5)*w/n,0,high-1.784,.68*w/n,1.082,screen);
    }
    for (const x of [.177,w-.177]) {
      pipe(x,0,low+.192,high-.153,zinc,.035);
      for(let z=low+.25;z<high-.69;z+=.786) B(x-.075,-.043,z,x+.074,.026,z+.064,sill);
    }
  }
  if (id===138833 && i===2) {
    // A tall stair slot in the Huron return. The top brick room is blind.
    for (let j=0;j<4;j++) {
      const z=1.311+j*3.128;
      B(.71,-.181,z,2.06,.031,z+1.892,screen);
      intake(1.387,-.18,z+.117,1.18,1.63,zinc);
      drip(.58,2.19,-.113,z-.12,.203,.122,stone);
    }
  }
}

function gallery(w,side) {
  const cuts=[];
  if(side===27) {
    cuts.push(entry(2.5,2.22,.17,2.785,{count:2}),cut(9.463,3.255,1.583,3.185,{count:4,trim:zinc}));
    wall(0,w,.078,4.43,kiln,cuts,271);
    for (const x of [5.9,6.82,12.51]) intake(x,0,1.397,.731,1.273,screen);
    B(1.135,-.704,2.861,3.86,.021,3.004,zinc);
    downlight(2.5,-.41,2.861,2.95,2.3);
  } else {
    const xs=side===26 ? [1.578,4.376,7.182] : side===28 ? [2.06,5.21,8.427] : w>3 ? [w/2] : [];
    for(const x of xs) cuts.push(cut(x,2.027,1.261,3.159,{trim:zinc,count:3,split:2.58,room:1.73}));
    wall(0,w,.047,4.43,brick,cuts,side+276);
  }
  drip(0,w,0,4.16,.133,.207,stone);
  drip(0,w,-.08,4.366,.119,.088,zinc);
  drip(0,w,0,.19,.047,.317,warm);
  if(w>5) pipe(.215,0,.239,4.19);
}

function galleryWing(p) {
  const h=caps.get(p.id), id=p.id;
  // T138828 follows the backs of the halls rather than standing inside them.
  // Only the path-facing walls continue all the way to the ground.
  const contact = {
    138824:[4.43,13.69,13.69,4.43],
    138825:[4.43,4.43,4.43],
    138826:[13.69,13.69,17.11,17.11,13.69,13.69],
    138830:[7.22,7.22,13.69,13.69,13.69,7.22],
    138833:[13.69,0,0,0,0,0,13.69,13.69,13.69],
  };
  for (const [i,a] of p.p.entries()) {
    const b=p.p[(i+1)%p.p.length];
    if(b.sub(a).len()<.01) continue;
    if (id===138828) {
      if ((i>=6 && i<=19) || (i>=23 && i<=25)) continue;
      if (i===5 && classicFace(new Front(a,b),0,h,828)) continue;
      if (i===2 || i===4 || i===0 || i===1) {
        segment(b.x,b.y,a.x,a.y,w=>{
          const n=[1,1,9,0,13][i], lights=[];
          for(let k=0;k<n;k++) {
            const x=(k+.5)*w/n;
            if (k===5 || (k===10 && i===4)) intake(x,0,1.762,2.06,1.441,screen);
            else lights.push(cut(x,Math.min(2.29,w/n-.65),1.402,3.145,{trim:zinc,count:3,split:2.66,room:1.68}));
          }
          wall(0,w,.036,h,brick,lights,828+i);
          for(const x of [.11,w-.127]) pipe(x,0,.19,h-.095);
          drip(0,w,0,.128,.076,.453,warm);
          drip(0,w,0,4.147,.147,.235,stone);
          drip(0,w,-.062,4.375,.109,.113,zinc);
        });
      } else segment(b.x,b.y,a.x,a.y,w=>gallery(w,i));
    } else if (id===138825) {
      if (i===0 || i===1 || i===2 || i===10) segment(b.x,b.y,a.x,a.y,w=>{
        const openings=[];
        if(i===0) for (let j=0;j<7;j++) openings.push(cut(1.823+j*3.12,2.61,5.07,6.566,{count:3,trim:zinc,split:6.147}));
        wall(0,w,4.411,h,warm,openings,825);
        if(i===1||i===10) intake(w*.5,0,5.075,w*.77,1.432);
        drip(0,w,0,h-.193,.19,.219,sill);
      });
    } else segment(b.x,b.y,a.x,a.y,w=>headhouse(w,contact[id][i],h,id,i));
  }
  const ring=p.p.filter((q,i)=>i===0||q.sub(p.p[i-1]).len()>.01);
  cityscapeRoof(ring.map(q=>q.clone()),h,gravel);
}

export function classicCourt() {
  group('New College / Classic Avenue gallery and Wetmore stairheads');
  const parts=site.filter(p=>caps.has(p.id));
  if(parts.length!==caps.size) throw Error('Check New College service wings against context.txt');
  for (const p of parts) galleryWing(p);
  for (const [x,y,z] of [[220.8,81.5,17.36],[243.3,87.19,16.52],[296.4,48.2,17.93],
    [298.5,83.7,17.22],[291.89,87.61,13.69],[240.7,92.3,4.43],[216.75,91.37,7.22]]) vent(x,y,z);
  // Tapered sections follow the roof safety cable above the curved garden.
  const points=[[240.07,76.86],[252.42,80.36],[260.1,82.58],[267.32,82.53],[284.2,80.38],[293.14,79.1]];
  for(let i=1;i<points.length;i++) {
    const [x,y]=points[i-1], [u,v]=points[i];
    segment(x,y,u,v,w=>{
      for(const k of [-.277,.277]) line(0,k,13.947,w,k,13.947,.024,zinc);
      for(let j=0,n=Math.ceil(w/2.94);j<n;j++) {
        const a=w*j/n;
        B(a-.11,-.431,13.681,a+.11,.431,13.756,tar);
        B(a-.05,-.356,13.75,a+.05,.356,13.933,sill);
      }
    });
  }
}

// Sidney Smith Hall. T138769 is an aggregate of three separate heights.
// Use T138765, T138766 and T138767 above the existing five office floors.
export function smithPlant() {
  const deck=24.376;
  const middle=32.44;
  const panels=new M(0xaba79f,.0214);
  for (const [a,b,c,d,h] of [[353.84,88.99,370.17,94.45,28.28],[411.64,89.34,427.8,94.81,28.19],
    [370.17,87.7,411.64,102.91,middle]]) {
    for(const [x,y,k,w] of [[a,b,0,c-a],[c,d,2,c-a],[c,b,1,d-b],[a,d,3,d-b]]) {
      if(k===1&&a<370||k===3&&c>425)continue;
      turn(x,y,k,()=>{
        const n=h>30 && k%2===0?16:Math.ceil(w/2.92);
        const sections=h>30?3:2;
        // The return above each lower end is blank up to the roof junction.
        for(let j=0;j<n;j++){
          const l=w*j/n,r=w*(j+1)/n;
          for(let f=0;f<sections;f++){
            const z=deck+(h-deck)*f/sections,t=deck+(h-deck)*(f+1)/sections;
            panel(l,r,0,z,t,screen);
            B(l+.011,-.043,z+.014,r-.01,.013,t-.013,(j+2*f)%5?panels:warm);
          }
          if((h<30 && k%2===0) || (h>30 && k%2===0 && j>=6 && j<10)) {
            intake((l+r)*.5,-.051,h-2.771,r-l-.21,2.018,zinc);
          }
        }
        B(-.084,-.17,h-.218,w+.082,.136,h+.037,pale);
        B(-.09,-.18,h+.031,w+.086,.163,h+.091,zinc);
      });
    }
    if(h<30)sheet(a,c,b,d,h,gravel);
  }
  // Recessed cooling well visible between the two roof strips, with a
  // genuine open centre. No flat municipal cap crossing the fan grille.
  for(const [a,b,c,d] of [[370.17,87.7,386.16,102.91],[395.75,87.7,411.64,102.91],
    [386.16,87.7,395.75,95.44],[386.16,102.18,395.75,102.91]]) sheet(a,c,b,d,middle,gravel,1.72,screen);
  for (const x of [379.35,402.55]) B(x-.15,87.72,middle,x+.15,102.84,middle+.158,sill);
  const floor=30.61;
  B(386.13,95.43,floor-.16,395.76,102.21,floor,tar);
  for(const x of [386.16,395.75]) B(x-.097,95.42,floor,x+.098,102.21,middle+.149,stone);
  for(const y of [95.44,102.18]) B(386.13,y-.096,floor,395.75,y+.097,middle+.149,stone);
  for(const x of [388.96,392.96]) {
    B(x-1.77,96.76,floor,x+1.77,100.86,middle-.526,screen);
    line(x,98.81,middle-.531,x,98.81,middle-.451,1.492,iron,28);
    line(x,98.81,middle-.454,x,98.81,middle-.298,.28,zinc,14);
    for(let i=0;i<12;i++){
      const a=Math.PI*i/6;
      line(x+.246*Math.cos(a),98.81+.246*Math.sin(a),middle-.378,
        x+1.32*Math.cos(a+.194),98.81+1.32*Math.sin(a+.194),middle-.377,.099,screen,5,.185);
    }
    // Side rails bearing all 21 grille bars. Leave the well open.
    for(const u of [x-1.581,x+1.581]){
      B(u-.042,97.217,middle-.536,u+.042,100.403,middle-.252,iron);
      for(const y of [97.292,100.328])B(u-.078,y-.067,middle-.567,u+.078,y+.067,middle-.241,zinc);
    }
    for(let j=-10;j<=10;j++) B(x-1.611,98.81+j*.15-.02,middle-.265,x+1.611,98.81+j*.15+.02,middle-.214,zinc);
  }
  for (let i=0;i<18;i++) {
    const x=339.41+i*5.94;
    B(x-.022,85.96,deck,x+.022,87.68,deck+.018,zinc);
    B(x-.022,102.99,deck,x+.022,104.94,deck+.018,zinc);
  }
}

// T138758. The roof, the louvred east shutter, the service pad and its
// protective bollards are already drawn by labsForecourt in context-lab.
export function wrightService() {
  const clay=red(0x8f674f);
  for (const [x,y,i,w] of [[407.94,113.78,0,5.02],[412.96,113.78,1,7.62],
    [412.96,121.4,2,5.02],[407.94,121.4,3,7.62]]) {
    turn(x,y,i,()=>{
      const voids=i===1?[cut(4.655,2.414,.193,2.395,{empty:true})]:[];
      wall(0,w,.183,2.789,clay,voids);
      if (i===0) intake(1.795,0,1.536,2.17,.813,zinc);
      if (i===2) pipe(4.473,0,.367,2.785);
      if (i===3) {intake(3.94,0,.847,2.311,1.317);intake(1.433,0,.847,1.832,1.317);}
      drip(0,w,0,2.63,.063,.12,warm);
      for(let u=.16;u<w;u+=2.416) B(u,-.033,.19,u+.023,.019,2.622,screen);
    });
  }
}
