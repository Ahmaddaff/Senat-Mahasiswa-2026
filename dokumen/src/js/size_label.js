// Label Ukuran Berkas — implementasi JavaScript

export function size_label(...args) {
  const [kb]=args; return kb>=1024?(kb/1024).toFixed(1)+' MB':kb+' KB';
}
