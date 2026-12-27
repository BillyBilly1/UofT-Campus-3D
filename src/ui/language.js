// Resolve the preference before drawing the first screen. Some file://
// browsers deny storage, but the switch still works for the current session.
const preference = 'uoft-campus-3d.language';
const globe = `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
  <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.25" ry="9.5"/><path d="M2.5 12h19"/>
</svg>`;
function preferredLanguage() {
  try {
    // Keep the previous language choice when upgrading an existing install.
    const saved = localStorage.getItem(preference) ?? localStorage.getItem('toronto-walk.language');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return /^zh\b/i.test(navigator.language) ? 'zh' : 'en';
}

export let language = 'en';
export const choose = (zh, en) => language === 'zh' ? zh : en;

export function initLanguage(render) {
  language = preferredLanguage();
  const buttons = document.querySelectorAll('[data-language]');
  function refresh() {
    document.documentElement.lang = choose('zh-CN', 'en');
    for (const button of buttons) {
      button.title = choose('切换到英语', 'Switch to Chinese');
      button.setAttribute('aria-label', button.title);
      const caption = button.querySelector('span');
      if (caption) caption.textContent = choose('中文', 'English');
    }
    render();
  }
  for (const button of buttons) {
    button.insertAdjacentHTML('afterbegin', globe);
    button.onclick = () => {
      language = choose('en', 'zh');
      try {
        localStorage.setItem(preference, language);
      } catch {}
      refresh();
    };
  }
  refresh();
}
