/* Banglo Azim 3D v4 — binaan model 3D (set lukisan tender DEC2026) */
'use strict';

for(const k in FIN) FIN[k].tex=makeTex(FIN[k]);
/* Jubin dinding bilik air: Travertine disusun lurus (mendatar), Kit Kat Deep Brown (D1001) */
const WFIN={
  trav:{tex:makeTex({base:'#e9dcbf',grout:'#b8a985',speck:true,band:true,seed:31}), pw:1.2, ph:.6},
  kit:{tex:makeTex({kind:'kitkat',base:'#4a2820',grout:'#b9a48f',seed:37}), pw:.6, ph:.6}
};
M.tileW=new THREE.MeshStandardMaterial({map:WFIN.trav.tex,roughness:.35,side:THREE.DoubleSide});
M.kitkat=new THREE.MeshStandardMaterial({map:WFIN.kit.tex,roughness:.15,envMapIntensity:1.3,side:THREE.DoubleSide});

/* ================= Pembantu geometri ================= */
const pick=[];
const house=new THREE.Group(); scene.add(house);
function boxPlan(x1,y1,x2,y2,z1,z2,mat,g,shadow=true){
  const m=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x2-x1),z2-z1,Math.abs(y2-y1)),mat);
  m.position.set((x1+x2)/2,(z1+z2)/2,-(y1+y2)/2); m.castShadow=m.receiveShadow=shadow; g.add(m); return m;
}
function bx(g,w,h,d,mat,x,y,z){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; g.add(m); return m; }
function cyl(g,rt,rb,h,mat,x,y,z,seg=20){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat); m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; g.add(m); return m; }
const FACE={'x+':0,'x-':Math.PI,'y+':Math.PI/2,'y-':-Math.PI/2};
function item(parent,px,py,lv,face,info){ const g=new THREE.Group(); g.position.set(px,lv,-py); g.rotation.y=FACE[face||'x+']; g.userData.info=info; parent.add(g); pick.push(g); return g; }
function tagged(parent,info){ const g=new THREE.Group(); g.userData.info=info; parent.add(g); pick.push(g); return g; }
/* Segi empat bebas: titik [x,aras,y pelan] + uv, dua muka */
function quad(g,pts,uvs,mat,shadow=true){
  const geo=new THREE.BufferGeometry(), pos=[], uv=[];
  for(const i of [0,1,2,0,2,3]){ const p=pts[i]; pos.push(p[0],p[1],-p[2]); uv.push(...uvs[i]); }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,mat); m.castShadow=shadow; m.receiveShadow=true; g.add(m); return m;
}
/* Garis dalam bilik? (untuk menentukan sisi luar dinding) */
function inRoom(x,y){ for(const rm of ROOMS) for(const [x1,y1,x2,y2] of rm.r) if(x>x1&&x<x2&&y>y1&&y<y2) return rm; return null; }
/* Sisi dinding: 'e' = luar (tiada bilik, atau yard / lanai / balkoni), 'i' = dalam */
const LUARAN=new Set(['yard','lanai','balkoni']);
function sisiDinding(x,y){ const rm=inRoom(x,y); return !rm||LUARAN.has(rm.id)?'e':'i'; }
/* Bahan setiap muka kotak dinding (urutan BoxGeometry: +x, −x, +y, −y, +z, −z; +z three = sisi −y pelan) */
function bahanDinding(horiz,neg,pos){ const m=c=>c==='e'?M.wall:c==='a'?M.aksen:M.wallIn, end=neg==='e'||pos==='e'?M.wall:M.wallIn;
  return horiz?[end,end,end,end,m(neg),m(pos)]:[m(pos),m(neg),end,end,end,end]; }

/* ================= Apron, plinth & longkang (M1002) ================= */
const site=new THREE.Group(); scene.add(site);
/* Apron 600 mm + longkang U 300 mm dari muka dinding (M1002, M1008); papak balkoni mengunjur di atas apron (D6004).
   v4: profil ikut M1006 keratan 1-1 — apron +0.05; longkang U pratuang terbenam (atas dinding ±0.00, dasar separuh bulat ≈ −0.16) atas alas konkrit;
   tebing luar 50 mm naik ke +0.05. Tanah dilubangi sepanjang longkang dalam landskap.js. */
function anjakPoli(P,d){ /* anjakan poligon bersudut tepat (lawan arah jam) sebanyak d ke luar */
  const n=P.length, out=[]; for(let i=0;i<n;i++){ const a=P[(i+n-1)%n], b=P[i], c=P[(i+1)%n];
    out.push([b[0]+d*(Math.sign(b[1]-a[1])+Math.sign(c[1]-b[1])), b[1]-d*(Math.sign(b[0]-a[0])+Math.sign(c[0]-b[0]))]); } return out; }
(function(){
  const APRON=[[-.675,-.675],[15.675,-.675],[15.675,3.225],[16.875,3.225],[16.875,8.475],[-.675,8.475]];
  const geo=new THREE.ExtrudeGeometry(new THREE.Shape(APRON.map(([x,y])=>new THREE.Vector2(x,y))),{depth:.05,bevelEnabled:false}); geo.rotateX(-Math.PI/2);
  const uv=geo.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/2.5,uv.getY(i)/2.5);
  const ap=new THREE.Mesh(geo,M.apron); ap.receiveShadow=true; ap.userData.info='APRON'; site.add(ap); pick.push(ap);
  const dg=tagged(site,'DRAIN'), L=LONGKANG, h=L.w/2, hi=h-L.dinding, n=DRAIN.length;
  const cincin=(a,b,z1,z2,mat)=>{ const A=anjakPoli(DRAIN,a), B=anjakPoli(DRAIN,b);
    for(let i=0;i<n;i++){ const j=(i+1)%n, xs=[A[i][0],A[j][0],B[i][0],B[j][0]], ys=[A[i][1],A[j][1],B[i][1],B[j][1]];
      boxPlan(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),z1,z2,mat,dg); } };
  cincin(-h,-hi,L.tapak,L.atas,M.cover); cincin(hi,h,L.tapak,L.atas,M.cover); /* dua dinding 40 */
  cincin(-hi,hi,L.tapak,L.dasar,M.drain);                                       /* dasar */
  cincin(-h,h+L.tebing,L.alas,L.tapak,M.cover);                                 /* alas konkrit */
  cincin(h,h+L.tebing,L.tapak,L.tebingAtas,M.cover);                            /* tebing luar */
  const palung=M.drain.clone(); palung.side=THREE.DoubleSide;
  for(let i=0;i<n;i++){ const [ax,ay]=DRAIN[i], [bx2,by]=DRAIN[(i+1)%n], horiz=Math.abs(by-ay)<1e-6, len=Math.hypot(bx2-ax,by-ay)+2*hi;
    const m=new THREE.Mesh(new THREE.CylinderGeometry(hi,hi,len,14,1,true,horiz?Math.PI:-Math.PI/2,Math.PI),palung);
    if(horiz) m.rotation.z=Math.PI/2; else m.rotation.x=Math.PI/2;
    m.position.set((ax+bx2)/2,L.dasar+hi,-(ay+by)/2); m.receiveShadow=true; dg.add(m); }
  /* penutup berjeriji di sisi teres: bilangan dan kedudukan daripada M1008; aras atas rata dengan lantai teres (anggaran) */
  { const T=TUTUP_LONGKANG, p=(T.y2-T.y1)/T.n;
    for(let k=0;k<T.n;k++){ const y=T.y1+k*p; boxPlan(T.x-h,y+.004,T.x+h,y+p-.004,L.atas,.05,M.cover,dg);
      for(let j=1;j<=5;j++) boxPlan(T.x-.09,y+j*p/6-.006,T.x+.09,y+j*p/6+.006,.05,.052,M.black,dg,false); } }
})();
const plinthG=tagged(house,'PLINTH'); // EC03 (D1007)
/* v3: muka luar plinth/rasuk bawah pada grid + 75, rata dengan muka dinding (D6003 Section, D6004, D9004) */
[[0.975,-.075,13.575,7.875],[-.075,-.075,0.975,6.975],[13.575,-.075,15.075,4.275],[13.575,5.325,15.075,7.875]].forEach(r=>boxPlan(r[0],r[1],r[2],r[3],0.05,0.44,M.plinth,plinthG)); // plinth; ruang dibiarkan untuk anak tangga
boxPlan(-.075,6.975,.075,7.725,0.05,0.44,M.plinth,plinthG); /* v4: plinth di bawah kerb pagar yard, di sisi tangga (D6001 keratan A-A) */
for(const r of JALUR_EC03) boxPlan(r[0],r[1],r[2],r[3],0.44,FFL,M.plinth,plinthG,false); /* v4: jalur cat EC03 hingga FFL (D1008) */
boxPlan(5.025,7.875,8.475,8.175,0.35,0.44,M.plinth,plinthG); // papak balkoni 150 tergantung: tepi luar y 8.175, x 5.025–8.475, sofit +0.35 (D6004)
boxPlan(15,3.9,16.2,7.8,.05,.06,M.apron,house); // lantai teres, lepa simen

/* ================= Bilik & lantai (luas ikut M1003) ================= */
ROOMS.forEach(rm=>{ rm.f0=rm.f; rm.meshes=[]; rm.full=rm.full||rm.r[0]; });
function texFor(key,w,d,rot){ const f=FIN[key], t=f.tex.clone(); t.needsUpdate=true; if(rot){ t.rotation=Math.PI/2; t.repeat.set(w/f.ph,d/f.pw); } else t.repeat.set(w/f.pw,d/f.ph); return t; }
/* v4: UV muka atas lantai dalam koordinat pelan supaya sambungan jubin jatuh pada garis D1006 (rm.j); corak tidak lagi bermula di bucu grid setiap segi empat */
function texLantai(key){ const t=FIN[key].tex.clone(); t.needsUpdate=true; return t; }
function uvLantai(geo,[x1,y1,x2,y2],key,rot,j){ const f=FIN[key], uv=geo.attributes.uv, P=geo.attributes.position, cx=(x1+x2)/2, cy=(y1+y2)/2, jx=j?j[0]:x1, jy=j?j[1]:y1;
  for(let i=8;i<12;i++){ const x=cx+P.getX(i), y=cy-P.getZ(i); if(rot) uv.setXY(i,(y-jy)/f.pw,(x-jx)/f.ph); else uv.setXY(i,(x-jx)/f.pw,(y-jy)/f.ph); }
  uv.needsUpdate=true; }
for(const rm of ROOMS){
  for(const r of rm.r){ const [x1,y1,x2,y2]=r;
    const top=new THREE.MeshStandardMaterial({map:texLantai(rm.f),roughness:FIN[rm.f].rough,metalness:0});
    const m=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,rm.lv-0.44,y2-y1),[M.side,M.side,top,M.side,M.side,M.side]); uvLantai(m.geometry,r,rm.f,rm.rot,rm.j);
    m.position.set((x1+x2)/2,(0.44+rm.lv)/2,-(y1+y2)/2); m.receiveShadow=true; m.userData.room=rm; house.add(m); pick.push(m);
    rm.meshes.push({m,top,r,w:x2-x1,d:y2-y1});
  }
}
function setFloor(rm,key){ rm.f=key; for(const o of rm.meshes){ if(o.top.map) o.top.map.dispose(); o.top.map=texLantai(key); uvLantai(o.m.geometry,o.r,key,rm.rot,rm.j); o.top.roughness=FIN[key].rough; o.top.needsUpdate=true; } }

/* ================= Anak tangga (D7006, D7007): jejak 300, naik 100, stepnose bucu bulat ================= */
const stepsG={}; /* v4: satu kumpulan bagi setiap tangga */
const stepMat=new THREE.MeshStandardMaterial({map:texFor('orche',.6,.3),roughness:.8});
function stairAt(x,y){
  for(const s of STAIRS){ if(x<s.x1||x>s.x2||y<s.y1||y>s.y2) continue;
    let a=s.dir==='x+'?x-s.x1:y-s.y1; for(let i=0;i<s.d.length;i++){ if(a<=s.d[i]) return s.h[i]; a-=s.d[i]; } return s.h[s.h.length-1]; }
  return null;
}
for(const s of STAIRS){ let a=0; const steps=stepsG[s.id]=tagged(house,'STEPS'); steps.userData.butir=TANGGA_DI[s.id];
  s.d.forEach((d,i)=>{ const h=s.h[i];
    const r=s.dir==='x+'?[s.x1+a,s.y1,s.x1+a+d,s.y2]:[s.x1,s.y1+a,s.x2,s.y1+a+d];
    boxPlan(r[0],r[1],r[2],r[3],.05,h-.012,M.plinth,steps); boxPlan(r[0],r[1],r[2],r[3],h-.012,h,stepMat,steps); // muka naik EC03 (D1009)
    const n=s.dir==='x+'?[r[2]-.075,r[1],r[2]+.006,r[3]]:[r[0],r[3]-.075,r[2],r[3]+.006];
    boxPlan(n[0],n[1],n[2],n[3],h-.02,h+.003,M.nose,steps,false); // jubin stepnose beralur 75 mm (D7006, D1006)
    a+=d; });
  { const n=s.dir==='x+'?[s.x1-.075,s.y1,s.x1+.006,s.y2]:[s.x1,s.y1-.075,s.x2,s.y1+.006]; /* v4: jalur stepnose ke-4 di tepi lantai atas (D1006, M1004) */
    boxPlan(n[0],n[1],n[2],n[3],BASE-.02,BASE+.003,M.nose,steps,false); }
}

/* ================= Dinding & bukaan ================= */
const WTOP=PLATE+.12; // dinding naik sedikit ke dalam ruang bumbung supaya tiada celah di bawah sofit
let wallGroup=null;
function buildWalls(top){
  if(wallGroup){ house.remove(wallGroup); const i=pick.indexOf(wallGroup); if(i>=0) pick.splice(i,1);
    wallGroup.traverse(o=>{ if(o.geometry) o.geometry.dispose(); const j=pick.indexOf(o); if(j>=0) pick.splice(j,1); }); }
  const full=top>=PLATE-0.01; if(full) top=WTOP;
  const g=tagged(house,'WALL');
  for(const [x1,y1,x2,y2,ops] of WALLS){
    const horiz=Math.abs(y2-y1)<1e-6, a0=horiz?Math.min(x1,x2):Math.min(y1,y2);
    const len=Math.abs(horiz?x2-x1:y2-y1), fx=horiz?y1:x1, L=len+T, st=a0-T/2;
    const box=(a1,a2,z1,z2,mat,th,grp,c)=>horiz? boxPlan(a1,c-th/2,a2,c+th/2,z1,z2,mat,grp) : boxPlan(c-th/2,a1,c+th/2,a2,z1,z2,mat,grp);
    const sisi=(a,sg)=>{ const k=horiz?sisiDinding(a,fx+sg*.3):sisiDinding(fx+sg*.3,a);
      return k==='i'&&AKSEN.some(w=>w.h===horiz&&Math.abs(w.f-fx)<1e-6&&w.sg===sg&&a>w.a1&&a<w.a2)?'a':k; };
    const piece=(s,e,z1,z2,mat=null,th=T,grp=g,off=0)=>{
      if(e-s<0.004||z2-z1<0.004) return;
      const a1=st+s, a2=st+e, c=fx+off;
      if(mat) return box(a1,a2,z1,z2,mat,th,grp,c);
      // dinding biasa: dipecah di tempat sisi luar/dalam bertukar supaya warna dinding luar & dalam boleh berbeza
      let p0=a1, k0=sisi(a1+.025,-1)+sisi(a1+.025,1);
      for(let a=a1+.05;a<a2;a+=.05){ const k=sisi(Math.min(a+.025,a2-.001),-1)+sisi(Math.min(a+.025,a2-.001),1);
        if(k!==k0){ box(p0,a,z1,z2,bahanDinding(horiz,k0[0],k0[1]),th,grp,c); p0=a; k0=k; } }
      return box(p0,a2,z1,z2,bahanDinding(horiz,k0[0],k0[1]),th,grp,c);
    };
    const list=(ops||[]).map(o=>Object.assign({},o,{s:o.c-o.w/2+T/2,e:o.c+o.w/2+T/2,zs:FFL+o.sill,zh:FFL+o.sill+o.h})).sort((p,q)=>p.s-q.s);
    let cur=0;
    for(const o of list){
      piece(cur,o.s,BASE,top); piece(o.s,o.e,BASE,Math.min(o.zs,top)); if(o.zh<top) piece(o.s,o.e,o.zh,top); cur=o.e;
      const sub=tagged(g,o.type), zt=Math.min(o.zh,top), f=0.045;
      const frameRect=(s,e,z1,z2,div,tr,glassMat)=>{
        /* v4 (D3001, D3002): bingkai 50 keliling (W5: jamb 25); ruang di antara bingkai dibahagi sama rata, bukan lebar luar */
        if(z2-z1<0.02) return;
        const fw=o.fw||.05, fh=.05, bersih=(e-s-2*fw)/div;
        piece(s,e,z1,z2,glassMat,0.012,sub);
        piece(s,s+fw,z1,z2,M.frame,0.07,sub); piece(e-fw,e,z1,z2,M.frame,0.07,sub);
        for(let i=1;i<div;i++){ const p=s+fw+i*bersih;
          if(o.joint) piece(p-.003,p+.003,z1,z2,M.frame,.02,sub); /* sambungan kaca nipis, tiada mullion aluminium (W6: D3002, E1) */
          else piece(p-.025,p+.025,z1,z2,M.frame,0.07,sub); }
        piece(s,e,z1,Math.min(z2,z1+fh),M.frame,0.07,sub);
        if(o.zh<=top) piece(s,e,z2-fh,z2,M.frame,0.07,sub);
        for(const t of (tr||[])){ const zz=z1+t, ht=(o.trH||.05)/2; if(zz<z2-0.02) piece(s,e,zz-ht,zz+ht,M.frame,0.07,sub); }
      };
      const pivot=(at,ang,off=0)=>{ const pv=new THREE.Group(); if(horiz){ pv.position.set(st+at,0,-(fx+off)); pv.rotation.y=ang; } else { pv.position.set(fx-off,0,-(st+at)); pv.rotation.y=Math.PI/2+ang; } pv.userData.sudut=ang; sub.add(pv); return pv; }; /* sudut: bukaan daun, dibaca oleh alat render untuk menutup pintu */
      /* Ambang luar untuk tingkap pada dinding luar (aluminium/konkrit, D3002) */
      if(o.k==='win'&&o.sill>0&&o.zs<top){
        const mid=a0+o.c, p1=horiz?[mid,fx-.3]:[fx-.3,mid], p2=horiz?[mid,fx+.3]:[fx+.3,mid];
        const out=!inRoom(...p1)?-1:(!inRoom(...p2)?1:0);
        if(out){
          if(o.type==='W1'||o.type==='W2'){ // kelubung (shroud) aluminium hitam: unjuran 150 × muka 30 di kepala, ambang & jamb (D3005, butiran tipikal jenis W1)
            const sh=tagged(sub,'SHROUD'), c=out*(T/2+.075);
            piece(o.s-.03,o.e+.03,o.zs-.03,o.zs,M.frame,.15,sh,c); if(o.zh<=top) piece(o.s-.03,o.e+.03,zt,zt+.03,M.frame,.15,sh,c);
            piece(o.s-.03,o.s,o.zs,zt,M.frame,.15,sh,c); piece(o.e,o.e+.03,o.zs,zt,M.frame,.15,sh,c); }
          else piece(o.s,o.e,o.zs-.011,o.zs+.001,M.wall,.041,tagged(sub,'SILL'),out*(T/2-.0195)); /* v4: lepa condong di dalam reveal, rata dengan muka luar dinding — tiada birai terjulur (D3006, D3007) */
          /* Ambang dalam: kuarza 120 × 20 untuk W3 (D3006); kayu 100 × 40 + pelapik reveal kayu 60 × 40 untuk W5 (D3007) */
          if(o.type==='W3') piece(o.s,o.e,o.zs+.015,o.zs+.035,M.counter,.12,tagged(sub,'SILLQ'),-out*(T/2+.01));
          if(o.type==='W5'){ const sw=tagged(sub,'SILLW'), c=-out*(T/2-.02); /* v4 (D3007): ambang profil L — atas +30 dari ambang bukaan, bahagian terjulur turun 10; pelapik 30 di dalam reveal */
            piece(o.s,o.e,o.zs,o.zs+.03,M.oak,.1,sw,-out*(T/2)); piece(o.s,o.e,o.zs-.01,o.zs,M.oak,.05,sw,-out*(T/2+.025));
            piece(o.s,o.s+.03,o.zs+.03,o.zh,M.oak,.06,sw,c); piece(o.e-.03,o.e,o.zs+.03,o.zh,M.oak,.06,sw,c); if(o.zh<=top) piece(o.s,o.e,o.zh-.03,o.zh,M.oak,.06,sw,c); } }
      }
      if(o.k==='win'){ frameRect(o.s,o.e,o.zs,zt,o.div,o.tr,o.frost?M.frost:M.glass); }
      else if(o.k==='door'||o.k==='gdoor'){
        /* D3001/D3004: saiz jadual = luar bingkai; bingkai 150 × 50; daun 800 (MD1 900) rata dengan muka dinding sisi buka */
        const fr=.05, dh=Math.min(o.k==='door'?o.h:2.1,top-FFL), leafH=dh-fr-.012, w=o.w-2*fr; if(leafH<=0.05) continue; /* v4: GD2 juga ada kepala pintu 2051–2100 (D3001) */
        const fm=o.type==='MD1'||o.type==='D1'?M.door:M.frame, fh=Math.min(o.h,top-FFL); // bingkai MD1 & D1 kayu keras sewarna daun (D3001)
        piece(o.s,o.s+fr,FFL,FFL+fh,fm,.154,sub); piece(o.e-fr,o.e,FFL,FFL+fh,fm,.154,sub);
        if(o.k==='door'&&FFL+o.h<=top) piece(o.s+fr,o.e-fr,FFL+o.h-fr,FFL+o.h,fm,.154,sub);
        if(o.k==='gdoor'&&FFL+2.1<=top) piece(o.s+fr,o.e-fr,FFL+2.05,FFL+2.1,fm,.154,sub);
        if(o.type==='MD1'||o.type==='D1') piece(o.s,o.e,FFL-.02,FFL+.001,M.black,T+.006,tagged(sub,'THRES')); // ambang granit hitam 150 × 20 (D7002, D7004)
        if(o.type==='D2') piece(o.s+fr,o.e-fr,FFL,FFL+.002,M.metal,.03,tagged(sub,'TSTRIP'),o.open*(T/2)); /* v4: profil T aluminium di muka dinding sisi bilik, bebibir ≈ 29 (D7005) */
        if(o.type==='GD2') piece(o.s+fr,o.e-fr,FFL,FFL+.002,M.metal,.03,tagged(sub,'TSTRIP'));               /* v4: jalur peralihan rata ruang makan ↔ dapur (D3001) */
        const off=o.open*(T/2-.02);
        const pv=o.flip?pivot(o.e-fr,Math.PI-o.open*1.15,off):pivot(o.s+fr,o.open*1.15,off); pv.userData.daun=o.type; pv.userData.tutup=o.flip?Math.PI:0;
        if(o.k==='door'){ bx(pv,w,leafH,0.04,o.type==='D2'?M.doorIn:M.door,w/2,FFL+leafH/2,0);
          if(o.type==='MD1'){ for(const sd of [-1,1]){ bx(pv,0.03,0.9,0.03,M.steel,w-0.175,FFL+1.035,sd*0.075); for(const dz of [-.38,.38]) bx(pv,0.02,0.02,0.055,M.steel,w-0.175,FFL+1.035+dz,sd*0.045); } } // IM05: pemegang tarik keluli tahan karat 900 mm, kedua-dua belah (D3003)
          else { bx(pv,0.14,0.02,0.05,M.chrome,w-0.1,FFL+.9,0.03); bx(pv,0.14,0.02,0.05,M.chrome,w-0.1,FFL+.9,-0.03); } } // pemegang tuil 900 AFL (D3001; D3004 menulis 1050)
        else { bx(pv,w,leafH,0.012,M.glass,w/2,FFL+leafH/2,0);
          for(const [ww,hh,xx,yy] of [[w,0.07,w/2,FFL+0.035],[w,0.07,w/2,FFL+leafH-0.035],[0.05,leafH,0.025,FFL+leafH/2],[0.05,leafH,w-0.025,FFL+leafH/2],[w,0.02,w/2,FFL+.717],[w,0.02,w/2,FFL+1.357]]) bx(pv,ww,hh,0.045,M.frame,xx,yy,0); // 2 rel → 3 petak kaca (D3001)
          bx(pv,0.14,0.02,0.05,M.chrome,w-0.09,FFL+.9,0.03); bx(pv,0.14,0.02,0.05,M.chrome,w-0.09,FFL+.9,-0.03);
          if(o.zh>FFL+2.12) frameRect(o.s,o.e,FFL+2.1,zt,1,[.375],M.glass); } // panel tetap atas dibahagi transom ≈ 2475 AFL
      } else if(o.k==='bifold'){
        const leafH=Math.min(2.1,top-FFL)-0.06, lw=(o.w-0.1)/2; if(leafH<=0.05) continue; // bingkai 50; 2 daun ≈ 324 (D3001)
        piece(o.s,o.s+.05,FFL,FFL+Math.min(o.h,top-FFL),M.frame,.154,sub); piece(o.e-.05,o.e,FFL,FFL+Math.min(o.h,top-FFL),M.frame,.154,sub); if(FFL+o.h<=top) piece(o.s+.05,o.e-.05,FFL+o.h-.05,FFL+o.h,M.frame,.154,sub);
        piece(o.s,o.e,FFL-.02,FFL+.001,M.black,T+.006,tagged(sub,'THRES')); // ambang granit hitam rata dengan FFL sisi kering (D7002–D7004)
        const pv=o.flip?pivot(o.e-0.05,Math.PI-o.open*0.95):pivot(o.s+0.05,o.open*0.95); // flip: daun tersusun di jamb koordinat besar
        bx(pv,lw,leafH,0.03,M.louvre,lw/2,FFL+leafH/2,0);
        const p2=new THREE.Group(); p2.position.set(lw,0,0); p2.rotation.y=(o.flip?1:-1)*o.open*1.9; pv.add(p2);
        bx(p2,lw,leafH,0.03,M.louvre,lw/2,FFL+leafH/2,0);
      }
    }
    piece(cur,L,BASE,top);
  }
  const cg=tagged(g,'COL');
  const colMat=x=>x>15.5?M.col:M.wall; // EC02 hanya 2 tiang grid 7 dan 3 rasuk teres; tiang & rasuk lanai/yard/balkoni EC01 (D1008, D1009)
  /* v4: paparan potong (pelan & keratan) melihat ke dalam kotak berongga dan mewarnakan muka belakang (poche). Dasar tiang berada di bawah lantai setempat,
     jadi satah penutup menghadap ke bawah diletakkan di dalam tiang, di atas aras lantai: dari atas ia kelihatan sebagai muka belakang (gelap), dalam paparan biasa ia tersembunyi. */
  for(const [x,y] of COLS){ const g7=x>15.5, tp=g7?Math.min(top,PLATE):top; /* v4: tiang grid 7 berhenti pada atas rasuk +3.80 supaya tapak gable EC05A tidak tertutup (E1, D1008) */
    if(g7) boxPlan(x-COLW/2,y-COLW/2,x+COLW/2,y+COLW/2,0.05,tp,colMat(x),cg);
    else { boxPlan(x-COLW/2,y-COLW/2,x+COLW/2,y+COLW/2,0.05,Math.min(FFL,tp),M.plinth,cg); if(tp>FFL) boxPlan(x-COLW/2,y-COLW/2,x+COLW/2,y+COLW/2,FFL,tp,colMat(x),cg); } /* v4: tapak tiang yard & lanai EC03 hingga FFL (D1008) */
    const cap=new THREE.Mesh(new THREE.PlaneGeometry(COLW-.002,COLW-.002),colMat(x)); cap.rotation.x=Math.PI/2; cap.position.set(x,(x>15.5?.07:FFL+.002),-y); cg.add(cap); }
  if(full){
    const z1=CEIL+.003; // bawah rasuk rata dengan sofit (keratan A-A, E1: rasuk 450 dari +3.35 ke +3.80)
    [[-.075,5.1,.075,7.8],[0,7.725,1.8,7.875],[12.3,7.725,15,7.875],[14.925,3.9,15.075,7.8],[16.125,3.9,16.275,7.8],[15,7.725,16.2,7.875],[15,3.825,16.2,3.975]].forEach(r=>boxPlan(r[0],r[1],r[2],r[3],z1,r[0]>16?PLATE:WTOP,colMat(r[2]),cg)); /* v4: rasuk hadapan teres 450 (+3.35 → +3.80, E1 "450") */
    boxPlan(5.1,7.725,8.4,7.875,CEIL,WTOP,M.wall,cg); // rasuk grid A di atas ceruk balkoni (keratan 2-1)
  }
  wallGroup=g;
}

/* ================= Skirting aluminium 80 mm (D7001): dinding ruang kering, terputus pada bukaan pintu ================= */
(function(){ const g=tagged(house,'SKIRT'), KERING=new Set(SKIRT_BILIK);
  for(const [x1,y1,x2,y2,ops] of WALLS){
    const horiz=Math.abs(y2-y1)<1e-6, a0=horiz?Math.min(x1,x2):Math.min(y1,y2), a1=horiz?Math.max(x1,x2):Math.max(y1,y2), f=horiz?y1:x1;
    const gaps=(ops||[]).filter(o=>o.sill===0).map(o=>[a0+o.c-o.w/2,a0+o.c+o.w/2]);
    for(const sg of [-1,1]){
      const face=f+sg*(T/2+.006); let run=null;
      const ok=a=>{ if(gaps.some(([s,e])=>a>s&&a<e)) return false; const rm=horiz?inRoom(a,f+sg*.3):inRoom(f+sg*.3,a); return !!rm&&KERING.has(rm.id); };
      const put=(s,e)=>{ if(e-s<.03) return; if(horiz) boxPlan(s,face-.006,e,face+.006,FFL,FFL+.08,M.frame,g,false); else boxPlan(face-.006,s,face+.006,e,FFL,FFL+.08,M.frame,g,false); };
      for(let a=a0;a<=a1+1e-6;a+=.025){ const k=ok(Math.min(a,a1-.001)); if(k&&run===null) run=a; if(!k&&run!==null){ put(run,a); run=null; } }
      if(run!==null) put(run,a1);
    }
  }
})();

/* ================= Jubin dinding bilik air (D1001–D1004) ================= */
const tileG=new THREE.Group(); house.add(tileG);
(function(){
  const holesOn=(horiz,f,lo,hi)=>{ const out=[];
    for(const [x1,y1,x2,y2,ops] of WALLS){ const h2=Math.abs(y2-y1)<1e-6; if(h2!==horiz) continue;
      if(Math.abs((horiz?y1:x1)-f)>1e-6) continue; const a0=horiz?Math.min(x1,x2):Math.min(y1,y2);
      for(const o of (ops||[])){ const s=a0+o.c-o.w/2, e=a0+o.c+o.w/2; if(e>lo&&s<hi) out.push([s,e,FFL+o.sill,FFL+o.sill+o.h]); } }
    return out.sort((p,q)=>p[0]-q[0]); };
  for(const id in WTILE){
    const rm=ROOMS.find(r=>r.id===id), [x1,y1,x2,y2]=rm.r[0], cfg=WTILE[id], z0=rm.lv, zc=rm.ch, asal=cfg.o||[0,0]; /* v4: titik mula sambungan tegak (D1002–D1004) */
    const sides={y1:[true,y1,x1,x2,1],y2:[true,y2,x1,x2,-1],x1:[false,x1,y1,y2,1],x2:[false,x2,y1,y2,-1]};
    for(const k in sides){
      const [horiz,f,lo0,hi0,inward]=sides[k], lo=lo0+T/2, hi=hi0-T/2, face=f+inward*(T/2+.004);
      const kit=(cfg.kit||[]).includes(k), kz=z0+(cfg.kz||0);
      const g=tagged(tileG,kit?'KITKAT':'TILEW');
      const panel=(a,b,za,zb)=>{
        if(b-a<.005||zb-za<.005) return;
        const bands=kit&&za<kz&&zb>kz?[[za,kz],[kz,zb]]:[[za,zb]];
        for(const [p,q] of bands){ const isKit=kit&&p>=kz-1e-6, W=isKit?WFIN.kit:WFIN.trav;
          const P=(s,z)=>horiz?[s,z,face]:[face,z,s];
          const u0=(cfg.s&&k in cfg.s)?cfg.s[k]:(horiz?asal[0]:asal[1]); /* cfg.s: titik mula khusus bagi satu dinding */
          quad(g,[P(a,p),P(b,p),P(b,q),P(a,q)],[[(a-u0)/W.pw,(p-z0)/W.ph],[(b-u0)/W.pw,(p-z0)/W.ph],[(b-u0)/W.pw,(q-z0)/W.ph],[(a-u0)/W.pw,(q-z0)/W.ph]],isKit?M.kitkat:M.tileW,false); }
      };
      let cur=lo;
      for(const [s,e,zs,zh] of holesOn(horiz,f,lo,hi)){ const S=Math.max(s,lo), E=Math.min(e,hi);
        panel(cur,S,z0,zc); panel(S,E,z0,Math.min(zs,zc)); if(zh<zc) panel(S,E,zh,zc); cur=E; }
      panel(cur,hi,z0,zc);
    }
  }
})();

/* ================= Pagar (D6001–D6004) ================= */
const railGs={}, barMats={}; const dummy=new THREE.Object3D(); /* v4: satu kumpulan pagar bagi setiap lokasi (yard, lanai, balkoni) */
function railing(x1,y1,x2,y2,base,posts,di,barTetap){
  if(!railGs[di]){ railGs[di]=tagged(house,'RAIL'); railGs[di].userData.butir=PAGAR_DI[di]; barMats[di]=[]; } const railG=railGs[di];
  const horiz=Math.abs(y2-y1)<1e-6, len=Math.hypot(x2-x1,y2-y1), H=0.9, kb=base+.05; // atas kerb = FFL
  const rel=(z1,z2,w)=>horiz?boxPlan(Math.min(x1,x2),y1-w/2,Math.max(x1,x2),y1+w/2,z1,z2,M.rail,railG):boxPlan(x1-w/2,Math.min(y1,y2),x1+w/2,Math.max(y1,y2),z1,z2,M.rail,railG);
  rel(base+H-.01,base+H,.05); rel(base+.1-.01,base+.1,.04); // rel atas 50 × 10 pada +1.35; rel bawah +0.55
  for(const v of barPagar([x1,y1,x2,y2,base,posts,di,barTetap])){ const x=horiz?v:x1, y=horiz?y1:v; dummy.position.set(x,base+.5,-y); dummy.rotation.y=horiz?0:Math.PI/2; dummy.updateMatrix(); barMats[di].push(dummy.matrix.clone()); } /* v4: modul 100 dari tiang (D6001–D6004) */
  for(const a of (posts||[])){ const x=horiz?a:x1, y=horiz?y1:a; // tiang bar leper 50 × 10 (50 merentas pagar) + plat asas di atas kerb
    if(horiz) boxPlan(x-.005,y-.025,x+.005,y+.025,kb,base+H,M.rail,railG); else boxPlan(x-.025,y-.005,x+.025,y+.005,kb,base+H,M.rail,railG);
    boxPlan(x-.05,y-.05,x+.05,y+.05,kb,kb+.006,M.rail,railG,false); }
}
RAILS.forEach(r=>railing(...r));
{ const kg=tagged(house,'KERB'); for(const r of KERB) boxPlan(r[0],r[1],r[2],r[3],.44,FFL,M.plinth,kg); for(const r of COPING) boxPlan(r[0],r[1],r[2],r[3],FFL-.1,FFL,M.wall,kg); }
for(const di in railGs){ const bars=new THREE.InstancedMesh(new THREE.BoxGeometry(0.01,0.8,0.04),M.rail,barMats[di].length);
  barMats[di].forEach((m,i)=>bars.setMatrixAt(i,m)); bars.castShadow=true; railGs[di].add(bars); }

/* Papak kanopi balkoni (keratan 2-1) */
boxPlan(KANOPI[0],KANOPI[1],KANOPI[2],KANOPI[3],FFL+2.4,FFL+2.5,M.plinth,tagged(house,'KANOPI')); // isian EC03 (D1008 E4)

/* ================= Bumbung (M1004): limas + gable atas lanai & teres, cerun 30° ================= */
const roof=tagged(scene,'ROOF');
function roofCanvas(bump){ return (g,S)=>{ const r=rnd(5), tw=S/2, ch=S/2;
  for(let j=0;j<2;j++) for(let i=-1;i<3;i++){ const x=i*tw+(j%2?tw/2:0), y=j*ch, tone=1+(r()-.5)*.12;
    for(let px=0;px<tw;px++){ const v=.5+.5*Math.cos(px/tw*Math.PI*4);
      if(bump){ const l=Math.round(70+150*v); g.fillStyle=`rgb(${l},${l},${l})`; }
      else g.fillStyle=shade('#d4d4d2',tone*(.84+.24*v));
      g.fillRect(x+px,y,1,ch); }
    const gr=g.createLinearGradient(0,y,0,y+ch); gr.addColorStop(0,bump?'rgba(0,0,0,.35)':'rgba(0,0,0,.22)'); gr.addColorStop(.25,'rgba(0,0,0,0)'); gr.addColorStop(.92,'rgba(255,255,255,.06)'); gr.addColorStop(1,bump?'rgba(255,255,255,.4)':'rgba(255,255,255,.12)');
    g.fillStyle=gr; g.fillRect(x,y,tw,ch);
    g.fillStyle=bump?'rgba(0,0,0,.9)':'rgba(0,0,0,.5)'; g.fillRect(x,y,tw,3); g.fillRect(x,y,1.5,ch); } }; }
const roofMat=new THREE.MeshStandardMaterial({color:0x5f6265,roughness:.72,map:canvasTex(256,roofCanvas(false)),bumpMap:canvasTex(256,roofCanvas(true),null,true),bumpScale:.05});
const capMat=std(0x5f6265,{roughness:.7});
const ROOFT=Math.tan(RF.pitch), ROOFHE=RF.ridge-(RF.y1-RF.y0)/2*ROOFT;
const ROOFP=(function(){
  const {x0,x1,y0,y1,gx,gy}=RF, half=(y1-y0)/2, ry=(y0+y1)/2, xr0=x0+half, xr1=x1-half, gy0=2*gy-y1, jx=gy+(xr1-ry);
  return {gy0,jx,xr0,xr1,ry,planes:[
    {d:[0,-1],e0:-y0,poly:[[x0,y0],[x1,y0],[xr1,ry],[xr0,ry]]},
    {d:[-1,0],e0:-x0,poly:[[x0,y0],[xr0,ry],[x0,y1]]},
    {d:[0,1],e0:y1,poly:[[x0,y1],[xr0,ry],[xr1,ry],[jx,gy],[gx,gy],[gx,y1]]},
    {d:[1,0],e0:x1,poly:[[x1,y0],[x1,gy0],[jx,gy],[xr1,ry]]},
    {d:[0,-1],e0:-gy0,poly:[[x1,gy0],[gx,gy0],[gx,gy],[jx,gy]]}]};
})();
const planeH=(P,x,y)=>ROOFHE+(P.e0-(x*P.d[0]+y*P.d[1]))*ROOFT;
function roofTop(x,y){ let best=null; for(const P of ROOFP.planes){ const c=P.poly.map(p=>new THREE.Vector2(p[0],p[1]));
    if(THREE.ShapeUtils.isClockWise(c)) c.reverse();
    let inside=false; for(let i=0,j=c.length-1;i<c.length;j=i++){ if(((c[i].y>y)!==(c[j].y>y))&&(x<(c[j].x-c[i].x)*(y-c[i].y)/(c[j].y-c[i].y)+c[i].x)) inside=!inside; }
    if(inside){ const h=planeH(P,x,y); best=best===null?h:Math.max(best,h); } }
  return best; }
(function(){
  const dep=RF.depth, slope=1/Math.cos(RF.pitch);
  const surf=(P,off,mat,up)=>{
    const c=P.poly.map(p=>new THREE.Vector2(p[0],p[1])), tris=THREE.ShapeUtils.triangulateShape(c,[]);
    const pos=[], uv=[], tx=-P.d[1], ty=P.d[0];
    for(const t of tris){ const idx=up?t:[t[0],t[2],t[1]];
      for(const i of idx){ const [x,y]=P.poly[i], h=planeH(P,x,y)-off; pos.push(x,h,-y); uv.push((x*tx+y*ty)/.6,(P.e0-(x*P.d[0]+y*P.d[1]))*slope/.68); } }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.computeVertexNormals();
    if(geo.attributes.normal.getY(0)*(up?1:-1)<0){ const a=geo.attributes.position.array; for(let i=0;i<a.length;i+=9) for(let k=0;k<3;k++){ const t=a[i+3+k]; a[i+3+k]=a[i+6+k]; a[i+6+k]=t; }
      const u=geo.attributes.uv.array; for(let i=0;i<u.length;i+=6) for(let k=0;k<2;k++){ const t=u[i+2+k]; u[i+2+k]=u[i+4+k]; u[i+4+k]=t; } geo.computeVertexNormals(); }
    const m=new THREE.Mesh(geo,mat); m.castShadow=true; m.receiveShadow=true; roof.add(m); return m;
  };
  for(const P of ROOFP.planes){
    surf(P,0,roofMat,true); surf(P,dep,M.soffit,false);
    /* fascia pada cucur & papan verge pada hujung gable */
    const n=P.poly.length;
    for(let i=0;i<n;i++){ const a=P.poly[i], b=P.poly[(i+1)%n];
      const eave=Math.abs(a[0]*P.d[0]+a[1]*P.d[1]-P.e0)<1e-6&&Math.abs(b[0]*P.d[0]+b[1]*P.d[1]-P.e0)<1e-6;
      const verge=Math.abs(a[0]-RF.gx)<1e-6&&Math.abs(b[0]-RF.gx)<1e-6;
      if(!eave&&!verge) continue;
      const ha=planeH(P,...a), hb=planeH(P,...b);
      if(eave){ const k=RF.fasciaIn, eL=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/eL*k, uy=(b[1]-a[1])/eL*k, ax=a[0]-P.d[0]*k+ux, ay=a[1]-P.d[1]*k+uy, bx2=b[0]-P.d[0]*k-ux, by=b[1]-P.d[1]*k-uy, t=RF.fasciaAtas-ha; /* fascia 25 × 200 terundur 75 dari tepi jubin, +3.425 → +3.625 (D5001) */
        quad(roof,[[ax,ha+t-RF.fasciaH,ay],[bx2,hb+t-RF.fasciaH,by],[bx2,hb+t,by],[ax,ha+t,ay]],[[0,0],[1,0],[1,1],[0,1]],M.fascia); }
      else quad(roof,[[a[0],ha-dep,a[1]],[b[0],hb-dep,b[1]],[b[0],hb-.02,b[1]],[a[0],ha-.02,a[1]]],[[0,0],[1,0],[1,1],[0,1]],M.fascia);
      if(verge){ const L=Math.hypot(b[1]-a[1],hb-ha), vb=new THREE.Mesh(new THREE.BoxGeometry(.09,.08,L),capMat);
        vb.position.set(a[0]-.02,(ha+hb)/2+.02,-(a[1]+b[1])/2); vb.rotation.x=Math.atan2(hb-ha,b[1]-a[1]); vb.castShadow=true; roof.add(vb); }
    }
  }
  /* bubung, rabung & lurah */
  const {gy0,jx,xr0,xr1,ry}=ROOFP, {x0,x1,y0,y1,gx,gy}=RF, gh=planeH(ROOFP.planes[4],gx,gy);
  const L3=(x,y,h)=>new THREE.Vector3(x,h,-y);
  const cap=(a,b)=>{ /* v4 (D5001): penutup rabung bersudut, dua sisi 156 mm pada ≈ 31.5° → lebar ≈ 267 mm, puncak ≈ 57 mm di atas puncak satah jubin */
    const len=a.distanceTo(b), geo=new THREE.CylinderGeometry(1,1,len,4).toNonIndexed(); geo.computeVertexNormals();
    const c=new THREE.Mesh(geo,capMat), Y=b.clone().sub(a).normalize(), U=new THREE.Vector3(0,1,0), X=U.clone().sub(Y.clone().multiplyScalar(U.dot(Y))).normalize(), Z=new THREE.Vector3().crossVectors(X,Y);
    c.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z)); c.scale.set(.0815,1,.1335);
    c.position.copy(a).add(b).multiplyScalar(.5).add(X.multiplyScalar(.057-.0815)); c.castShadow=true; roof.add(c); };
  const R0=L3(xr0,ry,RF.ridge), R1=L3(xr1,ry,RF.ridge), J=L3(jx,gy,gh);
  cap(R0,R1); cap(L3(x0,y0,ROOFHE),R0); cap(L3(x0,y1,ROOFHE),R0); cap(L3(x1,y0,ROOFHE),R1); cap(R1,J); cap(J,L3(gx,gy,gh));
  const v=new THREE.Mesh(new THREE.BoxGeometry(.375,.012,L3(x1,gy0,ROOFHE).distanceTo(J)),M.metal), va=L3(x1,gy0,ROOFHE);
  v.position.copy(va).add(J).multiplyScalar(.5); v.lookAt(J); v.position.y+=.015; roof.add(v);
  /* Dinding gable lanai & teres (D1007 EC05A): papan PRIMAplank mendatar + bolong udara */
  const gxw=RF.gableX, gA=3.825, gB=7.875, uG=planeH(ROOFP.planes[4],gxw,gA)-dep, uA=planeH(ROOFP.planes[2],gxw,gB)-dep, ua=gh-dep; // dinding gable selebar muka luar rasuk grid B → A (E1)
  const sh=new THREE.Shape([new THREE.Vector2(gA,PLATE),new THREE.Vector2(gB,PLATE),new THREE.Vector2(gB,uA),new THREE.Vector2(gy,ua),new THREE.Vector2(gA,uG)]);
  const geo=new THREE.ShapeGeometry(sh); const uv=geo.attributes.uv, p=geo.attributes.position;
  for(let i=0;i<p.count;i++){ uv.setXY(i,p.getX(i)/3.66,p.getY(i)/1.6); } // 8 papan PRIMAplank (≈200 mm terdedah) setiap 1.6 m
  const gm=new THREE.Mesh(geo,M.siding);
  gm.rotation.y=Math.PI/2; gm.position.set(gxw,0,0); gm.castShadow=gm.receiveShadow=true; gm.userData.info='GABLE'; roof.add(gm); pick.push(gm);
  const vent=new THREE.Mesh(new THREE.BoxGeometry(.04,RF.bolong.h,RF.bolong.w),M.louvre); vent.position.set(gxw,RF.bolong.z+RF.bolong.h/2,-gy); roof.add(vent); /* 300 × 450 (M1005 E1) */
})();

/* ================= Siling, lampu & kipas (D4001, D9001) ================= */
const ceilG=new THREE.Group(); scene.add(ceilG);
const lightG=new THREE.Group(); scene.add(lightG);
const fans=[];
/* luar: sofit luaran juga diberi muka atas (dalam kumpulan bumbung) supaya tidak tembus pandang dari bawah cucur */
function siling(x1,y1,x2,y2,h,info,luar){
  const p=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,y2-y1),M.ceil); p.rotation.x=Math.PI/2; p.position.set((x1+x2)/2,h,-(y1+y2)/2);
  p.userData.info=info; ceilG.add(p); pick.push(p);
  if(luar){ const q=p.clone(); q.rotation.x=-Math.PI/2; q.position.y=h+.004; roof.add(q); }
}
/* Kotak r tolak semua slot (kotak selari paksi) → senarai kotak baki; digunakan untuk membuka slot poket pelmet pada siling */
function tolakKotak(r,slots){ let out=[r];
  for(const [sx1,sy1,sx2,sy2] of slots){ const nx=[];
    for(const [x1,y1,x2,y2] of out){ const a=Math.max(x1,sx1), b=Math.max(y1,sy1), c=Math.min(x2,sx2), d=Math.min(y2,sy2);
      if(c-a<1e-6||d-b<1e-6){ nx.push([x1,y1,x2,y2]); continue; }
      if(b-y1>1e-6) nx.push([x1,y1,x2,b]); if(y2-d>1e-6) nx.push([x1,d,x2,y2]); if(a-x1>1e-6) nx.push([x1,b,a,d]); if(x2-c>1e-6) nx.push([c,b,x2,d]); }
    out=nx; }
  return out; }
/* Bilik bertangga (lanai, yard): siling penuh termasuk di atas tangga (D4001) */
for(const rm of ROOMS){ if(!rm.c) continue;
  for(const r of (STAIRS.some(s=>s.id===rm.id)?[rm.full]:rm.r)) for(const q of tolakKotak(r,PELMET)) siling(...q,rm.ch,rm.c,LUARAN.has(rm.id));
}
for(const r of SOFIT) siling(...r,CEIL,'SOFFIT',true);
const ceilAt=(x,y)=>{ const rm=inRoom(x,y); return rm&&rm.ch?rm.ch:(rm&&rm.id==='balkoni'?FFL+2.4:CEIL); };
/* EF02: bingkai 3 lampu GU10 ≈ 100 × 256 mm; paksi panjang ∥ y di dapur, ∥ x di tempat lain (D9001) */
for(const [x,y] of DLS){ const rm=inRoom(x,y), dl=item(lightG,x,y,ceilAt(x,y)-0.004,rm&&rm.id==='dapur'?'y+':'x+','DL'); bx(dl,.256,.008,.1,M.cab,0,0,0); for(const dx of [-.078,0,.078]) cyl(dl,.032,.032,.012,M.lamp,dx,-.004,0,14); }
for(const [x,y] of CLS){ const cl=item(lightG,x,y,ceilAt(x,y),'x+','CL'); bx(cl,.1,.006,.1,M.cab,0,-.003,0); cyl(cl,.035,.035,.004,M.lamp,0,-.008,0,20); } /* v4: EF01 bingkai spotlight terbenam 100 × 100 (D9001, D9002) */
for(const [x,y,d,nb,hitam] of FANS){
  const f=item(lightG,x,y,ceilAt(x,y),'x+','FAN'), mat=hitam?M.black:M.cab, R=d/2, bl=R-.11; f.userData.butir=KIPAS_EF[d];
  cyl(f,.012,.012,.32,hitam?M.black:M.chrome,0,-.16,0,8); cyl(f,.11,.13,.12,mat,0,-.38,0,24);
  const rot=new THREE.Group(); rot.position.y=-.4; f.add(rot);
  for(let k=0;k<nb;k++){ const a=k*Math.PI*2/nb, b=bx(rot,bl,.012,.13,mat,Math.cos(a)*(.11+bl/2),0,-Math.sin(a)*(.11+bl/2)); b.rotation.y=a; }
  fans.push(rot);
}
for(const [x,y,face] of WFANS){ const g=item(lightG,x,y,FFL+2.1,face,'WFAN'); // Ø406 (16")
  bx(g,.06,.12,.12,M.cab,.03,0,0); bx(g,.14,.03,.03,M.cab,.1,0,0); const c=cyl(g,.203,.203,.09,M.cab,.2,-.02,0,28); c.rotation.z=Math.PI/2; const k=cyl(g,.19,.19,.01,M.metal,.25,-.02,0,28); k.rotation.z=Math.PI/2; }
/* Soket, suis & kotak sambungan (D9001, D9003): plat pada muka dinding terdekat */
function dindingDekat(x,y){ let best=null;
  for(const [x1,y1,x2,y2] of WALLS){ const h=Math.abs(y2-y1)<1e-6, a=h?x:y, lo=h?Math.min(x1,x2):Math.min(y1,y2), hi=h?Math.max(x1,x2):Math.max(y1,y2); if(a<lo-.1||a>hi+.1) continue;
    const off=h?y-y1:x-x1, d=Math.abs(off); if(d<.3&&(!best||d<best.d)) best={d,h,f:h?y1:x1,sg:off>=0?1:-1}; }
  return best; }
function plat(x,y,z,w,hh,info,mat){ const k=dindingDekat(x,y); if(!k) return null;
  const face=k.h?(k.sg>0?'y+':'y-'):(k.sg>0?'x+':'x-'), g=item(lightG,k.h?x:k.f+k.sg*T/2,k.h?k.f+k.sg*T/2:y,z,face,info); bx(g,.01,hh,w,mat||M.black,.005,0,0); return g; }
for(const [x,y,gang,h,wp] of SOKET){ const g=plat(x,y,FFL+h,gang===2?.146:.086,.086,wp?'SOKETW':'SOKET',wp?M.cab:M.black); if(g&&wp) bx(g,.045,.11,.16,M.glass,.03,0,0);
  if(g) g.userData.butir=(wp?'EF35 · 2-gang kalis cuaca':gang===2?'EF09 · 2-gang':'EF08 · 1-gang')+' · '+Math.round(h*1000)+' mm dari FFL'; }
for(const [x,y,j] of SUIS){ const g=plat(x,y,FFL+1.5,.086,.086,j==='DP'?'SUISDP':'SUIS'); if(g&&j!=='DP') g.userData.butir=j+'-gang'; }
for(const [x,y,h,j] of TITIK) plat(x,y,FFL+h+(j==='WH'?0:.075),.15,.15,j==='WH'?'TITIKWH':'TITIKAC',M.cab); /* A/C: tepi bawah kotak pada 2550, atas rata dengan atas unit dalam (D9004) */
/* Poket pelmet / cove (D4001 Detail 1 & 2): bumbung poket, dinding belakang birai pada slot + 100, bibir 50 di tepi slot, jalur LED di atas birai */
for(const [x1,y1,x2,y2,ch,ke,up] of PELMET){
  const g=tagged(ceilG,'PELMET'), t=.012, h=ke[0]==='y', sg=ke[1]==='+'?1:-1;
  const tepi=h?(sg>0?y2:y1):(sg>0?x2:x1), jalur=(o1,o2,z1,z2,mat,grp)=>{ const a=tepi+sg*Math.min(o1,o2), b=tepi+sg*Math.max(o1,o2), lo=Math.min(a,b), hi=Math.max(a,b);
    return h?boxPlan(x1,lo,x2,hi,z1,z2,mat,grp||g,false):boxPlan(lo,y1,hi,y2,z1,z2,mat,grp||g,false); };
  if(h) boxPlan(x1,Math.min(y1,tepi+sg*.1),x2,Math.max(y2,tepi+sg*.1),ch+up,ch+up+t,M.ceil,g,false); else boxPlan(Math.min(x1,tepi+sg*.1),y1,Math.max(x2,tepi+sg*.1),y2,ch+up,ch+up+t,M.ceil,g,false);
  jalur(.1,.1+t,ch,ch+up,M.ceil); jalur(0,t,ch,ch+.05,M.ceil); jalur(.03,.08,ch+.004,ch+.016,M.led,tagged(lightG,'LED'));
}
/* Trek lampu permukaan (D9001): rel hitam 30 × 35 mm di bawah siling */
(function(){ const g=tagged(lightG,'TRACK'), z1=CEIL-.035, z2=CEIL-.002, w=.015;
  for(const [x1,y1,x2,y2] of TRACK.loops){ boxPlan(x1-w,y1-w,x2+w,y1+w,z1,z2,M.black,g,false); boxPlan(x1-w,y2-w,x2+w,y2+w,z1,z2,M.black,g,false);
    boxPlan(x1-w,y1,x1+w,y2,z1,z2,M.black,g,false); boxPlan(x2-w,y1,x2+w,y2,z1,z2,M.black,g,false); }
  for(const [x1,y1,x2,y2] of TRACK.lines) boxPlan(Math.min(x1,x2)-w,y1-w,Math.max(x1,x2)+w,y2+w,z1,z2,M.black,g,false);
})();
function trekSelariY(x,y){ /* arah segmen trek terdekat: true jika selari paksi y */
  let best=1e9, selY=false; const uji=(x1,y1,x2,y2)=>{ const dx=Math.max(Math.min(x1,x2)-x,0,x-Math.max(x1,x2)), dy=Math.max(Math.min(y1,y2)-y,0,y-Math.max(y1,y2)), d=Math.hypot(dx,dy);
    if(d<best){ best=d; selY=Math.abs(x2-x1)<1e-6; } };
  for(const [x1,y1,x2,y2] of TRACK.loops){ uji(x1,y1,x2,y1); uji(x1,y2,x2,y2); uji(x1,y1,x1,y2); uji(x2,y1,x2,y2); }
  for(const [x1,y1,x2,y2] of TRACK.lines) uji(x1,y1,x2,y2);
  return selY; }
for(const [x,y,k] of SPOTS){
  const g=item(lightG,x,y,CEIL-.035,trekSelariY(x,y)?'y+':'x+',k==='p'?'PEND':'SPOT'); g.userData.butir=SPOT_JENIS[k];
  if(k==='p'){ cyl(g,.003,.003,.75,M.black,0,-.375,0,6); const sh=cyl(g,.07,.1,.16,M.black,0,-.82,0,20); sh.castShadow=false; cyl(g,.07,.07,.01,M.lamp,0,-.9,0,16); }
  else if(k==='l'){ bx(g,.3,.04,.04,M.black,0,-.03,0); bx(g,.28,.006,.025,M.lamp,0,-.052,0); }
  else if(k==='f'){ bx(g,.3,.045,.095,M.black,0,-.033,0); for(const dx of [-.095,0,.095]) cyl(g,.032,.032,.006,M.lamp,dx,-.058,0,14); } /* v4: liner floodlight = bar 301 × 95 dengan 3 kanta (D9001) */
  else { cyl(g,.012,.012,.05,M.black,0,-.025,0,8); const hd=cyl(g,.04,.04,.14,M.black,0,-.1,0,16); hd.rotation.z=.5; }
}
(function(){ const [x,y]=PENDL, g=item(lightG,x,y,CEIL,'x+','PENDL');
  cyl(g,.003,.003,.8,M.black,0,-.4,0,6); const sh=new THREE.Mesh(new THREE.SphereGeometry(.17,24,12,0,Math.PI*2,0,Math.PI/2)); sh.position.y=-.8; sh.material=M.rail.clone(); sh.material.side=THREE.DoubleSide; g.add(sh); cyl(g,.05,.05,.04,M.lamp,0,-.82,0,16); })();
for(const [x,y,face] of WLS){
  const g=item(lightG,x,y,FFL+2.1,face,'WL'); bx(g,.06,.16,.1,M.black,.03,0,0); bx(g,.03,.1,.08,M.lamp,.07,0,0);
}
for(const [x,y,face,h] of STEPL){ const g=item(lightG,x,y,h,face,'STEPL'); bx(g,.01,.05,.09,M.black,.005,0,0); bx(g,.006,.02,.07,M.lamp,.012,-.01,0); }

/* ================= Perabot (M1004; data PERABOT & PJENIS dalam data.js) ================= */
const furn=new THREE.Group(); scene.add(furn);
// Kotak bucu bulat: titik ditolak ke jejari r daripada kotak dalam; muka rata kekal rata, normal dikira terus
function rbox(g,w,h,d,r,mat,x,y,z){
  r=Math.max(.001,Math.min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4));
  const geo=new THREE.BoxGeometry(2,2,2,4,4,4), P=geo.attributes.position, N=geo.attributes.normal, H=[w/2,h/2,d/2], v=new THREE.Vector3(), c=new THREE.Vector3();
  const map=(u,Hh)=>{ const a=Math.abs(u); return Math.sign(u)*(a<=.5?a/.5*(Hh-r):Hh-r+r*(a-.5)/.5); };
  for(let i=0;i<P.count;i++){
    v.set(map(P.getX(i),H[0]),map(P.getY(i),H[1]),map(P.getZ(i),H[2]));
    c.set(Math.max(r-H[0],Math.min(H[0]-r,v.x)),Math.max(r-H[1],Math.min(H[1]-r,v.y)),Math.max(r-H[2],Math.min(H[2]-r,v.z)));
    v.sub(c); if(v.lengthSq()>1e-12){ v.normalize(); N.setXYZ(i,v.x,v.y,v.z); v.multiplyScalar(r); }
    P.setXYZ(i,c.x+v.x,c.y+v.y,c.z+v.z);
  }
  const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; g.add(m); return m;
}
const ruangDi=(x,y)=>ROOMS.find(r=>r.r.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d));
const sudutF=f=>typeof f==='number'?f*Math.PI/180:FACE[f||'x+'];
// Kotak dalam koordinat pelan [x1,y1,x2,y2] → kotak tempatan kumpulan perabot (untuk arah paksi sahaja)
function kotakL(g,x1,y1,x2,y2,z1,z2,r,mat){
  const th=g.rotation.y, cs=Math.round(Math.cos(th)), sn=Math.round(Math.sin(th)), cx=g.position.x, cy=-g.position.z;
  const L=(px,py)=>{ const dx=px-cx, dy=py-cy; return [dx*cs+dy*sn, dx*sn-dy*cs]; };
  const a=L(x1,y1), b=L(x2,y2), lx1=Math.min(a[0],b[0]), lx2=Math.max(a[0],b[0]), lz1=Math.min(a[1],b[1]), lz2=Math.max(a[1],b[1]);
  return r?rbox(g,lx2-lx1,z2-z1,lz2-lz1,r,mat,(lx1+lx2)/2,(z1+z2)/2,(lz1+lz2)/2):bx(g,lx2-lx1,z2-z1,lz2-lz1,mat,(lx1+lx2)/2,(z1+z2)/2,(lz1+lz2)/2);
}
const hitam2=M.black.clone(); hitam2.side=THREE.DoubleSide;
const KAKI4=[[1,1],[1,-1],[-1,1],[-1,-1]];
// Pembina ikut jenis: kumpulan tempatan, hadapan = +x, lebar = z, asal di lantai tengah kotak; D = dalam (x), W = lebar (z)
const BINA={
  katil(g,D,W,e){ const hb=.05, dbl=e.j==='katil2';
    rbox(g,hb,1.076,W,.012,M.fabric2,-D/2+hb/2,.538,0);              // kepala katil 1076 (B-B)
    bx(g,D-hb-.14,.06,W-.14,M.black,hb/2,.03,0);                      // plint tersorok
    rbox(g,D-hb,.24,W,.015,M.fabric2,hb/2,.18,0);                     // dasar hingga 300
    rbox(g,D-hb-.03,.25,W-.03,.045,M.linen,hb/2,.425,0);              // tilam hingga ≈550
    for(const z of dbl?[-W/4,W/4]:[0]) rbox(g,.34,.13,dbl?W/2-.1:W-.22,.06,M.pillow,-D/2+hb+.22,.615,z);
    rbox(g,D*.3,.03,W-.004,.012,M[e.sel||'throwA'],D/2-D*.15-.005,.555,0); },
  mejasisi(g,D,W){ rbox(g,D-.012,.44,W,.008,M.oak,-.006,.28,0);
    for(const [a,b] of KAKI4) bx(g,.03,.06,.03,M.black,a*(D/2-.04),.03,b*(W/2-.04));
    bx(g,.004,.006,W-.04,M.wood2,D/2-.011,.33,0); bx(g,.01,.012,.1,M.black,D/2-.005,.415,0);
    cyl(g,.055,.07,.03,M.black,0,.515,0,16); cyl(g,.007,.007,.2,M.black,0,.63,0,8); cyl(g,.13,.1545,.2,M.linen,0,.8,0,24); }, // lampu Ø309
  mejatulis(g,D,W){ rbox(g,D,.03,W,.006,M.oak,0,.735,0);
    for(const s of [-1,1]) bx(g,D-.04,.72,.025,M.oak,0,.36,s*(W/2-.0125));
    bx(g,.02,.32,W-.05,M.oak,-D/2+.03,.55,0); },
  kerusi(g,D,W){ for(const [a,b] of KAKI4) cyl(g,.015,.012,.4,M.wood2,a*(D/2-.07),.2,b*(W/2-.07),8);
    rbox(g,D-.06,.1,W-.16,.03,M.fabric2,.03,.45,0);
    rbox(g,.09,.38,W,.035,M.fabric2,-D/2+.045,.61,0);
    for(const s of [-1,1]) rbox(g,D-.09,.18,.08,.03,M.fabric2,0,.55,s*(W/2-.04)); },
  almari(g,D,W){ const H=PJENIS.almari.h;
    bx(g,D-.07,.1,W-.02,M.wood2,-.035,.05,0); bx(g,D-.02,H-.1,W,M.oak,-.01,.1+(H-.1)/2,0);
    const n=Math.max(1,Math.round(W/.5));
    for(let k=1;k<n;k++) bx(g,.006,H-.14,.004,M.wood2,D/2-.02,.1+(H-.1)/2,-W/2+k*W/n);
    for(let k=0;k<n;k++) bx(g,.015,.32,.015,M.black,D/2-.0075,1.1,-W/2+(k+.5)*W/n+(n>1?(k%2?-1:1)*(W/n/2-.05):0)); },
  almariT(g,D,W){ const H=PJENIS.almariT.h, t=.018;
    for(const s of [-1,1]) bx(g,D,H,t,M.oak,0,H/2,s*(W/2-t/2));
    bx(g,D,t,W,M.oak,0,H-t/2,0); bx(g,.012,H,W-2*t,M.oak,-D/2+.006,H/2,0);
    bx(g,D-.03,.1,W-2*t,M.wood2,-.015,.05,0); bx(g,D-.012,t,W-2*t,M.oak,.006,.1+t/2,0); bx(g,D-.012,t,W-2*t,M.oak,.006,2.3,0);
    const rl=cyl(g,.012,.012,W-2*t,M.chrome,0,2.2,0,8); rl.rotation.x=Math.PI/2;
    [M.throwA,M.linen,M.fabric2,M.throwB,M.fabric].forEach((m,k)=>{ const h=.95-.12*(k%2); rbox(g,.44,h,.035,.012,m,0,2.16-h/2,-W/2+t+.06+k*(W-2*t-.12)/4); }); },
  solek(g,D,W){ rbox(g,D,.05,W,.005,M.oak,0,.845,0); bx(g,D-.02,.13,W-.02,M.oak,-.01,.755,0);
    bx(g,.004,.004,W-.06,M.wood2,D/2-.018,.73,0); bx(g,.012,.012,.16,M.black,D/2-.008,.73,0); },
  laci(g,D,W,e){ const H=PJENIS.laci.h;
    bx(g,D-.07,.1,W-.02,M.wood2,-.035,.05,0); bx(g,D-.02,H-.1,W,M.oak,-.01,.1+(H-.1)/2,0);
    const cx=g.position.x, z0=-W/2, cuts=[(e.bahagi||[])[0]-cx+W/2]; // pembahagi M1004 (paksi z = +x pelan bagi 'y+')
    const parts=[[0,cuts[0]],[cuts[0],W]];
    for(const [a,b] of parts){ const n=Math.max(1,Math.round((b-a)/.45));
      for(let k=0;k<=n;k++) if(k>0&&k<n||(k===n&&b<W)) bx(g,.006,H-.12,.004,M.wood2,D/2-.02,.1+(H-.1)/2,z0+a+k*(b-a)/n);
      for(let r=0;r<3;r++) for(let k=0;k<n;k++){ const zc=z0+a+(k+.5)*(b-a)/n, yc=.1+(r+.5)*(H-.1)/3; cyl(g,.012,.012,.02,M.black,D/2-.01,yc,zc,10).rotation.z=Math.PI/2; } }
    for(let r=1;r<3;r++) bx(g,.006,.004,W-.02,M.wood2,D/2-.02,.1+r*(H-.1)/3,0); },
  panel(g,D,W){ bx(g,D,PJENIS.panel.h,W,M.oak,0,PJENIS.panel.h/2,0); },
  kabtv3(g,D,W){ const H=PJENIS.kabtv3.h; bx(g,D-.064,.1,W-.02,M.wood2,-.032,.05,0); bx(g,D-.014,H-.1,W,M.wood2,-.007,.1+(H-.1)/2,0);
    const n=Math.max(1,Math.round(W/.6)); for(let k=1;k<n;k++) bx(g,.006,H-.14,.004,M.black,D/2-.014,.1+(H-.1)/2,-W/2+k*W/n);
    for(let k=0;k<n;k++) bx(g,.012,.012,.18,M.black,D/2-.006,H-.08,-W/2+(k+.5)*W/n); },
  konsol(g,D,W){ rbox(g,D,.03,W,.005,M.oak,0,.735,0); bx(g,D-.02,.16,W-.04,M.oak,0,.64,0);
    for(const [a,b] of KAKI4) bx(g,.035,.72,.035,M.black,a*(D/2-.03),.36,b*(W/2-.03));
    bx(g,.004,.14,.004,M.wood2,D/2-.01,.64,0); for(const s of [-1,1]) bx(g,.01,.012,.12,M.black,D/2-.005,.64,s*W/4); },
  kabtv(g,D,W){ const H=PJENIS.kabtv.h; bx(g,D-.064,.06,W-.02,M.black,-.032,.03,0); bx(g,D-.014,H-.06,W,M.wood2,-.007,.06+(H-.06)/2,0);
    const n=Math.max(1,Math.round(W/.5)); for(let k=1;k<n;k++) bx(g,.006,H-.1,.004,M.black,D/2-.014,.06+(H-.06)/2,-W/2+k*W/n);
    for(let k=0;k<n;k++) bx(g,.012,.012,.16,M.black,D/2-.006,H-.07,-W/2+(k+.5)*W/n); },
  sofa(g){ // ikut M1004 (pelan) dan keratan A-A; dibina dalam koordinat pelan
    const f=M.fabric, X1=8.773, X2=11.922, Y1=5.280, YS=6.055, YC=6.905, XA=8.874, XB=11.821, XC=11.173, YB=5.382;
    for(const [x,y] of [[X1+.04,Y1+.04],[X2-.04,Y1+.04],[X1+.04,YS-.04],[XC+.04,YS-.04],[XC+.04,YC-.04],[X2-.04,YC-.04]]) kotakL(g,x-.02,y-.02,x+.02,y+.02,0,.11,0,M.black);
    kotakL(g,XA,YB,XB,YS,.11,.23,.015,f); kotakL(g,XC,YS,XB,YC,.11,.23,.015,f);   // dasar
    kotakL(g,X1,Y1,X2,YB,.11,.716,.03,f);                                       // sandaran 716
    kotakL(g,X1,Y1,XA,YS,.11,.481,.035,f); kotakL(g,XB,Y1,X2,YC,.11,.481,.035,f); // lengan 481
    const s=(XC-XA)/3; for(let k=0;k<3;k++){ kotakL(g,XA+k*s+.005,YB,XA+(k+1)*s-.005,YS,.23,.375,.05,f); kotakL(g,XA+k*s+.01,YB,XA+(k+1)*s-.01,YB+.17,.375,.68,.06,f); }
    kotakL(g,XC+.005,YB,XB,YC,.23,.375,.05,f); kotakL(g,XC+.01,YB,XB-.01,YB+.17,.375,.68,.06,f); },
  mejamakan(g,D,W){ rbox(g,D,.03,W,.008,M.oak,0,.785,0);
    for(const s of [-1,1]){ bx(g,D-.14,.077,.025,M.oak,0,.7315,s*(W/2-.07)); bx(g,.025,.077,W-.14,M.oak,s*(D/2-.07),.7315,0); }
    for(const [a,b] of KAKI4) bx(g,.06,.77,.06,M.oak,a*(D/2-.09),.385,b*(W/2-.09)); },
  kerusimakan(g,D,W){ rbox(g,D-.03,.05,W,.012,M.fabric,.015,.405,0);
    for(const s of [-1,1]){ bx(g,.03,.38,.03,M.oak,D/2-.035,.19,s*(W/2-.015)); bx(g,.03,.98,.03,M.oak,-D/2+.015,.49,s*(W/2-.015)); bx(g,D-.06,.05,.02,M.oak,0,.355,s*(W/2-.02)); }
    bx(g,.03,.08,W-.06,M.oak,-D/2+.015,.93,0); bx(g,.025,.04,W-.06,M.oak,-D/2+.015,.6,0);
    for(const z of [-.13,-.045,.045,.13]) bx(g,.015,.29,.025,M.oak,-D/2+.015,.745,z*(W/.4)); },
  mejalanai(g,D,W){ rbox(g,D,.03,W,.008,M.oak,0,.728,0);
    for(const s of [-1,1]){ bx(g,D-.08,.05,.02,M.black,0,.688,s*(W/2-.04)); bx(g,.02,.05,W-.08,M.black,s*(D/2-.04),.688,0); }
    for(const [a,b] of KAKI4) bx(g,.03,.713,.03,M.black,a*(D/2-.03),.3565,b*(W/2-.03)); },
  kerusilanai(g,D){ const R=D/2;
    for(const a of [45,135,225,315]){ const t=a*Math.PI/180; bx(g,.025,.33,.025,M.black,Math.cos(t)*.2,.165,Math.sin(t)*.2); }
    cyl(g,.26,.26,.03,M.black,0,.335,0,28); cyl(g,.25,.25,.012,M.oak,0,.356,0,28);
    for(let t=115;t<=245;t+=16.25){ const a=t*Math.PI/180; bx(g,.022,.5,.05,M.oak,Math.cos(a)*(R-.035),.6,Math.sin(a)*(R-.035)).rotation.y=-a; }
    for(const y of [.865,.5]){ const m=new THREE.Mesh(new THREE.CylinderGeometry(R-.012,R-.012,.03,24,1,true,(90-245)*Math.PI/180,130*Math.PI/180),hitam2); m.position.y=y; m.castShadow=true; g.add(m); } }
};
// Model 3D Blender (GLB, v2/alat/perabot/bina.py): dibina pada saiz wakil dalam nama fail (jenis-DxW mm), asal di lantai
// tengah kotak pelan; diskalakan tepat ke D × W (beza ≤10 mm), tinggi tidak diubah. Bahan ikut nama kunci M; 'sel' = M[e.sel].
// Bentuk ringkas BINA disembunyikan apabila model dimuat (lapisan "Perabot terperinci").
const GLBP={}, glbG=[];
function setGLB(on){ for(const g of glbG){ const m=g.userData.glb; for(const ch of g.children) ch.visible=ch===m?on:!on; } }
function pasangGLB(g,id,D,W,sel){
  if(!THREE.GLTFLoader) return;
  if(!GLBP[id]) GLBP[id]=new Promise((ok,no)=>new THREE.GLTFLoader().load('model/perabot/'+id+'.glb',r=>ok(r.scene),undefined,no));
  GLBP[id].then(sc=>{ const m=sc.clone(true), w=/-(\d+)x(\d+)$/.exec(id);
    if(w) m.scale.set(D*1000/+w[1],1,W*1000/+w[2]);
    m.traverse(o=>{ if(!o.isMesh) return; const k=o.material.name; o.material=k==='sel'?M[sel||'throwA']:(M[k]||o.material); o.castShadow=o.receiveShadow=true; });
    g.add(m); g.userData.glb=m; glbG.push(g); setGLB(typeof S==='undefined'||S.glb);
  }).catch(()=>{});
}
const mm=v=>Math.round(v*1000);
for(const e of PERABOT){
  const J=PJENIS[e.j], [x1,y1,x2,y2]=e.b, cx=(x1+x2)/2, cy=(y1+y2)/2, rm=ruangDi(cx,cy), lv=rm?rm.lv:FFL;
  const rows=[['Ruang',rm?rm.n:'—'],['Saiz pelan',mm(Math.max(x2-x1,y2-y1))+' × '+mm(Math.min(x2-x1,y2-y1))+' mm (M1004)'],['Tinggi',e.tinggi||J.tinggi]];
  if(e.glb) rows.push(['Bentuk','Model 3D Blender; saiz luar tepat ke M1004 dan keratan, butiran (laci, kusyen, pemegang) anggaran']);
  rows.push(['Skop','Indikatif; perabot di luar skop tender']);
  const info={t:e.t||J.t,ref:'M1004'+(/keratan/.test(e.tinggi||J.tinggi)?' · M1006':''),rows};
  if(e.j==='tv'){ const g=tagged(furn,info); boxPlan(x1,y1,x2,y2,lv+e.z[0],lv+e.z[1],M.screen,g);
    if(e.kaki){ const [a,b,c,d]=e.kaki; boxPlan(a,b,c,d,lv+e.kz,lv+e.z[0],M.black,g); } continue; }
  if(e.j==='ambal'){ boxPlan(x1,y1,x2,y2,lv+.001,lv+.012,e.b[0]>12?M.rug2:M.rug,tagged(furn,info)); continue; }
  const g=item(furn,cx,cy,lv,'x+',info); g.rotation.y=sudutF(e.f);
  const lurus=typeof e.f!=='number'||e.f%90===0, sx=Math.abs(Math.cos(g.rotation.y))>.5;
  const D=!lurus||sx?x2-x1:y2-y1, W=!lurus||sx?y2-y1:x2-x1;
  (BINA[e.j]||BINA[e.j.replace(/\d$/,'')])(g,D,W,e);
  if(e.glb) pasangGLB(g,e.glb,D,W,e.sel);
}
// Dapur (M1004, M1006-4) — kaunter U 900 (A-A), hob & sinki di bawah W5, peti sejuk dua pintu di sebelah GD2; ukuran dalam DAPUR
(function(){ const g=tagged(furn,'KIT'), K=DAPUR, [a1,b1,c1,d1]=K.kaki1, [a2,b2,c2,d2]=K.larian, [a3,b3,c3,d3]=K.kaki2;
  // badan kabinet diundur 20 mm dari tepi kaunter pada sisi yang terdedah
  boxPlan(a1,b1+.02,c1-.02,d1,FFL,FFL+.86,M.kcab,g); boxPlan(a1,b1,c1,d1,FFL+.86,FFL+.9,M.counter,g);
  boxPlan(a2,b2+.02,c2,d2,FFL,FFL+.86,M.kcab,g); boxPlan(a2,b2,c2,d2,FFL+.86,FFL+.9,M.counter,g);
  boxPlan(a3+.02,b3+.02,c3,d3,FFL,FFL+.86,M.kcab,g); boxPlan(a3,b3,c3,d3,FFL+.86,FFL+.9,M.counter,g); // kaki di dinding ruang makan (keratan 1-2)
  boxPlan(4.675,6.3,5.025,7.22,FFL+2.0,FFL+2.6,M.kcab2,g); boxPlan(4.675,6.155,5.025,7.22,FFL+1.6,FFL+2.0,M.kcab2,g); // kabinet atas & kabinet microwave y 6.155–7.22 (keratan 1-2); bahagian atas peti sejuk ditinggalkan untuk unit AC (D9003)
  boxPlan(4.66,6.15,4.675,6.69,FFL+1.62,FFL+1.94,M.black,g);
  boxPlan(2.32,7.275,2.381,7.725,FFL+1.6,FFL+2.6,M.kcab2,g); boxPlan(2.381,7.275,3.446,7.725,FFL+1.7,FFL+2.6,M.kcab2,g); boxPlan(3.446,7.275,5.025,7.725,FFL+1.6,FFL+2.6,M.kcab2,g);
  boxPlan(2.32,7.325,5.025,7.725,FFL+2.6,CEIL,M.ceil||M.wallIn,g); /* v4: kabinet atas 450 dalam, bawah FFL+1600 (FFL+1700 di atas hob, hud 100 di bawahnya) + bulkhead (A-A, 1-2) */
  const [h1,h2,h3,h4]=K.hob, [s1,s2,s3,s4]=K.sinki;
  boxPlan(h1,h2,h3,h4,FFL+.9,FFL+.91,M.black,g); boxPlan(2.381,7.275,3.446,7.725,FFL+1.6,FFL+1.7,M.steel,g); // hob & hud (hud x 2.381–3.446, FFL+1600 → 1700: A-A)
  boxPlan(s1,s2,s3,s4,FFL+.86,FFL+.905,M.steel,g); cyl(g,.015,.015,.28,M.chrome,(s1+s3)/2,FFL+1.04,-(s4+.05),8);
  const [p1,p2,p3,p4]=K.peti, fr=tagged(furn,{t:'Peti sejuk dua pintu',ref:'M1004 · M1006-4',rows:[['Saiz pelan',mm(p4-p2)+' × '+mm(p3-p1)+' mm (M1004)'],['Tinggi','≈1900 mm (keratan 1-2)'],['Lokasi','Di sebelah pintu GD2']]});
  boxPlan(p1,p2,p3,p4,FFL,FFL+1.9,M.steel,fr); boxPlan(p1-.005,(p2+p4)/2-.005,p1,(p2+p4)/2+.005,FFL+.2,FFL+1.8,M.black,fr,false);
  // Dobi yard (keratan 1-1): 2 mesin muat depan di bawah kaunter 900, kabinet atas + rak terbuka, di dinding dapur
  const wm=tagged(furn,{t:'Ruang dobi yard',ref:'M1006-3 (keratan 1-1) · M1004',rows:[['Mesin','2 unit muat depan (≈600 mm setiap satu) di bawah kaunter'],['Kaunter','Tinggi ≈900 mm, y 6.10–7.72 m'],['Kabinet atas','≈1520–2500 mm dari lantai yard; rak terbuka di hujung dekat WT']]});
  boxPlan(1.125,6.1,1.725,7.72,.45+.86,.45+.9,M.counter,wm);
  for(const [a,b] of [[6.17,6.72],[6.77,7.32]]){ boxPlan(1.15,a,1.72,b,.45,.45+.85,M.porcelain,wm); cyl(wm,.17,.17,.01,M.black,1.145,.45+.42,-(a+b)/2,24).rotation.z=Math.PI/2; }
  boxPlan(1.375,6.1,1.725,7.24,.45+1.52,.45+2.5,M.kcab2,wm); boxPlan(1.375,7.24,1.725,7.72,.45+2.48,.45+2.5,M.kcab2,wm);
  for(const h of [1.52,1.85,2.17]) boxPlan(1.375,7.24,1.725,7.72,.45+h,.45+h+.02,M.kcab2,wm);
})();

/* ================= Sanitari (D2001–D2008) ================= */
const san=new THREE.Group(); scene.add(san);
/* Sinki dapur kontrak KS (M1002, D2001): dipaparkan apabila lapisan Perabot dimatikan (ui.js sync) */
const ksG=tagged(san,'KS');
(function(){ const [x1,y1,x2,y2]=SINKI_KS.b, z=FFL+.9; boxPlan(x1,y1,x2,y2,z-.03,z,M.steel,ksG);
  for(const [a,b,c,d] of SINKI_KS.mangkuk){ boxPlan(a,b,c,d,z-.2,z-.19,M.steel,ksG); boxPlan(a,b,c,d,z-.001,z+.002,M.metal,ksG,false); for(const [p,q,r,t] of [[a-.01,b,a,d],[c,b,c+.01,d],[a,b-.01,c,b],[a,d,c,d+.01]]) boxPlan(p,q,r,t,z-.2,z-.03,M.steel,ksG,false); }
  for(let k=0;k<5;k++) boxPlan(x1+.06,y1+.1+k*.075,3.02,y1+.11+k*.075,z,z+.004,M.metal,ksG,false); // alur papan toskan
  for(const x of [x1+.1,x2-.1]){ boxPlan(x-.015,y1+.05,x+.015,y2,z-.07,z-.03,M.frame,ksG,false); boxPlan(x-.015,y2-.03,x+.015,y2,z-.4,z-.03,M.frame,ksG,false); } // pendakap dinding
  cyl(ksG,.015,.015,.3,M.chrome,SINKI_KS.pili[0],z+.15,-SINKI_KS.pili[1],10); bx(ksG,.02,.02,.16,M.chrome,SINKI_KS.pili[0],z+.29,-(SINKI_KS.pili[1]-.08)); })();
function wc(px,py,face,info,close){ const g=item(san,px,py,.45,face,info);
  const ped=cyl(g,.14,.12,.38,M.porcelain,.38,.19,0,24); ped.scale.set(1.35,1,1);
  const bowl=cyl(g,.2,.17,.06,M.porcelain,.4,.41,0,28); bowl.scale.set(1.3,1,1);
  bx(g,.2,close?.42:.3,.4,M.porcelain,.11,close?.518:.578,0); return g; } /* v4: atas tangki 728 dari lantai bilik air (D2003 A-A, D2006) */
function wallBasin(px,py,face,info){ const g=item(san,px,py,.45,face,info); // B2 345 × 305 × 125, tepi atas 850 dari lantai bilik air (D2005, D2008)
  bx(g,.305,.125,.345,M.porcelain,.1525,.7875,0); cyl(g,.012,.012,.12,M.chrome,.06,.91,0,8); cyl(g,.02,.02,.3,M.chrome,.12,.575,0,10); return g; }
/* Pancuran: pembancuh / tuil 1000; SHW1 rel gelangsar hingga 1800; SHW2 lengan pancuran 2100 (D2003, D2004, D2005, D2007) */
function shower(px,py,face,info,bar){ const g=item(san,px,py,.45,face,info);
  bx(g,.05,.16,.1,M.chrome,.03,1.0,0);
  if(bar){ cyl(g,.012,.012,.8,M.chrome,.04,1.4,0,8); } else { bx(g,.15,.02,.02,M.chrome,.08,2.1,0); }
  const hd=cyl(g,.1,.1,.02,M.chrome,bar?.12:.16,bar?1.69:2.08,0,20); if(bar) hd.rotation.z=.4; return g; }
function wths(px,py,face,sisi){ const g=item(san,px,py,.45,face,'WTHS'), dz=(sisi||1)*.1; bx(g,.06,.1,.1,M.chrome,.03,.65,0); /* v4: pili 650; pemegang semburan 100 di sisi tandas pada aras pili, hos tergantung hingga ≈ 300 (D2005, D2007) */
  bx(g,.035,.09,.03,M.chrome,.02,.665,dz); cyl(g,.012,.012,.1,M.chrome,.05,.67,dz,8).rotation.z=Math.PI/2.6; cyl(g,.005,.005,.36,M.chrome,.03,.48,dz,6); return g; }
// Bilik air 1 (D2002–D2004): paksi WC 350 dari muka kemasan dinding grid 9.3; HB +275; sinki & cermin +475
wc(9.75,.075,'y+','WC1',false);
(function(){ const hb=item(san,10.025,.075,.45,'y+','HB'); bx(hb,.04,.1,.06,M.chrome,.02,.55,0); cyl(hb,.015,.015,.15,M.chrome,.04,.48,0,8); })();
/* Kaunter B1 700 × 550, atas kaunter 710 (tebal 100), tepi atas mangkuk 850 dari lantai bilik air (D2002, D2003 B-B) */
(function(){ const g=tagged(san,'B1'); boxPlan(10.15,.1,10.85,.65,BASE+.61,BASE+.71,M.tileCounter,g);
  const b=cyl(g,.21,.17,.14,M.porcelain,10.5,BASE+.78,-.4,28); cyl(g,.012,.012,.3,M.chrome,10.5,BASE+.86,-.16,8); })();
/* Cermin MR bujur menegak 500 × 900, tepi bawah 1000 dan atas 1900 dari lantai bilik air, paksi x 10.50 (D2003 B-B, D2004 C-C) */
(function(){ const g=item(san,10.5,.076,BASE+1.45,'y+','MR'); const gl=new THREE.Mesh(new THREE.CircleGeometry(.27,40),M.mirrorGlow); gl.rotation.y=Math.PI/2; gl.scale.set(1,1.74,1); gl.position.x=.005; g.add(gl);
  const mi=new THREE.Mesh(new THREE.CircleGeometry(.25,40),M.mirror); mi.rotation.y=Math.PI/2; mi.scale.set(1,1.8,1); mi.position.x=.012; g.add(mi); })();
shower(9.375,1.25,'x+','SHW1',true);
(function(){ const g=tagged(san,'FT1'); boxPlan(9.455,.95,9.525,1.55,.45,.456,M.steel,g,false); })(); // FT1 linear 600 × 70, paksi 90 dari muka kemasan
// Bilik air 2 (D2005, D2006): tembok rendah 900 tinggi sepanjang dinding grid C; WC bersandar padanya, paksi x 6.60
(function(){ const g=tagged(san,'LEDGE'); boxPlan(6.075,.075,7.125,.225,.45,.45+.9,M.tileW,g); boxPlan(6.075,.075,7.125,.235,.45+.9,.45+.92,M.tileCounter,g); })();
wc(6.6,.225,'y+','WC2',true); wallBasin(7.125,1.275,'x-','B2'); shower(6.075,1.26,'x+','SHW2',false);
(function(){ const g=tagged(san,'FT2'); boxPlan(6.1,.998,6.23,1.125,.45,.456,M.steel,g,false); })();
wths(7.125,.95,'x-',-1);
// Bilik air 3 (D2007, D2008): zon cangkung di atas pelantar +75, lebar 800 dari dinding grid 1, hidung tangga bulat
(function(){ const g=tagged(san,'PELANTAR'); boxPlan(.075,3.975,.8625,5.025,.45,.525,M.tileW,g);
  const n=new THREE.Mesh(new THREE.CylinderGeometry(.0375,.0375,1.05,12),M.nose||M.tileCounter); n.rotation.x=Math.PI/2; n.position.set(.8625,.4875,-4.5); n.castShadow=true; g.add(n); })();
(function(){ const g=item(san,.075,4.5,.525,'x+','SQ');
  const p=bx(g,.54,.03,.39,M.porcelain,.445,.015,0); /* v4: blok pelan 540 × 390, 150 dari muka kemasan grid 1 (D2007) */ const h=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.031,20),M.black); h.scale.set(1.5,1,.9); h.position.set(.45,.016,0); g.add(h);
  bx(g,.18,.33,.495,M.porcelain,.09,1.31,0); cyl(g,.015,.015,1.145,M.porcelain,.1,.5725,.12,8); })(); // tangki simbah: bawah 1145 dari pelantar (1220 dari lantai), ≈495 × 330 × 180
wallBasin(1.425,3.975,'y+','B2');
wths(1.125,3.975,'y+',-1);
shower(1.275,5.025,'y-','SHW2',false);
(function(){ const g=tagged(san,'FT2'); boxPlan(.9,4.875,1.03,5.0,.45,.456,M.steel,g,false); })();
/* Aksesori (D2001–D2008): TH1 cangkuk 1500, TH2 gelang tuala 1350, TH3 cangkuk 1600, WT1 600 dari lantai bilik air */
function hook(px,py,face,h,info){ const g=item(san,px,py,.45+h,face,info); bx(g,.02,.06,.03,M.chrome,.01,0,0); for(const dz of [-.025,.025]) bx(g,.05,.012,.012,M.chrome,.03,.01,dz); return g; }
hook(10.5,1.725,'y-',1.5,'TH1'); hook(6.075,.825,'x+',1.6,'TH3'); hook(.825,5.025,'y-',1.6,'TH3');
(function(){ const g=item(san,10.875,.35,.45+1.35,'x-','TH2'); bx(g,.02,.05,.03,M.chrome,.01,0,0); const r=new THREE.Mesh(new THREE.TorusGeometry(.1,.008,8,32),M.chrome); r.rotation.y=Math.PI/2; r.position.set(.035,-.095,0); g.add(r); })(); /* v4: braket 1350, pusat gelang ≈ 1255 (D2003 B-B) */
/* v4: injap AV / IV1 / IV2 dan titik TP (D2001, D2002–D2008, D2012) */
for(const [j,x,y,z,face,di,aras] of INJAP){ const g=item(san,x,y,z,face,j); g.userData.butir=di+' · aras: '+aras;
  if(j==='AV'){ cyl(g,.014,.014,.04,M.chrome,.02,0,0,10).rotation.z=Math.PI/2; bx(g,.02,.02,.035,M.chrome,.045,0,0); cyl(g,.005,.005,.12,M.chrome,.045,.06,0,6); }
  else if(j==='TP'){ cyl(g,.03,.03,.006,M.chrome,.003,0,0,16).rotation.z=Math.PI/2; cyl(g,.012,.012,.03,M.metal,.018,0,0,8).rotation.z=Math.PI/2; }
  else { cyl(g,.035,.035,.008,M.chrome,.004,0,0,18).rotation.z=Math.PI/2; cyl(g,.012,.012,.04,M.chrome,.025,0,0,8).rotation.z=Math.PI/2; bx(g,.012,.014,.06,j==='IV2'?M.black:M.chrome,.05,0,0); } }
(function(){ const g=item(san,10.275,1.725,.45+.6,'y-','WT1'); bx(g,.03,.06,.06,M.chrome,.015,0,0); bx(g,.1,.025,.025,M.chrome,.06,-.01,0); bx(g,.025,.03,.025,M.chrome,.1,-.03,0); })();


/* ================= Penghawa dingin (D9003, D9004): unit dalam 150 di bawah siling; unit luar atas pendakap, 2600 dari tanah ================= */
const acG=new THREE.Group(); scene.add(acG); /* v4: lapisan Elektrik & A/C, bukan Perabot */
(function(){
  for(const [x1,y1,x2,y2] of AC.inside){ const g=tagged(acG,'AC'); boxPlan(x1,y1,x2,y2,FFL+2.4,FFL+2.7,M.cab,g);
    const along=x2-x1<y2-y1, inX=x1<1?1:(x2>14.9||(x1>5.1&&x1<5.2)?1:-1); // sisi muka unit (ke dalam bilik)
    if(along){ const fx=inX>0?x2+.002:x1-.002; boxPlan(fx-.002,y1+.04,fx+.002,y2-.04,FFL+2.43,FFL+2.46,M.black,g,false); }
    else { const fy=y1<1?y2+.002:y1-.002; boxPlan(x1+.04,fy-.002,x2-.04,fy+.002,FFL+2.43,FFL+2.46,M.black,g,false); } }
  for(const [x1,y1,x2,y2] of AC.outside){ const g=tagged(acG,'ACL'), z1=2.61, z2=3.25;
    const wide=x2-x1>y2-y1, out=wide?(y1>=7.8?1:-1):-1; // arah keluar dari dinding
    const wall=wide?(out>0?7.875:-.075):-.075, face=wide?(out>0?y2:y1):x1; // pendakap dari muka dinding, unit 150 dari dinding
    boxPlan(x1,y1,x2,y2,z1+.04,z2,M.cab,g);
    /* pendakap keluli: dua lengan di bawah unit */
    for(const t of [.15,.85]){ if(wide){ const x=x1+(x2-x1)*t; boxPlan(x-.02,Math.min(wall,face),x+.02,Math.max(wall,face),z1,z1+.04,M.frame,g,false); }
      else { const y=y1+(y2-y1)*t; boxPlan(x1,y-.02,wall,y+.02,z1,z1+.04,M.frame,g,false); } }
    const fan=new THREE.Mesh(new THREE.CircleGeometry(.17,24),M.black);
    if(wide){ fan.position.set((x1+x2)/2+.12,(z1+z2)/2,-(face+out*.002)); if(out>0) fan.rotation.y=Math.PI; }
    else { fan.position.set(x1-.002,(z1+z2)/2,-((y1+y2)/2+.12)); fan.rotation.y=-Math.PI/2; }
    g.add(fan); }
})();

/* ================= Paip udara VP & papan agihan DB ================= */
for(const v of VPIPE){
  const top=(roofTop(v.x,v.y)||PLATE)+.6, g=item(house,v.x,v.y,0,'x+','VP'); // Ø100, 600 di atas bumbung (M1001, D5001), hitam EC06 (D1008)
  cyl(g,.05,.05,top,M.rail,0,top/2,0,14); cyl(g,.08,.08,.07,M.rail,0,top+.035,0,14); /* v4: kowl di atas hujung paip, ≈ 70 mm (M1005, M1006) */
  for(const z of [1.2,2.4,3.4]) cyl(g,.07,.07,.03,M.metal,0,z,0,12);
}
(function(){ const g=item(house,DBPOS[0],DBPOS[1]+.05,FFL+1.8,'y+','DB'); bx(g,.1,.5,.38,M.cab,0,.25,0); bx(g,.012,.46,.34,M.metal,.055,.25,0); })(); // bawah DB 1800 dari FFL (D9001)

/* ================= Kompas & label ================= */
(function(){
  const t=canvasTex(256,(g,S)=>{ g.strokeStyle='rgba(30,40,44,.7)'; g.lineWidth=5; g.beginPath(); g.arc(S/2,S/2,S/2-8,0,Math.PI*2); g.stroke();
    g.fillStyle='#b3362d'; g.beginPath(); g.moveTo(S/2,84); g.lineTo(S/2+30,S/2+60); g.lineTo(S/2,S/2+40); g.lineTo(S/2-30,S/2+60); g.closePath(); g.fill();
    g.fillStyle='rgba(30,40,44,.8)'; g.font='700 52px "Instrument Sans", sans-serif'; g.textAlign='center'; g.fillText('U',S/2,74); }); // 'U' di hujung anak panah
  t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
  p.rotation.x=-Math.PI/2; const w=new THREE.Group(); w.add(p); w.rotation.y=-Math.PI/2; w.position.set(19.3,0.03,3.6); scene.add(w); /* v4: anak panah = utara lukisan (+x), seperti anak panah utara pada semua pelan */
  const t2=canvasTex(256,(g,S)=>{ g.strokeStyle='rgba(30,40,44,.55)'; g.lineWidth=3; g.setLineDash([9,7]); g.beginPath(); g.moveTo(S/2,S/2); g.lineTo(S/2,30); g.stroke(); });
  t2.wrapS=t2.wrapT=THREE.ClampToEdgeWrapping;
  const p2=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:t2,transparent:true,depthWrite:false}));
  p2.rotation.x=-Math.PI/2; const w2=new THREE.Group(); w2.add(p2); w2.rotation.y=(UTARA-90)*Math.PI/180; w2.position.set(19.3,0.031,3.6); scene.add(w2); /* garis putus = utara sebenar (anggaran) */
})();
const labels=new THREE.Group(); scene.add(labels);
function label(main,sub,x,y,h,s){
  const cv=document.createElement('canvas'); cv.width=560; cv.height=170; const g=cv.getContext('2d');
  g.fillStyle='rgba(255,255,255,.93)'; g.strokeStyle='rgba(27,41,45,.25)'; g.lineWidth=3;
  g.beginPath(); g.moveTo(28,6); g.arcTo(554,6,554,164,22); g.arcTo(554,164,6,164,22); g.arcTo(6,164,6,6,22); g.arcTo(6,6,554,6,22); g.closePath(); g.fill(); g.stroke();
  g.fillStyle='#1b292d'; g.textAlign='center'; g.font='700 54px "Instrument Sans", system-ui, sans-serif'; g.fillText(main,280,78);
  g.fillStyle='#596a6f'; g.font='500 34px "JetBrains Mono", ui-monospace, monospace'; g.fillText(sub,280,128);
  const t=new THREE.CanvasTexture(cv); t.encoding=THREE.sRGBEncoding; t.anisotropy=ANISO;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true,fog:false}));
  const k=s||1; sp.scale.set(2.1*k,0.64*k,1); sp.position.set(x,h,-y); sp.renderOrder=10; labels.add(sp);
}
function buildLabels(){ for(const rm of ROOMS){ const [x1,y1,x2,y2]=rm.full, at=rm.at||[(x1+x2)/2,(y1+y2)/2]; label(rm.n,rm.a+' m²',at[0],at[1],2.6+(rm.lift||0),rm.s); } label('Teres','lepa simen',15.6,4.7,1.5,.75); }
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(buildLabels,buildLabels);
