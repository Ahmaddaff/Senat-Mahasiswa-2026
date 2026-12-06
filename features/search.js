function initSearch() {
  const input = document.getElementById('cariPortal');
  const hapus = document.getElementById('hapusCariPortal');
  if (!input) return;
  input.addEventListener('input', () => {
    terapkanFilterLegislasi();
    terapkanFilterAspirasi();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape' && input.value) { input.value = ''; input.dispatchEvent(new Event('input')); }
  });
  hapus?.addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); });
}
