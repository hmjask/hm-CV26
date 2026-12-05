(() => {
  const themeKey = 'hm-cv26-theme';
  const themes = ['light', 'dark', 'system'];
  const root = document.documentElement;

  // Apply the shared preference before the stylesheet and first paint.
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (themes.includes(savedTheme)) root.dataset.theme = savedTheme;
  } catch {
    // The CV and controls still work if storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const mode = document.querySelector('.theme-control');
    const themeOptions = [...mode.querySelectorAll('input')];
    const currentTheme = root.dataset.theme || 'light';
    themeOptions.find(option => option.value === currentTheme).checked = true;

    mode.addEventListener('change', event => {
      const theme = event.target.value;
      root.dataset.theme = theme;
      try {
        localStorage.setItem(themeKey, theme);
      } catch {
        // Keep the selected appearance on the current page.
      }
    });
    mode.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mode.open) {
        mode.open = false;
        mode.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (mode.open && !mode.contains(event.target)) mode.open = false;
    });

    document.querySelector('#print-cv').addEventListener('click', () => window.print());

    const localeLinks = [...document.querySelectorAll('[data-locale]')];
    function preserveSection() {
      localeLinks.forEach(link => {
        const destination = new URL(link.href);
        destination.hash = window.location.hash;
        link.href = destination.href;
      });
    }
    preserveSection();
    window.addEventListener('hashchange', preserveSection);
    window.addEventListener('keydown', event => {
      if (event.ctrlKey && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        if (!event.repeat) document.querySelector('.locale-next').click();
      }
    });

    const menuButton = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('#mobile-menu');
    const mobileWidth = window.matchMedia('(max-width: 767px)');
    menuButton.addEventListener('click', () => {
      mobileMenu.showModal();
      menuButton.setAttribute('aria-expanded', 'true');
    });
    mobileMenu.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'));
    mobileMenu.addEventListener('click', event => {
      if (event.target === mobileMenu || event.target.closest('button, a[href]')) {
        mobileMenu.close();
      }
    });
    mobileWidth.addEventListener('change', event => {
      if (!event.matches && mobileMenu.open) mobileMenu.close();
    });

    const desktopLinks = [...document.querySelectorAll('.sidebar .section-link')];
    const mobileLinks = [...mobileMenu.querySelectorAll('.section-link')];
    const sections = desktopLinks.map(link => document.querySelector(link.hash));
    const topbar = document.querySelector('.topbar');
    let activeSection = -1;
    let pending = false;

    function updateNavigation() {
      pending = false;
      const limit = topbar.getBoundingClientRect().bottom + 28;
      const positions = sections.map(section => section.getBoundingClientRect().top);
      const scrollRange = root.scrollHeight - window.innerHeight;
      const scrollY = window.scrollY;
      const atEnd = scrollRange > 0 && scrollRange - scrollY <= 2;
      const current = atEnd ? sections.length - 1 : positions.findLastIndex(top => top <= limit);
      const linked = desktopLinks.findIndex(link => link.hash === window.location.hash);
      const linkedAtAnchor = linked !== -1 && positions[linked] >= 0
        && (positions[linked] <= limit || (atEnd && positions[linked] < window.innerHeight));
      const next = linkedAtAnchor ? linked : Math.max(0, current);
      const progress = scrollRange > 0 ? Math.max(0, Math.min(1, scrollY / scrollRange)) : 0;
      topbar.style.setProperty('--reading-progress', progress);

      if (next === activeSection) return;
      for (const links of [desktopLinks, mobileLinks]) {
        links[activeSection]?.removeAttribute('aria-current');
        links[next].setAttribute('aria-current', 'location');
      }
      activeSection = next;
    }

    function scheduleNavigation() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(updateNavigation);
      }
    }

    window.addEventListener('scroll', scheduleNavigation, { passive: true });
    window.addEventListener('resize', scheduleNavigation);
    window.addEventListener('load', scheduleNavigation);
    window.addEventListener('hashchange', scheduleNavigation);
    updateNavigation();
  });
})();
