// Urutkan Berdasarkan Field — implementasi JavaScript

export function sort_field(...args) {
  const [items,f]=args; return [...items].sort((a,b)=>String(a[f]).localeCompare(String(b[f])));
}
