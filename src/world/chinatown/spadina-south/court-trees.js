// Local Chinatown coordinates. City 2025 orthophoto canopy groups at
// Grange 69 and 59–63, Cameron 59–61 and the 95/97 D’Arcy rear bed.
// Trunk centres, species, root treatment and maturity are inferred.
// Keep the trees off the short paths up to each stair.
// Young caged tree on the 401 Richmond side of the road. The tree
// guard is visible in street views. Its offset from the kerb is inferred.
export const richmondTree=[128.745,-604.646,.158,.588,1];
// Slim guard on the north side of the 130 stone portal. Inferred
// trunk and root treatment within the 5.81 m strip, well off both doors.
export const fashionTree=[-17.83,-624.464,.158,.591,1];
export const courtTrees=[
  [68.704,-141.787,.16,.942,2],[74.429,-140.527,.155,1.117,1],
  [90.713,-138.258,.137,.877,1],[100.417,-139.185,.137,1.176,2],
  [-88.034,-294.744,.158,.834,1],[-87.692,-306.336,.158,.969,2],
  [-87.367,-314.392,.158,.768,1],
  // West flare previously crossed the timber edging. Place both
  // trunks in the mulch pocket and register both collision envelopes.
  [194.996,65.338,.124,.83,1],[199.769,64.542,.124,.92,2],
  // 2025 canopy centres by Sullivan 65–73. The short setback,
  // the twin entrance walks and the sidewalk bound the two root zones.
  [94.581,-249.991,.14,1.177,2],[116.312,-250.384,.14,.893,1],
  // South of the 51/53 Huron pair. The public orthophoto shows
  // continuous canopy. Keep the trunk west of both stair approaches.
  [161.73,-79.884,.154,1.141,2],
  // Existing Grange Court specimen. Raise soil flush with the new grate.
  [-129.9,-129.8,.158,.76,1],
  richmondTree,fashionTree,
];
export function trunkBounds([x,y,z,f]){
  // Chinatown instances of context-foliage.specimen use horizontal
  // scale .83 f and radians .65 |y|. Account for the leaning trunk
  // reaching (35,-110) mm at height 1.47 m and the basal flare.
  const a=Math.abs(y)*.65,s=.83*f;
  const u=x+(.035*Math.cos(a)+.11*Math.sin(a))*s*.54;
  const v=y+(.035*Math.sin(a)-.11*Math.cos(a))*s*.54;
  const out=[];
  for(let j=-2;j<=2;j++){
    const half=.286*s;
    const w=half*Math.sqrt(1-(Math.max(0,Math.abs(j)-.5)/2.5)**2);
    out.push([u-w,v+half*(j-.5)/2.5,u+w,v+half*(j+.5)/2.5]);
  }
  return out;
}
