# Laporan kumpulan E — Pintu, tingkap, butiran & jadual (audit kedua v4)

Status: **lengkap** (semua lembaran dalam tugasan sudah disemak sekali lalu; lihat *Liputan*).
Sumber model: `scratchpad/snap/v4/js/data.js`, `model.js` dan `v4uji/adegan.json`. Semua fail bukti berada dalam `/tmp/claude-0/s/097583221325/scratchpad/v4uji/E/`.
Kaedah: nilai lukisan diukur daripada vektor PDF (koordinat pt, `vek.py` / `seg.py`) atau teks dimensi (`teks.py`); teks jadual yang dilukis sebagai garisan dibaca daripada imej potongan (y ≤ 704 pt sahaja, tanpa blok tajuk). Nilai model daripada `data.js` / `model.js` / `adegan.json`.
Nombor dapatan (E1, E2 …) ialah turutan kepentingan dalam *Ringkasan*.

---

## D3001 — Jadual pintu (hlm 38, elevation 1:50 + pelan kunci) · paparan yang dijana: `MD1_tindih.png`, `D1_tindih.png`, `D2_tindih.png`, `GD1_tindih.png`, `GD2_tindih.png`, `D3_tindih.png`, `kp38_tindih.png`

Pemetaan disahkan: elevation 0.056693 pt/mm; garis FFL baris atas y = 230.24, baris bawah y = 556.52 (disahkan dengan kepala 2400/2100: MD1 y 94.16 → 2400; D1 y 111.20 → 2100). Pelan kunci dilukis tepat 1:100: `x_pelan = (y_hlm − 150.80)/28.3465`, `y_pelan = (x_hlm − 870.54)/28.3465`; semakan: dinding grid 1 y_hlm 148.64/152.96, grid B x_hlm 978.96/983.16 (→ 3.825/3.973), dinding x = 3.0 → 2.999, x = 6.0 → 5.999, x = 7.2 → 7.199, grid 3 → 5.099, grid 6 → 14.999 (ralat ≤ 2 mm).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E1 | Rantai dimensi dinding lanai (MD1 → W6) pada pelan kunci **pintu** | Teks "0 300 \| 0 900 \| 0 450"; garis lanjutan dimensi x_hlm 983.16 / 991.68 / 1017.24 / 1029.96 → y 3.973 / 4.274 / 5.175 / 5.624 (300 / 902 / 449 mm). Geometri yang dilukis pada pelan yang sama: bingkai MD1 991.68 → 1020.00 (4.274 → 5.273 = 999 mm), jamb W6 1027.80 (5.548). Pelan pintu M1003 (hlm 4, ≈ 21.26 pt/m) mengulang "0 300 / 0 900 / 0 450": tanda dimensi x_hlm 904.32 / 910.80 / 929.88 / 939.48 (305 / 897 / 452 mm) sedangkan bingkai MD1 dilukis 910.80 → 932.04 (999 mm) dan jamb W6 937.80 (sela 271). **Lawan** pelan kunci tingkap D3002 (hlm 39) dan pelan tingkap M1003: "300 \| 275 \| 2 100 \| 225", dan jadual D3001: MD1 1000 lebar (elevation 320.16 → 376.80 = 999 mm) | `WALLS [12.3,3.9,12.3,7.8]`: MD1 c .875 → 4.275–5.275; W6 c 2.7 → 5.55–7.65 (`adegan.json` MD1 y 4.275–5.275, W6 y 5.55–7.65) = ikut D3002 + geometri dilukis | Rantai pintu: MD1 900 (−100), jamb W6 5.625 (+75). 300 + 900 + 450 + 2100 = 3750 = panjang bersih dinding (3.975 → 7.725), iaitu rantai lama (pintu 900) yang tidak dikemas kini. INFO MD1 mentafsir "0 900" sebagai lebar daun, tetapi tanda dimensi (4.274 → 5.175) bermula di tepi luar bingkai, bukan di tepi daun (4.324 → 5.224), dan "450" tetap tidak sepadan dengan jamb W6 yang dilukis | PERCANGGAHAN LUKISAN BAHARU (soalan arkitek: sahkan 1000 + 275) | tinggi | `kp38_md1.png` |
| E2 | Jalur peralihan aluminium di bawah **GD2** (ruang makan ↔ dapur) | Baris "TRESHOLD", lajur GD2: "Flush aluminium transition strip / door frame threshold; same finished floor level to Dining and Kitchen." (teks dibaca daripada imej) | `model.js` baris 160: TSTRIP hanya untuk `o.type==='D2'`; `adegan.json` TSTRIP × 4, semuanya di bawah D2; tiada apa-apa pada GD2 (x 5.1, y 3.975–4.875) tempat Padova (makan) bertemu Castello (dapur) | 1 jalur tiada | TIADA DALAM MODEL | tinggi | `p38_t4.png` |
| E10 | GD1: pembahagian daun & jalur transom | Garis menegak pada 0/49/74 · 675/**701**/724 · 1325/**1350**/1374 · 1975/**2000**/2024 · 2625/2650/2699 mm dari jamb kiri (x_hlm 229.44 + …): 4 daun 650 di antara bingkai 49; mendatar 25/51 · 2026/2051/2100/2125 · 2352/2375/2400 AFL (kepala pintu 2051–2100, panel tetap 2100–2400) | `TYPES.GD1 {w:2.7,k:'win',div:4,tr:[2.1]}` → `frameRect`: mullion 45 berpusat 675 / 1350 / 2025; transom 2077.5–2122.5; jamb 22.5 | sambungan daun −26 / 0 / +25; tepi bawah transom +26 | MODEL SALAH (butiran) | tinggi | `GD1_tindih.png` |
| E11 | GD2: tinggi daun / rel kepala | Mendatar 2000/2051 (rel atas daun), 2051–2100 (kepala pintu), 2100–2151 (bingkai panel tetap), 2466/2485 (transom, pusat 2475), 2800/2851 | `model.js` baris 155: `leafH = 2.1 − .012 = 2.088`; anggota kepala hanya untuk `k==='door'` (baris 158), jadi `gdoor` tiada rel 2051–2100; panel atas `frameRect` dari FFL + 2.1 | atas daun +37 (2088 lawan 2051) | MODEL SALAH (butiran) | tinggi | `GD2_tindih.png` |

Disemak dan SEPADAN (had ± 20 mm pada 1:50):
- MD1: luar bingkai 999 × 2400; bingkai 49–51; daun 901; pemegang tarik berpusat 1035 AFL dan 175 dari tepi selak (model `w − 0.175`, `FFL + 1.035`); garis rujukan kunci 900 AFL. (Panjang pemegang ≈ 601 dilukis lawan 900 dalam model = percanggahan #10 yang sudah diketahui.)
- D1, D2: 900 × 2100; antara bingkai 800; kepala bingkai 2049–2100; tuil 900 AFL.
- GD2: 900 × 2851; bingkai 51, stail daun 48 (model 50); rel 707–726 dan 1346–1367 (pusat 716.5 / 1356.5; model 717 / 1357); transom panel atas 2475; tuil 902 AFL.
- GD1: 2699 × 2400; transom pada 2100; panel tetap atas dibahagi 4 sejajar dengan daun (model: mullion penuh tinggi).
- D3: dilukis 900 × 2100 (model 750 ikut pelan = percanggahan #18 yang sudah diketahui); kepala 2051–2100.
- Pelan kunci: kedudukan, sisi engsel dan arah buka/lipat kesemua 11 pintu sepadan (D1 ke yard; D2 × 4 ke dalam bilik; D3 × 3 melipat ke dalam bilik air; GD2 ke dapur; MD1 ke ruang tamu, engsel sisi grid B; GD1 2 + 2). "0 750" × 3 untuk D3, "0 900" untuk D1/D2/GD2, "2 700" untuk GD1 sepadan dengan `WALLS`.
- Kuantiti: MD1 1, D1 1, D2 4, GD1 1, GD2 1, D3 3 = `adegan.json`.
- Teks jadual lawan INFO: MD1/D1 kayu pejal + bingkai kayu keras; D2 flush + bingkai keluli tekan; GD1 kaca berwarna terbaja; GD2 kaca jernih terbaja; D3 panel komposit aluminium louver — sepadan.

Tidak dapat disemak: engsel, penahan pintu dan batu tumit 100 mm (tidak dimodelkan, AUDIT §4); konfigurasi lipat GD1 (model tertutup, AUDIT §4); trek/roda GD1 dan D3. Baris "TRESHOLD" D3 menyebut "100 mm high concrete heel stone if serving wet area / external yard" manakala D7002–D7004 melukis ambang granit rata: ditafsir sebagai batu tumit di kaki jamb, bukan percanggahan.

---

## D3002 — Jadual tingkap (hlm 39, elevation 1:50 + pelan kunci) · paparan yang dijana: `W1_tindih.png` … `W6_tindih.png`, `kp39_tindih.png`

Pemetaan disahkan: sama seperti D3001 (FFL 230.24 / 556.52; pelan kunci 1:100 dengan rumus yang sama).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E7 | W2: panel mana yang tetap | Baris "WINDOW TYPE" W2: "Aluminium-framed top-hung window with fixed **lower** glass panel"; elevation W2: label "FIX GLASS PANEL" menunjuk panel **atas** 300 (2125–2352 AFL) dan simbol top-hung pada panel bawah 1800 | INFO W2: 'Top-hung aluminium + panel kaca tetap atas'; `TYPES.W2 tr:[1.8]` (ikut elevation) | – | PERCANGGAHAN LUKISAN BAHARU (dalam D3002 sendiri) | tinggi | `p39_w12.png`, `p39_t3.png` |
| E12 | W6: kedudukan sambungan kaca | Garis menegak pada 0/51 · 550 · 1050 · 1549 · 2051/2100 mm; mendatar 301/349 · 2349/2400: bingkai 50 keliling, 4 keping kaca nampak 500 sama. (Rantai dimensi di bawahnya ditulis "equal" × 4 tetapi tandanya pada 0 / 550 / 1050 / 1550 / 2100, iaitu 550 / 500 / 500 / 550) | `TYPES.W6 {div:4,joint:true}` → sambungan pada 525 / 1050 / 1575 (sama rata dari tepi luar), bingkai tepi 22.5; INFO W6 '4 keping kaca sama (≈525 mm)' | −25 / 0 / +26 | MODEL SALAH (butiran) + teks INFO (≈525 → 500 nampak) | tinggi (garis sambungan dan tanda rantai "equal" kedua-duanya pada 550 / 1050 / 1550) | `W6_tindih.png` |
| E13 | Lebar bingkai jamb tingkap (W1–W6, GD1) | Bingkai luar 49–51 di jamb (W1 0/51 + stail daun 76; W2 0/51/76; W3, W4 0/49/74; W6 0/51; GD1 0/49/74); W5 25 + 26 | `frameRect` (`model.js` baris 129–131): anggota tepi dipotong separuh → 22.5; kepala/ambang 45 | ≈ −27 pada setiap jamb | MODEL SALAH (butiran, rupa sahaja) | tinggi | `W1_tindih.png` |
| E15 | INFO GD1 'Lokasi: … 375 mm dari grid 3' | Rantai grid A pelan kunci: "900 \| 3 150 \| 375 \| 2 700 \| 750 \| 450 \| 2 100 \| 450 \| 525"; 375 = dari jamb W5 / muka dinding grid 3 sisi dapur (x 5.025) ke jamb GD1 (5.400) | `WALLS [5.1,7.35,8.4,7.35]` GD1 c 1.65 → x 5.400–8.100 (`adegan.json` GD1 x 5.4–8.1); grid 3 = 5.100 | teks 375 lawan sebenar 300 dari grid 3 (225 dari muka dinding sisi makan) | MAKLUMAT INFO SALAH | tinggi | `kp39_tindih.png` |

Disemak dan SEPADAN (± 20 mm):
- W1 1200 × 2100, ambang 301; mullion 578–622 (pusat 600); jalur transom 2076–2125 (model 2077.5–2122.5); kepala 2400.
- W2 451 × 2100, ambang 301; panel atas 300.
- W3 749 × 900, ambang 1200; transom 1626–1676 (pusat 1651 = ambang + 451); kepala 2100.
- W4 1050 × 449, ambang 1651; mullion pusat 525.
- W5 3152 × 601, ambang 999; stail bertemu pada 800 / 1575 / 2352 (model 787.5 / 1575 / 2362.5; beza ≤ 12.5).
- W6 2100 × 2100, ambang 301.
- Pelan kunci, rantai dimensi lawan `WALLS`: grid C 975 \| 1200 \| 1800 \| 1200 \| 1125 \| 750 \| 675 \| 1200 \| 525 \| 750 \| 1500 \| 1200 \| 2250 → pusat W1/W3 1.5, 4.5, 6.6, 8.25, 9.75, 12.225; grid 6 1050 \| 450 \| 300 \| 450 \| 300 \| 450 \| 1350 → W2 1.2 / 1.95 / 2.7; grid A → W5 1.875–5.025, GD1 5.4–8.1, W2 8.85–9.3 dan 11.4–11.85; dinding lanai 300 \| [1000] \| 275 \| 2100 \| 225 → MD1 4.275–5.275, W6 5.55–7.65; W4 memenuhi lebar Bilik Air 3 (3.975–5.025). Semua tepat.
- Kuantiti: W1 4, W2 5 (Bilik 1 × 3 + ruang tamu × 2), W3 2, W4 1, W5 1, W6 1 = `adegan.json` dan INFO.
- Teks INFO lawan jadual: W1 casement + panel tetap atas; W3 top-hung + kaca tetap bawah (frosted); W4 top-hung (frosted); W5 gelangsar 4 panel (2 tetap tepi, 2 gelangsar tengah); kaca W1/W2 berwarna terbaja — sepadan. INFO kedudukan W1 (Bilik 2: 375/375; Bilik 1: 600 dari dinding Bilik Air 1) dan W2 (1050 / 300 / 300) sepadan dengan rantai.

Tidak dapat disemak: W6 "3 equal panels" (teks) lawan 4 dilukis, W1 Bilik 1 1275 (E2) dan ambang W5 900 (E4) sudah ada dalam README v3 perkara 9; ironmongery tingkap (friction stay, restrictor) tidak dimodelkan.

---

## D3003 — Jadual perkakasan pintu (hlm 40, tiada skala) · paparan yang dijana: tiada tindihan (jadual); bukti `p40.png`

Pemetaan disahkan: tiada (jadual; teks dibaca daripada imej).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E19 | INFO perkakasan MD1 / D1 / D2 / GD2 | MD1: IM01 engsel 100 kg × 4, IM02 "MORTISE ROLLER LOCK" SGML-856010, IM03 silinder thumbturn & kunci, IM04 escutcheon, IM05 pemegang 900 mm SGPH-218A, IM08 penahan pintu. D1: IM03, IM06 × 3, IM08, IM11. D2: IM06 × 3, IM07, IM08. GD2: IM08, IM09, IM10 × 3. Jenama ST GUCHI | INFO MD1: '… (IM05), kunci mortis deadlock pada 900 AFL, 4 engsel' — menamakan kunci "deadlock" dan tidak menyebut IM01–IM04, IM08; INFO D1 tidak menyebut IM03/IM06/IM08; INFO GD2 tidak menyebut IM08 | – | MAKLUMAT INFO SALAH (kecil: tidak lengkap, "deadlock" → kunci roller mortis IM02) | sederhana | `p40.png` |
| E21 | Matriks aplikasi, lajur D2 | Nota: "ALL QUANTITIES UNDER INDIVIDUAL DOOR REFERENCES ARE PER DOOR"; tetapi lajur D2 menulis IM06 = 12 dan IM08 = 4 (jumlah 4 pintu) manakala IM07 = 1 (setiap pintu) | – (tiada kesan pada model) | – | PERCANGGAHAN LUKISAN BAHARU (kecil) | tinggi | `p40.png` |

Disemak dan SEPADAN: bilangan pintu dalam matriks MD1 1, D1 1, D2 4, GD2 1 (= 7) = model; pemegang tarik MD1 900 mm keluli tahan karat, satu set (model 900 panjang, kedua-dua belah); kod IM05, IM07, IM09 (laluan tanpa kunci), IM10 (3 engsel aluminium), IM11 dalam INFO betul; bilangan engsel dalam INFO (MD1 4; D1, D2, GD2 3) betul.
Tidak dapat disemak: engsel, penahan pintu, silinder dan escutcheon tidak dimodelkan (AUDIT §4); D3 dan GD1 tiada dalam matriks (sistem proprietari, nota 8–9).

---

## D3004 — Butiran pintu (hlm 41, pelan A & keratan B 1:5; elevation N.T.S.) · paparan yang dijana: tiada tindihan (butiran tipikal); bukti `p41_a.png`, `p41.png`

Pemetaan disahkan: dimensi bertulis (150, 40, 35, 10, 15, 60; elevation 1000 × 2400 dan 900 × 2100, pemegang 1050).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E6 | Bahan bingkai & tebal daun: D3004 lawan D3001 | D3004: dua elevation "TYPICAL NON-FIRE RATED SOLID TIMBER DOOR" 1000 × 2400 (= saiz MD1) dan 900 × 2100; pelan A: "150mm X 50mm THK METAL DOOR FRAME TO BE PAINTED IN GLOSS FINISH (EF18 ECONFRAME)", daun "40". D3001: MD1 & D1 "Hardwood timber frame" + "44mm solid timber door"; D2 "Pressed mild-steel door frame" + "38 mm thick plywood flush door" | Bingkai MD1/D1 = `M.door` (kayu, ikut D3001); D2 = `M.frame`; daun 0.04 untuk semua (`model.js` baris 163); INFO D2 'tebal 40 mm' dan 'Bingkai: Logam 150 × 50 mm, cat gloss' (ikut D3004, tanpa kod EF18 Econframe) | daun 40 lawan 44 (MD1/D1) / 38 (D2) | PERCANGGAHAN LUKISAN BAHARU (bingkai MD1/D1 logam atau kayu keras? tebal daun?) | tinggi | `p41_a.png`, `p38_t1.png`, `p38_t2.png` |

Disemak dan SEPADAN: bingkai 150 × 50 selebar dinding (model 154 × 50); daun rata dengan muka dinding sisi buka (model `off = open·(T/2 − .02)`); alur 10 mm (tidak dimodelkan, butiran kecil). Pemegang 1050 lawan 900 (D3001) = percanggahan #9 yang sudah diketahui.
Tidak dapat disemak: plat ikat, isian mortar (di dalam dinding). Tinggi daun tidak didimensikan: keratan B menunjukkan bingkai 35 + rebat 15 (daun menutup ke dalam rebat), model tanpa rebat dengan daun 2038 (`leafH = h − .05 − .012`), INFO D2 menulis "≈ 2024" — beza kecil antara teks dan geometri, tidak dilaporkan sebagai dapatan.

---

## D3005 — Tingkap aluminium & shroud (hlm 42, 1:5) · paparan yang dijana: tiada tindihan (butiran tipikal); bukti `p42_a.png`, `p42_b.png`, `p42_c.png`

Pemetaan disahkan: 1:5; Detail A muka luar dinding x_hlm ≈ 315.2, muka dalam ≈ 400.4 (85.2 pt = 150 mm); teks dimensi "150" dan "30" pada kepala, ambang dan jamb.

Tiada dapatan geometri.
Disemak dan SEPADAN: kelubung 150 mm unjuran dari muka luar dinding × 30 mm muka, di kepala, ambang dan kedua-dua jamb, permukaan dalam rata dengan reveal → `adegan.json` SHROUD × 9: unjuran 0.075 → 0.225 (150), lebar bukaan + 30 setiap sisi (W1 0.87–2.13), z 0.77–2.93 (ambang − 30 → kepala + 30); bingkai tingkap di tengah tebal dinding (model: bingkai 70 berpusat pada grid). Teks INFO SHROUD (150 / 30, cerun 1:20, bibir titis, EC06) sepadan.
Tidak dapat disemak: skop (W1 & W2 sahaja) = percanggahan #16 yang sudah diketahui. Nota kecil (E23): D3005–D3007 menulis "5MM THK. CLEAR GLASS (REFER TO WINDOW SCHEDULE)" sedangkan D3002 menetapkan kaca berwarna terbaja (W1, W2) dan frosted (W3); model kaca 12 mm.

---

## D3006 — Ambang kuarza Bilik Air 1 & 2 (hlm 43, 1:5) · paparan yang dijana: tiada tindihan; bukti `p43.png`, `e2_w3.png` (potongan tindihan E2 sedia ada)

Pemetaan disahkan: 0.5669 pt/mm; muka luar dinding x_hlm 150.48, muka lepa dalam 235.44 (84.96 pt = 150), pusat 192.96; bata 161.76 → 224.16 (110); atas dinding / bawah bingkai y_hlm 287.72.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E4 | Ambang luar di bawah W3 (juga W5, W4) | D3006 dan D3007: lepa condong dari bingkai (x_hlm 180.72, aras bawah bingkai) turun ke **muka luar dinding** (150.48): jatuh 6.0 pt = 10.6 mm dalam 53 mm; garis muka luar dinding terus ke bawah — **tiada unjuran**. M1005 E2/E3/E4 (1:100): tiada garis birai di bawah W3 (y_pt 562.88), W4 (241.28), W5 (571.40) | `model.js` baris 146: SILL = kotak 50 dalam × 40 tinggi, **terjulur 50 mm** dari muka luar dinding, + 20 setiap sisi; `adegan.json` SILL × 4: W3 × 2 (y −0.125…−0.075, z 1.66–1.70), W5 (y 7.875–7.925, z 1.46–1.50), W4 (x −0.125…−0.075, z 2.11–2.15). (INFO SILL menyebut "W4 dan W6 dianggap sama", tetapi W6 tiada SILL dalam model kerana lanai dikira bilik) | unjuran +50; 4 birai | LEBIH DALAM MODEL | tinggi (W3, W5); sederhana (W4: tiada butiran sendiri) | `p43.png`, `p44_z.png`, `e2_w3.png` |

Disemak dan SEPADAN (± 10 mm): kuarza 120 × 20: x_hlm 207.12 → 275.16 = 25 → 145 mm dari pusat dinding (model SILLQ y 0.025–0.145); aras bawah 14.8, atas 34.9 mm di atas ambang bukaan (model `zs + .015 → zs + .035`); panjang 750 (model x 6.225–6.975 dan 9.375–10.125); unjuran 45 dari muka jubin (x_hlm 249.60) dan alur titis 5 × 5 dalam teks INFO. Bingkai di tengah dinding.
Tidak dapat disemak: tebal jubin + pelekat 25 mm (model 4 mm, jadi unjuran dari muka jubin model ≈ 66; kedudukan mutlak dari pusat dinding tepat).

---

## D3007 — Ambang kayu tingkap dapur (hlm 44, 1:5) · paparan yang dijana: tiada tindihan; bukti `p44.png`

Pemetaan disahkan: 0.5669 pt/mm; muka luar 150.48, muka dalam 235.44, pusat 192.96; atas dinding / bawah bingkai y_hlm 550.28; sofit lintel 210.20.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E5 | Aras ambang kayu W5 100 × 40 | Profil L: atas y_hlm 533.36 (x 207.12 → 263.88 = 100), bawah bahagian terjulur 556.04, rabet di atas dinding 550.28 → atas ambang **+29.8 mm** di atas bawah bingkai, bawah **−10.2 mm** (teks "40", "10", "50", "100") | `model.js` baris 149: `piece(o.s,o.e,o.zs−.04,o.zs,M.oak,.1,…,−out·T/2)` → zs − 40 → zs (atas = 1.500), 25 → 125 mm dari pusat dinding | aras −30 (kedudukan mendatar & saiz tepat) | MODEL SALAH (butiran) | tinggi | `p44.png` |
| E14 | Pelapik kayu 60 × 40 di kepala (dan jamb) | Profil L: 30 mm di bawah sofit lintel (y 210.20 → 227.24) + bibir 10 mm naik menindih muka dinding (204.56); 207.12 → 241.20 = 60 (terjulur 10 dari muka dinding) | `model.js` baris 150: 40 mm penuh di dalam bukaan (zh − .04 → zh; jamb 40), 25 → 85 mm dari pusat | 10 (bukaan bersih model 10 mm lebih kecil pada setiap tepi) | MODEL SALAH (butiran kecil) | sederhana (jamb tidak dilukis dalam pelan) | `p44.png` |

Disemak dan SEPADAN (± 10 mm): ambang 100 lebar, 25 → 125 mm dari pusat dinding, julur 50 dari muka dinding; pelapik 60 dalam, terjulur 10; teks INFO SILLW. Ambang luar: lihat E4.
Tidak dapat disemak: skru benam @ 400, DPM.

---

## D7001 — Skirting aluminium (hlm 52, label "1:25") · paparan yang dijana: tiada tindihan (butiran tipikal); bukti `p52.png`

Pemetaan disahkan: skala sebenar **1:2.5** (1.134 pt/mm): dinding 150 = x_hlm 233.16 → 403.20 (170.04 pt); bata 110 = 255.84 → 380.52; skirting 80 = y_hlm 267.68 → 358.40 (90.72 pt).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E20 | Label skala D7001–D7005 | Label "SCALE 1:25"; dilukis 1:2.5 (150 mm = 170.0 pt pada kelima-lima lembaran) | `LEMBARAN` skala '1:5' (lihat E17) | – | PERCANGGAHAN LUKISAN BAHARU (label) | tinggi | – |
| E25 | INFO SKIRT 'sendi mitre 45° atau penyambung buatan kilang' | Nota 3 & 5: semua bucu dalam/luar, sambungan dan hujung **mesti** guna penyambung & penutup pra-bentuk pengilang; mitre 45° hanya jika aksesori tidak ditetapkan; nota 4: sealant akrilik di tepi atas | teks INFO | – | MAKLUMAT INFO SALAH (kecil) | sederhana | `p52.png` |

Disemak dan SEPADAN: tinggi 80 mm dari FFL (`model.js` baris 201: FFL → FFL + .08); pelekat MS polimer hibrid; lokasi tidak dinyatakan dalam lukisan (INFO sudah menandakan pilihan bilik sebagai andaian model).
Tidak dapat disemak: bilik mana yang menerima skirting (butiran tipikal sahaja). Tajuk kecil keratan ialah "TILES SKIRTING DETAIL" (lantai jubin); skirting untuk lantai kayu Bilik 1 tidak diperincikan, jadi skirting aluminium `b1` dalam model ialah andaian.

---

## D7002–D7004 — Ambang pintu granit (hlm 53–55, label "1:25") · paparan yang dijana: tiada tindihan (butiran tipikal); bukti `p53.png`, `p54.png`, `p55.png`

Pemetaan disahkan: 1:2.5 pada ketiga-tiga lembaran: granit x_hlm 510.12 → 680.28 (170.16 pt = 150); garis tengah grid 595.20 (granit ± 75); sendi 680.28 → 691.56 (10); FFL kering y 321.08, FFL basah 377.84 (56.76 pt = 50).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E9 | D7004: sisi daun pintu MD1 | Satu keratan dikongsi untuk "LANAI & LIVING ROOM / BATH 2 & DINING": daun (48 mm, x_hlm 510.12 → 564.60) dilukis rata dengan muka dinding **sisi basah** (lantai −50 di x < 523.8; grid 595.20; lantai kering di x > 691.56) — betul untuk pintu bilik air, tetapi bagi MD1 bermakna daun di sisi lanai | D3001 pelan kunci: MD1 buka **ke ruang tamu**, daun rata muka sisi buka (D3004); model ikut D3001 (`off = open·(T/2 − .02)` ke sisi ruang tamu) | sisi bertentangan | PERCANGGAHAN LUKISAN BAHARU (keratan tipikal dikongsi; sahkan sisi daun MD1) | sederhana | `p55.png`, `kp38_md1.png` |
| E24 | Kedudukan daun D3 dalam tebal dinding | D7002–D7004: daun 48 mm rata dengan muka dinding sisi basah ("DOOR TO ARCHITECT'S DETAIL") | `model.js` baris 174: `pivot` tanpa ofset → daun lipat di tengah dinding | ≈ 50 | MODEL SALAH (butiran) — tidak pasti: butiran tipikal untuk semua jenis pintu | rendah | `p53.png` |

Disemak dan SEPADAN (± 10 mm): THRES 150 lebar berpusat pada grid (model 156), 20 tebal, atas rata dengan FFL sisi kering (`FFL − .02 → FFL + .001`), sisi basah 50 lebih rendah (ROOMS `lv` .45 untuk yard, bilik air, lanai); 5 lokasi: D1 (dapur ↔ yard, D7002), D3 Bilik Air 3 (D7002), D3 Bilik Air 1 (D7003), MD1 (D7004), D3 Bilik Air 2 (D7004) = `adegan.json` THRES × 5 pada kedudukan pintu yang betul; teks INFO THRES (granit hitam honed, tepi bevel, sendi 10 mm PU + PE). Daun D1 di sisi yard sepadan dengan D7002.
Tidak dapat disemak: membran kalis air, screed (di bawah kemasan); sela 6 mm di bawah daun ("006"; daun model bermula pada FFL); ambang GD1 ("Low aluminium threshold / track", D3001) tiada butiran.

---

## D7005 — Jalur peralihan lantai (hlm 56, label "1:25") · paparan yang dijana: tiada tindihan; bukti `p56.png`

Pemetaan disahkan: 1:2.5: muka dinding x_hlm 661.20 / 831.24 (170.04 pt = 150; teks "075 | 075 | 150"), garis tengah grid 746.52; FFL y 321.08; daun pintu 661.44 → 715.80 (rata muka sisi bilik tidur).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E3 | Kedudukan & saiz jalur T aluminium | Batang T x_hlm 659.40 → 662.88 (pusat 661.14 = **muka dinding sisi bilik tidur**, 75 mm dari pusat dinding); bebibir 644.76 → 677.64 = 29 mm lebar, ≈ 1.5 mm di atas FFL. Jubin ruang tamu menembusi bukaan 150 mm hingga ke muka sisi bilik; kayu bermula di situ | `model.js` baris 160: `piece(o.s+fr,o.e−fr,FFL,FFL+.004,M.metal,.04,…)` di **pusat dinding**; `adegan.json` TSTRIP Bilik 1 y 3.88–3.92 (muka sisi bilik = 3.825); 40 lebar × 4 tinggi; sempadan lantai `ROOMS` b1/tamu pada y 3.900 | kedudukan 75; lebar +11; tinggi +2.5 | MODEL SALAH | tinggi | `p56.png` |
| E8 | Jalur di Bilik 2, 3, 4 & teks "lantai kayu" | D7005 hanya menamakan "BEDROOM 1 (MASTER)" ↔ "LIVING ROOM" (jalur kayu ↔ jubin). D3001 D2: "Flush threshold; same F.F.L. between bedroom and adjoining space" (tiada jalur disebut). D1001: Bilik 2, 3, 4 = jubin Norwich, bukan kayu | 4 jalur (semua D2). INFO TSTRIP 'Di bawah pintu bilik tidur, antara lantai kayu dan jubin'; INFO D2 'Jalur peralihan aluminium antara lantai kayu dan jubin (D7005)'; `LEMBARAN` D7005 `baca` sama | 3 jalur ialah andaian (jubin ↔ jubin) | LEBIH DALAM MODEL (andaian tidak ditanda) + MAKLUMAT INFO SALAH ("lantai kayu" hanya Bilik 1) | sederhana | `p56.png`, `p16_b.png` |

Disemak dan SEPADAN: jalur pada FFL yang sama di kedua-dua sisi (`lv` .5); daun D2 Bilik 1 di sisi bilik (buka ke dalam bilik).
Tidak dapat disemak: jenis profil (tertakluk kelulusan arkitek); panjang jalur (model 800 di antara bingkai; lukisan tidak menyatakannya).

---

## D8001–D8002 — Bead bucu PVC & trim jubin (hlm 59–60) · paparan yang dijana: tiada tindihan; bukti `p59.png`, `p60.png`

Pemetaan disahkan: D8001 "TYPICAL PLAN" 1:5 (bata x_hlm 278.16 → 334.80 = 56.64 pt = 100 mm); D8002 profil dilukis 2:1 (25 mm = 141.72 pt), dilabel N.T.S.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E22 | Binaan dinding dalam D8001 | "100mm THK. COMMON BRICKWALL / RC COLUMN / RC BEAM" + "12mm – 15mm THK. CEMENT PLASTER / RENDER" (dilukis bata 100) | D7001: "110mm THK. BRICK WALL" + "20mm THK. … PLASTER TO BOTH FACES" (= 150; D3006/D3007 juga 110 + 20 + 20); INFO WALL 'Bata 110 mm + lepa 20 mm' (ikut D7001), `T` = 0.15 | tebal siap 124–130 lawan 150 | PERCANGGAHAN LUKISAN BAHARU (kecil; butiran tipikal) | tinggi | `p59.png`, `p52.png` |

Disemak dan SEPADAN: tiada geometri model yang terlibat (bead bucu dan trim jubin PVC putih 25 × 9 tidak dimodelkan; `LEMBARAN.tiada` menyatakannya; bead bucu dalam AUDIT §4). D8002 isometrik W3: panel atas top-hung, panel bawah tetap = INFO W3. INFO TILEW `ref` termasuk D8002.
Tidak dapat disemak: –. Nota (E25): `LEMBARAN` D8001 `baca` 'pada setiap bucu dinding luar' — lembaran menulis semua bucu luar (cembung) 90° yang terdedah, termasuk reveal tingkap dalam, kotak paip, reveal pintu dan bulkhead/pelmet, bukan bucu dinding luar bangunan sahaja.

---

## D1001 — Jadual kemasan (hlm 16, tiada skala) · paparan yang dijana: tiada tindihan (jadual); bukti `p16_a.png`, `p16_b.png`

Pemetaan disahkan: tiada (jadual; teks dibaca daripada imej 230 dpi).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E18 | Teks `LEMBARAN` D1002 dan D1005 lawan jadual | D1001: Travertine A36TV2LME **300 × 600**; Living & Dining Padova **1200 × 600**; Kitchen Castello 600 × 600; Bedroom 1 kayu Ekowood; Bedroom 2, 3 & 4 **jubin** Norwich 300 × 600. (D1002: sendi jubin dinding 34.0 / 68.0 pt = 300 / 600 pada 1:25) | `LEMBARAN` D1002 `baca`: 'Travertine 600 × 1200 hingga 900 mm'; D1005 `baca`: 'Bilik tidur = lantai kayu; ruang tamu, makan, dapur = jubin 600 × 600' | – | MAKLUMAT INFO SALAH | tinggi | `p16_a.png`, `p16_b.png` |

Disemak dan SEPADAN (kod, saiz, kemasan, lokasi): `FIN.padova` Guocera SX-PDV1PR 1200 × 600 polished (makan, tamu); `FIN.castello` Guocera GY-CTL1MR 600 × 600 microstep (dapur); `FIN.timber` Ekowood Spotted Gum 136 mm matt (b1); `FIN.norwich` Kimgress SS-NOW1N6 300 × 600 natural matt (b2, b3, b4); `FIN.orche` Kimgress A36AHV2DMBN 300 × 600 structured matt (balkoni, yard, lanai); `FIN.trav` Kimgress A36TV2LME 300 × 600 flat satin, Cream (lantai ba1–ba3 dan dinding 1–4 `WFIN.trav`); Kit Kat GNG & TTC KBT CT-CZ0919Y 300 × 300 Deep Brown glazed, Bilik Air 1 dinding 2 & 4 (`WTILE.ba1.kit`, INFO KITKAT); stepnose Bilik Air 3 MML Bone Natural 107, 197 × 75 (INFO SQ). `ROOMS[].f` semua 13 bilik sepadan.
Tidak dapat disemak: pemetaan "Wall 2 & 4" → `y1`/`y2` dan aras 900 (lembaran D1002, kumpulan lain). Nota (E23): baris Bedroom 2, 3 & 4 menulis COLOUR "CASTELLO WHITE" untuk jubin Norwich White (kesilapan taip lukisan).

---

## Halaman 1 & `LEMBARAN` (nombor, tajuk, halaman, skala) · paparan yang dijana: tiada; bukti `nolukisan.py`, `senarai.py` (output teks)

Pemetaan disahkan: halaman 1 ialah muka depan sahaja — **tiada senarai lukisan**. Perbandingan dibuat dengan nombor lukisan dalam blok tajuk setiap lembaran (hanya corak `[MD]dddd(-X)` diekstrak) dan label skala pada kawasan lukisan.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| E16 | Nombor lembaran M1005 / M1006 | Blok tajuk: hlm 6 M1005-A, hlm 7 M1005-B; hlm 8–13 M1006-A, -B, -C, -D, -E, -F | `LEMBARAN.no`: 'M1005-1', 'M1005-2'; 'M1006-A', 'M1006-B', 'M1006-1', 'M1006-2', 'M1006-3', 'M1006-4' (medan `ruj` 'M1005' / 'M1006' betul) | 6 nombor tidak wujud pada lukisan (hlm 6, 7, 10–13): sepatutnya M1005-A, M1005-B, M1006-C, -D, -E, -F | MAKLUMAT INFO SALAH | tinggi | – |
| E17 | Skala dalam `LEMBARAN` | D2011, D2012 (hlm 36–37): label "PLAN SCALE 1:75", 37.795 pt/m. D4001 (hlm 45): "PLAN SCALE 1:100" + "SCALE 1:10" (grid B–C 110.55 pt = 3.9 m). D7001–D7005 (hlm 52–56): label 1:25, dilukis 1:2.5. D7006, D7007 (hlm 57–58): label "SCALE 1:25" (pelan/keratan N.T.S.). D8001 (hlm 59): "SECTION - SCALE 1:5" (diukur 1:5). D8002 (hlm 60): N.T.S. (profil 2:1). D1009 (hlm 24): "PLAN SCALE 1:75" | '1:100', '1:100'; '1:75 / 1:5'; '1:5' × 5; '1:10' × 2; '1:2'; '1:2'; '–' | 13 lembaran | MAKLUMAT INFO SALAH (kecil) | tinggi (label); skala sebenar D7006/D7007/D1009 dan butiran D4001 tidak diukur oleh kumpulan ini | – |

Disemak dan SEPADAN: kesemua halaman 2–65 ada dalam `LEMBARAN` dengan nombor halaman yang betul (termasuk D2001 '25–26' = D2001-A/B, D9002 '62–63' = D9002-A/B); nombor asas M1001–M1008, D1001–D9004 betul; skala betul bagi M1001–M1004, M1005 (1:100), M1006 (1:50), M1007, M1008 (1:75), D1002–D1004 (1:25), D1005 (1:75), D1006 (1:50), D1008 (1:100), D2002–D2008 (1:25), D2009 (1:75), D2010 (1:5), D3001/D3002 (1:50), D3004–D3007 (1:5), D5001 (1:10), D6001–D6004 (1:25), D9001/D9003 (1:50), D9004 (1:25); tajuk D3001–D3007, D7001–D7005, D8001–D8002 selaras dengan tajuk lembaran (D7004 menulis 'Bilik Air 2 / laluan'; lembaran menulis "BATH 2 & DINING" — remeh).
Tidak dapat disemak: senarai lukisan rasmi (tiada dalam PDF).

---

## Ringkasan

Dapatan mengikut kepentingan kepada kontraktor (25 perkara; tiada kesilapan pada saiz bukaan, aras ambang atau kuantiti pintu/tingkap):

1. **E1 · PERCANGGAHAN LUKISAN BAHARU** — Rantai dimensi pelan pintu (D3001 hlm 38, M1003 hlm 4) "300 | 900 | 450" bercanggah dengan pelan tingkap (D3002 hlm 39, M1003) "300 | [1000] | 275 | 2100 | 225" dan jadual MD1 1000: lebar MD1 berbeza 100 mm, jamb W6 berbeza 75 mm. Model ikut D3002 dan geometri yang dilukis. Perlu disahkan arkitek. (tinggi)
2. **E2 · TIADA DALAM MODEL** — Jalur peralihan aluminium rata di bawah GD2 (ruang makan ↔ dapur) dinyatakan dalam jadual D3001; model tiada. (tinggi)
3. **E3 · MODEL SALAH** — Jalur peralihan D2 (D7005): lukisan meletakkannya pada muka dinding sisi bilik tidur (75 mm dari pusat dinding), bebibir ≈ 29 mm; model di pusat dinding, 40 mm. Sempadan kemasan lantai turut beralih 75 mm. (tinggi)
4. **E4 · LEBIH DALAM MODEL** — Birai ambang luar 50 × 40 yang terjulur 50 mm di bawah W3 × 2, W4, W5: D3006/D3007 melukis lepa condong rata dengan muka luar dinding (tiada unjuran) dan elevation tidak menunjukkan birai. (tinggi; W4 sederhana)
5. **E5 · MODEL SALAH** — Ambang kayu W5 (D3007) 30 mm terlalu rendah: lukisan atas ambang = bawah bingkai + 30 (bawah − 10); model bawah bingkai − 40 → 0. (tinggi)
6. **E6 · PERCANGGAHAN LUKISAN BAHARU** — D3004 (elevation 1000 × 2400 dan 900 × 2100): bingkai logam 150 × 50 "EF18 Econframe", daun 40; D3001: MD1/D1 bingkai kayu keras, daun 44; D2 daun 38. Model: bingkai MD1/D1 kayu, daun 40 semua; INFO D2 'tebal 40 mm'. (tinggi)
7. **E7 · PERCANGGAHAN LUKISAN BAHARU** — D3002 W2: teks "fixed lower glass panel" lawan elevation "FIX GLASS PANEL" di atas. Model ikut elevation. (tinggi)
8. **E8 · LEBIH DALAM MODEL + MAKLUMAT INFO SALAH** — Jalur peralihan di Bilik 2, 3, 4 ialah andaian (D7005 hanya Bilik 1); teks INFO TSTRIP / D2 / LEMBARAN D7005 menyebut "lantai kayu" sedangkan Bilik 2–4 berjubin Norwich (D1001). (sederhana)
9. **E9 · PERCANGGAHAN LUKISAN BAHARU** — D7004 melukis daun MD1 di sisi lanai; D3001 menunjukkan MD1 buka ke ruang tamu (daun di muka dalam). (sederhana)
10. **E10 · MODEL SALAH (butiran)** — GD1: sambungan daun pada 700 / 1350 / 2000 (model 675 / 1350 / 2025); kepala pintu 2051–2100 (model transom 2077–2122). (tinggi)
11. **E11 · MODEL SALAH (butiran)** — GD2: atas daun 2051 dengan rel kepala 2051–2100; model daun hingga 2088 tanpa rel kepala. (tinggi)
12. **E12 · MODEL SALAH (butiran) + INFO** — W6: sambungan kaca dilukis pada 550 / 1050 / 1550 (4 × 500 di antara bingkai 50); model 525 / 1050 / 1575 dan INFO '≈525 mm'. (tinggi)
13. **E13 · MODEL SALAH (butiran)** — Bingkai jamb semua tingkap dan GD1 22.5 mm dalam model; lukisan ≈ 50 mm. (tinggi) Punca E10, E12 dan E13 sama: `frameRect` membahagi lebar luar sama rata dan memotong anggota tepi kepada separuh; lukisan menggunakan bingkai 50 keliling dan membahagi ruang di antara bingkai sama rata.
14. **E14 · MODEL SALAH (butiran kecil)** — Pelapik kayu W5: 30 mm di dalam reveal + bibir 10 mm; model 40 mm di dalam reveal. (sederhana)
15. **E15 · MAKLUMAT INFO SALAH** — INFO GD1 '375 mm dari grid 3': jamb sebenar 300 mm dari grid 3 (375 dari jamb W5 / muka dinding sisi dapur). (tinggi)
16. **E16 · MAKLUMAT INFO SALAH** — `LEMBARAN.no` 'M1005-1/-2' dan 'M1006-1…-4' lawan blok tajuk M1005-A/B dan M1006-C…F. (tinggi)
17. **E17 · MAKLUMAT INFO SALAH (kecil)** — Skala `LEMBARAN` salah bagi 13 lembaran (D2011, D2012, D4001, D7001–D7007, D8001, D8002, D1009). (tinggi)
18. **E18 · MAKLUMAT INFO SALAH** — `LEMBARAN` D1002 'Travertine 600 × 1200' (jadual 300 × 600) dan D1005 'Bilik tidur = lantai kayu; … jubin 600 × 600' (hanya Bilik 1 kayu; tamu/makan 1200 × 600). (tinggi)
19. **E19 · MAKLUMAT INFO SALAH (kecil)** — Perkakasan: INFO MD1 "deadlock" lawan IM02 "mortise roller lock"; kod IM01–IM04, IM06, IM08 tidak disebut. (sederhana)
20. **E20 · PERCANGGAHAN LUKISAN BAHARU (label)** — D7001–D7005 dilabel 1:25 tetapi dilukis 1:2.5. (tinggi)
21. **E21 · PERCANGGAHAN LUKISAN BAHARU (kecil)** — Matriks D3003: lajur D2 mencampurkan kuantiti setiap pintu (IM07 = 1) dengan jumlah (IM06 = 12, IM08 = 4). (tinggi)
22. **E22 · PERCANGGAHAN LUKISAN BAHARU (kecil)** — D8001 bata 100 + lepa 12–15 lawan D7001 / D3006 / D3007 bata 110 + lepa 20. (tinggi)
23. **E23 · PERCANGGAHAN LUKISAN BAHARU (kecil)** — Nota kaca "5 mm clear" (D3005–D3007) lawan jadual D3002 (berwarna / frosted terbaja); D1001 warna Norwich ditulis "Castello White". (tinggi)
24. **E24 · MODEL SALAH (butiran, tidak pasti)** — Daun D3 di tengah dinding dalam model; D7002–D7004 melukis daun di muka sisi basah (butiran tipikal). (rendah)
25. **E25 · MAKLUMAT INFO SALAH (kecil)** — INFO SKIRT 'mitre 45° atau penyambung' (nota D7001 mewajibkan penyambung pra-bentuk); `LEMBARAN` D8001 'bucu dinding luar'. (sederhana)

Soalan untuk arkitek (percanggahan antara lembaran yang belum ada dalam `v3/AUDIT.md` §3):
- E1: dinding lanai — MD1 1000 + sela 275 (D3002, jadual) atau 900 + 450 (pelan pintu D3001 / M1003)?
- E6: bingkai MD1 dan D1 — kayu keras (D3001) atau logam EF18 Econframe (D3004)? Tebal daun 44 / 38 (D3001) atau 40 (D3004)?
- E7: W2 — panel tetap di atas (elevation) atau di bawah (teks jadual)?
- E2 / E8: jalur peralihan — di GD2 (D3001) ya; di Bilik 2, 3, 4 (jubin ↔ jubin) perlu atau tidak? Kedudukan tepat (E3: muka dinding sisi bilik)?
- E9: MD1 — daun di muka dalam (D3001 / D3004) atau di sisi lanai (D7004)?
- E4: ambang luar W3 / W4 / W5 — rata dengan muka dinding (D3006 / D3007) disahkan; adakah W4 sama?
- E20–E23: label skala 1:25 pada D7001–D7005; matriks D3003; tebal bata D8001; nota kaca "5 mm clear"; warna Norwich dalam D1001.

Bilangan mengikut jenis (25): PERCANGGAHAN LUKISAN BAHARU 8 (E1, E6, E7, E9, E20, E21, E22, E23); MODEL SALAH 8 (E3, E5, E10, E11, E12, E13, E14, E24); TIADA DALAM MODEL 1 (E2); LEBIH DALAM MODEL 2 (E4, E8); MAKLUMAT INFO SALAH 6 (E15, E16, E17, E18, E19, E25; E8 dan E12 juga melibatkan teks INFO).

## Liputan

| Lembaran | hlm | Apa yang disemak |
|---|---|---|
| Muka depan | 1 | Tiada senarai lukisan; `LEMBARAN` disemak lawan blok tajuk (nombor sahaja) dan label skala semua 64 lembaran |
| D1001 | 16 | Kesemua 10 baris jadual (lokasi, pembekal, kod, saiz, warna, spesifikasi) lawan `FIN`, `ROOMS[].f`, `WFIN`, `WTILE`, INFO TILEW / KITKAT / SQ, teks `LEMBARAN` |
| D3001 | 38 | 6 elevation (ukuran vektor + tindihan model ppm 400), jadual (jenis, daun, bingkai, perkakasan, ambang, lokasi & kuantiti), pelan kunci (tindihan + rantai dimensi), INFO MD1/D1/D2/D3/GD1/GD2 |
| D3002 | 39 | 6 elevation (ukuran vektor + tindihan), jadual, pelan kunci (semua rantai dimensi dikira lawan `WALLS`), INFO W1–W6 |
| D3003 | 40 | 11 kod IM, matriks aplikasi, nota am lawan INFO dan pemegang model |
| D3004 | 41 | Pelan A, keratan B, dua elevation tipikal lawan binaan pintu `model.js` dan D3001 |
| D3005 | 42 | Detail A (jamb), Detail B (kepala & ambang) lawan SHROUD (`adegan.json`) |
| D3006 | 43 | Keratan & pelan ambang kuarza lawan SILLQ / SILL (tambahan kepada tugasan, untuk SILLQ) |
| D3007 | 44 | Keratan ambang kayu lawan SILLW / SILL |
| D7001 | 52 | Keratan skirting + 5 nota lawan SKIRT & INFO; skala sebenar |
| D7002–D7004 | 53–55 | Keratan ambang granit lawan THRES (5 lokasi), aras lantai, sisi daun |
| D7005 | 56 | Keratan jalur peralihan lawan TSTRIP & sempadan lantai |
| D8001–D8002 | 59–60 | Nota, pelan tipikal, profil trim; skala sebenar |

Tidak disemak oleh kumpulan ini: pemetaan dinding Kit Kat dan aras 900 (D1002); warna/tekstur; engsel, penahan pintu, batu tumit (tidak dimodelkan, AUDIT §4); skala sebenar D7006/D7007/D1009 dan butiran D4001 (hanya label dibandingkan); tajuk lembaran di luar kumpulan E.
