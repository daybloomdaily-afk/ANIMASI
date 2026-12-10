-- Untung Bersih: sinkron HP + laptop.
-- Jalankan SEKALI di Supabase → SQL Editor → New query → tempel semua → Run.
-- Aman dijalankan ulang (pakai "if not exists" / "or replace").
--
-- Isi:
--   pembeli     : email yang boleh login (diisi pemilik dari daftar pembeli Scalev/OrderHero)
--   admin       : email pemilik (boleh menambah/menghapus pembeli dari aplikasi)
--   perangkat   : HP/laptop yang terdaftar per akun (maks 2)
--   data_usaha  : 1 salinan data usaha per akun
-- Semua tabel dikunci (RLS tanpa policy). Aplikasi hanya lewat fungsi di bawah.

create table if not exists public.pembeli (
  email    text primary key check (email = lower(email)),
  catatan  text,
  ditambah timestamptz not null default now()
);
create table if not exists public.admin (
  email text primary key check (email = lower(email))
);
create table if not exists public.perangkat (
  user_id  uuid not null references auth.users(id) on delete cascade,
  id       text not null,
  nama     text,
  terakhir timestamptz not null default now(),
  primary key (user_id, id)
);
create table if not exists public.data_usaha (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data    jsonb not null,
  versi   integer not null default 1,
  diubah  timestamptz not null default now(),
  oleh    text
);

alter table public.pembeli    enable row level security;
alter table public.admin      enable row level security;
alter table public.perangkat  enable row level security;
alter table public.data_usaha enable row level security;
revoke all on public.pembeli, public.admin, public.perangkat, public.data_usaha from anon, authenticated;

-- ---------- pembantu ----------
create or replace function public._email() returns text
language sql stable set search_path = public as
$$ select lower(coalesce(auth.jwt() ->> 'email', '')) $$;

create or replace function public._pembeli_ok() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from pembeli where email = public._email()) $$;

create or replace function public._admin_ok() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from admin where email = public._email()) $$;

create or replace function public._perangkat_saya() returns jsonb
language sql stable security definer set search_path = public as
$$ select coalesce(jsonb_agg(jsonb_build_object('id', id, 'nama', nama, 'terakhir', terakhir) order by terakhir desc), '[]'::jsonb)
   from perangkat where user_id = auth.uid() $$;

-- Dipakai semua fungsi data: wajib login, masih pembeli, dan perangkat terdaftar.
create or replace function public._cek(p_perangkat text) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'belum_login'; end if;
  if not public._pembeli_ok() then raise exception 'bukan_pembeli'; end if;
  update perangkat set terakhir = now() where user_id = auth.uid() and id = p_perangkat;
  if not found then raise exception 'perangkat_dikeluarkan'; end if;
end $$;

-- ---------- sebelum login ----------
-- Cek email terdaftar sebagai pembeli, sebelum kode login dikirim.
create or replace function public.cek_pembeli(p_email text) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from pembeli where email = lower(trim(p_email))) $$;

-- ---------- perangkat (maks 2 per akun) ----------
create or replace function public.daftar_perangkat(p_id text, p_nama text) returns jsonb
language plpgsql security definer set search_path = public as
$$
declare n int;
begin
  if auth.uid() is null then raise exception 'belum_login'; end if;
  if not public._pembeli_ok() then return jsonb_build_object('ok', false, 'alasan', 'bukan_pembeli'); end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  update perangkat set terakhir = now(), nama = coalesce(p_nama, nama) where user_id = auth.uid() and id = p_id;
  if not found then
    select count(*) into n from perangkat where user_id = auth.uid();
    if n >= 2 then
      return jsonb_build_object('ok', false, 'alasan', 'penuh', 'perangkat', public._perangkat_saya());
    end if;
    insert into perangkat (user_id, id, nama) values (auth.uid(), p_id, left(p_nama, 60));
  end if;
  return jsonb_build_object('ok', true, 'perangkat', public._perangkat_saya(), 'admin', public._admin_ok());
end $$;

create or replace function public.keluarkan_perangkat(p_id text) returns jsonb
language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'belum_login'; end if;
  delete from perangkat where user_id = auth.uid() and id = p_id;
  return public._perangkat_saya();
end $$;

-- ---------- data ----------
create or replace function public.versi_data(p_perangkat text) returns integer
language plpgsql security definer set search_path = public as
$$
declare v int;
begin
  perform public._cek(p_perangkat);
  select versi into v from data_usaha where user_id = auth.uid();
  return coalesce(v, 0);
end $$;

create or replace function public.ambil_data(p_perangkat text) returns jsonb
language plpgsql security definer set search_path = public as
$$
declare r record;
begin
  perform public._cek(p_perangkat);
  select data, versi into r from data_usaha where user_id = auth.uid();
  if not found then return jsonb_build_object('data', null, 'versi', 0); end if;
  return jsonb_build_object('data', r.data, 'versi', r.versi);
end $$;

-- Simpan hanya kalau versi di server masih sama dengan yang dibaca perangkat.
-- Hasil: versi baru, atau -1 kalau keduluan perangkat lain (aplikasi akan gabung ulang).
create or replace function public.simpan_data(p_perangkat text, p_data jsonb, p_versi integer) returns integer
language plpgsql security definer set search_path = public as
$$
declare v int;
begin
  perform public._cek(p_perangkat);
  if pg_column_size(p_data) > 8 * 1024 * 1024 then raise exception 'data_terlalu_besar'; end if;
  if p_versi = 0 then
    insert into data_usaha (user_id, data, versi, oleh) values (auth.uid(), p_data, 1, p_perangkat)
      on conflict (user_id) do nothing returning versi into v;
  else
    update data_usaha set data = p_data, versi = versi + 1, diubah = now(), oleh = p_perangkat
      where user_id = auth.uid() and versi = p_versi returning versi into v;
  end if;
  return coalesce(v, -1);
end $$;

-- ---------- admin (pemilik) ----------
create or replace function public.admin_daftar_pembeli() returns jsonb
language plpgsql security definer set search_path = public as
$$
begin
  if not public._admin_ok() then raise exception 'bukan_admin'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'email', p.email, 'catatan', p.catatan, 'ditambah', p.ditambah,
      'perangkat', (select count(*) from perangkat g join auth.users u on u.id = g.user_id where lower(u.email) = p.email),
      'aktif', (select max(g.terakhir) from perangkat g join auth.users u on u.id = g.user_id where lower(u.email) = p.email)
    ) order by p.ditambah desc) from pembeli p), '[]'::jsonb);
end $$;

create or replace function public.admin_tambah_pembeli(p_emails text[], p_catatan text default null) returns integer
language plpgsql security definer set search_path = public as
$$
declare n int;
begin
  if not public._admin_ok() then raise exception 'bukan_admin'; end if;
  insert into pembeli (email, catatan)
    select distinct lower(trim(e)), p_catatan from unnest(p_emails) e
    where trim(e) ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    on conflict (email) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.admin_hapus_pembeli(p_email text) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not public._admin_ok() then raise exception 'bukan_admin'; end if;
  delete from pembeli where email = lower(trim(p_email));
end $$;

-- ---------- izin ----------
revoke all on function public._email(), public._pembeli_ok(), public._admin_ok(), public._perangkat_saya(), public._cek(text) from public, anon, authenticated;
revoke all on function public.cek_pembeli(text), public.daftar_perangkat(text, text), public.keluarkan_perangkat(text),
  public.versi_data(text), public.ambil_data(text), public.simpan_data(text, jsonb, integer),
  public.admin_daftar_pembeli(), public.admin_tambah_pembeli(text[], text), public.admin_hapus_pembeli(text) from public;
grant execute on function public.cek_pembeli(text) to anon, authenticated;
grant execute on function public.daftar_perangkat(text, text), public.keluarkan_perangkat(text),
  public.versi_data(text), public.ambil_data(text), public.simpan_data(text, jsonb, integer),
  public.admin_daftar_pembeli(), public.admin_tambah_pembeli(text[], text), public.admin_hapus_pembeli(text) to authenticated;

-- ---------- GANTI dengan email Anda (pemilik), lalu jalankan ----------
-- insert into public.admin (email) values ('email-anda@gmail.com') on conflict do nothing;
-- insert into public.pembeli (email, catatan) values ('email-anda@gmail.com', 'pemilik') on conflict do nothing;
