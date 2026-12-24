# Laporan Kumpulan A — Pelan dalaman (audit kedua model v4)

Status: **SEDANG DIKEMAS KINI** — semua lembaran (M1002–D9003) sudah disemak; Ringkasan dan Liputan sedang ditulis.

Kaedah: nilai lukisan diukur daripada vektor PDF (PyMuPDF) atau teks dimensi; nilai model daripada `snap/v4/js/data.js`, `model.js` dan `adegan.json`. Skrip ukuran saya ada dalam `A/alat/` (`pl.py` = pemetaan halaman → koordinat model). Koordinat model dalam meter (x = grid 1→6, y = grid C→A). Tiada maklumat blok tajuk disalin.

Pemetaan semua pelan disahkan pada isian hitam tiang 150 × 150: 31 tiang berada dalam ≤ 3 mm daripada kedudukan grid yang dijangka pada M1002, M1003 (pelan ROOM AREA), M1004 (pelan perabot), D1005, D1006, D1009, D4001 (RCP), D9001 dan D9003.

---

## M1002 — Pelan tingkat bawah & perparitan (hlm 3, 1:100) · paparan yang dijana: `A/o/m1002_tindih.png` (+ jubin `m1002_t00…t12.png`)

Pemetaan disahkan: x = (x_pt − 303.96)/28.3465, y = (495.08 − y_pt)/28.3465; tiang (0,0) … (16.2,7.8) ≤ 3 mm.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A1 | Teks INFO `COL` "Binaan" | Isian tiang pada M1002 = 150 × 150 (tiang bebas grid 1/A, 6/A, 7/A, 7/B) | `INFO.COL.rows`: "Konkrit bertetulang 200 × 200 mm"; geometri model sendiri 150 (`COLW=.15`, betul) | 50 (teks sahaja) | MAKLUMAT INFO SALAH | tinggi | `A/o/m1002_t02.png` |
| A2 | Teks INFO `COL` "Warna" | D1009 (hlm 24): label EC02 hanya pada 2 tiang grid 7 dan "BEAM ABOVE EC02" × 3 (rasuk teres); tiang lanai grid 6 tiada label EC02 | `INFO.COL.rows`: "Lanai & teres: EC02 greige"; geometri model (`colMat`: EC02 hanya x > 15.5) betul | – (teks) | MAKLUMAT INFO SALAH | sederhana | `A/img/p24.png` |
| A3 | Perangkap gris GRT (luar W5) | Segi empat M1002: x 1.875–2.472, y 7.925–8.225 (pusat y 8.075) | `adegan.json` GRT: x 1.87–2.47, y 7.90–8.20 (pusat y 8.05) | 25 (arah y) | MODEL SALAH (kecil) | sederhana | `A/o/m1002_t00.png` |

Disemak dan SEPADAN (had ≤ 5 mm kecuali dinyatakan):
- Jamb semua bukaan (`alat/jamb.py m1002` lawan `WALLS`): W1 × 4 (0.900–2.100, 3.900–5.100, 7.650–8.850, 11.625–12.825), W3 × 2 (6.225–6.975, 9.375–10.125), W2 × 5 (grid 6: 0.975/1.725/2.475 + 450; grid A: 8.850–9.300, 11.400–11.850), W4 3.975–5.025, W5 1.875–5.025 (4 panel 787.5), W6 5.550–7.650, GD1 5.400–8.100, GD2 3.975–4.875, MD1 4.275–5.275, D1 5.175–6.075, D2 × 4, D3 × 3. Muka dinding pada grid ± 75 (tebal 150).
- Arah buka/engsel 7 pintu berengsel (padanan bulatan pada lengkok buka, `alat/pintu.py`): D1 ke yard, D2 Bilik 4/1 ke −y, D2 Bilik 3 ke −x, D2 Bilik 2 ke +x, GD2 ke dapur, MD1 ke ruang tamu — sama dengan `op(...,open,flip)`. Tiga pintu lipat D3 melipat ke dalam bilik air (zum `A/img/m1002_d3.png`).
- Tangga yard (jejak y 6.975/7.275/7.575/7.875, x 0.075–0.975), pagar grid 1 (5.175–7.725), FT4 yard, FT3 dapur, pili YWT.
- Tepi apron (−0.675 / 8.475 / 15.675 / 16.875 / y 3.225), garis longkang (pusat ± 150), garis putus tepi bumbung (−0.8 / 8.6 / 15.8 / 17.0 / 3.1), coping lanai (tepi luar x 15.175, y 7.975), naik tangga lanai x 13.575/13.875/14.175.
- Aras: tag "500.00" (ruang tamu, dapur, bilik tidur), "450.00" (lanai, yard, balkoni, bilik air 1–3), "50.00" (apron) = `ROOMS.lv` dan apron +0.05.
- Label bilik dan "porcelain tiles / timber floor / cement render" = `ROOMS.f`.

Tidak dapat disemak: tiang grid 7 dalam paparan potongan (kotak berongga — had alat yang sudah diketahui; kedudukan `COLS` betul). Kebuk pembumian model tidak dilukis pada M1002 (datang daripada D9001 — lihat D9001).

---

## M1003 — Luas bilik & lokasi bukaan (hlm 4; ROOM AREA 1:100, WINDOW/DOOR LOCATION "not to scale") · paparan yang dijana: `A/o/m1003_tindih.png`

Pemetaan disahkan: pelan ROOM AREA x = (y_pt − 127.28)/28.3465, y = (x_pt − 159.84)/28.3465 (tiang ≤ 3 mm; jamb sama dengan M1002 ≤ 5 mm). Dua pelan N.T.S. dibaca melalui teks dimensi + kedudukan tanda dimensi.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A4 | MD1 & jarak ke W6 (dinding grid 5) | Pelan DOOR LOCATION: "0 300" + "0 900" + "0 450" (→ MD1 lebar 900, W6 mula y 5.625). Pelan WINDOW LOCATION pada lembaran yang sama: "300", "275", "2 100", "225" (→ bukaan MD1 1000 = 4.275–5.275, W6 5.550–7.650). D3001 (hlm 38): MD1 "1 000" lebar. Geometri M1002: 4.276–5.275 dan 5.550–7.650 | `WALLS`: MD1 4.275–5.275 (`TYPES.MD1.w=1.0`), W6 5.550–7.650 — ikut rantai tingkap/D3001/M1002. `INFO.MD1` menerangkan "0 900" sebagai lebar daun tetapi "0 450" tidak dapat diterangkan begitu (5.275 → 5.550 = 275) | 100 (lebar) / 75 (mula W6) antara dua pelan | PERCANGGAHAN LUKISAN BAHARU (model betul) | tinggi | `A/img/p4_door.png`, `A/img/p4_win.png` |

Disemak dan SEPADAN:
- 13 label luas (Bedroom 4 11.70, Bedroom 3 11.70, Bath 2 2.16, Bedroom 2 9.45, Bath 1 2.97, Bedroom 1 18.00, Bath 3 2.16, Yard 4.86, Kitchen 12.87, Dining 15.39, Balcony 2.52, Living 15.21, Lanai 10.53) = `ROOMS.a`.
- Rantai tingkap grid C (975·1200·1800·1200·1125·750·675·1200·525·750·1500·1200·2250 = 15 150 dari muka luar), grid 6 (1050·450·300·450·300·450·1350), grid A (900·3150·375·2700·750·450·2100·450·525), grid 5 (300·[1000]·275·2100·225): semua jamb model tepat (0 mm).
- Rantai pintu: D1 "0 900" 5.175–6.075, GD2 "0 900" 3.975–4.875, D2 × 3 "0 900", D3 "0 750" × 3 (+ "0 300" di Bilik Air 2), GD1 "2 700": tepat.

Tidak dapat disemak: D2 Bilik 4 tiada dimensi pada M1003 (disemak daripada geometri M1002: 2.024–2.925 lawan model 2.025–2.925).

---

## M1004 — Pelan perabot & pelan bumbung (hlm 5, 1:100) · paparan yang dijana: `A/o/m1004p_tindih.png`, `A/o/m1004r_tindih.png`

Pemetaan disahkan: perabot x = (y_pt − 123.32)/28.3465, y = (x_pt − 677.28)/28.3465; bumbung x = (y_pt − 123.32)/28.3465, y = (x_pt − 218.52)/28.3465 (tepi bumbung, rabung dan label grid C/B/A sepadan).

Tiada dapatan.

Disemak dan SEPADAN:
- Pelan bumbung (garis vektor lebar 0.72): tepi cucur x −0.800 / 15.799 / 17.001, y −0.800 / 8.598 / 3.099; rabung utama y 3.899 dari x 3.899 → 11.100; tiga limas 45° ke bucu; rabung gable y 5.850 dari x 13.051 → 17.001; limas (11.100, 3.899) → (13.051, 5.850); lurah (13.051, 5.850) → (15.799, 3.099). Model `RF` (x0 −0.8, x1 15.8, y0 −0.8, y1 8.6, gx 17.0, gy 5.85) dan `ROOFP` (xr0 3.9, xr1 11.1, jx 13.05, gy0 3.1): beza ≤ 2 mm. Nota bumbung (jubin konkrit interlocking, rabung, lurah logam prabentuk, jubin verge) = `INFO.ROOF`.
- Pelan perabot (`alat/perabot.py`): semua 47 kotak `PERABOT` dan 6 kotak `DAPUR` ≤ 5 mm pada tepi lurus (kerusi makan ≤ 13 mm; kerusi/meja lanai diputar 45° disemak secara visual sahaja).

Tidak dapat disemak / nota: 3 "Pasu tanaman" (lanai & teres) tiada dalam M1004 — model sendiri menandakannya "Hiasan untuk gambaran, bukan lukisan" (`landskap.js`), jadi tidak dikira dapatan. Blok TV Bilik 3 dilukis 1500 pada M1004, model 965 (keratan 1-2) — sudah dinyatakan dalam teks model.

---

## D1005 — Susun atur kemasan lantai (hlm 20, 1:75) · paparan yang dijana: `A/o/d1005_tindih.png`

Pemetaan disahkan: x = (x_pt − 194.35)/37.795, y = (610.13 − y_pt)/37.795 (tiang ≤ 3 mm).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A5 | Teks navigator `LEMBARAN` D1005 (`baca`) | Jadual PRODUCT RANGE: hanya Bedroom 1 = jalur kayu Ekowood 136 mm; Bedroom 2–4 = jubin Norwich 300 × 600; Living & Dining = Padova 1200 × 600; Kitchen = Castello 600 × 600; tiada kod "FF" pada lembaran; pelan ini lorekan hitam-putih (yang berwarna ialah D1006) | `baca`: "Pelan berwarna: setiap lorekan ialah satu kemasan lantai (kod FF). Bilik tidur = lantai kayu; ruang tamu, makan, dapur = jubin 600 × 600; …" | – | MAKLUMAT INFO SALAH | tinggi | `A/img/p20.png` |

Disemak dan SEPADAN: jadual produk lawan `FIN` (Padova SX-PDV1PR 1200 × 600 polished; Castello GY-CTL1MR 600 × 600 microstep; Ekowood Spotted Gum 136 mm matt; Norwich SS-NOW1N6 300 × 600 natural matt; Wood Collection A36AHV2DMBN Orche 300 × 600 structured matt; Travertine A36TV2LME 300 × 600 flat satin) — semua sama. Zon lorekan lawan `ROOMS.f`: laluan (x 6.0–7.2, y 1.8–3.9) = corak Living/Dining (padova) ✓; ruang depan pintu Bilik 1 (9.9–10.95 × 1.8–3.9) = jalur kayu ✓; ceruk Bilik 2 (9.3–9.9 × 1.8–3.9) = Norwich ✓; teres tanpa lorekan (lepa simen, M1002) ✓.

---

## D1006 — Corak jubin lantai sebenar (hlm 21, 1:50) · paparan yang dijana: `A/o/d1006_tindih.png` (+ `A/img/d1006_all.png`)

Pemetaan disahkan: x = (x_pt − 136.95)/56.693, y = (567.75 − y_pt)/56.693 (tiang ≤ 3 mm).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A6 | Jubin stepnose di tepi lantai atas tangga (naik ke-4) | 4 jalur beralur 75 mm setiap tangga. Yard: y 6.899–6.974, 7.200–7.274, 7.498–7.575, 7.799–7.875 (x 0.076–0.975). Lanai: x 13.502–13.576, 13.800–13.876, 14.101–14.177, 15.000–15.076 | `model.js` baris 88–94: satu stepnose bagi setiap entri `STAIRS.d` (3 setiap tangga): yard 7.200–7.275 / 7.500–7.575 / 7.800–7.875; lanai 13.800–13.875 / 14.100–14.175 / 15.000–15.075. Tiada jalur pada tepi lantai yard (y 6.900–6.975) dan tepi lantai lanai (x 13.500–13.575) | 1 jalur × 2 tangga tiada | TIADA DALAM MODEL | tinggi (lukisan), tinggi (kod) | `A/img/m1004p_yard_warna.png` (3 jalur putih) |
| A7 | Titik mula corak jubin (kedudukan sambungan) | Sambungan diukur (`alat/jubin2.py d1006`). Dapur: x 2.252 + 600k, y 4.575 + 600k. Makan + tamu + laluan (satu corak bersambung): x 5.551 + 1200k (… 11.550), y 2.175 + 600k (… 7.575). Bilik 4: x 0.226 + 300k, y 0.226 + 600k. Bilik 3: x 3.225 + 300k. Bilik 2: x 7.575 + 300k. Bilik Air 1: x 9.524/10.126/10.725, y 0.200 + 300k. Bilik Air 2: x 6.301/6.902, y 0.226 + 300k. Bilik Air 3: x 0.226 + 300k, y 4.201/4.800. Yard: x 0.527/1.126, y 5.475 + 300k. Lanai: x 12.676 + 300k, y 5.375 + 600k. Balkoni: x 5.551 + 600k, y 7.725 | Tekstur bermula di bucu grid setiap segi empat `ROOMS.r` (`texFor`, UV kotak): sambungan diukur daripada render (`alat/grout.py`): dapur x 2.4 + 600k, y 4.5 + 600k; makan x 6.3/7.5, tamu x 9.6/10.8/12.0 (corak terputus di x 8.4), y 4.5 + 600k; Bilik 4 x 300k, y 600k | 75–450 (cth. dapur 148/75; makan-tamu ≈ 450/75; bilik tidur 75/225; lanai 76/275) | MODEL SALAH (butiran corak / aras tekstur — keutamaan rendah) | tinggi | `A/img/d1006_all.png` |
| A8 | Teks navigator `LEMBARAN` D1006 (`baca`) | Tiada anak panah titik mula pada D1006 (hanya garis sambungan dan imej jubin) | `baca`: "Anak panah menunjukkan titik mula pemasangan dan arah jubin; …" | – | MAKLUMAT INFO SALAH (kecil) | sederhana | `A/img/p21_b4.png` |

Disemak dan SEPADAN (modul dan arah): Padova 1200 (x) × 600 (y); Castello 600 × 600; Norwich 300 (x) × 600 (y); jalur kayu Bilik 1 selari y, lebar 135.5–136 mm; Travertine Bilik Air 1 & 2 600 (x) × 300 (y), Bilik Air 3 300 (x) × 600 (y) (`rot:true`); Orche yard & balkoni 600 (x) × 300 (y), lanai 300 (x) × 600 (y) (`rot:true`). Semua susunan lurus (tiada stagger) seperti model. Tepi pelantar Bilik Air 3 x 0.901 (model 0.900).

Tidak pasti: di ambang pintu bilik tidur D1006 menyambung jubin sebelah luar hingga garis daun pintu (muka dinding sisi bilik), model membahagi lantai di garis grid (tengah dinding) — beza 75 mm; kedudukan jalur peralihan ialah skop D7005 (kumpulan lain).

---

## D1009 — Kemasan dinding & siling (hlm 24; pelan 1:75 + jadual) · paparan yang dijana: `A/o/d1009_tindih.png`

Pemetaan disahkan: sama dengan D1005 (tiang ≤ 3 mm). Teks jadual ialah garis luar (bukan teks), dibaca daripada imej `A/img/p24.png`.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A9 | Perihal WF02 (jubin dinding bilik air) | D1009: "300 × 600 mm nominal glazed ceramic wall tiles, light warm grey, smooth matt" (rujuk D1001–D1004). D1001 (hlm 16): Kimgress Travertine A36TV2LME, 300 × 600, CREAM, FLAT SATIN PORCELAIN untuk dinding 1–4 | `INFO.TILEW`: "Kimgress Travertine A36TV2LME · 300×600 · Cream · flat satin" (ikut D1001) | – | PERCANGGAHAN LUKISAN BAHARU (teks; model ikut D1001) | sederhana | `A/img/p24.png`, `A/img/p16.png` |
| A10 | Skala lembaran dalam navigator | "WALL FINISHES LAYOUT · PLAN SCALE 1:75" | `LEMBARAN` D1009 `skala:'–'` | – | MAKLUMAT INFO SALAH (kecil) | tinggi | `A/img/p24.png` |

Disemak dan SEPADAN: WF01 (Nippon EasyWash, putih pudar hangat) pada semua dinding dalam kering termasuk dapur = `INFO.WALL` "Dalam"; WF02 dalam Bath 1–3 = `TILEW` (lantai ke siling); EC01 di yard; EC03 pada muka naik tangga yard & lanai = `INFO.STEPS`; EC02 pada tiang grid 7 dan tiga rasuk teres = `colMat` dalam `model.js`; nota 4 (kabinet dapur/yard, kaunter, splashback di luar kontrak) = `INFO.KIT` "Skop". Matriks Bath/Internal circulation tertukar — sudah ada dalam AUDIT §3 #20.

---

## D4001 — Pelan siling pantul + Detail 1 & 2 (hlm 45; pelan 1:100, butiran 1:10) · paparan yang dijana: `A/o/d4001_tindih.png` (`balik:true`, potong z ≥ 2.0)

Pemetaan disahkan: x = (y_pt − 123.38)/28.3465, y = (x_pt − 249.81)/28.3465 (tiang ≤ 3 mm). Skala butiran disahkan: dimensi "200" = 56.7 pt → 1:10.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A11 | Skala lembaran dalam navigator | "PLAN SCALE 1:100" (disahkan dengan grid) dan "SCALE 1:10" bagi Detail 1 & 2 (disahkan: 200 mm = 56.7 pt) | `LEMBARAN` D4001 `skala:'1:75 / 1:5'` | – | MAKLUMAT INFO SALAH | tinggi | `A/img/p45.png` |
| A12 | Papak kanopi balkoni pada RCP | RCP melorek ceruk balkoni (x 5.1–8.4, y 7.35–7.725) sebagai CF04 dan rasuk grid A sebagai EC01; tiada garis papak kanopi (tiada garis pada y 8.325 dalam D4001, M1002, M1004 atau D9001 — garis paling luar ialah tepi papak balkoni y 8.175). M1006 keratan 2-1 (hlm 13) melukis "100MM THK. R.C. SUSPENDED SLAB" pada kepala GD1 | `KANOPI=[5.025,7.35,8.475,8.325]` pada FFL + 2.4 → 2.5 **dan** `SOFIT[0]=[5.1,7.35,8.4,7.725]` (CF04, +3.35) di atasnya | – | PERCANGGAHAN LUKISAN BAHARU (RCP lawan keratan; unjuran pelan kanopi tidak dapat disahkan daripada lembaran saya) | rendah | `A/img/p45_balkoni.png`, `A/img/p13.png` |

Disemak dan SEPADAN:
- Slot pelmet CF03 (garis putus biru, `PELMET`): ruang makan x 5.175–8.473 × y 7.024–7.274 ("3 300", "250"); ruang tamu x 11.974–12.224 × y 5.449–7.723 ("2 275", "250"); Bilik 1 W1 x 11.474–12.973 × y 0.073–0.323 ("450" dari muka dinding Bilik Air 1); Bilik 1 W2 x 14.675–14.925 × y 0.822–3.074 ("750", "150", "2 250", "750", "250"); cove Bilik Air 1 x 9.375–10.873 pada y 0.075–0.230 dan 1.580–1.725 — semua ≤ 5 mm.
- Detail 1: poket 250 + birai 100, tinggi 200 / 150 / 50, siling 2850 dari FFL = pembina pelmet (`up .2`, birai `.1`, bibir `.05`) dan `CEIL`. Detail 2: 150 + 100, 150 / 100 / 50, "2400" = `PELMET` Bilik Air 1 (`up .15`) dan `CEILW` (2400 dari lantai bilik air — keputusan AUDIT §2 #8).
- Zon: CF01 (bilik tidur, ruang tamu, makan, laluan), CF02 (Bath 1–3, dapur — AUDIT §3 #13), CF04 (yard, lanai, teres, ceruk balkoni, cucur), EC01 (rasuk yard grid 1 & A, rasuk grid A di balkoni), EC02 (rasuk teres) = `ROOMS.c`, `SOFIT`, `colMat`.

Nota lukisan (bukan model): label "ECF01" pada RCP (rasuk yard) tidak wujud dalam legenda — mungkin EC01.

---

## D4002 — Jadual kemasan siling (hlm 46) · paparan yang dijana: tiada (jadual; dibaca daripada `A/img/p46.png`)

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A13 | Kod "CF05" dalam matriks | ROOM FINISH MATRIX: "EXTERNAL R.C SOFFITS AND BEAMS → CF05"; jadual hanya mentakrif CF01–CF04, EC01, EC02 (sofit & rasuk RC terdedah = EC01/EC02) | Model guna EC01/EC02 untuk rasuk/tiang (`colMat`) | – | PERCANGGAHAN LUKISAN BAHARU (label) | tinggi | `A/img/p46.png` |
| A14 | Kemasan sofit papak kanopi balkoni | EC01: "Exposed R.C. soffits and beams at yard and balcony" (putih pudar hangat) | `model.js` baris 256: seluruh kotak kanopi `M.plinth` (EC03 kelabu, ikut lorekan tepi D1008 E4) termasuk muka bawah | – (kod kemasan) | MODEL SALAH (kemasan) — tidak pasti kerana RCP tidak melukis kanopi (lihat A12) | rendah | `A/img/p46.png` |

Disemak dan SEPADAN: CF01 (Knauf Sheetrock Unispan 9.5 mm, rangka logam tergantung, nominal 2850 dari FFL; living, dining, bedrooms, circulation) = `INFO.CEIL`; CF02 (Wetstop 9.5 mm tahan lembap; dapur & Bath 1–3) = `INFO.CEILMR`; CF03 (cove & bulkhead: living, dining, Bedroom 1, Bath 1) = `INFO.CEIL` "Bulkhead" / `INFO.LED`; CF04 (PRIMAflex 6 mm, EC07) = `INFO.SOFFIT`. Matriks: Kitchen CF01 lawan RCP CF02 — sudah ada dalam AUDIT §3 #13.

---

## D9001 — Susun atur elektrik + legenda (hlm 61, 1:50) · paparan yang dijana: `A/o/d9001c_tindih.png` (siling, `balik:true`, potong z ≥ 2.0, bumbung dimatikan) dan `A/o/d9001p_tindih.png` (dinding, potong z ≤ 2.3); zum lukisan `A/img/e_dapur.png`, `e_makan.png`, `e_lanai.png`, `e_b1.png`; legenda `A/img/leg1.png`–`leg3.png`

Pemetaan disahkan: x = (x_pt − 136.98)/56.693, y = (552.50 − y_pt)/56.693 (tiang ≤ 3 mm). Semua 182 teks dimensi dipadankan dengan tanda dimensi jingga (`alat/dim.py`): setiap dimensi bertulis sama dengan jarak vektor dalam ≤ 2 mm, jadi pusat simbol = nilai bertulis. Setiap simbol diekstrak mengikut kelas vektor (`alat/elek1.py`, `soket.py`, `bulat.py`) dan dipadankan satu-satu dengan data model.

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A15 | Lampu trek linear: jenis lawan bilangan | Legenda D9001: segi empat berjalur 301 × 95 = "TRACKLINE LINER SPOTLIGHT" → **4** pada pelan: (7.600, 5.281), (11.139, 4.782), (12.072, 3.016), (11.189, 1.349). Kotak 301 × 95 dengan 3 bulatan = "TRACKLINE LINER FLOODLIGHT" → **6**: (5.683, 5.849), (7.818, 5.849), (8.522, 5.849), (10.350, 6.916), (13.575, 0.883), (13.575, 3.016). D9002 (hlm 63): EF23 liner spotlight **6 PCS**, EF24 liner floodlight **4** | `SPOTS`: 'l' × 4 dan 'f' × 6 pada kedudukan pelan (≤ 4 mm) — ikut pelan. `INFO.SPOT` menggabungkan "liner spotlight / floodlight 14 W × 10". 'f' dibina sebagai kepala spot bulat Ø110 × 120 (`model.js` baris ~397), sedangkan simbol D9001 dan gambar EF24 ialah bar linear ≈ 300 mm | 4/6 lawan 6/4 | PERCANGGAHAN LUKISAN BAHARU (pelan lawan jadual; soalan untuk arkitek) + bentuk 'f' dalam model | tinggi | `A/img/leg2.png`, `A/img/e_makan.png`, `A/img/e_b1.png`, `A/img/p63.png` |
| A16 | Bilangan soket 2-gang @ 1200 | Pelan: 3 simbol berisi tanpa kotak, semuanya di dapur — (1.951, 6.825) dinding grid 2; (4.954, 6.825) dan (4.954, 5.175) dinding grid 3 — serta 2 simbol berkotak (kalis cuaca: yard (1.654, 6.825), lanai (14.511, 4.049)). D9002 (hlm 62): "2 GANG POWER SOCKET OUTLET AT 1200mm" G3213-B **4 PCS**, "KITCHEN & YARD"; EF35 kalis cuaca 2 "YARD & LANAI". Jumlah jadual 7 + 9 + 4 + 2 = 22; pelan 7 + 9 + 3 + 2 = 21 | `SOKET` 21 entri (7 + 9 + 3 + 2) = pelan. `INFO.SOKET`: "2-gang G3213-B (EF09) × 12" (jadual: 9 + 4 = 13) | 1 unit | PERCANGGAHAN LUKISAN BAHARU (model ikut pelan; teks INFO patut menyebut jadual menulis 4) | tinggi | `A/img/e_dapur.png`, `A/img/p62.png` |
| A17 | Lampu siling tunggal (28 titik): jenis kelengkapan | Simbol pelan: segi empat 100 × 100 dengan bulatan (28 simbol). D9002 EF01: "CEILING SPOTLIGHT FRAME 1 GANG", Cahaya JX5-1W (bingkai putih), GU10 × 1, kuantiti **28**, lokasi ALL (gambar: bingkai segi empat terbenam; 28 + 18 × 3 = 82 mentol EF03 ✓) | `model.js` baris ~360: lampu bulat timbul Ø200–240, 46 mm di bawah siling. `INFO.CL`: "Ceiling light (mentol boleh ganti)" — tiada kod EF01 / JX5-1W / bilangan 28 (downlight 3 lampu `INFO.DL` ada kod EF02) | jenis | MODEL SALAH (jenis kelengkapan) + MAKLUMAT INFO SALAH (tidak lengkap) | sederhana | `A/img/leg1.png`, `A/img/p62.png` |
| A18 | Downlight EF02: dua kedudukan dibundarkan | Dimensi bertulis: ruang tamu "800" dari muka dinding grid 5 (x 12.225) → x 11.425 (pusat simbol 11.426); rantai "1 425" + "1 800" dari muka dinding grid 3 (x 5.175) → x 8.400 (pusat simbol 8.401) | `DLS`: (11.415, 6.83) dan (8.41, 4.43) | 10 dan 10 | MODEL SALAH (kecil) | tinggi | `A/img/e_makan.png` |
| A19 | Aras lampu anak tangga EF28 | Legenda: "OUTDOOR STEPLIGHT – FITTING POINT AT 50MM FROM FFL"; kedudukan pelan = model (lanai x 13.724 / 14.025 / 14.326 pada kedua-dua sisi; yard y 7.125 / 7.423 / 7.724 pada x 0.975, menghadap −x) | `STEPL` aras pusat 0.40 / 0.35 / 0.30 dari tanah, sedangkan atas jejak model (`STAIRS.h`) 0.35 / 0.25 / 0.15 → pusat lampu 50 / 100 / 150 mm di atas jejak masing-masing (tidak seragam) | 50 dan 100 (lampu ke-2 & ke-3) jika "FFL" bermaksud aras jejak | MODEL SALAH (aras) — **tidak pasti**: lukisan tidak mentakrif "FFL" bagi anak tangga; README #12 sudah menandakan ≈ | rendah | `A/img/e_lanai.png`, `A/img/leg3.png` |
| A20 | Teks navigator `LEMBARAN` D9001 (`baca`) dan `INFO.PENDL` | Legenda (di **bawah** lembaran): lampu siling = segi empat kecil + bulatan; downlight = segi empat panjang 3 bulatan; trek = dua garis **putus** nipis; suis = bulatan hitam **penuh** dengan bendera (bilangan palang = gang; "DP"); soket = separuh elips (kosong = 300, berisi = 1200, berkotak = kalis cuaca). Lampu gantung lanai: "600" dari muka dinding grid 5 dan "800" dari **muka dinding** grid B (y 3.974 → 4.774) | `baca`: "bulatan = lampu siling, segi empat = downlight, garis tebal = trek lampu, palang = kipas, separuh bulatan pada dinding = soket atau suis. Legenda di tepi…". `INFO.PENDL`: "800 mm dari grid B" (geometri `PENDL` 4.775 betul) | – (teks) | MAKLUMAT INFO SALAH (kecil) | sederhana | `A/img/leg1.png`, `A/img/leg2.png` |

Disemak dan SEPADAN (beza kedudukan pusat simbol lawan data; had 20 mm, dimensi bertulis 10 mm):
- Lampu siling `CLS` 28/28 (≤ 4 mm): Bilik 4 & 3 enam titik (750·675·675·750 / 900·1950·900), Bilik 2 empat, Bilik Air 1–3, yard, balkoni, lanai 4 (600 / 450; 1350), teres 3 (525 dari muka grid 6; 675·1175·1175·875). Aras binaan: 24 pada siling +3.35, 3 bilik air +2.85, balkoni +2.90.
- Downlight `DLS` 18/18 (16 ≤ 7 mm; 2 dalam A18); paksi panjang ∥ y di dapur (6), ∥ x di tempat lain (12); saiz simbol 256 × 99 = model 256 × 100.
- Kipas siling `FANS` 7/7 (≤ 2 mm): Ø simbol 1501 (tamu), 1399 × 3 (Bilik 1/3/4), 1099 × 2 (dapur, Bilik 2) = model. Kipas dinding `WFANS` y 6.599 dan 5.099 pada muka timur dinding grid 3 ("675", "1 500") = model.
- Trek `TRACK` (≤ 3 mm): makan 5.683–7.818 × 5.282–6.417 ("2 135" × "1 135", "508" dari dinding, garis tengah "EQUAL"), tamu 8.521–11.655 × 4.782–6.916 ("3 135" × "2 135"), Bilik 1 11.188–14.322 × 0.882–3.017. Spotlight 11/11 (≤ 2 mm), suspend spotlight 4/4 (x 6.378 / 6.627 / 6.877 / 7.127), liner 4 + 6 (lihat A15). Jumlah 25 = `SPOTS`.
- Lampu dinding luar `WLS` 11/11 (≤ 2 mm sepanjang dinding): grid C x 0.527 / 7.501 / 14.476; grid 1 y 1.949; grid 6 y 0.675 / 3.226; grid A x 3.452 / 8.702 / 12.001; tiang grid 7 y 3.901 / 7.800. Lampu gantung `PENDL` (12.977, 4.775). Lampu tangga `STEPL` 9/9 (kedudukan pelan; aras lihat A19).
- Soket `SOKET` 21/21: kedudukan sepanjang dinding ≤ 2 mm, gang (7 satu-gang, 14 dua-gang), jenis (9 kosong @ 300, 3 berisi @ 1200, 2 berkotak kalis cuaca) dan muka dinding sama. Aras binaan +0.80 / +1.70 = FFL + 300 / 1200.
- Suis `SUIS` 22/22: pusat simbol = data (0 mm); gang dibaca daripada bendera simbol (`A/img/m_suis1.png`, `m_suis2.png`): 1-gang × 4 (Bilik Air 3, makan, Bilik Air 2, lanai), 2-gang × 5 (Bilik 4, dapur, Bilik 3, Bilik 2, Bilik Air 1 dari Bilik 1), 3-gang × 2 (dapur, tamu), 4-gang × 3 (makan, tamu, Bilik 1), DP × 8 = model dan D9002 EF14–EF18. Muka dinding tempat plat dilekatkan (`dindingDekat`) sama dengan sisi simbol bagi kesemua 22. Aras +2.00 = FFL + 1500.
- Kotak sambungan `TITIK` 8/8 (≤ 1 mm; A/C @ 2550, W/H @ 1800 pada muka Bilik Air 1 dinding x 9.3: "150" dari muka dinding y 1.725). DB: simbol x 11.401–11.903 pada muka utara dinding grid B, pusat 11.652 = `DBPOS` 11.65; bawah +2.30 = FFL + 1800. Kebuk pembumian: simbol pusat (16.275, 2.624), "1 200" dari muka dinding grid 6 = model (16.27, 2.625).
- Jalur LED pelmet: hujung jalur pada pelan memberi panjang 3.15 (makan), 2.13 (tamu), 1.35 & 2.10 (Bilik 1), 1.35 × 2 (Bilik Air 1) = potongan EF05 "1.5M × 3, 2.2M × 2, 3.2M × 1" dan `PELMET`.
- Semua ketinggian dalam teks INFO (soket 300 / 1200, suis & DP 1500, A/C 2550, W/H 1800, lampu dinding 2100, DB 1800, soket kalis cuaca 1200) = legenda.

Tidak pasti / tidak dapat disemak:
- Titik W/H Bilik Air 1 dan soket/suis di yard dan lanai: model mengukur "dari FFL" dari +0.50, sedangkan lantai bilik itu +0.45 (beza 50 mm jika FFL bermaksud lantai bilik tersebut). Lukisan tidak menyatakan datum; tidak dilaporkan sebagai dapatan.
- Simbol kipas lanai pada pelan Ø1598 dengan 3 bilah; model ikut D9002 EF37 (56" = 1422 mm, 5 bilah) — AUDIT §2 #26.
- Saiz DB (simbol 500 × 150; model 380 × 100 × 500) dan saiz kebuk pembumian (simbol 200 × 200; model 300 × 300): tiada dimensi dalam lukisan ("contractor's proposal").
- Lebar tangga lanai pada D9001 = 1004 (lampu tangga sisi utara pada y 5.276; model 5.325) — akibat percanggahan 1000 / 1050 yang sudah ada dalam AUDIT §3 #2.
- 4 pemacu trek (simbol di (5.866, 5.153), (5.933, 5.720), (11.472, 4.653), (11.060, 3.199)) tidak dimodelkan — had model yang sudah dinyatakan (AUDIT §4).

---

## D9002 — Jadual kelengkapan elektrik (hlm 62–63) · paparan yang dijana: tiada (jadual; dibaca daripada `A/img/p62.png`, `A/img/p63.png`)

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A21 | Panjang trek magnet EF20 | D9002: "6 PCS 1M, 9 PCS 2M" = 24 m. D9001 (dimensi bertulis): tamu 2 × (3.135 + 2.135) = 10.54 m; Bilik 1 10.54 m; makan 2 × (2.135 + 1.135) + 2.135 = 8.675 m → **29.76 m** | `TRACK` ikut dimensi pelan (29.76 m); `INFO.TRACK` tidak menyebut kuantiti | ≈ 5.8 m | PERCANGGAHAN LUKISAN BAHARU (kuantiti jadual lawan pelan; soalan untuk arkitek — nota am 8 meminta kontraktor mengesahkan kuantiti) | sederhana | `A/img/p63.png`, `A/img/e_makan.png` |

Lihat juga A15 (EF23/EF24), A16 (soket @ 1200) dan A17 (EF01) di bawah D9001.

Disemak dan SEPADAN (kuantiti jadual = bilangan dalam model; kod dalam teks INFO betul):
- EF01 28 = `CLS` 28; EF02 18 (living, dining, kitchen, bedroom 1) = `DLS` 18 dan `INFO.DL` (Cahaya JX5-3W, GU10 × 3; mentol EF03 Osram PAR16 4.5 W 6500 K).
- EF08 1-gang G3013-B 7 = 7; EF9 2-gang G3213-B @ 300 9 = 9; EF35 Retouch IP66WT2G13A 2 (yard & lanai) = 2.
- EF10 Alpha Alkova Kona W-3B/16 × 2 (dining); EF11 KDK Nodoka K15UC 150 cm / 60" × 1 (living); EF12 KDK DC5 K14QF 140 cm / 56" × 3 (bedroom 1, 3, 4); EF13 KDK K11ZF 110 cm / 44" × 2 (kitchen, bedroom 2); EF37 NSB Veera 56-5B hitam matte × 1 (lanai) = `FANS`, `WFANS`, `INFO.FAN`, `INFO.WFAN`.
- EF14 DP G2020-B 8; EF15 1-gang 4 (dining, lanai, bath 2 & 3); EF16 2-gang 5 (bedroom 2, 3, 4, bath 1, kitchen); EF17 3-gang 2 (living, kitchen); EF18 4-gang 3 (living, bedroom 1, dining) = `SUIS` mengikut bilik.
- EF19 kotak sambungan 8 (A/C living, dining, kitchen, bedroom 1–4; W/H bath 1) = `TITIK`.
- EF25 suspend spotlight 7 W × 4, EF26 spotlight 6 W × 11, EF27 pemacu 100 W 48 V × 4 = `SPOTS` 'p' 4, 's' 11, teks `INFO.SPOT`.
- EF28 Mesaled MSL-DM160 perak × 9 (lanai & yard staircase), mentol EF29 4.6 W 3000 K = `STEPL` 9, `INFO.STEPL`.
- EF30 (2) + EF31 (9) = 11 = `WLS` 11 (jenis tidak dibezakan — AUDIT §3 #22); EF33 lampu gantung × 1 lanai = `PENDL`; EF36 DB @ 1800, living room = `INFO.DB`.
- EF05 LED strip Philips LS156 (1.5 m × 3, 2.2 m × 2, 3.2 m × 1) = 6 jalur `PELMET`.

Tidak dapat disemak: EF06 (5 pemacu LED), EF07 (profil aluminium), EF21/EF22 (penyambung trek), EF27 (pemacu trek) tidak dimodelkan sebagai objek; saiz fizikal kelengkapan tidak diberi dalam jadual. Kod EF33 (Decasa DOB-13173(400)-GD), EF30/EF31 (Cahaya FY-660 / FY-518) dan EF05 tidak disebut dalam teks INFO masing-masing (tidak salah, cuma tiada).

---

## D9003 — Susun atur A/C & pemanas air (hlm 64, 1:50) · paparan yang dijana: `A/o/d9003_tindih.png` (`balik:true`, potong z ≥ 2.0, perabot/A-C dihidupkan); zum lukisan `A/img/p64_pelan.png`, legenda `A/img/p64_leg.png`

Pemetaan disahkan: sama dengan D9001 (tiang ≤ 3 mm).

| # | Elemen | Lukisan (nilai + bukti) | Model (nilai + sumber) | Beza mm | Jenis | Yakin | Imej bukti |
|---|---|---|---|---|---|---|---|
| A22 | Unjuran (tebal) unit dalam AC-IU | Pelan D9003: 7 segi empat AC-IU **300** × 900 (cth. ruang makan x 5.177–5.475, y 5.398–6.298; Bilik 1 y 0.075–0.376) | `AC.inside` **200** × 900 (cth. [5.175, 5.4, 5.375, 6.3]); ulasan `data.js`: "tebal unit dalam 200 (D9004 Section 2; pelan melukis 300)". Teks "200" memang ada pada hlm 65 | 100 | PERCANGGAHAN LUKISAN BAHARU (D9003 lawan D9004; tiada dalam AUDIT §3; model ikut D9004) | sederhana (D9004 bukan lembaran saya) | `A/img/p64_pelan.png` |

Disemak dan SEPADAN:
- Unit dalam: kedudukan sepanjang dinding 7/7 ≤ 2 mm — dapur & makan y 5.398–6.298 (dua muka dinding grid 3), tamu x 9.900–10.800 (dinding grid A), Bilik 4 & 3 y 1.499–2.399, Bilik 2 y 0.975–1.875, Bilik 1 x 13.124–14.026.
- Unit luar 7/7 (750 × 300, ≤ 2 mm): grid A x 2.326–3.075, 3.977–4.726, 9.975–10.726 (y 8.023–8.324 = 150 dari muka dinding); grid 1 y 1.574–2.325 (x −0.524 … −0.226); grid C x 6.227–6.976, 9.376–10.125, 13.200–13.950.
- Titik sambungan A/C (dimensi bertulis): tamu "1 625" / "2 125" → x 10.100; Bilik 1 "2 300" / "1 600" → x 13.325; Bilik 4 & 3 "2 150" / "1 600" → y 2.225; Bilik 2 "1 100" → y 1.175; dapur "1 750" / "2 000" → y 5.725; makan "1 600" / "1 700" → y 5.575 = `TITIK` (≤ 2 mm). W/H (9.338, 1.575) pada muka Bilik Air 1.
- 8 suis DP pada kedudukan yang sama dengan D9001 = `SUIS` 'DP'. Legenda: A/C 2550, DP 1500, W/H 1800 dari FFL = teks INFO; "ALL A/C CONDENSATE DISCHARGE INTO PERIMETER DRAIN" = `INFO.AC` "Kondensat".

Tidak dapat disemak: laluan paip penyejuk, kabel antara unit dan paip kondensat (garis putus berwarna) tidak dimodelkan (AUDIT §4). Aras unit (D9004) bukan lembaran kumpulan ini.
