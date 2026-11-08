// Persentase dari Total — implementasi JavaScript

export function persentase(...args) {
  const [v,t]=args; return t ? Math.round(v/t*1000)/10 : 0;
}
