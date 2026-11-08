// Rata-rata Progres — implementasi JavaScript

export function rata_progres(...args) {
  const [v]=args; return v.length?Math.round(v.reduce((s,d)=>s+d.progres,0)/v.length*10)/10:0;
}
