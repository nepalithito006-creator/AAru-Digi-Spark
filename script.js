/* AARU DIGI SPARK — shared navigation and motion enhancements */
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
    // Never hide a page's main hero/heading. Only reveal smaller content cards.
    const targets = document.querySelectorAll(
      '.service-card, .work-card, .project, .subcard, .substeps article, .card, .tile, .step, .faq-item'
    );
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });

    targets.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', (index % 3) * 35 + 'ms');
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        element.classList.add('is-visible');
      } else {
        element.classList.add('scroll-reveal');
        observer.observe(element);
      }
    });

    // Safety net: a slow or interrupted observer must never leave content hidden.
    window.setTimeout(() => {
      document.querySelectorAll('.scroll-reveal:not(.is-visible)').forEach(element => {
        element.classList.add('is-visible');
      });
    }, 1800);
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

/* Phone menu for inner pages */
(() => {
  const nav = document.querySelector('.subnav');
  const list = nav && nav.querySelector('.sublinks');
  if (!list) return;
  const style = document.createElement('style');
  style.textContent = '.subnav-toggle{display:none}@media(max-width:760px){.subnav{flex-wrap:wrap;gap:12px}.subnav-toggle{display:block;background:none;border:1px solid currentColor;border-radius:4px;padding:8px 12px;font-size:16px;color:var(--ambient-ink);cursor:pointer}.subnav .sublinks.open{display:flex;flex-direction:column;align-items:flex-start;gap:14px;order:3;width:100%;padding:12px 0}}';
  document.head.appendChild(style);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'subnav-toggle';
  button.textContent = '☰';
  button.setAttribute('aria-label', 'Toggle menu');
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(list.classList.toggle('open')));
  });
  nav.appendChild(button);
})();
