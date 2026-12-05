function renderStruktur() {
  const cards = STRUKTUR.map(s => `
    <div class="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm">
      <div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-800 text-xl font-extrabold text-white">${s.inisial}</div>
      <h3 class="mt-4 font-extrabold text-blue-950">${s.nama}</h3>
      <p class="mt-1 text-sm font-bold text-amber-700">${s.peran}</p>
      <p class="mt-1 text-xs text-slate-400">${s.divisi}</p>
    </div>`).join('');
  return `
    <section id="struktur" class="bg-white py-14" aria-labelledby="struktur-title">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="struktur-title" class="text-3xl font-extrabold tracking-tight text-blue-950">Struktur Pengurus 2026</h2>
        <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${cards}</div>
      </div>
    </section>`;
}
