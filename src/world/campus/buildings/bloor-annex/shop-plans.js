// One schedule per lease, in the same west/east order used in fronts.js.
// The split is relative to the existing entrance axis. L and R are the
// glazing lights either side, D is double-leaf, S is sliding. A zero
// denotes a solid return. The street face is at 0 and depths point in.
// [glazing, recess, sill, sign bottom, frame finish, sign typography,
//  shop fit-out, window emphasis, lighting, main inscription, text below]
// Frame finishes are actual frame and sill assemblies, not just paint.
const plans={
  // Spadina to Walmer
  '334 TIM HORTONS':['2D4',.72,.49,2.89,'bronze',5,'coffee','donut','bell','Tim Hortons'],
  '7-ELEVEN':['1D1',.31,.375,3.018,'alloy',0,'convenience','cold','strip','7-ELEVEN'],
  'ZAAD':['5d0',.83,.476,2.931,'alloy',4,'gyro','spit','spot','Zaad'],
  'DUKE BARBER SHOP':['0d1',.526,.388,2.931,'alloy',3,'barber','duke','spot','DUKE','BARBER SHOP'],
  'CUPPA TEA':['3d0',.647,.519,2.931,'alloy',1,'unfinished','vacant','off','CUPPA TEA'],
  '344':['1D1',1.39,.22,2.976,'bronze',3,'office','directory','spot','344'],
  'FREEDOM MOBILE':['2d0',.581,.476,2.931,'alloy',1,'phone','phone','strip','Freedom','mobile'],
  'SHOPPERS DRUG MART':['2S13',1.53,.51,3.23,'brick',0,'rx','pharmacy','strip','SHOPPERS','DRUG MART'],
  // Walmer to Dalton
  'MAIDO':['0d2',.74,.66,2.9,'walnut',1,'sushi','noren','bamboo','Maido','SUSHI'],
  'ANNEX PHOTO':['2d1',.45,.37,3.014,'steel',4,'photo','camera','strip','ANNEX PHOTO'],
  'WILD WING':['3D4',.83,.72,2.82,'brick',0,'sports','wings','cone','WILD WING'],
  'TSO FAMOUS':['2d1',.62,.41,2.94,'steel',0,'wok','takeout','box','TSO FAMOUS'],
  'COBS BREAD':['0d2',.96,.58,3.17,'claret',3,'bakery','bread','bell','COBS','BREAD'],
  'PALGONG':['0d1',1.061,.571,3.004,'steel',1,'tea','cup','spot','PALGONG','TEA'],
  'KENZO':['0d3',1.061,.571,3.004,'tile',0,'ramen','ramen','spot','KENZO'],
  'THE RUNNERS SHOP':['1d1',1.077,.654,3.004,'blue',1,'runner','shoes','spot','The Runners Shop'],
  'ST. LOUIS':['3d0',.742,.486,3.004,'steel',4,'sports','screen','spot','St. Louis','BAR & GRILL'],
  'LOVELY NOODLE':['2d0',.71,.44,3.12,'steel',5,'pho','noodle','spot','Lovely Noodle','VIETNAM'],
  'FRESHII':['2d0',.39,.32,3.26,'alloy',0,'salad','greens','strip','freshii'],
  'HEAL':['1d1',.66,.49,2.82,'pale',2,'smoothie','bowls','orb','HEAL','WELLNESS'],
  'BLANCO CANTINA':['0D3',.93,.64,2.83,'azure',0,'cantina','neon','orb','BLANCO','cantina'],
  // Dalton to Brunswick
  'THUNDERSTRUCK BOOKS':['0d1',.81,.43,2.68,'blue',0,'comic','new','spot','THUNDERSTRUCK','BOOKS'],
  'FRESH':['1d3',.482,.497,3.072,'steel',3,'salad','juice','spot','fresh','KITCHEN + JUICE BAR'],
  '388':['1d3',.36,.55,3.38,'walnut',3,'unfinished','frame','spot','388'],
  'JIVA':['2d0',.83,.39,2.97,'bronze',3,'spa','oils','orb','JIVA'],
  'THE CHULO':['1d3',.49,.68,3.02,'claret',4,'momo','momo','spot','The Chulo'],
  'CELEB THAI':['2d1',.92,.53,2.84,'brass',3,'thai','herbs','bell','CELEB','THAI'],
  '398':['2D1',1.52,.88,3.22,'stone',3,'stairs','directory','box','398'],
  // Brunswick to Howland
  'BRASSERIE COTE':['1d5',.84,.78,3.08,'jade',1,'brasserie','cafe','orb','BRASSERIE CÔTE'],
  'SCOTTY BONS':['1d0',.805,.294,2.866,'steel',0,'jerk','takeout','spot','SCOTTY BONS','CARIBBEAN GRILL'],
  'OLLIE QUINN':['1d0',.31,.21,3.34,'ivory',2,'eyewear','eyewear','spot','OLLIE QUINN'],
  "THE BURGER'S PRIEST":['1d0',.218,.423,2.849,'alloy',0,'burger','cross','spot','The Burger’s Priest'],
  'FUWA FUWA':['2d0',.59,.62,3.14,'pale',2,'pancake','pancakes','orb','Fuwa Fuwa'],
  'EL FURNITURE WAREHOUSE':['1d2',.54,.99,2.84,'brick',1,'tavern','rail','cage','EL FURNITURE','THE ANNEX'],
  'CURBSIDE CYCLE':['1d2',.96,.35,3.28,'steel',1,'cycles','bike','strip','CURBSIDE CYCLE'],
  'PIZZAIOLO':['1d0',.396,.292,3.061,'steel',0,'slice','slice','spot','PIZZAIOLO'],
  "PIYA'S BOUTIQUE":['2d0',.82,.29,3.17,'brass',5,'boutique','silk','spot','Piya’s','BOUTIQUE'],
  'CONG CAPHE':['1d4',1.13,.83,2.9,'leaf',0,'vietcoffee','blinds','bell','CÔNG CÀPHÊ'],
  'JUXTAPOSE':['2d1',.35,.53,3.02,'tile',1,'gifts','cards','spot','juxta.pose','cards & gifts'],
  'HOME HARDWARE':['1d2',.489,.367,2.757,'claret',0,'hardware','tools','strip','home hardware'],
  'VICTORY CAFE':['1d1',.73,.44,2.95,'stone',4,'pub','rail','orb','VICTORY CAFE'],
  // Albany and cinema block
  '444':['1D1',.72,.68,3.24,'brass',3,'office','mail','strip','444'],
  'SLANTED DOOR':['3d0',1.07,.55,2.81,'leaf',1,'artcafe','art','spot','slanted door'],
  'NANG SAIGON':['3d1',.34,.45,3.06,'steel',3,'pho','noodle','bell','Nắng Sài Gòn','VIETNAMESE RESTAURANT'],
  "EVA'S":['0d2',.59,.62,2.84,'walnut',4,'cones','cones','cone','Eva’s','CHIMNEYS'],
  'HONGDAE BANJEOM':['1d0',.872,1.116,2.614,'alloy',0,'wok','wok','box','HONGDAE BANJEOM'],
  '460 BLOOR DENTAL':['0d2',.67,.45,3.26,'alloy',1,'dental','privacy','strip','BLOOR DENTAL'],
  '460':['2d1',.83,.57,2.93,'jade',4,'bakery','loaves','bell','KENSINGTON','NATURAL BAKERY'],
  'XBOW BARBERS LOUNGE':['1d1',.412,.477,2.97,'steel',0,'barber','razor','spot','XBOW','BARBERS LOUNGE'],
  'ALTERNATIVE ARTS':['1d1',.871,.496,3.02,'steel',1,'frames','frames','spot','Alternative Arts'],
  'INTI CRAFTS':['0d2',.73,.53,3.19,'walnut',4,'textiles','rugs','bamboo','INTI CRAFTS'],
  'REPAIR AND RUN':['0d1',1.37,.364,2.962,'blue',1,'workshop','repair','strip','Repair and Run','Professional Bike, E-Bike & E-Scooter Repair'],
  'JAPAN SUSHI':['3d0',1.08,1.034,2.925,'pale',1,'sushi','sashimi','box','JAPAN SUSHI'],
  'TENON VEGAN SUSHI':['1d0',.969,.285,2.749,'alloy',3,'vegan','plants','bamboo','TENON','VEGAN SUSHI'],
  'FUZZ WAX BAR':['1d1',.274,.267,3.061,'alloy',0,'spa','frost','orb','FUZZ','WAX BAR'],
  'TOP GUN BURGERS':['2d0',.411,.734,2.93,'alloy',0,'burger','grill','cage','TOP GUN','BURGERS'],
  '492':['2d0',.864,.423,2.968,'steel',3,'unfinished','frame','strip','492'],
  'NADEGE':['1d0',.89,.87,3.21,'ivory',2,'pastry','sweets','spot','NADÈGE'],
  'A&W':['1d2',1.391,.231,3.091,'bronze',4,'burger','rootbeer','orb','A&W'],
  'VALUE BUDS':['2D0',1.439,.573,3.11,'alloy',0,'herbal','budget','strip','VALUE BUDS'],
  'DOLLARAMA':['5S7',.76,.669,3.41,'alloy',0,'discount','value','strip','DOLLARAMA'],
  'MR. TONKATSU':['0d3',1.024,.294,2.871,'steel',1,'katsu','noren','bamboo','Mr. Tonkatsu'],
  'JERK KING':['2d1',.823,.33,2.82,'steel',1,'jerk','jerk','box','JERK KING','DELICIOUS CARIBBEAN CUISINE'],
  'THE FRY':['0d1',.86,.47,2.85,'alloy',5,'fried','chicken','cage','the Fry'],
  '526 TIM HORTONS':['1d2',.4,.23,3.16,'brick',5,'coffee','pastry','strip','Tim Hortons'],
  'CIBC':['1D0',.739,1.321,2.635,'stone',1,'bank','cibc','spot','CIBC'],
  // West of Bathurst
  'PIZZA PIZZA':['3D1',.91,.68,2.83,'tile',0,'slice','pizza','strip','pizza pizza'],
  'SECRETS FROM YOUR SISTER':['1D1',.819,.539,3.037,'jade',3,'boutique','lace','orb','secrets from your sister'],
  'PIZZERIA FORNACE':['2d0',1.094,.649,2.836,'steel',3,'oven','slice','strip','PIZZERIA FORNACE','ITALIAN PIZZA'],
  'PRICE WAR':['2D2',.71,.32,3.07,'alloy',0,'discount','bargain','strip','PRICE WAR','ELECTRONICS  HOUSEWARE'],
  '570 ANTISOCIAL / WINE RACK / 568':['4D4',1.31,.7,3.26,'brick',3,'office','mail','strip','568'],
  'HERBS AND NUTRITION':['2D2',.82,.36,2.72,'steel',2,'natural','herbs','bell','Herbs & Nutrition'],
  'TD':['1D3',.621,.27,2.902,'alloy',1,'bank','td','strip','TD'],
  'VILLAGE MARKET':['0D5',.94,.546,2.97,'jade',1,'grocer','flowers','strip','VILLAGE MARKET'],
  // South side from Spadina
  '415 BLOOR DENTAL':['1d1',1.05,.68,3.11,'stone',3,'dental','dental','orb','DENTAL','OFFICE'],
  'WOOJOO BUNSIK':['3d1',.44,.42,2.95,'blue',0,'snack','takeout','strip','WOOJOO','BUNSIK'],
  'METRO':['10S3',1.41,.27,3.39,'alloy',0,'supermarket','produce','strip','metro'],
  'SLEEP COUNTRY':['2D4',.59,.27,3.16,'alloy',1,'beds','mattress','strip','Sleep Country'],
  'CHRONIC COLLECTIVE':['1d0',.29,.52,3.05,'jade',2,'herbal','screen','spot','CHRONIC','COLLECTIVE'],
  'KNOB HILL CLEANERS':['2d0',.37,.6,2.9,'alloy',1,'laundry','suits','strip','KNOB HILL','CLEANERS'],
  'MYEONGDONG GYOZA':['0d3',1.143,.263,2.989,'alloy',0,'gyoza','gyoza','spot','MYEONGDONG','GYOZA'],
  'INDIAN DESIRE':['0d2',.52,.32,2.91,'steel',2,'curry','curry','bell','Indian Desire','MODERN INDIAN CUISINE'],
  'BMV BOOKS':['1D2',.72,.23,3.21,'alloy',0,'books','new','strip','BMV BOOKS'],
  '475':['0d2',.372,.449,2.833,'bronze',3,'unfinished','studio','strip','475'],
  'VALUE VILLAGE BOUTIQUE':['2D2',.58,1.104,3.142,'brick',1,'vintage','dresses','strip','value village','boutique'],
  // Brunswick to Borden
  'FUTURE BISTRO':['0d2',.71,.39,3.34,'azure',5,'diner','rail','cone','future bistro'],
  'BROWN DONKATSU':['0d1',.16,.29,2.916,'alloy',1,'katsu','tonkatsu','spot','Brown Donkatsu'],
  'M CHA BAR':['1d1',.7,.59,2.98,'steel',0,'tea','garden','spot','CHÁ BAR','Premium Tea & Coffee'],
  'MONKEY SUSHI':['1d0',.72,.66,2.79,'steel',0,'sushi','rolls','orb','MONKEY SUSHI'],
  'SOUVLAKI PLACE':['2d0',.742,.89,2.91,'bronze',1,'gyro','gyro','strip','Souvlaki Place'],
  'BLAZE DISTRICT':['0d1',.743,.22,2.882,'brick',0,'herbal','fold','spot','BLAZE DISTRICT'],
  '420 ZONE':['1d0',.907,.689,2.986,'steel',0,'herbal','privacy','strip','420 ZONE'],
  'RELOCATION':['0d1',.841,.547,2.986,'brass',3,'vintage','coats','spot','relocation'],
  'AHMETZADE':['1d3',.71,.47,2.85,'brass',4,'baklava','pastry','box','Ahmetzade'],
  'BULK BARN':['4S2',1.16,.53,3.04,'claret',0,'bulk','bulk','strip','Bulk Barn'],
  'SEEKERS BOOKS':['2d1',.32,.46,3.03,'steel',0,'used','used','strip','SEEKERS BOOKS'],
  'WILDHEARTS CAFE':['1D3',.82,.62,3.14,'jade',5,'coffee','greens','cone','Wildhearts Cafe'],
  // Borden to Lippincott
  'CRAFTY COYOTE':['1d3',1.127,.439,2.76,'walnut',0,'brew','rail','cage','CRAFTY','COYOTE'],
  'EAT BKK':['0d2',1.342,.912,2.835,'timber',0,'thai','wok','bell','EAT','BKK'],
  'PEACEFUL RESTAURANT':['1d1',1.08,.56,2.83,'steel',4,'dumpling','stair','box','PEACEFUL','RESTAURANT'],
  'KNIFEWEAR':['1d1',.807,.294,3.077,'alloy',0,'knife','knives','spot','KNIFEWEAR'],
  'GLASS MONOCLE':['1d0',.883,.437,2.96,'ivory',1,'eyewear','monocle','spot','GLASS MONOCLE','EYECARE'],
  'GULLY':['0d1',1.104,1.085,2.968,'pink',0,'curry','hatch','orb','GULLY'],
  'EASYFINANCIAL':['0d3',.923,.27,3.246,'alloy',1,'bank','finance','strip','easyfinancial'],
  'SUSHI ON BLOOR':['2d1',.87,.61,2.97,'claret',1,'sushi','fish','bamboo','SUSHI ON BLOOR'],
  'COMMON SORT':['1D1',.39,.25,2.89,'ivory',2,'vintage','jackets','spot','COMMON SORT'],
  'FLYMOOD':['3d0',.52,.58,2.85,'bronze',2,'coffee','cakes','orb','FLYMOOD'],
  'MR. MART':['0d3',.44,.51,3.1,'alloy',0,'convenience','drinks','strip','Mr. Mart'],
  '537 / 537A':['3d1',1.21,.68,3.43,'brick',3,'stairs','frame','box','537'],
  // Bathurst
  'PAUPERS PUB':['2D2',1.02,1.28,5.05,'stone',3,'pub','pub','orb','PAUPERS'],
  'KIBO SUSHI':['2d1',.73,.71,3.11,'steel',1,'sushi','noren','bamboo','KIBO SUSHI'],
  "SHELBY'S":['4d0',.984,.305,2.748,'steel',1,'gyro','shawarma','orb','SHELBY’S','LEGENDARY SHAWARMA'],
  'POPEYES':['4d0',.74,.38,2.67,'stone',0,'fried','wings','cone','POPEYES','LOUISIANA KITCHEN'],
  'MIDOCO':['1d3',.87,.39,3.13,'steel',2,'art','paints','spot','midoco','art & office supplies'],
  'BIG WAY HOT POT':['0d4',.65,.41,2.448,'brick',0,'hotpot','pots','orb','BIG WAY','HOT POT'],
  'BELLIS':['4D0',.264,.337,3.046,'bronze',3,'hotel','bar','orb','Bellis'],
  'INSOMNIA':['0d6',1.01,.503,2.698,'walnut',2,'lounge','drapes','bell','insomnia'],
  '565':['0d1',1.32,.7,3.28,'stone',3,'stairs','directory','spot','565'],
  'VAPE WORLD':['1d1',.54,.55,2.94,'steel',0,'vape','neon','strip','VAPE WORLD'],
  'FANCY BURGER':['1d3',.43,.76,2.8,'bronze',5,'burger','neon','strip','Fancy Burger'],
  // Other addresses facing an extended cross street
  'NICE CLEANERS':['2d1',.52,.59,3.18,'alloy',1,'laundry','suits','strip','Nice Cleaners'],
  'DUKE':['1d2',.64,.46,3.01,'walnut',4,'barber','salon','bell','DUKE'],
  'MAJESTIC SHAWARMA':['2d1',.34,.78,2.83,'tile',0,'gyro','shawarma','box','MAJESTIC','SHAWARMA'],
  'DAILY DUMPLING':['0d3',.78,.63,3.14,'claret',1,'dumpling','gyoza','bamboo','DAILY DUMPLING'],
  'PANAGO':['1D3',.5,.39,3.19,'steel',2,'slice','pizza','cone','Panago'],
  'MALLO':['3d1',.78,.33,3.59,'steel',3,'coffee','cakes','bell','MALLO'],
  'B.STREETS':['2D2',.52,.27,3.72,'bronze',2,'condo','mail','spot','783'],
  'A DIFFERENT BOOKLIST':['1d5',.59,.39,3.41,'steel',4,'books','paper','strip','A Different Booklist'],
  'MASSAGE ADDICT':['4D2',.73,.51,3.26,'pale',1,'spa','oils','orb','Massage Addict'],
  'CL SALON':['1d4',.49,.35,3.53,'steel',3,'barber','salon','spot','CL SALON'],
  "GEORGE'S DELI BBQ":['1d3',.52,.7,2.98,'brick',0,'jerk','spit','strip','George’s Deli BBQ'],
  'AKI DONBURI':['2d1',.69,.47,2.86,'walnut',1,'sushi','sashimi','box','AKI DONBURI'],
  'THE BARBER SHOP':['1d2',.78,.88,3.25,'tile',4,'barber','salon','bell','THE BARBER SHOP'],
  'VIVE FITNESS':['1D4',.53,.47,3.07,'steel',0,'gym','fitness','strip','VIVE FITNESS'],
  '800':['2d2',.67,.64,3.11,'brick',1,'office','directory','box','800'],
  'BATHURST':['1D3',1.05,.34,3.31,'bronze',2,'condo','mail','strip','BATHURST'],
  '800 rear':['1d3',.47,.8,2.94,'stone',4,'stairs','privacy','orb','800'],
  '780':['2D4',.71,.34,3.31,'bronze',2,'condo','mail','orb','780'],
  'LCBO':['4S4',.87,.5,3.17,'steel',4,'bottles','wine','strip','LCBO'],
  '569':['3d2',.41,.26,3.69,'brick',2,'unfinished','studio','spot','569'],
  '573 gallery':['2d1',.54,.6,3.18,'steel',3,'unfinished','frame','strip','573'],
  '573 lobby':['1D1',.73,.37,3.55,'brass',2,'condo','directory','orb','573'],
  '575':['2d2',.64,.32,3.45,'alloy',1,'unfinished','studio','box','575'],
  'BMO':['2D3',.87,.47,3.03,'alloy',4,'bank','bmo','strip','BMO']
};
export function schedule(a,b,store,no,h){
  const name=store.name;
  // The second ground-floor group spans two leases in the 344 property photograph.
  const teaEnd=name==='DUKE BARBER SHOP'?b:null;
  if(teaEnd!==null)b=a+(b-a)*.145/.385;
  const key=name==='800'&&a>20?'800 rear':name==='TIM HORTONS'||name==='BLOOR DENTAL'?no+' '+name:name||(no===573?no+' '+store.kind:String(no));
  if(!plans[key])throw Error('No shop schedule for '+key);
  const [scheme,d,sill,bottom,frame,font,fit,display,light,label,small]=plans[key];
  const [,n,leaf,m]=scheme.match(/^(\d+)([dDS])(\d+)$/);
  const w=b-a,sliding=leaf==='S',count=leaf==='d'?1:2;
  const trim=frame==='brick'?.29:frame==='stone'?.26:frame==='steel'?.117:frame==='alloy'?.137:.182;
  const width=sliding?2.37:count===2?1.88:fit==='stairs'?1.182:frame==='walnut'?1.042:.985;
  const half=width/2+.047;
  const lo=a+trim+half+(+n?.44:.01),hi=b-trim-half-(+m?.44:.01);
  const axis=Math.min(hi,Math.max(lo,a+w*store.door));
  return {a,b,no,h,d,sill,frame,font,fit,display,light,label,small,name,w,trim,sliding,count,width,axis,teaEnd,
    n:+n,m:+m,l:axis-half,r:axis+half,mid:(a+b)/2,head:bottom,detail:store.detail,colour:store.colour,accent:store.accent};
}
