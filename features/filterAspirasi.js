let statusAspirasi = 'SEMUA';

function initFilterAspirasi() {
  const box = document.getElementById('filterAspirasi');
  const status = ['SEMUA', 'TERBUKA', 'DALAM PENGAJIAN', 'DITINDAKLANJUTI', 'SELESAI'];
  box.innerHTML = status.map(s => `
    <button type="button" data-status-asp="${s}" aria-pressed="${s === 'SEMUA'}"
      class="rounded-full ${s === 'SEMUA' ? 'bg-blue-800 text-white' : 'bg-white text-blue-800 border border-blue-200'} px-4 py-1.5 text-xs font-bold transition hover:border-blue-400">${s === 'SEMUA' ? 'Semua status' : s}</button>`).join('');
  box.addEventListener('click', e => {
    const btn = e.target.closest('[data-status-asp]');
    if (!btn) return;
    statusAspirasi = btn.dataset.statusAsp;
    box.querySelectorAll('[data-status-asp]').forEach(b => {
      const aktif = b === btn;
      b.setAttribute('aria-pressed', String(aktif));
      b.classList.toggle('bg-blue-800', aktif);
      b.classList.toggle('text-white', aktif);
      b.classList.toggle('bg-white', !aktif);
      b.classList.toggle('border', !aktif);
      b.classList.toggle('border-blue-200', !aktif);
    });
    terapkanFilterAspirasi();
  });
}

function terapkanFilterAspirasi() {
  const kata = (document.getElementById('cariPortal')?.value || '').trim().toLowerCase();
  document.querySelectorAll('#gridAspirasi [data-aspirasi]').forEach(card => {
    const item = ASPIRASI.find(a => a.id === card.dataset.aspirasi);
    const cocokStatus = statusAspirasi === 'SEMUA' || (item && item.status === statusAspirasi);
    const cocokKata = !kata || card.dataset.cari.includes(kata);
    card.classList.toggle('hidden', !(cocokStatus && cocokKata));
  });
}
