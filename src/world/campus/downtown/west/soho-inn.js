// 3 Soho. The film from the west at 43.4, 44.1 and 77.2 seconds
// separates the broad second-level arch from the three blind heads and
// tall, straight attic openings. Leaf and frame details beneath the
// canopy of the street tree have lower confidence.
import {ShapeUtils,Vector2} from 'three';
import {M,B,v,X,Y,Z,pi,tau,rod,rodZ,tri,quad,panel,beam,tube,frame,
  span,place,div,rainpipe,flasher,ash,lead,iron,black,brass,snow,zinc,sill,
  oak,ivory,alloy,lamp,walnut,highGlass} from './craft.js';
import {archedHead,sash,cavity,paleBrick,smoked,ink,leadCap} from './queen-joinery.js';
const brick=new M(0x8c473b,.0215),red=new M(0x97513d,.0215),
  redHead=new M(0x874233,.0215),dark=new M(0x66312e,.0215),
  mortar=new M(0x937462,.0214),buff=new M(0xc4af91,.0215),
  stone=new M(0xaf9073,.0212),concrete=new M(0xa19789,.0214),
  head=new M(0xad7c60,.0212),wear=new M(0xd8c3a5,.0212),
  timber=new M(0x34282a,.0218),seal=new M(0x2e292b,.37),
  shadow=new M(0x281e22,.37912),blind=new M(0x867b72,.0218),
  darkGlass=new M(0x75818b,-8),glass=new M(0x9bafb9,-7),
  sillLead=new M(0x4d4540,.432),paper=new M(0xd5d2ca,.0213),
  membrane=new M(0xbeb8af,.0213),oxide=new M(0x756b5b,.0213),
  brickCap=new M(0xa5755c,.0215),terracotta=new M(0x974539,.0212);

function cornice(w){
  for(let [z,h,r,m]of [[.116,.412,.103,concrete],[3.966,4.042,.083,dark],
    [4.031,4.15,.149,timber],[4.137,4.224,.129,brickCap],[7.708,7.834,.051,brickCap],
    [7.824,7.918,.106,head],[7.912,7.991,.142,sillLead],[12.394,12.517,.067,buff],
    [12.501,12.592,.116,wear],[12.581,12.684,.174,sillLead]]){
    B(-.036,-r-.013,z,w+.018,.268,h,m);
  }
  for(let x of [.173,w-.169]){
    const a=x-.157,b=x+.149;
    for(let [z,h,m]of [[.274,3.61,buff],[3.603,4.141,red],[4.13,7.378,buff],
      [7.37,7.909,red],[7.89,10.664,buff],[10.649,11.167,red],[11.15,12.557,buff]]){
      B(a,m===red?-.113:-.092,z,b,.213,h,m);
      if(m===red){
        for(let j=1;j<5;j++){
          const t=div(j,5,z,h);
          B(a-.038,-.142,t,b+.039,.226,t+.049,j%2?dark:brick);
        }
      }else{
        for(let j=0,n=Math.floor((h-z)/.108);j<n;j++){
          const t=div(j,n,z,h);
          const s=x<1?1:-1;
          B(a+s*(j%2?.047:.026),-.102,t,b+s*(j%2?.047:.026),.101,t+.094,j%5?buff:head);
        }
      }
    }
  }
}
function doors(w){
  const centre=4.033,r=.683,z=2.499;
  const rows=[[2.531,.514,1.891],[centre,r,z],[5.553,.477,1.914]];
  let left=-.022;
  for(let j=0;j<rows.length;j++){
    const [x,b,h]=rows[j],l=x-b,u=x+b;
    B(left,.007,.131,l,.447,4.186,brick);
    if(j===1){
      B(l,.004,.091,u,.724,.271,concrete);
      frame(l,u,.078,.249,z+.073,.077,.127,timber);
      B(l+.047,.123,.263,u-.053,.232,z,seal);
      frame(l+.167,u-.163,.113,.413,1.116,.043,.05,sillLead);
      frame(l+.162,u-.17,.114,1.246,2.31,.041,.06,sillLead);
      B(u-.247,.081,1.076,u-.159,.124,1.223,sillLead);
      rod(v(u-.213,.105,1.174),v(u-.213,.034,1.174),.043,zinc,7);
      archedHead(x,r,h,.699,.227,4.184,.351,brick,head,19,seal);
      for(let s of [-1,1]){
        const t=x+s*(r+.109);
        B(t-.12,-.067,.277,t+.126,.149,z+.026,head);
        B(t-.129,-.093,z-.133,t+.128,.173,z+.05,stone);
      }
    }else{
      B(l,.008,.137,u,.319,.641,red);
      B(l,.007,h,u,.337,4.189,brick);
      B(l-.078,-.037,h,u+.071,.205,h+.211,stone);
      B(l-.088,-.103,.565,u+.097,.233,.653,sillLead);
      sash(x,.641,h,2*b,timber,1,.72,darkGlass,.115,shadow);
      for(let k=0;k<8;k++){
        const a=div(k,8,l+.093,u-.094);
        B(a-.012,.037,.643,a+.013,.074,h-.029,black);
      }
    }
    left=u;
  }
  B(left,.007,.131,w,.444,4.185,brick);
  B(3.012,-.109,.416,3.202,.052,2.001,iron);
  B(3.032,-.146,1.502,3.187,-.097,1.765,lead);
}
function greatWindow(w){
  const x=4.128,r=1.955,a=x-r,b=x+r,z=4.246,spring=5.664,rise=1.357;
  B(-.022,.005,4.072,a,.363,7.9,red);
  B(b,.004,4.089,w,.366,7.904,brick);
  B(a,.003,4.08,b,.348,z,redHead);
  archedHead(x,r,spring,rise,.236,7.872,.356,brick,head,31,glass);
  cavity(a,b,z,7.229,1.914,shadow,timber,concrete);
  frame(a,b,.084,z,spring+.047,.074,.132,timber);
  const n=5;
  for(let j=0;j<n;j++){
    const l=div(j,n,a+.062,b-.064),u=div(j+1,n,a+.062,b-.064),c=.5*(l+u);
    const height=t=>spring+rise*Math.sqrt(Math.max(0,1-((t-x)/r)**2));
    sash(c,z+.052,spring-.024,u-l,seal,1,.81,darkGlass,.143,j%2?smoked:shadow);
    if(j){
      B(l-.049,.048,z,l+.053,.147,height(l),seal);
      B(l-.019,.036,z+.014,l+.021,.061,height(l)-.044,timber);
    }
    for(let q of [z+.064,spring-.131])B(l-.079,.029,q,l+.079,.124,q+.109,sillLead);
    if(j%2)B(l+.047,.288,z+.042,l+.179,.342,spring-.061,blind);
    for(let k=0;k<3;k++){
      const g=div(k,3,l,u),h=div(k+1,3,l,u);
      beam(v(g,.075,height(g)),v(h,.075,height(h)),.119,.066,timber,Y);
    }
  }
  for(let t of [a-.101,b+.113]){
    B(t-.099,-.05,z-.123,t+.099,.202,spring,head);
    B(t-.13,-.081,spring-.152,t+.143,.161,spring+.011,stone);
  }
  B(a-.181,-.162,4.124,b+.198,.227,z+.029,timber);
  B(a-.236,-.187,4.087,b+.258,.217,4.163,sillLead);
  for(let i=0;i<23;i++){
    const theta=t=>pi*t/23;
    const p=t=>v(x-(r+.307)*Math.cos(theta(t)),-.008,spring+(rise+.287)*Math.sin(theta(t)));
    beam(p(i+.043),p(i+.956),.032,.085,i%2?redHead:dark,Y);
  }
  // Shallow diamond inlay above the arch, between the cornice courses.
  for(let i=0;i<11;i++){
    const c=v(x+(i-5)*.272,-.026,7.59);
    quad(c.sub(X.scale(.093)),c.sub(Z.scale(.081)),c.add(X.scale(.091)),c.add(Z.scale(.081)),head);
  }
}
function attic(w){
  const a=[1.562,3.744,5.891],r=.573,z=8.056,h=10.737;
  let end=0;
  for(let [i,x]of a.entries()){
    const l=x-r,u=x+r;
    B(end,.004,7.809,l,.373,11.347,brick);
    B(end,.003,11.334,l,.374,12.499,buff);
    B(l,.006,7.865,u,.344,z,brick);
    sash(x,z,h,r*2,timber,1,.478,i===2?glass:darkGlass,.117,smoked);
    B(l+.073,.316,z+.064,l+.193,.388,h-.07,blind);
    B(l-.092,-.117,z-.078,u+.093,.157,z+.027,stone);
    B(l-.146,-.102,h-.014,u+.154,.193,h+.207,head);
    archedHead(x,r,h+.218,.651,.232,12.462,.315,buff,brickCap,17,dark);
    for(let s of [-1,1]){
      const k=x+s*(r+.109);
      B(k-.108,-.048,h+.014,k+.107,.156,h+.314,head);
      B(k-.12,-.054,h+.259,k+.117,.137,h+.359,brickCap);
    }
    B(x-.067,-.099,h+.748,x+.071,.157,h+1.138,stone);
    end=u;
  }
  B(end,.006,7.81,w,.359,11.347,red);B(end,.005,11.334,w,.359,12.488,buff);
}
export function northFront(w){
  doors(w);greatWindow(w);attic(w);cornice(w);
  rainpipe(.548,-.076,.289,11.347,.044,sillLead,black);
}
export function innRoof(p){
  // Ontario 2023, MP128 plane 8 with the 2021 outline. The 4.5 m laser
  // buffer confirms the strip east of x418.99 and the chimney centres.
  const height=(x,y)=>11.9871+.005155*(x-414.8)-.04898*(y+1404.5047);
  const top=p.map(([x,y])=>v(x,y,height(x,y)));
  for(let [a,b,c]of ShapeUtils.triangulateShape(p.map(([x,y])=>new Vector2(x,y)),[]))
    tri(top[a],top[b],top[c],paper);
  for(let i=0;i<p.length;i++){
    const a=top[i],b=top[(i+1)%top.length];
    const back=i===6?v(.054,0):v();
    quad(v(a.x,a.y,11.59).add(back),v(b.x,b.y,11.59).add(back),b.add(back),a.add(back),red);
    const d=i===5?.176:i===6?.569:.454;
    const c=b.add(Z.scale(d)),t=a.add(Z.scale(d));
    beam(a.add(Z.scale(.5*d)),b.add(Z.scale(.5*d)),d+.021,.293,red,Z);
    beam(c,t,.104,.336,leadCap,Z);
    beam(c.sub(Z.scale(.123)),t.sub(Z.scale(.123)),.074,.308,brickCap,Z);
  }
  for(let j=0;j<12;j++){
    const x=410.619+j*.923;
    const a=v(x,-1400.802,height(x,-1400.802)+.003);
    const y=x>417.224?-1406.501:-1407.754;
    beam(a,v(x,y,height(x,y)+.005),.011,.022,membrane,Z);
  }
  B(415.318,-1405.857,11.832,416.397,-1404.827,12.204,oxide);
  B(415.258,-1405.923,12.154,416.454,-1404.771,12.241,sillLead);
  B(415.316,-1405.864,12.22,416.387,-1404.838,12.266,membrane);
  for(let [x,y,h]of [[411.884,-1403.348,.216],[418.056,-1404.312,.181],[420.17,-1404.003,.222]])
    flasher(x,y,height(x,y)-.009,height(x,y)+h,.055,tinPlate);
  B(410.223,-1408.794,10.298,417.792,-1407.843,12.599,red);
  B(410.187,-1408.823,12.555,417.827,-1407.816,12.672,brickCap);
  B(411.252,-1408.852,12.418,413.036,-1408.093,13.121,redHead);
  B(411.638,-1408.887,12.917,413.052,-1408.136,13.441,red);
  B(411.589,-1408.947,13.406,413.096,-1408.084,13.531,brickCap);
  for(let [x,y] of [[412.387,-1408.67],[412.796,-1408.493]]){
    rodZ(x,y,13.511,14.234,.121,terracotta,10,.104);
    rodZ(x,y,14.195,14.281,.124,redHead,10);
    rodZ(x,y,14.277,14.293,.093,black,10);
  }
  B(417.17,-1407.351,11.865,417.903,-1406.631,13.392,brick);
  B(417.132,-1407.381,13.373,417.934,-1406.583,13.489,sillLead);
  rodZ(417.551,-1406.968,13.479,13.589,.209,zinc,9);
  // A blue, white and red painted return is visible behind the mansard.
  // Use broad original strokes, omitting the undeciphered tag lettering.
  for(let [i,x] of [410.437,411.113,411.927,412.687,413.547,414.349,415.193].entries()){
    const a=v(x,-1408.823,10.563+.221*(i%2)),b=v(x+.476,-1408.834,11.321+.216*(i%3)),c=v(x+.168,-1408.814,12.136-.137*(i%3));
    for(let [p,q]of [[a,b],[b,c]]){
      beam(p,q,.027,.474,wear,Y);
      beam(p.sub(Y.scale(.021)),q.sub(Y.scale(.021)),.028,.309,indigo,Y);
    }
  }
}
const tinPlate=new M(0xb1ada7,.412),indigo=new M(0x24364c,.0219);

