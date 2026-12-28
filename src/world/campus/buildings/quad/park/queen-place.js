import { group } from '../../park-east/common.js';
import { house } from './place-house.js';
import { placeRoof } from './place-roof.js';
import { lobby } from './place-lobby.js';
import { placeCourt } from './place-court.js';
import { trader } from './trader.js';

export function parkPlace(){
  group('Queen’s Park Place / Wellesley brick and bay windows');
  house();
  group('女王公园广场公寓屋顶花园和设备层 · Queen’s Park Place sun terrace and plant');
  placeRoof();
  group('韦尔斯利西街六十二号接待厅及架空车道 · Queen’s Park Place lobby and carriage lane');
  lobby();
  group('韦尔斯利西街六十号工作室及连廊 · 60 and 60A Wellesley West');
  trader();
  group('韦尔斯利街门牌石墙和车道 · Queen’s Park Place gardens and loading court');
  placeCourt();
}
