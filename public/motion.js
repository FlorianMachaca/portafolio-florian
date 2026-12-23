(() => {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let active, frame;
  function reset() {
    cancelAnimationFrame(frame);
    if (active) active.style.removeProperty('transform');
    active = null;
  }
  document.addEventListener('pointermove', event => {
    if (!enabled.matches) return;
    const area = event.target.closest('.hero, .poster');
    const target = area?.querySelector('.art, .design');
    if (target !== active) reset();
    if (!target) return;
    active = target;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = area.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      target.style.transform = `perspective(900px) translate3d(${x*26}px,${y*20}px,0) rotateX(${-y*24}deg) rotateY(${x*30}deg) rotateZ(${x*7}deg)`;
    });
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur',reset);
  enabled.addEventListener('change',reset);
})();
