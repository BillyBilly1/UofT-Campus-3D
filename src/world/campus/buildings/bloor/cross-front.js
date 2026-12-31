import {stoneStep} from '../../streets/stone-step.js';
import {terrace} from '../../spadina-west/subway-court.js';
import {furnish} from '../../spadina-north/room-fittings.js';
import {northSide29} from './north-side29.js';
import {markhamCorner} from './markham-corner.js';
import {howlandCourt} from './howland-court.js';
import {madisonWest} from './madison-west.js';
import {tranzac} from './tranzac.js';
import {annexHotel} from './annex-hotel.js';
import {brunswickRow} from './brunswick-row.js';
// Cross streets. Survey rings keep their party-wall steps and bay offsets.
// The choices at an address are estimates unless noted in bloor-upper.md.
import {porch} from './porches.js';
import {heritageWing} from './madison.js';
import {M,B,v,X,Y,Z,place,span,plate,perimeter,face,rod,quad,tri,glazing,panel,arch,iron,pale,stone,terra,brown,ash,zinc,lead,cream,brass,oak,door,pair,lights} from '../charles/parts.js';
import {armX,junctions} from '../../../../simulation/campus/bloor-road.js';
import {sash,oriel} from '../bloor-annex/upper-front.js';
import {ink,white,lit,mat,roundel} from '../bloor-annex/counter.js';
import {fan} from '../bloor-annex/roofscape.js';
const gray=mat(0x51585f,.36), pine=mat(0x354e4a,.0218), russet=mat(0x823e2c,.0215), warm=mat(0xa54d34,.0215), buff=mat(0xb78963,.0215), 
  navy=mat(0x2d414a,.0218), plaster=mat(0xe3dcca,.0214), wood=mat(0x604234,.0218), shingle=mat(0x464443,.0213), slate=mat(0x495564,.0213);
const colours={r:russet,t:terra,b:brown,w:plaster,c:warm,s:stone,h:buff};
const joinery={b:ink,p:pine,g:gray,w:white,k:cream,o:wood,n:navy};
// Per street frontage. First floor, second floor, roof shape, face and
// joinery. E = raised entrance with porch, D = flush arched doorway.
// A = spandrel arch, B = bay, C = casement, L = leaded triplet.
const homes={
  357604:'sEs/sss flat wo', 357499:'EbbE/daad hip cp',360077:'bEEb/daad gables ro',
  357824:'Da/as offset tw',357860:'bE/sa hip cp',357881:'El/ss offset bo',357910:'Eb/ad gable tw',
  357915:'bD/ad offset rk',357917:'tE/dd hip co',357939:'Ea/as gable bw',358012:'Dc/ac gable tn',
  138195:'Ed/ss shed hw',138377:'bE/ad hip tb',138379:'EtbE/tdds gables bn',
  102105:'Ds/da hip hb',102266:'Es/as shed wp',102356:'tD/da gable rw',110219:'Edt/ssd hip cb',
  357465:'dEtEd/dsdsd terrace bp',357468:'EtEdE/dtstd terrace cg',357491:'dtD/ssds flat tw',
  357854:'bDs/ads hip rk',357978:'Ec/ss gable tp',357994:'tD/da offset hn',359936:'Ed/ss shed cb',
  '-61013267':'Db/sa offset tw','-127009167':'bD/as offset ro',
  '-307222160':'EdtbD/daaad hip rk','-122198139':'bD/da offset ro','-1354449406':'bD/da offset cn',
  '-122198137':'Db/ad offset co','-1350503254':'aE/ss hip bk','-122198144':'Ea/ad gable rg',
  '-122198147':'Db/ad gable tb','-1429987937':'bE/da offset rp','-122198149':'Eb/ad hip rk',
  '-797151985':'EbbE/daad gables ck','-797152010':'Dt/ad offset cb','-797152031':'aEEa/daad hip rk',
  '-802228208':'Es/da gable bk','-802228210':'bD/as hip cg',
  357228:'Db/ad gable tp',357272:'aE/da offset bw',357314:'bE/ds gable ro',357005:'bDDb/daad gables co',
  357068:'dEt/dtd hip rb','-122198246':'aDb/atd hip ro','-122198266':'aEb/ssd offset cn',356999:'bDEb/atdd hip cn',
  357585:'aDDa/daad hip cp',357606:'EbbE/saas gables tn',357607:'EdtE/dssd gables rk',
  357628:'DbtD/attd hip bp',357663:'bEEb/daad gables cw',360066:'bDDb/adad gables ro',360070:'EaDE/dssa hip ck',
  357528:'bEEb/adds hip ro',357617:'tDDt/dasd gables cn',357622:'EttE/sdds gables tk',357664:'bDDb/daas hip ro',
  357681:'bDDb/daad gables cb',357887:'Db/as hip rp',360071:'bEEb/dtad gables cp',360083:'aEEa/sdds hip tk',
  357589:'bEEb/dsad hip ro',
  357642:'adtD/atds hip rp',357658:'EdtbD/dasda hip ck',357668:'bEEb/daad gables tw',357669:'EbbD/adad hip cb',
  359931:'bE/da gable ro',359932:'sEEt/adad hip to',359933:'aDDb/sdda gables cp',
  357890:'El/sa hip rp',357891:'bE/dd offset tw',357912:'aD/ad gable bo',357919:'Eb/sa offset ck',
  357938:'Da/ss hip rg',357963:'bE/as offset tw',359939:'Et/da hip tp'
};
const paired=new Set([137844,138063,138136,138383,138092,137965,138068,138229,137935,138128,138429,110087,110120,114184]);
const separate=new Set([138115,138120,138227,138236,138266,138286,138315,138342,138345,138346,138347,
  137820,138159,138161,138246,138261,138287,138290,138303,138312,138043,138046,138234,138262,138317,138378,137819,137861,138150,138307,357985,358011]);
const works=new Set([137826,357733,357916,360119,106432,106434,114188,114189,114191,114195,114196,-58869955,-472816081,-33821940]);
const towerIds=new Set([-58558542,-62003223,169767,170034,170035,170036,170042,170044,170051,170055,170056,170057,170058,170060,175528,177370,177374,177376,177384,177388,177399,359944,359925,357481,358053]);
const choose=(id,w,h,east)=>{
  if(homes[id])return homes[id];
  if(paired.has(id))return w>10?(east?'EbbE/saad gables to':'bEEb/ddda hip rk'):east?'Et/da hip bw':'bD/as offset cb';
  if(separate.has(id))return h<7?(east?'Es/ds shed hw':'aD/as shed tb'):w<6.7?(east?'Eb/ad gable cp':'dD/ss offset bn'):east?'Da/da hip rk':'bE/da gable tw';
  return '';
};
export function frontage(ring){
  const cx=ring.reduce((a,r)=>a+r[0],0)/ring.length,cy=ring.reduce((a,r)=>a+r[1],0)/ring.length;
  const s=cy>630?1:-1;
  let target=Infinity,px,junction;
  for(const j of junctions){
    if(s>0?!j.north:!j.south)continue;
    const x=armX(j,s,cy),d=Math.abs(x-cx);
    if(d>=target)continue;
    target=d;px=x;junction=j;
  }
  // At both limits of Bloor the commercial front faces the long axis.
  const end=(cx<-609||cx>1655)&&Math.abs(cy-630)<27;
  const data=ring.map(([x,y],i)=>{
    const [u,t]=ring[(i+1)%ring.length],len=Math.hypot(x-u,y-t);
    const side=end?(u-x)*s/len:(t-y)*Math.sign(px-cx)/len;
    const setback=end?Math.abs((t+y)*.5-630)-7:Math.abs((x+u)*.5-px)-junction.r-1.99;
    return {i,len,side,setback,score:side>.7?Math.min(len,15)-setback*.17:-Infinity};
  });
  const primary=data.reduce((p,q)=>p.score>=q.score?p:q);
  return {cx,cy,s,end,data,primary,east:cx>px,junction};
}
function gable(a,b,h,rise,d,m,trim,hip=false){
  const mid=(a+b)*.5,p=v(a-.125,-.17,h),q=v(b+.125,-.17,h),apex=v(mid,hip?d*.51:-.17,h+rise);
  const dir=Y.scale(d);
  if(hip)tri(p,q,apex,slate);
  else{
    tri(v(p.x,0,h-.05),v(q.x,0,h-.05),v(mid,0,h+rise),m);
    tri(p.add(dir),apex.add(dir),q.add(dir),m);
    if(rise>1.18&&b-a>2.6){
      const u=Math.min(.65,(b-a)*.148);
      B(mid-u,-.063,h+.19,mid+u,.04,h+rise*.632,trim);
      panel(mid-u+.08,mid+u-.08,-.078,h+.26,h+rise*.632-.096,ink);
      B(mid-.025,-.107,h+.26,mid+.025,-.069,h+rise*.635,trim);
      B(mid-u-.063,-.136,h+.127,mid+u+.063,.041,h+.211,pale);
      for(let x=mid-.37;x<mid+.39;x+=.126)panel(x,x+.06,-.011,h+rise*.694,h+rise*.79,trim);
    }
  }
  for(const e of [p,q]){
    // Reflect the winding as well as the ridge. A back-face culled
    // right pitch otherwise looks like sky between the eave and ridge.
    const [lo,hi]=e===p?[e,apex]:[apex,e];
    if(hip)tri(lo,hi,e.add(dir),shingle);
    else{
      quad(lo,hi,hi.add(dir),lo.add(dir),slate);
      const soffit=Z.scale(-.05),lip=Y.scale(.199);
      quad(lo.add(soffit),lo.add(soffit).add(lip),hi.add(soffit).add(lip),hi.add(soffit),trim);
      quad(lo.add(soffit),hi.add(soffit),hi,lo,trim);
      rod(e,apex,.089,trim,4);
      for(let i=1;i<8;i++){
        const v1=e.add(apex.sub(e).scale(i/8));
        face(v1,e===p?Z.scale(.016):dir,e===p?dir:Z.scale(.016),shingle);
      }
    }
    rod(e,e.add(dir),.067,lead,6);
  }
  if(hip)tri(q.add(dir),p.add(dir),apex,slate);
  else rod(apex,apex.add(dir),.079,lead,5);
}
function stoop(l,r,z,base,trim,porch,depth,light){
  const x=(l+r)*.5,w=Math.min((r-l)*.44,.794),a=x-w,b=x+w;
  const t=base+.14,n=Math.min(6,Math.max(2,Math.ceil((t-.148)/.17))),rise=(t-.148)/n;
  const deck=Math.min(porch?.871:.432,depth*.43);
  B(a-.14,-deck,.134,b+.14,.279,t,stone);
  B(a+.053,.111,t,b-.053,.208,z,wood);
  for(const k of pair){
    const u=x+k*w*.432;
    panel(u-w*.324,u+w*.324,.096,t+.721,z-.221,glazing(-7));
    B(u-w*.313,.063,t+.17,u+w*.313,.09,t+.59,oak);
    B(u-w*.27,.042,t+.216,u+w*.27,.074,t+.55,wood);
  }
  rod(v(b-.127,.042,t+.88),v(b-.127,.042,t+1.136),.023,brass,7);
  for(const u of [a,b]){
    B(u-.073,-.066,t,u+.073,.205,z,trim);
    B(u-.127,-.116,t,u+.127,.273,t+.214,pale);
  }
  if(depth>.55){
    const run=(depth-deck)/n;
    for(let j=0;j<n;j++){
      const y=-depth+j*run,h=.148+rise*(j+1);
      stoneStep(a-.024,y,.119,b+.024,y+run,h,ash,pale,.045,.019,.025);
      for(const u of [a-.027,b+.027])B(u-.023,y,h,u+.023,y+.043,h+.819,iron);
    }
    for(const u of [a-.027,b+.027])rod(v(u,-depth,.97+rise),v(u,-deck,t+.861),.033,iron,6);
  }
  if(porch){
    B(l,-deck-.293,z,r,.23,z+.162,trim);
    for(const u of [l+.102,r-.102]){
      B(u-.126,-deck-.096,.117,u+.126,-deck+.145,t+.621,brown);
      B(u-.15,-deck-.139,t+.575,u+.15,-deck+.175,t+.663,pale);
      rod(v(u,-deck,t+.658),v(u,-deck,z),.079,trim,8,.068);
      B(u-.103,-deck-.119,z-.118,u+.103,-deck+.11,z,trim);
      rod(v(u,-deck,z-.449),v(u+(x-u)*.397,-deck,z-.014),.047,trim,5);
    }
    if(light)place(v(0,-deck),X,()=>gable(l,r,z+.167,.722,deck+.44,wood,wood));
  }else{
    arch(x,0,z,w,.163,.074,brown,14);
    for(let j=0;j<12;j++){
      const p=j=>v(x+w*Math.cos(j*Math.PI/12),.097,z+w*Math.sin(j*Math.PI/12));
      tri(v(x,.097,z),p(j),p(j+1),ink);
    }
  }
  B(a-.211,-.147,z-.329,a-.088,.037,z-.108,iron);
  panel(a-.192,a-.102,-.156,z-.295,z-.135,lit);
}
function dwelling(w,h,row,id,m,trim,clear){
  const [layout,roof]=row.split(' '),[low,high]=layout.split('/');
  const raised=id===357604?.51:roof==='shed'?.424:h<7?.618:.828;
  const floor=(h-raised)*.521+raised;
  B(.012,-.055,.068,w-.012,.088,raised,pale);
  if(clear>1.13&&clear<16.28){
    const base=Math.max(1.14,clear-.117);
    B(.021,-base,.055,w-.021,-.021,.148,mat(0x666c43,.0219));
    for(const x of [.088,w-.088])B(x-.041,-base,.116,x+.041,0,.179,stone);
    for(const x of [w*.24,w*.68]){
      const radius=Math.min(.681,w*.088);
      rod(v(x,-base+.937,.142),v(x,-base+.937,.441),radius,mat(0x55673c),8,radius*.73);
    }
  }
  const doorIndex=Math.max(low.indexOf('E'),low.indexOf('D'));
  for(const [j,openings] of [low,high].entries()){
    const bottom=j?floor:raised,top=j?h:floor,d=top-bottom;
    const ratios=[...openings].map(c=>({E:1,D:.88,b:1.7,a:1.27,l:1.66,t:1.54,d:1.24,s:1,c:1.14}[c]));
    if(!ratios.every(Number.isFinite))throw Error('Unknown opening in '+id+' '+openings);
    const unit=w/ratios.reduce((a,b)=>a+b);
    let a=0;
    for(const [i,c] of [...openings].entries()){
      const b=a+ratios[i]*unit,x=(a+b)*.5;
      if(c==='E'||c==='D'){
        const z=Math.min(top-.436,raised+2.349),width=Math.min(1.59,(b-a)*.79);
        panel(a,x-width/2,0,bottom,top,m);panel(x+width/2,b,0,bottom,top,m);
        panel(x-width/2,x+width/2,0,z,top,m);
        if(clear>1.13&&clear<16.28){
          const reach=clear-.055,n=Math.max(1,Math.floor(reach/1.42));
          for(let j=0;j<n;j++)B(x-width/2,-reach+j*reach/n,.147,x+width/2,-reach+(j+1)*reach/n-.014,.179,ash);
        }
        stoop(a+.052,b-.052,z,raised,trim,c==='E',Math.max(.356,Math.min(2.38,clear-.06)),id===357604);
      }else{
        const bay=c==='b'&&b-a>1.692&&clear>.77;
        const ww=Math.min(c==='s'?1.116:c==='a'?1.36:2.63,(b-a)*(c==='s'?.573:bay?.844:.683));
        const l=x-ww/2,r=x+ww/2,y=bottom+Math.min(.627,d*.211),z=top-Math.min(.507,d*.166);
        panel(a,l,0,bottom,top,m);panel(r,b,0,bottom,top,m);panel(l,r,0,bottom,y,m);
        if(bay){
          oriel(l,r,y,z,trim);
          panel(l,r,0,z,top,m);
          for(const k of pair)rod(v(x+k*ww*.262,-.58,y-.07),v(x+k*ww*.262,-.051,bottom+.074),.07,wood,5);
        }else sash(l,r,y,z,top,c==='b'||c==='l'?'t':c,m,trim,id===357604?stone:pale,j?'curtain':'home',Math.abs(id)+j+i*3);
        if(!j&&raised>.42){
          const b=Math.min(ww*.41,.544);
          B(x-b-.061,-.127,.14,x+b+.061,-.02,raised-.011,stone);
          panel(x-b,x+b,-.134,.172,raised-.09,ink);
          for(const u of [-b,0,b])B(x+u-.017,-.162,.16,x+u+.017,-.083,raised-.067,trim);
        }
        if(id===357068&&j===1&&i===1)roundel(x,-.076,z+.216,.171,brass,16);
      }
      a=b;
    }
  }
  B(0,-.119,raised-.017,w,.056,raised+.094,stone);
  B(0,-.076,floor-.051,w,.059,floor+.026,m===plaster?plaster:stone);
  B(-.054,-.182,h-.148,w+.054,.204,h+.047,trim);
  for(let x=.207;x<w-.135;x+=.424)B(x-.039,-.171,h-.273,x+.039,.048,h-.133,trim);
  const d=roof==='gables'?5.9:4.38;
  if(roof==='gables'||roof==='gable'){
    const n=roof==='gables'&&w>7.21?2:1;
    for(let i=0;i<n;i++)gable(.076+i*w/n,(i+1)*w/n-.076,h,Math.min(2.59,w/n*.429),d,m,trim);
  }else if(roof==='offset'){
    const left=doorIndex===0?.361*w:0;
    gable(left,left+w*.638,h,Math.min(w*.41,2.429),d,m,trim);
    B(w*.44,.31,h,w*.44+.45,1.176,h+1.231,m);
    B(w*.44-.058,.25,h+1.208,w*.44+.514,1.236,h+1.342,cream);
  }else if(roof==='hip')gable(0,w,h,Math.min(2.156,w*.296),5.21,m,trim,true);
  else if(roof==='terrace'||roof==='shed'){
    quad(v(0,-.18,h+.06),v(w,-.18,h+.06),v(w,2.33,h+1.016),v(0,2.33,h+1.016),shingle);
    for(let x=.18;x<w;x+=.43)rod(v(x,-.193,h+.075),v(x,2.33,h+1.039),.022,lead,4);
  }
  if(id===-122198246){
    const x=w-.896;
    rod(v(x,.427,h-.039),v(x,.427,h+.307),1.094,m,12);
    rod(v(x,.427,h+.309),v(x,.427,h+2.53),1.24,slate,12,.069);
    rod(v(x,.427,h+2.44),v(x,.427,h+2.91),.041,brass,7);
  }
  const px=doorIndex===0?w-.115:.115;
  rod(v(px,-.121,.32),v(px,-.121,h-.079),.045,trim,6);
  rod(v(px,-.121,.34),v(px,-.376,.214),.047,trim,6);
  if(clear>3.67&&w>4.15){
    const lean=doorIndex===0?-1:1;
    const centre=lean===-1?w-.964:.964;
    B(centre-.785,Math.max(-clear+.041,-4.481),.113,centre+.785,-1.41,.436,stone);
    const hedge=mat(0x4c6333,.0219);
    for(let j=0;j<3;j++)rod(v(centre,-1.803-j*.684,.435),v(centre,-1.803-j*.684,.932+(j%2)*.109),.405,hedge,8,.252);
  }
}
function backWall(w,h,m,open,use,colour){
  B(.008,-.054,.084,w-.008,.09,.492,stone);
  if(!open||w<2.17){
    panel(0,w,0,.467,h,m);
    if(w>4.7){
      B(.17,-.083,.348,.279,.043,h-.25,lead);
      for(let z=1.29;z<h-.46;z+=2.541)B(.135,-.107,z,.312,.042,z+.056,zinc);
      for(let z=2.5;z<h-.8;z+=3.744)B(w-.958,-.064,z,w-.39,.011,z+.23,iron);
    }
    return;
  }
  const n=Math.max(1,Math.round((h-.55)/3.42)),pitch=(h-.45)/n;
  const count=Math.min(13,Math.max(1,Math.floor(w/(use==='service'?4.88:3.71))));
  for(let j=0;j<n;j++){
    const z=.45+pitch*j,t=z+pitch;
    for(let i=0;i<count;i++){
      const a=i*w/count,b=a+w/count,x=(a+b)*.5;
      if(!j&&!i&&use==='service'){
        const half=Math.min(w/count*.397,w>9?1.436:.628),head=Math.min(3.071,t-.141);
        panel(a,x-half,0,z,t,m);panel(x+half,b,0,z,t,m);
        panel(x-half,x+half,0,head,t,m);
        B(x-half,-.139,.11,x+half,.146,head,iron);
        for(let z=.22;z<head-.09;z+=.188)B(x-half+.056,-.152,z,x+half-.056,-.103,z+.163,lead);
        B(x-half-.087,-.443,head,x+half+.087,.091,head+.121,zinc);
        B(x-.264,-.424,head-.065,x+.264,-.209,head,lit);
        continue;
      }
      if((i===0&&j===0||i===count-1)&&use==='service'){
        panel(a,b,0,z,t,m);
        for(let k=0;k<5;k++)B(x-.491,-.093,t-1.337+k*.087,x+.491,.048,t-1.29+k*.087,lead);
        if(!j){
          B(x-.395,-.211,.782,x+.395,.041,1.412,zinc);
          for(const p of pair)rod(v(x+p*.161,-.119,.22),v(x+p*.161,-.119,.82),.044,iron,6);
        }
        continue;
      }
      const half=Math.min(.975,(b-a)*.245),sill=z+pitch*.314,head=t-pitch*.207;
      panel(a,x-half,0,z,t,m);panel(x+half,b,0,z,t,m);
      panel(x-half,x+half,0,z,sill,m);panel(x-half,x+half,0,head,t,m);
      lights(x-half,x+half,sill,head,use==='service'?3:2,colour);
      B(x-half-.059,-.103,sill-.09,x+half+.059,.117,sill,pale);
      B(x-half-.049,-.039,head,x+half+.049,.033,head+.111,use==='service'?lead:brown);
      if(j&&i===count-1&&use==='house')B(x-.14,-.327,sill+.049,x+.371,.194,sill+.326,pale);
    }
  }
  B(.027,-.122,h-.274,w-.027,.094,h-.168,colour);
}
function apartment(w,h,id,front){
  const glass=id===170034||id===177384||id===177388,warehouse=id===-62003223||id===359925||id===358053||id===357481;
  const band=glass?iron:warehouse?brown:id===359944?buff:stone;
  const lobby=h>24?4.41:3.221;
  const count=Math.max(1,Math.round(w/(warehouse?2.94:glass?3.73:4.01))),pitch=w/count;
  const levels=Math.max(1,Math.round((h-lobby)/(glass?3.09:warehouse?3.64:3.21)));
  if(w<1.46)return panel(0,w,0,.059,h,band);
  if(front&&w>5.38){
    const k=Math.floor(count*.37),x=(k+.5)*pitch;
    for(let j=0;j<count;j++){
      const a=j*pitch,b=a+pitch;
      if(k!==j){
        lights(a+.092,b-.092,.381,lobby-.435,2,iron,0,id===358053?2.041:.95);
        if(id===358053)furnish('BTCNL'[j],a+.092,b-.092,0,.381,lobby-.435,2.041);
        B(a,0,.113,b,.18,.382,band);
      }else{
        door(x,.176,.166,pitch-.231,lobby-.599,iron);
        panel(a,b,1.8,.119,lobby,lead);
      }
      B(a-.038,-.141,.123,a+.143,.203,lobby,band);
    }
    B(.036,-1.133,lobby-.459,w-.068,.183,lobby-.31,iron);
    for(let j=0;j<count;j++)B(j*pitch+.27,-.94,lobby-.485,(j+1)*pitch-.27,-.872,lobby-.446,lit);
    panel(0,w,0,lobby-.431,lobby,band);
  }else backWall(w,lobby,band,true,'service',lead);
  const floor=(h-lobby)/levels;
  for(let j=0;j<levels;j++){
    const a=lobby+j*floor,b=a+floor;
    for(let i=0;i<count;i++){
      const l=i*pitch,r=l+pitch;
      const left=l+pitch*(glass?.033:warehouse?.202:.131),right=r-pitch*(glass?.033:warehouse?.202:.091);
      const sill=a+(glass?.211:warehouse?.849:.621),t=b-(glass?.179:.371);
      panel(l,left,0,a,b,band);panel(right,r,0,a,b,band);
      panel(left,right,0,a,sill,glass?gray:band);panel(left,right,0,t,b,band);
      const returnRoom=id===358053&&j<3&&(front||count<3);
      lights(left,right,sill,t,glass||warehouse?3:2,glass?zinc:iron,0,returnRoom?1.538:.95);
      if(returnRoom)furnish(['BNLTV','VSNHR','RHLVS'][j][i],left,right,0,sill,t,1.538);
      if(warehouse){
        B(left-.07,-.109,sill-.131,right+.07,.092,sill,pale);
        B(left,.049,t-.575,right,.194,t-.526,iron);
      }else if(front&&w>6.4&&(id===169767||id===359944||id===177384)&&(i===0||i===count-1||id===169767&&i===2)){
        B(l,-1.15,a-.059,r,.13,a+.128,pale);
        B(l,-1.14,a+1.13,r,-1.054,a+1.186,zinc);
        panel(l,r,-1.104,a+.127,a+1.14,glazing(-8));
        for(const x of [l+.04,r-.04])B(x-.028,-1.139,a,x+.028,-1.069,a+1.13,iron);
      }
    }
    if(!warehouse)B(0,-.125,b-.149,w,.041,b-.053,glass?zinc:pale);
  }
  if(warehouse)for(let j=0;j<count;j++)B(j*pitch,-.167,.155,j*pitch+.169,.07,h-.159,brown);
}
function shopReturn(w,h,id,m){
  const levels=Math.max(1,Math.round((h-3.57)/3.18)),z=Math.min(h-.25,3.645);
  const runs=Math.max(1,Math.round(w/(id===114194?5.83:id===107948?5.272:7.35)));
  for(let i=0;i<runs;i++){
    const a=w*i/runs,b=a+w/runs,dx=b-a;
    const edge=i%2?a+dx-.956:a+.91;
    const frame=id===114194?(i%2?pine:iron):wood;
    B(a,-.134,.118,a+.181,.27,z,m);
    B(a+.168,.01,.186,b,2.414,.238,ash);
    B(a+.163,2.34,.176,b,2.55,z,mat(0x705747,.37915));
    B(b-.128,0,.142,b,2.43,z,m);
    const awning=i%3===2;
    for(const [l,r]of [[a+.159,edge-.614],[edge+.614,b-.103]])if(r-l>.18){
      lights(l,r,.49,z-.854,Math.ceil((r-l)/1.388),frame,0,2.12);
      B(l,-.031,.112,r,.159,.49,frame);
      B(l,.056,z-1.349,r,.253,z-1.305,frame);
      for(let j=0;j<3;j++)B(l+.024,.379,.62+j*.43,r-.027,.797,.654+j*.43,oak);
      for(let j=0;j<7;j++){
        const x=l+.078+(r-l)*j/7;
        panel(x,x+(r-l)*.112,.401,.656,1.008-(j%3)*.087,[cream,pale,wood][j%3]);
      }
    }
    door(edge,.338,.196,1.224,z-1.05,frame);
    for(const x of [edge-.641,edge+.641])B(x-.034,-.067,.169,x+.034,.441,z-.761,frame);
    B(a,-.183,z-.859,b,.373,z-.044,frame);
    B(a,-.261,z-.087,b,.296,z+.046,pale);
    if(awning)quad(v(a,-.203,z-.703),v(b,-.203,z-.703),v(b,-1.112,z-.964),v(a,-1.112,z-.964),pine);
    // No inferred tenant names. The upper opening positions follow the
    // divisions in the long commercial block west of Markham.
    if(h-z>.94){
      for(let k=0;k<levels;k++){
        const p=z+(h-z)*k/levels,t=z+(h-z)*(k+1)/levels;
        const windows=dx>5.02?3:2;
        for(let j=0;j<windows;j++){
          const l=a+j*dx/windows,r=a+(j+1)*dx/windows,q=.226*dx/windows;
          panel(l,l+q,0,p,t,m);panel(r-q,r,0,p,t,m);panel(l+q,r-q,0,p,p+.579,m);
          sash(l+q,r-q,p+.579,t-.421,t,j===1?'d':'s',m,frame,pale,'blind',Math.abs(id)+j+i);
        }
      }
    }else panel(a,b,0,z,h,m);
  }
}
export function crossFront(id,h,ring){
  if(northSide29(id,h,ring)||markhamCorner(id,h,ring))return;
  if(annexHotel(id,h,ring))return;
  if(howlandCourt(id,h,ring))return;
  if(madisonWest(id,h,ring))return;
  if(brunswickRow(id,h,ring))return;
  if(id===357854)h=7.688; // eave below the surveyed ridge at 11.56 m
  const {primary,data,east,end,cx,cy}=frontage(ring);
  const row=choose(id,primary.len,h,east);
  const finish=row.split(' ')[2]||'';
  const tower=towerIds.has(id)||h>20.4;
  const m=colours[finish[0]]||(tower?stone:works.has(id)?brown:cx<-610?buff:cy>630?russet:terra);
  const trim=joinery[finish[1]]||pine;
  plate(ring,h,ash);
  perimeter(ring,(w,i)=>{
    const {side,setback}=data[i],front=i===primary.i;
    const exposed=side>.68&&setback<17.1||front;
    if(w>.28){
      B(.003,-.046,h-.117,w-.003,.158,h+.038,m);
      B(0,-.086,h+.038,w,.195,h+.084,tower?zinc:lead);
    }
    if(terrace(id,i,w,h))return;
    if(id===137826&&tranzac(i,w,h))return;
    if(porch(id,i,w,h))return;
    if(id===-122198139&&heritageWing(i,w,h))return;
    if(tower)return apartment(w,h,id,exposed);
    if(front&&row&&w>3.26)return dwelling(w,h,row,id,m,trim,setback);
    if(end&&side>.806&&w>3.61&&h>4.99)return shopReturn(w,h,id,m);
    const lane=works.has(id)||!row;
    const opens=exposed||side<-.73&&w>3.7||Math.abs(side)<.47&&w>8.57&&(lane||Math.abs(cy-630)<62);
    backWall(w,h,m,opens,lane?'service':'house',trim);
  });
  if((tower||works.has(id))&&primary.len>5.2){
    const [a,b]=ring[primary.i],[c,d]=ring[(primary.i+1)%ring.length];
    const len=primary.len;
    place(v((a+c)*.5,(b+d)*.5),v((c-a)/len,(d-b)/len),()=>{
      const high=tower?1.63:.87;
      B(-1.038,.31,h,1.036,1.978,h+high,ash);
      B(-1.097,.27,h+high,1.094,2.015,h+high+.071,zinc);
      for(let i=0;i<6;i++)B(-.922,.269,h+.097+high*i/7,.88,.371,h+.148+high*i/7,iron);
      for(const x of [-.496,.496])fan(x,1.158,h+high+.074,.394);
    });
  }
}
