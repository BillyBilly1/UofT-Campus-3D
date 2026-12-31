// The lower shop and the retail unit on the high landing share an address.
// Keep both in the comparison without inheriting the upstairs verdict.
import fs from 'node:fs';
import {join} from 'node:path';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades20';
const read=k=>JSON.parse(fs.readFileSync(join(dir,k+'.json')));
const shots=read('special'),well=read('market/well44'),s=well.summary;
const portal=read('market/access').reach.find(t=>t.key==='m140285-44-lower');
const codes={D:'待实景复核',B:'需补证',C:'需补证',F:'退回',S:'退回',G:'退回',P:'退回',T:'退回'};
const esc=q=>String(q).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const version=dir.slice(-2);
const rows=['left','axis','rake','leaf','evening','night'].map(k=>{
 const id='r'+version+'-alink140637-coffee-'+k;
 if(!shots[id]?.note||!fs.existsSync(join(dir,id+'.jpg')))throw Error(id);
 return {id,...shots[id],status:codes[shots[id].tag]};
});
const vote=read('market/lower44-vote');
if(!portal||!codes[vote.tag]||vote.note.length<15)throw Error('Missing lower-shop decision');
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>44 Kensington 下层入口</title><style>body{margin:auto;max-width:1190px;padding:3vw;background:#0e2126;color:#ecf9f8;font:16px/1.7 system-ui}a{color:#8ae7eb}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));gap:1rem}figure{margin:0;padding:1rem;background:#203a40}img{width:100%}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:.4rem;border-bottom:1px solid #33545d}strong{color:#ffce8a}section{overflow:auto}small{overflow-wrap:anywhere;color:#abd5dc}</style><body>';
html+='<a href="../index.html">总表</a> · <a href="index.html">市场 73 门</a> · <a href="well44.json">检测数据</a> · <a href="access.json">步行路线</a> · <a href="../door-glass.json">窗后实物</a> · <a href="source.md">实景资料</a>';
if(version==20)html+='<p>踏步边界另见 <a href="well44--0.0001.json">−0.1 mm</a> · <a href="well44-0.0001.json">+0.1 mm</a> · <a href="well-sides.json">井内墙面</a> · <a href="../r20-alink140637-pair-down.jpg">20/22 地下室</a></p>';
html+='<h1>44 Kensington 下层入口</h1><p>第 '+version+' 轮 · <strong>'+codes[vote.tag]+'</strong>　'+esc(vote.note)+'</p>';
html+='<p>上层入口另见<a href="../r'+version+'-alink140637-140285-44-wall.jpg">上层门与台阶</a>。本页检查低于街道的下层入口、路缘、踏步和墙体。脚下支持偏差超过 45 毫米的点逐一复核，头部上方不足 1.84 米的投影另列。</p>';
html+='<main>'+rows.map(r=>'<figure><a href="../'+r.id+'.jpg"><img src="../'+r.id+'.jpg"></a><figcaption><small>'+r.id+'</small><br><strong>'+r.status+'</strong>　'+esc(r.note)+'</figcaption></figure>').join('')+'</main>';
html+='<h2>可站区域</h2><section><table><tr><th>位置</th><th>样点</th><th>缺底</th><th>地面偏差</th><th>上方投影</th></tr>';
for(const [k,title]of [['free','全入口'],['well','低处'],['middle','中段'],['door','左扇前']]){
 const q=s[k]; html+='<tr><td>'+title+'</td><td>'+q.samples+'</td><td>'+q.missing+'</td><td>'+q.unsupported.n+'</td><td>'+q.obstruction.n+'</td></tr>';
}
html+='</table></section><p>各组范围相互包含。步行网格从 Spadina 到入口前'+(portal.metres==null?'未找到路径':'约 '+Math.round(portal.metres)+' 米')+'。正向实走 '+well.axis.length+' 组来回，异常 '+s.failed+' 组。侧面可站起点 '+s.sideStarts+' 处，越栏 '+s.leak+' 条。斜向和侧向单帧高度超限 '+s.outlier+' 条。</p>';
html+='<section><table><tr><th>沿墙米数</th><th>速度</th><th>入门高度</th><th>回街高度</th><th>最高单步</th></tr>';
for(const {up,down}of well.axis) html+='<tr><td>'+down.start[0]+'</td><td>'+(down.fast?'快':'常速')+'</td><td>'+down.end[2]+'</td><td>'+up.end[2]+'</td><td>'+Math.max(up.maximum,down.maximum)+'</td></tr>';
html+='</table></section></body></html>';
fs.writeFileSync(join(dir,'market/lower44.html'),html);
