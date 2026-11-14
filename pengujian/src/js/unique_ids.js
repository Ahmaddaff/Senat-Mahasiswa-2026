// Cek ID Unik — implementasi JavaScript

export function unique_ids(...args) {
  const [arr]=args, ids=arr.map(x=>x.id); return new Set(ids).size===ids.length;
}
