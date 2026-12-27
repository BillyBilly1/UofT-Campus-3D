// Frontage widths follow the municipal wall ends, subdivided at the OSM
// party walls. X increases eastwards. Shop runs read left to right from the
// street. Each unit has its own proportion, fascia, lettering, display,
// entrance axis and projecting fittings. See docs/bloor-annex.md for evidence.
// Upper bays: d double, t triplet, s sash, a round-headed, w wide, b oriel,
// r ribbon, p masonry panel. + side windows, * side shopfront, ! parapet,
// ^ gable, / transom strip, ~ blind, # dentils, = stone courses, | fire stair.
const shop=(name,colour,accent,kind,door,detail='',share=1)=>({name,colour,accent,kind,door,detail,share});
const k=0x232323, milk=0xf6ebda, snow=0xffffff, blue=0x18375f, gold=0xfac44c,
  red=0xb41f26, green=0x196043, ink=0x33363c, pale=0xd9c9ac, rust=0x934b39, plum=0x602631;
const b=shop;
export const north=[
 // address, west, east, face Y, depth, parapet, floors, upper wall, openings,
 // fabric notes, shops. Depth differences preserve the exposed side returns.
 [334,86.77,111.82,639.53,30.3,10.45,3,0x93614b,'ddssdssd','#*=',[
   b('TIM HORTONS',red,milk,'coffee',.34,'script',.43),b('7-ELEVEN',milk,green,'market',.88438,'stripe',.57)]],
 [344,61.98,86.19,639.35,30.3,21.15,6,0xac8567,'ddpddpdd','+=',[
   b('ZAAD',milk,ink,'grill',.876,'blade',.32),b('DUKE BARBER SHOP',0x221e1d,milk,'barber',.267,'duke',.385),
   b('344',0xb59777,ink,'lobby',.534,'',.16),b('FREEDOM MOBILE',0xe77d26,milk,'tech',.764,'stripe',.135)]],
 [360,2.52,50.99,639.15,19.91,9.68,2,0xb48c75,'rrrprrrprrr','+/',[
   b('SHOPPERS DRUG MART',red,snow,'market',.149,'drug')]],
 // Walmer Road
 [362,-43.01,-19.37,639.58,30.8,7.78,2,0x585351,'rrrrrrrrrr','+/',[
   b('MAIDO',red,milk,'sushi',.23,'canopy',.23),b('ANNEX PHOTO',k,milk,'tech',.72,'awning',.25),
   b('WILD WING',0x542420,gold,'grill',.47,'logo',.52)]],
 [366,-49.42,-43.01,640.22,21.51,10.36,3,0x98613f,'sd','^',[
   b('TSO FAMOUS',0xc33323,snow,'noodle',.72,'lantern')]],
 [370,-55.65,-49.42,640.24,21.3,10.36,3,0xa47755,'sss','#',[
   b('COBS BREAD',0x7c1931,milk,'bread',.22,'awning')]],
 [372,-62.04,-55.65,640.14,21.7,10.36,3,0xa38a57,'ddd','',[
   b('PALGONG',k,snow,'tea',.56,'',.343),b('KENZO',red,snow,'noodle',.01,'',.657)]],
 [374,-68.2,-62.04,640.04,21.63,10.36,3,0xa38a57,'ddd','',[
   b('THE RUNNERS SHOP',0x27262a,snow,'shoes',.485)]],
 [376,-74.43,-68.2,640.06,22.1,10.36,3,0xa38a57,'ddd','',[
   b('ST. LOUIS',0x423c39,snow,'grill',.848)]],
 [378,-80.22,-74.43,640.1,22.1,10.31,3,0x9f694d,'sss','+',[
   b('LOVELY NOODLE',0x221f22,0xed8341,'noodle',.78,'board')]],
 [380,-92.39,-82.83,640.22,16.93,7.89,2,0x885746,'ss','',[
   b('FRESHII',0x0e9160,snow,'juice',.809,'',.461),b('HEAL',0xeee9d6,0x3a5442,'juice',.172,'script',.539)]],
 [384,-106,-92.8,639.47,30.43,6.51,2,0xc4a575,'rpr','*',[
   b('BLANCO CANTINA',milk,ink,'bar',.17,'logo')]],
 // Dalton Road to Brunswick
 [386,-131.68,-120.51,639.96,27.1,7.82,2,0xc09d7e,'lll','+',[
   b('THUNDERSTRUCK BOOKS',0x105cba,snow,'books',.29,'blade',.36),b('FRESH',0x222128,snow,'juice',.274,'',.64)]],
 [388,-138.63,-132.61,640.04,21.18,9.637,3,0x815844,'sss','=',
  [b('',0x986139,milk,'gallery',.24,'')]],
 [390,-145.78,-138.63,640.04,21.21,9.637,3,0xaf8365,'sss','!#',[
   b('JIVA',0x383133,milk,'spa',.78,'blade')]],
 [394,-160.12,-145.78,640.11,27.27,10.87,3,0xbca483,'tttt','|#',[
   b('THE CHULO',red,gold,'noodle',.26,'awning',.57),b('CELEB THAI',k,gold,'grill',.834,'lantern',.43)]],
 [398,-169.2,-160.31,643.53,15.28,7.42,2,0x92533c,'dsss','+=',[
   b('398',ink,milk,'lobby',.4817,'canopy')]],
 [400,-199.19,-193.59,639.97,17.55,10.56,3,0xa15a43,'o','*=',[
   b('BRASSERIE COTE',0x115345,milk,'bar',.254,'brasserie')]],
 [402,-203.41,-199.19,640.03,17.48,10.56,3,0xa35f43,'ss','/',[
   b('SCOTTY BONS',0x323139,gold,'grill',.826,'scotty')]],
 [404,-207.98,-203.41,640.06,17.5,10.56,3,0x9c573f,'o','/',[
   b('OLLIE QUINN',snow,k,'optical',.72,'blade')]],
 [406,-212.66,-207.98,640.08,17.44,10.56,3,0xad6645,'ss','/',[
   b("THE BURGER'S PRIEST",k,milk,'grill',.636,'canopy')]],
 [408,-217.04,-212.66,640.08,17.23,10.56,3,0x93533e,'o','!',[
   b('FUWA FUWA',0xfaf8ee,0x956338,'bread',.71,'awning')]],
 [410,-225.42,-217.04,640.11,30.18,11.72,3,0x9c5740,'ds','+#',[
   b('EL FURNITURE WAREHOUSE',0x594137,milk,'bar',.086,'wood')]],
 [412,-232.5,-225.42,640.14,30.2,10.36,3,0x918572,'p','|=',[
   b('CURBSIDE CYCLE',0x164f47,milk,'bike',.286,'cycle')]],
 [416,-237.83,-232.5,640.1,29.55,10.33,3,0x9c5843,'o','=',
   [b('PIZZAIOLO',red,milk,'pizza',.852,'awning')]],
 [422,-242.95,-237.83,640.11,23.08,10.33,3,0x85614c,'ss','#',[
   b("PIYA'S BOUTIQUE",0x28272c,milk,'clothes',.76,'wood')]],
 [424,-248.05,-242.95,640.16,23.44,10.33,3,0x91564a,'o','!#',[
   b('CONG CAPHE',0x754833,milk,'coffee',.391,'wood')]],
 [430,-253.1,-248.05,640.16,28.55,10.33,3,0x80503a,'ss','=',[
   b('JUXTAPOSE',snow,k,'gifts',.662,'zigzag')]],
 [432,-264.68,-253.1,640.16,30.41,10.03,3,0xc27585,'bdd','#',[
   b('HOME HARDWARE',0xa92622,gold,'hardware',.372,'hardware')]],
 [440,-271.21,-264.68,640.18,29.41,9.93,3,0x935440,'bb','*=',[
   b('VICTORY CAFE',0x213146,0xcba270,'bar',.48,'victory')]],
 // Howland to Albany
 [442,-305.16,-291.23,640.31,21.06,9.86,3,0x4f5055,'rr','+~',[
   b('444',ink,milk,'lobby',.5,'',.33),b('SLANTED DOOR',0x343637,snow,'coffee',.84,'green',.67)]],
 [450,-310.86,-305.16,640.46,26.93,10.29,3,0xa16345,'ss','=',[
   b('NANG SAIGON',0x353337,milk,'noodle',.74,'menu')]],
 [454,-315.94,-310.86,640.52,27.11,10.34,3,0x8a4e39,'cc','!',[
   b("EVA'S",0x503838,snow,'bread',.87,'panel')]],
 [456,-322.19,-315.94,640.54,29.82,10.34,3,0x81604e,'cc','|',[
   b('HONGDAE BANJEOM',k,milk,'noodle',.659,'lantern')]],
 [460,-332.26,-322.19,640.55,29.76,10.17,3,0x653a36,'tt','#',[
   b('BLOOR DENTAL',blue,milk,'lobby',.32,'',.45),b('460',green,milk,'gallery',.71,'',.55)]],
 [468,-336.91,-332.26,640.53,21.44,10.17,3,0x653a36,'t','=',[
   b('XBOW BARBERS LOUNGE',k,snow,'barber',.354,'razor')]],
 [474,-341.16,-336.91,640.61,27.33,10.17,3,0x653a36,'t','^',[
   b('ALTERNATIVE ARTS',0x72372b,snow,'gallery',.418,'blade')]],
 [476,-347.16,-341.16,640.64,27.6,10.25,3,0x94614b,'so','!',[
   b('INTI CRAFTS',0x75402b,gold,'gifts',.294,'wood')]],
 [480,-352.11,-347.16,640.68,24.32,10.07,3,0x82524d,'c','#',[
   b('REPAIR AND RUN',0x26418e,snow,'bike',.168,'stripe')]],
 [482,-356.88,-352.11,640.73,27.68,10.07,3,0x845345,'o','|=',[
   b('JAPAN SUSHI',0xf8973c,milk,'sushi',.805,'cedar')]],
 [486,-361.91,-356.88,640.71,27.64,9.63,3,0x744738,'ds','#',[
   b('TENON VEGAN SUSHI',0x39553d,milk,'sushi',.648,'wood')]],
 [488,-366.97,-361.91,640.78,27.42,9.66,3,0x96755b,'sd','=',[
   b('FUZZ WAX BAR',milk,k,'spa',.354,'blade')]],
 [490,-371.91,-366.97,640.83,18.09,9.67,3,0x765342,'w','!',[
   b('TOP GUN BURGERS',0x161a1e,gold,'grill',.797,'logo')]],
 [492,-376.61,-371.91,640.88,29.96,9.41,3,0x7e4838,'ss','#',[
   b('',0x644641,milk,'gallery',.791,'')]],
 [494,-382.72,-376.61,640.86,29.97,9.42,3,0x92492f,'dd','+!',[
   b('NADEGE',snow,0x807177,'bread',.78,'marble')]],
 // Cinema block, 506 has its own auditorium, canopy and blade
 [500,-417.88,-403.1,640.24,14.86,9.41,3,0x426d89,'rrrrrr','*glass',[
   b('A&W',0x51382e,0xff982a,'grill',.354,'oval',.467),b('VALUE BUDS',0xe6b539,k,'market',.815,'',.533)]],
 [512,-452.41,-433.16,639.85,13.54,7.81,1,0xbdb49f,'p','dollar',[
   b('DOLLARAMA',0x146131,0xffe041,'market',.51,'dollar')]],
 [520,-457.37,-452.61,639.91,17.98,9.88,3,0x914b3d,'ss','#',[
   b('MR. TONKATSU',k,snow,'sushi',.218,'lantern')]],
 [522,-462.31,-457.37,639.92,18.12,9.91,3,0x97573d,'sd','=',[
   b('JERK KING',0xf4b935,red,'grill',.643,'jerk')]],
 [524,-467.16,-462.31,639.91,18.11,9.96,3,0x9e5038,'ds','!',[
   b('THE FRY',0x342027,red,'grill',.328,'blade')]],
 [526,-472.21,-467.16,639.96,18.06,9.86,3,0x994a35,'ss','#',[
   b('TIM HORTONS',red,milk,'coffee',.32,'script')]],
 [532,-485.31,-472.21,640.09,29.14,7.39,2,0x965335,'rr','*',[
   b('CIBC',0x971427,milk,'bank',.45156,'bank')]],
 // Koreatown edge
 [558,-515.78,-505.76,640.44,25.19,7.94,2,0xcf6536,'rrr','*',[
   b('PIZZA PIZZA',0xe75a1e,snow,'pizza',.72,'checker')]],
 [560,-520.83,-515.78,640.44,25.14,7.94,2,0x827069,'r','/',[
   b('SECRETS FROM YOUR SISTER',0x1f5956,milk,'clothes',.501,'raised')]],
 [562,-525.67,-520.83,640.44,25.1,7.94,2,0x957867,'w','/',[
   b('PIZZERIA FORNACE',0xf6efe1,0xb44931,'pizza',.842,'raised')]],
 [564,-536.57,-525.67,640.44,25.06,7.94,2,0xb0937a,'rr','/',[
   b('PRICE WAR',red,gold,'market',.37,'stripe')]],
 [568,-552.57,-536.57,639.46,38.65,7.67,2,0xac9473,'wwtww','+',
   [b('570 ANTISOCIAL / WINE RACK / 568',ink,milk,'lobby',.5,'canopy')]],
 [572,-562.84,-552.57,640.09,36.34,8.27,2,0x915a43,'dtw','!#',[
   b('HERBS AND NUTRITION',0x775f50,milk,'market',.51,'herbs')]],
 [574,-572.69,-562.84,640.07,33.84,7.88,2,0xb5a18b,'ddd','=',
   [b('TD',0x168343,snow,'bank',.2104,'bank')]],
 [580,-587.13,-572.69,640.12,30.48,7.92,2,0x8a6146,'aasaa','*',[
   b('VILLAGE MARKET',0x164d42,gold,'market',.194,'fruit')]]
];

export const south=[
 [415,53.01,62.41,619.41,19.52,10.15,3,0xb48f64,'ssss','+=',[b('BLOOR DENTAL',blue,milk,'lobby',.50,'blade')]],
 [417,42.6,52.24,616.09,23.98,8.64,2,0x935541,'swd','+#',[b('WOOJOO BUNSIK',0x1a426c,k,'noodle',.13242,'lantern')]],
 [425,9.02,42.29,619.94,39.22,6.02,1,0xbcaa8b,'p','metro*',[b('METRO',0xb9aa87,red,'market',.909,'metro')]],
 // The Protestant church occupies 427 through to Major.
 [459,-104.83,-91.55,619.69,28.14,7.32,2,0xdbd5c6,'rrrrrrrrrrrr','*',[b('SLEEP COUNTRY',blue,snow,'beds',.33,'stripe')]],
 [461,-110.64,-104.83,619.6,27.58,7.31,2,0x824a3e,'o','=',[b('CHRONIC COLLECTIVE',k,milk,'market',.803,'')]],
 [463,-116.86,-110.64,619.38,30.72,6.73,2,0xc4b692,'bs','/',[b('KNOB HILL CLEANERS',0x365992,milk,'clothes',.174,'')]],
 [467,-122.66,-116.86,618.88,24.85,9.24,3,0x9f6142,'ss','#',[b('MYEONGDONG GYOZA',0x172332,milk,'noodle',.201,'blade')]],
 [469,-128.55,-122.66,618.8,24.95,9.26,3,0x928a82,'ss','=',[b('INDIAN DESIRE',k,milk,'grill',.18,'terrace')]],
 [471,-142.61,-128.55,618.86,33.1,11.04,3,0x208bb2,'ssssss','bmv#',[b('BMV BOOKS',0x7c8989,milk,'books',.25,'bmv')]],
 [475,-149.37,-142.61,618.77,33.23,9.18,2,0x3a3636,'ssa','!',[b('475',k,milk,'gallery',.3267,'')]],
 [481,-170.14,-149.37,619.51,18.59,10.85,3,0x9b4435,'ssssss','+=',[b('VALUE VILLAGE BOUTIQUE',0xdb0718,snow,'clothes',.37807,'canopy')]],
 // Brunswick
 [483,-205.08,-193.58,619.43,28.66,10.28,3,0xa16049,'bdb','*#',[b('FUTURE BISTRO',0x184065,gold,'coffee',.149,'future')]],
 [487,-210.98,-205.08,619.47,17.2,10.42,3,0x92533f,'ss','=',[b('BROWN DONKATSU',0x1d1f23,milk,'grill',.172,'blade')]],
 [491,-216.81,-210.98,619.46,17.24,10.42,3,0x92533f,'dw','=',[b('M CHA BAR',0x263942,milk,'tea',.496,'tea')]],
 [493,-222.79,-216.81,619.52,19.46,10.42,3,0x6f4135,'dd','^',[b('MONKEY SUSHI',red,milk,'sushi',.856,'sushi')]],
 [495,-228.53,-222.79,619.53,19.35,10.42,3,0xaa7454,'ds','!',[b('SOUVLAKI PLACE',milk,blue,'grill',.837,'fold')]],
 [497,-233.9,-228.53,619.64,19.41,10.42,3,0x8c6c5a,'sd','|',[b('BLAZE DISTRICT',0x41372a,0x99c239,'market',.197,'fold')]],
 [499,-239.95,-233.9,619.77,17.25,10.42,3,0x774b39,'dd','=',[
   b('420 ZONE',0x413534,0xed7771,'market',.824,'zone',.535),b('RELOCATION',milk,0x705044,'clothes',.227,'',.465)]],
 [501,-248.07,-239.95,619.8,36.52,7.42,2,0x3e4044,'sds','#',[b('AHMETZADE',0x4d352b,gold,'bread',.164,'wood')]],
 [503,-263.44,-248.07,619.83,36.56,8.12,2,0x87624c,'r','billiard',[b('BULK BARN',red,gold,'market',.213,'bulk')]],
 [509,-271.13,-263.44,619.87,29.01,9.44,2,0xcac7bf,'l','=',[b('SEEKERS BOOKS',milk,0x2478ae,'books',.67,'seekers')]],
 // Borden
 [511,-296.98,-291.24,620.09,27.15,7.44,2,0x894731,'sd','*#',[b('CRAFTY COYOTE',0x695140,snow,'bar',.262,'wood')]],
 [513,-301.86,-296.98,620.14,27.16,7.44,2,0x8f4c32,'ds','=',[b('EAT BKK',0x99553d,milk,'noodle',.357,'wood')]],
 [515,-307.12,-301.86,620.19,27.5,7.44,2,0x9b5b3b,'dd','press',[b('PEACEFUL RESTAURANT',red,milk,'noodle',.793,'peaceful')]],
 [517,-311.77,-307.12,620.21,26.24,10.04,3,0x95472f,'ss','#',[b('KNIFEWEAR',k,milk,'knives',.747,'blade')]],
 [519,-316.86,-311.77,620.21,28.33,10.08,3,0x85503b,'ds','=',[b('GLASS MONOCLE',snow,0x595458,'optical',.634,'monocle')]],
 [521,-321.92,-316.86,620.22,26.4,8.13,2,0x995938,'sd','!',[b('GULLY',ink,0xf7d64a,'bar',.435,'logo')]],
 [523,-327.6,-321.92,620.22,26.39,9.91,3,0xc1a36b,'sss','/',[b('EASYFINANCIAL',0x61b33e,milk,'bank',.193,'')]],
 [525,-333.86,-327.6,620.2,27.91,9.96,3,0x9d5e43,'dd','+#',[b('SUSHI ON BLOOR',red,snow,'sushi',.777,'lantern')]],
 [527,-347.54,-340.11,620.02,18.4,9.44,3,0x895949,'sss','+=',[b('COMMON SORT',milk,k,'clothes',.29,'blade')]],
 [533,-367.23,-362.1,619.82,29.09,9.4,3,0x8c4933,'ss','#',[b('FLYMOOD',k,milk,'coffee',.72,'')]],
 [535,-372.55,-367.23,619.76,29.1,9.34,3,0x8c4933,'ds','#',[b('MR. MART',red,snow,'market',.32,'stripe')]],
 [537,-382.74,-372.55,619.76,29.92,9.46,2,0xab664a,'dd','+!',[b('537 / 537A',ink,milk,'lobby',.71,'canopy')]],
 // Lippincott, former bank and narrow shop lots
 [539,-411.66,-402.94,619.98,27.57,10.71,2,0xac6242,'sss','pub*',[b("PAUPERS PUB",0x926b4c,gold,'bar',.47,'pub')]],
 [549,-418.46,-411.66,619.94,27.14,9.28,3,0x8c4c36,'sd','=',[b('KIBO SUSHI',k,snow,'sushi',.72,'lantern')]],
 [551,-424.21,-418.46,619.96,27.07,9.78,3,0x9d4d36,'dd','!#',[b("SHELBY'S",0x2b2827,snow,'grill',.857,'')]],
 [553,-431.69,-424.21,619.94,23.82,9.84,3,0xa24d39,'dss','#',[b('POPEYES',0xe86d24,milk,'grill',.87,'logo')]],
 [555,-441.19,-431.69,619.94,30.28,9.77,3,0x92543e,'sdsd','+|=',[b('MIDOCO',ink,0x1290bd,'gifts',.39,'art')]],
 [559,-456.43,-446.74,620.35,28.47,10.30,3,0x565357,'ssss','+!',[b('BIG WAY HOT POT',0x47342b,milk,'noodle',.142,'lantern')]],
 [561,-462.96,-456.43,620.27,26.8,10.66,3,0x404c4d,'ssss','hotel',[b('BELLIS',0x263931,milk,'bar',.666,'wood')]],
 [563,-469.56,-462.96,620.24,26.92,10.66,3,0x9a523b,'sdsd','|#',[b('INSOMNIA',0x94c5c4,0x393a34,'bar',.319,'moon')]],
 [565,-485.46,-469.56,619.81,31.64,9.04,2,0x744739,'rsss','*=',[
   b('VAPE WORLD',k,milk,'tech',.214,'',.357),b('565',ink,milk,'lobby',.5,'',.172),b('FANCY BURGER',0x601f76,milk,'grill',.592,'blade',.471)]]
];
