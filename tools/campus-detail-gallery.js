// Generate a portable, file:// compatible review from the two offline builds.
// node tools/campus-detail-gallery.js [QA directory] [rebuild frames]
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import assert from 'node:assert/strict';
import { campusDetail, detailLens } from '../tests/campus-detail-views.mjs';
import { collegeBase, list as stops } from '../src/simulation/campus/locations.js';

const dir = process.argv[2] || 'qa/campus-detail';
const rebuilt = process.argv[3] || 'afterHD';
assert(/^[\w-]+$/.test(rebuilt));
const gallery = [
  ['trinity','Trinity College','三一学院',122,'hoskinPortrait-13',
    '沿 Hoskin 台阶仰看两座深色角塔、铜灯楼与凸窗。竖图拍摄时外门已打开。游戏中从 M122 走近会自动开门，M123 可看内院门上的石雕。'],
  ['robarts','Robarts Library','罗巴茨图书馆',319,'stacks-02',
    '从街角看三角主塔的折板与悬挑，再沿外墙检查模板拼缝、露骨料、铜色窗框和阅览隔间。'],
  ['fisher','Thomas Fisher Rare Book Library','费舍尔善本图书馆',321,'harbord-06',
    '沿弧形外廊观察扇形放大的混凝土墙段、贯通竖缝、玻璃凹槽和内侧楼板。'],
  ['bissell','Claude T. Bissell Building','比塞尔大楼',323,'bissell-01',
    '从 Sussex 一侧看斜向窗墙与外挑阅览间，再升到设备层检查百叶转角、排风罩和检修梯。'],
  ['common','Robarts Common','罗巴茨公共学习中心',119,'common-04',
    '倾斜玻璃后方是连续楼层。沿楼梯向上看中庭开口、挑台、家具和通往主馆的连接。'],
  ['benson','Clara Benson Building','克拉拉·本森体育馆',347,'courts-04',
    '体育馆长窗后能看到钢桁架。飞到 Huron 一侧可分辨屋面的太阳能板、集热器和管道。'],
  ['wright','Ramsay Wright Laboratories','拉姆齐·赖特实验室与讲堂',346,'wrightEntries-02',
    'M345 从 St George 看连廊的三扇门。M346 从 Harbord 看北门和无障碍坡道，再从空中复核剧场折墙与实验楼的设备平台。'],
  ['newman','Newman Centre','纽曼中心 · Matthews House',343,'houses-04',
    '绕圆形塔楼查看瓦片在曲面上的收口、砖拱、石窗台和烟囱脚部的泛水。'],
  ['chapel','Newman Chapel','纽曼礼拜堂',344,'newmanChurch-02',
    '从 Hoskin 转入教堂东侧，查看尖拱深度、石棂、山花与屋脊。'],
  ['downey','John Downey House','约翰·唐尼宅邸',341,'houses-10',
    '从街面看错层砖檐和多边形凸窗，再沿坡顶检查老虎窗、烟道和屋脊。'],
  ['rotmanSouth','Rotman South','罗特曼管理学院南楼',342,'desautels-13',
    '沿玻璃转角看阶梯讲堂、座席与木质吸声构件。屋顶可查看采光带、错层露台和种植区。'],
  ['rotmanNorth','Rotman North','罗特曼管理学院北楼',340,'zeidler-14',
    '从砖砌街面进入中庭视线，比较锌板翼楼、连续玻璃厅、屋顶折面和梁架。'],
  ['warren','Warren Stevens Building','体育中心',collegeBase+1,'warren-21',
    '分别看 Harbord、Spadina 与 Classic Avenue 三面的入口。高窗后是看台、红色折板和钢架，屋面保留场馆的长跨轮廓。'],
  ['whitney','Whitney Hall','惠特尼宿舍',140,'whitney-01',
    '沿西立面到东院，观察阶梯山墙、逐个开洞的老虎窗、瓦屋面和成组烟道。'],
  ['daniels','One Spadina','丹尼尔斯建筑学院',75,'spadinaHeritage-01',
    '绕旧学院钟楼和柳叶窗走向北翼，观察新旧交界处的折板、采光顶、制图室和屋面花园。'],
  ['wilson','Sir Daniel Wilson Residence','丹尼尔·威尔逊宿舍',32,'wilsonGates-01',
    '穿过钟楼门洞到庭院，查看六处门廊、弧形窗、山花、钟盘、铜顶与砖砌烟囱。'],
  ['ferguson','Howard Ferguson Dining Hall','霍华德·弗格森餐厅',collegeBase+4,'ferguson-04',
    '从草坪看单层餐厅的高窗、吊灯和圆窗，再检查东侧台阶、后勤连接和北院。'],
  ['morrison','Morrison Hall','莫里森宿舍',35,'morrison-05',
    '从街面看双层通高的公共起居空间、锌板竖肋和底座，再看东侧楼梯、背面和设备层。'],
  ['college','University College','大学学院 · 对照基准',109,'polychrome-04',
    '保留原有正门作为对照，另看灰绿与紫灰板岩的条带、折纹、圆厅和西北侧三扇老虎窗。'],
  ['roofs','Campus roofs','校园烟囱与屋面排查',null,'flueStudy-01',
    '跨街区抽查烟囱口、女儿墙与相接屋面，包含 Hart House、旧维多利亚学院和校园西侧民居等周边建筑。'],
].map(([id,en,zh,stop,cover,caption])=>({id,en,zh,stop,cover,caption}));

// A few of the camera passes cross several sites. Assign each view once.
const owners={
  hoskinPortrait:'trinity',diningCourt:'trinity',strachan:'trinity',hoskin:'trinity',gatehouse:'trinity',hoskinRoof:'trinity',founders:'trinity',northHall:'trinity',laneRoof:'trinity',kitchen:'trinity',eastRange:'trinity',
  stacks:'robarts',stackHeads:'robarts',bissell:'bissell',sussexBays:'bissell',harbord:'fisher',common:'common',
  wrightEntries:'wright',newmanChurch:'chapel',desautels:'rotmanSouth',zeidler:'rotmanNorth',
  warren:'warren',stevens:'warren',athleticDoors:'warren',whitney:'whitney',daniels:'daniels',spadinaHeritage:'daniels',
  wilsonGates:'wilson',sirDaniel:'wilson',ferguson:'ferguson',annex:'ferguson',morrison:'morrison',
  polychrome:'college',alumni:'college',collegeControl:'college',
  flueStudy:'roofs',clearances:'roofs',willcocksRoof:'roofs',otherRoofs:'roofs',roofReturns:'roofs',
  library:{wright:'1-3 19',benson:'4-5 18',robarts:'6-7 12-16',fisher:'8',bissell:'9-11 17'},
  george:{rotmanNorth:'1 12',rotmanSouth:'2 4 5 10',downey:'3',newman:'6 7 9',chapel:'8 11'},
  corners:{fisher:'1-12',robarts:'13-22'},
  concrete:{robarts:'1 4-8 10-14 16',fisher:'2',bissell:'3 9 15'},
  laboratory:{benson:'1-5 11 13',wright:'6-10 12 14-15'},
  courts:{benson:'1-5 11 13',wright:'6-10 12 14-16'},
  masonry:{newman:'1-3 10 11 15',chapel:'4 5 9 12',downey:'6-8 13 14'},
  houses:{newman:'1-6 11 12 16-19',downey:'7-10 13-15 20'},
  management:{rotmanNorth:'1-5 11 13',rotmanSouth:'6-10 12 14'},
  skyline:{benson:'1-5 11',wright:'6-8 12',rotmanSouth:'9 10 15',trinity:'13',robarts:'14 16 17'},
  roofCheck:{trinity:'1-12',robarts:'13-18'},
};
function owner(group,i) {
  const rules=owners[group];
  assert(rules,group);
  if(typeof rules==='string')return rules;
  const matches = Object.keys(rules).filter(key=>rules[key].split(' ').some(term=>{
    const [a,b=a]=term.split('-').map(Number);
    return a<=i&&i<=b;
  }));
  assert.equal(matches.length,1,group+' '+i);
  return matches[0];
}

const nearby={
  trinity:[122,123,124,125],
  warren:[collegeBase+1,collegeBase+2,collegeBase+3],
  ferguson:[collegeBase+4,collegeBase+5],
  wilson:[32,33],
  daniels:[75,76],
  wright:[345,346],
};
// Assign the photographed side to the closest relevant public entrance.
// A former front door can move in a new survey without renumbering it.
function location(id,p) {
  if(!nearby[id])return gallery.find(g=>g.id===id).stop;
  const [x,y]=p;
  const distance=n=>{
    const stop=stops[n-1].pose;
    return Math.hypot(x-stop.x,y-stop.y);
  };
  return nearby[id].reduce((best,n)=>distance(n)<distance(best)?n:best);
}
const shots=[];
for (const [g,list] of Object.entries(campusDetail)) {
  for(const [i,q] of list.entries()){
    const k=g+'-'+String(i+1).padStart(2,'0');
    for(const folder of ['beforeHD', rebuilt])assert(statSync(join(dir,folder,k+'.jpg')).size>2048,k);
    const p=typeof q==='number'?list[q]:q;
    const id=owner(g,i+1);
    assert(gallery.some(b=>b.id===id),k);
    shots.push({k,id,p,stop:location(id,p),lens:detailLens(p[2]),period:i===10?1:i===11?2:0});
  }
}
for(const {id,cover} of gallery)assert(shots.some(s=>s.id===id&&s.k===cover),cover);
const template=readFileSync(new URL('./campus-detail-viewer.html',import.meta.url),'utf8');
const state=JSON.stringify({shots,gallery,rebuilt:basename(rebuilt)}).replaceAll('<','\\u003c');
// The street survey uses these same reviewed camera pairs. It must not
// infer a building from whichever footprint lies under the observer.
writeFileSync(join(dir,'pairs.json'),state+'\n');
writeFileSync(join(dir,'index.html'),template.replace('/* GALLERY_DATA */',()=>state));
console.log(shots.length,'registered pairs for',gallery.length,'collections');
