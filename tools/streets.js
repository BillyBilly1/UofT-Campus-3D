import {yongeStreets} from '../src/simulation/campus/yonge-profile.js';
import { axisStreets } from './axis-streets.js';
import { junctions, streetAxis, walmer } from '../src/simulation/campus/bloor-road.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

// Local display translations for the named centre lines in walks.json.gz.
// Keep the original spelling and geometry for the English label.
const names = {
  'Palmerston Boulevard':'帕默斯顿林荫道', 'Palmerston Avenue':'帕默斯顿大道',
  'Markham Street':'马克姆街', 'Bathurst Street':'巴瑟斯特街', 'Loretto Lane':'洛雷托巷',
  'Lippincott Street':'利平科特街', 'Albany Avenue':'奥尔巴尼大道', 'Croft Street':'克罗夫特街',
  'Borden Street':'博登街', 'Howland Avenue':'霍兰大道', 'Brunswick Avenue':'布伦瑞克大道',
  'Dalton Road':'道尔顿路', 'Major Street':'梅杰街', 'Walmer Road':'沃尔默路',
  'Bellair Street':'贝莱尔街', 'Balmuto Street':'巴尔穆托街', 'Mayfair Mews':'梅费尔巷',
  'Yonge Street':'央街', 'Bloor Street East':'布洛尔东街',
  'Anatomy Lane': '解剖学巷',
  'Annex Lane': '安尼克斯巷',
  'Avenue Road': '大道路',
  'Bancroft Avenue': '班克罗夫特大道',
  'Barker Fairley Lane': '巴克费尔利巷',
  'Bay Street': '贝街',
  'Bedford Road': '贝德福德路',
  'Beverley Street': '贝弗利街',
  'Bloor Street West': '布洛尔西街',
  'Canpark Parking Entrance': '坎帕克停车场入口',
  'Charles Street West': '查尔斯西街',
  'Classic Avenue': '克拉西克大道',
  'College Street': '学院街',
  'Devonshire Place': '德文郡街',
  'Discovery Lane': '发现巷',
  'Douglas Campbell Lane': '道格拉斯坎贝尔巷',
  'Elmsley Place': '埃尔姆斯利街',
  'Erindale Walk': '埃林代尔步道',
  'Galbraith Quad': '加尔布雷思中庭',
  'Galbraith Road': '加尔布雷思路',
  'Glasgow Street': '格拉斯哥街',
  'Glen Morris Street': '格伦莫里斯街',
  'Harbord Street': '哈博德街',
  'Hart House Circle': '哈特之家环路',
  'Helga and Mike Schmidt Performance Terrace': '施密特演出台',
  'Henry Street': '亨利街',
  'Hoskin Avenue': '霍斯金大道',
  'Huron Street': '休伦街',
  'Immergluck Lane': '伊默格卢克巷',
  'Inkerman Street': '因克曼街',
  'Irwin Avenue': '欧文大道',
  "King's College Circle": '国王学院环路',
  "King's College Road": '国王学院路',
  'La Scala Lane': '斯卡拉巷',
  'Linda Frum and Howard Sokolowski Plaza': '弗鲁姆与索科洛夫斯基广场',
  'Madison Avenue': '麦迪逊大道',
  'McCaul Street': '麦考尔街',
  'Mel Watkins Lane': '梅尔沃特金斯巷',
  "Philosopher's Walk": '哲学家小径',
  'Phipps Street': '菲普斯街',
  'Porretta Lane': '波雷塔巷',
  "Queen's Park": '女王公园',
  "Queen's Park Crescent East": '女王公园新月东路',
  "Queen's Park Crescent West": '女王公园新月西路',
  'Robert Street': '罗伯特街',
  'Ross Street': '罗斯街',
  'Russell Street': '罗素街',
  'Sappers Lane': '工兵巷',
  'Scace Walk': '斯凯斯步道',
  'Spadina Avenue': '士巴丹拿大道',
  'Spadina Crescent': '士巴丹拿环岛',
  'Spadina Road': '士巴丹拿路',
  'St Thomas Street': '圣托马斯街',
  'St. Basil Lane': '圣巴西尔巷',
  'St. George Street': '圣乔治街',
  'St. Joseph Street': '圣约瑟夫街',
  'St. Mary Street': '圣玛丽街',
  'Sultan Street': '苏丹街',
  'Sussex Avenue': '萨塞克斯大道',
  'Sussex Mews': '萨塞克斯巷',
  'Tower Road': '钟塔路',
  'University Avenue': '大学大道',
  "University of Toronto Students' Union Welcome Path": '学生会迎宾步道',
  'Ursula Franklin Street': '厄休拉富兰克林街',
  'Washington Avenue': '华盛顿大道',
  'Wellesley Street West': '韦尔斯利西街',
  'Willcocks Common': '威尔科克斯广场',
  'Willcocks Street': '威尔科克斯街',
  'bpNichol Lane': '尼科尔巷',
};

export function campusStreets() {
  const { features } = JSON.parse(gunzipSync(readFileSync('assets/Campus/walks.json.gz')));
  const margins = { primary: 17, secondary: 16, tertiary: 12, residential: 10, footway: 4, steps: 3 };
  const streets = features
    .filter(([, tags, points]) => tags.name && tags.name !== 'Bloor Street West' && tags.highway && points.length >= 2)
    .map(([, { name, highway }, points]) => {
      if (!names[name]) throw Error('Missing Chinese street name for ' + name);
      return [names[name] + ' · ' + name, margins[highway] ?? 7, points];
    });

  for (const [name,sign] of [['Bloor Street East',1],['Bloor Street West',-1]])
    streets.push([names[name]+' · '+name,17,streetAxis.filter(([x])=>sign*(x-1555.91)>=0).map(([x,y])=>[Math.min(1727,Math.max(-639,x)),y])]);
  for(const {x,y,south,north,length,southLength,r} of junctions) {
    for(const [s,short] of [[-1,south],[1,north]]) {
      if(!short) continue;
      const name=short.replace(/ St$/,' Street').replace(/ Ave$/,' Avenue').replace(/ Rd$/,' Road')
        .replace(/ Pl$/,' Place').replace(/ Blvd$/,' Boulevard').replace('St George','St. George').replace('Queens Park',"Queen's Park");
      if (!names[name]) throw Error('Missing Chinese street name for '+name);
      const title=names[name]+' · '+name;
      if(streets.some(([label,,points])=>label===title&&points.some(([u,t])=>Math.abs(u-x)<12&&s*(t-y)>4&&s*(t-y)<length)))continue;
      streets.push([title,r*2+2,short==='Walmer Rd'?walmer:[[x,y],[x,y+s*(s<0?southLength:length)]]]);
    }
  }
  streets.push(...axisStreets(),...yongeStreets());
  return streets;
}
