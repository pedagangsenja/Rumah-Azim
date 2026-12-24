/* Banglo Azim 3D v4 — alat membaca lukisan: navigator lembaran, potongan keratan, dimensi & pita ukur.
   Data (LEMBARAN, KERATAN, GRID, ARAS) dalam data.js; fail ini hanya membina paparan dan kawalan. */
'use strict';

const LK={sec:null, dim:false, tape:false, sheet:'', pts:[], kitar:{}};
const fmtMM=v=>Math.round(v*1000).toLocaleString('en-US').replace(/,/g,' ');
const hudEl=$('hud');
function setHud(s){ hudEl.hidden=!s; hudEl.textContent=s||''; const r=document.querySelector('.sheet').getBoundingClientRect(); hudEl.style.top=(window.innerWidth<=760?r.bottom+8:14)+'px'; }

/* ================= Teks & garisan bantu ================= */
const overlay=new THREE.Group(); scene.add(overlay);
/* Label teks bersaiz skrin tetap (≈ 19 px × s, tidak bergantung pada jarak atau medan pandang; diskala dalam TICK); jauh = jarak kamera maksimum untuk dipaparkan */
function teks(str,pos,o){ o=o||{};
  const cv=document.createElement('canvas'), g=cv.getContext('2d'), F='600 44px "JetBrains Mono", ui-monospace, monospace';
  g.font=F; const w=Math.ceil(g.measureText(str).width)+28; cv.width=w; cv.height=64;
  g.font=F; g.fillStyle=o.bg||'rgba(255,255,255,.92)'; g.fillRect(0,0,w,64);
  if(o.garis){ g.strokeStyle=o.garis; g.lineWidth=4; g.strokeRect(2,2,w-4,60); }
  g.fillStyle=o.warna||'#1b292d'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(str,w/2,34);
  const t=new THREE.CanvasTexture(cv); t.encoding=THREE.sRGBEncoding; t.minFilter=THREE.LinearFilter; t.generateMipmaps=false;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true,fog:false,sizeAttenuation:false}));
  sp.userData.px=(o.s||1)*19; sp.userData.asp=w/64; sp.position.copy(pos); sp.renderOrder=16; sp.userData.jauh=o.jauh||1e9; return sp;
}
const P3=(x,y,h)=>new THREE.Vector3(x,h,-y);
function garisan(V,warna){ const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(V,3));
  const l=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:warna,depthTest:false,transparent:true})); l.renderOrder=15; l.frustumCulled=false; return l; }
/* Garis dimensi a→b dengan tanda hujung serenjang */
function dimSeg(V,a,b,t){ V.push(a.x,a.y,a.z,b.x,b.y,b.z); for(const p of [a,b]) V.push(p.x-t.x,p.y-t.y,p.z-t.z,p.x+t.x,p.y+t.y,p.z+t.z); }

/* ================= Dimensi (grid, ukuran bersih bilik, bukaan, aras) ================= */
let dimG=null;
const adaDinding=(x,y,horiz)=>WALLS.some(([a,b,c,d])=>{ if((Math.abs(b-d)<1e-6)!==horiz) return false;
  return horiz?Math.abs(b-y)<1e-6&&x>=Math.min(a,c)-1e-6&&x<=Math.max(a,c)+1e-6:Math.abs(a-x)<1e-6&&y>=Math.min(b,d)-1e-6&&y<=Math.max(b,d)+1e-6; });
/* Ukuran bersih satu kotak bilik: tepi di garis tengah dinding dikurangkan T/2; tepi terbuka/pagar kekal */
function bersih([x1,y1,x2,y2]){ const cx=(x1+x2)/2, cy=(y1+y2)/2;
  return [x1+(adaDinding(x1,cy,false)?T/2:0), y1+(adaDinding(cx,y1,true)?T/2:0), x2-(adaDinding(x2,cy,false)?T/2:0), y2-(adaDinding(cx,y2,true)?T/2:0)]; }
function binaDim(){
  const g=new THREE.Group(), V=[], VG=[], C='#c2410c', tk=.09;
  const X=GRID.x, Y=GRID.y, xa=X[0][1], xb=X[X.length-1][1], ya=Y[0][1], yb=Y[Y.length-1][1], off=2.1, h=.06;
  // Grid: garis penuh + gelembung nama, rantai dimensi di luar longkang
  for(const [n,x] of X){ VG.push(x,h,-(ya-off-.5), x,h,-(yb+.9)); g.add(teks(n,P3(x,ya-off-.85,h),{s:1.15,garis:'#1b292d'})); }
  for(const [n,y] of Y){ VG.push(xa-off-.5,h,-y, xb+1.4,h,-y); g.add(teks(n,P3(xa-off-.85,y,h),{s:1.15,garis:'#1b292d'})); }
  for(let i=0;i<X.length-1;i++){ const a=X[i][1], b=X[i+1][1]; dimSeg(V,P3(a,ya-off,h),P3(b,ya-off,h),new THREE.Vector3(0,0,tk)); g.add(teks(fmtMM(b-a),P3((a+b)/2,ya-off+.28,h),{warna:C})); }
  for(let i=0;i<Y.length-1;i++){ const a=Y[i][1], b=Y[i+1][1]; dimSeg(V,P3(xa-off,a,h),P3(xa-off,b,h),new THREE.Vector3(tk,0,0)); g.add(teks(fmtMM(b-a),P3(xa-off+.3,(a+b)/2,h),{warna:C})); }
  dimSeg(V,P3(xa,ya-off-1.25,h),P3(xb,ya-off-1.25,h),new THREE.Vector3(0,0,tk)); g.add(teks(fmtMM(xb-xa)+' (grid '+X[0][0]+'–'+X[X.length-1][0]+')',P3((xa+xb)/2,ya-off-1.0,h),{warna:C}));
  dimSeg(V,P3(xa-off-1.25,ya,h),P3(xa-off-1.25,yb,h),new THREE.Vector3(tk,0,0)); g.add(teks(fmtMM(yb-ya),P3(xa-off-1.0,(ya+yb)/2,h),{warna:C}));
  /* v4: titik setting out dan pepenjuru semakan (M1007) */
  { const [p1,p2]=SETOUT, d=Math.hypot(xb-xa,yb-ya);
    for(const q of SETOUT){ for(let i=0;i<24;i++){ const a=i*Math.PI/12, b=(i+1)*Math.PI/12; V.push(q.x+.2*Math.cos(a),h,-(q.y+.2*Math.sin(a)), q.x+.2*Math.cos(b),h,-(q.y+.2*Math.sin(b))); } }
    g.add(teks('SOP 1',P3(p1.x-.75,p1.y+.75,h),{warna:C})); g.add(teks('SOP 2',P3(p2.x+.75,p2.y+.75,h),{warna:C}));
    V.push(xa,h,-yb, xb,h,-ya, xb,h,-yb, xa,h,-ya); g.add(teks(fmtMM(d),P3(xa+(xb-xa)*.1,yb-(yb-ya)*.1,h+.01),{warna:C})); g.add(teks(fmtMM(d),P3(xa+(xb-xa)*.9,yb-(yb-ya)*.1,h+.01),{warna:C})); }
  // Bilik: ukuran bersih antara muka dinding (mm), dilukis di aras lantai
  for(const rm of ROOMS){ rm.r.forEach((r,i)=>{ const [a,b,c,d]=bersih(r), z=rm.lv+.04; if((c-a)*(d-b)<1.2) return;
      const my=b+(d-b)*(i?.5:.36), mx=a+(c-a)*(i?.5:.3);
      dimSeg(V,P3(a,my,z),P3(c,my,z),new THREE.Vector3(0,0,tk)); g.add(teks(fmtMM(c-a),P3((a+c)/2,my,z),{warna:C,jauh:46}));
      dimSeg(V,P3(mx,b,z),P3(mx,d,z),new THREE.Vector3(tk,0,0)); g.add(teks(fmtMM(d-b),P3(mx,(b+d)/2,z),{warna:C,jauh:46})); }); }
  // Bukaan: jenis, lebar × tinggi, tinggi ambang dari FFL
  for(const [x1,y1,x2,y2,ops] of WALLS){ const horiz=Math.abs(y2-y1)<1e-6, a0=horiz?Math.min(x1,x2):Math.min(y1,y2);
    for(const o of (ops||[])){ const a=a0+o.c, p=horiz?P3(a,y1,FFL+o.sill+o.h+.17):P3(x1,a,FFL+o.sill+o.h+.17);
      g.add(teks(o.type+' '+fmtMM(o.w)+'×'+fmtMM(o.h)+(o.sill?' ↑'+fmtMM(o.sill):''),p,{s:.9,bg:'rgba(27,41,45,.9)',warna:'#ffffff',jauh:17})); } }
  // Aras menegak di bucu bangunan (dari aras tanah)
  const ax=xa-1.1, ay=ya-1.1; let prev=null;
  for(const [n,z] of ARAS){ V.push(ax-.25,z,-ay, ax+.25,z,-ay); if(prev!==null) V.push(ax,prev,-ay, ax,z,-ay); prev=z;
    g.add(teks(n,new THREE.Vector3(ax-.3,z,-ay),{s:.9,warna:C,jauh:60})); }
  g.add(garisan(VG,'#1b292d')); g.children[g.children.length-1].material.opacity=.45; g.add(garisan(V,C));
  return g;
}
function setDim(on){ LK.dim=on; if(on&&!dimG){ dimG=binaDim(); overlay.add(dimG); } if(dimG) dimG.visible=on; segar(); }

/* ================= Pita ukur: ketik dua titik ================= */
const tapeG=new THREE.Group(); overlay.add(tapeG);
const BOLEH_UKUR=()=>[house,roof,site,ceilG,lightG,furn,san,land];
const terpotong=p=>!!LK.sec&&clipPlane.distanceToPoint(p)<0;
function titikDi(cx,cy){
  const r=canvas.getBoundingClientRect(); ndc.set(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1); ray.setFromCamera(ndc,camera);
  const hit=ray.intersectObjects(BOLEH_UKUR(),true).find(h=>h.object.isMesh&&h.face&&visibleChain(h.object)&&!terpotong(h.point)&&!(h.object.material&&h.object.material.alphaTest>0));
  if(!hit) return null;
  // kunci ke bucu terdekat muka yang diketik jika hampir (≤ 120 mm atau 1.2% jarak kamera)
  const P=hit.object.geometry.attributes.position, v=new THREE.Vector3(); let best=hit.point.clone(), bd=Math.max(.12,hit.distance*.012), kunci=false;
  if(!hit.object.isInstancedMesh) for(const i of [hit.face.a,hit.face.b,hit.face.c]){ v.fromBufferAttribute(P,i).applyMatrix4(hit.object.matrixWorld); const d=v.distanceTo(hit.point); if(d<bd){ bd=d; best=v.clone(); kunci=true; } }
  return {p:best,kunci};
}
function lukisPita(){
  while(tapeG.children.length){ const c=tapeG.children.pop(); if(c.geometry) c.geometry.dispose(); if(c.material){ if(c.material.map) c.material.map.dispose(); c.material.dispose(); } }
  const [a,b]=LK.pts;
  for(const q of LK.pts){ const m=new THREE.Mesh(new THREE.SphereGeometry(.035,12,8),new THREE.MeshBasicMaterial({color:'#c2410c',depthTest:false})); m.position.copy(q.p); m.renderOrder=17; tapeG.add(m); }
  if(!a){ setHud('Pita ukur: ketik titik pertama pada model'); return; }
  if(!b){ setHud('Titik 1 ditetapkan'+(a.kunci?' (dikunci ke bucu)':'')+'. Ketik titik kedua.'); return; }
  tapeG.add(garisan([a.p.x,a.p.y,a.p.z,b.p.x,b.p.y,b.p.z],'#c2410c'));
  const d=a.p.distanceTo(b.p), dv=Math.abs(a.p.y-b.p.y);
  tapeG.add(teks(fmtMM(d)+' mm',a.p.clone().add(b.p).multiplyScalar(.5),{s:1.15,bg:'#c2410c',warna:'#ffffff'}));
  /* Komponen ikut paksi pelan: ketik dua dinding bertentangan → Δ pada paksi itu ialah jarak muka ke muka, di mana-mana pun titik diketik */
  setHud('Jarak '+fmtMM(d)+' mm · Δ grid 1→6 '+fmtMM(Math.abs(a.p.x-b.p.x))+' · Δ grid C→A '+fmtMM(Math.abs(a.p.z-b.p.z))+' · Δ tinggi '+fmtMM(dv)+(a.kunci&&b.kunci?' · bucu ke bucu':''));
}
/* Dipanggil oleh onTap (ui.js) sebelum pemilihan objek; pulang true jika ketikan digunakan */
function tapUkur(cx,cy){ if(!LK.tape) return false; const q=titikDi(cx,cy); if(!q) return true;
  if(LK.pts.length>=2) LK.pts=[]; LK.pts.push(q); lukisPita(); return true; }
function setTape(on){ LK.tape=on; LK.pts=[]; lukisPita(); if(!on) setHud(''); if(on) clearSel(); segar(); }

/* ================= Potongan keratan (satah potong global) ================= */
const clipPlane=new THREE.Plane(new THREE.Vector3(0,-1,0),100);
const uPoche={value:0};
/* Muka dalam pepejal yang terpotong (dinding, tiang, plint, papak) diwarna gelap seperti "poché" dalam lukisan keratan */
const POCHE=[M.wall,M.wallIn,M.aksen,M.col,M.plinth,M.side];
for(const m of POCHE){ m.onBeforeCompile=sh=>{ sh.uniforms.uPoche=uPoche;
  sh.fragmentShader='uniform float uPoche;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n\tif(uPoche>0.5&&!gl_FrontFacing) gl_FragColor=vec4(0.16,0.18,0.19,1.0);'); }; m.needsUpdate=true; }
const arasG=new THREE.Group(); overlay.add(arasG);
const JULAT={x:[-1.2,16.6,'x'],y:[-1.2,8.8,'y'],z:[.3,6.6,'aras']};
function setSec(s){
  LK.sec=s; renderer.clippingPlanes=s?[clipPlane]:[]; uPoche.value=s?1:0;
  for(const m of POCHE){ m.side=s?THREE.DoubleSide:THREE.FrontSide; m.needsUpdate=true; }
  while(arasG.children.length) arasG.children.pop();
  if(s){
    if(s.paksi==='x') clipPlane.set(new THREE.Vector3(s.arah,0,0),-s.arah*s.v);
    else if(s.paksi==='y') clipPlane.set(new THREE.Vector3(0,0,-s.arah),-s.arah*s.v);
    else clipPlane.set(new THREE.Vector3(0,-1,0),s.v);
    if(s.paksi!=='z'){ // garis aras pada satah potong
      const V=[], e=1.4, a=s.paksi==='x'?GRID.y[0][1]-e:GRID.x[0][1]-e, b=s.paksi==='x'?GRID.y[GRID.y.length-1][1]+e+.6:GRID.x[GRID.x.length-1][1]+e+1.4;
      for(const [n,z] of ARAS){ const p=s.paksi==='x'?[P3(s.v,a,z),P3(s.v,b,z)]:[P3(a,s.v,z),P3(b,s.v,z)];
        V.push(p[0].x,p[0].y,p[0].z,p[1].x,p[1].y,p[1].z); const awal=arasG.children.length%2===0, songsang=s.paksi==='y'?s.arah<0:s.arah>0, sp=teks(n,p[0].clone().lerp(p[1],awal?.05:.95),{s:.85,warna:'#c2410c',jauh:400}); sp.center.set(awal!==songsang?0:1,-.15); /* label berselang kiri/kanan di hujung garis, di luar bangunan */ arasG.add(sp); }
      const l=garisan(V,'#c2410c'); l.material.opacity=.55; arasG.add(l);
    }
  }
  const rg=$('secPos'), j=JULAT[s?s.paksi:'x']; rg.disabled=!s; $('secTegak').disabled=!s;
  if(s){ rg.min=j[0]; rg.max=j[1]; rg.value=s.v; $('secT').textContent=(s.n?s.n+' · ':'')+j[2]+' = '+s.v.toFixed(3)+' m'+(s.paksi==='z'?' dari tanah ('+fmtMM(s.v-FFL)+' mm dari FFL)':''); }
  else $('secT').textContent='tiada';
  document.querySelectorAll('#secBtns .btn').forEach(b=>b.setAttribute('aria-pressed',(s?s.id:'')===b.dataset.sec?'true':'false'));
  if(s){ if(S.cut){ S.cut=false; buildWalls(PLATE); } S.roof=true; S.ceil=true; clearSel(); sync(); }
  segar();
}
/* Kamera tegak lurus satah potong, jauh dengan medan pandang sempit (hampir ortografik seperti lukisan keratan) */
function pandangTegak(){ const s=LK.sec; if(!s) return;
  if(s.paksi==='z'){ goView('atas'); S.roof=true; sync(); return; }
  if(S.walk) stopWalk(true); S.room=null; $('tour').value='';
  const fov=15, vt=Math.tan(fov*Math.PI/360), W=(s.paksi==='x'?10.5:18.5), H=8.2, D=Math.max(W/(2*vt*camera.aspect),H/(2*vt))*1.08;
  const mid=s.paksi==='x'?3.9:7.6, t=s.paksi==='x'?P3(s.v,mid,2.7):P3(mid,s.v,2.7), p=s.paksi==='x'?P3(s.v-s.arah*D,mid,2.7):P3(mid,s.v-s.arah*D,2.7);
  controls.minDistance=2; controls.maxDistance=600; controls.maxPolarAngle=Math.PI-0.05;
  document.querySelectorAll('.view').forEach(b=>b.setAttribute('aria-pressed','false'));
  fly(p,t,fov);
}

/* Bilik (lembaran bilik air & butiran): dinding dipotong pada 1.6 m, bumbung & siling disembunyikan, dipandang serong dari atas */
function pandangBilik(id){ const rm=ROOMS.find(r=>r.id===id); if(!rm) return;
  if(S.walk) stopWalk(true); S.room=id; $('tour').value=id; S.cut=true; buildWalls(1.6); S.roof=false; S.ceil=false; /* S.room menyembunyikan label bilik */
  const [x1,y1,x2,y2]=rm.full||rm.r[0], cx=(x1+x2)/2, cy=(y1+y2)/2, r=Math.max(x2-x1,y2-y1,1.8);
  controls.minDistance=.3; controls.maxDistance=90; controls.maxPolarAngle=Math.PI-0.1;
  document.querySelectorAll('.view').forEach(b=>b.setAttribute('aria-pressed','false'));
  const dx=7.5-cx, dy=3.9-cy, dl=Math.hypot(dx,dy)||1; // dipandang dari arah tengah rumah, supaya dinding luar bilik menghadap kamera
  fly(P3(cx+dx/dl*1.25*r,cy+dy/dl*1.25*r,FFL+1+1.6*r),P3(cx,cy,FFL+.8),50);
}
/* Elevation: kamera jauh dengan medan pandang sempit, dari sisi yang dinamakan ('x+' = dari sisi grid 6/7 memandang ke grid 1) */
function pandangElev(a){
  if(S.walk) stopWalk(true); S.room=null; $('tour').value=''; S.roof=true;
  const sx=a[0]==='x', sg=a[1]==='+'?1:-1, fov=15, vt=Math.tan(fov*Math.PI/360), W=sx?12.5:21, H=8.6, D=Math.max(W/(2*vt*camera.aspect),H/(2*vt))*1.08+10;
  const t=P3(7.9,3.9,2.9), p=sx?P3(7.9+sg*D,3.9,2.9):P3(7.9,3.9+sg*D,2.9);
  controls.minDistance=2; controls.maxDistance=600; controls.maxPolarAngle=Math.PI-0.05;
  document.querySelectorAll('.view').forEach(b=>b.setAttribute('aria-pressed','false'));
  fly(p,t,fov);
}

/* ================= Navigator lembaran ================= */
/* Rujukan dalam INFO.ref (cth. 'D1001–D1004 · M1003') → set nombor lukisan */
function refSet(ref){ const out=new Set(), s=String(ref||'');
  s.replace(/([MD])(\d{4})\s*[–-]\s*(?:[MD])?(\d{4})/g,(m,h,a,b)=>{ for(let k=+a;k<=+b&&k<+a+20;k++) out.add(h+String(k).padStart(4,'0')); return m; });
  s.replace(/[MD]\d{4}/g,m=>{ out.add(m); return m; }); return out; }
const infoOf=o=>o.userData.room?roomInfo(o.userData.room):(typeof o.userData.info==='string'?INFO[o.userData.info]:o.userData.info);
const sorotG=new THREE.Group(); overlay.add(sorotG);
function itemLembaran(no){ const by=new Map();
  const L=LEMBARAN.find(l=>l.no===no), ruj=L&&L.ruj||no;
  for(const o of pick){ if(!o.parent) continue; const inf=infoOf(o); if(!inf||!refSet(inf.ref).has(ruj)) continue;
    if(!by.has(inf.t)) by.set(inf.t,{inf,objs:[]}); by.get(inf.t).objs.push(o); }
  return [...by.values()].sort((a,b)=>a.inf.t.localeCompare(b.inf.t,'ms')); }
function pilihLembaran(no){
  LK.sheet=no; LK.kitar={}; const L=LEMBARAN.find(l=>l.no===no), box=$('shItems'); box.innerHTML='';
  while(sorotG.children.length){ const c=sorotG.children.pop(); c.geometry.dispose(); c.material.dispose(); }
  $('shBaca').textContent=L?L.baca:'Pilih satu lembaran untuk melihat apa yang ditunjukkan dan di mana ia berada dalam model.';
  $('shMeta').textContent=L?'Halaman PDF '+L.hlm+(L.skala?' · skala '+L.skala:''):'';
  if(!L){ segar(); return; }
  if(LK.sec&&!L.sec) setSec(null);
  clearSel(); if(S.room){ S.room=null; $('tour').value=''; }
  if(S.cut){ S.cut=false; buildWalls(PLATE); }
  Object.assign(S,L.lapis||{}); if(L.view&&VIEWS[L.view]){ const r=S.roof; goView(L.view); if(L.lapis&&'roof' in L.lapis){ S.roof=L.lapis.roof; } else S.roof=r; }
  if(!!L.dim!==LK.dim) setDim(!!L.dim);
  if(L.sec){ const k=KERATAN.find(q=>q.id===L.sec); if(k){ setSec(Object.assign({},k)); pandangTegak(); } }
  if(L.bilik) pandangBilik(L.bilik);
  if(L.elev) pandangElev(L.elev);
  sync();
  const items=itemLembaran(no), V=[], bb=new THREE.Box3(), sz=new THREE.Vector3();
  for(const it of items){
    const b=document.createElement('button'); b.type='button'; b.className='chip item'; b.textContent=it.inf.t+(it.objs.length>1?' × '+it.objs.length:'');
    b.addEventListener('click',()=>keItem(it)); box.appendChild(b);
    if(L.sec||L.elev) continue; // keratan & elevation: tanpa kotak sorotan supaya lukisan kekal bersih
    for(const o of it.objs){ bb.copy(kotakDunia(o)); if(bb.isEmpty()) continue; bb.getSize(sz); if(Math.max(sz.x,sz.z)>12) continue; // unsur seluruh bangunan: tidak dikotakkan
      const a=bb.min, c=bb.max, K=[[a.x,a.y,a.z],[c.x,a.y,a.z],[c.x,a.y,c.z],[a.x,a.y,c.z],[a.x,c.y,a.z],[c.x,c.y,a.z],[c.x,c.y,c.z],[a.x,c.y,c.z]];
      for(const [i,j] of [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]) V.push(...K[i],...K[j]); } }
  if(V.length) sorotG.add(garisan(V,selColor()));
  if(!items.length){ const p=document.createElement('p'); p.className='note'; p.textContent=L.tiada||'Lembaran ini memberi maklumat sahaja (jadual, nota atau butiran); tiada objek khusus untuk diserlahkan.'; box.appendChild(p); }
  segar();
}
/* Terbang ke satu item (ketik berulang untuk item seterusnya daripada jenis yang sama) dan papar maklumatnya */
function keItem(it){ const k=it.inf.t, i=(LK.kitar[k]||0)%it.objs.length; LK.kitar[k]=i+1; const o=it.objs[i];
  const bb=kotakDunia(o); if(bb.isEmpty()) return; const c=bb.getCenter(new THREE.Vector3()), r=Math.min(14,Math.max(1.6,bb.getSize(new THREE.Vector3()).length()*1.5));
  if(S.walk) stopWalk(true);
  const d=camera.position.clone().sub(controls.target); d.y=Math.max(d.y,d.length()*.45); d.normalize();
  controls.minDistance=.3; controls.maxDistance=90; controls.maxPolarAngle=Math.PI-0.1; fly(c.clone().addScaledVector(d,r),c,camera.fov);
  if(selBox){ scene.remove(selBox); selBox.geometry.dispose(); } selBox=kotakPilih(o); scene.add(selBox);
  showInfo(denganButir(it.inf,o));
}

/* ================= Kawalan ================= */
function segar(){
  $('cDim').setAttribute('aria-pressed',LK.dim?'true':'false'); $('cTape').setAttribute('aria-pressed',LK.tape?'true':'false');
  $('shClr').hidden=!LK.sheet; $('sheet').value=LK.sheet;
}
(function(){
  const sel=$('sheet'); let grp=null, og=null;
  for(const L of LEMBARAN){ const k=L.no[0]==='M'?'Lukisan utama (M)':'Butiran (D'+L.no[1]+'…) · '+(KUMPULAN[L.no.slice(0,2)]||'');
    if(k!==grp){ grp=k; og=document.createElement('optgroup'); og.label=k; sel.appendChild(og); }
    const o=document.createElement('option'); o.value=L.no; o.textContent=L.no+' · '+L.t; og.appendChild(o); }
  sel.addEventListener('change',()=>pilihLembaran(sel.value));
  $('shClr').addEventListener('click',()=>pilihLembaran(''));
  const sb=$('secBtns'), tambah=(id,n,f)=>{ const b=document.createElement('button'); b.type='button'; b.className='btn'; b.dataset.sec=id; b.textContent=n; b.setAttribute('aria-pressed','false'); b.addEventListener('click',f); sb.appendChild(b); };
  tambah('', 'Tiada', ()=>setSec(null));
  for(const k of KERATAN) tambah(k.id,k.n,()=>{ setSec(Object.assign({},k)); pandangTegak(); });
  $('secPos').addEventListener('input',e=>{ if(!LK.sec) return; const s=Object.assign({},LK.sec,{v:parseFloat(e.target.value),id:'',n:''}); setSec(s); });
  $('secTegak').addEventListener('click',pandangTegak);
  $('cDim').addEventListener('click',()=>setDim(!LK.dim));
  $('cTape').addEventListener('click',()=>setTape(!LK.tape));
  /* label jauh disembunyikan supaya paparan tidak sesak */
  const v=new THREE.Vector3();
  TICK.push(()=>{ const k=2*Math.tan(camera.fov*Math.PI/360)/window.innerHeight;
    for(const grp of [dimG,arasG,tapeG]){ if(!grp||!grp.visible) continue;
      for(const sp of grp.children){ if(!sp.isSprite) continue; const h=sp.userData.px*k; sp.scale.set(h*sp.userData.asp,h,1);
        sp.visible=sp.userData.jauh>=1e8||v.copy(sp.position).distanceTo(camera.position)<sp.userData.jauh; } } });
  pilihLembaran(''); setSec(null);
})();
