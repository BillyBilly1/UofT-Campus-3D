import {displays} from "./displays.js";
import {group,span,place,v,X} from './finishes.js';
import {fronts} from './plan.js';
import {cornerTowers} from './towers.js';
import {wellesley} from './transit.js';
import {shop,head} from './storefronts.js';
import {elevation} from './heritage.js';
import {modern,podium,skyline} from './highrise.js';
import {rear} from './returns.js';

// The millwork at a lease boundary belongs to the frontage ending
// there. Only surveyed continuations have an identical jamb / gable.
// Keep a full return at a change of grade, cornice or direction.
const joins = new Set(['730/730','656/654','644/642','561/563',
  '559/561','559/559','555/555','501/503']);
export function sharedStart(f){
  const [[x,y],[u,v]]=f.ring;
  return fronts.some(g=>{
    if(f===g||!joins.has(f.id+'/'+g.id)||f.s!==g.s||f.style!==g.style||
       g.h!==f.h || f.wall!==g.wall || head(f)!==head(g))return false;
    const [[l,m],[a,b]]=g.ring;
    return x===a && y===b && (x-l)*(u-x)+(y-m)*(v-y)>0 &&
      Math.abs((x-l)*(v-y)-(y-m)*(u-x))<1e-6;
  });
}

export function yongeMid(){
  for (const f of fronts) {
    // On the west side Wellesley through Grenville share party walls, raised
    // roofs and different interior courts. See quad/east.
    if(f.s===-1&&(f.id==='502A'||f.id>=470&&f.id<=568))continue;
    const who=f.name||'Frontage';
    group('央街 '+f.id+' 号 · '+f.id+' Yonge Street / '+who);
    span(f.ring[0],f.ring[1],w=>{
      // Preserve the single masonry structure and collision ring. A separate
      // door on the north of Uomo and the downstairs address south of Tim's.
      const unit=(spec,width)=>{
        shop(spec,width);
        displays(spec,width,head(spec));
      };
      if(f.id===685){
        unit({...f,id:687,name:'',above:'',paint:'coal',display:'empty',entry:'20'},2.72);
        place(v(2.72,0,0),X,()=>unit(f,w-2.72));
      }else if(f.id===663){
        unit(f,w-2.13);
        place(v(w-2.13,0,0),X,()=>unit({...f,id:661,name:'Levelup Reality',
          above:'',paint:'coal',display:'stair',entry:'10',mode:'lip'},2.13));
      }else unit(f,w);
      const shared=sharedStart(f);
      if(modern(f))podium(f,w,head(f),false,shared);
      else elevation(f,w,head(f),shared);
    });
    rear(f);
  }
  cornerTowers();
  skyline();
  wellesley();
}
