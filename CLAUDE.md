# CLAUDE.md — Banglo Azim 3D

## Projek
Model 3D three.js (r128, global `THREE` dari CDN) untuk banglo setingkat milik pemilik repo, dibina daripada set lukisan arkitek AZR (M1001–D9001). Statik sepenuhnya: tiada build, tiada pakej npm. Buka `index.html` untuk menguji.

## Peraturan kerja
- **Bahasa:** Teks antara muka dan komen dalam Bahasa Melayu baku. Istilah lukisan (W1, D2, FFL, kod produk) dikekalkan seperti dalam lukisan.
- **Sumber data:** Semua dimensi dan maklumat datang daripada lukisan. Jangan reka nilai. Jika sesuatu dianggarkan, tandakan "anggaran" atau "≈" dalam teks maklumat dan sebutkan dalam README (bahagian *Perkara yang perlu disahkan*).
- **Data vs kod:** Data (bilik, bukaan, jadual, kemasan) diletakkan dalam `js/data.js`. Kod binaan diletakkan dalam `js/model.js`. Jangan campurkan.
- **Privasi:** Repo ini awam. Jangan tambah PDF lukisan, alamat lot, nombor lot atau nama penuh pemilik.
- **Turutan skrip:** `data.js → core.js → model.js → landskap.js → ui.js → jalan.js → galeri.js`. Semua skrip klasik berkongsi `const` peringkat atas, jadi elakkan nama berulang antara fail.
- **Semakan automatik:** `node alat/semak_data.js` (tanpa pakej) menyemak luas bilik lawan M1003, kuantiti bukaan lawan D3001/D3002, bilangan dinding/pagar dan tepi bilik yang terbuka; GitHub Actions `semak.yml` menjalankannya pada setiap push. Jalankan sebelum commit; jika lukisan berubah, kemas kini nilai `BIL`/`JADUAL`/`TERBUKA` dengan sengaja, bukan dengan melonggarkan semakan.
- **Telefon:** Pemilik kebanyakannya menggunakan telefon. Pastikan susun atur berfungsi pada lebar ~400 px dan sentuhan (ketik / seret / cubit) masih berfungsi.

## Render fotorealistik
- `render/` mengandungi gambar Blender Cycles (pegun 1600×900, panorama 360° 3072×1536, lakaran kecil dalam `render/kecil/`). Senarai & kapsyen dalam `RENDERS` / `PANOS` (`js/data.js`).
- Jana semula dengan `alat/render/`: `eksport.js` (GLB daripada adegan three.js) → `adegan.py` (adegan Cycles) → `render.py <syot>` (Blender sebagai modul Python `bpy`).
- Jika geometri model berubah, render perlu dijana semula supaya gambar sepadan.
- Gaya kemasan (`GAYA` dalam `js/data.js`): 'arkitek' = lukisan, lalai dan tidak boleh diubah oleh gaya lain. Render gaya dalam `render/gaya/<id>/`; jangan tulis ganti `render/` untuk gaya.

## Koordinat
- Pelan: x = grid 1→6 (m), y = grid C→A (m). Utara ≈ +x (jalan; utara sebenar = +x diputar `UTARA` 8.9° ke arah +y), timur ≈ −y (lorong).
- Three.js: `(x, aras, -y)`. Gunakan `boxPlan(x1,y1,x2,y2,z1,z2,mat,group)`.
- Aras dari tanah:
  - FFL 0.50
  - Kawasan basah 0.45
  - Rasuk bumbung `PLATE` 3.80
  - Siling `CEIL` = FFL + 2.85
  - Siling bilik air `CEILW` = FFL + 2.40
- `item(parent, x, y, aras, face, info)`: `face` = arah hadapan objek (`'x+'`, `'x-'`, `'y+'`, `'y-'`).
- Objek yang boleh diketik mesti mempunyai `userData.info` (kunci `INFO` atau objek `{t, ref, rows}`) dan dimasukkan ke dalam `pick` melalui `item()` atau `tagged()`.

## Rujukan lukisan utama
| Lukisan | Isi |
|---|---|
| M1001 | Pelan tapak: sempadan lot, pokok sedia ada, tangki |
| M1002 | Pelan tingkat bawah & perparitan |
| M1003 | Luas bilik, lokasi pintu/tingkap |
| M1004 | Bumbung (limas + gable atas lanai), perabot |
| M1005 | Elevation |
| M1006 | Keratan |
| D1001–D1006 | Kemasan |
| D2001–D2008 | Sanitari |
| D3001 / D3002 | Jadual pintu / tingkap |
| D4001 | Siling |
| D5001 | Butiran bumbung: cucur 725, lurah, rabung |
| D6001–D6004 | Pagar |
| D7001 / D7006 / D7007 | Skirting, tangga yard & lanai |
| D8001–D8005 | Ambang tingkap, bucu, pintu |
| D9001 | Elektrik |

## v2 (set tender DEC2026)
- `v2/` ialah model kedua daripada set tender DEC2026 (M1001–M1008, D1001–D9004), dengan fail `index.html`, `css/` dan `js/` sendiri. Jangan ubah fail v1 (akar repo) untuk kerja v2.
- v2 ada galeri render sendiri (`v2/js/galeri.js`, `RENDERS`, `v2/render/`, alat `v2/alat/render/`) tetapi tiada 360° dan tiada gaya kemasan; warna ikut D1007/D1009. Jika geometri/perabot v2 berubah, render v2 perlu dijana semula. Data tambahan: `CLS`, `FANS`, `TRACK`, `SPOTS`, `WLS`, `STEPL`, `PATHS`, `PAVE`, `PORCH`, `WARNA`.
- Perabot v2: `PERABOT` (kotak pelan diukur daripada vektor M1004, arah, jenis), `PJENIS` (tinggi daripada keratan M1006 atau anggaran), `DAPUR`. Bentuk dibina oleh `BINA` dalam `model.js`; model Blender (`glb`, jenis-DxW mm) dalam `v2/model/perabot/` dibina oleh `v2/alat/perabot/bina.py` (`bpy`) pada saiz tepat, dengan bentuk ringkas sebagai sandaran. Jika `PERABOT` berubah, jana semula GLB (`senarai.js` → `bina.py`).
- Semakan: `node v2/alat/semak_data.js`. Senarai perubahan dan perkara yang perlu disahkan: `v2/README.md`.

## v3 (set tender DEC2026, diaudit)
- `v3/` ialah model ketiga: set lukisan yang sama dengan v2, tetapi setiap satu daripada 65 halaman diaudit dengan ukuran vektor dan dibetulkan. Jangan ubah v1 atau v2 untuk kerja v3 (kecuali pautan ke v3 dalam blok tajuk v2).
- Dapatan audit, pembetulan dan percanggahan antara lembaran: `v3/AUDIT.md`. Perkara yang perlu disahkan: `v3/README.md`.
- Rantai dimensi M1003 bermula dari **muka dinding**, bukan garis grid. Kedudukan jamb dikunci oleh semakan 9 dalam `v3/alat/semak_data.js`.
- Tab *Lukisan* (`v3/js/lukisan.js`, dimuat selepas `galeri.js`): navigator lembaran, potongan keratan, dimensi lukisan dan pita ukur. Data: `GRID`, `ARAS`, `KERATAN`, `LEMBARAN`, `KUMPULAN` dalam `v3/js/data.js`. Setiap halaman PDF 2–65 mesti ada dalam `LEMBARAN`.
- Navigator memadankan objek dengan lembaran melalui `INFO[..].ref`. Apabila menambah objek, tulis nombor lukisan yang betul dalam `ref` supaya ia diserlahkan.
- Data tambahan v3: `KERB`, `COPING`, `WFANS`, `SOKET`, `SUIS`, `TITIK`, `SINKI_KS`; `RAILS` membawa kedudukan tiang; `PELMET` ialah poket terbenam.
- Dalam skrip klasik ini, jangan letak komen `//` di tengah baris yang bersambung dengan kod; gunakan `/* */`.
- Render v3: `v3/alat/render/` → `v3/render/`. Jana semula jika geometri berubah.

## v4 (set tender DEC2026, audit kedua, untuk kontraktor)
- `v4/` ialah model keempat: v3 diaudit semula dengan menindih setiap lembaran PDF di atas paparan ortografik model, dibetulkan, dan ditambah paparan untuk kontraktor. Jangan ubah v1, v2 atau v3 untuk kerja v4 (kecuali pautan ke v4 dalam blok tajuk v3).
- Halaman v4 ialah satu-satunya pautan yang diberi kepada kontraktor: jangan tambah pautan ke v1, v2 atau v3 dalam `v4/index.html`.
- **Tiada maklumat kewangan:** repo ini awam. Jangan tulis harga, kos, bajet atau kadar dalam mana-mana fail, mesej commit atau PR.
- Dapatan dan pembetulan: `v4/AUDIT.md` (bahagian 2A). Perkara yang perlu disahkan: `v4/README.md`. Semakan: `node v4/alat/semak_data.js` (semakan 13 dan 14 mengunci data v4).
- Turutan skrip v4: `data.js → core.js → model.js → landskap.js → ui.js → jalan.js → galeri.js → lukisan.js → kontraktor.js`.
- `kontraktor.js`: tab *Kerja* (`KERJA`, `KERJA_TANPA_BIL`), tab *Bilik* (kad bilik) dan baris *Menunggu arkitek* pada kad maklumat (`TUNGGU`). Setiap kunci dalam `KERJA[..].k` dan `TUNGGU[..].k` mesti wujud dalam `INFO`.
- **Percanggahan antara lembaran tidak diselesaikan dalam model.** Tambah ke `TUNGGU` (dua bacaan dan pilihan sementara) dan ke jadual bahagian 3 `v4/AUDIT.md`; ubah geometri hanya selepas pemilik memberi jawapan arkitek.
- Data tambahan v4: `LONGKANG`, `DRAIN`, `TUTUP_LONGKANG`, `JALUR_EC03`, `PORCH`, `PONDOK`, `PAPAK_IST`, `SETOUT`, `INJAP`, `WTILE` (`o`, `s`), `RENDER_KAT`, `PANOS`. `ROOMS[..].j` = titik mula sambungan jubin (D1006); `barPagar(r)` mengira bar pagar pada modul 100 dari tiang; `RF` membawa `fasciaAtas` dan `bolong`.
- Utara lukisan = +x (kompas). `UTARA` 8.9° hanya untuk kedudukan matahari.
- Render v4: `v4/alat/render/` → `v4/render/` (pegun ikut kategori `RENDER_KAT` dan panorama 360° `PANOS`). Tampak ortografik (`tampak_e1` … `tampak_e4`) dan `potong_atas` memakai matahari persembahan (`SURIA`) dan menyembunyikan kumpulan (`SOROK`) dalam `render.py`. Jana semula jika geometri berubah.
- Alat audit: `v4/alat/audit/` (laluan PDF melalui pemboleh ubah `PDF_LUKISAN`; jangan simpan PDF atau imej lukisan dalam repo).
