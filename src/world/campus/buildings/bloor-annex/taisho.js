// Two wall signs in 25 264810 DST, closed April 28. Compare July's
// opening photo. Both mounting positions, sign returns and strokes are
// inferred. No open sign or wreaths in the May installation.
import {v,B,quad,tri,rod,lead,cream} from '../bloor/detail.js';
import {disc,colour,ebony} from './shop-millwork.js';
import {typeLine} from './shop-type.js';
const lacquer=colour(0x2b2929,.37),cinnabar=colour(0xce4b32,.22);
export function taisho(x,y,z,w){
  const s=w/4.31;
  B(x-w/2,y,z-.496*s,x+w/2,y+.214,z+.496*s,lacquer);
  for(const h of [-.492,.467])B(x-w/2,y-.009,z+h*s,x+w/2,y+.184,z+(h+.024)*s,lead);
  typeLine('TAISHO',x-.181*s,y-.041,z+.093*s,1.487*s,.343*s,cream,1,.049,cream,0,.062);
  typeLine('JAPANESE BBQ',x-.178*s,y-.031,z-.233*s,1.436*s,.119*s,cream,1,.036,cream,0,.134);
  disc(x-1.491*s,y-.018,z,.374*s,cinnabar,32);
  // Tapered strokes, including the vertical returns of the brush mark.
  function stroke(points,d,m=cream){
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[c,e]=points[i],len=Math.hypot(c-a,e-b);
      const nx=(e-b)/len*d,nz=(a-c)/len*d;
      const pt=(u,vv,k,depth=0)=>v(x+(u+k*nx)*s,y-.047+depth,z+(vv+k*nz)*s);
      const A=pt(a,b,.56),C=pt(a,b,-.56),D=pt(c,e,-.36),E=pt(c,e,.36);
      // Exterior is local -Y. Order points along the baseline, then
      // across the width so the face survives back-face culling.
      quad(A,E,D,C,m);
      quad(A,E,pt(c,e,.36,.049),pt(a,b,.56,.049),m);
      quad(C,D,pt(c,e,-.36,.049),pt(a,b,-.56,.049),m);
    }
  }
  stroke([[.742,.104],[1.206,.139]],.084);
  stroke([[.987,.327],[.962,.062],[.879,-.153],[.713,-.312]],.083);
  stroke([[.979,.085],[1.083,-.122],[1.236,-.302]],.079);
  stroke([[1.316,.158],[1.396,.033],[1.279,-.136]],.058);
  stroke([[1.411,.327],[1.402,-.313]],.068);
  stroke([[1.47,.174],[1.804,.297]],.049);
  for(const a of [1.466,1.57])stroke([[a,.173],[a+.053,.085]],.045);
  stroke([[1.778,.192],[1.682,.07]],.051);
  stroke([[1.45,-.009],[1.816,.019]],.058);
  stroke([[1.692,.094],[1.711,-.286],[1.614,-.242]],.067);
  stroke([[1.486,-.05],[1.563,-.155]],.059);
  B(x+1.884*s,y-.043,z-.062*s,x+2.018*s,y-.001,z+.087*s,cinnabar);
  // Helmet crest, visor and crossed mask plates.
  function crest(...pts){
    const [a,b,c]=pts;
    if((b.x-a.x)*(c.z-a.z)<(b.z-a.z)*(c.x-a.x))pts.reverse();
    if(pts.length===3)tri(...pts,ebony);
    else quad(...pts,ebony);
  }
  for(const k of [-1,1]){
    const pt=(u,h)=>v(x+(-1.491+u*k)*s,y-.032,z+h*s);
    crest(pt(.19,.257),pt(.032,.094),pt(.146,.13));
    crest(pt(0,.18),pt(.078,.116),pt(.134,.001),pt(0,.071));
    crest(pt(.013,.014),pt(.134,.003),pt(.069,-.092));
    crest(pt(.051,-.088),pt(.092,-.029),pt(.246,-.251),pt(0,-.167));
    for(let i=0;i<3;i++)rod(pt(.244,-.061+.077*i),pt(.344,-.06+i*.072),.005,ebony,4);
  }
}
