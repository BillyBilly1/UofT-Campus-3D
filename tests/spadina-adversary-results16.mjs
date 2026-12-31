// Numerical summaries for the independent reviewer. No rule here changes
// a manual verdict. Keep the strata explicit; seats, walls, stairs and gaps
// should be interpreted against each actual view by the reviewer.
import fs from 'node:fs';
import {join} from 'node:path';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades16',dir=process.argv.includes('--partial');
const out={},sum=(list,k)=>list.reduce((n,q)=>n+(k(q)||0),0),hist=(list,k)=>Object.fromEntries(Object.entries(Object.groupBy(list,k)).map(([n,l])=>[n,l.length]));
function get(k,fn){
 const f=join(base,k+'.json');
 if(!fs.existsSync(f)&&dir)return;
 const q=JSON.parse(fs.readFileSync(f));
 const a=fn(q);out[k]=a;
 console.log(k,JSON.stringify(a));
}
for(const k of ['patio15','patio16',...(base.endsWith('facades20')?['patio17','patio18','patio19','patio20']:base.endsWith('facades19')?['patio17','patio18','patio19']:base.endsWith('facades18')?['patio17','patio18']:base.endsWith('facades17')?['patio17']:[])])get(k,t=>({
  outliers:sum(t.sections,v=>v.outliers),range:t.sections.map(q=>[q.minZ,q.maxZ,q.longest]),lineFailures:t.sidewalk.filter(q=>q.fail.length).length,gateFailures:t.gates.filter(q=>q.fail.length).length,solid:t.rails.filter(q=>q.fail.length).length,
}));
for(const k of ['darcy106-before','darcy106'])get(k,({blocked,oldMaskPoints,overSixMetres,overTwoMetres,unsupported,walkReachable,runs})=>({
  blocked,oldMaskPoints,overSixMetres,overTwoMetres,unsupported,walkReachable,freeLines:runs.filter(q=>q.events.length===1&&q.events[0][0]==='walk').length
}));
get('huron',q=>({doors:q.doors.length,walks:q.walks.length,bad:sum(q.verdicts,t=>t.bad),points:q.cuts.length,missing:sum(q.verdicts,t=>t.missing),blocked:sum(q.verdicts,t=>t.blocked),head:sum(q.verdicts,t=>t.head),mismatch:sum(q.verdicts,t=>t.mismatch)}));
get('huron-panes',q=>({total:sum(q.probes,t=>t.total),visible:sum(q.probes,t=>t.visible),through:sum(q.probes,t=>t.through),throughBack:sum(q.probes,t=>t.throughBack)}));
for(const k of ['contact-'+base.slice(-2),'shop-contact','darcy-contact','dense-contact','huron-contact','433-north','dupont-contact','dupont-treads','sussex-contact','seam-contact',...(/facades(?:1[789]|2[0-9])$/.test(base)?['market/contact']:[]),...(/facades(?:19|2[0-9])$/.test(base)?['east/contact','dundas/contact','360-contact']:[])]){
 get(k,({rows})=>{
  const tests=rows.flatMap(t=>t.tests),stats={doors:rows.length,n:tests.length,interiorFree:tests.filter(q=>q.inside).length,miss:tests.filter(q=>q.gap===null).length,centreRange:{}};
  for(const f of ['gap','radial','swept']){
    const v=tests.map(t=>t[f]).filter(Number.isFinite);
    if(!v.length)continue;
    stats[f]=[Math.min(...v),Math.max(...v),v.filter(t=>t<-.005).length,v.filter(t=>t>.01).length];
    const c=rows.map(q=>q.tests[Math.floor(q.tests.length/2)][f]).filter(Number.isFinite);
    stats.centreRange[f]=[Math.min(...c),Math.max(...c)];
  }
  if(stats.swept||stats.radial)stats.outliers=rows.filter(q=>q.tests.some(t=>t.swept<-.005||t.radial<-.005||t.radial>.03)).map(t=>t.key+'#'+(t.no??t.index));
  return stats;
 });
}
get('route',q=>q.map(({side,misses,discontinuities,worstShift})=>({side,misses,breaks:discontinuities.length,worstShift})));
get('walk',q=>({n:q.length,all:q.filter(t=>t.allBlocked.length).length,centre:q.filter(t=>t.centreBlocked.length).length}));
get('landings',q=>({n:q.length,blocked:q.filter(t=>!t.pass).map(t=>t.key)}));
get('linkwalk',q=>q.result);
get('doors',q=>({portalCount:sum(q,t=>t.access.length),rows:q.length,atEntry:sum(q,t=>t.access.filter(e=>e.atEntry).length)}));
get('dupont/extension',q=>({runs:q.runs.filter(t=>t.free).length,short:q.runs.filter(t=>t.free&&t.name.includes('x=-141')).length,doors:q.entrances.length,blocked:q.entrances.filter(t=>!t.free).map(t=>t.name)}));
get('dupont/landings',q=>({n:q.length,blocked:q.filter(t=>!t.pass).map(t=>t.key)}));
get('green',q=>({runs:q.green.length,n:sum(q.green,t=>t.n),free:q.green.filter(t=>t.free).length,solids:q.blocked.filter(t=>!t.free).length}));
get('crescent',q=>({runs:q.crescent.length,fail:q.crescent.filter(t=>!t.approach.free).map(t=>t.approach.name)}));
get('courts',q=>({runs:q.routes.length,fail:q.routes.flatMap(t=>t.runs.filter(v=>!v.free).map(v=>[t.key,v.side]))}));
get('grade',q=>({samples:q.total,missing:sum(q.buckets,t=>t.missing),high:sum(q.buckets,t=>t.high),low:sum(q.buckets,t=>t.low)}));
get('ground-detail',q=>({n:q.length,low:q.filter(t=>t.lower>=7).length,high:q.filter(t=>t.higher>=7).length,noMatch:q.filter(t=>t.matching===0).length}));
get('yard-grade',q=>({n:q.result.length,samples:sum(q.result,t=>t.checked),missing:sum(q.result,t=>t.counts.missing),high:sum(q.result,t=>t.counts.high),low:sum(q.result,t=>t.counts.low),mismatch:sum(q.result,t=>t.counts.mismatch)}));
for(const k of ['sky','cohort-sky','clerestory'])get(k,q=>({n:q.length}));
for(const k of ['firsthit','repeated14','repeated15',...(base.endsWith('facades20')?['repeated16','repeated17','repeated18','repeated19']:base.endsWith('facades19')?['repeated16','repeated17','repeated18']:base.endsWith('facades18')?['repeated16','repeated17']:base.endsWith('facades17')?['repeated16']:[])])get(k,q=>{
 const current=q.filter(t=>!k.startsWith('repeated')||['empty','far'].includes(t['state'+k.slice(-2)]));
 const suspects=current.filter(t=>['empty','far'].includes(t.state));
 return {n:q.length,focus:current.length,status:hist(current,t=>t.state),reverse:suspects.filter(q=>q.rev&&q.rev.l>q.pane.l&&(!q.front||q.rev.l<q.front.l)).length};
});
get('glass-uses',q=>hist(q.filter(t=>t.balcony),t=>t.source));
if(!dir)fs.writeFileSync(join(base,'technical.json'),JSON.stringify(out,null,2)+'\n');
