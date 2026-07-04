-- ============================================================
-- Vitrine — schema do Supabase
-- Rode este script inteiro no SQL Editor do seu projeto Supabase
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists public.vendas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  produto text not null,
  categoria text not null check (categoria in ('roupa', 'perfume')),
  valor_gasto numeric(10,2) not null default 0,
  valor_venda numeric(10,2) not null default 0,
  lucro numeric(10,2) generated always as (valor_venda - valor_gasto) stored,
  forma_pagamento text not null check (
    forma_pagamento in ('pix', 'dinheiro', 'cartao_credito', 'cartao_debito', 'boleto', 'outro')
  ),
  status text not null default 'vendido' check (status in ('pendente', 'vendido')),
  data_pedido date,
  data_venda date,
  observacoes text,
  created_at timestamptz not null default now()
);

-- Índices úteis para os filtros e o dashboard
create index if not exists vendas_user_id_idx on public.vendas (user_id);
create index if not exists vendas_data_venda_idx on public.vendas (data_venda);
create index if not exists vendas_categoria_idx on public.vendas (categoria);

-- Row Level Security: cada usuário só enxerga e mexe nos próprios registros
alter table public.vendas enable row level security;

create policy "Usuários veem apenas suas vendas"
  on public.vendas for select
  using (auth.uid() = user_id);

create policy "Usuários inserem apenas suas vendas"
  on public.vendas for insert
  with check (auth.uid() = user_id);

create policy "Usuários atualizam apenas suas vendas"
  on public.vendas for update
  using (auth.uid() = user_id);

create policy "Usuários apagam apenas suas vendas"
  on public.vendas for delete
  using (auth.uid() = user_id);
