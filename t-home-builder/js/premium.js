/* Loads after content.js and main.js. Adds only what main.js does not: header shadow,
   active-link highlight and the bento reveal. Menu toggle, nav links and the other reveals stay in main.js. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!('IntersectionObserver' in window)) return;

  // Highlight the nav link for the section in view.
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$('.desktop-nav .nav-list a, .mobile-nav .nav-list a').forEach((a) => {
        if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));

  // Bento tiles below the fold fade up once.
  if (reduce) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.remove('b-hide');
      en.target.classList.add('b-show');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.bento-tile').forEach((el, i) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
    el.style.setProperty('--d', (i % 3) * 80 + 'ms');
    el.classList.add('b-hide');
    io.observe(el);
  });
})();
