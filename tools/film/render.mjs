// Run from the repository root. One private browser profile per take.
// Only the data catalogue, Campus packets and in-memory film bundle are served.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createReadStream, readdirSync, existsSync, statSync, readFileSync } from 'node:fs';
import { mkdtemp, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { bundle } from '../web.js';
import { shots, raster } from './shots.mjs';

const {TORONTO_CHROME: chrome, OUT='output/campus-film', MODE='scout', PICK, SAMPLES='5'} = process.env;
if (!chrome || !existsSync(chrome)) throw Error('Set TORONTO_CHROME');
const final = MODE==='master';
const [width,height] = final || MODE==='test' ? raster : [960,540];
const code = await bundle('tools/film/camera.js', {
  PACKET_WORKER:await bundle('src/engine/streaming/worker.js'),
});
const header = Buffer.from('P6\n'+width+' '+height+'\n255\n');
const size = width*height*3;
const hash = createHash('sha256').update(code).update(readFileSync('data/catalogue.js'));
for (const key of readdirSync('data/Campus').filter(x=>x.endsWith('.js')).sort()) {
  hash.update(key).update(readFileSync(join('data/Campus',key)));
}
const stamp = hash.digest('hex');
const range = n => Array.from({length:n},(_,i)=>i);
const names = Object.keys(shots);
let start = 0;
for (const name of names) {
  const shot = {...shots[name],start};
  start += shot.length;
  if (PICK && !PICK.split(',').includes(name)) continue;
  const folder = join(OUT,MODE,name);
  await mkdir(folder,{recursive:true});
  const file = n=>join(folder,String(n).padStart(4,'0')+'.ppm');
  const signature = JSON.stringify({shot,width,height,stamp},null,2);
  const manifest = join(folder,'take.json');
  if (final && existsSync(manifest) && readFileSync(manifest,'utf8')!==signature)
    throw Error('Settings changed. Archive previous take first: '+folder);
  await writeFile(manifest,signature);
  const frames = final ? range(shot.length).filter(i=>!existsSync(file(i))||statSync(file(i)).size!==size+header.length)
    : MODE==='preview' ? range(shot.length)
    : process.env.FRAMES ? process.env.FRAMES.split(',').map(Number) :
    range(+SAMPLES).map(i=>Math.round((shot.length-1)*(+SAMPLES===1 ? .5 : i/(SAMPLES-1))));
  if (!frames.length) continue;
  console.log(name, width,height,frames.length,'frames from',frames[0],new Date().toISOString());
  const job = {shot,width,height,frames};
  const html = '<!doctype html><meta charset=utf-8><link rel=icon href="data:,"><script>window.job='+JSON.stringify(job)+
    '</script><script src="/data/catalogue.js"></script><script src="/film.js"></script>';
  const profile = await mkdtemp(join(tmpdir(),'campus-film-'));
  const {promise,resolve,reject} = Promise.withResolvers();
  const missing = new Set(frames);
  let t0 = Date.now(), timer;
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(()=>reject(Error('Renderer timeout')),90000);
  };
  const server = createServer(async(req,res)=>{
    try {
      const url = req.url;
      if(req.headers.host!==server.address().address+':'+server.address().port) throw Error('Invalid host');
      if (req.method==='GET') {
        if(url==='/') {res.setHeader('Content-Type','text/html');return res.end(html);}
        res.setHeader('Content-Type','text/javascript');
        if(url==='/film.js') return res.end(code);
        if(/^\/data\/(catalogue|Campus\/[a-zA-Z0-9_-]+)\.js$/.test(url) && existsSync('.'+url))
          return createReadStream('.'+url).pipe(res);
        res.writeHead(404);return res.end();
      }
      if (req.headers.origin!=='http://'+req.headers.host) throw Error('Invalid origin');
      const chunks = [];
      for await (const bytes of req) chunks.push(bytes);
      if (url==='/error') throw Error(Buffer.concat(chunks).toString());
      if (url==='/ready') {
        console.log('ready',Date.now()-t0+'ms',Buffer.concat(chunks).toString());
        t0=Date.now();
      } else if (/^\/save\/\d+$/.test(url)) {
        const f = +url.slice(6);
        if (!missing.has(f) || chunks.reduce((s,b)=>s+b.length,0)!==size) throw Error('Bad frame '+f);
        const temp=file(f)+'.tmp';
        await writeFile(temp, [header,...chunks]);
        await rename(temp,file(f));
        missing.delete(f);
        const count = frames.length-missing.size;
        if (count%24===0||!missing.size||count===1)
          console.log(name,count+'/'+frames.length, Math.round((Date.now()-t0)/count)+'ms/frame');
      } else if (url==='/done') {
        if (missing.size) throw Error('Incomplete shot');
        resolve();
      } else throw Error('Unexpected route');
      arm();
      res.end('OK');
    } catch(e) {
      res.writeHead(500);res.end(String(e));reject(e);
    }
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const browser = spawn(chrome,['--headless=new','--no-first-run','--no-default-browser-check',
    '--disable-background-networking','--disable-renderer-backgrounding','--disable-background-timer-throttling',
    '--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});
  browser.stderr.on('data',b=>{if(process.env.DEBUG || /WebGPU|shader|CONSOLE|validation/i.test(b))console.error(String(b).slice(0,1700));});
  const closed=once(browser,'exit');
  closed.then(()=>reject(Error('Browser exited early')));
  arm();
  try {await promise;}
  finally {
    clearTimeout(timer);
    server.close();server.closeAllConnections();
    browser.kill();
    await closed;
    await rm(profile,{recursive:true,force:true,maxRetries:4});
  }
}
