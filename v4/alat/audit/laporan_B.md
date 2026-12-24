# Laporan Kumpulan B — Tampak & keratan (audit kedua v4)

> STATUS: DRAF BERJALAN (ditulis semasa kerja; bahagian bertanda *belum* masih disemak). Semua nilai lukisan diukur daripada vektor PDF (PyMuPDF) atau teks dimensi; nilai model daripada `snap/v4/js/data.js`, `model.js` dan `adegan.json`. Koordinat lukisan diberi dalam koordinat model (m) selepas pemetaan yang disahkan; rumus pemetaan diberi pada setiap lembaran supaya boleh ditukar kembali kepada pt.
> Semua imej bukti berada dalam `/tmp/claude-0/s/097583221325/scratchpad/v4uji/B/`.

## M1005 — Elevation 1 (hlm 6, 1:100) · paparan: `e1_tindih.png` (zum `z_e1_a.png`, `z_e1_b.png`, `z_e1_c.png`)
Pemetaan disahkan: `y = (x_pt − 682.68)/28.3465`, tanah y_pt 302.12. Semakan: muka tiang teres 3.823/3.975 dan 7.726/7.874 (grid B, A ± 75), tanah 0.000, atas rasuk 3.797.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B1 | W6 (kaca tetap ruang tamu), kedudukan mendatar | Bingkai luar y 5.474–7.573; teks dimensi "200" (jamb MD1 5.275 → W6) dan "150" (W6 → muka tiang 7.726). D1008 (hlm 23, tampak gable) sama: pier 5.277→5.478 dan 7.578→7.726 | `WALLS` dinding x=12.3: W6 c 2.7 → y 5.55–7.65 (pier 275 / 75) | 76 | *belum dikelaskan — semakan silang M1003/M1002/keratan 1-3 di bawah* | sederhana | `z_e1_b.png` |
| B2 | Tiang pagar lanai grid 6 | Tiang (garis dari kerb 0.50 ke 1.325) pada y 5.973, 6.574, 7.175 (@ ≈ 600) + tiang hujung 5.326–5.376 | `RAILS` [15,5.4→7.725] tiang 5.7 / 6.6 / 7.5 (@ 900) | hingga 325 | *lihat B-rail (bergantung pada D6002–D6003)* | tinggi (ukuran) | `z_e1_b.png` |
| B3 | Bolong udara gable | Bingkai luar y 5.698–5.999 × z 4.098–4.547 (300 × 450); dalam 5.749–5.948 × 4.149–4.500 | `model.js` gable: kotak 0.30 × 0.42, pusat z = (gh − 0.22) − 0.75 = 4.264 → z 4.054–4.474 | tinggi 30; aras bawah 44, atas 73 | MODEL SALAH (kecil) | sederhana (tampak 1:100 melukis bumbung ≈ 95 mm lebih rendah daripada keratan; beza relatif kepada puncak gable lebih besar) | `z_e1_c.png` |
| B4 | Pemegang tarik MD1, kedudukan mendatar | Bar pemegang y 5.127–5.173 (pusat 5.150 = 74 mm dari tepi daun 5.224), z 1.232–1.833 | `model.js`: pemegang pada 0.175 dari tepi selak → y ≈ 5.05 | ≈ 100 | MODEL SALAH (kecil) — *D3003 belum disemak* | rendah | `z_e1_b.png` |

Disemak dan SEPADAN (≤ 10 mm kecuali dinyatakan): muka dinding grid C −0.076; 3 × W2 grid 6 (0.974–1.427, 1.723–2.176, 2.476–2.925; ambang 0.80, kepala 2.90, transom 2.599–2.625); pier 4.276; MD1 bingkai 4.276–5.275, daun 4.326–5.224, kepala 2.849/2.90; tiang teres 150 (3.823–3.975, 7.726–7.874); bawah rasuk 3.349, atas rasuk 3.797; apron atas 0.047, tepi −0.677 / 8.475; garis kerb lanai 0.50; rel atas pagar 1.325–1.346 (model 1.35), rel bawah 0.55–0.571; tapak gable 3.823–7.874; puncak gable y 5.85; cucur gable 3.099 / 8.598; hujung limas −0.80; fascia 649 mm dari muka dinding; W6 saiz 2 099 × 2 100, ambang 0.80, kepala 2.90, 4 keping kaca (sambungan nipis 6.024 / 6.524 / 7.023).
Tidak dapat disemak: lampu dinding, kipas dan lampu gantung lanai (tampak tidak melukis elektrik); garis plinth tidak dilukis dalam M1005 (lihat D1008). Garis bumbung tampak ≈ 95 mm lebih rendah daripada keratan 1:50 (sudah diketahui, AUDIT §3 #5).

## M1005 — Elevation 2 (hlm 6, 1:100) · paparan: `e2_tindih.png` (zum `z_e2_l.png`, `z_e2_r.png`, `z_e2_tr.png`, PDF `p6_e2r.png`)
Pemetaan disahkan: `x = (x_pt − 269.76)/28.3465`, tanah y_pt 611.00. Semakan: muka dinding −0.072 / 15.075, tiang grid 7 16.129–16.277.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B5 | Bentuk bumbung di grid 6–7 (pembetulan kepada AUDIT §3 #4) | E2 melukis, di belakang limas, permukaan jubin setinggi rabung penuh hingga x = 17.0: garis datar z 6.151 (x 11.303→17.001) dan 6.265 (x 11.1→17.001), garis tegak 16.853 (z 3.552–6.151) dan 17.001 (z 3.552–6.265). D1008 hlm 23 (tampak panjang kiri-atas) sama: poligon bumbung EC04A (134.9,159.8)–(268.1,82.9)–(639.5,82.9)–(639.5,159.8) pt → rabung x 3.90→17.00 pada z 6.265 | Limas + gable rendah (`RF.gx` 17.0, puncak gable gh = 5.234); AUDIT §3 #4 menyenaraikan "E1, **E2**, M1004: limas + gable rendah" | bentuk | PERCANGGAHAN LUKISAN (nilai dalam AUDIT §3 #4 salah: E2 berada di pihak E4 & A-A, bukan di pihak E1/M1004) | tinggi | `p6_e2r.png`, `z_e2_tr.png` |
| B6 | Paip udara VP1/VP2/VP3 — jarak dari dinding & aras atas | Tampak E1–E4: paip lurus Ø≈100, pusat 75 mm dari muka dinding (E2 VP3 x −0.148; E3 VP1/2 y −0.1525; E4 VP3 −0.1505); atas paip 4.644, atas kowl 4.712. D5001 (1:10): paip bawah pusat 75 mm dari muka dinding, bengkok-S dalam cucur, paip atas pusat 253 mm dari muka dinding, "600" dari bumbung → atas kowl ≈ +4.51 | `VPIPE` x/y = −0.13 (pusat 55 mm dari muka dinding), silinder lurus; atas = roofTop + 0.6 = 4.633 (`adegan.json` VP z 0–4.633) | pusat 20; atas −79 (lawan tampak) / +123 (lawan D5001) | MODEL SALAH (kecil) + PERCANGGAHAN LUKISAN BAHARU (D5001 offset & 600 lawan M1005 lurus & ≈ 720–785 di atas bumbung) | sederhana | `p6_vp1.png`, `p47b.png` |

Disemak dan SEPADAN (≤ 10 mm): W1 Bilik 4 0.902–2.104; W1 Bilik 3 3.903–5.101; W3 BA2 6.227–6.977 (ambang 1.698, kepala 2.599, transom 2.125–2.176); W1 Bilik 2 7.654–8.852; W3 BA1 9.377–10.126; W1 Bilik 1 11.629–12.827; semua W1 ambang 0.80 / kepala 2.90 / transom 2.599–2.625; VP2 pusat 6.003, VP1 pusat 9.3005 (kedudukan sepanjang dinding); tiang grid 7; apron 0.051, tepi −0.673 / 16.878; hujung cucur −0.796 / 15.803; fascia −0.724 / 15.727; rabung dari x 3.903 hingga 11.10 (model 3.9 / 11.1); hujung gable 17.001.
Tidak dapat disemak: unit luar A/C tidak dilukis dalam M1005; kelubung W2 tidak dilukis dari sisi (AUDIT §3 #16).

## M1005 — Elevation 3 (hlm 7, 1:100) · paparan: `e3_tindih.png` (zum `z_e3_a.png`, `z_e3_b.png`, PDF `p7_e3l.png`)
Pemetaan disahkan: `y = 7.8 − (x_pt − 636.60)/28.3465`, tanah y_pt 302.12. Semakan: grid A/B/C pada 636.60 / 747.15 / 857.70 pt; muka dinding grid C −0.074; tiang yard 7.724–7.872.

Tiada dapatan baharu.
Disemak dan SEPADAN (≤ 10 mm kecuali dinyatakan): W4 3.973–5.023 × z 2.146–2.599 (model 3.975–5.025, 2.15–2.60), 2 panel; bukaan yard 5.175–7.724, bawah rasuk 3.349; pintu D1 (dilabel "D3", AUDIT §3 #19) bingkai 5.175–6.073, daun 5.222–6.022, kepala 2.599; tiang yard 150; VP3 pusat y 3.899 (model 3.9); pagar yard: rel atas 1.325–1.346, rel bawah 0.55–0.571, tiang 5.247 / 5.848 / 6.450 / 7.051 / 7.648 (model 5.224 / 5.837 / 6.449 / 7.062 / 7.674 → ≤ 26 mm, model ikut D6001); lantai yard putus-putus ≈ 0.45 di belakang kerb 0.50; fascia −0.726 / 8.524; hujung cucur −0.802 / 8.60; apron 0.047, tepi −0.675 / 8.473; garis limas 30°.
Tidak dapat disemak: tangga yard tidak kelihatan dalam E3 (tersembunyi di belakang plinth).

## M1005 — Elevation 4 (hlm 7, 1:100) · paparan: `e4_tindih.png` (zum `z_e4_r.png`, PDF `p7_e4l.png`)
Pemetaan disahkan: `x = (857.76 − x_pt)/28.3465`, tanah y_pt 611.00. Semakan: grid 1…7 pada 857.76 / 806.74 / 713.19 / 619.65 / 509.10 / 432.56 / 398.55 pt; muka dinding −0.072; tiang 14.927–15.075 dan 16.125–16.277.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B-rail | Tiang pagar lanai grid A & balkoni (tampak lawan butiran) | Lanai grid A: tiang x 12.450, 13.051, 13.652, 14.249, 14.851 (@ ≈ 600). Balkoni: tiang 5.127, 5.550, 6.151, 6.752, 7.349, 7.950, 8.378 (@ ≈ 600); rel tangan 5.076–8.424. (E1 lanai grid 6: 5.973 / 6.574 / 7.175; A-A sisi tangga: 13.951 / 14.55 + hujung 13.50 dan 15.00) | `RAILS`: lanai grid A 12.75 / 13.65 / 14.55; balkoni 5.4 / 6.3 / 7.2 / 8.1; grid 6 5.7 / 6.6 / 7.5; sisi tangga 13.65 / 14.55 (D6002–D6004, @ 900) | hingga ≈ 300 | *PERCANGGAHAN LUKISAN BAHARU jika D6002–D6004 mengesahkan @ 900 — semakan di bawah* | tinggi (ukuran tampak) | `e4_tindih.png` |

Disemak dan SEPADAN (≤ 10 mm): bukaan tangga yard 0.076–0.978 ("900"), 3 naik pada 0.182 / 0.317 / 0.449 (AUDIT §3 #3); W5 1.875–5.025, 4 panel (mullion 2.675 / 3.450 / 4.225), tinggi 601 (aras ambang E4 0.897 dari FFL — sudah diketahui, README; A-A dan D9004 menyokong 1 000); papak balkoni 5.025–8.475 ("3 450"), z 0.347–0.50 ("150"); kanopi 5.025–8.475 × z 2.90–2.997; GD1 5.402–8.103 × 0.50–2.90, transom 2.599, 4 panel (6.10 / 6.752 / 7.40); muka dinding ceruk 5.177 / 8.327; W2 8.852–9.301 dan 11.40–11.849 (0.80–2.90, transom 2.599–2.625); bukaan lanai 12.374–14.927 ("2 550"), bawah rasuk 3.349; rel 1.325–1.35 ("850"); apron 0.051, tepi −0.673 / 16.874; cucur 3.425 / 3.552; VP3 pusat −0.1505 (model −0.13).
Tidak dapat disemak: rabung penuh hingga x 17.0 (AUDIT §3 #4, lihat B5).

## D1007 — Jadual bahan & kemasan luar (hlm 22) · paparan: `p22.png`
| # | Elemen | Lukisan | Model | Beza | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B7 | INFO.COL "Binaan" | Tiang teres/lanai/yard dilukis 150 × 150 (E1: 3.823–3.975; E2: 16.129–16.277; E4: 14.927–15.075) | `INFO.COL`: 'Konkrit bertetulang 200 × 200 mm' (geometri `COLS` sendiri 150 × 150) | 50 | MAKLUMAT INFO SALAH | tinggi | `z_e1_a.png` |
| B8 | Skop EC02 | D1007: "Feature columns as indicated"; D1008 melorek EC02 hanya pada 2 tiang grid 7 + 3 rasuk teres; tiang lanai grid 6/A dan rasuk lanai = EC01 | Bahan model betul (`colMat`: x > 15.5 → EC02); tetapi `WARNA` EC02 = 'Tiang & rasuk lanai/teres' dan `INFO.COL` 'Lanai & teres: EC02' | teks | MAKLUMAT INFO SALAH | tinggi | `p23.png` |
| B9 | Nama tampak gable | D1007 EC05A: "Entrance gable, Elevation 2"; D1008 menamakan tampak gable "ELEVATION 2" dan tampak panjang (4 × W1) "ELEVATION 1" | M1005 hlm 6: tampak gable = "ELEVATION 1", tampak panjang = "ELEVATION 2"; `INFO.GABLE.ref` 'M1005 (E1)' (betul ikut M1005) | label | PERCANGGAHAN LUKISAN BAHARU (label E1/E2 bertukar antara M1005 dan D1007/D1008) | tinggi | `p23.png` |
| B10 | Tebal fascia | D1007 EC04B: "PRIMAplank Klassik Smooth fibre cement board, 7.5 mm proposed; width to roof detail"; D5001 (1:10) dan D9004 (1:25) melukis fascia 25 × 200 | `INFO.ROOF` 'Fascia: EC04B PRIMAplank 25 × 200 mm' | 17.5 | PERCANGGAHAN LUKISAN BAHARU (7.5 mm lawan 25 mm dilukis) — *teks D5001 belum dibaca* | sederhana | `p47a.png` |

Disemak dan SEPADAN: EC01 Weatherbond Quartz putih pudar hangat; EC03 plinth kelabu sederhana; EC04A Monier Elabana Ebony; EC05A PRIMAplank Klassik Woodgrain 7.5 × 230 × 3660 mendatar, Natural Teak Brown; EC05B kemasan kayu jati semula jadi; EC06 aluminium salutan serbuk hitam matte + pagar keluli; EC07 PRIMAflex 6 mm, Angelic Frost NP 1002 (cucur & siling lanai) — sepadan dengan `WARNA` dan `INFO` (WALL, PLINTH, ROOF, GABLE, RAIL, SOFFIT, D1).

## D1008 — Tampak berwarna (hlm 23, 1:100) · paparan: `p23.png`
Pemetaan disahkan: 28.3465 pt/m. Baris atas: FFL y_pt 246.3, tanah 260.5, atas rasuk 152.8; baris bawah: FFL 488.8, tanah 503.0. Tampak panjang kiri-atas `x = (x_pt − 157.5)/28.3465`; tampak gable kanan-atas `y = (x_pt − 698.9)/28.3465`; E3 `y = 7.875 − (x_pt − 155.4)/28.3465`; E4 `x = (920.07 − x_pt)/28.3465`. Semakan: lebar dinding 155.4→584.9 pt = 15.15 m; VP2/VP1 memutus jalur plinth pada x 5.955–6.05 dan 9.25–9.35.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B11 | Aras atas plinth EC03 (garis putus warna EC03/EC01) | Keempat-empat tampak: segi empat EC03 (#8c8983) y_pt 246.3–259.0 (atas) / 488.8–501.7 (bawah) → z 0.05 → **0.50 (FFL)**; EC01 bermula tepat pada garis FFL | `model.js` baris 63: plinth 0.05–**0.44**; dinding EC01 bermula pada `BASE` 0.45 (`INFO.PLINTH` sendiri menulis "ke FFL") | 50–60 | MODEL SALAH (kecil) | tinggi | `p23.png` |

Disemak dan SEPADAN: EC02 (#b2a89a) = tiang grid 7/B dan 7/A (z 0.05–3.35), rasuk hadapan teres grid 7 (y 3.828–7.878, z 3.349–3.80), jalur rasuk sisi grid A (x 15.075–16.27) — sama dengan `colMat`; tiang lanai grid 6/A, tiang yard dan rasuk lanai/yard = EC01 (sama); kanopi balkoni EC03 (x 5.026–8.476, z 2.895–2.997; model `M.plinth`); segi tiga gable EC05A tapak y 3.828–7.878 pada z 3.80, puncak y 5.853 (model 3.825–7.875, puncak 5.85); daun MD1 EC05B 4.325–5.228 × 0.526–2.85; daun D1 yard EC05B 5.226–6.026 × 0.52–2.545 (model `M.door` untuk MD1 & D1); bumbung EC04A #454846, fascia/bingkai/pagar/VP #27292a, kaca #a9bec3; pier W6 200 / 150 (lihat B1).
Tidak dapat disemak: coping EPS lanai (model EC01, z 0.40–0.50) tidak dilukis dalam D1008 (jalur bawah FFL semuanya EC03); warna sisi dalam yard/lanai.

## D5001 — Butiran bumbung (hlm 47, 1:10) · paparan: `p47.png`, `p47a.png`, `p47b.png`
Pemetaan disahkan: 0.283465 pt/mm; butiran cucur: muka luar dinding x_pt 294.96, atas rasuk y_pt 318.20 (= +3.80), bawah rasuk 445.76 (450 dalam). Butiran VP: muka dinding 658.56, atas rasuk 472.28.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B12 | Aras fascia | D5001: fascia 25 × 200, bawah +3.425, atas +3.625 (175 dan 375 di bawah atas rasuk). D9004 (1:25): x 625–649 dari dinding, z 3.424–3.624. Tampak E1–E4: garis bawah fascia 3.425. A-A: sofit bermula 3.425 | `model.js` baris 308–309: atas = ROOFHE + 0.0233 = +3.670, bawah +3.470 (`RF.fasciaH` 0.2) | 45 (model tinggi) | MODEL SALAH (kecil) | tinggi (3 lembaran setuju) | `p47a.png` |
| B13 | Sofit condong cucur | D5001: bawah sofit dari bawah fascia (+3.425) naik 30° ke muka dinding pada +3.786; D9004: (625, 3.424) → (0, 3.785); A-A: (−0.698, 3.425) → (−0.074, 3.785) | Satah sofit = atas jubin − `RF.depth` 0.22 → +3.845 pada muka dinding, +3.484 pada fascia | 60 (model tinggi; kedalaman binaan dilukis ≈ 280, bukan 220) | MODEL SALAH (kecil) | tinggi | `p47a.png` |

Disemak dan SEPADAN: unjuran jubin "725" (89.4 → 294.96 pt = 725 mm); muka luar fascia 649–650 mm dari dinding; rasuk 150 × 450, atas +3.80; cerun 30°; aras atas jubin di hujung ≈ +3.651–3.657 (model `ROOFHE` 3.6465).
*Belum:* lurah "375", penutup rabung, teks nota.

## D9004 — Peruntukan A/C (hlm 65, 1:25) · paparan: `p65.png`, `p65_s1.png`
Pemetaan disahkan: 113.386 pt/m; FFL y_pt 595.52; siling 272.5 (= FFL + 2.849); muka luar dinding Section 1 x_pt 156.4 (dinding 156.4–173.4 = 150 mm).

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| B14 | Kotak sambungan A/C (EF19), aras | Kotak 150 × 150: y_pt 289.4–306.4 → FFL + 2.55 (bawah) hingga FFL + 2.70 (atas, rata dengan atas unit dalam); garis dimensi "2 550" berakhir pada tepi BAWAH kotak | `TITIK` h = 2.55 dengan `plat()` berpusat → z 2.975–3.125 dari tanah = FFL + 2.475–2.625 (`adegan.json` TITIKAC); `INFO.TITIKAC` 'Pusat 2550 mm dari FFL' | 75 (model rendah) | MODEL SALAH (kecil) + MAKLUMAT INFO SALAH | sederhana–tinggi | `p65_s1.png` |

Disemak dan SEPADAN (≤ 5 mm): unit luar 300 dalam × 600 tinggi, celah 150 dari muka dinding (139.3 → 156.4 pt), z FFL + 2.149 → 2.749 = +2.649 → +3.249 (model 2.65 → 3.25), pendakap di bawah; unit dalam 900 panjang (Section 1 & 3), 200 tebal (Section 2), FFL + 2.399 → 2.70, 150 di bawah siling (model FFL + 2.4 → 2.7, tebal 200); dinding 150; rasuk 3.349–3.799; apron +0.05, 600 dari muka dinding; longkang 300 (600–900 dari dinding); sarung Ø75, kondensat ke longkang (teks INFO.AC sepadan).
Tidak dapat disemak: kedudukan pelan unit (D9003, kumpulan lain).

## M1006 — Keratan A-A (hlm 8, 1:50) · paparan: `sAA_tindih.png` (zum `z_sAA_a.png`, `z_sAA_b.png`, PDF `p8_ba3.png`)
Pemetaan disahkan: `x = (x_pt − 120.48)/56.693`, tanah y_pt 559.40 (FFL 531.05, atas rasuk 343.97). Semakan: dinding grid 1 −0.074 / 0.076; rasuk 3.349–3.799; lantai 0.50.

*Dapatan sedang disemak silang (GD2, pagar sisi tangga) — lihat kemas kini di bawah.*
Disemak dan SEPADAN (≤ 10 mm): lantai 0.50 (x 2.195–12.376), papak 150 (sofit 0.349); lantai lanai 0.449; lantai basah BA3 0.449 dan pelantar tandas cangkung 0.525 (x 0.10–0.88; model SQ 0.075–0.90, z 0.45–0.525); siling 3.349 (dapur, makan, tamu, lanai, teres), siling BA3 2.849; W4 dalam keratan ambang 2.148; D3 kepala 2.599; MD1 0.50–2.90; W5 di belakang 1.875–5.025 × 1.499–2.10 (ambang 1 000 dari FFL — sama dengan model); GD1 5.402–8.10 × 0.50–2.90; W2 8.852–9.301, 11.40–11.851; kabinet atas dapur z 2.19–3.10 (model FFL + 1.69 → 2.60), kaunter 1.374–1.399 (model FFL + 0.86 → 0.90); naik tangga lanai pada x 13.576 / 13.877 / 14.175 (model 13.575 / 13.875 / 14.175; bilangan naik AUDIT §3 #3); rel pagar 1.325–1.348, rel bawah 0.55–0.574; rasuk grid 6 dan 7 150 × 450; sofit cucur (lihat B13).
Tidak dapat disemak: kekuda bumbung (tidak dimodelkan, AUDIT §4); kipas ruang makan / lanai (AUDIT §3 #6); rabung penuh ke x 17.0 (AUDIT §3 #4).
