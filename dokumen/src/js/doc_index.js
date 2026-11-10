// Indeks Judul — implementasi JavaScript

export function doc_index(...args) {
  const [arr]=args, o={}; for(const d of arr) o[d.id]=d.judul; return o;
}
