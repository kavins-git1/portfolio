(() => {
  const root = document.documentElement;
  const motion = document.querySelector('#motion');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const hud = document.querySelector('.hud');
  const progress = document.querySelector('.read-progress');
  const nav = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = nav.map(link => document.querySelector(link.hash));
  let choice;
  try { choice = localStorage.getItem('arc-motion'); } catch {}
  const reveals = [...document.querySelectorAll('.reveal')];
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    });
  }, { threshold: .09 }) : null;
  function resetTilt() {
    hud.style.removeProperty('--rx');
    hud.style.removeProperty('--ry');
  }
  function setMotion(enabled, manual = false) {
    root.dataset.motion = enabled ? 'on' : 'off';
    motion.setAttribute('aria-pressed', String(enabled));
    motion.textContent = enabled ? 'Motion: on' : 'Motion: off';
    if (enabled && observer) {
      root.dataset.reveal = 'on';
      reveals.filter(element => !element.classList.contains('seen')).forEach(element => observer.observe(element));
    } else {
      delete root.dataset.reveal;
      observer?.disconnect();
      resetTilt();
    }
    if (manual) {
      choice = root.dataset.motion;
      try { localStorage.setItem('arc-motion', choice); } catch {}
    }
  }
  motion.hidden = false;
  setMotion(choice === 'on' || (choice !== 'off' && !media.matches));
  motion.addEventListener('click', () => setMotion(root.dataset.motion !== 'on', true));
  media.addEventListener('change', () => { if (!choice) setMotion(!media.matches); });
  hud.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || root.dataset.motion !== 'on') return;
    const box = hud.getBoundingClientRect();
    hud.style.setProperty('--rx', ((.5 - (event.clientY - box.top) / box.height) * 10).toFixed(2) + 'deg');
    hud.style.setProperty('--ry', (((event.clientX - box.left) / box.width - .5) * 14).toFixed(2) + 'deg');
  }, { passive: true });
  hud.addEventListener('pointerleave', resetTilt);

  let pending = false;
  function updateScroll() {
    pending = false;
    const max = root.scrollHeight - window.innerHeight;
    progress.style.setProperty('--progress', max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    let current = -1;
    let nearest = -Infinity;
    sections.forEach((section, index) => {
      const top = section.getBoundingClientRect().top;
      if (top < Math.min(window.innerHeight * .34, 220) && top > nearest) {
        current = index;
        nearest = top;
      }
    });
    if (max > 0 && window.scrollY >= max - 3) current = sections.length - 1;
    nav.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function queueUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate, { passive: true });
  window.addEventListener('load', queueUpdate, { once: true });
  document.querySelectorAll('details').forEach(el => el.addEventListener('toggle', queueUpdate));
  queueUpdate();

  const filters = document.querySelector('.filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const grid = document.querySelector('.skills-grid');
  const cards = [...grid.querySelectorAll('[data-group]')];
  const live = document.querySelector('#filter-status');
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
    cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.group !== filter; });
    grid.dataset.filtered = String(filter !== 'all');
    live.textContent = filter === 'all' ? 'Showing all ' + document.querySelectorAll('#skills .skill-tile').length + ' skills.' : 'Showing ' + button.textContent + ' skills.';
    queueUpdate();
  }));
})();
