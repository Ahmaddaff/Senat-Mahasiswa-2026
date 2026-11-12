// Antrean Sinkronisasi — implementasi JavaScript

export function offline_queue(...args) {
  const [q,item]=args; return [...q,item].slice(-20);
}
