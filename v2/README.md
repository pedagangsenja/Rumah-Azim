# Banglo Azim 3D — v2 (set lukisan tender DEC2026)

Model 3D kedua, dibina daripada set lukisan tender AZR DEC2026 (M1001–M1008, D1001–D9004). Model v1 di akar repo tidak diubah; halaman ini berada dalam `v2/` dan mempunyai pautan ke v1.

- Buka: `v2/index.html` (GitHub Pages: `…/Rumah-Azim/v2/`).
- Semakan data: `node v2/alat/semak_data.js` (juga dijalankan oleh GitHub Actions).
- Galeri render dan lawatan 360° disembunyikan dalam v2 kerana render v1 tidak sepadan dengan geometri baharu. Render perlu dijana semula sebelum dipaparkan.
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
- **Perabot (M1004)**: Bilik 1 disusun semula (katil queen di dinding grid B, almari gelangsar di laluan masuk, kabinet laci rendah + TV di dinding grid C); meja lanai segi empat; kabinet atas dapur tidak di atas peti sejuk (unit AC dalam di situ).

Tidak berubah: grid, susun atur dan luas bilik (M1003), dinding, pintu D1/D2/D3/GD1/GD2, W2 ruang tamu, W3–W6, bumbung, aras, tangga, pagar, kemasan lantai dan sanitari (D1001, D2001).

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
