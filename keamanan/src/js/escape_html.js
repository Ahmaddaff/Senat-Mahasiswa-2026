// Escape HTML — implementasi JavaScript

export function escape_html(...args) {
  const [s]=args; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
