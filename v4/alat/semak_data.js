// Semakan data lukisan v2 (set tender DEC2026, tanpa pakej): node v2/alat/semak_data.js
// Luas bilik lawan jadual M1003, kuantiti bukaan lawan D3001/D3002, bilangan dinding/pagar/tangga,
// dan tepi bilik yang terbuka (hanya tepi yang memang terbuka dalam lukisan dibenarkan).
'use strict';
const fs=require('fs'), path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','js','data.js'),'utf8')+';module.exports={RENDER_KAT,PANOS,ROOMS,WALLS,STAIRS,RAILS,KERB,COPING,KERATAN,LEMBARAN,GRID,SOKET,SUIS,TITIK,WFANS,SPOTS,SINKI_KS,BASE,CEILW,COLS,INFO,TYPES,DLS,CLS,FANS,AC,UTIL,PERABOT,PJENIS,DAPUR,RENDERS,T,KERJA,KERJA_LUAR_SKOP,KERJA_IKUT_BILIK,KERJA_TANPA_BIL,UTIL_KUMPULAN,TUNGGU,SKIRT_BILIK,KIPAS_EF,SPOT_JENIS,PAGAR_DI,TANGGA_DI,WARNA,barPagar,RF,VPIPE,PATHS,DRAIN,LONGKANG,TUTUP_LONGKANG,JALUR_EC03,PORCH,PONDOK,INJAP,WTILE};';
const m=new module.constructor(); m._compile(src,'data.js'); const D=m.exports;
let bad=0; const fail=s=>{ bad++; console.log('GAGAL:',s); };

// 1. Luas (M1003). Ruang makan dikira hingga grid A dalam M1003, jadi bertindih dengan balkoni 450 mm (README 21).
const LUAS_DIBENARKAN={makan:1.5};
for(const r of D.ROOMS){ const a=r.r.reduce((s,[x1,y1,x2,y2])=>s+(x2-x1)*(y2-y1),0);
  const af=r.full?(r.full[2]-r.full[0])*(r.full[3]-r.full[1]):a, d=Math.min(Math.abs(a-+r.a),Math.abs(af-+r.a));
  if(d>(LUAS_DIBENARKAN[r.id]||0.1)) fail(`luas ${r.id}: model ${af.toFixed(2)} m², M1003 ${r.a}`); }

// 2. Kuantiti bukaan (D3001, D3002 DEC2026)
const JADUAL={W1:4,W2:5,W3:2,W4:1,W5:1,W6:1,MD1:1,D1:1,D2:4,D3:3,GD1:1,GD2:1};
const cnt={}; for(const w of D.WALLS) for(const o of (w[4]||[])) cnt[o.type]=(cnt[o.type]||0)+1;
for(const k in JADUAL) if((cnt[k]||0)!==JADUAL[k]) fail(`kuantiti ${k}: model ${cnt[k]||0}, jadual ${JADUAL[k]}`);
for(const k in cnt) if(!(k in JADUAL)) fail(`jenis bukaan tidak dalam jadual: ${k}`);

// 3. Bilangan unsur (kemas kini nilai ini dengan sengaja apabila lukisan berubah)
const BIL={WALLS:22,RAILS:7,STAIRS:2,COLS:4,KERB:7,COPING:2};
for(const k in BIL) if(D[k].length!==BIL[k]) fail(`${k}: ${D[k].length}, dijangka ${BIL[k]}`);

// 4. Tepi bilik: setiap tepi mesti ada dinding atau pagar, kecuali tepi yang memang terbuka
const TERBUKA={ // bilik -> tepi: [a1,a2] julat terbuka yang dibenarkan sepanjang tepi itu
  yard:{y2:[.075,1.05],x1:[5.1,5.175]}, // bukaan 900 untuk tangga: muka tiang 0.075 → hujung dinding 0.975 (garis tengah 1.05) (M1002, D7006); tiang grid 1/5.1
  makan:{y1:[6.0,7.2],x2:[3.9,7.35]},// laluan koridor; terbuka ke ruang tamu
  tamu:{x1:[3.9,7.35]},
  lanai:{x2:[4.2,5.4],y2:[12.3,12.375]}, // tangga lanai selepas pier; garis tengah hujung pier 4.2 (D6002); tiang grid 5/A dalam dinding
  balkoni:{x1:[7.8,7.875],x2:[7.8,7.875]}, // sambungan papak di luar grid A
  b2:{x2:[1.8,3.9]}, b1:{x1:[1.8,3.9]}     // bilik berbentuk L
};
const segs=D.WALLS.map(w=>w.slice(0,4)).concat(D.RAILS.map(r=>r.slice(0,4)))
  .concat(D.COLS.flatMap(([x,y])=>[[x-.075,y,x+.075,y],[x,y-.075,x,y+.075]])); // pagar berhenti di muka tiang 150 × 150 (D6001–D6004)
const ada=(x,y,horiz)=>segs.some(([a,b,c,d])=>{ if((b===d)!==horiz) return false;
  return horiz?Math.abs(b-y)<1e-6&&x>=Math.min(a,c)-1e-6&&x<=Math.max(a,c)+1e-6:Math.abs(a-x)<1e-6&&y>=Math.min(b,d)-1e-6&&y<=Math.max(b,d)+1e-6; });
for(const r of D.ROOMS){ const [x1,y1,x2,y2]=r.full||r.r[0];
  for(const [nm,sx1,sy1,sx2,sy2,horiz] of [['y1',x1,y1,x2,y1,true],['y2',x1,y2,x2,y2,true],['x1',x1,y1,x1,y2,false],['x2',x2,y1,x2,y2,false]]){
    const ok=(TERBUKA[r.id]||{})[nm]; const miss=[];
    for(let i=0;i<40;i++){ const t=(i+.5)/40, x=sx1+(sx2-sx1)*t, y=sy1+(sy2-sy1)*t, a=horiz?x:y;
      if(ada(x,y,horiz)) continue; if(ok&&a>=ok[0]-1e-6&&a<=ok[1]+1e-6) continue; miss.push(a.toFixed(2)); }
    if(miss.length) fail(`tepi ${r.id} ${nm} terbuka di ${miss[0]}–${miss[miss.length-1]} (${miss.length}/40 titik)`); } }

// 5. Saiz bukaan berubah dalam DEC2026: W1 1200 × 2100, 2 daun (D3002)
if(D.TYPES.W1.w!==1.2||D.TYPES.W1.h!==2.1||D.TYPES.W1.div!==2) fail('W1 mesti 1200 × 2100, 2 daun (D3002 DEC2026)');
// 6. Bilangan titik elektrik & AC (D9001, D9003) dan setiap kunci INFO yang dirujuk wujud
const BIL2={DLS:18,CLS:28,FANS:7,WFANS:2,SOKET:21,SUIS:22,TITIK:8,SPOTS:25};
for(const k in BIL2) if(D[k].length!==BIL2[k]) fail(`${k}: ${D[k].length}, dijangka ${BIL2[k]}`);
if(D.AC.inside.length!==7||D.AC.outside.length!==7) fail('AC: 7 unit dalam & 7 unit luar (D9003)');
for(const k of ['PLINTH','CL','TRACK','SPOT','PEND','PENDL','STEPL','PATH','PAVE','PORCH','SETBACK','SWPIPE']) if(!D.INFO[k]) fail('INFO tiada kunci '+k);
// 7. Perabot (M1004): bilangan, jenis, dalam bilik, tidak menembusi dinding, tiada pertindihan yang tidak dilukis, fail GLB sah
const BIL_PERABOT=47; if(D.PERABOT.length!==BIL_PERABOT) fail(`PERABOT: ${D.PERABOT.length}, dijangka ${BIL_PERABOT}`);
const TOL=.005; // ketepatan ukuran vektor M1004: lebar garisan 0.12 pt ≈ 4 mm pada 1:100; garis perabot dilukis rapat ke muka dinding
const kaki=e=>{ const [x1,y1,x2,y2]=e.b; if(typeof e.f!=='number'||e.f%90===0||e.j==='kerusilanai') return [x1,y1,x2,y2];
  const cx=(x1+x2)/2, cy=(y1+y2)/2, a=e.f*Math.PI/180, hx=(x2-x1)/2, hy=(y2-y1)/2, ex=Math.abs(hx*Math.cos(a))+Math.abs(hy*Math.sin(a)), ey=Math.abs(hx*Math.sin(a))+Math.abs(hy*Math.cos(a));
  return [cx-ex,cy-ey,cx+ex,cy+ey]; };
const unsur=D.PERABOT.map((e,i)=>({n:`#${i} ${e.j}`,j:e.j,k:kaki(e),z:e.z||[0,(D.PJENIS[e.j]||{}).h||0],e}))
  .concat(Object.entries(D.DAPUR).filter(([k])=>!/hob|sinki/.test(k)).map(([k,b])=>({n:'dapur '+k,j:'dapur',k:b,z:[0,k==='peti'?1.9:.9]})));
const ruangDi=(x,y)=>D.ROOMS.find(r=>r.r.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d));
const dinding=D.WALLS.map(([x1,y1,x2,y2])=>[Math.min(x1,x2)-D.T/2,Math.min(y1,y2)-D.T/2,Math.max(x1,x2)+D.T/2,Math.max(y1,y2)+D.T/2]);
const {DW}=require('./perabot/senarai.js');
const silang=(a,b,t)=>a[0]<b[2]-t&&a[2]>b[0]+t&&a[1]<b[3]-t&&a[3]>b[1]+t;
for(const u of unsur){ const e=u.e;
  if(e&&!D.PJENIS[e.j]) { fail(`${u.n}: jenis tiada dalam PJENIS`); continue; }
  const [x1,y1,x2,y2]=u.k; if(!(x2>x1&&y2>y1)) { fail(`${u.n}: kotak tidak sah`); continue; }
  const rm=ruangDi((x1+x2)/2,(y1+y2)/2); if(!rm){ fail(`${u.n}: pusat di luar semua bilik`); continue; }
  for(let i=0;i<=4;i++) for(let k=0;k<=4;k++){ const x=x1+(x2-x1)*i/4+(i===0?TOL:i===4?-TOL:0), y=y1+(y2-y1)*k/4+(k===0?TOL:k===4?-TOL:0);
    if(!rm.r.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d)){ fail(`${u.n}: terkeluar dari ${rm.id} di (${x.toFixed(2)}, ${y.toFixed(2)})`); i=k=9; } }
  for(const w of dinding) if(silang(u.k,w,TOL)) fail(`${u.n}: menembusi dinding [${w.map(v=>v.toFixed(3))}]`);
  if(e&&e.glb){ const f=path.join(__dirname,'..','model','perabot',e.glb+'.glb');
    if(!fs.existsSync(f)) fail(`${u.n}: fail GLB tiada (${e.glb})`);
    else { const g=fs.readFileSync(f); if(g.toString('ascii',0,4)!=='glTF'||g.readUInt32LE(4)!==2) fail(`${u.n}: GLB tidak sah`); }
    // saiz wakil dalam nama fail (jenis-DxW) mesti dalam 10.5 mm daripada kotak pelan; model diskalakan ke saiz tepat
    const w=/^(\w+)-(\d+)x(\d+)$/.exec(e.glb), [dd,ww]=DW(e);
    if(w&&(w[1]!==e.j||Math.abs(+w[2]-dd*1000)>10.5||Math.abs(+w[3]-ww*1000)>10.5)) fail(`${u.n}: GLB ${e.glb} lain daripada kotak pelan ${Math.round(dd*1000)}x${Math.round(ww*1000)}`); }
  if(e&&D.PJENIS[e.j].blender&&!e.glb) fail(`${u.n}: jenis Blender tanpa glb`); }
// Pertindihan 3D yang memang dilukis: kerusi di bawah meja/kaunter, kerusi lanai di tepi meja diputar, permaidani di lantai
const BOLEH=[['kerusi','mejatulis'],['kerusi','solek'],['kerusimakan','mejamakan'],['kerusilanai','mejalanai']];
for(let i=0;i<unsur.length;i++) for(let k=i+1;k<unsur.length;k++){ const a=unsur[i], b=unsur[k];
  if(a.j==='ambal'||b.j==='ambal') continue;
  if(!silang(a.k,b.k,TOL)||a.z[0]>=b.z[1]-1e-6||b.z[0]>=a.z[1]-1e-6) continue;
  if(BOLEH.some(([p,q])=>(a.j===p&&b.j===q)||(a.j===q&&b.j===p))) continue;
  fail(`bertindih: ${a.n} dengan ${b.n}`); }
// 8. Galeri: setiap render dalam RENDERS ada imej penuh dan lakaran kecil
for(const r of D.RENDERS) for(const f of ['render/'+r.f+'.jpg','render/kecil/'+r.f+'.jpg'])
  if(!fs.existsSync(path.join(__dirname,'..',f))) fail(`render tiada: v4/${f}`);
for(const r of D.RENDERS) if(!D.RENDER_KAT.some(k=>k.id===r.k)) fail(`render ${r.f}: kategori ${r.k} tiada dalam RENDER_KAT`);
for(const p of D.PANOS){ if(!fs.existsSync(path.join(__dirname,'..','render',p.f+'.jpg'))) fail(`panorama tiada: v4/render/${p.f}.jpg`); if(typeof p.yaw!=='number') fail(`panorama ${p.f}: yaw tiada`); }
// 9. v3: kedudukan jamb bukaan diukur daripada vektor M1002/M1003/M1004 (± 5 mm) — rantai dimensi bermula dari MUKA dinding, bukan grid
const JAMB=[ // [jenis, paksi dinding ('h' = mendatar pada y, 'v' = menegak pada x), kedudukan dinding, jamb1, jamb2]
  ['GD1','h',7.35,5.40,8.10],['MD1','v',12.3,4.275,5.275],['W6','v',12.3,5.55,7.65],['W2','h',7.8,8.85,9.30],['W2','h',7.8,11.40,11.85],
  ['D2','h',3.9,2.025,2.925],['D2','h',3.9,9.975,10.875],['D1','v',1.8,5.175,6.075],['GD2','v',5.1,3.975,4.875],
  ['D3','v',1.8,4.275,5.025],['D3','h',1.8,6.075,6.825],['D3','v',10.95,.975,1.725]];
const bukaan=[]; for(const [x1,y1,x2,y2,ops] of D.WALLS){ const h=Math.abs(y2-y1)<1e-6, a0=h?Math.min(x1,x2):Math.min(y1,y2);
  for(const o of ops||[]) bukaan.push([o.type,h?'h':'v',h?y1:x1,a0+o.c-o.w/2,a0+o.c+o.w/2]); }
for(const [t,ax,f,j1,j2] of JAMB) if(!bukaan.some(b=>b[0]===t&&b[1]===ax&&Math.abs(b[2]-f)<1e-6&&Math.abs(b[3]-j1)<.006&&Math.abs(b[4]-j2)<.006)) fail(`bukaan ${t} pada ${ax==='h'?'y':'x'} = ${f}: jamb dijangka ${j1}–${j2} (vektor M1002)`);
// 10. v3: aras & tangga (D4001 Detail 2, D6002, D7006)
if(Math.abs(D.CEILW-(D.BASE+2.4))>1e-9) fail('CEILW mesti 2400 dari lantai bilik air (D4001 Detail 2)');
const tg=id=>D.STAIRS.find(q=>q.id===id);
if(Math.abs(tg('lanai').y2-tg('lanai').y1-1.05)>1e-6) fail('tangga lanai mesti 1 050 lebar (D6002)');
if(Math.abs(tg('yard').x2-tg('yard').x1-.9)>1e-6) fail('tangga yard mesti 900 lebar (D7006)');
// 11. v3: titik elektrik ikut jadual D9002 (EF08 7, EF09 9 + 3 dapur, EF35 2; suis 1G 4, 2G 5, 3G 2, 4G 3, DP 8; lampu trek 11 + 6 + 4 + 4)
const kira=(a,f)=>a.filter(f).length;
if(kira(D.SOKET,q=>q[2]===1)!==7||kira(D.SOKET,q=>q[2]===2&&!q[4])!==12||kira(D.SOKET,q=>q[4])!==2) fail('SOKET: dijangka 7 satu-gang, 12 dua-gang, 2 kalis cuaca (D9001/D9002)');
for(const [j,n] of [[1,4],[2,5],[3,2],[4,3],['DP',8]]) if(kira(D.SUIS,q=>q[2]===j)!==n) fail(`SUIS ${j}: dijangka ${n} (D9002)`);
for(const [j,n] of [['s',11],['f',6],['l',4],['p',4]]) if(kira(D.SPOTS,q=>q[2]===j)!==n) fail(`SPOTS ${j}: dijangka ${n} (D9001/D9002)`);
for(const k of ['SOKET','SOKETW','SUIS','SUISDP','TITIKAC','TITIKWH','WFAN','KERB','SHROUD','THRES','TSTRIP','KS']) if(!D.INFO[k]) fail('INFO tiada kunci '+k);
// 12. v3: navigator lembaran meliputi setiap halaman PDF 2–65, dan keratan/bilik yang dirujuk wujud
const hal=new Set(); for(const L of D.LEMBARAN){ const m=String(L.hlm).split('–').map(Number); for(let k=m[0];k<=(m[1]||m[0]);k++){ if(hal.has(k)) fail('halaman berulang dalam LEMBARAN: '+k); hal.add(k); }
  if(!L.baca||L.baca.length<30) fail('LEMBARAN '+L.no+': tiada panduan membaca');
  if(L.sec&&!D.KERATAN.some(q=>q.id===L.sec)) fail('LEMBARAN '+L.no+': keratan tidak wujud '+L.sec);
  if(L.bilik&&!D.ROOMS.some(q=>q.id===L.bilik)) fail('LEMBARAN '+L.no+': bilik tidak wujud '+L.bilik); }
for(let k=2;k<=65;k++) if(!hal.has(k)) fail('halaman PDF '+k+' tiada dalam LEMBARAN');
if(new Set(D.LEMBARAN.map(L=>L.no)).size!==D.LEMBARAN.length) fail('nombor LEMBARAN berulang');
for(const id of ['A-A','B-B','1-1','1-2','1-3','2-1']) if(!D.KERATAN.some(q=>q.id===id)) fail('KERATAN tiada '+id);
// 13. v4: setiap kunci INFO tergolong dalam tepat satu jenis kerja (atau di luar skop); butiran item meliputi setiap data
{ const milik={}; for(const K of D.KERJA) for(const k of K.k){ if(milik[k]) fail(`kunci ${k} dalam dua jenis kerja: ${milik[k]} dan ${K.id}`); milik[k]=K.id; }
  for(const k of D.KERJA_LUAR_SKOP){ if(milik[k]) fail(`kunci ${k} dalam jenis kerja dan juga di luar skop`); milik[k]='-'; }
  for(const k in D.INFO) if(!milik[k]) fail('kunci INFO tanpa jenis kerja: '+k);
  for(const k in milik) if(!D.INFO[k]&&k!=='LOT') fail('KERJA merujuk kunci INFO yang tiada: '+k); /* LOT ditakrif dalam landskap.js (luas dikira) */
  for(const k of D.KERJA_IKUT_BILIK.concat(D.KERJA_TANPA_BIL)) if(!milik[k]) fail('kunci bilangan tidak dikenali: '+k);
  for(const k in D.UTIL_KUMPULAN) if(!D.UTIL.some(u=>u.k===k)) fail('UTIL_KUMPULAN: tiada kemudahan jenis '+k);
  for(const f of D.FANS) if(!D.KIPAS_EF[f[2]]) fail('KIPAS_EF tiada model bagi kipas Ø'+f[2]);
  for(const s of D.SPOTS) if(!D.SPOT_JENIS[s[2]]) fail('SPOT_JENIS tiada jenis '+s[2]);
  for(const r of D.RAILS) if(!D.PAGAR_DI[r[6]]) fail('RAILS tanpa lokasi (yard/lanai/balkoni): '+r.slice(0,4));
  for(const s of D.STAIRS) if(!D.TANGGA_DI[s.id]) fail('TANGGA_DI tiada '+s.id);
  for(const id of D.SKIRT_BILIK) if(!D.ROOMS.some(r=>r.id===id)) fail('SKIRT_BILIK: bilik tidak wujud '+id);
  D.TUNGGU.forEach((q,i)=>{ if(q.no!==i+1||!q.t||!q.a||!q.b||!q.m||!Array.isArray(q.k)) fail('TUNGGU: medan tidak lengkap atau nombor tidak berturut '+JSON.stringify(q).slice(0,60)); for(const k of q.k) if(!D.INFO[k]) fail('TUNGGU S'+q.no+': kunci INFO tiada '+k); }); }
// 14. v4: nilai yang diukur semula dalam audit kedua (v4/AUDIT.md) — kemas kini dengan sengaja jika lukisan berubah
{ const dekat=(a,b,t)=>Math.abs(a-b)<=(t||1e-6);
  const BAR=[20,20,22,12,28,2,2]; D.RAILS.forEach((r,i)=>{ const n=D.barPagar(r).length; if(n!==BAR[i]) fail(`bar isian pagar ${i}: model ${n}, lukisan ${BAR[i]} (D6001–D6004)`); });
  if(!dekat(D.RF.depth,.28)||!dekat(D.RF.fasciaAtas,3.625)||!dekat(D.RF.fasciaH,.2)) fail('RF: kedalaman sofit 280, fascia 200 dengan atas +3.625 (D5001)');
  if(!dekat(D.RF.bolong.w,.3)||!dekat(D.RF.bolong.h,.45)||!dekat(D.RF.bolong.z,4.1)) fail('RF.bolong: 300 × 450 pada +4.10 (M1005 E1)');
  for(const v of D.VPIPE) if(!dekat(Math.min(Math.abs(v.x+.15),Math.abs(v.y+.15)),0)) fail('VPIPE '+v.n+': pusat 75 mm dari muka dinding');
  if(D.TUTUP_LONGKANG.n!==10||!dekat(D.TUTUP_LONGKANG.y1,3.4)||!dekat(D.TUTUP_LONGKANG.y2,8.3)) fail('TUTUP_LONGKANG: 10 penutup y 3.400 → 8.300 (M1008)');
  if(!dekat(D.LONGKANG.w,.3)||!dekat(D.LONGKANG.atas,0)||D.LONGKANG.dasar>-.15) fail('LONGKANG: U 300, atas ±0.00, dasar ≈ −0.16 (M1006 keratan 1-1)');
  if(D.DRAIN.length!==6) fail('DRAIN: garis tengah longkang 6 bucu');
  for(const q of D.PATHS) if(!dekat(q[1],8.475)) fail('PATHS: laluan bermula di tepi apron y 8.475 (M1008)');
  const ist=D.UTIL.find(u=>u.k==='ist'), sp=D.UTIL.find(u=>u.k==='sp'); if(!dekat(ist.d,1.5)||!dekat(sp.d,1.2)) fail('IST Ø1500 / SP Ø1200 (M1002, M1008)');
  if(D.JALUR_EC03.length!==5) fail('JALUR_EC03: 5 jalur plinth hingga FFL (D1008)');
  if(D.GRID.x.length!==7||!dekat(D.GRID.x[6][1],16.2)) fail('GRID.x: grid 7 pada 16.2 (M1007)');
  for(const no of ['M1005-A','M1005-B','M1006-A','M1006-B','M1006-C','M1006-D','M1006-E','M1006-F']) if(!D.LEMBARAN.some(L=>L.no===no)) fail('LEMBARAN tiada '+no+' (nombor blok tajuk)');
  for(const r of D.ROOMS) if(!Array.isArray(r.j)||r.j.length!==2) fail('ROOMS '+r.id+': tiada titik sambungan jubin j (D1006)');
  if(D.ROOMS.find(r=>r.id==='makan').j.join()!==D.ROOMS.find(r=>r.id==='tamu').j.join()) fail('makan dan tamu mesti berkongsi satu corak jubin (D1006)');
  { const n=j=>D.INJAP.filter(q=>q[0]===j).length; if(n('AV')!==7||n('IV1')!==4||n('IV2')!==3||n('TP')!==1) fail('INJAP: dijangka AV 7, IV1 4, IV2 3 (+ bekalan utama tidak dilukis), TP 1 (D2001)'); }
  for(const id of ['ba1','ba2','ba3']) if(!D.WTILE[id]||!D.WTILE[id].o) fail('WTILE '+id+': tiada titik mula jubin dinding (D1002–D1004)');
  if(!dekat(D.TYPES.W5.fw,.025)||!dekat(D.TYPES.GD1.tr[0],2.088)) fail('TYPES: W5 jamb 25, GD1 kepala pintu 2051–2125 (D3001, D3002)');
}
console.log(bad?`${bad} semakan gagal`:'Semua semakan data lulus');
process.exit(bad?1:0);
