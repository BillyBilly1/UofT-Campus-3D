// Evidence ledger for new eastern houses and the Peter Street corner.
// All probes are taken from the same built Campus snapshot as the photos.
import fs from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades20';
const d=join(base,'beverley');
const load=(name,dir=d)=>JSON.parse(fs.readFileSync(join(dir,name+'.json'),'utf8'));
const read=(name)=>load(name,base);
const survey=load('survey'),doors=load('doors'),stops=load('contact').rows;
const surfaces=load('surfaces').lines,glass=load('door-glass').rows;
const reach=read('market/access').reach,notes=read('special');
const refs=read('../south10/refs20'),peter=read('../south10/refs-peter20');
const tags={S:'退回',F:'退回',G:'退回',T:'退回',B:'需补证',C:'需补证',D:'待实景复核',L:'待实景复核'};
const votes=fs.readFileSync(join(d,'judgements.txt'),'utf8').trim().split('\n').map(line=>{
 const [key,tag,...words]=line.trim().split(' '),note=words.join(' ');
 assert.ok(note.length>=12 && tags[tag],line);
 return {key,tag,note,status:tags[tag]};
});
assert.equal(new Set(votes.map(q=>q.key)).size,72);
const rows=doors.map(door=>{
 const {key,id,no,views}=door,lot=survey.find(q=>q.id===id);
 const check=lot.doors.find(q=>q.key===key);
 const vote=votes.find(q=>q.key===key);
 const tests=stops.find(q=>q.key===key).tests;
 const margins=tests.map(t=>t.radial).filter(Number.isFinite);
 const stop={count:tests.length,hits:margins.length,min:margins.length?Math.min(...margins):null,max:margins.length?Math.max(...margins):null};
 const step=surfaces.find(q=>q.key===key).centre;
 const pane=glass.find(q=>q.key===key);
 const walk=reach.find(q=>q.key===key);
 const name=check.matchingNumber[0]?.[1][2]||check.neighbourNumbers[0]?.[1][2]||(no+' · Queen Street 附属入口');
 const source=peter['h'+id]||refs['south20-h141267-'+id+'-'+no]||Object.entries(refs).find(([k])=>k.includes('-'+id+'-'))?.[1];
 for(const k of views)assert.ok(fs.existsSync(join(base,k+'.jpg'))&&notes[k]?.note,k);
 assert.ok(vote&&step&&pane&&walk,key);
 return {...vote,name,door,check,stop,step,gap:pane.gap,metres:walk.metres,source};
});
const summary={rows:rows.length,owners:survey.length,photos:new Set(rows.flatMap(q=>q.door.views)).size,
 decisions:Object.fromEntries(Object.entries(Object.groupBy(rows,r=>r.status)).map(([k,v])=>[k,v.length])),
 exterior:rows.filter(q=>!q.check.matchingNumber.length).map(q=>q.key),
 disconnected:rows.filter(q=>q.metres==null).map(q=>q.key),
 probes:rows.reduce((n,r)=>n+r.stop.count,0)};
console.log(summary);
fs.writeFileSync(join(d,'review.json'),JSON.stringify({summary,rows},null,2)+'\n');
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mm=v=>v==null?'未命中':(v*1000).toFixed(1)+' mm';
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Beverley 与 Peter 逐门复查</title><style>body{margin:auto;padding:2vw;max-width:1200px;font:16px/1.65 system-ui;background:#f6f5ef;color:#192625}article{padding:1rem;background:white;margin:1rem 0;border-top:2px solid #407164}h1,h2,p{margin:.4em 0}a{color:#326251}b{color:#9a5128}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:1em}figure{margin:0}img{display:block;width:100%}small,figcaption{font-size:.9em;color:#536766;overflow-wrap:anywhere}</style><body>';
html+='<nav><a href="../index.html">逐户复查</a> · <a href="survey.json">市政测绘</a> · <a href="review.json">逐门记录</a> · <a href="contact.json">门前实体</a> · <a href="surfaces.json">门前台阶</a> · <a href="motion.json">侧向步行</a> · <a href="../market/access.json">主街进路</a> · <a href="door-glass.json">玻璃后方</a></nav>';
html+='<h1>Beverley 与 Peter 街口</h1><p>第 20 轮。东侧 65 个入口，Peter 与 Queen 街角 7 个。各门共用 '+summary.photos+' 个照片编号。'+Object.entries(summary.decisions).map(([k,v])=>k+' '+v).join(' · ')+'。</p><p>37 处楼体按市府 2025 年体量复算。369 Queen 使用门牌点 10486300。门牌数字与楼体平面内部地址点匹配只能辅助定位，仍需核实街名、开口和实际用途。152 Beverley 的市府点 7796264 链接至 150 号 7796186，点在 140885 外约 3.81 米，门位待查。369A 单列为附属入口。</p>';
html+='<p>从 Spadina 向门扇方向找一条连续、可站立的路径。接触余量以最后一个可站点测玩家圆盘边缘到实物的距离，负值表示擦入。脚面偏差按门心及左右各 16 厘米处的可站点检查，窗内深度只统计正向可见玻璃。<a href="../../south10/survey20.md">建模资料</a> · <a href="https://open.toronto.ca/dataset/3d-massing/">City of Toronto 3D Massing</a> · <a href="https://open.toronto.ca/open-data-licence/">Open Government Licence – Toronto</a>。</p>';
for(const r of rows){
 const {door,stop,step,status,name,metres,gap,note,source}=r;
 const lot=survey.find(q=>q.id===door.id);
 html+='<article id="'+r.key+'"><small>'+r.key+' · '+(lot.basis==='massing'?'轮廓交并比 '+(lot.iou*100).toFixed(2)+'%':'未登记楼体轮廓')+'</small><h2>'+esc(name)+'　<b>'+status+'</b></h2><p>'+esc(note)+'</p><p>'+(metres==null?'网格未连通':'主街进路 '+metres+' 米')+'。实物命中 '+stop.hits+'/'+stop.count+'，余量 '+mm(stop.min)+' 至 '+mm(stop.max)+'。脚面偏差超过 75 毫米的有 '+step.over75mm+'/'+step.n+' 点。门上可见玻璃后首个实物的中位深度 '+mm(gap[1])+'。</p>';
 if(source)html+='<details><summary>建模组来源与推断</summary>'+esc(source[0])+' '+source.slice(1).map((url,i)=>'<a href="'+esc(url)+'">参考 '+(i+1)+'</a>').join(' ')+'</details>';
 html+='<section>'+door.views.map(k=>'<figure><a href="../'+esc(k)+'.jpg"><img src="../'+esc(k)+'.jpg" loading="lazy" alt="'+esc(k)+'"></a><figcaption>'+esc(k)+' · '+esc(notes[k].note)+'</figcaption></figure>').join('')+'</section></article>';
}
fs.writeFileSync(join(d,'index.html'),html+'</body></html>');
