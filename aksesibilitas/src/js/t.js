// Ambil Terjemahan — implementasi JavaScript

export function t(...args) {
  const [d,key]=args; return d[key] ?? key;
}
