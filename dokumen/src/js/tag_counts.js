// Frekuensi Tag — implementasi JavaScript

export function tag_counts(...args) {
  const [arr]=args,o={}; for(const d of arr) for(const t of d.tags||[]) o[t]=(o[t]||0)+1; return o;
}
