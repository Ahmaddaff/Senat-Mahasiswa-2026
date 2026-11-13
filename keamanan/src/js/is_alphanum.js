// Cek Alfanumerik — implementasi JavaScript

export function is_alphanum(...args) {
  const [s]=args; return /^[a-zA-Z0-9\s]+$/.test(s);
}
