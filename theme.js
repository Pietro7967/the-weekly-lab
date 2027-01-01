"use strict";

(() => {
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  const key = "weekly-lab-theme";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch (error) {
    console.warn("Preferenza del tema non disponibile:", error);
  }
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = saved === "dark" || saved === "light" ? saved : (systemDark ? "dark" : "light");

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.title = theme === "dark" ? "Passa alla modalità chiara" : "Passa alla modalità scura";
  }

  applyTheme();
  button.hidden = false;
  button.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme();
    try {
      localStorage.setItem(key, theme);
    } catch (error) {
      console.warn("Impossibile salvare la preferenza del tema:", error);
    }
  });
})();
