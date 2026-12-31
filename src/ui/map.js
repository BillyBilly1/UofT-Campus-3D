import {east,north} from '../simulation/spadina-origin.js';
import {StreetGuide} from '../simulation/chinatown/guide.js';
const markets=new WeakMap();
function marketSheet(sim) {
  if(!markets.has(sim)) {
    const boxes=sim.boxes.slice(0,sim.fixed).filter(b=>b.bottom<north+112 && b.left<east+259)
      .map(b=>({left:b.left-east,right:b.right-east,bottom:b.bottom-north,top:b.top-north}));
    markets.set(sim,dundasMap(new StreetGuide(boxes).raster()));
  }
  return markets.get(sim);
}
import { drawAnnex, drawKensington } from './spadina-map.js';
import {drawYonge} from './yonge-map.js';
import { junctions, walmer } from '../simulation/campus/bloor-road.js';
import { drawAxis } from './axis-map.js';
import { dundasMap, drawDundas } from './dundas-map.js';
import { districts, labelsFor, matches, normalize, placeName } from './places.js';
import { distance, matchCount, t } from './messages.js';

const streets = [
  [-5, 34, '士巴丹拿大道 · Spadina Ave', true],
  [-5, -51, '士巴丹拿大道 · Spadina Ave', true],
  [80, -5.4, '登打士西街 · Dundas St W', false],
  [153, -51, '休伦街 · Huron St', true],
  [-5, -167, '士巴丹拿大道 · Spadina Ave', true],
  [-5, -358, '士巴丹拿大道 · Spadina Ave', true],
  [-93, -347, '卡梅伦街 · Cameron St', true],
  [70, -133, '格兰奇大道 · Grange Ave', false],
  [66, -243, '沙利文街 · Sullivan St', false],
  [70, -338, '菲比街 · Phoebe St', false],
  [69, -413, '布尔沃街 · Bulwer St', false],
  [-59, -491, '皇后西街 · Queen St W', false],
];
const floors = { M160: false, M161: true, M166: true, M167: false };
const $ = (id) => document.getElementById(id);

export function createMap(begin, teleport) {
  const canvas = $('plan'),
    ctx = canvas.getContext('2d');
  const family = getComputedStyle(document.body).fontFamily;
  const streetFont = `600 11px ${family}`;
  const goal = $('goal'),
    message = $('length'),
    go = $('go');
  let district, route, start, drag, zoom, focus, scale, width, height, roadSheet, bearing, available;
  const targets = [];
  let landmarks, selection, firstClick, status;
  const hit = (x, y) => targets.find(({ a, b, w, h }) => Math.abs(x - a) <= w && Math.abs(y - b) <= h)?.item;
  function scaleBar() {
    const max = width > 540 ? 115 : 64;
    const unit = [500, 200, 100, 50, 20, 10, 5, 2, 1].find((n) => n * scale <= max) ?? 1;
    const span = unit * scale;
    ctx.save();
    ctx.translate(18, height - 17);
    ctx.font = streetFont;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fffefbea';
    ctx.beginPath();
    ctx.roundRect(-8, -27, Math.max(ctx.measureText(distance(unit)).width, span) + 16, 36, 6);
    ctx.fill();
    ctx.fillStyle = ctx.strokeStyle = '#234348';
    ctx.fillText(distance(unit), 0, -12);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(0, 0);
    ctx.lineTo(span, 0);
    ctx.lineTo(span, -5);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
  function facing() {
    ctx.save();
    ctx.translate(...point(...start));
    ctx.rotate((-bearing * Math.PI) / 180);
    ctx.fillStyle = 'rgba(6,116,123,.19)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 30, -0.56, 0.56);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-6, 8);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-6, -8);
    ctx.closePath();
    ctx.fillStyle = '#00656b';
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  }

  function point(x, y) {
    return [width / 2 + (x - focus.x) * scale, height / 2 - (y - focus.y) * scale];
  }
  function world(x, y) {
    return [focus.x + (x - width / 2) / scale, focus.y - (y - height / 2) / scale];
  }
  function marker(x, y, shade) {
    ctx.beginPath();
    ctx.arc(...point(x, y), 6, 0, Math.PI * 2);
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  function draw() {
    if (!district?.layers || !canvas.clientWidth) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    scale =
      (district.campus ? Math.min(width / 2390, height / 1250) : Math.min((width - 48) / 245, (height - 32) / 162)) *
      zoom;
    ctx.scale(ratio, ratio);
    ctx.fillStyle = '#ede9df';
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(...point(0, 0));
    ctx.scale(scale, -scale);
    if (!district.campus) drawDundas(ctx, roadSheet, scale);
    else {
      const palette = ['#d4e2c9', '#bbb9af', '#fffef7', '#ded6c7', '#abc793'];
      district.layers.forEach((path, i) => {
        ctx.fillStyle = palette[i];
        ctx.fill(path, 'evenodd');
        if (i === 2) {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 0.7 / scale;
          ctx.stroke(path);
        }
      });
      drawAxis(ctx);
      drawYonge(ctx);
      for (const {x,y,north,south,r,length,southLength} of junctions) {
        if(north==='Walmer Rd') {
          ctx.beginPath();
          ctx.moveTo(x,y-southLength);
          for(const [a,b]of walmer)ctx.lineTo(a,b);
          ctx.lineJoin='round';
          for(const [w,c]of [[2*r+2.8,'#fffef7'],[2*r,'#b2afa6']]){
            ctx.lineWidth=w;
            ctx.strokeStyle=c;
            ctx.stroke();
          }
          continue;
        }
        const u=y+(north?length:0),v=y-(south?southLength:0);
        ctx.fillStyle='#fffef7';
        ctx.fillRect(x-r-1.4,v,2*r+2.8,u-v);
        ctx.fillStyle='#b2afa6';
        ctx.fillRect(x-r,v,2*r,u-v);
      }
      drawAnnex(ctx);
      ctx.save();
      ctx.translate(east,north);
      drawDundas(ctx,roadSheet,scale);
      ctx.restore();
      drawKensington(ctx);
      if (district.meta.bloor?.length) {
        ctx.beginPath();
        for (const [x, y] of district.meta.bloor) ctx.lineTo(x, y);
        ctx.lineJoin = 'round';
        for (const [w, c] of [
          [21.5, '#fffef7'],
          [14.26, '#b2afa6'],
          [0.25, '#f8e1a1'],
        ]) {
          ctx.lineWidth = w;
          ctx.strokeStyle = c;
          ctx.stroke();
        }
      }
    }
    ctx.restore();
    ctx.lineJoin = 'round';
    if (route) {
      ctx.beginPath();
      ctx.moveTo(...point(...start));
      const points = route.points;
      for (let i = 0; i < points.length; i += 3) ctx.lineTo(...point(points[i], points[i + 1]));
      ctx.lineWidth = 7;
      ctx.strokeStyle = 'white';
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#107077';
      ctx.stroke();
      marker(...points.slice(-3, -1), '#c74228');
    }
    targets.length = 0;
    const occupied = [[35, 74, 23, 62], [73, height - 26, 68, 22]];
    const fits = (a, b, w, h) => a > w && b > h && a < width - w && b < height - h &&
      !occupied.some(([u, v, r, s]) => Math.abs(u - a) < w + r && Math.abs(v - b) < h + s);
    occupied.push([...point(...start), 15, 15]);
    if (route) {
      // Reserve the route so neither place names nor street labels cover it.
      const path = route.points;
      for (let i = 3; i < path.length; i += 3) {
        const [x, y] = point(path[i - 3], path[i - 2]);
        const [u, v] = point(path[i], path[i + 1]);
        occupied.push([(x + u) / 2, (y + v) / 2, Math.abs(x - u) / 2 + 3, Math.abs(y - v) / 2 + 3]);
      }
      const [a, b] = point(...route.points.slice(-3, -1));
      occupied.push([a, b, 10, 10]);
      targets.push({ a, b, w: 9, h: 9, item: selection });
    }
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#faf8f2';
    ctx.lineWidth = 3.5;
    {
      ctx.font = streetFont;
      for (const [x, y, names, vertical] of streets) {
        const title = placeName(names);
        const [a, b] = district.campus ? point(x+east,y+north) : point(x,y);
        const extent = ctx.measureText(title).width / 2 + 6;
        if (vertical && extent > scale * 32) continue;
        const bounds = vertical ? [a, b, 10, extent] : [a, b, extent, 10];
        if (!fits(...bounds)) continue;
        occupied.push(bounds);
        ctx.save();
        ctx.translate(a, b);
        if (vertical) ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#d9d7d0';
        ctx.fillRect(-extent, -8, 2 * extent, 16);
        ctx.fillStyle = '#605e57';
        ctx.fillText(title, 0, 4);
        ctx.restore();
      }
    }
    const shown = new Set();
    function label(item, a, b, minor) {
      const title = placeName(item.title);
      ctx.font = minor ? `600 12px ${family}` : `650 13px ${family}`;
      const w = ctx.measureText(title).width / 2 + 5, h = 11;
      if (!district.campus && !minor && scale < 2.3 && Math.abs(item.cy) < 30) {
        // Keep shop captions clear of the tracks on narrow screens.
        b -= Math.sign(item.cy) * Math.max(0, 36 - scale * Math.abs(item.cy + 5.4));
      }
      if (!fits(a, b, w, h)) return false;
      occupied.push([a, b, w, h]);
      targets.push({ a, b, w, h, item });
      ctx.fillStyle = minor ? '#45645e' : '#25454b';
      ctx.strokeText(title, a, b + 4);
      ctx.fillText(title, a, b + 4);
      shown.add(title);
      return true;
    }
    // When the long north–south route is fitted, the line itself
    // occupies most on-street label anchors. Keep a readable western
    // margin for the main junctions and link each back to its stop.
    if (district.campus && route && scale<.55) {
      for (const id of [539,529,607,612,585,598,537]) {
        const item=available[id-1];
        if (!item) continue;
        const [u,v]=point(item.x,item.y);
        if(u<24||u>width-24||v<14||v>height-14)continue;
        ctx.font='600 12px '+family;
        const w=ctx.measureText(placeName(item.title)).width*.5;
        const x=u-56-w;
        if(!label(item,x,v,true))continue;
        ctx.save();
        ctx.strokeStyle='#698886';
        ctx.lineWidth=1;
        ctx.beginPath();
        ctx.moveTo(x+w+5,v);
        ctx.lineTo(u-9,v);
        ctx.stroke();
        ctx.restore();
      }
    }
    for (const item of landmarks)
      if(!shown.has(placeName(item.title)))label(item, ...point(item.cx, item.cy), false);
    if (zoom > 1.23) {
      for (const item of available) {
        const [a, b] = point(item.x, item.y);
        if (!shown.has(placeName(item.title)) && label(item, a, b, true)) continue;
        if (zoom < 2.5 || !fits(a, b, 8, 8)) continue;
        occupied.push([a, b, 8, 8]);
        targets.push({ a, b, w: 8, h: 8, item });
        ctx.beginPath();
        ctx.arc(a, b, 3.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#427471';
        ctx.fill();
      }
    }
    facing();
    scaleBar();
  }
  function resetView() {
    zoom = 1;
    focus = district.campus ? { x: 544, y: 148 } : { x: 86.5, y: -9 };
    if (!district.campus && start && (start[1]<-70 || start[0]<-34)) focus={x:start[0],y:start[1]};
    if (district.campus && start && (start[1]<-420 || start[1]>665 || start[0]>1440)) {
      zoom = 2.2;
      focus = { x:start[0], y:start[1] };
    }
  }
  function showStatus() {
    if (route) {
      const name = selection.title ? placeName(selection.title) + ' · ' : '';
      message.textContent = name + distance(Math.round(route.length));
    } else {
      message.textContent = typeof status === 'number' ? matchCount(status) : status ? t(status) : '';
    }
  }
  function clearRoute(reason) {
    selection = route = firstClick = null;
    go.disabled = true;
    status = reason;
    showStatus();
    draw();
  }
  // A search can span both ends of the city. When it leaves the current
  // view, include every bend and the start marker. Pointer selection keeps
  // its screen position for a second click.
  function includeRoute(points) {
    if (!district.campus || !scale || width<84 || height<84) return;
    let l=start[0], r=l, b=start[1], t=b;
    for(let i=0; i<points.length; i+=3) {
      l=Math.min(l,points[i]); r=Math.max(r,points[i]);
      b=Math.min(b,points[i+1]); t=Math.max(t,points[i+1]);
    }
    const [x,y]=point(l,t),[u,v]=point(r,b);
    if(x>26 && y>26 && u<width-26 && v<height-26)return;
    focus={x:(l+r)*.5,y:(t+b)*.5};
    zoom=Math.min(zoom, (width-68)/Math.max(1,r-l)*zoom/scale,
      (height-68)/Math.max(1,t-b)*zoom/scale);
  }
  function plan(item, search=false) {
    const { x, y, code } = item;
    if (!district.campus) {
      const { left, bottom, width, height, scale } = district.layers;
      if (x < left || y < bottom || x > left + (width - 1) / scale || y > bottom + (height - 1) / scale)
        return clearRoute('outside');
    }
    selection = item;
    route = district.plan(x, y, district.campus ? floors[code] : undefined);
    if(search&&route)includeRoute(route.points);
    go.disabled = !route;
    status = route ? null : 'noRoute';
    showStatus();
    draw();
  }
  goal.oninput = () => {
    if (!district) return;
    firstClick = null;
    const input = normalize(goal.value);
    if (!input) return clearRoute();
    const exact = ({ title }) =>
      normalize(title) === input || title.split(' · ').some((name) => normalize(name) === input);
    const stop = landmarks.find(exact) ?? available.find(exact);
    if (stop) return plan(stop,true);
    const found = matches(available, input);
    if (found.length === 1) return plan(found[0],true);
    const named = matches(landmarks, input);
    if (named.length === 1) return plan(named[0],true);
    const count = found.length || named.length;
    clearRoute(count || 'noPlaces');
  };
  $('locate').onclick = () => {
    zoom = district.campus ? 6 : 2.9;
    focus = { x: start[0], y: start[1] };
    draw();
  };
  $('mapIn').onclick = () => {
    zoom = Math.min(18, zoom * 1.56);
    draw();
  };
  $('mapOut').onclick = () => {
    zoom = Math.max(district.campus ? .30 : .20, zoom / 1.56);
    draw();
  };
  canvas.onwheel = (event) => {
    event.preventDefault();
    const x = event.offsetX,
      y = event.offsetY;
    const [a, b] = world(x, y);
    const next = Math.min(18, Math.max(district.campus ? .30 : .20, zoom * Math.exp(-event.deltaY * 0.002)));
    focus.x = a - ((a - focus.x) * zoom) / next;
    focus.y = b - ((b - focus.y) * zoom) / next;
    zoom = next;
    draw();
  };
  canvas.onpointerdown = (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, focus: { ...focus } };
  };
  canvas.onpointermove = (event) => {
    if (!drag) {
      const item = hit(event.offsetX, event.offsetY);
      canvas.title = item?.title ? placeName(item.title) : '';
      canvas.style.cursor = item ? 'pointer' : 'crosshair';
      return;
    }
    if (event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x,
      dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    firstClick = null;
    focus = { x: drag.focus.x - dx / scale, y: drag.focus.y + dy / scale };
    draw();
  };
  canvas.onpointercancel = () => {
    drag = firstClick = null;
  };
  canvas.onpointerup = (event) => {
    if (drag?.id === event.pointerId && drag.moved) drag = null;
  };
  canvas.onclick = (event) => {
    if (!drag || drag.moved) return;
    drag = null;
    // Planning draws a marker and can displace a nearby label. Keep the
    // original hit across the browser's click, click, dblclick sequence.
    if (event.detail === 2) return;
    const { offsetX: a, offsetY: b } = event;
    const [x, y] = world(a, b);
    const item = hit(a, b) ?? { x, y };
    goal.value = item.code ?? '';
    plan(item);
    firstClick = selection;
  };
  canvas.ondblclick = (event) => {
    event.preventDefault();
    if (firstClick && (firstClick.code || route))
      teleport({ ...firstClick, title: firstClick.title ?? districts[district.zone] });
    firstClick = null;
  };
  go.onclick = () => {
    if (route) {
      district.w.follow();
      begin();
    }
  };
  $('resetMap').onclick = () => {
    resetView();
    draw();
  };
  // Rebuild just the labels. Planning again would change the preview and
  // opening the map again would reset the user's zoom and position.
  function translate() {
    if (!district) return;
    canvas.title = '';
    $('destinations').replaceChildren(
      ...available.map(({ code, title }) => new Option(placeName(title), code)),
      ...landmarks.filter((item) => !item.code).map(({ title }) => new Option(placeName(title))),
    );
    if (selection?.title && selection.title.split(' · ').includes(goal.value))
      goal.value = placeName(selection.title);
    showStatus();
    draw();
    // Canvas labels and their hit boxes need remeasuring after a font swap.
    if (document.fonts.status === 'loading') document.fonts.ready.then(draw);
  }
  return {
    translate,
    show(area, state, places) {
      district = area;
      bearing = state[3];
      roadSheet = district.campus ? marketSheet(district.w.sim) : dundasMap(district.layers);
      available = places;
      landmarks = labelsFor(district.zone, places);
      start = [state[0], state[1]];
      route = drag = selection = firstClick = status = null;
      goal.value = '';
      go.disabled = true;
      resetView();
      translate();
      canvas.focus({ preventScroll: true });
    },
    close() {
      district = null;
      roadSheet = null;
      targets.length = 0;
      $('destinations').replaceChildren();
      goal.value = message.textContent = canvas.title = '';
    },
    draw,
  };
}
