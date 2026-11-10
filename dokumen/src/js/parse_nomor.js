// Parsing Nomor Dokumen — implementasi JavaScript

export function parse_nomor(...args) {
  const [s]=args; const m=s.match(/([A-Z-]+)\s*(\d+)\/(\d{4})/); return m?{jenis:m[1],urut:+m[2],tahun:+m[3]}:{};
}
