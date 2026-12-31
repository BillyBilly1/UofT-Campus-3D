// Reproject local first-hit probes in the actual recorded, Z-up viewer.
// Preserve the original JPEG. Draw an independent overlay with CSS.
import fs from 'node:fs';
const root=process.env.EVIDENCE??'qa/spadina-adversary/facades14';
const data=n=>JSON.parse(fs.readFileSync(root+'/'+n+'.json','utf-8'));
const snap=Object.fromEntries(fs.readFileSync(root+'/log.jsonl','utf8').trim().split('\n').map(l=>{const v=JSON.parse(l);return [v.name,v]}));
const records=data('firsthit');
const live=process.argv.includes('--partial');
const standard=1694/935,ratio=.5*1.49;
const all=data('rays');
for(const other of ['dupont/rays','verge/rays','market/rays'])if(fs.existsSync(root+'/'+other+'.json'))all.push(...data(other));
const groups=Object.fromEntries(all.map(q=>[q.key,q.groups]));
if(/facades(?:1[56789]|2[0-9])$/.test(root)){
 const src=JSON.parse(fs.readFileSync('.cache/Campus-groups.json','utf8'));
 const garage='A'+(1+src.findIndex(q=>q.name.includes('Green P garage')));
 groups.alink140658s1=groups.alink140658s9=[garage];
}
if(fs.existsSync(root+'/glass-uses.json')){
 const all=data('glass-uses');
 for(const t of all)if(t.source==='firsthit'&&t.balcony&&records[t.index]?.id===t.shot)records[t.index].balcony=t.balcony;
}
for(const r of records){
 const f=snap[r.id];
 r.owns=groups[r.key]?.includes(r.pane?.group)??false;
 if(!f){if(!live)throw Error('Missing '+r.id);continue}
 const [x,y,z,A,B]=f.actual, a=A*Math.PI/180,b=B*Math.PI/180;
 const [dx,dy,dz]=r.sample.map((t,i)=>t-f.eye[i]),v=Math.cos(a)*dx+Math.sin(a)*dy;
 const depth=v*Math.cos(b)+dz*Math.sin(b);
 const h=.5+ratio*(dx*Math.sin(a)-dy*Math.cos(a))/(depth*standard),k=.5-ratio*(Math.cos(b)*dz-Math.sin(b)*v)/depth;
 r.inView=depth>0&&h>0&&h<1&&k>0&&k<1&&Math.hypot(...f.eye.map((n,i)=>n-r.o[i]))<.015;
 r.uv=[h,k];
}
const status={empty:'正面未命中',far:'首正面在玻璃后 15 米以外',backed:'15 米内有正面',occluded:'玻璃前另有正面','no-close-pane':'未命中近玻璃'};
const fmt=n=>Number(n.toFixed(3)).toString(),classify=t=>t.balcony&&t.inView?'室外栏板':!t.inView?'不可见':(t.owns?'目标组':'其他组')+(t.state==='empty'||t.state==='far'?'待查':'对照');
const stat=Object.fromEntries(Object.entries(Object.groupBy(records,classify)).map(([k,l])=>[k,l.length]));
const target=records.filter(t=>classify(t)==='目标组待查');
console.log('groups',stat,'distinct target views',new Set(target.map(t=>t.id)).size,'keys',new Set(target.map(t=>t.key)).size);
const row=(title,q)=>q?title+'　'+q.group+'　('+q.point.join(', ')+')　距眼点 '+fmt(q.l)+' m':'';
let page='<!doctype html><html lang="zh-Hans"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spadina · 玻璃后方的射线与现场照片</title><style>body{background:#132125;color:#eaf4f5;font:16px/1.7 system-ui;margin:auto;padding:2em;max-width:1400px}article{padding:1em 0;border-top:1px solid #55737b}a{color:#81e0cd}header{position:sticky;top:0;background:#132125;padding:.4em;z-index:2}figure{position:relative;margin:0}img{display:block;width:100%;aspect-ratio:1694/935}i{position:absolute;height:2.5%;aspect-ratio:1;border-radius:50%;border:2px solid #fc3;box-shadow:0 0 0 1px #1a1822;transform:translate(-50%,-50%);pointer-events:none}input,select{padding:8px}#n{padding:1em;}</style><h1>玻璃后方的实包射线</h1><p><a href="index.html">逐户对照</a> · <a href="firsthit.json">交点</a> · <a href="screen.json">投影</a></p><p>从指定街景眼点检查候选缺口，以每个连通区的一个样本投影。黄圈是复核位置，点击原片可看无圈实图。双面玻璃、多层陈设、天然门洞和相邻组遮挡均需逐处辨别。正面未命中指从眼点至立面后约 46 米端点，不能单凭此值判定画面漏景。投影使用实机视向、画幅和基础视场角。视野外的样本只列数值。</p><header><input id="q" placeholder="编号或分组"><select id="f"><option>目标组待查</option><option>其他组待查</option><option>室外栏板</option><option>目标组对照</option><option>其他组对照</option><option>不可见</option><option>全部</option></select><span id="n"></span></header>';
for(const [i,t] of records.entries()){
 const c=classify(t),[h,k]=t.uv??[0,0];
 page+='<article id="probe-'+i+'" data-q="'+[t.key,t.id,t.pane?.group,t.rev?.group,t.front?.group].join(' ')+'" data-c="'+c+'" hidden><h3>#'+i+' · '+t.key+' / '+t.id+' · '+status[t.state]+(t.balcony?' · 已核为阳台栏板，平面外挑 '+fmt(t.balcony.surface)+' 米':'')+'</h3>'+[row('玻璃',t.pane),row('逆面',t.rev),row('正面',t.front)].filter(Boolean).join('<br>')+(t.inView?'<figure><a href="'+t.id+'.jpg"><img alt="'+t.id+'" loading="lazy" src="'+t.id+'.jpg"></a><i style="left:'+100*h+'%;top:'+100*k+'%"></i></figure>':'')+'</article>';
}
page+='<script>const q=document.getElementById("q"),f=document.getElementById("f");function update(){let n=0;for(const el of document.querySelectorAll("article")){el.hidden=!(f.value==="全部"||el.dataset.c===f.value)||!el.dataset.q.toLowerCase().includes(q.value.trim().toLowerCase());n+=Number(!el.hidden)}document.getElementById("n").textContent=n+" 条样本"}q.oninput=f.onchange=update;update()</script></html>';
fs.writeFileSync(root+'/screen.json',JSON.stringify({status:stat,records},null,2)+'\n');
fs.writeFileSync(root+'/screen.html',page);
