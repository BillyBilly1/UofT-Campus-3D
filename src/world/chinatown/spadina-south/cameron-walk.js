// West side of Cameron from the apartment forecourt to the paired drives.
// 2025 City ortho and massing. The tree crowns, interruptions for driveways,
// apron limits and paving strips are visible from above. The planter edging,
// rail sections and short planting are interpretations at pedestrian height.
import {shrubLine} from './border-leaves.js';
import {block,group} from '../../../engine/geometry/context.js';
import {southParked} from '../../campus/buildings/assets.js';
import {M,v,quad,rod,pole,B,roofPanel,cast,iron,tin,oak,cream} from './kit.js';
import {sectionAt,southRoads} from '../../../simulation/spadina.js';
const aggregate=new M(0xa6a199,.0214),slab=new M(0xbdb29e,.0214),
      joint=new M(0x79736a,.0213),cinder=new M(0x666061,.0213),
      shade=new M(0x617040,-.71),moss=new M(0x81934e,-.71),
      bark=new M(0x594634,.0214),brick=new M(0x9c6c56,.0215);
const road=southRoads.find(x=>x.name==='Cameron St');
function kerb(y){
  const [x,r,w]=sectionAt(road,y);
  return x-r-w;
}
function raised(l,r,b,t,m){
  B(l,b,.106,r,t,.258,m);
  for(const x of [l,r-.123])B(x,b,.231,x+.123,t,.322,cast);
  for(const y of [b,t-.124])B(l+.119,y,.227,r-.109,y+.124,.323,cast);
  if(l===-105.709){
    // Broad corner plot abutting the lower lobby. Keep the large tree
    // at the drive clear and fold the line of bark back around it.
    quad(v(l+.129,b+.126,.261),v(r-.136,b+.126,.261),
      v(r-.136,b+.914,.261),v(l+.129,b+.509,.261),bark);
    shrubLine(l+.192,r-1.273,b+.391,.261,.351);
    shrubLine(l+.375,l+1.919,t-.417,.258,.537,true);
    shrubLine(r-1.563,r-.206,t-.608,.258,.265);
    return;
  }
  // The north and south ends of each bed do not have the same
  // spacing. Leave the strip around the trunk and each grate open.
  const underTree=l===-102.618;
  const gap=underTree?(t-b>6?.491:.379):.303;
  const extent=t-b-gap*2, count=Math.max(3,Math.ceil(extent/.351));
  for(let j=0;j<count;j++){
    for(const [x,s]of [[l+.287,-1],[r-.305,1]]){
      const phase=j*2.39996+s+b;
      const y=b+gap+extent*j/(count-1)+.064*Math.sin(phase);
      const p=v(x-s*.073*Math.cos(phase),y,.252);
      const base=.509+.138*Math.sin(phase*1.34);
      for(const d of [-1,0,1]){
        const u=phase+2.17*d;
        const q=p.add(v(.106*Math.cos(u),.128*Math.sin(u),base-.209+.074*Math.cos(1.31*u)));
        rod(p,q,.044,d?shade:moss,5,.084);
        rod(q,q.add(v(.086*Math.cos(u),.065*Math.sin(u),.143+.039*d)),.084,d?shade:moss,5,.012);
      }
    }
  }
  if(underTree){
    const north=t-b>5.06;
    shrubLine(l+.482,r-.529,b+.332,.259,north?.296:.433,!north);
    if(north)shrubLine(l+.369,r-.772,t-.37,.259,.37);
    for(const y of [b+.047,t-.092])B(l+.281,y,.319,r-.239,y+.02,.327,joint);
  }
}
function passage(x,y,r,t){
  roofPanel(x,r,y,t,.1441,slab);
  for(let u=x+.094;u<r-.076;u+=.619)
    roofPanel(u,u+.017,y,t,.147,joint);
  for(let v=y+.542;v<t-.048;v+=.531)
    roofPanel(x,r,v,v+.012,.148,joint);
}
function bike(u,y){
  for(const s of [-1,1]){
    const x=u+s*.34;
    pole(x,y,.14,.76,.03,iron,6);
    pole(x,y,.138,.171,.098,tin,7);
    for(let j=0;j<5;j++){
      const arc=k=>v(x-s*.163*(1-Math.cos(k*Math.PI/10)),y,.76+.163*Math.sin(k*Math.PI/10));
      rod(arc(j),arc(j+1),.03,iron,6);
    }
  }
  rod(v(u-.178,y,.923),v(u+.178,y,.923),.03,iron,6);
}
function drives(){
  // Parking bays are separated by short front walks and planting at the
  // property lines, with a clear strip against the curtained entrances.
  for(const [b,t]of [[-436.68,-430.72],[-427.34,-422.74],[-419.87,-414.16],[-411.72,-407.38]]){
    const x=-104.718;
    roofPanel(x,-98.171,b,t,.148,cinder);
    for(const u of [x,-98.217])roofPanel(u,u+.048,b,t,.151,aggregate);
    for(let y=b+1.024;y<t-.089;y+=1.087)roofPanel(x,-98.168,y,y+.018,.15,joint);
    B(x+.131,b+.419,.122,x+.247,t-.452,.254,cast);
  }
  for(const [a,b,c]of [[-409.494,Math.PI,0x474b54],[-424.872,0,0xe4e2dc],[-433.647,Math.PI,0x474b54]]){
    southParked(v(-101.752,a,.149),b,c,58);
    block(-104.136,a-1.032,-99.368,a+1.032);
  }
  passage(-105.735,-430.361,-98.203,-429.128);
  passage(-105.739,-414.053,-98.172,-412.812);
  passage(-105.863,-407.213,-97.884,-405.922);
  raised(-104.389,-100.948,-428.903,-427.707,shade);
  raised(-104.72,-100.046,-422.26,-420.253,moss);
  raised(-105.002,-100.151,-412.587,-412.017,bark);
  // Decorative screen on the east side of the lower court.
  for(const y of [-428.329,-421.101]){
    for(const x of [-104.426,-102.763,-101.064]){
      pole(x,y,.215,.957,.029,iron,5);
      pole(x,y,.874,.994,.053,tin,6);
    }
    for(let j=0;j<3;j++)B(-104.446,y-.033,.473+j*.162,-101.049,y+.041,.59+j*.162,oak);
  }
}
export function cameronWalk(){
  group('卡梅伦街三十八号前院与南排车道 · 38 Cameron / forecourt and south drives');
  const a=-106.154;
  for(const [b,t]of [[-438.8,-431.681],[-431.681,-415.203],[-415.203,-400.09],
    [-400.09,-392.69],[-392.69,-379.15],[-379.15,-364.57],[-364.57,-354.113]]){
    quad(v(a,b,.131),v(kerb(b)+.021,b,.131),v(kerb(t)+.021,t,.131),v(a,t,.131),aggregate);
    for(let y=b+.872;y<t-.047;y+=1.518)
      roofPanel(a,kerb(y)-.026,y,y+.017,.135,joint);
  }
  // Clear north-south path on both sides of the tree pits. No posts
  // block the entry line or the turn under the stone corner canopy.
  for(const [y,t]of [[-398.851,-393.64],[-390.931,-386.173],[-381.12,-374.672],
    [-372.839,-366.22],[-362.927,-356.327]]){
    raised(-102.618,-100.116,y,t,bark);
  }
  for(const y of [-397.161,-389.11,-377.981,-369.348,-358.511]){
    pole(-101.319,y,.223,.311,.571,bark,13);
    for(let i=0;i<9;i++){
      const a=i*.676;
      rod(v(-101.319+.301*Math.cos(a),y+.301*Math.sin(a),.289),
          v(-101.319+.531*Math.cos(a),y+.531*Math.sin(a),.294),.019,iron,4);
    }
    block(-101.466,y-.152,-101.172,y+.152);
  }
  for(const [y,t]of [[-401.793,-399.206],[-393.408,-391.339],[-385.817,-381.446],
    [-374.461,-373.127],[-365.914,-363.208]]){
    passage(-104.186,y,kerb(y)-.071,t);
    for(const z of [y+.037,t-.103])roofPanel(-104.183,kerb(y)-.076,z,z+.063,.151,brick);
  }
  raised(-105.709,-100.614,-405.441,-402.854,moss);
  for(const y of [-384.938,-384.173,-383.386])bike(-99.276,y);
  // Kerb returns around the paired red-brick houses.
  passage(-120.152,-423.097,-105.931,-422.461);
  drives();
}
