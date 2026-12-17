create table bikes(id uuid primary key default gen_random_uuid(),brand text not null,model text not null,mfg_year int,reg_year int,km int,fuel text default 'Petrol',owner text default '1st Owner',condition text default 'Good',price int not null,location text,description text,images text[] default '{}',status text default 'Available',featured boolean default false,created_at timestamptz default now());
create table enquiries(id uuid primary key default gen_random_uuid(),name text not null,phone text not null,message text,bike_id uuid references bikes(id) on delete set null,created_at timestamptz default now());
create table sell_requests(id uuid primary key default gen_random_uuid(),name text not null,phone text not null,brand text,model text,mfg_year int,km int,expected_price int,description text,images text[] default '{}',created_at timestamptz default now());
alter table bikes enable row level security;alter table enquiries enable row level security;alter table sell_requests enable row level security;
create policy "public read bikes" on bikes for select using(true);
create policy "admin all bikes" on bikes for all to authenticated using(true) with check(true);
create policy "anyone enquire" on enquiries for insert with check(true);
create policy "admin read enquiries" on enquiries for all to authenticated using(true) with check(true);
create policy "anyone sell" on sell_requests for insert with check(true);
create policy "admin read sells" on sell_requests for all to authenticated using(true) with check(true);
insert into storage.buckets(id,name,public) values('bikes','bikes',true) on conflict do nothing;
create policy "public read images" on storage.objects for select using(bucket_id='bikes');
create policy "admin upload" on storage.objects for all to authenticated using(bucket_id='bikes') with check(bucket_id='bikes');
create policy "public sell uploads" on storage.objects for insert to anon with check(bucket_id='bikes' and name like 'sell/%');
insert into bikes(brand,model,mfg_year,reg_year,km,fuel,owner,condition,price,location,description,featured) values
('Royal Enfield','Classic 350',2019,2019,28000,'Petrol','1st Owner','Excellent',135000,'Sangamner','Well maintained, all papers clear, new tyres.',true),
('Yamaha','R15 V3',2020,2020,19000,'Petrol','1st Owner','Excellent',145000,'Sangamner','Single owner, service records available.',true),
('Honda','Activa 6G',2021,2021,12000,'Petrol','1st Owner','Good',58000,'Sangamner','Smooth scooter, daily use, insurance valid.',false),
('Bajaj','Pulsar 150',2018,2018,41000,'Petrol','2nd Owner','Good',52000,'Sangamner','Reliable commuter, recent service.',false);
-- Admin: Supabase Dashboard > Authentication > Users > Add user. Then disable "Allow new users to sign up" so only you can log in.
