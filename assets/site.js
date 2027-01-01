(() => {
  const legacy = {
    '#features': '/features/',
    '#plans': '/plans/',
    '#install': '/download/',
    '#faq': '/support/',
    '#register': '/register/',
    '#login': '/login/',
    '#account': '/account/',
    '#screens': '/#screens',
    '#sync': '/features/#offline-sync'
  };
  const params = new URLSearchParams(location.search);
  if (location.pathname === '/' && params.has('verify')) {
    location.replace('/login/?verify=' + encodeURIComponent(params.get('verify')));
    return;
  }
  if (location.pathname === '/' && params.has('reset')) {
    location.replace('/reset-password/?reset=' + encodeURIComponent(params.get('reset')));
    return;
  }
  if (location.pathname === '/' && legacy[location.hash] && legacy[location.hash] !== '/#screens') {
    location.replace(legacy[location.hash]);
    return;
  }

  const intro = document.getElementById('intro');
  if (intro) setTimeout(() => intro.remove(), 2100);

  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('nav-panel');
  if (toggle && panel) {
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
      panel.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', event => {
      const open = toggle.getAttribute('aria-expanded') === 'false';
      setOpen(open);
      if (open && event.detail === 0) panel.querySelector('a')?.focus();
    });
    panel.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('click', event => { if (!event.target.closest('.site-header')) setOpen(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    matchMedia('(min-width: 981px)').addEventListener('change', () => setOpen(false));
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }), {threshold: .12});
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }


  // Magic UI-style motion: stagger, spotlight, number ticker, progress.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.reveal').forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList?.contains('reveal'));
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 6) * 70 + 'ms');
  });
  if (!reduced) {
    document.querySelectorAll('.card,.buy-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.appendChild(bar);
    addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    }, {passive: true});
    const tick = el => {
      const m = el.textContent.match(/([\d,]+)/);
      if (!m) return;
      const target = Number(m[1].replace(/,/g, ''));
      const t0 = performance.now();
      const step = now => {
        const k = Math.min((now - t0) / 900, 1);
        const v = Math.round(target * (1 - Math.pow(1 - k, 3)));
        el.textContent = el.textContent.replace(/[\d,]+/, v.toLocaleString('en-US'));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const tio = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { tick(e.target); tio.unobserve(e.target); }
      }), {threshold: .4});
      document.querySelectorAll('.plan-card h2').forEach(el => tio.observe(el));
    }
  }

  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  const shot = document.getElementById('heroShot');
  if (shot && !reduced && matchMedia('(hover: hover)').matches) {
    const stage = shot.parentElement;
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      shot.style.setProperty('--ry', (x * 5) + 'deg');
      shot.style.setProperty('--rx', (5 - y * 6) + 'deg');
    });
    stage.addEventListener('pointerleave', () => { shot.style.setProperty('--ry', '0deg'); shot.style.setProperty('--rx', '5deg'); });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  if (localStorage.getItem('luvoriq_token')) {
    const login = document.getElementById('navLogin');
    if (login) {
      login.textContent = 'حسابي';
      login.href = '/account/';
    }
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-event]');
    if (!target) return;
    const detail = {event: target.dataset.event, page: document.body.dataset.page || '', path: location.pathname};
    window.dispatchEvent(new CustomEvent('luvoriq:analytics', {detail}));
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
  });
})();
