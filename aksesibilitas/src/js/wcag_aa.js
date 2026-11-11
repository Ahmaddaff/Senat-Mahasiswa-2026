// Lulus WCAG AA — implementasi JavaScript

export function wcag_aa(...args) {
  return contrast_ratio(args[0], args[1]) >= 4.5;
}
