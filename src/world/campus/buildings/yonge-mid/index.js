import {displays} from "./displays.js";
import {group,span,place,v,X} from './finishes.js';
import {fronts} from './plan.js';
import {cornerTowers} from './towers.js';
import {wellesley} from './transit.js';
import {shop,head} from './storefronts.js';
import {elevation} from './heritage.js';
import {modern,podium,skyline} from './highrise.js';
import {rear} from './returns.js';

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
      if(modern(f))podium(f,w,head(f));
      else elevation(f,w,head(f));
    });
    rear(f);
  }
  cornerTowers();
  skyline();
  wellesley();
}
