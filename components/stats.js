function renderStats() {
  const totalDok = LEGISLASI.length;
  const berlaku = LEGISLASI.filter(d => d.status === 'BERLAKU').length;
  const totalSuara = ASPIRASI.reduce((s, a) => s + a.suara, 0);
  const agendaAktif = AGENDA.filter(a => !a.selesai).length;
  return `
    <section class="bg-white py-10" aria-label="Ringkasan statistik">
      <div class="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div class="rounded-2xl bg-blue-50 p-5"><span class="block text-3xl font-extrabold text-blue-900">${totalDok}</span><span class="text-sm font-semibold text-slate-600">Produk legislasi</span></div>
        <div class="rounded-2xl bg-emerald-50 p-5"><span class="block text-3xl font-extrabold text-emerald-800">${berlaku}</span><span class="text-sm font-semibold text-slate-600">Berlaku saat ini</span></div>
        <div class="rounded-2xl bg-amber-50 p-5"><span class="block text-3xl font-extrabold text-amber-800">${totalSuara}</span><span class="text-sm font-semibold text-slate-600">Suara aspirasi</span></div>
        <div class="rounded-2xl bg-slate-100 p-5"><span class="block text-3xl font-extrabold text-slate-900">${agendaAktif}</span><span class="text-sm font-semibold text-slate-600">Agenda mendatang</span></div>
      </div>
    </section>`;
}
