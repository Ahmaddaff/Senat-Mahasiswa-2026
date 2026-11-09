// Respons Error — implementasi JavaScript

export function error_response(...args) {
  const [pesan,kode]=args; return {ok:false,error:pesan,status:kode};
}
