// Local review sheet. Always compare against the original 541 keys, including
// the equipment yard. Keep the reviewer’s judgements in their own directory.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const base='qa/spadina-adversary/',read=f=>JSON.parse(readFileSync(base+f+'.json','utf8'));
const index=(rows,key='key')=>new Map(rows.map(r=>[r[key],r]));
const prior=index([...read('recheck/review'),...read('facades9/review')]);
const jobs=read('facades10/jobs'), plans=read('west10/plans');
const rounds=process.argv.slice(2);
assert(rounds.length && rounds.every(v=>/^facades[0-9]+$/.test(v)), 'Specify the completed rounds, oldest first');
const current=rounds.at(-1);
const masses=index(read(current+'/massing').rows,'owner');
assert(existsSync(base+current+'/auc.jpg'));
const north=index(read('north10/evidence')),south=index(read('south10/review'));
const visits=read('west10/visits');
const east=Object.fromEntries(readFileSync(base+'east10/README.md','utf8').split('\n')
 .filter(l=>/^\|a\d+ /.test(l)).map(l=>[l.split(' ')[0].slice(1),l.split('|').slice(2,4).join(' ')]));
const sources=read('west10/sources'),links={};
for(const [key,list] of Object.entries(sources))for(const k of key.split(' '))links['a'+k]=list;
const notes=new Map(),urls=new Map(),changes=new Map();
let round;
const tenants=read('west10/tenants'+(Number(current.slice(7))>=19?'19':'17'));
function evidence(key,body,list=[]){
 if(body){
   notes.set(key,body);
   const rows=changes.get(key)||[];
   if(!rows.some(r=>r[0]===round&&r[1]===body))rows.push([round,body]);
   changes.set(key,rows);
 }
 const refs=urls.get(key)||new Set();
 for(const url of list)if(typeof url==='string'&&url.startsWith('https://'))refs.add(url);
 urls.set(key,refs);
}
for(const name of rounds){
 const version=name.slice(7);round=+version;
 for(const area of ['dupont12','north10','east10','south10','west10']){
   const f=area+'/refs'+version,c=area+'/revision'+version;
   if(existsSync(base+c+'.json')){
     const records=read(c);
     for(const {key,change,support,sources} of Object.values(records))
       if(key)evidence(key,[change,support].filter(Boolean).join(' '),sources||[]);
   }
   if(existsSync(base+f+'.json'))
     for(const [key,[body,...list]] of Object.entries(read(f)))evidence(key,body,list);
 }
}
const checks=rounds.map(name=>[name,index(read(name+'/review'))]);
for(const [name,items] of checks)assert.equal(items.size,541,name);
const manifest=jobs.map(({key,side})=>{
 const r=prior.get(key),n=north.get(key),a=links[r.owner],s=south.get(key);
 const latest=checks.at(-1)[1].get(key);
 const [x,y]=(latest.target||r.target).split(',').map(Number), group=!r.road.startsWith('Spadina')?'侧街':r.status;
 const p=plans[r.owner],m=masses.get(r.owner);
 assert(p&&m&&Number.isFinite(x+y));
 assert(existsSync(base+'west10/ortho/'+key+'.jpg'));
 const views=[{round:'old',file:'../'+(r.views?'facades9/'+r.views[0].path:'recheck/'+r.image),caption:r.views?'第 9 轮':'第 7 轮'}];
 assert(existsSync(base+'west10/'+views[0].file),views[0].file);
 const judgements=[];
 for(const [name,map] of checks){
   if(!map.has(key))continue;
   const q=map.get(key);
   assert.equal(q.owner,r.owner);
   for(const [i,v] of q.views.entries()){
     const file='../'+name+'/'+v.path;
     assert(existsSync(base+'west10/'+file),file);
     views.push({round:name,file,caption:name.replace('facades','第 ')+' 轮 '+(i===0?'正看':i===1?'斜看':'补拍 '+(i-1))});
   }
   judgements.push([name.replace('facades','第 ')+' 轮',q.status,q.note]);
 }
 assert(views.length>=3,key);
 const visit=visits[key];
 if(group==='待实景复核')assert(visit?.date&&visit.match,key);
 const details=notes.get(key)||notes.get(r.owner)||
   [a?.[0]||n?.change||east[r.owner],s?.change,s?.frontPhoto?.scope,s?.estimate].filter(Boolean).join(' ');
 const updates=[...new Set([key,r.owner])].flatMap(k=>changes.get(k)||[]).sort((a,b)=>a[0]-b[0]);
 const licences=Number(current.slice(7))>=17?(tenants.items[r.owner]||[]):[];
 const refs=[...new Set([...(licences.length?tenants.source:[]),...(urls.get(key)||[]),...(urls.get(r.owner)||[]),...(a?.slice(1)||n?.sources||s?.frontPhoto?.urls||[])])].filter(u=>typeof u==='string'&&u.startsWith('https://'));
 return {key,owner:r.owner,label:latest.label||r.label,group,x,y,road:r.road,pan:latest.panorama||r.panorama,map:latest.map||r.map,status:r.status,
   ortho:latest.ortho?'../'+current+'/'+latest.ortho:null,
   latest:latest.status,oldLabel:r.label,latestNote:latest.note,
   prev:r.note??r.reason,views,judgements,detail:details,refs,visit,mass:m,updates,licences};
}).sort((a,b)=>b.y-a.y);
assert.equal(new Set(manifest.map(r=>r.key)).size,541);
const totals=Object.fromEntries(Object.entries(Object.groupBy(manifest,r=>r.group)).map(([k,v])=>[k,v.length]));
assert.deepEqual(totals,{'待实景复核':105,'退回':31,'需补证':1,'侧街':404});
const tpl=readFileSync(new URL('spadina-registration.html',import.meta.url),'utf8');
writeFileSync(base+'west10/index.html',tpl.replace('__SURVEY__',()=>JSON.stringify({manifest,plans,current,market:rounds.findLast(name=>existsSync(base+name+'/market/index.html'))}).replaceAll('<','\\u003c')));
const report={current,original:totals,items:manifest.map(({views,...r})=>({...r,images:views.length}))};
writeFileSync(base+'west10/'+current+'.json',JSON.stringify(report,null,2));
for(const [group,items] of Object.entries(Object.groupBy(manifest,r=>r.group)))
  console.log(group,Object.entries(Object.groupBy(items,r=>r.latest)).map(([k,v])=>[k,v.length]),'with refs',items.filter(r=>r.refs.length).length);
console.log(totals,'independent rounds',checks.map(([name,map])=>[name,map.size]));
