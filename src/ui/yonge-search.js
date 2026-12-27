// Search the name actually used on the wall and its civic number. The
// result is the nearby street viewpoint, not an invented shop entrance.
import { civic } from '../simulation/campus/yonge-addresses.js';
import { yongeStops } from '../simulation/campus/yonge.js';
import { fronts } from '../world/campus/buildings/yonge-mid/plan.js';
import { east, west } from '../world/campus/buildings/yonge-north/parcels.js';
export const shopNames = yongeStops.map(() => []);
function at(y, words) {
  let best = 0,
    d = Infinity;
  for (const [i, q] of yongeStops.entries()) {
    const distance = Math.abs(q[3] - y);
    if (distance < d) {
      best = i;
      d = distance;
    }
  }
  shopNames[best].push(words);
}
// The southern three points are beyond Queen. They remain in the audit
// gallery without presenting a guide route south of the end stop.
for (const [number, y] of civic) {
  if (y >= -1443.39) at(y, number + ' Yonge St 央街' + number);
}
for (const f of fronts) at((f.north + f.south) / 2, [f.id, 'Yonge', f.name, f.above].filter(Boolean).join(' '));
for (const [, , start, , , , , units] of [...east, ...west]) {
  let bottom = start;
  for (const [top, id, name] of units) {
    at((top + bottom) / 2, [id, 'Yonge', name].filter(Boolean).join(' '));
    bottom = top;
  }
}
for (const [pattern, words] of [
  ['clock tower', 'North Toronto Railway Station 北多伦多火车站 钟楼'],
  ['Toronto Reference', 'TPL Toronto Public Library 多伦多公共图书馆'],
  ['College Park and', '444 Yonge Metro Tim Hortons Winners The Carlu College Station'],
  ['College Park Apartments', '424 444 Yonge The Brick Alleen Bell Planet Fitness'],
  ['Aura at', '382 384 386 388 Yonge IKEA RBC Royal Bank Marshalls BMO Le Génie 宜家'],
  ['Learning Centre', 'Ryerson TMU SLC Student Learning Centre 多伦多都会大学 瑞尔森'],
  ['World Food', '335 Yonge 美食市场'],
  ['Sankofa', 'Yonge Dundas Square Yonge-Dundas 广场 央街登打士广场 Dundas Square'],
  ['TMU Station', '10 Dundas East The Tenor Cineplex Shake Shack Little Canada Dundas Station'],
  ['Eaton Centre •', 'CF Toronto Eaton Centre Cadillac Fairview 伊顿中心 H&M'],
  ['Sam the', '277 Victoria neon 双唱片'],
  ['Elgin and', '189 Yonge Winter Garden 冬季花园'],
  ['Yonge and Queen', 'Queen Station Hudson Bay Old City Hall 旧市政厅'],
]) {
  const i = yongeStops.findIndex((q) => q[1].includes(pattern));
  if (i >= 0) shopNames[i].push(words);
}
// South of College. Keep the building mesh and lettering libraries
// out of the UI bundle. Stationing follows the shop and square registers.
for (const [y, words] of [
  [9, 'Dr. Lillian McGregor Park 莉莲麦格雷戈公园'],
  [-941, '316 Yonge Bluenotes'],
  [-1145, "257 Yonge Giovanna's Psychic Studio"],
  [-1290, '211 Yonge Magic Tailor'],
  [-991, '244 Victoria'],
  [502, '699 Yonge St'],
  [218, '603 Yonge St'],
  [1415, '2 Crescent Road Paris Grocery 4 Crescent Road Black Camel'],
  [-715, '22 Elm Chelsea Hotel 切尔西酒店'],
  [-498, '444 Yonge Real Fruit Bubble Tea Freedom Mobile'],
  [-596, 'Globe Le Génie Aden Camera The Alley'],
  [-436, '7 Carlton SCOTIABANK'],
  [-436, '439A Yonge TIGER SUGAR'],
  [-436, '439 Yonge LEBANON EXPRESS'],
  [-436, '439 Yonge CELLPHONE 2GO'],
  [-436, '437A Yonge COLLEGE CURRENCY'],
  [-436, '437 Yonge HERO DUMPLING'],
  [-436, '435B Yonge CANNA CABANA'],
  [-436, '435 Yonge POPEYES'],
  [-486, '431 Yonge 401 GAMES'],
  [-542, '429 Yonge INDIAN STUDIO KITCHEN'],
  [-542, '429A Yonge AMATO GYRO'],
  [-542, '427 Yonge RADIANT PHARMACY'],
  [-542, '425 Yonge GLOBAL GIFTS'],
  [-542, '421 Yonge BARONESS'],
  [-542, '419 Yonge BARBURRITO'],
  [-601, '415B Yonge LUCKY DONKATSU'],
  [-601, '415A Yonge NAILS ON YONGE'],
  [-601, '411 Yonge SWEET & NATURAL'],
  [-601, '409 Yonge SHAIR DENTAL'],
  [-625, '407A Yonge FUSETTES'],
  [-778, '361 Yonge DALDONGNAE'],
  [-778, '361 Yonge BODY AND SPIRIT'],
  [-785, '359 Yonge ZANZIBAR'],
  [-793, "357 Yonge SHELBY'S"],
  [-800, '357 Yonge PITA AND HUMMUS'],
  [-800, '355 Yonge FIREFLY BURGER'],
  [-905, '333 Yonge RAVEN GALLERY'],
  [-905, '333 Yonge ONE PLANT'],
  [-905, '329 Yonge FIVE GUYS'],
  [-905, '329 Yonge BANH MI BOYS'],
  [-681, '380 Yonge Dominion Bank 旧银行'],
  [-687, '376 Yonge SUPER EATER'],
  [-695, '374 Yonge COTTI COFFEE'],
  [-695, '374A Yonge IKKOUSHA'],
  [-704, "372 Yonge OSMOW'S"],
  [-704, '372 Yonge PASTABLE'],
  [-727, '368 Yonge CRAZY GROTTO'],
  [-727, '370 Yonge CANADA GIFTS'],
  [-734, '366 Yonge PINOCHO'],
  [-734, '366 Yonge SHAWARMA ROYALE'],
  [-741, '364 Yonge KODAK LENS'],
  [-752, '362 Yonge CONGEE QUEEN'],
  [-767, "356 Yonge MCDONALD'S"],
  [-827, '340 Yonge SALAD KING'],
  [-827, '346 Yonge OKYO'],
  [-841, '338 Yonge H MART'],
  [-848, '336 Yonge YONGE ST WAREHOUSE'],
  [-856, '334 Yonge JOLLIBEE'],
  [-864, '332 Yonge ROUNDABOUT'],
  [-872, '330 Yonge AHMETZADE'],
  [-879, "328 Yonge DAVE'S HOT CHICKEN"],
  [-890, '322 Yonge HEALTHY PLANET'],
  [-436, '3 Carlton ROLLTATION'],
  [-436, "5 Carlton BOYD'S"],
  [-601, '415 Yonge PRINTLAND'],
  [-704, '372 Yonge CHUNG CHUN'],
  [-704, '372 Yonge COCO'],
  [-827, '3 Elm CONG CA PHE'],
  [-827, "7 Elm BARBERIAN'S"],
  [-883, '10 Edward BMV'],
  [-883, '10 Edward ALMADINA'],
  [-847, '351 Yonge BASIL BOX'],
  [-847, '341 Yonge STARBUCKS'],
  [-890, '335 Yonge POKE BURGER'],
  [-890, '335 Yonge BURRITO BOYZ'],
  [-890, '335 Yonge CHOCO CHURROS'],
  [-890, '335 Yonge MEHERS DESSERTS'],
  [-890, '335 Yonge KORDOG'],
  [-890, '335 Yonge SPICE 66'],
  [-890, '335 Yonge STEAK & CHEESE FACTORY'],
  [-890, '335 Yonge QUICK PITA'],
  [-890, '335 Yonge VEGAN BEAR'],
  [-890, '335 Yonge BODEGA BURGERS'],
  [-890, '335 Yonge TAGPUAN'],
  [-890, '335 Yonge BIRRIA LA CATRINA'],
  [-946, '302–316 Yonge Rogers Foot Locker'],
  [
    -963,
    '10 Dundas E / 327–323 Yonge Presotea Winners Chipotle Rolltation Little Canada Shake Shack Starbucks Tim Hortons',
  ],
  [-1069, '279 Yonge Shoppers Drug Mart'],
  [-1082, '275 Yonge 3 Brewers'],
  [-1089, '273 Yonge Popeyes'],
  [-1094, '271 Yonge Alforat'],
  [-1103, '267–269 Yonge EB Games'],
  [-1126, '261 Yonge Khazana'],
  [-1135, '257 Yonge Downtown Jewellery Mart'],
  [-1143, '253 Yonge Paramount'],
  [-1154, '247 Yonge Octo Zone'],
  [-1168, "245 Yonge Alpha's Shawarma"],
  [-1177, '243 Yonge Burger King'],
  [-1186, '241 Yonge Money Mart MoneyGram'],
  [-1194, '239 Yonge Stag Shop INBLACK Escape Room'],
  [-1204, '237 Yonge Haidilao'],
  [-1224, '225–235 Yonge Urban Outfitters Sweat and Tonic'],
  [-1266, '221 Yonge / Shuter easyfinancial H&R Block Diamonds for Less'],
  [-1281, '211–219 Yonge Circle K Clutch Vape'],
  [-1296, '207–209 Yonge Firkin on Yonge Yonge Suites'],
  [-1356, '193–195 Yonge HomeSense'],
  [-1009, '220 Yonge H&M BMO Eataly Simons Roots Club Monaco Milestones'],
  [-1428, '2 Queen E / 181 Yonge BMO'],
  [-1445, '1 Queen E CIBC'],
])
  at(y, words);
at(542.6, '762A Yonge Oklahoma Burgers');
at(540.2, '709 Yonge Chick-fil-A');
at(-625, '407 Yonge La Fuzion');
at(-754, '360 Yonge Bar+ Karaoke');
