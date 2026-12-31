// Validate every individual DOM render and local hyperlink without
// downloading any source or panorama. Uses a tiny deterministic DOM stub.
import fs from 'node:fs';
import vm from 'node:vm';
import {join} from 'node:path';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades21';
for(const path of [base,join(base,/facades2[34]$/.test(base)?'../facades22/registration':'registration')]){
 const html=fs.readFileSync(join(path,'index.html'),'utf8');
 const js=html.split('<script>')[1].split('</script>')[0];
 const nodes={},urls=new Set(),bad=new Set();
 function inspect(s){
  for(const [,attr]of s.matchAll(/(?:href|src)="([^"]+)"/g)){
   const rel=attr.split('#')[0];if(!rel||rel.includes('://')||urls.has(rel))continue;
   urls.add(rel);
   if(!fs.existsSync(join(path,rel)))bad.add(rel);
  }
 }
 const fake={document:{getElementById:id=>nodes[id]??={value:id==='filter'?'all':'',replaceChildren(){},add(){}}},Option:class {},history:{replaceState(){}},location:{hash:''},onhashchange:null,inspect};
 inspect(html.split('<script>')[0]);
 vm.runInNewContext(js+'\nfor (const t of rows){render(t);inspect($("info").innerHTML)}',fake);
 for(const v of Object.values(nodes))if(v.innerHTML)inspect(v.innerHTML);
 console.log(path,nodes.count.textContent,urls.size,'local URLs',bad.size,'missing',[...bad].slice(0,20));
 if(bad.size)process.exitCode=1;
}
