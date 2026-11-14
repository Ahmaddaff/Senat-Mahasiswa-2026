// Kelompokkan Kasus Uji — implementasi JavaScript

export function group_by(...args) {
  const [arr]=args,o={}; for(const c of arr)(o[c.suite]||=[]).push(c); return o;
}
