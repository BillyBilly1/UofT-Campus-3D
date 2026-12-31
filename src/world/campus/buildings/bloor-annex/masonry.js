import {sevenSide,sevenUpper} from '../../spadina-west/subway-court.js';
import {north27Upper,north27West,north27Front,north27Roof} from './north27.js';
import {westUpper,westFront,westSide} from './west27.js';
import {bookshopParapet} from './bmv-roof.js';
import {juxtaCoffee} from './juxta-coffee.js';
import {loftRoof,loftUpper,loftFront} from './loft412.js';
import {simit,wildhearts} from './simit.js';
import {kalguksuWindows} from './kalguksu.js';
import {brunswickUpper} from './brunswick-bays.js';
import {howlandUpper} from './howland-row.js';
import {merchant} from './merchant.js';
import {piyaUpper,piyaFront} from './piya.js';
import {shelbyUpper,shelbyFront,midocoLane,bankFlank,bankPatio} from './shelby-row.js';
import {brownWest} from './brown-house.js';
import {sussex415,gullyWindow} from './sussex415.js';
import {nomasUpper} from './nomas.js';
import {coyoteUpper,coyoteSide} from './coyote.js';
import {lovelyAlley} from './major-west.js';
import {southReturn} from "./south-evidence.js";
import {lippincott,wineRackUpper} from './lippincott.js';
import {cornerWall} from './corner-rooms.js';
import { roofwork } from './roofscape.js';
import { storeys } from './storeys.js';
import { streetElevation } from './upper-front.js';
import { patisserie } from './patisserie.js';
import {seekers,desire,bordenFront} from './seekers.js';
import {sushiUpper,sushiFront} from './japan-sushi.js';
import {robertMetro} from './robert-metro.js';
import {slantedUpper,slantedEast} from './slanted.js';
import { returnGround,victoryShop } from './returns.js';
import {woojoo} from './woojoo.js';
import {corner565} from './south20.js';
import { M,B,v,X,Y,Z,place,face,rod,panel,quad,tri,door,opening,glazing,cream,zinc,ash,lead,brass,charcoal,oak,curtain,pair } from '../bloor/detail.js';
import { shopfront,mat,title,ink,white,lit,roundel } from './counter.js';
const stone=mat(0xcaba9e,.0212);
const size={p:.57,s:.98,t:1.63,d:1.22,w:1.77,b:1.74,r:1.55,a:1.13};
export function upper(w,pattern,h,roof,layers,m,style='',seed=23){
  const pitch=(roof-h)/layers,chars=[...pattern];
  const mod=w/chars.reduce((n,c)=>n+size[c],0);
  for(let j=0;j<layers;j++){
    const z=h+j*pitch,top=z+pitch;
    let a=0;
    for(let i=0;i<chars.length;i++){
      const c=chars[i],b=a+size[c]*mod,mid=(a+b)/2;
      const sill=z+(c==='r'?.124:style==='pub*'?1.15:.187*pitch);
      const head=top-(c==='r'?.145:.139*pitch);
      const width=(b-a)*(c==='r'?.941:c==='s'?.571:c==='b'?.847:.762);
      const l=mid-width/2,r=mid+width/2;
      if(c==='p')panel(a,b,0,z,top,m);
      else if(c==='b'){
        const at=(t,depth)=>v(t,depth,sill),hh=Z.scale(head-sill);
        const poly=[at(l,0),at(l+width*.24,-.43),at(r-width*.24,-.43),at(r,0)];
        panel(a,b,0,z,sill,m); panel(a,l,0,sill,head,m); panel(r,b,0,sill,head,m);
        panel(a,b,0,head,top,m);panel(l,r,1.15,sill,head,mat(0x6e5c4e,.37915));
        for(let k=1;k<4;k++){
          const p=poly[k-1],q=poly[k];
          quad(p,q,q.add(hh),p.add(hh),glazing(-7));
          for(const u of [p,q])rod(u,u.add(hh),.049,ink,5);
          for(const y of [0,.52,1])rod(p.add(hh.scale(y)),q.add(hh.scale(y)),.05,ink,4);
        }
        for(const s of [sill,head])B(l,-.52,s-.095,r,.446,s+.077,lead);
      }else{
        panel(a,l,0,z,top,m);panel(r,b,0,z,top,m);panel(l,r,0,z,sill,m);
        const round=c==='a'||(style.includes('bmv')&&j===layers-1);
        if(c==='r'){
          panel(l,r,0,head,top,m);B(l,-.083,sill-.048,r,1.32,sill,lead);
          B(l,-.057,head,r,1.32,head+.024,lead);
          for(const t of [l,r])B(t-.037,-.04,sill,t+.037,1.32,head,ink);
          const n=Math.ceil(width/1.53);
          for(let k=0;k<n;k++){
            const u=l+width*k/n;
            panel(u,u+width/n,.079,sill,head,glazing(-7));
            panel(u,u+width/n,1.312,sill,head,mat(0x494749,.37914+(k%4)*.00004));
            if(k)B(u-.031,-.041,sill,u+.031,.159,head,zinc);
          }
        }else {
          const key=seed+i+7*j;
          // Avoid putting opening()'s generic blind behind the separate
          // suites at 334. They use their own per-bay lengths and folds.
          const special=seed===334&&pattern==='sddsdsdsdd';
          opening(mid,0,sill,head,width,top,m,style.includes('=')||round?stone:lead,round,c==='d'?2:c==='t'||c==='w'?3:1,special&&key%4===1?key+2:key);
        }
        if(seed===334&&pattern==='sddsdsdsdd')sevenUpper(l,r,sill,head,i,j);
        if(!round&&c!=='r'){
          for(const x of [l+.023,r-.023])B(x-.026,.071,sill,x+.026,.161,head,white);
          B(l,.074,sill+(head-sill)*.55,r,.124,sill+(head-sill)*.55+.054,white);
        }
        if(style.includes('=')&&j===0){
          B(l-.068,-.103,head+.123,r+.068,-.013,head+.229,stone);
          for(const x of [l+.067,r-.067])B(x-.06,-.117,sill-.256,x+.06,.036,sill-.08,stone);
        }
        if(style.includes('bmv')&&j===1){
          B(mid-.086,-.118,head-.103,mid+.086,.055,head+.217,stone);
          B(mid-.046,-.151,head+.081,mid+.046,.056,head+.15,cream);
        }
      }
      a=b;
    }
    if(style.includes('~')){
      B(.16,-.846,z+.02,w-.16,.079,z+.125,lead);
      for(let x=.265;x<w-.15;x+=.17)B(x-.013,-.807,z+.121,x+.013,-.78,z+1.058,ink);
      B(.18,-.83,z+1.032,w-.18,-.766,z+1.08,zinc);
    }
    if(style.includes('/'))B(0,-.135,z,w,.041,z+.137,zinc);
  }
}
export function crest(w,h,m,style){
  B(.01,-.14,h-.068,w-.01,.31,h+.121,m);
  B(-.017,-.217,h+.121,w+.017,.364,h+.166,lead);
  if(style.includes('#')){
    const n=Math.floor(w/.245);
    for(let k=0;k<n;k++){
      const x=w*(k+.5)/n;
      B(x-.078,-.176,h-.24,x+.078,.05,h-.037,m);
      if(k%4===0)B(x-.048,-.124,h-.302,x+.048,.019,h-.237,stone);
    }
    B(0,-.253,h+.065,w,.142,h+.149,stone);
  }
  if(style.includes('!')){
    for(let k=0;k<3;k++){
      B(w*(.123+k*.091),-.059,h+.147+k*.148,w*(.877-k*.091),.33,h+.296+k*.148,m);
    }
    B(w*.299,-.12,h+.563,w*.701,.36,h+.631,stone);
  }
  if(style.includes('^')){
    tri(v(.1,0,h+.162),v(w-.1,0,h+.162),v(w/2,0,h+1.42),m);
    for(const x of [0,w])rod(v(x,0,h+.13),v(w/2,0,h+1.42),.119,lead,4);
    roundel(w/2,-.025,h+.608,.26,stone);roundel(w/2,-.038,h+.608,.19,ink);
  }
}
function side(d,h,n,m,style,no,turn){
  if(no===398&&turn===-1)return north27West(d,h,m);
  if(no===525&&turn===1)return westSide(d,h,m);
  if(no===442&&turn===1)return slantedEast(d,h);
  if(no===442&&turn===-1)return panel(0,d,0,.124,h,m);
  if(no===509&&turn===1)return wildhearts(d,h,m);
  if(no===344&&turn===-1)return brownWest(d,h);
  if(no===378&&turn===-1)return lovelyAlley(d,h,m);
  if(southReturn(d,h,n,m,no,turn))return;
  if(no===527&&turn===-1){
    // Croft side. The front pier stands free of the recessed passage.
    const end=d-3.95;
    panel(0,end,0,.12,3.864,m);
    B(.84,-.143,.19,2.02,.11,2.353,lead);
    B(.77,-.311,2.356,2.12,.043,2.478,ink);
    upper(d,'sdssdp',3.864,h,n-1,m,'',527);
    B(.02,-.073,3.826,d,.065,3.914,zinc);
    for(let i=0;i<3;i++){
      B(end-1.66+i*.524,-.078,1.069,end-1.167+i*.524,.014,1.85,[white,ink,brass][i]);
      for(let j=0;j<4;j++)panel(end-1.594+i*.524,end-1.25+i*.524,-.085,1.49+j*.081,1.511+j*.081,i===1?white:lead);
    }
    return;
  }
  if(no===555&&turn===1)return midocoLane(d,h);
  if(no===539&&turn===-1){
    bankFlank(d,h);
    return;
  }
  if(returnGround(d,no,turn,m)){
    const pattern={440:'dsssdpsddp',509:'stspddss',481:'rdrdr',398:'sdssd'};
    upper(d,pattern[no],3.83,h,n-1,m,no===440?'=':'',no);
    B(.03,-.128,3.776,d,.081,3.878,lead);
    for(const x of [1.07,d-(no===440?5.62:1.322)]){
      rod(v(x,-.138,.231),v(x,-.138,h),.047,zinc,6);
      for(let z=1;z<h;z+=2.39)B(x-.081,-.206,z,x+.082,.017,z+.047,lead);
    }
    return;
  }
  if(style.includes('*')||style.includes('+')){
    const count=Math.max(2,Math.floor(d/3.73));
    const off=cornerWall(d,no,turn,m);
    if(!off && style.includes('*')){
      panel(0,d,0,.13,h,m);
      return;
    }
    const l=turn>0?off:0,r=turn>0?d:d-off;
    if(no===334&&turn===1)sevenSide(l,r,m);
    else if(r-l>10){
      // Masonry service bays, inset sash and a rear personnel door.
      const count=Math.max(2,Math.floor((r-l)/4.1));
      for(let k=0;k<count;k++){
        const a=l+(r-l)*k/count,b=l+(r-l)*(k+1)/count,mid=(a+b)/2;
        const gate=turn===1?k===count-1:!k,half=Math.min(.83,(b-a)*.27);
        panel(a,mid-half,0,.134,3.83,m);panel(mid+half,b,0,.134,3.83,m);
        if(gate){
          B(mid-half,-.076,.143,mid+half,.16,2.684,lead);
          B(mid-half+.108,-.103,.175,mid+half-.108,-.069,2.549,ink);
          panel(mid-half,mid+half,0,2.68,3.83,m);
          B(mid-.937,-.476,2.723,mid+.937,.112,2.817,zinc);
          B(mid+.21,-.146,.92,mid+.46,-.082,.976,brass);
        }else{
          panel(mid-half,mid+half,0,.129,1.269,m);
          opening(mid,0,1.269,3.064,2*half,3.83,m,stone,no===415||no===483,2,no+k);
        }
      }
      B(l,-.064,.18,r,.049,.39,ash);
    }else panel(l,r,0,.13,3.83,m);
    if(n>1){
      const bays={334:'sddsdsdsdd',344:'ddtddtddt',360:'rrrprrr',362:'rrrrrrr',378:'dsdsp',380:'sddss',384:'rrprr',386:'psdsdsp',400:'rsrd',442:'rrprr',459:'rprrrp',483:'dbsdssd',525:'dsdsdsp',527:'ddtsp',532:'rrrprr',555:'ddspsddt',559:'sspdsdp',580:'wrdrw'};
      if(no===511&&turn===-1)coyoteSide(d,h,m);
      else if(no===558){
        panel(0,d,0,3.83,5.386,m);
        upper(d,'rrrrrrr',5.386,h,1,m,'',no);
      }else upper(d,bays[no]||'s'.repeat(count),3.83,h,n-1,m,'',no);
    }
    else panel(0,d,0,3.83,h,m);
    B(0,-.107,3.74,d,.05,3.86,lead);
    for(const x of [off&&turn===1?off+.21:1.85,off&&turn<0?d-off-.21:d-1.1]){
      rod(v(x,-.135,.23),v(x,-.135,h),.062,zinc,7);
      for(let z=1;z<h;z+=2.5)B(x-.094,-.216,z,x+.094,.02,z+.063,lead);
    }
  }else panel(0,d,0,.13,h,m);
}
function rear(w,h,n,m,style,no){
  panel(0,w,0,.103,3.52,m);
  B(.41,-.088,.179,1.71,.054,2.482,lead);
  B(.49,-.124,.261,1.64,-.086,2.41,ink);
  B(.27,-.38,2.47,1.89,.07,2.581,zinc);
  if(n>1)upper(w,'s'.repeat(Math.max(1,Math.floor(w/2.94))),3.52,h,n-1,m,'',no+1);
  else panel(0,w,0,3.52,h,m);
  if(style.includes('|')){
    B(.21,-1.15,3.701,w-.21,.04,3.794,ink);
    for(let x=.24;x<w-.17;x+=.21)B(x-.011,-1.132,3.79,x+.011,-1.103,4.77,ink);
    B(.21,-1.158,4.76,w-.21,-1.08,4.801,ink);
    for(let j=0;j<15;j++)B(w-.92,-1.407,.321+j*.227,w-.37,-1.302,.352+j*.227,zinc);
    for(const x of [w-.92,w-.38])B(x,-1.392,.175,x+.037,-1.295,4.92,ink);
  }
}
import {hall532,trust574} from './north-banks.js';
import {village} from './north-market.js';
import {albanyUpper} from './albany-profile.js';
export function buildLot([no,l,r,y,d,h,n,colour,bays,style,stores],dir){
  const w=r-l-.012,m=mat(storeys[no][6]??colour,style.includes('glass')?.42:style.includes('metro')||style.includes('dollar')?.0214:.0215);
  place(v(dir>0?l+.006:r-.006,y),X.scale(dir),()=>{
    const z=no===509?4.713:no===425?5.92:no===512?4.83:no===471?3.59:no===539?5.9:no===334?3.75:no===500?3.92:3.864;
    if(no===425){
      robertMetro(w,d,h,stores[0]);
      place(v(0,d),Y.scale(-1),()=>side(d,h,n,m,style,no,-1));
      place(v(w,d),X.scale(-1),()=>rear(w,h,n,m,style,no));
      return roofwork(w,d,h,m,no);
    }
    if(no===415){
      sussex415(w,d,h);
      place(v(w,0),Y,()=>side(d,h,n,m,style,no,1));
      place(v(w,d),X.scale(-1),()=>rear(w,h,n,m,style,no));
      return roofwork(w,d,h,m,no);
    }
    if(no===494)return patisserie(w,d,h,m);
    if(no===417)return woojoo(w,d);
    if(no===565)return corner565(w,d,h,m);
    if(no===539)bankPatio(r-.006,y);
    if(no===532||no===574||no===580){
      if(no===532)hall532(w,d,h);
      else if(no===574)trust574(w,d,h);
      else village(w,d,h,stores[0]);
      place(v(w,d),X.scale(-1),()=>rear(w,h,n,m,style,no));
      if(no!==532)roofwork(w,d,h,m,no);
      return;
    }
    if(no===394||no===398)north27Upper(no,w,z,h,m);
    else if(no===463||no===519||no===525)westUpper(no,w,z,h,m);
    else if(no===400||no===402||no===404||no===406||no===408)brunswickUpper(no,w,z,h,m);
    else if(no===450||no===454||no===456||no===460||no===468)howlandUpper(no,w,z,h,m);
    else if(no===467)kalguksuWindows(w,z,h,m);
    else if(no===509)bordenFront(w,z,h);
    else if(no===469)desire(w,z,h,stores[0]);
    else if(no===474||no===476||no===480||no===482)sushiUpper(no,w,z,h,m);
    else if(no===442)slantedUpper(w,z,h);
    else if(no===501||no===503)simit(no,w,z,h,stores[0]);
    else if(no===461||no===475)merchant(no,w,z,h,stores[0]);
    else if(no===410||no===412)loftUpper(no,w,z,h,m);
    else if(no===430||no===366||no===370||no===416||no===422||no===424)piyaUpper(no,w,z,h,m);
    else if(no===537)lippincott(w,d,h,m,l+.006,y);
    else if(no===511||no===513||no===515)coyoteUpper(no,w,z,h,m);
    else if(no===521)gullyWindow(w,z,h);
    else if(no===539||no===549||no===551||no===555)shelbyUpper(no,w,z,h,m);
    else if(no===559||no===561||no===563)nomasUpper(no,w,z,h,m);
    else if(no===568)wineRackUpper(w,z,h,m);
    else if(!albanyUpper(no,w,z,h,n-1,m))streetElevation(no,w,z,h,n-1,m);
    let a=0;
    for(const unit of stores){
      const b=a+unit.share*w;
      if(no===461||no===501||no===503||no===509||no===469){a=b;continue;}
      if(no===394||no===398)north27Front(no,a,b,z,unit);
      else if(no===463||no===525)westFront(no,w,z,unit);
      else if(no===482)sushiFront(w,z);
      else if(no===440)victoryShop(w);
      else if(no===410||no===412)loftFront(no,w,z,unit);
      else if(no===424||no===430)juxtaCoffee(no,w,z,unit);
      else if(no===422)piyaFront(w,z);
      else if(no===539||no===549||no===555)shelbyFront(no,w,z);
      else shopfront(a,b,unit,no,z);
      a=b;
    }
    if(no===509)seekers(w,z,stores[0]);
    if(no===362){
      const green=mat(0x7ec847);
      B(w-5.186,-.197,h-.74,w,-.06,h-.07,ink);
      B(w-4.82,-.207,h-.603,w-4.422,-.188,h-.201,green);
      title('H&R BLOCK',w-2.322,-.216,h-.413,3.65,.371,white);
      for(const [j,x] of [7.68,11.196,15.958,20.621].entries()){
        const stock=j===0||j===3?white:green;
        panel(x-.518,x+.518,.051,4.975,6.619,stock);
        for(let i=0;i<5;i++)panel(x-.409,x+.35-.103*(i%3),.043,6.312-i*.131,6.362-i*.131,ink);
        tri(v(x-.423,.037,5.057),v(x+.431,.037,5.057),v(x+.24,.037,5.587),stock===white?green:ink);
      }
      B(5.498,-.975,2.494,11.24,-.953,2.748,ink);
      title('FUJIFILM',8.396,-.986,2.614,1.456,.169,lit);
      for(let j=0;j<5;j++){
        const a=v(.885,j*.569-.345,7.748),b=v(3.103,j*.569-.345,9.051),c=v(5.321,j*.569-.345,7.748);
        for(const [l,r] of [[a,b],[b,c]]){
          rod(l,r,.071,lead,6);
          if(j<4)quad(l,r,r.add(Y.scale(.569)),l.add(Y.scale(.569)),glazing(-7));
          if(!j)rod(l,l.add(Y.scale(2.276)),.061,zinc,5);
        }
      }
    }
    if(no===471)bookshopParapet(w,h);
    if(no!==537)place(v(w,0),Y,()=>side(d,h,n,m,style,no,1));
    place(v(0,d),Y.scale(-1),()=>side(no===410?d-4.83:d,h,n,m,style,no,-1));
    place(v(w,d),X.scale(-1),()=>rear(w,h,n,m,style,no));
    if(no===394||no===398)north27Roof(no,w,d,h,m);
    else if(no===410)loftRoof(w,d,h,m);
    else if(no!==537)roofwork(w,d,h,m,no);
  });
}

