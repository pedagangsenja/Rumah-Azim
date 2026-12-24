# Laporan audit kedua v4 — Kumpulan C "Bilik air & sanitari"

> STATUS: DRAF SEDANG DIKEMAS KINI (ditulis berperingkat; bahagian bertanda "(belum)" masih dikerjakan).
> Semua koordinat model: x = grid 1→6, y = grid C→A (m). "z" dalam jadual = tinggi dari lantai bilik air (+0.45), kecuali dinyatakan "mutlak".
> Skala 1:25 = 113.386 pt/m. Imej bukti berada dalam `/tmp/claude-0/s/097583221325/scratchpad/v4uji/C/`.

## D2002 — Bilik Air 1, pelan kelengkapan (hlm 27, 1:25) · paparan: `d2002_pelan_tindih.png`, `d2002_pelanT_tindih.png`
Pemetaan disahkan: garis grid px 395.04 / 599.16 = y 0 / 1.8 (204.12 pt = 1.800 m); py 161.72 / 348.80 = x 9.3 / 10.95 (187.08 pt = 1.650 m). Muka kemasan (jubin) 25 mm dari muka dinding: y 0.100 / 1.700, x 9.400 / 10.850.

| # | Elemen | Lukisan | Model | Beza mm | Jenis | Yakin | Imej |
|---|---|---|---|---|---|---|---|
| C-01 | Injap sudut (AV) ×2 dan injap pengasing IV1 | AV tandas: x 9.475 (rantai "075" dari muka kemasan), AV sinki: x 10.650 ("150" dari paksi sinki, "200" dari muka kemasan); IV1 dilukis dalam D2004 C-C | Tiada objek AV / IV dalam `model.js` (blok sanitari baris 560–611) | — | TIADA DALAM MODEL | tinggi | `z3.png` |

Disemak dan SEPADAN (≤ 5 mm kecuali dinyatakan): paksi WC1 x 9.750 (rantai 350 dari muka kemasan; model `wc(9.75,…)`); HB x 10.025 (rantai 275; model 10.025); paksi sinki B1 x 10.500, y 0.401 (model 10.5, 0.4); kaunter x 10.149–10.850 × y 0.100–0.650 (model `boxPlan(10.15,.1,10.85,.65)`); pembancuh SHW1 y 1.250 ("450" dari muka kemasan 1.700; model 1.25); perangkap lantai linear x 9.455–9.525 × y 0.950–1.550 (model `boxPlan(9.455,.95,9.525,1.55)`); pili WT1 x 10.275 ("875"; model 10.275); penyangkut TH1 x 10.500 ("375" diukur dari muka DINDING 10.875, bukan muka kemasan; model 10.5); pemegang tuala TH2 y 0.350 ("275" dari muka dinding 0.075; model 0.35); bukaan D3 y 0.976–1.725 (749 mm; teks "750"), daun melipat KE DALAM bilik air (model `op('D3',1.35,1,1)`); tingkap W3: rantai "750" D2004 C-C dari x 9.375 ke 10.125 (model 9.375–10.125); simbol putus-putus dalam pelan (x 9.425–10.075) = ram tingkap, bukan bukaan.
Tidak dapat disemak: —

## D2003 — Bilik Air 1, keratan A-A & B-B (hlm 28, 1:25) · paparan: `d2003_aa_tindih.png`, `d2003_bb_tindih.png`
Pemetaan disahkan: lantai bilik air py 551.72, siling 279.56 (272.16 pt = 2.400 m), FFL 545.96 (+50 mm); A-A grid px 130.68 / 334.80; B-B grid px 913.56 / 709.44.

(dapatan sedang disusun — lihat Ringkasan sementara di bawah)

## D2004 — Bilik Air 1, keratan C-C & D-D (hlm 29, 1:25) · paparan: `d2004_cc_tindih.png`, `d2004_dd_tindih.png`
Pemetaan disahkan: C-C grid px 177.84 / 364.92 = x 10.95 / 9.30; D-D grid px 726.48 / 913.56 = x 9.30 / 10.95; aras seperti D2003.

(dapatan sedang disusun)

## D1002 — Bilik Air 1, pelan jubin & Wall 1–4 (hlm 17, 1:25) · paparan: `d1002_pelan_tindih.png`, `d1002_pelan_jub.png`, `d1002_w1…w4_tindih.png`
Pemetaan disahkan: lantai py 644.48, siling 372.32 (2.400 m); pelan px 116.16 = y 0.100, py 155.0 = x 9.400.

(dapatan sedang disusun)

## Ringkasan sementara (setakat Bilik Air 1; belum muktamad)
1. Titik mula jubin lantai Bilik Air 1: lukisan D1002 — sambungan x 9.525 / 10.125 / 10.725 (125 | 600 | 600 | 125, berpusat) dan y 0.200 / 0.500 / 0.800 / 1.100 / 1.400 (modul 300 bermula dari muka kemasan sisi pintu 1.700); model — tekstur bermula di bucu kotak bilik (garis grid): x 9.900 / 10.500, y 0.300 / 0.600 / … → anjakan 225 mm (x) dan 100 mm (y). Modul 600 × 300 betul. MODEL SALAH, yakin tinggi.
2. Titik mula jubin dinding Bilik Air 1: Wall 1/3 lukisan y 0.500 / 1.100, model 0.600 / 1.200 (100 mm); Wall 2/4 lukisan x 9.525 / 10.125 / 10.725 (dan kepingan Kit Kat 300 pada 9.525 / 9.826 / 10.125 / 10.426 / 10.725), model gandaan mutlak 0.6 / 0.3 (9.6 / 10.2 / 10.8) → 75 mm. Lapisan 300 dari lantai dan zon Kit Kat dari 900 mm ke siling pada Wall 2 & 4: SEPADAN.
3. Tingkap W3 dilukis 50 mm lebih rendah (ambang 1200 dari lantai BILIK AIR) dalam D1002 Wall 2 dan elevation D2004 C-C, tetapi rantai dimensi C-C, keratan dinding D2003 A-A dan D3002 memberi 1200 dari FFL. Model ikut FFL (betul). PERCANGGAHAN LUKISAN (sejenis dengan AUDIT §3 #21, lembaran lain).
4. TH2: lukisan — braket pada 1350, gelang tergantung di bawah (pusat ≈ 1255); model — pusat gelang 1330, braket 1430 → gelang ≈ 75 mm terlalu tinggi. MODEL SALAH (kecil).
5. AV ×7, IV1 ×4, IV2 ×4, TP ×1 (D2001) tiada dalam model. TIADA DALAM MODEL (rendah).
6. (belum disahkan) Teks `LEMBARAN` D1002 "Travertine 600 × 1200"; label "FT2" dalam pelan D2002; dimensi "1 650" dalam A-A; titik pemanas air; siling rata lawan cove D4001; WT1 tidak dilukis dalam D-D.

## Liputan (sementara)
- hlm 27–29 (D2002–D2004), hlm 17 (D1002), hlm 43 (D3006): disemak — lihat atas.
- hlm 18, 19, 25, 26, 30–37: (belum)
