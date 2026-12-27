// Hoskin in bloom. Two fork patterns on opposite sides of the walk. The
// twig positions and the gaps in the crown are shared by the two LODs.
import { M, v, Z, rod, Dice, tau } from './stone.js';
import { tri, polar } from '../botany.js';

const bark = new M(0x423939, -0.75);
const twig = new M(0x503636, -0.75);
const blush = [0xc06483, 0xeaa6be, 0xd27b99, 0xf8c4d7, 0xf2c2d3, 0xba5777, 0xe093af, 0xad476a].map(c => new M(c, 0.16));
const leaf = [0x58612e, 0x753e32, 0x7e8145].map(c => new M(c, -0.76));

function spray(p, angle, r, seed, fine) {
  const d = new Dice(seed);
  const count = fine ? 8 : 4;
  for (let i = 0; i < count; i++) {
    const a = angle + i * 2.4;
    const u = polar(a), t = Z.cross(u);
    const center = p.add(u.scale(r*d.sample(0.2, 0.86))).add(Z.scale(r*d.sample(-0.49, 0.64)));
    const radius = r * (fine ? 0.398 : 0.611);
    const col = d.pick(blush);
    const tilt = d.sample(-0.61, 0.79);
    const e = u.scale(Math.sqrt(1-tilt*tilt)).add(Z.scale(tilt));
    const back = e.cross(t);
    const m = fine ? 5 : 3;
    for (let k = 0; k < m; k++) {
      const dir = e.scale(Math.cos(k*tau/m)).add(t.scale(Math.sin(k*tau/m)));
      const w = back.cross(dir).scale(radius*0.48);
      const q = center.add(dir.scale(radius)).add(back.scale(radius*d.sample(0.28,0.79)));
      tri(center,q.sub(w),q.add(w),k===0 ? d.pick(blush) : col);
    }
    if (fine && i % 3 === 0) {
      const tip = center.add(u.scale(0.105)).add(Z.scale(0.069));
      tri(p, center.add(t.scale(0.038)), tip, d.pick(leaf));
      tri(center, tip, center.sub(t.scale(0.023)), d.pick(leaf));
    }
  }
}

export function blossom(seed, fine) {
  const d = new Dice(seed);
  const trunk = [v(), v(0.009,-0.023,0.71), v(-0.043,0.021,1.422), v(0.093,0.085,1.776), v(0.077,0.184,2.306)];
  for (let j = 1; j < trunk.length; j++)
    rod(trunk[j-1], trunk[j], 0.169-0.022*j, bark, fine ? 9 : 6, 0.147-0.022*j);
  if (fine) for (let j = 0; j < 7; j++)
    rod(trunk[1], polar(j*tau/7).scale(0.278).add(Z.scale(0.013)),0.049,bark,5,0.079);
  for (let i = 0; i < 10; i++) {
    const a = i*2.4 + d.sample(-0.29, 0.29);
    const dir = polar(a);
    const origin = trunk[i === 0 ? 2 : i < 7 ? 3 : 4];
    const reach = d.sample(1.85,2.85)*(i<7 ? 1 : 0.65);
    const up = d.sample(0.603,1.292) + i*0.08;
    const mid = origin.add(dir.scale(reach*0.342)).add(Z.scale(up*0.65));
    const fork = mid.add(polar(a+d.sample(-0.731,0.633)).scale(reach*0.425)).add(Z.scale(up*d.sample(0.06,0.628)));
    const joint = origin.add(mid.sub(origin).scale(0.309)).add(Z.cross(dir).scale(d.sample(-0.125,0.121))).add(Z.scale(d.sample(-0.147,0.123)));
    rod(origin,joint,0.072,bark,7,0.063);
    rod(joint,mid,0.064,bark,6,0.053);
    const elbow=mid.add(fork.sub(mid).scale(0.38)).add(Z.cross(dir).scale(d.sample(-0.157,0.191))).add(Z.scale(d.sample(-0.12,0.108)));
    rod(mid,elbow,0.054,bark,5,0.042);
    rod(elbow,fork,0.043,bark,5,0.028);
    for (let j = -2; j <= 2; j++) {
      const root = Math.abs(j)===2 ? mid : j===1 ? elbow : fork;
      const theta = a + j*0.69;
      const q = root.add(polar(theta).scale(d.sample(0.38,1.12))).add(Z.scale(d.sample(-0.103,0.785)));
      rod(root,q,0.026,twig,4,0.012);
      for (let k = 0; k < 6; k++) {
        const b = theta + (k%2 ? 1 : -1)*d.sample(0.141,1.41);
        const start = root.add(q.sub(root).scale(0.21+0.15*k));
        const end = start.add(polar(b).scale(d.sample(0.178,0.443))).add(Z.scale(d.sample(0.088,0.547)));
        rod(start,end,0.013,twig,3,0.004);
        for (let n = 0; n < 3; n++) {
          const c = start.add(end.sub(start).scale(0.434+0.281*n));
          spray(c,b,d.sample(0.104,0.165),d.next(),fine);
        }
      }
    }
  }
}

// A clipped yew. Foundation planting runs in short groups with gaps at
// entrances. A shaded inner crown keeps the hedge solid between sprigs.
export function yew(fine) {
  const d=new Dice(94135);
  const shades=[0x2a4222,0x385323,0x425d2c,0x537033,0x6e8b39,0x829c42].map(c=>new M(c,-0.76));
  const count=fine?18:13;
  const profile=[[0.298,0.051],[0.466,0.204],[0.473,0.462],[0.458,0.619],[0.381,0.793],[0.216,0.866]];
  let previous;
  for(const [r,z] of profile){
    const ring=Array.from({length:count},(_,j)=>polar(j*tau/count).scale(r*d.sample(0.94,1.046)).add(Z.scale(z+d.sample(-0.024,0.024))));
    for(let j=0;j<count;j++){
      const k=(j+1)%count;
      if(previous){
        tri(previous[j],previous[k],ring[k],shades[z<0.4?0:1]);
        tri(previous[j],ring[k],ring[j],shades[z<0.4?0:2]);
      }
    }
    previous=ring;
  }
  for(let j=0;j<count;j++)tri(previous[j],previous[(j+1)%count],Z.scale(0.941),shades[3]);
  for(let i=0,n=fine?538:157;i<n;i++){
    const a=i*2.4;
    const z=d.sample(0.106,1.21);
    const r=(z<0.845?0.53+Math.sin(z*3.76)*0.071:0.527*Math.sqrt((1.215-z)/0.37))*d.sample(0.927,1.146);
    const u=polar(a), w=Z.cross(u);
    const p=u.scale(r).add(Z.scale(z>0.845?0.844+(z-0.845)*0.266:z));
    const radius=fine?0.068:0.097;
    for(let k=0;k<(fine?3:1);k++){
      const c=d.pick(z<0.38?[0,1,2]:z>0.837?[2,3,4,5]:[1,2,3,4]);
      const tip=p.add(u.scale(radius*d.sample(0.71,1.73))).add(w.scale((k-1)*radius*1.34)).add(Z.scale(radius*d.sample(0.32,1.49)));
      const mid=w.scale(radius*0.66);
      tri(p.add(mid),p.sub(mid),tip,shades[c]);
      if(fine)tri(p.sub(mid),p.sub(Z.scale(0.046)),tip,shades[Math.max(0,c-1)]);
    }
  }
}
