/* Origem do contato nas páginas internas (17/12/2026): mesma regra da página inicial.
   Quem chega com ?origem=instagram|guia|google|doctoralia (ou vindo do Instagram) manda no WhatsApp
   uma mensagem que já diz de onde veio. */
(function(){
  var q = new URLSearchParams(location.search);
  var origem = (q.get("origem") || q.get("utm_source") || "").toLowerCase();
  if(!origem && /instagram\.com/i.test(document.referrer || "")) origem = "instagram";
  var textos = {
    instagram: "Olá, tudo bem? Vi a Dra. Izabella Brunoro no Instagram e gostaria de agendar um horário.",
    guia: "Olá, tudo bem? Recebi o guia da Dra. Izabella Brunoro pelo Instagram e gostaria de agendar um horário.",
    google: "Olá, tudo bem? Encontrei a Dra. Izabella Brunoro no Google e gostaria de agendar um horário.",
    doctoralia: "Olá, tudo bem? Encontrei a Dra. Izabella Brunoro na Doctoralia e gostaria de agendar um horário."
  };
  var texto = textos[origem];
  if(!texto) return;
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){
    try { var u = new URL(a.href); u.searchParams.set("text", texto); a.href = u.toString(); } catch(e){}
  });
})();
