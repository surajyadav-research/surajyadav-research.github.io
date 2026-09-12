(function () {
  const storageKey = 'suraj-color-theme';
  const root = document.documentElement;
  const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');

  const savedTheme = () => {
    try {
      const value = localStorage.getItem(storageKey);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (_) {
      return null;
    }
  };

  const applyTheme = (theme, persist) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (persist) {
      try {
        localStorage.setItem(storageKey, theme);
      } catch (_) {
        // The theme still applies when storage is unavailable.
      }
    }
    window.dispatchEvent(new CustomEvent('site-theme-change', { detail: { theme } }));
  };

  applyTheme(savedTheme() || (systemPreference.matches ? 'dark' : 'light'), false);

  window.siteTheme = {
    current: () => root.dataset.theme,
    toggle: () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
      return nextTheme;
    }
  };

  const followSystemTheme = event => {
    if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light', false);
  };
  if (systemPreference.addEventListener) {
    systemPreference.addEventListener('change', followSystemTheme);
  } else {
    systemPreference.addListener(followSystemTheme);
  }
})();
