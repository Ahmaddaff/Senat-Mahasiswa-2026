// Luminansi Relatif — implementasi JavaScript

export function luminance(...args) {
  const ch=c=>{c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);};
  const [r,g,b]=args; return 0.2126*ch(r)+0.7152*ch(g)+0.0722*ch(b);
}
