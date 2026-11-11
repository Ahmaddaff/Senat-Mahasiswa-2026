// Batasi Panjang Label — implementasi JavaScript

export function truncate_aria(...args) {
  const [s,n]=args; return s.length<=n?s:s.slice(0,n-1)+'…';
}
