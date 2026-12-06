const KUNCI_USULAN = 'senat-2026-usulan';

function muatUsulan() {
  try { const v = JSON.parse(localStorage.getItem(KUNCI_USULAN) || '[]'); return Array.isArray(v) ? v : []; }
  catch (e) { return []; }
}

function initAspirasiForm() {
  document.getElementById('formAspirasi')?.addEventListener('submit', e => {
    e.preventDefault();
    const judul = document.getElementById('aspJudul').value.trim();
    const kategori = document.getElementById('aspKategori').value;
    const ringkasan = document.getElementById('aspRingkasan').value.trim();
    if (!judul || !ringkasan) return;
    const item = {
      id: 'asp-user-' + Date.now(), judul, kategori, status: 'TERBUKA',
      suara: 1, tanggal: new Date().toISOString().slice(0, 10), ringkasan
    };
    const daftar = muatUsulan();
    daftar.unshift(item);
    try { localStorage.setItem(KUNCI_USULAN, JSON.stringify(daftar.slice(0, 20))); } catch (err) {}
    ASPIRASI.unshift(item);
    const grid = document.getElementById('gridAspirasi');
    grid.insertAdjacentHTML('afterbegin', `
      <article class="flex items-start justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm" data-aspirasi="${item.id}" data-cari="${(judul + ' ' + kategori + ' ' + ringkasan).toLowerCase()}">
        <div class="flex-1">
          <div class="flex flex-wrap items-center gap-2"><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">${kategori}</span><span class="badge-status bg-slate-100 text-slate-700">TERBUKA</span></div>
          <h3 class="mt-3 font-extrabold text-blue-950">${escapeHtml(judul)}</h3>
          <p class="mt-1 text-sm text-slate-600">${escapeHtml(ringkasan)}</p>
        </div>
        <div class="flex shrink-0 flex-col items-center rounded-xl border-2 border-blue-200 px-4 py-2 text-blue-800"><span class="text-lg">▲</span><span class="text-sm font-extrabold">1</span></div>
      </article>`);
    e.target.reset();
    terapkanFilterAspirasi();
    sinkronSuara();
    toast('Aspirasimu berhasil ditambahkan.');
  });
}
