function initExport() {
  document.getElementById('eksporLegislasi')?.addEventListener('click', () => {
    const lines = ['PRODUK LEGISLASI SENAT MAHASISWA 2026', ''];
    LEGISLASI.forEach(d => lines.push(`${d.nomor} | ${d.judul} | ${d.status} | ${d.progres}%`));
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'legislasi-senat-2026.txt';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Ringkasan legislasi diunduh.');
  });
}
