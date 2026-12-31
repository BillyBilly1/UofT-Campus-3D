// The College approaches stop at the actual sidewalk returns. Lots share
// the same survey vertices as the curb recesses and lawn cutouts.
import {ShapeUtils,Vector2} from 'three';
import {M,quad,v} from '../buildings/bloor/detail.js';
import {tri} from '../buildings/botany.js';
import {lots} from './college-lot-survey.js';

const asphalt=new M(0x595553,.0213),rear=new M(0x666365,.0213);
const concrete=new M(0xb7afa4,.0214),chalk=new M(0xf1eeea,.12);
const expansion=new M(0x868079,.0214),granite=new M(0x9b928a,.0214);
const unit=u=>Math.min(1,Math.max(0,u));
export function courtHeight(id,kind,x,y){
  if(kind==='joint'||kind==='foot')return .182+.033*unit((-y-413)/43);
  // The alley east of Beverley reaches the lower College profile. Access
  // on both sides follows it instead of bridging above that depressed lip.
  if(id===3234||id===12162||id===12134||id===141703){
    const side=id===12162||id===12134;
    const u=side?unit((548.03-x)/1.6):unit((x-538.9)/1.8);
    const h=.021+.095*unit((-y-442)/14);
    return .125+u*(h-.125);
  }
  if(id===12173||id===12174||id===12128||id===17560){
    const drive=.125+.057*unit((y+416)/4);
    if(id===12173&&x>=822)return drive-.009*unit((-y-452)/4);
    return drive;
  }
  // Service wing T141703 retains both end walls. Ease into the Beverley
  // sidewalk on the west and keep the existing masonry sill visible.
  if(id===-141703)return .125+.031*unit((506.4-x)/2.35);
  return .125;
}
export function collegeCourts(){
  for(const [id,kind,rings]of lots.layers){
    const ink=kind==='stall'?chalk:kind==='joint'?expansion:kind==='foot'?concrete:
      Math.abs(id)===141703||id===12162?rear:asphalt;
    const xy=rings.map(a=>a.map(([x,y])=>new Vector2(Math.fround(x),Math.fround(y))));
    const faces=ShapeUtils.triangulateShape(xy[0],xy.slice(1));
    const p=xy.flat().map(({x,y})=>v(x,y,courtHeight(id,kind,x,y)));
    for(const [i,j,k]of faces){
      const a=p[i],b=p[j],c=p[k];
      if((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y)>.000005)tri(a,b,c,ink);
    }
  }
  for(const [id,x,y,u,t]of lots.kerbs){
    const a=v(x,y,courtHeight(id,'foot',x,y)),b=v(u,t,courtHeight(id,'foot',u,t));
    quad(a,b,v(u,t,.05),v(x,y,.05),granite);
  }
}
