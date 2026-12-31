import { mosaicFace, lobby, northWing } from './mosaic.js';
import { library } from '../../spadina-north/library.js';
import {forecourt} from './porch-gardens.js';
import { bayCorner } from './bay-cumberland.js';
import { stPeter,centre } from './bathurst-north.js';
import { walmerApron, croft, sussex, loretto, field, markham } from './lanes.js';
// Low shop backs and apartments on the cross streets. Wall lengths, setbacks
// and tops come from the city rings. Off-axis openings are reconstructions.
import { backs, mosaicParts } from './backs.js';
import { M, B, glazing, panel, perimeter, crown, group, lights, ash, stone, terra, brown, lead, iron, pale, zinc, cream, charcoal } from '../charles/parts.js';
import { crossFront } from './cross-front.js';
import { beyond } from './deeper.js';
// Old footprints already superseded by full-depth bespoke shop interiors.
// Retain their IDs in sites.js to keep the generic city shell suppressed.
const annexFronts=new Set([-22199522,-274983468,-472815722,-492849450]);
// Each ring is deterministic and can be compiled alone in the editor.
export function previewSelection(name) {
  if (name.startsWith('Spadina / Mosaic')) return mosaic();
  return crossStreets(name);
}
export function crossStreets(only = '') {
  if (!only) mosaic();
  for(const [name,fn]of [['Croft St / Green P 51',croft],['Sussex Mews / loading side',sussex],['Loretto Lane / rear yards',loretto],
    ['Robert Street Field',field],['Markham / north parking',markham],['St Peter’s Church / 840 Bathurst',stPeter],['Paulist Centre / 830 Bathurst',centre]]){
    const label='Bloor / '+name;
    if(!only || only===label){group(label);fn();}
  }
  for(const [id,h,ring] of [...backs,...beyond]) {
    if (only && only!=='Bloor / side street return '+id) continue;
    // Rebuilt against the Yonge survey on both sides of Bloor.
    // A local preview may still point at the preceding catalogue.
    if (!only && [359483,360373,360383,175534,138325,138326,138327,139368].includes(id)) continue;
    if (!only && annexFronts.has(id)) continue;
    // These two survey entries repeat the exact ring of 357916.
    if (!only && (id===360133 || id===360134)) continue;
    group('Bloor / side street return '+id);
    if(id===357491)library(ring);
    else if(!bayCorner(id,h,ring))crossFront(id,h,ring);
    forecourt(id);
  }
  const label='Bloor / Walmer rear court at 378';
  if(!only||only===label){group(label);walmerApron()}
}

// The curved Mosaic podium is visible behind the JCC from Bloor and down
// Spadina. OSM parts 993204191–200 give the steps, municipal rings give Z.
function mosaic(){
  group('Spadina / Mosaic, 736 Spadina, curving podium and residential balconies');
  northWing();
  lobby();
  for(const [id,h,ring] of mosaicParts){
    const roof=id>=139678;
    const z=id<=139673?.06:roof?59.34:22.82;
    const n=id<=139673?7:id===139674?7:id===139675?10:id===139676?11:id===139677?12:1;
    const concrete=new M(0xd2c6b1,.0214), slab=new M(0xafa398,.0214);
    // Two adjacent terrace lids share coincident podium walls.
    if(id===139671||id===139672)continue;
    crown(ring,h,roof?zinc:concrete,.233);
    perimeter(ring,(w,i)=>{
      if(id===139673 && i>=23 && i<=36) return mosaicFace(i,w);
      const [x,y]=ring[i],[u,t]=ring[(i+1)%ring.length];
      const north=x>u&&Math.abs(t-y)<.44*w;
      if(w<1.31||roof) {
        panel(0,w,0,z,h,roof?zinc:slab);
        if(roof&&w>3)for(let j=0;j<11;j++)B(.17,-.047,z+.63+j*.141,w-.17,.106,z+.703+j*.141,iron);
        return;
      }
      const count=Math.ceil(w/4.12),dx=w/count;
      for(let l=0;l<n;l++){
        const a=z+(h-z)*l/n,b=z+(h-z)*(l+1)/n;
        B(0,-.076,a,w,.184,a+.233,concrete);
        panel(0,w,0,b-.467,b,iron);
        for(let j=0;j<count;j++){
          const left=j*dx,right=left+dx;
          B(left,-.068,a+.231,left+.197,.184,b,concrete);
          lights(left+.191,right,a+.22,b-.466,3,iron);
          if(north && (id===139677||id===139673&&l>=2) && (j===0 || j===count-1 || (l+j)%3===1)) {
            B(left,-1.362,a+.024,right,.13,a+.207,concrete);
            B(left,-1.359,a+1.13,right,-1.273,a+1.196,zinc);
            panel(left,right,-1.326,a+.29,a+1.141,glazing(-8));
            for(const k of [left+.048,right-.042]) {
              B(k-.024,-1.348,a+.178,k+.024,-1.294,a+1.171,iron);
              B(k-.022,-1.34,a+1.123,k+.022,.018,a+1.182,iron);
            }
          }
        }
      }
    });
  }
}
