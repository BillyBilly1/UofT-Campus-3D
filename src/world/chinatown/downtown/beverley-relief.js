// East of the playable edge in the old Dundas frame the plane at z=0
// originally ran from x=280 to 600. The return off Beverley descends to
// exactly that level. Give its two footways and carriageway one owner.
// Split in both exports, using the actual stations of the Kensington mesh.
// The underlying substrate remains intact for the standalone district.
import {east,north} from '../../../simulation/spadina-origin.js';
import {linkRoads} from '../../../simulation/spadina-corridor.js';
import {pavingMasks} from '../../spadina/paving.js';

export function eastDundasInfill(emit) {
  const l=280,b=-95,r=600,t=85;
  const road=linkRoads.find(r=>r.name==='Beverley St');
  const rows=pavingMasks([road],north+b,north+t);
  const first=rows[0].b-north;
  if(!(first>b && first<t))throw Error('Beverley return outside east Dundas');
  emit([l,b],[r,b],[r,first],[l,first]);
  let prev=first;
  for(const {poly:[a,c,d,e],b:low,t:high} of rows){
    const y=low-north,u=Math.min(high-north,t);
    const at=(p,q)=>p[0]-east+(q[0]-p[0])*(u-y)/(high-low);
    if(Math.abs(y-prev)>1e-8||u<=y)throw Error('Gap in Beverley return');
    emit([l,y],[a[0]-east,y],[at(a,e),u],[l,u]);
    emit([c[0]-east,y],[r,y],[r,u],[at(c,d),u]);
    prev=u;
  }
  if(prev!==t)throw Error('Incomplete north end of Beverley return');
}
