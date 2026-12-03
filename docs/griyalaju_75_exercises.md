# GriyaLaju — 75 SQL Exercises

GL-01–GL-44 retain all original business questions. GL-45–GL-75 are additional practice.

## GL-01 — Komposisi portofolio listing

Berapa total listing dan bagaimana komposisinya berdasarkan `status`, `property_type`, kota, dan provinsi?

**English:** How many listings are there, and how are they distributed by status, property type, city, and province?

**Output:** dimension, category, listing_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gunakan dimension: total, status, property_type, city, province; kategori total = all.

## GL-02 — Sold rate keseluruhan dan per tipe

Berapa **sold rate** keseluruhan dan bagaimana perbedaannya antar property type?

**English:** What is the overall sold rate, and how does it differ by property type?

**Output:** property_type, listing_count, sold_count, sold_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Denominator: semua listing pada kelompok; total memakai all.

## GL-03 — Kecepatan penjualan properti

Property type mana yang paling cepat terjual berdasarkan median `days_on_market`?

**English:** Which property types sell fastest by median days on market?

**Output:** property_type, sold_count, median_dom

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Hanya listing sold.

## GL-04 — Lokasi dengan listing aktif terbanyak

Kota/provinsi mana yang memiliki listing aktif paling banyak?

**English:** Which cities and provinces have the most active listings?

**Output:** dimension, category, active_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-05 — Segmen dengan penjualan rendah

Apakah ada segmen dengan banyak listing tetapi sold rate rendah?

**English:** Are there segments with many listings but a low sold rate?

**Output:** city, property_type, listing_count, sold_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Banyak = ≥10 listing; rendah = sold rate <50%.

## GL-06 — Distribusi harga dan luas

Bagaimana distribusi harga penawaran (`asking_price_idr`) dan ukuran properti (`size_sqm`, `land_area_sqm`)?

**English:** How are asking prices, building sizes, and land areas distributed?

**Output:** metric, non_null_count, null_count, minimum, p25, median, p75, maximum

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. NULL dikecualikan dari persentil dan dilaporkan terpisah.

## GL-07 — Karakteristik properti dan lama di pasar

Apakah harga penawaran, luas, jumlah kamar, dan tipe properti berkaitan dengan lama listing di pasar?

**English:** Are price, size, bedroom count, and property type associated with time on market?

**Output:** property_type, listing_count, price_dom_corr, size_dom_corr, bedrooms_dom_corr, median_dom

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gunakan korelasi Pearson per tipe, seluruh status; hubungan bukan sebab-akibat.

## GL-08 — Listing aktif yang perlu perhatian

Listing aktif mana yang memiliki `days_on_market` tinggi dan perlu mendapat perhatian?

**English:** Which active listings have high days on market and need attention?

**Output:** listing_id, city, property_type, days_on_market, asking_price_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Tinggi berarti di atas persentil 75 listing aktif.

## GL-09 — Ringkasan nilai transaksi

Berapa total nilai transaksi, jumlah transaksi, average transaction value, dan median transaction value?

**English:** What are total sales value, transaction count, average value, and median value?

**Output:** transaction_count, sales_value_idr, average_value_idr, median_value_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-10 — Tren penjualan lintas periode

Bagaimana tren jumlah transaksi dan sales value per bulan/kuartal/tahun?

**English:** How do transaction count and sales value trend monthly, quarterly, and yearly?

**Output:** period_type, period_start, transaction_count, sales_value_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gunakan transaction_date; sertakan hanya periode bertransaksi.

## GL-11 — Nilai penjualan menurut tipe

Property type mana yang menghasilkan sales value terbesar?

**English:** Which property types generate the largest sales value?

**Output:** property_type, transaction_count, sales_value_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-12 — Kontribusi penjualan lokasi

Kota/provinsi mana yang memberikan kontribusi sales value terbesar?

**English:** Which cities and provinces contribute the most sales value?

**Output:** dimension, category, sales_value_idr, share_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-13 — Selisih harga jual dan penawaran

Berapa rata-rata dan median perbedaan harga jual terhadap harga penawaran?

**English:** What are the mean and median gaps between sale and asking prices?

**Output:** mean_gap_idr, median_gap_idr, mean_gap_pct, median_gap_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gap = jual − penawaran; persentase memakai harga penawaran.

## GL-14 — Diskon terbesar per segmen

Pada segmen mana diskon terhadap asking price paling besar?

**English:** Which segments have the largest discounts relative to asking price?

**Output:** city, property_type, transaction_count, average_discount_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 5 transaksi; diskon positif jika jual di bawah penawaran.

## GL-15 — Harga dan durasi pemasaran

Apakah listing dengan harga lebih tinggi cenderung memiliki days on market lebih panjang?

**English:** Do higher-priced listings tend to stay on the market longer?

**Output:** listing_count, price_dom_corr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Korelasi Pearson seluruh listing; bukan kausalitas.

## GL-16 — Metode pembayaran

Metode pembayaran (`Tunai`, `KPR`, `KPA`, `Bertahap`) mana yang paling banyak digunakan dan bagaimana nilai transaksinya?

**English:** Which payment methods are used most, and what are their transaction values?

**Output:** payment_method, transaction_count, sales_value_idr, average_value_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-17 — Distribusi tingkat dan nilai komisi

Bagaimana distribusi `commission_rate` dan total `commission_amount_idr`?

**English:** What is the distribution of commission rates and the total commission amount?

**Output:** transaction_count, min_rate, mean_rate, median_rate, max_rate, commission_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Tingkat komisi: 4 desimal, bukan persen.

## GL-18 — Perbandingan komisi lintas dimensi

Apakah tingkat komisi berbeda menurut agen, property type, kota, atau periode?

**English:** Do commission rates differ by agent, property type, city, or period?

**Output:** dimension, category, transaction_count, mean_rate, commission_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Periode bulanan; mean_rate 4 desimal.

## GL-19 — Distribusi outcome inquiry

Berapa jumlah inquiry dan bagaimana distribusi `outcome`?

**English:** How many inquiries are there, and how are their outcomes distributed?

**Output:** outcome, inquiry_count, share_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Total memakai all.

## GL-20 — Funnel berdasarkan outcome tercatat

Bagaimana funnel dari `info_sent` → `viewing_scheduled` → `offer_made` → `deal_closed` berdasarkan definisi event yang tersedia?

**English:** How does the info_sent → viewing_scheduled → offer_made → deal_closed funnel look given the available event definitions?

**Output:** stage_order, outcome, inquiry_count, share_all_inquiries_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Outcome adalah snapshot terpisah, bukan riwayat transisi. Denominator termasuk no_response.

## GL-21 — Proporsi inquiry deal closed

Berapa proporsi inquiry yang berakhir `deal_closed`? Nyatakan denominator secara eksplisit.

**English:** What proportion of all inquiries end in deal_closed? State the denominator explicitly.

**Output:** total_inquiries, closed_inquiries, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Denominator = seluruh inquiry, bukan listing atau transaksi.

## GL-22 — Outcome menurut kanal kontak

Contact method mana (`WhatsApp`, `Telepon`, `Email`, `Walk-in`) yang memiliki outcome paling baik?

**English:** Which contact methods have the strongest outcomes?

**Output:** contact_method, inquiry_count, closed_count, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-23 — Waktu respons dan outcome

Bagaimana `response_time_hours` berhubungan dengan outcome inquiry?

**English:** How is response time associated with inquiry outcomes?

**Output:** outcome, inquiry_count, mean_response_hours, median_response_hours

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Asosiasi deskriptif, tidak membuktikan kausalitas.

## GL-24 — Median respons: deal versus tanpa respons

Berapa median response time untuk inquiry yang `deal_closed` dibanding `no_response`?

**English:** What is median response time for deal_closed versus no_response inquiries?

**Output:** outcome, inquiry_count, median_response_hours

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-25 — Agen dengan volume dan outcome kuat

Agen mana yang memiliki volume inquiry tinggi sekaligus outcome yang kuat?

**English:** Which agents combine high inquiry volume with strong outcomes?

**Output:** agent_id, name, inquiry_count, deal_count, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Volume tinggi ≥20; deal rate minimal sama dengan keseluruhan.

## GL-26 — Agen dengan respons lambat

Apakah ada agen dengan response time tinggi dan outcome inquiry relatif rendah?

**English:** Are there agents with high response times and relatively weak inquiry outcomes?

**Output:** agent_id, name, inquiry_count, mean_response_hours, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 5 inquiry; respons di atas rata-rata global dan deal rate di bawah global.

## GL-27 — Tren inquiry dan deal

Bagaimana tren inquiry dan deal closed dari waktu ke waktu?

**English:** How do inquiries and closed deals trend over time?

**Output:** month, inquiry_count, closed_count, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-28 — Ranking kinerja agen

Agen mana yang memiliki jumlah listing, transaksi, sales value, dan commission terbesar?

**English:** Which agents have the most listings, transactions, sales value, and commission?

**Output:** agent_id, name, listing_count, transaction_count, sales_value, commission, listing_rank, transaction_rank, sales_rank, commission_rank

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Agregasikan tiap tabel sebelum JOIN untuk mencegah penggandaan nilai.

## GL-29 — Rating dan performa agen

Apakah agen dengan rating lebih tinggi juga menunjukkan outcome inquiry atau transaksi yang lebih baik?

**English:** Do higher-rated agents also have better inquiry or transaction outcomes?

**Output:** rating_band, agent_count, inquiry_count, transaction_count, deal_rate_pct, transactions_per_agent

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Kelompok <4.5 dan ≥4.5; bukan hubungan kausal.

## GL-30 — Produktivitas agen yang dinormalisasi

Bagaimana performa agen jika dikontrol berdasarkan jumlah listing/inquiry agar ranking tidak bias ukuran sampel?

**English:** How do agents perform after controlling for listing and inquiry volumes to reduce sample-size bias?

**Output:** agent_id, name, listing_count, inquiry_count, sold_rate_pct, deal_rate_pct, sales_per_listing, sample_flag

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Sampel memadai: minimal 5 listing dan 5 inquiry. Normalisasi bukan kontrol kausal.

## GL-31 — Listing aktif tinggi, transaksi rendah

Agen mana yang memiliki banyak listing aktif tetapi sedikit transaksi?

**English:** Which agents have many active listings but few transactions?

**Output:** agent_id, name, active_count, transaction_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Banyak aktif ≥5; sedikit transaksi <3. Hitung aktif dari listings.

## GL-32 — Inquiry tinggi, conversion rendah

Agen mana yang memiliki inquiry tinggi tetapi conversion ke deal rendah?

**English:** Which agents have high inquiry volume but low deal conversion?

**Output:** agent_id, name, inquiry_count, deal_count, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 20 inquiry dan deal rate <10%.

## GL-33 — Pengalaman dan performa agen

Apakah pengalaman (`experience_years`) berkaitan dengan transaksi, sales value, atau response time?

**English:** Is experience associated with transactions, sales value, or response time?

**Output:** agent_count, experience_transactions_corr, experience_sales_corr, experience_response_corr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Korelasi Pearson pada grain agen.

## GL-34 — Penjualan dan komisi agensi

Agensi mana yang menghasilkan sales value dan commission terbesar?

**English:** Which agencies generate the most sales value and commission?

**Output:** agency_id, name, sales_value, commission

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Agregasikan tiap tabel sebelum JOIN untuk mencegah penggandaan nilai.

## GL-35 — Skala tim dan penjualan agensi

Agensi mana yang memiliki jumlah agen terbesar dan apakah skala tim berkaitan dengan sales value?

**English:** Which agencies have the most agents, and is team scale associated with sales value?

**Output:** agency_id, name, agent_count, sales_value, team_sales_corr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Hitung agen dari agents; korelasi global diulang pada tiap baris.

## GL-36 — Perbandingan jenis agensi

Bandingkan franchise, independent, dan developer berdasarkan jumlah agen, listing, transaksi, sales value, dan commission.

**English:** Compare franchise, independent, and developer agencies by agents, listings, transactions, sales value, and commission.

**Output:** type, agent_count, listing_count, transaction_count, sales_value, commission

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Agregasikan tiap tabel sebelum JOIN untuk mencegah penggandaan nilai.

## GL-37 — Usia agensi dan performa

Apakah agensi dengan usia/founded year lebih lama menunjukkan performa yang lebih baik?

**English:** Do older agencies perform better?

**Output:** agency_id, name, agency_age, sales_value, sales_per_agent, age_sales_corr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Usia pada tahun 2025; korelasi diulang per baris; bukan kausalitas.

## GL-38 — Agensi dengan potensi underperformance

Agensi mana yang memiliki potensi underperformance setelah mempertimbangkan ukuran tim?

**English:** Which agencies may be underperforming after accounting for team size?

**Output:** agency_id, name, agent_count, sales_value, sales_per_agent

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 5 agen; penjualan per agen di bawah rasio global.

## GL-39 — Prioritas segmen properti

Segmen listing mana yang paling menarik untuk diprioritaskan berdasarkan kombinasi demand, speed-to-sale, dan nilai transaksi?

**English:** Which listing segments should be prioritized based on demand, speed to sale, and transaction value?

**Output:** city, property_type, listing_count, inquiry_count, median_sold_dom, sales_value, priority_score

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 10 listing dan ada penjualan; skor rata-rata 3 percent_rank: inquiry, sales, kecepatan.

## GL-40 — Lokasi untuk penambahan listing

Di mana GRIYALAJU sebaiknya meningkatkan jumlah listing?

**English:** Where should GriyaLaju increase its listing supply?

**Output:** city, listing_count, inquiry_count, active_count, inquiries_per_listing

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Prioritas rasio inquiry/listing; urut rasio menurun lalu city. Proksi demand historis.

## GL-41 — Lokasi untuk peningkatan respons

Di mana GRIYALAJU sebaiknya meningkatkan kapasitas/respons agen?

**English:** Where should GriyaLaju increase agent capacity or responsiveness?

**Output:** city, inquiry_count, mean_response_hours, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 20 inquiry dan respons lebih lambat dari mean global.

## GL-42 — Indikasi hambatan funnel

Apa indikasi bottleneck terbesar dalam funnel inquiry hingga transaksi?

**English:** What indicates the biggest bottleneck from inquiries to transactions?

**Output:** inquiry_count, no_response_count, no_response_pct, closed_inquiry_count, transaction_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Ukur no_response dan laporkan transaksi terpisah. Snapshot outcome tidak dapat membuktikan drop-off tahap atau menyamakan closed inquiry dengan transaksi.

## GL-43 — Peluang kota dan tipe properti

Apakah ada kombinasi kota × property type yang menunjukkan peluang pertumbuhan?

**English:** Are there city × property-type combinations that suggest growth opportunities?

**Output:** city, property_type, listing_count, active_count, inquiry_count, sold_rate_pct, inquiries_per_listing, sales_value

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Minimal 10 listing, ≥2 inquiry per listing, sold rate ≥50%.

## GL-44 — Lima rekomendasi berbasis metrik

Apa 5 rekomendasi bisnis paling actionable berdasarkan data?

**English:** What are five actionable business recommendations based on the data?

**Output:** action, evidence_value, unit

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Output tindakan: review_stale_inventory (>180 hari), improve_no_response_followup, review_large_discounts (>10%), reactivate_unseen_inventory (aktif tanpa inquiry), coach_slow_response (>24 jam). Jelaskan interpretasi di catatan pribadi; validasi hanya tabel bukti.

## GL-45 — Audit jumlah baris

Berapa jumlah baris pada kelima tabel?

**English:** How many rows are in each of the five tables?

**Output:** table_name, row_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-46 — Keunikan ID

Adakah ID duplikat pada lima tabel?

**English:** Are there duplicate IDs in any of the five tables?

**Output:** table_name, duplicate_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-47 — Audit relasi foreign key

Berapa orphan pada keenam relasi foreign key?

**English:** How many orphan rows exist across the six foreign-key relationships?

**Output:** relationship, orphan_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-48 — Rekonsiliasi sold dan transaksi

Adakah listing sold tanpa transaksi atau transaksi pada listing bukan sold?

**English:** Are any sold listings missing transactions, or transactions linked to non-sold listings?

**Output:** issue, issue_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-49 — Audit formula komisi

Berapa transaksi yang komisinya berbeda lebih dari Rp1 dari harga jual × tingkat komisi?

**English:** How many transactions differ by more than IDR 1 from sale price × commission rate?

**Output:** mismatch_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-50 — Kelengkapan luas tanah

Bagaimana kelengkapan land_area_sqm per tipe properti?

**English:** How complete is land_area_sqm by property type?

**Output:** property_type, listing_count, missing_count, missing_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-51 — Rentang tanggal event

Apa tanggal awal dan akhir listing, inquiry, dan transaksi?

**English:** What are the earliest and latest listing, inquiry, and transaction dates?

**Output:** event_type, first_date, last_date

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-52 — Listing tanpa inquiry

Listing mana yang tidak pernah menerima inquiry?

**English:** Which listings have never received an inquiry?

**Output:** listing_id, city, property_type, status

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-53 — Agen tanpa transaksi

Agen mana yang belum memiliki transaksi?

**English:** Which agents have no transactions?

**Output:** agent_id, name

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-54 — Konsistensi snapshot listing aktif

Bagaimana perbedaan active_listings pada master agen dengan listing aktif yang dihitung?

**English:** How do reported agent active_listings differ from recomputed active listings?

**Output:** agent_id, reported_active, computed_active, difference

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Selisih tidak otomatis berarti kesalahan; waktu snapshot bisa berbeda.

## GL-55 — Konsistensi ukuran tim

Bagaimana perbedaan total_agents agensi dengan jumlah agen yang tercatat?

**English:** How do reported agency total_agents differ from actual agent counts?

**Output:** agency_id, reported_agents, computed_agents, difference

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-56 — Harga penawaran per meter persegi

Berapa median harga penawaran per m² bangunan menurut kota dan tipe properti?

**English:** What is median asking price per building square metre by city and property type?

**Output:** city, property_type, listing_count, median_price_per_sqm

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gunakan size_sqm; luas nol menjadi NULL.

## GL-57 — Peringkat listing termahal per kota

Apa tiga listing termahal per kota?

**English:** What are the three most expensive listings per city?

**Output:** listing_id, city, asking_price_idr, price_rank

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Tie-break listing_id menaik.

## GL-58 — Pertumbuhan penjualan bulanan

Berapa pertumbuhan sales value dari bulan ke bulan?

**English:** What is month-over-month sales growth?

**Output:** month, sales_value, previous_sales, growth_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Bandingkan bulan bertransaksi sebelumnya; bulan pertama NULL.

## GL-59 — Akumulasi penjualan per tahun

Berapa sales value kumulatif bulanan yang direset tiap tahun?

**English:** What are monthly cumulative sales, resetting each year?

**Output:** month, sales_value, cumulative_sales

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-60 — Rata-rata penjualan tiga bulan

Berapa rata-rata bergerak sales value tiga bulan bertransaksi?

**English:** What is the three-observed-month moving average of sales?

**Output:** month, sales_value, moving_average

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Awal seri memakai 1–2 bulan yang tersedia.

## GL-61 — Agen terbaik setiap bulan

Agen mana yang memiliki sales value tertinggi tiap bulan?

**English:** Which agents have the highest sales value each month?

**Output:** month, agent_id, sales_value, sales_rank

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Sertakan seluruh tie.

## GL-62 — Konsentrasi penjualan lima agen

Berapa pangsa sales value dari lima agen teratas?

**English:** What share of sales comes from the top five agents?

**Output:** top_five_sales, total_sales, top_five_share_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-63 — Kelompok waktu respons

Bagaimana deal rate pada kelompok respons ≤1, >1–6, >6–24, dan >24 jam?

**English:** How do deal rates compare for response bands ≤1, >1–6, >6–24, and >24 hours?

**Output:** response_band, inquiry_count, deal_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Gunakan label <=1h, 1-6h, 6-24h, >24h, unknown.

## GL-64 — Inquiry menurut hari dalam minggu

Bagaimana volume inquiry dan mean response time menurut hari dalam minggu?

**English:** How do inquiry counts and mean response time differ by weekday?

**Output:** iso_weekday, inquiry_count, mean_response_hours

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Senin=1, Minggu=7.

## GL-65 — Jeda listing ke inquiry pertama

Berapa hari dari listing ke inquiry pertama untuk tiap listing yang memiliki inquiry?

**English:** How many days pass from listing to first inquiry for listings with inquiries?

**Output:** listing_id, listed_date, first_inquiry_date, days_to_first_inquiry

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Pertahankan selisih negatif sebagai temuan kualitas data.

## GL-66 — Inquiry sebelum dan sesudah transaksi

Berapa inquiry sebelum/pada dan setelah tanggal transaksi?

**English:** How many inquiries occur before/on versus after transaction date?

**Output:** timing, inquiry_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Hanya listing dengan transaksi.

## GL-67 — Perbandingan DOM dan tanggal aktual

Bagaimana selisih days_on_market dengan tanggal transaksi dikurangi listed_date?

**English:** How does days_on_market differ from transaction date minus listed_date?

**Output:** listing_id, days_on_market, elapsed_days, difference_days

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-68 — Pembayaran menurut tipe properti

Bagaimana komposisi metode pembayaran untuk setiap tipe properti?

**English:** What is the payment-method mix within each property type?

**Output:** property_type, payment_method, transaction_count, share_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-69 — Realisasi harga menurut metode pembayaran

Bagaimana mean harga jual/penawaran menurut metode pembayaran?

**English:** What is the mean sale-to-asking-price ratio by payment method?

**Output:** payment_method, transaction_count, realization_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-70 — Kuartil harga properti

Bagaimana ringkasan listing dalam empat kuartil harga penawaran?

**English:** How do listings compare across four asking-price quartiles?

**Output:** price_quartile, listing_count, min_price, max_price, sold_rate_pct

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. NTILE(4), tie-break listing_id.

## GL-71 — Volume inquiry tanpa penggandaan sales

Bagaimana inquiry count dan sales value pada grain listing?

**English:** What are inquiry counts and sales values at listing grain?

**Output:** listing_id, inquiry_count, sales_value

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Agregasikan tiap tabel sebelum JOIN untuk mencegah penggandaan nilai.

## GL-72 — Cakupan kota agen

Berapa kota listing unik yang ditangani setiap agen?

**English:** How many distinct listing cities does each agent cover?

**Output:** agent_id, name, city_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. 

## GL-73 — Ketidaksamaan agen antar event

Berapa inquiry dan transaksi yang agent_id-nya berbeda dari agen listing?

**English:** How many inquiries and transactions have a different agent_id from the listing agent?

**Output:** event_type, mismatch_count

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Perbedaan dapat mencerminkan pergantian agen; jangan otomatis dianggap salah.

## GL-74 — Penjualan per agen dalam agensi

Bagaimana ranking sales value agen di dalam setiap agensi?

**English:** How do agents rank by sales value within each agency?

**Output:** agency_id, agent_id, name, sales_value, agency_sales_rank

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. DENSE_RANK; sertakan agen tanpa transaksi.

## GL-75 — Scorecard bisnis keseluruhan

Buat satu baris scorecard yang mencakup listing, sold rate, inquiry, deal rate, sales value, dan komisi.

**English:** Build a one-row scorecard of listings, sold rate, inquiries, deal rate, sales value, and commission.

**Output:** listing_count, sold_rate_pct, inquiry_count, inquiry_deal_rate_pct, sales_value_idr, commission_idr

Seluruh periode dataset (2022–Februari 2025); pembulatan numerik 2 desimal kecuali dinyatakan lain. Agregasikan tiap tabel sebelum JOIN untuk mencegah penggandaan nilai.
