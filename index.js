const toggleBtn = document.getElementById('theme-toggle');
const projectTabs = document.querySelectorAll('.project-tab');

function selectProject(selectedTab) {
  projectTabs.forEach(tab => {
    const isActive = tab === selectedTab;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    const video = panel.querySelector('video');

    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive);
    tab.tabIndex = isActive ? 0 : -1;
    panel.hidden = !isActive;

    if (video) {
      if (isActive) video.play().catch(() => {});
      else video.pause();
    }
  });
}

projectTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectProject(tab));

  tab.addEventListener('keydown', e => {
    let next;
    
    if (e.key === 'ArrowRight') next = projectTabs[(i + 1) % projectTabs.length];
    if (e.key === 'ArrowLeft') next = projectTabs[(i - 1 + projectTabs.length) % projectTabs.length];

    if (next) { 
      next.focus(); 
      selectProject(next); 
    }
  });
});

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