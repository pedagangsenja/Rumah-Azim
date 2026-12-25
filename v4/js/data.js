/* Banglo Azim 3D v4 — data daripada set lukisan tender AZR DEC2026 (M1001–M1008, D1001–D9004). Koordinat pelan dalam meter: x = sepanjang grid 1→6, y = sepanjang grid C→A; aras dari tanah. */
'use strict';

/* Aras (m dari tanah): FFL +0.50, kawasan basah/luar 0.45, rasuk bumbung 3.80, siling FFL+2.85 (+3.35), siling bilik air 2400 dari lantai basah (+2.85) */
const FFL=.5, BASE=.45, T=.15, PLATE=3.8, CEIL=FFL+2.85, CEILW=BASE+2.4; // v3: siling bilik air 2400 dari lantai bilik air (D4001 Detail 2, keratan M1006) = +2.85

/* v3: warna asas ikut imej sampel D1001; Travertine dan Orche disusun lurus (grid), bukan berselang (D1002–D1006) */
const FIN={
  padova:  {base:'#f5f8f6',grout:'#d6d9d6',pw:2.4,ph:1.2,vein:true,seed:11,rough:.3, nama:'Padova White', kod:'Guocera SX-PDV1PR · 1200×600 · polished'},
  castello:{base:'#e4e2dc',grout:'#c6c3bc',pw:1.2,ph:1.2,speck:true,seed:13,rough:.75, nama:'Castello White', kod:'Guocera GY-CTL1MR · 600×600 · microstep'},
  timber:  {kind:'timber',pw:1.088,ph:2.6,seed:17,rough:.7, nama:'Spotted Gum', kod:'Ekowood · jalur kayu lebar 136 mm · matt'},
  norwich: {base:'#f0f1ec',grout:'#d2d2cb',pw:0.6,ph:1.2,seed:19,rough:.75, nama:'Norwich White', kod:'Kimgress SS-NOW1N6 · 300×600 · natural matt'},
  orche:   {base:'#c4915e',grout:'#8a6238',pw:1.2,ph:0.6,wood:true,seed:23,rough:.8, nama:'Wood Collection Orche', kod:'Kimgress A36AHV2DMBN · 300×600 · structured matt'},
  trav:    {base:'#ebe3d4',grout:'#cdc4b1',pw:1.2,ph:0.6,speck:true,seed:29,rough:.6, nama:'Travertine Cream', kod:'Kimgress A36TV2LME · 300×600 · flat satin'}
};
/* ================= Data maklumat (jadual lukisan) ================= */
const INFO={
  W1:{t:'W1 · Tingkap bilik tidur',ref:'D3002 · M1003',rows:[['Jenis','Casement aluminium 2 daun (600 + 600) + panel kaca tetap atas 300 mm'],['Saiz','1200 × 2100 mm, ambang 300 mm (kepala 2400)'],['Kaca','Kaca keselamatan terbaja berwarna'],['Bingkai','Aluminium, salutan serbuk hitam matte (EC06, D1007)'],['Kedudukan','Bilik 4 & 3 di tengah bilik; Bilik 2: 375 mm dari kedua-dua dinding; Bilik 1: 600 mm dari dinding Bilik Air 1 (M1003, keratan B-B)'],['Kuantiti','4 (semua bilik tidur)'],['Nota','E2 tulis 1275 untuk Bilik 1; model ikut jadual 1200 — perlu sahkan']]},
  W2:{t:'W2 · Tingkap sempit',ref:'D3002 · M1003',rows:[['Jenis','Top-hung aluminium + panel kaca tetap atas'],['Saiz','450 × 2100 mm, ambang 300 mm'],['Kaca','Kaca keselamatan terbaja berwarna'],['Kedudukan Bilik 1','1050 / 300 / 300 mm dari muka luar dinding grid C'],['Kuantiti','5 (Bilik 1: 3, Ruang tamu: 2)']]},
  W3:{t:'W3 · Tingkap bilik air',ref:'D3002 · M1003 · D3006 · D2004 · D2006',rows:[['Jenis','Top-hung atas + kaca tetap bawah'],['Saiz','750 × 900 mm, ambang 1200 mm'],['Kaca','Kaca frosted / obscure terbaja'],['Kuantiti','2 (Bilik air 1 & 2)']]},
  W4:{t:'W4 · Tingkap bilik air 3',ref:'D3002 · M1003 · D2008',rows:[['Jenis','Top-hung aluminium 2 panel (525 + 525)'],['Saiz','1050 × 450 mm, ambang 1650 mm'],['Kaca','Kaca frosted / obscure terbaja'],['Kuantiti','1']]},
  W5:{t:'W5 · Tingkap dapur',ref:'D3002 · M1003 · D3007',rows:[['Jenis','Gelangsar 4 panel: 2 tetap di tepi, 2 gelangsar di tengah'],['Saiz','3150 × 600 mm (4 × 788), ambang 1000 mm'],['Kaca','Kaca jernih / berwarna terbaja'],['Kuantiti','1']]},
  W6:{t:'W6 · Tingkap kaca tetap ruang tamu',ref:'D3002 · M1003 · M1005',rows:[['Jenis','Kaca tetap dalam satu bingkai aluminium keliling; bingkai 50 mm keliling; 4 keping kaca 500 mm nampak, sambungan nipis pada 550 / 1050 / 1550 mm dari jamb, tiada mullion aluminium (D3002, E1)'],['Saiz','2100 × 2100 mm, ambang 300 mm'],['Kaca','Kaca terbaja (tertakluk kelulusan arkitek)'],['Kuantiti','1 (menghadap lanai)']]},
  MD1:{t:'MD1 · Pintu masuk utama',ref:'D3001 · D3003 · D3004 · M1005 (E1)',rows:[['Jenis','Pintu kayu pejal satu daun, bingkai kayu keras'],['Saiz','1000 × 2400 mm luar bingkai; daun 900 mm antara bingkai 50 mm ("0 900" pada pelan kunci = lebar daun)'],['Kedudukan','300 mm dari muka dinding grid B, sejajar dengan tangga lanai; buka ke ruang tamu'],['Perkakasan','Pemegang tarik keluli tahan karat 900 mm kedua-dua belah (IM05); kunci roller mortis (IM02) dengan silinder thumbturn (IM03) dan escutcheon (IM04) pada 900 AFL; 4 engsel 100 kg (IM01); penahan pintu (IM08) — D3003, ST Guchi'],['Ambang','Jalur granit hitam honed 150 × 20 mm, rata dengan FFL (D7004)'],['Warna','EC05B jati semula jadi, Natural Teak Brown #96704F (D1007)']]},
  D1:{t:'D1 · Pintu dapur ke yard',ref:'D3001 · D3003 · D7002 · D1007',rows:[['Jenis','Pintu kayu pejal satu daun, bingkai kayu keras'],['Saiz','900 × 2100 mm luar bingkai; daun 800 mm'],['Ambang','Jalur granit hitam honed 150 × 20 mm, rata dengan FFL dapur; yard 50 mm lebih rendah (D7002)'],['Perkakasan','Kunci tuil mortis (IM11) dengan silinder (IM03), pemegang 900 AFL, 3 engsel (IM06), penahan pintu (IM08)'],['Warna','EC05B jati semula jadi (pintu kayu luar, D1007)'],['Lokasi','Dapur ke yard (1)']]},
  D2:{t:'D2 · Pintu bilik tidur',ref:'D3001 · D3003 · D3004 · D7005',rows:[['Jenis','Pintu flush kayu satu daun'],['Saiz','900 × 2100 mm luar bingkai; daun 800 × ≈ 2038 mm; tebal 38 mm (D3001; butiran tipikal D3004 melukis 40)'],['Bingkai','Logam 150 × 50 mm, cat gloss; daun rata dengan muka dinding sisi buka (D3004)'],['Perkakasan','Set kunci tuil tubular (IM07), 3 engsel (IM06), penahan pintu dinding (IM08)'],['Pemegang','900 AFL (D3001); elevation tipikal D3004 menulis 1050 — perlu disahkan'],['Lantai','Jalur peralihan aluminium di muka dinding sisi bilik. D7005 melukisnya untuk Bilik 1 sahaja (jalur kayu ↔ jubin); di Bilik 2–4 (jubin ↔ jubin) ia andaian'],['Warna','Tidak dinyatakan (model: warna kayu)'],['Kuantiti','4 (semua bilik tidur)']]},
  D3:{t:'D3 · Pintu bilik air',ref:'D3001 · D7002 · D7003 · D7004',rows:[['Jenis','Pintu lipat (bi-fold) panel komposit aluminium, corak louver'],['Saiz','750 mm pada pelan (jadual tulis 900) × 2100 mm; 2 daun ≈ 324 mm — perlu disahkan'],['Arah','Ketiga-tiga pintu melipat ke dalam bilik air (D3001, M1004)'],['Ambang','Jalur granit hitam honed 150 × 20 mm, rata dengan FFL sisi kering; lantai bilik air 50 mm lebih rendah'],['Kuantiti','3 (Bilik air 1, 2, 3)']]},
  GD1:{t:'GD1 · Pintu kaca lipat balkoni',ref:'D3001 · M1003 · D6004',rows:[['Jenis','Pintu kaca lipat aluminium 4 panel + panel tetap atas 300 mm'],['Pembahagian','Bingkai 50 mm keliling; 4 daun 650 mm, sambungan pada 700 / 1350 / 2000 mm dari jamb; kepala pintu 2051–2100 AFL (D3001)'],['Saiz','2700 × 2100 mm (jumlah 2400 dengan panel atas)'],['Kaca','Kaca keselamatan terbaja berwarna'],['Lokasi','Ruang makan ke balkoni (1); 450 mm ke dalam dari grid A; jamb 300 mm dari grid 3, iaitu 375 mm dari muka dinding sisi dapur (M1003, D3002, keratan 2-1)']]},
  KANOPI:{t:'Papak kanopi balkoni',ref:'M1006 (keratan 2-1) · M1005 (E4) · D1008',rows:[['Binaan','Papak konkrit bertetulang tergantung 100 mm'],['Aras','Bawah papak pada kepala GD1 (FFL + 2400)'],['Saiz','Lebar 3 450 mm (E4), unjuran 450 mm dari muka dinding grid A (keratan 2-1, 1:50)'],['Kemasan','Lepa; D1008 (E4) melorek tepi dengan EC03 kelabu sederhana'],['Lampu','1 lampu siling di bawah papak (D9001)']]},
  GD2:{t:'GD2 · Pintu kaca dapur',ref:'D3001 · D3003',rows:[['Jenis','Pintu kaca aluminium berengsel + panel kaca tetap atas'],['Saiz','900 × 2850 mm (pintu 2100 + panel tetap 750); daun 800 mm'],['Pembahagian','Daun hingga 2051 AFL: 2 rel (≈ 717 dan ≈ 1357 AFL) → 3 petak kaca; kepala pintu 2051–2100; panel atas dibahagi transom ≈ 2475 AFL'],['Ambang','Jalur peralihan aluminium rata / ambang bingkai pintu; FFL sama antara ruang makan dan dapur (D3001)'],['Kaca','Kaca keselamatan terbaja jernih'],['Perkakasan','Pemegang tuil & selak laluan tanpa kunci (IM09), 3 engsel aluminium (IM10), penahan pintu (IM08)'],['Lokasi','Ruang makan ke dapur (1)']]},
  WALL:{t:'Dinding',ref:'M1002 · M1006 · D1007 · D1009',rows:[['Binaan','Bata 110 mm + lepa simen-pasir 20 mm kedua-dua muka'],['Tebal','≈150 mm'],['Tinggi','FFL ke rasuk bumbung 3300 mm'],['Luar','EC01 putih pudar hangat, Nippon Weatherbond Quartz #E6E1D5 (D1007)'],['Dalam','WF01 putih pudar hangat, Nippon EasyWash (D1009); kod warna tidak dinyatakan, model guna warna EC01']]},
  COL:{t:'Tiang & rasuk konkrit',ref:'M1002 · M1005 · D1007 · D1008 · D1009',rows:[['Binaan','Konkrit bertetulang; dilukis 150 × 150 mm (M1002, diukur daripada vektor). Saiz dan tetulang struktur tidak dinyatakan dalam set lukisan ini'],['Warna','Tiang grid 7 dan rasuk teres: EC02 greige #B2A89A (D1009 melabel EC02 pada 2 tiang grid 7 dan "beam above" × 3); tiang lain dan rasuk yard & balkoni: EC01'],['Lokasi','Bucu yard, lanai dan teres (grid 7)']]},
  PLINTH:{t:'Plinth',ref:'D1007 · D1008',rows:[['Warna','EC03 kelabu sederhana #8C8983'],['Kedudukan','Jalur dari aras tanah ke FFL (≈0–500 mm) sekeliling rumah']]},
  RAIL:{t:'Pagar besi',ref:'D6001 · D6002 · D6003 · D6004 · D1007 · M1005',rows:[['Tinggi','850 mm dari FFL ke atas rel (butiran D6001–D6004, E3, E4); nota am menulis 900 mm'],['Bahan','Besi lembut, salutan serbuk, EC06 hitam matte #27292A (D1007)'],['Rel atas','Bar leper 50 × 10 mm'],['Bar isian','Bar leper 40 × 10 mm, panjang 800 mm, @ 100 mm pusat ke pusat; rel bawah 50 mm di atas kerb'],['Tiang','Bar leper 50 × 10 mm: yard 5 tiang @ ≈ 613; lanai @ 900; balkoni 4 tiang @ 900'],['Tapak','Plat asas 100 × 100 × 6 mm dengan 2 bolt sauh, di atas kerb konkrit 150 mm'],['Lokasi','Yard (grid 1), lanai (grid 6, grid A, sisi tangga), balkoni']]},
  KERB:{t:'Kerb pagar & coping',ref:'D6001 · D6002 · D6003 · D6004',rows:[['Kerb','Konkrit 150 mm lebar di bawah setiap pagar; atas kerb = FFL (+0.50), 50 mm di atas lantai luar'],['Coping lanai','Acuan EPS 100 × 100 mm di tepi luar lanai grid 6 dan grid A (D6003)'],['Balkoni','Papak tergantung 150 mm, tepi luar 375 mm dari grid A; kerb 150 di tiga sisi (D6004)']]},
  STEPS:{t:'Anak tangga',ref:'D7006 · D7007 · D6002 · D1006',rows:[['Ukuran','4 naik × 100 mm, jejak 300 mm (D7006, D7007); M1005/M1006 melukis 3 naik ≈ 133 mm — perlu disahkan'],['Lanai','Lebar 1 050 mm selepas pier 300 mm (D6002; M1002 melukis 1 000), jejak bawah 900 mm'],['Yard','Lebar 900 mm, dalam 900 mm terakhir sebelum apron (D6001, D7006)'],['Kemasan','Jubin Orche atas screed 1:3; jubin stepnose beralur 75 mm di hujung jejak dan di tepi lantai atas (4 jalur setiap tangga, D1006); muka naik: D1008 mewarnakannya EC03, butiran D7006 / D7007 melukisnya berjubin dan condong ≈ 16 mm']]},
  ROOF:{t:'Bumbung',ref:'M1004 · M1005 · D5001 · D1007',rows:[['Bentuk','Limas, dengan gable di atas lanai & teres'],['Jubin','Jubin konkrit interlocking + rabung, bubung & verge sepadan'],['Warna','EC04A Monier Elabana, Ebony (arang) #454846'],['Cerun','30°'],['Aras','Rasuk bumbung +3.80 m; rabung ≈ +6.36 m pada keratan 1:50 (M1005: "max 6 400"; elevation 1:100 melukis ≈ 6.27)'],['Cucur atap','Jubin terjulur 725 mm dari muka dinding; fascia 650 mm dari muka dinding (D5001)'],['Lurah (valley)','Talang logam prabentuk lebar 375 mm (D5001)'],['Fascia','EC04B PRIMAplank, kelabu arang #27292A; dilukis 25 × 200 mm dengan tepi atas pada +3.625 m (D5001, D9004). D1007 menyatakan papan 7.5 mm — perlu disahkan'],['Rabung & bubung','Penutup bersudut, lebar ≈ 267 mm (D5001)'],['Bolong gable','300 × 450 mm, bawah pada +4.10 m (M1005 E1)'],['Sofit','CF04 PRIMAflex 6 mm, EC07 Angelic Frost NP 1002 #F5F2E9 (D4002); kedalaman binaan cucur ≈ 280 mm (D5001)']]},
  GABLE:{t:'Dinding gable lanai & teres',ref:'D1007 · M1005 (E1)',rows:[['Kemasan','EC05A PRIMAplank Klassik Woodgrain 7.5 × 230 × 3660 mm, dipasang mendatar'],['Warna','Natural Teak Brown #96704F'],['Bolong','Bolong udara di tengah gable'],['Kedudukan','Atas rasuk teres, grid 6 + 1200']]},
  VP:{t:'Paip udara (VP)',ref:'M1001 · M1002 · D5001 · D1008',rows:[['Saiz','uPVC Ø100 mm, dicat hitam EC06 (D1008)'],['Ketinggian','600 mm di atas bumbung (M1001, D5001); M1002 menulis 900 mm — perlu disahkan'],['Lokasi','VP1 Bilik Air 1, VP2 Bilik Air 2, VP3 Bilik Air 3']]},
  DB:{t:'Papan agihan (DB)',ref:'D9001 · D9002',rows:[['Lokasi','Dinding grid B dalam ruang tamu, sebelah MD1'],['Ketinggian','Bawah papan 1800 mm dari FFL']]},
  TILEW:{t:'Jubin dinding bilik air',ref:'D1001–D1004 · D8002',rows:[['Jubin','Kimgress Travertine A36TV2LME · 300×600 · Cream · flat satin'],['Susunan','Mendatar, lantai ke siling, semua bilik air']]},
  KITKAT:{t:'Jubin ciri Kit Kat',ref:'D1001 · D1002',rows:[['Jubin','GNG & TTC Kit Kat KBT CT-CZ0919Y · 300×300 · Deep Brown, glazed'],['Lokasi','Bilik Air 1, dinding 2 & 4, dari ≈900 mm ke siling']]},
  SILLQ:{t:'Ambang dalam kuarza (W3)',ref:'D3006',rows:[['Bahan','Batu kuarza 120 × 20 mm, alur titis 5 × 5 mm'],['Lokasi','Tingkap W3 Bilik air 1 & 2'],['Unjuran','45 mm dari muka jubin']]},
  SILLW:{t:'Ambang & pelapik kayu (W5)',ref:'D3007',rows:[['Ambang','Kayu pejal 100 × 40 mm berprofil L, dimeterai & varnis: atasnya 30 mm di atas ambang bukaan; julur 50 mm dari muka dinding, bahagian terjulur turun 10 mm di bawah ambang'],['Pelapik','Kayu pejal 60 × 40 mm berprofil L pada kepala (jamb: andaian sama): 30 mm di dalam reveal + bibir 10 mm menindih muka dinding, terjulur 10 mm'],['Lokasi','Tingkap dapur W5']]},
  SKIRT:{t:'Skirting aluminium',ref:'D7001',rows:[['Profil','Aluminium 80 mm tinggi, warna ikut pilihan arkitek'],['Pemasangan','Pelekat MS polimer hibrid; bucu dalam/luar, sambungan dan hujung menggunakan penyambung & penutup pra-bentuk pengilang (mitre 45° hanya jika aksesori tidak ditetapkan); sealant akrilik di tepi atas (nota D7001)'],['Lokasi','Dinding ruang kering (model: ruang tamu, makan, dapur, bilik tidur)']]},
  SILL:{t:'Ambang tingkap luar',ref:'D3006 · D3007',rows:[['Bahan','Lepa simen condong ke luar di dalam reveal: jatuh ≈ 10 mm dari bingkai ke muka luar dinding, rata dengan muka dinding — tiada birai terjulur (D3006, D3007; M1005 tidak melukis birai)'],['Lokasi','W3 (Bilik Air 1 & 2) dan W5 (dapur); W4 (Bilik Air 3) dianggap sama'],['Nota','W1 dan W2 menggunakan kelubung aluminium (D3005)']]},
  SHROUD:{t:'Kelubung (shroud) tingkap aluminium',ref:'D3005 · D1007',rows:[['Bahan','Aluminium salutan serbuk hitam matte (EC06)'],['Saiz','Unjuran 150 mm dari muka luar dinding, muka hadapan 30 mm; di kepala, ambang dan kedua-dua jamb'],['Cerun','Atas dan bawah jatuh 1:20 ke luar, bibir titis di ambang'],['Skop','Butiran "tipikal" dilukis untuk jenis W1; model memasangnya pada W1 dan W2 sahaja — perlu disahkan untuk W3–W6']]},
  THRES:{t:'Ambang pintu granit',ref:'D7002 · D7003 · D7004',rows:[['Bahan','Granit hitam honed 20 mm tebal × 150 mm lebar (selebar dinding), tepi bevel'],['Aras','Rata dengan FFL sisi kering; sisi basah (yard, bilik air, lanai) 50 mm lebih rendah'],['Lokasi','D1 (dapur ↔ yard), D3 × 3 (bilik air), MD1 (lanai ↔ ruang tamu)'],['Sambungan','10 mm, sealant PU + PE backer rod']]},
  TSTRIP:{t:'Jalur peralihan lantai',ref:'D7005',rows:[['Bahan','Profil T aluminium; bebibir ≈ 29 mm, ≈ 1.5 mm di atas FFL (D7005)'],['Kedudukan','Pada muka dinding sisi bilik tidur (75 mm dari pusat dinding); jubin ruang luar menembusi bukaan hingga ke jalur'],['Lokasi','Bilik 1: jalur kayu ↔ jubin (D7005). Bilik 2–4: jubin ↔ jubin, andaian. GD2: ruang makan ↔ dapur (D3001, "flush aluminium transition strip")']]},
  DRAIN:{t:'Longkang U',ref:'M1002 · M1008',rows:[['Jenis','Longkang U konkrit pratuang 300 mm atas alas konkrit, condong mengalir'],['Kedudukan','Apron 600 mm + longkang 300 mm dari muka dinding (lebar bersih 300 pada 600–900 mm)'],['Keratan','Dasar ≈ 200 mm di bawah aras tanah; dinding luar ≈ 50 mm naik hingga +50 mm (keratan 1-1, 2-1; D9004). Aras dasar sebenar ikut cerun — tidak dinyatakan'],['Saluran keluar','Sump 600 × 600 di bucu grid 1/A, paip uPVC ke titik lepasan (M1008)'],['Penutup','10 penutup ≈ 300 × 490 di sisi teres (grid 7), y 3.40 → 8.30 m; laluan 1 dan 2 menutup longkang selebar laluan (M1002, M1007, M1008)']]},
  APRON:{t:'Apron konkrit',ref:'M1002 · M1008',rows:[['Kemasan','Konkrit, lepa simen-pasir, condong menjauhi bangunan ke longkang (1:50)'],['Aras','+50 mm dari tanah'],['Lebar','600 mm dari muka dinding']]},
  CEIL:{t:'Siling gipsum (CF01)',ref:'D4001 · D4002 · D1009',rows:[['Bahan','Papan gipsum Knauf 9.5 mm pada rangka logam bergalvani tergantung'],['Tinggi','2850 mm dari FFL'],['Lokasi','Ruang tamu, ruang makan, bilik tidur, laluan'],['Bulkhead','CF03 cove / pelmet di ruang tamu, ruang makan, Bilik 1 dan Bilik Air 1']]},
  CEILMR:{t:'Siling gipsum tahan lembap (CF02)',ref:'D4001 · D4002 · D1009',rows:[['Bahan','Papan gipsum MR (tahan lembap)'],['Tinggi','Bilik air 2400 mm dari lantai bilik air (FFL + 2350); dapur 2850 mm dari FFL'],['Lokasi','Dapur dan bilik air']]},
  SOFFIT:{t:'Siling sofit luar (CF04)',ref:'D4002 · D1007',rows:[['Bahan','Papan simen gentian PRIMAflex 6 mm'],['Warna','EC07 Angelic Frost NP 1002 #F5F2E9'],['Lokasi','Lanai, teres, yard, cucur atap']]},
  DL:{t:'Lampu downlight terbenam (EF02)',ref:'D9001 · D9002',rows:[['Jenis','Bingkai 3 lampu Cahaya JX5-3W putih, GU10 × 3, ≈ 100 × 256 mm'],['Bilangan','18: dapur 6, ruang makan & laluan 4, ruang tamu 4, Bilik 1 4'],['Mentol','Osram LED Value PAR16 4.5 W 6500 K']]},
  CL:{t:'Lampu siling',ref:'D9001 · D9002',rows:[['Jenis','Bingkai spotlight siling 1 lampu, terbenam, segi empat ≈ 100 × 100: Cahaya JX5-1W putih, GU10 × 1 (EF01) × 28; mentol Osram PAR16 4.5 W 6500 K (EF03)'],['Lokasi','Bilik 2–4, bilik air, yard, lanai, teres, balkoni'],['Bilik 3 & 4','6 titik: 900 mm dari dinding, 675 mm ke kiri/kanan kipas']]},
  FAN:{t:'Kipas siling',ref:'D9001 · D9002 · M1006',rows:[['Ruang tamu','KDK Nodoka K15UC 150 cm / 60" putih (EF11)'],['Bilik 1, 3, 4','KDK DC5 K14QF 140 cm / 56" putih (EF12)'],['Dapur, Bilik 2','KDK K11ZF 110 cm / 44" putih (EF13)'],['Lanai','NSB Veera 56-5B 56", 5 bilah, hitam matte (EF37)'],['Pemasangan','Pada anggota keluli kekuda bumbung, bukan pada papan siling'],['Nota','Tiada kipas siling di ruang makan dalam D9001; keratan M1006 masih melukis satu — perlu disahkan']]},
  WFAN:{t:'Kipas dinding (EF10)',ref:'D9001 · D9002',rows:[['Model','Alpha Alkova Kona W-3B/16 (16"), maple / putih matte'],['Bilangan','2, pada dinding grid 3 sisi ruang makan'],['Ketinggian','Tidak dinyatakan dalam lukisan; model ≈ 2100 mm dari FFL (anggaran)']]},
  SOKET:{t:'Soket 13A',ref:'D9001 · D9002',rows:[['Model','Zenso Grande Galaxy Black: 1-gang G3013-B (EF08) × 7; 2-gang G3213-B (EF09) × 9 @ 300 dan × 3 @ 1200 di dapur (pelan D9001; jadual D9002 menulis 4 "kitchen & yard"); kalis cuaca IP66 2-gang (EF35) × 2 di yard & lanai'],['Ketinggian','300 mm dari FFL; 1200 mm di dapur, yard dan lanai'],['Kedudukan','Dibaca daripada simbol pelan 1:50 (± 50 mm)']]},
  SOKETW:{t:'Soket kalis cuaca (EF35)',ref:'D9001 · D9002',rows:[['Model','Retouch IP66WT2G13A, 2-gang'],['Ketinggian','1200 mm dari FFL'],['Lokasi','Yard (dinding dapur) dan lanai (dinding grid B)']]},
  SUIS:{t:'Suis lampu / kipas',ref:'D9001 · D9002',rows:[['Model','Zenso Grande Galaxy Black: 1-gang × 4, 2-gang × 5, 3-gang × 2, 4-gang × 3'],['Ketinggian','1500 mm dari FFL'],['Kedudukan','Dibaca daripada simbol pelan 1:50 (± 50 mm)']]},
  SUISDP:{t:'Suis DP 20A',ref:'D9001 · D9003',rows:[['Model','Zenso G2020-B (EF14)'],['Bilangan','8'],['Kegunaan','7 untuk penghawa dingin, 1 untuk pemanas air Bilik Air 1'],['Ketinggian','1500 mm dari FFL']]},
  TITIKAC:{t:'Titik sambungan A/C (EF19)',ref:'D9001 · D9003 · D9004',rows:[['Jenis','Kotak sambungan terbenam 150 × 150 mm di belakang unit dalam'],['Ketinggian','Bawah kotak 2 550 mm dari FFL, atas 2 700 mm (D9004 Section 2)'],['Bilangan','7']]},
  TITIKWH:{t:'Titik pemanas air (EF19)',ref:'D9001 · D9003',rows:[['Lokasi','Bilik Air 1, dinding antara Bilik 2 dan bilik air'],['Ketinggian','1800 mm dari FFL'],['Jenis','Kotak sambungan IPX5; pemanas air dibekalkan kemudian']]},
  TRACK:{t:'Trek lampu',ref:'D9001',rows:[['Jenis','Tracker surface, penyambung L, pemacu trek'],['Saiz','Ruang tamu & Bilik 1 ≈3135 × 2135 mm; ruang makan ≈2135 × 1135 mm + trek tengah'],['Lampu','Spotlight, floodlight, linear spotlight dan suspend spotlight'],['Kuantiti','Pelan D9001 (dimensi bertulis): 29.76 m trek; jadual D9002 EF20: 6 × 1 m + 9 × 2 m = 24 m — sahkan kuantiti']]},
  SPOT:{t:'Lampu trek',ref:'D9001 · D9002',rows:[['Jenis','Philips trackline: spotlight 6 W × 11 (EF26); liner spotlight × 4 dan liner floodlight × 6 pada pelan D9001 — jadual D9002 menulis EF23 liner spotlight 6 dan EF24 liner floodlight 4; suspend spotlight 7 W × 4 (EF25)'],['Bentuk','Liner spotlight dan liner floodlight ialah bar linear ≈ 300 mm (simbol 301 × 95 pada D9001)'],['Pemacu','4 driver 100 W 48 V (EF27) di dalam siling'],['Kedudukan','Pada trek; diukur daripada simbol pelan 1:50 (≈)']]},
  PEND:{t:'Lampu gantung meja makan',ref:'D9001',rows:[['Jenis','Trackline suspend spotlight × 4'],['Kedudukan','Trek tengah di atas meja makan']]},
  PENDL:{t:'Lampu gantung hiasan pintu masuk',ref:'D9001',rows:[['Jenis','Entrance pendant decoration light'],['Kedudukan','Lanai: 600 mm dari muka dinding grid 5, 800 mm dari muka dinding grid B']]},
  STEPL:{t:'Lampu anak tangga (EF28)',ref:'D9001 · D9002',rows:[['Jenis','Mesaled MSL-DM160 perak, terbenam, GU10 4.6 W 3000 K'],['Lokasi','Kedua-dua sisi tangga lanai (3 + 3) dan hujung dinding tangga yard (3)'],['Ketinggian','Lukisan: 50 mm dari FFL; model pada muka sisi setiap anak tangga (≈)']]},
  LED:{t:'Jalur LED pelmet (CF03)',ref:'D4001 · D9001',rows:[['Jenis','LED strip untuk cove light pelmet'],['Lokasi','Ruang tamu (W6, 2275 mm), ruang makan (GD1, 3300 mm), Bilik 1 (W1 & W2), cove Bilik Air 1 (dua dinding panjang)'],['Dalam','250 mm dari muka dinding']]},
  WL:{t:'Lampu dinding luar',ref:'D9001 · D9002',rows:[['Ketinggian','2100 mm dari FFL'],['Lokasi','Dinding luar grid C, 1, 6, A dan tiang teres grid 7']]},
  WC1:{t:'WC satu keping (Bilik air 1)',ref:'D2001 · D2002 · D2003',rows:[['Model','Johnson Suisse WBSC950218WW Venice Rimless one-piece'],['Kuantiti','1']]},
  WC2:{t:'WC close-couple (Bilik air 2)',ref:'D2001 · D2005 · D2006',rows:[['Model','Sericite WC 1026 / LC 5026 Rhodium wash down'],['Kuantiti','1']]},
  SQ:{t:'Mangkuk tandas cangkung (Bilik air 3)',ref:'D2001 · D2007 · D2008',rows:[['Model','Sericite SQ7004 Regal square, tangki PVC tuil'],['Butiran','Pelantar cangkung +75 mm, lebar 800 mm dari dinding grid 1, hidung tangga bucu bulat (keratan D2007/D2008; pelan tulis "dp 75")'],['Tangki simbah','Bawah tangki 1145 mm dari pelantar'],['Stepnose','MML Bone Natural 107 · 197 × 75 mm (D1001)']]},
  B1:{t:'Sinki atas kaunter (Bilik air 1)',ref:'D2001 · D2002 · D2003',rows:[['Sinki','Johnson Suisse WBVC950143WW Valencia slim, putih matte'],['Pili','Johnson Suisse WBFA301351CP Trento tuil tinggi'],['Perangkap','WBFT400992CP brass bottle trap'],['Sisa','WO1 · Johnson Suisse WBFT402070CP pop-up dengan limpah'],['Kaunter','700 × 550 mm, tebal 100 mm berjubin; atas kaunter 710 mm, tepi atas mangkuk 850 mm dari lantai bilik air']]},
  B2:{t:'Sinki dinding (Bilik air 2 & 3)',ref:'D2001 · D2005 · D2006 · D2007 · D2008',rows:[['Sinki','Sericite WB 2027 Natralite 345 × 305 × 125 mm'],['Pili','Sericite SR91020 tuil tunggal air sejuk'],['Sisa','WO2 · Sericite A70001 pop-up 32 mm'],['Perangkap','BT2 · Sericite A70002 perangkap botol 32 mm'],['Bilik Air 3','Pelan D2007 meletakkan paksi besen 275 mm dari muka kemasan dinding pintu; elevation D2008 C-C 425 mm (model ikut pelan)']]},
  SHW1:{t:'Pancuran (Bilik air 1)',ref:'D2001 · D2002 · D2004',rows:[['Model','Johnson Suisse WBFA301568CP Trento mixer dinding + palang gelangsar'],['Perangkap lantai','Evans SG-668ST linear 600 mm keluli tahan karat']]},
  SHW2:{t:'Pancuran (Bilik air 2 & 3)',ref:'D2001 · D2005 · D2006 · D2007 · D2008',rows:[['Kepala','Sericite SH60005 + lengan A70006 150 mm'],['Injap','Sericite SR16002 tuil tersembunyi'],['Perangkap lantai','Sericite A70004C 5" × 5"']]},
  HB:{t:'Bidet tangan',ref:'D2001 · D2002 · D2003',rows:[['Model','Johnson Suisse WBFA301562CP, hos 1.2 m, injap sudut']]},
  AV:{t:'AV · Injap sudut',ref:'D2001 · D2002–D2008 · D2012',rows:[['Model','Sericite A71015, dengan hos fleksibel FH 450 mm (Sericite A70017B)'],['Kuantiti','7: Bilik Air 1 (2), Bilik Air 2 (2), Bilik Air 3 (2), dapur (1)']]},
  IV1:{t:'IV1 · Injap pengasing terbenam',ref:'D2001 · D2004 · D2006 · D2007 · D2012',rows:[['Model','Sericite SR13003 stop cock terbenam ¾"'],['Kuantiti','4: Bilik Air 1, 2, 3 dan yard']]},
  IV2:{t:'IV2 · Injap bebola',ref:'D2001 · D2012',rows:[['Jenis','Injap bebola loyang pada paip bekalan'],['Kuantiti','4: pili luar OWT 1–3 dan bekalan utama (kedudukan injap bekalan utama tidak dilukis; tidak dimodelkan)']]},
  TP:{t:'TP · Titik bekalan pemanas air',ref:'D2001 · D2003 · D2012',rows:[['Jenis','Bekalan air sejuk 15 mm BSP dengan palam berulir sementara, untuk pemanas air akan datang'],['Kuantiti','1 (Bilik Air 1)']]},
  WTHS:{t:'Pili dengan semburan tangan',ref:'D2001 · D2005 · D2007',rows:[['Model','Sericite SR16012 pili dinding 2 hala + SR12022'],['Kedudukan','Pili 650 mm dari lantai bilik air; pemegang semburan 100 mm di sisi tandas, pada aras pili; hos tergantung hingga ≈ 300 (D2005, D2007)']]},
  TH1:{t:'TH1 · Penyangkut jubah berkembar (Bilik air 1)',ref:'D2001 · D2002 · D2004',rows:[['Model','Johnson Suisse WBBA100379 Cesena double robe hook'],['Kedudukan','Dinding pintu, 375 mm dari dinding Bilik 1; 1500 mm dari lantai bilik air (D2004 D-D)']]},
  TH2:{t:'TH2 · Gelang tuala (Bilik air 1)',ref:'D2001 · D2002 · D2003',rows:[['Model','Johnson Suisse WBBA100268CP Trendy towel ring 20 cm'],['Kedudukan','Dinding sisi sinki, 275 mm dari dinding grid C; braket 1350 mm dari lantai bilik air (640 di atas kaunter, D2003 B-B); gelang Ø ≈ 210 tergantung di bawah braket, pusatnya ≈ 1255']]},
  TH3:{t:'TH3 · Penyangkut jubah berkembar (Bilik air 2 & 3)',ref:'D2001 · D2005 · D2007',rows:[['Model','Sericite A70035 stainless steel double robe hook'],['Kedudukan','725 mm dari dinding belakang; 1600 mm dari lantai bilik air (D2006)']]},
  LEDGE:{t:'Tembok rendah belakang WC (Bilik air 2)',ref:'D2005 · D2006 · M1002',rows:[['Saiz','125 mm dari muka kemasan dinding grid C × 900 mm tinggi, selebar bilik'],['Fungsi','WC 2 bersandar padanya']]},
  WT1:{t:'WT1 · Pili dinding (Bilik air 1)',ref:'D2001 · D2002 · D2003',rows:[['Model','Johnson Suisse WBFA300769CP Ferla-N single lever ½" bib tap'],['Kedudukan','Dinding pintu, 875 mm dari dinding pancuran; 600 mm dari lantai bilik air']]},
  MR:{t:'MR · Cermin LED (Bilik air 1)',ref:'D2001 · D2003 · D2004',rows:[['Model','Evans LW03 cermin bujur LED 900 × 500 mm'],['Kedudukan','Menegak 500 lebar × 900 tinggi; tepi bawah 1000 mm dari lantai bilik air; paksi sinki'],['Cahaya','3 warna'],['Nota','Jadual tulis "horizontal" tetapi gambar produk dan elevation melukis menegak']]},
  FURN:{t:'Perabot',ref:'M1004',rows:[['Sumber','Susun atur perabot M1004'],['Skop','Indikatif; pemasangan masa depan oleh pemilik, di luar skop tender'],['Saiz','Anggaran sahaja']]},
  KIT:{t:'Kabinet dapur',ref:'M1004 · M1006 · D1009',rows:[['Kaunter','Tinggi 900 mm, bentuk U: dinding yard, dinding W5 dan dinding ruang makan'],['Hob & sinki','M1004: hob 2 tungku dan sinki satu mangkuk di bawah W5'],['Percanggahan','M1002, D2001, D2011 dan D2012 melukis sinki dua mangkuk 780 × 490 dengan papan toskan di kedudukan hob (pili pada x 3.45 m). Matikan lapisan Perabot untuk melihat sinki kontrak — perlu disahkan dengan arkitek'],['Kabinet atas','Di atas W5: 450 dalam, FFL + 1 600 → 2 600 (FFL + 1 700 di atas hob, dengan hud 100 mm di bawahnya) dan bulkhead hingga siling; juga di dinding ruang makan (keratan 1-2, A-A)'],['Atas peti sejuk','Keratan 1-2 melukis kabinet; D9003 meletakkan unit AC di situ — model ikut D9003'],['Skop','Kabinet, kaunter dan splashback di luar kontrak (D1009)']]},
  KS:{t:'KS · Sinki dapur (kontrak)',ref:'D2001 · M1002 · D2011 · D2012',rows:[['Jenis','Keluli tahan karat SUS304, dua mangkuk 780 × 490 × 200 mm dengan papan toskan, atas pendakap dinding'],['Pili','KWT Sericite SR11033N pillar sink tap, pada x 3.45 m dari grid 1'],['Kedudukan','Di bawah tingkap W5: blok 1 340 × 520 mm, x 2.54–3.88 m (M1002)'],['Tinggi','Tidak dinyatakan; model ≈ 900 mm (aras kaunter keratan A-A)'],['Nota','M1004 melukis hob di sini dan sinki satu mangkuk di x 3.68–4.28 m — perlu disahkan']]},
  AC:{t:'Unit dalam A/C (split, masa depan)',ref:'D9003 · D9004',rows:[['Unit dalam','7: dapur, ruang makan, ruang tamu, Bilik 1–4; 900 × 300 tinggi, 150 mm di bawah siling (FFL + 2400 → 2700)'],['Unit luar','7, 750 × 300 × 600 atas pendakap, 150 mm dari muka dinding, +2.65 → +3.25; ruang bebas 2600 mm dari tanah (D9004)'],['Titik sambungan','Kotak terbenam 2550 mm dari FFL; sarung dinding Ø75 mencerun ke luar'],['Kondensat','Paip uPVC ke longkang perimeter'],['Skop','Unit dipasang kemudian; kapasiti tidak dinyatakan']]},
  PATH:{t:'Laluan simen-pasir',ref:'M1008',rows:[['Kemasan','Screed simen-pasir, kemasan berus tidak licin'],['Lebar','Laluan 1: 1050 mm (hujung grid 1); laluan 2: 1350 mm (grid 6–7)'],['Panjang','Dari tepi apron grid A, melintasi longkang, ke anjung kereta sedia ada (berubah)'],['Aras','Condong mengikut aras anjung kereta sedia ada; kontraktor sahkan di tapak']]},
  PAVE:{t:'Papak turapan konkrit pratuang',ref:'M1007 · M1008',rows:[['Kemasan','Kelabu semula jadi'],['Kawasan','2700 × 6000 mm, sebelah teres di luar grid 7'],['Aras','+50 mm'],['Saiz papak','5 × 11 papak 500 × 500 mm pada jarak pusat 550 (sela ≈ 50), diukur daripada M1008; jenis dan tebal ikut cadangan kontraktor']]},
  PONDOK:{t:'Pondok sedia ada (dirobohkan)',ref:'M1001 · M1008',rows:[['Status','Sedia ada; lukisan menandakannya "existing hut to be demolished"'],['Saiz dilukis','≈ 4.9 × 2.33 m (garis putus)'],['Kenapa penting','Bertindih dengan longkang grid A, laluan 1 dan pili OWT 1: perlu dirobohkan sebelum kerja luar bermula']]},
  PORCH:{t:'Anjung kereta sedia ada',ref:'M1007 · M1008',rows:[['Status','Sedia ada, di luar skop; konteks sahaja'],['Saiz','Anggaran daripada pelan 1:100']]},
  SETBACK:{t:'Garisan anjakan',ref:'M1007 · M1008',rows:[['Jalan berturap','6100 mm dari sempadan'],['Jalan dalam','3050 mm dari sempadan'],['Nota','Dilukis daripada sempadan M1001 (≈)']]},
  SWPIPE:{t:'Paip lepasan air ribut',ref:'M1008',rows:[['Jenis','Paip uPVC dengan injap kepak sehala dan batu pitching di hujung'],['Laluan','Sump ke titik lepasan di luar sempadan selatan (bendang)'],['Nota','Lokasi akhir, aras invert dan saiz paip tertakluk pengesahan di tapak']]}
};

/* ================= Bilik (luas ikut M1003) ================= */
/* rot: jubin 300 (x) × 600 (y), iaitu diputar 90° berbanding lalai 600 (x) × 300 (y) (D1004–D1006) */
/* v4: j = satu titik sambungan jubin [x,y] yang diukur daripada garis D1006 (1:50); corak lantai model bermula dari titik ini, bukan dari bucu grid.
   Ruang makan, laluan dan ruang tamu berkongsi satu corak bersambung. */
const ROOMS=[
  {id:'yard', n:'Yard', a:'4.86', f:'orche', lv:.45, j:[.527,5.475], r:[[0,5.1,1.8,6.975],[0.975,6.975,1.8,7.8]], full:[0,5.1,1.8,7.8], c:'SOFFIT', ch:CEIL},
  {id:'ba3', n:'Bilik Air 3', a:'2.16', f:'trav', rot:true, lv:.45, j:[.226,4.201], r:[[0,3.9,1.8,5.1]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'dapur', n:'Dapur', a:'12.87', f:'castello', lv:.5, j:[2.252,4.575], r:[[1.8,3.9,5.1,7.8]], c:'CEILMR', ch:CEIL},
  {id:'makan', n:'Ruang Makan', a:'15.39', f:'padova', lv:.5, j:[5.551,2.175], r:[[5.1,3.9,8.4,7.35],[6,1.8,7.2,3.9]], at:[6.75,5.9], c:'CEIL', ch:CEIL},
  {id:'tamu', n:'Ruang Tamu', a:'15.21', f:'padova', lv:.5, j:[5.551,2.175], r:[[8.4,3.9,12.3,7.8]], c:'CEIL', ch:CEIL},
  {id:'lanai', n:'Lanai', a:'10.53', f:'orche', rot:true, lv:.45, j:[12.676,4.175], r:[[12.3,3.9,13.575,7.8],[13.575,3.9,15,4.275],[13.575,5.325,15,7.8]], full:[12.3,3.9,15,7.8], at:[13.65,6.1], c:'SOFFIT', ch:CEIL},
  {id:'balkoni', n:'Balkoni', a:'2.52', f:'orche', lv:.45, j:[5.551,7.725], r:[[5.1,7.35,8.4,8.1]], s:.7, lift:.2, c:null},
  {id:'b4', n:'Bilik 4', a:'11.70', f:'norwich', lv:.5, j:[.226,.226], r:[[0,0,3,3.9]], c:'CEIL', ch:CEIL},
  {id:'b3', n:'Bilik 3', a:'11.70', f:'norwich', lv:.5, j:[3.225,.226], r:[[3,0,6,3.9]], c:'CEIL', ch:CEIL},
  {id:'ba2', n:'Bilik Air 2', a:'2.16', f:'trav', lv:.45, j:[6.301,.226], r:[[6,0,7.2,1.8]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'b2', n:'Bilik 2', a:'9.45', f:'norwich', lv:.5, j:[7.575,.226], r:[[7.2,0,9.3,3.9],[9.3,1.8,9.9,3.9]], at:[8.25,2.3], c:'CEIL', ch:CEIL},
  {id:'ba1', n:'Bilik Air 1', a:'2.97', f:'trav', lv:.45, j:[9.524,.2], r:[[9.3,0,10.95,1.8]], s:.75, c:'CEILMR', ch:CEILW},
  {id:'b1', n:'Bilik 1 (Utama)', a:'18.00', f:'timber', lv:.5, j:[10.983,.075], r:[[10.95,0,15,3.9],[9.9,1.8,10.95,3.9]], at:[12.9,2.0], cam:[14.6,3.5], c:'CEIL', ch:CEIL}
];

/* ================= Bukaan & dinding (D3001, D3002, M1003 — DEC2026) ================= */
const TYPES={
  W1:{w:1.2,sill:.3,h:2.1,k:'win',div:2,tr:[1.8]}, // DEC2026: 1200, 2 daun casement 600 + panel tetap atas 300
  W2:{w:.45,sill:.3,h:2.1,k:'win',div:1,tr:[1.8]},
  W3:{w:.75,sill:1.2,h:.9,k:'win',div:1,tr:[.45],frost:true},
  W4:{w:1.05,sill:1.65,h:.45,k:'win',div:2,frost:true},
  W5:{w:3.15,sill:1.0,h:.6,k:'win',div:4,fw:.025}, // v4: bingkai jamb 25 → stail bertemu pada 800 / 1575 / 2350 (D3002)
  W6:{w:2.1,sill:.3,h:2.1,k:'win',div:4,joint:true},
  GD1:{w:2.7,sill:0,h:2.4,k:'win',div:4,tr:[2.088],trH:.074}, // v4: kepala pintu 2051–2100 + bingkai panel atas 2100–2125 (D3001)
  GD2:{w:.9,sill:0,h:2.85,k:'gdoor',tr:[2.1]},
  MD1:{w:1.0,sill:0,h:2.4,k:'door'},
  D1:{w:.9,sill:0,h:2.1,k:'door'},
  D2:{w:.9,sill:0,h:2.1,k:'door'},
  D3:{w:.75,sill:0,h:2.1,k:'bifold'}
};
/* open: arah buka (±1; dinding mendatar +1 = ke +y, dinding menegak +1 = ke −x); flip: engsel di hujung koordinat besar bukaan.
   v3: kedudukan bukaan diukur pada vektor M1002/M1003/M1004 (rantai M1003 bermula di muka dinding, bukan grid); D3 melipat ke dalam bilik air (M1004, D3001). */
const op=(type,c,open,flip)=>Object.assign({type,c,open:open||1,flip:!!flip},TYPES[type]);
const WALLS=[
  /* Grid C (M1003, D3002, keratan B-B): W1 di tengah Bilik 4 & 3; Bilik 2 375/375; Bilik 1 600 dari muka dinding Bilik Air 1 */
  [0,0,15,0,[op('W1',1.5),op('W1',4.5),op('W3',6.6),op('W1',8.25),op('W3',9.75),op('W1',12.225)]],
  [15,0,15,4.2,[op('W2',1.2),op('W2',1.95),op('W2',2.7)]], // W2: 1050/300/300 dari muka luar grid C // dinding Bilik 1 diteruskan 300 ke lanai sebagai pier penuh (D6002, E1 '300')
  /* Yard sisi grid A: dinding x 1.0–1.8, bukaan 900 untuk tangga sahaja (E4, M1002, D7006) */
  [1.8,7.8,5.1,7.8,[op('W5',1.65)]],[1.05,7.8,1.8,7.8],[8.4,7.8,12.3,7.8,[op('W2',.675),op('W2',3.225)]], // W2 kedua 11.400–11.850: rantai 750/450/2100/450/525 dari jamb GD1 ke muka luar grid 5
  /* Balkoni separuh ke dalam (M1003, D6004, keratan 2-1): GD1 450 mm ke dalam dari grid A; tiada dinding pada grid A antara grid 3 dan 4 */
  [5.1,7.35,8.4,7.35,[op('GD1',1.65)]],[8.4,7.35,8.4,7.8],
  [0,0,0,5.1,[op('W4',4.5)]],
  [0,3.9,6.0,3.9,[op('D2',2.475,-1,1)]],
  [7.2,3.9,15,3.9,[op('D2',3.225,-1)]],
  /* Pintu Bilik 3 & Bilik 2 pada dinding koridor, 1050 dari dinding Bilik Air 2 (M1003, keratan 2-1) */
  [3,0,3,3.9],[6,0,6,3.9,[op('D2',3.375,1,1)]],[7.2,0,7.2,3.9,[op('D2',3.375,-1,1)]],
  [6,1.8,7.2,1.8,[op('D3',.45,-1)]],
  [9.3,0,9.3,1.8],[9.3,1.8,10.95,1.8],[10.95,0,10.95,1.8,[op('D3',1.35,1,1)]],[9.9,1.8,9.9,3.9],
  [1.8,3.9,1.8,7.8,[op('D3',.75,1,1),op('D1',1.725)]],
  [0,5.1,1.8,5.1],
  [5.1,3.9,5.1,7.8,[op('GD2',.525)]],
  [12.3,3.9,12.3,7.8,[op('MD1',.875,1),op('W6',2.7)]] // MD1 4.275–5.275 (300 dari muka dinding grid B), W6 5.550–7.650
];

/* ================= Anak tangga & pagar (D6001–D6004, D7006, D7007) ================= */
/* Jejak mengikut arah turun: 'x+' = turun ke arah +x. h = aras atas setiap jejak (m dari tanah). */
const STAIRS=[
  {id:'lanai', x1:13.575, y1:4.275, x2:15.075, y2:5.325, dir:'x+', d:[.3,.3,.9], h:[.35,.25,.15]}, // D6002/D7007: selepas pier 300, lebar 1 050 (+ kerb 150 = "1 200"); naik pada x 13.575 / 13.875 / 14.175, larian 1 500 hingga muka luar grid 6
  {id:'yard',  x1:.075, y1:6.975, x2:.975, y2:7.875, dir:'y+', d:[.3,.3,.3],  h:[.35,.25,.15]}  // D7006/D6001: 3 jejak dalam 900 terakhir, naik 100 ke apron
];
/* [x1,y1,x2,y2,aras lantai,[kedudukan tiang sepanjang paksi]] (D6001–D6004). Pagar berdiri di atas kerb 150 lebar (atas kerb = FFL +0.50);
   rel atas +1.35 (850 dari FFL), rel bawah +0.55, bar leper 40 × 10 panjang 800 @ 100; tiang bar leper 50 × 10 dengan plat asas 100 × 100 × 6. */
const RAILS=[
  [0,5.175,0,7.725,.45,[5.224,5.837,6.449,7.062,7.674],'yard'],     // yard, grid 1: 5 tiang @ 613 (D6001)
  [15,5.375,15,7.725,.45,[5.7,6.6,7.5],'lanai'],[12.375,7.8,14.925,7.8,.45,[12.75,13.65,14.55],'lanai'], // lanai grid 6 & grid A (D6002, D6003); v4: rel grid 6 bermula 5.375 (bucu L penuh, pelan D6002)
  [13.65,5.4,15.025,5.4,.45,[13.65,14.55],'lanai'],                  // lanai, sisi tangga: kerb y 5.325–5.475 (D6002)
  [5.1,8.1,8.4,8.1,.45,[5.4,6.3,7.2,8.1],'balkoni'],[5.1,7.875,5.1,8.125,.45,[],'balkoni',[7.923,8.023]],[8.4,7.875,8.4,8.125,.45,[],'balkoni',[7.923,8.023]] // balkoni (D6004); sisi: 2 bar @ 100 dari pagar hadapan
];
/* v4: bar isian pada modul 100 yang diukur dari setiap tiang (tiang menggantikan satu bar); tiada bar di muka tiang RC atau di hujung rel (D6001–D6004).
   Bilangan yang terhasil: yard 20, lanai grid 6 20, grid A 22, sisi tangga 12, balkoni hadapan 28, sisi balkoni 2 + 2 — dikunci oleh semak_data.js. */
function barPagar(r){ if(r[7]) return r[7].slice(); const horiz=Math.abs(r[3]-r[1])<1e-6, a=horiz?Math.min(r[0],r[2]):Math.min(r[1],r[3]), b=horiz?Math.max(r[0],r[2]):Math.max(r[1],r[3]), P=r[5], m=.1, out=[];
  if(!P.length) return out;
  for(let v=P[0]-m; v>a+.06; v-=m) out.push(v);
  for(let i=0;i<P.length-1;i++){ const g=P[i+1]-P[i], n=Math.round(g/m); for(let j=1;j<n;j++) out.push(P[i]+j*g/n); }
  for(let v=P[P.length-1]+m; v<b-.02; v+=m) out.push(v);
  return out.sort((x,y)=>x-y); }
/* Kerb konkrit 150 × 50 di bawah pagar [x1,y1,x2,y2] dan coping EPS 100 × 100 keliling tepi lanai (atas = FFL) */
const KERB=[[-.075,5.175,.075,7.725],[14.925,5.325,15.075,7.725],[12.375,7.725,14.925,7.875],[13.575,5.325,15.075,5.475],[5.025,8.025,8.475,8.175],[5.025,7.875,5.175,8.025],[8.325,7.875,8.475,8.025]];
const COPING=[[12.225,7.875,15.175,7.975],[15.075,5.325,15.175,7.875]];
const COLS=[[0,7.8],[15,7.8],[16.2,7.8],[16.2,3.9]]; // 150 × 150 berpusat pada grid 1/A, 6/A, 7/A, 7/B (M1002)
const COLW=.15;
/* Papak kanopi 100 mm di atas balkoni pada kepala GD1 (keratan 2-1, unjuran diukur pada skala ≈) */
const KANOPI=[5.025,7.35,8.475,8.325]; // v3: lebar 3 450 (E4 "3 450"), tepi y 8.325 (keratan 2-1)

/* ================= Siling tambahan, pelmet & downlight (D4001, D9001) ================= */
/* Sofit rata selain bilik: ceruk balkoni di bawah rasuk grid A, dan teres (keratan A-A) */
const SOFIT=[[5.1,7.35,8.4,7.725],[15.075,3.9,16.2,7.8]];
/* Poket pelmet langsir terbenam di atas siling (D4001 Detail 1): slot terbuka 250 dari muka dinding, birai LED 100 dengan bibir 50,
   bumbung poket 200 di atas siling. Cove Bilik Air 1 (Detail 2): slot 150, birai 100, bumbung 150.
   [slot x1,y1,x2,y2, aras siling, arah dari dinding ke bilik, tinggi poket] */
const PELMET=[
  [5.175,7.025,8.475,7.275,CEIL,'y-',.2],                          // ruang makan, selari GD1 (3300)
  [11.975,5.45,12.225,7.725,CEIL,'x-',.2],                         // ruang tamu, selari W6 (2275); tiada pelmet W2
  [11.475,.075,12.975,.325,CEIL,'y+',.2],[14.675,.825,14.925,3.075,CEIL,'x-',.2], // Bilik 1: W1 (grid C, 1500) & W2 (grid 6, 2250)
  [9.375,.075,10.875,.225,CEILW,'y+',.15],[9.375,1.575,10.875,1.725,CEILW,'y-',.15] // cove Bilik Air 1, dua dinding panjang
];
/* Lampu (D9001 DEC2026, pelan 1:50; kedudukan daripada dimensi bertulis, selebihnya diukur pada skala ≈) */
/* Recess down light */
const DLS=[
  [2.775,4.575],[4.125,4.575],[2.775,5.625],[4.125,5.625],[2.775,6.675],[4.125,6.675], // dapur: 900 dari dinding, 1050 c/c
  [6.75,6.22],[6.75,5.47],[6.6,4.43],[6.6,3.375],            // ruang makan & laluan ("525" dari grid B)
  [9.28,6.83],[11.425,6.83],[8.4,4.43],[10.43,4.43],        // ruang tamu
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
/* Kipas siling [x,y,diameter,bilah,hitam] (pusat ikut dimensi D9001; saiz ikut D9002: KDK K14QF 56" Bilik 1/3/4, K11ZF 44" dapur & Bilik 2, Nodoka K15UC 60" ruang tamu, NSB Veera 56" 5 bilah hitam di lanai) */
const FANS=[[1.5,1.95,1.4,3],[4.5,1.95,1.4,3],[8.25,1.875,1.1,3],[13.575,1.95,1.4,3],[3.45,5.625,1.1,3],[10.35,5.85,1.5,3],[13.65,6.575,1.42,5,1]];
/* Kipas dinding EF10 16" [x,y,arah] pada dinding grid 3 sisi ruang makan (D9001); tinggi lekapan tidak dinyatakan (≈2100 dari FFL) */
const WFANS=[[5.175,6.6,'x+'],[5.175,5.1,'x+']];
/* Trek lampu [x1,y1,x2,y2] dan trek tengah ruang makan */
const TRACK={loops:[[5.685,5.285,7.82,6.42],[8.52,4.782,11.656,6.917],[11.19,.882,14.325,3.017]], lines:[[5.685,5.85,7.82,5.85]]};
/* Lampu pada trek [x,y,jenis]: s = spotlight, f = floodlight, l = linear, p = suspend (gantung) */
const SPOTS=[
  [5.685,5.85,'f'],[7.82,5.85,'f'],[6.378,5.85,'p'],[6.627,5.85,'p'],[6.877,5.85,'p'],[7.127,5.85,'p'],[7.6,5.285,'l'],[5.685,6.35,'s'],[5.685,5.35,'s'],
  [10.35,6.917,'f'],[8.52,5.85,'f'],[9.21,6.917,'s'],[11.49,6.917,'s'],[8.52,6.805,'s'],[11.655,6.805,'s'],[8.84,4.782,'s'],[11.14,4.782,'l'],
  [12.07,3.017,'l'],[12.975,3.017,'s'],[13.575,3.017,'f'],[14.175,3.017,'s'],[13.575,.882,'f'],[12.755,.882,'s'],[11.19,2.795,'s'],[11.19,1.35,'l']
];
const PENDL=[12.975,4.775]; // lampu gantung hiasan pintu masuk, lanai
/* Lampu dinding luar [x,y,arah] pada muka dinding, 2100 dari FFL */
const WLS=[[.525,-.075,'y-'],[7.5,-.075,'y-'],[14.475,-.075,'y-'],[-.075,1.95,'x-'],[15.075,3.225,'x+'],[15.075,.675,'x+'],
  [3.45,7.875,'y+'],[8.7,7.875,'y+'],[12.0,7.875,'y+'],[16.275,7.8,'x+'],[16.275,3.9,'x+']];
/* Lampu anak tangga [x,y,arah,aras]: muka sisi tangga lanai (y 4.275 & 5.325) dan tangga yard (hujung dinding x 0.975) */
const STEPL=[[13.725,4.275,'y+',.4],[14.025,4.275,'y+',.35],[14.325,4.275,'y+',.3],[13.725,5.325,'y-',.4],[14.025,5.325,'y-',.35],[14.325,5.325,'y-',.3],
  [.975,7.125,'x-',.4],[.975,7.425,'x-',.35],[.975,7.725,'x-',.3]];
/* Soket [x,y,gang,tinggi dari FFL,kalis cuaca] (D9001, D9002: EF08 1-gang, EF09 2-gang, EF35 kalis cuaca); kedudukan daripada simbol 1:50 (± 50 mm) */
const SOKET=[
  [.075,.375,1,.3],[2.925,2.925,1,.3],[3.075,.375,1,.3],[5.925,.375,1,.3],[8.925,.075,1,.3],[9.975,2.175,1,.3],[14.575,3.825,1,.3],
  [.675,3.825,2,.3],[3.675,3.825,2,.3],[5.175,5.85,2,.3],[8.55,3.975,2,.3],[8.925,3.825,2,.3],[9.675,7.725,2,.3],[11.025,7.725,2,.3],[12.525,3.825,2,.3],[14.575,.075,2,.3],
  [1.875,6.825,2,1.2],[5.025,6.825,2,1.2],[5.025,5.175,2,1.2],[1.725,6.825,2,1.2,1],[14.51,3.975,2,1.2,1]
];
/* Suis [x,y,jenis] 1500 dari FFL (D9001): 1–4 = bilangan gang; 'DP' = suis DP 20A (A/C atau pemanas air) */
const SUIS=[
  [1.797,3.736,2],[1.63,3.742,'DP'],[1.96,6.225,2],[1.96,4.193,1],[3.431,4.058,3],[3.264,4.058,'DP'],[5.531,4.058,4],[5.364,4.058,'DP'],[5.381,7.192,1],
  [5.844,2.847,2],[5.844,2.68,'DP'],[6.869,1.958,1],[7.36,2.726,2],[7.36,2.559,'DP'],[11.108,.897,2],[11.108,.73,'DP'],
  [11.125,4.058,4],[11.29,4.058,'DP'],[11.132,3.742,4],[11.305,3.742,'DP'],[12.143,5.368,3],[14.798,4.06,1]
];
/* Kotak sambungan terbenam EF19 [x,y,tinggi dari FFL,jenis]: A/C 2550 (D9004), pemanas air Bilik Air 1 1800 (D9003) */
const TITIK=[[.038,2.225,2.55,'AC'],[5.963,2.225,2.55,'AC'],[9.263,1.175,2.55,'AC'],[5.063,5.724,2.55,'AC'],[5.138,5.574,2.55,'AC'],[13.325,.037,2.55,'AC'],[10.101,7.761,2.55,'AC'],[9.338,1.575,1.8,'WH']];
const DBPOS=[11.65,3.975]; // papan agihan: dinding grid B, sisi ruang tamu (D9001)

/* ================= Bumbung (M1004, M1005, D5001) ================= */
/* Cucur 725 mm dari muka dinding = 0.80 m dari grid. Cerun 30°. Rabung utama ≈ +6.36 m (M1005 tulis maksimum 6400; elevation 1:100 melukis 6.27).
   Gable di atas lanai & teres: rabung di tengah lanai (y = 5.85), hujung pada grid 6 + 1.2 + 0.8. */
/* v3: aras ikut keratan 1:50 dan D5001 1:10: atas jubin di hujung cucur ≈ +3.655, puncak ≈ +6.36 (nota "max 6400"); fascia 25 × 200 pada 650 dari muka dinding (jubin terjulur 75) */
const RF={x0:-.8, x1:15.8, y0:-.8, y1:8.6, ridge:6.36, pitch:Math.PI/6, gx:17.0, gy:5.85, depth:.28, gableX:16.2, fasciaIn:.075, fasciaH:.2, fasciaAtas:3.625, bolong:{w:.3,h:.45,z:4.1}};
/* v4 (D5001 1:10, diukur): bawah sofit dari bawah fascia +3.425 naik 30° ke muka dinding pada +3.786, iaitu 280 mm di bawah satah atas jubin (dahulu 220);
   fascia 25 × 200 pada +3.425 → +3.625. Bolong gable 300 × 450, bawahnya 300 mm di atas rasuk +3.80 (M1005 E1). */

/* ================= Kemasan dinding bilik air (D1001–D1004) ================= */
/* kit: sisi dinding berjubin Kit Kat ('y1' = sisi y kecil, 'y2' = sisi y besar, 'x1', 'x2'); kz = tinggi mula dari lantai */
/* v4: o = titik mula sambungan tegak jubin dinding [x,y] yang diukur daripada D1002, D1003, D1004 (modul 600; Kit Kat 300) */
const WTILE={ba1:{kit:['y1','y2'],kz:.9,o:[9.525,.5]}, ba2:{o:[6.3,.525],s:{y2:6.6}}, ba3:{o:[.525,4.5],s:{x1:4.2}}}; /* s: dinding pintu Bilik Air 2 (D1003 Wall 4) dan dinding grid 1 Bilik Air 3 (D1004 Wall 1) */
/* v4: injap dan titik paip yang berjadual dalam D2001 [jenis, x, y, aras dari tanah, arah, lokasi, sumber aras].
   Kedudukan daripada dimensi D2002–D2008 dan simbol D2012; aras bertanda ≈ tidak didimensikan dalam lukisan (anggaran). IV2 bekalan utama tidak dilukis kedudukannya. */
const INJAP=[
  ['AV',9.474,.1,BASE+.45,'y+','Bilik Air 1: tandas WC1','450 dari lantai bilik air (D2004 C-C)'],['IV1',9.474,.1,BASE+.85,'y+','Bilik Air 1','850 dari lantai bilik air (D2004 C-C)'],
  ['AV',10.649,.1,BASE+.5,'y+','Bilik Air 1: sinki B1','500 dari lantai bilik air (D2004 C-C)'],['TP',9.4,1.499,BASE+1.2,'x+','Bilik Air 1: bekalan air sejuk untuk pemanas air','1200 dari lantai bilik air (D2003 A-A; nota D2012 menulis "1200 from FFL")'],
  ['AV',6.249,.235,BASE+.45,'y+','Bilik Air 2: tandas WC2, pada muka birai','450 dari lantai bilik air (D2006 C-C)'],['IV1',6.25,.235,BASE+.85,'y+','Bilik Air 2','850 dari lantai bilik air (D2006 C-C)'],
  ['AV',7.1,1.375,BASE+.5,'x-','Bilik Air 2: besen B2','500 dari lantai bilik air (D2006 B-B)'],
  ['AV',.1,4.9,BASE+1.35,'x+','Bilik Air 3: tangki simbah','1275 di atas pelantar (D2007 A-A)'],['IV1',.1,4.9,BASE+.43,'x+','Bilik Air 3','≈ 430 dari lantai bawah (simbol D2007 A-A, tiada dimensi)'],
  ['AV',1.525,4.0,BASE+.5,'y+','Bilik Air 3: besen B2','500 dari lantai bilik air (D2008); kedudukan ikut pelan D2007'],
  ['AV',3.45,7.725,FFL+.5,'y-','Dapur: sinki KS, di bawah pili KWT','≈ aras tidak dinyatakan (D2012)'],['IV1',1.426,7.725,BASE+.85,'y-','Yard: paip pili YWT','≈ aras tidak dinyatakan (D2012)'],
  ['IV2',1.275,8.925,.15,'y+','Pili luar OWT 1','≈ aras tidak dinyatakan (D2012)'],['IV2',14.624,8.925,.15,'y+','Pili luar OWT 2','≈ aras tidak dinyatakan (D2012)'],['IV2',15.674,-1.124,.15,'y-','Pili luar OWT 3','≈ aras tidak dinyatakan (D2012)']
];

/* ================= Paip udara VP (M1001, M1002) ================= */
const VPIPE=[{n:'VP1',x:9.30,y:-.15},{n:'VP2',x:6.0,y:-.15},{n:'VP3',x:-.15,y:3.9}]; // v4: pusat paip 75 mm dari muka dinding (M1005 E2/E3/E4, D5001)

/* ================= Tapak (M1001, M1002) ================= */
/* Utara LUKISAN = paksi +x (ke arah jalan berturap): anak panah utara pada M1001, M1002, M1003, M1004, M1007, M1008 dan D9001 tepat selari dengan grid,
   dan bering sempadan M1001 dirujuk pada sisi rumah keluarga (0°00'00"). v4: kompas menunjukkan utara lukisan.
   Utara sebenar (anggaran daripada imej satelit, bukan daripada lukisan) ialah paksi +x diputar ≈ 8.9° ke arah +y; hanya kedudukan matahari menggunakannya.
   Sempadan ikut bering & jarak M1001 (dilalui lawan arah jam).
   v3: bucu sempadan diukur pada garis sempadan vektor M1001 (panjang sisi 26.94 / 16.09 / 27.83 / 12.00 m sepadan dengan teks bering); muka luar dinding grid 1
   jatuh tepat pada garis anjakan 3050. Dimensi bertulis "3 000" dan "2 000" tidak sepadan dengan sempadan yang dilukis: perlu disahkan arkitek (README). */
const UTARA=8.9; // darjah (≈, anggaran): sudut utara sebenar dari paksi +x pelan, lawan arah jam (ke arah +y); matahari sahaja
const LOT=[[-3.125,9.301],[23.81,9.301],[24.405,-6.78],[-3.125,-2.70]];
const LOT_SIDES=[['Barat','26.94 m','S 0°00′00″ W','rumah keluarga'],['Utara','16.09 m','S 87°52′59″ W','jalan berturap'],['Timur','27.83 m','N 8°26′09″ E','jalan dalam'],['Selatan','12.00 m','N 90°00′00″ E','bendang']];
/* Jalan: konteks sahaja, lebar anggaran. off = jarak tepi dalam dari sempadan, w = lebar */
const ROADS=[{side:1,off:.6,w:3.4,ext:[30,30],k:'asphalt',n:'Jalan berturap'},{side:2,off:.4,w:3.0,ext:[4,25],k:'laterite',n:'Jalan dalam (tanah)'}];
/* Pokok sedia ada (M1001): pusat & jejari kanopi pada pelan */
const TREES=[
  {k:'kelapa',x:-5.52,y:11.5,r:2.77,n:'Pokok kelapa sedia ada'},
  {k:'mangga',x:21.86,y:2.3,r:2.05,n:'Pokok mangga sedia ada'},
  {k:'rendang',x:8.87,y:11.8,r:1.52,n:'Pokok sedia ada'}
];
/* Kemudahan tapak & kerja luar (M1007, M1008, D2011, D2012; diukur pada skala 1:75 ≈); z = aras tapak */
const UTIL=[
  {k:'ist',x:-.173,y:-2.42,d:1.5,t:'Tangki septik individu (IST)',rows:[['Jenis','Diluluskan SPAN, saiz ikut cadangan kontraktor'],['Diameter dilukis','Ø1500 mm (M1001, M1002, M1008; diukur daripada vektor)'],['Tapak','Papak asas anti-apung ≈ 1700 × 1700 mm, garis putus (M1002, M1008)'],['Kedudukan','Ikut M1002 dan M1008; M1001 melukisnya ≈ 100 mm ke arah grid 1 dan grid C. Tepi tangki dan papak asas menyentuh garis sempadan jalan dalam: sahkan di tapak']]},
  {k:'sp',x:1.377,y:-2.42,d:1.2,t:'Lubang serapan (soakaway, SP)',rows:[['Diameter dilukis','Ø1200 mm'],['Tapak','Tiada papak asas dilukis pada M1002 dan M1008; M1001 melukis satu segi empat putus 2900 × 1600 mengelilingi IST dan SP'],['Nota','Saiz & kedalaman ikut cadangan kontraktor']]},
  {k:'ic',x:7.2,y:-1.3,t:'Kebuk pemeriksaan IC 1'},{k:'ic',x:3.0,y:-1.3,t:'Kebuk pemeriksaan IC 2'},{k:'ic',x:-1.3,y:7.8,t:'Kebuk pemeriksaan IC 3'},
  {k:'ic',x:-1.3,y:3.9,t:'Kebuk pemeriksaan IC 4'},{k:'ic',x:-1.3,y:-1.3,t:'Kebuk pemeriksaan IC 5'},
  {k:'sump',x:-1.98,y:8.63,t:'Sump 600 × 600 mm',rows:[['Binaan','Konkrit bertetulang, jeriji boleh tanggal'],['Saluran keluar','Paip uPVC air ribut ke titik lepasan (M1008)'],['Aras invert','Perlu disahkan']]},
  {k:'slab',x:-1.424,y:10.84,w:2.7,l:1.8,t:'Papak asas RC bersama (tangki & pam)',rows:[['Binaan','Papak konkrit bertetulang'],['Skop','Pembangunan masa depan (M1008)'],['Saiz dilukis','2700 × 1800 mm (garis putus M1008, D2012)']]},
  {k:'tank',x:-1.87,y:10.85,z:.1,d:1.23,h:2.08,t:'Tangki air 1,500 liter',rows:[['Saiz','Ø1230 × 2080 mm'],['Tapak','Papak asas RC bersama dengan kebuk pam'],['Skop','Pembangunan masa depan (M1008)']]},
  {k:'vc',x:.225,y:10.354,t:'Kebuk injap (VC) & injap utama IV2',rows:[['Saiz','≈ 440 × 440 mm (D2012)'],['Bekalan','Paip masuk HDPE Ø32 dari tangki air tinggi sedia ada']]},
  {k:'pump',x:-.527,y:11.145,z:.1,w:.89,l:1.19,h:1.0,t:'Kebuk pam penggalak',rows:[['Saiz dalam','≈ 600 × 900 × 1000 mm; luar ≈ 890 × 1190 (M1008)'],['Skop','Pembangunan masa depan (M1008)']]},
  {k:'well',x:11.59,y:12.95,d:1.2,t:'Perigi sedia ada (dikekalkan)',rows:[['Status','Sedia ada, dikekalkan (M1008)']]},
  {k:'gt',x:9.45,y:-.2,z:.05,t:'Gully trap GT 1',rows:[['Lokasi','Apron di luar Bilik Air 1, sebelah VP 1'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'gt',x:6.15,y:-.2,z:.05,t:'Gully trap GT 2',rows:[['Lokasi','Apron di luar Bilik Air 2, sebelah VP 2'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'gt',x:-.2,y:4.05,z:.05,t:'Gully trap GT 3',rows:[['Lokasi','Apron di luar Bilik Air 3, sebelah VP 3'],['Saiz','Ikut cadangan kontraktor']]},
  {k:'grt',x:2.173,y:8.075,z:.05,w:.6,l:.3,t:'Perangkap gris (GRT)',rows:[['Lokasi','Di luar dinding dapur (grid A, dekat grid 2)'],['Saiz dilukis','≈600 × 300 mm'],['Jenis','Ikut cadangan kontraktor']]},
  {k:'wtp',x:1.275,y:9.125,dulang:[.975,8.827,1.575,9.427],t:'Pili air luar OWT 1',rows:[['Lokasi','Di luar longkang grid A, dekat hujung grid 1'],['Tapak','Dulang 600 × 600 di tepi luar longkang, pad dalam 400 × 400, perangkap lantai FT5 ≈ 120 × 120 di bucu pad (M1008, D2011)'],['Produk','Pili OWT: Sericite SR11011N; perangkap FT5: Sericite A70003 6" × 6" keluli tahan karat; injap IV2 pada bendul dulang (D2001-B, D2012)']]},
  {k:'wtp',x:14.625,y:9.125,dulang:[14.321,8.827,14.921,9.427],t:'Pili air luar OWT 2',rows:[['Lokasi','Di luar longkang grid A, dekat grid 6'],['Tapak','Dulang 600 × 600 di tepi luar longkang, pad dalam 400 × 400, perangkap lantai FT5 ≈ 120 × 120 di bucu pad (M1008, D2011)'],['Produk','Pili OWT: Sericite SR11011N; perangkap FT5: Sericite A70003 6" × 6" keluli tahan karat; injap IV2 pada bendul dulang (D2001-B, D2012)']]},
  {k:'wtp',x:15.675,y:-1.325,dulang:[15.372,-1.626,15.972,-1.026],t:'Pili air luar OWT 3',rows:[['Lokasi','Bucu teres sisi lorong'],['Tapak','Dulang 600 × 600 di tepi luar longkang, pad dalam 400 × 400, perangkap lantai FT5 ≈ 120 × 120 di bucu pad (M1008, D2011)'],['Produk','Pili OWT: Sericite SR11011N; perangkap FT5: Sericite A70003 6" × 6" keluli tahan karat; injap IV2 pada bendul dulang (D2001-B, D2012)']]},
  {k:'ft',x:5.24,y:7.96,z:.45,t:'Perangkap lantai (FT3) balkoni',rows:[['Lokasi','Bucu dalam balkoni di grid 3; paip Ø100 turun di bawah papak ke saliran (D6004)'],['Produk','Sericite A70004B 6" × 6" keluli tahan karat, anti-serangga (D2001-B)']]},
  {k:'earth',x:16.27,y:2.625,t:'Kebuk pemeriksaan pembumian',rows:[['Lokasi','1200 mm dari muka dinding grid 6 (D9001)']]},
  {k:'ft',x:1.67,y:7.66,z:.45,t:'Perangkap lantai (FT4) yard',rows:[['Lokasi','Bucu yard, untuk mesin basuh'],['Produk','Wiltek ETE-FT29 150 × 150 keluli tahan karat, dengan sambungan paip mesin basuh (D2001-B)']]},
  {k:'ft',x:2.575,y:7.025,z:.5,t:'Perangkap lantai (FT3) dapur',rows:[['Lokasi','700 mm dari muka dinding grid A dan dinding yard'],['Produk','Sericite A70004B 6" × 6" keluli tahan karat, anti-serangga (D2001-B)']]},
  {k:'wt',x:1.425,y:7.725,f:'y-',z:.45,t:'YWT · Pili mesin basuh (yard)',rows:[['Model','Johnson Suisse WBFA301668CP Lira'],['Lokasi','Dinding grid A (tunggul di sebelah tangga yard), x ≈ 1425 dari grid 1 (M1002, D2012)'],['Ketinggian','≈1000 mm dari lantai yard (tidak didimensikan)']]},
  {k:'outlet',x:-6.2,y:8.7,t:'Titik lepasan air ribut',rows:[['Binaan','Hujung paip uPVC, injap kepak sehala, batu pitching'],['Lokasi','Di luar sempadan selatan (bendang); lokasi akhir perlu disahkan']]}
];
/* Kerja luar (M1007, M1008): laluan screed, papak turapan, anjung kereta sedia ada (konteks), paip air ribut */
const PATHS=[[-.075,8.475,.975,12.275],[14.925,8.475,16.275,12.935]]; // v4: bermula di tepi apron dan melintasi longkang (garis longkang putus di bawah laluan: M1002, M1007, M1008)
const PAVE={x1:17.275,y1:2.85,x2:19.975,y2:8.85,m:.55,s:.5}; // 5 × 11 papak 500 × 500 pada jarak pusat 550 (M1002: "2 700" × "6 000")
const PORCH=[[[-.411,12.272],[2.007,12.272],[2.007,12.933],[9.999,12.933],[9.999,15.955],[.186,15.955],[.186,14.474],[-.411,14.474]],[[9.999,12.933],[21.429,12.933],[21.429,15.955],[9.999,15.955]]]; // v4: garis vektor M1001
/* v4: longkang U pratuang 300 (M1006 keratan 1-1, M1008): garis tengah; atas dinding pada ±0.00, dasar separuh bulat ≈ −0.16, alas konkrit, tebing luar 50 naik ke +0.05 */
const DRAIN=[[-.825,-.825],[15.825,-.825],[15.825,3.075],[17.025,3.075],[17.025,8.625],[-.825,8.625]];
const LONGKANG={w:.3,dinding:.04,atas:0,dasar:-.16,tapak:-.2,alas:-.25,tebing:.05,tebingAtas:.05};
const TUTUP_LONGKANG={x:17.025,y1:3.4,y2:8.3,n:10}; // 10 penutup berjeriji ≈ 490 di sisi teres (M1002, M1007, M1008)
const PONDOK=[[.38,9.44],[5.22,8.67],[5.59,10.97],[.75,11.74]]; // pondok sedia ada 'to be demolished' ≈ 4.9 × 2.33 m (M1001, M1008)
const PAPAK_IST=[-1.026,-3.273,.676,-1.575]; // papak asas IST, garis putus (M1002, M1008)
/* v4: jalur cat plinth EC03 hingga FFL pada muka luar dinding (D1008: keempat-empat tampak mewarnakan +0.05 → +0.50) */
const JALUR_EC03=[[-.075,-.08,15.075,-.075],[15.075,-.075,15.08,4.275],[8.325,7.875,12.375,7.88],[.975,7.875,5.175,7.88],[-.08,-.075,-.075,5.175]];
const SWPIPE=[[-2.28,8.63],[-6.2,8.63]];
const SETBACK=[{side:1,d:6.1,n:'6100'},{side:2,d:3.05,n:'3050'},{side:3,d:3.05,n:'3050'}]; // sisi 3 (selatan): garis melalui muka luar dinding grid 1 (M1001)

/* ================= Penghawa dingin (D9003, D9004 DEC2026; pelan 1:50) ================= */
/* inside: unit dinding [x1,y1,x2,y2], FFL+2.40–2.70 (150 di bawah siling). outside: unit atas pendakap, 2.60–3.20 dari tanah */
const AC={
  /* v3: kedudukan sepanjang dinding ikut segi empat D9003 (1:50); tebal unit dalam 200 (D9004 Section 2; pelan melukis 300) */
  inside:[[4.825,5.4,5.025,6.3],[5.175,5.4,5.375,6.3],[9.9,7.525,10.8,7.725],[.075,1.5,.275,2.4],[5.725,1.5,5.925,2.4],[9.025,.975,9.225,1.875],[13.125,.075,14.025,.275]],
  /* unit luar 750 × 300 × 600 atas pendakap, celah 150 dari muka dinding, +2.65 → +3.25 (D9003, D9004) */
  outside:[[2.325,8.025,3.075,8.325],[3.975,8.025,4.725,8.325],[9.975,8.025,10.725,8.325],[-.525,1.575,-.225,2.325],[6.225,-.525,6.975,-.225],[9.375,-.525,10.125,-.225],[13.2,-.525,13.95,-.225]]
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
  solek:{t:'Kaunter solek', h:.87, blender:true, tinggi:'Atas kaunter 869 mm dari FFL (keratan B-B, 1:50); ruang kaki di bawah'},
  laci:{t:'Kabinet laci rendah', h:.87, blender:true, tinggi:'Atas 869 mm dari FFL, plint 100 mm (keratan B-B, 1:50); pembahagi pada x 13.573 m (M1004)'},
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
  {j:'tv', b:[12.824,.297,14.323,.374], z:[.93,1.774], kaki:[13.150,.251,13.997,.297], kz:.87, t:'TV', tinggi:'Lebar 1500 mm ikut blok M1004; tinggi ≈843 mm (16:9) di atas kabinet laci (anggaran)'},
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
  {j:'tv', b:[9.451,7.685,11.25,7.725], z:[.8,1.798], t:'TV 80" (maksimum)', tinggi:'1799 × 998 mm pada dinding, FFL +800 hingga +1798 (keratan A-A, 1:50)'},
  // Lanai: meja 600 × 600 diputar 45°, 4 kerusi bulat Ø650 menghadap meja
  {j:'mejalanai', b:[13.752,6.568,14.352,7.168], f:45, glb:'mejalanai-600x600'},
  {j:'kerusilanai', b:[14.157,6.973,14.807,7.623], f:225, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[13.297,6.973,13.947,7.623], f:315, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[13.297,6.113,13.947,6.763], f:45, glb:'kerusilanai-650x650'},
  {j:'kerusilanai', b:[14.157,6.113,14.807,6.763], f:135, glb:'kerusilanai-650x650'}
];
/* Render Blender Cycles (alat/render/): f = nama fail dalam render/ & render/kecil/, m = masa matahari (23 Okt, Kangar) */
/* Galeri: k = kategori (RENDER_KAT), m = waktu matahari atau nota. Tampak ortografik memakai bayang 45° persembahan, bukan waktu sebenar. */
const RENDER_KAT=[{id:'semua',n:'Semua'},{id:'luar',n:'Luar'},{id:'dalam',n:'Dalam'},{id:'basah',n:'Bilik air & yard'},{id:'tampak',n:'Tampak & pelan'}];
const RENDERS=[
  {f:'luar_jalan', k:'luar', t:'Hadapan dari jalan berturap', m:'12:45 tengah hari'},
  {f:'luar_pagi', k:'luar', t:'Pandangan dari timur laut (lorong)', m:'8:00 pagi'},
  {f:'lanai_petang', k:'luar', t:'Lanai dan pintu masuk utama', m:'5:15 petang'},
  {f:'luar_udara', k:'luar', t:'Pandangan udara', m:'11:30 pagi'},
  {f:'luar_belakang', k:'luar', t:'Sisi grid A dari bucu yard: tangki air, yard dan balkoni', m:'4:30 petang'},
  {f:'luar_balkoni', k:'luar', t:'Balkoni, pintu lipat GD1 dan kanopi', m:'4:00 petang'},
  {f:'luar_selatan', k:'luar', t:'Bucu grid 1 / C: tangki septik, unit luar A/C dan paip udara', m:'9:30 pagi'},
  {f:'luar_senja', k:'luar', t:'Senja, lampu menyala', m:'7:12 malam'},
  {f:'dalam_tamu', k:'dalam', t:'Ruang tamu: sofa L dan pintu lanai', m:'4:30 petang'},
  {f:'dalam_makan', k:'dalam', t:'Ruang makan dan balkoni', m:'4:30 petang'},
  {f:'dalam_dapur', k:'dalam', t:'Dapur', m:'12:30 tengah hari'},
  {f:'dalam_bilik1', k:'dalam', t:'Bilik 1 (utama)', m:'4:30 petang'},
  {f:'dalam_bilik2', k:'dalam', t:'Bilik 2', m:'9:30 pagi'},
  {f:'dalam_bilik3', k:'dalam', t:'Bilik 3', m:'9:30 pagi'},
  {f:'dalam_bilik4', k:'dalam', t:'Bilik 4', m:'9:30 pagi'},
  {f:'dalam_ba1', k:'basah', t:'Bilik Air 1: besen B1, tandas WC1, pancuran', m:'10:00 pagi'},
  {f:'dalam_ba2', k:'basah', t:'Bilik Air 2: tandas WC2 di hadapan birai', m:'10:00 pagi'},
  {f:'dalam_ba3', k:'basah', t:'Bilik Air 3: tandas cangkung di atas pelantar', m:'12:30 tengah hari'},
  {f:'dalam_yard', k:'basah', t:'Yard: kaunter dobi, pintu D1 dan tangga', m:'3:00 petang'},
  {f:'tampak_e1', k:'tampak', t:'Elevation 1: gable lanai, dari jalan berturap (M1005)', m:'bayang 45° persembahan, pokok disembunyikan'},
  {f:'tampak_e2', k:'tampak', t:'Elevation 2: grid C, empat tingkap W1 (M1005)', m:'bayang 45° persembahan, pokok disembunyikan'},
  {f:'tampak_e3', k:'tampak', t:'Elevation 3: grid 1, yard dan W4 (M1005)', m:'bayang 45° persembahan, pokok disembunyikan'},
  {f:'tampak_e4', k:'tampak', t:'Elevation 4: grid A, W5, balkoni dan lanai (M1005)', m:'bayang 45° persembahan, pokok disembunyikan'},
  {f:'potong_atas', k:'tampak', t:'Aksonometri tanpa bumbung dan siling, dari sisi grid C', m:'bayang persembahan'}
];
/* Lawatan 360°: yaw = arah pandangan awal, darjah ke kanan dari +x pelan */
const PANOS=[
  {f:'pano_tamu', t:'Ruang tamu', yaw:-70},
  {f:'pano_makan', t:'Ruang makan', yaw:-115},
  {f:'pano_dapur', t:'Dapur', yaw:-90},
  {f:'pano_bilik1', t:'Bilik 1', yaw:-60},
  {f:'pano_lanai', t:'Lanai', yaw:-50},
  {f:'pano_luar', t:'Halaman hadapan', yaw:180}
];
/* Dapur (M1004): kaunter U setinggi 900 (A-A), hob & sinki di bawah W5, peti sejuk di sebelah GD2 */
const DAPUR={kaki1:[1.873,6.122,2.474,7.723], larian:[2.474,7.126,4.421,7.723], kaki2:[4.421,6.122,5.022,7.723],
  hob:[2.524,7.215,3.291,7.646], sinki:[3.680,7.172,4.281,7.596], peti:[4.324,5.009,4.971,6.063]};
/* Sinki dapur kontrak KS (M1002, D2001, D2011, D2012): 2 mangkuk + papan toskan atas pendakap dinding; blok [x1,y1,x2,y2], pili KWT pada x 3.45.
   Bercanggah dengan susun atur perabot M1004 (hob di kedudukan ini, sinki satu mangkuk di x 3.68–4.28): model memaparkan KS apabila lapisan Perabot dimatikan. */
const SINKI_KS={b:[2.54,7.206,3.88,7.726], mangkuk:[[3.07,7.27,3.44,7.69],[3.47,7.27,3.84,7.69]], pili:[3.45,7.66]};

/* ================= Warna luar (D1007) — dipaparkan dalam tab Kemasan ================= */
const WARNA=[
  ['EC01','Dinding luar','Putih pudar hangat · Nippon Weatherbond Quartz','#e6e1d5'],
  ['EC02','Tiang grid 7 & rasuk teres','Greige','#b2a89a'],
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
const GRID={x:[['1',0],['2',1.8],['3',5.1],['4',8.4],['5',12.3],['6',15],['7',16.2]], y:[['C',0],['B',3.9],['A',7.8]]}; // v4: grid 7 (tiang teres), M1007 "1 200", jumlah "16 200"
/* v4: titik setting out (M1007): titik 1 pada grid 1/A, titik 2 pada grid 7/A; dua pepenjuru "17 980" = √(16.2² + 7.8²) */
const SETOUT=[{n:'Titik setting out 1',x:0,y:7.8},{n:'Titik setting out 2',x:16.2,y:7.8}];
/* Aras dari aras tanah (M1005, M1006) */
const ARAS=[['±0 tanah',0],['+500 FFL',FFL],['+2850 siling bilik air',CEILW],['+3350 siling',CEIL],['+3800 atas rasuk',PLATE],['+'+Math.round(RF.ridge*1000)+' rabung',RF.ridge]];
/* Garis potong keratan M1006 (kedudukan dalam pelan, arah pandang): paksi 'x' = satah di x tetap; arah +1 = buang sisi kecil, pandang ke arah + */
const KERATAN=[
  {id:'A-A',n:'A-A',paksi:'y',v:4.826,arah:1},   // memandang ke grid A: dapur, ruang makan, ruang tamu, lanai
  {id:'B-B',n:'B-B',paksi:'y',v:1.490,arah:-1},  // memandang ke grid C: Bilik 4, 3, Bilik Air 2, Bilik 2, Bilik Air 1, Bilik 1
  {id:'1-1',n:'1-1',paksi:'x',v:.754,arah:1},    // yard, Bilik Air 3, Bilik 4
  {id:'1-2',n:'1-2',paksi:'x',v:3.514,arah:1},   // dapur, Bilik 3
  {id:'1-3',n:'1-3',paksi:'x',v:10.579,arah:1},  // ruang tamu, Bilik Air 1, Bilik 1
  {id:'2-1',n:'2-1',paksi:'x',v:6.371,arah:-1},  // balkoni, ruang makan, laluan, Bilik Air 2
  {id:'pelan',n:'Pelan @ 1200',paksi:'z',v:FFL+1.2,arah:1}
];
const KUMPULAN={D1:'kemasan',D2:'sanitari & paip',D3:'pintu & tingkap',D4:'siling',D5:'bumbung',D6:'pagar',D7:'butiran lantai & tangga',D8:'butiran bucu',D9:'elektrik & penghawa dingin'};
/* Lembaran: no (unik), ruj (nombor lukisan untuk padanan INFO.ref; lalai = no), tajuk, halaman PDF, skala, cara membaca,
   paparan: view ('3d' | 'atas' | 'depan'), elev (arah dari mana dipandang), bilik (id ROOMS), sec (id KERATAN), lapis, dim */
const LEMBARAN=[
  {no:'M1001',t:'Pelan tapak',hlm:'2',skala:'1:100',view:'atas',lapis:{roof:true,land:true,lot:true},
   baca:'Bumbung dilihat dari atas di dalam sempadan lot (garis putus merah). Angka di tepi ialah anjakan bangunan dari sempadan; bulatan ialah pokok sedia ada yang dikekalkan. Anak panah U ialah utara sebenar, 8.9° dari grid.'},
  {no:'M1002',t:'Pelan tingkat bawah & perparitan',hlm:'3',skala:'1:100',view:'atas',lapis:{roof:false,ceil:false},dim:true,
   baca:'Rumah dipotong mendatar ≈ 1.2 m dari lantai dan dilihat dari atas. Garis tebal = dinding 150 mm; bulatan bernombor 1–6 dan A–C = garis grid di tengah dinding. Penanda A-A, B-B, 1-1 … menunjukkan di mana keratan M1006 dipotong. Segi tiga aras: FFL +500, lantai basah +450.'},
  {no:'M1003',t:'Pelan luas bilik, pintu & tingkap',hlm:'4',skala:'1:100',view:'atas',lapis:{roof:false,ceil:false},dim:true,
   baca:'Pelan yang sama dengan label luas setiap bilik dan kod bukaan (W1–W6, D1–D3, MD1, GD1, GD2). Rantai dimensi bermula dari muka dinding, bukan dari garis grid. Ketik satu bukaan dalam senarai untuk terbang kepadanya.'},
  {no:'M1004',t:'Pelan bumbung & susun atur perabot',hlm:'5',skala:'1:100',view:'atas',lapis:{roof:false,ceil:false,furn:true},
   baca:'Dua lukisan pada satu lembaran: pelan bumbung (limas 30° dengan gable di atas lanai, cucur 725 mm) dan pelan perabot. Perabot ialah cadangan susun atur, bukan sebahagian daripada kontrak binaan. Hidupkan lapisan Bumbung untuk melihat bentuk bumbung.'},
  {no:'M1005-A',ruj:'M1005',t:'Elevation 1 & 2',hlm:'6',skala:'1:100',elev:'x+',lapis:{roof:true},
   baca:'Rupa luar tanpa perspektif. Elevation 1 = dari jalan (sisi grid 6/7: lanai, teres, pintu utama); Elevation 2 = sisi grid C (tingkap bilik tidur). Aras di tepi: tanah 0, FFL +500, atas rasuk +3800, rabung maksimum 6400.'},
  {no:'M1005-B',ruj:'M1005',t:'Elevation 3 & 4',hlm:'7',skala:'1:100',elev:'y+',lapis:{roof:true},
   baca:'Elevation 3 = sisi grid 1 (yard dan Bilik 4); Elevation 4 = sisi grid A (dapur, balkoni ruang makan, ruang tamu, lanai). Paparan sekarang ialah Elevation 4; putar model untuk sisi lain.'},
  {no:'M1006-A',ruj:'M1006',t:'Keratan A-A',hlm:'8',skala:'1:50',sec:'A-A',
   baca:'Rumah dibelah memanjang pada y = 4.83 m dan dilihat ke arah grid A. Bahagian hitam ialah dinding dan papak yang terpotong. Baca aras di tepi: siling +3350 (2850 dari FFL), atas rasuk +3800, cerun bumbung 30°.'},
  {no:'M1006-B',ruj:'M1006',t:'Keratan B-B',hlm:'9',skala:'1:50',sec:'B-B',
   baca:'Dibelah memanjang melalui semua bilik tidur (y = 1.49 m), dilihat ke arah grid C. Perhatikan siling bilik air lebih rendah (2400 dari lantai bilik air) dan lantai bilik air 50 mm di bawah FFL.'},
  {no:'M1006-C',ruj:'M1006',t:'Keratan 1-1',hlm:'10',skala:'1:50',sec:'1-1',
   baca:'Dibelah melintang pada x = 0.75 m: yard, Bilik Air 3 dan Bilik 4. Menunjukkan tangga yard, ruang dobi dan pelantar tandas cangkung.'},
  {no:'M1006-D',ruj:'M1006',t:'Keratan 1-2',hlm:'11',skala:'1:50',sec:'1-2',
   baca:'Dibelah melintang pada x = 3.51 m: dapur dan Bilik 3. Menunjukkan kaunter 900, kabinet atas, tingkap W5 dan pintu kaca GD2.'},
  {no:'M1006-E',ruj:'M1006',t:'Keratan 1-3',hlm:'12',skala:'1:50',sec:'1-3',
   baca:'Dibelah melintang pada x = 10.58 m: ruang tamu, Bilik Air 1 dan Bilik 1. Menunjukkan pintu utama MD1, tingkap W6 dan kaunter besen.'},
  {no:'M1006-F',ruj:'M1006',t:'Keratan 2-1',hlm:'13',skala:'1:50',sec:'2-1',
   baca:'Dibelah melintang pada x = 6.37 m, dilihat ke arah grid 1: balkoni dengan kanopi, pintu lipat GD1, ruang makan, laluan dan Bilik Air 2.'},
  {no:'M1007',t:'Pelan penandaan (setting out)',hlm:'14',skala:'1:100',view:'atas',lapis:{roof:false,ceil:false,lot:true},dim:true,
   baca:'Untuk juruukur dan kontraktor: kedudukan grid 1–7 dan A–C berbanding sempadan lot. Titik setting out 1 pada grid 1/A dan titik 2 pada grid 7/A; dua pepenjuru 17 980 untuk menyemak sudut tepat. Ofset ke sempadan bertanda "to be verified"; FFL utama +500 (sementara) dan datum ±0.00 (andaian). Hidupkan Pita ukur untuk menyemak mana-mana jarak.'},
  {no:'M1008',t:'Kerja luar',hlm:'15',skala:'1:75',view:'atas',lapis:{roof:true,land:true,lot:true},
   baca:'Apa yang dibina di luar rumah: apron konkrit 600 mm, longkang U 300 mm keliling, kebuk pemeriksaan (IC), tangki septik (IST), lubang serapan (SP), pili luar (OWT), papak turapan dan laluan ke anjung kereta.'},
  {no:'D1001',t:'Jadual kemasan',hlm:'16',skala:'–',view:'atas',lapis:{roof:false,ceil:false,furn:false},
   baca:'Jadual: setiap baris ialah satu bahan (jubin, lantai kayu) dengan jenama, saiz dan bilik. Ketik lantai mana-mana bilik untuk melihat bahannya; tab Kemasan menukar pilihan.'},
  {no:'D1002',t:'Kemasan Bilik Air 1',hlm:'17',skala:'1:25',bilik:'ba1',
   baca:'Pelan kecil di tengah dengan empat dinding "dibuka" di sekelilingnya (Wall 1–4). Garis jubin dilukis sebenar: Travertine 300 × 600 hingga 900 mm, Kit Kat coklat di atasnya pada dinding 2 dan 4.'},
  {no:'D1003',t:'Kemasan Bilik Air 2',hlm:'18',skala:'1:25',bilik:'ba2',baca:'Sama seperti D1002 untuk Bilik Air 2: pelan lantai dan empat elevation dinding dengan susunan jubin dan titik mula jubin.'},
  {no:'D1004',t:'Kemasan Bilik Air 3',hlm:'19',skala:'1:25',bilik:'ba3',baca:'Bilik Air 3 (tandas cangkung): pelantar dinaikkan 75 mm dengan jubin stepnose di tepinya; jubin lantai 300 × 600.'},
  {no:'D1005',t:'Susun atur kemasan lantai',hlm:'20',skala:'1:75',view:'atas',lapis:{roof:false,ceil:false,furn:false},
   baca:'Pelan berlorek hitam-putih dengan jadual PRODUCT RANGE: setiap lorekan ialah satu kemasan lantai. Bilik 1 = jalur kayu Ekowood 136 mm; Bilik 2–4 = jubin Norwich 300 × 600; ruang tamu & makan = Padova 1200 × 600; dapur = Castello 600 × 600; kawasan basah dan luar = jubin kalis gelincir.'},
  {no:'D1006',t:'Corak jubin lantai sebenar',hlm:'21',skala:'1:50',view:'atas',lapis:{roof:false,ceil:false,furn:false},
   baca:'Setiap garis ialah sambungan jubin sebenar (pelan berwarna dengan imej jubin); titik mula pemasangan dibaca daripada kedudukan garis sambungan, tiada anak panah. Lanai dan Bilik Air 3 menggunakan 300 × 600 dengan sisi panjang selari grid A–C.'},
  {no:'D1007',t:'Jadual bahan & kemasan luar',hlm:'22',skala:'–',view:'3d',lapis:{roof:true},
   baca:'Kod EC01–EC07: warna dinding luar, tiang, plinth, bumbung, fascia, gable kayu, pintu dan bingkai aluminium. Senarai warna ada dalam tab Kemasan.'},
  {no:'D1008',t:'Elevation berwarna',hlm:'23',skala:'1:100',elev:'x+',lapis:{roof:true},
   baca:'Elevation M1005 dengan lorekan warna mengikut kod EC. Gunakannya untuk memastikan bahagian mana yang putih pudar (EC01), greige (EC02) atau kelabu (EC03).'},
  {no:'D1009',t:'Kemasan dinding & siling',hlm:'24',skala:'1:75',view:'3d',lapis:{roof:false,ceil:true},
   baca:'Pelan kemasan dinding 1:75 dengan kod pada setiap muka dinding, dan matriks bilik lawan kemasan dinding dalam dan siling (cat, jubin, papan gipsum). Baca ikut baris bilik, kemudian cari tanda pada lajur kemasan.'},
  {no:'D2001',t:'Jadual kelengkapan sanitari',hlm:'25–26',skala:'–',view:'atas',lapis:{roof:false,ceil:false,san:true},
   baca:'Senarai setiap kelengkapan dengan kod (WC, B, SHW, FT, TH …), jenama, model dan kuantiti. Kod yang sama muncul pada pelan dan elevation bilik air D2002–D2008.'},
  {no:'D2002',t:'Bilik Air 1 — pelan',hlm:'27',skala:'1:25',bilik:'ba1',baca:'Pelan Bilik Air 1 dengan rantai dimensi paksi setiap kelengkapan dari muka kemasan dinding: WC 350, bidet +275, besen & cermin +475. Penanda A–D menunjuk elevation pada D2003 dan D2004.'},
  {no:'D2003',t:'Bilik Air 1 — elevation A-A & B-B',hlm:'28',skala:'1:25',bilik:'ba1',baca:'Dinding dilihat dari dalam bilik. Angka menegak ialah tinggi dari lantai bilik air: tepi besen 850, pembancuh pancuran 1000, siling 2400.'},
  {no:'D2004',t:'Bilik Air 1 — elevation C-C & D-D',hlm:'29',skala:'1:25',bilik:'ba1',baca:'Dua dinding lagi Bilik Air 1: tingkap W3 dengan ambang kuarza, cermin bujur menegak 500 × 900 dan aksesori tuala.'},
  {no:'D2005',t:'Bilik Air 2 — pelan & elevation',hlm:'30',skala:'1:25',bilik:'ba2',baca:'Bilik Air 2: birai (ledge) 900 tinggi di dinding grid C, mukanya 125 mm dari muka kemasan; WC2 berdiri di lantai di hadapan birai; besen dinding dan pancuran. Tinggi diukur dari lantai bilik air.'},
  {no:'D2006',t:'Bilik Air 2 — elevation',hlm:'31',skala:'1:25',bilik:'ba2',baca:'Baki elevation Bilik Air 2 dengan aras siling 2400 dan tingkap W3.'},
  {no:'D2007',t:'Bilik Air 3 — pelan & elevation',hlm:'32',skala:'1:25',bilik:'ba3',baca:'Bilik Air 3: tandas cangkung di atas pelantar +75 mm, tangki simbah di dinding, besen kecil dan pancuran.'},
  {no:'D2008',t:'Bilik Air 3 — elevation',hlm:'33',skala:'1:25',bilik:'ba3',baca:'Baki elevation Bilik Air 3 dengan tingkap tinggi W4.'},
  {no:'D2009',t:'Susun atur kalis air',hlm:'34',skala:'1:75',view:'atas',lapis:{roof:false,ceil:false,furn:false},
   baca:'Kawasan berlorek ialah lantai yang disapu membran kalis air: tiga bilik air, yard, seluruh dapur, lanai dan balkoni. Membran naik 300 mm ke dinding (1800 mm di dinding pancuran), termasuk zon percikan di belakang sinki dapur dan mesin basuh (lihat D2010).',tiada:'Membran kalis air berada di bawah jubin dan tidak dimodelkan.'},
  {no:'D2010',t:'Butiran kalis air',hlm:'35',skala:'1:5',view:'3d',baca:'Keratan besar pada pertemuan lantai–dinding: screed bercerun 1:80 ke perangkap lantai, 2 lapis membran simen fleksibel, naik 300 mm di dinding (1800 mm di kawasan pancuran).',tiada:'Butiran binaan di bawah jubin; tidak dimodelkan.'},
  {no:'D2011',t:'Susun atur sanitari & pembetungan',hlm:'36',skala:'1:75',view:'atas',lapis:{roof:false,ceil:false,land:true},
   baca:'Garis paip sisa dari setiap WC, besen dan perangkap lantai ke kebuk pemeriksaan (IC 1–5), kemudian ke tangki septik (IST) dan lubang serapan (SP). VP = paip udara yang naik menembusi bumbung.'},
  {no:'D2012',t:'Susun atur bekalan air',hlm:'37',skala:'1:75',view:'atas',lapis:{roof:false,ceil:false,land:true},
   baca:'Paip air bersih dari kebuk injap (VC) ke setiap pili: sinki dapur (KWT), mesin basuh (YWT), bilik air dan tiga pili luar (OWT).'},
  {no:'D3001',t:'Jadual pintu',hlm:'38',skala:'1:50',view:'3d',lapis:{roof:false,ceil:false},
   baca:'Setiap pintu dilukis dari hadapan dengan saiz luar bingkai (cth. 900 × 2100). Daun = saiz itu tolak bingkai 50 mm di setiap sisi. Pelan kunci di bawah menunjukkan lokasi dan arah buka.'},
  {no:'D3002',t:'Jadual tingkap',hlm:'39',skala:'1:50',view:'3d',lapis:{roof:true},
   baca:'Setiap jenis tingkap dari luar: lebar × tinggi, tinggi ambang dari FFL, bahagian yang boleh dibuka (garis putus bertemu di engsel) dan kuantiti.'},
  {no:'D3003',t:'Jadual perkakasan pintu (ironmongery)',hlm:'40',skala:'–',view:'3d',lapis:{roof:false,ceil:false},baca:'Kod IM01–IM11: engsel, kunci, pemegang dan penahan pintu, serta matriks pintu mana menggunakan set mana.'},
  {no:'D3004',t:'Butiran pintu',hlm:'41',skala:'1:5',view:'3d',lapis:{roof:false,ceil:false},baca:'Keratan jamb dan kepala pintu: bingkai logam 150 × 50 selebar dinding, daun 40 mm rata dengan muka dinding sisi buka, alur 10 mm antara bingkai dan lepa.'},
  {no:'D3005',t:'Butiran tingkap aluminium & shroud',hlm:'42',skala:'1:5',view:'3d',lapis:{roof:true},baca:'Keratan kepala, ambang dan jamb tingkap: bingkai di tengah tebal dinding dan kelubung (shroud) aluminium hitam yang terjulur 150 mm di sekeliling bukaan.'},
  {no:'D3006',t:'Ambang kuarza Bilik Air 1 & 2',hlm:'43',skala:'1:5',bilik:'ba1',baca:'Keratan ambang dalam tingkap W3: batu kuarza 120 × 20 dengan alur titis, terjulur 45 mm dari muka jubin.'},
  {no:'D3007',t:'Ambang kayu tingkap dapur',hlm:'44',skala:'1:5',bilik:'dapur',baca:'Keratan tingkap W5: ambang kayu pejal 100 × 40 dan pelapik kayu 60 × 40 di keliling bukaan.'},
  {no:'D4001',t:'Butiran siling',hlm:'45',skala:'1:100 / 1:10',view:'atas',lapis:{roof:false,ceil:true,furn:false},
   baca:'Pelan siling dilihat seperti cermin di lantai (RCP). Detail 1 = poket pelmet langsir dengan lampu LED; Detail 2 = siling bilik air yang lebih rendah. Model di sini menunjukkan siling dari atas.'},
  {no:'D4002',t:'Jadual kemasan siling',hlm:'46',skala:'–',view:'atas',lapis:{roof:false,ceil:true,furn:false},baca:'Kod CF01–CF04: papan gipsum biasa, papan tahan lembap (dapur & bilik air) dan sofit luar, dengan tinggi siling setiap bilik.'},
  {no:'D5001',t:'Butiran bumbung',hlm:'47',skala:'1:10',view:'3d',lapis:{roof:true},baca:'Keratan cucur atap, lurah (valley) dan rabung: jubin konkrit atas kasau keluli, fascia 200 mm, sofit, dan paip udara 600 mm di atas bumbung.'},
  {no:'D6001',t:'Pagar yard',hlm:'48',skala:'1:25',view:'3d',lapis:{roof:true},baca:'Pelan dan elevation pagar besi di yard: tiang bar leper @ ≈ 613 mm, bar tegak @ 100 mm, tinggi 850 mm dari FFL, di atas kerb 150 mm.'},
  {no:'D6002',t:'Pagar lanai — pelan & elevation 1',hlm:'49',skala:'1:25',view:'depan',lapis:{roof:true},baca:'Pagar lanai dan bukaan tangga 1 050 mm. Angka "1 200" = tangga + kerb pagar sisi.'},
  {no:'D6003',t:'Pagar lanai — elevation 2 & keratan',hlm:'50',skala:'1:25',view:'depan',lapis:{roof:true},baca:'Sisi kedua pagar lanai dan keratan kerb: kerb konkrit, plat asas 100 × 100 dan coping EPS di tepi lantai.'},
  {no:'D6004',t:'Pagar balkoni',hlm:'51',skala:'1:25',view:'3d',lapis:{roof:true},baca:'Balkoni kecil di luar pintu lipat GD1: papak tergantung 3 450 × 375 mm dengan pagar di tiga sisi.'},
  {no:'D7001',t:'Skirting aluminium',hlm:'52',skala:'label 1:25 (dilukis 1:2.5)',view:'3d',lapis:{roof:false,ceil:false},baca:'Keratan skirting aluminium di kaki dinding bilik kering.'},
  {no:'D7002',t:'Ambang pintu yard, Bilik Air 3 & dapur',hlm:'53',skala:'label 1:25 (dilukis 1:2.5)',bilik:'dapur',baca:'Keratan lantai di bawah pintu: jalur granit hitam 150 × 20 memisahkan lantai kering (FFL) dan lantai basah yang 50 mm lebih rendah.'},
  {no:'D7003',t:'Ambang pintu Bilik Air 1 & Bilik 1',hlm:'54',skala:'label 1:25 (dilukis 1:2.5)',bilik:'ba1',baca:'Sama seperti D7002, dengan lantai kayu di sisi bilik tidur.'},
  {no:'D7004',t:'Ambang lanai / ruang tamu & Bilik Air 2 / laluan',hlm:'55',skala:'label 1:25 (dilukis 1:2.5)',view:'3d',lapis:{roof:false,ceil:false},baca:'Ambang granit di bawah pintu utama MD1 dan pintu Bilik Air 2.'},
  {no:'D7005',t:'Jalur peralihan lantai',hlm:'56',skala:'label 1:25 (dilukis 1:2.5)',view:'3d',lapis:{roof:false,ceil:false},baca:'Profil T aluminium di muka dinding sisi Bilik 1, tempat jalur kayu bertemu jubin ruang tamu pada aras yang sama. Lembaran ini hanya menamakan Bilik 1.'},
  {no:'D7006',t:'Tangga yard',hlm:'57',skala:'1:25',view:'3d',lapis:{roof:true},baca:'Keratan tangga yard: naik 100 mm, jejak 300 mm, jubin stepnose di hujung setiap jejak.'},
  {no:'D7007',t:'Tangga lanai',hlm:'58',skala:'1:25',view:'depan',lapis:{roof:true},baca:'Keratan tangga lanai dari apron ke lantai lanai (+450).'},
  {no:'D8001',t:'Bucu lepa — PVC corner bead',hlm:'59',skala:'1:5',view:'3d',baca:'Butiran pelindung bucu PVC di dalam lepa pada setiap bucu luar (terjulur) dinding berlepa.',tiada:'Butiran kecil di dalam lepa; tidak dimodelkan.'},
  {no:'D8002',t:'Bucu jubin — PVC tile trim',hlm:'60',skala:'N.T.S.',view:'3d',baca:'Butiran kemasan bucu jubin dinding bilik air.',tiada:'Butiran kecil; tidak dimodelkan.'},
  {no:'D9001',t:'Susun atur elektrik',hlm:'61',skala:'1:50',view:'atas',lapis:{roof:false,ceil:false,light:true,furn:false},
   baca:'Simbol pada pelan: segi empat kecil berbulatan = lampu siling; segi empat panjang 3 bulatan = downlight; dua garis putus nipis = trek lampu; palang = kipas; bulatan hitam penuh berbendera = suis (bilangan palang = gang, "DP" = suis dua kutub); separuh elips pada dinding = soket (kosong = 300, berisi = 1200, berkotak = kalis cuaca). Legenda di bawah lembaran menerangkan setiap simbol dan tinggi pemasangan.'},
  {no:'D9002',t:'Jadual kelengkapan elektrik',hlm:'62–63',skala:'–',view:'atas',lapis:{roof:false,ceil:false,light:true,furn:false},baca:'Kod EF01–EF37 dengan jenama, model dan kuantiti: lampu, trek, kipas, soket, suis dan papan agihan.'},
  {no:'D9003',t:'Susun atur A/C & pemanas air',hlm:'64',skala:'1:50',view:'atas',lapis:{roof:false,ceil:false,furn:true},baca:'Kedudukan 7 unit dalam (AC-IU), 7 unit luar (AC-OU) di dinding luar, titik sambungan elektrik dan saliran kondensat. Unit dipasang kemudian; kontrak hanya menyediakan titik.'},
  {no:'D9004',t:'Keratan peruntukan A/C',hlm:'65',skala:'1:25',view:'3d',lapis:{roof:true},baca:'Tiga keratan dinding: unit dalam 150 mm di bawah siling, kotak sambungan 2550 mm dari FFL, sarung dinding Ø75 dan unit luar atas pendakap 2.6 m dari tanah.'}
];

/* ================= v4: paparan kontraktor (kontraktor.js) ================= */
/* Kunci INFO tambahan supaya setiap item kerja boleh dibilang berasingan */
INFO.ACL={t:'Unit luar A/C (masa depan)',ref:INFO.AC.ref,rows:INFO.AC.rows.filter(r=>r[0]!=='Unit dalam'&&r[0]!=='Titik sambungan')};
INFO.FT1={t:'FT1 · Perangkap lantai linear (Bilik air 1)',ref:'D2001 · D2002 · D2004',rows:[['Model','Evans SG-668ST linear 600 mm, keluli tahan karat 304'],['Kedudukan','Zon pancuran; paksi 90 mm dari muka kemasan dinding (D2004 D-D)'],['Saiz dilukis','600 × 70 mm'],['Nota','Pelan D2002 melabelnya "FT2"; jadual D2001 dan keratan D-D menyebut FT1']]};
INFO.FT2={t:'FT2 · Perangkap lantai (Bilik air 2 & 3)',ref:'D2001 · D2005 · D2007 · D2011',rows:[['Model','Sericite A70004C 5" × 5" (127 mm), jenis sisip jubin'],['Bilangan','2: Bilik Air 2 dan Bilik Air 3'],['Kedudukan','Zon pancuran, ikut pelan 1:25']]};
INFO.PELANTAR={t:'Pelantar cangkung (Bilik air 3)',ref:'D2007 · D2008 · D1004',rows:[['Aras','+75 mm dari lantai bilik air'],['Saiz','Lebar 800 mm dari dinding grid 1, sepanjang lebar bilik'],['Hidung tangga','MML Bone Natural 107 · 197 × 75 mm, bucu bulat (D1001)'],['Nota','Pelan menulis "dp 75"; keratan D2007/D2008 menunjukkan pelantar dinaikkan']]};
INFO.PELMET={t:'Poket pelmet & cove (CF03)',ref:'D4001 · D4002',rows:[['Pelmet langsir','Poket terbenam di atas siling: slot terbuka 250 mm dari muka dinding, birai LED 100 mm dengan bibir 50 mm, bumbung poket 200 mm di atas siling (D4001 Detail 1)'],['Cove Bilik Air 1','Slot 150 mm, birai 100 mm, bumbung poket 150 mm di atas siling (D4001 Detail 2)'],['Lokasi','Ruang tamu (W6), ruang makan (GD1), Bilik 1 (W1 & W2), Bilik Air 1 (dua dinding panjang)']]};
/* Jenis kerja (pakej kontraktor). k = kunci INFO mengikut turutan senarai; setiap kunci INFO yang dibina tergolong dalam tepat satu jenis kerja
   atau KERJA_LUAR_SKOP (semakan 13). lapis = lapisan tambahan apabila jenis kerja dipilih (lalai: bumbung & siling mati, perabot disembunyikan). */
const KERJA=[
  {id:'struktur',n:'Struktur & dinding',ket:'Dinding bata 150 mm, tiang dan rasuk konkrit, plinth, tangga, kerb, papak kanopi dan pelantar.',k:['WALL','COL','PLINTH','STEPS','KERB','KANOPI','LEDGE','PELANTAR']},
  {id:'bumbung',n:'Bumbung',ket:'Jubin bumbung, rabung, fascia, sofit cucur, gable lanai dan bolong udara.',k:['ROOF','GABLE'],lapis:{roof:true}},
  {id:'bukaan',n:'Pintu & tingkap',ket:'Setiap pintu dan tingkap ikut jadual D3001 dan D3002, kelubung (shroud) dan ambang tingkap luar.',k:['MD1','D1','D2','D3','GD1','GD2','W1','W2','W3','W4','W5','W6','SHROUD','SILL']},
  {id:'kemasan',n:'Kemasan',ket:'Lantai, jubin dinding bilik air, skirting, siling dan pelmet, ambang batu dan kayu, jalur peralihan. Siling disembunyikan supaya lantai kelihatan dari atas: ketik baris siling dalam senarai, atau hidupkan Siling dalam tab Lapisan.',k:['TILEW','KITKAT','SKIRT','THRES','TSTRIP','SILLQ','SILLW','CEIL','CEILMR','SOFFIT','PELMET']},
  {id:'sanitari',n:'Sanitari & paip',ket:'Kelengkapan bilik air, sinki dapur kontrak (KS), perangkap lantai, paip udara, kebuk pemeriksaan, tangki dan pili luar.',k:['WC1','WC2','SQ','B1','B2','KS','SHW1','SHW2','HB','WTHS','WT1','FT1','FT2','TH1','TH2','TH3','MR','VP','AV','IV1','IV2','TP']},
  {id:'elektrik',n:'Elektrik & A/C',ket:'Papan agihan, lampu, kipas, soket, suis, titik A/C dan pemanas air, unit penghawa dingin.',k:['DB','DL','CL','LED','TRACK','SPOT','PEND','PENDL','WL','STEPL','FAN','WFAN','SOKET','SOKETW','SUIS','SUISDP','TITIKAC','TITIKWH','AC','ACL']},
  {id:'besi',n:'Kerja besi',ket:'Pagar besi yard, lanai dan balkoni: tiang, rel atas, bar isian dan tapak plat.',k:['RAIL']},
  {id:'luar',n:'Kerja luar',ket:'Apron, longkang U keliling, laluan, papak turapan, paip air ribut, sump, garisan anjakan dan sempadan lot.',k:['APRON','DRAIN','PATH','PAVE','PORCH','PONDOK','SWPIPE','SETBACK','LOT'],lapis:{roof:true}}
];
/* Butiran setiap item: dipaparkan sebagai baris "Item ini" pada kad maklumat dan dalam kad bilik */
const KIPAS_EF={'1.5':'EF11 · KDK Nodoka K15UC 150 cm / 60"','1.4':'EF12 · KDK DC5 K14QF 140 cm / 56"','1.1':'EF13 · KDK K11ZF 110 cm / 44"','1.42':'EF37 · NSB Veera 56-5B 56", hitam matte'};
const SPOT_JENIS={s:'Spotlight 6 W (EF26)',f:'Liner floodlight 14 W, bar ≈ 300 mm (simbol 3 bulatan, D9001)',l:'Liner spotlight 14 W, bar ≈ 300 mm (simbol berjalur, D9001)',p:'Suspend spotlight 7 W (EF25)'};
const PAGAR_DI={yard:'Yard, grid 1 (D6001)',lanai:'Lanai: grid 6, grid A dan sisi tangga (D6002, D6003)',balkoni:'Balkoni (D6004)'};
const TANGGA_DI={yard:'Yard ke apron (D7006)',lanai:'Lanai ke teres (D7007, D6002)'};
/* Bilik kering dengan skirting aluminium 80 mm (D7001) */
const SKIRT_BILIK=['tamu','makan','dapur','b1','b2','b3','b4'];
const KERJA_LUAR_SKOP=['FURN','KIT']; // perabot & kabinet dapur: di luar kontrak binaan
/* Kunci yang dibilang mengikut bilik (kepingan dalam model bukan unit kerja) */
const KERJA_IKUT_BILIK=['TILEW','KITKAT','CEIL','CEILMR','SOFFIT'];
/* Kawasan bernama di luar senarai bilik M1003 (untuk jadual): [nama, x1, y1, x2, y2] */
const KAWASAN_LUAR=[['Teres',15,3.9,16.275,7.875]];
/* Kunci yang bilangan objeknya tidak bermakna (satu unsur dibina daripada beberapa keping) */
const KERJA_TANPA_BIL=['LOT','PORCH','PONDOK'];
/* Kemudahan tapak (UTIL) dikumpul mengikut jenis dalam senarai kerja */
const UTIL_KUMPULAN={ic:'Kebuk pemeriksaan (IC)',gt:'Gully trap (GT)',ft:'Perangkap lantai (FT3, FT4)',wtp:'Pili air luar (OWT) + FT5'};
/* Perkara yang menunggu jawapan arkitek: percanggahan antara lembaran. Model TIDAK mengubah bahagian ini sehingga arkitek menjawab; ia kekal seperti lajur m.
   no = nombor soalan, t = perkara, a / b = apa yang ditunjukkan oleh dua kumpulan lembaran, m = apa yang model tunjukkan sekarang,
   k = kunci INFO yang terlibat (kad maklumat objek itu memaparkan baris "Menunggu arkitek"; ditambah oleh kontraktor.js). Senarai yang sama: v4/README.md. */
const TUNGGU=[
  {no:1,t:'Sinki dapur',a:'M1002, D2001, D2011, D2012: sinki dua mangkuk 780 × 490 + papan toskan di bawah W5 (x 2.54–3.88 m), pili pada x 3.45 m',b:'M1004: hob di situ; sinki satu mangkuk pada x 3.68–4.28 m',m:'Kedua-duanya: susunan M1004 dalam lapisan Perabot; sinki kontrak KS apabila Perabot dimatikan',k:['KS','KIT']},
  {no:2,t:'Lebar tangga lanai',a:'M1002, M1005, keratan: 1 000 mm',b:'D6002, D7007 (butiran 1:25): 1 050 mm',m:'1 050 mm',k:['STEPS']},
  {no:3,t:'Bilangan anak tangga',a:'M1005, M1006: 3 naik × ≈ 133 mm',b:'D7006, D7007: 4 naik × 100 mm',m:'4 × 100 mm',k:['STEPS']},
  {no:4,t:'Bentuk bumbung di hujung grid 6–7',a:'E2, E4, keratan A-A dan tampak panjang D1008: rabung setinggi penuh (+6.27) diteruskan hingga x ≈ 17.0 m',b:'E1, tampak gable D1008, pelan bumbung M1004 dan M1001: limas + gable rendah di atas lanai (rabung gable ≈ +5.14)',m:'Limas + gable (M1004)',k:['ROOF','GABLE']},
  {no:5,t:'Aras rabung',a:'Nota "max 6 400"; keratan 1:50 ≈ +6.36 m',b:'Tampak 1:100 dilukis ≈ +6.27 m',m:'+6.36 m (keratan)',k:['ROOF']},
  {no:6,t:'Kipas ruang makan & lanai',a:'M1006 A-A dan 2-1: kipas siling di ruang makan, tiada di lanai',b:'D9001: tiada kipas siling di ruang makan (2 kipas dinding), ada kipas siling di lanai',m:'D9001',k:['FAN','WFAN']},
  {no:7,t:'Atas peti sejuk',a:'M1006 1-2: kabinet atas',b:'D9003: unit dalam A/C',m:'Unit A/C (D9003)',k:['AC','KIT']},
  {no:8,t:'Unit dobi yard',a:'M1004: satu unit 601 × 902 mm',b:'M1006 1-1: kaunter dengan dua mesin',m:'Kaunter dua mesin (M1006 1-1); di luar kontrak',k:[]},
  {no:9,t:'Tinggi pemegang tuil pintu',a:'D3001: 900 mm dari lantai',b:'D3004: 1 050 mm',m:'900 mm',k:['D1','D2']},
  {no:10,t:'Pemegang tarik MD1',a:'D3003: panjang 900 mm; tampak D3001: pusat 175 mm dari tepi selak',b:'Tampak D3001, E1 dan keratan 1-3 melukis panjang ≈ 600 mm; E1, 1-3 dan D1008 melukisnya ≈ 75 mm dari tepi daun',m:'900 mm, 175 mm dari tepi daun',k:['MD1']},
  {no:11,t:'Cermin Bilik Air 1',a:'Nota: "horizontal"',b:'Tampak D2003, D2004: menegak 500 × 900 mm',m:'Menegak',k:['MR']},
  {no:12,t:'Lantai Bilik Air 3',a:'Pelan: "dp 75" (turun 75 mm)',b:'D1004, D2007, D2008: pelantar dinaikkan 75 mm',m:'Pelantar dinaikkan',k:['PELANTAR','SQ']},
  {no:13,t:'Siling dapur',a:'Matriks D4002: CF01 (gipsum biasa)',b:'RCP D4001 dan jadual: CF02 (tahan lembap)',m:'CF02',k:['CEILMR']},
  {no:14,t:'Paip udara di atas bumbung',a:'M1001, D5001: 600 mm; D5001 melukis bengkok-S di dalam cucur supaya paip menembusi bumbung 253 mm dari muka dinding',b:'M1002: 900 mm; tampak M1005 dan keratan M1006 melukis paip lurus 75 mm dari muka dinding, menembusi cucur',m:'600 mm, paip lurus 75 mm dari muka dinding',k:['VP']},
  {no:15,t:'Anjakan bangunan dari sempadan',a:'Dimensi bertulis: 3 000 dan 2 000 mm',b:'Sempadan yang dilukis: 3 050 mm; 1.50 m dari grid A',m:'Sempadan yang dilukis',k:['SETBACK']},
  {no:16,t:'Kelubung (shroud) tingkap',a:'D3005: "typical", dilukis untuk jenis W1',b:'D3006, D3007: W3 dan W5 tanpa kelubung',m:'W1 dan W2 sahaja',k:['SHROUD']},
  {no:17,t:'Tinggi pagar besi',a:'Nota am: 900 mm',b:'D6001–D6004, E3, E4: 850 mm dari FFL',m:'850 mm',k:['RAIL']},
  {no:18,t:'Lebar pintu D3',a:'Jadual D3001: 900 mm',b:'Pelan M1003: 750 mm',m:'750 mm',k:['D3']},
  {no:19,t:'Label dan dimensi tersilap pada lukisan',a:'M1002 "DB" di tangga lanai; E3 "D3" pada pintu D1; keratan 1-1 "Bedroom 3" (= Bilik 4), 1-2 "Bedroom 2" (= Bilik 3); D7001–D7005 berlabel 1:25 tetapi dilukis 1:2.5; D2003 A-A "1 650" pada jarak 1 800; D7007 "300" pada jejak 900; D2002 "FT2" pada perangkap linear FT1; D3002 W6 "3 equal panels" tetapi 4 dilukis; matriks D4002 kod "CF05" tidak ditakrif; lajur D2 matriks D3003 mencampur kuantiti setiap pintu dan jumlah',b:'D9001; D3001; M1002; ukuran vektor; jadual D2001, D4002',m:'Ikut lembaran rujukan di sebelah',k:[]},
  {no:20,t:'Matriks dan perihal kemasan D1009',a:'Baris Bath 1–3 = WF01 dan Internal circulation = WF02 (nampaknya tertukar); WF02 diperihalkan "glazed ceramic, light warm grey, smooth matt"',b:'Tag pelan dan D1001–D1004: bilik air = WF02 (jubin), laluan = WF01 (cat); jubin dinding = Kimgress Travertine A36TV2LME cream, flat satin porcelain',m:'Bilik air berjubin Travertine (D1001), laluan bercat',k:['TILEW']},
  {no:21,t:'Aras tingkap W3 bilik air',a:'Keratan B-B, elevation D2004 C-C, D2006 C-C, D1002 dan D1003 Wall 2: dilukis 50 mm lebih rendah (ambang 1 200 dari lantai bilik air); D9004 menanda "max bath window height" pada FFL + 2 049',b:'Keratan 1-3, 2-1, E2, D3002, dan rantai dimensi D2004 sendiri: ambang 1 200 mm dari FFL (kepala FFL + 2 100). Unit luar A/C Bilik 2 dan 3 terletak betul-betul di atas W3',m:'Ambang 1 200 mm dari FFL',k:['W3','AC']},
  {no:22,t:'Jenis lampu dinding luar',a:'D9002: 2 unit EF30 (dua lampu) + 9 unit EF31',b:'D9001 tidak menunjukkan titik mana EF30',m:'Semua 11 dilukis satu jenis',k:['WL']},
  /* v4: percanggahan baharu daripada audit kedua (tindihan vektor setiap lembaran) */
  {no:23,t:'Dinding lanai grid 5: kedudukan W6 dan lebar MD1',a:'Pelan tingkap M1003 / D3002 "300 | 1 000 | 275 | 2 100 | 225", jadual D3001 (MD1 1 000) dan geometri M1002: W6 bermula 275 mm selepas MD1',b:'E1 bertulis "1 000 · 200 · 2 100 · 150", keratan 1-3 dan D1008: W6 75 mm lebih dekat ke MD1. Pelan pintu M1003 / D3001 pula menulis "300 | 900 | 450"',m:'Pelan tingkap: MD1 1 000, W6 pada 275 mm',k:['W6','MD1']},
  {no:24,t:'Bingkai dan tebal daun pintu kayu',a:'D3001: MD1 dan D1 bingkai kayu keras, daun 44 mm; D2 bingkai keluli tekan, daun 38 mm',b:'D3004 (elevation 1000 × 2400 dan 900 × 2100): bingkai logam 150 × 50 "EF18 Econframe", daun 40 mm',m:'D3001 (bingkai MD1 / D1 kayu); daun dilukis 40 mm',k:['MD1','D1','D2']},
  {no:25,t:'Tingkap W2: panel tetap',a:'Elevation D3002: panel kaca tetap di ATAS (300), top-hung di bawah',b:'Teks jadual D3002: "fixed lower glass panel"',m:'Panel tetap di atas',k:['W2']},
  {no:26,t:'Jalur peralihan lantai',a:'D7005 hanya melukis Bilik 1 (jalur kayu ↔ jubin); D3001 menyebut jalur aluminium rata di bawah GD2',b:'Bilik 2, 3, 4 (jubin ↔ jubin): D3001 hanya menulis "flush threshold", tiada jalur disebut',m:'Jalur di semua D2 dan GD2 (Bilik 2–4: andaian)',k:['TSTRIP']},
  {no:27,t:'Sisi daun pintu MD1',a:'D3001 dan D3004: daun rata dengan muka dinding sisi ruang tamu (pintu buka ke dalam)',b:'Keratan ambang D7004 (dikongsi dengan pintu bilik air): daun dilukis di sisi lanai',m:'Sisi ruang tamu',k:['MD1']},
  {no:28,t:'Kedudukan tiang pagar besi',a:'Butiran D6002–D6004: tiang @ 900 (lanai grid 6: 3, grid A: 3, balkoni: 4). Dalam D6002 sendiri pelan menulis "300 / 900 / 900 / 300" dan Elevation 1 "275 / 900 / 900 / 250"',b:'Tampak M1005 E1 dan E4: tiang @ ≈ 600 (lanai grid A: 5, balkoni: 7)',m:'Butiran D6002–D6004, kedudukan ikut pelan',k:['RAIL']},
  {no:29,t:'Perangkap lantai lanai',a:'D6002: petak "FT" 127 × 127 di bucu lanai grid 5 / A dengan paip ke longkang',b:'M1002, M1008, D2011, jadual D2001: tiada perangkap lantai di lanai',m:'Tiada (ikut M1002 dan jadual)',k:[]},
  {no:30,t:'Bilik Air 3: kedudukan besen B2 dan pili WTHS',a:'Pelan D2007, D1004, D2011: paksi besen 275 mm dari muka kemasan dinding pintu; pili WTHS 575 mm',b:'Elevation D2008 C-C dan D1004 Wall 2: paksi besen 425 mm; pili dilukis ≈ 150 mm lebih jauh',m:'Pelan (275 mm)',k:['B2','WTHS']},
  {no:31,t:'Kuantiti lampu trek, trek dan soket',a:'Pelan D9001: 4 liner spotlight + 6 liner floodlight; trek 29.76 m (dimensi bertulis); 3 soket 2-gang @ 1200 di dapur',b:'Jadual D9002: EF23 liner spotlight 6, EF24 liner floodlight 4; EF20 trek 6 × 1 m + 9 × 2 m = 24 m; soket 2-gang @ 1200 4 unit "kitchen & yard"',m:'Pelan D9001',k:['SPOT','TRACK','SOKET']},
  {no:32,t:'Tebal unit dalam A/C',a:'Pelan D9003: 7 unit dilukis 300 × 900',b:'D9004 Section 2: unjuran 200 mm',m:'200 mm (D9004)',k:['AC']},
  {no:33,t:'Kedudukan kipas siling Bilik 1 dan dapur',a:'D9001 (dimensi bertulis): kipas Bilik 1 600 mm dari tengah bilik ke arah grid 6; kipas dapur 1 650 mm dari dinding grid B',b:'Keratan B-B: kipas Bilik 1 di tengah bilik; keratan 1-2: kipas dapur 226 mm lebih dekat ke grid A (tengah dapur)',m:'D9001',k:['FAN']},
  {no:34,t:'Pintu GD2 dalam keratan A-A',a:'D3001, keratan 1-2 dan 2-1: 900 × 2 850 dengan panel kaca tetap hingga siling',b:'Keratan A-A: bukaan 2 100 sahaja, lintel dan bata di atasnya. Keratan 1-2 dan 2-1 pula melukis daun 6 petak kaca; D3001 melukis 3 petak',m:'2 850 dengan panel kaca atas, daun 3 petak (D3001)',k:['GD2']},
  {no:35,t:'Papak kanopi balkoni',a:'Keratan 2-1: "100 mm thk R.C. suspended slab" pada kepala GD1',b:'RCP D4001, M1002, M1004, D9001: tiada garis kanopi; RCP melorek ceruk balkoni sebagai CF04. Unjuran dan kemasan sofit kanopi tidak dinyatakan',m:'Papak kanopi ikut keratan 2-1; unjuran diukur pada skala (≈)',k:['KANOPI']},
  {no:36,t:'Tangki septik dan lubang serapan',a:'M1002, M1008, D2011: IST berpusat (−0.17, −2.42) m dari grid 1 / C, dimensi "Ø1 500"; papak asas pada IST sahaja',b:'M1001: IST dan SP ≈ 100 mm ke arah grid 1 dan grid C, satu segi empat putus mengelilingi kedua-duanya. Tepi IST dan papak asas dilukis menyentuh atau melepasi garis sempadan jalan dalam',m:'M1002 / M1008, Ø1 500',k:[]},
  {no:37,t:'Nama tampak',a:'M1005: tampak gable lanai = "Elevation 1", tampak panjang (4 × W1) = "Elevation 2"',b:'D1007 dan D1008: tampak gable = "Elevation 2", tampak panjang = "Elevation 1"',m:'Penamaan M1005',k:['GABLE']},
  {no:38,t:'Tebal papan fascia',a:'D1007 EC04B: PRIMAplank 7.5 mm, "width to roof detail"',b:'D5001 dan D9004: fascia dilukis 25 × 200 mm',m:'25 × 200 mm seperti dilukis',k:['ROOF']},
  {no:39,t:'Kemasan muka naik anak tangga',a:'Butiran D7006 dan D7007: muka naik berjubin (lapisan ≈ 12 mm, condong ≈ 9°)',b:'Tampak berwarna D1008: muka naik diwarnakan EC03, sama dengan plinth',m:'Muka naik tegak berwarna EC03',k:['STEPS']},
  {no:40,t:'Lantai teres dalam butiran pagar',a:'M1002, M1008, keratan A-A: lantai teres + apron berterusan hingga 1 875 mm dari grid 6',b:'D6003 Section A-A: papak hanya 600 mm dari muka rasuk, kemudian turun ke tanah',m:'M1002 / M1008',k:[]},
  {no:41,t:'Nota kecil yang bercanggah',a:'D3005–D3007: "5 mm thk clear glass"; D8001: bata 100 + lepa 12–15; D1001: warna Norwich ditulis "Castello White"; D2005 pelan: paksi pancuran dan pili WTHS 25 mm, perangkap FT2 ≈ 100 mm berbeza daripada keratannya; nota D2012: titik TP "1200 from FFL"; keratan 2-1: sofit papak balkoni +0.298 (tepi 200); keratan B-B: tiada poket pelmet di Bilik 1',b:'Jadual D3002: kaca berwarna / frosted terbaja; D7001, D3006, D3007: bata 110 + lepa 20; jubin Norwich White; keratan D2005 A-A dan D2006 B-B; D2003 A-A: TP 1 200 dari lantai bilik air; E4 "150" dan D6004: tepi papak balkoni 150; RCP D4001: poket pelmet Bilik 1',m:'Jadual, pelan dan butiran',k:[]}
];
