const contents = document.querySelector('.page-toc');
if (contents) {
  const wideScreen = window.matchMedia('(min-width: 1120px)');
  const links = [...contents.querySelectorAll('a[href^="#"]')];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));

  function markCurrentSection() {
    let activeIndex = 0;
    targets.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= 145) activeIndex = index;
    });
    links.forEach((link, index) => {
      if (index === activeIndex) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function applyViewport() {
    contents.open = wideScreen.matches;
    markCurrentSection();
  }

  applyViewport();
  wideScreen.addEventListener('change', applyViewport);
  window.addEventListener('scroll', markCurrentSection, { passive: true });
  contents.addEventListener('click', (event) => {
    if (event.target.closest('a') && !wideScreen.matches) contents.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && contents.open) {
      contents.open = false;
      contents.querySelector('summary').focus();
    }
  });
}
