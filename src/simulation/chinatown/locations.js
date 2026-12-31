import { southStops } from '../spadina.js';
import { Spawn } from './coordinates.js';
import { duplicate, clamp } from '../../engine/geometry/math.js';
import { starts, detailsViews, blocked, surface } from './scene.js';

export class Stop {
  constructor(pose = new Spawn(), eye = 0, title = null, group = null) {
    this.pose = pose;
    this.eye = eye;
    this.title = title;
    this.group = group;
  }
}

export const list = [
  new Stop(duplicate(starts[0]), 1.655, '1   福顺小馆', '沿街商铺'),
  new Stop(duplicate(starts[1]), 1.655, '2   Rexall 药房'),
  new Stop(duplicate(starts[2]), 1.655, '3   唐人街百货'),
  new Stop(duplicate(starts[3]), 1.655, '4   消防栓与面馆'),
  new Stop(duplicate(starts[4]), 1.655, '5   RBC 银行'),
  new Stop(duplicate(starts[5]), 1.655, '6   对面人行道'),
  new Stop(duplicate(detailsViews[0]), 1.655, '7   电线杆与台阶', '街面细节'),
  new Stop(duplicate(detailsViews[1]), 1.655, '8   摩托车与单车'),
  new Stop(duplicate(detailsViews[2]), 1.655, '9   纪念品架'),
  new Stop(duplicate(detailsViews[3]), 1.655, '0   消防栓旁的积水'),
  new Stop(new Spawn(16.41, 2.714, -3, 4), 1.654, '505 / 305 候车亭', 'Spadina 至 Huron'),
  new Stop(new Spawn(14.1, -13.21, -55, 8), 1.655, 'National Bank  ·  转角玻璃门'),
  new Stop(new Spawn(36.875, -13.43, -25, 9), 1.655, '華南藥材行  ·  入口台阶'),
  new Stop(new Spawn(71.902, 0.819, 69, -8), 1.52, '福顺小馆  ·  门前菜单'),
  new Stop(new Spawn(91.61, 1.858, 31, 8), 1.655, '红伞下的商铺'),
  new Stop(new Spawn(112.03, 1.952, 9, 22), 1.655, '纪念品店  ·  加拿大国旗'),
  new Stop(new Spawn(134.25, 1.791, 55, 3), 1.555, 'Huron Street  ·  茶店'),
  new Stop(new Spawn(99.128, 0.489, -32, 2), 1.455, '东望轨道与车头', 'TTC 505　轨道旁'),
  new Stop(new Spawn(105.447, -0.447, -68, 1), 1.479, '路缘旁的车门'),
  new Stop(new Spawn(109.62, 0.262, -61, 2), 0.751, '车身下沿与钢轨'),
  new Stop(new Spawn(151.8, 3.1, 4, 4), 1.64, '21   Huron  ·  东北角', 'Huron　新增街角'),
  new Stop(new Spawn(158, 1.8, 27, 8), 1.64, '22   Huron  ·  75 号立体路牌'),
  new Stop(new Spawn(149.29, -10.38, -36, 7), 1.64, '23   Huron  ·  东南角'),
  new Stop(new Spawn(50.18, 3, 26, -21), 1.625, '24   人行道 · 立体餐牌', '沿街近看'),
  new Stop(new Spawn(90.621, 2.589, 33, 2), 1.625, '25   理发店与咖啡店'),
  new Stop(new Spawn(93.23, 2.35, 140, 1), 1.625, '26   街角 · 双面圆招'),
  new Stop(new Spawn(157.426, 1.84, 17, 2), 1.625, '27   Huron · 施工围栏'),
  new Stop(new Spawn(156.196, -19.88, 3, 7), 1.625, '28   Huron 南段 · 橱窗'),
  new Stop(new Spawn(163.07, -5.117, -53, 13), 1.625, '29   街对面的连续铺面'),
  new Stop(new Spawn(152.5, 6.7, 94, 1), 1.655, '30   Huron · 北向广场', '支街与巷道'),
  new Stop(new Spawn(174.45, 2.57, 46, 7), 1.655, '31   Dundas · 教堂与退阶前厅'),
  new Stop(new Spawn(60.57, 2.35, 88, 1), 1.655, '32   Dundas · 铺面之间的巷道'),
  new Stop(new Spawn(79.56, -19.22, -86, -2), 1.655, '33   地下车库 · 南侧入口'),
  new Stop(new Spawn(42.275, -17.53, -90, -7), 1.655, '34   華南藥材行 · 十级台阶'),
  new Stop(new Spawn(61.21, 50.77, 2, -3), 1.655, '35   后街 · 东向窄巷'),
  new Stop(new Spawn(151.16, 53.64, -102, -2), 1.655, '36   Huron · 广场北端'),
  new Stop(new Spawn(81.49, -50.29, 91, -4), 1.655, '37   后勤巷 · 东南支路'),
  new Stop(new Spawn(-22.93, -24.96, 96, 3), 1.655, '38   Spadina · 西侧人行道'),
];

export const spadinaBase = list.length;
for(const [i,[zh,en,x,y,yaw,pitch]] of southStops.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw,pitch),1.635,
    (spadinaBase+i+1)+'   '+en+' · '+zh,i===0?'Spadina Avenue　士巴丹拿大道':null));
}

// Only off-line stills start at a chosen instant. The in-game menu
// preserves the live clock and avoids occupied camera marks.
export const stillAt = [
  0.8, 1.5, 2.08, 1.42, 0.96, 3.1, 1.8, 1.1, 128.65, 2.32, 0.39, 3.17, 2, 0.52, 0.18, 1, 3.1, 2.25, 1.59, 1.23, 1, 1, 1,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  ...southStops.map(()=>1.3),
];

export function landing(wanted, boxes, fixed, traffic) {
  let clear = (p) => {
    if (blocked(p.x, p.y, boxes)) {
      return false;
    }
    for (let j = fixed; j < boxes.length; ++j) {
      let b = boxes[j];
      if (Math.hypot(p.x - clamp(p.x, b.left, b.right), p.y - clamp(p.y, b.bottom, b.top)) < 0.52) {
        return false;
      }
    }
    if (traffic.started) {
      for (let w of traffic.roots) {
        if (Math.hypot(w.x - p.x, w.y - p.y) < 0.64) {
          return false;
        }
      }
    }
    return true;
  };
  if (clear(duplicate(wanted))) {
    return wanted;
  }
  let walls = boxes.slice(0, fixed).map((b) => ({ ...b }));
  for (let r of walls) {
    r.left -= 0.05;
    r.bottom -= 0.05;
    r.right += 0.05;
    r.top += 0.05;
  }
  for (let k = 1; k <= 10; k++) {
    for (let j = 0; j < 16; j++) {
      let a = j * 0.392699082,
        r = 0.18 * k;
      let p = duplicate(wanted);
      p.x += r * Math.cos(a);
      p.y += r * Math.sin(a);
      if (!clear(duplicate(p)) || Math.abs(surface(p.x, p.y) - surface(wanted.x, wanted.y)) > 0.15) {
        continue;
      }
      let path = true;
      for (let s = 1; s <= k && path; s++) {
        let x = wanted.x + ((p.x - wanted.x) * s) / k,
          y = wanted.y + ((p.y - wanted.y) * s) / k;
        path = !blocked(x, y, walls);
      }
      if (path) {
        return p;
      }
    }
  }
  return null;
}
