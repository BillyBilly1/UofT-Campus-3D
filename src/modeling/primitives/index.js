import * as T from 'three';
import { material } from '../../engine/materials/palette.js';
const rad = T.MathUtils.degToRad;
const xy = (points) => points.map((p) => new T.Vector2(...p));
const xyz = (points) => points.map((p) => new T.Vector3(...p));
function shape(points, holes = []) {
  const path = points.type === 'Shape' ? points : new T.Shape(xy(points));
  for (const ring of holes) path.holes.push(new T.Path(xy(ring)));
  return path;
}
function orient(node, options) {
  const { position = [0, 0, 0], rotation = 0, scale = 1 } = options;
  node.position.fromArray(position);
  const angles = Array.isArray(rotation) ? rotation : [0, 0, rotation];
  node.rotation.set(...angles.map(rad), 'ZYX');
  if (Array.isArray(scale)) node.scale.fromArray(scale);
  else node.scale.setScalar(scale);
  return node;
}
export class Model extends T.Group {
  constructor(options = {}) {
    super();
    this.name = options.name ?? 'Local';
    this.colliders = [];
    this.defaults = options.material;
    orient(this, options);
  }
  local(options = {}, build) {
    const child = new this.constructor({ material: this.defaults, ...options });
    this.add(child);
    build?.(child);
    return child;
  }
  repeat({ count, step = [1, 0, 0], angle = 0, position = [0, 0, 0] }, build) {
    for (let i = 0; i < count; i++)
      build(this.local({ position: step.map((v, j) => position[j] + v * i), rotation: i * angle }), i);
    return this;
  }
  mirror(axis, build) {
    const i = 'xyz'.indexOf(axis);
    if (i < 0) throw Error('mirror axis');
    for (let sign of [1, -1]) build(this.local({ scale: [1, 1, 1].map((v, j) => (j === i ? sign : v)) }), sign);
    return this;
  }
  collision({ position = [0, 0, 0], width, depth }) {
    this.colliders.push({ position, width, depth });
    return this;
  }
  mesh(geometry, options = {}) {
    const mesh = new T.Mesh(geometry, material(options.material ?? this.defaults));
    mesh.name = options.name ?? geometry.type;
    this.add(orient(mesh, options));
    return mesh;
  }
  box(o = {}) {
    const { width = 1, depth = 1, height = 1, radius = 0, bevel = 0, segments = 6 } = o;
    if (!radius && !bevel) return this.mesh(new T.BoxGeometry(width, depth, height), o);
    const b = Math.min(bevel, width * 0.49, depth * 0.49, height * 0.49),
      x = width / 2 - b,
      y = depth / 2 - b,
      r = Math.min(radius, x, y);
    const s = new T.Shape();
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y);
    s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r);
    s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y);
    s.quadraticCurveTo(-x, y, -x, y - r);
    s.lineTo(-x, -y + r);
    s.quadraticCurveTo(-x, -y, -x + r, -y);
    return this.extrude({ ...o, points: s, depth: height - 2 * b, bevel: b, segments });
  }
  cylinder(o = {}) {
    const { radius = 0.5, top = radius, bottom = radius, height = 1, segments = 24 } = o;
    return this.mesh(new T.CylinderGeometry(top, bottom, height, segments).rotateX(Math.PI / 2), o);
  }
  sphere(o = {}) {
    return this.mesh(new T.SphereGeometry(o.radius ?? 0.5, o.segments ?? 24, o.rings ?? 16).rotateX(Math.PI / 2), o);
  }
  cone(o = {}) {
    return this.cylinder({ ...o, top: 0 });
  }
  polygon(o) {
    return this.mesh(new T.ShapeGeometry(shape(o.points, o.holes), o.segments), o);
  }
  extrude(o) {
    const { points, holes, depth = 1, bevel = 0, segments = 5 } = o;
    const g = new T.ExtrudeGeometry(shape(points, holes), {
      depth,
      bevelEnabled: bevel > 0,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: segments,
      curveSegments: segments,
    });
    return this.mesh(g.translate(0, 0, -depth / 2), o);
  }
  lathe(o) {
    return this.mesh(
      new T.LatheGeometry(xy(o.profile), o.segments ?? 32, 0, rad(o.angle ?? 360)).rotateX(Math.PI / 2),
      o,
    );
  }
  sweep(o) {
    const path = o.path?.isCurve || o.path?.getPoint ? o.path : new T.CatmullRomCurve3(xyz(o.path), o.closed ?? false);
    const g = o.profile
      ? new T.ExtrudeGeometry(shape(o.profile, o.holes), {
          steps: o.segments ?? 36,
          extrudePath: path,
          bevelEnabled: false,
        })
      : new T.TubeGeometry(path, o.segments ?? 36, o.radius ?? 0.05, o.sides ?? 8, o.closed ?? false);
    return this.mesh(g, o);
  }
  curve(o) {
    return this.sweep(o);
  }
  custom(o) {
    const g = new T.BufferGeometry();
    function set(key, array, size) {
      const data = Float32Array.from(array.flat?.() ?? array);
      if (!data.every(Number.isFinite) || data.length % size) throw Error('Invalid ' + key);
      g.setAttribute(key, new T.BufferAttribute(data, size));
    }
    set('position', o.vertices, 3);
    if (o.faces) {
      const ids = Array.from(o.faces.flat?.() ?? o.faces);
      if (ids.length % 3 || ids.some((i) => !Number.isInteger(i) || i < 0 || i >= g.attributes.position.count))
        throw Error('Invalid index');
      g.setIndex(ids);
    }
    if (o.uv) set('uv', o.uv, 2);
    if (o.normals) set('normal', o.normals, 3);
    else g.computeVertexNormals();
    return this.mesh(g, o);
  }
  surface(o) {
    const vertices = [],
      faces = [],
      uv = [],
      { columns = 32, rows = 16, point } = o;
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= columns; i++) {
        const u = i / columns,
          v = j / rows,
          k = vertices.length;
        vertices.push(point(u, v));
        uv.push([u, v]);
        if (i && j) faces.push([k - columns - 2, k - columns - 1, k], [k - columns - 2, k, k - 1]);
      }
    return this.custom({ ...o, vertices, faces, uv });
  }
  slope(o) {
    const { width: w = 2, depth: d = 3, height: h = 1 } = o;
    return this.extrude({
      ...o,
      points: [
        [-d / 2, 0],
        [d / 2, 0],
        [d / 2, h],
      ],
      depth: w,
      rotation: [90, 0, 90],
    });
  }
}
