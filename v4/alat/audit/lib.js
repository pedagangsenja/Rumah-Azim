const { chromium } = require('playwright');
const T=(process.env.THREE_PKG||__dirname+'/three')+'/';   /* isi pakej npm three@0.128.0 */
exports.buka=async(vp,opt)=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await (await b.newContext(Object.assign({viewport:vp||{width:1280,height:800},deviceScaleFactor:1},opt||{}))).newPage();
  const err=[]; p.on('pageerror',e=>err.push('pageerror '+e.message)); p.on('console',m=>{ if(m.type()==='error'&&!/ERR_FAILED/.test(m.text())) err.push(m.text()); });
  await p.route(/three\.min\.js$/,rt=>rt.fulfill({path:T+'build/three.min.js',contentType:'application/javascript'}));
  await p.route(/OrbitControls\.js$/,rt=>rt.fulfill({path:T+'examples/js/controls/OrbitControls.js',contentType:'application/javascript'}));
  await p.route(/GLTFLoader\.js$/,rt=>rt.fulfill({path:T+'examples/js/loaders/GLTFLoader.js',contentType:'application/javascript'}));
  await p.route(/fonts\.googleapis|fonts\.gstatic/,rt=>rt.abort());
  await p.goto(process.env.V4URL||'http://127.0.0.1:8765/v4/',{waitUntil:'load'}); await p.waitForTimeout(4500);
  return {b,p,err};
};
