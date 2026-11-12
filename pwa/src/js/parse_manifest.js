// Validasi Manifest — implementasi JavaScript

export function parse_manifest(...args) {
  const [m]=args; return ['name','start_url','display'].every(k=>m[k]);
}
