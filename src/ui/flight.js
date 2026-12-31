import { Airspace, Flight, handoff } from '../simulation/flight.js';
import { FlightRig, flightZoom } from '../engine/renderer/flight-rig.js';
import { FlightGround } from '../engine/renderer/flight-ground.js';
import { choose } from './language.js';
import { distance, t } from './messages.js';

const $ = (id) => document.getElementById(id);
const two = (n) => String(Math.floor(n)).padStart(2, '0');
const spaces = new WeakMap();
let rig, ground;

function write(id, text) {
  const el = $(id);
  if (el.textContent !== text) el.textContent = text;
}

export function launch(district, view) {
  if (!spaces.has(district)) {
    const positions = view.city.outline?.geometry.attributes.position.array ?? [];
    spaces.set(district, new Airspace(district, positions));
  }
  const space = spaces.get(district);
  // The skyline may have been re-created after a round trip to the other district.
  if (view.city.outline) space.positions = view.city.outline.geometry.attributes.position.array;
  const site = space.launchSite(district.w.player);
  if (!site) return null;
  rig ??= new FlightRig();
  ground ??= new FlightGround(view);
  ground.attach(view.city, district);
  district.w.stop();
  return new DroneView(space, site, view.city);
}

export class DroneView extends Flight {
  constructor(space, site, city) {
    super(space, site);
    this.city = city;
    this.showMode('launch');
  }

  showMode(mode) {
    const on = !!mode;
    const hud = $('hud'), button = $('drone');
    if (on) hud.dataset.flight = mode;
    else delete hud.dataset.flight;
    button.dataset.label = on ? 'land' : 'drone';
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', (button.title = t(button.dataset.label)));
    $('launch').hidden = mode !== 'launch';
    $('instruments').hidden = mode !== 'fly';
    if (mode === 'launch') this.launchStatus(false);
    else rig.remove();
  }

  launchStatus(paused) {
    // The normal flight warning is inside the still-hidden instruments.
    const label = $('launch').querySelector('span');
    const key = paused ? 'flightPaused' : 'launch';
    if (label.dataset.text !== key) {
      label.dataset.text = key;
      label.textContent = t(key);
    }
  }

  skip() {
    this.lift(handoff);
  }

  end() {
    ground.mesh.removeFromParent();
    this.city.dirty = true;
    this.showMode(null);
  }

  frame(view, district, state, seconds, mask, paused) {
    if (!paused) this.update(seconds, mask);
    if (this.launching) {
      this.launchStatus(paused);
      const pose = rig.stage(view, district, this, state);
      this.zoom = rig.zoom;
      return pose;
    }
    if ($('hud').dataset.flight !== 'fly') {
      this.showMode('fly');
      view.frame = 0;
    }
    this.zoom = view.zoom ? 2 : flightZoom - this.speed / 1450;
    this.telemetry(paused);
    return this.camera();
  }

  telemetry(paused) {
    const { position, site: { pad } } = this;
    const clock = new Date();
    write('localClock', [clock.getHours(), clock.getMinutes(), clock.getSeconds()].map(two).join(':'));
    const heading = ((Math.round(90 - this.yaw) % 360) + 360) % 360;
    const i = Math.round(heading / 45) % 8;
    const dir = choose(['北','东北','东','东南','南','西南','西','西北'], ['N','NE','E','SE','S','SW','W','NW'])[i];
    write('bearing', dir + ' ' + String(heading).padStart(3, '0') + '°');
    write('airspeed', this.speed.toFixed(0));
    write('altitude', distance((position.z - pad.z).toFixed(1)));
    write('homeDistance', distance(Math.round(Math.hypot(position.x - pad.x, position.y - pad.y))));
    const elapsed = this.timer;
    write('airTime', two(elapsed / 60) + ':' + two(elapsed % 60));
    write('warning', paused ? t('flightPaused') : this.warning ? t(this.warning) : '');
    $('instruments').style.setProperty('--speed', this.speed / 88);
    $('bank').style.transform = 'rotate(' + this.roll + 'rad)';
  }
}
