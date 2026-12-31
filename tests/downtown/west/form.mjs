// Local surface and collision checks for FORM. Run these before removing
// the previous regional mass and repeat in the assembled city.
import { strict as assert } from 'node:assert';
import {formPoint,formSolids,localForm,formPots,formLanterns,formTrees,formCars} from '../../../src/world/campus/downtown/west/form-plan.js';
import { solids,blocked,grade } from '../../../src/world/campus/downtown/west/plan.js';
import { within } from '../../../src/world/campus/downtown/west/block-plan.js';
let n=0;
function check(path,label){
  for(let k=1;k<path.length;k++){
    const [x,t]=path[k-1],[a,b]=path[k],m=Math.ceil(Math.hypot(a-x,b-t)/.038);
    for(let j=0;j<=m;j++){
      const p=formPoint(x+(a-x)*j/m,t+(b-t)*j/m);
      const [u,v]=localForm(...p);
      for(const [xx,yy]of [[0,0],[.203,0],[0,.203],[-.203,0],[0,-.203]]){
        const xy=[p[0]+xx,p[1]+yy],h=grade(...xy,.211);
        const message=label+' '+xy.join(', ')+' | '+u+','+v;
        if(h!==undefined)assert.ok(Math.abs(h-.211)<.005,message);
        assert.ok(!blocked(...xy,.211)&&!solids.some(s=>within(s,...xy)),message);
        n++;
      }
    }
  }
}
check([[-4.701,-1.537],[-5.291,19.812],[-6.136,42.111],[-6.739,58.853],[21.969,58.853]],'west lane');
check([[-5.123,17.327],[-.702,21.09],[.024,25.527]],'garage');
check([[-2.593,22.337],[3.782,21.566]],'loading');
check([[-2.374,5.013],[.115,6.148],[20.775,6.419],[21.844,8.194],[21.836,9.594],[21.59,10.35]],'ice');
check([[13.088,-1.523],[14.194,.266],[14.031,4.869],[10.979,6.104],[10.4,7.827]],'Stephanie');
check([[23.095,31.216],[20.979,31.216]],'main');
check([[20.944,31.068],[22.414,32.739],[22.331,34.365],[20.522,34.592],[20.422,58.397],[4.918,59.224]],'gallery');
for(let p of [...formLanterns,...formPots,...formTrees]){
  const xy=formPoint(...p);
  assert.ok(formSolids.some(a=>within(a,...xy)),String(p));
  const b=localForm(...xy);
  assert.ok(Math.abs(p[0]-b[0])+Math.abs(p[1]-b[1])<1e-8);
}
for(let xy of formCars)assert.ok(formSolids.some(a=>within(a,...xy)));
console.log('FORM access and door approaches',n,'samples',formSolids.length,'solids');
