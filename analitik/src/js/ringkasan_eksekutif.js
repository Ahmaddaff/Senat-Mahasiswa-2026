// Ringkasan Eksekutif — implementasi JavaScript

export function ringkasan_eksekutif(...args) {
  const [d,a]=args; return {dokumen:d.length,berlaku:d.filter(x=>x.status==='BERLAKU').length,aspirasi:a.length,suara:a.reduce((s,x)=>s+x.suara,0)};
}
