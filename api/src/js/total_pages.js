// Total Halaman — implementasi JavaScript

export function total_pages(...args) {
  const [n,size]=args; return n?Math.ceil(n/size):1;
}
