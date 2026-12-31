export async function exercise() {
  const el = (id) => document.getElementById(id);
  const canvas = el('street'),
    info = canvas.dataset;
  const key = (code) => {
    for (const type of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true }));
  };
  const check = (value, message) => {
    if (!value) throw Error(message);
  };
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  async function until(test, label) {
    for (let i = 0; i < 400; i++) {
      if (test()) return;
      if (!el('retry').hidden) throw Error(el('status').textContent);
      await delay(100);
    }
    throw Error(label);
  }
  const travel = async (code, zone) => {
    key(code);
    await until(() => info.ready === 'true' && info.zone === zone, 'Zone ' + zone);
    await delay(150);
  };
  const result = { backend: info.backend };
  check(!el('hud').hidden, 'Missing overlay');
  key('KeyI');
  check(el('hud').hidden, 'HUD toggle');
  key('KeyI');
  key('KeyF');
  result.list = el('stops').querySelectorAll('button').length;
  check(result.list === window.Toronto.Campus.stops.length, 'Places');
  el('filter').value = 'M91';
  el('filter').dispatchEvent(new Event('input'));
  check(el('stops').children.length === 1, 'Filter');
  el('panel').close();
  await delay(100);
  key('KeyM');
  await until(() => el('panel').open, 'Map');
  el('goal').value = '91';
  el('goal').dispatchEvent(new Event('input'));
  result.route = el('length').textContent;
  check(!el('go').disabled, 'Map route ' + result.route);
  el('go').click();
  await delay(400);
  check(!el('panel').open, 'Start route');
  key('KeyW');
  key('KeyT');
  result.night = el('light').textContent;
  key('KeyL');
  result.sunset = el('light').textContent;
  key('KeyL');
  key('KeyT');
  key('KeyP');
  key('KeyP');
  key('KeyZ');
  key('KeyZ');
  key('Slash');
  check(el('panel').open, 'Help');
  result.initial = el('quality').textContent;
  for (let j = 0; j < 3; j++) el('quality').click();
  check(result.initial === el('quality').textContent, 'Quality');
  const reflected = el('mirror').textContent;
  el('mirror').click();
  check(reflected !== el('mirror').textContent, 'Reflections');
  el('mirror').click();
  el('panel').close();
  await delay(150);
  await travel('KeyB', 'Campus');
  result.campus = info.location;
  await travel('Tab', 'Chinatown');
  check(!el('map').hidden, 'Missing neighbourhood map');
  key('KeyM');
  await until(() => el('panel').open, 'Chinatown map');
  el('goal').value = 'M35';
  el('goal').dispatchEvent(new Event('input'));
  result.dundasRoute = el('length').textContent;
  check(!el('go').disabled, 'Dundas route ' + result.dundasRoute);
  el('locate').click();
  el('mapOut').click();
  el('mapIn').click();
  el('resetMap').click();
  const from = info.location.split(',').map(Number);
  el('go').click();
  await delay(1300);
  const end = info.location.split(',').map(Number);
  result.dundasDistance = +Math.hypot(from[0] - end[0], from[1] - end[1]).toFixed(2);
  check(!el('panel').open && result.dundasDistance > 0.25, 'Cross-street walk');
  key('KeyW');
  await travel('KeyV', 'Chinatown');
  result.tram = info.location;
  await travel('KeyG', 'Chinatown');
  result.tour = info.location;
  await travel('Tab', 'Campus');
  result.return = info.location;
  check(!el('map').hidden && el('retry').hidden, 'Return to campus');
  return result;
}
