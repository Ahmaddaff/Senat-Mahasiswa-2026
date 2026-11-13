// Deteksi Tag Script — implementasi JavaScript

export function has_script(...args) {
  const [s]=args; return /<script/i.test(String(s));
}
