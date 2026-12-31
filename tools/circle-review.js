// Assemble the local evidence from two offline browser tours. No photographs
// or private field recordings are packaged. See docs/front-campus.md.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const root = 'qa/circle/';
const read = (path) => readFileSync(root + path, 'utf8');
const data = [];
const records = new Map();
const idSet = new Set();
for (const [folder, paths] of [
  ['before', ['pre']],
  ['after', ['report']],
]) {
  for (const file of paths) {
    for (const line of read(folder + '/' + file + '.log').split('\n')) {
      if (!line.startsWith('{"name":"Ca-')) continue;
      for (const view of JSON.parse(line).views) records.set(folder + '/' + view.filename + '.png', view);
    }
  }
}
for (const folder of ['before', 'walk']) {
  const { report, failures } = JSON.parse(read(folder + '/views.json'));
  assert.equal(failures.length, 0, 'Walking route incomplete');
  for (const row of report) {
    // The HUD reports the nearest stop after a walk. Keep both the origin
    // and the actual final camera for directions from the public menu.
    assert.equal(row.start.stop, Math.abs(row.n));
    if (!row.moves.length) assert.equal(row.state.stop, row.start.stop, row.name);
    records.set(folder + '/' + row.name + '.png', { ...row.state, origin: row.start.stop, start: row.start.pose });
  }
}
const dimensions = (path) => {
  const b = readFileSync(root + path);
  assert.equal(b.subarray(1, 4).toString(), 'PNG', path);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};
const lights = { Day: 0, Sunset: 1, Night: 2, 日间: 0, 斜阳: 1, 夜间: 2 };
const turn = (a, b) => +(((a - b + 900) % 360) - 180).toFixed(3);
let area;
function add(stop, title, note, links, shot = null, pair = !shot && stop !== 200 && stop !== 201) {
  const id = shot || 'm' + stop;
  assert(!idSet.has(id), id);
  idSet.add(id);
  const file = (shot || 'Ca-' + stop + '-0') + '.png';
  const after = (shot ? 'walk/' : 'after/') + file,
    before = pair ? 'before/' + file : null;
  const view = records.get(after),
    size = dimensions(after);
  assert(view && view.zone === 'Campus' && (view.origin ?? view.stop) === stop, after);
  assert(size[0] > 1280 && size[1] > 720);
  const pose = view.pose,
    start = view.start || pose;
  const period = lights[view.period];
  assert(Number.isInteger(period));
  let height = 0;
  if (before) {
    const old = records.get(before);
    assert.deepEqual(dimensions(before), size);
    assert(old && old.zone === 'Campus' && old.stop === stop && lights[old.period] === period, before);
    const d = Math.hypot(old.pose[0] - pose[0], old.pose[1] - pose[1]);
    assert(
      d < 0.02 && Math.abs(turn(old.pose[3], pose[3])) < 0.02 && Math.abs(old.pose[4] - pose[4]) < 0.02,
      'Camera mismatch ' + before + ' ' + old.pose + ' / ' + pose,
    );
    height = +(pose[2] - old.pose[2]).toFixed(3);
  }
  for (const [label, link] of links) assert(label && new URL(link).protocol === 'https:', title);
  const moved = Math.hypot(start[0] - pose[0], start[1] - pose[1]) > 0.25;
  const query = new URLSearchParams({
    zone: 'Campus',
    stop,
    period,
    turn: moved ? 0 : turn(pose[3], start[3]),
    tilt: moved ? 0 : turn(pose[4], start[4]),
  });
  data.push({
    id,
    area,
    stop,
    title,
    note,
    links,
    before,
    after,
    height,
    moved,
    query: String(query),
    light: ['日间', '斜阳', '夜间'][period],
    aspect: size.join(' / '),
  });
}

const u = (label, url) => [label, url],
  wiki = (label, file) => u(label, 'https://commons.wikimedia.org/wiki/File:' + file);
const g = (label, n) =>
  u(
    'Guignard · ' + label,
    'https://thomasguignard.photo/wp-content/uploads/sites/6/2025/04/tguignard-web-uoft-gerstein-' + n + '.jpg',
  );
const city = (label, prefix, page) =>
  u('市府 · ' + label, 'https://www.toronto.ca/legdocs/mmis/' + prefix + '.pdf#page=' + page);
const era = (page, label) => city(label, '2026/ph/bgrd/backgroundfile-264800', page);
const south = (page, label) => city(label, '2025/pb/bgrd/backgroundfile-259202', page);
const hall = (page, label) => city(label, '2027/ph/bgrd/backgroundfile-290853', page);
const library = u('校方 · 西门', 'https://library.utoronto.ca/library/gerstein');
const plan = u('校方 · 楼层平面图', 'https://library.utoronto.ca/space/gerstein-library/floor-plans-gerstein-library');
const entry = [library, g('门口斜看', 6714), g('全景', 6387)];
const historical = [
  wiki('西南侧街面', 'Gerstein_Science_Information_Centre._View_from_south-west.jpg'),
  wiki('老塔近照', 'Sigmund-Samuel-Library-University-of-Toronto-May-2024.jpg'),
  g('老馆石拱', 6511),
];
const north = [
  g('北墙', '6363b'),
  u(
    '校方 · 北翼和接缝',
    'https://library-backend.library.utoronto.ca/sites/default/public/inline-images/GersteinMorrisonPavilion_ExteriorIvy_2017_Lui%2CVincci.JPG',
  ),
];
const morrison = [
  g('转角', 6516),
  u(
    '校刊 · Morrison Pavilion',
    'https://magazine.utoronto.ca/campus/places/u-of-t-gerstein-library-addition-morrison-pavilion/',
  ),
];
const stacks = [g('书库', 6520), g('门洞', 6511)];
const inside = [g('三连拱', 6455), g('反向看窗', 6472), plan];
const gallery = [
  wiki('东门', 'Canadiana_Gallery.JPG'),
  wiki('立面浮雕', 'Statue_of_Champlain_on_the_wall_of_the_Archives_Building_(Canadiana_Gallery).jpg'),
];
const tour = u('多大 · 校园全景', 'https://future.utoronto.ca/virtual-campus-tour');
const UC = [
  era(67, '主楼'),
  wiki('冬季正面', 'UT_University_College.JPG'),
  wiki('从东南看', 'University_College_at_UofT,_October_10_2025_%2804%29.jpg'),
];
const tower = [
  wiki('南面街景', 'Soldiers%27_Tower_viewed_from_the_south_side_in_July_2024.jpg'),
  u('校友会 · 塔楼', 'https://alumni.utoronto.ca/community/soldiers-tower/features-of-soldiers-tower'),
];
const knox = [
  wiki('Knox 学院正面', 'Knox_College_DSCF0739.jpg'),
  wiki('石刻门楣', 'Knox_College_DSCF0740.jpg'),
  u('校方 · 建筑', 'https://knox.utoronto.ca/building/'),
];
const convo = [hall(99, '东北侧街景'), hall(102, '圆窗与屋顶'), wiki('礼堂立面', 'UofTConvocationHall.jpg')];
const medicine = [
  south(38, '北面与东面'),
  south(39, '转角肋板'),
  u('医学院 · 台阶', 'https://temertymedicine.utoronto.ca/news/renewing-focus-our-shared-values'),
];
const plaza = [
  south(34, 'Temerty 广场'),
  u(
    '校方 · 工程后实景',
    'https://defygravitycampaign.utoronto.ca/news-and-stories/landmark-project-realizes-a-bold-new-vision-for-one-of-u-of-ts-most-iconic-spaces-2/',
  ),
];
const path = [
  u(
    '校方 · 步道改造',
    'https://defygravitycampaign.utoronto.ca/news-and-stories/five-years-ago-university-of-toronto-launched-the-landmark-project-see-our-progress/',
  ),
  south(36, '南墙与通道'),
];
const mc = [wiki('McMurrich 入口', 'McMurrichBuildingUniversityofTorontoCanada.JPG'), south(35, '西院')];

area = '东侧　Gerstein 图书馆';
add(177, 'Gerstein 西门', '看石框内的四格玻璃、双幅灯泡旗和门前扶手。走上台阶，靠近中央的两扇门就能进入。', entry);
add(193, '从草坪看全馆', '沿草坪向东看，北面的低窗带、新门厅、退进的连接翼和老馆西塔各有自己的高度。', [
  ...entry.slice(2),
  ...historical.slice(0, 1),
]);
add(178, '老馆西南角', '从 Anatomy Lane 一侧回看塔楼、拱窗和老馆屋顶。树冠与藤蔓按有叶季节表现。', historical);
add(192, '西塔与门廊', '对照铁艺、菱形窗格、台阶和石质拱圈。这扇旧门保持关闭。', historical);
add(
  179,
  '北翼阅览室',
  '按十四个开间区分高窗、下排窗和石基座上的地下室小窗。实景北坡比游戏陡，窗台高度做了适配。',
  north,
);
add(206, 'Morrison 北端悬窗', '从北侧看藤蔓包裹的石墩、架空层和后退的弧形屋顶。沿用项目中的地面坡度。', north);
add(180, 'Morrison 玻璃翼', '南侧两组玻璃转角窗有不同的顶高和出挑深度。斜向窗塔与后方拱顶可以分开辨认。', morrison);
add(191, '旧书库铅窗', '从花园看成组的扁拱、高铅窗和三座出挑山墙。左端是双联窗与低平檐。', stacks);
add(194, '书库拱道', '从拱洞进入后向右，再向左通往 Anatomy Lane。转折、铺石和引路牌属于游戏推定。', stacks);
add(185, 'Canadiana Gallery', '绕到 Queen’s Park 一侧看旧档案馆门楣与铜色浮雕。浮雕按轮廓简化，门未开放。', gallery);
area = '近看　门窗与夜间照明';
add(177, '西门正立面', '走近后再核对门头收边、两道扶手、消防接口和常设蓝色布旗。', entry, 'frontage');
add(177, '从南侧斜看西门', '从环路转向入口，核对窗框、檐口、旗幅侧面和退到门厅后方的玻璃连接翼。', entry, 'oblique');
add(177, '台阶与明窗', '外门靠近时按铰链转动。常设蓝幅按实景建模，未加入开学季临时横幅。', entry, 'doors');
add(177, '西门斜阳', '在相同门前位置检查树影、石缝和蓝色雨篷。', [g('冬日西门', 6714)], 'sunset');
add(
  177,
  '夜间入口',
  '按照校园全景中明亮的低层窗带调整室内外的亮度关系。灯色和开灯分布为估计。',
  [tour, library],
  'night',
);
add(192, '老馆门灯', '夜色下近看门拱、石柱和卷铁门板。灯下的藤蔓遮挡与季节有关。', historical, 'tower-night');
add(178, '期刊室的山墙', '走到 Anatomy Lane 一侧，比较烟囱、拱窗的进深和东端山花。', historical, 'periodicals');
add(179, '夜间北立面', '亮窗与暗窗交替，石基座上的地下室小窗保持较暗。', north, 'north-night');
add(
  180,
  '莫里森翼灯光',
  '透过高窗能看到不同楼层的顶灯。实景照片用于核对几何，夜间亮度为估计。',
  morrison,
  'morrison-night',
);
add(191, '书库窗格与山墙', '斜阳下核对石缝、扶壁和窗上的宽扁石拱。', stacks, 'leaded-dusk');
add(194, '拱道转弯处', '向西看拱道，在尽头左转出楼。天花板灯和铺地按步行需要补足。', stacks, 'passage');
add(185, '旧档案馆侧光', '从 Queen’s Park 一侧核对门楣浮雕、绿色铜像和门前台阶。', gallery, 'gallery-dusk');
area = '室内　从门厅到老阅览室';
add(
  177,
  '门厅与咨询台',
  '直走穿过门厅，经过咨询台后右转。位置关系参考校方平面图，蓝色展板、夹层和家具为场景补足。',
  [plan, g('学习区', 6462)],
  'lobby',
);
add(
  177,
  '服务区与电脑桌',
  '经过上方 READING ROOM 吊牌，沿中央通道南行。电脑和打印机参考平面图分区，精确位置为推测。',
  [plan, g('书架', 6489)],
  'service',
);
add(
  177,
  '静读区入口',
  '自服务区靠近弧形墙中央的门洞。进入后回望，可看见通往前门的路径。',
  [plan, ...inside.slice(1, 2)],
  'quiet',
);
add(201, '三连拱与长桌', '从圆弧端看向三连拱。核对木桁架、白色吊灯、两排风管和沿墙的矮书架。', inside);
add(200, '从柱后看高窗', '从南侧三连拱下反看半圆形窗墙，窗组朝向与入口以校方首层平面为准。', inside);
add(200, '从侧面看半圆窗墙', '从三连拱前靠近长桌，侧看弧形高窗、盲拱和沿墙书架。', inside, 'timber-wide');
add(201, '木桁架与天窗', '向上看屋脊玻璃、横梁上的木拱和弧形端墙的放射椽。', inside, 'skylight');
add(201, '夜读时的拱廊', '吊灯投向桌面与拱后空间。夜间亮度和开放时间均为游戏设定。', inside, 'timber-night');
area = '北侧　大学学院与纪念塔';
add(108, 'University College', '草坪北端的主塔、两翼和屋顶横带。两翼的窗组和墙线各不相同。', UC);
add(109, '正门同心石拱', '检查分层石拱、盾饰、卷叶、中央扶手和门厅。正门保留原有开合功能。', [
  wiki('正门特写', 'Uoft_universitycollege_entrance.jpg'),
  ...UC.slice(0, 1),
]);
add(110, '从东侧看长立面', '观察折进的外墙、各组窗洞深度和屋顶铁饰。', UC);
add(189, 'Croft 圆厅', '低檐、采光鼓、顶尖层层退进，圆厅和西翼通过较矮的连廊相接。', [
  wiki('西南斜看', 'Croftchapterhouse_utoronto.jpg'),
  era(70, '鼓座与屋顶'),
]);
add(202, '通往内院的西拱', '检查灯具、铺石和连续拱肋，从西侧可直接走进庭院。', [
  era(69, '西立面'),
  era(70, '西侧拱道'),
]);
add(203, 'Laidlaw 内院', '朝北看浅色砖廊、露台和台阶。院落树点来自场景测绘资料。', [era(71, '庭院')]);
add(111, 'Senate Tower 与东翼', '从 Tower Road 朝西南看方塔、转角梯塔和坡上的入口。', [
  era(67, '东立面'),
  wiki('东侧近照', 'Eastwing-universitycollege-toronto.jpg'),
]);
add(190, 'Laidlaw 北墙', '从球场回看上排圆拱窗和博物馆转角。', [
  era(68, '博物馆转角'),
  wiki('北侧全景', 'Soldiers%27_Tower,_rear_of_University_College,_UTSG.jpg'),
]);
add(199, 'Soldiers’ Tower 全貌', '从较远处看四座角尖塔、镂空钟盘与拱下的通路。钟面指针是固定示意。', tower);
add(112, '纪念塔南侧', '近处核对塔底、扶壁与相邻连廊的比例。要看完整的塔冠，请切换到 M199。', tower);
add(113, '从球场看钟楼', '利用北侧的完整轮廓核对双向钟盘和拱道。', tower);
add(115, '纪念塔拱下', '从拱道内部核对净空、灯具与另一侧出口的对齐。', tower);
area = '西侧　书院与环路入口';
add(181, 'Knox College 东门', '礼拜堂的高尖窗和图书馆的矩形窗分居入口两边。近看窗花、门楣和铅条。', knox);
add(184, 'Knox 西塔', '沿 St George 街看 59 号门、两段门阶、塔冠和石凸窗。', [
  wiki('街面正视', 'Knox_College,_UofT.jpg'),
  wiki('门口近照', 'Knox_College_in_Ontario_(December_2023).jpg'),
]);
add(182, 'Simcoe Hall', '主门沿环路斜向布置。核对山花、成对壁柱、扇形气窗和通往礼堂的低翼。', [
  u('校方 · 斜侧', 'https://www.utoronto.ca/sites/default/files/0529SimcoeHall022-weblead.jpg'),
  hall(99, '两楼接缝'),
]);
add(183, 'Prichard 校友楼', '核对三座老虎窗、二楼五扇窗、檐下金字和玻璃雨篷。北侧宿舍南墙有部分推测。', [
  u('改造工程实拍', 'https://eliasplus.com/u-of-t-alumni-house/'),
  u('街面正视', 'https://www.rawpixel.com/image/6082755/robert-prichard-alumni-house'),
]);
area = '南侧　大礼堂与医学楼';
add(105, 'Convocation Hall', '从东北方向看入口门廊和穹顶。近看环绕柱列与两侧退后的门洞。', convo);
add(104, '大礼堂东侧', '从斜角看外廊绕向半圆窗的转折。', [hall(100, '东南角'), ...convo.slice(2)]);
add(198, '半圆窗与柱廊', '正对半圆凸出的窗墙，核对下部石带、拱顶和两侧入口。', [hall(100, '东侧半圆窗')]);
add(188, '礼堂南院', '看背面的低翼、连接段和屋顶层次。', [hall(101, 'Galbraith Road'), hall(102, '屋面')]);
add(103, 'Temerty Plaza', '从广场边回望草坪和大礼堂。雕塑几何做了简化。', plaza);
add(187, 'Medical Sciences 北入口', '核对平台、台阶、石质坐凳与入口上方格栅。', medicine);
add(195, '医学楼东塔', '从树下看转角窗和混凝土肋板。保留沿步道的林荫。', medicine);
add(196, 'Macleod 礼堂', '侧向辨认窄肋、窗格与架空连廊。', [south(35, 'Macleod 南墙'), south(36, '穿行通道')]);
add(186, 'McMurrich 东门', '看入口石套、两侧黄砖墙与门窗比例。', mc);
add(197, 'McMurrich 北翼', '用北侧弧墙与转角窗核对体量，精确开间数尚待现场补拍。', mc);
add(204, '迎宾坡道', '从东面看 Welcome Path 进入楼下的坡道与通道。', path);
add(205, '步道东出口', '向东反看坡道、两侧建筑和架空连廊。', path);
area = '草坪　同一点四向环看';
for (const [name, title, links] of [
  ['east', '东望 Gerstein', entry],
  ['south', '南望大礼堂', convo],
  ['west', '西望 Knox', knox],
  ['college', '北望大学学院', UC],
]) {
  for (const suffix of name === 'college' ? ['', '-sunset', '-night'] : ['', '-night']) {
    const light = suffix === '-night' ? '夜间' : suffix ? '斜阳' : '日间';
    add(
      107,
      title + ' · ' + light,
      '站在前草坪的同一点，按方位对照天际线、树冠遮挡和窗内的光。夜景参考多大校园导览全景，照度为目视估计。',
      [tour, ...links.slice(0, 2)],
      name + suffix,
      true,
    );
  }
}
const template = readFileSync('tools/circle-review.html', 'utf8');
const token = 'id="catalogue">[]</script>';
assert(template.includes(token));
writeFileSync(
  root + 'index.html',
  template.replace(token, () => 'id="catalogue">' + JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>'),
);
console.log({
  views: data.length,
  comparisons: data.filter((x) => x.before).length,
  heights: data.filter((x) => x.height).map((x) => [x.id, x.height]),
  links: new Set(data.flatMap((x) => x.links.map((pair) => pair[1]))).size,
});
