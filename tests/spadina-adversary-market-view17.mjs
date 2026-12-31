// 22 new city footprints, 65 independent street entrances. A manual
// judgement accompanies each opening and each of its actual three photos.
import fs from 'node:fs';
import {join} from 'node:path';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades17',dir=join(d,'market');
const read=(k,parent=false)=>JSON.parse(fs.readFileSync(join(parent?d:dir,k+'.json')));
const access=read('access'),city=read('city'),walk=read('walk'),doors=read('doors'),contacts=read('contact').rows,exposures=read('sky');
const inventory=read('inventory'),rays=read('rays'),sightlines=read('firsthit',true),images=read('special',true);
const status={S:'退回',F:'退回',T:'退回',G:'退回',P:'退回',B:'需补证',C:'需补证',D:'待实景复核',L:'待实景复核'};
const lines=fs.readFileSync(join(dir,'judgements.txt'),'utf8').trim().split('\n');
const votes=lines.map(line=>{
 const [k,t,...words]=line.split(' ');const note=words.join(' ');
 if(!status[t]||note.length<13)throw Error('Check note '+line);
 return {key:k,tag:t,note,status:status[t]};
});
const version=Number(d.match(/facades(\d+)$/)?.[1]||17),expected=version>=19?73:version>=18?67:65,lotCount=version>=19?25:22;
const surfaces=version>=18?read('surfaces').lines:[],movement=version>=18?read('cross').rows:[];
const old=version>=18?JSON.parse(fs.readFileSync(join(d,'../facades'+(version-1)+'/market/review.json'))).rows:[];
if(votes.length!==expected||new Set(votes.map(t=>t.key)).size!==expected||inventory.length!==lotCount)throw Error('Expected 22 lots and '+expected+' frontage notes');
const rows=doors.map(e=>{
 const vote=votes.find(t=>t.key===e.key),lot=inventory.find(t=>t.key===e.owner);
 const photo=e.views.map(id=>({id,...images[id]}));
 if(!vote||!lot||photo.some(t=>!t.note||!fs.existsSync(join(d,t.id+'.jpg'))))throw Error(e.key);
 const paths=walk.find(t=>t.key===e.key),fromRoad=access.reach.find(t=>t.key===e.key);
 const tests=contacts.find(t=>t.key===e.key).tests;
 const compact=t=>({centre:t.lateral===0,offset:t.lateral,position:t.position,gap:t.radial,nearest:t.nearest,tag:t.owner});
 const c=tests.map(compact),centre=c.find(t=>t.centre);
 const best=c.filter(t=>t.gap!=null).sort((a,b)=>a.gap-b.gap);
 const contact={n:c.length,centre,min:best[0],max:best.at(-1),noContact:c.filter(t=>t.gap==null).length};
 const mesh=rays.find(t=>t.key===e.key);
 if(!mesh||!centre||!best.length||paths.paths.length!==11)throw Error('Missing measurements '+e.key);
 const windows=exposures.filter(t=>t.key===e.key).map(({id,glassOnly,behindGlass})=>({id,glassOnly,behindGlass}));
 const first=sightlines.filter(t=>t.key===e.key);
 const surface=surfaces.find(t=>t.key===e.key),axis=movement.find(t=>t.key===e.key),prior=old.find(t=>t.key===e.key);
 if(version>=18&&(!surface||!axis||(!prior&&axis.shift!=null)))throw Error('Missing secondary evidence for '+e.key);
 return {...vote,door:e,h:lot.h,parcel:lot.id,paths,fromRoad,contact,mesh,windows,first,photo,surface,axis,prior:prior&&{status:prior.status,note:prior.note}};
});
const lots=inventory.map(q=>({city:city.find(v=>v.id===q.id),key:q.key,lot:q.id,h:q.h,ring:q.ring,roof:rays.find(t=>t.key===q.key),doors:rows.filter(t=>t.door.owner===q.key).map(t=>t.key)}));
const hist=rows=>Object.fromEntries(Object.entries(Object.groupBy(rows,t=>t.status)).map(([k,l])=>[k,l.length]));
const summary={lots:lots.length,doors:rows.length,judgements:hist(rows),views:rows.flatMap(t=>t.photo).length,runs:rows.flatMap(t=>t.paths.paths).length,contacts:rows.reduce((n,t)=>n+t.contact.n,0)};
fs.writeFileSync(join(dir,'review.json'),JSON.stringify({summary,lots,rows},null,2)+'\n');
console.log(summary);
const fmt=(a,b=2)=>a==null?'未命中':a.toFixed(b);
const pic=q=>'<figure><a href="../'+q.id+'.jpg"><img loading="lazy" src="../'+q.id+'.jpg" alt="'+q.id+'"></a><figcaption><small>'+q.id+'</small><br>'+q.note+'</figcaption></figure>';
let html='<!DOCTYPE html><html lang="zh-CN"><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title>第 17 轮 · 22 处新地块</title><style>body{max-width:1250px;margin:auto;padding:1.3rem;background:#f4f2eb;color:#1c2630;font:16px/1.66 system-ui}section,article{padding:1em;margin:1rem auto;background:white}h2,h3{margin:0 0 .5rem}a{color:#185342}strong{color:#9b341b}img{width:100%;display:block;height:auto}.photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(21rem,100%),1fr));gap:.85rem}figure{margin:0}small{color:#517069}</style>';
html+='<p><a href="../index.html">返回 541 项</a> · <a href="review.json">逐项数据</a> · <a href="city.json">原始市测与门牌</a> · <a href="source.md">同向实景图证</a> · <a href="walk.json">实走路线</a> · <a href="access.json">从 Spadina 进入</a> · <a href="contact.json">实体测线</a> · <a href="sky.json">窗后遮挡</a> · <a href="rays.json">立面及屋面</a></p><h1>第 17 轮 · 周边新增的 22 处市政轮廓</h1>';
html+='<p>按门轴另列 65 个实际开口，使用 195 张实机照片和 715 条步行线。此处每扇门独立判读，门牌可能与同楼另一处营业点共用，并没有一扇门等于一座楼的对应关系。楼体按<a href="https://open.toronto.ca/dataset/3d-massing/">多伦多市府体量</a>分组，使用<a href="https://open.toronto.ca/open-data-licence/">多伦多开放许可</a>。高度、店牌和入口按当前游戏量测，缺实景侧照的单元保留待核。</p>';
html+='<p>每门从外墙前 1、2.2、3.5 米正向或左右偏 14 厘米进入，另从 2.2 米处以左右偏移 88 厘米斜走。止步异常含界外、临街设施、实体遮挡和越界。接触余量按半径 24 厘米的圆盘与可见网格计算，负值代表重叠，正值代表尚有间隙。优先看按实际玩家位置发出的射线。玻璃后首层截面由门面正投影取得，不能据此推断内装完整或外观通过。</p>';
html+='<section><h2>University College 正面与斜面对照</h2><div class="photos">'+pic({id:'auc',note:'正面 · 雕刻层次与入口深度'})+pic({id:'reference-uc-rake',note:'斜面 · 石券侧面、台阶和手扶栏杆的厚度'})+'</div></section>';
html+='<p>'+lots.map(t=>'<a href="#'+t.key+'">'+t.lot+'</a>').join('　')+'</p>';
if(version>=18)html+='<p><a href="surfaces.json">九列门前支撑面</a> · <a href="cross.json">新旧取景</a> · <a href="oxford-wall.json">34 Oxford 共墙</a> · <a href="../methods.md">接触与地面算法</a></p>';
for(const lot of lots){
 html+='<h2 id="'+lot.key+'">市府体块 '+lot.lot+' · '+fmt(lot.h)+ ' 米</h2><p>市测与模型轮廓的最大偏离约 '+fmt(lot.city.delta,3)+' 米。按<a href="https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/">One Address</a>，落在原体块内的门牌点有 '+(lot.city.points.map(t=>t[2]).join('、')||' 0 个')+'。行政门牌点不能代作实测入口中心或营业证明。</p>';
 for(const t of rows.filter(t=>t.door.owner===lot.key)){
  const {mesh:g,paths:p,door:e,contact:c}=t;
  const r=c=>c.gap==null?'未命中':fmt(c.gap*1000,1)+' mm';
  const title=t.key==='m140346-43B'?'Oxford Street · 43（第二扇门）':t.key==='m140609-EXILE'?'Kensington Avenue · 60（EXILE）':e.label;
  html+='<article id="'+t.key+'"><h3>'+title+'　<strong>'+t.status+'</strong></h3><p>'+t.note+'</p>';
  if(t.surface){
   const u=t.surface.centre;
   html+='<p>沿门心和左右各 16 厘米测得 '+u.n+' 个可站点，脚面与最近支撑面相差超过 7.5 厘米的有 '+u.over75mm+' 个。'+
    (t.prior?'门轴位移 '+fmt(t.axis.shift,3)+' 米。<a href="../../facades'+(version-1)+'/market/index.html#'+t.key+'">上轮'+t.prior.status+'</a>。'+t.prior.note:'本轮首次作为独立入口核查。')+'</p>';
  }
  html+='<p>门中心 ('+fmt(e.x)+', '+fmt(e.y)+')，正面宽 '+fmt(e.width)+' 米，退进 '+fmt(e.depth)+' 米。11 条步行线中 '+p.paths.filter(q=>!q.free).length+' 条触发复核。'+(t.fromRoad.metres==null?'未能在 25 厘米网格中找到从 Spadina 连到门前的路线。':'从 Spadina 可沿 25 厘米网格到达门前，路径长 '+fmt(t.fromRoad.metres)+' 米。')+c.n+' 条实体接触线，正中 '+r(c.centre)+'，最小 '+r(c.min)+'，最大 '+r(c.max)+'。玻璃后遮挡中位深度 '+fmt(g.clearMedian)+' 米。'+p.views.filter(q=>!q.pass).length+' 张机位的地面点不能站立。</p>';
  html+='<div class="photos">'+t.photo.map(pic).join('')+'</div></article>';
 }
}
fs.writeFileSync(join(dir,'index.html'),(html+'</html>').replaceAll('22 个', lotCount+' 个').replaceAll('22 栋',lotCount+' 栋').replaceAll('第 17 轮','第 '+version+' 轮').replace('65 个实际开口',''+rows.length+' 个实际开口').replace('195 张实机照片',''+rows.length*3+' 张实机照片').replace('715 条步行线',''+rows.length*11+' 条步行线'));
