# Banglo Azim 3D — v3 (set tender DEC2026, diaudit halaman demi halaman)

Model 3D ketiga. Dibina daripada set lukisan tender AZR DEC2026 yang sama dengan v2 (M1001–M1008, D1001–D9004), tetapi setiap satu daripada 65 halaman disemak semula dengan ukuran vektor dan semua perbezaan dibetulkan. v1 (akar repo) dan v2 (`v2/`) tidak diubah.

- Buka: `v3/index.html` (GitHub Pages: `…/Rumah-Azim/v3/`).
- Senarai penuh dapatan audit dan percanggahan lukisan: [`AUDIT.md`](AUDIT.md).
- Semakan data: `node v3/alat/semak_data.js`.
- **Galeri**: 9 render Blender Cycles v3 dalam `render/` (dijana semula selepas pembetulan). Tiada 360° dan tiada gaya kemasan; warna ikut D1007/D1009.

## Alat membaca lukisan (tab Lukisan)

Empat alat ini ditambah supaya lukisan 2D boleh difahami terus pada model:

1. **Navigator lembaran.** Pilih mana-mana lembaran (M1001 … D9004). Model beralih ke paparan yang sepadan (pelan dari atas, elevation, keratan, atau bilik air dengan dinding dipotong), satu perenggan menerangkan cara membaca lembaran itu, dan setiap objek yang dirujuk oleh lembaran itu diserlahkan dengan kotak kuning. Ketik nama objek untuk terbang kepadanya; ketik lagi untuk objek seterusnya daripada jenis yang sama.
2. **Potongan keratan.** Butang A-A, B-B, 1-1, 1-2, 1-3 dan 2-1 memotong model pada garis potong sebenar M1002 dan memandangnya tegak lurus seperti lukisan M1006. Bahagian yang terpotong diwarnakan gelap, dan garis aras (tanah, FFL, siling, rasuk, rabung) dilukis pada satah potong. Gelangsar mengalih satah potong; "Pelan @ 1200" memotong mendatar seperti pelan lantai.
3. **Dimensi lukisan.** Memaparkan garis grid 1–6 dan A–C, rantai dimensi grid, saiz bersih setiap bilik, label setiap bukaan (jenis, lebar × tinggi, tinggi ambang) dan aras.
4. **Pita ukur.** Ketik dua titik pada model. Alat melekat pada bucu terdekat dan memberi jarak, beza sepanjang grid 1→6, beza sepanjang grid C→A dan beza tinggi, dalam milimeter.

Data alat berada dalam `js/data.js` (`GRID`, `ARAS`, `KERATAN`, `LEMBARAN`, `KUMPULAN`); kod dalam `js/lukisan.js`. Padanan objek ↔ lembaran datang daripada medan `ref` setiap entri `INFO`.

## Perubahan berbanding v2

Ringkasan; senarai penuh dengan bukti ada dalam [`AUDIT.md`](AUDIT.md).

- **Bukaan teranjak 75 mm dalam v2**: GD1, MD1, W6 dan W2 kedua ruang tamu. Rantai dimensi M1003 bermula dari muka dinding, bukan dari grid. Empat pintu lain dialih 25 mm ke muka dinding.
- **Pintu**: daun 800 mm (MD1 900 mm) dalam bingkai 50 mm, rata dengan muka dinding sisi buka; ketiga-tiga pintu lipat D3 kini melipat ke dalam bilik air; GD2 3 petak kaca; ambang granit hitam.
- **Tingkap**: kelubung (shroud) aluminium 150 mm pada W1 dan W2; ambang kuarza W3 dan pelapik kayu W5 ikut D3006/D3007.
- **Struktur**: tiang 150 × 150 pada grid (tiang teres beralih 100 mm), rasuk teres, muka plinth rata dengan dinding, siling bilik air 50 mm lebih rendah, poket pelmet langsir terbenam.
- **Pagar & tangga**: tiang bar leper pada kedudukan D6001–D6004 di atas kerb 150 mm, coping lanai, tangga lanai dan yard dialih 75 mm, stepnose jubin 75 mm, papak balkoni dan kanopi 3450 mm.
- **Bumbung**: ≈ 40 mm lebih rendah, fascia 200 mm terundur 75 mm, lurah 375 mm, paip udara 600 mm di atas bumbung.
- **Bilik air**: semua kelengkapan dialih ke paksi dan tinggi D2002–D2008; langkan Bilik Air 2; pelantar tandas cangkung Bilik Air 3; kaunter Bilik Air 1 diturunkan 190 mm.
- **Elektrik**: 21 soket, 22 suis, 8 kotak sambungan, 2 kipas dinding dan 2 lampu trek ditambah; saiz kipas ikut model; unit A/C ikut D9003/D9004.
- **Kemasan**: jubin Travertine/Orche susun lurus, arah jubin lanai dan Bilik Air 3, warna tekstur ikut sampel D1001, skop EC02.
- **Tapak**: sempadan lot, garis anjakan, apron dan longkang teres, OWT, IST, papak tangki, kebuk injap.

## Perabot

- **Ukuran pelan**: setiap perabot (47 unit dalam `PERABOT`, `js/data.js`) dan kaunter dapur (`DAPUR`) diukur terus daripada vektor M1004 pada skala 1:100. Ketepatan ±5 mm (lebar garisan 0.12 pt ≈ 4 mm). Kotak sempadan setiap perabot dalam model sama dengan ukuran ini (disemak dalam pelayar: beza 0 mm).
- **Tinggi daripada keratan (M1006)**: katil (kepala 1076, tilam ≈550, dasar 300) dan meja sisi 500 (B-B); almari Bilik 4 2551 dengan plint 100 (1-1); almari terbuka 2810, kaunter solek dan kabinet laci 869 (B-B; v2 membaca garis dalam 820); kabinet rendah Bilik 3 860 dan TV 42" (1-2); sofa (sandaran 716, lengan 481, tempat duduk 375, kaki 110), meja makan 800 dan kerusi makan (430 / 980), meja lanai 743 dan kerusi lanai (≈360 / ≈880), TV 80" (A-A).
- **Tinggi anggaran** (tidak dilukis dalam keratan): meja tulis 750, kerusi berlengan 800, konsol 750, kabinet TV ruang tamu 450, lampu meja sisi ≈900, almari selain Bilik 4 (dianggap 2551), panel 150 Bilik 1 (hingga siling). Butiran dalaman almari dan bentuk perabot ialah gambaran sahaja.
- **Model 3D Blender**: 17 jenis perabot (23 fail GLB dalam `model/perabot/`, ≈1.3 MB) dibina dalam Blender oleh `alat/perabot/bina.py` pada ukuran tepat: kotak pelan M1004 dan tinggi keratan M1006 di atas. Butiran (saluran kepala katil, kusyen, selimut, laci, pemegang rata, bilah kerusi lanai) ialah anggaran. Nama fail = jenis dan saiz wakil (cth. `almari-601x2849`); saiz yang berbeza ≤10 mm berkongsi satu model dan diskalakan tepat dalam `model.js`, tinggi tidak diubah. Bahan ikut warna M (`js/core.js`). Butang **Perabot terperinci** (tab Lapisan) menukar ke bentuk ringkas; jika GLB gagal dimuat, bentuk ringkas kekal. Jana semula: `node alat/perabot/senarai.js > senarai.json` kemudian `python alat/perabot/bina.py senarai.json` (pakej `bpy`, Blender 4.2+).
- **Semakan automatik** (`alat/semak_data.js`): bilangan perabot, setiap perabot dalam biliknya, tidak menembusi dinding, tiada pertindihan 3D selain yang dilukis (kerusi di bawah meja/kaunter, kerusi lanai di tepi meja), fail GLB wujud serta sah, dan saiz dalam nama GLB sepadan dengan kotak pelan (≤10 mm).

## Render

- Dijana daripada model web v3 yang sama: `alat/render/eksport.js` (GLB adegan three.js, termasuk perabot Blender) → `alat/render/adegan.py` (adegan Cycles: bahan prosedural, rumput & daun, langit, lampu, kamera) → `alat/render/render.py <syot>` (Blender sebagai modul Python `bpy`). Disalin daripada `alat/render/` v1 dan disesuaikan: tiada gaya/langsir, rumput hanya pada laman rumput sebenar, kamera v2.
- Pegun 1600 × 900, matahari Kangar 23 Okt 2026 pada masa dalam kapsyen. Senarai & kapsyen: `RENDERS` dalam `js/data.js`; `alat/semak_data.js` memastikan setiap imej wujud.
- Jika geometri atau perabot berubah, jana semula: `THREE_PKG=<pakej three@0.128.0> node alat/render/eksport.js`, `python alat/render/adegan.py`, `python alat/render/render.py luar_jalan,luar_pagi,...`, kemudian salin `alat/render/out/*.jpg` ke `render/` dan buat lakaran kecil 320 × 180 dalam `render/kecil/`.
- Tekstur bahan (lepa, kayu, kain, rumput), perabot lepas dan landskap ialah ilustrasi; ukuran dan warna ikut lukisan.

## Perkara yang perlu disahkan

Percanggahan antara lembaran (22 perkara, dengan lembaran yang terlibat dan pilihan model) disenaraikan dalam [`AUDIT.md`](AUDIT.md), bahagian 3. Yang paling penting untuk ditanya kepada arkitek sebelum pembinaan:

1. **Sinki dapur**: lukisan paip (M1002, D2001, D2011, D2012) meletakkan sinki dua mangkuk di tempat pelan perabot M1004 meletakkan hob. Model memaparkan susun atur M1004; matikan lapisan Perabot untuk melihat sinki kontrak.
2. **Tangga lanai**: lebar 1 000 (pelan) lawan 1 050 (D6002); naik 3 × 133 (elevation, keratan) lawan 4 × 100 (D7006/D7007).
3. **Bumbung hujung grid 6–7**: E4 dan A-A melukis rabung penuh; E1, E2 dan M1004 melukis limas dengan gable rendah. Aras rabung: teks 6 400, keratan ≈ 6.36, elevation 6.27.
4. **Kipas**: keratan M1006 menunjukkan kipas siling di ruang makan dan tiada di lanai; D9001 sebaliknya.
5. **Atas peti sejuk**: kabinet (keratan 1-2) lawan unit A/C (D9003).
6. **Shroud tingkap**: butiran D3005 "tipikal"; model memasangnya pada W1 dan W2 sahaja.
7. **Pemegang pintu**: 900 (D3001) lawan 1050 (D3004). **Tinggi pagar**: 850 (butiran) lawan 900 (nota).
8. **Anjakan tapak**: dimensi bertulis "3 000" dan "2 000" tidak sepadan dengan sempadan yang dilukis (3050; 1.50 m).

Anggaran dan had lain:

9. **W1 Bilik 1**: E2 tulis 1275; jadual 1200. Model guna 1200. **W5**: E4 tunjuk ambang 900; jadual dan keratan 1000. **W6**: nota tulis 3 panel; lukisan tunjuk 4. **D3**: pelan 750, jadual 900.
10. **Lampu dinding luar grid 1** (2100 mm dari FFL, D9001) berhampiran unit A/C luar Bilik 4 (D9003/D9004).
11. **Warna dalam WF01** tiada kod warna; model guna warna EC01. Warna pintu D2 tidak dinyatakan.
12. Kedudukan soket, suis dan lampu tanpa dimensi bertulis dibaca daripada simbol 1:50 (± 50 mm). Tinggi kipas dinding tidak dinyatakan (≈ 2100, anggaran). Lukisan tulis lampu anak tangga "50 mm dari FFL"; model meletakkannya pada muka sisi anak tangga.
13. Tinggi sinki dapur kontrak KS tidak dinyatakan (≈ 900, anggaran).
14. Panjang laluan ("VARIES"), aras laluan, anjung kereta sedia ada, titik lepasan air ribut dan aras invert sump perlu disahkan di tapak. Datum ±0.00 diandaikan (M1007).
15. Almari gelangsar Bilik 1 (M1004) merentas laluan masuk dari dinding Bilik Air 1; sahkan susun atur.
16. **TV Bilik 3**: keratan 1-2 tulis 42" tetapi pelan melukis blok 1500 mm. **TV Bilik 1**: saiz tidak dinyatakan. **Kerusi lanai** dan **meja makan 800 mm**: ikut keratan A-A.
17. Perabot lepas dan kabinet dapur ialah susun atur indikatif M1004 dan di luar skop tender.
