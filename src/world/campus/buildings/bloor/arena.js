// T138556. Separate west spectator doors, south loading apron and north
// service area. The 1926 truss hall continues above both additions.
import { group, B, M, v, rod } from './detail.js';
import { arcadeWall, shortWall } from './arena-brick.js';
import { loading, publicEntry, plantWalls } from './arena-doors.js';
import { spanRoof } from './arena-span.js';
import { plate } from '../park-east/common.js';
import { plant } from './arena-plant.js';

export function varsityArena() {
  group('Varsity Arena · 校队冰球馆 / long span roof and brick piers');
  const se=[755.43,456.45],ne=[755.49,536.08],nw=[710.56,535.73],sw=[710.49,456.49];
  arcadeWall(se,ne);
  arcadeWall(nw,sw,true,publicEntry);
  shortWall(sw,se);
  shortWall(ne,nw,true);
  spanRoof();
  loading();
  plantWalls();
  plant();
  serviceCourt();
}

// The concrete truck yard turns around the tree line opposite the two
// loading doors. The east side of the rink remains the shaded lawn.
function serviceCourt() {
  const concrete=new M(0xaaa295,.0214), cold=new M(0x808283,.0213), joint=new M(0x6e6b64,.0213);
  const yard=[[709.96,446.998],[709.97,427.736],[714.526,424.265],[728.96,424.124],
    [736.536,427.74],[736.902,431.516],[735.406,434.47],[734.339,441.632],[737.74,446.934],
    [732.141,447.701],[721.29,447.308]];
  plate(yard,.166,concrete);
  for(let i=4;i<9;i++){
    const a=v(...yard[i],.171),b=v(...yard[i+1],.171);
    rod(a,b,.062,cold,6);
  }
  for(const x of [714.58,719.637,724.72,729.853,733.957])
    B(x,427.541,.164,x+.012,445.75,.169,joint);
  for(const y of [429.16,433.718,438.264,442.817])
    B(710.163,y,.163,y<433?736.178:734.23,y+.015,.17,joint);
  for(const x of [718.287,728.932]){
    B(x,437.414,.162,x+.695,437.939,.178,joint);
    for(let j=0;j<=12;j++)B(x+.016+j*.052,437.439,.171,x+.044+j*.052,437.912,.183,cold);
  }
  plate([[708.974,540.973],[754.6,540.84],[755.179,544.12],[756.914,548.028],
    [709.173,547.711]],.162,cold);
  for(const x of [711.67,717.71,723.75,729.79,735.83,741.87,747.91,753.95])
    B(x,541.068,.161,x+.017,547.134,.165,joint);
}
