// Supabase Edge Function — webhook Mercado Pago
// Esta versão é um esqueleto seguro: NÃO coloque a Service Role Key no HTML.
// Configure SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY e MP_ACCESS_TOKEN como secrets.
//
// O ponto principal é: Mercado Pago -> webhook -> consultar pagamento na API do MP
// -> validar status/valor -> atualizar usuarios pelo e-mail/identificador do pagamento.
//
// Antes de produção, associe cada pagamento a um user_id (external_reference)
// e ao plano comprado.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("OK", {status:200});

  const body = await req.json().catch(() => ({}));
  const paymentId =
    body?.data?.id ??
    body?.id ??
    null;

  if (!paymentId) return new Response("ignored", {status:200});

  // TODO: consultar o pagamento diretamente na API oficial do Mercado Pago
  // usando MP_ACCESS_TOKEN e NÃO confiar somente no payload recebido.
  //
  // const mp = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
  //   headers: { Authorization: `Bearer ${Deno.env.get("MP_ACCESS_TOKEN")}` }
  // });
  // const payment = await mp.json();
  //
  // Validar:
  // payment.status === "approved"
  // payment.transaction_amount === valor esperado
  // payment.external_reference === user_id
  //
  // Depois:
  // const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
  // await admin.from("usuarios").update({
  //   ativo:true, plano:"mensal", expira_em: ...
  // }).eq("id", payment.external_reference);

  return new Response("received", {status:200});
});
