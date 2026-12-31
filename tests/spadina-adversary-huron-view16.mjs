// One judgement per physical door. Retain the rear building and its old
// sightlines separately. Do not count the two halves of a stair as lots.
import fs from 'node:fs';
import {join} from 'node:path';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades16',dir=join(base,'huron');
const read=k=>JSON.parse(fs.readFileSync(join(base,k+'.json')));
const walk=read('huron'),portals=read('huron-contact').rows,panes=read('huron-panes'),views=read('special');
const d=fs.readFileSync(join(dir,'judgements.txt'),'utf8').trim().split('\n').map(line=>{
 const [key,t,...words]=line.split(' ');
 const note=words.join(' '),status={D:'待实景复核',B:'需补证',G:'退回',F:'退回',S:'退回',P:'退回'}[t];
 if(!status||note.length<20)throw Error(line);
 return {key,status,t,note};
});
const imgs=Object.entries(views).filter(([id])=>/^r1[678]-h141303-/.test(id)).map(([id,op])=>({id,...op}));
if(imgs.length<29||imgs.some(q=>!fs.existsSync(join(base,q.id+'.jpg'))))throw Error('Missing Huron views');
if(new Set(d.map(t=>t.key)).size!==8||d.length!==8||walk.doors.length!==8)throw Error('Need eight paths');
const at=(id,n)=>id.startsWith('r18-h141303-'+n+'-')||id.startsWith('r16-h141303-'+n+'-')||
 n==='81'&&/^r17-h141303-(column|cmt|lait)/.test(id)||
 n==='75'&&/^r17-h141303-(po-sung|lemon)/.test(id);
const rows=walk.doors.map(p=>{
 const v=d.find(t=>t.key===p.no),contact=portals.find(t=>t.no===p.no),g=walk.verdicts.find(t=>t.no===p.no);
 const [address,level]=p.no.split('-'),pane=panes.probes.find(t=>String(t.no)===address&&t.part===level);
 if(!v||!g||!pane||!contact?.tests?.length)throw Error('Incomplete '+p.no);
 const values=contact.tests.map(t=>t.radial).filter(Number.isFinite),middle=contact.tests[(contact.tests.length-1)/2];
 const margin={min:Math.min(...values),max:Math.max(...values),n:values.length,atCentre:middle.radial,centreFirst:middle.first,centreOwner:middle.owner};
 return {...v,door:p,contact:margin,walk:g,pane,shots:imgs.filter(t=>at(t.id,address)).map(t=>t.id)};
});
const report={rows,windows:panes.probes.filter(t=>['shop','flat'].includes(t.part)),views:imgs};
fs.writeFileSync(join(dir,'review.json'),JSON.stringify(report,null,2)+'\n');
const refs={
 '75':['posung-herbs','lemon-holistic'],'77':['tian-jin-homemade-flavour'],'79':['yummy-yummy-dumplings'],'81':['lait-night-cafe','cmt8']
};
let html='<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>75–81 Huron · 门口和玻璃</title><style>body{max-width:1240px;margin:auto;padding:1rem;font:16px/1.65 system-ui;color:#1a2624;background:#f1efe6}section{background:white;padding:1.2rem;margin:1rem auto}a{color:#125840}h2{margin:.23rem 0}strong{color:#9a371f}.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(23rem,100%),1fr));gap:1rem}figure{margin:0}img{width:100%;height:auto}small{font-size:.94rem;color:#3d5952}</style><a href="../index.html">回到 541 项</a> · <a href="review.json">逐门记录</a> · <a href="source.md">实照与核对方法</a> · <a href="../huron.json">台阶</a> · <a href="../huron-contact.json">接触</a> · <a href="../huron-panes.json">窗后</a><h1>75–81 Huron Street 西面 · 四段八门</h1><p>按真实游戏上的上行和下行路线逐门记录，同一门牌的两扇门可能服务于同一家店。保留 141303 后翼原有的两张街面照，增拍的 '+imgs.length+' 张只计算一次。台阶高度、可达路线和玻璃后的模型深度是独立检查项。接触余量为玩家触碰前最后一个可站立采样点，负值表示与加载网格重合。与真实门店同角度的核对仍有缺口。</p>';
const img=q=>'<figure><a href="../'+q.id+'.jpg"><img loading="lazy" src="../'+q.id+'.jpg" alt="'+q.id+'"></a><figcaption><small>'+q.id+'</small><br>'+q.note+'</figcaption></figure>';
html+='<section><h2>University College 正门对照</h2><div class="shots">'+img({id:'auc',note:'正面 · 逐层石饰与门后进深'})+img({id:'reference-uc-rake',note:'斜面 · 门框厚度、外台阶和墙体起伏'})+'</div></section>';
const num=(x,scale=1)=>Number.isFinite(x)?(x*scale).toFixed(scale>1?1:3):'—';
for(const n of ['81','79','77','75']){
 html+='<section id="h'+n+'"><h2>'+n+' Huron</h2><small>唐人街商会 '+refs[n].map(k=>'<a href="https://chinatownbia.com/stores/'+k+'/">'+k+'</a>').join(' · ')+'</small>';
 for(const r of rows.filter(t=>t.key.startsWith(n))){
  const {walk:w,contact:c,pane:p,door:u}=r;
  html+='<h3>'+(r.key.endsWith('upper')?'上行':'下行')+'　<strong>'+r.status+'</strong></h3><p>'+r.note+'</p><p>门中心 ('+num(u.x)+', '+num(u.y)+')。入户路线 '+w.lines+' 条，异常 '+w.bad+' 条。阶面及平台 '+w.tests+' 点，缺承托 '+w.missing+'，与预期高度不符 '+w.mismatch+'，疑似身体高度穿插 '+w.head+'。'+c.n+' 条门接触线，中心距实体 '+num(c.atCentre,1000)+' 毫米，最小 '+num(c.min,1000)+' 毫米，最大 '+num(c.max,1000)+' 毫米。门上可见玻璃 '+p.visible+' 点，未遇本组正面 '+p.through+' 点，背后首个正面中位深度 '+num(p.median)+' 米。</p>';
 }
 html+='<div class="shots">'+imgs.filter(q=>at(q.id,n)).map(img).join('')+'</div></section>';
}
html+='<section><h2>侧墙、檐牌及屋面</h2><div class="shots">'+imgs.filter(q=>!['81','79','77','75'].some(n=>at(q.id,n))).map(img).join('')+'</div></section>';
fs.writeFileSync(join(dir,'index.html'),html+'</html>');
console.log(rows.map(r=>[r.key,r.status,r.walk.bad,r.contact.min,r.contact.max]));
