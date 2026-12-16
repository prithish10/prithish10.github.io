/* AP15 – Persistent Dark & Light Mode */

(() => {
  "use strict";

  const storageKey = "portfolio-theme-v1";
  const root = document.documentElement;

  function getSavedTheme() {
    try {
      return localStorage.getItem(storageKey) === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  }

  function updateButton(theme) {
    const button = document.getElementById("theme-toggle");

    if (!button) return;

    const isDark = theme === "dark";

    button.setAttribute("aria-pressed", String(isDark));

    button.setAttribute(
      "title",
      isDark
        ? "Light Mode aktivieren"
        : "Dark Mode aktivieren"
    );

    const sun = button.querySelector(".theme-sun");
    const moon = button.querySelector(".theme-moon");

    if (sun) sun.toggleAttribute("hidden", !isDark);
    if (moon) moon.toggleAttribute("hidden", isDark);
  }

  function setTheme(theme) {
    if (theme !== "dark" && theme !== "light") return;

    root.dataset.theme = theme;

    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Funktioniert auch ohne LocalStorage
    }

    const meta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (meta) {
      meta.content = theme === "dark"
        ? "#101916"
        : "#f7f8f4";
    }

    updateButton(theme);
  }

  // Schnittstelle für Developer Terminal
  window.PortfolioTheme = Object.freeze({
    set: setTheme,
    get: () => root.dataset.theme || "light"
  });

  function init() {
    setTheme(getSavedTheme());

    const button = document.getElementById("theme-toggle");

    if (!button) return;

    button.addEventListener("click", () => {
      const current = window.PortfolioTheme.get();

      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }
})();
