// Status Jaringan — implementasi JavaScript

export function network_status(...args) {
  const [ok]=args; return ok?'online':'offline';
}
