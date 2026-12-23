(() => {
  let index = 0;
  const features = [
    ['andino','EXPREssANDINO','Transporte y logística'],
    ['futgo','FUTGO','Deporte en Huamanga'],
    ['hrstyle','HRSTYLE','Comercio electrónico'],
    ['gussa','GUSSA System','Gestión comercial']
  ];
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
      slides.forEach((slide, n) => {
        slide.classList.toggle('active', n === index);
        slide.setAttribute('aria-hidden', String(n !== index));
      });
      const [slug,name,area] = features[index];
      const current = document.querySelector('.current');
      current.href = '#' + slug;
      current.setAttribute('aria-label', 'Explorar ' + name);
      document.querySelector('.feature-name').textContent = name;
      document.querySelector('.feature-area').textContent = area;
      document.querySelector('.slide-count').textContent = String(index+1).padStart(2,'0') + ' / 04';
      document.querySelector('.rear img').src = slides[(index+1)%slides.length].src;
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
    if (!stage) {art.style.setProperty('--rx','5deg');art.style.setProperty('--ry','-8deg');return;}
    const r = stage.getBoundingClientRect();
    const x = (event.clientX - r.left)/r.width - .5;
    const y = (event.clientY - r.top)/r.height - .5;
    art.style.setProperty('--ry',(-8+x*13)+'deg');
    art.style.setProperty('--rx',(5-y*12)+'deg');
  },{passive:true});
})();
