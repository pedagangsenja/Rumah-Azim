# Alat audit v4

Alat yang digunakan untuk audit kedua (tindihan setiap lembaran PDF di atas paparan ortografik model). PDF lukisan tidak disimpan dalam repo; beri laluannya melalui pemboleh ubah `PDF_LUKISAN`.

- `ukur.py`, `pdflib.py`, `zum.py`: baca garisan vektor dan teks satu halaman (PyMuPDF). Kawasan blok tajuk (y > 690 pt) sentiasa dibuang.
- `ortho.js`, `spec_m.js`, `lib.js`: tangkap paparan ortografik model pada skala lukisan (Playwright; `THREE_PKG` = isi pakej `three@0.128.0`, `V4URL` = alamat pelayan statik tempatan).
- `tindih.py`: tindih garisan PDF (merah) di atas paparan model.
- `pemetaan.md`: formula pemetaan koordinat halaman → koordinat model bagi setiap lembaran.

Dapatan dan pembetulan: [`../../AUDIT.md`](../../AUDIT.md).
