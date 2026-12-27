// Street-level state in May 2026. Structural face axes are OSM 1384489351.
// Each corner is carried from two major columns. Each brace crosses six floors.
import { B, M, X, Y, Z, v, pair, place, group, panel, quad, rod, face, perimeter, rect,
  crown, sign, iron, sand, buff, pale, copper, glazing, black, zinc, snow, charcoal, bronze, ash, glowing, lights,
  ribbon, condenser, vitrine, oak, brass, ruby, smoke, lead, rail, lamp, stone } from './fittings.js';
const titanium=new M(0xd4cabb,.47), tint=new M(0x6e8597,-7), 
  seal=new M(0x24282e,.31), dark=new M(0x233445,.38), foil=new M(0xdce6eb,.439),
  safety=new M(0xef6829,.327), net=new M(0x526d82,.337);
function brace(x,z,u,h){
  const a=v(x,-.663,z),b=v(u,-.663,h),d=b.sub(a).unit(),normal=v(d.z,0,-d.x).scale(.448);
  const points=[a.sub(normal),a.add(normal),b.add(normal),b.sub(normal)];
  quad(...points,titanium);
  for(const s of pair){
    const p=a.add(normal.scale(s)),q=b.add(normal.scale(s));
    quad(p,q,q.add(Y.scale(.627)),p.add(Y.scale(.627)),s>0?foil:zinc);
    for(let i=1;i<8;i++){
      const t=p.add(q.sub(p).scale(i/8));
      face(t.sub(Y.scale(.01)),normal.scale(-s),d.scale(.036),zinc);
    }
  }
}
function steel(w,i){
  // Glazed base is still unoccupied. Retain liner, structure, temporary film and raw soffits.
  panel(0,w,4.91,.1,13.77,smoke);
  panel(0,w,.146,.21,13.77,glazing());
  for(let j=0;j<=10;j++) {
    const u=j*w/10;
    B(u-.062,-.025,.12,u+.062,.368,13.81,iron);
    if(j%3===2)B(u-1.32,1.98,.169,u+.93,2.3,11.43,sand);
  }
  if(i===2)B(11.23,-.13,.134,19.61,.29,13.74,snow);
  const base=13.79, step=3.383, top=base+step*80;
  for(let j=0;j<=20;j++) {
    const a=j*w/20;
    B(a-.033,.09,base,a+.033,.21,top,seal);
  }
  for(let k=0;k<80;k++){
    const z=base+k*step,h=z+step,mechanical=[15,31,47,63,78,79].includes(k);
    B(-.1,-.09,z,w+.09,1.049,z+(mechanical?.341:.218),mechanical?ash:seal);
    panel(0,w,2.33,z,h,mechanical?iron:dark);
    if(mechanical){
      for(let j=0;j<7;j++)B(j*w/7-.17,.48,z,j*w/7+.17,1.22,h,titanium);
      for(let j=0;j<9;j++)panel(w*.347,w*.653,.174,z+.341+j*.321,z+.474+j*.321,zinc);
      B(-.17,-.21,h-.196,w+.17,.84,h,titanium);
    }else{
      panel(0,w,.149,z+.21,h,tint);
      panel(0,w,.142,z+.21,z+.473,smoke);
      for(let j=0;j<4;j++)if((i*73+j*17+k*19)%5===2)
        panel(j*w/4,j*w/4+w*.19,1.54,h-1.12,h-.236,lead);
    }
  }
  for(const s of pair) {
    const x=w*.5+s*w*.229,u=s<0?.457:w-.457;
    B(x-.612,-.782,.132,x+.612,.963,top+.119,titanium);
    B(x-.369,-.803,.21,x+.369,-.769,top,foil);
    for(let j=0;j<80;j+=2)panel(x-.568,x+.568,-.823,base+j*step,base+j*step+.031,zinc);
    for(let j=0;j<12;j++){
      const k=Math.floor(j/3)*20+j%3*6;
      brace(j%2?u:x,base+k*step,j%2?x:u,base+(k+6)*step);
    }
    B(x-.391,-.514,top,x+.391,.522,307.85,titanium);
  }
  B(-.31,-.912,base-.504,w+.31,.703,base+.08,titanium);
  // Open crown and remaining rail climbing screens.
  const deck=top+(308.34-top)*.43;
  for(let n=0;n<3;n++){
    const z=[top,deck,299.56][n],h=[deck,299.56,308.34][n];
    B(0,-.113,z,w,.681,z+.321,lead);
    for(let j=0;j<8;j++){
      const x=w*j/8;
      B(x-.14,.14,z,x+.14,.53,h,zinc);
      if((j*7+i+n*3)%5<2)panel(x,x+w/8,.22,z+.25,h,glazing(-7));
      else rod(v(x,.23,z+.17),v(x+w/8,.23,h),.096,iron,4);
    }
  }
  if(i!==1){
    const width=i===3?17:22;
    const l=(w-width)/2;
    B(l,-1.49,283.9,l+width,-.863,303.15,net);
    for(let j=0;j<=8;j++)B(l+j*width/8-.086,-1.65,283.72,l+j*width/8+.086,-1.4,303.27,zinc);
    for(let j=0;j<=5;j++)B(l,-1.63,283.91+j*3.81,l+width,-1.451,284.08+j*3.81,foil);
  }
}
function walkway(w,offset){
  // Red plywood valance above a sidewalk shed, wire barrier and scaffold posts.
  B(0,-offset,3.192,w,.281,3.47,iron);
  B(0,-offset-.07,3.371,w,-offset+.14,4.64,ruby);
  B(0,-offset-.088,4.622,w,-offset+.184,4.713,iron);
  const n=Math.round(w/2.79);
  for(let j=0;j<=n;j++){
    const x=j*w/n;
    rod(v(x,-offset+.218,.153),v(x,-offset+.218,3.244),.063,iron,7);
    B(x-.184,-offset+.052,.148,x+.184,-offset+.387,.245,zinc);
    B(x-.085,-offset+.126,2.89,x+.085,.12,3.19,iron);
    if(j<n){
      B(x+.036,-.33,.111,x+w/n,-.163,2.88,black);
      B(x+.186,-offset+.824,3.135,x+w/n-.18,-offset+.917,3.188,lamp);
      if(j%2===0)sign('TRIDEL',x+w/n*.5,-offset-.113,3.801,2.01,.391,glowing);
      if(j%5===1)sign('ONE BLOOR WEST',x+w/n*1.87,-.376,1.53,5.81,.403,snow);
      if(j%5===0){
        B(x+.24,-.374,.872,x+.83,-.334,1.849,snow);
        B(x+.243,-.382,1.624,x+.831,-.371,1.838,safety);
        for(let k=0;k<5;k++)panel(x+.3,x+.76,-.39,1.09+k*.069,1.112+k*.069,iron);
      }
    }
  }
}
export function oneWest(){
  group('央街施工塔 · One Bloor West / eight-column exoskeleton');
  const p=rect(1510.47,581.04,1541.36,611.78);
  perimeter(p,steel);
  B(1510.47,581.04,13.33,1541.36,611.78,13.767,ash);
  for(const h of [64.52,118.66,172.78,226.91,284.38,308.39])B(1510.5,581.1,h,1541.3,611.7,h+.21,lead);
  B(1517.84,588.43,283.911,1533.18,603.41,307.9,ash);
  B(1510.98,556.17,.123,1545.21,578.21,41.09,iron);
  B(1518.34,577.734,.13,1533.85,581.461,41.089,lead);
  for(let j=0;j<53;j++)B(1510.72,556.06,4.018+j*.697,1545.37,578.48,4.23+j*.697,zinc);
  for(const x of [1508.2,1543.85]) {
    for(const d of pair)B(x+d*.9-.073,594.53,.24,x+d*.9+.073,595.16,309.91,safety);
    for(let j=0;j<85;j++) {
      const z=j*3.593+.31;
      B(x-.94,594.37,z,x+.94,595.16,z+.079,iron);
      rod(v(x-.89,594.61,z),v(x+.89,594.61,z+3.59),.064,zinc,4);
    }
    B(x-1.19,593.81,238,x+1.21,595.63,241.41,safety);
  }
  group('央街施工棚 · Tridel sidewalk shed and temporary enclosure');
  place(v(1545.26,613.91),X.scale(-1),()=>walkway(39.57,1.837));
  place(v(1545.26,556.18),Y,()=>walkway(57.73,1.674));
  // East return of the Bloor hoarding around the covered junction.
  B(1545.22,613.902,3.37,1547.01,615.821,4.64,ruby);
  B(1540.97,581.1,.113,1545.27,613.91,3.161,iron);
  B(1505.72,611.53,.112,1545.26,613.91,3.164,iron);
  B(1505.51,587.12,.11,1510.64,606.43,3.55,lead);
}
export function balmuto(){
  group('布洛尔西街十五至十九号 · Fabricland and former bank');
  const tealGlass=new M(0x96caca,-6);
  place(v(1497.97,612.76),X.scale(-1),()=>{
    vitrine(0,13.86,4.71,6,4,iron,4.21,sand);
    panel(0,13.86,.061,4.71,13.89,tealGlass);
    panel(0,13.86,3.01,4.71,13.89,stone);
    B(.12,-.219,4.71,.41,.24,14.04,zinc);
    B(13.45,-.219,4.71,13.79,.24,14.04,zinc);
    for(let i=0;i<6;i++){
      const x=.31+i*2.63;
      B(x-.052,-.058,4.59,x+.052,.236,14.02,iron);
      for(let j=0;j<5;j++)B(x-.124,-.187,5.12+j*1.98,x+.124,-.052,5.36+j*1.98,zinc);
    }
    for(const x of [1.24,4.25,7.54,12.56])for(let j=0;j<6;j++){
      const u=x+(j-2.5)*.185;
      rod(v(u,1.34,.195),v(u,1.347,1.71+(j%3)*.156),.092,[ruby,black,brass,smoke,snow,copper][j],8);
    }
    for(const [a,b]of [[.343,8.951],[11.724,13.487]]){
      B(a,2.902,.211,b,3.469,3.526,iron);
      for(let k=0;k<4;k++){
        const z=.573+k*.612;
        B(a+.059,2.437,z,b-.061,3.426,z+.063,pale);
        B(a+.143,2.473,z-.053,b-.151,2.576,z,lamp);
        for(let x=a+.292,j=0;x<b-.229;x+=.414,j++){
          const m=[ruby,black,brass,smoke,snow,copper][(j+k)%6];
          rod(v(x,2.438,z+.238),v(x,3.031,z+.238),.171,m,10);
          rod(v(x,2.406,z+.238),v(x,2.441,z+.238),.081,buff,8);
          rod(v(x,2.39,z+.238),v(x,2.41,z+.238),.039,lead,8);
        }
      }
    }
    for(const z of [5.972,9.721,13.732]){
      B(.141,.273,z,13.732,3.043,z+.137,sand);
      B(.151,.131,z,13.719,.394,z+.058,zinc);
      B(.399,.702,z-.046,13.411,.791,z+.017,lamp);
    }
    for(let k=0;k<2;k++)for(let j=0;j<9;j++){
      const x=.541+j*1.417,z=6.178+k*3.761;
      const at=(u,t)=>v(x+u,1.179+.117*Math.cos(u*8.179+t),z+t);
      for(let f=0;f<8;f++)quad(at(f*.159,.067),at((f+1)*.159,.067),at((f+1)*.159,3.162),at(f*.159,3.162),[pale,stone,buff][(j+k)%3]);
    }
    sign('FABRICLAND',7.08,-.272,4.88,7.67,.728,snow);
  });
  const p=rect(1484.13,580.1,1497.97,612.76);
  perimeter(p,(w,i)=>{if(i!==2) B(0,0,.122,w,.301,14.05,sand)});
  crown(p,14.05); condenser(1491,590,14.05);
  const old=[[1460.5,580.14],[1484.1,581.08],[1484.1,613.41],[1460.4,614.7]];
  perimeter(old,(w,i)=>{
    if(i<2){B(0,0,.153,w,.27,6.69,ash);return}
    const n=Math.round(w/3.37);
    vitrine(0,w,5.02,n,i===2?1:4,iron,3.41,sand);
    for(let j=0;j<n;j++) if(j!==(i===2?1:4)){
      const l=j*w/n+.14,r=(j+1)*w/n-.14;
      if(i===3){
        // Vacated bank. Separate inset privacy screens, retain a gap to
        // the glazing and the teller space behind the old vestibule.
        const a=(l+r)/2;
        for(const k of [0,1,2]){
          const u=l+(r-l)*k/3;
          B(u+.013,.697,.407,u+(r-l)/3-.012,.747,2.619,k===1?buff:pale);
          for(let t=0;t<3;t++)B(u+.032,.673,.762+t*.106,u+(r-l)/3-.034,.698,.779+t*.106,foil);
        }
        B(l,.542,.317,r,.853,.421,iron);
        B(l,.641,2.612,r,.808,2.671,iron);
        for(const x of [l+.096,r-.096])rod(v(x,.728,2.631),v(x,.728,4.867),.014,iron,5);
        B(l,.013,3.543,r,.224,3.609,bronze);
        if(j===3||j===5){
          B(a-.407,.518,1.363,a+.407,.571,1.964,seal);
          panel(a-.373,a+.373,.506,1.394,1.939,sand);
          for(let u=0;u<4;u++)B(a-.283,.491,1.498+.081*u,a+.214+.018*u,.514,1.521+.081*u,iron);
        }
      }else panel(l,r,.32,.421,3.49,j%3?smoke:lead);
      B(j*w/n-.133,-.083,.136,j*w/n+.133,.412,6.653,zinc);
    }
    B(0,-.116,4.94,w,.271,6.69,zinc);
    for(let j=0;j<w;j+=1.11) panel(j,j+.018,-.125,5.08,6.64,lead);
    if(i===3){
      const x=4.5*w/n;
      for(const s of pair){
        B(x+s*1.51-.131,-.31,.186,x+s*1.51+.131,1.734,3.637,iron);
        B(x+s*1.51-.061,-.344,.365,x+s*1.51+.061,-.283,3.486,zinc);
      }
      B(x-1.66,-.673,3.497,x+1.66,.438,3.677,iron);
      for(let j=0;j<4;j++)B(x-1.27+j*.71,-.49,3.482,x-.99+j*.71,-.364,3.52,lamp);
      B(x-1.77,2.924,.188,x+1.768,3.355,1.209,oak);
      B(x-1.869,2.81,1.209,x+1.865,3.415,1.276,stone);
    }
    if(i===2)sign('19',w*.87,-.151,5.27,1.16,.718,snow);
  });
  crown(old,6.69);
  group('巴尔穆托街阶梯住宅 · The Uptown Residences');
  const podium=rect(1460.51,543.15,1503.45,573.78);
  perimeter(podium,(w,i)=>{
    vitrine(0,w,4.91,Math.round(w/2.61),i===3?7:2,black,3.43,stone);
    ribbon(w,4.91,18.1,4,Math.round(w/3.47),2,iron,zinc,.82,.61,.23);
    B(0,-.283,17.871,w,.422,18.1,iron);
    if(i===3)sign('35',w*.61,-.376,3.36,1.6,.902,snow);
  });
  crown(podium,18.1);condenser(1498,555,18.1);
  for(const [x,y,u,t,z,h,n] of [
    [1461,544,1498.19,573.49,18.1,63.1,14],[1462.16,545.27,1494.62,572.08,63.1,81.9,6],
    [1462.64,547.42,1490.61,569.91,81.9,111.52,9],[1463.18,549.23,1489.4,568.13,111.52,149.43,12],
    [1465.04,550.65,1487.33,566.65,149.43,158.5,2],
  ]){
    const p=rect(x,y,u,t);
    perimeter(p,(w,i)=>{
      if(h<151)ribbon(w,z,h,n,Math.round(w/3.11),2,buff,iron,1.014,.68,.31);
      else{B(0,0,z,w,.45,h,buff);for(let j=.3;j<w;j+=.53)B(j,-.14,z+.21,j+.198,.27,h-.39,pale)}
      if(i%2===0&&h<130){
        for(const x of [0,w-4.17])for(let j=0;j<n;j++){
          const a=z+j*(h-z)/n;
          B(x,-1.26,a,x+4.17,.09,a+.222,buff);
          panel(x,x+4.17,-1.17,a+.21,a+1.32,glazing(-8));
          B(x,-1.21,a+1.31,x+4.17,-1.14,a+1.38,bronze);
        }
      }
    });
    crown(p,h,pale);
  }
}
