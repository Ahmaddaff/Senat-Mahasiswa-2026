// Batasi Panjang Input — implementasi JavaScript

export function safe_length(...args) {
  const [s,n]=args; return String(s).slice(0,n);
}
