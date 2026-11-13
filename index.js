const toggleBtn = document.getElementById('theme-toggle');

// TOGGLE BUTTON
toggleBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const dark = html.getAttribute('data-theme') === 'dark';
  
  if (dark) {
    html.removeAttribute('data-theme');
  } else {
    html.setAttribute('data-theme', 'dark');
  }
});

// SCROLL REVEAL ANIMATION (FADE IN EFFECT)
ScrollReveal().reveal('.project-cover', {
  delay: 200,
  distance: '50px',
  duration: 1000,
  origin: 'bottom',
  easing: 'ease-in-out',
  reset: false
});