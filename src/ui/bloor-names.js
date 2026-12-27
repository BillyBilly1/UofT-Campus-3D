// Labels for the offline component viewer. Parcel IDs in the model name
// are stable even when the district index is regenerated.
const street = {
  'Croft St / Green P 51':'克罗夫特街市政停车场51号',
  'Sussex Mews / loading side':'萨塞克斯巷装卸区',
  'Loretto Lane / rear yards':'洛雷托巷后院',
  'Markham St':'马克姆街', 'Bathurst St':'巴瑟斯特街', 'Loretto Lane':'洛雷托巷',
  'Lippincott St & Albany Ave':'利平科特街与奥尔巴尼大道', 'Croft St':'克罗夫特街',
  'Borden St & Howland Ave':'博登街与霍兰大道', 'Brunswick Ave':'布伦瑞克大道',
  'Dalton Rd':'道尔顿路', 'Major St':'梅杰街', 'Robert St & Walmer Rd':'罗伯特街与沃尔默路',
  'Sussex Mews':'萨塞克斯巷','Spadina Ave & Spadina Rd':'士巴丹拿路与士巴丹拿大道',
  'Madison Ave':'麦迪逊大道','Huron St':'休伦街','St George St':'圣乔治街','Devonshire Pl':'德文郡街',
  'Bedford Rd':'贝德福德路','St Thomas St':'圣托马斯街','Bellair St':'贝莱尔街','Bay St':'贝街',
  'Balmuto St':'巴尔穆托街', 'Mayfair Mews':'梅费尔巷', 'Yonge St':'央街',
  'roadbed, cycle tracks and raised footways':'车道、自行车道与人行道',
  'ROM, spring construction hoarding and telescopic lift':'皇家安大略博物馆春季施工围挡与升降机',
  'street trees and cast grilles':'行道树和铸铁树箅',
  'post and ring, transit stops, hydrants and street furniture':'单车架、公交站、消防栓与街具',
};
const specials=[
  ['427 Trinity','圣三一堂'], ['east belfry','圣三一堂东钟楼'], ['west stair','圣三一堂西塔楼'],
  ['Spadina Station west','士巴丹拿地铁站西口'], ['819 Bathurst','巴瑟斯特地铁站'],
  ['station approaches','巴瑟斯特站前街区'], ['750 Spadina','迈尔斯纳达尔社区中心'],
  ['567-571','米尔维什村巴瑟斯特转角'], ['573-581','米尔维什村马克姆转角'],
  ['771–787','巴瑟斯特街公寓'], ['506 Hot','热纪录片影院'], ["529 Lee",'李氏宫音乐厅'],
];
const adjoining = {
  'Bloor / Paulist Centre / 830 Bathurst': '巴瑟斯特街830号保禄会中心',
  'Bloor-Bedford Parkette / ten seats, paths and TTC side parking': '布洛尔贝德福德小公园、步道与车站停车区',
  'York Club / east parking and service court': '约克俱乐部东停车场及后勤院',
  'Paul Martel Park / Madison Avenue': '麦迪逊大道保罗马特尔公园',
  '9 Madison / KESKUS construction and Tartu rear court': '麦迪逊大道9号爱沙尼亚中心工地及塔尔图后院',
  'Prince Arthur Avenue / Huron, St George and Bedford': '亚瑟王子大道、休伦街、圣乔治街与贝德福德路',
  'Bloor / Robert Street Field': '布洛尔街与罗伯特街球场',
  'Bloor / Walmer rear court at 378': '布洛尔西街378号与沃尔默路之间的后院车场',
  'Bloor / side street return 357604': '奥尔巴尼大道9号双老虎窗公寓',
  'Bloor / side street return 357854': '沃尔默路6号托马斯·戈德史密斯故居',
  'Bloor / side street return 357978': '沃尔默路8号住宅与车库',
  'Bloor / side street return 137826': '不伦瑞克大道292号特兰扎克音乐场馆',
  'Bloor / Markham / north parking': '布洛尔街与马克姆街北停车区',
  'Bloor / St Peter’s Church / 840 Bathurst': '巴瑟斯特街840号圣彼得教堂',
};
export function bloorNames(name) {
  if (adjoining[name]) return [adjoining[name], name];
  const rear = name.match(/^Bloor north \/ (.+) (\d+)$/);
  if (rear) {
    const road = rear[1].includes('Madison') ? '麦迪逊大道' : rear[1].includes('Prince Arthur') ? '亚瑟王子大道' :
      rear[1].includes('Huron') ? '休伦街' : rear[1].includes('Bedford') ? '贝德福德路' : '圣乔治街';
    const house = rear[1].match(/^\d+/)?.[0];
    return ['布洛尔街北面 / '+road+(house ? house+'号' : '')+' 后排 '+rear[2], name];
  }
  if(name.startsWith('Bloor / side street return '))return ['布洛尔街支路建筑 '+name.split(' ').at(-1),name];
  if(name.startsWith('Bloor / ')&&street[name.slice(8)])return ['布洛尔街 / '+street[name.slice(8)],name];
  if(name.startsWith('Bloor Annex / ')){
    const key=specials.find(([part])=>name.includes(part));
    const no=name.slice(14).match(/^\d+/)?.[0]??'';
    return [key?key[1]:'布洛尔西街 '+no+' 号街面',name];
  }
  if(name.startsWith('Spadina / Mosaic'))return ['士巴丹拿大道 736 号公寓',name];
  if(name.startsWith('Varsity Centre / Bedford'))return ['校队体育场旗杆、围墙和记分板背架',name];
  if(name.startsWith('Bike Share Toronto / Bloor'))return ['布洛尔街共享单车站',name];
  if(name.startsWith('Spadina 地铁站东口'))return ['士巴丹拿地铁站东口',name.split(' · ')[1]];
  if(name.startsWith('布洛尔联合教堂与施工中的'))return ['布洛尔联合教堂与施工中的高层公寓',name.split(' · ')[1]];
}
