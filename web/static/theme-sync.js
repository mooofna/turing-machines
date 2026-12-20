// Inherit shared design tokens, header chrome, fonts and favicons last so /theme.css always wins.
if (location.hostname === 'mooofna.github.io') {
  const theme = document.createElement('link');
  theme.rel = 'stylesheet';
  theme.href = '/theme.css';
  document.head.appendChild(theme);
  const ico = document.createElement('link');
  ico.rel = 'icon';
  ico.href = '/favicon.ico';
  ico.sizes = '32x32';
  document.head.appendChild(ico);
  const touch = document.createElement('link');
  touch.rel = 'apple-touch-icon';
  touch.href = '/apple-touch-icon.png';
  document.head.appendChild(touch);
}
