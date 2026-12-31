import { choose } from './language.js';

const messages = {
  app: ['UofT Campus 3D', 'UofT Campus 3D'],
  streetView: ['多伦多街景', 'Toronto street view'],
  explore: ['漫游', 'Explore'],
  picker: ['地点', 'Places'],
  map: ['地图', 'Map'],
  drone: ['穿梭机（X）', 'Fly FPV drone (X)'],
  land: ['退出穿梭机（X）', 'Exit drone (X)'],
  launch: ['穿梭机起飞', 'Launching drone'],
  skip: ['跳过 ↵', 'Skip ↵'],
  fpv: ['穿梭机', 'FPV'],
  battery: ['电量无限', 'Unlimited battery'],
  speedUnit: ['千米/时', 'km/h'],
  height: ['相对高度', 'Height'],
  homeDistance: ['距起飞点', 'Distance'],
  airTime: ['飞行时长', 'Flight time'],
  flightKeys: ['空格上升 · C 下降 · ⇧ 加速 · X 退出', 'Space up · C down · Shift boost · X exit'],
  noLaunch: ['起飞空间不足，请移到空旷处', 'Move to an open spot to launch'],
  flightLimit: ['已到飞行边界', 'Flight limit'],
  obstacle: ['前方有障碍', 'Obstacle'],
  flightPaused: ['飞行已暂停，按 P 继续', 'Flight paused · P to resume'],
  options: ['帮助', 'Help'],
  close: ['关闭', 'Close'],
  Campus: ['多伦多大学', 'University of Toronto'],
  Chinatown: ['唐人街', 'Chinatown'],
  search: ['搜索地点', 'Search places'],
  noPlaces: ['未找到地点', 'No places found'],

  campusMap: ['城市地图', 'City map'],
  chinatownMap: ['唐人街地图', 'Chinatown map'],
  walkingMap: ['步行地图', 'Walking map'],
  mapView: ['地图视图', 'Map view'],
  zoomIn: ['放大', 'Zoom in'],
  zoomOut: ['缩小', 'Zoom out'],
  locate: ['我的位置', 'My location'],
  destination: ['目的地', 'Destination'],
  fit: ['全图', 'Fit map'],
  walk: ['步行', 'Walk'],
  outside: ['街区范围外', 'Outside district'],
  noRoute: ['无可用路线', 'No walking route'],
  mapFailed: ['地图载入失败', 'Map unavailable'],

  sun_east: ['晨光 · J', 'Morning · J'],
  sun_day: ['午后 · J', 'Afternoon · J'],
  sun_late: ['暮光 · J', 'Late sun · J'],
  sun_gold: ['金色斜阳 · J', 'Golden hour · J'],
  sun_night: ['月光 · J', 'Moonlight · J'],
  day: ['日间', 'Day'],
  sunset: ['斜阳', 'Sunset'],
  night: ['夜间', 'Night'],
  fast: ['流畅', 'Fast'],
  balanced: ['平衡', 'Balanced'],
  high: ['精细', 'High'],
  reflectionsOn: ['反射已开启', 'Reflections on'],
  reflectionsOff: ['反射已关闭', 'Reflections off'],
  rainOn: ['雨天 · Y', 'Rain · Y'],
  rainOff: ['晴天 · Y', 'Clear · Y'],
  fullscreen: ['全屏', 'Full screen'],
  fullscreenFailed: ['全屏不可用', 'Full screen unavailable'],
  switchDistrict: ['校园与唐人街快捷定位', 'Campus / Chinatown shortcut'],
  tour: ['沿街导览', 'Street tour'],
  backCampus: ['后校园导览', 'Back Campus tour'],
  tram: ['街车', 'Streetcar'],
  photo: ['保存照片', 'Save photo'],
  studio: ['电影级摄影 · O', 'Photo mode · O'],
  studioFailed: ['摄影模式载入失败，请检查离线文件', 'Photo mode could not load. Check the offline files.'],
  saveFailed: ['保存失败', 'Save failed'],
  credits: ['数据来源', 'Credits'],
  attribution: ['© 开放街图贡献者 · 多伦多市政府', '© OpenStreetMap contributors · City of Toronto'],

  progress: ['载入进度', 'Loading progress'],
  loading: ['正在载入…', 'Loading…'],
  failed: ['载入失败', 'Loading failed'],
  unavailable: ['无法载入街景', 'Street view unavailable'],
  reload: ['重新加载', 'Reload'],
  compat: ['使用兼容模式', 'Use WebGL 2'],
  occupied: ['落点被占用', 'Landing occupied'],
};

const controls = [
  ['F', '按中英文地名或编号查找地点', 'Find places by Chinese or English name or M number'],
  ['M', '打开地图', 'Open the map'],
  [['单击', 'Click'], '选点预览路线，点“步行”或按回车键出发', 'Preview a route, then choose Walk or press Enter'],
  [['双击', 'Double-click'], '传送到所选地点或就近可步行处', 'Teleport to a place or the nearest walkable point'],
  [['滚轮', 'Scroll'], '缩放地图，拖动平移', 'Zoom the map and drag to pan'],
  [['W A S D · ⇧', 'W A S D · Shift'], '移动或接管导航，按住上档键快走', 'Walk or take over navigation. Hold Shift to move faster'],
  ['X · ↵', '开启或退出穿梭机，回车跳过起飞动画', 'Enter or exit drone view. Press Enter to skip launch'],
  [['空格 · C · ⇧', 'Space · C · Shift'], '飞行时上升、下降、加速至每小时 88 千米', 'Fly up, down or boost to 88 km/h'],
  [['鼠标', 'Mouse'], '点击街景环视，按退出键释放鼠标，也可用方向键环视', 'Click to look around, Esc to release, or use arrow keys'],
  [['⇥ · 1–9, 0', 'Tab · 1–9, 0'], '按制表键在校园与唐人街之间快速定位，数字键直达前十处地点', 'Jump between campus and Chinatown or use digits for the first ten places'],
  ['[ ] \\', '前往登打士西街、威尔科克斯街、学院街', 'Go to Dundas, Willcocks or College'],
  ['G · B · V', '沿街导览、后校园导览、看街车', 'Street tour, Back Campus tour, watch a streetcar'],
  ['J', '轮换晨光、午后、暮光、斜阳和月光', 'Cycle through five lighting presets'],
  ['T · L · Y', '切换日夜、斜阳和晴雨', 'Toggle day and night, sunset, or rain'],
  ['C · Z', '低机位、放大', 'Low view, zoom'],
  [['P · ⌃ / ⌘ S', 'P · Ctrl / ⌘ S'], '暂停或继续、保存照片', 'Pause or resume, save a photo'],
  ['O', '进入电影级摄影模式', 'Open Cinematic Photo Mode'],
  ['Q · H', '切换画质、开关反射', 'Change quality, toggle reflections'],
  ['R · I', '返回首站、隐藏或显示界面', 'Return to the first stop, toggle the interface'],
  [['? · ⎋', '? · Esc'], '查看帮助、按退出键关闭面板', 'Show help, close the panel'],
];

export const t = (key) => choose(...messages[key]);
export const distance = (metres) => metres + choose('\u00a0米', '\u00a0m');
export const matchCount = (count) => count + choose(' 个地点', ' matches');

export function translatePage() {
  for (const element of document.querySelectorAll('[data-text]')) element.textContent = t(element.dataset.text);
  for (const element of document.querySelectorAll('[data-label]')) {
    const label = t(element.dataset.label);
    element.setAttribute('aria-label', label);
    if (element.tagName === 'BUTTON') element.title = label;
    if (element.tagName === 'INPUT') element.placeholder = label;
  }
  const list = document.querySelector('#options dl');
  list.replaceChildren();
  for (const [key, zh, en] of controls) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = Array.isArray(key) ? choose(...key) : key;
    dd.textContent = choose(zh, en);
    list.append(dt, dd);
  }
}
