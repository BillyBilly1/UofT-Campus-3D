// A single site register for the cast base, post, two arms, lenses,
// light cone and collision box. Coordinates in the Dundas frame.
// D'Arcy and the Huron taper belong to two separate street surveys.
import {east,north} from '../../../simulation/spadina-origin.js';
import {linkRoads} from '../../../simulation/spadina-corridor.js';
import {southRoads,sectionAt} from '../../../simulation/spadina.js';

export const marketMasts=[];
const huron=southRoads.find(r=>r.name==='Huron St');
for(const [curb,side] of [[-21,-1],[11.8,1],[146,-1],[160.5,1]]){
  const spadina=curb<30;
  const link=linkRoads.find(r=>r.name===(spadina?'Spadina Ave':'Huron St'));
  const put=(x,y,kind)=>marketMasts.push({x,y,dir:-side,kind});
  // The central casts remain beside the filmed straight kerbs. Recess
  // the west Huron pair into clear sections between the loading doors.
  for(const y of [18,40,62])put(curb+side*.69,y,spadina?'trim':'plaza');
  // No standard at the centre of the D'Arcy junction. The branch is
  // on the east of Spadina and on both sides of Huron.
  for(const y of [84,spadina?(side<0?106:99.07):97.58,128]) {
    const [c,r]=sectionAt(link,y+north);
    put(c+side*(r+.69)-east,y,'link');
  }
  if(curb===146) {
    for(const [x,y] of [[145.31,-34.35],[145.61,-44.07],[145.54,-62.9]])put(x,y,'trim');
  } else for(const y of [-29,-51,-73])put(curb+side*.69,y,'trim');
  if(!spadina)for(const y of side<0?[-98.2,-117,-139]:[-95,-117,-139.7]){
    const [c,r]=sectionAt(huron,y);
    put(c+side*(r+.69),y,'south');
  }
}
