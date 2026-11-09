// Buat Slug URL — implementasi JavaScript

export function sanitize_slug(...args) {
  const [s]=args; return s.toLowerCase().replace(/[^a-z0-9\s]/g,'').trim().replace(/\s+/g,'-');
}
