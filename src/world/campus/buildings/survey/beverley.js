// West side of Beverley, behind the Cawthra grounds. The city rings group
// pairs of houses. Door and sash details are inferred from the adjoining
// streets. The 2024 leaf-off image shows the two distinct rear extensions,
// the little east porch and red hipped roof at 230, not a third storey.
import {group,segment,M,v,B,plate,reveal,bronze,letters,rod,tri,quad,metal} from '../park-east/common.js';
import { hip, grey, tar, vent } from '../quad/west/fabric.js';
const red=new M(0x914636,.0215),buff=new M(0xb59465,.0215),clay=new M(0x9c5e46,.0215);
const redRoof=new M(0x87483f,grey.g),umber=new M(0x695047,grey.g),cream=new M(0xdaced0,.0218);
const greyStone=new M(0xa89381,.0216),iron=new M(0x323236,.36),fir=new M(0x344849,.31);
const east = (x,y,t) => segment([x,y],[x,t]);
const lots=[
  [141033,6.69,465.67,-485.94,484.61,-475.37],
  [140978,9.56,460.93,-503.36,480.05,-490.12],
  [140984,10.41,459.77,-518.81,480.26,-504.56],
];
export const beverleyLots=new Set(lots.map(r=>r[0]));
export function beverleyRoof(a,b,c,z) {
  return lots.some(([,h,l,d,r,t])=>Math.abs(z-h)<.002&&[a,b,c].every(p=>p.x>=l&&p.x<=r&&p.y>=d&&p.y<=t));
}
function windows(f,eaves,wall,lights){
  let left=0;
  for(const [x,r,number] of lights){
    const l=x-r,b=x+r;
    if(l<left||b>f.width+.001)throw Error('Beverley overlap '+x+' '+f.width);
    f.panel(left,l,-.19,eaves,0,wall);
    let bottom=-.19;
    for(let k=0;k<2;k++){
      const door=number&&k===0;
      const z=k?eaves-2.471:door?.136:.887,h=k?eaves-.594:door?2.827:2.739;
      f.panel(l,b,bottom,z,0,wall);
      reveal(f,l,b,z,h,{frame:door?fir:cream,plane:door?-.346:-.173,
        depth:1.093,divisions:r>.68?2:1,transom:door?.833:.512});
      f.ledge(l-.094,b+.094,h,h+.158,-.102,.102,greyStone);
      f.ledge(l-.129,b+.129,z-.11,z-.009,-.056,.134,cream);
      for(const p of [l,b])f.ledge(p-.052,p+.053,z,h,-.182,.045,k?greyStone:cream);
      if(door){
        f.ledge(l+.032,b-.032,z+.068,z+.879,-.352,-.303,fir);
        f.ledge(l-.248,b+.248,h+.167,h+.314,-.17,.873,iron);
        letters(f,String(number),x,h+.02,.422,.128,.124,bronze);
        rod(f.at(l+.171,.949,-.255),f.at(l+.171,1.276,-.255),.026,cream,6);
      }
      bottom=h;
    }
    f.panel(l,b,bottom,eaves,0,wall);
    left=b;
  }
  f.panel(left,f.width,-.19,eaves,0,wall);
  f.ledge(-.036,f.width+.036,eaves-.238,eaves-.146,-.026,.141,greyStone);
  f.ledge(-.091,f.width+.091,eaves-.124,eaves+.023,-.031,.212,cream);
  for(let t=.154;t<f.width-.111;t+=.517)f.ledge(t-.046,t+.046,eaves-.328,eaves-.062,-.023,.168,cream);
}
function chimney(x,y,z){
  B(x-.371,y-.282,5.818,x+.372,y+.281,z,red);
  B(x-.428,y-.332,z-.164,x+.427,y+.332,z,greyStone);
  for(const s of [-1,1])B(x+s*.164-.091,y-.097,z,x+s*.164+.085,y+.115,z+.186,iron);
}
function projecting(x,y,t,z,peak,wall,slate) {
  const w=y-t,c=(y+t)/2;
  const pts=[[x-1.16,y],[x-.324,y],[x,y-.336],[x,t+.326],[x-.339,t],[x-1.146,t]];
  pts.slice(1).forEach((b,i)=>{
    const f=segment(pts[i],b);
    windows(f,z,wall,i===2?[[f.width/2,.793]]:[]);
  });
  plate(pts,z,slate);
  const a=v(x+.156,y+.121,z),b=v(x+.156,t-.121,z),p=v(x+.156,c,peak);
  tri(b,a,p,wall); // outward +X
  for(const q of [a,b]){
    const h=v(x-6.102,q.y,q.z),u=v(x-6.102,c,peak);
    if(q===a)quad(q,p,u,h,slate);else quad(q,h,u,p,slate);
    rod(q,p,.089,cream,7);
    rod(q,h,.063,iron,6);
  }
  const panel=east(x+.175,y,t);
  const mid=w*.5;
  panel.ledge(mid-.224,mid+.224,z+.291,z+.993,-.028,.039,iron);
  for(let j=0;j<7;j++)panel.ledge(mid-.212,mid+.212,z+.328+j*.094,z+.354+j*.094,.026,.09,cream);
}
function number230(){
  const a=[465.81,-475.39],b=[481.62,-475.575],c=[481.55,-485.91],d=[465.69,-485.72];
  windows(segment(a,b),5.889,clay,[[2.86,.578],[6.188,.596],[11.649,.601]]);
  windows(segment(c,d),5.889,clay,[[2.163,.649],[5.218,.719],[10.119,.521],[13.446,.529]]);
  windows(segment(d,a),5.889,buff,[[1.969,.671],[5.443,.539],[8.136,.477]]);
  windows(segment(b,c),5.889,clay,[[1.403,.507],[4.202,.531,230],[7.353,.783],[9.132,.497]]);
  hip(465.443,481.874,-486.164,-475.14,5.89,7.694,470.401,477.51,-480.647,-480.647,redRoof);
  const deck=segment([484.561,-475.61],[484.51,-481.329]);
  deck.ledge(0,deck.width,.034,.144,-3.112,.043,greyStone);
  deck.ledge(-.149,deck.width+.149,3.11,3.303,-3.241,.181,redRoof);
  for(const t of [.102,2.804,deck.width-.102]){
    deck.ledge(t-.081,t+.082,.132,3.193,-.193,.012,cream);
    deck.ledge(t-.136,t+.134,.128,.682,-.242,.079,red);
  }
  for(let j=0;j<=14;j++)deck.ledge(.121+j*.184,.148+j*.184,.112,1.073,-.079,-.018,iron);
  deck.ledge(.092,2.886,1.039,1.109,-.101,.018,iron);
  chimney(476.57,-484.154,7.638);chimney(469.224,-484.636,7.281);
  for(let k=0;k<15;k++)B(465.421-k*.289,-479.518,3.105-k*.195,465.743-k*.289,-478.38,3.224-k*.195,iron);
  B(465.377,-479.518,-.069,465.814,-478.381,3.227,iron);
  for(const y of [-479.508,-478.433])rod(v(465.612,y,4.08),v(461.39,y,1.229),.039,iron,7);
}
function pair226(){
  const z=6.423;
  windows(segment([466.933,-490.21],[478.723,-490.15]),z,buff,[[2.126,.571],[6.333,.539]]);
  windows(segment([478.785,-503.29],[467.07,-503.33]),z,red,[[2.545,.55],[6.734,.65],[9.631,.473]]);
  windows(east(478.765,-490.15,-490.84),z,buff,[]);
  windows(east(478.908,-494.69,-498.73),z,red,[[.943,.543,228],[3.011,.539,226]]);
  windows(east(478.772,-502.52,-503.29),z,red,[]);
  projecting(479.706,-490.84,-494.69,z,8.583,buff,umber);
  projecting(480.016,-498.73,-502.52,z,8.911,red,umber);
  windows(segment([467.07,-503.33],[466.933,-490.21]),z,clay,[[2.336,.518],[6.415,.546],[10.97,.574]]);
  hip(466.814,478.96,-503.537,-490.016,z,9.56,470.618,470.618,-500.451,-493.139,umber);
  // Narrow flat utility roof abuts the lower gabled kitchen extension.
  for(const [lo,hi,h] of [[-496.321,-490.21,5.641],[-502.49,-496.321,5.968]]){
    windows(segment([460.972,lo],[460.972,hi]),h,clay,[[1.421,.601],[4.49,.511]]);
    const a=hi> -493?[460.972,hi]:[467.14,lo],b=hi> -493?[467.14,hi]:[460.972,lo];
    windows(segment(a,b),h,red,[[2.747,.576]]);
    if(hi> -493)B(460.784,lo,h-.061,467.165,hi+.087,h+.116,cream);
    else hip(460.81,467.251,lo-.114,hi,h,7.589,463.923,467.251,lo+3.05,lo+3.05,umber);
  }
  chimney(466.971,-501.89,7.97);
  vent(469.13,-494.491,8.611,.932);
}
function pair222(){
  const z=6.883;
  projecting(480.014,-505.82,-510.26,z,9.61,clay,grey);
  projecting(480.23,-513.01,-517.72,z,9.871,red,grey);
  windows(east(478.82,-510.26,-513.01),z,buff,[[.686,.511,224],[2.067,.509,222]]);
  windows(segment([463.25,-504.6],[470.1,-504.6]),z,buff,[[2.262,.551],[4.83,.578]]);
  windows(segment([470.1,-504.6],[470.1,-505.82]),z,buff,[]);
  windows(segment([470.1,-505.82],[478.862,-505.82]),z,clay,[[1.98,.541],[5.816,.466]]);
  windows(segment([478.978,-517.72],[469.58,-517.73]),z,red,[[2.739,.594],[6.319,.561]]);
  windows(segment([469.58,-517.73],[469.58,-518.77]),z,red,[]);
  windows(segment([469.58,-518.77],[463.2,-518.78]),z,red,[[2.326,.557],[4.437,.574]]);
  windows(segment([463.2,-518.78],[463.25,-504.6]),z,clay,[[1.936,.494],[11.648,.565]]);
  hip(463.022,479.044,-517.893,-505.641,z,10.41,466.336,474.619,-511.722,-511.722,grey);
  B(463.06,-518.918,z-.061,469.641,-517.748,z+.131,tar);
  B(463.031,-505.804,z-.036,470.243,-504.483,z+.115,tar);
  windows(segment([459.81,-514.13],[459.83,-509.36]),5.882,red,[[1.149,.524],[3.562,.562]]);
  for(const [a,b] of [[[463.21,-514.13],[459.81,-514.13]],[[459.83,-509.36],[463.23,-509.36]]])windows(segment(a,b),5.882,red,[]);
  hip(459.614,463.348,-514.226,-509.183,5.865,7.535,461.493,463.348,-511.745,-511.745,grey);
  chimney(473.09,-517.096,8.38);chimney(472.56,-506.658,8.553);
}
export function beverley(){
  group('贝弗利街230号 · 230 Beverley and rear steel escape');number230();
  group('贝弗利街226与228号 · 226–228 Beverley with stepped rear kitchens');pair226();
  group('贝弗利街222与224号 · 222–224 Beverley, twin gables and garden bay');pair222();
}
