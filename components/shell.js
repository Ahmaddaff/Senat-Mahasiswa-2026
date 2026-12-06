const SHELL = {
  announcement: `
    <div class="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-amber-300 sm:text-sm">
      🏛️ Transparansi Regulasi Kampus &nbsp;·&nbsp; Senat Mahasiswa Universitas Amikom Purwokerto 2026
    </div>`,
  navbar: `
    <header class="sticky top-0 z-40 border-b border-blue-100 bg-white/90 backdrop-blur">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Navigasi utama">
        <a href="#beranda" class="flex items-center gap-2 font-extrabold text-blue-900"><span class="grid h-9 w-9 place-items-center rounded-xl bg-blue-800 text-sm text-white">SM</span><span>Senat 2026</span></a>
        <div class="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <a href="#legislasi" class="hover:text-blue-800">Legislasi</a>
          <a href="#aspirasi" class="hover:text-blue-800">Aspirasi</a>
          <a href="#agenda" class="hover:text-blue-800">Agenda</a>
          <a href="#struktur" class="hover:text-blue-800">Pengurus</a>
        </div>
        <a href="#aspirasi" class="rounded-full bg-blue-800 px-5 py-2 text-sm font-bold text-white hover:bg-blue-900">Sampaikan Aspirasi</a>
      </nav>
    </header>`,
  backToTop: `<button type="button" id="keAtas" aria-label="Kembali ke atas" class="fixed bottom-20 right-5 z-40 hidden rounded-full bg-blue-800 p-3 text-xl text-white shadow-lg hover:bg-blue-900">↑</button>`,
  footer: `
    <footer class="bg-slate-900 py-12 text-slate-300">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-2 font-extrabold text-white"><span class="grid h-9 w-9 place-items-center rounded-xl bg-blue-700 text-sm">SM</span> Senat Mahasiswa 2026</div>
        <p class="mt-3 max-w-lg text-sm leading-relaxed">Portal transparansi legislasi, aspirasi, dan kegiatan Senat Mahasiswa Universitas Amikom Purwokerto.</p>
        <p class="mt-8 border-t border-slate-800 pt-6 text-xs">&copy; 2026 Senat Mahasiswa Universitas Amikom Purwokerto · #RegulasiTransparan</p>
      </div>
    </footer>`
};
