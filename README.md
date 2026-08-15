# FootStats Pro — melhorias implementadas

## O que mudou

1. **Autenticação**
   - Remove o armazenamento de senha como base64.
   - Usa Supabase Auth.
   - Sessão usa access token do Supabase.
   - Perfil fica vinculado ao `auth.users.id`.

2. **Segurança do banco**
   - RLS habilitado.
   - Usuário só pode consultar o próprio perfil.
   - O navegador não pode alterar `ativo`, `plano` ou `expira_em`.

3. **Pagamento**
   - Mantém os links atuais do Mercado Pago.
   - A arquitetura passa a permitir confirmação automática por webhook.
   - A confirmação deve ser feita no servidor consultando o pagamento diretamente no Mercado Pago.
   - Nunca coloque `MP_ACCESS_TOKEN` ou `SUPABASE_SERVICE_ROLE_KEY` no HTML.

4. **Estrutura**
   - `footstats_auth_v2.html`: nova tela de acesso.
   - `supabase_schema.sql`: estrutura e políticas.
   - `supabase/functions/mercadopago-webhook/index.ts`: base do webhook.
   - `README.md`: instruções.

## Configuração

No HTML, preencha somente:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Não coloque Service Role Key no frontend.

## Importante sobre o Mercado Pago

Os links de pagamento existentes são links fixos. Para automatizar a identificação do comprador, o ideal é migrar para criação de preferência/pagamento pelo backend, usando `external_reference = user_id`.

Assim o fluxo fica:

Cadastro -> login -> backend cria cobrança -> Mercado Pago -> webhook -> backend valida pagamento -> ativa usuário -> usuário abre o app.

## Próxima etapa

Depois de colocar estes arquivos no projeto, integrar o `futebol_stats_pro_v26.html` para verificar a sessão Supabase em vez de confiar somente em `localStorage`.
