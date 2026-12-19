const STORAGE_KEY = "theme";
const THEME_ATTR  = "data-theme";
const QUERY_KEY   = "(prefers-color-scheme: dark)";
const GISCUS_ORIGIN = "https://giscus.app";

const themes = {
  LIGHT: "light",
  DARK: "dark",
};

initTheme();
watchGiscus();

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme) {
    // Storage theme
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia(QUERY_KEY).matches) {
    // system theme
    setTheme(themes.DARK);
  } else {
    // Default theme
    setTheme(themes.LIGHT);
  }

  // Watch for system theme changes
  window.matchMedia(QUERY_KEY).addEventListener("change", (e) => {
    const newTheme = e.matches ? themes.DARK : themes.LIGHT;
    setTheme(newTheme);
  });
}

function toggleTheme() {
  const theme = getTheme();
  const newTheme = theme === themes.DARK ? themes.LIGHT : themes.DARK;
  setTheme(newTheme);
  localStorage.setItem(STORAGE_KEY, newTheme);
}

function getTheme() {
  return document.documentElement.getAttribute(THEME_ATTR);
}

function setTheme(value) {
  document.documentElement.setAttribute(THEME_ATTR, value);
  syncGiscusTheme();
}

function syncGiscusTheme() {
  const iframe = document.querySelector("iframe.giscus-frame");
  if (!iframe || !iframe.contentWindow) return;
  const theme = getTheme() === themes.DARK ? themes.DARK : themes.LIGHT;
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: theme } } },
    GISCUS_ORIGIN
  );
}

function watchGiscus() {
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", watchGiscus);
    return;
  }

  const existing = document.querySelector("iframe.giscus-frame");
  if (existing) {
    existing.addEventListener("load", syncGiscusTheme);
    syncGiscusTheme();
    return;
  }

  const observer = new MutationObserver(function () {
    const iframe = document.querySelector("iframe.giscus-frame");
    if (!iframe) return;
    observer.disconnect();
    iframe.addEventListener("load", syncGiscusTheme);
    syncGiscusTheme();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
