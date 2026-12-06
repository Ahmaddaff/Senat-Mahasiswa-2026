let kategoriLegislasi = 'SEMUA';

function initFilterLegislasi() {
  const box = document.getElementById('filterLegislasi');
  const kategori = ['SEMUA', ...new Set(LEGISLASI.map(d => d.kategori))];
  box.innerHTML = kategori.map(k => `
    <button type="button" data-kat-leg="${k}" aria-pressed="${k === 'SEMUA'}"
      class="rounded-full ${k === 'SEMUA' ? 'bg-blue-800 text-white' : 'bg-white text-blue-800 border border-blue-200'} px-4 py-1.5 text-xs font-bold transition hover:border-blue-400">${k}</button>`).join('');
  box.addEventListener('click', e => {
    const btn = e.target.closest('[data-kat-leg]');
    if (!btn) return;
    kategoriLegislasi = btn.dataset.katLeg;
    box.querySelectorAll('[data-kat-leg]').forEach(b => {
      const aktif = b === btn;
      b.setAttribute('aria-pressed', String(aktif));
      b.classList.toggle('bg-blue-800', aktif);
      b.classList.toggle('text-white', aktif);
      b.classList.toggle('bg-white', !aktif);
      b.classList.toggle('border', !aktif);
      b.classList.toggle('border-blue-200', !aktif);
    });
    terapkanFilterLegislasi();
  });
}

function terapkanFilterLegislasi() {
  const kata = (document.getElementById('cariPortal')?.value || '').trim().toLowerCase();
  let tampil = 0;
  document.querySelectorAll('#gridLegislasi [data-legislasi]').forEach(card => {
    const cocokKat = kategoriLegislasi === 'SEMUA' || card.dataset.legislasi === kategoriLegislasi;
    const cocokKata = !kata || card.dataset.cari.includes(kata);
    const show = cocokKat && cocokKata;
    card.classList.toggle('hidden', !show);
    if (show) tampil++;
  });
  const el = document.getElementById('hasilLegislasi');
  el.textContent = tampil ? tampil + ' produk ditampilkan' : 'Tidak ada produk yang cocok. Coba kata kunci lain.';
}
