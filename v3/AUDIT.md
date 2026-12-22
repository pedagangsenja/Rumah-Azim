# Audit lukisan tender DEC2026 → model v3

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
| D1003 Kemasan Bilik Air 2 | 18 | 1:25 | 10 | 4 | 5 | Langkan (ledge) 150 × 900 di belakang WC ditambah |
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

## 2. Pembetulan dalam v3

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
19. Bilik Air 2: langkan 150 × 900 di belakang WC, WC berpusat x 6.60, besen dinding 345 × 305 bibir 850, lengan pancuran 2100, perangkap lantai.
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

## 3. Percanggahan dalam lukisan (perlu ditanya kepada arkitek)

| # | Perkara | Lembaran A | Lembaran B | Model v3 ikut |
|---|---|---|---|---|
| 1 | Sinki dapur | M1002, D2001, D2011, D2012: dua mangkuk 780 × 490 + papan toskan, x 2.54–3.88, pili x 3.45 | M1004: hob di situ, sinki satu mangkuk x 3.68–4.28 | M1004 (perabot); KS kontrak dipaparkan bila Perabot dimatikan |
| 2 | Lebar tangga lanai | M1002, M1005, keratan: 1 000 | D6002, D7007: 1 050 | D6002 (butiran 1:25) |
| 3 | Naik tangga | M1005, M1006: 3 × ≈ 133 | D7006, D7007: 4 × 100 | D7006 / D7007 |
| 4 | Bentuk bumbung hujung grid 6–7 | E4 dan A-A: rabung penuh hingga x 17.0 | E1, E2, M1004: limas + gable rendah | M1004 |
| 5 | Aras rabung | Teks "max 6 400"; keratan 1:50 ≈ 6.36 | Elevation 1:100 dilukis 6.27 | Keratan 1:50 |
| 6 | Kipas | M1006 A-A dan 2-1: kipas siling di ruang makan, tiada di lanai | D9001: tiada di ruang makan (2 kipas dinding), ada di lanai | D9001 |
| 7 | Atas peti sejuk | M1006 1-2: kabinet atas | D9003: unit A/C dalam | D9003 |
| 8 | Unit dobi yard | M1004: satu unit 601 × 902 | M1006 1-1: kaunter dengan 2 mesin | M1006 1-1 |
| 9 | Pemegang tuil pintu | D3001: 900 AFL | D3004: 1050 | D3001 |
| 10 | Pemegang MD1 | D3003: 900 mm | Elevation D3001 dilukis ≈ 600 | D3003 |
| 11 | Cermin Bilik Air 1 | Nota: "horizontal" | Elevation D2003/D2004: menegak 500 × 900 | Elevation |
| 12 | Bilik Air 3 | Nota "dp 75" (turun) | D1004, D2007: pelantar dinaikkan 75 | Pelantar dinaikkan |
| 13 | Siling dapur | Matriks D4002: CF01 | RCP D4001 dan jadual: CF02 (tahan lembap) | CF02 |
| 14 | Paip udara di atas bumbung | M1001, D5001: 600 | M1002: 900 | 600 |
| 15 | Anjakan tapak | Dimensi bertulis "3 000" dan "2 000" | Sempadan yang dilukis (3050; 1.50 m dari grid A) | Sempadan dilukis |
| 16 | Shroud tingkap | D3005 "typical" (dilukis untuk jenis W1) | D3006, D3007: W3 dan W5 tanpa shroud | W1 dan W2 sahaja |
| 17 | Tinggi pagar | Nota am: 900 | D6001–D6004, E3, E4: 850 | 850 |
| 18 | Pintu D3 | Jadual: 900 lebar | Pelan: 750 | 750 |
| 19 | Label | M1002 "DB" di tangga lanai; E3 "D3" pada pintu D1; keratan 1-1 "Bedroom 3" (= Bilik 4), 1-2 "Bedroom 2" (= Bilik 3) | D9001; D3001; M1002 | D9001; D3001; M1002 |
| 20 | Matriks D1009 | Lajur Bath / Internal circulation tertukar | D1001–D1004 | D1001–D1004 |
| 21 | Tingkap W3 dalam B-B | Dilukis 50 mm lebih rendah | 1-3, 2-1, E2, D3002: ambang 1200 dari FFL | D3002 |
| 22 | Lampu dinding luar | D9002: 2 unit EF30 (dua lampu) + 9 EF31 | D9001 tidak membezakan titik mana | Semua satu jenis |

## 4. Had model

- Tidak dimodelkan: membran kalis air, bead bucu PVC, engsel dan penahan pintu, batu tumit 100 mm di kaki jamb, pemacu trek di dalam siling, laluan paip dan konduit, kekuda bumbung.
- GD1 dilukis sebagai pintu lipat 2 + 2; model memaparkannya tertutup.
- Kedudukan soket dan suis dibaca daripada simbol 1:50 (± 50 mm). Tinggi kipas dinding tidak dinyatakan dalam lukisan (≈ 2100, anggaran).
- Kabinet dapur dan ruang dobi di luar kontrak; saiznya daripada pelan perabot dan keratan.
- Model ini alat bantu memahami lukisan tender, bukan lukisan pembinaan. Jika model dan lukisan berbeza, lukisan yang betul.
