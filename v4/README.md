# Banglo Azim 3D — v4 (set tender DEC2026, audit kedua, untuk kontraktor)

Model 3D keempat. Set lukisan sama dengan v2 dan v3 (tender AZR DEC2026: M1001–M1008, D1001–D9004, 65 halaman). v3 diaudit sekali lagi dengan menindih setiap lembaran di atas paparan ortografik model, kemudian dibetulkan dan ditambah paparan untuk kontraktor. v1 (akar repo), v2 (`v2/`) dan v3 (`v3/`) tidak diubah.

- Buka: `v4/index.html` (GitHub Pages: `…/Rumah-Azim/v4/`).
- Dapatan audit, pembetulan dan percanggahan lukisan: [`AUDIT.md`](AUDIT.md).
- Semakan data: `node v4/alat/semak_data.js`.
- **Model ini alat bantu membaca lukisan, bukan lukisan pembinaan.** Jika model dan lukisan berbeza, lukisan arkitek yang betul.

## Untuk kontraktor

1. **Tab Kerja.** Pilih jenis kerja (struktur dan dinding, bumbung, pintu dan tingkap, kemasan, sanitari dan paip, elektrik dan A/C, kerja besi, kerja luar). Objek kerja itu kekal terang dan boleh diketik; yang lain dipudarkan. Setiap kerja menyenaraikan lembaran rujukannya.
2. **Tab Bilik.** Kad setiap bilik: luas (M1003), aras lantai dan siling, kemasan lantai, dinding dan siling, pintu dan tingkap, kelengkapan sanitari, titik elektrik.
3. **Tab Lukisan.** Navigator lembaran (setiap halaman PDF 2–65), potongan keratan A-A, B-B, 1-1, 1-2, 1-3, 2-1, dimensi lukisan (grid 1–7, A–C, titik setting out) dan pita ukur.
4. **Ketik mana-mana objek** untuk kad maklumat: jenis, saiz, kod produk dan nombor lukisan. Jika objek itu terlibat dalam percanggahan antara lembaran, kad memaparkan baris **Menunggu arkitek** dengan dua bacaan dan pilihan sementara model.
5. **Galeri dan 360°.** Render Blender Cycles: luar, setiap bilik, bilik air dan yard, empat tampak ortografik (nama ikut M1005), aksonometri tanpa bumbung, dan lawatan 360°.

Kod: `js/kontraktor.js` (tab Kerja, tab Bilik, baris Menunggu arkitek). Data: `KERJA`, `KERJA_TANPA_BIL`, `TUNGGU` dalam `js/data.js`.

## Perubahan berbanding v3

Senarai penuh dengan lembaran rujukan: [`AUDIT.md`](AUDIT.md), bahagian 2A. Dinding, bukaan, aras, tiang dan rasuk v3 didapati betul (≤ 10 mm); pembetulan v4 ialah butiran dan kerja luar.

- **Kerja luar**: longkang U terbenam (lebar bersih 300, dasar ≈ −200), 10 penutup di sisi teres, laluan menutup longkang, IST Ø1 500 dengan papak asas, dulang pili luar 600 × 600 dengan FT5, sampul garis anjakan, tapak pondok sedia ada, titik setting out.
- **Bumbung dan tampak**: fascia 200 pada +3.625, cucur 280, bolong gable 300 × 450, penutup rabung bersudut, kowl paip udara, rasuk hadapan teres 450, plinth EC03 hingga FFL.
- **Pintu dan tingkap**: pembahagian GD1, bingkai W5 25 mm, ambang luar rata dengan muka dinding, kepala pintu GD2, jalur peralihan.
- **Pagar**: bar pada modul 100 dari tiang (bilangan bar ikut D6001–D6004).
- **Kemasan**: sambungan jubin lantai dan dinding bermula dari titik mula D1002–D1006.
- **Sanitari**: 15 injap dan titik bekalan (AV, IV1, IV2, TP); pemegang semburan di sisi tandas; kod produk lengkap.
- **Elektrik**: kotak sambungan A/C, orientasi lampu trek, lampu siling terbenam.
- **Arah**: anak panah utara = utara lukisan (+x); utara sebenar ≈ 8.9° ke arah +y, digunakan untuk matahari sahaja.

## Perabot

- **Ukuran pelan**: setiap perabot (47 unit dalam `PERABOT`, `js/data.js`) dan kaunter dapur (`DAPUR`) diukur terus daripada vektor M1004 pada skala 1:100. Ketepatan ±5 mm (lebar garisan 0.12 pt ≈ 4 mm). Kotak sempadan setiap perabot dalam model sama dengan ukuran ini (disemak dalam pelayar: beza 0 mm).
- **Tinggi daripada keratan (M1006)**: katil (kepala 1076, tilam ≈550, dasar 300) dan meja sisi 500 (B-B); almari Bilik 4 2551 dengan plint 100 (1-1); almari terbuka 2810, kaunter solek dan kabinet laci 869 (B-B; v2 membaca garis dalam 820); kabinet rendah Bilik 3 860 dan TV 42" (1-2); sofa (sandaran 716, lengan 481, tempat duduk 375, kaki 110), meja makan 800 dan kerusi makan (430 / 980), meja lanai 743 dan kerusi lanai (≈360 / ≈880), TV 80" (A-A).
- **Tinggi anggaran** (tidak dilukis dalam keratan): meja tulis 750, kerusi berlengan 800, konsol 750, kabinet TV ruang tamu 450, lampu meja sisi ≈900, almari selain Bilik 4 (dianggap 2551), panel 150 Bilik 1 (hingga siling). Butiran dalaman almari dan bentuk perabot ialah gambaran sahaja.
- **Model 3D Blender**: 17 jenis perabot (23 fail GLB dalam `model/perabot/`, ≈1.3 MB) dibina dalam Blender oleh `alat/perabot/bina.py` pada ukuran tepat: kotak pelan M1004 dan tinggi keratan M1006 di atas. Butiran (saluran kepala katil, kusyen, selimut, laci, pemegang rata, bilah kerusi lanai) ialah anggaran. Nama fail = jenis dan saiz wakil (cth. `almari-601x2849`); saiz yang berbeza ≤10 mm berkongsi satu model dan diskalakan tepat dalam `model.js`, tinggi tidak diubah. Bahan ikut warna M (`js/core.js`). Butang **Perabot terperinci** (tab Lapisan) menukar ke bentuk ringkas; jika GLB gagal dimuat, bentuk ringkas kekal. Jana semula: `node alat/perabot/senarai.js > senarai.json` kemudian `python alat/perabot/bina.py senarai.json` (pakej `bpy`, Blender 4.2+).
- **Semakan automatik** (`alat/semak_data.js`): bilangan perabot, setiap perabot dalam biliknya, tidak menembusi dinding, tiada pertindihan 3D selain yang dilukis (kerusi di bawah meja/kaunter, kerusi lanai di tepi meja), fail GLB wujud serta sah, dan saiz dalam nama GLB sepadan dengan kotak pelan (≤10 mm).

## Render

- 24 gambar pegun dan 6 panorama 360° dalam `render/` (lakaran kecil dalam `render/kecil/`). Senarai, kategori dan kapsyen: `RENDERS`, `RENDER_KAT`, `PANOS` dalam `js/data.js`; `alat/semak_data.js` memastikan setiap imej wujud.
- Dijana daripada model web v4 yang sama: `alat/render/eksport.js` (GLB adegan three.js, termasuk perabot Blender) → `alat/render/adegan.py` (adegan Cycles: bahan, rumput, langit, lampu, kamera) → `alat/render/render.py <syot>` (Blender sebagai modul Python `bpy`).
- Pegun 1600 × 900 (tampak grid C dan grid A 1600 × 640), panorama 3072 × 1536. Matahari Kangar 23 Okt 2026 pada masa dalam kapsyen. **Tampak ortografik dan aksonometri memakai bayang 45° persembahan, bukan waktu sebenar**, dan pokok disembunyikan.
- Pintu D1 (dapur ke yard) ditutup dalam render; pintu lain terbuka seperti dalam model.
- Jika geometri atau perabot berubah, jana semula: `THREE_PKG=<pakej three@0.128.0> node alat/render/eksport.js`, `python alat/render/adegan.py`, `python alat/render/render.py <syot,…>`, kemudian salin `alat/render/out/*.jpg` ke `render/` dan bina lakaran kecil 320 × 180.
- Tekstur bahan (lepa, kayu, kain, rumput), perabot lepas dan landskap ialah ilustrasi; ukuran dan warna ikut lukisan.

## Perkara yang perlu disahkan

**Menunggu jawapan arkitek: 41 percanggahan antara lembaran.** Jadual penuh dengan lembaran yang terlibat dan pilihan sementara model: [`AUDIT.md`](AUDIT.md), bahagian 3 (data: `TUNGGU`). Model tidak diubah bagi perkara ini sehingga arkitek menjawab. Yang paling memberi kesan kepada kos atau kerja tapak:

1. **Bentuk bumbung di hujung grid 6–7** (#4): E2, E4, keratan A-A dan tampak panjang D1008 melukis rabung penuh; E1, tampak gable D1008, M1004 dan M1001 melukis limas dengan gable rendah. Aras rabung (#5): 6 400 / 6.36 / 6.27.
2. **Sinki dapur** (#1): lukisan paip meletakkan sinki dua mangkuk di tempat pelan perabot meletakkan hob.
3. **Tangga lanai dan yard** (#2, #3, #39): lebar 1 000 lawan 1 050; 3 naik × 133 lawan 4 × 100; muka naik dicat atau berjubin.
4. **Dinding lanai grid 5** (#23): W6 beralih 75 mm antara pelan dan E1; lebar MD1 1 000 lawan 900.
5. **Tiang pagar** (#28): @ 900 (butiran D6002–D6004) lawan @ ≈ 600 (tampak M1005). **Tinggi pagar** (#17): 850 lawan 900.
6. **Tingkap W3 bilik air** (#21): ambang 1 200 dari FFL atau dari lantai bilik air (50 mm); unit luar A/C terletak di atasnya.
7. **Bingkai pintu MD1 / D1** (#24): kayu keras (D3001) lawan logam Econframe (D3004). **Pemegang** (#9, #10): 900 lawan 1 050; kedudukan pemegang tarik.
8. **Tangki septik** (#36): kedudukan berbeza antara M1001 dan M1002 / M1008; tepi tangki dan papak asas menyentuh atau melepasi garis sempadan.
9. **Kipas dan A/C** (#6, #7, #32, #33): kipas siling ruang makan / lanai; kabinet atau unit A/C di atas peti sejuk; tebal unit dalam; kedudukan kipas Bilik 1 dan dapur.
10. **Kuantiti elektrik** (#22, #31): lampu trek, panjang trek dan soket berbeza antara pelan D9001 dan jadual D9002; jenis lampu dinding luar.
11. **Anjakan bangunan** (#15): dimensi bertulis 3 000 dan 2 000 lawan sempadan yang dilukis (3 050; 1.50 m).
12. **Bilik Air 3** (#12, #30): lantai turun atau pelantar naik 75 mm; besen dan pili 150 mm berbeza antara pelan dan elevation.

Anggaran dan had lain:

13. **W1 Bilik 1**: E2 tulis 1275; jadual 1200. Model guna 1200. **W5**: E4 tunjuk ambang 900; jadual dan keratan 1000. **W6**: nota tulis 3 panel; lukisan tunjuk 4. **D3**: pelan 750, jadual 900.
14. **Lampu dinding luar grid 1** (2100 mm dari FFL, D9001) berhampiran unit A/C luar Bilik 4 (D9003/D9004).
15. **Warna dalam WF01** tiada kod warna; model guna warna EC01. Warna pintu D2 tidak dinyatakan.
16. Kedudukan soket, suis dan lampu tanpa dimensi bertulis dibaca daripada simbol 1:50 (± 50 mm). Tinggi kipas dinding tidak dinyatakan (≈ 2100, anggaran). Lukisan tulis lampu anak tangga "50 mm dari FFL"; model meletakkannya pada muka sisi anak tangga.
17. Tinggi sinki dapur kontrak KS tidak dinyatakan (≈ 900, anggaran).
18. Panjang laluan ("VARIES"), aras laluan, anjung kereta sedia ada, titik lepasan air ribut dan aras invert sump perlu disahkan di tapak. Datum ±0.00 diandaikan (M1007).
19. Almari gelangsar Bilik 1 (M1004) merentas laluan masuk dari dinding Bilik Air 1; sahkan susun atur.
20. **TV Bilik 3**: keratan 1-2 tulis 42" tetapi pelan melukis blok 1500 mm. **TV Bilik 1**: saiz tidak dinyatakan. **Kerusi lanai** dan **meja makan 800 mm**: ikut keratan A-A.
21. Perabot lepas dan kabinet dapur ialah susun atur indikatif M1004 dan di luar skop tender.
22. **Longkang**: aras dasar (≈ 200 mm di bawah tanah) dibaca daripada keratan 1:50; cerun dan aras sebenar tidak dinyatakan. **Kanopi balkoni**: unjuran diukur pada skala daripada keratan 2-1 (≈).
23. **Injap tanpa aras bertulis** (IV1 Bilik Air 3 dan yard, IV2, injap sinki dapur): kedudukan pelan ikut D2012, aras ialah anggaran (≈) dan ditanda begitu pada kad maklumat.
24. **Jalur peralihan** di pintu Bilik 2, 3 dan 4 ialah andaian (D7005 hanya melukis Bilik 1).
