/* Banglo Azim 3D v3 — galeri render Blender Cycles (imej dalam folder render/, senarai RENDERS dalam data.js) */
'use strict';

const GAL={i:0, built:false, x0:null};
function setSheetH(){ const h=document.querySelector('.sheet').getBoundingClientRect().height; document.documentElement.style.setProperty('--sheet-h',Math.round(h)+'px'); }
function openMode(m){
  if(m!=='3d'&&S.walk) stopWalk(true);
  $('galeri').hidden=m!=='galeri'; S.pause=m!=='3d'; document.body.classList.toggle('overlay',m!=='3d');
  document.querySelectorAll('.mode').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m?'true':'false'));
  setSheetH();
  if(m==='galeri'){ buildGal(); showGal(GAL.i); }
}
document.querySelectorAll('.mode').forEach(b=>b.addEventListener('click',()=>openMode(b.dataset.mode)));
if(!RENDERS.length) document.querySelector('.modes').hidden=true; // tiada render: sembunyikan butang galeri
window.addEventListener('resize',setSheetH);
function buildGal(){
  if(GAL.built) return; GAL.built=true;
  RENDERS.forEach((r,i)=>{ const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label',r.t);
    const im=document.createElement('img'); im.src='render/kecil/'+r.f+'.jpg'; im.alt=''; im.loading='lazy'; b.appendChild(im);
    b.addEventListener('click',()=>showGal(i)); $('gThumbs').appendChild(b); });
}
function showGal(i){
  const n=RENDERS.length; GAL.i=(i+n)%n; const r=RENDERS[GAL.i];
  $('gImg').src='render/'+r.f+'.jpg'; $('gImg').alt=r.t; $('gT').textContent=r.t;
  $('gMeta').textContent='Render Cycles · '+r.m; $('gCount').textContent=(GAL.i+1)+' / '+n;
  $('gThumbs').querySelectorAll('button').forEach((b,j)=>{ b.setAttribute('aria-current',j===GAL.i?'true':'false'); if(j===GAL.i) b.scrollIntoView({block:'nearest',inline:'center'}); });
  const nx=new Image(); nx.src='render/'+RENDERS[(GAL.i+1)%n].f+'.jpg'; // pramuat gambar seterusnya
}
$('gPrev').addEventListener('click',()=>showGal(GAL.i-1));
$('gNext').addEventListener('click',()=>showGal(GAL.i+1));
$('gStage').addEventListener('pointerdown',e=>{ GAL.x0=e.clientX; });
$('gStage').addEventListener('pointerup',e=>{ if(GAL.x0===null) return; const dx=e.clientX-GAL.x0; GAL.x0=null; if(Math.abs(dx)>45) showGal(GAL.i+(dx<0?1:-1)); });
window.addEventListener('keydown',e=>{ if($('galeri').hidden) return;
  if(e.key==='ArrowRight') showGal(GAL.i+1); if(e.key==='ArrowLeft') showGal(GAL.i-1); if(e.key==='Escape') openMode('3d'); });
setSheetH();
