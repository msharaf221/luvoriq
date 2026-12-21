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
