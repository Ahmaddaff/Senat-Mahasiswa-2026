// Total Suara Aspirasi — implementasi JavaScript

export function total_suara(...args) {
  const [arr]=args; return arr.reduce((s,a)=>s+a.suara,0);
}
