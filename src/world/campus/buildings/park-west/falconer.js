// 84 Queen’s Park / Wymilwood. The street entrance comes directly from
// T137748. The later additions cross several survey edges so their
// individual walls, bays, roofs and rooms are built in the finish pass.
import { M, B, v, Z, quad, ash, light, rod, place, letters, group, plate, shift } from '../park-east/common.js';
import { lead, zinc, iron, sides, windowUnit } from '../quad/core/joinery.js';
import { old, red, damson, rubbed, glaze, joint, cut, buff, pale, wood, copper, patina, oak,
  block, course, bond, edge, wall84, leader, window84, copperReturn } from './wymilwood-stone.js';
import { eastPortal } from './wymilwood-portal.js';
import { billiard, palmRoom, oriel, northOriel } from './wymilwood-bays.js';
import { service } from './wymilwood-service.js';
import { roof, coped } from './wymilwood-roof.js';
import { frontGarden } from './wymilwood-garden.js';

export function falconer(f) {
  if (Math.hypot(f.o.x-905.06,f.o.y-417.02)<.031) eastPortal(f);
}
function southGable(){
  const f=edge([906.968,409.26],[906.91,401.649]),w=f.width;
  wall84(f,4.716,8.946,[[1.204,2.934,5.187,7.632,2,'desk',.554,2.348],
    [4.473,6.229,5.199,7.658,2,'drape',.554,2.21]],old,false);
  coped(f,8.941,13.537,6.351,2.469,5.113,9.922,11.169,3,8.577);
  for(const u of [.063,w-.058]){
    const s=u<1?1:-1;
    const x=u+.171*s;
    f.ledge(x-.178,x+.172,4.769,9.878,-.227,.039,damson);
    for(const z of [5.163,6.418,7.766,9.132]){
      block(f,x-.137,x+.132,z,z+.257,.084,cut,-.098);
    }
  }
  for(const [a,b] of [[0,1.052],[5.496,w]]){
    const part=shift(f,-.024,a,b);
    wall84(part,-.148,4.749,[],old);
  }
  wall84(edge([906.916,401.651],[901.277,401.431]),-.14,8.971,[
    [.674,2.763,1.345,3.688,3,'desk',.693,1.871],[.739,2.673,5.63,7.626,2,'leaded',.731,1.225],
    [3.336,4.415,1.443,3.562,1,'plain',.678,1.427],[3.338,4.437,5.642,7.609,1,'attic',.731,1.143],
  ],damson);
  const side=edge([905.532,409.282],[906.969,409.26]);
  wall84(side,-.133,8.929,[],red);
  leader(side,.227,.42,8.946);
  oriel();
}
function anteroom(){
  // The two small ventilators are under the four ground lights.
  const f=edge([905.561,413.865],[905.53,409.275]),w=f.width;
  const holes=[[.697,3.984,1.604,4.037,4,'books',.621,2.217],[.586,3.747,5.562,7.266,4,'leaded',.57,1.838],
    [1.124,2.028,.204,.883,1,'cellar'],[2.497,3.424,.202,.894,1,'cellar']];
  wall84(f,-.147,8.659,holes);
  windowUnit(f,1.003,5.647,.631,.513,.287);
  bond(f,.023,w-.028,5.019,5.174,.019,damson,.115);
  copperReturn(f,-.059,w+.029,8.681,.565);
  f.ledge(-.083,w+.062,8.293,8.548,-.077,.496,wood);
  for(let j=0;j<10;j++){
    const u=.193+j*.459;
    f.ledge(u-.069,u+.067,8.246,8.397,-.081,.479,oak);
  }
  wall84(edge([905.032,413.891],[905.56,413.871]),-.141,8.731,[],red);
  wall84(edge([904.145,417.031],[905.062,417.028]),-.139,8.76,[],red);
  const entrance=edge([905.061,417.027],[905.031,413.889]);
  coped(entrance,8.748,11.781,2.944,.756,2.376,9.321,10.225,2,4.137);
}
function drawingRoom(){
  const f=edge([904.189,423.861],[904.141,417.034]),w=f.width;
  wall84(f,4.377,8.693,[[1.174,2.738,5.163,7.377,2,'upper',.629,1.829],
    [4.133,5.709,5.166,7.383,2,'leaded',.633,1.67]],old,false);
  for(const [l,r] of [[0,1.201],[5.871,w]]){
    const g=shift(f,0,l,r);wall84(g,-.139,4.396);
  }
  windowUnit(f,2.34,6.669,.623,.526,.391);
  windowUnit(f,5.329,6.672,.677,.539,.423);
  copperReturn(f,-.092,w+.071,8.657,.461);
  f.ledge(-.091,w+.051,8.513,8.58,-.058,.357,oak);
  for(let j=0;j<15;j++){
    const x=.261+j*.454;
    f.ledge(x-.041,x+.043,8.361,8.535,-.076,.312,wood);
  }
  for(const u of [.309,w-.25])leader(f,u,.347,8.688,.23);
  northOriel();
}
export function falconerRoof(){
  southGable();anteroom();drawingRoom();
  billiard();palmRoom();
  service();
  roof();
  frontGarden();
}
