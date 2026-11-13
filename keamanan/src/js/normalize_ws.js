// Normalisasi Spasi — implementasi JavaScript

export function normalize_ws(...args) {
  const [s]=args; return String(s).trim().replace(/\s+/g,' ');
}
