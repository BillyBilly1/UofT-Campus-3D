// Summarize the measured contacts only after all serial checks finish.
// The two neighbourhood reports also include buildings beyond the map limit.
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/shops21/facades23';
const read=p=>readFileSync(join(dir,p),'utf8');
const load=p=>JSON.parse(read(p+'.json'));
const sum=(rows,key)=>rows.reduce((s,r)=>s+r[key],0);
const steps=Object.fromEntries(read('results.tsv').trim().split('\n').map(line=>line.split(/\s+/)));
const needed=['edges','lots','queen','richmond','physical','lower','beverley','district','market','dundas','queen365','market-approaches','sides','sidesplus','sidesminus','cases','parlours','dundas-stock','east'];
for(const k of needed)assert.equal(steps[k],'0',k+' needs review');
const sets=[
 ['Beverley 与 Peter','beverley/contact',72],
 ['市场与学校','market/contact',73],
 ['Kensington 东侧','east/contact',13],
 ['Dundas 与 Augusta','dundas/contact',27],
 ['District Lofts','district-contact',8],
 ['365 Queen','queen-contact',1]
];
const contacts=sets.map(([name,path,doors])=>{
 const {rows,radius,increment}=load(path);
 assert.equal(rows.length,doors,path);
 assert.equal(radius,.24);
 const rays=rows.flatMap(({tests})=>tests);
 const values=rays.map(t=>t.swept);
 const failed=rays.filter(e=>!e.available||e.inside||!Number.isFinite(e.swept));
 assert.equal(failed.length,0,path+' reach and rear checks');
 const mm=v=>+(v*1000).toFixed(2);
 const low=mm(Math.min(...values)),high=mm(Math.max(...values));
 const wide=rows.filter(q=>q.tests.some(e=>Math.abs(e.swept)>.005)).map(q=>q.key);
 return {name,path,doors,samples:rays.length,step:mm(increment),low,high,overFive:wide};
});
const pits=load('lower-checks').map(row=>({
  name:row.name,samples:row.samples,clear:row.minClearance,max:row.maxError,
  trips:row.paths.length*2,cross:row.cross.length,
}));
const sides=['','-0.0001','--0.0001'].map(suffix=>{
 const data=load('market/well-sides'+suffix);
 return {file:'market/well-sides'+suffix+'.json',standing:sum(data,'standing'),invalid:sum(data,'reverseAtPlayer')+sum(data,'missAtPlayer'),other:sum(data,'back')-sum(data,'reverseAtPlayer')};
});
for(const s of sides)assert.equal(s.invalid,0,s.file);
const queen=read('edges.log').trim().split('\n').filter(line=>line.startsWith('Campus ')||line.startsWith('Chinatown '));
assert.equal(queen.length,6);
const inventory=read('lots.log').trim().split('\n').filter(line=>/^14|^13/.test(line));
assert.equal(inventory.length,16);
const summary={contacts,pits,sides,queen,inventory,steps,hashes:read('build.sha256').trim().split('\n')};
writeFileSync(join(dir,'summary.json'),JSON.stringify(summary,null,2)+'\n');
const md=[
 '# Spadina 商铺、西侧端景与地下入口复测',
 '',
 '本表针对本地重建后实际读取的 [离线资源](build.sha256)。测试保持无人配置。碰撞探针采用半径 240 毫米的玩家圆盘，独立读取分块网格，与最后可到达位置作比对。负数表示圆盘少量伸进表面，正数为剩余距离。微小偏差包含移动步长和单精度网格误差。',
 '',
 '## 临街碰撞',
 '',
 '| 分区 | 门组 | 探测线 | 步长 mm | 最小间隙 mm | 最大间隙 mm |',
 '|---|---:|---:|---:|---:|---:|',
 ...contacts.map(q=>'| ['+q.name+']('+q.path+'.json) | '+[q.doors,q.samples,q.step,q.low,q.high].join(' | ')+' |'),
 '',
 '共 '+sum(contacts,'doors')+' 组入口，'+sum(contacts,'samples').toLocaleString('en-US')+' 条路径。入口外侧均可站立，门后各抽样点均拒绝进入。绝对间隙大于 5 毫米的门组为 '+(contacts.flatMap(q=>q.overFive).join('、')||'零')+'。',
 '',
 '365 Queen 西窗、双扇门、东窗分别在 Campus、Chinatown 中以最多 2 毫米的横向步长做 [垂直于街墙的近似正交扫掠](edges.log)。该测量沿世界坐标向南，不同于门把手的径向距离。另有 [3,936 个步道点](queen.log)。',
 '',
 '## 三个下行入口',
 '',
 '| Kensington 门牌 | 可站点 | 最小净空 m | 最大落脚误差 m | 上下行 | 横冲 |',
 '|---|---:|---:|---:|---:|---:|',
 ...pits.map(q=>'| '+[q.name,q.samples,q.clear??'上方露天',q.max,q.trips,q.cross].join(' | ')+' |'),
 '',
 '三井共 [验高 '+sum(pits,'samples').toLocaleString('en-US')+' 次](lower-checks.json)。[原位]('+sides[0].file+')、[正偏移]('+sides[1].file+')、[负偏移]('+sides[2].file+')共 '+sum(sides,'standing').toLocaleString('en-US')+' 次可站位侧向探测，均命中正面。偏移量为 0.1 毫米。位于禁行区域的反面记录按原数据保留。',
 '',
 '## 端景与陈设',
 '',
 '- [6 栋 Beverley 与 D’Arcy 建筑](edges.log)逐一检查屋面投影、玻璃和轮廓，包含 11,008 个碰撞点。',
 '- [8 栋市场邻楼及 8 组商铺](lots.log)核验可见玻璃、5 处指定内部构件、11,096 个轮廓点和 35 处拉手。位于边界外的房屋只核验其模型和独立碰撞轮廓，未声明可以步行到达。',
 '- [市场路径](market-approaches.log)、[窗后与井壁](cases.log)、[住宅窗段](parlours.log)、[门槛](physical.log)、[District Lofts](richmond.log)、[Dundas 单独生成](dundas-stock.log)的检查各自记录。',
 '',
 '以上验证模型与程序的一致性。实景原貌与各店陈列的吻合程度，仍需另按参考照片评估。',
 '',
];
writeFileSync(join(dir,'report.md'),md.join('\n'));
console.log(contacts,pits,sides,queen);
