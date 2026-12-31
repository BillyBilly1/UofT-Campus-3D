import { stationRoute } from './campus/museum-guide.js';
import { aboveStand, upperFloor, stackedFlight } from './campus/grandstand.js';
import { indexBarriers } from './barriers.js';
import { World as Campus } from './campus/world.js';
import { World as Chinatown } from './chinatown/world.js';
import { Player as Student } from './campus/player.js';
import { Player as Visitor } from './chinatown/player.js';
import { list as college, locationsLanding } from './campus/locations.js';
import { list as shops, landing } from './chinatown/locations.js';
import { blocked as onCampus } from './campus/scene.js';
import { blocked as downtown, surface as curb } from './chinatown/scene.js';
import { surface } from './campus/grade.js';
import { routePhase } from './campus/mobility.js';
import { StreetGuide } from './chinatown/guide.js';
import { Guide, Route } from './campus/trail-guide.js';
import { load } from './campus/trail-grade.js';
import { V, clamp } from '../engine/geometry/math.js';
import { supply } from '../engine/geometry/input.js';

const keys = [13, 1, 0, 2, 123, 124, 126, 125];
export class Controller {
  // Keep the pose in simulation precision until Three builds view-space
  // transforms. At the edges of campus float32 already quantizes each step.
  state = new Float64Array(11);
  constructor(zone) {
    this.campus = zone === 'Campus';
    this.sim = this.campus ? new Campus() : new Chinatown();
    this.Player = this.campus ? Student : Visitor;
    this.player = new this.Player();
    this.transforms = new Float32Array(this.sim.traffic.transforms.length * 16);
    if (this.campus) this.guide = new Guide();
    this.preview = new Route();
  }
  colliders(floats) {
    const { sim } = this;
    sim.boxes = [];
    for (let i = 0; i < floats.length; i += 4)
      sim.boxes.push({ left: floats[i], bottom: floats[i + 1], right: floats[i + 2], top: floats[i + 3] });
    sim.fixed = sim.boxes.length;
    indexBarriers(sim.boxes, sim.fixed);
    if (!this.campus) this.guide = new StreetGuide(sim.boxes);
  }
  install(raw, paths) {
    supply(paths ? 'paths.gz' : 'guide.gz', new Uint8Array(raw));
    if (paths) load('', true);
    else this.guide.open('', this.sim.boxes, this.sim.fixed);
  }
  plan(x, y, targetUpper) {
    const { p } = this.player;
    const from = new V(p.x, p.y),
      to = new V(x, y);
    if (this.campus && p.floor > 2.4 && p.x > 818 && p.x < 858 && p.y > -65 && p.y < 80) from.upper = to.upper = true;
    if (this.campus && upperFloor(p.x, p.y, p.floor)) {
      from.upper = true;
      // Deliberate click on an aisle while above ground stays upstairs.
      // Click outside the stands to descend by a field-side stair.
      if (aboveStand(x, y) || stackedFlight(x, y)) to.upper = true;
    }
    // A named stop selects the intended surface at both stacked
    // locations. A free map click stays on the current floor.
    if (this.campus && targetUpper !== undefined) to.upper = targetUpper;
    const station = this.campus ? stationRoute(this.guide, this.preview, p, from, to) : null;
    if (!(station ?? this.guide.path(from, to, this.preview))) {
      this.preview.reset();
      return 0;
    }
    return this.preview.points.length;
  }
  polyline() {
    return Float32Array.from(this.preview.points.flatMap((p) => [p.x, p.y, p.z]));
  }
  routeLength() {
    return this.preview.length;
  }
  stop() {
    this.player.guided = this.player.tramWalk = false;
    this.player.itinerary?.reset();
  }
  follow() {
    if (!this.preview?.active()) return;
    this.stop();
    this.player.stand(this.player.standingEye);
    this.player.itinerary = this.preview;
    this.preview = new Route();
  }
  jump(index) {
    const stop = (this.campus ? college : shops)[index];
    return stop ? this.land(stop.pose, stop.eye, true) : 0;
  }
  jumpToPreview() {
    if (!this.preview.active()) return 0;
    // The guide keeps the selected level on the route node. The 2D map
    // polyline alone cannot distinguish the bridge and grandstand decks.
    const { x, y, upper, floor: target } = this.preview.points.at(-1);
    const floor = this.campus ? surface(x, y, upper ? 4.5 : target) : undefined;
    return this.land({ x, y, floor, yaw: this.player.p.yaw, pitch: 0 });
  }
  land(pose, eye, preset = false) {
    const { sim } = this;
    sim.update(0, pose);
    const point = (this.campus ? locationsLanding : landing)(pose, sim.boxes, sim.fixed, sim.traffic);
    // Only a surveyed preset may fall back to its original clear pose.
    if (!point && (!preset || (this.campus ? onCampus : downtown)(pose.x, pose.y, sim.boxes, pose.floor))) return 0;
    this.preview.reset();
    this.player = new this.Player();
    this.player.jump({ ...(point ?? pose) }, eye);
    return 1;
  }
  mode(action) {
    let p = this.player,
      sim = this.sim;
    p.keys.clear();
    p.itinerary?.reset();
    if (action === 1 || (action === 2 && this.campus)) {
      if (action === 1) p.toggleRoute();
      else p.campusWalk();
      if (p.guided) {
        if (this.campus) {
          sim.traffic = new sim.traffic.constructor();
          sim.update(0, p.p);
        } else p.startTour(sim);
        if (action === 1) p.z = p.eye + (this.campus ? surface : curb)(p.p.x, p.p.y);
      }
    } else if (action === 3) p.visitTram(sim);
    else if (action === 4) p.inspect();
    else this.stop();
  }
  look(yaw, pitch) {
    this.player.turn(yaw, pitch);
  }
  matrices() {
    return this.transforms;
  }
  step(dt = 0, mask = 0, paused = false) {
    const { sim, player: p, state: s } = this;
    if (mask & 15) this.stop();
    for (let i = 0; i < keys.length; i++)
      if (mask & (1 << i)) p.keys.add(keys[i]);
      else p.keys.delete(keys[i]);
    p.fast = !!(mask & 256);
    dt = clamp(dt, 0, 0.15);
    const n = Math.max(1, Math.ceil(dt / 0.03334));
    for (let i = 0; i < n; i++) {
      if (!paused) sim.update(dt / n, p.p);
      p.advance(dt / n, sim.boxes, sim.traffic.seconds);
    }
    // At Dundas a stopped streetcar can occupy a marked crossing for an
    // entire signal cycle. After a short wait route around its *current*
    // position without modifying the persistent map or player position.
    if (!this.campus && p.itinerary?.active() && p.itinerary.waiting > 1.3 && sim.boxes.length > sim.fixed) {
      const goal = p.itinerary.points.at(-1),
        alternate = new Route();
      if (
        !downtown(goal.x, goal.y, sim.boxes) &&
        this.guide.path(new V(p.p.x, p.p.y), goal, alternate, 0.45, sim.boxes.slice(sim.fixed))
      ) {
        p.itinerary = alternate;
      } else {
        p.itinerary.waiting = 0;
      }
    }
    let t = sim.traffic,
      k = 0;
    for (let m of sim.matrices)
      for (let v of m.columns) {
        this.transforms[k++] = v.x;
        this.transforms[k++] = v.y;
        this.transforms[k++] = v.z;
        this.transforms[k++] = v.w;
      }
    s[0] = p.p.x;
    s[1] = p.p.y;
    s[2] = p.z + p.bob * Math.sin(p.phase);
    s[3] = p.p.yaw;
    s[4] = p.p.pitch;
    s[5] = t.seconds;
    s[6] = Number(p.guided);
    s[7] = p.itinerary?.active() ? Math.max(0.01, p.itinerary.length - p.itinerary.travel) : 0;
    s[8] = this.campus ? routePhase(t.seconds) : t.signal(0);
    s[9] = this.campus ? routePhase(t.seconds + 9.5) : t.signal(1);
    s[10] = Number(p.inspecting);
    return s;
  }
}
