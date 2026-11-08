// Suara per Kategori — implementasi JavaScript

export function suara_per_kategori(...args) {
  const [arr]=args, o={}; for(const a of arr) o[a.kategori]=(o[a.kategori]||0)+a.suara; return o;
}
