// 2025 city ortho, OIDs 141079 / 140162 / 141090. Distinguish paving,
// the Cameron street-tree strip and the paired Huron grass panels. The
// paver coursing and planted margins are inferred. Nothing here raises
// the walking surface by more than 21 mm above street grade.
import {courtTrees} from './court-trees.js';
import {M,B,roofPanel,cast,iron,zinc} from './kit.js';
const flags=new M(0xb9ad9d,.0214),warm=new M(0xc1b4a3,.0214),
  concrete=new M(0xa8a495,.0214),seal=new M(0x736964,.0213),
  walk=new M(0xa79b89,.0214),grass=new M(0x6f8048,.0217),
  crown=new M(0x637349,.0217),dirt=new M(0x796647,.0217),
  lane=new M(0x635f58,.0213);
function grate(x,y){
  B(x-.394,y-.208,.136,x+.394,y+.211,.151,iron);
  for(let j=0;j<9;j++)roofPanel(x-.342+j*.081,x-.309+j*.081,y-.182,y+.184,.155,zinc);
}
function panel(l,r,b,t,m,trees){
  // Leave out the actual tree boxes plus a narrow drainage gap.
  let slabs=[[l,r,b,t]];
  for(const [x,y]of trees){
    const u=x<0?.564:.755,v=x<0?.78:.689;
    slabs=slabs.flatMap(([a,c,f,h])=>{
      if(a>=x+u||c<=x-u||h<=y-v||f>=y+v)return [[a,c,f,h]];
      const l=Math.max(a,x-u),r=Math.min(c,x+u);
      return [[a,l,f,h],[r,c,f,h],[l,r,f,Math.min(h,y-v)],[l,r,Math.max(y+v,f),h]]
        .filter(([a,c,f,h])=>c-a>.012&&h-f>.012);
    });
  }
  for(const [a,c,f,h]of slabs)roofPanel(a,c,f,h,.149,m);
}
function grange(){
  const trees=courtTrees.filter(([x])=>x>65&&x<77);
  // The western drive and forecourt are connected at the sidewalk.
  B(61.591,-146.412,.072,64.156,-138.312,.141,lane);
  B(64.156,-146.404,.095,76.965,-138.319,.14,seal);
  const seams=[64.172,65.512,67.039,68.325,69.749,70.924,72.267,73.491,74.898,76.051,76.955];
  for(let i=1;i<seams.length;i++){
    const a=seams[i-1],b=seams[i];
    const rows=[-146.376,-145.327,-143.842,-142.49,-141.137,-139.693,-138.343];
    for(let j=1;j<rows.length;j++){
      const m=i===4||i===6?warm:i===1||i===7||i===10?concrete:j===6?walk:flags;
      panel(a+.008,b-.009,rows[j-1]+.01,rows[j]-.009,m,trees);
    }
  }
  // Transition to the skew south verge, clear of the narrowest road edge.
  for(let j=0;j<10;j++){
    const x=61.622+j*1.533;
    const h=-138.324+(j+1)*.152;
    B(x,-138.317,.08,x+1.526,h,.142,walk);
    roofPanel(x+.017,x+1.513,-138.31,h-.015,.148,cast);
  }
  B(64.097,-146.398,.119,64.208,-138.338,.164,cast);
  grate(62.767,-139.064);
}
function cameron(){
  const trees=courtTrees.filter(([x,y])=>x< -84&&x> -91&&y< -280);
  // Cut the material bands around the existing tree pits and stop before
  // the pads at each door. The frontage falls eastward towards Phoebe.
  const bands=[-323.045,-320.644,-318.816,-316.478,-314.803,-311.591,
    -309.528,-306.843,-304.321,-302.789,-300.278,-298.798,-296.653,-294.681,-293.121];
  for(let j=1;j<bands.length;j++){
    const y=bands[j-1],t=bands[j],x=-84.42+(-293.061-t)*.68/30.01;
    const start=x-5.04;
    B(start,y,.048,x-.147,t-.003,.139,seal);
    panel(start+.013,x-4.341,y+.012,t-.014,concrete,trees);
    panel(x-4.327,x-2.927,y+.012,t-.014,[1,5,9,14].includes(j)?dirt:walk,trees);
    panel(x-2.908,x-1.729,y+.012,t-.014,j%3===0?cast:warm,trees);
    panel(x-1.713,x-.785,y+.012,t-.014,j%4===1?flags:concrete,trees);
    panel(x-.77,x-.156,y+.012,t-.014,j===4||j===6?walk:flags,trees);
    if(j===3||j===7||j===10||j===13)
      roofPanel(x-2.667,x-1.929,y+.149,y+.198,.152,seal);
  }
}
function huron(){
  // The paired porches face one another. The path widens near
  // both wooden landings, leaving the southern gap as a side lane.
  const l=146.98,r=151.113;
  B(l,-302.972,.048,r,-290.066,.141,concrete);
  for(const [a,b,m]of [[-302.869,-296.989,grass],[-295.911,-290.726,crown]]){
    B(l+.039,a,.109,r-.044,b,.149,walk);
    B(l+.121,a+.124,.138,r-.172,b-.121,.157,m);
    for(const x of [l+.094,r-.161])B(x-.036,a+.078,.144,x+.036,b-.072,.166,cast);
    for(const y of [a+.069,b-.051])B(l+.061,y-.041,.144,r-.114,y+.04,.165,cast);
    const x=m===grass?147.673:148.353;
    B(x-.18,a+.317,.149,x+.17,a+.67,.163,zinc);
    roofPanel(x-.149,x+.123,a+.349,a+.613,.165,iron);
  }
  for(let j=0;j<5;j++){
    const x=l+j*(r-l)/5;
    roofPanel(x+.008,x+(r-l)/5-.012,-296.982,-295.922,.152,j===1?warm:flags);
  }
  for(let i=0;i<4;i++)roofPanel(l+.02+i*1.186,l+1.184+i*1.186,-290.724,-290.102,.151,cast);
}
export function residentialWalks(){grange();cameron();huron();}
