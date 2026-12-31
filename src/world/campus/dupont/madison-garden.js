// Inner walk, 360367. Its north end turns west at the garden lobby.
// 360368 closes it behind the glass. No passage through that massing.
import {B, M, panel, iron, lamp, chalk, oak, ink, zinc, concrete, stone, ash} from '../buildings/axis-north/fabric.js';
import {block} from '../../../engine/geometry/context.js';
import {yardEdges} from '../spadina-north/annex-yards.js';
import {shrub,species,border} from '../spadina-north/gardens-detail.js';
const clear=new M(0x7baea9,-8),
  bed=new M(0x554135,.0214),cap=new M(0xc5b7a1,.0216),park=new M(0x637646,.0217);

// Model the occupied depth, landing and lift doors behind the curtain.
// Fittings are interpreted. The floor datum is shared with the east wing.
export function liftLink(w,h){
  // At 201.51 the east wing meets this wall. The hidden party wall
  // returns along the north side of 360369, with no second glass skin.
  const end=Math.hypot(201.51-190.55,1747.02-1746.83);
  panel(end,w,0,17.599,h,concrete);
  panel(0,end,3.479,.112,h,ash);
  B(0,.096,.12,.086,3.484,h,stone);
  B(end-.116,.105,.154,end,3.478,h,concrete);
  for(let k=0;k<5;k++){
    const l=end*k/5,r=end*(k+1)/5;
    panel(l,r,.109,.121,h,clear);
    B(l-.042,-.041,.082,l+.043,.214,h,zinc);
  }
  for(let j=0;j<7;j++){
    const z=17.6*j/6;
    B(0,-.052,z,end,.394,z+.166,iron);
    B(.042,.251,z+.042,end-.087,3.483,z+.193,stone);
    if(j>2)continue;
    for(const x of [2.942,5.302]){
      B(x-.842,3.137,z+.172,x+.842,3.487,z+2.496,ink);
      for(const s of [-1,1]){
        const u=x+s*.36;
        B(u-.351,3.113,z+.194,u+.351,3.186,z+2.286,zinc);
        B(u-.275,3.076,z+.265,u+.277,3.115,z+.323,iron);
      }
      B(x-.173,3.078,z+2.325,x+.177,3.188,z+2.461,iron);
      B(x-.058,3.062,z+2.371,x+.057,3.087,z+2.418,lamp);
    }
    B(4.062,3.359,z+1.181,4.209,3.487,z+1.489,zinc);
    B(.114,.859,z+2.758,end-.114,1.013,z+2.815,chalk);
    for(const q of [1.016,7.212])B(q,.844,z+2.714,q+1.527,1.039,z+2.763,lamp);
    B(7.817,3.393,z+.176,9.994,3.482,z+2.738,oak);
    B(8.142,3.286,z+.944,9.639,3.421,z+1.782,ink);
    panel(8.197,9.586,3.277,z+1.008,z+1.721,chalk);
  }
  B(.04,.068,h-.156,end-.049,3.482,h,concrete);
}
function raisedBed(x,y,w,d,base,plants){
  B(x,y,.116,x+w,y+d,base,cap);
  B(x+.079,y+.062,base,x+w-.065,y+d-.069,base+.027,bed);
  block(x,y,x+w,y+d);
  for(const [u,t,k,r,h] of plants)shrub(x+u,y+t,species[k],r,h,base+.027,t+u);
}
export function courtWalk(){
  yardEdges(360367);
  // End posts and low planters on the west return are real solids.
  for(const y of [1739.766,1743.192])block(190.49,y-.117,191.172,y+.117);
  for(const y of [1724.89,1732.267,1743.332])block(190.746,y+.465,191.427,y+3.3);
  B(190.51,1702.61,.105,201.51,1746.939,.169,park);
  B(193.247,1702.46,.16,195.078,1743.097,.191,chalk);
  // The registered entry apron comes out sideways from the court.
  // A turning square ends the path before the sealed lift wall.
  B(193.855,1739.871,.151,196.661,1743.098,.193,chalk);
  for(let i=0;i<22;i++){
    const y=1703.39+1.708*i;
    B(193.266,y,.189,195.064,y+.019,.194,ash);
  }
  for(const y of [1740.501,1741.608,1742.682])B(193.961,y,.192,196.641,y+.023,.196,ash);
  B(195.067,1717.49,.16,201.52,1719.17,.193,chalk);
  for(const x of [196.709,198.279,199.891])B(x,1717.505,.191,x+.017,1719.156,.196,ash);
  // Two hard pads on the east side, planted west fringe and return.
  raisedBed(197.37,1709.28,2.31,1.084,.498,[
    [.391,.472,'Hosta',.878,.71],[1.402,.661,'Spirea',1.113,.837],[1.917,.321,'Sedge',.59,.571]]);
  raisedBed(197.47,1725.84,2.768,1.214,.539,[
    [.529,.687,'Yew',1.08,1.245],[1.524,.472,'Violet',.848,.675],[2.24,.62,'Hydrangea',1.019,.811]]);
  raisedBed(196.911,1735.46,1.474,2.921,.447,[
    [.564,.458,'Lily',.887,.806],[.892,1.613,'Box',1.273,1.192],[.48,2.462,'Hosta',.929,.75]]);
  raisedBed(193.363,1744.637,3.313,1.091,.521,[
    [.561,.581,'Spirea',1.063,.831],[1.367,.346,'Hosta',.715,.616],[2.407,.601,'Yew',1.054,1.493]]);
  border([192.202,1707.023],[192.23,1712.738],species.Sedge,.962,.999,.737,.176);
  border([192.035,1718.293],[192.184,1722.796],species.Spirea,1.021,.978,.83,.176);
  border([192.264,1734.342],[192.227,1736.917],species.Hosta,.844,.913,.583,.176);
}
