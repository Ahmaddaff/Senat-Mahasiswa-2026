// Validasi Payload — implementasi JavaScript

export function validate_payload(...args) {
  const [d]=args; return ['judul','kategori','ringkasan'].every(k=>d[k]);
}
