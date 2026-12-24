/* Banglo Azim 3D v4 — paparan kontraktor: jenis kerja (bahagian lain dipudarkan, senarai item & bilangan) dan kad bilik.
   Dimuat selepas lukisan.js. Data: KERJA, KERJA_IKUT_BILIK, UTIL_KUMPULAN, SKIRT_BILIK, TUNGGU (data.js). */
'use strict';
const KJ={aktif:null,lama:null,kitar:{}};
/* Percanggahan antara lembaran: tandakan kad maklumat objek yang terlibat (INFO.LOT ditakrif dalam landskap.js, jadi baris ditambah di sini, bukan dalam data.js) */
for(const q of TUNGGU) for(const k of q.k) if(INFO[k]) INFO[k].rows.push(['Menunggu arkitek','S'+q.no+' · '+q.t+': '+q.a+' — lawan — '+q.b+'. Model: '+q.m+'.']);
const KJ_KEY={}; for(const K of KERJA) for(const k of K.k) KJ_KEY[k]=K.id;
/* Bahagian di luar jenis kerja aktif: isi padu lut sinar; lantai bilik kekal sebagai pelan kelabu supaya kedudukan item mudah dibaca */
const hantu=new THREE.MeshBasicMaterial({color:0x5c6b70,transparent:true,opacity:.16,depthWrite:false});
const hantuLantai=new THREE.MeshBasicMaterial({color:0xd9dcd8});
function diLantai(o){ for(let p=o;p;p=p.parent) if(p.userData.room) return true; return false; }

/* Jenis kerja bagi satu objek: kunci INFO → KERJA; lantai bilik → kemasan; maklumat tersurat membawa medan kerja; selebihnya ikut kumpulan.
   undefined = bukan sebahagian daripada binaan (langit, kompas); 'tanah' = rumput & pokok jauh; null = di luar skop (perabot) */
function kerjaObj(o){
  for(let p=o;p;p=p.parent){ const u=p.userData;
    if(u.room) return 'kemasan';
    if(u.info!==undefined) return typeof u.info==='string'?(KJ_KEY[u.info]||null):(u.info.kerja||null);
    if(p===ceilG) return 'kemasan'; if(p===lightG||p===acG) return 'elektrik'; if(p===san) return 'sanitari'; if(p===furn) return null;
    if(p===house||p===site) return 'struktur'; if(p===extG||p===lotG) return 'luar'; if(p===land) return 'tanah';
  }
  return undefined;
}
/* Pudarkan semua jejaring yang bukan jenis kerja aktif; bahan asal disimpan dalam userData.matAsal */
function terapKerja(){
  const id=KJ.aktif;
  scene.traverse(o=>{ if(!o.isMesh||!o.material) return;
    const asal=o.userData.matAsal||o.material; if(asal.opacity===0) return; /* kawasan ketik sahaja */
    const k=kerjaObj(o); if(k===undefined||k==='tanah') return;
    if(id&&k!==id){ if(!o.userData.matAsal){ o.userData.matAsal=o.material; o.userData.bayAsal=o.castShadow; } o.material=diLantai(o)?hantuLantai:hantu; o.castShadow=false; }
    else if(o.userData.matAsal){ o.material=o.userData.matAsal; o.castShadow=o.userData.bayAsal; delete o.userData.matAsal; delete o.userData.bayAsal; }
  });
}
/* Dinding dibina semula oleh lapisan Potong dinding, lawatan bilik dan navigator lembaran: pudarkan semula selepas itu */
{ const bw=buildWalls; buildWalls=function(t){ bw(t); if(KJ.aktif) terapKerja(); }; }
{ const sg=setGLB; setGLB=function(v){ sg(v); if(KJ.aktif) terapKerja(); }; }
{ const sf=setFloor; setFloor=function(){ const k=KJ.aktif; if(k){ KJ.aktif=null; terapKerja(); } const r=sf.apply(this,arguments); if(k){ KJ.aktif=k; terapKerja(); } return r; }; }

/* ================= Senarai item ================= */
const UTAMA=['Saiz','Model','Jenis','Sinki','Kepala','Ketinggian','Tinggi','Jubin','Bahan','Binaan','Profil','Kemasan','Bentuk','Lokasi'];
function ringkas(inf){ const r=inf.rows.find(q=>UTAMA.includes(q[0]))||inf.rows.find(q=>q[0]!=='Menunggu arkitek'); return (inf.ref&&inf.ref!=='—'?inf.ref+' · ':'')+(r?r[1]:''); }
function bilikTitik(x,y){ const rm=inRoom(x,y); return rm?rm.id:'luar'; }
function kotak(o){ const bb=kotakDunia(o); if(bb.isEmpty()) return null; return {x1:bb.min.x,x2:bb.max.x,y1:-bb.max.z,y2:-bb.min.z,cx:(bb.min.x+bb.max.x)/2,cy:-(bb.min.z+bb.max.z)/2}; }
/* Taburan satu jenis item mengikut bilik (untuk jadual): bukaan dibaca daripada WALLS (pintu = bilik ↔ bilik), item lain daripada pusat kotaknya */
function namaBilik(id){ const r=ROOMS.find(q=>q.id===id); return r?r.n.replace(/ \(.*\)$/,''):'luar rumah'; }
function tempat(x,y){ const rm=inRoom(x,y); if(rm) return namaBilik(rm.id); const k=KAWASAN_LUAR.find(q=>x>=q[1]&&x<=q[3]&&y>=q[2]&&y<=q[4]); return k?k[0]:'luar rumah'; }
const TERTIB=ROOMS.map(r=>namaBilik(r.id)).concat(KAWASAN_LUAR.map(q=>q[0]),['luar rumah']);
function taburan(it){ const R=new Map(), tambah=k=>R.set(k,(R.get(k)||0)+1);
  if(TYPES[it.kunci]){ for(const b of bukaanSemua()) if(b.type===it.kunci){ const d=b.bilik.filter(q=>q!=='luar'); tambah(d.length===2?namaBilik(d[0])+' ↔ '+namaBilik(d[1]):d.length?namaBilik(d[0]):'luar rumah'); } }
  else { if(it.objs.some(o=>o.userData.butir&&(it.kunci==='RAIL'||it.kunci==='STEPS'))) return ''; /* lokasi sudah dalam butiran */
    for(const o of it.objs){ const k=kotak(o); if(!k||Math.max(k.x2-k.x1,k.y2-k.y1)>6) return ''; tambah(tempat(k.cx,k.cy)); } }
  if(R.size===1&&R.has('luar rumah')) return '';
  const ikutBilik=KERJA_IKUT_BILIK.includes(it.kunci), ord=n=>{ const i=TERTIB.indexOf(n.split(' ↔ ')[0]); return i<0?99:i; };
  return [...R].sort((a,b)=>ord(a[0])-ord(b[0])).map(([n,c])=>n+(c>1&&!ikutBilik?' × '+c:'')).join(', '); }
/* Kumpul objek boleh ketik mengikut jenis item. Lantai dikumpul ikut kemasan; kemudahan tapak ikut UTIL_KUMPULAN. */
function kumpul(tapis,jadual){ const by=new Map();
  for(const o of pick){ if(!o.parent||!tapis(o)) continue;
    if(o.userData.room){ const rm=o.userData.room, f=FIN[rm.f], kunci='LANTAI:'+rm.f;
      if(!by.has(kunci)) by.set(kunci,{kunci,inf:{t:'Lantai · '+f.nama,ref:'D1001 · D1005 · D1006',rows:[['Kemasan',f.nama+' — '+f.kod],['Bilik',''],['Luas','']]},objs:[],bilik:new Map(),sendiri:true});
      const it=by.get(kunci); if(!it.bilik.has(rm.id)){ it.bilik.set(rm.id,rm); it.objs.push(o); } continue; }
    const inf=infoOf(o); if(!inf) continue; const v=o.userData.info;
    if(typeof v!=='string'&&v.jenis&&UTIL_KUMPULAN[v.jenis]){ const kunci='U:'+v.jenis;
      if(!by.has(kunci)) by.set(kunci,{kunci,inf:{t:UTIL_KUMPULAN[v.jenis],ref:inf.ref,rows:[['Item','']]},objs:[],sendiri:true,nama:[]});
      const it=by.get(kunci); it.objs.push(o); it.nama.push(inf.t); continue; }
    const kunci=typeof v==='string'?v:'T:'+inf.t;
    if(!by.has(kunci)) by.set(kunci,{kunci,inf,objs:[]}); by.get(kunci).objs.push(o); }
  const out=[...by.values()];
  for(const it of out){
    if(it.bilik){ const R=[...it.bilik.values()]; it.inf.rows[1][1]=R.map(r=>r.n).join(', '); it.inf.rows[2][1]=R.reduce((a,r)=>a+parseFloat(r.a),0).toFixed(2)+' m²'; it.bil=it.inf.rows[2][1]; it.ket=it.inf.rows[0][1]; it.lok=R.map(r=>namaBilik(r.id)+' '+r.a+' m²').join(', '); }
    else if(it.nama){ it.inf.rows[0][1]=it.nama.join('; '); it.bil='× '+it.objs.length; it.ket=it.inf.ref+' · '+it.nama.join('; '); }
    else if(KERJA_IKUT_BILIK.includes(it.kunci)){ const R=new Set(); for(const o of it.objs){ const k=kotak(o); if(k) R.add(tempat(k.cx,k.cy)); } it.bil=R.size+' ruang'; }
    else if(it.objs.length>1&&!KERJA_TANPA_BIL.includes(it.kunci)) it.bil='× '+it.objs.length;
    if(!it.ket){ const B=new Map(); for(const o of it.objs){ const b=o.userData.butir; if(b) B.set(b,(B.get(b)||0)+1); }
      it.ket=B.size?[...B].map(([b,n])=>b+(it.objs.length>1?' × '+n:'')).join('; '):ringkas(it.inf); }
  }
  if(jadual) for(const it of out) if(it.lok===undefined&&!it.bilik) it.lok=taburan(it);
  return out; }
function susun(items,K){ const ord=k=>{ const i=K?K.k.indexOf(k):-1; return i<0?999:i; };
  return items.sort((a,b)=>ord(a.kunci)-ord(b.kunci)||a.inf.t.localeCompare(b.inf.t,'ms')); }
/* Hidupkan lapisan yang menyembunyikan objek sebelum terbang kepadanya */
function pastikanNampak(o){ let ubah=false;
  for(let p=o;p;p=p.parent){ if(p.visible) continue;
    if(p===ksG) S.furn=false; else if(p===furn) S.furn=true; else if(p===lightG||p===acG) S.light=true; else if(p===san) S.san=true;
    else if(p===ceilG) S.ceil=true; else if(p===roof) S.roof=true; else if(p===land) S.land=true; else if(p===lotG) S.lot=true; else continue;
    ubah=true; }
  if(ubah) sync(); }
/* Terbang ke item (ketik berulang = item seterusnya daripada jenis yang sama) dan papar maklumatnya */
function keObjek(it){ const objs=typeof it.objs==='function'?it.objs():it.objs; if(!objs.length){ showInfo(it.inf); return; }
  const i=(KJ.kitar[it.kunci]||0)%objs.length; KJ.kitar[it.kunci]=i+1; const o=objs[i];
  { const k=kerjaObj(o); if(KJ.aktif&&k&&k!==KJ.aktif&&KERJA.some(q=>q.id===k)) pilihKerja(k); } /* item daripada jenis kerja lain (kad bilik): tukar paparan supaya ia tidak dipudarkan */
  pastikanNampak(o);
  const bb=kotakDunia(o); if(bb.isEmpty()){ showInfo(it.inf); return; }
  const c=bb.getCenter(new THREE.Vector3()), r=Math.min(14,Math.max(1.6,bb.getSize(new THREE.Vector3()).length()*1.5));
  if(S.walk) stopWalk(true);
  const d=camera.position.clone().sub(controls.target); d.y=Math.max(d.y,d.length()*.45); d.normalize();
  controls.minDistance=.3; controls.maxDistance=90; controls.maxPolarAngle=Math.PI-0.1; fly(c.clone().addScaledVector(d,r),c,camera.fov);
  if(selBox){ scene.remove(selBox); selBox.geometry.dispose(); } selBox=kotakPilih(o); scene.add(selBox);
  const inf=denganButir(it.sendiri?infoOf(o):it.inf,o); showInfo(objs.length>1&&!it.sendiri?Object.assign({},inf,{t:inf.t+' ('+(i+1)+' / '+objs.length+')'}):inf);
}
function baris(it,induk){ const b=document.createElement('button'); b.type='button'; b.className='baris';
  for(const [c,v] of [['b-t',it.inf.t],['b-n',it.bil||''],['b-r',it.ket||''],['b-l',it.lok||'']]){ const s=document.createElement('span'); s.className=c; s.textContent=v; b.appendChild(s); }
  b.addEventListener('click',()=>keObjek(it)); induk.appendChild(b); return b; }

/* ================= Jenis kerja ================= */
function pilihKerja(id){
  const K=KERJA.find(k=>k.id===id)||null; KJ.aktif=K?K.id:null; KJ.kitar={};
  if(K){ if(S.walk) stopWalk(true); if(LK.sec) setSec(null); S.room=null; $('tour').value='';
    if(!KJ.lama) KJ.lama={roof:S.roof,ceil:S.ceil,furn:S.furn,light:S.light,san:S.san,land:S.land,lot:S.lot};
    Object.assign(S,{roof:false,ceil:false,furn:false,light:true,san:true,land:true,lot:true},K.lapis||{});
    if(S.cut){ S.cut=false; buildWalls(PLATE); } }
  else if(KJ.lama){ Object.assign(S,KJ.lama); KJ.lama=null;
    /* kamera yang terbang dekat ke satu item akan berada di dalam bumbung apabila bumbung dipulihkan */
    if(S.roof&&camera.position.y<8&&Math.hypot(camera.position.x-CX,camera.position.z-CZ)<13) goView('3d'); }
  sun.castShadow=!K; /* bayang item terapung di atas rumput mengelirukan apabila dinding dipudarkan */
  clearSel(); terapKerja(); sync(); lukisKerja();
}
function lukisKerja(){
  const K=KERJA.find(k=>k.id===KJ.aktif)||null;
  document.querySelectorAll('#kjChips .chip').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.kerja||'')===(KJ.aktif||'')?'true':'false'));
  $('kjT').textContent=K?K.n:'semua';
  $('kjKet').textContent=K?K.ket+' Bahagian lain dipudarkan; perabot (di luar kontrak) disembunyikan.':'Pilih satu jenis kerja: bahagian lain dipudarkan dan setiap item kerja itu disenaraikan dengan bilangannya. Ketik item untuk terbang kepadanya; ketik lagi untuk item seterusnya.';
  $('kjKet').classList.toggle('pendek',!!K); /* telefon: keterangan disembunyikan selepas satu jenis kerja dipilih */
  const aktif=document.querySelector('#kjChips .chip[aria-pressed="true"]'); if(aktif&&aktif.scrollIntoView) aktif.scrollIntoView({block:'nearest',inline:'center'});
  const box=$('kjItems'); box.innerHTML=''; $('kjSen').hidden=!K; if(!K) return;
  const items=susun(kumpul(o=>kerjaObj(o)===K.id,true),K); for(const it of items) baris(it,box);
  $('kjN').textContent=items.length+' jenis';
}
(function(){ const box=$('kjChips'), tambah=(id,n)=>{ const b=document.createElement('button'); b.type='button'; b.className='chip'; b.dataset.kerja=id; b.textContent=n; b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>pilihKerja(KJ.aktif===id?'':id)); box.appendChild(b); };
  tambah('','Semua'); for(const K of KERJA) tambah(K.id,K.n); lukisKerja(); })();

/* ================= Kad bilik ================= */
/* Bukaan ikut WALLS: bilik di kedua-dua sisi dinding (350 mm dari garis dinding) */
function bukaanSemua(){ const out=[];
  for(const [x1,y1,x2,y2,ops] of WALLS){ if(!ops) continue; const h=Math.abs(y2-y1)<1e-6, a0=h?Math.min(x1,x2):Math.min(y1,y2);
    for(const o of ops){ const a=a0+o.c, x=h?a:x1, y=h?y1:a; out.push({type:o.type,x,y,bilik:h?[bilikTitik(x,y-.35),bilikTitik(x,y+.35)]:[bilikTitik(x-.35,y),bilikTitik(x+.35,y)]}); } }
  return out; }
const mmT=v=>Math.round(v*1000).toLocaleString('en').replace(/,/g,' ');
function lukisKad(id){
  const box=$('kbKad'); box.innerHTML=''; box.hidden=!id; $('kbNota').hidden=!!id; KJ.kitar={}; clearSel(); if(!id) return;
  const luar=id==='luar', rm=luar?null:ROOMS.find(r=>r.id===id); if(!luar&&!rm) return;
  const el=(tag,cls,txt)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; return e; };
  const bahagian=(tajuk,n)=>{ const g=el('div','grp'); g.appendChild(el('div','lbl',tajuk+(n?' · '+n:''))); const s=el('div','senarai'); g.appendChild(s); box.appendChild(g); return s; };
  const kep=el('div','kad-kepala'); kep.appendChild(el('b','',luar?'Luar rumah':rm.n));
  kep.appendChild(el('span','',luar?'Dinding luar, apron dan tapak di dalam sempadan lot':rm.a+' m² · lantai '+(rm.lv<FFL?'+450 (50 mm di bawah FFL)':'FFL +500')+(rm.c?' · siling '+mmT(rm.ch-rm.lv)+' mm dari lantai':' · tiada siling')));
  box.appendChild(kep);
  if(!luar){ const d=el('div','dua');
    const b1=el('button','btn','Lihat dari atas'); b1.type='button'; b1.addEventListener('click',()=>{ pandangBilik(id); sync(); }); d.appendChild(b1);
    const b2=el('button','btn','Masuk bilik'); b2.type='button'; b2.addEventListener('click',()=>{ $('tour').value=id; goRoom(id); sync(); }); d.appendChild(b2); box.appendChild(d); }
  const penuh=(x,y)=>{ const r=ROOMS.find(q=>{ const [a,b,c,d]=q.full||q.r[0]; return x>a-.1&&x<c+.1&&y>b-.1&&y<d+.4; }); return r?r.id:'luar'; }; /* tangga & pagar berada di tepi luar bilik */
  const dalam=(o,longgar)=>{ const k=kotak(o); if(!k) return false; if((longgar?penuh(k.cx,k.cy):bilikTitik(k.cx,k.cy))!==id) return false;
    if(luar) return Math.max(k.x2-k.x1,k.y2-k.y1)<6||kerjaObj(o)==='luar';
    const [fx1,fy1,fx2,fy2]=rm.full||rm.r[0]; return k.x2-k.x1<=fx2-fx1+.5&&k.y2-k.y1<=fy2-fy1+.5; };
  /* Kemasan */
  let sKem=null, sEl=null;
  if(!luar){ const s=sKem=bahagian('Kemasan'), f=FIN[rm.f], basah=!!WTILE[rm.id], luaran=rm.lv<FFL&&!basah;
    baris({kunci:'KB:lantai',inf:roomInfo(rm),bil:'',ket:f.nama+' — '+f.kod,objs:()=>pick.filter(o=>o.parent&&o.userData.room===rm),sendiri:true},s).querySelector('.b-t').textContent='Lantai';
    const dind=basah?{t:'Dinding',ket:'WF02 · jubin Travertine Cream 300 × 600, lantai ke siling'+(WTILE[rm.id].kit?'; Kit Kat Deep Brown pada dinding 2 & 4 dari ≈ 900 mm':''),inf:INFO.TILEW,k:'TILEW'}
      :luaran?{t:'Dinding',ket:'EC01 · Nippon Weatherbond Quartz, putih pudar hangat (D1007)',inf:INFO.WALL}:{t:'Dinding',ket:'WF01 · Nippon EasyWash, putih pudar hangat (D1009)'+(rm.id==='dapur'?'; jubin splashback di luar kontrak':''),inf:INFO.WALL};
    baris({kunci:'KB:dinding',inf:Object.assign({},dind.inf,{t:dind.t}),ket:dind.ket,objs:()=>dind.k?pick.filter(o=>o.parent&&o.userData.info===dind.k&&dalam(o)):[]},s).addEventListener('click',()=>showInfo(dind.inf));
    if(rm.c) baris({kunci:'KB:siling',inf:Object.assign({},INFO[rm.c],{t:'Siling'}),ket:INFO[rm.c].t+' · '+mmT(rm.ch-rm.lv)+' mm dari lantai',objs:()=>pick.filter(o=>o.parent&&o.userData.info===rm.c&&dalam(o))},s).addEventListener('click',()=>showInfo(INFO[rm.c]));
    baris({kunci:'KB:skirting',inf:Object.assign({},INFO.SKIRT,{t:'Skirting'}),ket:SKIRT_BILIK.includes(rm.id)?'Aluminium 80 mm (D7001)':'Tiada skirting aluminium ('+(basah?'jubin dinding':'ruang luar')+')',objs:[]},s);
  }
  /* Pintu & tingkap */
  if(!luar){ const B=bukaanSemua().filter(b=>b.bilik.includes(id)), by=new Map(); for(const b of B){ if(!by.has(b.type)) by.set(b.type,[]); by.get(b.type).push(b); }
    if(by.size){ const s=bahagian('Pintu & tingkap',B.length+' bukaan'), ord=KERJA.find(k=>k.id==='bukaan').k;
      for(const [type,L] of [...by].sort((a,b)=>ord.indexOf(a[0])-ord.indexOf(b[0]))){ const T2=TYPES[type];
        baris({kunci:'KB:'+type,inf:INFO[type],bil:L.length>1?'× '+L.length:'',ket:mmT(T2.w)+' × '+mmT(T2.h)+' mm'+(T2.sill?' · ambang '+mmT(T2.sill)+' dari FFL':'')+' · '+INFO[type].ref.split(' · ')[0],
          objs:()=>pick.filter(o=>{ if(!o.parent||o.userData.info!==type) return false; const k=kotak(o); return !!k&&L.some(b=>b.x>k.x1-.2&&b.x<k.x2+.2&&b.y>k.y1-.2&&b.y<k.y2+.2); })},s); } } }
  /* Item ikut jenis kerja di dalam bilik */
  const diKad=new Set(['TILEW','KITKAT','CEIL','CEILMR','SOFFIT','SKIRT']);
  for(const kid of luar?['elektrik','sanitari','luar']:['kemasan','elektrik','sanitari','struktur','besi']){ const K=KERJA.find(k=>k.id===kid), longgar=kid==='struktur'||kid==='besi';
    const items=susun(kumpul(o=>!o.userData.room&&kerjaObj(o)===kid&&!diKad.has(o.userData.info)&&dalam(o,longgar)),K); if(!items.length&&!(kid==='elektrik'&&!luar)) continue;
    const s=kid==='kemasan'&&sKem?sKem:bahagian(K.n); if(kid==='elektrik') sEl=s; for(const it of items){ it.kunci='KB:'+it.kunci; baris(it,s); } }
  if(!luar&&TRACK.loops.concat(TRACK.lines).some(([x1,y1,x2,y2])=>bilikTitik((x1+x2)/2,(y1+y2)/2)===id)){ /* trek lampu ialah satu kumpulan bagi seluruh rumah */
    baris({kunci:'KB:TRACK',inf:INFO.TRACK,ket:ringkas(INFO.TRACK),objs:()=>pick.filter(o=>o.parent&&o.userData.info==='TRACK')},sEl); }
  if(sEl&&!sEl.children.length) sEl.parentNode.remove();
  if(luar){ const s=bahagian('Warna luar (D1007)'); for(const [kod,guna,nama,hex] of WARNA){ const b=baris({kunci:'KB:'+kod,inf:{t:kod+' · '+guna,ref:'D1007',rows:[['Warna',nama],['Kod warna',hex.toUpperCase()]]},ket:nama+' · '+hex.toUpperCase(),objs:[]},s);
      const sw=document.createElement('i'); sw.className='warna'; sw.style.background=hex; b.querySelector('.b-n').appendChild(sw); } }
}
(function(){ const sel=$('kbBilik');
  for(const rm of ROOMS){ const o=document.createElement('option'); o.value=rm.id; o.textContent=rm.n+' · '+rm.a+' m²'; sel.appendChild(o); }
  const o=document.createElement('option'); o.value='luar'; o.textContent='Luar rumah (dinding luar & tapak)'; sel.appendChild(o);
  sel.addEventListener('change',()=>lukisKad(sel.value)); })();
