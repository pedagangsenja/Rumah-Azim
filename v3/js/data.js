/* Banglo Azim 3D v3 — data daripada set lukisan tender AZR DEC2026 (M1001–M1008, D1001–D9004). Koordinat pelan dalam meter: x = sepanjang grid 1→6, y = sepanjang grid C→A; aras dari tanah. */
'use strict';

/* Aras (m dari tanah): FFL +0.50, kawasan basah/luar 0.45, rasuk bumbung 3.80, siling ≈FFL+2.85, siling bilik air FFL+2.40 */
const FFL=.5, BASE=.45, T=.15, PLATE=3.8, CEIL=FFL+2.85, CEILW=FFL+2.4;

const FIN={
  padova:  {base:'#efefeb',grout:'#d3d3cf',pw:2.4,ph:1.2,vein:true,seed:11,rough:.3, nama:'Padova White', kod:'Guocera SX-PDV1PR · 1200×600 · polished'},
  castello:{base:'#e4e2dc',grout:'#c6c3bc',pw:1.2,ph:1.2,speck:true,seed:13,rough:.75, nama:'Castello White', kod:'Guocera GY-CTL1MR · 600×600 · microstep'},
  timber:  {kind:'timber',pw:1.088,ph:2.6,seed:17,rough:.7, nama:'Spotted Gum', kod:'Ekowood · jalur kayu lebar 136 mm · matt'},
  norwich: {base:'#eae8e2',grout:'#cdcac2',pw:0.6,ph:1.2,seed:19,rough:.75, nama:'Norwich White', kod:'Kimgress SS-NOW1N6 · 300×600 · natural matt'},
  orche:   {base:'#b87945',grout:'#7e4f2a',pw:1.2,ph:0.6,wood:true,stagger:true,seed:23,rough:.8, nama:'Wood Collection Orche', kod:'Kimgress A36AHV2DMBN · 300×600 · structured matt'},
  trav:    {base:'#e7dabe',grout:'#c8b994',pw:1.2,ph:0.6,speck:true,stagger:true,seed:29,rough:.6, nama:'Travertine Cream', kod:'Kimgress A36TV2LME · 300×600 · flat satin'}
};
/* ================= Data maklumat (jadual lukisan) ================= */
const INFO={
  W1:{t:'W1 · Tingkap bilik tidur',ref:'D3002 · M1003',rows:[['Jenis','Casement aluminium 2 daun (600 + 600) + panel kaca tetap atas 300 mm'],['Saiz','1200 × 2100 mm, ambang 300 mm (kepala 2400)'],['Kaca','Kaca keselamatan terbaja berwarna'],['Bingkai','Aluminium, salutan serbuk hitam matte (EC06, D1007)'],['Kedudukan','Bilik 4 & 3 di tengah bilik; Bilik 2: 375 mm dari kedua-dua dinding; Bilik 1: 600 mm dari dinding Bilik Air 1 (M1003, keratan B-B)'],['Kuantiti','4 (semua bilik tidur)'],['Nota','E2 tulis 1275 untuk Bilik 1; model ikut jadual 1200 — perlu sahkan']]},
  W2:{t:'W2 · Tingkap sempit',ref:'D3002 · M1003',rows:[['Jenis','Top-hung aluminium + panel kaca tetap atas'],['Saiz','450 × 2100 mm, ambang 300 mm'],['Kaca','Kaca keselamatan terbaja berwarna'],['Kedudukan Bilik 1','1050 / 300 / 300 mm dari muka luar dinding grid C'],['Kuantiti','5 (Bilik 1: 3, Ruang tamu: 2)']]},
  W3:{t:'W3 · Tingkap bilik air',ref:'D3002 · M1003',rows:[['Jenis','Top-hung atas + kaca tetap bawah'],['Saiz','750 × 900 mm, ambang 1200 mm'],['Kaca','Kaca frosted / obscure terbaja'],['Kuantiti','2 (Bilik air 1 & 2)']]},
  W4:{t:'W4 · Tingkap bilik air 3',ref:'D3002',rows:[['Jenis','Top-hung aluminium 2 panel (525 + 525)'],['Saiz','1050 × 450 mm, ambang 1650 mm'],['Kaca','Kaca frosted / obscure terbaja'],['Kuantiti','1']]},
  W5:{t:'W5 · Tingkap dapur',ref:'D3002',rows:[['Jenis','Gelangsar 4 panel: 2 tetap di tepi, 2 gelangsar di tengah'],['Saiz','3150 × 600 mm (4 × 788), ambang 1000 mm'],['Kaca','Kaca jernih / berwarna terbaja'],['Kuantiti','1']]},
  W6:{t:'W6 · Tingkap kaca tetap ruang tamu',ref:'D3002',rows:[['Jenis','Kaca tetap dalam satu bingkai aluminium keliling; 4 keping kaca sama (≈525 mm) bercantum dengan sambungan nipis, tiada mullion aluminium (D3002, E1)'],['Saiz','2100 × 2100 mm, ambang 300 mm'],['Kaca','Kaca terbaja (tertakluk kelulusan arkitek)'],['Kuantiti','1 (menghadap lanai)']]},
  MD1:{t:'MD1 · Pintu masuk utama',ref:'D3001 · E1',rows:[['Jenis','Pintu kayu pejal satu daun'],['Saiz','1000 × 2400 mm (jadual D3001 & E1); pelan kunci D3001 tulis 0900 — perlu sahkan'],['Daun','Kayu pejal 44 mm'],['Perkakasan','Pemegang tarik tetap di kedua-dua belah, kunci mortis deadlock'],['Warna','EC05B jati semula jadi, Natural Teak Brown #96704F (D1007)'],['Lokasi','Lanai ke ruang tamu (1)']]},
  D1:{t:'D1 · Pintu dapur ke yard',ref:'D3001 · D1007',rows:[['Jenis','Pintu kayu pejal satu daun'],['Saiz','900 × 2100 mm'],['Ambang','Batu tumit konkrit 100 mm'],['Warna','EC05B jati semula jadi (pintu kayu luar, D1007)'],['Lokasi','Dapur ke yard (1)']]},
  D2:{t:'D2 · Pintu bilik tidur',ref:'D3001',rows:[['Jenis','Pintu flush kayu satu daun'],['Saiz','900 × 2100 mm'],['Daun','Papan lapis 38 mm, lipping kayu keras'],['Bingkai','Keluli lembut tekan, salutan serbuk'],['Warna','Tidak dinyatakan (model kekal warna kayu v1)'],['Kuantiti','4 (semua bilik tidur)']]},
  D3:{t:'D3 · Pintu bilik air',ref:'D3001',rows:[['Jenis','Pintu lipat (bi-fold) panel komposit aluminium, corak louver'],['Saiz','750 mm pada pelan (jadual tulis 900) × 2100 mm — perlu sahkan'],['Ambang','Batu tumit konkrit 100 mm'],['Kuantiti','3 (Bilik air 1, 2, 3)']]},
  GD1:{t:'GD1 · Pintu kaca lipat balkoni',ref:'D3001',rows:[['Jenis','Pintu kaca lipat aluminium 4 panel + panel tetap atas 300 mm'],['Saiz','2700 × 2100 mm (jumlah 2400 dengan panel atas)'],['Kaca','Kaca keselamatan terbaja berwarna'],['Lokasi','Ruang makan ke balkoni (1); 450 mm ke dalam dari grid A, 375 mm dari grid 3 (M1003, D3002, keratan 2-1)']]},
  KANOPI:{t:'Papak kanopi balkoni',ref:'M1006 (keratan 2-1) · D1009',rows:[['Binaan','Papak konkrit bertetulang tergantung 100 mm'],['Aras','Bawah papak pada kepala GD1 (FFL + 2400)'],['Unjuran','≈ 950 mm dari muka GD1 (diukur pada skala 1:50)'],['Kemasan','Lepa, EC01 putih pudar hangat (D1009)'],['Lampu','1 lampu siling di bawah papak (D9001)']]},
  GD2:{t:'GD2 · Pintu kaca dapur',ref:'D3001',rows:[['Jenis','Pintu kaca aluminium berengsel + panel kaca tetap atas'],['Saiz','900 × 2100 mm (jumlah 2850 dengan panel atas)'],['Kaca','Kaca keselamatan terbaja jernih'],['Lokasi','Ruang makan ke dapur (1)']]},
  WALL:{t:'Dinding',ref:'D7001 · M1006 · D1007 · D1009',rows:[['Binaan','Bata 110 mm + lepa simen-pasir 20 mm kedua-dua muka'],['Tebal','≈150 mm'],['Tinggi','FFL ke rasuk bumbung 3300 mm'],['Luar','EC01 putih pudar hangat, Nippon Weatherbond Quartz #E6E1D5 (D1007)'],['Dalam','WF01 putih pudar hangat, Nippon EasyWash (D1009); kod warna tidak dinyatakan, model guna warna EC01']]},
  COL:{t:'Tiang & rasuk konkrit',ref:'M1005 · D1007 · D1009',rows:[['Binaan','Konkrit bertetulang 200 × 200 mm'],['Warna','Lanai & teres: EC02 greige #B2A89A; yard & balkoni: EC01 (D1009)'],['Lokasi','Bucu yard, lanai dan teres (grid 7)']]},
  PLINTH:{t:'Plinth',ref:'D1007',rows:[['Warna','EC03 kelabu sederhana #8C8983'],['Kedudukan','Jalur dari aras tanah ke FFL (≈0–500 mm) sekeliling rumah']]},
  RAIL:{t:'Pagar besi',ref:'D6001–D6004 · D1007',rows:[['Tinggi','900 mm dari FFL (nota); E3, E4 dan butiran D6001–D6004 tunjuk 850 mm'],['Bahan','Besi lembut, salutan serbuk'],['Warna','EC06 hitam matte #27292A (D1007)'],['Susunan','Pemegang atas 50×10 mm; bar isian menegak 40×10 mm @ 100 mm c/c (nota tulis "horizontal bar" — perlu sahkan)'],['Tapak','Plat asas 100×100×6 mm, 2 bolt sauh (D6002)'],['Lokasi','Yard, lanai (termasuk sisi tangga), balkoni']]},
  STEPS:{t:'Anak tangga',ref:'D7006 · D7007',rows:[['Ukuran','Naik 100 mm, jejak 300 mm, stepnose bucu bulat'],['Lanai','3 naik dari lanai, jejak bawah 900 mm, lebar 1 050 mm selepas pier 300 mm (D6002)'],['Yard','3 naik dari yard, jejak 300 mm, lebar 900 mm, dalam 900 mm terakhir sebelum apron (D6001, D7006)'],['Kemasan','Jubin homogenous ±10 mm atas screed 1:3']]},
  ROOF:{t:'Bumbung',ref:'M1004 · M1005 · D5001 · D1007',rows:[['Bentuk','Limas, dengan gable di atas lanai & teres'],['Jubin','Jubin konkrit interlocking + rabung, bubung & verge sepadan'],['Warna','EC04A Monier Elabana, Ebony (arang) #454846'],['Cerun','30°'],['Aras','Rasuk bumbung +3.80 m; rabung ≈+6.40 m (anggaran maksimum M1005)'],['Cucur atap','725 mm dari muka dinding'],['Lurah (valley)','Talang logam prabentuk'],['Fascia','EC04B PRIMAplank kelabu arang #27292A'],['Sofit','CF04 PRIMAflex 6 mm, EC07 Angelic Frost NP 1002 #F5F2E9 (D4002)']]},
  GABLE:{t:'Dinding gable lanai & teres',ref:'D1007 · M1005 (E1)',rows:[['Kemasan','EC05A PRIMAplank Klassik Woodgrain 7.5 × 230 × 3660 mm, dipasang mendatar'],['Warna','Natural Teak Brown #96704F'],['Bolong','Bolong udara di tengah gable'],['Kedudukan','Atas rasuk teres, grid 6 + 1200']]},
  VP:{t:'Paip udara (VP)',ref:'M1001 · M1002',rows:[['Saiz','uPVC Ø100 mm'],['Ketinggian','Sekurang-kurangnya 600 mm (M1001) / 900 mm (M1002) di atas bumbung, dengan cowl'],['Lokasi','VP1 Bilik Air 1, VP2 Bilik Air 2, VP3 Bilik Air 3']]},
  DB:{t:'Papan agihan (DB)',ref:'D9001',rows:[['Lokasi','Dinding grid B dalam ruang tamu, sebelah MD1'],['Ketinggian','Bawah papan 1800 mm dari FFL']]},
  TILEW:{t:'Jubin dinding bilik air',ref:'D1001–D1004',rows:[['Jubin','Kimgress Travertine A36TV2LME · 300×600 · Cream · flat satin'],['Susunan','Mendatar, lantai ke siling, semua bilik air']]},
  KITKAT:{t:'Jubin ciri Kit Kat',ref:'D1001 · D1002',rows:[['Jubin','GNG & TTC Kit Kat KBT CT-CZ0919Y · 300×300 · Deep Brown, glazed'],['Lokasi','Bilik Air 1, dinding 2 & 4, dari ≈900 mm ke siling']]},
  SILLQ:{t:'Ambang dalam kuarza (W3)',ref:'D8001',rows:[['Bahan','Batu kuarza 120 × 20 mm, alur titis 5 × 5 mm'],['Lokasi','Tingkap W3 Bilik air 1 & 2'],['Unjuran','45 mm dari muka jubin']]},
  SILLW:{t:'Ambang dalam kayu (W5)',ref:'D8002',rows:[['Ambang','Kayu pejal 100 × 40 mm, dimeterai & varnis'],['Bingkai','Kayu pejal 60 × 40 mm di sekeliling bukaan'],['Lokasi','Tingkap dapur W5']]},
  SKIRT:{t:'Skirting aluminium',ref:'D7001',rows:[['Profil','Aluminium 80 mm tinggi, warna ikut pilihan arkitek'],['Pemasangan','Pelekat MS polimer hibrid, sendi mitre 45° atau penyambung buatan kilang'],['Lokasi','Dinding ruang kering (model: ruang tamu, makan, dapur, bilik tidur)']]},
  SILL:{t:'Ambang tingkap luar',ref:'D3002 · D8001 · D8002',rows:[['Bahan','Aluminium / konkrit'],['Kecerunan','Condong ke luar']]},
  DRAIN:{t:'Longkang U',ref:'M1002 · M1008',rows:[['Jenis','Longkang U konkrit pratuang 300 mm atas alas konkrit, condong mengalir'],['Kedudukan','Apron 600 mm + longkang 300 mm dari muka dinding'],['Saluran keluar','Sump 600 × 600 di bucu grid 1/A, paip uPVC ke titik lepasan (M1008)'],['Penutup','Papak konkrit di sisi teres']]},
  APRON:{t:'Apron konkrit',ref:'M1008',rows:[['Kemasan','Konkrit, lepa simen-pasir, condong menjauhi bangunan ke longkang (1:50)'],['Aras','+50 mm dari tanah'],['Lebar','600 mm dari muka dinding']]},
  CEIL:{t:'Siling gipsum (CF01)',ref:'D4001 · D4002',rows:[['Bahan','Papan gipsum Knauf 9.5 mm pada rangka logam bergalvani tergantung'],['Tinggi','2850 mm dari FFL'],['Lokasi','Ruang tamu, ruang makan, bilik tidur, laluan'],['Bulkhead','CF03 cove / pelmet di ruang tamu, ruang makan, Bilik 1 dan Bilik Air 1']]},
  CEILMR:{t:'Siling gipsum tahan lembap (CF02)',ref:'D4002',rows:[['Bahan','Papan gipsum MR (tahan lembap)'],['Tinggi','Bilik air 2400 mm dari FFL; dapur 2850 mm'],['Lokasi','Dapur dan bilik air']]},
  SOFFIT:{t:'Siling sofit luar (CF04)',ref:'D4002 · D1007',rows:[['Bahan','Papan simen gentian PRIMAflex 6 mm'],['Warna','EC07 Angelic Frost NP 1002 #F5F2E9'],['Lokasi','Lanai, teres, yard, cucur atap']]},
  DL:{t:'Lampu downlight terbenam',ref:'D9001',rows:[['Jenis','Recess down light (mentol boleh ganti)'],['Lokasi','Dapur (6), ruang makan & laluan, ruang tamu, Bilik 1']]},
  CL:{t:'Lampu siling',ref:'D9001',rows:[['Jenis','Ceiling light (mentol boleh ganti)'],['Lokasi','Bilik 2–4, bilik air, yard, lanai, teres, balkoni'],['Bilik 3 & 4','6 titik: 900 mm dari dinding, 675 mm ke kiri/kanan kipas']]},
  FAN:{t:'Kipas siling',ref:'D9001 · M1006',rows:[['Lokasi','Tengah Bilik 1–4, dapur, ruang tamu dan lanai; tiada kipas di ruang makan (D9001 DEC2026)'],['Pemasangan','Pada anggota keluli kekuda bumbung, bukan pada papan siling']]},
  TRACK:{t:'Trek lampu',ref:'D9001',rows:[['Jenis','Tracker surface, penyambung L, pemacu trek'],['Saiz','Ruang tamu & Bilik 1 ≈3135 × 2135 mm; ruang makan ≈2135 × 1135 mm + trek tengah'],['Lampu','Spotlight, floodlight, linear spotlight dan suspend spotlight']]},
  SPOT:{t:'Lampu trek',ref:'D9001',rows:[['Jenis','Trackline spotlight / floodlight / linear spotlight'],['Kedudukan','Pada trek; diukur daripada simbol pelan 1:50 (≈)']]},
  PEND:{t:'Lampu gantung meja makan',ref:'D9001',rows:[['Jenis','Trackline suspend spotlight × 4'],['Kedudukan','Trek tengah di atas meja makan']]},
  PENDL:{t:'Lampu gantung hiasan pintu masuk',ref:'D9001',rows:[['Jenis','Entrance pendant decoration light'],['Kedudukan','Lanai: 600 mm dari dinding grid 5, 800 mm dari grid B']]},
  STEPL:{t:'Lampu anak tangga',ref:'D9001',rows:[['Jenis','Outdoor steplight'],['Lokasi','Kedua-dua sisi tangga lanai (3 + 3) dan sisi tangga yard (3)'],['Ketinggian','Lukisan: 50 mm dari FFL; model pada muka sisi setiap anak tangga (≈)']]},
  LED:{t:'Jalur LED pelmet (CF03)',ref:'D4001 · D9001',rows:[['Jenis','LED strip untuk cove light pelmet'],['Lokasi','Ruang tamu (W6, 2275 mm), ruang makan (GD1, 3300 mm), Bilik 1 (W1 & W2), cove Bilik Air 1 (dua dinding panjang)'],['Dalam','250 mm dari muka dinding']]},
  WL:{t:'Lampu dinding luar',ref:'D9001',rows:[['Ketinggian','2100 mm dari FFL'],['Lokasi','Dinding luar grid C, 1, 6, A dan tiang teres grid 7']]},
  WC1:{t:'WC satu keping (Bilik air 1)',ref:'D2001 · D2002',rows:[['Model','Johnson Suisse WBSC950218WW Venice Rimless one-piece'],['Kuantiti','1']]},
  WC2:{t:'WC close-couple (Bilik air 2)',ref:'D2001 · D2005',rows:[['Model','Sericite WC 1026 / LC 5026 Rhodium wash down'],['Kuantiti','1']]},
  SQ:{t:'Mangkuk tandas cangkung (Bilik air 3)',ref:'D2001 · D2007',rows:[['Model','Sericite SQ7004 Regal square, tangki PVC tuil'],['Butiran','Stepnose bucu bulat, kawasan cangkung dp 75 mm'],['Stepnose','MML Bone Natural 107 · 197 × 75 mm (D1001)']]},
  B1:{t:'Sinki atas kaunter (Bilik air 1)',ref:'D2001 · D2002',rows:[['Sinki','Johnson Suisse WBVC950143WW Valencia slim, putih matte'],['Pili','Johnson Suisse WBFA301351CP Trento tuil tinggi'],['Perangkap','WBFT400992CP brass bottle trap'],['Kaunter','Meja konkrit 100 mm berjubin, tinggi 850 mm']]},
  B2:{t:'Sinki dinding (Bilik air 2 & 3)',ref:'D2001',rows:[['Sinki','Sericite WB 2027 Natralite 345 × 305 × 125 mm'],['Pili','Sericite SR91020 tuil tunggal air sejuk'],['Sisa','Sericite A70001 pop-up 32 mm']]},
  SHW1:{t:'Pancuran (Bilik air 1)',ref:'D2001',rows:[['Model','Johnson Suisse WBFA301568CP Trento mixer dinding + palang gelangsar'],['Perangkap lantai','Evans SG-668ST linear 600 mm keluli tahan karat']]},
  SHW2:{t:'Pancuran (Bilik air 2 & 3)',ref:'D2001',rows:[['Kepala','Sericite SH60005 + lengan A70006 150 mm'],['Injap','Sericite SR16002 tuil tersembunyi'],['Perangkap lantai','Sericite A70004C 5" × 5"']]},
  HB:{t:'Bidet tangan',ref:'D2001',rows:[['Model','Johnson Suisse WBFA301562CP, hos 1.2 m, injap sudut']]},
  WTHS:{t:'Pili dengan semburan tangan',ref:'D2001',rows:[['Model','Sericite SR16012 pili dinding 2 hala + SR12022']]},
  TR:{t:'Penyangkut jubah berkembar (Bilik air 1)',ref:'D2001 · D1002',rows:[['Model','Johnson Suisse WBBA100379 Cesena double robe hook'],['Kedudukan','Dinding sisi pancuran, ≈1480 mm dari lantai (D1002)']]},
  TH1:{t:'Gelang tuala (Bilik air 1)',ref:'D2001 · D1002',rows:[['Model','Johnson Suisse WBBA100268CP Trendy towel ring 20 cm'],['Kedudukan','Dinding pintu, sebelah sinki, ≈1300 mm dari lantai (D2002, D2004 C-C)']]},
  TH2:{t:'Penyangkut jubah berkembar (Bilik air 2 & 3)',ref:'D2001 · D1003 · D1004',rows:[['Model','Sericite A70035 stainless steel double robe hook'],['Ketinggian','Tidak dinyatakan; model ≈1500 mm']]},
  SHF:{t:'Rak (Bilik air 1)',ref:'D2002 · D2004',rows:[['Model','Evans EVAH31002 sole gun metal single shelf 430 mm'],['Kedudukan','Di bawah tingkap W3, atas WC; tinggi ≈1120 mm (diukur pada skala 1:25)']]},
  WTW:{t:'Pili dinding (Bilik air 1)',ref:'D2001 · D1002',rows:[['Model','Johnson Suisse WBFA300769CP Ferla-N single lever ½" bib tap'],['Kedudukan','Dinding sisi pancuran, ≈620 mm dari lantai']]},
  MR:{t:'Cermin LED (Bilik air 1)',ref:'D2001',rows:[['Model','Evans LW03 cermin bujur LED 900 × 500 mm'],['Cahaya','3 warna']]},
  FURN:{t:'Perabot',ref:'M1004',rows:[['Sumber','Susun atur perabot M1004'],['Skop','Indikatif; pemasangan masa depan oleh pemilik, di luar skop tender'],['Saiz','Anggaran sahaja']]},
  KIT:{t:'Kabinet dapur',ref:'M1004 · M1006 · D1009',rows:[['Kaunter','Tinggi 900 mm, bentuk U: dinding yard, dinding W5 dan dinding ruang makan'],['Dapur masak & sinki','Kedua-duanya di bawah tingkap W5'],['Kabinet atas','Di atas W5 dan di dinding ruang makan; tidak di atas peti sejuk kerana unit AC dalam di situ (D9003)'],['Skop','Kabinet, kaunter dan splashback di luar kontrak (D1009)'],['Nota','Saiz anggaran daripada pelan perabot dan keratan']]},
  AC:{t:'Penghawa dingin (split, masa depan)',ref:'D9003 · D9004',rows:[['Unit dalam','7: dapur, ruang makan, ruang tamu, Bilik 1–4; titik sambungan 2550 mm dari FFL, unit 150 mm di bawah siling'],['Unit luar','7, atas pendakap di dinding luar; ruang bebas 2600 mm dari tanah (D9004)'],['Kondensat','Paip uPVC ke longkang perimeter'],['Skop','Unit dipasang kemudian; kapasiti tidak dinyatakan']]},
  PATH:{t:'Laluan simen-pasir',ref:'M1008',rows:[['Kemasan','Screed simen-pasir, kemasan berus tidak licin'],['Lebar','Laluan 1: 1050 mm (hujung grid 1); laluan 2: 1350 mm (grid 6–7)'],['Panjang','Dari apron grid A ke anjung kereta sedia ada (berubah)'],['Aras','Condong mengikut aras anjung kereta sedia ada; kontraktor sahkan di tapak']]},
  PAVE:{t:'Papak turapan konkrit pratuang',ref:'M1007 · M1008',rows:[['Kemasan','Kelabu semula jadi'],['Kawasan','2700 × 6000 mm, sebelah teres di luar grid 7'],['Aras','+50 mm'],['Saiz papak','Ikut cadangan kontraktor (model ≈540 mm)']]},
  PORCH:{t:'Anjung kereta sedia ada',ref:'M1007 · M1008',rows:[['Status','Sedia ada, di luar skop; konteks sahaja'],['Saiz','Anggaran daripada pelan 1:100']]},
  SETBACK:{t:'Garisan anjakan',ref:'M1007 · M1008',rows:[['Jalan berturap','6100 mm dari sempadan'],['Jalan dalam','3050 mm dari sempadan'],['Nota','Dilukis daripada sempadan M1001 (≈)']]},
  SWPIPE:{t:'Paip lepasan air ribut',ref:'M1008',rows:[['Jenis','Paip uPVC dengan injap kepak sehala dan batu pitching di hujung'],['Laluan','Sump ke titik lepasan di luar sempadan selatan (bendang)'],['Nota','Lokasi akhir, aras invert dan saiz paip tertakluk pengesahan di tapak']]}
};

/* ================= Bilik (luas ikut M1003) ================= */
const ROOMS=[
  {id:'yard', n:'Yard', a:'4.86', f:'orche', lv:.45, r:[[0,5.1,1.8,6.9],[0.9,6.9,1.8,7.8]], full:[0,5.1,1.8,7.8], c:'SOFFIT', ch:CEIL},
  {id:'ba3', n:'Bilik Air 3', a:'2.16', f:'trav', lv:.45, r:[[0,3.9,1.8,5.1]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'dapur', n:'Dapur', a:'12.87', f:'castello', lv:.5, r:[[1.8,3.9,5.1,7.8]], c:'CEILMR', ch:CEIL},
  {id:'makan', n:'Ruang Makan', a:'15.39', f:'padova', lv:.5, r:[[5.1,3.9,8.4,7.35],[6,1.8,7.2,3.9]], at:[6.75,5.9], c:'CEIL', ch:CEIL},
  {id:'tamu', n:'Ruang Tamu', a:'15.21', f:'padova', lv:.5, r:[[8.4,3.9,12.3,7.8]], c:'CEIL', ch:CEIL},
  {id:'lanai', n:'Lanai', a:'10.53', f:'orche', lv:.45, r:[[12.3,3.9,13.5,7.8],[13.5,3.9,15,4.275],[13.5,5.325,15,7.8]], full:[12.3,3.9,15,7.8], at:[13.65,6.1], c:'SOFFIT', ch:CEIL},
  {id:'balkoni', n:'Balkoni', a:'2.52', f:'orche', lv:.45, r:[[5.1,7.35,8.4,8.1]], s:.7, lift:.2, c:null},
  {id:'b4', n:'Bilik 4', a:'11.70', f:'norwich', lv:.5, r:[[0,0,3,3.9]], c:'CEIL', ch:CEIL},
  {id:'b3', n:'Bilik 3', a:'11.70', f:'norwich', lv:.5, r:[[3,0,6,3.9]], c:'CEIL', ch:CEIL},
  {id:'ba2', n:'Bilik Air 2', a:'2.16', f:'trav', lv:.45, r:[[6,0,7.2,1.8]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'b2', n:'Bilik 2', a:'9.45', f:'norwich', lv:.5, r:[[7.2,0,9.3,3.9],[9.3,1.8,9.9,3.9]], at:[8.25,2.3], c:'CEIL', ch:CEIL},
  {id:'ba1', n:'Bilik Air 1', a:'2.97', f:'trav', lv:.45, r:[[9.3,0,10.95,1.8]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'b1', n:'Bilik 1 (Utama)', a:'18.00', f:'timber', lv:.5, r:[[10.95,0,15,3.9],[9.9,1.8,10.95,3.9]], at:[12.9,2.0], cam:[14.6,3.5], c:'CEIL', ch:CEIL}
];

/* ================= Bukaan & dinding (D3001, D3002, M1003 — DEC2026) ================= */
const TYPES={
  W1:{w:1.2,sill:.3,h:2.1,k:'win',div:2,tr:[1.8]}, // DEC2026: 1200, 2 daun casement 600 + panel tetap atas 300
  W2:{w:.45,sill:.3,h:2.1,k:'win',div:1,tr:[1.8]},
  W3:{w:.75,sill:1.2,h:.9,k:'win',div:1,tr:[.45],frost:true},
  W4:{w:1.05,sill:1.65,h:.45,k:'win',div:2,frost:true},
  W5:{w:3.15,sill:1.0,h:.6,k:'win',div:4},
  W6:{w:2.1,sill:.3,h:2.1,k:'win',div:4,joint:true},
  GD1:{w:2.7,sill:0,h:2.4,k:'win',div:4,tr:[2.1]},
  GD2:{w:.9,sill:0,h:2.85,k:'gdoor',tr:[2.1]},
  MD1:{w:1.0,sill:0,h:2.4,k:'door'},
  D1:{w:.9,sill:0,h:2.1,k:'door'},
  D2:{w:.9,sill:0,h:2.1,k:'door'},
  D3:{w:.75,sill:0,h:2.1,k:'bifold'}
};
/* open: arah buka (±1); flip: engsel di hujung koordinat besar bukaan */
const op=(type,c,open,flip)=>Object.assign({type,c,open:open||1,flip:!!flip},TYPES[type]);
const WALLS=[
  /* Grid C (M1003, D3002, keratan B-B): W1 di tengah Bilik 4 & 3; Bilik 2 375/375; Bilik 1 600 dari muka dinding Bilik Air 1 */
  [0,0,15,0,[op('W1',1.5),op('W1',4.5),op('W3',6.6),op('W1',8.25),op('W3',9.75),op('W1',12.225)]],
  [15,0,15,4.2,[op('W2',1.2),op('W2',1.95),op('W2',2.7)]], // W2: 1050/300/300 dari muka luar grid C // dinding Bilik 1 diteruskan 300 ke lanai sebagai pier penuh (D6002, E1 '300')
  /* Yard sisi grid A: dinding x 1.0–1.8, bukaan 900 untuk tangga sahaja (E4, M1002, D7006) */
  [1.8,7.8,5.1,7.8,[op('W5',1.65)]],[1.075,7.8,1.8,7.8],[8.4,7.8,12.3,7.8,[op('W2',.675),op('W2',3.15)]],
  /* Balkoni separuh ke dalam (M1003, D6004, keratan 2-1): GD1 450 mm ke dalam dari grid A; tiada dinding pada grid A antara grid 3 dan 4 */
  [5.1,7.35,8.4,7.35,[op('GD1',1.725)]],[8.4,7.35,8.4,7.8],
  [0,0,0,5.1,[op('W4',4.5)]],
  [0,3.9,6.0,3.9,[op('D2',2.45,-1,1)]],
  [7.2,3.9,15,3.9,[op('D2',3.2,-1)]],
  /* Pintu Bilik 3 & Bilik 2 pada dinding koridor, 1050 dari dinding Bilik Air 2 (M1003, keratan 2-1) */
  [3,0,3,3.9],[6,0,6,3.9,[op('D2',3.375,1,1)]],[7.2,0,7.2,3.9,[op('D2',3.375,-1,1)]],
  [6,1.8,7.2,1.8,[op('D3',.45)]],
  [9.3,0,9.3,1.8],[9.3,1.8,10.95,1.8],[10.95,0,10.95,1.8,[op('D3',1.35,-1)]],[9.9,1.8,9.9,3.9],
  [1.8,3.9,1.8,7.8,[op('D3',.75,-1),op('D1',1.75)]],
  [0,5.1,1.8,5.1],
  [5.1,3.9,5.1,7.8,[op('GD2',.55)]],
  [12.3,3.9,12.3,7.8,[op('MD1',.8,1),op('W6',2.625)]]
];

/* ================= Anak tangga & pagar (D6001–D6004, D7006, D7007) ================= */
/* Jejak mengikut arah turun: 'x+' = turun ke arah +x. h = aras atas setiap jejak (m dari tanah). */
const STAIRS=[
  {id:'lanai', x1:13.5, y1:4.275, x2:15, y2:5.325, dir:'x+', d:[.3,.3,.9], h:[.35,.25,.15]}, // D6002: selepas pier 300, lebar 1 050
  {id:'yard',  x1:0,    y1:6.9,   x2:.9, y2:7.8,   dir:'y+', d:[.3,.3,.3],  h:[.35,.25,.15]}  // D7006/D6001: 3 jejak dalam 900 terakhir, naik 100 ke apron
];
/* [x1,y1,x2,y2,aras tapak]. Pagar sisi tangga lanai pada y 5.4 (zon 150 selepas tangga, D6002), aras atas rata (D6003) */
const RAILS=[
  [0,5.1,0,7.8,.45],
  [15,5.4,15,7.8,.45],[12.3,7.8,15,7.8,.45],[13.6,5.4,15,5.4,.45],
  [5.1,8.1,8.4,8.1,.45],[5.1,7.875,5.1,8.1,.45],[8.4,7.875,8.4,8.1,.45]
];
const COLS=[[0,7.8],[15,7.8],[16.1,7.7],[16.1,3.9]];
/* Papak kanopi 100 mm di atas balkoni pada kepala GD1 (keratan 2-1, unjuran diukur pada skala ≈) */
const KANOPI=[5.1,7.35,8.4,8.3];

/* ================= Siling tambahan, pelmet & downlight (D4001, D9001) ================= */
/* Sofit rata selain bilik: ceruk balkoni di bawah rasuk grid A, dan teres (keratan A-A) */
const SOFIT=[[5.1,7.35,8.4,7.725],[15.075,3.9,16.2,7.8]];
/* Pelmet langsir berjalur LED [x1,y1,x2,y2,aras siling]: tepi dalam pelmet 250 mm dari muka dinding (D4001 DEC2026) */
const PELMET=[
  [5.175,7.0,8.475,7.025,CEIL],                          // ruang makan, selari GD1 (3300)
  [11.95,5.45,11.975,7.725,CEIL],                        // ruang tamu, selari W6 (2275); tiada pelmet W2
  [11.475,.3,13.0,.325,CEIL],[14.65,.825,14.675,3.075,CEIL], // Bilik 1: W1 (grid C) & W2 (grid 6, 2250)
  [9.43,.3,10.875,.325,CEILW],[9.43,1.475,10.875,1.5,CEILW]  // cove Bilik Air 1, dua dinding panjang
];
/* Lampu (D9001 DEC2026, pelan 1:50; kedudukan daripada dimensi bertulis, selebihnya diukur pada skala ≈) */
/* Recess down light */
const DLS=[
  [2.775,4.575],[4.125,4.575],[2.775,5.625],[4.125,5.625],[2.775,6.675],[4.125,6.675], // dapur: 900 dari dinding, 1050 c/c
  [6.75,6.22],[6.75,5.47],[6.6,4.43],[6.6,3.3],              // ruang makan & laluan
  [9.28,6.83],[11.415,6.83],[8.41,4.43],[10.43,4.43],        // ruang tamu
  [10.42,3.07],[12.975,2.82],[12.975,1.075],[11.62,1.345]    // Bilik 1
];
/* Ceiling light */
const CLS=[
  [.9,6.45],[.9,4.5],                                              // yard, Bilik Air 3
  [6.75,7.72],                                                     // balkoni (bawah kanopi)
  [12.975,7.275],[14.325,7.275],[12.975,5.875],[14.325,5.875],     // lanai: 600 dari dinding
  [15.6,7.125],[15.6,5.95],[15.6,4.775],                           // teres
  [.825,.975],[1.5,.975],[2.175,.975],[.825,2.925],[1.5,2.925],[2.175,2.925],     // Bilik 4: 900 dari dinding, 675 c/c
  [3.825,.975],[4.5,.975],[5.175,.975],[3.825,2.925],[4.5,2.925],[5.175,2.925],   // Bilik 3
  [6.6,.9],                                                        // Bilik Air 2
  [7.875,2.925],[9.225,2.925],[7.875,.975],[8.625,.975],           // Bilik 2
  [10.125,.9]                                                      // Bilik Air 1
];
/* Kipas siling [x,y] (pusat ikut dimensi D9001) */
const FANS=[[1.5,1.95],[4.5,1.95],[8.25,1.875],[13.575,1.95],[3.45,5.625],[10.35,5.85],[13.65,6.575]];
/* Trek lampu [x1,y1,x2,y2] dan trek tengah ruang makan */
const TRACK={loops:[[5.685,5.285,7.82,6.42],[8.52,4.782,11.656,6.917],[11.19,.882,14.325,3.017]], lines:[[5.685,5.85,7.82,5.85]]};
/* Lampu pada trek [x,y,jenis]: s = spotlight, f = floodlight, l = linear, p = suspend (gantung) */
const SPOTS=[
  [5.685,5.85,'f'],[7.82,5.85,'f'],[6.374,5.85,'p'],[6.628,5.85,'p'],[6.882,5.85,'p'],[7.136,5.85,'p'],[7.6,5.285,'l'],
  [10.375,6.917,'f'],[8.52,5.85,'f'],[9.22,6.917,'s'],[11.5,6.917,'s'],[8.6,6.75,'s'],[11.58,6.75,'s'],[8.85,4.782,'s'],[11.13,4.782,'l'],
  [12.06,3.017,'l'],[12.975,3.017,'s'],[13.55,3.017,'f'],[14.17,3.017,'s'],[13.55,.882,'f'],[12.71,.882,'s'],[11.19,2.76,'s'],[11.19,1.33,'l']
];
const PENDL=[12.975,4.775]; // lampu gantung hiasan pintu masuk, lanai
/* Lampu dinding luar [x,y,arah] pada muka dinding, 2100 dari FFL */
const WLS=[[.525,-.075,'y-'],[7.5,-.075,'y-'],[14.475,-.075,'y-'],[-.075,1.95,'x-'],[15.075,3.225,'x+'],[15.075,.675,'x+'],
  [3.45,7.875,'y+'],[8.7,7.875,'y+'],[12.0,7.875,'y+'],[16.2,7.7,'x+'],[16.2,3.9,'x+']];
/* Lampu anak tangga [x,y,arah,aras]: muka sisi tangga lanai (y 4.275 & 5.325) dan tangga yard (x 0.9) */
const STEPL=[[13.72,4.275,'y+',.4],[14.01,4.275,'y+',.35],[14.33,4.275,'y+',.3],[13.72,5.325,'y-',.4],[14.01,5.325,'y-',.35],[14.33,5.325,'y-',.3],
  [.9,7.157,'x-',.4],[.9,7.445,'x-',.35],[.9,7.734,'x-',.3]];
const DBPOS=[11.65,3.975]; // papan agihan: dinding grid B, sisi ruang tamu (D9001)

/* ================= Bumbung (M1004, M1005, D5001) ================= */
/* Cucur 725 mm dari muka dinding = 0.80 m dari grid. Cerun 30°. Rabung utama ≈ +6.40 m (anggaran maksimum M1005).
   Gable di atas lanai & teres: rabung di tengah lanai (y = 5.85), hujung pada grid 6 + 1.2 + 0.8. */
const RF={x0:-.8, x1:15.8, y0:-.8, y1:8.6, ridge:6.4, pitch:Math.PI/6, gx:17.0, gy:5.85, depth:.25, gableX:16.2};

/* ================= Kemasan dinding bilik air (D1001–D1004) ================= */
/* kit: sisi dinding berjubin Kit Kat ('y1' = sisi y kecil, 'y2' = sisi y besar, 'x1', 'x2'); kz = tinggi mula dari lantai */
const WTILE={ba1:{kit:['y1','y2'],kz:.9}, ba2:{}, ba3:{}};

/* ================= Paip udara VP (M1001, M1002) ================= */
const VPIPE=[{n:'VP1',x:9.33,y:-.13},{n:'VP2',x:6.0,y:-.13},{n:'VP3',x:-.13,y:3.9}]; // M1002 & E2/E3, diukur pada skala 1:100

/* ================= Tapak (M1001, M1002) ================= */
/* Utara ke arah jalan berturap (+x), seperti anak panah semua helaian. Bering M1001 dirujuk pada sisi rumah keluarga (0°);
   utara sebenar (Google Earth) ialah paksi +x diputar 8.9° ke arah +y. Sempadan ikut bering & jarak M1001 (dilalui lawan arah jam).
   Grid 1 → sempadan selatan (bendang) 3 000 (bertulis); grid A → sempadan barat (rumah keluarga) ≈ 1.52 m (diukur pada skala 1:100). */
const UTARA=8.9; // darjah: sudut utara sebenar dari paksi +x pelan, lawan arah jam (ke arah +y)
const LOT=[[-3,9.322],[23.94,9.322],[24.534,-6.757],[-3,-2.678]];
const LOT_SIDES=[['Barat','26.94 m','S 0°00′00″ W','rumah keluarga'],['Utara','16.09 m','S 87°52′59″ W','jalan berturap'],['Timur','27.83 m','N 8°26′09″ E','jalan dalam'],['Selatan','12.00 m','N 90°00′00″ E','bendang']];
/* Jalan: konteks sahaja, lebar anggaran. off = jarak tepi dalam dari sempadan, w = lebar */
const ROADS=[{side:1,off:.6,w:3.4,ext:[30,30],k:'asphalt',n:'Jalan berturap'},{side:2,off:.4,w:3.0,ext:[4,25],k:'laterite',n:'Jalan dalam (tanah)'}];
/* Pokok sedia ada (M1001): pusat & jejari kanopi pada pelan */
const TREES=[
  {k:'kelapa',x:-5.6,y:11.6,r:2.5,n:'Pokok kelapa sedia ada'},
  {k:'mangga',x:21.86,y:2.3,r:2.05,n:'Pokok mangga sedia ada'},
  {k:'rendang',x:8.8,y:11.85,r:1.47,n:'Pokok sedia ada'}
];
/* Kemudahan tapak & kerja luar (M1007, M1008, D2011, D2012; diukur pada skala 1:75 ≈); z = aras tapak */
const UTIL=[
  {k:'ist',x:-.19,y:-2.44,d:1.5,t:'Tangki septik individu (IST)',rows:[['Jenis','Diluluskan SPAN, saiz ikut cadangan kontraktor'],['Diameter dilukis','Ø1500 mm'],['Tapak','Papak asas anti-apung (M1008)']]},
  {k:'sp',x:1.37,y:-2.44,d:1.2,t:'Lubang serapan (soakaway, SP)',rows:[['Diameter dilukis','Ø1200 mm'],['Tapak','Papak asas anti-apung (M1008)'],['Nota','Saiz & kedalaman ikut cadangan kontraktor']]},
  {k:'ic',x:7.2,y:-1.32,t:'Kebuk pemeriksaan IC 1'},{k:'ic',x:3.0,y:-1.32,t:'Kebuk pemeriksaan IC 2'},{k:'ic',x:-1.32,y:7.8,t:'Kebuk pemeriksaan IC 3'},
  {k:'ic',x:-1.32,y:3.92,t:'Kebuk pemeriksaan IC 4'},{k:'ic',x:-1.32,y:-1.32,t:'Kebuk pemeriksaan IC 5'},
  {k:'sump',x:-1.98,y:8.63,t:'Sump 600 × 600 mm',rows:[['Binaan','Konkrit bertetulang, jeriji boleh tanggal'],['Saluran keluar','Paip uPVC air ribut ke titik lepasan (M1008)'],['Aras invert','Perlu disahkan']]},
  {k:'slab',x:-1.585,y:10.65,w:2.33,l:2.14,t:'Papak asas RC bersama (tangki & pam)',rows:[['Binaan','Papak konkrit bertetulang'],['Skop','Pembangunan masa depan (M1008)'],['Saiz dilukis','≈2330 × 2140 mm']]},
  {k:'tank',x:-1.92,y:10.81,z:.1,d:1.23,h:2.08,t:'Tangki air 1,500 liter',rows:[['Saiz','Ø1230 × 2080 mm'],['Tapak','Papak asas RC bersama dengan kebuk pam'],['Skop','Pembangunan masa depan (M1008)']]},
  {k:'pump',x:-.55,y:11.1,z:.1,w:.9,l:.6,h:1.0,t:'Kebuk pam penggalak',rows:[['Saiz dalam','≈900 × 600 × 1000 mm'],['Skop','Pembangunan masa depan (M1008)']]},
  {k:'well',x:11.59,y:12.95,d:1.2,t:'Perigi sedia ada (dikekalkan)',rows:[['Status','Sedia ada, dikekalkan (M1008)']]},
  {k:'gt',x:9.45,y:-.23,z:.05,t:'Gully trap GT 1',rows:[['Lokasi','Apron di luar Bilik Air 1, sebelah VP 1'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'gt',x:6.15,y:-.23,z:.05,t:'Gully trap GT 2',rows:[['Lokasi','Apron di luar Bilik Air 2, sebelah VP 2'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'gt',x:-.17,y:4.08,z:.05,t:'Gully trap GT 3',rows:[['Lokasi','Apron di luar Bilik Air 3, sebelah VP 3'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'grt',x:2.17,y:8.05,z:.05,w:.6,l:.3,t:'Perangkap gris (GRT)',rows:[['Lokasi','Di luar dinding dapur (grid A, dekat grid 2)'],['Saiz dilukis','≈600 × 300 mm'],['Jenis','Ikut cadangan kontraktor']]},
  {k:'wtp',x:1.27,y:9.0,t:'Pili air luar OWT 1',rows:[['Lokasi','Di luar longkang grid A, dekat hujung grid 1'],['Perangkap','FT5 di bawah pili (D2011)']]},
  {k:'wtp',x:14.56,y:9.0,t:'Pili air luar OWT 2',rows:[['Lokasi','Di luar longkang grid A, dekat grid 6'],['Perangkap','FT5 di bawah pili (D2011)']]},
  {k:'wtp',x:15.65,y:-1.3,t:'Pili air luar OWT 3',rows:[['Lokasi','Bucu teres sisi lorong'],['Perangkap','FT5 di bawah pili (D2011)']]},
  {k:'ft',x:1.67,y:7.66,z:.45,t:'Perangkap lantai (FT4) yard',rows:[['Lokasi','Bucu yard, untuk mesin basuh']]},
  {k:'ft',x:2.575,y:7.025,z:.5,t:'Perangkap lantai (FT3) dapur',rows:[['Lokasi','700 mm dari muka dinding grid A dan dinding yard']]},
  {k:'wt',x:1.725,y:7.44,z:.45,t:'Pili air WT 2 (yard)',rows:[['Lokasi','Dinding dapur, sisi yard'],['Ketinggian','1000 mm dari lantai yard (keratan 1-1)']]},
  {k:'outlet',x:-6.2,y:8.7,t:'Titik lepasan air ribut',rows:[['Binaan','Hujung paip uPVC, injap kepak sehala, batu pitching'],['Lokasi','Di luar sempadan selatan (bendang); lokasi akhir perlu disahkan']]}
];
/* Kerja luar (M1007, M1008): laluan screed, papak turapan, anjung kereta sedia ada (konteks), paip air ribut */
const PATHS=[[-.075,8.775,.975,12.24],[14.925,8.775,16.275,12.93]];
const PAVE={x1:17.25,y1:2.8,x2:19.95,y2:8.8,m:.54};
const PORCH=[[[-.45,12.24],[1.73,12.24],[1.73,12.94],[9.96,12.94],[9.96,15.95],[-.45,15.95]],[[9.96,12.94],[21.4,12.94],[21.4,15.95],[9.96,15.95]]];
const SWPIPE=[[-2.28,8.63],[-6.2,8.63]];
const SETBACK=[{side:1,d:6.1,n:'6100'},{side:2,d:3.05,n:'3050'}];

/* ================= Penghawa dingin (D9003, D9004 DEC2026; pelan 1:50) ================= */
/* inside: unit dinding [x1,y1,x2,y2], FFL+2.40–2.70 (150 di bawah siling). outside: unit atas pendakap, 2.60–3.20 dari tanah */
const AC={
  inside:[[4.805,5.275,5.025,6.275],[5.175,5.2,5.395,6.2],[9.65,7.505,10.55,7.725],[.075,1.55,.295,2.45],[5.705,1.55,5.925,2.45],[9.005,.725,9.225,1.625],[13.05,.075,14.0,.295]],
  outside:[[2.33,7.875,3.07,8.3],[3.98,7.875,4.72,8.3],[10.0,7.875,10.75,8.3],[-.5,1.6,-.075,2.32],[6.22,-.5,6.96,-.075],[9.38,-.5,10.12,-.075],[13.2,-.5,13.96,-.075]]
};

/* ================= Perabot (M1004 DEC2026) =================
   b: [x1,y1,x2,y2] pelan (m), diukur daripada vektor M1004 (1:100). f: arah hadapan ('x+','x-','y+','y-' atau darjah pelan, 0 = +x, 90 = +y).
   j: jenis (PJENIS). Tinggi daripada keratan M1006 jika perabot itu dilukis, selain itu anggaran. Aras lantai ikut bilik.
   glb: model Blender dalam model/perabot/ (alat/perabot/bina.py), nama = jenis-DxW mm saiz wakil; diskalakan tepat ke kotak b; jika gagal dimuat, bentuk ringkas kekal.
   blender: jenis yang mempunyai model Blender (semak_data.js memastikan setiap unitnya ada glb). */
const PJENIS={
  katil2:{t:'Katil kelamin', h:1.076, blender:true, tinggi:'Kepala katil 1076, tilam ≈550, dasar 300 mm (keratan B-B)'},
  katil1:{t:'Katil bujang', h:1.076, blender:true, tinggi:'Kepala katil 1076, tilam ≈550, dasar 300 mm (keratan B-B, Bilik 3)'},
  mejasisi:{t:'Meja sisi katil & lampu', h:.5, blender:true, tinggi:'Meja 500 mm (keratan B-B); lampu Ø309 (M1004), tinggi lampu ≈900 mm (anggaran)'},
  mejatulis:{t:'Meja tulis', h:.75, blender:true, tinggi:'≈750 mm (anggaran; tidak dilukis dalam keratan)'},
  kerusi:{t:'Kerusi berlengan', h:.8, blender:true, tinggi:'≈800 mm, tempat duduk ≈450 mm (anggaran)'},
  almari:{t:'Almari pakaian', h:2.551, blender:true, tinggi:'2551 mm, plint 100 mm (keratan 1-1, Bilik 4); almari lain dianggap sama'},
  almariT:{t:'Almari terbuka', h:2.81, blender:true, tinggi:'2810 mm (keratan B-B); susunan dalaman anggaran'},
  solek:{t:'Kaunter solek', h:.82, blender:true, tinggi:'Aras kaunter 820 mm (keratan B-B); ruang kaki di bawah'},
  laci:{t:'Kabinet laci rendah', h:.82, blender:true, tinggi:'820 mm, plint 100 mm (keratan B-B); pembahagi pada x 13.573 m (M1004)'},
  panel:{t:'Panel almari (150 mm)', h:2.85, tinggi:'Penuh hingga siling (anggaran)'},
  kabtv3:{t:'Kabinet rendah', h:.86, blender:true, tinggi:'860 mm (keratan 1-2)'},
  konsol:{t:'Konsol', h:.75, blender:true, tinggi:'≈750 mm (anggaran)'},
  kabtv:{t:'Kabinet TV', h:.45, blender:true, tinggi:'≈450 mm (anggaran; tersembunyi di belakang sofa dalam keratan A-A)'},
  tv:{t:'TV', h:0, tinggi:''},
  ambal:{t:'Permaidani', h:.012, tinggi:'—'},
  sofa:{t:'Sofa L', h:.716, blender:true, tinggi:'Sandaran 716, lengan 481, tempat duduk 375, kaki 110 mm (keratan A-A)'},
  mejamakan:{t:'Meja makan', h:.8, blender:true, tinggi:'800 mm, apron 693 mm (keratan A-A)'},
  kerusimakan:{t:'Kerusi makan', h:.98, blender:true, tinggi:'Sandaran 980, tempat duduk 430 mm (keratan A-A)'},
  mejalanai:{t:'Meja lanai', h:.743, blender:true, tinggi:'743 mm (keratan A-A)'},
  kerusilanai:{t:'Kerusi lanai', h:.88, blender:true, tinggi:'Sandaran ≈880, tempat duduk ≈360 mm (keratan A-A)'}
};
const PERABOT=[
  // Bilik 4
  {j:'mejasisi', b:[.124,.124,.573,.526], f:'x+', glb:'mejasisi-449x402'},
  {j:'katil2', b:[.124,.573,2.025,2.075], f:'x+', glb:'katil2-1901x1502', sel:'throwA'},
  {j:'mejasisi', b:[.124,2.126,.573,2.524], f:'x+', glb:'mejasisi-449x402'},
  {j:'mejatulis', b:[.073,2.621,.675,3.824], f:'x+', glb:'mejatulis-602x1203'},
  {j:'kerusi', b:[.522,2.905,1.123,3.540], f:'x-', glb:'kerusi-601x635'},
  {j:'almari', b:[2.321,.073,2.922,2.922], f:'x-', glb:'almari-601x2849'},
  // Bilik 3
  {j:'katil1', b:[3.121,.124,5.022,1.026], f:'x+', glb:'katil1-1901x902', sel:'throwB'},
  {j:'mejasisi', b:[3.121,1.072,3.574,1.576], f:'x+', glb:'mejasisi-453x504'},
  {j:'katil1', b:[3.121,1.622,5.022,2.528], f:'x+', glb:'katil1-1901x902', sel:'throwA'},
  {j:'mejatulis', b:[3.075,3.223,4.125,3.824], f:'y-', glb:'mejatulis-601x1050'},
  {j:'kerusi', b:[3.286,2.774,3.926,3.375], f:'y+', glb:'kerusi-601x635'},
  {j:'almari', b:[4.125,3.223,5.022,3.824], f:'y-', glb:'almari-601x897'},
  {j:'kabtv3', b:[5.471,.073,5.924,2.575], f:'x-', glb:'kabtv3-453x2502'},
  {j:'tv', b:[5.623,.80,5.699,1.76], z:[.951,1.51], kaki:[5.699,.899,5.746,1.749], kz:.86, t:'TV 42"', tinggi:'965 × 559 mm, FFL +951 hingga +1510 (keratan 1-2); pelan M1004 melukis blok 1500 mm'},
  // Bilik 2
  {j:'katil1', b:[7.321,.124,8.223,2.025], f:'y+', glb:'katil1-1901x902', sel:'throwB'},
  {j:'mejasisi', b:[8.273,.124,8.773,.573], f:'y+', glb:'mejasisi-453x504'},
  {j:'mejatulis', b:[8.121,3.223,9.222,3.824], f:'y-', glb:'mejatulis-601x1101'},
  {j:'kerusi', b:[8.328,2.774,8.968,3.375], f:'y+', glb:'kerusi-601x635'},
  {j:'almari', b:[9.222,1.872,9.823,3.824], f:'x-', glb:'almari-601x1952'},
  // Bilik 1
  {j:'katil2', b:[12.824,1.872,14.323,3.773], f:'y-', glb:'katil2-1901x1502', sel:'throwA'},
  {j:'mejasisi', b:[12.371,3.324,12.773,3.773], f:'y-', glb:'mejasisi-449x402'},
  {j:'mejasisi', b:[14.374,3.324,14.771,3.773], f:'y-', glb:'mejasisi-449x402'},
  {j:'ambal', b:[12.371,.975,14.771,2.473]},
  {j:'konsol', b:[10.873,3.523,12.223,3.824], f:'y-', glb:'konsol-301x1350'},
  {j:'almari', b:[10.022,1.872,11.922,2.473], f:'y+', glb:'almari-601x1900'},
  {j:'panel', b:[11.021,1.724,11.922,1.872], f:'y-'},
  {j:'almariT', b:[11.021,.073,11.622,.674], f:'y+', glb:'almariT-601x601'},
  {j:'solek', b:[11.622,.073,12.773,.674], f:'y+', glb:'solek-601x1151'},
  {j:'laci', b:[12.773,.073,14.924,.674], f:'y+', glb:'laci-601x2151', bahagi:[13.573]},
  {j:'tv', b:[12.824,.297,14.323,.374], z:[.88,1.724], kaki:[13.150,.251,13.997,.297], kz:.82, t:'TV', tinggi:'Lebar 1500 mm ikut blok M1004; tinggi ≈843 mm (16:9) di atas kabinet laci (anggaran)'},
  {j:'kerusi', b:[11.901,.526,12.541,1.123], f:'y-', glb:'kerusi-601x635'},
  // Ruang makan
  {j:'mejamakan', b:[5.848,5.322,7.647,6.372], f:'x+', glb:'mejamakan-1799x1050'},
  {j:'kerusimakan', b:[5.450,5.648,5.848,6.050], f:'x+', glb:'kerusimakan-398x402'},
  {j:'kerusimakan', b:[7.643,5.648,8.049,6.050], f:'x-', glb:'kerusimakan-398x402'},
  {j:'kerusimakan', b:[6.246,4.924,6.648,5.327], f:'y+', glb:'kerusimakan-398x402'},
  {j:'kerusimakan', b:[6.850,4.924,7.249,5.327], f:'y+', glb:'kerusimakan-398x402'},
  {j:'kerusimakan', b:[6.246,6.372,6.648,6.774], f:'y-', glb:'kerusimakan-398x402'},
  {j:'kerusimakan', b:[6.850,6.372,7.249,6.774], f:'y-', glb:'kerusimakan-398x402'},
  // Ruang tamu
  {j:'sofa', b:[8.773,5.280,11.922,6.905], f:'y+', glb:'sofa-l'},
  {j:'ambal', b:[9.141,6.055,11.554,7.160]},
  {j:'kabtv', b:[9.298,7.274,11.398,7.723], f:'y-', glb:'kabtv-449x2100'},
  {j:'tv', b:[9.438,7.685,11.258,7.725], z:[.77,1.80], t:'TV 80" (maksimum)', tinggi:'≈1820 × 1030 mm pada dinding, FFL +770 hingga +1800 (keratan A-A)'},
  // Lanai: meja 600 × 600 diputar 45°, 4 kerusi bulat Ø650 menghadap meja
  {j:'mejalanai', b:[13.752,6.568,14.352,7.168], f:45, glb:'mejalanai-600x600'},
  {j:'kerusilanai', b:[14.157,6.973,14.807,7.623], f:225, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[13.297,6.973,13.947,7.623], f:315, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[13.297,6.113,13.947,6.763], f:45, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[14.157,6.113,14.807,6.763], f:135, glb:'kerusilanai-650x650'}
];
/* Render Blender Cycles (alat/render/): f = nama fail dalam render/ & render/kecil/, m = masa matahari (23 Okt, Kangar) */
const RENDERS=[
  {f:'luar_jalan', t:'Hadapan dari jalan berturap', m:'12:45 tengah hari'},
  {f:'luar_pagi', t:'Pandangan dari timur laut (lorong)', m:'8:00 pagi'},
  {f:'lanai_petang', t:'Lanai dan pintu masuk utama', m:'5:15 petang'},
  {f:'luar_udara', t:'Pandangan udara', m:'11:30 pagi'},
  {f:'luar_senja', t:'Senja, lampu menyala', m:'7:12 malam'},
  {f:'dalam_tamu', t:'Ruang tamu: sofa L dan pintu lanai', m:'4:30 petang'},
  {f:'dalam_makan', t:'Ruang makan dan balkoni', m:'4:30 petang'},
  {f:'dalam_bilik1', t:'Bilik 1 (utama)', m:'4:30 petang'},
  {f:'dalam_dapur', t:'Dapur', m:'12:30 tengah hari'}
];
/* Dapur (M1004): kaunter U setinggi 900 (A-A), hob & sinki di bawah W5, peti sejuk di sebelah GD2 */
const DAPUR={kaki1:[1.873,6.122,2.474,7.723], larian:[2.474,7.126,4.421,7.723], kaki2:[4.421,6.122,5.022,7.723],
  hob:[2.524,7.215,3.291,7.646], sinki:[3.680,7.172,4.281,7.596], peti:[4.324,5.009,4.971,6.063]};

/* ================= Warna luar (D1007) — dipaparkan dalam tab Kemasan ================= */
const WARNA=[
  ['EC01','Dinding luar','Putih pudar hangat · Nippon Weatherbond Quartz','#e6e1d5'],
  ['EC02','Tiang & rasuk lanai/teres','Greige','#b2a89a'],
  ['EC03','Plinth','Kelabu sederhana','#8c8983'],
  ['EC04A','Jubin bumbung','Monier Elabana · Ebony','#454846'],
  ['EC04B','Fascia','PRIMAplank · kelabu arang','#27292a'],
  ['EC05A','Gable lanai','PRIMAplank Klassik Woodgrain · Natural Teak Brown','#96704f'],
  ['EC05B','Pintu kayu luar','Jati semula jadi','#96704f'],
  ['EC06','Bingkai aluminium & pagar','Hitam matte','#27292a'],
  ['EC07','Sofit','Nippon Angelic Frost NP 1002','#f5f2e9']
];

/* Dinding aksen (muka dalam sahaja): dinding TV ruang tamu (M1004). h = dinding mendatar pada y = f, dari a1 ke a2; sg = sisi (−1 = sisi −y) */
const AKSEN=[{h:true,f:7.8,a1:8.4,a2:12.3,sg:-1}];

/* ================= v3: alat membaca lukisan (lukisan.js) ================= */
/* Garis grid (M1002–M1004): 1→6 = 1800 + 3300 + 3300 + 3900 + 2700 = 15 000; C→A = 3900 + 3900 = 7800 */
const GRID={x:[['1',0],['2',1.8],['3',5.1],['4',8.4],['5',12.3],['6',15]], y:[['C',0],['B',3.9],['A',7.8]]};
/* Aras dari aras tanah (M1005, M1006) */
const ARAS=[['±0 tanah',0],['+500 FFL',FFL],['+2900 siling bilik air',CEILW],['+3350 siling',CEIL],['+3800 atas rasuk',PLATE],['+'+Math.round(RF.ridge*1000)+' rabung',RF.ridge]];
/* Garis potong keratan M1006 (kedudukan dalam pelan, arah pandang): paksi 'x' = satah di x tetap; arah +1 = buang sisi kecil, pandang ke arah + */
const KERATAN=[];
const KUMPULAN={D1:'kemasan',D2:'sanitari & paip',D3:'pintu & tingkap',D4:'siling',D5:'bumbung',D6:'pagar',D7:'butiran dalaman & tangga',D8:'butiran ambang',D9:'elektrik & penghawa dingin'};
/* Lembaran: no, tajuk, halaman PDF, skala, cara membaca, paparan (view/lapis/dim/sec) */
const LEMBARAN=[
  {no:'M1002',t:'Pelan tingkat bawah',hlm:'3',skala:'1:100',baca:'Sementara.',view:'atas',lapis:{roof:false},dim:true},
  {no:'D3002',t:'Jadual tingkap',hlm:'39',skala:'1:50',baca:'Sementara.',view:'3d'}
];
