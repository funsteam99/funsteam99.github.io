(() => {
  const hover = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
  for (const frame of document.querySelectorAll('.sza .sa-motion')) {
    const video = frame.querySelector('video');
    let active = false;
    function stop() {
      active = false;
      frame.classList.remove('is-playing');
      video.pause();
    }
    frame.addEventListener('pointerenter', event => {
      if (!hover.matches || event.pointerType === 'touch') return;
      active = true;
      if (!video.src) video.src = video.dataset.src;
      video.muted = true;
      video.currentTime = 0;
      video.play().catch(() => {
        if (video.paused) stop();
      });
    });
    video.addEventListener('playing', () => {
      if (active) frame.classList.add('is-playing');
      else stop();
    });
    for (const event of ['pointerleave', 'pointercancel']) frame.addEventListener(event, stop);
    for (const event of ['ended', 'error']) video.addEventListener(event, stop);
    hover.addEventListener('change', stop);
    document.addEventListener('visibilitychange', stop);
  }
})();
