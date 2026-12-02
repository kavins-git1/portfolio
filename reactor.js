(() => {
  const root = document.documentElement;
  const tracks = [...document.querySelectorAll('[data-track]')];
  const steps = [...document.querySelectorAll('[data-step]')];
  const reduce = () => root.dataset.motion !== 'on';
  const entrance = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.entered = '';
      entrance.unobserve(entry.target);
    }
  }, {threshold: .13, rootMargin: '0px 0px -9% 0px'}) : null;
  for (const step of steps) {
    if (entrance) entrance.observe(step);
    else step.dataset.entered = '';
  }
  let queued = false;
  function updateTracks() {
    queued = false;
    const threshold = window.innerHeight * .64;
    for (const track of tracks) {
      const box = track.getBoundingClientRect();
      const fill = reduce() ? 1 : Math.min(1, Math.max(0, (threshold - box.top) / (box.height || 1)));
      track.style.setProperty('--track-progress', fill.toFixed(4));
      for (const step of track.querySelectorAll('[data-step]:not([hidden])')) {
        const node = step.querySelector('.skill-node').getBoundingClientRect();
        step.toggleAttribute('data-energized', node.top + node.height / 2 < threshold);
      }
    }
  }
  function queueTracks() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateTracks);
  }
  window.addEventListener('scroll', queueTracks, {passive:true});
  window.addEventListener('resize', queueTracks, {passive:true});
  document.addEventListener('toggle', queueTracks, true);
  document.querySelector('.filters').addEventListener('click', queueTracks);
  document.querySelector('#motion').addEventListener('click', queueTracks);

  new MutationObserver(queueTracks).observe(root, {attributes:true,attributeFilter:['data-motion']});
  queueTracks();
})();
