function initVoting() {
  const grid = document.getElementById('gridAspirasi');
  grid.addEventListener('click', e => {
    const btn = e.target.closest('[data-vote]');
    if (!btn) return;
    const id = btn.dataset.vote;
    if (muatVote().includes(id)) { toast('Kamu sudah mendukung aspirasi ini.'); return; }
    if (!simpanVote(id)) return;
    const item = ASPIRASI.find(a => a.id === id);
    if (item) { item.suara += 1; sinkronSuara(); toast('Dukungan tercatat. Terima kasih!'); }
  });
}

function sinkronSuara() {
  const vote = muatVote();
  ASPIRASI.forEach(a => {
    if (vote.includes(a.id) && a.suara === 0) a.suara = 1;
    const el = document.querySelector('[data-suara="' + a.id + '"]');
    if (el) el.textContent = a.suara;
    const btn = document.querySelector('[data-vote="' + a.id + '"]');
    if (btn && vote.includes(a.id)) {
      btn.classList.add('border-blue-600', 'bg-blue-100');
      btn.setAttribute('aria-pressed', 'true');
      btn.disabled = true;
    }
  });
  const bar = document.getElementById('totalSuaraBar');
  if (bar) bar.textContent = ASPIRASI.reduce((s, a) => s + a.suara, 0);
}
