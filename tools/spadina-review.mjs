// Offline comparison sheet. Images must be captures, never substituted
// when a camera or its frame differs. Re-run after the browser survey.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const base='qa/spadina-adversary';
const read=p=>readFileSync(join(base,p),'utf8');
const rounds=['old','round1','round2','final','recheck','facades8','release-check8','facades9','release-check9'].filter(r=>existsSync(join(base,r,'log.jsonl')));
const frames=Object.fromEntries(rounds.map(r=>[r,new Map(read(r+'/log.jsonl')
  .trim().split('\n').map(line=>{const {name,view}=JSON.parse(line);return [name,view]}))]));
const sections=[
 ['杜邦站、铁路与安尼斯区',544,[
  ['bridge-sky','铁路与两侧街区'],['dupont-crossing','桥下净空和两侧步道'],
  ['archives-front','市档案馆西入口'],['acastle4','Castle Hill 临街面'],['acastle11','联排住宅与前庭'],
  ['a359974','100 Spadina 一层入口'],['garden-arch','公寓的石拱入口'],['corner-school','Bloor 北侧山墙'],['return-west','西侧转角']
 ]],
 ['Bloor 至 Harbord',413,[
  ['bloor-seam','Bloor 南侧衔接'],['sussex-ramp','电车隧道下坡'],['sussex-st','Sussex 路口向北'],
  ['oak-court','Oak House 入口'],['oak-corner','698 号旧转角'],['sussex-720','720 号底商'],
  ['harbord-gables','648–656 号联排山墙'],['harbord-st','轨道与 Harbord 横道'],
 ]],
 ...(frames.facades9?.has('limit-lane')?[
 ['750 与 736 Spadina',413,[
   ['jcc-east','750 号东入口与人行道'],['jcc-overhead','平行坡道及台阶'],['clear-a138452','原来落在草地上的台阶'],
   ['mosaic-736','736 号的弧形裙楼'],['mosaic-lobby','弧形玻璃近景'],['a139673','同一位置的旧墙与新门面'],
   ['a138454','720 北附楼'],['clear-a139600','多大附属学校西侧首层'],['a139601','西北转角']
 ]]]:[]),
 ['Willcocks 与 Spadina Crescent',6,[
  ['gables-coop','H. Wood 住宅群'],['gables-willcocks','596–600 号连排'],['gables-south','Crescent 南侧山墙'],
  ['door-580','580 号门廊'],['door-590','590 号拱洞和扶手'],['door-604','604 号门廊'],
  ['crescent-wide','弯道与中央绿地'],['joint-east-bend','东侧车道'],['joint-west-bend','西侧车道'],
  ['a138143','西侧住宅的凸窗和门厅'],['college-island','南行站台衔接'],['college-north','College 北行站台']
 ]],
 ['College、肯辛顿与唐人街',610,[
  ['college-at-rails','College 横穿旧边界'],['alink141135s4u2','Net Plaza 与 Burger King'],
  ['alink141141s0u2','秦园等铺面'],['alink141146s0u2','妈妈饺子'],['alink141156s0u3','A1 Stone Pot 及相邻商铺'],
  ['alink140462s0u10','Smoke & Variety'],['alink140463s3u0','Jump+'],['nassau-platform','Nassau 站'],
  ['avenue-above-dundas','从登打士北侧回望']
 ]],
 ...(frames['release-check8']?.has('gifts-night')?[
 ['College 与登打士北口',585,[
  ['bank-windows','268 College 银行橱窗'],['bank-lounge','沿街工作台'],
  ['north-298','298 号餐厅'],['whs-above','302 号胡邵商业大厦'],['gift-shop','UCANADA 礼品店'],
  ['pharmacy','emerge 药房'],['gifts-night','华埠北口夜景'],
  ['h140619','298 号首层'],['h140647','302 号三跨柱廊']
 ]]]:[]),
 ['Dundas 至 Queen',598,[
  ['dundas-day','登打士日间'],['dundas-gold','同一街口的斜阳'],['dundas-night','同一街口的夜景'],
  ['h140835','Willison Square 入口'],['h140762','Paul Lane Gardens'],['h140247','Cameron 与 Queen 转角'],
  ['h140780','Cameron 街公寓'],['h140132','Alexandra Park 社区设施'],['graffiti-platform','Queen 站台与步道'],
  ['hotpot','沿街餐馆'],['garment-rake','服装区斜看店面'],['queen-junction','Queen 交叉轨道']
 ]],
 ...(frames.facades9?.has('limit-lane')?[
 ['服装区南口与地图末端',600,[
    ['bay-197','197 号门前'],['bay-205','205 号门前'],['bay-pair','两处门牌的间距'],
    ['mini-bar-end','旧边界外的 MINI BAR 门面'],['mini-bar-inside','橱窗近景'],['mini-shop','酒吧入口与旁边的开间'],
    ['mini-south','与下一栋建筑的衔接'],['limit-sidewalk','人行道末端'],['limit-lane','道路末端的游戏边界标记']
 ]]]:[]),
 ['精度对照',108,[['reference-uc','University College 正门'],['reference-uc-rake','门廊斜视']]]
];
const labels={old:'改动前',round1:'初次合并',round2:'第二轮',final:'第六版',recheck:'第七版',facades8:'第八版','release-check8':'第八版',facades9:'第九版','release-check9':'第九版'};
const path=(r,k)=>r+'/'+k+'.jpg';
let count=0,pairs=0;
const gallery=sections.map(([title,id,shots])=>{
  const list=shots.map(([k,name])=>{
    const capture=rounds.filter(r=>frames[r].has(k)&&existsSync(join(base,path(r,k))));
    const last=capture.at(-1);
    if(!last)throw Error('Missing camera '+k);
    count++;
    const q=frames[last].get(k);
    const before=capture.find(r=>r!==last&&JSON.stringify(frames[r].get(k))===JSON.stringify(q));
    if(before)pairs++;
    const diff=before?'<button data-before="'+path(before,k)+'" data-last="'+path(last,k)+'" aria-pressed="false">对比'+labels[before]+'</button>':'';
    return '<figure><a href="'+path(last,k)+'"><img loading="lazy" src="'+path(last,k)+'" alt="'+name+'" width="1694" height="935"></a><figcaption><div>'+name+'<small>'+labels[last]+' · '+k+'</small></div>'+diff+'</figcaption></figure>';
  }).join('');
  return '<section><div class="bar"><h2>'+title+'</h2><a href="../../UofT%20Campus%203D.html?stop='+id+'">前往 M'+id+' ↗</a></div><div class="grid">'+list+'</div></section>';
}).join('');
const has=rel=>existsSync(join(base,rel));
const route = has('interactive-9/map-108.png') && has('checks-9b/spadina-city.log')
 ? `<div class="route"><a href="interactive-9/map-108.png"><img alt="同一个游戏地图上的跨区步行线" src="interactive-9/map-108.png"></a>
  <div><h2>在同一张地图里步行 3.25 公里</h2>
  <p>在铁路桥北侧的 <a href="../../UofT%20Campus%203D.html?stop=544">M544</a> 开始，按 M，输入 M600。选中 Queen 以南的目的地后开始步行。按 F 可以寻找沿途的店面或车站。</p>
  <p>导览正向 3,252 米，反向 3,255 米。街角的路缘、站台和实体栏杆会改变走法。M548 至 M606 对应原唐人街地点。</p>
  <nav><a href="checks-9b/spadina-city.log">步行记录</a><a href="checks-9b/spadina-beds.log">路面采样</a><a href="checks-9b/spadina-entrances.log">坡道和边界</a><a href="interactive-9/city.log">WebGPU</a><a href="interactive-9/city%20--webgl.log">WebGL 2</a></nav></div></div>` : '';
function performanceTable(){
  if(!['control9','9'].every(r=>has('perf-'+r+'/stats.json')))return '';
  const [old,now]=['control9','9'].map(r=>JSON.parse(read('perf-'+r+'/stats.json')));
  const places={college:'University College',bloor_spadina:'Bloor × Spadina',dundas:'Dundas',dupont:'Dupont',sullivan:'Sullivan',queen:'Queen'};
  if(!Object.keys(places).every(k=>old[k]&&now[k]))return '';
  const rows=Object.entries(places).map(([k,name])=>{
    const a=old[k],b=now[k], delta=100*(b.fps/a.fps-1);
    return '<tr><th scope="row">'+name+'</th><td>'+a.fps.toFixed(1)+'</td><td>'+b.fps.toFixed(1)+'</td><td>'+(delta>0?'+':'')+delta.toFixed(1)+'%</td><td>'+a.p99.toFixed(1)+'</td><td>'+b.p99.toFixed(1)+'</td></tr>';
  });
  if(has('perf-long9/stats.json')&&has('perf-control-long9/stats.json')){
    const before=JSON.parse(read('perf-control-long9/stats.json')),after=JSON.parse(read('perf-long9/stats.json'));
    for(const k of ['dundas','sullivan']){
      const a=before[k],b=after[k];
      if(!a||!b)continue;
      rows.push('<tr><th scope="row">'+places[k]+' · 24 秒</th><td>'+a.fps.toFixed(1)+'</td><td>'+b.fps.toFixed(1)+'</td><td>'+(100*(b.fps/a.fps-1)).toFixed(1)+'%</td><td>'+a.p99.toFixed(1)+'</td><td>'+b.p99.toFixed(1)+'</td></tr>');
    }
  }
  if(has('perf-pilot9/stats.json')&&has('perf-control-long9/stats.json')){
    const pilot=JSON.parse(read('perf-pilot9/stats.json')),control=JSON.parse(read('perf-control-long9/stats.json'));
    for(const k of ['dundas','sullivan']){
      const a=control[k],b=pilot[k];
      if(a&&b)rows.push('<tr><th scope="row">'+places[k]+' · M568 · 24 秒</th><td>'+a.fps.toFixed(1)+'</td><td>'+b.fps.toFixed(1)+'</td><td>'+(100*(b.fps/a.fps-1)).toFixed(1)+'%</td><td>'+a.p99.toFixed(1)+'</td><td>'+b.p99.toFixed(1)+'</td></tr>');
    }
  }
  return `<section><h2>High 画质的实机帧时间</h2>
    <p>同机 WebGPU，1920 × 1080，不限帧。每条路径各测 12 秒。南段按同一相机位置换算坐标。Dundas 和 Sullivan 调换两版的测试次序，再各测 24 秒。首轮南段只移动镜头。末两行将玩家放在唐人街 M568，现场车辆状态更接近原分区测试。高帧率下依然可能短暂停顿。P99 为第 99 百分位帧时间，数值越低越好。</p>
    <div class="scroll"><table><thead><tr><th>位置</th><th>分区版 FPS</th><th>第九版 FPS</th><th>变化</th><th>分区版 P99 毫秒</th><th>第九版 P99 毫秒</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>
    <p><a href="perf-control9/stats.json">分区版数据</a>　<a href="perf-9/stats.json">第九版数据</a>　<a href="perf-control-long9/stats.json">24 秒分区版</a>　<a href="perf-long9/stats.json">24 秒第九版</a>　<a href="perf-pilot9/stats.json">M568 复测</a>　短测只反映这台设备本次运行的情况。</p></section>`;
}
const sheet=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spadina · 街区实机复核</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1536px;padding:clamp(20px,4vw,64px);font:16px/1.6 system-ui,sans-serif;color:#182e31;background:#f5f4ed}a,button{color:#01695d;font-weight:600}a{text-underline-offset:4px}nav{display:flex;gap:21px;flex-wrap:wrap}h1{font-size:clamp(31px,5vw,66px);line-height:1.15;margin:28px 0 14px}header{padding-bottom:32px}p{max-width:52em}section{border-top:2px solid #163937;padding-bottom:46px}.bar,figcaption{display:flex;align-items:center;justify-content:space-between;gap:10px}h2{font-size:22px;margin:24px 0 18px}.grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(384px,100%),1fr))}figure{margin:0;background:white;box-shadow:0 3px 12px #2f453912}img{display:block;width:100%;height:auto}figcaption{padding:14px 16px;font-weight:600}small{display:block;color:#516663;font:12px/1.9 ui-monospace,monospace}button{border:1px solid;border-radius:5px;background:none;padding:8px;cursor:pointer;white-space:nowrap}button[aria-pressed=true]{color:white;background:#11645a}
.route{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,370px),1fr));background:#e1e9df;align-items:center;gap:24px}.route>div{padding:12px 24px 28px 12px}.route h2{margin:0}.scroll{overflow:auto}table{font-variant-numeric:tabular-nums;white-space:nowrap;width:100%;border-collapse:collapse}td,th{padding:10px 16px;text-align:right;border-bottom:1px solid #b0bfb5}th:first-child{text-align:left}thead{background:#e1e9df}
</style><header><nav><a href="../../UofT%20Campus%203D.html">进入游戏</a>${has('houses.html')?'<a href="houses.html">从北向南逐栋看</a>':''}<a href="round1/index.html">逐栋初审</a><a href="round2/index.html">逐栋复审</a><a href="recheck/index.html">第七版逐栋复验</a>${has('facades8/index.html')?'<a href="facades8/index.html">第八版正街专项</a>':''}<a href="facades9/index.html">第九版入口复查</a><a href="recheck/pair-review.html" >相邻立面对比</a></nav>
<h1>沿 Spadina 走到 Queen</h1><p>从铁路桥以北穿过校园西侧和唐人街到 Queen，按街区排列的 ${count} 个实机视角。点击图片可查看原图，${pairs} 个视角提供同机位对比。图注标明拍摄批次，画面均来自游戏。独立复查的 137 条正街记录中，31 条退回、105 条待实景确认、1 条缺少入口证据。</p>${route}</header>
${gallery}
${performanceTable()}
<script>
document.querySelectorAll('button').forEach(b=>{const label=b.textContent, fig=b.closest('figure'),cap=fig.querySelector('small'),title=cap.textContent;
 b.onclick=()=>{const prev=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',prev);b.textContent=prev?'返回新图':label;cap.textContent=prev?label.slice(2)+' · '+title.split(' · ')[1]:title;fig.querySelector('img').src=fig.querySelector('a').href=prev?b.dataset.before:b.dataset.last;}});
</script></html>`;
writeFileSync(join(base,'index.html'),sheet);
console.log({count,pairs});
