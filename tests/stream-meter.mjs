import { samePlane } from '../src/engine/streaming/panes.js';
// Passively time the existing entry points. No camera, rendering or
// simulation state is altered by these probes.
export function observe(District, view) {
  const t = () => performance.now();
  const log = [];
  let row, previous, previousWet, lastTime, lastX, lastY, treeX, treeY;
  window.streamStats = () => log.splice(0);
  function wrap(object, name, after) {
    const call = object[name];
    object[name] = function (...args) {
      const start = t(),
        result = call.apply(this, args);
      after.call(this, t() - start, result, ...args);
      return result;
    };
  }
  wrap(District.prototype, 'tick', function (ms, p) {
    row = { sim: ms, x: p[0], y: p[1], z: p[2], yaw: p[3], pitch: p[4] };
  });
  wrap(District.prototype, 'updateInstances', function (ms) {
    if (!row) return;
    row.instances = ms;
    row.rebin = this.lastUpdate.x !== lastX || this.lastUpdate.y !== lastY;
    row.treePass = this.lastTreeUpdate?.x !== treeX || this.lastTreeUpdate?.y !== treeY;
    lastX = this.lastUpdate.x;
    lastY = this.lastUpdate.y;
    treeX = this.lastTreeUpdate?.x;
    treeY = this.lastTreeUpdate?.y;
  });
  wrap(District.prototype, 'refresh', function (ms, result) {
    if (!row) return;
    row.schedule = ms;
    row.tasks = this.busy.size;
    row.loads = !!result;
    row.cells = this.cells.size;
  });
  wrap(view, 'draw', function (ms) {
    if (!row) return;
    const end = t();
    row.draw = ms;
    row.elapsed = end - lastTime;
    lastTime = end;
    const plane = this.wallPatch,
      pool = this.wetPatch;
    row.mirror = plane ? [plane.nx, plane.ny, plane.d] : null;
    row.sheen = pool?.d ?? null;
    row.change = !!plane !== !!previous || (!!plane && !samePlane(plane, previous));
    row.poolChange = !!pool !== !!previousWet || (!!pool && !samePlane(pool, previousWet));
    previous = plane;
    previousWet = pool;
    log.push(row);
    row = null;
  });
}
