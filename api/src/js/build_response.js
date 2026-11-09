// Bangun Respons JSON — implementasi JavaScript

export function build_response(...args) {
  const [data,ok=true]=args; return {ok,data};
}
