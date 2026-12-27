import { group, M, block } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, label } from './design.js';
import { foyer, curtain } from './portals.js';
import { B, rod, pole, quad } from '../core/geometry.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { southStrip } from './campus.js';

// The 250 College main approach is on the south projection of the podium,
// not on the long face of the tower. Keep the west driveway clear.
export function collegeEntrance() {
  group('250 College / hospital vestibule, sign band, walk and low barrier');
  let o = new V(241.675, -372.115, 0),
    u = new V(11.91, -0.17, 0).unit();
  const concrete = new M(0xb9b5ad,0.0214), frame = new M(0x252b2e,0.36),
    steel = new M(0x969692,0.56), violet = new M(0x673480,0.0219),
    white = new M(0xf1efee,0.0219);
  place(o.clone(),u.clone(),()=>{
    foyer(5.86,0.224,3.655,4.11);
    // Low glazed lobby with a projecting, stone-framed pair of doors.
    for(const s of [-1,1]){
      B(1.4*s,-0.116,0.211,5.93*s,0.198,0.795,concrete);
      for(let i=0;i<3;i++)curtain(s<0?-5.935+i*1.505:1.42+i*1.505,1.505,0.014,0.794,3.683,frame,false,false);
      B(1.071*s,-0.811,0.204,1.446*s,0.18,2.946,concrete);
      curtain(s<0?-1.075:0,1.075,-0.613,0.219,2.508,frame,true,s<0);
      curtain(s<0?-1.427:0,1.427,0.031,2.936,3.689,frame,false,false);
      B(s*4.53,-2.44,0.225,s*5.26,-1.68,1.137,frame);
      B(s*4.48,-2.47,1.14,s*5.31,-1.61,1.247,steel);
      B(s*4.624,-2.477,1.155,s*5.144,-2.468,1.238,new M(0x1d1c1b));
    }
    B(-1.462,-0.864,2.467,1.463,0.174,2.974,concrete);
    label('250',new V(0,-0.883,2.72),X.clone(),0.763,0.233,0.038,frame);
    B(-6.073,-2.33,3.641,6.068,1.615,4.57,concrete);
    B(-6.119,-2.393,4.547,6.113,1.654,4.646,frame);
    B(-4.422,-2.423,3.596,4.419,-2.327,4.622,white);
    B(-4.396,-2.446,3.633,-4.012,-2.421,4.58,violet);
    label('CAMH',new V(-2.793,-2.447,4.199),X.clone(),1.795,0.419,0.036,violet);
    label('Centre for Addiction and Mental Health',new V(1.185,-2.449,4.342),X.clone(),5.403,0.155,0.022,violet);
    label('Centre de toxicomanie et de santé mentale',new V(1.185,-2.449,4.06),X.clone(),5.493,0.155,0.022,violet);
    label('250',new V(-3.503,-2.457,3.773),X.clone(),0.348,0.117,0.024,frame);
    for(const x of [-3.62,-1.29,1.24,3.62]){
      B(x-0.065,-2.687,4.586,x+0.065,-2.066,4.76,frame);
      B(x-0.163,-2.739,4.576,x+0.163,-2.531,4.737,frame);
      B(x-0.121,-2.691,4.547,x+0.121,-2.542,4.578,new M(0xffebc3,1.61));
      B(x-0.173,-1.113,3.571,x+0.17,-0.784,3.657,new M(0xffe2b2,1.51));
    }
    B(-5.854, -3.189, -0.044, 5.853, 2.41, 0.224, new M(0xafaaa0, 0.0214));
    for (let s of [-1, 1]) {
      B(s * 3.474, -3.518, 0.161, s * 5.85, -3.167, 0.478, duplicate(concrete));
      B(s * 3.437, -3.572, 0.475, s * 5.891, -3.11, 0.566, new M(0xd1c7b2));
      for (let j = 0; j < 4; j++) {
        let x = s * (3.758 + j * 0.582);
        pole(x, -3.399, 0.545, 0.595, 0.027, duplicate(steel), 8);
      }
    }
    for (let j = 0; j < 5; j++) {
      let a = j / 5,
        b = (j + 1) / 5;
      let q = (t, s) => {
        return new V(
          t * 1.65 + s * (3.395 - t * 0.962),
          -3.188 - 5.446 * t,
          0.223 - 0.027 * t - 0.037 * Math.max(0, 5 * t - 4),
        );
      };
      let l = q(a, -1),
        r = q(a, 1),
        end = q(b, -1),
        f = q(b, 1);
      quad(l.clone(), end.clone(), f.clone(), r.clone(), new M(0xbdb8ae, 0.0214));
      quad(l.clone(), l.sub(Z.scale(0.126)), end.sub(Z.scale(0.126)), end.clone(), duplicate(concrete));
      quad(r.clone(), f.clone(), f.sub(Z.scale(0.126)), r.sub(Z.scale(0.126)), duplicate(concrete));
      southStrip(l.add(Z.scale(0.001)), r.add(Z.scale(0.001)), 0.017, new M(0x76716c));
    }
  });
  for (let s of [-1, 1]) {
    block(o.x + s * 4.89 - 0.37, o.y - 2.406, o.x + s * 4.89 + 0.37, o.y - 1.681);
    block(o.x + s * 4.646 - 1.21, o.y - 3.612, o.x + s * 4.646 + 1.212, o.y - 3.094);
  }
}
