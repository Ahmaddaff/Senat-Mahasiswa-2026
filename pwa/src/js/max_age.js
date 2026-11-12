// Header Cache-Control — implementasi JavaScript

export function max_age(...args) {
  const [s]=args; return `public, max-age=${s}`;
}
