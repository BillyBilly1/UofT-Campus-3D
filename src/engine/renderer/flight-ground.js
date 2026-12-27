// Street-level skyline silhouettes are open at the base. Give the distant
// pass its own ground while airborne, behind the streamed, full-detail scene.
import * as T from 'three/webgpu';
import { cameraPosition, mix, positionWorld, smoothstep, texture, uv } from 'three/tsl';
import { patina } from '../materials/surfaces.js';

const size = 2048;
const dundas = [
  [null, 13, [[-240, -5.5], [410, -5.5]]],
  [null, 32, [[-5, -240], [-5, 240]]],
  [null, 10, [[153, -90], [153, 0]]],
  [null, 10, [[153, 27.5], [153, 72]]],
];

function surface(canvas, district, x, y) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, -1, size / 2 - x, size / 2 + y);
  ctx.fillStyle = district.campus ? '#827f71' : '#817770';
  ctx.fillRect(x - size / 2, y - size / 2, size, size);
  ctx.fillStyle = '#647343';
  if (district.grass) {
    for (const id of district.grass.lawn.table.keys()) ctx.fillRect(id >> 16, (id << 16) >> 16, 8, 8);
  }
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [, width, points] of district.meta.streets ?? dundas) {
    ctx.beginPath();
    for (const [u, v] of points) ctx.lineTo(u, v);
    ctx.strokeStyle = '#a09c90';
    ctx.lineWidth = width + 3;
    ctx.stroke();
    if (width < 6) continue;
    ctx.strokeStyle = '#535359';
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.fillStyle = '#29372c80';
  ctx.beginPath();
  for (const i of district.trees) {
    const a = district.sites[i], b = district.sites[i + 1];
    ctx.moveTo(a + 4, b);
    ctx.arc(a, b, 4, 0, 2 * Math.PI);
  }
  ctx.fill();
}

export class FlightGround {
  constructor(view) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    this.map = new T.CanvasTexture(canvas);
    this.map.colorSpace = T.SRGBColorSpace;
    const material = new T.MeshBasicNodeMaterial({ fog: false });
    const p = positionWorld.xy;
    const distance = p.sub(cameraPosition.xy).length();
    const haze = smoothstep(45, 590, distance).mul(0.68).add(mix(0.13, 0.037, view.noon));
    const grain = patina(p.mul(0.19)).mul(0.28).add(patina(p.mul(0.033)).mul(0.62)).add(1);
    const terrain = texture(this.map, uv().sub(0.5).mul(4).add(0.5)).rgb.mul(grain);
    const ambient = view.horizon.mul(mix(0.74, 0.22, view.night));
    material.colorNode = mix(terrain.mul(mix(1, 0.095, view.night)), ambient, haze);
    this.mesh = new T.Mesh(new T.PlaneGeometry(size * 4, size * 4), material);
  }

  attach(city, district) {
    if (this.zone !== district.zone) {
      const x = district.campus ? 680 : 86;
      const y = district.campus ? 125 : -9;
      this.mesh.position.set(x, y, district.campus ? -3.5 : -0.42);
      surface(this.map.image, district, x, y);
      this.map.needsUpdate = true;
      this.zone = district.zone;
    }
    city.scene.add(this.mesh);
    city.dirty = true;
  }
}
