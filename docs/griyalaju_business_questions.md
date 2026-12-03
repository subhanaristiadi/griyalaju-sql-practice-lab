# GRIYALAJU — Business Questions

Dokumen ini menjadi katalog pertanyaan bisnis utama untuk analisis project GRIYALAJU. Pertanyaan dapat dijawab dengan SQL, Python/pandas, spreadsheet, atau BI tool sesuai kebutuhan.

## 1. Portfolio Listing
1. Berapa total listing dan bagaimana komposisinya berdasarkan `status`, `property_type`, kota, dan provinsi?
2. Berapa **sold rate** keseluruhan dan bagaimana perbedaannya antar property type?
3. Property type mana yang paling cepat terjual berdasarkan median `days_on_market`?
4. Kota/provinsi mana yang memiliki listing aktif paling banyak?
5. Apakah ada segmen dengan banyak listing tetapi sold rate rendah?
6. Bagaimana distribusi harga penawaran (`asking_price_idr`) dan ukuran properti (`size_sqm`, `land_area_sqm`)?
7. Apakah harga penawaran, luas, jumlah kamar, dan tipe properti berkaitan dengan lama listing di pasar?
8. Listing aktif mana yang memiliki `days_on_market` tinggi dan perlu mendapat perhatian?

## 2. Sales & Transaction
9. Berapa total nilai transaksi, jumlah transaksi, average transaction value, dan median transaction value?
10. Bagaimana tren jumlah transaksi dan sales value per bulan/kuartal/tahun?
11. Property type mana yang menghasilkan sales value terbesar?
12. Kota/provinsi mana yang memberikan kontribusi sales value terbesar?
13. Berapa rata-rata dan median perbedaan harga jual terhadap harga penawaran?
14. Pada segmen mana diskon terhadap asking price paling besar?
15. Apakah listing dengan harga lebih tinggi cenderung memiliki days on market lebih panjang?
16. Metode pembayaran (`Tunai`, `KPR`, `KPA`, `Bertahap`) mana yang paling banyak digunakan dan bagaimana nilai transaksinya?
17. Bagaimana distribusi `commission_rate` dan total `commission_amount_idr`?
18. Apakah tingkat komisi berbeda menurut agen, property type, kota, atau periode?

## 3. Inquiry Funnel
19. Berapa jumlah inquiry dan bagaimana distribusi `outcome`?
20. Bagaimana funnel dari `info_sent` → `viewing_scheduled` → `offer_made` → `deal_closed` berdasarkan definisi event yang tersedia?
21. Berapa proporsi inquiry yang berakhir `deal_closed`? Nyatakan denominator secara eksplisit.
22. Contact method mana (`WhatsApp`, `Telepon`, `Email`, `Walk-in`) yang memiliki outcome paling baik?
23. Bagaimana `response_time_hours` berhubungan dengan outcome inquiry?
24. Berapa median response time untuk inquiry yang `deal_closed` dibanding `no_response`?
25. Agen mana yang memiliki volume inquiry tinggi sekaligus outcome yang kuat?
26. Apakah ada agen dengan response time tinggi dan outcome inquiry relatif rendah?
27. Bagaimana tren inquiry dan deal closed dari waktu ke waktu?

## 4. Agent Performance
28. Agen mana yang memiliki jumlah listing, transaksi, sales value, dan commission terbesar?
29. Apakah agen dengan rating lebih tinggi juga menunjukkan outcome inquiry atau transaksi yang lebih baik?
30. Bagaimana performa agen jika dikontrol berdasarkan jumlah listing/inquiry agar ranking tidak bias ukuran sampel?
31. Agen mana yang memiliki banyak listing aktif tetapi sedikit transaksi?
32. Agen mana yang memiliki inquiry tinggi tetapi conversion ke deal rendah?
33. Apakah pengalaman (`experience_years`) berkaitan dengan transaksi, sales value, atau response time?

## 5. Agency Performance
34. Agensi mana yang menghasilkan sales value dan commission terbesar?
35. Agensi mana yang memiliki jumlah agen terbesar dan apakah skala tim berkaitan dengan sales value?
36. Bandingkan franchise, independent, dan developer berdasarkan jumlah agen, listing, transaksi, sales value, dan commission.
37. Apakah agensi dengan usia/founded year lebih lama menunjukkan performa yang lebih baik?
38. Agensi mana yang memiliki potensi underperformance setelah mempertimbangkan ukuran tim?

## 6. Operational & Strategic
39. Segmen listing mana yang paling menarik untuk diprioritaskan berdasarkan kombinasi demand, speed-to-sale, dan nilai transaksi?
40. Di mana GRIYALAJU sebaiknya meningkatkan jumlah listing?
41. Di mana GRIYALAJU sebaiknya meningkatkan kapasitas/respons agen?
42. Apa indikasi bottleneck terbesar dalam funnel inquiry hingga transaksi?
43. Apakah ada kombinasi kota × property type yang menunjukkan peluang pertumbuhan?
44. Apa 5 rekomendasi bisnis paling actionable berdasarkan data?

## Prinsip Interpretasi
- Selalu nyatakan periode analisis.
- Gunakan median untuk metrik yang berpotensi skewed seperti `days_on_market`, harga, dan response time bila relevan.
- Gunakan ukuran sampel minimum/flag sample size saat membuat ranking agen atau agensi.
- Jangan menyatakan bahwa satu faktor “menyebabkan” outcome tanpa desain kausal.
- Untuk pertanyaan funnel, bedakan antara jumlah event dan jumlah unique listing/inquiry.
