'use strict';
const {items,roads,boundary,stages}=window.survey;
const $=id=>document.getElementById(id), plan=$('plan'), detail=$('detail');
const colours={unresolved:'#a6b2b3',researched:'#7394bd',modelled:'#ce8c30',revised:'#af698a',checked:'#167765',retained:'#395453'};
function make(tag,parent,attrs={},s=''){
  const el=parent.namespaceURI===plan.namespaceURI?document.createElementNS(plan.namespaceURI,tag):document.createElement(tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  el.textContent=s;
  parent.append(el);
  return el;
}
const lines=ps=>'M'+ps.map(p=>[p[0],-p[1]].join(',')).join(' ');
const path=ps=>lines(ps)+'Z';
make('path',plan,{d:path(boundary),fill:'#e7ede0',stroke:'#8e9f92','stroke-dasharray':'5 5','stroke-width':1.7});
for(const [name,ps] of roads)if(ps.length>1)make('path',plan,{d:lines(ps),fill:'none',stroke:'#fdfdfa','stroke-width':name?3.2:1.17});
const data=new Map(items.map(r=>[r.id,r]));
for(const item of [...items].sort((a,b)=>b.area-a.area)){
  const el=make('path',plan,{class:'lot',d:item.rings.map(path).join(' '),fill:colours[item.stage],'data-key':item.id});
  item.el=el;
  item.title=item.name||item.address.split(' | ')[0]||item.use.split(' | ')[0]||item.kind+' · '+item.id;
  make('title',el,{},item.title+' · '+item.id);
  item.search=[item.id,item.name,item.use,item.address,item.kind,item.sector,item.links,item.work,item.group].join(' ').toLowerCase();
}
for(const [name,x,y,angle] of [['Spadina Ave',99,143,-89],['St George St',462,189,-90],['Bloor St W',787,639,0],['College St',766,-386,0],['Bay St',1341,134,-89],['Yonge St',1555,133,-89],['Hoskin Ave',612,232,0],['Queen’s Park',945,250,-90],['Wellesley St W',1190,14,0],['Harbord St',296,211,0]]){
  make('text',plan,{x,y:-y,transform:'rotate('+angle+' '+x+' '+(-y)+')','text-anchor':'middle'},name);
}
const dot=(el,s)=>make('i',el,{class:'dot',style:'background:'+colours[s]});
for(const [code,name] of Object.entries(stages)){
  const t=make('span',$('legend'));
  dot(t,code);t.append(name+' '+items.filter(r=>r.stage===code).length);
  make('option',$('stage'),{value:code},name);
}
for(const [k,title] of Object.entries({W:'Spadina 西区',C:'校园中部',P:'Queen’s Park',E:'Bay 至 Yonge'})){
  const opt=make('optgroup',$('sector'),{label:title});
  make('option',opt,{value:k},title);
  for(let j=1;j<=5;j++)make('option',opt,{value:k+j},k+j);
}
let selected;
const bounds=ps=>[Math.min(...ps.map(p=>p[0])),Math.min(...ps.map(p=>-p[1])),Math.max(...ps.map(p=>p[0])),Math.max(...ps.map(p=>-p[1]))];
let box;
function move(x,y,w,h){
  const ratio=plan.clientWidth/plan.clientHeight;
  w=Math.max(w,h*ratio,32);h=w/ratio;
  box=[x-w/2,y-h/2,w,h];plan.setAttribute('viewBox',box.join(' '));
}
function focus(ps,edge=32){
  const [x,y,u,t]=bounds(ps);move((x+u)/2,(y+t)/2,u-x+2*edge,t-y+2*edge);
}
function zoom(k,px=.5,py=.5){
  const [x,y,w,h]=box,dist=Math.min(4200,Math.max(w*k,39));
  move(x+w*px+dist*(.5-px),y+h*py+dist*h/w*(.5-py),dist,0);
}
function note(title,s){
  if(!s)return;
  const el=make('div',detail,{class:'block'});make('h3',el,{},title);
  if(/^https?:\/\/\S+$/.test(s))make('a',el,{href:s,rel:'noreferrer',target:'_blank'},'查阅实景资料 ↗');
  else make('p',el,{},s);
}
const viewer=$('viewer'),split=$('split');
let sequence=[],frame=0;
function slide(n){
  frame=(n+sequence.length)%sequence.length;
  const [name,photos]=sequence[frame];
  $('camera').textContent=(frame+1)+' / '+sequence.length+'　'+name;
  $('old').src=$('beforeFile').href=photos.before;
  $('current').src=$('afterFile').href=photos.after;
  $('prev').disabled=$('next').disabled=sequence.length===1;
}
split.oninput=()=>$('wipe').style.setProperty('--split',split.value+'%');
$('prev').onclick=()=>slide(frame-1);
$('next').onclick=()=>slide(frame+1);
$('closeViewer').onclick=()=>viewer.close();
viewer.onkeydown=e=>{
  if(e.key==='PageUp'||e.key==='PageDown'){
    e.preventDefault();slide(frame+(e.key==='PageUp'?-1:1));
  }
};
function compare(item,pairs,start){
  sequence=pairs;
  $('subject').textContent=item.title;
  split.value=50;split.oninput();
  slide(start);
  viewer.showModal();split.focus({preventScroll:true});
}
function choose(item,centre=false,scroll=true){
  if(selected){selected.el.classList.remove('on');selected.button?.classList.remove('on');}
  selected=item;detail.replaceChildren();
  if(!item){make('h2',detail,{},'没有匹配的记录');make('p',detail,{},'更换街区或清除搜索词后重试。');return;}
  item.el.classList.add('on');item.button?.classList.add('on');
  if(scroll)item.button?.scrollIntoView({block:'nearest',inline:'nearest'});
  if(centre)focus(item.rings[0],Math.max(25,Math.sqrt(item.area)*.77));
  if(location.hash!=='#'+item.id)history.replaceState(null,'','#'+item.id);
  make('small',detail,{},item.sector+'  /  '+item.id);
  make('h2',detail,{},item.title);
  const badge=make('div',detail,{class:'badge'});dot(badge,item.stage);badge.append(stages[item.stage]);
  if(item.address && item.address!==item.title)make('p',detail,{},item.address);
  make('p',detail,{class:'muted'},'X '+item.x+'    Y '+item.y+'  ·  '+item.area+' m²');
  if(item.stop){
    const [id,title,distance]=item.stop;
    const row=make('div',detail,{class:'block'});
    make('h3',row,{},'游戏落点 · 距记录点约 '+distance+' 米');
    make('a',row,{class:'spawn',href:'../../UofT%20Campus%203D.html?zone=Campus&stop='+id,target:'_blank',rel:'noopener'},'M'+id+'　'+title+' ↗');
  }
  if(item.work)note('进度',item.work);
  note('待核与推定',item.limits);
  for(const [id,title] of item.albums||[]){
    const row=make('p',detail);
    make('a',row,{href:'../../qa/campus-detail/index.html#'+id,target:'_blank',rel:'noopener'},title+' · 同机位对照 ↗');
  }
  const pairs=item.pics.filter(([,p])=>p.before&&p.after);
  if(pairs.length){
    make('button',detail,{class:'compare'},'拖动对照 · '+pairs.length+' 个机位').onclick=()=>compare(item,pairs,0);
  }
  for(const shot of item.pics){
    const [name,photos]=shot;
    const el=make('div',detail,{class:'block'});make('h3',el,{},name);
    if(photos.before&&photos.after){
      const button=make('button',el,{'aria-label':'对照 '+name,class:'thumbnail'});
      make('img',button,{loading:'lazy',src:photos.after,alt:'本次实机 · '+name});
      button.onclick=()=>compare(item,pairs,pairs.indexOf(shot));
      for(const [k,s] of [['after','本次原图'],['before','改动前原图']]){
        make('a',el,{href:photos[k],target:'_blank',rel:'noopener'},s+' ↗');
      }
      continue;
    }
    for(const [k,s] of [['after','本次实机'],['before','改动前']])if(photos[k]){
      const link=make('a',el,{href:photos[k],target:'_blank',rel:'noopener'});make('img',link,{loading:'lazy',src:photos[k],alt:s+' · '+name});make('small',el,{},s);
    }
  }
  note('实景来源与线索',item.source);note('初排标记',item.risk);
  if(item.use)note('附近商铺与地点',item.use);
  const details=make('details',detail,{class:'block'});make('summary',details,{},'对应模型和体块');
  for(const line of [item.links,item.group,item.files])if(line)make('p',details,{class:'muted'},line);
  make('p',detail,{class:'muted'},'记录包含附属体块及跨期差异。同一栋可能对应多条记录。改模和返工均须另核实机效果。');
  detail.scrollTop=0;
}
function refresh(centre=true){
  const q=$('q').value.trim().toLowerCase(),area=$('sector').value,stage=$('stage').value;
  const list=$('list');list.replaceChildren();const visible=[];
  for(const r of items){
    const show=r.sector.startsWith(area) && (!stage||r.stage===stage) && (!q||r.search.includes(q));
    r.el.classList.toggle('dim',!show);r.button=null;
    if(!show)continue;
    visible.push(r);
    const button=r.button=make('button',list);
    const head=make('small',button);dot(head,r.stage);head.append(r.sector+' · '+stages[r.stage]+' · '+r.id);
    make('strong',button,{},r.title);
    button.onclick=()=>choose(r,true,false);
  }
  $('total').textContent=visible.length+' / '+items.length+' 条记录';
  if(centre&&visible.length)focus(visible.flatMap(r=>r.rings[0]));
  const chosen=visible.includes(selected)?selected:visible[0];
  choose(chosen,false,!!selected);
}
const home=()=>focus(boundary,48);
$('q').oninput=()=>refresh();$('sector').onchange=$('stage').onchange=()=>refresh();
$('reset').onclick=()=>{for(const k of ['q','sector','stage'])$(k).value='';refresh(false);home();};
$('in').onclick=()=>zoom(.633);$('out').onclick=()=>zoom(1.58);
plan.addEventListener('wheel',e=>{e.preventDefault();const b=plan.getBoundingClientRect();zoom(Math.exp(Math.max(-.48,Math.min(.48,e.deltaY*.002))),(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height);},{passive:false});
let drag;
plan.onpointerdown=e=>{drag=[e.clientX,e.clientY,...box,e.target.dataset.key];plan.setPointerCapture(e.pointerId);};
plan.onpointermove=e=>{
  if(!drag)return;
  const [x,y,u,t,w,h]=drag;
  move(u+w/2+(x-e.clientX)*w/plan.clientWidth,t+h/2+(y-e.clientY)*h/plan.clientHeight,w,0);
};
plan.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<4&&drag[6])choose(data.get(drag[6]));drag=null;};
plan.onpointercancel=()=>{drag=null;};
const requested=data.get(location.hash.slice(1));
refresh(false);home();
if(requested)choose(requested,true);
else choose(data.get('O27750952'));
new ResizeObserver(()=>{const [x,y,w,h]=box;move(x+w/2,y+h/2,w,0);}).observe(plan);
