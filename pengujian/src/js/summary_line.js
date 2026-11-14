// Baris Ringkasan — implementasi JavaScript

export function summary_line(...args) {
  const [p,t]=args; return `${p}/${t} lulus (${t?Math.round(p/t*100):0}%)`;
}
