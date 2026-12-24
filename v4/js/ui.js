/* Banglo Azim 3D v4 — keadaan, kawalan, waktu matahari, maklumat objek, gelung animasi */
'use strict';

/* ================= Keadaan & lapisan ================= */
const S={pause:false,roof:true,cut:false,ceil:true,light:true,furn:true,glb:true,san:true,label:true,land:true,lot:true,room:null,walk:false};
buildWalls(PLATE);
function sync(){
  roof.visible=S.roof; ceilG.visible=S.ceil; lightG.visible=acG.visible=S.light; furn.visible=S.furn; san.visible=S.san; ksG.visible=!S.furn; // sinki kontrak KS (M1002) menggantikan kabinet M1004 apabila Perabot dimatikan
  land.visible=S.land; lotG.visible=S.lot; setGLB(S.glb);
  labels.visible=S.label && !S.roof && !S.room && !S.walk;
  document.querySelectorAll('[data-layer]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.layer]?'true':'false'));
}
document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.layer; S[k]=!S[k];
  if(k==='cut'){ buildWalls(S.cut?1.6:PLATE); if(S.cut) S.roof=false; clearSel(); }
  if(k==='roof'&&S.roof&&S.cut){ S.cut=false; buildWalls(PLATE); }
  sync();
}));

/* Tab & lipat panel (telefon: dilipat secara lalai, dilipat semula bila skrin diseret) */
const tabs=[['tb-p','tab-p'],['tb-l','tab-l'],['tb-j','tab-j'],['tb-b','tab-b'],['tb-d','tab-d']];
const isMin=()=>document.body.classList.contains('panel-min');
function setMin(v){ document.body.classList.toggle('panel-min',v); const t=$('panelTog'); t.setAttribute('aria-expanded',v?'false':'true'); t.setAttribute('aria-label',v?'Buka panel':'Kecilkan panel'); }
tabs.forEach(([b,p])=>$(b).addEventListener('click',()=>{
  if($(b).getAttribute('aria-selected')==='true'&&!isMin()){ setMin(true); return; }
  tabs.forEach(([b2,p2])=>{ $(b2).setAttribute('aria-selected',b2===b?'true':'false'); $(p2).hidden=p2!==p; }); document.body.dataset.tab=p; setMin(false); }));
document.body.dataset.tab='tab-p';
$('panelTog').addEventListener('click',()=>setMin(!isMin()));
const narrow=()=>window.innerWidth<=600;
if(narrow()) setMin(true);
canvas.addEventListener('pointerdown',()=>{ if(narrow()&&!S.walk&&!isMin()&&!(typeof LK!=='undefined'&&LK.tape)) setMin(true); });

/* ================= Waktu matahari ================= */
const masa=$('masa');
function fmtJam(h){ const hh=Math.floor(h+1e-6), mm=Math.round((h-hh)*60), h12=((hh+11)%12)+1;
  const bhg=hh<12?'pagi':(hh<14?'tengah hari':(hh<19?'petang':'malam'));
  return h12+':'+String(mm).padStart(2,'0')+' '+bhg; }
function onMasa(){ const h=parseFloat(masa.value); setSunTime(h); $('masaT').textContent=fmtJam(h)+' · '+(SUNST.alt>0?'matahari '+Math.round(SUNST.alt)+'°':(h<12?'sebelum matahari terbit':'selepas matahari terbenam')); }
masa.addEventListener('input',onMasa);

/* ================= Pandangan & lawatan bilik ================= */
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const VIEWS={'3d':{p:[CX+15,11,CZ+20],t:[CX+1,1.6,CZ],roof:true},'atas':{p:[CX,34,CZ+0.01],t:[CX,0.5,CZ],roof:false},'depan':{p:[CX+24,2.4,CZ-9],t:[CX+4,2.4,CZ-1.5],roof:true}};
let tween=null;
function fly(p,t,fov){ if(reduce){ camera.position.copy(p); controls.target.copy(t); camera.fov=fov; camera.updateProjectionMatrix(); controls.update(); return; }
  tween={p0:camera.position.clone(),t0:controls.target.clone(),f0:camera.fov,p1:p,t1:t,f1:fov,s:performance.now(),d:900}; }
function scaleF(){ return camera.aspect<0.6?1.75:(camera.aspect<0.85?1.5:(camera.aspect<1.2?1.2:1)); }
function viewFov(name){ const base=name==='depan'?34:38; return camera.aspect<0.7?base+16:(camera.aspect<1?base+8:base); }
function tgt(v){ return new THREE.Vector3(...v.t); }
function goView(name){
  if(S.walk) stopWalk(true);
  S.room=null; $('tour').value=''; controls.minDistance=4; controls.maxDistance=90; controls.maxPolarAngle=1.52;
  document.querySelectorAll('.view').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===name?'true':'false'));
  const v=VIEWS[name], t=tgt(v), p=new THREE.Vector3(...v.p).sub(t).multiplyScalar(scaleF()).add(t);
  if(!S.cut) S.roof=v.roof;
  fly(p,t,viewFov(name)); sync();
}
function goRoom(id){
  const rm=ROOMS.find(r=>r.id===id); if(!rm) return;
  if(S.walk) stopWalk(true);
  S.room=id; if(S.cut){ S.cut=false; buildWalls(PLATE); }
  document.querySelectorAll('.view').forEach(b=>b.setAttribute('aria-pressed','false'));
  const [x1,y1,x2,y2]=rm.full, cx=(x1+x2)/2, cy=(y1+y2)/2;
  const ey=rm.cam?rm.cam[1]:((y1>=3.9-1e-6)? y1+.45 : y2-.45), ex=rm.cam?rm.cam[0]:x1+.45; // cam: titik pandang khas (Bilik 1: elak almari di laluan masuk)
  const t=new THREE.Vector3(cx,FFL+1.05,-cy), p=new THREE.Vector3(ex,FFL+1.62,-ey);
  if(rm.id==='balkoni'){ t.set(cx,FFL+1.0,-cy); p.set(cx,FFL+1.6,-6.0); }
  controls.minDistance=0.05; controls.maxDistance=12; controls.maxPolarAngle=Math.PI-0.1;
  fly(p,t,62); sync(); showInfo(roomInfo(rm));
}
document.querySelectorAll('.view').forEach(b=>b.addEventListener('click',()=>{ if(b.dataset.view==='jalan') startWalk(); else goView(b.dataset.view); }));
const tourSel=$('tour');
ROOMS.forEach(rm=>{ const o=document.createElement('option'); o.value=rm.id; o.textContent=rm.n+' · '+rm.a+' m²'; tourSel.appendChild(o); });
tourSel.addEventListener('change',()=>{ if(tourSel.value) goRoom(tourSel.value); });

/* ================= Maklumat objek (ketik) ================= */
function roomInfo(rm){ const f=FIN[rm.f];
  return {t:rm.n,ref:'M1003 · D1001 · D1005 · D1006 · D4002',rows:[['Luas',rm.a+' m²'],['Lantai',f.nama+' — '+f.kod+(rm.f!==rm.f0?' (pilihan anda, bukan lukisan)':'')],
    ['Siling',rm.c?INFO[rm.c].rows[0][1]:'Tiada (terbuka)'],['Tinggi siling',rm.c? (rm.ch===CEILW?'2400 mm dari lantai bilik air (FFL + 2350)':'2850 mm dari FFL'):'—'],
    ['Aras lantai',rm.lv<.5?'50 mm di bawah FFL (kawasan basah / luar)':'FFL +500 mm dari aras tanah']]}; }
function showInfo(inf){
  $('infoT').textContent=inf.t; $('infoRef').textContent='Rujukan · '+inf.ref;
  $('infoRows').innerHTML=''; for(const [k,v] of inf.rows){ const dt=document.createElement('dt'), dd=document.createElement('dd'); dt.textContent=k; dd.textContent=v; if(k==='Menunggu arkitek') dt.className=dd.className='tunggu'; $('infoRows').append(dt,dd); }
  $('info').hidden=false;
}
let selBox=null;
/* Butiran khusus satu objek (model kipas, bilangan gang, lokasi pagar): baris pertama kad maklumat */
function denganButir(inf,o){ const b=o&&o.userData.butir; return b?Object.assign({},inf,{rows:[['Item ini',b]].concat(inf.rows)}):inf; }
function clearSel(){ if(selBox){ scene.remove(selBox); selBox.geometry.dispose(); selBox=null; } $('info').hidden=true; }
$('infoX').addEventListener('click',clearSel);
function selColor(){ return new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--sel').trim()||'#e3a21a'); }
/* Kotak sempadan dunia yang mengambil kira setiap salinan InstancedMesh (bar pagar); Box3.setFromObject hanya melihat geometri asal di titik asal */
function kotakDunia(o){ const bb=new THREE.Box3(), t=new THREE.Box3(), m=new THREE.Matrix4(); o.updateWorldMatrix(true,true);
  o.traverse(c=>{ if(!c.geometry||c.isSprite) return; if(!c.geometry.boundingBox) c.geometry.computeBoundingBox();
    if(c.isInstancedMesh){ for(let i=0;i<c.count;i++){ c.getMatrixAt(i,m); m.premultiply(c.matrixWorld); bb.union(t.copy(c.geometry.boundingBox).applyMatrix4(m)); } }
    else bb.union(t.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld)); });
  return bb; }
function kotakPilih(o){ const h=new THREE.Box3Helper(kotakDunia(o),selColor()); h.material.depthTest=false; h.renderOrder=20; return h; }
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
function visibleChain(o){ while(o){ if(!o.visible) return false; o=o.parent; } return true; }
function onTap(cx,cy){
  if(typeof tapUkur==='function'&&tapUkur(cx,cy)) return; // pita ukur (lukisan.js)
  const r=canvas.getBoundingClientRect(); ndc.set(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1);
  ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects(pick,true).filter(h=>visibleChain(h.object)&&!(h.object.material&&h.object.material.alphaTest>0)&&!h.object.userData.matAsal); /* matAsal = dipudarkan oleh paparan jenis kerja (kontraktor.js) */
  if(!hits.length){ clearSel(); return; }
  let o=hits[0].object, target=null, inf=null;
  while(o){ if(o.userData.room){ target=o; inf=roomInfo(o.userData.room); break; } if(o.userData.info){ target=o; const v=o.userData.info; inf=typeof v==='string'?INFO[v]:v; break; } o=o.parent; }
  if(!inf){ clearSel(); return; }
  if(selBox){ scene.remove(selBox); selBox.geometry.dispose(); }
  selBox=kotakPilih(target===wallGroup||target.userData.info==='LOT'?hits[0].object:target); scene.add(selBox);
  showInfo(denganButir(inf,target));
  if(target.userData.room){ $('floorRoom').value=target.userData.room.id; renderFloorSw(); }
}
let down=null;
canvas.addEventListener('pointerdown',e=>{ down={x:e.clientX,y:e.clientY,t:performance.now()}; });
canvas.addEventListener('pointerup',e=>{ if(!down) return; const d=Math.hypot(e.clientX-down.x,e.clientY-down.y), dt=performance.now()-down.t; down=null; if(d<7&&dt<500) onTap(e.clientX,e.clientY); });

/* ================= Kemasan & warna ================= */
/* Pilihan pertama setiap senarai = warna lukisan D1007 (DEC2026); pilihan lain hanya untuk perbandingan */
const OPTS={
  roof:{mat:roofMat,extra:[capMat],list:[['EC04A Ebony (D1007)','#454846'],['Merah bata','#93402f'],['Coklat koko','#5e4234'],['Biru kelabu','#4b5b70']]},
  wall:{mat:M.wall,extra:[M.wallIn,M.aksen],list:[['EC01 Quartz (D1007)','#e6e1d5'],['Putih gading','#f2f0eb'],['Kelabu muda','#d8dad7'],['Krim','#efe3c8']]},
  frame:{mat:M.frame,extra:[M.louvre,M.rail],list:[['EC06 hitam matte (D1007)','#27292a'],['Kelabu','#7b8185'],['Putih','#eceeee'],['Champagne','#b49e76']]},
  door:{mat:M.door,list:[['EC05B jati semula jadi (D1007)','#96704f'],['Walnut','#5a3a25'],['Oak cerah','#b98a5a'],['Putih','#ece8e1']]}
};
const choice={roof:0,wall:0,frame:0,door:0};
function applyOpt(k,i){ choice[k]=i; const o=OPTS[k], c=o.list[i][1]; o.mat.color.set(c).convertSRGBToLinear(); (o.extra||[]).forEach(m=>m.color.set(c).convertSRGBToLinear());
  $('n-'+k).textContent=o.list[i][0]; document.querySelectorAll('#sw-'+k+' .sw').forEach((b,j)=>b.setAttribute('aria-pressed',j===i?'true':'false')); }
for(const k in OPTS){ const box=$('sw-'+k);
  OPTS[k].list.forEach(([nm,c],i)=>{ const b=document.createElement('button'); b.type='button'; b.className='sw'; b.style.background=c; b.title=nm; b.setAttribute('aria-label',nm); b.addEventListener('click',()=>applyOpt(k,i)); box.appendChild(b); });
  applyOpt(k,0); }
const floorSel=$('floorRoom');
ROOMS.forEach(rm=>{ const o=document.createElement('option'); o.value=rm.id; o.textContent=rm.n; floorSel.appendChild(o); });
floorSel.value='tamu';
function renderFloorSw(){
  const rm=ROOMS.find(r=>r.id===floorSel.value), box=$('sw-floor'); box.innerHTML='';
  Object.keys(FIN).forEach(k=>{ const f=FIN[k], b=document.createElement('button'); b.type='button'; b.className='sw'; b.style.backgroundImage=`url(${f.tex.userData.url})`;
    b.title=f.nama; b.setAttribute('aria-label',f.nama); b.setAttribute('aria-pressed',rm.f===k?'true':'false');
    b.addEventListener('click',()=>{ setFloor(rm,k); renderFloorSw(); if(!$('info').hidden && $('infoT').textContent===rm.n) showInfo(roomInfo(rm)); }); box.appendChild(b); });
  const f=FIN[rm.f]; $('n-floor').textContent=f.nama+' · '+f.kod+(rm.f===rm.f0?' (ikut lukisan)':' (ditukar)');
}
floorSel.addEventListener('change',renderFloorSw); renderFloorSw();
/* Kembali ke kemasan lukisan: warna D1007 + lantai D1001 */
function resetFin(){ for(const k in OPTS) applyOpt(k,0); ROOMS.forEach(rm=>{ if(rm.f!==rm.f0) setFloor(rm,rm.f0); }); renderFloorSw(); }
$('resetFin').addEventListener('click',resetFin);
/* Senarai warna luar D1007 */
(function(){ const dl=$('warnaInfo');
  for(const [kod,el,nm,c] of WARNA){ const dt=document.createElement('dt'), dd=document.createElement('dd'), s=document.createElement('span');
    dt.textContent=kod+' · '+el; s.className='sw-dot'; s.style.background=c; dd.append(s,document.createTextNode(nm+' · '+c.toUpperCase())); dl.append(dt,dd); } })();

/* ================= Tema, saiz, gelung ================= */
function applyTheme(){ if(selBox) selBox.material.color.copy(selColor()); }
try{ window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme); }catch(e){}
new MutationObserver(applyTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
function resize(){ const w=window.innerWidth, h=window.innerHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); measureOff(); applyOff(true); }
/* Pusat pandangan dialih ke ruang yang tidak dilindungi panel dan tajuk (bila panel selebar skrin) */
let viewOff=0, viewOffT=0, offDone=-1;
function measureOff(){
  const c=document.querySelector('.card').getBoundingClientRect(), sh=document.querySelector('.sheet').getBoundingClientRect(), H=window.innerHeight;
  if(S.walk||c.height===0||c.width<window.innerWidth*.7){ viewOffT=0; return; }
  viewOffT=Math.max(0,H/2-((sh.height?sh.bottom:0)+Math.min(H,c.top))/2);
}
function applyOff(force){ if(!force&&Math.abs(viewOff-offDone)<.25) return; offDone=viewOff; const W=window.innerWidth, H=window.innerHeight;
  if(viewOff<.5) camera.clearViewOffset(); else camera.setViewOffset(W,H,0,viewOff,W,H); }
try{ new ResizeObserver(measureOff).observe(document.querySelector('.card')); }catch(e){}
window.addEventListener('resize',resize); resize();
{ const v=VIEWS['3d'], t=tgt(v); camera.position.copy(new THREE.Vector3(...v.p).sub(t).multiplyScalar(scaleF()).add(t)); controls.target.copy(t); camera.fov=viewFov('3d'); camera.updateProjectionMatrix(); }
onMasa(); updateEnv(); sync();
const TICK=[];
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let last=performance.now();
renderer.setAnimationLoop(()=>{
  const now=performance.now(), dt=Math.min(.1,(now-last)/1000); last=now;
  if(S.pause) return; // galeri dibuka
  if(tween){ const k=Math.min(1,(now-tween.s)/tween.d), e=ease(k);
    camera.position.lerpVectors(tween.p0,tween.p1,e); controls.target.lerpVectors(tween.t0,tween.t1,e);
    camera.fov=tween.f0+(tween.f1-tween.f0)*e; camera.updateProjectionMatrix(); if(k>=1) tween=null; }
  if(!reduce && S.light) for(const f of fans) f.rotation.y+=0.03;
  for(const fn of TICK) fn(dt);
  if(!S.walk) controls.update();
  viewOff=Math.abs(viewOffT-viewOff)<.5?viewOffT:viewOff+(viewOffT-viewOff)*Math.min(1,dt*8); applyOff();
  sky.position.copy(camera.position);
  renderer.render(scene,camera);
});
