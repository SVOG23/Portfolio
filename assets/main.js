const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const preference = window.matchMedia('(prefers-color-scheme: dark)');
let saved;
try {
  saved = localStorage.getItem('sv-theme');
} catch { /* Storage may be disabled. */ }

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-label', theme === 'dark' ? 'Use light theme' : 'Use dark theme');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#181919' : '#faf9f6';
}

function syncTheme() {
  setTheme(saved || (preference.matches ? 'dark' : 'light'));
}

syncTheme();
toggle.hidden = false;
toggle.addEventListener('click', () => {
  saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(saved);
  try {
    localStorage.setItem('sv-theme', saved);
  } catch { /* The theme still applies to this page. */ }
});
preference.addEventListener('change', syncTheme);
document.getElementById('year').textContent = new Date().getFullYear();
