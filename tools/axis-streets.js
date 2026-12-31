// The place HUD and the map use the same curves as the paving.
import { cumberlandRows, stations, branches, junctions, profile, crossY } from '../src/simulation/campus/axis-profile.js';
const names = {
  'LANE N DAVENPORT W AVENUE':'达文波特路北侧后巷 · Lane north of Davenport, west of Avenue Road',
  'DAVENPORT RD': '达文波特路 · Davenport Road',
  'BERNARD AVE': '伯纳德大道 · Bernard Avenue',
  'WEBSTER AVE': '韦伯斯特大道 · Webster Avenue',
  'TRANBY AVE': '特兰比大道 · Tranby Avenue',
  'BOSWELL AVE': '博斯韦尔大道 · Boswell Avenue',
  'ELGIN AVE': '埃尔金大道 · Elgin Avenue',
  'LOWTHER AVE': '劳瑟大道 · Lowther Avenue',
  'YORKVILLE AVE': '约克维尔大道 · Yorkville Avenue',
  'PRINCE ARTHUR AVE': '亚瑟王子大道 · Prince Arthur Avenue',
  'CUMBERLAND ST': '坎伯兰街 · Cumberland Street',
  'ORDE ST': '奥德街 · Orde Street',
  'GERRARD ST W': '杰勒德西街 · Gerrard Street West',
  'ELM ST': '榆树街 · Elm Street',
  'EDWARD ST': '爱德华街 · Edward Street',
  'DUNDAS ST W': '登打士西街 · Dundas Street West',
  'ARMOURY ST': '军械库街 · Armoury Street',
  'QUEEN ST W': '皇后西街 · Queen Street West',
  'RICHMOND ST W': '列治文西街 · Richmond Street West',
  'SIMCOE ST': '森高街 · Simcoe Street',
  'MICHAEL SWEET AVE': '迈克尔斯威特大道 · Michael Sweet Avenue',
  'ST PATRICK ST': '圣帕特里克街 · St. Patrick Street',
  'CENTRE AVE': '中心大道 · Centre Avenue',
  'UNIVERSITY AVE': '大学大道 · University Avenue',
  'AVENUE RD': '大道路 · Avenue Road',
};
export function axisStreets() {
  const rows = branches.map(([name, w, p]) => [names[name], w + 3.5, p]);
  for (const j of junctions) {
    const [y, name, l, r, w] = j;
    if (!name) continue;
    const c = profile(y)[0],
      points = [];
    if(name==='CUMBERLAND ST'){
      points.push([c,y],...cumberlandRows.map(([x,lo,,hi])=>[Math.min(x,c+r),(lo+hi)/2]));
    } else for (let d = -l; d < r - (j[9] || 0); d += 4) points.push([c + d, +crossY(j, d).toFixed(2)]);
    rows.push([names[name], w + 3.5, points]);
  }
  for (const [name, s, r] of [
    ['AVENUE RD', 1, 14],
    ['UNIVERSITY AVE', -1, 26],
  ])
    rows.push([names[name], r, stations.filter(([y]) => s * y > 0).map(([y, x]) => [x, y])]);
  for (const [name,,points] of rows) if (!name || points.length<2)
    throw Error('Missing street label or street alignment near '+points[0]);
  return rows;
}
