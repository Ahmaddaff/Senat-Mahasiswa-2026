// Distribusi Status — implementasi JavaScript

export function distribusi_status(...args) {
  const [arr]=args, o={}; for(const d of arr) o[d.status]=(o[d.status]||0)+1; return o;
}
