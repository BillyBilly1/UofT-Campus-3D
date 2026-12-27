import { borden, bordenWall } from './borden.js';
import { unionLane } from './lane.js';
import { kofflerSide, house13 } from './koffler-house.js';
import { unionWall, union } from './union.js';
import { brownHouse } from './brown-house.js';
import { bancroft, labRoof } from './bancroft.js';
import { growthRoof, growthSide } from './glasshouses.js';
import { earthEast, specimens } from './earth-east.js';
import { observatoryLink, rotunda, terrace } from './rotunda.js';
import { scienceCourt } from './chemical-garden.js';
import { chemistry, plantWall } from './chemistry.js';
import { astronomy, astronomyWall } from './astronomy.js';
import { physicsSite, physicsWall } from './mclennan.js';
import { physicsWalk } from './physics-walk.js';
import { plantEquipment } from './steam.js';
import { anthropology } from './anthropology.js';
import { bahenEnergy } from './energy.js';
import { northWing, houseWall, houseRoof, northCourt } from './chadwick.js';
import { huron, huronSite, studentRear, officesRoof } from './huron.js';
import { library } from './library.js';
import { market, gilmour, gilmourRoof, collegeCorner } from './spadina.js';
import { hospital, courtyard, clinicSite, serviceCourt, westYards } from './clinical.js';
import { fields, fieldsSite } from './fields.js';

export function westWall(f,id,i,z,h,seed){
  if(id===138853)return true;
  if([138333,138334,138856,137751,138860].includes(id))bordenWall(f,id,i,z,h);
  else if(id===137749)kofflerSide(f,i,z,h);
  else if(id===138859)unionWall(f,i,z,h);
  else if(id===138841||id>=138847&&id<=138852)bancroft(f,id,i,z,h);
  else if(id===138840||id>=138843&&id<=138846)growthSide(f,id,i,z,h);
  else if(id===138837||id===138842)earthEast(f,id,i,z,h);
  else if(id===138836||id===138854||id===138855)observatoryLink(f,id,i,z,h);
  else if(id===139731)plantWall(f,i,h);
  else if(id>=138742 && id<=138745)astronomyWall(f,id,i,z,h);
  else if(id>=138747 && id<=138756)physicsWall(f,id,i,z,h,seed);
  else if(id>=138861 && id<=138883 && id!==138876)hospital(f,id,i,z,h,seed);
  else if(id===137743||id===137746)huron(f,id,i,z,h);
  else if(id>=138738 && id<=138741)studentRear(f,id,i,z,h);
  else if(id===137745)anthropology(f,i,z,h);
  else if(id===138721)houseWall(f,i,z,h);
  else if(id===138722)northWing(f,i,z,h);
  else if(id===138720)library(f,i,z,h);
  else if(id===138876)market(f,i,z,h);
  else if(id===137786)gilmour(f,i,z,h);
  else if(id>=138733 && id<=138737)fields(f,id,i,z,h);
  else return false;
  return true;
}

export function westRoof(p,site,cap){
  if(p.id===138859)return true;
  if(p.id===138850||p.id===138848)return true;
  if(p.id===138840||p.id>=138843&&p.id<=138846){growthRoof(p,site,cap);return true;}
  if(p.id===138853){rotunda(p);return true;}
  if(p.id===138748)return true;
  if(p.id===138721){
    houseRoof();
    return true;
  }
  if(p.id===137746){
    officesRoof(p);
    return true;
  }
  if(p.id===137786){
    gilmourRoof();
    return true;
  }
  if(p.id===138866)return true;
  if(p.id===138861){
    courtyard(p,site.find(q=>q.id===p.id&&q!==p));
    return true;
  }
  return false;
}

export function westBlock(){
  collegeCorner();
  clinicSite();
  serviceCourt();
  westYards();
  fieldsSite();
  huronSite();
  northCourt();
  bahenEnergy();
  plantEquipment();
  physicsWalk();
  physicsSite();
  astronomy();
  chemistry();
  scienceCourt();
  terrace();
  specimens();
  brownHouse();
  house13();
  union();
  unionLane();
  borden();
  labRoof();
}
