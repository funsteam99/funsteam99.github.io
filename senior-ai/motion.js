(() => {
  const frames = [...document.querySelectorAll('.sza .sa-motion')];
  const touch = matchMedia('(hover: none) and (pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ratios = new Map();
  let current = null;

  function hide(frame) {
    frame.classList.remove('is-playing');
    frame.querySelector('video').pause();
  }

  function select(frame) {
    if (frame === current) return;
    if (current) hide(current);
    current = frame;
    if (!frame) return;

    const video = frame.querySelector('video');
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    video.currentTime = 0;
    video.play().catch(() => {
      if (video.paused) hide(frame);
    });
  }

  function update() {
    if (document.hidden || reduced.matches) return select(null);
    if (!touch.matches) return;
    // Keep the current clip while eligible, even after it ends, to avoid replaying it.
    if (ratios.get(current) > 0.6) return;
    const visible = frames.filter(frame => ratios.get(frame) > 0.6);
    visible.sort((a, b) => ratios.get(b) - ratios.get(a));
    select(visible[0] || null);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) ratios.set(entry.target, entry.intersectionRatio);
    update();
  }, {threshold: [0, 0.6, 0.600001, 0.75, 1]});

  for (const frame of frames) {
    const video = frame.querySelector('video');
    frame.addEventListener('pointerenter', event => {
      if (!touch.matches && !reduced.matches && event.pointerType !== 'touch') select(frame);
    });
    for (const event of ['pointerleave', 'pointercancel']) {
      frame.addEventListener(event, () => {
        if (!touch.matches && current === frame) select(null);
      });
    }
    video.addEventListener('playing', () => {
      if (current === frame && !video.paused) frame.classList.add('is-playing');
      else hide(frame);
    });
    for (const event of ['ended', 'error']) video.addEventListener(event, () => hide(frame));
    observer.observe(frame);
  }
  touch.addEventListener('change', () => {
    select(null);
    update();
  });
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
})();
