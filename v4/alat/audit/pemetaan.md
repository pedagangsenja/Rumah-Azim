# Petunjuk pemetaan halaman PDF → koordinat model (daripada ukuran terdahulu; SAHKAN semula pada garis grid / dimensi sebelum guna)

Pemetaan koordinat: sama dengan M1002. x_pelan = (x_hlm − 303.96)/28.3465, y_pelan = (495.08 − y_hlm)/28.3465
--
Pemetaan koordinat: x_pelan = (x_hlm − 303.96)/28.3465, y_pelan = (495.08 − y_hlm)/28.3465.
--
Pemetaan koordinat (pelan ROOM AREA, diputar): x_pelan = (y_hlm − 127.28)/28.3465, y_pelan = (x_hlm − 159.84)/28.3465
--
Pemetaan koordinat: pelan perabot x_pelan = (y_hlm − 123.32)/28.3465, y_pelan = (x_hlm − 677.28)/28.3465 (grid C x_hlm 677.28, B 787.80, A 898.32).
Penanda keratan dilukis pada **M1002 (hlm 3)**, bukan M1003. Pemetaan M1002: grid 1 pada x_pt 303.96, grid 6 pada 729.12, grid C pada y_pt 495.08, grid A pada 274.04 (28.3465 pt/m) → `x = (x_pt − 303.96)/28.3465`, `y = (495.08 − y_pt)/28.3465`.
--
Pemetaan: 28.3465 pt/m. **E1**: grid C x_pt 682.68, B 793.20, A 903.72 → `y = (x_pt − 682.68)/28.3465`; aras: tanah y_pt 302.12, FFL 287.96, rasuk bumbung 194.48, garis "rabung" 124.52. **E2**: grid 1 x_pt 269.76 … grid 7 729.00 → `x = (x_pt − 269.76)/28.3465`; tanah y_pt 611.00, FFL 596.84, rasuk 503.36, "rabung" 433.40.
--
Pemetaan: **E3**: grid A x_pt 636.60, B 747.12, C 857.76 → `y = 7.8 − (x_pt − 636.60)/28.3465`; tanah y_pt 302.12. **E4**: grid 7 x_pt 398.52, 6 432.48, 5 509.04, 4 619.68, 3 713.16, 2 806.76, 1 857.76 → `x = (857.76 − x_pt)/28.3465`; tanah y_pt 611.00.
--
Pemetaan (semua 6 halaman): 56.693 pt/m; garis aras: tanah y_pt **559.40**, FFL 531.08, rasuk bumbung 344.00, "approx roof ridge max height" 196.64 (= 6.399 m) → `z = (559.40 − y_pt)/56.693`.
--
Pemetaan: sama seperti M1002 (grid 1 x_pt 303.96, grid C y_pt 495.08, 28.3465 pt/m).
--
Pemetaan: grid 1 x_pt 305.52, grid 6 872.40; grid A y_pt 267.92, B 415.40, C 562.76 (37.795 pt/m) → `x = (x_pt − 305.52)/37.795`, `y = (562.76 − y_pt)/37.795`.
Pemetaan koordinat: tiada (jadual). Jadual pada x 220–1165, y 70–690 pt; lajur IMAGES x 1036–1152.
--
Pemetaan koordinat (1:25 = 113.386 pt/m; sahkan: jarak sendi 34.0 pt = 300 mm, 68.0 pt = 600 mm):
--
Pemetaan koordinat: 113.386 pt/m. Pelan muka siap x_hlm 116.2→297.6 (1600), y_hlm 142.8→256.2 (1000). **y_model = 0.100 + (x_hlm − 116.2)/113.386; x_model = 6.100 + (y_hlm − 142.8)/113.386.** W1 (atas) = dinding x 6.0 (pancuran), W2 (kiri) = grid C (tingkap W3, WC), W3 (bawah) = dinding x 7.2 (sinki), W4 (kanan) = dinding y 1.8 (pintu). Elevation: lantai basah 641.6, siling 369.6.
--
Pemetaan koordinat: 113.386 pt/m. Pelan muka siap x_hlm 116.2→229.6 (1000), y_hlm 142.8→324.2 (1600). **y_model = 4.000 + (x_hlm − 116.2)/113.386; x_model = 0.100 + (y_hlm − 142.8)/113.386.** W1 (atas) = grid 1 (tingkap W4), W2 (kiri) = dinding y 3.9, W3 (bawah) = dinding x 1.8 (pintu), W4 (kanan) = dinding y 5.1. Elevation: lantai basah 641.6, pelantar 633.1, siling 369.6.
--
Pemetaan koordinat: 37.795 pt/m. **x_model = (x_hlm − 194.35)/37.795; y_model = (610.13 − y_hlm)/37.795.** Semakan: muka dalam grid 1 = 197.2, dinding Bilik 4/3 = 304.9–310.6 (pusat 307.75 → x 3.000); bilik tidur y_hlm 465.6→607.3 = 3.749 m.
--
Pemetaan koordinat: 56.693 pt/m. **x_model = (x_hlm − 136.95)/56.693; y_model = (567.75 − y_hlm)/56.693.** Semakan: Bilik 4 muka dalam x_hlm 141.2→302.9 (2.852 m), y_hlm 351.0→563.5 (3.748 m); dinding 8.5 pt = 150 mm.
--
Pemetaan koordinat: tiada. Petak warna lajur COLOUR pada x 1069.6→1151.6; warna isian dibaca daripada vektor (`isi.py 22 …`).
--
Pemetaan koordinat: 28.3465 pt/m. Aras: baris atas tanah 0.00 = y_hlm 260.5, FFL 246.3, rasuk bumbung 152.8; baris bawah tanah 503.1, FFL 488.8; h = (y0 − y)/28.3465.
--
Pemetaan koordinat: sama seperti D1005. **x_model = (x_hlm − 194.35)/37.795; y_model = (610.13 − y_hlm)/37.795.**
Pemetaan koordinat: tiada (jadual). Teks dibaca daripada imej `p25L.png`, `p25R.png`, `p26L.png`, `p26R.png`; matriks kuantiti/lokasi di hlm 26.
--
Pemetaan koordinat (pelan, 113.386 pt/m): `y_model = (px − 395.04)/113.386`, `x_model = 9.3 + (py − 161.72)/113.386`. Garis grid: menegak px 395.04 (grid C, y=0) dan 599.16 (y=1.8); mendatar py 161.72 (x=9.3) dan 348.80 (x=10.95). Muka kemasan: px 406.44 / 587.88, py 173.00 / 337.28.
--
Pemetaan: menegak 113.386 pt/m; lantai bilik air py 551.72; FFL rumah py 546.02 (50 lebih tinggi). A-A: garis grid px 130.68 / 334.80.
--
Pemetaan (pelan): `y_model = (px − 203.64)/113.386`, `x_model = 6.0 + (py − 219.92)/113.386`.
--
Pemetaan (pelan): `y_model = 3.9 + (px − 292.56)/113.386`, `x_model = (py − 271.64)/113.386` (dinding atas = grid 1 dengan W4).
--
Pemetaan (37.795 pt/m): `x = (px − 194.34)/37.795`, `y = (506.12 − py)/37.795`. Tiang: px 194.34, 262.38, 307.74, 387.06, 421.08, 466.44, 511.80, 545.82, 568.50, 608.16, 659.16, 761.22, 806.58; baris py 211.34 (A), 358.70 (B), 506.12 (C).
--
Pemetaan: 566.93 pt/m (disahkan dengan `ticks.py`).
--
Pemetaan (D2011 **dan** D2012): `x = (px − 305.46)/37.795`, `y = (506.66 − py)/37.795`.
--
Pemetaan: sama seperti D2011.
Pemetaan koordinat:
--
Pemetaan koordinat: elevation 1:50; garis "GROUND FFL" baris atas y = 230.24, baris bawah y = 556.52. Pelan kunci sama seperti D3001
--
Pemetaan: 1:5 = 0.5669 pt/mm. Dimensi dibaca daripada teks dimensi.
--
Pemetaan: 1:5. Detail A (jamb): muka luar dinding x_hlm ≈315.2, muka dalam ≈400.4 (85.2 pt = 150).
--
Pemetaan: 1:5; keratan: pusat dinding x_hlm 192.96, muka lepa dalam 235.44, muka jubin 249.60.
--
Pemetaan: 1:5; muka luar dinding x_hlm 150.48, muka dalam 235.44 (84.96 pt = 150), pusat 192.96.
--
Pemetaan koordinat pelan siling: grid 1 y_hlm 121.28/125.48 (pusat 123.38); grid B x_hlm 358.20/362.52 (pusat 360.36) → grid C 249.81.
--
Pemetaan: 1:10 = 0.283465 pt/mm. Butiran cucur: muka luar dinding/rasuk x_hlm 294.96; atas rasuk bumbung RC y_hlm 318.20 (= +3.80 m);
Pemetaan koordinat: pelan/keratan memanjang sepanjang grid 1 (x = 0). Garisan grid pada x_pt 139.56 (y_pelan 5.1) dan 445.68 (y_pelan 7.8) → `y_pelan = 5.1 + (x_pt − 139.56)/113.386` (semak: 445.68 → 7.800). Keratan: 0.00 pada y_pt 588.44, GROUND FFL pada 531.68 → `aras = (588.44 − y_pt)/113.386` (semak: 531.68 → 0.5006).
--
Pemetaan koordinat (pelan diputar: kanan halaman = +y, bawah halaman = +x): grid B pada x_pt 103.80, grid A pada 546.00 → `y_pelan = 3.9 + (x_pt − 103.8)/113.386`; grid 5 pada y_pt 219.32, grid 6 pada 525.44 → `x_pelan = 12.3 + (y_pt − 219.32)/113.386`.
--
Pemetaan koordinat: Section A-A: grid 6 pada x_pt 784.20; muka rasuk 775.68 / 792.72 (±75 mm). Aras ikut teks dimensi.
--
Pemetaan koordinat (pelan diputar seperti D6002): tiang grid 3/A berpusat (x_pt 199.32, y_pt 181.88), tiang grid 4/A (199.32, 556.04) → jarak 374.16 pt = 3.300 m. `x_pelan = 5.1 + (y_pt − 181.88)/113.386`; `y_pelan = 7.8 + (x_pt − 199.32)/113.386`. Section A-A: Ground FFL y_pt 571.52, 0.00 pada 628.28. Elevation 1: 0.00 pada y_pt 303.32.
--
Pemetaan koordinat: butiran tipikal, tiada koordinat pelan.
--
Pemetaan koordinat: butiran tipikal di bawah daun pintu, tiada koordinat pelan.
--
Pemetaan koordinat: pelan N.T.S. berdimensi (0.48 px/mm pada 300 dpi); kedudukan sebenar disahkan pada D6001 (1:25) dan D9001 (1:50).
--
Pemetaan koordinat: N.T.S. berdimensi; kedudukan disahkan pada D6002 (1:25).
--
Pemetaan koordinat: tiada (butiran tipikal).
--
Pemetaan koordinat: tiada.
--
Pemetaan koordinat: isian tiang 150 × 150 (8.52 pt) berpusat pada x_pt 136.98 (grid 1), 307.08 (x 3.0), 426.18 (5.1), 613.26 (8.4), 834.30 (12.3), 987.42 (15.0), 1055.46 (16.2); y_pt 552.50 (grid C), 331.46 (3.9), 263.42 (5.1), 110.42 (7.8) → `x = (x_pt − 136.98)/56.693`, `y = (552.50 − y_pt)/56.693` (ralat ≤ 3 mm pada semua tiang).
--
Pemetaan koordinat: tiada (jadual).
--
Pemetaan koordinat: pelan asas sama dengan D9001 (isian tiang pada x_pt 136.98, y_pt 110.42/552.50 disahkan) → rumus D9001 dipakai.
--
Pemetaan koordinat (Section 1): Ground FFL pada y_pt 595.52; siling 272.48 → 2.849 m di atas FFL (teks "2 850"); 0.00 = 595.52 + 56.69 = 652.21 (teks "500"). `aras_FFL = (595.52 − y_pt)/113.386`.

- A-A (hlm 8): grid 1 x_pt 120.48 … grid 7 1038.96 → `x = (x_pt − 120.48)/56.693`.
- B-B (hlm 9): grid 6 x_pt 188.52, 5 341.64, 4 562.68, 3 749.88, 2 936.96, 1 1038.96 → `x = 15 − (x_pt − 188.52)/56.693`.
- 1-1, 1-2, 1-3 (hlm 10–12): grid A x_pt 417.96, B 639.00, C 860.16 → `y = 7.8 − (x_pt − 417.96)/56.693`.
- 2-1 (hlm 13): grid C x_pt 417.96, B 639.00, A 860.16 → `y = (x_pt − 417.96)/56.693`.

## Tambahan
Pemetaan koordinat:
- Elevation pintu 1:50 (56.693 pt/m). Garis lantai (FFL): baris atas y = 230.24, baris bawah y = 556.52. Tinggi AFL = (y_lantai − y)/56.693.
- Pelan kunci: walaupun ditulis "not to scale", ia dilukis tepat 1:100: dinding grid C x_hlm 868.44–872.64 (pusat 870.54),
  grid B pusat 981.06 (beza 110.52 pt = 3.900 m); grid 1 y_hlm 148.64–152.96 (pusat 150.80), grid 6 pusat 575.96.
  **x_pelan = (y_hlm − 150.80)/28.3465, y_pelan = (x_hlm − 870.54)/28.3465.** (Sama untuk pelan kunci D3002, hlm 39.)
Pemetaan koordinat (1:25 = 113.386 pt/m; sahkan: jarak sendi 34.0 pt = 300 mm, 68.0 pt = 600 mm):
- Pelan dilukis pada **muka siap jubin**: x_hlm 116.2→297.6 (181.4 pt = 1600 mm) dan y_hlm 155.0→319.4 (164.4 pt = 1450 mm). Bilik v2 = 1650 × 1500 antara muka dinding, jadi 25 mm kemasan setiap sisi.
- Orientasi sama seperti M1004: atas halaman = x kecil. **y_model = 0.100 + (x_hlm − 116.2)/113.386; x_model = 9.400 + (y_hlm − 155.0)/113.386.** W1 (atas) = dinding x 9.3 (pancuran); W2 (kiri) = grid C (tingkap W3); W3 (bawah) = dinding x 10.95 (pintu D3); W4 (kanan) = dinding y 1.8.
- Elevation: lantai basah pada y_hlm 644.5, siling 372.3; tinggi = (644.5 − y)/113.386.
