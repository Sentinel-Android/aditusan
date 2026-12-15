// Shared by the journal and privacy notice. Both pages work without the homepage hero.
(() => {
  const root = document.documentElement;
  const top = document.querySelector('.back-to-top');
  const motion = document.querySelector('#reduce-motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let choice = null;
  try { choice = localStorage.getItem('aditusan-reduce-motion'); } catch {}
  function applyMotion() {
    const reduced = choice === null ? preference.matches : choice === 'true';
    root.classList.toggle('reduce-motion', reduced);
    root.classList.toggle('motion-enabled', choice === 'false');
    if (motion) motion.checked = reduced;
  }
  motion?.addEventListener('change', () => {
    choice = String(motion.checked);
    try { localStorage.setItem('aditusan-reduce-motion', choice); } catch {}
    applyMotion();
  });
  preference.addEventListener('change', applyMotion);
  applyMotion();

  function update() {
    root.classList.toggle('is-scrolled', scrollY > 180);
    top.classList.toggle('is-visible', scrollY > 420);
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('pageshow', update);
  update();
})();
