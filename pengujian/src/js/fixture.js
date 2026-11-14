// Buat Fixture Uji — implementasi JavaScript

export function fixture(...args) {
  const [n]=args; return Array.from({length:n},(_,i)=>({id:i,judul:`Dok ${i}`}));
}
