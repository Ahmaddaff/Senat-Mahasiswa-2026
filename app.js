/* Portal Senat Mahasiswa 2026 — client bootstrap */
function init() {
  document.getElementById('announcement').innerHTML = SHELL.announcement;
  document.getElementById('navbar').innerHTML = SHELL.navbar;
  document.getElementById('footer').innerHTML = SHELL.footer;
  document.getElementById('hero').innerHTML = HERO;
  document.getElementById('stats').innerHTML = renderStats();
  document.getElementById('legislasi').innerHTML = SEARCH_BAR + renderLegislasi();
  ASPIRASI.unshift(...muatUsulan());
  document.getElementById('aspirasi').innerHTML = renderAspirasi();
  document.getElementById('agenda').innerHTML = renderAgenda();
  document.getElementById('struktur').innerHTML = renderStruktur();
  document.getElementById('mobilebar').innerHTML = MOBILE_BAR;
  document.body.insertAdjacentHTML('beforeend', SHELL.backToTop);
  const keAtas = document.getElementById('keAtas');
  addEventListener('scroll', () => keAtas.classList.toggle('hidden', scrollY < 400));
  keAtas.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  initFilters();
  initVoting();
  initSearch();
  initShortcuts();
  initScrollSpy();
  initExport();
  initAspirasiForm();
  sinkronSuara();
}
document.addEventListener('DOMContentLoaded', init);
