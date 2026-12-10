/* Loaded in the head so the stored appearance is applied before first paint. */
(() => {
  const storageKey = 'neeraj-portfolio-theme';
  const allowed = ['dark', 'mid', 'light'];
  let theme = 'mid';
  try {
    const stored = localStorage.getItem(storageKey);
    if (allowed.includes(stored)) theme = stored;
  } catch (_) {
    // The selector still works for this visit when storage is unavailable.
  }
  document.documentElement.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-select]').forEach((select) => {
      select.value = theme;
      select.addEventListener('change', () => {
        if (!allowed.includes(select.value)) return;
        theme = select.value;
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll('[data-theme-select]').forEach((other) => { other.value = theme; });
        try { localStorage.setItem(storageKey, theme); } catch (_) { /* Optional persistence. */ }
      });
    });
  });
})();
