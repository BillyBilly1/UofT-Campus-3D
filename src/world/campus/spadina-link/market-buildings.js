import {baldwinYard,baldwinGardens} from './baldwin-yard.js';
import {lowerKensington} from './kensington-south.js';
import {nassauHouse} from './nassau-row.js';
import {heydon,campusRoof} from './heydon.js';
import {marketLots} from './market-perimeter.js';
import {counters,wards,entries,pavementRing} from './market-limits.js';
import {baldwin,baldwinRoof} from './baldwin-row.js';
import {westHome,kensington,arcadeCrown,arcadeSouth,fikaBay,redBay} from './kensington-west.js';
import {oxford,manorEntry,solar,baldwinHouse} from './oxford-terrace.js';
import {group,perimeter,roofPlate,span,B,v,M,rod,quad,tri,pipe,under,side,paint,wall,cream,
  iron,brass,lead,zinc,ash,limestone,shadow,glass,maple,fir,tar,glow,lit,ink,
  ellipse,ring,line,ledge,arc,shade,casing,panel,sash,gable,stack} from './market-joinery.js';

const titles={
 140170:'12–14 Kensington Avenue · Last Temptation / Courage My Love',
 140281:'16–18 Kensington Avenue',140260:'20–22 Kensington Avenue',
 140284:'34–36 Nassau Street',140264:'38–40 Nassau Street',140269:'42–44 Nassau Street',
 140251:'37–39 Nassau Street',140357:'35 Nassau Street',140359:'43 Nassau Street',
 141269:'Heydon Park Secondary School',141270:'70 D’Arcy Street · east wing',
  140105:'170–184 Baldwin Street',
  140207:'39–41 Oxford Street',140346:'43 Oxford Street',
  140384:'34 Oxford Street · solar court',
  140316:'24–26 Kensington Avenue',140604:'28 Kensington Avenue · FIKA',
  140599:'30–36 Kensington Avenue',140219:'38–40 Kensington Avenue',
  140285:'42–44 Kensington Avenue',140606:'46–52 Kensington Avenue',
  140609:'54–60 Kensington Avenue',140602:'64–80 Kensington Avenue / 185–187 Baldwin',
  140912:'92–100 Baldwin Street',140913:'99–107 Baldwin Street',
};
// Publicly exposed return elevations. Each run is independent of the
// City digitizer's extra vertices along adjacent party walls.
// edge, window rhythm, ground use and number of storeys
const returns={
 140170:{0:['tw','lane'],2:['wta','side'],3:['iitaiiiwi','side'],7:['awttiia','side']},
 140281:{0:['w','lane'],1:['itiiiit','side'],4:['tii','side'],6:['aw','lane']},
 140260:{1:['wt','lane'],2:['ita','side'],4:['iwt','side'],9:['ittwai','side'],10:['wa','lane']},
 140251:{0:['a','side'],5:['wt','side'],7:['tw','side'],12:['wwti','side']},
 140264:{3:['wti','side'],4:['tw','side'],5:['waw','store'],6:['wiiwt','side']},
 140269:{4:['wt','side'],6:['wwa','side'],11:['t','side'],15:['wwa','side']},
 140284:{3:['tw','side'],4:['iawt','side'],14:['iwwt','side'],15:['tw','side']},
 140357:{1:['ti','side'],2:['ww','store'],3:['tiwia','side'],7:['ita','side']},
 140359:{0:['ttwt','side'],2:['twwa','side'],5:['t','side']},
 140105:{0:['wt','store'],2:['wwti','load'],3:['iaawiwaa','lane'],18:['aawaiaww','lane'],22:['tw','store'],28:['wtw','load'],30:['tw','store']},
 140207:{0:['aw','store'],3:['ww','side'],6:['w','side'],7:['iaw','side'],11:['awi','side'],13:['a','side']},
 140346:{1:['wia','side'],4:['ti','side'],13:['w','side'],14:['iaa','side']},
 140384:{14:['ttwit','side',3],15:['tt','manor',3],18:['tggwttwg','manor',3],19:['gtwttggtitwt','manor',3],20:['tt','side',3],2:['t','side',3],6:['t','side',3]},
 140316:{2:['a','side',3],5:['tw','side',3],12:['r','porch',3],13:['a','side',3],14:['ww','side',3]},
 140604:{0:['t','side',3],3:['w','side',3],11:['t','porch',3],17:['r','side',3],21:['tw','side',3]},
 140599:{4:['wta','side'],9:['ta','side'],12:['wti','side'],20:['r','porch'],32:['iw','side'],36:['tw','side']},
 140219:{0:['a','side'],3:['iww','side'],6:['iwt','side']},
 140285:{0:['wti','side'],3:['wwit','side'],5:['tt','side']},
 140606:{0:['wi','side'],8:['wti','side'],10:['tw','side']},
 140609:{0:['aawiaaw','load',3],2:['awwi','lane',3],18:['awwia','lane',3],20:['wwtwa','load',3],21:['at','side',3],23:['wtww','store',3],25:['aaaw','lane',3]},
 140602:{4:['ww','side'],6:['wwtiaawi','load'],9:['aatia','lane'],11:['ataii','lane'],18:['iw','side'],20:['wi','side'],22:['iwita','store']},
 140912:{0:['w','side'],6:['itww','side'],7:['a','side'],14:['r','porch'],21:['a','side'],22:['twa','side'],24:['it','side'],27:['twi','side']},
 140913:{9:['atwi','side'],13:['tw','side'],15:['w','side'],18:['t','side'],21:['w','side'],30:['iwt','side']},
};
const masonry={
 140170:wall.brick,140281:wall.red,140260:wall.grey,
 140251:wall.rose,140264:wall.pale,140269:wall.red,140284:wall.clay,140357:wall.cream,140359:wall.brown,
  140105:wall.brown,140207:wall.cream,140346:wall.ox,140384:wall.brown,
  140316:wall.rust,140604:wall.sand,140599:wall.brick,140219:wall.brown,140285:wall.grey,
  140606:wall.rust,140609:wall.red,140602:wall.brown,140912:wall.clay,140913:wall.rose,
};
// No.80 Kensington. The recessed balcony occupies the return between
// survey points 14 and 15. Ground-level use of the notch is uncertain.
function recessedGallery(w,h){
  const a=.309,b=w-.313,s=3.462,top=h-.369,d=1.123;
  panel(0,w,0,0,s,wall.ox);
  panel(0,a,0,s,top,wall.red);panel(b,w,0,s,top,wall.red);
  panel(0,w,0,top,h,wall.red);
  for(const x of [a,b])side(x,0,1.014,s,top,wall.ox,x===b);
  under(a,b,0,1.014,s,ash);under(a,b,0,1.014,top,cream,true);
  panel(a,b,1.014,s,top,cream);
  panel(a,b,.073,s,top,glass);
  casing(a,b,.014,s,top,cream,.061);
  for(const x of [a+.552,b-.55]){
    B(x-.031,.011,s,x+.031,.092,top,cream);
    B(x-.01,.189,s+.04,x+.01,.257,top,limestone);
  }
  for(const u of [a+.033,b-.069])for(let i=0;i<7;i++){
    const x=u+(u<w/2?1:-1)*i*.071;
    B(x,.226+i%2*.062,s+.04,x+.064,.327+i%2*.062,top-.025,i%2?ash:cream);
  }
  B(0,-d,s-.21,w,.061,s,limestone);
  B(.006,-d-.037,s-.128,w-.008,-d+.122,s-.064,lead);
  for(const x of [.051,w-.057]){
    B(x-.022,-d+.028,s,x+.024,-.057,s+.06,iron);
    B(x-.02,-d+.03,s+1.018,x+.023,-.035,s+1.069,iron);
  }
  for(const z of [s+.044,s+1.018])B(.016,-d+.013,z,w-.019,-d+.069,z+.052,iron);
  for(let j=0;j<=18;j++){
    const x=.047+j*(w-.093)/18;
    pipe(x,-d+.04,s,s+1.038,j%6===0?.023:.012,iron,5);
  }
  for(const x of [.037,w-.042])for(let j=1;j<=7;j++)pipe(x,-d+.028+j*.136,s,s+1.051,.014,iron,5);
  B(.052,-.203,s-.283,w-.052,.017,s-.189,wall.ox);
  B(.634,-.947,s-.279,w-.641,-.851,s-.197,lit.gold);
  // Retain the closed brick base. No tenant name or inferred door.
  for(const z of [.224,.466,2.956])ledge(.006,w-.008,.034,z,.068,limestone);
  for(let j=0;j<12;j++){
    const x=.031+j*(w-.043)/12;
    B(x,-.014,.136,x+(w-.043)/12-.013,.012,.222,wall.red);
  }
}
function rear(id,i,w,h){
  if(id===140602&&i===14)return recessedGallery(w,h);
  if(id===140260&&(i===6||i===7)){
    // South end wall facing the yard beside 18 Kensington.
    panel(0,w,0,0,h,wall.grey);
    for(const z of [.29,.612,3.338,h-.173])ledge(0,w,.029,z,.091,limestone);
    const x=i===6?.43:w-.381;
    pipe(x,-.071,.139,h,.048,zinc);
    for(const z of [.54,2.51,4.381])B(x-.079,-.132,z,x+.079,.01,z+.055,iron);
    if(i===7){
      B(.414,-.082,1.219,1.127,.019,1.739,lead);
      for(let j=0;j<8;j++)B(.453,-.102,1.252+.058*j,1.083,-.075,1.285+.058*j,zinc);
    }
    return;
  }
  const skin=masonry[id],d=returns[id]?.[i];
  if(!d||w<1.402){
    panel(0,w,0,0,h,skin);
    if(w>.542)ledge(0,w,.047,h-.084,.119,lead);
    return;
  }
  const [rhythm,role,floors=2]=d;
  const s=h/floors;
  for(let j=0;j<rhythm.length;j++){
    const l=w*j/rhythm.length,r=w*(j+1)/rhythm.length,k=r-l,form=r-l<1.104?'i':rhythm[j];
    for(let n=0;n<floors;n++){
      if(!n&&role==='load'&&j===0&&k>2.501){
        panel(l,r,0,0,s,skin);
        B(l+.107,-.152,.153,r-.113,-.008,2.801,lead);
        for(let z=.213;z<2.754;z+=.142)panel(l+.149,r-.142,-.159,z,z+.032,satinGrey);
        B(l+.067,-.289,2.722,r-.069,.051,2.986,iron);
      }else if(!n&&role==='lane'&&j===1){
        panel(l,r,0,0,s,skin);
        const x=(l+r)*.5;
        B(x-.535,-.043,.144,x+.538,.016,2.413,iron);
        casing(x-.504,x+.505,-.059,.169,2.389,zinc);
        B(x+.383,-.148,.982,x+.431,.012,1.199,brass);
        for(let i=0;i<9;i++)panel(x-.33,x+.33,-.081,.331+i*.056,.36+i*.056,lead);
        B(x-.639,-.418,2.441,x+.625,.042,2.586,ash);
      }else sash(l,r,n*s,(n+1)*s,skin,form,role==='manor'?iron:cream,limestone);
      if(id===140912&&i===14&&n===0){
        // The arched frontage between Nos. 98 and 96 is a separate room.
        const x=(l+r)*.5,t=s*.218;
        B(x-.593,.437,t,x+.591,.966,t+.396,wall.ox);
        B(x-.611,.386,t+.395,x+.608,.982,t+.456,limestone);
        for(const [u,b,m]of [[x-.511,.374,wall.honey],[x+.058,.42,paint.bottle]]){
          B(u,.386,t+.457,u+b,.807,t+.577,m);
          B(u+.014,.761,t+.573,u+b-.013,.851,t+.809,m);
        }
        for(const j of [-1,1])for(let k=0;k<4;k++){
          const u=x+j*(.604-k*.048);
          B(u-.032,.296+k%2*.027,t+.139,u+.028,.376,t+1.386,k%2?cream:ash);
        }
        B(x-.639,.279,t+1.358,x+.641,.361,t+1.418,brass);
      }
      if(role==='manor'&&n>0&&form==='g'){
        const z=n*s;
        B(l-.013,-.873,z-.08,r+.011,.074,z+.093,limestone);
        B(l,-.865,z+1.043,r,-.8,z+1.114,iron);
        for(let x=l+.034;x<r;x+=.127)pipe(x,-.828,z+.082,z+1.079,.014,iron,4);
        for(const x of [l,r-.032])B(x,-.838,z+.096,x+.035,.052,z+1.067,iron);
      }
    }
  }
  if(w>5.4){
    pipe(.108,-.091,.083,h-.058,.051,zinc);
    for(let z=.413;z<h-.31;z+=2.17)B(.033,-.149,z,.18,.041,z+.039,iron);
  }
  ledge(0,w,.119,h-.121,.149,lead);
}
const satinGrey=new M(0xa09c97,.428);
function order(id,i,e,h){
  e.stairs=entries[id]?.[e.no];
  if(id===140170||id===140281||id===140260)return lowerKensington(id,e,h);
  if(id===140105)return baldwin(e,h);
  if([140251,140264,140269,140284,140357,140359].includes(id))return nassauHouse(e,h);
  if(id===140207||id===140346)return oxford(e,h);
  if(id===140384)return manorEntry(e,h);
  if(id===140912||id===140913)return baldwinHouse(e,h);
  if(wards[id]?.[i])return westHome(e,h);
  kensington(e,h);
}
const flues={
 140170:[[-24.139,-891.622,1.379],[-37.437,-886.193,.927]],
 140281:[[-21.357,-877.083,1.376],[-22.392,-877.93,1.031]],
 140260:[[-22.338,-871.29,1.473]],
 140251:[[-17.1,-649.1,1.603]],140264:[[-13.821,-599.762,1.155]],140269:[[-20.373,-606.411,1.446]],
 140284:[[.114,-611.469,1.846]],140357:[[-6.317,-652.177,1.513]],140359:[[-27.185,-647.616,1.539]],
 140207:[[-4.986,-545.71,1.32],[3.681,-548.117,1.116]],140346:[[-12.498,-544.281,1.8],[-7.651,-546.54,2.164]],
 140316:[[-18.309,-861.427,1.407]],140604:[[-26.385,-851.94,1.671]],140599:[[-18.934,-844.976,1.709],[-28.437,-831.316,1.261]],
 140219:[[-29.834,-821.433,1.372]],140285:[[-31.661,-815.144,1.533]],140606:[[-21.639,-805.135,.992]],
 140609:[[-22.971,-781.424,1.431],[-14.618,-769.418,.812]],140602:[[-38.893,-747.462,1.294],[-28.931,-733.227,1.111]],
 140912:[[314.219,-720.94,1.574],[320.913,-719.26,1.116],[335.751,-720.326,1.776]],
 140913:[[318.592,-764.319,1.53],[326.488,-762.671,1.82],[341.367,-758.628,1.434]],
};
function crowns(id,h){
  if(id===140105)return baldwinRoof(h);
  if(id===141269||id===141270)return campusRoof(id,h);
  if(id===140384)return solar(id,h);
  if(id===140604)span([-14.635,-850.457],[-14.636,-847.089],w=>gable(-.199,w+.196,6.878,3.143,paint.aqua,wall.ink,'loft',4.56));
  if(id===140316)span([-15.513,-856.601],[-15.645,-852.98],w=>gable(.018,w-.045,h,2.452,wall.red,cream,'plain',6.12));

  for(const [x,y,t] of flues[id]||[])stack(x,y,h,t,masonry[id]);
  if(id===140609||id===140602){
    const units=id===140609?[[-50.82,-769.65],[-21.48,-776.83],[-17.69,-776.72],[-14.05,-776.75]]:
      [[-36.21,-741.71],[-33.06,-742],[-24.268,-728.854],[-21.184,-726.124]];
    for(const [x,y] of units){
      B(x-.911,y-.611,h,x+.911,y+.611,h+.687,zinc);
      for(const u of [x-.407,x+.407]){
        pipe(u,y,h+.681,h+.728,.347,shadow,12);
        for(let j=-2;j<=2;j++)B(u-.26,y+j*.088,h+.731,u+.26,y+j*.088+.027,h+.762,iron);
      }
      for(let j=0;j<7;j++)B(x-.821,y-.631,h+.092+j*.074,x+.817,y-.604,h+.127+j*.074,iron);
    }
  }
}
export function marketPerimeter(only){
  for(const [s,[h,ring]] of Object.entries(marketLots)){
    const id=+s;
    if(only&&id!==only)continue;
    group('肯辛顿市场 · '+titles[id]+' / '+id);
    const outline=id===140346?pavementRing(id,ring):ring;
    // The front roof over 34/36 Nassau slopes down by 1.47 m from
    // its surveyed height. Stop the horizontal plate under the ridge.
    // Run the front slope to points exactly on the two skew returns.
    const plate=id===140281?outline.map((p,i)=>{
      if(i!==2&&i!==3)return p;
      const q=outline[i===2?1:4],w=Math.hypot(q[0]-p[0],q[1]-p[1]);
      return p.map((x,j)=>x+(q[j]-x)*3.45/w);
    }):
      id===140284?outline.map(([x,y],j)=>[x,y+([8,9,12,13].includes(j)?2.063:0)]):outline;
    if(id===140281){
      const a=v(...outline[2],h-1.086),b=v(...outline[3],h-1.086);
      const c=v(...plate[3],h),d=v(...plate[2],h);
      quad(a,b,c,d,tar);
      for(let i=1;i<=8;i++){
        const u=i/9;
        const x=a.add(d.sub(a).scale(u)),y=b.add(c.sub(b).scale(u));
        rod(x,y,.014,lead,5);
      }
    }
    if(id===140604){
      // HCD 114. The street elevation ends below the attic, not one
      // storey above it. Retain the full 9.392 m rear house and its flue.
      roofPlate([...ring.slice(0,5),...ring.slice(17)],h,tar);
      roofPlate(ring.slice(4,18),6.878,tar);
      span(ring[4],ring[17],w=>panel(0,w,0,6.878,h,wall.sand));
    }else roofPlate(plate,h,tar);
    if(id===140609){
      span(ring[7],ring[17],w=>kensington(counters(id,7,w)[0],h));
    }
    perimeter(outline,(w,i)=>{
      if(id===140604&&i>=4&&i<=16){
        if(i===11)return fikaBay(w,6.878);
        if(i===8)return order(id,i,counters(id,i,w)[0],6.878);
        return rear(id,i,w,6.878);
      }
      if(id===140609&&i===3)return arcadeSouth(w,h);
      if(id===140609&&i>=7&&i<17)return arcadeCrown(i,w,h);
      if(id===140316&&i===12)return redBay(w,h);
      if(id===140599&&i===17)return sash(0,w,0,h,wall.rust,'w',cream,limestone);
      if(id===140281&&(i===1||i===3)){
        // Clip the exposed return to the real slope at the street end.
        const end=i===1?w-3.45:3.45;
        const l=i===1?end:0,r=i===1?w:end;
        span([i===1?0:end,0],[i===1?end:w,0],s=>rear(id,i,s,h));
        panel(l,r,0,0,h-1.086,wall.red);
        tri(v(l,0,h-1.086),v(r,0,h-1.086),v(end,0,h),wall.red);
        return;
      }
      const bays=counters(id,i,w);
      if(id===141269||id===141270)return heydon(id,i,w,h,bays[0]);
      if(!bays.length)rear(id,i,w,h);
      else for(const e of bays)order(id,i,e,h);
    });
    crowns(id,h);
    if(id===140913||id===140912)baldwinGardens(id);
    if(id===140913)baldwinYard();
  }
}
