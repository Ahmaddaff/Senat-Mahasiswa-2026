// Kunci Urut Nomor — implementasi JavaScript

export function nomor_sort_key(...args) {
  const [d]=args; return [d.tahun||0, d.nomor||''];
}
