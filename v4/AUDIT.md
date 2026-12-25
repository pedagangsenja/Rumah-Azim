# Audit lukisan tender DEC2026 → model v4

> Dokumen ini merangkumi dua audit. Bahagian 1 dan 2 ialah audit pertama (v2 → v3). **Bahagian 2A ialah audit kedua (v3 → v4)**: setiap lembaran ditindih di atas paparan ortografik model dan setiap perbezaan disemak semula sebelum dibetulkan. Bahagian 3 ialah senarai terkini percanggahan antara lembaran (41 perkara) yang menunggu jawapan arkitek.

Setiap satu daripada 65 halaman set tender (M1001–M1008, D1001–D9004) disemak semula lawan model v2. Dokumen ini merekodkan apa yang disemak, apa yang berbeza, dan apa yang telah dibetulkan dalam `v3/`.

**Kaedah.** Lukisan ialah PDF vektor, jadi garisan diukur terus daripada koordinat vektor (PyMuPDF), bukan daripada imej. Ketepatan ≈ ±5 mm pada 1:100, ±3 mm pada 1:50, ±1 mm pada 1:25 dan butiran. Setiap halaman juga dilihat sebagai imej (keseluruhan dan zum). Dapatan yang mengubah geometri utama disahkan sekali lagi dengan ukuran berasingan sebelum model diubah.

**Dapatan terpenting.** Rantai dimensi M1003 bermula dari **muka dinding**, bukan dari garis grid. v2 membacanya dari grid, jadi beberapa bukaan teranjak 75 mm (separuh tebal dinding). Semua kedudukan jamb kini dikunci oleh semakan automatik (`alat/semak_data.js`, semakan 9).

Status: **Sama** = model sudah betul · **Dibetulkan** = v3 diubah · **Maklumat** = jadual/nota, tiada geometri · **Percanggahan** = dua lembaran tidak bersetuju (lihat bahagian 3).

## 1. Ringkasan setiap lembaran

| Lembaran | Hlm | Skala | Item disemak | Sama | Beza / tiada dalam v2 | Tindakan v3 |
|---|---|---|---|---|---|---|
| Kulit | 1 | – | – | – | – | Senarai lukisan sahaja |
| M1001 Pelan tapak | 2 | 1:100 | 21 | 10 | 6 | Sempadan lot, garis anjakan 3050, pokok sedia ada dibetulkan |
| M1002 Pelan tingkat bawah | 3 | 1:100 | 48 | 24 | 23 | Bukaan, tangga, tiang, apron, longkang, papak balkoni dibetulkan |
| M1003 Luas bilik & bukaan | 4 | 1:100 | 14 | 7 | 5 | Kedudukan bukaan ikut rantai dari muka dinding |
| M1004 Bumbung & perabot | 5 | 1:100 | 13 | 10 | 3 | Lipatan pintu D3; unit dobi direkod sebagai percanggahan |
| M1005 Elevation 1 & 2 | 6 | 1:100 | 25 | 15 | 9 | Tiang 150 × 150 pada grid, MD1, W6, aras bumbung |
| M1005 Elevation 3 & 4 | 7 | 1:100 | 15 | 8 | 6 | GD1, W2, kanopi 3450, papak balkoni |
| M1006 Keratan A-A, B-B, 1-1, 1-2, 1-3, 2-1 | 8–13 | 1:50 | 34 | 18 | 13 | Siling bilik air, kaunter besen, pelmet, kabinet, garis potong dimasukkan ke alat keratan |
| M1007 Setting out | 14 | 1:100 | 8 | 5 | 1 | Grid dan anjakan |
| M1008 Kerja luar | 15 | 1:75 | 13 | 10 | 3 | Apron/longkang teres, OWT, IST Ø1650, papak tangki 2700 × 1800 |
| D1001 Jadual kemasan | 16 | – | 20 | 12 | 7 | Warna tekstur ikut imej sampel; Kit Kat 2 lajur |
| D1002 Kemasan Bilik Air 1 | 17 | 1:25 | 15 | 8 | 6 | Kaunter 710 / bibir besen 850; siling 2400 dari lantai basah |
| D1003 Kemasan Bilik Air 2 | 18 | 1:25 | 10 | 4 | 5 | Langkan (ledge) 125 × 900 di belakang WC ditambah |
| D1004 Kemasan Bilik Air 3 | 19 | 1:25 | 10 | 4 | 5 | Pelantar +75 dengan stepnose; jubin 300 × 600 diputar |
| D1005 Susun atur lantai | 20 | 1:75 | 9 | 7 | 2 | Arah jubin lanai & Bilik Air 3 |
| D1006 Corak jubin sebenar | 21 | 1:50 | 15 | 11 | 4 | Travertine & Orche susun lurus; stepnose tangga 75 mm |
| D1007 Jadual warna luar | 22 | – | 9 | 9 | 0 | Sama |
| D1008 Elevation berwarna | 23 | 1:100 | 16 | 10 | 3 | EC02 hanya tiang grid 7 & rasuk teres; VP hitam; kanopi EC03 |
| D1009 Kemasan dinding & siling | 24 | 1:75 | 10 | 4 | 5 | Muka naik tangga EC03 |
| D2001 Jadual sanitari | 25–26 | – | 28 | 17 | 6 | Kod TH1/TH2/TH3/WT1 dibetulkan; rak bukan dalam jadual dibuang; sinki KS ditambah |
| D2002 Bilik Air 1 pelan | 27 | 1:25 | 16 | 6 | 9 | Paksi WC 9.75, bidet 10.025, besen & cermin 10.50 |
| D2003 Bilik Air 1 A-A, B-B | 28 | 1:25 | 11 | 3 | 8 | Tinggi besen, pembancuh 1000, rel pancuran, gelang tuala |
| D2004 Bilik Air 1 C-C, D-D | 29 | 1:25 | 5 | 1 | 2 | Cermin menegak 500 × 900 |
| D2005 Bilik Air 2 pelan, A-A | 30 | 1:25 | 11 | 2 | 9 | WC pada langkan, besen dinding 345 × 305, pancuran, perangkap lantai |
| D2006 Bilik Air 2 B-B–D-D | 31 | 1:25 | 5 | 1 | 4 | Tinggi kelengkapan |
| D2007 Bilik Air 3 pelan, A-A | 32 | 1:25 | 11 | 6 | 5 | Tandas cangkung atas pelantar, tangki simbah 1145 |
| D2008 Bilik Air 3 B-B–D-D | 33 | 1:25 | 2 | 0 | 2 | Besen dan pili |
| D2009 Kalis air (susun atur) | 34 | 1:75 | 4 | 3 | 0 | Maklumat |
| D2010 Kalis air (butiran) | 35 | 1:5 | 3 | 2 | 0 | Maklumat |
| D2011 Sanitari & pembetungan | 36 | 1:75 | 15 | 9 | 6 | GT, FT balkoni, VP1; sinki dapur lihat percanggahan |
| D2012 Bekalan air | 37 | 1:75 | 11 | 4 | 7 | Pili yard ke dinding grid A; kebuk injap VC ditambah |
| D3001 Jadual pintu | 38 | 1:50 | 30 | 12 | 16 | Daun 800/900 dalam bingkai 50; D3 melipat ke dalam bilik air; GD2 3 petak kaca |
| D3002 Jadual tingkap | 39 | 1:50 | 18 | 13 | 5 | W6, W2 kedua, GD1 |
| D3003 Ironmongery | 40 | – | 12 | 3 | 3 | Pemegang MD1 keluli tahan karat 900 mm |
| D3004 Butiran pintu | 41 | 1:5 | 6 | 3 | 3 | Bingkai 150 × 50; daun rata muka dinding sisi buka |
| D3005 Tingkap & shroud | 42 | 1:5 | 7 | 1 | 2 | Kelubung aluminium 150 × 30 pada W1 & W2 |
| D3006 Ambang kuarza | 43 | 1:5 | 6 | 1 | 4 | Ambang 120 × 20 |
| D3007 Ambang kayu dapur | 44 | 1:5 | 4 | 1 | 2 | Pelapik kayu di dalam reveal |
| D4001 Butiran siling | 45 | 1:100 / 1:10 | 21 | 12 | 4 | Poket pelmet terbenam; cove Bilik Air 1; siling bilik air |
| D4002 Jadual siling | 46 | – | 6 | 6 | 0 | Sama |
| D5001 Butiran bumbung | 47 | 1:10 | 13 | 7 | 5 | Fascia 25 × 200 terundur 75; lurah 375; VP 600; aras bumbung |
| D6001 Pagar yard | 48 | 1:25 | 13 | 4 | 8 | 5 tiang bar leper, kerb 150 |
| D6002 Pagar lanai 1 | 49 | 1:25 | 11 | 3 | 7 | Tangga 1 050; pagar sisi pada kerb |
| D6003 Pagar lanai 2 | 50 | 1:25 | 6 | 4 | 2 | Coping EPS 100 × 100 |
| D6004 Pagar balkoni | 51 | 1:25 | 11 | 5 | 5 | Papak 3450 × 375, sofit +0.35, kerb tiga sisi |
| D7001 Skirting | 52 | 1:25 | 3 | 2 | 0 | Sama |
| D7002–D7004 Ambang pintu | 53–55 | 1:25 | 8 | 2 | 2 | Jalur granit hitam 150 × 20 di bawah D1, D3 × 3, MD1 |
| D7005 Jalur peralihan | 56 | 1:25 | 8 | 2 | 3 | Jalur aluminium di bawah pintu bilik tidur |
| D7006 Tangga yard | 57 | 1:25 | 7 | 3 | 4 | Kedudukan dan stepnose |
| D7007 Tangga lanai | 58 | 1:25 | 5 | 3 | 2 | Kedudukan dan stepnose |
| D8001 Bucu lepa | 59 | N.T.S. | 2 | – | 1 | Maklumat (rujukan INFO dibetulkan) |
| D8002 Bucu jubin | 60 | N.T.S. | 2 | – | 1 | Maklumat (rujukan INFO dibetulkan) |
| D9001 Susun atur elektrik | 61 | 1:50 | 26 | 12 | 13 | 21 soket, 22 suis, 2 kipas dinding, 2 lampu trek tambahan, lampu tangga yard |
| D9002 Jadual elektrik | 62–63 | – | 17 | 6 | 9 | Saiz kipas ikut model; downlight 3 lampu |
| D9003 A/C & pemanas air | 64 | 1:50 | 15 | 4 | 10 | Kedudukan 7 unit dalam; unit luar 150 dari dinding; 8 kotak sambungan |
| D9004 Keratan A/C | 65 | 1:25 | 9 | 2 | 5 | Aras unit luar +2.65 → +3.25 |

## 2. Pembetulan dalam v3 (audit pertama)

### Dinding, bukaan dan struktur
1. GD1 5.400–8.100 (v2 5.475–8.175); MD1 4.275–5.275 (v2 4.200–5.200); W6 5.550–7.650; W2 kedua ruang tamu 11.400–11.850.
2. D2 Bilik 4 2.025–2.925, D2 Bilik 1 9.975–10.875, D1 5.175–6.075, GD2 3.975–4.875 (jamb rapat ke muka dinding).
3. Ketiga-tiga pintu lipat D3 kini melipat **ke dalam bilik air**, dengan sisi engsel ikut D3001/M1004.
4. Pintu: saiz jadual ialah luar bingkai. Daun 800 mm (MD1 900 mm) di antara bingkai 50 mm, dengan bingkai kepala; daun rata dengan muka dinding sisi buka (D3004). Bingkai MD1 dan D1 kayu keras.
5. GD2: daun 3 petak kaca (rel ≈ 717 dan ≈ 1357 AFL), panel atas dibahagi transom ≈ 2475 AFL.
6. Tiang 150 × 150 berpusat pada grid; tiang teres di (16.2, 3.9) dan (16.2, 7.8); rasuk teres 150 lebar berpusat pada grid 7, A dan B.
7. Muka plinth rata dengan muka luar dinding (grid + 75).
8. Siling bilik air 2400 dari **lantai bilik air** (+2.85), bukan dari FFL (D4001 Detail 2 dan semua keratan).
9. Poket pelmet langsir terbenam di atas siling (ruang makan, ruang tamu, Bilik 1 × 2) dan cove Bilik Air 1 (D4001 Detail 1).
10. Kelubung (shroud) aluminium hitam 150 × 30 pada W1 dan W2; ambang lepa pada tingkap lain; ambang kuarza W3 120 × 20; pelapik kayu W5 di dalam reveal.
11. Jalur granit hitam 150 × 20 di bawah D1, D3 × 3 dan MD1; jalur peralihan aluminium di bawah pintu bilik tidur.

### Pagar, tangga dan balkoni
12. Tangga lanai: naik pada x 13.575 / 13.875 / 14.175, lebar 1 050 (D6002); tangga yard x 0.075–0.975, y 6.975–7.875.
13. Pagar: rel atas 50 × 10 pada +1.35, bar 40 × 10 panjang 800 @ 100, tiang bar leper 50 × 10 pada kedudukan D6001–D6004 dengan plat asas, berdiri di atas kerb konkrit 150 mm; pagar berhenti di muka tiang.
14. Coping EPS 100 × 100 di tepi lanai; papak balkoni 3450 × 375 dengan sofit +0.35 dan kerb tiga sisi; kanopi 3450 lebar, tepi y 8.325.
15. Stepnose jubin beralur 75 mm pada setiap jejak; muka naik EC03.

### Bumbung
16. Aras bumbung diturunkan ≈ 40 mm (puncak jubin ≈ +6.36, sampul ≈ +6.40) ikut keratan 1:50 dan D5001.
17. Fascia 25 × 200 terundur 75 mm dari tepi jubin; lurah 375 mm; dinding gable selebar muka luar rasuk; paip udara Ø100 hitam, 600 mm di atas bumbung.

### Bilik air (D2001–D2008, D1002–D1004)
18. Bilik Air 1: WC x 9.75, bidet 10.025, kaunter 700 × 550 dengan atas 710 dan bibir besen 850, cermin menegak 500 × 900, pancuran rel gelangsar, gelang tuala TH2, penyangkut TH1, pili WT1.
19. Bilik Air 2: langkan 125 × 900 di belakang WC, WC berpusat x 6.60, besen dinding 345 × 305 bibir 850, lengan pancuran 2100, perangkap lantai.
20. Bilik Air 3: pelantar +75 dengan stepnose, mangkuk cangkung atas pelantar, tangki simbah 1145 dari pelantar, besen dan pili.
21. Rak Bilik Air 1 dibuang (tiada dalam jadual DEC2026); kod aksesori dinamakan semula ikut D2001.

### Kemasan
22. Travertine dan Orche disusun lurus; jubin lanai dan Bilik Air 3 diputar kepada 300 (x) × 600 (y); warna tekstur ikut imej sampel D1001; Kit Kat 2 lajur setiap kepingan.
23. EC02 (greige) hanya pada 2 tiang grid 7 dan 3 rasuk teres; tiang dan rasuk lanai EC01.

### Elektrik dan penghawa dingin (D9001–D9004)
24. Ditambah: 21 soket (7 satu-gang, 12 dua-gang, 2 kalis cuaca), 22 suis (termasuk 8 DP 20A), 7 kotak sambungan A/C @ 2550 dan 1 pemanas air @ 1800, 2 kipas dinding ruang makan, kebuk pembumian.
25. Lampu trek: 11 spotlight (v2 9); downlight berbentuk bingkai 3 lampu; lampu tangga yard pada hujung dinding x 0.975.
26. Kipas siling ikut saiz model: Ø1500 ruang tamu, Ø1400 Bilik 1/3/4, Ø1100 dapur dan Bilik 2, lanai 56" 5 bilah hitam.
27. Unit A/C dalam ikut kedudukan D9003; unit luar 750 × 300 × 600, 150 mm dari dinding, +2.65 → +3.25.

### Tapak
28. Sempadan lot ikut garis putus M1001; garis anjakan 3050 sisi grid 1 ditambah.
29. Apron dan longkang sisi teres (tepi apron x 16.875); papak turapan 5 × 11 keping 500 pada jarak 550.
30. OWT 1–3, IC, GT, IST Ø1650, papak tangki 2700 × 1800, kebuk pam, kebuk injap VC, pokok sedia ada.

### Perabot dan dapur
31. Kabinet laci dan kaunter solek Bilik 1: atas 869 mm (v2 820); TV 80" 1799 × 998 dari FFL + 800.
32. Kabinet atas dapur FFL + 1690 → 2600 dengan bulkhead 400 × 250; sinki kontrak KS dipaparkan apabila lapisan Perabot dimatikan.

## 2A. Audit kedua: pembetulan dalam v4

**Kaedah.** Model dirender secara ortografik pada skala dan pandangan setiap lembaran (pelan, tampak, keratan, elevation bilik air), kemudian garisan vektor PDF ditindih di atasnya. Lima semakan bebas dijalankan (pelan dan kemasan; tampak dan keratan; bilik air dan paip; tapak dan pagar; pintu, tingkap, siling dan elektrik). Setiap dapatan disemak semula terhadap koordinat vektor sebelum model diubah. Alat: `alat/audit/`.

**Keputusan.** Tiada kesalahan besar pada dinding, bukaan, aras lantai, siling, tiang atau rasuk (semua dalam ≤ 10 mm). Pembetulan di bawah ialah butiran, kedudukan kelengkapan dan kerja luar. Perkara yang bercanggah antara lembaran tidak diubah; ia disenaraikan dalam bahagian 3 dan ditanda "Menunggu arkitek" pada kad maklumat model.

### Tapak dan kerja luar (M1001, M1002, M1007, M1008)

1. Longkang U kini terbenam: lebar bersih 300 mm pada 600–900 mm dari muka dinding, dasar ≈ 200 mm di bawah aras tanah, dinding luar 50 mm naik hingga +50 (keratan 1-1, 2-1; D9004). v3 melukisnya sebagai jalur di atas tanah. Aras dasar sebenar ikut cerun dan tidak dinyatakan.
2. Penutup longkang sisi teres: 10 keping ≈ 300 × 490, y 3.40 → 8.30 m (v3: 12 keping).
3. Laluan 1 dan 2 bermula di tepi apron dan menutup longkang selebar laluan (v3 bermula 300 mm lebih jauh).
4. Tangki septik IST Ø1 500 dengan papak asas ≈ 1 700 × 1 700 (v3: Ø1 650); perangkap gris dialih 26 mm.
5. Pili luar OWT: dulang 600 × 600, pad dalam 400 × 400, perangkap FT5 di bucu pad.
6. Garis anjakan bangunan ditutup menjadi satu sampul; tapak pondok sedia ada (akan dirobohkan) dilukis sebagai garis; titik setting out 1 dan 2 dengan pepenjuru 17 980; grid 7 ditambah pada lapisan dimensi.
7. Anak panah utara kini menunjuk utara lukisan (+x). Utara sebenar (≈ 8.9° ke arah +y) dilukis sebagai garis putus dan hanya digunakan untuk matahari.

### Bumbung, tampak dan struktur (M1005, M1006, D5001, D1007, D1008, D9004)

8. Fascia 200 mm dengan tepi atas pada +3.625 (v3 45 mm lebih tinggi); kedalaman binaan cucur 280 mm (v3: 220).
9. Bolong gable 300 × 450 pada +4.10; penutup rabung bersudut selebar ≈ 267 mm; paip udara 75 mm dari muka dinding dengan kowl.
10. Rasuk hadapan teres 450 mm (hingga +3.80) dan tiang grid 7 berhenti di situ; v3 menutup 120 mm tapak dinding gable.
11. Plinth EC03 naik hingga FFL di semua tampak; tapak tiang yard dan lanai EC03; celah di bawah kerb yard pada petak tangga ditutup.
12. Kotak sambungan A/C: bawah kotak FFL + 2 550 (v3 berpusat pada 2 550).

### Pintu dan tingkap (D3001–D3007, D7005, D8001)

13. GD1: bingkai 50 mm, empat daun 650 mm sama lebar, kepala pintu 2 051–2 100 dan rel panel atas 2 100–2 125.
14. W5: bingkai 25 mm; ambang kayu profil L dan pelapik reveal 30 mm (D3007).
15. Ambang luar tingkap ialah lepa condong di dalam reveal, rata dengan muka dinding (D3006, D3007); v3 melukis birai terjulur.
16. GD2: kepala pintu 2 051–2 100 dan jalur peralihan rata. Jalur peralihan D2 dialih ke muka dinding sisi bilik (D7005).

### Pagar dan tangga (D6001–D6004, D7006, D7007)

17. Bar pagar disusun pada modul 100 mm dari tiang (bilangan bar setiap larian: 20, 20, 22, 12, 28, 2, 2); v3 membahagi sama rata.
18. Pagar grid 6 bermula 75 mm lebih awal; pagar sisi tangga lanai berakhir pada x 15.025; bar sisi balkoni pada kedudukan D6004.
19. Jalur stepnose keempat di tepi lantai atas kedua-dua tangga (D1006).

### Kemasan (D1001–D1006, D1009)

20. Sambungan jubin lantai setiap bilik kini bermula dari titik mula D1006 (v3 bermula dari bucu bilik; beza hingga 300 mm). Saiz jubin pada lanai dan Bilik Air 3 tidak lagi herot.
21. Sambungan jubin dinding bilik air bermula dari titik mula setiap dinding (D1002–D1004).

### Bilik air dan paip (D2001–D2012)

22. Ditambah: injap sudut AV × 7, injap pengasing IV1 × 4 dan IV2 × 3, palam TP × 1, pada kedudukan dan aras lukisan (bilangan = jadual D2001).
23. Pemegang semburan WTHS dialih ke sisi tandas pada aras pili (v3: sisi pintu); gelang tuala TH2 diturunkan ≈ 80 mm; atas tangki WC2 728 mm; mangkuk cangkung 540 × 390.
24. Kod produk yang tertinggal ditambah (WO1, BT2, FT3, FT4, FT5, OWT).

### Elektrik dan siling (D9001–D9004, D4001)

25. Dua downlight dialih (ruang tamu, ruang makan); lampu siling CL dilukis sebagai bezel terbenam 100 × 100; lampu trek menghadap ikut arah trek; "liner floodlight" sebagai bar 300 × 95.

### Dapur (M1006 A-A, 1-2)

26. Kabinet atas: 450 mm dalam, bawah pada FFL + 1 600 (FFL + 1 700 di atas hob, dengan hud 100 mm di bawahnya). Kabinet ialah lapisan Perabot dan di luar kontrak.

### Lembaran

27. Nombor lembaran dibetulkan: M1005-A/B, M1006-A hingga F, D2001-A/B, D9002-A/B. Skala: D1009, D2011, D2012 ialah 1:75; D7001–D7005 berlabel 1:25 tetapi dilukis 1:2.5.

### Dapatan yang tidak diterapkan

Enam dapatan kecil dibiarkan kerana bacaan lukisan tidak cukup pasti; model kekal seperti v3:

- Titik bekalan pemanas air Bilik Air 1: beza 25–50 mm, datum dimensi tidak jelas (D2004).
- Blok tandas WC1: beza −41 / −28 mm; bentuk model ialah bentuk am, bukan produk sebenar.
- Pintu kebuk pam (M1008): skop masa hadapan, tidak dimodelkan.
- Kedudukan daun lipat D3 semasa terbuka: bacaan berkeyakinan rendah.
- Kabinet atas di kaki dapur sisi ruang makan: 350 lawan 449 mm dalam; M1004 diikut.
- Tinggi birai Bilik Air 2: ≈ 45 mm lebih tinggi dalam satu elevation; tidak pasti.

### Fungsi baharu v4

- **Tab Kerja**: memaparkan model ikut jenis kerja (struktur dan dinding, bumbung, pintu dan tingkap, kemasan, sanitari dan paip, elektrik dan A/C, kerja besi, kerja luar), dengan objek kerja lain dipudarkan.
- **Kad bilik**: luas, aras lantai dan siling, kemasan, bukaan, kelengkapan dan titik elektrik setiap bilik.
- **Menunggu arkitek**: objek yang terlibat dalam percanggahan bahagian 3 membawa baris amaran pada kad maklumatnya.
- **Galeri**: render Blender Cycles ikut kategori (luar, dalam, bilik air dan yard, tampak ortografik dan aksonometri) dan lawatan 360°.

## 3. Percanggahan dalam lukisan (menunggu jawapan arkitek)

41 perkara. Perkara 1–22 daripada audit pertama (teks 4, 10, 14, 19, 20 dan 21 dikemas kini); 23–41 daripada audit kedua. Model tidak diubah bagi perkara ini sehingga arkitek menjawab; lajur terakhir menyatakan pilihan sementara model. Senarai yang sama berada dalam `TUNGGU` (`js/data.js`).

| # | Perkara | Lembaran A | Lembaran B | Model v4 ikut |
|---|---|---|---|---|
| 1 | Sinki dapur | M1002, D2001, D2011, D2012: sinki dua mangkuk 780 × 490 + papan toskan di bawah W5 (x 2.54–3.88 m), pili pada x 3.45 m | M1004: hob di situ; sinki satu mangkuk pada x 3.68–4.28 m | Kedua-duanya: susunan M1004 dalam lapisan Perabot; sinki kontrak KS apabila Perabot dimatikan |
| 2 | Lebar tangga lanai | M1002, M1005, keratan: 1 000 mm | D6002, D7007 (butiran 1:25): 1 050 mm | 1 050 mm |
| 3 | Bilangan anak tangga | M1005, M1006: 3 naik × ≈ 133 mm | D7006, D7007: 4 naik × 100 mm | 4 × 100 mm |
| 4 | Bentuk bumbung di hujung grid 6–7 | E2, E4, keratan A-A dan tampak panjang D1008: rabung setinggi penuh (+6.27) diteruskan hingga x ≈ 17.0 m | E1, tampak gable D1008, pelan bumbung M1004 dan M1001: limas + gable rendah di atas lanai (rabung gable ≈ +5.14) | Limas + gable (M1004) |
| 5 | Aras rabung | Nota "max 6 400"; keratan 1:50 ≈ +6.36 m | Tampak 1:100 dilukis ≈ +6.27 m | +6.36 m (keratan) |
| 6 | Kipas ruang makan & lanai | M1006 A-A dan 2-1: kipas siling di ruang makan, tiada di lanai | D9001: tiada kipas siling di ruang makan (2 kipas dinding), ada kipas siling di lanai | D9001 |
| 7 | Atas peti sejuk | M1006 1-2: kabinet atas | D9003: unit dalam A/C | Unit A/C (D9003) |
| 8 | Unit dobi yard | M1004: satu unit 601 × 902 mm | M1006 1-1: kaunter dengan dua mesin | Kaunter dua mesin (M1006 1-1); di luar kontrak |
| 9 | Tinggi pemegang tuil pintu | D3001: 900 mm dari lantai | D3004: 1 050 mm | 900 mm |
| 10 | Pemegang tarik MD1 | D3003: panjang 900 mm; tampak D3001: pusat 175 mm dari tepi selak | Tampak D3001, E1 dan keratan 1-3 melukis panjang ≈ 600 mm; E1, 1-3 dan D1008 melukisnya ≈ 75 mm dari tepi daun | 900 mm, 175 mm dari tepi daun |
| 11 | Cermin Bilik Air 1 | Nota: "horizontal" | Tampak D2003, D2004: menegak 500 × 900 mm | Menegak |
| 12 | Lantai Bilik Air 3 | Pelan: "dp 75" (turun 75 mm) | D1004, D2007, D2008: pelantar dinaikkan 75 mm | Pelantar dinaikkan |
| 13 | Siling dapur | Matriks D4002: CF01 (gipsum biasa) | RCP D4001 dan jadual: CF02 (tahan lembap) | CF02 |
| 14 | Paip udara di atas bumbung | M1001, D5001: 600 mm; D5001 melukis bengkok-S di dalam cucur supaya paip menembusi bumbung 253 mm dari muka dinding | M1002: 900 mm; tampak M1005 dan keratan M1006 melukis paip lurus 75 mm dari muka dinding, menembusi cucur | 600 mm, paip lurus 75 mm dari muka dinding |
| 15 | Anjakan bangunan dari sempadan | Dimensi bertulis: 3 000 dan 2 000 mm | Sempadan yang dilukis: 3 050 mm; 1.50 m dari grid A | Sempadan yang dilukis |
| 16 | Kelubung (shroud) tingkap | D3005: "typical", dilukis untuk jenis W1 | D3006, D3007: W3 dan W5 tanpa kelubung | W1 dan W2 sahaja |
| 17 | Tinggi pagar besi | Nota am: 900 mm | D6001–D6004, E3, E4: 850 mm dari FFL | 850 mm |
| 18 | Lebar pintu D3 | Jadual D3001: 900 mm | Pelan M1003: 750 mm | 750 mm |
| 19 | Label dan dimensi tersilap pada lukisan | M1002 "DB" di tangga lanai; E3 "D3" pada pintu D1; keratan 1-1 "Bedroom 3" (= Bilik 4), 1-2 "Bedroom 2" (= Bilik 3); D7001–D7005 berlabel 1:25 tetapi dilukis 1:2.5; D2003 A-A "1 650" pada jarak 1 800; D7007 "300" pada jejak 900; D2002 "FT2" pada perangkap linear FT1; D3002 W6 "3 equal panels" tetapi 4 dilukis; matriks D4002 kod "CF05" tidak ditakrif; lajur D2 matriks D3003 mencampur kuantiti setiap pintu dan jumlah | D9001; D3001; M1002; ukuran vektor; jadual D2001, D4002 | Ikut lembaran rujukan di sebelah |
| 20 | Matriks dan perihal kemasan D1009 | Baris Bath 1–3 = WF01 dan Internal circulation = WF02 (nampaknya tertukar); WF02 diperihalkan "glazed ceramic, light warm grey, smooth matt" | Tag pelan dan D1001–D1004: bilik air = WF02 (jubin), laluan = WF01 (cat); jubin dinding = Kimgress Travertine A36TV2LME cream, flat satin porcelain | Bilik air berjubin Travertine (D1001), laluan bercat |
| 21 | Aras tingkap W3 bilik air | Keratan B-B, elevation D2004 C-C, D2006 C-C, D1002 dan D1003 Wall 2: dilukis 50 mm lebih rendah (ambang 1 200 dari lantai bilik air); D9004 menanda "max bath window height" pada FFL + 2 049 | Keratan 1-3, 2-1, E2, D3002, dan rantai dimensi D2004 sendiri: ambang 1 200 mm dari FFL (kepala FFL + 2 100). Unit luar A/C Bilik 2 dan 3 terletak betul-betul di atas W3 | Ambang 1 200 mm dari FFL |
| 22 | Jenis lampu dinding luar | D9002: 2 unit EF30 (dua lampu) + 9 unit EF31 | D9001 tidak menunjukkan titik mana EF30 | Semua 11 dilukis satu jenis |
| 23 | Dinding lanai grid 5: kedudukan W6 dan lebar MD1 | Pelan tingkap M1003 / D3002 "300 / 1 000 / 275 / 2 100 / 225", jadual D3001 (MD1 1 000) dan geometri M1002: W6 bermula 275 mm selepas MD1 | E1 bertulis "1 000 · 200 · 2 100 · 150", keratan 1-3 dan D1008: W6 75 mm lebih dekat ke MD1. Pelan pintu M1003 / D3001 pula menulis "300 / 900 / 450" | Pelan tingkap: MD1 1 000, W6 pada 275 mm |
| 24 | Bingkai dan tebal daun pintu kayu | D3001: MD1 dan D1 bingkai kayu keras, daun 44 mm; D2 bingkai keluli tekan, daun 38 mm | D3004 (elevation 1000 × 2400 dan 900 × 2100): bingkai logam 150 × 50 "EF18 Econframe", daun 40 mm | D3001 (bingkai MD1 / D1 kayu); daun dilukis 40 mm |
| 25 | Tingkap W2: panel tetap | Elevation D3002: panel kaca tetap di ATAS (300), top-hung di bawah | Teks jadual D3002: "fixed lower glass panel" | Panel tetap di atas |
| 26 | Jalur peralihan lantai | D7005 hanya melukis Bilik 1 (jalur kayu ↔ jubin); D3001 menyebut jalur aluminium rata di bawah GD2 | Bilik 2, 3, 4 (jubin ↔ jubin): D3001 hanya menulis "flush threshold", tiada jalur disebut | Jalur di semua D2 dan GD2 (Bilik 2–4: andaian) |
| 27 | Sisi daun pintu MD1 | D3001 dan D3004: daun rata dengan muka dinding sisi ruang tamu (pintu buka ke dalam) | Keratan ambang D7004 (dikongsi dengan pintu bilik air): daun dilukis di sisi lanai | Sisi ruang tamu |
| 28 | Kedudukan tiang pagar besi | Butiran D6002–D6004: tiang @ 900 (lanai grid 6: 3, grid A: 3, balkoni: 4). Dalam D6002 sendiri pelan menulis "300 / 900 / 900 / 300" dan Elevation 1 "275 / 900 / 900 / 250" | Tampak M1005 E1 dan E4: tiang @ ≈ 600 (lanai grid A: 5, balkoni: 7) | Butiran D6002–D6004, kedudukan ikut pelan |
| 29 | Perangkap lantai lanai | D6002: petak "FT" 127 × 127 di bucu lanai grid 5 / A dengan paip ke longkang | M1002, M1008, D2011, jadual D2001: tiada perangkap lantai di lanai | Tiada (ikut M1002 dan jadual) |
| 30 | Bilik Air 3: kedudukan besen B2 dan pili WTHS | Pelan D2007, D1004, D2011: paksi besen 275 mm dari muka kemasan dinding pintu; pili WTHS 575 mm | Elevation D2008 C-C dan D1004 Wall 2: paksi besen 425 mm; pili dilukis ≈ 150 mm lebih jauh | Pelan (275 mm) |
| 31 | Kuantiti lampu trek, trek dan soket | Pelan D9001: 4 liner spotlight + 6 liner floodlight; trek 29.76 m (dimensi bertulis); 3 soket 2-gang @ 1200 di dapur | Jadual D9002: EF23 liner spotlight 6, EF24 liner floodlight 4; EF20 trek 6 × 1 m + 9 × 2 m = 24 m; soket 2-gang @ 1200 4 unit "kitchen & yard" | Pelan D9001 |
| 32 | Tebal unit dalam A/C | Pelan D9003: 7 unit dilukis 300 × 900 | D9004 Section 2: unjuran 200 mm | 200 mm (D9004) |
| 33 | Kedudukan kipas siling Bilik 1 dan dapur | D9001 (dimensi bertulis): kipas Bilik 1 600 mm dari tengah bilik ke arah grid 6; kipas dapur 1 650 mm dari dinding grid B | Keratan B-B: kipas Bilik 1 di tengah bilik; keratan 1-2: kipas dapur 226 mm lebih dekat ke grid A (tengah dapur) | D9001 |
| 34 | Pintu GD2 dalam keratan A-A | D3001, keratan 1-2 dan 2-1: 900 × 2 850 dengan panel kaca tetap hingga siling | Keratan A-A: bukaan 2 100 sahaja, lintel dan bata di atasnya. Keratan 1-2 dan 2-1 pula melukis daun 6 petak kaca; D3001 melukis 3 petak | 2 850 dengan panel kaca atas, daun 3 petak (D3001) |
| 35 | Papak kanopi balkoni | Keratan 2-1: "100 mm thk R.C. suspended slab" pada kepala GD1 | RCP D4001, M1002, M1004, D9001: tiada garis kanopi; RCP melorek ceruk balkoni sebagai CF04. Unjuran dan kemasan sofit kanopi tidak dinyatakan | Papak kanopi ikut keratan 2-1; unjuran diukur pada skala (≈) |
| 36 | Tangki septik dan lubang serapan | M1002, M1008, D2011: IST berpusat (−0.17, −2.42) m dari grid 1 / C, dimensi "Ø1 500"; papak asas pada IST sahaja | M1001: IST dan SP ≈ 100 mm ke arah grid 1 dan grid C, satu segi empat putus mengelilingi kedua-duanya. Tepi IST dan papak asas dilukis menyentuh atau melepasi garis sempadan jalan dalam | M1002 / M1008, Ø1 500 |
| 37 | Nama tampak | M1005: tampak gable lanai = "Elevation 1", tampak panjang (4 × W1) = "Elevation 2" | D1007 dan D1008: tampak gable = "Elevation 2", tampak panjang = "Elevation 1" | Penamaan M1005 |
| 38 | Tebal papan fascia | D1007 EC04B: PRIMAplank 7.5 mm, "width to roof detail" | D5001 dan D9004: fascia dilukis 25 × 200 mm | 25 × 200 mm seperti dilukis |
| 39 | Kemasan muka naik anak tangga | Butiran D7006 dan D7007: muka naik berjubin (lapisan ≈ 12 mm, condong ≈ 9°) | Tampak berwarna D1008: muka naik diwarnakan EC03, sama dengan plinth | Muka naik tegak berwarna EC03 |
| 40 | Lantai teres dalam butiran pagar | M1002, M1008, keratan A-A: lantai teres + apron berterusan hingga 1 875 mm dari grid 6 | D6003 Section A-A: papak hanya 600 mm dari muka rasuk, kemudian turun ke tanah | M1002 / M1008 |
| 41 | Nota kecil yang bercanggah | D3005–D3007: "5 mm thk clear glass"; D8001: bata 100 + lepa 12–15; D1001: warna Norwich ditulis "Castello White"; D2005 pelan: paksi pancuran dan pili WTHS 25 mm, perangkap FT2 ≈ 100 mm berbeza daripada keratannya; nota D2012: titik TP "1200 from FFL"; keratan 2-1: sofit papak balkoni +0.298 (tepi 200); keratan B-B: tiada poket pelmet di Bilik 1 | Jadual D3002: kaca berwarna / frosted terbaja; D7001, D3006, D3007: bata 110 + lepa 20; jubin Norwich White; keratan D2005 A-A dan D2006 B-B; D2003 A-A: TP 1 200 dari lantai bilik air; E4 "150" dan D6004: tepi papak balkoni 150; RCP D4001: poket pelmet Bilik 1 | Jadual, pelan dan butiran |

## 4. Had model

- Tidak dimodelkan: membran kalis air, bead bucu PVC, engsel dan penahan pintu, batu tumit 100 mm di kaki jamb, pemacu trek di dalam siling, laluan paip dan konduit, kekuda bumbung.
- GD1 dilukis sebagai pintu lipat 2 + 2; model memaparkannya tertutup.
- Kedudukan soket dan suis dibaca daripada simbol 1:50 (± 50 mm). Tinggi kipas dinding tidak dinyatakan dalam lukisan (≈ 2100, anggaran).
- Kabinet dapur dan ruang dobi di luar kontrak; saiznya daripada pelan perabot dan keratan.
- Aras dasar longkang, cerun apron, invert paip dan aras sump tidak dinyatakan; model melukis nilai tetap (≈).
- Unjuran papak kanopi balkoni diukur pada skala daripada keratan 2-1 (≈); tiada dimensi bertulis.
- Model ini alat bantu memahami lukisan tender, bukan lukisan pembinaan. Jika model dan lukisan berbeza, lukisan yang betul.
