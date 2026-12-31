const streets = {
  'Spadina Road': '士巴丹拿路',
  'SPADINA RD': '士巴丹拿路',
  'Spadina Rd': '士巴丹拿路',
  'Madison Avenue': '麦迪逊大道',
  'Madison Ave N': '麦迪逊大道北段',
  'Madison Ave': '麦迪逊大道',
  'Walmer Road': '沃尔默路',
  'Walmer Rd N': '沃尔默路北段',
  'Walmer Rd': '沃尔默路',
  'Walmer Circle': '沃尔默环路',
  'Lowther Ave': '洛瑟大道',
  'Kendal Ave': '肯德尔大道',
  'Bernard Ave': '伯纳德大道',
  'Dupont St': '杜邦街',
  'MacPherson Ave': '麦克弗森大道',
  'Spadina Ave': '士巴丹拿大道',
  'Davenport Rd': '达文波特路',
  'Huron St': '休伦街',
  'Peter St': '彼得街',
  'Soho St': '苏豪街',
  'Richmond St W': '里士满西街',
  'Cameron St': '卡梅伦街',
  'Paul Lane Gdns': '保罗巷花园',
  'Larch St': '落叶松街',
  'Willison Sq': '威利森广场',
  'Grange Ave W': '格兰奇大道西段',
  'Grange Ave': '格兰奇大道',
  'Sullivan St': '沙利文街',
  'Phoebe St': '菲比街',
  'Bulwer St': '布尔沃街',
  'Queen St W': '皇后西街',
  'Graffiti Alley': '涂鸦巷',
  'Lot Street Lane': '洛特街巷',
};
const objects = [
  ['road & walk', '车行道与人行道'],
  ['crossing and signs', '路口及路牌'],
  ['lot ground', '街坊基面'],
  ['luminaires and supports', '路灯及架线杆'],
  ['ring posts', '车站、单车架、消防栓及垃圾箱'],
  ['rail bed', '轨道板'],
  ['diamond crossings', '交叉道岔'],
  ['turnout', '道岔'],
  ['southbound 510', '南行槽轨及接触线'],
  ['northbound 510', '北行槽轨及接触线'],
  ['platform', '候车亭及站牌'],
  ['westbound Spadina', '西行站台'],
  ['Spadina at Sullivan', '沙利文街站街车'],
  ['median tree wells', '中央植树池'],
  ['boulevard tree wells', '路侧植树池'],
  ['neighbourhood gardens', '停车场与庭院'],
  ['rear access', '后巷和场院'],
  ['courts and gardens', '庭院与花园'],
  ['block ground', '地块基面'],
  ['foundations', '地块基础'],
];
const linkNames = [
  ["Sussex / mews","萨塞克斯街 · 后巷、货台与西侧人行道"],
  ['10 St Andrew','圣安德鲁街10号 · 明斯克会堂'],
  ['160 Baldwin','鲍德温街160号 · 肯辛顿阁楼'],
  ['161 Baldwin','鲍德温街161号 · 市政停车楼'],
  ['21 Nassau','拿骚街21号 · 旧校舍'],
  ['315 Spadina • The','士巴丹拿大道315号 · 底商'],
  ['315 Spadina','士巴丹拿大道315号 · 退台住宅'],
  ['379 Spadina','士巴丹拿大道379号 · 格罗斯曼酒馆'],
  ['Grossman’s Tavern','格罗斯曼酒馆屋顶与老虎窗'],
  ['438 Spadina','士巴丹拿大道438号 · 广发行大厦'],
  ['58 Cecil','塞西尔街58号 · 社区中心'],
  ['698 Spadina','士巴丹拿大道698号 · 芬斯顿楼'],
  ['Baldwin •','肯辛顿市场 · 鲍德温街入口'],
  ['St Andrew •','肯辛顿市场 · 圣安德鲁街入口'],
  ['Oak House / Sussex','橡树学生公寓 · 萨塞克斯街翼楼'],
  ['Oak House / glazed','橡树学生公寓 · 大堂和公共休息室'],
  ['Oak House / north return','橡树学生公寓 · 北楼'],
  ['Oak House / northeast','橡树学生公寓 · 东北翼'],
  ['Oak House / vertical','橡树学生公寓 · 玻璃幕墙和设备层'],
  ['Spadina / entry courts','士巴丹拿大道666、710及720号前院'],
  ['Sussex / carriageways','萨塞克斯街口 · 车道及人行道'],
  ['Sussex / tunnel','萨塞克斯街北 · 电车隧道入口'],
  ['510 / College to','510路 · 学院街至登打士街双轨与接触网'],
  ['510 / Sussex north','510路 · 萨塞克斯街北向站台'],
  ['510 / Sussex south','510路 · 萨塞克斯街南向站台'],
];
Object.assign(streets,{
  'Kensington Ave':'肯辛顿大道','Glasgow St':'格拉斯哥街','Oxford St':'牛津街','Cecil St':'塞西尔街',
  'Nassau St':'拿骚街','Baldwin St':'鲍德温街','St Andrew St':'圣安德鲁街',"D'Arcy St":'达西街',
});
function middleStreet(name){
  const dundas=name.match(/^登打士西街 · ([0-9–]+) Dundas W \/ (\d+)$/);
  if(dundas)return ['登打士西街'+dundas[1]+'号 · '+dundas[2],dundas[1]+' Dundas W / '+dundas[2]];
  const shop=name.match(/^(Spadina|士巴丹拿大道) · (\d+[–\d]*)/);
  const english=()=>name.replace(/^士巴丹拿大道/,'Spadina').replace(/\p{Script=Han}+/gu,'').replace(/ +/g,' ').trim();
  if(shop){
    const han=name.slice(shop[0].length).match(/\p{Script=Han}+/gu);
    return ['士巴丹拿大道'+shop[2]+'号 · '+(han?.join('、')||'商铺'),english()];
  }
  if(name.startsWith('510 / reservation at '))return ['510路 · 专用道 '+name.split(' ').at(-1),name];
  if(name==='Kensington / College shop thresholds')return ['肯辛顿 · 学院街店铺前步道',name];
  if(name.startsWith('Kensington / garden tree pits ')){
    const street=name.endsWith('Oxford')?'牛津街':name.endsWith(' W')?'拿骚街西':'拿骚街东';
    return ['肯辛顿 · '+street+'行道树池',name];
  }
  if(name.startsWith('Kensington / ')){
    const road=Object.entries(streets).find(([r])=>name.includes(r+' road'));
    const label=road?road[1]+'路面和人行道':name.includes('span and mast')?'架线与路灯':
      name.includes('median')?'中央绿化带及树篦':'街坊铺地';
    return ['肯辛顿 · '+label+' '+name.split(' ').at(-1),name];
  }
  const pair=linkNames.find(([a])=>name.startsWith(a));
  if(pair)return [pair[1],english()];
}
const cornerAddresses={
  '555 Davenport / 175 Kendal':'达文波特路555号与肯德尔大道175号',
  '112 Bernard / 612A Huron':'伯纳德大道112号与休伦街612甲号',
  '11½–15 Wells':'韦尔斯街11号半至15号',
  '140 Bernard / 58 Kendal':'伯纳德大道140号与肯德尔大道58号',
};
const beverley = {
  'Baldwin · 89 paving and side planting':'鲍德温街89号 · 铺地和侧院花木',
  'Baldwin · 90 and 88 shaded front courts':'鲍德温街88与90号 · 前院树荫',
  'George Brown House · forecourt and ironwork':'乔治布朗故居 · 前庭和铁艺',
  'Augusta · Oxford / Nassau / Baldwin':'奥古斯塔大道 · 牛津街、拿骚街和鲍德温街路口',
  'Oxford · Sonya’s Parkette':'牛津街 · 索尼娅小公园',
  'Augusta · Wales gardens and lane':'奥古斯塔大道 · 威尔士街花园与后巷',
  'D’Arcy · service lane and garden aprons': '达西街 · 后勤巷和庭院铺地',
  'Beverley · school-side walk and garden returns': '比弗利街 · 校旁人行道和花园转角',
  'Baldwin · south gardens / north schoolyard': '鲍德温街 · 南侧庭院和北侧校园',
  'Beverley · forecourt paths and tree pits': '比弗利街 · 前院小径和树池',
  'D’Arcy · rear courts along the Huron school lane': '达西街 · 休伦学校巷沿线后院',
  'Beverley · south fenced gardens': '比弗利街 · 南侧围栏庭院',
  'Beverley · eastern school approach': '比弗利街 · 学校东侧通道',
  'Beverley School · painted garden wall': '比弗利学校 · 彩绘花园墙',
  'Beverley · cycle lanes and D’Arcy pedestrian crossings': '比弗利街 · 自行车道和达西街过街线',
};
export function spadinaNames(name) {
  const augusta=name.match(/^(?:Augusta|Bellevue) · (.+) \/ (14\d{4})$/);
  if(augusta){
    const local=augusta[1].split(' · ').map(section=>{
      const part=section.match(/^([0-9–]+A?) (Augusta|Oxford|Wales|Nassau|Bellevue|Denison)$/);
      if(section==='Baldwin')return '鲍德温街口';
      if(!part)return null;
      const street={Augusta:'奥古斯塔大道',Oxford:'牛津街',Wales:'威尔士街',Nassau:'拿骚街',Bellevue:'贝尔维尤大道',Denison:'丹尼森广场'}[part[2]];
      return street+part[1].replace('A','甲')+'号';
    });
    if(local.every(Boolean))return [local.join(' · ')+' / '+augusta[2],name];
  }
  if (Object.hasOwn(beverley, name)) return [beverley[name],name];
  const foundation=name.match(/^Beverley · parcel support (\d+)$/);
  if (foundation) return ['比弗利街 · 地块基底 '+foundation[1],name];
  const dundas=name.match(/^(登打士西街 · [^/]+) \/ (.+)$/u);
  if(dundas&&!/^[0-9]+$/.test(dundas[2]))return [dundas[1],dundas[2]];
  const verge=name.match(/^Annex \/ public verges (\d+)$/);
  if(verge)return ['安尼斯区 · 路侧绿化带 '+verge[1],name];
  const corner=name.match(/^Annex \/ (.+) · (\d{6})$/);
  if(corner&&cornerAddresses[corner[1]])return [cornerAddresses[corner[1]]+' · '+corner[2],name];
  const link=middleStreet(name);
  if(link)return link;
  if (
    !/^(Annex|Annex return|Spadina South|Queen & Spadina|Queen St W|510|TTC) \/ /.test(name) ||
    /\p{Script=Han}/u.test(name)
  )
    return;
  if (name.includes('Dundas') || name.includes('505')) return;
  const [, part] = name.split(' / ');
  const street = Object.keys(streets).find((n) => part.includes(n));
  const address = part.match(/^([\dAB–-]+) [A-Z].* · (\d+)$/);
  if (address) {
    const number = address[1].replaceAll('A', '甲').replaceAll('B', '乙');
    return [(streets[street] || '安尼斯区') + number + '号 · ' + address[2], name];
  }
  const what = objects.find(([title]) => part.includes(title))?.[1];
  if (!what && name.startsWith('Annex return / ')) {
    const code = part.match(/(\d{6})$/)?.[1];
    return [(streets[street] || '安尼斯区') + ' / 街坊建筑 ' + (code || ''), name];
  }
  if (!what) return;
  const label =
    streets[street] ||
    (name.startsWith('Annex')
      ? '安尼斯区'
      : name.includes('Queen')
        ? '皇后西街'
        : name.includes('Sullivan')
          ? '沙利文街'
          : '士巴丹拿南段');
  const side = part.includes('platform') ? (part.includes('northbound') ? '北行' : '南行') : '';
  const number = part.match(/-?\d+(\.\d+)?$/)?.[0];
  return [label + ' / ' + side + what + (number ? ' ' + number : ''), name];
}
