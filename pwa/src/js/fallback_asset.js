// Aset Fallback — implementasi JavaScript

export function fallback_asset(...args) {
  const [u]=args; return is_cacheable(u)?u:'/offline.html';
}
