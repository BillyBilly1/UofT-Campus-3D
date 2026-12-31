import { clamp, focal, field, solar } from '../../engine/photo/optics.js';

export const $ = (id) => document.getElementById(id);
export const time = (hour) => {
  const minutes = Math.round(hour * 60) % 1440;
  return [Math.floor(minutes / 60), minutes % 60].map((n) => String(n).padStart(2, '0')).join(':');
};
export const sizes = [
  [1920, 1080, '1080p'],
  [2048, 1152, '2K'],
  [2560, 1440, 'QHD'],
  [3840, 2160, '4K'],
  [7680, 4320, '8K'],
];
const paths = {
  lens: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM14 2l-5 8m11-4h-9m11 8-5-8m-7 16 5-8M4 18h9M2 10l5 8',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  sliders: 'M3 5h6m4 0h8M3 12h11m4 0h3M3 19h3m4 0h11M9 3h4v4H9ZM14 10h4v4h-4ZM6 17h4v4H6Z',
  export: 'M4 14v6h16v-6M12 3v12m-5-5 5 5 5-5',
  grid: 'M2 4h20v16H2ZM9 4v16m6-16v16M2 9h20M2 15h20',
  reset: 'M4 4v6h6M4 10a8.5 8.5 0 1 1 .5 6',
  close: 'M5 5l14 14M5 19 19 5',
  camera: 'M2 7h5l2-3h6l2 3h5v13H2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
};
export const icon = (key) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[key] + '"/></svg>';

export function controls(t, p, change) {
  const tabs = [
    ['lens', t('镜头', 'Lens')],
    ['sun', t('环境', 'World')],
    ['sliders', t('画质', 'Look')],
    ['export', t('输出', 'Output')],
  ];
  const values = [];
  $('tabs').innerHTML = tabs
    .map(([id, text], i) => `<button aria-controls="sheet${i}">${icon(id)}${text}</button>`)
    .join('');
  $('sheets').innerHTML = tabs.map((_, i) => `<div id="sheet${i}"></div>`).join('');
  const tab = (i) =>
    tabs.forEach((_, j) => {
      $('sheet' + j).hidden = i !== j;
      $('tabs').children[j].setAttribute('aria-pressed', String(i === j));
      $('sheets').scrollTop = 0;
    });
  Array.from($('tabs').children).forEach((b, i) => (b.onclick = () => tab(i)));
  tab(0);
  let sheet = $('sheet0');
  const append = (content) => sheet.insertAdjacentHTML('beforeend', content);
  const heading = (title) => append(`<h2>${title}</h2>`);
  const note = (text) => append(`<p>${text}</p>`);
  function range(key, name, min, max, step, unit = '', read = () => p[key], write = (x) => (p[key] = x)) {
    const digits = step < 0.1 ? 2 : step < 1 ? 1 : 0;
    append(`<div class="setting"><label for="${key}">${name}</label>
      <span class="value"><input id="${key}Value" type="number" aria-label="${name}" step="any" min="${min}" max="${max}">${unit}</span>
      <input id="${key}" type="range" min="${min}" max="${max}" step="${step}"></div>`);
    const slider = $(key),
      n = $(key + 'Value');
    if (key === 'hour') {
      n.type = 'time';
      n.min = '00:00';
      n.max = '23:59';
      n.step = 60;
    }
    const update = () => {
      if (key === 'focal') {
        if (!p.width || !p.height) return;
        min = focal({ ...p, fov: 100 });
        max = focal({ ...p, fov: 12 });
        slider.min = n.min = min;
        slider.max = n.max = max;
      }
      const x = read();
      slider.value = x;
      slider.style.setProperty('--progress', clamp(((x - min) / (max - min)) * 100, 0, 100) + '%');
      if (document.activeElement !== n) n.value = key === 'hour' ? time(x) : Number(x.toFixed(digits));
    };
    values.push(update);
    slider.oninput = () => {
      write(+slider.value);
      change();
    };
    n.onchange = () => {
      if (n.value && Number.isFinite(n.valueAsNumber)) {
        write(clamp(key === 'hour' ? n.valueAsNumber / 3600000 : n.valueAsNumber, min, max));
        change();
      }
      n.blur();
      update();
    };
    n.onblur = update;
    n.onkeydown = (e) => {
      if (e.key === 'Enter') n.blur();
    };
  }
  function select(key, name, options, numeric = false) {
    append(
      `<label class="select" for="${key}"><span>${name}</span><select id="${key}">${options
        .map(([value, label]) => `<option value="${value}">${label}</option>`)
        .join('')}</select></label>`,
    );
    values.push(() => ($(key).value = p[key]));
    $(key).onchange = () => {
      p[key] = numeric ? +$(key).value : $(key).value;
      change();
    };
  }
  heading(t('镜头与焦点', 'Optics'));
  range('fov', t('垂直视野', 'Vertical FOV'), 12, 100, 0.1, '°');
  range(
    'focal',
    t('等效焦距', 'Focal length'),
    0,
    100,
    0.1,
    'mm',
    () => focal(p),
    (mm) => (p.fov = clamp(field(p, mm), 12, 100)),
  );
  range('aperture', t('景深 · 光圈半径', 'Depth of field · radius'), 0, 80, 0.1, 'mm');
  range('focus', t('对焦距离', 'Focus distance'), 0.25, 240, 0.01, 'm');
  heading(t('相机角度', 'Orientation'));
  range('yaw', t('水平旋转', 'Yaw'), -180, 180, 0.1, '°');
  range('pitch', t('俯仰', 'Pitch'), -89, 89, 0.1, '°');
  range('roll', t('横滚', 'Roll'), -90, 90, 0.1, '°');
  note(
    t(
      '光圈半径为零时全景清晰。焦距按 36 mm 画幅宽度换算。',
      'Set radius to zero for deep focus. Focal length uses a 36 mm frame width.',
    ),
  );

  sheet = $('sheet1');
  heading(t('时刻与天气', 'Time & weather'));
  range('hour', t('当地时间', 'Local time'), 0, 24, 1 / 60);
  select('weather', t('天气', 'Weather'), [
    ['clear', t('晴天', 'Clear')],
    ['clouds', t('多云', 'Cloudy')],
    ['overcast', t('阴天', 'Overcast')],
    ['rain', t('雨天', 'Rain')],
    ['wet', t('雨后', 'After rain')],
    ['mist', t('雾天', 'Fog')],
  ]);
  heading(t('光源', 'Lighting'));
  range('sun', t('直射光', 'Direct light'), 0, 3, 0.01, '×');
  range('ambient', t('环境光', 'Ambient light'), 0, 3, 0.01, '×');
  append(`<button id="auto">${t('太阳跟随时间', 'Link sun to time')}</button>`);
  for (const [key, name, min, max] of [
    ['azimuth', t('方位角', 'Azimuth'), 0, 360],
    ['altitude', t('高度角', 'Elevation'), 1, 89],
  ]) {
    range(
      key,
      name,
      min,
      max,
      0.1,
      '°',
      () => p[key] ?? solar(p.hour)[key],
      (x) => {
        p.azimuth ??= solar(p.hour).azimuth;
        p.altitude ??= solar(p.hour).altitude;
        p[key] = x;
      },
    );
  }
  $('auto').onclick = () => {
    if (p.azimuth === null && p.altitude === null) Object.assign(p, solar(p.hour));
    else p.azimuth = p.altitude = null;
    change();
  };
  values.push(() => $('auto').setAttribute('aria-pressed', String(p.azimuth === null && p.altitude === null)));

  sheet = $('sheet2');
  heading(t('影调', 'Tone'));
  select('grade', t('色彩分级', 'Colour grade'), [
    ['film', t('电影', 'Film')],
    ['clean', t('自然', 'Natural')],
    ['chrome', t('冷调', 'Chrome')],
    ['mono', t('黑白', 'Monochrome')],
  ]);
  range('ev', t('曝光', 'Exposure'), -3, 3, 0.01, 'EV');
  range('kelvin', t('色温', 'Temperature'), 3000, 10000, 50, 'K');
  range('bloom', t('辉光', 'Bloom'), 0, 1.5, 0.01);
  range('ao', t('环境光遮蔽', 'Ambient occlusion'), 0, 1.9, 0.01);
  heading(t('阴影与反射', 'Shadows & reflections'));
  select(
    'shadow',
    t('阴影精度', 'Shadow map'),
    [2048, 4096, 8192].map((n) => [n, n + '²']),
    true,
  );
  range('softness', t('阴影柔度', 'Softness'), 0, 6, 0.01);
  range('distance', t('阴影距离', 'Shadow range'), 35, 200, 1, 'm');
  for (const [key, label] of [
    ['reflections', t('建筑玻璃', 'Glass')],
    ['water', t('积水与湿路', 'Water & wet streets')],
    ['metal', t('金属与漆面', 'Metal & lacquer')],
  ])
    select(
      key,
      label,
      [
        [0, t('仅环境', 'Sky only')],
        [0.5, t('标准', 'Standard')],
        [1, t('精细', 'Ultra')],
      ],
      true,
    );
  note(
    t(
      '玻璃与水面使用独立反射相机。预览会降低反射和阴影分辨率。',
      'Glass and water use separate cameras. Preview limits shadow and reflection resolution.',
    ),
  );

  sheet = $('sheet3');
  heading(t('原始图像', 'Original image'));
  append(`<div id="sizes">${sizes.map(([w, h, name]) => `<button><b>${name}</b>${w} × ${h}</button>`).join('')}
    <button><b>${t('自定义', 'Custom')}</b>PNG</button></div>
    <div id="custom"><input id="width" type="number" min="64" max="12288" aria-label="${t('宽度', 'Width')}">×
    <input id="height" type="number" min="64" max="12288" aria-label="${t('高度', 'Height')}"></div>
    <p id="bounds">${t('每边 64 至 12,288 px，最多 4000 万像素。', '64–12,288 px per side. 40 MP maximum.')}</p>`);
  let custom = false;
  const valid = () =>
    [p.width, p.height].every((n) => Number.isInteger(n) && n >= 64 && n <= 12288) && p.width * p.height <= 40000000;
  Array.from($('sizes').children).forEach(
    (b, i) =>
      (b.onclick = () => {
        custom = i === sizes.length;
        if (!custom) [p.width, p.height] = sizes[i];
        change();
        if (custom) $('width').select();
      }),
  );
  for (const key of ['width', 'height'])
    $(key).oninput = () => {
      p[key] = +$(key).value;
      change();
    };
  values.push(() => {
    $('custom').hidden = !custom;
    $('bounds').classList.toggle('invalid', !valid());
    for (const k of ['width', 'height']) if (document.activeElement !== $(k)) $(k).value = p[k];
    Array.from($('sizes').children).forEach((b, i) =>
      b.setAttribute(
        'aria-pressed',
        String(custom ? i === sizes.length : sizes[i]?.[0] === p.width && sizes[i]?.[1] === p.height),
      ),
    );
  });
  heading(t('离线渲染', 'Offline render'));
  select(
    'samples',
    t('抗锯齿 · 累积', 'AA · samples'),
    [4, 8, 12, 24, 48].map((n) => [n, n + ' × 4× MSAA']),
    true,
  );
  note(
    t(
      '每次采样都会重新计算镜头光线。较大的光圈适合使用 24 或 48 次采样。',
      'Each sample uses a different lens ray. Use 24 or 48 samples for wide apertures.',
    ),
  );
  note(t('无损 PNG · 不含界面和辅助线。', 'Lossless PNG · No interface or guides.'));
  return {
    sync: () => {
      values.forEach((update) => update());
    },
    valid,
    tab,
    reset: () => {
      custom = false;
    },
  };
}
