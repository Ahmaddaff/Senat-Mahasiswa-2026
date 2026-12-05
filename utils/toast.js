function toast(pesan) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = pesan;
  el.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.add('hidden'), 2400);
}
