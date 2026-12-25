/* Runs before first paint to avoid a flash of the wrong theme or direction. */
(() => {
  const root = document.documentElement;
  let theme, lang;
  try {
    theme = localStorage.getItem('theme');
    lang = localStorage.getItem('lang');
  } catch { /* storage can be unavailable */ }
  root.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (lang === 'en') { root.lang = 'en'; root.dir = 'ltr'; }
  root.classList.add('js');
})();
