const STATUS_META = {
  BERLAKU: { cls: 'bg-emerald-100 text-emerald-800', label: 'Berlaku' },
  'DALAM PENGAJIAN': { cls: 'bg-amber-100 text-amber-800', label: 'Dalam Pengajian' },
  SELESAI: { cls: 'bg-emerald-100 text-emerald-800', label: 'Selesai' },
  DITINDAKLANJUTI: { cls: 'bg-blue-100 text-blue-800', label: 'Ditindaklanjuti' },
  TERBUKA: { cls: 'bg-slate-100 text-slate-700', label: 'Terbuka' }
};

function statusBadge(status) {
  const meta = STATUS_META[status] || { cls: 'bg-slate-100 text-slate-700', label: status };
  return `<span class="badge-status ${meta.cls}">${meta.label}</span>`;
}
