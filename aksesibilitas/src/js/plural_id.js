// Kata Jamak Indonesia — implementasi JavaScript

export function plural_id(...args) {
  const [n,w]=args; return n===1?w:w+'s';
}
