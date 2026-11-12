// Daftar Ukuran Ikon — implementasi JavaScript

export function icon_sizes(...args) {
  const [arr]=args; return arr.map(s=>`${s}x${s}`);
}
