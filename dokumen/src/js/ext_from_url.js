// Ekstensi dari URL — implementasi JavaScript

export function ext_from_url(...args) {
  const [u]=args; const p=u.split('?')[0].split('/').pop(); return p.includes('.')?p.split('.').pop().toLowerCase():'';
}
