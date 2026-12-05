function renderAspirasi() {
  const cards = ASPIRASI.map(a => `
    <article class="flex items-start justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm" data-aspirasi="${a.id}" data-cari="${(a.judul + ' ' + a.kategori + ' ' + a.ringkasan).toLowerCase()}">
      <div class="flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">${a.kategori}</span>
          <span class="badge-status ${a.status === 'SELESAI' ? 'bg-emerald-100 text-emerald-800' : a.status === 'DITINDAKLANJUTI' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}">${a.status}</span>
          <span class="text-xs text-slate-400">${a.tanggal}</span>
        </div>
        <h3 class="mt-3 font-extrabold text-blue-950">${a.judul}</h3>
        <p class="mt-1 text-sm text-slate-600">${a.ringkasan}</p>
      </div>
      <button type="button" data-vote="${a.id}" aria-label="Dukung aspirasi ${a.judul}" class="flex shrink-0 flex-col items-center rounded-xl border-2 border-blue-200 px-4 py-2 text-blue-800 transition hover:border-blue-500 hover:bg-blue-50">
        <span class="text-lg">▲</span><span class="text-sm font-extrabold" data-suara="${a.id}">${a.suara}</span>
      </button>
    </article>`).join('');
  return `
    <section id="aspirasi" class="bg-white py-14" aria-labelledby="aspirasi-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="aspirasi-title" class="text-3xl font-extrabold tracking-tight text-blue-950">Papan Aspirasi</h2>
        <p class="mt-2 text-slate-600">Dukung usulan yang paling kamu pedulikan. Satu suara per perangkat untuk tiap aspirasi.</p>
        <div id="filterAspirasi" class="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter status aspirasi"></div>
        <div id="gridAspirasi" class="mt-4 space-y-4">${cards}</div>
      </div>
    </section>`;
}
