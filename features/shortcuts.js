function initShortcuts() {
  addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName || '';
    const typing = /INPUT|TEXTAREA|SELECT/.test(tag);
    if (e.key === '/' && !typing) {
      e.preventDefault();
      document.getElementById('cariPortal')?.focus();
    }
    if (e.key.toLowerCase() === 'r' && !typing && !e.ctrlKey && !e.metaKey) {
      document.getElementById('cariPortal').value = '';
      document.querySelector('[data-kat-leg="SEMUA"]')?.click();
      document.querySelector('[data-status-asp="SEMUA"]')?.click();
      terapkanFilterLegislasi(); terapkanFilterAspirasi();
      toast('Filter dikosongkan.');
    }
    if (e.key === 'Escape' && !typing) {
      const input = document.getElementById('cariPortal');
      if (input && input.value) { input.value = ''; input.dispatchEvent(new Event('input')); }
    }
  });
}
