document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Function to update the button icon
  const updateThemeIcon = (isDark) => {
    themeToggle.innerHTML = isDark ? '☀️ Light' : '🌙 Dark';
  };

  // Check saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    updateThemeIcon(true);
  } else if (savedTheme === 'light') {
    body.removeAttribute('data-theme');
    updateThemeIcon(false);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.setAttribute('data-theme', 'dark');
    updateThemeIcon(true);
  } else {
    updateThemeIcon(false);
  }

  themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      updateThemeIcon(false);
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      updateThemeIcon(true);
    }
  });

  // RTL/LTR Toggle
  const dirToggle = document.getElementById('dirToggle');
  const html = document.documentElement;

  // Check saved direction
  const savedDir = localStorage.getItem('dir');
  if (savedDir) {
    html.setAttribute('dir', savedDir);
    dirToggle.textContent = savedDir === 'rtl' ? 'RTL' : 'LTR';
  } else {
    dirToggle.textContent = 'LTR';
  }

  dirToggle.addEventListener('click', () => {
    if (html.getAttribute('dir') === 'rtl') {
      html.setAttribute('dir', 'ltr');
      localStorage.setItem('dir', 'ltr');
      dirToggle.textContent = 'LTR';
    } else {
      html.setAttribute('dir', 'rtl');
      localStorage.setItem('dir', 'rtl');
      dirToggle.textContent = 'RTL';
    }
  });

  // Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
});
