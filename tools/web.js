import { rollup } from 'rollup';
import fs from 'node:fs';
import path from 'node:path';
import { bloorFront } from '../src/world/campus/buildings/bloor/sites.js';
import { inside } from '../src/simulation/campus/axis.js';
import { yongeRings } from '../src/simulation/campus/yonge.js';
// Exclude only the surveyed skyline pieces already inside a replacement
// footprint. Distant towers in a different lot remain visible from the road.
function replaced(row) {
  if([173836,173842].includes(row[0]))return true;
  if(row[3]<14200 || row[3]>17700)return false;
  let x=0,y=0,n=0;
  for(let i=3;i<row.length;i+=2){x+=row[i]; y+=row[i+1]; n++}
  x/=10*n; y/=10*n;
  return yongeRings.some(r=>inside(x,y,r,0));
}
import { bloorLot } from './bloor.js';
import { alignRoofs } from './sky-datum.js';
export async function bundle(input, defines = {}, alias = {}) {
  const deps = {
    'three/webgpu': 'three/build/three.webgpu.min.js',
    'three/tsl': 'three/build/three.tsl.min.js',
    three: 'three/build/three.module.min.js',
  };
  const built = await rollup({
    input,
    onwarn(warn, report) {
      if (warn.code !== 'CIRCULAR_DEPENDENCY') report(warn);
    },
    plugins: [
      {
        name: 'local-library',
        resolveId(id) {
          if (Object.hasOwn(alias, id)) return path.resolve(alias[id]);
          if (deps[id] || id.startsWith('three/')) return path.resolve('node_modules', deps[id] || id);
        },
        load(id) {
          if (id.endsWith('/assets/skyline.json')) {
            const sky = JSON.parse(fs.readFileSync(id, 'utf8'));
            alignRoofs(sky);
            // The local silhouette is generated from the new roofs. The older
            // 2025 blocks include a demolished structure in the ROM footprint.
            sky.Campus.rows = sky.Campus.rows.filter(row => !bloorLot(row[0]) && !bloorFront(row[0]) && !replaced(row));
            return 'export default ' + JSON.stringify(sky);
          }
          if (id.endsWith('.json')) return 'export default ' + fs.readFileSync(id, 'utf8');
        },
        transform(code, id) {
          if (!id.includes('node_modules'))
            for (const [k, v] of Object.entries(defines)) code = code.replaceAll(k, () => JSON.stringify(v));
          return code;
        },
      },
    ],
  });
  const { output } = await built.generate({ format: 'iife', inlineDynamicImports: true });
  await built.close();
  return output[0].code;
}
export async function web() {
  // file:// pages can block sibling font files. Keep the font in the stylesheet.
  const css = fs.readFileSync('src/ui/walk.css', 'utf8');
  const font = fs.readFileSync('src/ui/UofTCampus3DUI.woff2', 'base64');
  fs.writeFileSync('data/walk.css', css.replace('UofTCampus3DUI.woff2', 'data:font/woff2;base64,' + font));
  const worker = await bundle('src/engine/streaming/worker.js');
  const code = await bundle('src/ui/main.js', { PACKET_WORKER: worker });
  fs.writeFileSync('data/walk.js', code);
}
