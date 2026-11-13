// Masking Email — implementasi JavaScript

export function mask_email(...args) {
  const [e]=args; const [a,b]=e.split('@'); return a[0]+'***@'+b;
}
