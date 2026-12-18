/**
 * Light/dark theme switcher.
 * Adapted from resteasy.dev (public/js/site.js, Apache License 2.0): toggles
 * Bootstrap's data-bs-theme and remembers the choice in localStorage.
 */
(function () {
  'use strict';

  const getStoredTheme = () => localStorage.getItem('theme');
  const setStoredTheme = theme => localStorage.setItem('theme', theme);

  const getPreferredTheme = () =>
    getStoredTheme() || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const updateToggleButton = theme => {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const icon = button.querySelector('i');
    const text = button.querySelector('.theme-toggle-text');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    if (text) text.textContent = theme === 'dark' ? 'Light' : 'Dark';
  };

  const setTheme = theme => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    updateToggleButton(theme);
  };

  // Apply as early as possible to avoid a flash of the wrong theme.
  document.documentElement.setAttribute('data-bs-theme', getPreferredTheme());

  document.addEventListener('DOMContentLoaded', () => {
    setTheme(getPreferredTheme());
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        setStoredTheme(next);
        setTheme(next);
      });
    }
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!getStoredTheme()) setTheme(e.matches ? 'dark' : 'light');
  });
})();
