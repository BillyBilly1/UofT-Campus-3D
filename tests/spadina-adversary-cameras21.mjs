// Use original R20 cameras for comparisons, except the four now relocated
// District Lofts shops. Old and new keys remain individually identifiable.
import fs from 'node:fs';
import {districtUnits} from '../src/world/chinatown/spadina-south/district-plan.js';
import {point36,cellarPoint} from '../src/simulation/kensington-well.js';
const out='qa/spadina-adversary/facades21', old=out.slice(0,-1)+'0';
const read=f=>JSON.parse(fs.readFileSync(old+'/'+f+'.json'));
const write=(f,o)=>{fs.mkdirSync(out+'/'+f.split('/').slice(0,-1).join('/'),{recursive:true});fs.writeFileSync(out+'/'+f+'.json',JSON.stringify(o,null,1)+'\n')};
const q=read('views'), jobs=read('jobs'), all=[...read('extra'),...read('more')], use=new Set(), added=[], doors=[];
for(const f of ['approach-20','full-entries','huron-portals','market/inventory','inventory'])write(f,read(f));
for(const group of ['market','east','dundas','beverley']){
  const d=read(group+'/doors');write(group+'/doors',d);
  for(const t of d)for(const v of t.views)use.add(v);
}
for(const k of read('capture/plan').filter(p=>p.name.startsWith('spot')).flatMap(p=>p.shots))use.add(k.id);
for(const p of all)if(/^(r20-alink140637-(pair|coffee)-|r20-alink140513s4u0-|r19-alink140462s0u7-drinks|r20-alink140462s0u7-sub|r20-h140667-|r20-alink140516-chef|r19-a358491-hill|al12-alink140460-east|r17-alink141263-above|st15-h141267-84-rake|r14-h141414-close|al12-h141415-mid|r14-h140711-close|r14-h140332-close|r11-h141298-mass|r11-h141055-mass|r17-h136497-above|south19-h140667-578-|r20-h10486300-peter-|r20-h141303|r17-h141303|r19-h141303)/.test(p.id))use.add(p.id);
const selected=all.filter(t=>use.has(t.id));
if(selected.length!==use.size)throw Error([...use].filter(k=>!selected.some(t=>t.id===k)));
const exact=v=>v.map(k=>+k.toFixed(4));
function put(key,id,view,why){added.push({key,id:'r21-'+id,view:exact(view),why})}
const names=['388','Watson’s','FRESH BURRITO','Cheffry’s','DENTAL','DRY CLEANING','HAIR STUDIO','CAFE MONTAIGNE'];
const len=Math.hypot(55.91,.41),nx=.41/len,ny=-55.91/len;
const point=(s,d=0)=>[200.76-s*ny-d*nx,-1551.97+s*nx-d*ny];
for(const [u,a,b,door,width,d] of districtUnits){
 const key='h136986s2u'+u,mid=(a+b)/2,t=jobs.find(j=>j.key===key),id='richmond-'+u+'-';
 const [x,y]=point(mid),[dx,dy]=point(door,d),face=exact([...point(mid,-7.6),1.78,x,y,3.072]),rake=exact([...point(mid-3,-4),1.78,x,y,1.88]);
 if(t){t.label=names[u];q.Campus[key]=face;q.Campus['rake-'+key]=rake}
 else{put(key,id+'face',face,names[u]);put(key,id+'rake',rake,names[u]);}
 const [leafX,leafY]=point(door,d+.419);
 doors.push({key,label:names[u],nx,ny,x:leafX,y:leafY,depth:d+.419,display:d,width,wall:point(door),span:[a,b],face:t?key:'r21-'+id+'face',rake:t?'rake-'+key:'r21-'+id+'rake'});
 put(key,id+'door',[...point(door,-2.84),1.78,dx,dy,1.855],names[u]+' 门廊');
 put(key,id+'window',[...point(door<mid?b-1.13:a+1.13,-1.9),1.78,...point(mid,.38),1.384],names[u]+' 柜窗后景');
 if(u===0)for(const light of [0,1,2])put(key,id+['inside','dusk','night'][light],[...point(door,-.23-light*1.17),1.78,...point(door-.4,1.9),1.78,light],'388 大堂');
}
for(const [i,u] of [0,19,37].entries())put('h136986','lofts-'+i,[...point(u,-12.2),1.78,...point(u+9),4.12],'沿 Richmond 看铺序');
for(const [label,u,d,h,U,D,H,l]of [['down',4.65,-3.62,1.781,4.65,-.35,-.271,0],['bottom',4.65,-1.225,.385,4.65,-.32,.628,0],['rake',3.49,-4.12,1.78,4.65,-1,-.35,0],['east',5.875,-4.35,1.78,4.65,-1,-.35,0],['late',4.65,-3.62,1.781,4.65,-.35,-.271,1],['night',4.65,-3.62,1.781,4.65,-.35,-.271,2]])put('alink140637','36-'+label,[...point36(u+1.465,d),h,...point36(U+1.465,D),H,l],'36 Kensington 下行井');
for(const [no,fn,u,d] of [[22,cellarPoint,7.113,-.505],[36,point36,6.115,-.321]]){
 const [x,y]=fn(u,d),[a,b]=fn(u,d-1);doors.push({key:'kensington-lower-'+no,x,y,nx:a-x,ny:b-y,depth:0});
}
for(const [label,p] of [['wall',[411,-1448,1.77,411,-1462.1,6]],['rake',[407,-1456,1.77,412.36,-1462.1,2]],['door',[412.36,-1459.2,1.77,412.36,-1462.1,1.81]],['crown',[428,-1445,4.5,410,-1462.1,11.4]]])put('h137502','queen-365-'+label,p,'365 Queen W');
doors.push({key:'queen-365',x:412.36,y:-1462.1,nx:0,ny:1,depth:0});
for(const [no,y]of [[155,-914],[157,-907],[159,-901]]){
 put('h140667','augusta-'+no,[-110,y,1.78,-101.78,y,3],'边界外 '+no+' Augusta');
 put('h140667','augusta-'+no+'-rake',[-106,y-4,1.78,-101.78,y,2.2],'边界外 '+no+' Augusta');
}
for(const [name,p] of Object.entries({front:[301,-788,1.78,316,-788,3.06],lane:[313,-779.7,1.78,322,-779.7,1.96],garage:[320,-780.68,1.78,320,-778.8,1.61],over:[305,-800,19.5,322,-784,1],back:[339,-782,12,321,-778,1.85]}))put('alink141263','huron-'+name,p,'Huron 107–111 / Baldwin 99–107');
for(const [k,x,y,dx,dy] of [['h140694',68.26,-1212.77,-1,0],['alink140460',47.7,-515.92,0,-1],['h140781',36,-1312,1,0],['h140764',44,-1365,1,0],['h140765',44,-1360,1,0],['h140677',85.38,-1036.92,0,-1]]){
 for(const [id,t,s]of [['wall',10,0],['rake',7,6],['corner',6,-6]])put(k,'survey-'+k+'-'+id,[x+dx*t-dy*s,y+dy*t+dx*s,1.78,x,y,2.45],'复查市政门牌方向，镜头仅作搜索');
}
for(const [i,s] of [[0,'16'],[1,'18'],[2,'43'],[3,'45'],[4,'46'],[5,'48'],[6,'50'],[7,'52'],[8,'54'],[9,'56B'],[13,'56D'],[14,'EXILE'],[10,'58'],[11,'70'],[12,'80']]){
 const t=i===2||i===3?read('east/doors').find(t=>t.no===s):read('market/doors').find(t=>t.no===s&&/Kensington/i.test(t.road));if(!t)continue;
 const {x,y,nx,ny}=t;
 put(t.parent||'alink140620','porch-'+s,[x+nx*3.76+ny*1.64,y+ny*3.76-nx*1.64,1.78,x,y,i<2?.457:i<4?4.12:1.69],s+' Kensington '+(i<2?'低窗':i<4?'阳台':'陈列'));
}
for(const [id,p] of Object.entries({
 'car':[-5.67,-908.62,1.78,-13.22,-908.12,1.24], 'drive':[-7.52,-905.27,1.78,-15.64,-907.16,1.38],
 'rail':[-10.52,-901.45,1.78,-14.42,-900.28,.82],'garden':[-10.54,-905.36,1.78,-15.5,-904.31,1.02]
}))put('h140667','catwalk-'+id,p,'Urban Catwalk');
for(const [id,p]of Object.entries({
 'face':[-164.8,-970.41,1.78,-164.8,-959.33,3.51],'rake':[-152.276,-963.92,1.78,-164.8,-959.33,2.38],
 '618':[-161.265,-962.233,1.78,-161.265,-958.815,1.49],'620':[-168.15,-962.219,1.78,-168.15,-958.81,1.57],
 'alley':[-155.98,-962.55,1.78,-156.19,-938.53,1.82],'rear':[-155.26,-936.89,1.78,-131.8,-935.23,2.17],
 'high':[-146.7,-966.73,23.87,-148.2,-936.96,.34]
}))put('h140667','west-'+id,p,'Dundas 618–620 及巷道');
for(const [n,y]of [[144,-931.59],[146,-926.13],[148,-919.87]]){
 put('h140667','augusta-'+n,[-114.61,y,1.78,-123.163,y,3.14],'边界外 '+n+' Augusta');
 put('h140667','augusta-'+n+'-rake',[-119.12,y+2.055,1.78,-123.163,y,1.82],'边界外 '+n+' Augusta');
}
for(const [i,p]of [[1,[-3.841,-808.796,1.78,.613,-808.762,1.598]],[2,[-.777,-807.975,1.78,1.15,-809.91,1.47]],[3,[-1.47,-811.06,1.78,1.141,-809.91,1.47]]])put('alink140625','lost-'+i,p,'55 Kensington LOST GEN');
write('jobs',jobs);write('views',q);write('more',selected);write('extra',added);write('extra-doors',doors);
console.log(Object.keys(q.Campus).length,selected.length,added.length,doors.length);
