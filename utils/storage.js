const KUNCI_VOTE = 'senat-2026-vote';

function muatVote() {
  try { const v = JSON.parse(localStorage.getItem(KUNCI_VOTE) || '[]'); return Array.isArray(v) ? v : []; }
  catch (e) { return []; }
}

function simpanVote(id) {
  const daftar = muatVote();
  if (daftar.includes(id)) return false;
  daftar.push(id);
  try { localStorage.setItem(KUNCI_VOTE, JSON.stringify(daftar)); } catch (e) {}
  return true;
}
