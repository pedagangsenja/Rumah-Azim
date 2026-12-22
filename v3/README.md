# Banglo Azim 3D — v2 (set lukisan tender DEC2026)

Model 3D kedua, dibina daripada set lukisan tender AZR DEC2026 (M1001–M1008, D1001–D9004). Model v1 di akar repo tidak diubah; halaman ini berada dalam `v2/` dan mempunyai pautan ke v1.

- Buka: `v2/index.html` (GitHub Pages: `…/Rumah-Azim/v2/`).
- Semakan data: `node v2/alat/semak_data.js` (juga dijalankan oleh GitHub Actions).
- **Galeri** (butang di blok tajuk): 9 render Blender Cycles v2 (5 luar, 4 dalam) dalam `render/`, lakaran kecil dalam `render/kecil/`. Lawatan 360° belum ada dalam v2. Lihat bahagian *Render*.
- Hanya kemasan arkitek (D1007, D1009). Butang gaya Tropika / Japandi / Bali tiada dalam v2.

## Perubahan berbanding v1

- **W1** kini 1200 × 2100 mm: 2 daun casement 600 + 600 dan panel kaca tetap atas 300 mm (D3002). W1 berada di tengah Bilik 4 dan Bilik 3, 375/375 mm dalam Bilik 2, dan 600 mm dari dinding Bilik Air 1 dalam Bilik 1 (M1003, keratan B-B). Pusat W3 juga beralih sedikit (6.600 dan 9.750 m).
- **W2 Bilik 1**: 1050 / 300 / 300 mm dari muka luar grid C.
- **Warna luar D1007**: EC01 dinding #E6E1D5, EC02 tiang & rasuk lanai/teres #B2A89A, EC03 plinth #8C8983, EC04A bumbung Ebony #454846, EC04B fascia #27292A, EC05A gable PRIMAplank woodgrain #96704F, EC05B pintu kayu luar #96704F, EC06 bingkai & pagar hitam matte #27292A, EC07 sofit #F5F2E9. Dalaman: WF01 (D1009).
- **MD1**: daun penuh 2400 mm dengan pemegang tarik tetap di kedua-dua belah (D3001).
- **Siling D4002**: CF01 Knauf 9.5 mm, CF02 MR, CF03 pelmet/cove, CF04 PRIMAflex 6 mm. Maklumat siling dikemas kini.
- **Pelmet LED (D4001)**: ruang tamu hanya di W6; ruang makan di GD1; Bilik 1 di W1 dan W2; cove Bilik Air 1 di kedua-dua dinding panjang.
- **Elektrik (D9001)**: downlight, lampu siling (6 titik di Bilik 3 & 4), 7 kipas (tiada kipas di ruang makan), trek lampu di ruang tamu, ruang makan dan Bilik 1 dengan spotlight, floodlight, linear spotlight dan 4 lampu gantung, lampu gantung pintu masuk, lampu dinding luar, lampu anak tangga. DB dipindah ke dinding grid B dalam ruang tamu, 1800 mm dari FFL.
- **AC (D9003, D9004)**: 7 unit dalam (dapur, ruang makan, ruang tamu, Bilik 1–4) 150 mm di bawah siling; 7 unit luar atas pendakap, 2600 mm dari tanah.
- **Kerja luar (M1007, M1008)**: laluan screed 1050 mm dan 1350 mm ke anjung kereta sedia ada, papak turapan pratuang 2700 × 6000 mm di luar grid 7, IST Ø1500 dan lubang serapan Ø1200 baharu, IC 1–5, sump dengan paip lepasan air ribut, 3 pili luar OWT, papak asas bersama tangki air dan kebuk pam (masa depan), garisan anjakan 6100 / 3050 mm, anjung kereta sedia ada (konteks).
- **Perabot (M1004)**: Bilik 1 disusun semula (katil di dinding grid B, almari di laluan masuk, almari terbuka + kaunter solek + kabinet laci rendah + TV di dinding grid C); meja lanai 600 × 600 diputar 45° dengan 4 kerusi bulat; kabinet atas dapur tidak di atas peti sejuk (unit AC dalam di situ). Lihat bahagian *Perabot* di bawah.

Tidak berubah: grid, susun atur dan luas bilik (M1003), dinding, pintu D1/D2/D3/GD1/GD2, W2 ruang tamu, W3–W6, bumbung, aras, tangga, pagar, kemasan lantai dan sanitari (D1001, D2001).

## Perabot

- **Ukuran pelan**: setiap perabot (47 unit dalam `PERABOT`, `js/data.js`) dan kaunter dapur (`DAPUR`) diukur terus daripada vektor M1004 pada skala 1:100. Ketepatan ±5 mm (lebar garisan 0.12 pt ≈ 4 mm). Kotak sempadan setiap perabot dalam model sama dengan ukuran ini (disemak dalam pelayar: beza 0 mm).
- **Tinggi daripada keratan (M1006)**: katil (kepala 1076, tilam ≈550, dasar 300) dan meja sisi 500 (B-B); almari Bilik 4 2551 dengan plint 100 (1-1); almari terbuka 2810, kaunter solek dan kabinet laci 820 (B-B); kabinet rendah Bilik 3 860 dan TV 42" (1-2); sofa (sandaran 716, lengan 481, tempat duduk 375, kaki 110), meja makan 800 dan kerusi makan (430 / 980), meja lanai 743 dan kerusi lanai (≈360 / ≈880), TV 80" (A-A).
- **Tinggi anggaran** (tidak dilukis dalam keratan): meja tulis 750, kerusi berlengan 800, konsol 750, kabinet TV ruang tamu 450, lampu meja sisi ≈900, almari selain Bilik 4 (dianggap 2551), panel 150 Bilik 1 (hingga siling). Butiran dalaman almari dan bentuk perabot ialah gambaran sahaja.
- **Model 3D Blender**: 17 jenis perabot (23 fail GLB dalam `model/perabot/`, ≈1.3 MB) dibina dalam Blender oleh `alat/perabot/bina.py` pada ukuran tepat: kotak pelan M1004 dan tinggi keratan M1006 di atas. Butiran (saluran kepala katil, kusyen, selimut, laci, pemegang rata, bilah kerusi lanai) ialah anggaran. Nama fail = jenis dan saiz wakil (cth. `almari-601x2849`); saiz yang berbeza ≤10 mm berkongsi satu model dan diskalakan tepat dalam `model.js`, tinggi tidak diubah. Bahan ikut warna M (`js/core.js`). Butang **Perabot terperinci** (tab Lapisan) menukar ke bentuk ringkas; jika GLB gagal dimuat, bentuk ringkas kekal. Jana semula: `node alat/perabot/senarai.js > senarai.json` kemudian `python alat/perabot/bina.py senarai.json` (pakej `bpy`, Blender 4.2+).
- **Semakan automatik** (`alat/semak_data.js`): bilangan perabot, setiap perabot dalam biliknya, tidak menembusi dinding, tiada pertindihan 3D selain yang dilukis (kerusi di bawah meja/kaunter, kerusi lanai di tepi meja), fail GLB wujud serta sah, dan saiz dalam nama GLB sepadan dengan kotak pelan (≤10 mm).

## Render

- Dijana daripada model web v2 yang sama: `alat/render/eksport.js` (GLB adegan three.js, termasuk perabot Blender) → `alat/render/adegan.py` (adegan Cycles: bahan prosedural, rumput & daun, langit, lampu, kamera) → `alat/render/render.py <syot>` (Blender sebagai modul Python `bpy`). Disalin daripada `alat/render/` v1 dan disesuaikan: tiada gaya/langsir, rumput hanya pada laman rumput sebenar, kamera v2.
- Pegun 1600 × 900, matahari Kangar 23 Okt 2026 pada masa dalam kapsyen. Senarai & kapsyen: `RENDERS` dalam `js/data.js`; `alat/semak_data.js` memastikan setiap imej wujud.
- Jika geometri atau perabot berubah, jana semula: `THREE_PKG=<pakej three@0.128.0> node alat/render/eksport.js`, `python alat/render/adegan.py`, `python alat/render/render.py luar_jalan,luar_pagi,...`, kemudian salin `alat/render/out/*.jpg` ke `render/` dan buat lakaran kecil 320 × 180 dalam `render/kecil/`.
- Tekstur bahan (lepa, kayu, kain, rumput), perabot lepas dan landskap ialah ilustrasi; ukuran dan warna ikut lukisan.

## Perkara yang perlu disahkan

1. **MD1**: jadual D3001 dan E1 tulis 1000 × 2400, tetapi pelan kunci D3001 tulis 0900. Model guna 1000.
2. **W1 Bilik 1**: E2 tulis 1275; jadual 1200. Model guna 1200.
3. **D3**: pelan 750, jadual 900 (sama seperti v1).
4. **W6**: nota tulis 3 panel sama; lukisan tunjuk 4. Model guna 4.
5. **Pagar**: nota 900 mm, lukisan 850 mm; nota tulis "horizontal bar" tetapi butiran tunjuk bar isian menegak. Model guna bar menegak.
6. **W5**: E4 tunjuk ambang 900; jadual dan keratan 1000. Model guna 1000.
7. **W2 ruang tamu**: rantai dimensi W2 menjumlah 4275 mm untuk dinding 3900 mm. Model kekalkan kedudukan v1.
8. Label lukisan: E3 label D1 sebagai D3; keratan 1-3 label W6 sebagai W1; nombor elevation D1008 berbeza daripada M1005.
9. **Lampu dinding luar grid 1** (2100 mm dari FFL, D9001) bertindih dengan unit AC luar Bilik 4 (2600–3200 mm dari tanah, D9003/D9004).
10. **Warna dalam WF01** tiada kod warna; model guna warna EC01. Warna pintu D2 tidak dinyatakan; model kekalkan warna v1.
11. Kedudukan lampu yang tiada dimensi bertulis (trek, spotlight, lampu anak tangga, sebahagian downlight) diukur pada skala 1:50 (≈). Lukisan tulis lampu anak tangga "50 mm dari FFL"; model letak pada muka sisi anak tangga.
12. Saiz unit AC ialah anggaran; kedudukan daripada D9003 (1:50).
13. Panjang laluan ("VARIES"), aras laluan, saiz modul papak turapan (≈540 mm), anjung kereta sedia ada, titik lepasan air ribut dan aras invert sump: semua anggaran daripada M1007/M1008 dan perlu disahkan di tapak.
14. Garisan anjakan dilukis daripada sempadan M1001; garisan 6100 dalam M1008 berbeza ≈0.3 m.
15. Datum ±0.00 diandaikan (M1007); teres dan papak turapan +50 mm.
16. Almari gelangsar Bilik 1 (M1004) merentas laluan masuk dari dinding Bilik Air 1; sahkan susun atur.
17. Tidak dimodelkan: perangkap lantai balkoni, titik pemanas air (W/H), soket dan suis.
18. **TV Bilik 3**: keratan 1-2 tulis 42" (965 × 559 mm) tetapi pelan M1004 melukis blok TV 1500 mm; keratan juga tunjuk kabinet ≈1840 mm berbanding 2502 mm dalam pelan. Model guna pelan untuk kabinet dan keratan untuk TV.
19. **TV Bilik 1**: saiz tidak dinyatakan. Model guna lebar blok pelan 1500 mm (≈68") di atas kabinet laci; tinggi anggaran.
20. **Kerusi lanai**: pelan lukis kerusi bulat Ø650; keratan A-A tunjuk kerusi berkaki halus dengan sandaran berbilah. Model gabungkan kedua-duanya (tapak bulat Ø650, sandaran berbilah).
21. **Meja makan** setinggi 800 mm dalam keratan A-A (biasanya 750 mm). Model ikut keratan.
22. Perabot lepas (katil, meja, kerusi, sofa) ialah susun atur indikatif M1004 dan di luar skop tender; saiz sebenar ikut pembelian pemilik.
