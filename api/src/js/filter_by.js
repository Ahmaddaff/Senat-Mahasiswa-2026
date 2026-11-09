// Filter Berdasarkan Field — implementasi JavaScript

export function filter_by(...args) {
  const [items,f,v]=args; return items.filter(x=>x[f]===v);
}
