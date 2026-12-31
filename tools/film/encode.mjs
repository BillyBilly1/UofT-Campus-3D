// Concatenate the lossless stills directly in edit order. No rate conversion.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { readFile, rename, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import assert from 'node:assert/strict';
import { shots, fps, raster } from './shots.mjs';

const { OUT='output/campus-film', FFMPEG='ffmpeg', MODE='master' }=process.env;
const preview = MODE==='preview';
assert(preview || MODE==='master');
const [width,height] = preview ? [960,540] : raster;
const name = preview ? 'Preview' : 'UofT Campus 3D';
const dir = join(OUT,MODE);
const output = join(OUT,name+'.mp4');
const temp = join(OUT,name+'.working.mp4');
const header = Buffer.from('P6\n'+width+' '+height+'\n255\n');
const timeline = [];
let start = 0;
let version;
for(const [id,take] of Object.entries(shots)){
  const folder = join(dir,id);
  const meta = JSON.parse(await readFile(join(folder,'take.json'),'utf8'));
  assert.deepEqual(meta.shot,{...take,start});
  assert.equal(meta.width,width);
  assert.equal(meta.height,height);
  version ??= meta.stamp;
  assert.equal(meta.stamp,version,'Mismatched source data');
  timeline.push({id,start,length:take.length});
  start+=take.length;
}
assert.equal(start,30*fps);
const hashes = new Set();
async function* frames(){
  for (const shot of timeline){
    for(let n=0;n<shot.length;n++){
      const file=join(dir,shot.id,String(n).padStart(4,'0')+'.ppm');
      const ppm = await readFile(file);
      assert.equal(ppm.length,width*height*3+header.length,file);
      assert(ppm.subarray(0,header.length).equals(header),file);
      const hash = createHash('sha256').update(ppm).digest('hex');
      assert(!hashes.has(hash),'Repeated image '+file);
      hashes.add(hash);
      yield ppm.subarray(header.length);
    }
    console.log(shot.id,hashes.size);
  }
}
const vf = (preview ? '' : 'crop=2592:1458:3:2,') +
  'scale=iw:ih:flags=lanczos+accurate_rnd+full_chroma_int:in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p,setsar=1,' +
  'setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=limited';
const params = preview ? ['-preset','veryfast','-crf','15'] :
  ['-preset','slow','-crf','12','-level:v','5.1','-maxrate','120M','-bufsize','160M','-refs','5',
   '-x264-params','aq-mode=3:aq-strength=0.80:deblock=-1,-1:rc-lookahead=55:colorprim=bt709:transfer=bt709:colormatrix=bt709'];
const args = ['-hide_banner','-nostdin','-loglevel','warning','-y','-xerror','-f','rawvideo','-framerate',String(fps),
  '-video_size',width+'x'+height,'-pixel_format','rgb24','-i','pipe:0','-an','-sn','-dn','-vf',vf,'-c:v','libx264','-profile:v','high',...params,
  '-g','120','-force_key_frames',timeline.slice(1).map(s=>s.start/fps).join(','),'-fps_mode','passthrough',
  '-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-video_track_timescale','60000','-movflags','+faststart','-map_metadata','-1',
  '-metadata','title=UofT Campus 3D',
  '-metadata','comment=© OpenStreetMap contributors (ODbL) https://www.openstreetmap.org/copyright | Contains information licensed under the Open Government Licence – Toronto. https://open.toronto.ca/open-data-licence/',
  temp];
const proc = spawn(FFMPEG,args,{stdio:['pipe','ignore','inherit']});
const [[status]] = await Promise.all([once(proc,'exit'),pipeline(Readable.from(frames()),proc.stdin)]);
assert.equal(status,0);
assert.equal(hashes.size,start);
await rename(temp,output);
const report = {fps,frames:start,seconds:start/fps,timeline,source:version,input:[width,height],
  output:preview?[width,height]:[2592,1458],video:name+'.mp4',bytes:(await stat(output)).size,unique:hashes.size};
await writeFile(join(dir,'frames.sha256'),[...hashes].join('\n')+'\n');
await writeFile(join(dir,'edit.json'),JSON.stringify(report,null,2));
console.log(report);
