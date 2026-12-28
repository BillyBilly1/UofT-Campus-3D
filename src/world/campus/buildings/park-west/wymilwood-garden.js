// The two boards are present at 220 and 223–225 s in the May 17 walk.
// The A-frame announces a future square. No prospective court has been
// substituted for the current lawn.
import { B, M, v, X, Y, Z, rod, quad, tri, place, letters, segment } from '../park-east/common.js';
import { scene } from '../../../../engine/geometry/context.js';
import { iron, lead, zinc, sides } from '../quad/core/joinery.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';
import { wood, oak, buff, pale, cut, old, copper, gold, sash, grille } from './wymilwood-stone.js';
import { shrubs } from './music-yard.js';
const sign=new M(0x12204c,.23),violet=new M(0x20243c,.23),paper=new M(0xe8e8e6,.27),
  trim=new M(0x9b876c,.0218),bark=new M(0x493529,.0218),ivy=new M(0x644631,.136),
  sun=new M(0x865538,.14),branch=new M(0x533c28,.19),garden=new M(0x67463c,.0213),
  gravel=new M(0x8d8074,.023),paving=new M(0xb3a895,.0214),peat=new M(0x614137,.023);
function seal(f,x,z,d,scale){
  const p=(a,b,h=0)=>f.at(x+a*scale,z+b*scale,d+h);
  // Tiny crest and outlined book on the university identification panel.
  for(const s of sides){
    quad(p(.006*s,.05),p(.078*s,.065),p(.075*s,.127),p(.006*s,.114),paper);
    tri(p(.072*s,.054),p(.019*s,.029),p(.003*s,-.052),paper);
    rod(p(.083*s,.14),p(.088*s,.164),.009*scale,paper,5);
    rod(p(.086*s,.169),p(.023*s,.203),.01*scale,paper,5);
    rod(p(.046*s,.134),p(.046*s,.183),.008*scale,paper,5);
  }
  rod(p(0,.119),p(0,.213),.011*scale,paper,5);
  rod(p(-.061,.14),p(.062,.14),.009*scale,paper,5);
}
function boards(){
  const f=segment([917.911,419.68],[917.878,417.806]),w=f.width;
  f.ledge(0,w,.321,2.245,-.139,-.029,lead);
  f.ledge(.024,w-.026,.308,2.247,-.038,.022,sign);
  for(const x of [.093,w-.094]){
    f.ledge(x-.061,x+.06,.104,2.178,-.229,-.075,iron);
    f.ledge(x-.149,x+.168,.107,.248,-.364,.054,gravel);
  }
  letters(f,'84',w-.257,1.921,.216,.203,.034,paper);
  letters(f,'QUEENS PARK',w-.406,1.793,.497,.058,.036,paper);
  rod(f.at(w-.418,1.857,.04),f.at(w-.411,1.875,.04),.005,paper,5);
  seal(f,.792,1.934,.039,.919);
  letters(f,'UNIVERSITY OF',.426,2.024,.52,.044,.037,paper);
  letters(f,'TORONTO',.43,1.899,.561,.099,.039,paper);
  letters(f,'FALCONER HALL',1.265,1.14,1.013,.112,.039,paper);
  letters(f,'FACULTY OF LAW',1.284,.937,.963,.087,.039,paper);
  // A folding board on two varnished legs, inclined 13° to the vertical.
  place(v(915.134,406.512),v(.944,-.329).unit(),()=>{
    const f=segment([0,.612],[0,-.612]);
    const a=scene.v.length;
    f.ledge(0,1.224,.142,2.298,-.046,.031,trim);
    f.ledge(.011,1.214,.152,2.286,.029,.052,violet);
    for(const [t,z,w,h] of [['FUTURE HOME OF',1.965,.732,.063],['HOWARD LEVITT',1.747,1.038,.105],
      ['FAMILY SQUARE',1.591,1.064,.11],['AT FALCONER HALL',1.369,.879,.064],
      ['HENRY N.R. JACKMAN',.906,.602,.035],['FACULTY OF LAW',.854,.577,.036],
      ['UNIVERSITY OF TORONTO',.802,.631,.037]])letters(f,t,z>1?.612:.639,z,w,h,.067,paper);
    seal(f,1.017,.825,.066,.522);
    for(const x of [.063,1.166])for(const z of [.771,2.24])rod(f.at(x,z,.05),f.at(x,z,.069),.014,zinc,7);
    const rad=.249,cs=Math.cos(rad),sn=Math.sin(rad);
    const tilt=p=>v(p.x*cs-p.z*sn,p.y,p.z*cs+p.x*sn);
    for(let i=a;i<scene.v.length;i++){
      const p=scene.v[i];p.p=tilt(p.p);p.n=tilt(p.n);
    }
    const u=v(-2.261*sn,0,2.262*cs);
    boxSection(u,v(-1.197,0,.147),.055,1.237,trim);
    for(const s of sides){
      const dx=v(0,.572*s);
      rod(u.add(dx),v(-1.237,.572*s,.151),.022,wood,6);
      rod(v(-.299,.577*s,1.076),v(-.957,.577*s,1.072),.012,lead,6);
    }
    rod(v(u.x,-.588,u.z),v(u.x,.589,u.z),.038,lead,8);
  });
}
function spur(fine){
  if(!fine){
    tri(v(-.046,0,0),v(.05,.012,.023),v(.039,.017,.105),ivy);
    return;
  }
  for(const s of sides){
    const x=.05*s;
    const p=v(x+.006,.04,.034),q=v(x*1.4,.021,.093);
    rod(v(0,0,0),p,.005,bark,4);
    tri(p,v(.022*s,.034,.075),q,ivy);
    tri(p,q,v(x*1.791,.049,.061),sun);
    tri(p,v(x*1.792,.046,.067),v(x*1.914,0,.025),ivy);
  }
}
// Climbing stems on the north end stack and the north cheek of the
// principal gable are visible even in the leaf-off survey. Keep the
// returns away from the casements, and root them at the brick plinth.
function stems(f,segments,d){
  for(const knots of segments){
    for(let j=1;j<knots.length;j++){
      const p=i=>f.at(knots[i][0],knots[i][1],d+(i%2?.025:0));
      const a=p(j-1),b=p(j),t=b.sub(a);
      rod(a,b,.015,branch,5,.012);
      const n=Math.ceil(t.len()/.331);
      for(let i=0;i<n;i++){
        const x=a.add(t.scale((i+.12)/n)),s=i%2===0?-1:1;
        const q=x.add(f.u.scale(s*.152)).add(Z.scale(.183));
        rod(x,q,.007,bark,4,.003);
        fit(spur,q,Math.atan2(f.u.y,f.u.x),.931,.978,28);
        fit(spur,x.add(q.sub(x).scale(.58)),Math.atan2(f.u.y,f.u.x),1.027,.93,26);
      }
    }
  }
}
export function growth(){
  stems(segment([906.969,409.259],[906.911,401.65]),[
    [[.354,.28],[.437,1.764],[.206,3.695],[.363,5.176],[.146,6.236],[.437,7.926],[.131,9.312],[.506,9.73]],
    [[.362,5.173],[.773,5.618],[.851,6.421],[.648,6.882],[.857,7.481],[1.12,7.821]],
    [[.334,7.447],[.482,8.21],[1.279,8.374],[1.213,8.956],[1.635,9.27],[1.9,10.053]]],.192);
  stems(segment([902.151,423.797],[903.782,423.797]),[
    [[.36,.316],[.262,1.914],[.371,3.026],[.213,4.152],[.375,5.672],[.363,7.16],[.633,8.602],[.372,10.223],[.543,11.811],[.343,13.161],[.519,14.423]],
    [[.35,3.104],[.867,3.378],[.96,4.18],[.783,4.606],[1.041,5.304],[1.121,6.113],[1.278,6.748],[1.43,7.791],[1.242,9.118]],
    [[.377,5.692],[.052,5.872],[-.204,6.74],[-.145,7.597],[.126,8.428]]],.423);
}
export function frontGarden(){
  boards();growth();
  for(const [a,b,n] of [[396.71,413.93,6],[416.92,422.89,2]]){
    const pitch=(b-a)/n;
    for(let i=0;i<n;i++){
      const l=a+i*pitch+.047,r=l+pitch-.101;
      for(const z of [.412,1.017])rod(v(916.48,l,z),v(916.48,r,z),.019,iron,7);
      for(const y of [l,r])rod(v(916.48,y,.413),v(916.48,y,1.021),.018,iron,6);
      for(const y of [l+.274,r-.283]) {
        rod(v(916.48,y,.102),v(916.48,y,.436),.021,iron,6);
        B(916.442,y-.046,.123,916.522,y+.041,.204,lead);
      }
    }
  }
  for(const [x,u] of [[907.879,912.762],[912.779,916.331],[916.344,918.736]]){
    B(x,414.309,.076,u,416.583,.181,paving);
    const n=Math.round((u-x)/1.035);
    for(let j=1;j<n;j++)B(x+(u-x)*j/n,414.314,.179,x+(u-x)*j/n+.011,416.571,.184,gravel);
    B(x,415.439,.176,u,415.448,.184,gravel);
  }
  for(const [a,b] of [[402.397,409.337],[417.479,423.21]]){
    const x=a>415?906.234:909.039;
    B(x-.31,a,.073,x+.694,b,.186,peat);
    place(v(x,a),Y,()=>shrubs(.121,b-a-.026,-.077,.161,a>415?1.285:1.083));
  }
  for(let y=397;y<422;y+=1.32){
    if(y>413&&y<417.52)continue;
    B(909.478,y,.143,909.711,y+1.296,.295,cut);
  }
}
