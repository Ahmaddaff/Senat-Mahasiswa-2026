// Aspirasi Teratas — implementasi JavaScript

export function top_aspirasi(...args) {
  const [arr,n=3]=args; return [...arr].sort((a,b)=>b.suara-a.suara).slice(0,n);
}
