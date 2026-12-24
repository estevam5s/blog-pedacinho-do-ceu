-- Blog do Pedacinho do Céu: tabelas blog_*, no Supabase da VPS.
-- O site entra com o papel blog_app, que só alcança estas tabelas. Pode rodar de novo sem perder dados.
begin;
do $$ begin if not exists (select 1 from pg_roles where rolname='blog_app') then create role blog_app nologin noinherit; end if; end $$;
grant blog_app to authenticator;
grant usage on schema public to blog_app;

create table if not exists blog_usuarios (id uuid primary key default gen_random_uuid(), email text not null unique check (email=lower(email)), nome text not null default '', senha text not null, criado_em timestamptz not null default now());
create table if not exists blog_sessoes (id text primary key, usuario uuid not null references blog_usuarios on delete cascade, criado_em timestamptz not null default now(), visto_em timestamptz not null default now(), expira_em timestamptz not null, aparelho text not null default '');
create table if not exists blog_limites (id bigserial primary key, chave text not null, quando timestamptz not null default now());
create index if not exists blog_limites_chave on blog_limites(chave, quando);

create table if not exists blog_midia (id uuid primary key default gen_random_uuid(), nome text not null, tipo text not null check (tipo in ('image/webp','image/png','image/jpeg','image/gif')), largura int not null, altura int not null, tamanho int not null, alt text not null default '', cor text not null default '', dados bytea not null, criado_em timestamptz not null default now());
create table if not exists blog_autores (id uuid primary key default gen_random_uuid(), nome text not null check (length(nome) between 1 and 80), slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), bio text not null default '', cidade text not null default '', site text not null default '' check (site='' or site ~ '^https?://'), foto uuid references blog_midia on delete set null, criado_em timestamptz not null default now());
create table if not exists blog_tags (id uuid primary key default gen_random_uuid(), nome text not null check (length(nome) between 1 and 60), slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), descricao text not null default '', capa uuid references blog_midia on delete set null, ordem int not null default 0, popular boolean not null default true, criado_em timestamptz not null default now());

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(), tipo text not null default 'post' check (tipo in ('post','pagina')),
  titulo text not null default '' check (length(titulo)<=200), slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), resumo text not null default '',
  conteudo text not null default '', capa uuid references blog_midia on delete set null, capa_alt text not null default '', capa_legenda text not null default '',
  autor uuid references blog_autores on delete set null, tags uuid[] not null default '{}', estado text not null default 'rascunho' check (estado in ('rascunho','publicado','lixeira')),
  destaque boolean not null default false, publicado_em timestamptz, seo_titulo text not null default '', seo_descricao text not null default '', no_google boolean not null default true,
  minutos int not null default 1, criado_em timestamptz not null default now(), alterado_em timestamptz not null default now(),
  check (estado<>'publicado' or publicado_em is not null));
create index if not exists blog_posts_lista on blog_posts(tipo, estado, publicado_em desc);
create table if not exists blog_versoes (id bigserial primary key, post uuid not null references blog_posts on delete cascade, quando timestamptz not null default now(), dados jsonb not null);
create index if not exists blog_versoes_post on blog_versoes(post, quando desc);

create table if not exists blog_aparencia (id bigserial primary key, situacao text not null check (situacao in ('rascunho','no_ar','antiga')), quando timestamptz not null default now(), nota text not null default '', dados jsonb not null);
create unique index if not exists blog_aparencia_uma on blog_aparencia(situacao) where situacao in ('rascunho','no_ar');

-- visitas somadas por hora, sem guardar quem visitou
create table if not exists blog_visitas (hora timestamptz not null, caminho text not null, origem text not null default '', aparelho text not null default '', n int not null default 1, primary key (hora, caminho, origem, aparelho));
create table if not exists blog_inscritos (id uuid primary key default gen_random_uuid(), email text not null unique check (email=lower(email)), origem text not null default '', ativo boolean not null default true, chave uuid not null default gen_random_uuid(), criado_em timestamptz not null default now());
create table if not exists blog_mensagens (id uuid primary key default gen_random_uuid(), nome text not null, email text not null, texto text not null, estado text not null default 'nova' check (estado in ('nova','lida','arquivada')), criado_em timestamptz not null default now());
create table if not exists blog_registro (id bigserial primary key, quando timestamptz not null default now(), acao text not null, alvo text not null default '', detalhe text not null default '');
create table if not exists blog_desvios (id uuid primary key default gen_random_uuid(), de text not null unique check (de ~ '^/'), para text not null check (para ~ '^(/|https?://)'), criado_em timestamptz not null default now());

-- a versão anterior de um post fica guardada quando o texto muda (no máximo uma a cada 5 minutos, 60 por post)
create or replace function blog_guardar_versao() returns trigger language plpgsql set search_path=public as $$
begin
  new.alterado_em := now();
  if (old.titulo,old.conteudo,old.resumo,old.capa) is distinct from (new.titulo,new.conteudo,new.resumo,new.capa) and (old.titulo<>'' or old.conteudo<>'')
     and not exists (select 1 from blog_versoes where post=old.id and quando>now()-interval '5 minutes') then
    insert into blog_versoes(post,dados) values (old.id, to_jsonb(old));
    delete from blog_versoes where post=old.id and id not in (select id from blog_versoes where post=old.id order by quando desc limit 60);
  end if;
  -- endereço novo de post que já esteve no ar: o antigo passa a levar ao novo
  if old.slug<>new.slug and old.publicado_em is not null then
    delete from blog_desvios where de='/'||new.slug;
    update blog_desvios set para='/'||new.slug where para='/'||old.slug;
    insert into blog_desvios(de,para) values ('/'||old.slug,'/'||new.slug) on conflict (de) do update set para=excluded.para;
  end if;
  return new;
end $$;
drop trigger if exists blog_posts_versao on blog_posts; create trigger blog_posts_versao before update on blog_posts for each row execute function blog_guardar_versao();
create or replace function blog_tag_saiu() returns trigger language plpgsql set search_path=public as $$ begin update blog_posts set tags=array_remove(tags,old.id) where old.id=any(tags); return old; end $$;
drop trigger if exists blog_tags_saiu on blog_tags; create trigger blog_tags_saiu after delete on blog_tags for each row execute function blog_tag_saiu();

create or replace function blog_visita(p_caminho text, p_origem text, p_aparelho text) returns void language sql set search_path=public as $$
  insert into blog_visitas(hora,caminho,origem,aparelho) values (date_trunc('hour',now()),left(p_caminho,200),left(p_origem,100),left(p_aparelho,20))
  on conflict (hora,caminho,origem,aparelho) do update set n=blog_visitas.n+1 $$;
/* conta as tentativas da janela e registra mais uma; responde se ainda pode */
create or replace function blog_pode(p_chave text, p_max int, p_minutos int) returns boolean language plpgsql set search_path=public as $$
declare n int; begin
  perform pg_advisory_xact_lock(hashtext(p_chave));
  delete from blog_limites where quando<now()-interval '1 day';
  select count(*) into n from blog_limites where chave=p_chave and quando>now()-make_interval(mins=>p_minutos);
  if n>=p_max then return false; end if; insert into blog_limites(chave) values (p_chave); return true; end $$;
create or replace function blog_numeros(p_dias int default 30) returns jsonb language sql stable set search_path=public as $$
  with f as (select (now() at time zone 'America/Sao_Paulo')::date hoje), v as (select (hora at time zone 'America/Sao_Paulo')::date dia, caminho, origem, aparelho, n, hora from blog_visitas where hora>now()-make_interval(days=>p_dias*2+1))
  select jsonb_build_object(
    'dias',(select coalesce(jsonb_agg(jsonb_build_object('dia',d::date,'n',coalesce((select sum(n) from v where dia=d::date),0)) order by d),'[]') from f, generate_series(hoje-(p_dias*2-1),hoje,interval '1 day') d),
    'horas',(select coalesce(jsonb_agg(jsonb_build_object('hora',h,'n',coalesce((select sum(n) from v where hora=h),0)) order by h),'[]') from generate_series(date_trunc('hour',now())-interval '41 hours',date_trunc('hour',now()),interval '1 hour') h),
    'caminhos',(select coalesce(jsonb_agg(x),'[]') from (select caminho,sum(n) n from v,f where dia>hoje-p_dias group by 1 order by 2 desc limit 100) x),
    'origens',(select coalesce(jsonb_agg(x),'[]') from (select origem,sum(n) n from v,f where dia>hoje-p_dias group by 1 order by 2 desc limit 12) x),
    'aparelhos',(select coalesce(jsonb_agg(x),'[]') from (select aparelho,sum(n) n from v,f where dia>hoje-p_dias group by 1 order by 2 desc) x),
    'total',(select coalesce(sum(n),0) from blog_visitas)) $$;
/* publica a aparência do rascunho; a que estava no ar vai para o histórico */
create or replace function blog_publicar_aparencia(p_nota text default '') returns void language plpgsql set search_path=public as $$
declare d jsonb; begin
  select dados into d from blog_aparencia where situacao='rascunho'; if d is null then raise exception 'sem rascunho'; end if;
  update blog_aparencia set situacao='antiga' where situacao='no_ar';
  insert into blog_aparencia(situacao,nota,dados) values ('no_ar',left(p_nota,120),d);
  delete from blog_aparencia where situacao='antiga' and id not in (select id from blog_aparencia where situacao='antiga' order by quando desc limit 40); end $$;

do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname='public' and tablename like 'blog\_%' loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from anon, authenticated, public',t);
    execute format('grant select,insert,update,delete on public.%I to blog_app',t);
    execute format('drop policy if exists do_blog on public.%I',t);
    execute format('create policy do_blog on public.%I for all to blog_app using (true) with check (true)',t);
  end loop;
  for t in select sequencename from pg_sequences where schemaname='public' and sequencename like 'blog\_%' loop execute format('grant usage on sequence public.%I to blog_app',t); execute format('revoke all on sequence public.%I from anon, authenticated',t); end loop;
  for t in select oid::regprocedure::text from pg_proc where pronamespace='public'::regnamespace and proname like 'blog\_%' loop execute format('revoke all on function %s from public, anon, authenticated',t); execute format('grant execute on function %s to blog_app',t); end loop;
end $$;
commit;
notify pgrst,'reload config'; notify pgrst,'reload schema';
