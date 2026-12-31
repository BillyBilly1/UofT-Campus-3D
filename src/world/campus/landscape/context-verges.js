import { ShapeUtils, Vector2 } from 'three';
import { tri } from '../buildings/botany.js';
import { rearLandings } from '../streets/rear-landings.js';
import { offLane, cutSlab } from '../streets/survey-cuts.js';
import { stationBase } from '../buildings/site-ground.js';
import { group, M } from '../../../engine/geometry/context.js';
import { face, tile, B } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { robert, spadina, huron, george } from '../../../simulation/campus/plan.js';

// Use the final survey cut, including holes where paths, driveways and
// the existing Willcocks yards meet. The grades belong to each threshold:
// lane-side paving at .129 m and park entries flush with the .166 m walk.
function rearGround() {
  const palette={
    drive: new M(0x8d8680,.0216), back: new M(0x596638,-.693),
    park: new M(0x687e40,.0217), path: new M(0xb2a991,.0222),
    chips: new M(0x9d805e,.0217), parking: new M(0x817b75,.0213),
  };
  // The Hockin north gardens drop to Bloor's existing .053 m apron.
  palette.bank=palette.back;
  for(const [role,rings] of rearLandings){
    const z=role==='parking'?.137:role==='back'||role==='drive'?.129:.166;
    const cuts=rings.map(r=>r.map(([x,y])=>new Vector2(Math.fround(x),Math.fround(y))));
    const vertices=cuts.flat().map(p=>new V(p.x,p.y,
      role==='bank'?.129-(p.y-495)*.076/7:z));
    for(const [i,j,k]of ShapeUtils.triangulateShape(cuts[0],cuts.slice(1)))
      tri(vertices[i],vertices[j],vertices[k],palette[role]);
  }
}

export function aprons() {
  group('Neighbourhood / cross-street verges');
  rearGround();
  let strip = (x, a, b, w, h, m) => {
    const points=[new V(x,a,h),new V(x+w,a,h),new V(x+w,b,h),new V(x,b,h)];
    offLane((b-a)*w<0?points.reverse():points,m);
  };
  for (let side of [-1, 1]) {
    let turf = (x, a, b, width, z) => {
      strip(x, a, b, side * width, z, new M(0x4d6133, -0.693));
    };
    let x = robert + side * 7.78;
    turf(x, 51.16, 192.3, 12.8, 0.107);
    turf(x, -51.16, -178.22, 12.8, 0.107);
    x = spadina + side * 16;
    // The estate survey supplies the lawn to both sides of Spadina.
    // Keep only the portions outside its perimeter, clipped again to
    // the two angled Harbord walks and to any surveyed lane entrances.
    const sod=(points)=>offLane(points.map(([x,y])=>new V(x,y,.098)),new M(0x4d6133,-.693));
    if(side<0){
      const l=x-14.8;
      function border(center,outline){
        for(let i=1;i<outline.length;i++)
          sod([center,outline[i-1],outline[i],outline[i]]);
      }
      border([l,186.25],[
        [l,171.60345745],[124.09,175.81],[124.32,175.86],[124.37,186.25],
        [122.91051,194.56909],[121.89,194.55],[l,194.70696393],
      ]);
      border([l,220.75],[
        [l,215.39696393],[119.34833,215.29],[119.19,216.49],[119.07,217.85],
        [118.94,220.75],[118.77,284.71],[118.77,284.98],[118.80771538,294.83],[l,294.83],
      ]);
    }else{
      // Classic Avenue and its walk cross the old eastern verge.
      turf(x,68,102.96,14.8,.098);
      turf(x,107.89,111.86,14.8,.098);
      sod([[164.29,111.86],[174.13,111.86],[173.9652106,112.07],[164.2863963,112.07]]);
    }
    if (side > 0) {
      turf(x, -88, -68, 22.7, 0.121);
    }
    x = huron + side * 7.66;
    turf(x, 67.97, 183.14, 14.5, 0.095);
    turf(x, -68, -93, 14.5, 0.095);
    turf(x, -105, -176.64, 14.5, 0.095);
    if (side > 0) {
      turf(x, -67.99, -27.11, 11.4, 0.094);
    }
    x = george + side * 9.88;
    turf(x, 128.8, 206.14, 14.5, 0.078);
    turf(x, -62.5, -127, 14.5, 0.102);
  }
  let road = (centre, half, a, b, width) => {
    strip(centre - half, a, b, 2 * half, -0.032, tile('road', 5.7, 0xb8b4b0));
    for (let side of [-1, 1]) {
      cutSlab(centre + side * half, a, -0.19, centre + side * (half + width), b, 0.065, tile('sidewalk', 2.1, 0xbebbb8));
    }
  };
  for (let side of [-1, 1]) {
    road(robert, 4.25, side * 121, side < 0 ? -180 : 192, 3.53);
    if (side > 0) {
      road(huron, 4.25, side * 125, side * 205, 3.41);
    }
  }
  road(spadina, 13.75, 245.61, 331, 2.25);
  for (let side of [-1, 1]) {
    if (side < 0) stationBase(-350,-468,870,-46.51,-0.102,new M(0x5f5b50));
    else stationBase(-350,46.51,870,468,-.102,new M(0x5f5b50));
  }
}
