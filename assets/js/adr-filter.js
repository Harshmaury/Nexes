function filterAdr(cat, btn) {
  document.querySelectorAll('.adr-filter-row .filter-btn').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  document.querySelectorAll('#adr-grid .adr-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.display = show ? '' : 'none';
  });
}
