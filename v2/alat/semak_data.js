// Semakan data lukisan v2 (set tender DEC2026, tanpa pakej): node v2/alat/semak_data.js
// Luas bilik lawan jadual M1003, kuantiti bukaan lawan D3001/D3002, bilangan dinding/pagar/tangga,
// dan tepi bilik yang terbuka (hanya tepi yang memang terbuka dalam lukisan dibenarkan).
'use strict';
const fs=require('fs'), path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','js','data.js'),'utf8')+';module.exports={ROOMS,WALLS,STAIRS,RAILS,COLS,INFO,TYPES,DLS,CLS,FANS,AC,UTIL,PERABOT,PJENIS,DAPUR,RENDERS,T};';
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
const BIL={WALLS:22,RAILS:7,STAIRS:2,COLS:4};
for(const k in BIL) if(D[k].length!==BIL[k]) fail(`${k}: ${D[k].length}, dijangka ${BIL[k]}`);

// 4. Tepi bilik: setiap tepi mesti ada dinding atau pagar, kecuali tepi yang memang terbuka
const TERBUKA={ // bilik -> tepi: [a1,a2] julat terbuka yang dibenarkan sepanjang tepi itu
  yard:{y2:[0,1.075]},               // bukaan 900 untuk tangga; muka dinding 1.0, garis tengah 1.075 (E4, D7006)
  makan:{y1:[6.0,7.2],x2:[3.9,7.35]},// laluan koridor; terbuka ke ruang tamu
  tamu:{x1:[3.9,7.35]},
  lanai:{x2:[4.2,5.4]},              // tangga lanai selepas pier; garis tengah hujung pier 4.2 (D6002)
  balkoni:{x1:[7.8,7.875],x2:[7.8,7.875]}, // sambungan papak di luar grid A
  b2:{x2:[1.8,3.9]}, b1:{x1:[1.8,3.9]}     // bilik berbentuk L
};
const segs=D.WALLS.map(w=>w.slice(0,4)).concat(D.RAILS.map(r=>r.slice(0,4)));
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
const BIL2={DLS:18,CLS:28,FANS:7};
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
  if(!fs.existsSync(path.join(__dirname,'..',f))) fail(`render tiada: v2/${f}`);
console.log(bad?`${bad} semakan gagal`:'Semua semakan data lulus');
process.exit(bad?1:0);
