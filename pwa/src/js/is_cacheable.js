// Cek Bisa Di-cache — implementasi JavaScript

export function is_cacheable(...args) {
  const [u]=args; return /\.(js|css|png|html|woff2)$/.test(u);
}
