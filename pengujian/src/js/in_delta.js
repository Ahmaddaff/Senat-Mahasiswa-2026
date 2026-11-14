// Bandingkan dengan Toleransi — implementasi JavaScript

export function in_delta(...args) {
  const [a,b,eps]=args; return Math.abs(a-b)<=eps;
}
