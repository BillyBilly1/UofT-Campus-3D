// The rebuilt west hall has four paired upper bays under the dormers and
// a long roof lantern. The Senate chair stands on the lawn below the
// masonry and dark glazing of the low entrance in the south-west court.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, pole, rod, quad } from '../../core/geometry.js';
import { emitter,place } from '../design.js';
import { bay, rough, panel, cornice, trim, cut, stone, shadow, lead, iron, warm, shaft, sides } from './stone.js';
const v = (x, y, z) => new V(x, y, z);
const silver = new M(0x9da6a3, 0.471),
  zinc = new M(0x62706e, 0.442),
  shell = new M(0x968677, 0.0216);
const screen = new M(0xc2d9cf, -6);
export function westHall(a,b,y,h){
  // Two lower sash rows lead into the paired windows with a three-piece
  // column at each centre. A narrow slit remains beside the east oriel.
  const centres=[-40.32,-34.279,-28.184,-21.918];
  panel(a,b,y,-.117,3.348,stone);
  for(let i=0;i<4;i++){
    const x=centres[i];
    const l=i?(centres[i-1]+x)/2:a,r=i===3?-18.917:(x+centres[i+1])/2;
    const s=-1.712,t=1.712;
    bay(x+s,x+t,y,3.348,8.726,2.938,3.786,8.159,false,stone,2);
    bay(x+s,x+t,y,8.726,15.211,2.994,9.734,14.676,true,stone,2);
    for(const [p,q] of [[l,x+s],[x+t,r]]){
      panel(p,q,y,3.343,15.211,stone);
      rough(p,q,y,3.368,15.203);
    }
    // The square panel between the two sashes has three dressed fields.
    for(let j=-1;j<=1;j++){
      const u=x+j*.997;
      B(u-.488,y-.096,8.515,u+.491,y+.023,9.395,trim);
      panel(u-.392,u+.398,y-.104,8.607,9.287,stone);
    }
    for(const s of sides){
      const u=x+s*1.129;
      bay(u-1.127,u+1.127,y,15.211,20.532,1.721,15.96,19.517,false,stone);
      B(u-.974,y-.107,19.529,u+.975,y+.064,19.721,trim);
      panel(u-.83,u+.831,y+.267,17.157,17.244,iron);
      if(s===1){
        const p=x+2.256;
        panel(p,r,y,15.208,20.53,stone);
        rough(p,r,y,15.589,20.298);
      }else{
        const p=x-2.256;
        panel(l,p,y,15.208,20.53,stone);
        rough(l,p,y,15.589,20.298);
      }
    }
    for(const d of [-.179,0,.179])shaft(x+d,y-.164,15.889,19.528,.089,true);
    B(x-.337,y-.293,15.767,x+.339,y+.061,15.951,trim);
    B(x-.352,y-.285,19.506,x+.351,y+.085,19.698,cut);
  }
  const z=-18.917;
  for(const [base,top,lo,hi] of [[3.344,15.226,11.378,13.516],[15.226,20.528,15.711,17.184]]){
    bay(z,b,y,base,top,.492,lo,hi,false,stone);
    rough(z,b,y,base+.136,top-.051,(a,b,t)=>t<lo-.65||t>hi+.211);
  }
  let start=a;
  for(const end of [...centres.map(x=>x-1.427),b]){
    panel(start,end,y,20.526,h,stone);
    rough(start,end,y,20.833,h-.108);
    cornice(start,end,y,h-.056,.438);
    start=end+2.854;
  }
  for(const z of [15.348,20.477])cornice(a,b,y,z,z>15?.438:.263);
  // The small canted oriel sits on the high opening into the lower
  // passage. Its lead roof dies into the wall of the chamber tower.
  const x=-18.484;
  const points=[[-2.206,0],[-1.591,-1.188],[-.567,-1.767],[.792,-1.767],[1.577,-1.116],[1.624,0]];
  for(let i=0;i<points.length-1;i++){
    const a=new V(x+points[i][0],y+points[i][1]);
    const b=new V(x+points[i+1][0],y+points[i+1][1]);
    const span=b.sub(a);
    place(a,span.unit(),()=>{
      const w=span.len();
      panel(0,w,0,3.29,4.782,stone);
      bay(0,w,0,4.782,9.247,w*.682,5.23,8.503,false,stone);
      for(const z of [4.792,9.158])cornice(0,w,0,z,.205);
      B(-.06,-.082,4.83,.066,.178,9.022,trim);
    });
    const h=new V(0,0,9.283),apex=new V(-18.374,20.972,10.536);
    quad(a.add(h),b.add(h),apex,apex,zinc);rod(a.add(h),apex,.048,lead,6);
    quad(a.add(new V(0,0,3.403)),b.add(new V(0,0,3.403)),
      new V(x+.003,21.106,3.407),new V(x+.003,21.106,3.407),cut);
  }
  forecourt();
}
function forecourt() {
  const l = -42.324,
    r = -22.12,
    y = 12.531;
  // Low hall. A real depth behind the green clerestory and exposed
  // piers in the open passage to the right of the retaining wall.
  B(l, y, 0.068, r, 22.308, 1.447, shell);
  B(l - 0.075, y - 0.077, 1.372, r + 0.061, 22.261, 1.568, trim);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 15; j++) {
      const x = l + ((r - l) * j) / 15;
      B(
        x + 0.01,
        y - 0.089,
        0.152 + i * 0.294,
        x + (r - l) / 15 - 0.012,
        y + 0.036,
        0.43 + i * 0.294,
        (i + j) % 3 ? trim : cut,
      );
    }
  panel(l, r, 16.495, 1.485, 3.237, iron);
  panel(l, r, 13.015, 1.58, 2.676, new M(0xb5cfc0, 0.163));
  panel(l, r, y + 0.153, 1.553, 3.068, screen);
  for (let i = 0; i <= 9; i++) {
    const x = l + ((r - l) * i) / 9;
    B(x - 0.051, y - 0.063, 1.455, x + 0.05, y + 0.217, 3.11, zinc);
    B(x - 0.058, y + 0.195, 1.622, x + 0.074, 16.518, 1.716, zinc);
  }
  for (const x of [l, r]) {
    B(x - 0.066, y + 0.064, 1.533, x + 0.071, 22.23, 3.188, lead);
  }
  B(-43.426, y - 0.824, 3.041, -16.8, 22.321, 3.334, lead);
  B(-43.373, y - 0.739, 3.327, -16.848, 22.291, 3.397, shell);
  for (let i = 0; i < 26; i++) {
    const x = -43.472 + i * 1.031;
    B(x, y - 0.83, 3.387, x + 0.047, 22.244, 3.438, zinc);
  }
  B(-43.423, y - 0.972, 2.942, -16.742, y - 0.811, 3.372, iron);
  for (const x of [-21.787, -17.2]) {
    for (const q of [12.843, 17.144, 21.54]) {
      pole(x, q, 0.142, 3.091, 0.145, silver, 9);
      pole(x, q, 0.147, 0.49, 0.201, lead, 9);
    }
  }
  B(-21.599, 20.267, 0.166, -16.91, 22.265, 2.979, iron);
  panel(-21.426, -17.089, 20.196, 0.219, 2.835, screen);
  for (const x of [-21.38, -20.227, -19.174, -18.122, -17.105]) {
    B(x - 0.069, 20.091, 0.167, x + 0.069, 20.311, 2.863, silver);
  }
  B(-20.384, 20.108, 2.402, -17.99, 20.23, 2.471, iron);
  B(-19.591, 19.84, 2.791, -18.88, 20.029, 2.879, warm);
  emitter(v(-19.272, 19.368, 2.81), 3.291, 85, 0xffe0ae);
}
