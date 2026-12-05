function renderAgenda() {
  const rows = AGENDA.slice().sort((a,b) => a.tanggal.localeCompare(b.tanggal)).map(a => `
    <li class="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
      <div><p class="text-xs font-bold text-blue-700">${a.tanggal} · ${a.jenis}</p><p class="font-bold ${a.selesai ? 'text-slate-400 line-through' : 'text-blue-950'}">${a.judul}</p></div>
      <span class="rounded-full ${a.selesai ? 'bg-slate-200 text-slate-600' : 'bg-emerald-100 text-emerald-800'} px-3 py-1 text-xs font-bold">${a.selesai ? 'Selesai' : a.lokasi}</span>
    </li>`).join('');
  return `
    <section id="agenda" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="agenda-title">
      <h2 id="agenda-title" class="text-3xl font-extrabold tracking-tight text-blue-950">Agenda &amp; Kegiatan</h2>
      <ul class="mt-6 space-y-3">${rows}</ul>
    </section>`;
}
