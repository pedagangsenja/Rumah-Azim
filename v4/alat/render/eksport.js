// Eksport adegan three.js v4 ke GLB untuk Blender (nama bahan & nod dikekalkan), termasuk perabot Blender yang dimuat.
// Guna: THREE_PKG=<isi pakej npm three@0.128.0> node v4/alat/render/eksport.js  → v4/alat/render/banglo.glb
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const SP = __dirname, ROOT = path.resolve(__dirname, '../../..');
const CDN = process.env.THREE_PKG || (__dirname + '/three');
const JENIS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.glb': 'model/gltf-binary', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
// pelayan statik kecil (GLTFLoader tidak boleh membaca file://)
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': JENIS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const URL = 'http://127.0.0.1:' + srv.address().port + '/v4/';
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.route('**/*', r => {
    const u = r.request().url();
    let m = u.match(/r128\/three\.min\.js$/); if (m) return r.fulfill({ path: CDN + '/build/three.min.js', contentType: 'text/javascript' });
    m = u.match(/three@0\.128\.0\/(.+)$/); if (m) return r.fulfill({ path: CDN + '/' + m[1], contentType: 'text/javascript' });
    if (u.startsWith(URL.slice(0, URL.indexOf('/v4/')))) return r.continue(); return r.abort();
  });
  await p.goto(URL); await p.waitForTimeout(2000);
  // tunggu semua perabot Blender dimuat
  await p.waitForFunction(() => glbG.length === PERABOT.filter(e => e.glb).length, null, { timeout: 60000 });
  await p.addScriptTag({ path: CDN + '/examples/js/exporters/GLTFExporter.js' });
  const b64 = await p.evaluate(() => new Promise((res) => {
    S.cut = false; buildWalls(PLATE); S.roof = true; S.label = false; S.glb = true; sync();
    for (const k in M) M[k].name = k;
    roofMat.name = 'roof'; capMat.name = 'cap'; stepMat.name = 'step';
    for (const rm of ROOMS) for (const o of rm.meshes) o.top.name = 'floor_' + rm.f;
    scene.traverse(o => { const v = o.userData && o.userData.info; if (typeof v === 'string' && !o.name) o.name = v;
      if (o.userData && o.userData.room) o.name = 'room_' + o.userData.room.id; });
    scene.traverse(o => { if (o.isMesh && o.userData.info === 'GABLE') o.material.name = 'siding';
      if (o.isMesh && o.userData.info === 'LOT') o.visible = false;
      if (o.userData && o.userData.info === 'PONDOK') o.visible = false;   // tapak pondok sedia ada ialah anotasi, bukan objek
      const v = o.userData && o.userData.info; if (v && typeof v === 'object' && v.rows && v.rows[0] && v.rows[0][0] === 'Kanopi dilukis') o.name = 'pokok'; });
    lotG.visible = false;
    // pintu D1 (dapur ↔ yard) ditutup dalam render supaya daun terbuka tidak menutup pandangan dapur
    scene.traverse(o => { if (o.userData && o.userData.daun === 'D1') o.rotation.y -= o.userData.sudut - o.userData.tutup; });
    // InstancedMesh -> jejaring biasa (rumpun rumput tidak dieksport; rumput dibina semula di Blender)
    const inst = []; scene.traverse(o => { if (o.isInstancedMesh) inst.push(o); });
    for (const im of inst) {
      if (im.material === M.tuft) { im.visible = false; continue; }
      const g = new THREE.Group(); g.name = im.material === M.rail ? 'rail_bars' : 'far_trees';
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < im.count; i++) { const me = new THREE.Mesh(im.geometry, im.material); im.getMatrixAt(i, m4); me.applyMatrix4(m4); g.add(me); }
      im.parent.add(g); im.parent.remove(im);
    }
    house.name = 'house'; roof.name = 'roof'; site.name = 'site'; ceilG.name = 'ceilings'; lightG.name = 'lights';
    furn.name = 'furniture'; san.name = 'sanitary'; land.name = 'land'; acG.name = 'ac';
    new THREE.GLTFExporter().parse([house, roof, site, ceilG, lightG, acG, furn, san, land], buf => {
      const u8 = new Uint8Array(buf); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
      res(btoa(s));
    }, { binary: true, onlyVisible: true, maxTextureSize: 1024 });
  }));
  const out = SP + '/banglo.glb'; fs.writeFileSync(out, Buffer.from(b64, 'base64'));
  console.log('GLB', (fs.statSync(out).size / 1e6).toFixed(1), 'MB');
  await b.close(); srv.close();
});
