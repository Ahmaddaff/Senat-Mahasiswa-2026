// Agenda per Bulan — implementasi JavaScript

export function agenda_bulan(...args) {
  const [arr]=args,o={}; for(const a of arr){const m=a.tanggal.slice(0,7);o[m]=(o[m]||0)+1;} return o;
}
