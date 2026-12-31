import { rollup } from 'rollup';
import fs from 'node:fs';
import path from 'node:path';
import { resolveSkyline } from './skyline-ownership.js';
export async function bundle(input, defines = {}, alias = {}, skyline) {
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
            if (skyline) return skyline;
            // The isolated model viewer also runs in a bare source tree.
            // It has no district, horizon or near/far ownership to resolve.
            if (input === 'src/ui/studio.js' && !fs.existsSync('data/Campus/outline.js'))
              return 'export default ' + fs.readFileSync(id,'utf8');
            const sky = JSON.parse(fs.readFileSync(id, 'utf8'));
            return 'export default ' + JSON.stringify(resolveSkyline(sky));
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
  const skyline = 'export default ' + JSON.stringify(resolveSkyline(JSON.parse(fs.readFileSync('assets/skyline.json'))));
  const worker = await bundle('src/engine/streaming/worker.js', {}, {}, skyline);
  const code = await bundle('src/ui/main.js', { PACKET_WORKER: worker }, {}, skyline);
  fs.writeFileSync('data/walk.js', code);
  // The studio is an isolated, on-demand file:// document. It shares no
  // frame loop, shaders, workers or GPU objects with the live renderer.
  fs.writeFileSync('data/photo.js', await bundle('src/ui/photo/studio.js', { PACKET_WORKER: worker }, {}, skyline));
  fs.copyFileSync('src/ui/photo/studio.css', 'data/photo.css');
}
