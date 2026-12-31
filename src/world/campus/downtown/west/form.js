import {group,place,v} from './craft.js';
import {formOrigin,formAxis} from './form-plan.js';
import {skinStorey} from './form-skin.js';
import {formRoof} from './form-roof.js';
import {terraces} from './form-terrace.js';
import {entrance50} from './form-entry.js';
import {eastGallery} from './form-gallery.js';
import {stephanie10} from './form-stephanie.js';
import {formService} from './form-service.js';
import {apron} from './form-apron.js';
const here=f=>place(v(...formOrigin),v(...formAxis),f);
function belt(a,b,name){
  group('FORM · 50 McCaul / '+name);
  here(()=>{for(let j=a;j<b;j++)skinStorey(j);});
}
export function form(){
  belt(0,2,'lower gallery and second storey');
  belt(2,4,'first cantilever');
  belt(4,6,'second cantilever');
  belt(6,9,'deep silver fins and stepped street corner');
  belt(9,11,'upper south return');
  belt(11,13,'penthouse, recessed terrace and projecting crown');
  formRoof();
  terraces();
  entrance50();
  eastGallery();
  stephanie10();
  formService();
  apron();
}
