/* Aaru Digi Spark — shared navigation and motion enhancements */
(() => {
  const menu = document.getElementById('menu') || document.getElementById('menu-toggle');
  const links = document.getElementById('links') || document.getElementById('nav-links');

  if (menu && links) {
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }

  // Add gentle scroll-in motion to meaningful page sections and cards.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      'main section, .service-card, .work-card, .project, .subcard, .substeps article, .card, .tile, .step, .faq-item'
    );
    targets.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--reveal-delay', (index % 4) * 70 + 'ms');
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    document.querySelectorAll('.scroll-reveal').forEach(element => observer.observe(element));
  }

  // Keep the active navigation link visually clear on all pages.
  const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('nav a[href], .sublinks a[href]').forEach(link => {
    const target = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (target && target === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });
})();
