// Standalone registers for the new camera axes. The old h140667 observation
// sees distant new blocks: these are separate lots, not one giant shop.
import fs from 'node:fs';
import {join} from 'node:path';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades19';
const get=k=>JSON.parse(fs.readFileSync(join(base,k+'.json')));
const gallery=get('special'),reach=get('market/access').reach,glass=get('door-glass').rows;
const status={D:'待实景复核',L:'待实景复核',S:'退回',P:'退回',T:'退回',G:'退回',F:'退回',B:'需补证',C:'需补证'};
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const views=get('more');
const SW=+base.slice(-2)>=20?27:25;
const img=t=>'<figure><a href="../'+t.id+'.jpg"><img src="../'+t.id+'.jpg" loading="lazy"></a><figcaption>'+t.id+' · '+status[t.tag]+'<br>'+esc(t.note)+'</figcaption></figure>';
const sources=JSON.parse(fs.readFileSync(join(base,'../south10/refs19.json')));
const srcEast=JSON.parse(fs.readFileSync(join(base,'../west10/refs19.json')));
for(const dir of ['east','dundas']){
 const read=k=>get(dir+'/'+k),east=dir==='east';
 const probes=read('contact'),motion=read('motion'),surfaces=read('surfaces').lines;
 const votes=fs.readFileSync(join(base,dir,'judgements.txt'),'utf8').trim().split('\n').map(s=>{
  const [key,tag,...p]=s.trim().split(' '),note=p.join(' ');
  if(!key||!status[tag]||note.length<14)throw Error(s);
  return {key,tag,status:status[tag],note};
 });
 const photo=id=>{
  if(!fs.existsSync(join(base,id+'.jpg'))||!gallery[id]?.note||!status[gallery[id].tag])throw Error(id);
  return {id,...gallery[id]};
 };
 const rows=read('doors').map(q=>{
  const {key,id}=q;
  const t=probes.rows.find(t=>t.key===key).tests;
  const centre=t.find(t=>t.lateral===0);
  const c=t.filter(t=>t.radial!=null).sort((a,b)=>a.radial-b.radial);
  const contact={n:t.length,miss:t.length-c.length,freeInside:t.filter(q=>q.inside).length,min:c[0],max:c.at(-1),centre};
  const vote=votes.find(t=>t.key===key),walk=reach.find(t=>t.key===key),panes=glass.find(t=>t.key===key),surface=surfaces.find(t=>t.key===key),steps=motion.find(t=>t.key===key);
  if(!vote||(!walk&&id!==137502)||!centre||!panes||!surface||!contact.min)throw Error('Missing verification '+key);
  return {...vote,q,photo:q.views.map(photo),walk,contact,panes,surface,steps};
 });
 if(rows.length!==(east?13:SW))throw Error(dir+' number changed');
 const context=east?[]:views.filter(t=>t.id.startsWith('south19-h140667-')&&!rows.some(q=>q.q.views.includes(t.id))).map(t=>photo(t.id));
 const lots=[...new Set(rows.map(q=>q.q.id).concat(east?[]:[140593,140665]))].map(id=>{
   const foot=east?srcEast[id===137502?'h137502':'alink'+id]:sources['h'+id];
   const addresses=rows.filter(q=>q.q.id===id).map(t=>t.key);
   const prior=votes.find(t=>t.key==='h'+id);
   if(!addresses.length&&!prior)throw Error('Missing background '+id);
   return {id,addresses,prior,foot};
 });
 const images=[...rows.flatMap(t=>t.photo),...context];
 const summary={lots:lots.length,axes:rows.length,decisions:Object.fromEntries(Object.entries(Object.groupBy(rows,t=>t.status)).map(([k,l])=>[k,l.length])),context:lots.filter(t=>!t.addresses.length).map(t=>[t.id,t.prior.status]),views:images.length,unique:new Set(images.map(q=>q.id)).size,step:probes.increment,contacts:rows.reduce((n,q)=>n+q.contact.n,0)};
 if(summary.views!==(east?39:6+2*SW)||summary.unique!==summary.views||votes.length!==(east?13:SW+2))throw Error('Review all '+dir+' frames');
 fs.writeFileSync(join(base,dir,'review.json'),JSON.stringify({summary,lots,rows,context},null,2)+'\n');
 const title=east?'Kensington 东侧与 375 Queen':'Dundas 西段、Augusta 与 Kensington';
 let out='<!doctype html><html lang="zh-CN"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{margin:auto;max-width:1320px;background:#102229;color:#ebe9df;font:16px/1.6 system-ui;padding:2vw}a{color:#8ae5d1}section{border-top:1px solid #487578;padding:18px 0}article{padding:12px;background:#1b333a;margin:16px 0}aside{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:12px}img{display:block;width:100%;height:auto}figure{margin:0;overflow-wrap:anywhere}figcaption,small{font-size:14px;color:#bad4db}b{color:#ffc07e}</style><body><a href="../index.html">总表</a> · <a href="../methods.md">检验方法</a> · <a href="review.json">单项原始数据</a> · <a href="../door-glass.json">玻璃及最近实体</a><h1>'+title+'</h1>';
 out+='<p>'+(east?'9 处街门和 375 Queen 面北的两扇双门与两处固定窗。商铺现用情况与室内设计尚待实地资料。375 Queen 在市场步行网格以南，另做局部接触检测。':SW+' 个入口和两组界外建筑。两组界外建筑没有室外可达门轴，仅核查远景。街拍变更范围与原参考见<a href="../../south10/survey19.md">来源记录</a>。')+'</p>';
 out+='<p>所有照片均来自本轮 Campus。本组轴线 '+summary.axes+' 条，复核 '+summary.views+' 张照片。'+Object.entries(summary.decisions).map(([k,n])=>k+' '+n).join(' · ')+'。接触数值是实际允许靠近时身体与门框、拉手或玻璃的最小水平余量，负值为重叠；不代表实景合格。</p>';
 for(const lot of lots){
  out+='<section id="oid'+lot.id+'"><h2>市政轮廓 '+lot.id+'</h2>';
  if(lot.foot)out+='<small>建模方参考记录　'+esc(lot.foot[0])+' '+lot.foot.slice(1).map((t,i)=>'<a href="'+esc(t)+'">参考 '+(i+1)+'</a>').join(' ')+'</small>';
  if(lot.prior)out+='<p><b>'+lot.prior.status+'</b>　'+esc(lot.prior.note)+'</p>';
  for(const k of lot.addresses){
   const r=rows.find(t=>t.key===k),p=r.contact;
   const unit=t=>Math.round(t*10000)/10+' mm';
   out+='<article id="'+k+'"><h3>'+k+'　<b>'+r.status+'</b></h3><p>'+esc(r.note)+'</p><p>实体扫线 '+p.n+' 条，余量 '+unit(p.min.radial)+' 至 '+unit(p.max.radial)+'。'+(r.walk?r.walk.metres==null?'网格未达。':'最近可达路径约 '+Math.round(r.walk.metres)+' 米。':'另作 Queen 局部扫描。')+'门窗玻璃后的投影中位深度 '+(r.panes.gap[1]==null?'未测得':r.panes.gap[1]+' 米')+'。</p><aside>'+r.photo.map(img).join('')+'</aside></article>';
  }
  out+='</section>';
 }
 if(context.length)out+='<h2>街角与前后排</h2><aside>'+context.map(img).join('')+'</aside>';
 fs.writeFileSync(join(base,dir,'index.html'),out.replace('重叠；不代表','重叠。数据不能代表')+'</body></html>');
 console.log(dir,summary);
}
