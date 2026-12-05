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
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeSection = -1;
    let pending = false;
    let destination;

    function highlightDestination(top, limit, atEnd) {
      if (!destination) return;
      if (reducedMotion.matches || performance.now() > destination.expires) {
        destination = undefined;
      } else if (top >= 0 && (top <= limit || (atEnd && top < window.innerHeight))) {
        destination.target.querySelector('h1, h2')?.classList.add('section-arrived');
        destination = undefined;
      }
    }

    function updateNavigation() {
      pending = false;
      const limit = topbar.getBoundingClientRect().bottom + 28;
      const positions = sections.map(section => section.getBoundingClientRect().top);
      const destinationTop = destination?.target.getBoundingClientRect().top;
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
      highlightDestination(destinationTop, limit, atEnd);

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

    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.hash === '#main' || reducedMotion.matches || event.defaultPrevented
        || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      destination = { target, expires: performance.now() + 1800 };
      scheduleNavigation();
    });

    function finishMotion(event) {
      if (event.animationName === 'section-arrival') event.target.classList.remove('section-arrived');
      if (event.animationName === 'section-entry') {
        event.target.classList.remove('section-enter');
        scheduleNavigation();
      }
    }

    document.addEventListener('animationend', finishMotion);
    document.addEventListener('animationcancel', finishMotion);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, observer) => {
        let revealed = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (reducedMotion.matches || entry.target.contains(document.activeElement)) continue;
          entry.target.style.setProperty('--entry-delay', `${Math.min(revealed++, 2) * 55}ms`);
          entry.target.classList.add('section-enter');
        }
      }, { rootMargin: '0px 0px -24px 0px' });

      const panels = document.querySelectorAll(
        '.profile-details > .card, .experience > .section-head, .experience-card, .qualifications > .card'
      );
      for (const panel of panels) {
        if (panel.getBoundingClientRect().top >= window.innerHeight) observer.observe(panel);
      }
    }

    window.addEventListener('scroll', scheduleNavigation, { passive: true });
    window.addEventListener('resize', scheduleNavigation);
    window.addEventListener('load', scheduleNavigation);
    window.addEventListener('hashchange', scheduleNavigation);
    updateNavigation();
  });
})();
