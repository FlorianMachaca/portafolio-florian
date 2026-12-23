(() => {
  let index = 0;
  const all = selector => Array.from(document.querySelectorAll(selector));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    const modal = document.querySelector('dialog');
    if (!modal) return;
    if (event.target === modal || button?.closest('dialog')) { modal.close(); return; }
    if (button?.dataset.move) {
      const slides = all('.slide');
      index = (index + Number(button.dataset.move) + slides.length) % slides.length;
      slides.forEach((slide, n) => { slide.style.opacity = Number(n === index); });
      const project = all('article')[index];
      const current = document.querySelector('.current');
      current.textContent = project.querySelector('h3').textContent + ' ↘';
      current.href = '#' + project.id;
    }
    if (button?.matches('.preview')) {
      const photo = button.querySelector('img');
      modal.querySelector('p').textContent = button.closest('article').querySelector('h3').textContent + ' · ' + button.closest('article').querySelector('.legend').textContent;
      const image = modal.querySelector('img');
      image.src = photo.src;
      image.alt = photo.alt;
      modal.showModal();
      modal.scrollTop = 0;
    }
  });
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  document.addEventListener('pointermove', event => {
    const art = document.querySelector('.art');
    if (!art || reduced.matches || !fine.matches) return;
    const stage = event.target.closest('.stage');
    if (!stage) {art.style.transform = ''; return;}
    const r = stage.getBoundingClientRect();
    const x = (event.clientX - r.left)/r.width - .5;
    const y = (event.clientY - r.top)/r.height - .5;
    art.style.transform = `perspective(1100px) rotateY(${x*12}deg) rotateX(${-y*10}deg)`;
  },{passive:true});
})();
