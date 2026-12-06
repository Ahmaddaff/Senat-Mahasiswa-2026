function renderLegislasi() {
  const cards = LEGISLASI.map(d => `
    <article class="flex flex-col rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" data-legislasi="${d.kategori}" data-cari="${(d.judul + ' ' + d.nomor + ' ' + d.ringkasan + ' ' + d.tags.join(' ')).toLowerCase()}">
      <div class="flex items-center justify-between gap-2">
        <span class="rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-800">${d.kategori}</span>
        <span class="badge-status ${d.status === 'BERLAKU' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${d.status}</span>
      </div>
      <p class="mt-3 text-xs font-bold text-slate-400">${d.nomor} · ${d.tahun}</p>
      <h3 class="mt-1 font-extrabold text-blue-950">${d.judul}</h3>
      <p class="mt-2 flex-1 text-sm text-slate-600">${d.ringkasan}</p>
      <div class="mt-4">
        <div class="flex justify-between text-xs font-bold text-slate-500"><span>Progres</span><span>${d.progres}%</span></div>
        <div class="progress-track mt-1"><div class="progress-fill" style="width:${d.progres}%"></div></div>
      </div>
    </article>`).join('');
  return `
    <section id="legislasi" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="legislasi-title">
      <h2 id="legislasi-title" class="text-3xl font-extrabold tracking-tight text-blue-950">Produk Legislasi</h2>
      <p class="mt-2 text-slate-600">Dokumen hukum dan rancangan yang sedang dibahas Senat.</p>
      <div id="filterLegislasi" class="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori legislasi"></div>
      <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p id="hasilLegislasi" role="status" aria-live="polite" class="text-sm text-slate-500"></p>
        <button type="button" id="eksporLegislasi" class="rounded-full border-2 border-blue-200 px-4 py-1.5 text-xs font-bold text-blue-800 hover:border-blue-400">Unduh ringkasan (.txt)</button>
      </div>
      <div id="gridLegislasi" class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </section>`;
}
