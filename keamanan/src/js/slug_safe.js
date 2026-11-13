// Slug Aman — implementasi JavaScript

export function slug_safe(...args) {
  const [s]=args; return s.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');
}
