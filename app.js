(() => {
  "use strict";

  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const label = toggle ? toggle.querySelector(".theme-toggle__label") : null;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = "freimdal-portal-theme";
  const themeColors = { dark: "#080b0e", light: "#fcfcf9" };

  function normalizeTheme(value) {
    return value === "light" ? "light" : "dark";
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (_) {
      // Storage may be unavailable in private mode or when opened as a local file.
    }
  }

  function applyTheme(value, persist) {
    const theme = normalizeTheme(value);
    root.dataset.theme = theme;

    if (label) label.textContent = theme === "light" ? "Светлая" : "Тёмная";
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "light"));
    if (themeColor) themeColor.setAttribute("content", themeColors[theme]);
    if (persist) storeTheme(theme);
  }

  // The inline head script restores the saved theme before first paint.
  // If it was blocked, app.js still points the toggle at the right state.
  applyTheme(root.dataset.theme, false);

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  }
})();
