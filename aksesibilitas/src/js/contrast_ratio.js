// Rasio Kontras WCAG — implementasi JavaScript

export function contrast_ratio(...args) {
  const L=c=>{const ch=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*ch(c[0])+0.7152*ch(c[1])+0.0722*ch(c[2]);};
  const a=L(args[0]),b=L(args[1]); const [hi,lo]=a>b?[a,b]:[b,a]; return Math.round((hi+0.05)/(lo+0.05)*100)/100;
}
