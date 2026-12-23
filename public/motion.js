(() => {
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    const modal = document.querySelector('dialog');
    if (!modal) return;
    if (event.target === modal || button?.closest('dialog')) { modal.close(); return; }
    if (button?.dataset.filter) {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter').forEach(item => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      document.querySelectorAll('.project-card').forEach(card => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
    }
    if (button?.matches('.preview')) {
      const photo = button.querySelector('img');
      const card = button.closest('article');
      modal.querySelector('p').textContent = card.querySelector('h3').textContent + ' · ' + card.querySelector('.evidence-label').textContent;
      const image = modal.querySelector('img');
      image.src = photo.src;
      image.alt = photo.alt;
      modal.showModal();
      modal.scrollTop = 0;
    }
  });
})();
