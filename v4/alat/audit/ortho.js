// Unjuran ortografik model v4 pada grid piksel yang sama dengan potongan halaman PDF.
// Guna: node ortho.js spesifikasi.json <direktori keluaran>
// Spesifikasi (senarai): {nama, hlm, klip:[x0,y0,x1,y1] pt, S: pt/m, ppm: px/m,
//   px:{paksi:'x'|'y'|'z', di: pt, nilai: m, arah: ±1}   koordinat model = nilai + arah*(xp - di)/S   (z = aras dari tanah)
//   py:{...} untuk paksi halaman y,
//   balik:true = pandang dari arah bertentangan (cth. pelan siling dari bawah), imej dicerminkan semula oleh tindih.py;
//   sembunyi:['land','lotG','extG','site','house','ceilG','lightG','furn','san','tileG','roof'] = kumpulan yang disembunyikan;
//   td / tn = ambang tepi kedalaman (m) / normal; pudar = kekuatan imej warna; gelap = ambang garisan PDF
//   lapis:{roof,ceil,light,furn,glb,san,land,lot}, potong:[{paksi,v,arah}] (kekal arah*(koordinat - v) >= 0), jauh:[dekat,jauh] m sepanjang arah pandang dari pusat}
const {buka}=require('./lib.js'); const fs=require('fs');
(async()=>{
  const specs=JSON.parse(fs.readFileSync(process.argv[2],'utf8')), out=process.argv[3]||'.';
  const {b,p,err}=await buka({width:900,height:600});
  await p.evaluate(()=>{ document.querySelectorAll('.panel,header,#walk,#hud').forEach(e=>e.style.display='none'); });
  for(const sp of specs){
    const r=await p.evaluate(sp=>{
      const AX={x:[1,0,0],y:[0,0,-1],z:[0,1,0]}, V=a=>new THREE.Vector3(...a);
      Object.assign(S,{roof:true,ceil:true,light:true,furn:true,glb:true,san:true,label:false,land:true,lot:true,cut:false,room:null},sp.lapis||{});
      buildWalls(PLATE); sync(); const GR={land,lotG,extG,site,house,ceilG,lightG,furn,san,tileG,roof}, sby=(sp.sembunyi||[]).map(n=>GR[n]).filter(Boolean), sbyLama=sby.map(g=>g.visible); sby.forEach(g=>g.visible=false); if(typeof setDim==='function') setDim(false); labels.visible=false; overlay.visible=false; sky.visible=false;
      const fog=scene.fog, bg=scene.background; scene.fog=null; scene.background=new THREE.Color(0xffffff);
      const [x0,y0,x1,y1]=sp.klip, W=Math.round((x1-x0)/sp.S*sp.ppm), H=Math.round((y1-y0)/sp.S*sp.ppm);
      const cu=sp.px.nilai+sp.px.arah*((x0+x1)/2-sp.px.di)/sp.S, cv=sp.py.nilai+sp.py.arah*((y0+y1)/2-sp.py.di)/sp.S;
      const right=V(AX[sp.px.paksi]).multiplyScalar(sp.px.arah), up=V(AX[sp.py.paksi]).multiplyScalar(-sp.py.arah), fwd=new THREE.Vector3().crossVectors(up,right); if(sp.balik) fwd.negate();
      const c=V(AX[sp.px.paksi]).multiplyScalar(cu).add(V(AX[sp.py.paksi]).multiplyScalar(cv));
      const jauh=sp.jauh||[-60,60], cam=new THREE.OrthographicCamera(-W/2/sp.ppm,W/2/sp.ppm,H/2/sp.ppm,-H/2/sp.ppm,0,jauh[1]-jauh[0]);
      cam.up.copy(up); cam.position.copy(c).addScaledVector(fwd,jauh[0]); cam.lookAt(c.clone().addScaledVector(fwd,jauh[1])); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      const planes=(sp.potong||[]).map(q=>new THREE.Plane(V(AX[q.paksi]).multiplyScalar(q.arah),-q.arah*q.v));
      const lama=renderer.clippingPlanes; renderer.clippingPlanes=planes; uPoche.value=planes.length?1:0;
      for(const m of POCHE){ m.side=planes.length?THREE.DoubleSide:THREE.FrontSide; m.needsUpdate=true; }
      const pr=renderer.getPixelRatio(), sz=renderer.getSize(new THREE.Vector2()); renderer.setPixelRatio(1); renderer.setSize(W,H,false);
      const res={W,H,dekat:jauh[0],jauh:jauh[1]};
      renderer.render(scene,cam); res.warna=renderer.domElement.toDataURL('image/png');
      scene.overrideMaterial=new THREE.MeshNormalMaterial({side:THREE.DoubleSide}); renderer.render(scene,cam); res.normal=renderer.domElement.toDataURL('image/png');
      scene.overrideMaterial=new THREE.ShaderMaterial({clipping:true,side:THREE.DoubleSide,
        vertexShader:'#include <common>\n#include <clipping_planes_pars_vertex>\nvoid main(){\n#include <begin_vertex>\n#include <project_vertex>\n#include <clipping_planes_vertex>\n}',
        fragmentShader:'#include <common>\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\nfloat v=gl_FragCoord.z; vec3 r=fract(v*vec3(1.,256.,65536.)); r.xy-=r.yz/256.; gl_FragColor=vec4(r*256./255.,1.); }'});
      renderer.render(scene,cam); res.dalam=renderer.domElement.toDataURL('image/png');
      scene.overrideMaterial=null; renderer.clippingPlanes=lama; uPoche.value=0; for(const m of POCHE){ m.side=THREE.FrontSide; m.needsUpdate=true; }
      sby.forEach((g,i)=>g.visible=sbyLama[i]); scene.fog=fog; scene.background=bg; sky.visible=true; overlay.visible=true; renderer.setPixelRatio(pr); renderer.setSize(sz.x,sz.y,false);
      return res;
    },sp);
    for(const k of ['warna','normal','dalam']) fs.writeFileSync(`${out}/${sp.nama}_${k}.png`,Buffer.from(r[k].split(',')[1],'base64'));
    fs.writeFileSync(`${out}/${sp.nama}.json`,JSON.stringify(Object.assign({},sp,{W:r.W,H:r.H,dekat:r.dekat,jauhK:r.jauh})));
    console.log(sp.nama,r.W,r.H);
  }
  if(err.length) console.log('RALAT',JSON.stringify(err)); await b.close();
})();
