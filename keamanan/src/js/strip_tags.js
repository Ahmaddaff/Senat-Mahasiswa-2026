// Hapus Tag HTML — implementasi JavaScript

export function strip_tags(...args) {
  const [s]=args; return s.replace(/<[^>]*>/g,'');
}
