// Run after the offline camera pass. Produce a self-contained local index
// that opens the matching stop rather than the modelling group's number.
import fs from 'node:fs';
import { join } from 'node:path';
const root = process.env.EVIDENCE || 'qa/spadina';
const read = (name) => JSON.parse(fs.readFileSync(join(root, name), 'utf8'));
const views = read('views.json');
const text = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const phases = { Day: '日间', Sunset: '斜阳', Night: '夜间' };
const cards = views
  .map((q) => {
    const side = q.file.endsWith('-side.jpg');
    const target = new URLSearchParams({ zone: q.zone, stop: q.code.slice(1) });
    if (q.period !== 'Day') target.set('period', q.period === 'Sunset' ? 1 : 2);
    if (side) {
      const home = views.find((a) => a.zone === q.zone && a.code === q.code && !a.file.includes('side'));
      if (home) {
        target.set('turn', q.pose[3] - home.pose[3]);
        target.set('tilt', q.pose[4] - home.pose[4]);
      }
    }
    const url = '../../UofT%20Campus%203D.html?' + text(target);
    const name = q.label.replace(/^\d+\s+/, '').split(' · ');
    const label = text(name.reverse().join(' · '));
    const tag = q.zone === 'Campus' ? '北段' : '南段';
    return `<article data-zone="${tag}" data-time="${q.period}" class="${side ? 'side' : ''}">
    <a class="photo" href="${q.file}"><img loading="lazy" src="${q.file}" alt="${label}" width="1694" height="935"></a>
    <section><span>${tag}　${q.code}　/　${phases[q.period] || q.period}${side ? '　/　侧向' : ''}</span>
    <h2>${label}</h2><a class="play" href="${url}">进入此机位 ↗</a></section></article>`;
  })
  .join('\n');
const overhead = {
  'bloor-link': ['北段', 'Bloor 北口与图书馆'],
  'annex-yards': ['北段', '安尼斯住宅街与后院'],
  walmer: ['北段', 'Lowther 路口与教堂'],
  'dupont-crossing': ['北段', 'Dupont 的两座地铁入口'],
  'rail-deck': ['北段', '桥面、养护通道与三股铁路'],
  'beyond-rail': ['北段', '桥北的 Macpherson 与城堡山'],
  'davenport-steps': ['北段', 'Davenport 路对面的鲍德温阶梯与林坡'],
  'dundas-link': ['南段', '从登打士西街看 Grange'],
  'cameron-court': ['南段', 'Cameron 街与合作住宅球场'],
  'sullivan-platforms': ['南段', 'Sullivan 双站台'],
  'fashion-roofs': ['南段', '服装区街坊与旅馆'],
  'queen-turnouts': ['南段', '皇后街的交叉轨道和转向道岔'],
  'queen-block': ['南段', '皇后西街的楼群与施工区'],
};
const roofs = Object.entries(overhead)
  .filter(([name]) => fs.existsSync(join(root, name + '.jpg')))
  .map(
    ([name, [zone, title]]) =>
      `<article data-zone="${zone}" data-time="Day" class="air">
    <a class="photo" href="${name}.jpg"><img loading="lazy" src="${name}.jpg" alt="${title}" width="1694" height="935"></a>
    <section><span>${zone}　/　无人机</span><h2>${title}</h2><a class="play" href="${name}.jpg">查看原图 ↗</a></section></article>`,
  );
const maps = ['Campus', 'Chinatown']
  .filter((z) => fs.existsSync(join(root, z + '-map.jpg')))
  .map((z) => `<a href="${z}-map.jpg">${z === 'Campus' ? '杜邦站至城堡山' : '沙利文街至皇后西街'}导览图 ↗</a>`)
  .join('　');
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Spadina 街区复核 · UofT Campus 3D</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1600px;padding:clamp(16px,4vw,64px);font:16px/1.55 system-ui,sans-serif;background:#f6f5f0;color:#18362f}
header{border-top:4px solid;padding:20px 0 14px}h1{font-size:clamp(28px,4vw,55px);letter-spacing:-1.5px;line-height:1.2;margin:10px 0}
small,span{font:600 13px/1.4 system-ui;letter-spacing:.06em;color:#42685c}p{max-width:870px;margin:12px 0}
nav{position:sticky;top:0;z-index:1;background:#f6f5f0;padding:12px 0;display:flex;gap:7px;flex-wrap:wrap}
button{border:1px solid #bccbc2;color:inherit;background:transparent;font:inherit;padding:6px 16px;border-radius:22px;cursor:pointer}
button[aria-pressed=true]{background:#18362f;color:#fff}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,445px),1fr));gap:24px}
article{background:white;border-bottom:1px solid #d4dfd7}section{padding:15px 20px 20px}
img{display:block;width:100%;height:auto}h2{font-size:19px;font-weight:600;margin:5px 0 12px}a{color:#145e4f;text-underline-offset:3px}
.play{font-size:14px}.photo{display:block}button:focus-visible,a:focus-visible{outline:3px solid #bb580f}
</style>
<header><small>UofT CAMPUS 3D　 /　HIGH · WEBGPU</small>
<h1>沿 Spadina，向北到铁路桥，向南到皇后西街</h1>
<p>从 Bloor 经安尼斯区步行到杜邦站，穿过铁路桥抵达城堡山。在唐人街，从登打士西街沿 510 轨道到皇后西街，走进两侧街巷。</p>
<p>本页收录 ${views.length} 张步行视角和 ${roofs.length} 张空中视角。点击照片可查看原图，步行机位链接会带入对应时段和朝向。</p>
${maps}</header>
<nav aria-label="按地点或视角筛选"></nav><main>${roofs.join('\n')}${cards}</main>
<script>
const items=[...document.querySelectorAll('article')];
const filters={'全部':()=>true,'北段':a=>a.dataset.zone==='北段','南段':a=>a.dataset.zone==='南段','斜阳和夜间':a=>a.dataset.time!=='Day','侧向':a=>a.classList.contains('side'),'无人机':a=>a.classList.contains('air')};
for(const [name,test] of Object.entries(filters)){
 const b=document.createElement('button');b.textContent=name+' '+items.filter(test).length;
 b.setAttribute('aria-pressed',String(name==='全部'));
 b.onclick=()=>{for(const a of items)a.hidden=!test(a);for(const x of document.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));scrollTo(0,0)};
 document.querySelector('nav').append(b);
}
</script></html>`;
fs.writeFileSync(join(root, 'index.html'), html);
