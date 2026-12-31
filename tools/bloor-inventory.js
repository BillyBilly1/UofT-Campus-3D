// Run after tools/build.js. A shop bay, a registered address, a building
// solid and a branded counter are different units. Never sum those columns.
import { readFileSync, writeFileSync } from 'node:fs';
import { north,south } from '../src/world/campus/buildings/bloor-annex/fronts.js';
import { mosaicParts } from '../src/world/campus/buildings/bloor/backs.js';
const models=JSON.parse(readFileSync('docs/world.json','utf8'));
function csv(file,fields,rows){
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  writeFileSync('docs/bloor-'+file+'.csv','\ufeff'+[fields,...rows].map(row=>row.map(quote).join(',')).join('\n')+'\n');
}
const units=[];
function put(area,side,site,source,names,detail=''){
  for(const name of names.split('|'))units.push([area,side,site,name,detail,source,'有具名展示，开间、陈设与基准日营业状态待核']);
}
for(const [side,run] of [['北',north],['南',south]]) for(const lot of run)
  for(const shop of lot[10])if(![537,568].includes(lot[0])&&/[a-z]/i.test(shop.name))
    put('Annex',side,lot[0]+' W 组','bloor-annex-fronts.csv',shop.name,shop.kind);
put('Annex','北','344 W 组','bloor-uncertain.md','Cuppa Tea','旧招与落帘，按空铺制作');
put('Annex','北','568 W 组','bloor-shop-work.md','Wine Rack','只保留熄灯的旧招与空货架，市证已注销');
put('Annex','南','537 W','bloor-uncertain.md','Taisho','两块招牌，基准日装修，7 月才有营业证据');
put('Annex','北','386 W 二层','bloor-secondary.md','Alex Cuts','临街楼上字牌，五月营业待核');
put('Annex','北','454 W 二层','bloor-brown.md','Glo On Annex','一层左门及窗上字样，换手时间待核');
put('Annex','支路','296 Brunswick','bloor-side19.md','The Annex Hotel|Raffaella','酒店与街边餐厅分列，五月标牌与前院布置估计');
put('Annex','南','521 W 二层','bloor-gully.md','Toronto Beauty Room','独立门窗字样和店方二楼地址，五月营业状态待核');
put('Annex','北','398 W','bloor-uncertain.md','Desjardins','仅楼上 200 号办公室目录牌');
put('Annex','支路','625 Markham','bloor-east-work.md','The Kitchen','按三月招租平面估配，不断言开业');
for(const [site,name] of [
  ['506 W','Hot Docs Ted Rogers Cinema'],['529 W','Lee’s Palace|Zabardast Biryanis'],
  ['750 Spadina','Nice Cleaners|Majestic Shawarma|Daily Dumpling'],
  ['575 W 组','BMO'],['770 Bathurst','LCBO'],['415 W 组','Glossix Nail Spa'],['559 W 楼上','Drop the Ink'],['807 Bathurst','Vive Fitness'],
  ['771–787 Bathurst','Panago|Mallo|A Different Booklist|Massage Addict|CL Salon'],
  ['791–795 Bathurst','The Barber Shop|Aki Donburi|George’s Deli BBQ']])
  put('Annex',site.startsWith('506')?'北':site.includes('Bathurst')?'支路':'南',site,'bloor-annex.md',name);
for(const [site,name] of [
  ['332 W','Scotiabank'],['280 W 组','The Fortunate Fox'],
  ['270–262 W','Bar Mercurio|Specs on Bloor|Snowdon Pharmacy'],['246 W','Tim Hortons'],
  ['One Bedford','BMO|Shoppers Drug Mart'],['206–196 W','Museum Dental|Circle K|Sweat Private Gym|McDonald’s'],
  ['180 W','Pi Co.'],['Park Hyatt','Roger Dubuis|L’ORO|IWC Schaffhausen|Panerai'],
  ['351–333 W','Galleria Express|St. George Cleaners|Chatime|Gyubee|Alternity'],
  ['321 W','L’Espresso Bar Mercurio']])
  put('Campus',site==='351–333 W'||site==='321 W'?'南':'北',site,'bloor-central.md',name);
for(const [side,site,name] of [
  ['北','110–102 W','Läderach|Winners|HomeSense|Paris Baguette|Saint Laurent|L’Occitane|Eleventy'],
  ['北','100 W','Burberry|Van Cleef & Arpels|Hermès'],['北','82–80 W','Harry Rosen|Roots'],
  ['北','60–50 W','Alo|Browns|Holt Renfrew|Arc’teryx|Aritzia|A-OK Café'],['北及转角','2 W','Smeg|lululemon|CIBC'],
  ['北','2 E','RBC'],['南','95A–77 W','moomoo|MCM|Natural Blossom|APM Monaco|COS|Sephora'],
  ['南','55–15 W','Birks|Eataly|LCBO|Fabricland'],
  ['南及转角','1–35 E','Scotiabank|Mango|Nike|The Ballroom Bowl|Chick-fil-A|Café Landwer|LensCrafters']])
  put('Mink / Yonge',side,site,'bloor-mink.md',name);
// Extra levels and side entries should not inflate the main retail count.
for(const [side,site,name]of [
  ['北','362 W','H&R Block'],['北','440 W','Mosaic'],['南','507 W','Annex Billiards'],['南','509 W','Mezcalero'],
  ['支路','509 W','Wildhearts Cafe'],['南','515 W','Presse Internationale'],['南','561 W','Nomas Hotel'],
  ['北','570 W','Antisocial Pinball Lounge'],['南','527 W','Dance Annex'],['南','535 W 二层','Altima Dental']
]) put('Annex',side,site,'bloor-annex.csv',name,'附属字牌、其他楼层或侧门');
for(const [side,site,name]of [
  ['北','150 W','Louis Vuitton|Tiffany & Co.'],['北','146–130 W','Lafayette 148|Luca Faloni|Gucci'],
  ['北','110 W 组','Alexander Wang'],['南','151 W','Montblanc|Bonpoint|Max Mara'],
  ['南','131 W','Bvlgari|Moncler|Escada|William Ashley|Black Goat|Cartier|Prada|Ferragamo|Dior'],
  ['南及转角','111–101 W','Loro Piana|Royal de Versailles|Tudor|Rolex|Omega'],['南','77 W','TD']
]) put('Mink / Yonge',side,site,'bloor-mink.md',name,'既有街景保留');
csv('units',['区域','朝向或支路','楼组索引，非单店确址','展示名称','陈列类别','证据索引','状态'],units);
// The same storefront often spans more than one source. Retain historic
// groups for spatial lookup as well, without counting them as new work.
const groups=models.filter(m=>m.zone==='Campus'&&(/\/(bloor-annex|bloor-central|bloor-mink|bloor)\/|\/streets\/bloor-/.test(m.file) ||
  (m.bounds[1]<650 && m.bounds[4]>610 &&
    (/\/(charles|yorkville)\/(bloor|bedford|boutiques|museum|redeemer|towers|station)\.js$/.test(m.file)
    || /\/buildings\/(survey\/buildings|trail-varsity)\.js$/.test(m.file)
    || m.name.startsWith("Philosopher's Walk / Queen Alexandra")))));
csv('groups',['本次索引','区域模块','场景分组','西','南','底','东','北','顶','构建面数','来源'],groups.map(m=>[m.id,m.file.split('/').at(-2),m.name,...m.bounds.map(x=>x.toFixed(2)),m.triangles,m.file]));
for(const region of ['Annex','Campus','Mink / Yonge']){
  console.log(region,units.filter(u=>u[0]===region).length);
}
console.log(units.length,'named units',groups.length,'groups',groups.filter(m=>m.name.startsWith('Bloor / side street return ')).length,'side volumes',mosaicParts.length,'Mosaic rings');
for(const part of ['bloor-annex','bloor-central','bloor-mink','bloor','streets','yorkville','charles','survey','landscape','buildings']){
  const g=groups.filter(m=>m.file.split('/').at(-2)===part);
  console.log(part,g.length,g.reduce((a,m)=>a+m.triangles,0));
}
