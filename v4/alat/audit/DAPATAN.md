# Audit kedua v4 — log dapatan (fail kerja, bukan dalam repo)
Status: [?] belum disahkan · [OK] disahkan, perlu dibetulkan · [X] bukan isu · [ARK] percanggahan lukisan (tunggu arkitek) · [SIAP] sudah dibetulkan

## Alat
- ortho.js + tindih.py (direktori ini): unjuran ortografik model pada grid piksel potongan halaman PDF. Biru = tepi model, merah = PDF, ungu = kedua-dua.

## Dapatan
1. [OK] Paparan keratan/pelan potong: tiang grid 7 (16.2,7.8)/(16.2,3.9) hilang kerana kotak berongga, dasar 0.05 di bawah lantai teres 0.45 (helah poche muka belakang). Betulkan: pecahkan tiang pada aras lantai setempat, atau tutup potongan dengan stensil.
2. [ARK?] E1 & E3 (M1005) tidak melukis kanopi/pier/pagar balkoni yang menonjol ke luar grid A (y 7.875–8.325); E4, pelan dan keratan 2-1 menunjukkannya. Model ikut E4/2-1. (kecil)
3. [?] Bolong gable lanai ≈ 35 mm lebih rendah dalam model berbanding E1 (tunggu ukuran agen B).
4. [X] Percanggahan #5 (aras rabung): tampak 1:100 melukis satah bumbung ≈ 90 mm di bawah garis atas jubin keratan (tepi cucur 3.56 lawan 3.655; rabung 6.27 lawan 6.36), cerun 30° sama. Bawah fascia 3.427 sepadan.
5. Agen audit dilancarkan 24 Dis: A pelan dalaman, B tampak & keratan, C bilik air, D tapak/pagar/tangga, E pintu/tingkap/jadual → v4uji/<X>/laporan.md
6. [SIAP] #1 dibetulkan: satah penutup menghadap ke bawah di dalam setiap tiang (COLS) di atas aras lantai; disahkan dengan tindihan k1/teres (tiang (15,7.8) dan (16.2,7.8) kini poche gelap).
7. [SIAP] INFO.COL "200 × 200" salah: vektor M1002 (hlm 3) melukis 4 tiang 148–152 mm persegi → teks ditukar kepada 150 × 150 (dilukis). Warna tiang: tunggu laporan B (D1008).
8. [SIAP] Kotak sorotan pagar (BoxHelper) mengheret ke titik asal kerana InstancedMesh → kotakDunia() dalam ui.js.

## JEDA (pengguna minta berhenti) — keadaan pada 07:50 UTC
Repo bersih pada commit 20e1350 (sudah ditolak). Lima penyemak A–E DIHENTIKAN (TaskStop); sambung dengan SendMessage ke id yang sama; laporan separa: v4uji/{A,B,C,D}/laporan.md (E belum ada).
Alat ukur baharu: v4uji/ukur.py (raw, garis, teks, gambar; YT=690 potong blok tajuk).

### DISAHKAN SENDIRI dengan vektor (belum dibetulkan dalam model)
- Utara: anak panah semua pelan tepat +x; bering sempadan setuju. UTARA 8.9 = "utara sebenar" (Google Earth, v1). Rancangan: kompas tunjuk utara lukisan (+x) + tanda kecil utara sebenar ≈; matahari kekal guna 8.9.
- E2 (hlm 6) melukis rabung penuh ke x 17.0 (z 6.265/6.151, tegak 17.001 & 16.853) → TUNGGU #4: pihak a = E2, E4, A-A, D1008; pihak b = E1, M1004, M1001.
- W6 dalam E1: 5.474–7.573 ("200", "150") lawan pelan 5.550–7.650 → soalan baharu.
- Bolong gable E1: 300 × 450, z 4.098–4.547, pusat y 5.85 → model 0.30 × 0.45, z 4.10–4.55.
- D5001: fascia 25 × 200, 624–649 dari dinding, z 3.425–3.625; sofit (624, 3.425) → (0, 3.786), 30° → RF.depth .28, atas fascia 3.625 mutlak. Verge kekal guna dep (E1 173 = 267 − 95 beza aras bumbung tampak).
- D1008: jalur EC03 0.05 → 0.50 (FFL) pada 4 tampak; kanopi 2.896–2.997. Rancangan: kulit 5 mm z .44–.50: [-.075,-.08,15.075,-.075],[15.075,-.075,15.08,4.275],[8.325,7.875,12.375,7.88],[.975,7.875,5.175,7.88],[-.08,-.075,-.075,5.175].
- IST Ø1.502 pada hlm 2, 3, 15 (1650 dahulu = artifak bbox titik kawalan). M1001 pusat (−0.273, −2.322) lawan M1002/M1008 (−0.173, −2.421).
- Penutup longkang sisi teres: 10 keping berjeriji, y 3.400 → 8.300 (@ ≈ 0.49), x 16.872–17.174 (D kata 9; kiraan vektor & imej = 10).
- Laluan: bermula y 8.474 (tepi apron), garis longkang putus di bawahnya; laluan 1 tamat 12.275, laluan 2 12.935. Tag aras "50.00".
- Longkang U (keratan 1-1 hlm 10): apron atas +0.049 tepi 8.475; dinding 40, atas ±0.00; dasar separuh bulat ≈ −0.16; tapak −0.201; alas 352 × 49 (−0.201 → −0.25); tebing luar berlorek 51 lebar (8.776–8.827) −0.201 → +0.049.
- Anjung: P1 [-.411,12.272],[2.007,12.272],[2.007,12.933],[9.999,12.933],[9.999,15.955],[.186,15.955],[.186,14.474],[-.411,14.474]; P2 [9.999,12.933],[21.429,12.933],[21.429,15.955],[9.999,15.955].
- Pondok "to be demolished": [.38,9.44],[5.22,8.67],[5.59,10.97],[.75,11.74].
### RANCANGAN KOD (belum ditulis)
- data.js: DRAIN dipindah dari model.js + LONGKANG profil + TUTUP_LONGKANG {x:17.025,y1:3.4,y2:8.3,n:10} + PONDOK + JALUR_EC03; PATHS [[-.075,8.475,.975,12.275],[14.925,8.475,16.275,12.935]] atas .052; IST d 1.5; GRT y 8.075; VPIPE −.15; PORCH baharu; RF.depth .28, fasciaAtas 3.625, bolong {w:.3,h:.45,z:4.1}; TITIKAC bawah kotak pada 2.55 (pusat +.075).
- model.js: apron ExtrudeGeometry 0→.05; longkang = cincin(anjakPoli) dinding/dasar/alas/tebing + separuh paip; plinth isi lubang [-.075,6.975,.075,7.725]; kulit EC03.
- landskap.js: tanah = grid dengan garis tambahan di tepi parit, buang sel dalam cincin ±.15 (lubang sebenar, ikut ke GLB/Blender); garisan anjakan dipotong pada sampul; INFO.LOT teks 3 125 / 1 501.
- Belum disahkan sendiri: D6001 bar pagar (20 bar selari tiang), stepnose ke-4 (A6), titik mula jubin (A7, C), TH2, AV/IV, OWT dulang 600, M1007 grid 7 & titik setting out, teks LEMBARAN (D1005, D1006 baca; D1009 skala 1:75; D4001 skala 1:100 / 1:10), INFO.COL warna & WARNA EC02, INFO.PAVE/SP.
### SOALAN BAHARU UNTUK ARKITEK (calon, selain 22 dalam TUNGGU)
W6 E1 lawan pelan (76 mm); label E1/E2 bertukar M1005 lawan D1007/D1008; fascia 7.5 mm (D1007) lawan 25 dilukis (D5001); WF02 D1009 lawan D1001; kod CF05 tidak ditakrif (D4002); "ECF01" pada RCP; kedudukan IST/SP M1001 lawan M1002/M1008 + IST melepasi sempadan; M1003 pelan pintu "900 + 450" lawan pelan tingkap; tiang pagar tampak @600 lawan butiran (tunggu D6002–D6004); W3 50 rendah dalam D1002/D2004 (tambah pada #21); kanopi balkoni tiada pada RCP; utara lukisan = utara sebenar?
