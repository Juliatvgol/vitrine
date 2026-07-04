# Vitrine — Gestão de Vendas (Roupas & Perfumes)

SaaS simples para controlar pedidos, vendas, gastos, lucro e forma de
pagamento da sua loja de roupas e perfumes. Feito com **Next.js 14**,
**Tailwind CSS** e **Supabase** (banco de dados + login), pronto para
publicar na **Vercel**.

## O que já vem pronto

- Login e cadastro de conta (Supabase Auth)
- Cada usuário só vê os próprios dados (Row Level Security)
- Cadastro de vendas com: produto, categoria (roupa/perfume), valor gasto,
  valor de venda, **lucro calculado automaticamente**, forma de pagamento,
  data do pedido, data da venda e status (pendente/vendido)
- Painel com lucro total, receita, total gasto, pedidos pendentes,
  gráfico de lucro por mês e distribuição por forma de pagamento
- Busca e filtros por categoria e forma de pagamento
- Visual próprio em rosa, responsivo (funciona bem no celular)

---

## Passo 1 — Criar o banco no Supabase

1. Crie um projeto em [supabase.com](https://supabase.com) (gratuito).
2. No painel do projeto, vá em **SQL Editor** → **New query**.
3. Abra o arquivo `supabase/schema.sql` deste projeto, copie todo o
   conteúdo, cole no editor e clique em **Run**.
   - Isso cria a tabela `vendas` já com a segurança configurada (cada
     pessoa só acessa as próprias vendas).
4. Vá em **Project Settings → API** e copie:
   - **Project URL**
   - **anon public key**

Se quiser desativar a confirmação por e-mail no cadastro (útil para testar
rápido), vá em **Authentication → Providers → Email** e desligue
"Confirm email".

## Passo 2 — Rodar localmente (opcional, para testar antes de publicar)

```bash
npm install
cp .env.local.example .env.local
```

Edite `.env.local` e cole a URL e a chave que você copiou no Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
```

Depois:

```bash
npm run dev
```

Abra http://localhost:3000 — crie uma conta e comece a cadastrar vendas.

## Passo 3 — Publicar na Vercel

1. Suba este projeto para um repositório no GitHub (crie um repositório
   vazio e faça `git init`, `git add .`, `git commit`, `git push`).
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e
   importe o repositório.
3. Nas configurações do projeto, adicione as **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (os mesmos valores do `.env.local`)
4. Clique em **Deploy**. Em cerca de um minuto seu site estará no ar.

Pronto — o mesmo banco do Supabase fica acessível dali para frente; ao
cadastrar mais vendas pelo site publicado, tudo é salvo lá.

---

## Estrutura do projeto

```
app/
  login/           página de entrar/criar conta
  (painel)/
    dashboard/     indicadores e gráfico de lucro
    vendas/        lista, cadastro, edição e exclusão de vendas
components/        Sidebar, tabela, modal de formulário, gráfico, cards
context/           controle de sessão do usuário
lib/               cliente do Supabase e formatação (moeda, datas)
supabase/schema.sql  script para criar a tabela no Supabase
```

## Próximos passos sugeridos

- Adicionar upload de foto do produto (Supabase Storage)
- Relatório exportável em PDF ou Excel
- Cadastro de estoque separado das vendas
- Convite de mais de um usuário por loja (hoje os dados são por conta)

Qualquer uma dessas melhorias pode ser pedida depois — a base já está
pronta para crescer.
