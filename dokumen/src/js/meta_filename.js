// Nama Berkas Metadata — implementasi JavaScript

export function meta_filename(...args) {
  const [d]=args; return d.nomor.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.txt';
}
