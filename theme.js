(function () {
  const storageKey = 'suraj-color-theme';
  const root = document.documentElement;
  const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');

  const cookieTheme = () => {
    const match = document.cookie.match(/(?:^|; )suraj-color-theme=(light|dark)(?:;|$)/);
    return match ? match[1] : null;
  };

  const savedTheme = () => {
    try {
      const value = localStorage.getItem(storageKey);
      if (value === 'light' || value === 'dark') return value;
    } catch (_) {
      // Fall through to the cookie when storage is unavailable.
    }
    return cookieTheme();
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
      document.cookie = `${storageKey}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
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
