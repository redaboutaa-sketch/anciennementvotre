alter table public.requests drop constraint requests_kind_check;
alter table public.requests add constraint requests_kind_check check (kind in ('objet','lot','debarras','estimation','rachat','brocante','succession'));
alter table public.requests add column reply_preference text not null default '' check (reply_preference in ('','whatsapp','phone','email'));