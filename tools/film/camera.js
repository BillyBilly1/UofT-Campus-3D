import { makeResolve } from './resolve.js';
import * as T from 'three/webgpu';
import { View } from '../../src/engine/renderer/render.js';
import { District } from '../../src/engine/streaming/district.js';
import { Skyline } from '../../src/engine/renderer/skyline.js';
import { lightRig } from '../../src/engine/renderer/lanterns.js';
import { canopyBands } from '../../src/engine/materials/canopy.js';
import { samePlane } from '../../src/engine/streaming/panes.js';
import { fps, pose } from './shots.mjs';

const scenes = {
  day: [[-.51,-.72,.64],0xffedcd,4.52,0xcfe4ff,0xbbb2a6,1.69,0x28679f,0xb9dbf4,.92],
  east: [[.89,.34,.60],0xffe6bd,4.65,0xcddfff,0xbfb39b,1.65,0x26659e,0xbddbf4,.87],
  late: [[-.71,-.63,.51],0xffdda8,4.56,0xccdeff,0xc9ad95,1.74,0x386699,0xffdfbd,.65],
  gold: [[-.81,-.54,.39],0xffce8d,4.72,0xc9deff,0xc2a593,1.55,0x416a9d,0xffdab3,.46],
};
function setLight(view, shot) {
  const [sun, color, flux, sky, ground, fill, zenith, horizon, clarity] = scenes[shot.light];
  view.light(0);
  view.sunVector.value.fromArray(sun).normalize();
  view.sun.color.setHex(color);
  view.sunColor.value.copy(view.sun.color);
  view.sun.intensity = flux;
  view.fill.color.setHex(sky);
  view.fill.groundColor.setHex(ground);
  view.fill.intensity = fill;
  view.zenith.value.setHex(zenith);
  view.horizon.value.setHex(horizon);
  view.scene.fog.color.copy(view.horizon.value);
  view.noon.value = clarity;
  const sh = view.sun.shadow;
  const radius = shot.radius ?? 82;
  sh.mapSize.setScalar(8192);
  sh.bias = -.000035;
  Object.assign(sh.camera, {left:-radius, right:radius, bottom:-radius, top:radius, near:.5, far:360});
  sh.camera.updateProjectionMatrix();
  const [x,y,z] = pose(shot,shot.length/2).slice(3);
  view.sun.target.position.set(x,y,z);
  view.sun.position.copy(view.sun.target.position).addScaledVector(view.sunVector.value, 171);
}

// The uniform in canopyMask keeps the original camera position. Anchor tree
// and prop detail to the shot centre, while the optical camera moves freely.
class Camera extends View {
  constructor(canvas, width, height, shot) {
    super(canvas);
    this.width = width;
    this.height = height;
    this.quality = 2;
    this.anchor = this.cam.position;
    this.cam = this.cam.clone();
    this.cam.near = shot.near ?? .42;
    this.cam.zoom = this.mirror.zoom = 1/(1.49*Math.tan(shot.fov*Math.PI/360));
    this.mirror.near = .2;
    this.mirror.far = 102;
    setLight(this,shot);
  }
  resize() {
    const {width, height} = this;
    this.range = 226;
    this.renderer.setSize(width, height, false);
    for (const target of [...this.wallImages.map(s=>s.image), this.waterReflection]) {
      target.setSize(width, height);
      this.renderer.initRenderTarget(target);
    }
    this.cam.aspect = this.mirror.aspect = width/height;
    this.cam.far = this.range + 22;
    this.cam.updateProjectionMatrix();
    this.sky.scale.setScalar(this.range / 172);
    this.air.resize(this);
    this.city = new Skyline(this);
    this.city.resize(this);
    this.city.target.setSize(width,height);
  }
  stage(shot, frame) {
    const [x,y,z,u,v,w] = pose(shot,frame);
    this.cam.position.set(x,y,z);
    this.cam.lookAt(u,v,w);
    this.sky.position.copy(this.cam.position);
    this.dir = new T.Vector3(u-x,v-y,w-z).normalize();
  }
  // Pin the two most consistently visible planes for the whole take.
  // Both cameras are re-projected and rendered at every exposure.
  survey(district,shot) {
    const planes = [];
    for (let f=0; f<shot.length; f+=3) {
      this.stage(shot,f);
      const {glass,alternate} = district.reflectors.select(this.cam.position,this.dir,null,false,
        this.cam.aspect,this.cam.zoom,this.mirror.far);
      for (const patch of [glass,alternate]) {
        if (!patch) continue;
        const entry = planes.find(p=>samePlane(p.patch,patch));
        if (entry) entry.weight += patch===glass ? 2 : 1;
        else planes.push({patch,weight:1});
      }
    }
    this.planes = planes.sort((a,b)=>b.weight-a.weight).slice(0,2).map(p=>p.patch);
    this.lanterns.assign(district.irradiance);
  }
  expose(district, shot, frame, i=0, count=1) {
    this.stage(shot,frame);
    const {cam,width,height} = this;
    // Shift the entrance pupil and use an off-axis frustum to hold focus.
    // Use the same sample set in every frame, without temporal dithering.
    const angle = (i*2.39996323+.57), a = count===1 ? 0 : shot.aperture*Math.sqrt((i+.5)/count);
    const dx = Math.cos(angle)*a, dy = Math.sin(angle)*a;
    const p = pose(shot,frame);
    const focus = shot.focus ?? Math.hypot(p[3]-p[0],p[4]-p[1],p[5]-p[2]);
    const scale = height*.5*cam.projectionMatrix.elements[5]/focus;
    const j = count===1 ? [0,0] : [[-.24,-.08],[.08,-.24],[-.08,.24],[.24,.08]][i%4];
    cam.translateX(dx);
    cam.translateY(dy);
    for (const lens of [cam,this.city.camera,this.mirror])
      lens.setViewOffset(width,height,-dx*scale+j[0],dy*scale+j[1],width,height);
    this.sky.position.copy(cam.position);
    const { x,y,z } = cam.position;
    this.breeze.value = (shot.start + frame)/fps*.916;
    district.grass?.update(x,y,256);
    this.city.draw(this,district);
    this.sun.shadow.needsUpdate = true;
    lightRig(this,district,x,y,z);
    this.planes.forEach((patch,i)=>{
      const wall = this.wallImages[i];
      this.reflect(this.dir,patch,wall);
      wall.plane.value.set(patch.nx,patch.ny,patch.nz,patch.d);
      wall.strength.value = 1;
    });
    this.air.draw(this.renderer,this.scene,this.cam);
  }
}

async function save(pixels,index) {
  const r = await fetch('/save/'+index,{method:'POST',body:pixels});
  if (!r.ok) throw Error(await r.text());
}
async function run({shot,width,height,frames}) {
  Object.assign(canopyBands,{crownStart:48,crownEnd:54,sprayStart:131,sprayEnd:139});
  const view = new Camera(document.createElement('canvas'),width,height,shot);
  await view.init();
  if (!view.gpu || view.canvas.width!==width || view.canvas.height!==height) throw Error('Need full WebGPU surface');
  const device = view.renderer.backend.device;
  device.addEventListener('uncapturederror',e=>fail(e.error));
  device.lost.then(info=>fail(Error(info.message)));
  const d = new District('Campus',view.materials);
  if (d.meta.npcEnabled) throw Error('Unexpected cast');
  view.scene.add(d.group);
  await d.open(()=>{});
  d.w.jump(106);
  const mid = pose(shot,(shot.length-1)/2);
  view.anchor.fromArray(mid);
  const span = Math.max(...shot.path.map(([x,y])=>Math.hypot(x-mid[0],y-mid[1])));
  const reach = Math.ceil(view.range+span);
  // Keep detailed props throughout the travelled area, including endpoints.
  for (let i=0; i<d.sites.length; i+=9)
    if (d.sites[i+7]>=d.meta.far && Math.hypot(d.sites[i]-mid[0],d.sites[i+1]-mid[1])<span+75) d.sites[i+6]=0;
  d.updateInstances(mid[0],mid[1],reach);
  await d.refresh(mid[0],mid[1],reach,()=>{});
  if (d.busy.size) throw Error('Packets still loading');
  view.survey(d,shot);
  let clock = 0;
  d.tick(0,0,false,0);
  function advance(frame) {
    while (clock<shot.start+frame) { d.tick(1/fps,0,false,0); clock++; }
  }
  advance(frames[0]);
  view.expose(d,shot,frames[0]);
  await view.prepare(d);
  for (const f of [shot.length-1,0]) view.expose(d,shot,f);
  await device.queue.onSubmittedWorkDone();
  await fetch('/ready',{method:'POST',body:JSON.stringify({cells:d.cells.size,mirrors:view.planes.length,
    shadow:view.sun.shadow.map.width,msaa:view.air.target.samples,gpu:view.gpu,ao:view.air.strength.value})});
  const count = width<2000 ? 1 : (shot.samples ?? 8);
  const output = await makeResolve(view,count,shot.lift ?? 1);
  // Prime readback and the output shader before opening the shutter.
  for (let i=0;i<count;++i) output.add(i);
  await output.pixels();
  let pending;
  for (const f of frames) {
    advance(f);
    for (let i=0; i<count; ++i) {
      const offset = ((i+.5)/count-.5)*(shot.shutter ?? .38);
      view.expose(d,shot,f+offset,i,count);
      output.add(i);
    }
    const next = save(await output.pixels(),f);
    await pending;
    pending = next;
  }
  await pending;
  await fetch('/done',{method:'POST'});
}
function fail(error) {
  return fetch('/error',{method:'POST',body:String(error.stack || error)});
}
run(window.job).catch(fail);
