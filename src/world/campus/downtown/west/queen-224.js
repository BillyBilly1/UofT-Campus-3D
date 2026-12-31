import {B,M,v,place,group,ash,granite} from './craft.js';
import {mccaulAxis,mccaulOrigin,shopPads} from './queen-224-plan.js';
import {eastJoint} from './queen-224-east.js';
import {bakeryFront} from './queen-224-bakery.js';
import {leaseShop} from './queen-224-lease.js';
import {alphaShop} from './queen-224-alpha.js';
import {warehouse} from './queen-224-warehouse.js';
import {kingPlant,oldPlant,alphaPlant,warehousePlant} from './queen-224-plant.js';
const pad=[new M(0x4d4544,.0212),new M(0x383338,.0212),ash,
  new M(0x734237,.0212),new M(0x533330,.0212),granite,granite,new M(0x724636,.0215)];
function section(label,...parts){
  group('Queen West / '+label);
  place(v(...mccaulOrigin),v(...mccaulAxis),()=>{for(const part of parts)part();});
}
import {cornerWalk} from './queen-224-walk.js';
export function queen224(){
  group('Queen West / west of McCaul, municipal pole attachments and poster drum');
  cornerWalk();
  section('McCaul corner · 224, 226, showroom glass and chandelier',bakeryFront);
  section('2 McCaul · Salad King, long east frontage and lane',eastJoint,kingPlant);
  section('228 · recessed former restaurant and rear shed',leaseShop,oldPlant);
  section('230 · Alpha’s Shawarma and Skyview',alphaShop,alphaPlant);
  section('232 · Warehouse at the pedestrian walk and New Tribe',warehouse,warehousePlant);
  section('McCaul · individual thresholds',()=>{
    for(const [i,[a,b,c,d,h]]of shopPads.entries())B(a,b,.087,c,d,h,pad[i]);
  });
}
