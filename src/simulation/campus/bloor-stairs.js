// The axes come from the tangents of the source building rings, in world
// metres. Project onto each short run so the outer and inner rail agree
// even at the angled gates. Values are [gate, bottom, top, door, steps].
export const howlandWalks=[
  [[-274.196,681.772],[-271.387,681.842],[-269.599,681.886],[-268.222,681.920],6],
  [[-274.142,679.589],[-271.333,679.659],[-269.545,679.703],[-268.168,679.737],6],
  [[-287.151,675.360],[-290.066,675.375],[-291.920,675.385],[-294.201,675.397],6],
  [[-287.098,685.315],[-290.013,685.330],[-291.867,685.340],[-294.148,685.352],6],
  [[-274.385,691.974],[-268.233,692.214],[-266.205,692.293],[-263.853,692.385],6],
  [[-287.008,692.468],[-293.047,692.546],[-294.724,692.567],[-295.927,692.583],6],
  [[-286.856,704.194],[-292.896,704.272],[-294.573,704.293],[-295.775,704.309],6],
  [[-286.869,712.265],[-289.359,712.299],[-291.190,712.324],[-293.548,712.357],6],
  [[-286.844,714.053],[-289.334,714.087],[-291.166,714.112],[-293.524,714.144],6]
];
const madisonWalk=[[209.40,745.565],[207.17,745.565],[204.79,745.565],[203.934,746.025],8];

function project([gate,base,top,door,steps]){
  const dx=top[0]-base[0],dy=top[1]-base[1],len=Math.hypot(dx,dy);
  const along=p=>((p[0]-base[0])*dx+(p[1]-base[1])*dy)/len;
  return {x:base[0],y:base[1],ux:dx/len,uy:dy/len,gate:along(gate),stop:along(door),
    tread:len/steps,steps};
}
const courts=howlandWalks.map(project),pub=[project(madisonWalk)];
// null uses the usual map query. Negative values mark a closed door,
// the rails, or a fenced side. Other values are the tread underfoot.
export function bloorStair(x,y){
  const howland=x> -297&&x< -263&&y>673&&y<716;
  const madison=x>203&&x<211&&y>730&&y<765;
  if(!howland&&!madison)return null;
  for(const a of howland?courts:pub){
    const dx=x-a.x,dy=y-a.y,d=dx*a.ux+dy*a.uy;
    if(d<a.gate-.56||d>a.stop+.29)continue;
    const offset=Math.abs(dx*a.uy-dy*a.ux);
    const width=howland?.835:1.345;
    if(offset>width+.17)continue;
    if(d>a.stop-.233)return -1;
    // Madison's green stair is wider than the arched return. The
    // southern reveal at local u=4.331..4.382 abuts the sidelight.
    if(madison&&x<204.99&&y<745.01)return -1;
    if(d>-.169&&offset>width-.325)return -1;
    if(d<=-.169&&offset>(howland?.783:1.421))return null;
    const step=Math.max(0,Math.min(a.steps,Math.floor(d/a.tread)+1));
    return howland?.165+.16*step:.16+.165*step;
  }
  if(madison&&x>209.112&&x<209.688&&
     ((y>730.15&&y<742.64)||(y>747.32&&y<764.01)))return -1;
  return null;
}
