// Senarai model perabot Blender daripada PERABOT/PJENIS (v2/js/data.js) → JSON untuk bina.py
// Guna: node v2/alat/perabot/senarai.js > senarai.json
'use strict';
const fs=require('fs'), path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','..','js','data.js'),'utf8')+';module.exports={PERABOT,PJENIS};';
const m=new module.constructor(); m._compile(src,'data.js'); const {PERABOT,PJENIS}=m.exports;
const FACE={'x+':0,'x-':180,'y+':90,'y-':-90};
const mm=v=>Math.round(v*1000);
// Sama seperti model.js: D = dalam (paksi hadapan), W = lebar
function DW(e){ const [x1,y1,x2,y2]=e.b, f=typeof e.f==='number'?e.f:FACE[e.f||'x+'], lurus=f%90===0, sx=Math.abs(Math.cos(f*Math.PI/180))>.5;
  return !lurus||sx?[x2-x1,y2-y1]:[y2-y1,x2-x1]; }
// Pembahagi laci dalam paksi z tempatan (z = +x pelan bagi 'y+')
function bahagiZ(e){ const [x1,,x2]=e.b, cx=(x1+x2)/2; return e.bahagi[0]-cx; }
// Satu model bagi setiap e.glb (saiz wakil = entri pertama; entri lain berbeza ≤10 mm dan diskalakan tepat dalam model.js)
const out={};
for(const e of PERABOT){ if(!e.glb) continue; const [D,W]=DW(e);
  if(!out[e.glb]) out[e.glb]={id:e.glb,j:e.j,D,W,H:PJENIS[e.j].h,bahagi:e.bahagi?bahagiZ(e):null,b:e.b,f:e.f,n:0};
  out[e.glb].n++; }
if(require.main===module) console.log(JSON.stringify(Object.values(out),null,1));
module.exports={DW};
