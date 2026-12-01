-- Run once in this project's Supabase SQL Editor.
create table if not exists public.products (
 id text primary key,
 name text not null,
 category text not null check (category in ('fruit','vegetable')),
 unit text not null,
 price integer not null check (price >= 0 and price <= 1000000),
 tag text,
 position integer not null default 0
);
alter table public.products enable row level security;
revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
drop policy if exists "Public product reading" on public.products;
create policy "Public product reading" on public.products for select to anon, authenticated using (true);
insert into public.products (id,name,category,unit,price,tag,position) values
('apple','아삭한 사과','fruit','1개',2000,'DAILY PICK',0),
('orange','과즙 가득 오렌지','fruit','1개',1500,'FRESH MOOD',1),
('broccoli','초록 브로콜리','vegetable','1개',2500,null,2),
('strawberry','새콤달콤 딸기','fruit','1팩',8900,null,3),
('avocado','부드러운 아보카도','fruit','1개',3000,null,4),
('carrot','흙내음 당근','vegetable','1개',1200,null,5),
('tomato','싱그러운 토마토','vegetable','1팩',4200,'TABLE ESSENTIAL',6),
('banana','달콤한 바나나','fruit','1송이',4500,null,7),
('grape','탱글탱글 포도','fruit','1팩',6500,null,8),
('cucumber','아삭아삭 오이','vegetable','1개',1000,null,9),
('potato','포슬포슬 감자','vegetable','1봉',3500,null,10),
('corn','알알이 옥수수','vegetable','1개',1800,null,11)
on conflict (id) do nothing;
