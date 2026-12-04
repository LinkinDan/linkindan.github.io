document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const fontSelect = document.getElementById('font-select');
  const contrastToggle = document.getElementById('contrast-toggle');
  const btnDecrease = document.getElementById('font-decrease');
  const btnReset = document.getElementById('font-reset');
  const btnIncrease = document.getElementById('font-increase');

  let currentScale = 100;

  // Ripristina preferenze salvate
  const savedFont = localStorage.getItem('a11y-font');
  if (savedFont) {
    applyFont(savedFont);
    fontSelect.value = savedFont;
  }

  const savedContrast = localStorage.getItem('a11y-contrast') === 'true';
  if (savedContrast) {
    html.classList.add('high-contrast');
    contrastToggle.setAttribute('aria-pressed', 'true');
  }

  const savedScale = parseInt(localStorage.getItem('a11y-scale'), 10);
  if (savedScale && savedScale >= 90 && savedScale <= 130) {
    currentScale = savedScale;
    html.style.setProperty('--font-size-base', `${currentScale}%`);
  }

  function applyFont(fontChoice) {
    html.classList.remove('font-hyperlegible', 'font-dyslexic');
    if (fontChoice === 'hyperlegible') {
      html.classList.add('font-hyperlegible');
    } else if (fontChoice === 'dyslexic') {
      html.classList.add('font-dyslexic');
    }
    localStorage.setItem('a11y-font', fontChoice);
  }

  fontSelect.addEventListener('change', (e) => {
    applyFont(e.target.value);
  });

  contrastToggle.addEventListener('click', () => {
    const isPressed = contrastToggle.getAttribute('aria-pressed') === 'true';
    const nextState = !isPressed;
    contrastToggle.setAttribute('aria-pressed', String(nextState));
    html.classList.toggle('high-contrast', nextState);
    localStorage.setItem('a11y-contrast', String(nextState));
  });

  function updateScale(newScale) {
    currentScale = Math.min(130, Math.max(90, newScale));
    html.style.setProperty('--font-size-base', `${currentScale}%`);
    localStorage.setItem('a11y-scale', String(currentScale));
  }

  btnDecrease.addEventListener('click', () => updateScale(currentScale - 10));
  btnReset.addEventListener('click', () => updateScale(100));
  btnIncrease.addEventListener('click', () => updateScale(currentScale + 10));
});