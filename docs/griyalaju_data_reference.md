# GRIYALAJU — Data Reference

## Ringkasan
Dataset GRIYALAJU terdiri dari 5 tabel CSV yang merepresentasikan ekosistem bisnis properti: listing, agen, agensi, inquiry calon pembeli, dan transaksi. Berdasarkan file yang tersedia:
- `listings`: 1.000 baris
- `agents`: 150 baris
- `agencies`: 20 baris
- `inquiries`: 2.000 baris
- `transactions`: 500 baris

Periode data:
- Listing: 2022-01-02 s/d 2025-01-31
- Inquiry: 2022-01-05 s/d 2025-02-28
- Transaction: 2022-03-07 s/d 2025-02-28
- Agent joined date: 2015-01-23 s/d 2023-12-05

## 1. listings
**Grain:** satu baris = satu listing/properti.
- `listing_id` — PK; ID listing.
- `agent_id` — FK → `agents.agent_id`.
- `property_type` — tipe properti: Rumah, Apartemen, Ruko, Kavling, Vila.
- `address` — alamat listing.
- `city` — kota/area listing.
- `province` — provinsi listing.
- `asking_price_idr` — harga penawaran dalam IDR.
- `size_sqm` — luas bangunan/ukuran properti dalam m².
- `bedrooms` — jumlah kamar tidur.
- `bathrooms` — jumlah kamar mandi.
- `land_area_sqm` — luas tanah dalam m²; dapat kosong.
- `listed_date` — tanggal listing.
- `status` — status: `active`, `sold`, `off_market`.
- `days_on_market` — jumlah hari listing berada di pasar.

Distribusi status pada file: 500 sold, 450 active, 50 off_market.

## 2. transactions
**Grain:** satu baris = satu transaksi penjualan.
- `trx_id` — PK; ID transaksi.
- `listing_id` — FK → `listings.listing_id`.
- `agent_id` — FK → `agents.agent_id`.
- `sale_price_idr` — harga jual aktual dalam IDR.
- `transaction_date` — tanggal transaksi.
- `payment_method` — Tunai, KPR, KPA, Bertahap.
- `commission_rate` — tingkat komisi desimal.
- `commission_amount_idr` — nilai komisi dalam IDR.

File berisi 500 transaksi dan 500 unique listing. Seluruh listing yang muncul di transaksi berstatus `sold` pada file yang tersedia.

## 3. inquiries
**Grain:** satu baris = satu inquiry.
- `inquiry_id` — PK; ID inquiry.
- `listing_id` — FK → `listings.listing_id`.
- `agent_id` — FK → `agents.agent_id`.
- `inquiry_date` — tanggal inquiry.
- `contact_method` — WhatsApp, Telepon, Email, Walk-in.
- `outcome` — `info_sent`, `viewing_scheduled`, `offer_made`, `deal_closed`, `no_response`.
- `response_time_hours` — waktu respons dalam jam.

Distribusi outcome pada file: info_sent 661, viewing_scheduled 492, no_response 424, offer_made 242, deal_closed 181.

## 4. agents
**Grain:** satu baris = satu agen.
- `agent_id` — PK.
- `name` — nama agen.
- `agency_id` — FK → `agencies.agency_id`.
- `phone` — nomor telepon; data kontak, bukan metrik bisnis.
- `email` — email; data kontak.
- `city` — kota agen.
- `experience_years` — pengalaman dalam tahun.
- `active_listings` — jumlah listing aktif menurut data agen.
- `avg_rating` — rating rata-rata agen.
- `joined_date` — tanggal bergabung.

Terdapat 150 agen. `avg_rating` pada file berada pada rentang 3,8–5,0.

## 5. agencies
**Grain:** satu baris = satu agensi.
- `agency_id` — PK.
- `name` — nama agensi.
- `city` — kota agensi.
- `founded_year` — tahun berdiri.
- `total_agents` — jumlah agen menurut data agensi.
- `type` — `developer`, `franchise`, `independent`.

Terdapat 20 agensi.

## Relasi
```text
agencies
   │
   └──< agents
          │
          ├──< listings
          │      │
          │      └──< transactions
          │
          └──< inquiries
```

FK yang terverifikasi pada file:
- Semua `listings.agent_id` ditemukan di `agents`.
- Semua `transactions.listing_id` ditemukan di `listings`.
- Semua `transactions.agent_id` ditemukan di `agents`.
- Semua `inquiries.listing_id` ditemukan di `listings`.
- Semua `inquiries.agent_id` ditemukan di `agents`.
- Semua `agents.agency_id` ditemukan di `agencies`.

## Metrik Turunan yang Disarankan
- `sold_rate = sold listings / total listings`
- `price_gap_idr = sale_price_idr - asking_price_idr`
- `price_gap_pct = (sale_price_idr - asking_price_idr) / asking_price_idr`
- `commission_check = sale_price_idr × commission_rate`
- `commission_margin_pct = commission_amount_idr / sale_price_idr`
- `inquiry_deal_rate = deal_closed inquiries / total inquiries` (hanya jika definisi ini sesuai pertanyaan)
- `avg_response_time = AVG(response_time_hours)`; pertimbangkan median untuk distribusi skewed.

## Catatan Data Quality
- JOIN key antar tabel terverifikasi lengkap pada file yang tersedia.
- `commission_amount_idr` konsisten dengan `sale_price_idr × commission_rate` dalam toleransi pembulatan floating point.
- Jangan mengasumsikan bahwa `active_listings` pada agents harus sama dengan hasil hitung ulang dari listings tanpa memvalidasi definisi dan snapshot waktunya.
- `city` pada listing dan city pada agen/agensi merupakan atribut entitas masing-masing; jangan menganggap keduanya selalu sama.
- `address`, `phone`, dan `email` sebaiknya tidak digunakan dalam output analitik agregat kecuali diperlukan.
- Data ini adalah dataset analitik; jangan menganggap hubungan statistik sebagai hubungan kausal.
