// Keep the new municipal lots separate from the 541-record retest cohort.
// Read judgements only after the independent visual inspection of this run.
import fs from 'node:fs';
import {join} from 'node:path';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades13',dir=join(base,'dupont');
const read=(k,d=dir)=>JSON.parse(fs.readFileSync(join(d,k+'.json')));
const inventory=read('inventory'),refs=read('../dupont12/revision13',base);
const latest=/facades(?:1[456789]|2[0-9])$/.test(base);
if(latest)refs.unshift(...read('../dupont12/revision14',base));
const status={D:'待实景复核',S:'退回',T:'退回',P:'退回',G:'退回',B:'需补证',C:'需补证'};
const mass=read('massing').rows,rays=read('rays'),doors=read('landings');
const approaches=read('entrance-rays'),mesh=read('dupont-treads',base).rows;
const supplement=read('supplement',base),main=read('rays',base).find(q=>q.key==='auc');
const sight=read('supplement-sightlines',base),cams=read('additions',base);
const reviews=fs.readFileSync(join(dir,'judgements.txt'),'utf8').trim().split('\n').map(line=>{
 const [key,tag,...note]=line.split(' ');
 if(!status[tag]||note.join(' ').length<15)throw Error('Incomplete lot observation '+key);
 return {key,status:status[tag],tag,note:note.join(' ')};
});
if(reviews.length!==inventory.length)throw Error('Require separate judgements on every lot');
const rows=inventory.map(q=>{
 const {key,id}=q,ref=refs.find(t=>t.key===key),shots=supplement.filter(t=>t.key===key);
 if(!shots.length||shots.some(t=>!fs.existsSync(join(base,t.path))))throw Error('Missing photos '+key);
 const views=shots.map(t=>({...t,walkable:sight.find(o=>o.id===t.id)?.free,street:cams.find(o=>o.id===t.id)?.street}));
 const entries=doors.filter(t=>t.key===key).map((d,j)=>{
   const c=mesh.filter(t=>t.key===key)[j],probe=approaches.filter(t=>t.owner===key)[j];
   return {...d,stop:c.tests[3].first,visible:c.tests[3].contact,gaps:c.tests.map(t=>t.gap),probe};
 });
 const review=reviews.find(t=>t.key===key);
 if(!review)throw Error('Missing '+key);
 return {key,id,label:q.label,...review,views,entries,rays:rays.find(t=>t.key===key),city:mass.find(t=>t.owner===key),evidence:ref.support};
});
if(rows.flatMap(r=>r.views).length<26||rows.flatMap(r=>r.entries).length!==(latest?17:6))throw Error('Wrong sample set');
fs.writeFileSync(join(dir,'review.json'),JSON.stringify(rows,null,2)+'\n');
const esc=t=>String(t??'—').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const f=(n,w=2)=>typeof n==='number'?n.toFixed(w):'—';
const number=t=>t< -138?370:t< -135?368:t< -131?366:t< -125?364:t< -120?362:360;
const pic=t=>'<figure><a href="../'+esc(t.path)+'"><img loading="lazy" src="../'+esc(t.path)+'" alt="'+esc(t.id)+'"></a><figcaption>'+esc(t.id)+'　'+(t.street===false?'非步行视点':t.walkable===false?'该视点不可站立':'街面视角')+'<br>'+esc(t.note)+'</figcaption></figure>';
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Dupont 西口 · 第 13 包增补</title><style>body{margin:auto;max-width:1400px;color:#152e29;background:#efefe9;font:16px/1.6 system-ui,pingfang sc,sans-serif;padding:1rem}section{background:white;border:1px solid #c7cfc7;margin:1rem 0;padding:1rem}h1,h2{margin:.25rem 0}a{color:#164e41}strong{color:#aa3816}.images{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:1rem}figure{margin:0}img{width:100%;display:block}figcaption{font-size:.92rem;color:#44645c}p{max-width:110ch}</style><header><a href="../index.html">回到 541 项复查</a> · <a href="review.json">逐栋记录</a> · <a href="../../dupont12/revision13.json">建模组资料说明</a> · <a href="../sections.json">边界实测</a><h1>Dupont 西口新增四栋</h1><p>四个市政轮廓，六个 Dupont 门牌和 539 Brunswick 转角楼。26 个独立机位另列，均已包含在总照片数内。市政轮廓用来查体量，技术测线查现有模型。两者均不能单独确认立面及内部陈设与实景相符。</p></header>';
if(latest)html=html.replace('第 13 包增补','第 '+base.slice(-2)+' 包增补')
.replace('新增四栋','十五个体块')
.replace('四个市政轮廓，六个 Dupont 门牌和 539 Brunswick 转角楼。26 个独立机位另列','九个市政轮廓、六个按 OSM 轮廓细分的门牌。'+rows.flatMap(t=>t.views).length+' 个机位另列')
.replace('建模组资料说明</a>','上轮建模组资料说明</a> · <a href="../../dupont12/revision14.json">最新西口建模资料</a> · <a href="extension.json">边界和进路</a>');
if(/facades(?:1[56789]|2[0-9])$/.test(base))html=html.replace('</header>', '<p><a href="source.md">六户实照核查</a> · <a href="../verge/index.html">另列周边八栋</a>。据 <a href="https://urbantoronto.ca/forum/attachments/cc93f53e-f952-47d9-ae14-8d64365035ac-jpeg.300163/">Dupont 北面</a>与<a href="https://urbantoronto.ca/forum/attachments/e731d5c7-073e-4a18-9d6e-e26dd165245a-jpeg.300162/">Brunswick 东面</a>施工照片，六户确有相同的门窗节奏。353 位于最东端，向东有外梯，北侧台基连续。照片仍有临时设施，未确认完工后门扇状态。</p></header>');
html+='<section><h2>University College 正门对照</h2><p>同一渲染设置下，实测主门区每平方米的细部边线为 '+f(main.trimEdges)+' 米，残余凹凸边线为 '+f(main.reliefEdges)+' 米。数值仅供核查，没有按比例决定是否通过。复核还检查立面组成、门洞层次、窗后陈设、基础收口和同类重复。</p><div class="images">'+supplement.filter(t=>['auc','reference-uc-rake'].includes(t.id)).map(pic).join('')+'</div></section>';
for(const r of rows){
 const a=r.rays,m=r.city,where=m.basis==='OSM'?'OSM way '+m.way+'，不以未分户市政面叠放推断体量。':'市政 2025 记录 '+r.id+'，体块平面交并比 '+f(100*m.iou,3)+'%，中心相距 '+f(m.centreOffset,3)+' 米。市政均高 '+f(m.height,3)+' 米。';
 html+='<section id="'+r.key+'"><h2>'+esc(r.label)+'　<strong>'+r.status+'</strong></h2><p>'+esc(r.note)+'</p><p>'+where+'模型目标高 '+f(m.surveyHeight)+' 米，实包屋面中位高 '+f(a.roofMedian)+' 米。细部边线 '+f(a.trimEdges)+' 米/平方米，窗后首个不透明面的中位距离 '+f(a.clearMedian)+' 米。</p><p>资料与推测范围。'+esc(r.evidence)+'</p>';
 for(const e of r.entries)html+='<p>'+([357856,357814,357834].includes(r.id)?number(e.entry[0])+' 号':'')+'门轴 ('+e.entry.join(', ')+')，台阶前 45 厘米到步道'+(e.pass?'可达':'受阻')+'。从外侧靠近，中心线停在距入口 '+f(e.stop,3)+' 米，实包低位实体接触点为 '+f(e.visible,3)+' 米。可通行范围止于台阶。</p>';
 html+='<div class="images">'+r.views.map(pic).join('')+'</div></section>';
}
html+='<footer><a href="massing.json">市政体量</a> · <a href="landings.json">六门步道</a> · <a href="../dupont-treads.json">台阶低位接触</a> · <a href="../dupont-contact.json">较高构件接触</a> · <a href="rays.json">立面剖面</a> · <a href="entrance-rays.json">入口剖面</a></footer></html>';
if(latest)html=html.replace('六门步道','17 条进路').replaceAll('台阶前 45 厘米','台阶或门前 45 厘米').replaceAll('可通行范围止于台阶。','按实物接触点核查，未要求穿过封闭门。');
fs.writeFileSync(join(dir,'index.html'),html);
console.log(rows.map(r=>[r.key,r.status,r.views.length,r.entries.length]));
