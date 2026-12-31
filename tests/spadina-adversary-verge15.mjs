// Independent register of the eight approach views added beyond the western
// barriers. Measure resolved portals even where walking to them is disabled.
import fs from 'node:fs';
import { join } from 'node:path';
import { outerRings } from '../src/world/campus/dupont/brunswick-rings.js';

const base=process.env.EVIDENCE||'qa/spadina-adversary/facades15',dir=join(base,'verge');
const read=(file,d=dir)=>JSON.parse(fs.readFileSync(join(d,file+'.json')));
const save=(file,obj)=>fs.writeFileSync(join(dir,file+'.json'),JSON.stringify(obj,null,2)+'\n');
const shots=read('more',base).filter(t=>t.id.startsWith('edge15-'));
if(shots.length!==20)throw Error('Unmatched edge shots');
const entries={
  357647:[[3.878,533],[5.834,531]],357774:[[1.04,530],[8.935,532]],357776:[[.87,404],[7.469,402]],
  357809:[[.964,398]],357833:[[3.755,396],[5.082,394]],357974:[[.868,534]],359996:[[4.239,529]],
  360020:[[2.961/2,365],[(8.07+11.078)/2,367]],
};
const newer=/facades(?:1[6789]|2[0-9])$/.test(base);
if(newer){
 Object.assign(entries,{
  357647:[[1.013,533],[-.993,531]],357774:[[1.046,530],[-1.056,532]],357809:[[.944,400],[7.578,398]],
  357974:[[.961,534]],359996:[[4.192,529]],360020:[[1.161,365],[10.981,367],[23.743,369]]
 });
}
if(process.argv.includes('--freeze')){
 fs.mkdirSync(dir,{recursive:true});
 const records=Object.entries(outerRings).map(([id,[label,h,ring]])=>{
  const key='a'+id,[[x,y],[u,v]]=ring,w=Math.hypot(x-u,y-v),ux=(u-x)/w,uy=(v-y)/w;
  if(!newer&&id==='360020')entries[id].push([(20.962+w)/2,369]);
  const box=[Math.min(...ring.map(t=>t[0])),Math.min(...ring.map(t=>t[1])),Math.max(...ring.map(t=>t[0])),Math.max(...ring.map(t=>t[1]))];
  const pose=shots.find(t=>t.id==='edge15-'+key+'-front').view;
  const face={i:0,x:(x+u)/2,y:(y+v)/2,w,ux,uy,nx:uy,ny:-ux,road:label.includes('Brunswick')?'Brunswick Ave N':'Dupont St',entries:entries[id].map(([z,no])=>({offset:(z<0?z+w:z)-w/2,no}))};
  if(Math.hypot(face.x-pose[3],face.y-pose[4])>.01)throw Error('Wrong front wall '+key);
  return {id:+id,key,label,h,base:0,source:'Brunswick',zone:'Campus',ring,box,pose,face,pieces:[]};
 });
 if(records.length!==8||records.flatMap(t=>t.face.entries).length!==(newer?15:14))throw Error('Unexpected site count');
 save('inventory',records);
 console.log(records.map(q=>[q.key,q.label,q.face.entries.map(e=>e.no)]));
 process.exit();
}
const inventory=read('inventory'),rays=read('rays'),mass=read('massing').rows,supplement=read('supplement',base);
const votes=fs.readFileSync(join(dir,'judgements.txt'),'utf8').trim().split('\n').map(line=>{
 const [key,tag,...note]=line.split(' ');
 if(!['D','S','G','B','T'].includes(tag)||note.join(' ').length<18)throw Error(line);
 return {key,tag,note:note.join(' '),status:tag==='D'?'待实景复核':tag==='B'?'需补证':'退回'};
});
if(votes.length!==8)throw Error('All eight western edge sites require separate decisions');
const rows=inventory.map(q=>{
 const geodata=mass.find(t=>t.owner===q.key),face=rays.find(t=>t.key===q.key),views=supplement.filter(t=>t.key===q.key);
 const doors=q.face.entries.map(({no,offset},i)=>({no,x:q.face.x+q.face.ux*offset,y:q.face.y+q.face.uy*offset,profile:face.portals[i]}));
 const vote=votes.find(t=>t.key===q.key);
 if(!vote||face.portals.length!==doors.length||!views.length||views.some(t=>!fs.existsSync(join(base,t.path))))throw Error('Incomplete '+q.key);
 return {key:q.key,label:q.label,geodata,face,views,doors,...vote};
});
if(rows.flatMap(t=>t.views).length!==read('more',base).filter(q=>inventory.some(r=>r.key===q.key)).length)throw Error('Check every shot');
save('review',rows);
const f=(n,d=2)=>Number.isFinite(n)?n.toFixed(d):'—';
const img=t=>'<figure><a href="../'+t.path+'"><img loading="lazy" src="../'+t.path+'" alt="'+t.id+'"></a><figcaption>'+t.id+'　'+(t.free?'机位可站立':t.free===false?'机位受限':'非街面取景')+'<br>'+t.note+'</figcaption></figure>';
let html='<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Brunswick、Dupont 西界 · 八栋</title><style>body{max-width:1320px;margin:auto;padding:1rem;font:16px/1.6 system-ui;color:#173538;background:#eeefe9}section{background:white;padding:1rem;margin:1rem auto}a{color:#20544c}h2{margin:0}strong{color:#ab4618}.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(22rem,100%),1fr));gap:1rem}figure{margin:0}img{width:100%}</style><a href="../index.html">返回 541 项</a> · <a href="../dupont/index.html">西侧 15 处</a> · <a href="review.json">逐体块记录</a> · <a href="massing.json">市政轮廓</a> · <a href="rays.json">窗后和屋面剖面</a><h1>西口向外的八个体块</h1><p>位于当前通行边界外。本表只核实渲染和远近观感，边界外的特写不能当作走通证明。'+(newer?15:14)+' 个门位来自实包对应源码，标注为模型设计位置，部分门牌和窗格尚属推测。测绘高度按市政 2025 年 3D Massing 对照。首层法向剖面使用 5.5 厘米网格，屋顶采用 20.5 厘米网格。中位值不表示全窗或整屋合格。</p><section><h2>University College 南门 · 同场景对照</h2><div class="shots">'+supplement.filter(t=>['auc','reference-uc-rake'].includes(t.id)).map(img).join('')+'</div></section>';
for(const q of rows){
 const m=q.geodata;
 html+='<section id="'+q.key+'"><h2>'+q.label+'　<strong>'+q.status+'</strong></h2><p>'+q.note+'</p><p>市政记录 '+m.oid+'，平面交并比 '+f(100*m.iou,3)+'%，市政高度 '+f(m.height)+' 米。实包屋顶中位高度 '+f(q.face.roofMedian)+' 米，首层至 8.8 米窗后首个实面中位深度 '+f(q.face.clearMedian)+' 米。</p><p>模型门位 '+q.doors.map(t=>t.no+' ('+f(t.x)+', '+f(t.y)+')').join('、')+'</p><div class="shots">'+q.views.map(img).join('')+'</div></section>';
}
fs.writeFileSync(join(dir,'index.html'),html+'</html>');
console.log(rows.map(q=>[q.key,q.status,q.views.length,q.doors.length]));
